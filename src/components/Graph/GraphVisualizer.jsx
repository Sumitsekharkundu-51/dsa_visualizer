import React, { useState, useCallback, useRef } from 'react';
import { graphBFS, graphDFS, DEFAULT_GRAPH } from '../../algorithms/graph';

export default function GraphVisualizer() {
  const [algorithm, setAlgorithm] = useState('bfs');
  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(5);
  const [startNode, setStartNode] = useState(0);
  const runningRef = useRef(false);

  const graph = DEFAULT_GRAPH;
  const adjacency = {};
  graph.edges.forEach(([a, b]) => {
    if (!adjacency[a]) adjacency[a] = [];
    if (!adjacency[b]) adjacency[b] = [];
    adjacency[a].push(b);
    adjacency[b].push(a);
  });

  const currentStep = stepIndex >= 0 && stepIndex < steps.length ? steps[stepIndex] : null;
  const visitedSet = currentStep ? new Set(currentStep.visited) : new Set();

  const reset = useCallback(() => {
    runningRef.current = false;
    setIsRunning(false);
    setSteps([]);
    setStepIndex(-1);
  }, []);

  const play = useCallback(async () => {
    if (isRunning) return;
    const allSteps = algorithm === 'bfs' ? graphBFS(adjacency, startNode) : graphDFS(adjacency, startNode);
    setSteps(allSteps);
    runningRef.current = true;
    setIsRunning(true);
    const delay = Math.max(200, 1200 - speed * 100);

    for (let i = 0; i < allSteps.length; i++) {
      if (!runningRef.current) return;
      setStepIndex(i);
      await new Promise(r => setTimeout(r, delay));
    }
    setIsRunning(false);
    runningRef.current = false;
  }, [isRunning, algorithm, startNode, adjacency, speed]);

  const step = useCallback(() => {
    if (isRunning) return;
    let allSteps = steps;
    if (!allSteps.length) {
      allSteps = algorithm === 'bfs' ? graphBFS(adjacency, startNode) : graphDFS(adjacency, startNode);
      setSteps(allSteps);
    }
    const next = stepIndex + 1;
    if (next < allSteps.length) setStepIndex(next);
  }, [isRunning, steps, stepIndex, algorithm, startNode, adjacency]);

  const getNodeColor = (id) => {
    if (!currentStep) return id === startNode ? '#10d97a' : '#1a1a2e';
    if (currentStep.current === id) return '#00d4ff';
    if (visitedSet.has(id)) return '#8b5cf6';
    if (id === startNode) return '#10d97a';
    return '#1a1a2e';
  };

  const getEdgeColor = (a, b) => {
    if (!currentStep) return '#2d2d5a';
    if (visitedSet.has(a) && visitedSet.has(b)) return '#8b5cf660';
    return '#2d2d5a';
  };

  const nodeMap = {};
  graph.nodes.forEach(n => { nodeMap[n.id] = n; });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {[['bfs','BFS'],['dfs','DFS']].map(([key, label]) => (
          <button key={key} onClick={() => { setAlgorithm(key); reset(); }}
            className={`px-4 py-2 rounded-lg font-display text-sm font-semibold transition-all ${algorithm === key ? 'bg-accent-green text-bg-primary' : 'bg-bg-card border border-border-dim text-slate-400 hover:border-accent-green'}`}
            style={algorithm===key?{boxShadow:'0 0 12px rgba(16,217,122,0.3)'}:{}}>
            {label}
          </button>
        ))}
        <div className="flex items-center gap-2 ml-4">
          <label className="text-xs text-slate-500 font-mono">Start Node</label>
          <select value={startNode} onChange={e => { setStartNode(+e.target.value); reset(); }}
            className="bg-bg-card border border-border-dim text-slate-300 rounded-lg px-3 py-1.5 text-sm font-mono">
            {graph.nodes.map(n => <option key={n.id} value={n.id}>{n.id}</option>)}
          </select>
        </div>
      </div>

      <div className="bg-bg-card border border-border-dim rounded-xl p-4 flex flex-wrap gap-3 items-center">
        <button onClick={play} disabled={isRunning}
          className="px-5 py-2 bg-accent-green text-bg-primary font-display font-bold rounded-lg text-sm disabled:opacity-40"
          style={{boxShadow:'0 0 12px rgba(16,217,122,0.3)'}}>
          ▶ Play
        </button>
        <button onClick={() => { runningRef.current = false; setIsRunning(false); }}
          className="px-4 py-2 bg-bg-hover border border-border-dim text-slate-400 rounded-lg text-sm hover:border-accent-yellow transition-all">
          ⏸ Pause
        </button>
        <button onClick={step} disabled={isRunning}
          className="px-4 py-2 bg-bg-hover border border-border-dim text-slate-400 rounded-lg text-sm disabled:opacity-40">
          ⏭ Step
        </button>
        <button onClick={reset}
          className="px-4 py-2 bg-bg-hover border border-border-dim text-slate-400 rounded-lg text-sm hover:border-accent-red transition-all">
          Reset
        </button>
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-500 font-mono uppercase">Speed</label>
          <input type="range" min="1" max="10" value={speed} onChange={e => setSpeed(+e.target.value)} className="w-20 accent-accent-green" />
        </div>
        {currentStep && (
          <div className="ml-auto text-sm font-mono text-accent-cyan">
            Step {stepIndex + 1} / {steps.length} — Visiting node <span className="text-accent-cyan font-bold">{currentStep.current}</span>
          </div>
        )}
      </div>

      {/* SVG Graph */}
      <div className="bg-bg-card border border-border-dim rounded-xl overflow-hidden">
        <svg width="100%" viewBox="0 0 600 530" className="w-full">
          {/* Edges */}
          {graph.edges.map(([a, b], i) => {
            const na = nodeMap[a], nb = nodeMap[b];
            return (
              <line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
                stroke={getEdgeColor(a, b)} strokeWidth="2" />
            );
          })}
          {/* Nodes */}
          {graph.nodes.map(node => {
            const color = getNodeColor(node.id);
            const isActive = currentStep?.current === node.id;
            return (
              <g key={node.id}>
                <circle cx={node.x} cy={node.y} r={isActive ? 24 : 20}
                  fill={color} stroke={isActive ? '#00d4ff' : '#2d2d5a'} strokeWidth={isActive ? 3 : 1.5}
                  style={{filter: isActive ? 'drop-shadow(0 0 8px rgba(0,212,255,0.6))' : 'none', transition: 'all 0.3s ease'}} />
                <text x={node.x} y={node.y} textAnchor="middle" dominantBaseline="central"
                  fill="white" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                  {node.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Visited order */}
      {currentStep && (
        <div className="bg-bg-card border border-border-dim rounded-xl p-4">
          <div className="text-xs font-mono text-slate-500 uppercase mb-2">Traversal Order</div>
          <div className="flex flex-wrap gap-2">
            {currentStep.visited.map((id, i) => (
              <div key={i} className="flex items-center gap-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-mono font-bold ${id === currentStep.current ? 'bg-accent-cyan text-bg-primary' : 'bg-accent-purple/30 text-accent-purple border border-accent-purple/40'}`}>
                  {id}
                </div>
                {i < currentStep.visited.length - 1 && <span className="text-slate-600 text-xs">→</span>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
