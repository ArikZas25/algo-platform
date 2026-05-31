import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const THEME = {
  bg: "#0a0f1a", surface: "#0f172a", border: "#1e293b", borderMd: "#334155",
  text: "#e2e8f0", muted: "#94a3b8", hint: "#475569",
  blue: "#378ADD", teal: "#1D9E75", amber: "#EF9F27", pink: "#D4537E",
};

const NODE_COLORS = {
  white:   { fill: "#1e293b", stroke: "#475569", text: "#94a3b8" },
  gray:    { fill: "#1e4d3a", stroke: "#1D9E75", text: "#4ade80" },
  black:   { fill: "#1e3a5f", stroke: "#378ADD", text: "#93c5fd" },
  relaxed: { fill: "#3b2a0a", stroke: "#EF9F27", text: "#fbbf24" },
  mst:     { fill: "#2a1640", stroke: "#D4537E", text: "#f9a8d4" },
};

function computeGraphState(steps, upToIndex) {
  const nodeStates = {}, edgeStates = {}, nodeLabels = {};
  for (let i = 0; i <= upToIndex; i++) {
    const step = steps[i];
    const { action } = step;
    Object.keys(edgeStates).forEach(k => { edgeStates[k] = { ...edgeStates[k], highlighted: false, label: null }; });
    if (step.nodeLabels) Object.assign(nodeLabels, step.nodeLabels);
    switch (action.type) {
      case "HIGHLIGHT_NODE":
        nodeStates[action.nodeId] = { ...nodeStates[action.nodeId], status: action.color, pulse: i === upToIndex };
        break;
      case "MARK_VISITED":
        nodeStates[action.nodeId] = { ...nodeStates[action.nodeId], status: "black", pulse: false };
        break;
      case "HIGHLIGHT_EDGE":
        (action.edgeIds || []).forEach(eid => { edgeStates[eid] = { ...(edgeStates[eid] || {}), highlighted: true, label: null }; });
        break;
      case "UPDATE_EDGE_WEIGHT":
        edgeStates[action.edgeId] = { ...(edgeStates[action.edgeId] || {}), highlighted: true, label: action.label };
        break;
      case "UPDATE_NODE_LABEL":
        nodeLabels[action.nodeId] = action.label;
        nodeStates[action.nodeId] = { ...nodeStates[action.nodeId], pulse: i === upToIndex };
        break;
      case "MARK_MST_EDGE":
        edgeStates[action.edgeId] = { ...(edgeStates[action.edgeId] || {}), mst: true, highlighted: true, label: null };
        break;
      default: break;
    }
  }
  return { nodeStates, edgeStates, nodeLabels };
}

function GraphEdge({ edge, fromNode, toNode, highlighted, mst, edgeLabel, weight }) {
  const mx = (fromNode.x + toNode.x) / 2, my = (fromNode.y + toNode.y) / 2;
  const stroke = mst ? THEME.pink : highlighted ? THEME.teal : THEME.borderMd;
  const opacity = mst || highlighted ? 1 : 0.4;
  const sw = mst ? 2.5 : highlighted ? 2 : 1;
  const dx = toNode.x - fromNode.x, dy = toNode.y - fromNode.y;
  const len = Math.sqrt(dx * dx + dy * dy);
  const ux = dx / len, uy = dy / len;
  return (
    <g>
      <motion.line
        x1={edge.directed ? fromNode.x + ux * 24 : fromNode.x}
        y1={edge.directed ? fromNode.y + uy * 24 : fromNode.y}
        x2={edge.directed ? toNode.x - ux * 24 : toNode.x}
        y2={edge.directed ? toNode.y - uy * 24 : toNode.y}
        strokeWidth={sw} markerEnd={edge.directed ? "url(#arrow)" : undefined}
        animate={{ stroke, opacity }} transition={{ duration: 0.3 }}
      />
      {weight !== undefined && (
        <g>
          <rect x={mx - 11} y={my - 9} width={22} height={14} rx={3} fill={THEME.bg} stroke={THEME.border} strokeWidth={0.5} />
          <text x={mx} y={my + 2} textAnchor="middle" fontSize={10} fontFamily="monospace" fill={THEME.hint}>{weight}</text>
        </g>
      )}
      <AnimatePresence>
        {edgeLabel && (
          <motion.g key={edgeLabel + edge.id}
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}
            style={{ transformOrigin: `${mx}px ${my - 18}px` }}>
            <rect x={mx - 18} y={my - 27} width={36} height={14} rx={3} fill={THEME.surface} stroke={THEME.teal} strokeWidth={0.5} />
            <text x={mx} y={my - 16} textAnchor="middle" fontSize={9} fontFamily="monospace" fill={THEME.teal}>{edgeLabel}</text>
          </motion.g>
        )}
      </AnimatePresence>
    </g>
  );
}

function GraphNode({ node, status = "white", pulse = false, distLabel }) {
  const colors = NODE_COLORS[status] || NODE_COLORS.white;
  return (
    <motion.g>
      {pulse && (
        <motion.circle cx={node.x} cy={node.y} r={24} fill="none" stroke={colors.stroke} strokeWidth={1.5}
          initial={{ r: 24, opacity: 0.9 }} animate={{ r: 40, opacity: 0 }} transition={{ duration: 0.55, ease: "easeOut" }} />
      )}
      <motion.circle cx={node.x} cy={node.y} r={22} strokeWidth={2}
        animate={{ fill: colors.fill, stroke: colors.stroke }} transition={{ duration: 0.35, ease: "easeInOut" }} />
      <text x={node.x} y={node.y + (distLabel ? 1 : 5)} textAnchor="middle" fontSize={13} fontWeight={700}
        fontFamily="monospace" style={{ fill: colors.text, transition: "fill 0.35s", pointerEvents: "none" }}>
        {node.label || node.id}
      </text>
      <AnimatePresence mode="wait">
        {distLabel && (
          <motion.text key={distLabel} x={node.x} y={node.y + 15} textAnchor="middle" fontSize={9}
            fontFamily="monospace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }} style={{ fill: colors.stroke, pointerEvents: "none" }}>
            {distLabel}
          </motion.text>
        )}
      </AnimatePresence>
    </motion.g>
  );
}

function QueueHUD({ queue = [], label = "Queue" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap",
      padding: "8px 12px", background: THEME.surface, borderRadius: 8,
      border: `0.5px solid ${THEME.border}`, minHeight: 40 }}>
      <span style={{ fontSize: 11, color: THEME.hint, fontFamily: "monospace", flexShrink: 0 }}>{label}:</span>
      <AnimatePresence mode="popLayout">
        {queue.length === 0 ? (
          <motion.span key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ fontSize: 12, color: THEME.border, fontFamily: "monospace" }}>[ empty ]</motion.span>
        ) : (
          queue.map((item, i) => (
            <motion.div key={String(item) + i} layout
              initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              style={{
                padding: "3px 10px", borderRadius: 6, fontSize: 12, fontFamily: "monospace",
                background: i === 0 ? "#1e3a5f" : THEME.surface,
                border: `0.5px solid ${i === 0 ? THEME.blue : THEME.border}`,
                color: i === 0 ? "#93c5fd" : THEME.hint, fontWeight: i === 0 ? 700 : 400,
              }}>{item}</motion.div>
          ))
        )}
      </AnimatePresence>
    </div>
  );
}

function CtrlBtn({ children, onClick, disabled, primary }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      padding: "5px 13px", fontSize: 12, fontFamily: "monospace",
      border: `0.5px solid ${primary ? THEME.blue : THEME.border}`,
      borderRadius: 6, background: "transparent",
      color: disabled ? THEME.border : primary ? THEME.blue : THEME.hint,
      cursor: disabled ? "not-allowed" : "pointer", transition: "all 0.15s",
    }}>{children}</button>
  );
}

export default function CanvasVisualizer({ graph, steps, title = "Algorithm Visualizer", subtitle = "", queueLabel = "Queue", legend, svgWidth = 320, svgHeight = 380 }) {
  const [stepIndex, setStepIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef(null);

  // Reset step when algorithm changes
  useEffect(() => { setStepIndex(-1); setPlaying(false); }, [graph, steps]);

  const activeStep = stepIndex >= 0 ? steps[stepIndex] : null;
  const { nodeStates, edgeStates, nodeLabels } = stepIndex >= 0 ? computeGraphState(steps, stepIndex) : { nodeStates: {}, edgeStates: {}, nodeLabels: {} };

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setStepIndex(prev => {
          if (prev >= steps.length - 1) { setPlaying(false); return prev; }
          return prev + 1;
        });
      }, 950);
    } else { clearInterval(timerRef.current); }
    return () => clearInterval(timerRef.current);
  }, [playing, steps.length]);

  const goNext  = useCallback(() => setStepIndex(i => Math.min(i + 1, steps.length - 1)), [steps.length]);
  const goPrev  = useCallback(() => setStepIndex(i => Math.max(i - 1, -1)), []);
  const doReset = useCallback(() => { setPlaying(false); setStepIndex(-1); }, []);
  const jumpTo  = useCallback((i) => { setPlaying(false); setStepIndex(i); }, []);

  const progress = stepIndex < 0 ? 0 : Math.round(((stepIndex + 1) / steps.length) * 100);
  const atEnd = stepIndex >= steps.length - 1;
  const atStart = stepIndex < 0;

  const defaultLegend = [
    { color: THEME.hint,  label: "Undiscovered" },
    { color: THEME.teal,  label: "Gray / In-Queue" },
    { color: THEME.blue,  label: "Black / Visited" },
    { color: THEME.amber, label: "Just Relaxed" },
    { color: THEME.pink,  label: "MST Edge" },
  ];

  return (
    <div style={{ fontFamily: "monospace", background: THEME.bg, borderRadius: 14, border: `0.5px solid ${THEME.border}`, overflow: "hidden" }}>
      {/* Header */}
      <div style={{ padding: "12px 18px", borderBottom: `0.5px solid ${THEME.border}`,
        display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: THEME.text }}>{title}</div>
          {subtitle && <div style={{ fontSize: 11, color: THEME.hint, marginTop: 2 }}>{subtitle}</div>}
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {(legend || defaultLegend).map(({ color, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
              <span style={{ fontSize: 10, color: THEME.hint }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Body */}
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {/* SVG Canvas */}
        <div style={{ flexShrink: 0, padding: "14px 0 14px 14px" }}>
          <svg width={svgWidth} height={svgHeight} style={{ display: "block" }}>
            <defs>
              <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill={THEME.borderMd} />
              </marker>
            </defs>
            {graph.edges.map(edge => {
              const from = graph.nodes.find(n => n.id === edge.from);
              const to   = graph.nodes.find(n => n.id === edge.to);
              if (!from || !to) return null;
              const es = edgeStates[edge.id] || {};
              return <GraphEdge key={edge.id} edge={edge} fromNode={from} toNode={to}
                highlighted={es.highlighted || false} mst={es.mst || false}
                edgeLabel={es.label || null} weight={edge.weight} />;
            })}
            {graph.nodes.map(node => {
              const ns = nodeStates[node.id] || {};
              return <GraphNode key={node.id} node={node} status={ns.status || "white"}
                pulse={ns.pulse || false} distLabel={nodeLabels[node.id] || null} />;
            })}
          </svg>
        </div>

        {/* Info panel */}
        <div style={{ flex: 1, minWidth: 200, padding: "14px", display: "flex", flexDirection: "column", gap: 10 }}>
          <QueueHUD queue={activeStep?.queue || []} label={queueLabel} />
          <div style={{ flex: 1, background: THEME.surface, border: `0.5px solid ${THEME.border}`,
            borderRadius: 8, padding: "12px 14px", minHeight: 120, overflowY: "auto" }}>
            <AnimatePresence mode="wait">
              {activeStep ? (
                <motion.div key={stepIndex} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.18 }}>
                  <div style={{ fontSize: 10, color: THEME.hint, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 7 }}>
                    Step {stepIndex + 1} / {steps.length}
                  </div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 6,
                    background: THEME.bg, border: `0.5px solid ${THEME.borderMd}`,
                    borderRadius: 4, padding: "3px 8px", marginBottom: 10 }}>
                    <span style={{ fontSize: 10, color: THEME.teal, fontWeight: 700 }}>{activeStep.action.type}</span>
                    <span style={{ fontSize: 10, color: THEME.hint }}>
                      {activeStep.action.nodeId || (activeStep.action.edgeIds || []).join(", ") || activeStep.action.edgeId || ""}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: THEME.muted, lineHeight: 1.75 }}>{activeStep.description}</div>
                </motion.div>
              ) : (
                <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  style={{ fontSize: 12, color: THEME.border, paddingTop: 8 }}>
                  Press Play or Next to begin.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {/* Mini timeline */}
          <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
            {steps.map((s, i) => (
              <div key={i} onClick={() => jumpTo(i)} title={s.label}
                style={{ width: 18, height: 18, borderRadius: 3, cursor: "pointer",
                  border: `0.5px solid ${i === stepIndex ? THEME.blue : THEME.border}`,
                  background: i < stepIndex ? "#1e3a5f" : i === stepIndex ? "#1a3050" : THEME.surface,
                  transition: "all 0.15s" }} />
            ))}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ padding: "11px 18px", borderTop: `0.5px solid ${THEME.border}`,
        display: "flex", alignItems: "center", gap: 8, background: THEME.bg }}>
        <CtrlBtn onClick={goPrev} disabled={atStart}>← Prev</CtrlBtn>
        <CtrlBtn primary onClick={() => setPlaying(p => !p)} disabled={atEnd && !playing}>
          {playing ? "⏸ Pause" : "▶ Play"}
        </CtrlBtn>
        <CtrlBtn onClick={goNext} disabled={atEnd}>Next →</CtrlBtn>
        <div style={{ flex: 1, height: 3, background: THEME.border, borderRadius: 2, overflow: "hidden" }}>
          <div style={{ height: "100%", background: THEME.blue, borderRadius: 2, width: progress + "%", transition: "width 0.3s ease" }} />
        </div>
        <CtrlBtn onClick={doReset} disabled={atStart}>↺</CtrlBtn>
      </div>
    </div>
  );
}
