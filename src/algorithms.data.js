export const BFS = {
  meta: { name: "BFS", fullName: "Breadth-First Search", complexity: "Θ(n + m)", queueLabel: "Queue",
    legend: [{color:"#475569",label:"White"},{color:"#1D9E75",label:"Gray"},{color:"#378ADD",label:"Black"}] },
  graph: {
    nodes: [{id:"A",x:160,y:55},{id:"B",x:65,y:175},{id:"C",x:255,y:175},{id:"D",x:55,y:305},{id:"E",x:230,y:305}],
    edges: [{id:"AB",from:"A",to:"B"},{id:"AC",from:"A",to:"C"},{id:"BD",from:"B",to:"D"},{id:"BE",from:"B",to:"E"},{id:"CE",from:"C",to:"E"}],
  },
  steps: [
    {label:"Init A",action:{type:"HIGHLIGHT_NODE",nodeId:"A",color:"gray"},queue:["A"],description:"Push source A. Mark Gray = discovered."},
    {label:"Dequeue A",action:{type:"HIGHLIGHT_EDGE",edgeIds:["AB","AC"]},queue:["B","C"],description:"Dequeue A. B and C are White → enqueue both."},
    {label:"Mark A Black",action:{type:"MARK_VISITED",nodeId:"A"},queue:["B","C"],description:"A fully processed. Mark Black."},
    {label:"Discover B",action:{type:"HIGHLIGHT_NODE",nodeId:"B",color:"gray"},queue:["C","B"],description:"Dequeue B. Mark Gray."},
    {label:"Explore B",action:{type:"HIGHLIGHT_EDGE",edgeIds:["BD","BE"]},queue:["C","D","E"],description:"D and E are White → enqueue."},
    {label:"Mark B Black",action:{type:"MARK_VISITED",nodeId:"B"},queue:["C","D","E"],description:"B done."},
    {label:"Discover C",action:{type:"HIGHLIGHT_NODE",nodeId:"C",color:"gray"},queue:["D","E"],description:"Dequeue C. E already queued → skip."},
    {label:"C→E skip",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"CE",label:"skip"},queue:["D","E"],description:"E is Gray — do not re-enqueue."},
    {label:"Mark C Black",action:{type:"MARK_VISITED",nodeId:"C"},queue:["D","E"],description:"C done."},
    {label:"Discover D",action:{type:"HIGHLIGHT_NODE",nodeId:"D",color:"gray"},queue:["E"],description:"D has no unvisited neighbors."},
    {label:"Mark D Black",action:{type:"MARK_VISITED",nodeId:"D"},queue:["E"],description:"D done."},
    {label:"Discover E",action:{type:"HIGHLIGHT_NODE",nodeId:"E",color:"gray"},queue:[],description:"E has no unvisited neighbors."},
    {label:"BFS complete",action:{type:"MARK_VISITED",nodeId:"E"},queue:[],description:"Queue empty. Order: A→B→C→D→E ✓"},
  ],
};

export const DFS = {
  meta: { name: "DFS", fullName: "Depth-First Search", complexity: "Θ(n + m)", queueLabel: "Call stack",
    legend: [{color:"#475569",label:"White"},{color:"#1D9E75",label:"Gray (active)"},{color:"#378ADD",label:"Black (done)"},{color:"#EF9F27",label:"Back/Fwd edge"}] },
  graph: {
    nodes: [{id:"A",x:90,y:55},{id:"B",x:250,y:55},{id:"C",x:90,y:195},{id:"D",x:250,y:195},{id:"E",x:170,y:315}],
    edges: [{id:"AB",from:"A",to:"B",directed:true},{id:"AC",from:"A",to:"C",directed:true},{id:"BD",from:"B",to:"D",directed:true},{id:"DC",from:"D",to:"C",directed:true},{id:"CE",from:"C",to:"E",directed:true},{id:"EB",from:"E",to:"B",directed:true}],
  },
  steps: [
    {label:"Discover A",action:{type:"HIGHLIGHT_NODE",nodeId:"A",color:"gray"},queue:["A"],description:"DFS starts at A. Mark Gray. d[A]=1."},
    {label:"Tree A→B",action:{type:"HIGHLIGHT_EDGE",edgeIds:["AB"]},queue:["A","B"],description:"A→B is a Tree edge. Recurse into B."},
    {label:"Discover B",action:{type:"HIGHLIGHT_NODE",nodeId:"B",color:"gray"},queue:["A","B"],description:"Mark B Gray. d[B]=2."},
    {label:"Tree B→D",action:{type:"HIGHLIGHT_EDGE",edgeIds:["BD"]},queue:["A","B","D"],description:"B→D Tree edge. Recurse into D."},
    {label:"Discover D",action:{type:"HIGHLIGHT_NODE",nodeId:"D",color:"gray"},queue:["A","B","D"],description:"Mark D Gray. d[D]=3."},
    {label:"Tree D→C",action:{type:"HIGHLIGHT_EDGE",edgeIds:["DC"]},queue:["A","B","D","C"],description:"D→C Tree edge. Recurse into C."},
    {label:"Discover C",action:{type:"HIGHLIGHT_NODE",nodeId:"C",color:"gray"},queue:["A","B","D","C"],description:"Mark C Gray. d[C]=4."},
    {label:"Tree C→E",action:{type:"HIGHLIGHT_EDGE",edgeIds:["CE"]},queue:["A","B","D","C","E"],description:"C→E Tree edge. Recurse into E."},
    {label:"Discover E",action:{type:"HIGHLIGHT_NODE",nodeId:"E",color:"gray"},queue:["A","B","D","C","E"],description:"Mark E Gray. d[E]=5."},
    {label:"Back edge E→B",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"EB",label:"back!"},queue:["A","B","D","C","E"],description:"E→B: B is Gray (ancestor) → BACK EDGE. Cycle detected!"},
    {label:"Finish E",action:{type:"MARK_VISITED",nodeId:"E"},queue:["A","B","D","C"],description:"E done. f[E]=6."},
    {label:"Finish C",action:{type:"MARK_VISITED",nodeId:"C"},queue:["A","B","D"],description:"C done. f[C]=7."},
    {label:"Finish D",action:{type:"MARK_VISITED",nodeId:"D"},queue:["A","B"],description:"D done. f[D]=8."},
    {label:"Forward A→C",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"AC",label:"fwd"},queue:["A","B"],description:"A→C: C is Black → FORWARD EDGE."},
    {label:"Finish B",action:{type:"MARK_VISITED",nodeId:"B"},queue:["A"],description:"B done. f[B]=9."},
    {label:"DFS complete",action:{type:"MARK_VISITED",nodeId:"A"},queue:[],description:"All nodes visited. DFS forest complete ✓"},
  ],
};

export const TOPO = {
  meta: { name: "Topo Sort", fullName: "Topological Sort (Kahn's)", complexity: "Θ(n + m)", queueLabel: "Queue (in-deg 0)",
    legend: [{color:"#475569",label:"Unprocessed"},{color:"#1D9E75",label:"In queue"},{color:"#378ADD",label:"Output"}] },
  graph: {
    nodes: [{id:"A",x:80,y:45},{id:"B",x:240,y:45},{id:"C",x:80,y:175},{id:"D",x:240,y:175},{id:"E",x:80,y:305},{id:"F",x:240,y:305}],
    edges: [{id:"AC",from:"A",to:"C",directed:true},{id:"AD",from:"A",to:"D",directed:true},{id:"BD",from:"B",to:"D",directed:true},{id:"BE",from:"B",to:"E",directed:true},{id:"CE",from:"C",to:"E",directed:true},{id:"DF",from:"D",to:"F",directed:true},{id:"EF",from:"E",to:"F",directed:true}],
  },
  steps: [
    {label:"Compute in-degrees",action:{type:"NOOP"},nodeLabels:{A:"in=0",B:"in=0",C:"in=1",D:"in=2",E:"in=2",F:"in=2"},queue:[],description:"in-degrees: A=0, B=0, C=1, D=2, E=2, F=2."},
    {label:"Enqueue A",action:{type:"HIGHLIGHT_NODE",nodeId:"A",color:"gray"},nodeLabels:{A:"in=0",B:"in=0",C:"in=1",D:"in=2",E:"in=2",F:"in=2"},queue:["A","B"],description:"Sources (in-deg 0): A and B → enqueue."},
    {label:"Enqueue B",action:{type:"HIGHLIGHT_NODE",nodeId:"B",color:"gray"},nodeLabels:{A:"in=0",B:"in=0",C:"in=1",D:"in=2",E:"in=2",F:"in=2"},queue:["A","B"],description:"B also in queue."},
    {label:"Output A",action:{type:"MARK_VISITED",nodeId:"A"},nodeLabels:{A:"out",B:"in=0",C:"in=0",D:"in=1",E:"in=2",F:"in=2"},queue:["B","C"],description:"Output A. C:1→0 enqueue. D:2→1."},
    {label:"Enqueue C",action:{type:"HIGHLIGHT_NODE",nodeId:"C",color:"gray"},nodeLabels:{A:"out",B:"in=0",C:"in=0",D:"in=1",E:"in=2",F:"in=2"},queue:["B","C"],description:"C joins queue."},
    {label:"Output B",action:{type:"MARK_VISITED",nodeId:"B"},nodeLabels:{A:"out",B:"out",C:"in=0",D:"in=0",E:"in=1",F:"in=2"},queue:["C","D"],description:"Output B. D:1→0 enqueue. E:2→1."},
    {label:"Enqueue D",action:{type:"HIGHLIGHT_NODE",nodeId:"D",color:"gray"},nodeLabels:{A:"out",B:"out",C:"in=0",D:"in=0",E:"in=1",F:"in=2"},queue:["C","D"],description:"D joins queue."},
    {label:"Output C",action:{type:"MARK_VISITED",nodeId:"C"},nodeLabels:{A:"out",B:"out",C:"out",D:"in=0",E:"in=0",F:"in=2"},queue:["D","E"],description:"Output C. E:1→0 enqueue."},
    {label:"Enqueue E",action:{type:"HIGHLIGHT_NODE",nodeId:"E",color:"gray"},nodeLabels:{A:"out",B:"out",C:"out",D:"in=0",E:"in=0",F:"in=2"},queue:["D","E"],description:"E joins queue."},
    {label:"Output D",action:{type:"MARK_VISITED",nodeId:"D"},nodeLabels:{A:"out",B:"out",C:"out",D:"out",E:"in=0",F:"in=1"},queue:["E"],description:"Output D. F:2→1."},
    {label:"Output E",action:{type:"MARK_VISITED",nodeId:"E"},nodeLabels:{A:"out",B:"out",C:"out",D:"out",E:"out",F:"in=0"},queue:["F"],description:"Output E. F:1→0 enqueue."},
    {label:"Enqueue F",action:{type:"HIGHLIGHT_NODE",nodeId:"F",color:"gray"},nodeLabels:{A:"out",B:"out",C:"out",D:"out",E:"out",F:"in=0"},queue:["F"],description:"F joins queue."},
    {label:"Topo complete",action:{type:"MARK_VISITED",nodeId:"F"},nodeLabels:{A:"out",B:"out",C:"out",D:"out",E:"out",F:"out"},queue:[],description:"Output F. Done! Order: A, B, C, D, E, F ✓"},
  ],
};

export const DIJKSTRA = {
  meta: { name: "Dijkstra", fullName: "Dijkstra's Algorithm", complexity: "Θ((n+m) log n)", queueLabel: "Priority Queue",
    legend: [{color:"#475569",label:"Unvisited"},{color:"#EF9F27",label:"Relaxed"},{color:"#378ADD",label:"Finalized"},{color:"#1D9E75",label:"Relaxed edge"}] },
  graph: {
    nodes: [{id:"A",x:100,y:60},{id:"B",x:260,y:60},{id:"C",x:100,y:200},{id:"D",x:235,y:200},{id:"E",x:310,y:200}],
    edges: [{id:"AB",from:"A",to:"B",weight:4},{id:"AC",from:"A",to:"C",weight:2},{id:"AD",from:"A",to:"D",weight:8},{id:"BD",from:"B",to:"D",weight:5},{id:"CD",from:"C",to:"D",weight:3},{id:"DE",from:"D",to:"E",weight:1}],
  },
  steps: [
    {label:"Init",action:{type:"NOOP"},nodeLabels:{A:"d=0",B:"d=∞",C:"d=∞",D:"d=∞",E:"d=∞"},queue:["A(0)","B(∞)","C(∞)","D(∞)","E(∞)"],description:"d[S]=0, d[v]=∞. Build priority queue."},
    {label:"Extract A",action:{type:"MARK_VISITED",nodeId:"A"},nodeLabels:{A:"d=0",B:"d=∞",C:"d=∞",D:"d=∞",E:"d=∞"},queue:["B(∞)","C(∞)","D(∞)","E(∞)"],description:"Extract A (d=0). Finalized."},
    {label:"Relax A→B",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"AB",label:"4"},nodeLabels:{A:"d=0",B:"d=4",C:"d=∞",D:"d=∞",E:"d=∞"},queue:["C(∞)","D(∞)","E(∞)","B(4)"],description:"d[B]=0+4=4. DecreaseKey(B,4)."},
    {label:"Relax A→C",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"AC",label:"2"},nodeLabels:{A:"d=0",B:"d=4",C:"d=2",D:"d=∞",E:"d=∞"},queue:["C(2)","B(4)","D(∞)","E(∞)"],description:"d[C]=0+2=2. DecreaseKey(C,2)."},
    {label:"Relax A→D",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"AD",label:"8"},nodeLabels:{A:"d=0",B:"d=4",C:"d=2",D:"d=8",E:"d=∞"},queue:["C(2)","B(4)","D(8)","E(∞)"],description:"d[D]=0+8=8. DecreaseKey(D,8)."},
    {label:"Extract C",action:{type:"MARK_VISITED",nodeId:"C"},nodeLabels:{A:"d=0",B:"d=4",C:"d=2",D:"d=8",E:"d=∞"},queue:["B(4)","D(8)","E(∞)"],description:"Extract C (d=2). Finalized."},
    {label:"Relax C→D",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"CD",label:"5↓"},nodeLabels:{A:"d=0",B:"d=4",C:"d=2",D:"d=5",E:"d=∞"},queue:["B(4)","D(5)","E(∞)"],description:"d[D]=2+3=5 < 8. Improved! DecreaseKey(D,5)."},
    {label:"Extract B",action:{type:"MARK_VISITED",nodeId:"B"},nodeLabels:{A:"d=0",B:"d=4",C:"d=2",D:"d=5",E:"d=∞"},queue:["D(5)","E(∞)"],description:"Extract B (d=4). Finalized."},
    {label:"B→D skip",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"BD",label:"skip"},nodeLabels:{A:"d=0",B:"d=4",C:"d=2",D:"d=5",E:"d=∞"},queue:["D(5)","E(∞)"],description:"4+5=9 > d[D]=5. No improvement."},
    {label:"Extract D",action:{type:"MARK_VISITED",nodeId:"D"},nodeLabels:{A:"d=0",B:"d=4",C:"d=2",D:"d=5",E:"d=∞"},queue:["E(∞)"],description:"Extract D (d=5). Finalized."},
    {label:"Relax D→E",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"DE",label:"6"},nodeLabels:{A:"d=0",B:"d=4",C:"d=2",D:"d=5",E:"d=6"},queue:["E(6)"],description:"d[E]=5+1=6. DecreaseKey(E,6)."},
    {label:"Dijkstra complete",action:{type:"MARK_VISITED",nodeId:"E"},nodeLabels:{A:"d=0",B:"d=4",C:"d=2",D:"d=5",E:"d=6"},queue:[],description:"Done! Paths: B=4, C=2, D=5, E=6 ✓"},
  ],
};

export const PRIM = {
  meta: { name: "Prim (MST)", fullName: "Prim's Algorithm — MST", complexity: "Θ((n+m) log n)", queueLabel: "Priority Queue",
    legend: [{color:"#475569",label:"Not in S"},{color:"#1D9E75",label:"Candidate"},{color:"#D4537E",label:"MST edge"},{color:"#378ADD",label:"In tree S"}] },
  graph: {
    nodes: [{id:"1",x:155,y:50},{id:"2",x:55,y:168},{id:"3",x:255,y:168},{id:"4",x:55,y:305},{id:"5",x:255,y:305}],
    edges: [{id:"12",from:"1",to:"2",weight:3},{id:"13",from:"1",to:"3",weight:7},{id:"23",from:"2",to:"3",weight:4},{id:"24",from:"2",to:"4",weight:5},{id:"34",from:"3",to:"4",weight:6},{id:"35",from:"3",to:"5",weight:4},{id:"45",from:"4",to:"5",weight:2}],
  },
  steps: [
    {label:"Init",action:{type:"HIGHLIGHT_NODE",nodeId:"1",color:"mst"},nodeLabels:{"1":"min=0","2":"min=∞","3":"min=∞","4":"min=∞","5":"min=∞"},queue:["1(0)","2(∞)","3(∞)","4(∞)","5(∞)"],description:"min[v0]=0, others ∞. Start at node 1."},
    {label:"Update neighbors",action:{type:"HIGHLIGHT_EDGE",edgeIds:["12","13"]},nodeLabels:{"1":"in S","2":"min=3","3":"min=7","4":"min=∞","5":"min=∞"},queue:["2(3)","3(7)","4(∞)","5(∞)"],description:"Extract 1. min[2]=3 via 1-2, min[3]=7 via 1-3."},
    {label:"Add 1-2 to MST",action:{type:"MARK_MST_EDGE",edgeId:"12"},nodeLabels:{"1":"in S","2":"min=3","3":"min=7","4":"min=∞","5":"min=∞"},queue:["2(3)","3(7)","4(∞)","5(∞)"],description:"Edge 1-2 (w=3): lightest crossing edge → add to MST."},
    {label:"Extract 2",action:{type:"HIGHLIGHT_NODE",nodeId:"2",color:"mst"},nodeLabels:{"1":"in S","2":"in S","3":"min=4","4":"min=5","5":"min=∞"},queue:["3(4)","4(5)","5(∞)"],description:"Extract 2. min[3]=4 via 2-3; min[4]=5 via 2-4."},
    {label:"Add 2-3 to MST",action:{type:"MARK_MST_EDGE",edgeId:"23"},nodeLabels:{"1":"in S","2":"in S","3":"min=4","4":"min=5","5":"min=∞"},queue:["3(4)","4(5)","5(∞)"],description:"Edge 2-3 (w=4) → add to MST."},
    {label:"Extract 3",action:{type:"HIGHLIGHT_NODE",nodeId:"3",color:"mst"},nodeLabels:{"1":"in S","2":"in S","3":"in S","4":"min=5","5":"min=4"},queue:["5(4)","4(5)"],description:"Extract 3. min[5]=4 via 3-5. min[4] stays 5."},
    {label:"Add 3-5 to MST",action:{type:"MARK_MST_EDGE",edgeId:"35"},nodeLabels:{"1":"in S","2":"in S","3":"in S","4":"min=5","5":"min=4"},queue:["5(4)","4(5)"],description:"Edge 3-5 (w=4) → add to MST."},
    {label:"Extract 5",action:{type:"HIGHLIGHT_NODE",nodeId:"5",color:"mst"},nodeLabels:{"1":"in S","2":"in S","3":"in S","4":"min=2","5":"in S"},queue:["4(2)"],description:"Extract 5. min[4]=2 via 4-5. Improvement!"},
    {label:"Add 4-5 to MST",action:{type:"MARK_MST_EDGE",edgeId:"45"},nodeLabels:{"1":"in S","2":"in S","3":"in S","4":"min=2","5":"in S"},queue:["4(2)"],description:"Edge 4-5 (w=2) → add to MST."},
    {label:"Prim complete",action:{type:"HIGHLIGHT_NODE",nodeId:"4",color:"mst"},nodeLabels:{"1":"in S","2":"in S","3":"in S","4":"in S","5":"in S"},queue:[],description:"MST: 1-2(3), 2-3(4), 3-5(4), 4-5(2). Total=13 ✓"},
  ],
};

export const KRUSKAL = {
  meta: { name: "Kruskal (MST)", fullName: "Kruskal's Algorithm — MST", complexity: "Θ(m log m)", queueLabel: "Sorted edges",
    legend: [{color:"#475569",label:"Not in MST"},{color:"#D4537E",label:"MST edge added"},{color:"#EF9F27",label:"Rejected (cycle)"}] },
  graph: {
    nodes: [{id:"1",x:155,y:50},{id:"2",x:55,y:168},{id:"3",x:255,y:168},{id:"4",x:55,y:305},{id:"5",x:255,y:305}],
    edges: [{id:"12",from:"1",to:"2",weight:3},{id:"13",from:"1",to:"3",weight:7},{id:"23",from:"2",to:"3",weight:4},{id:"24",from:"2",to:"4",weight:5},{id:"34",from:"3",to:"4",weight:6},{id:"35",from:"3",to:"5",weight:4},{id:"45",from:"4",to:"5",weight:2}],
  },
  steps: [
    {label:"Sort edges",action:{type:"NOOP"},queue:["4-5(2)","1-2(3)","2-3(4)","3-5(4)","2-4(5)","3-4(6)","1-3(7)"],description:"Sort all edges by weight. Components: {1},{2},{3},{4},{5}."},
    {label:"Consider 4-5",action:{type:"HIGHLIGHT_EDGE",edgeIds:["45"]},queue:["1-2(3)","2-3(4)","3-5(4)","2-4(5)","3-4(6)","1-3(7)"],description:"Find(4)≠Find(5) → safe to add."},
    {label:"Add 4-5",action:{type:"MARK_MST_EDGE",edgeId:"45"},queue:["1-2(3)","2-3(4)","3-5(4)","2-4(5)","3-4(6)","1-3(7)"],description:"Union(4,5). Components: {1},{2},{3},{4,5}."},
    {label:"Consider 1-2",action:{type:"HIGHLIGHT_EDGE",edgeIds:["12"]},queue:["2-3(4)","3-5(4)","2-4(5)","3-4(6)","1-3(7)"],description:"Find(1)≠Find(2) → safe."},
    {label:"Add 1-2",action:{type:"MARK_MST_EDGE",edgeId:"12"},queue:["2-3(4)","3-5(4)","2-4(5)","3-4(6)","1-3(7)"],description:"Union(1,2). Components: {1,2},{3},{4,5}."},
    {label:"Consider 2-3",action:{type:"HIGHLIGHT_EDGE",edgeIds:["23"]},queue:["3-5(4)","2-4(5)","3-4(6)","1-3(7)"],description:"Find(2)≠Find(3) → safe."},
    {label:"Add 2-3",action:{type:"MARK_MST_EDGE",edgeId:"23"},queue:["3-5(4)","2-4(5)","3-4(6)","1-3(7)"],description:"Union(2,3). Components: {1,2,3},{4,5}."},
    {label:"Consider 3-5",action:{type:"HIGHLIGHT_EDGE",edgeIds:["35"]},queue:["2-4(5)","3-4(6)","1-3(7)"],description:"Find(3)≠Find(5) → safe."},
    {label:"Add 3-5 — MST done!",action:{type:"MARK_MST_EDGE",edgeId:"35"},queue:["2-4(5)","3-4(6)","1-3(7)"],description:"Union(3,5). {1,2,3,4,5} → n-1=4 edges → MST complete!"},
    {label:"Reject 2-4 (cycle)",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"24",label:"cycle"},queue:["3-4(6)","1-3(7)"],description:"Find(2)=Find(4) → same component → reject."},
    {label:"Kruskal complete",action:{type:"NOOP"},queue:[],description:"MST: 4-5(2), 1-2(3), 2-3(4), 3-5(4). Total=13 ✓"},
  ],
};

export const BELLMAN_FORD = {
  meta: { name: "Bellman-Ford", fullName: "Bellman-Ford Algorithm", complexity: "Θ(n · m)", queueLabel: "Iteration",
    legend: [{color:"#475569",label:"d=∞"},{color:"#EF9F27",label:"Relaxed"},{color:"#378ADD",label:"Finalized"},{color:"#1D9E75",label:"Active edge"}] },
  graph: {
    nodes: [{id:"S",x:70,y:175},{id:"A",x:190,y:55},{id:"B",x:300,y:175},{id:"C",x:190,y:295},{id:"D",x:190,y:175}],
    edges: [{id:"SA",from:"S",to:"A",weight:6,directed:true},{id:"SD",from:"S",to:"D",weight:7,directed:true},{id:"AD",from:"A",to:"D",weight:8,directed:true},{id:"AB",from:"A",to:"B",weight:-4,directed:true},{id:"DB",from:"D",to:"B",weight:-3,directed:true},{id:"DC",from:"D",to:"C",weight:9,directed:true},{id:"BC",from:"B",to:"C",weight:4,directed:true},{id:"CB",from:"C",to:"B",weight:2,directed:true},{id:"CA",from:"C",to:"A",weight:2,directed:true}],
  },
  steps: [
    {label:"Init",action:{type:"NOOP"},nodeLabels:{S:"d=0",A:"d=∞",B:"d=∞",C:"d=∞",D:"d=∞"},queue:["Pass 1/4"],description:"d[S]=0, d[v]=∞. Will do n-1=4 relaxation passes."},
    {label:"Relax S→A",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"SA",label:"6"},nodeLabels:{S:"d=0",A:"d=6",B:"d=∞",C:"d=∞",D:"d=∞"},queue:["Pass 1/4"],description:"Pass 1 — d[A]=0+6=6."},
    {label:"Relax S→D",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"SD",label:"7"},nodeLabels:{S:"d=0",A:"d=6",B:"d=∞",C:"d=∞",D:"d=7"},queue:["Pass 1/4"],description:"d[D]=0+7=7."},
    {label:"Relax A→B (neg!)",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"AB",label:"2"},nodeLabels:{S:"d=0",A:"d=6",B:"d=2",C:"d=∞",D:"d=7"},queue:["Pass 1/4"],description:"d[B]=6+(-4)=2. Negative weight edge!"},
    {label:"D→B skip",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"DB",label:"skip"},nodeLabels:{S:"d=0",A:"d=6",B:"d=2",C:"d=∞",D:"d=7"},queue:["Pass 1/4"],description:"7-3=4 > d[B]=2. No improvement."},
    {label:"Relax D→C",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"DC",label:"16"},nodeLabels:{S:"d=0",A:"d=6",B:"d=2",C:"d=16",D:"d=7"},queue:["Pass 1/4"],description:"d[C]=7+9=16."},
    {label:"Relax B→C",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"BC",label:"6"},nodeLabels:{S:"d=0",A:"d=6",B:"d=2",C:"d=6",D:"d=7"},queue:["Pass 2/4"],description:"d[C]=2+4=6 < 16. Improvement!"},
    {label:"C→A skip",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"CA",label:"skip"},nodeLabels:{S:"d=0",A:"d=6",B:"d=2",C:"d=6",D:"d=7"},queue:["Pass 2/4"],description:"Pass 2 — 6+2=8 > d[A]=6. Skip."},
    {label:"C→B skip",action:{type:"UPDATE_EDGE_WEIGHT",edgeId:"CB",label:"skip"},nodeLabels:{S:"d=0",A:"d=6",B:"d=2",C:"d=6",D:"d=7"},queue:["Pass 3/4"],description:"6+2=8 > d[B]=2. Skip."},
    {label:"Passes 3&4 no change",action:{type:"NOOP"},nodeLabels:{S:"d=0",A:"d=6",B:"d=2",C:"d=6",D:"d=7"},queue:["Done"],description:"No changes in passes 3 and 4. Converged."},
    {label:"Bellman-Ford complete",action:{type:"MARK_VISITED",nodeId:"S"},nodeLabels:{S:"d=0",A:"d=6",B:"d=2",C:"d=6",D:"d=7"},queue:[],description:"Paths from S: A=6, B=2, C=6, D=7. No negative cycles ✓"},
  ],
};

export const REC_MULT = {
  meta: { name: "Karatsuba", fullName: "Recursive Multiplication (Karatsuba)", complexity: "Θ(n^1.585)", queueLabel: "Call stack",
    legend: [{color:"#475569",label:"Pending"},{color:"#1D9E75",label:"Active"},{color:"#378ADD",label:"Computed"}] },
  graph: {
    nodes: [{id:"ROOT",x:155,y:45,label:"x·y"},{id:"AC",x:70,y:155,label:"ac"},{id:"BD",x:155,y:155,label:"bd"},{id:"MID",x:255,y:155,label:"(a+b)(c+d)"},{id:"RES",x:155,y:295,label:"result"}],
    edges: [{id:"r_ac",from:"ROOT",to:"AC",directed:true},{id:"r_bd",from:"ROOT",to:"BD",directed:true},{id:"r_mid",from:"ROOT",to:"MID",directed:true},{id:"ac_r",from:"AC",to:"RES",directed:true},{id:"bd_r",from:"BD",to:"RES",directed:true},{id:"m_r",from:"MID",to:"RES",directed:true}],
  },
  steps: [
    {label:"Split numbers",action:{type:"HIGHLIGHT_NODE",nodeId:"ROOT",color:"gray"},queue:["RecMult(1234,5678)"],description:"x=1234, y=5678, n=4. Split: a=12, b=34, c=56, d=78. Need 3 recursive calls."},
    {label:"Compute ac",action:{type:"HIGHLIGHT_EDGE",edgeIds:["r_ac"]},queue:["RecMult(12,56)"],description:"z1 = Karatsuba(a,c) = Karatsuba(12, 56)."},
    {label:"ac = 672",action:{type:"MARK_VISITED",nodeId:"AC"},nodeLabels:{AC:"672"},queue:["RecMult(34,78)"],description:"z1 = 12×56 = 672."},
    {label:"Compute bd",action:{type:"HIGHLIGHT_EDGE",edgeIds:["r_bd"]},queue:["RecMult(34,78)"],description:"z2 = Karatsuba(b,d) = Karatsuba(34, 78)."},
    {label:"bd = 2652",action:{type:"MARK_VISITED",nodeId:"BD"},nodeLabels:{BD:"2652"},queue:["RecMult(46,134)"],description:"z2 = 34×78 = 2652."},
    {label:"Compute (a+b)(c+d)",action:{type:"HIGHLIGHT_EDGE",edgeIds:["r_mid"]},queue:["RecMult(46,134)"],description:"z3 = Karatsuba(46, 134). Key insight: only 3 multiplications needed!"},
    {label:"z3 = 6164",action:{type:"MARK_VISITED",nodeId:"MID"},nodeLabels:{MID:"6164"},queue:["Combine"],description:"z3=6164. Middle: ad+bc = 6164-672-2652 = 2840."},
    {label:"Combine",action:{type:"HIGHLIGHT_EDGE",edgeIds:["ac_r","bd_r","m_r"]},queue:["Combine"],description:"result = 672·10⁴ + 2840·10² + 2652 = 6720000+284000+2652."},
    {label:"Karatsuba complete",action:{type:"MARK_VISITED",nodeId:"RES"},nodeLabels:{RES:"7006652"},queue:[],description:"1234×5678 = 7,006,652. Θ(n^1.585) vs Θ(n²) naive ✓"},
  ],
};

export const ALL_ALGORITHMS = [BFS, DFS, TOPO, DIJKSTRA, PRIM, KRUSKAL, BELLMAN_FORD, REC_MULT];
