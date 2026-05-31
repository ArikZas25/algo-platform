import { useState } from "react";
import CanvasVisualizer from "./CanvasVisualizer.jsx";
import { ALL_ALGORITHMS } from "./algorithms.data.js";

export default function App() {
  const [selected, setSelected] = useState(null);
  const algo = selected !== null ? ALL_ALGORITHMS[selected] : null;

  return (
    <div style={{ display: "flex", height: "100vh", background: "#0a0f1a", fontFamily: "monospace", overflow: "hidden" }}>

      {/* Sidebar */}
      <div style={{ width: 200, borderRight: "0.5px solid #1e293b", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "14px 16px 10px", borderBottom: "0.5px solid #1e293b" }}>
          <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.09em", color: "#475569", textTransform: "uppercase" }}>
            Algorithm Visualizer
          </div>
          <div style={{ fontSize: 9, color: "#334155", marginTop: 3 }}>
            Select an algorithm below
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "6px 0" }}>
          {ALL_ALGORITHMS.map((a, i) => (
            <button key={i} onClick={() => setSelected(i)} style={{
              display: "block", width: "100%", textAlign: "left",
              padding: "8px 16px", cursor: "pointer", background: "transparent",
              color: i === selected ? "#378ADD" : "#64748b",
              border: "none", borderLeft: `2px solid ${i === selected ? "#378ADD" : "transparent"}`,
              fontSize: 12, lineHeight: 1.4, transition: "all 0.15s",
            }}>
              {a.meta.name}
              <br />
              <span style={{ fontSize: 9, color: "#334155", fontFamily: "monospace" }}>
                {a.meta.complexity}
              </span>
            </button>
          ))}
        </div>
        <div style={{ padding: "10px 16px", borderTop: "0.5px solid #1e293b", fontSize: 9, color: "#1e293b" }}>
          ArikZas25 · Algorithm Platform
        </div>
      </div>

      {/* Main area */}
      <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
        {algo ? (
          <CanvasVisualizer
            graph={algo.graph}
            steps={algo.steps}
            title={algo.meta.fullName}
            subtitle={algo.meta.complexity}
            queueLabel={algo.meta.queueLabel}
            legend={algo.meta.legend}
          />
        ) : (
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", height: "100%", gap: 16,
          }}>
            <div style={{ fontSize: 32, opacity: 0.1 }}>◈</div>
            <div style={{ fontSize: 14, color: "#334155" }}>Select an algorithm from the sidebar</div>
            <div style={{ fontSize: 11, color: "#1e293b" }}>
              BFS · DFS · Dijkstra · Prim · Kruskal · Bellman-Ford · Topo Sort · Karatsuba
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
