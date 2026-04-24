import React, { useState, useCallback, useRef } from 'react';
import { buildDefaultTree, inorder, preorder, postorder, getTreeLayout, getTreeEdges } from '../../algorithms/tree';

const TRAVERSALS = { inorder, preorder, postorder };

export default function TreeVisualizer() {
  const [traversal, setTraversal] = useState('inorder');
  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(5);
  const runningRef = useRef(false);

  const root = buildDefaultTree();
  const nodes = getTreeLayout(root, 300, 60, 120);
  const edges = getTreeEdges(root);
  const nodeMap = {};
  nodes.forEach(n => { nodeMap[n.id] = n; });

  const visitedIds = steps.slice(0, stepIndex + 1);
  const currentId = stepIndex >= 0 ? steps[stepIndex] : null;

  const reset = useCallback(() => {
    runningRef.current = false;
    setIsRunning(false);
    setSteps([]);
    setStepIndex(-1);
  }, []);

  const play = useCallback(async () => {
    if (isRunning) return;
    const allSteps = TRAVERSALS[traversal](root);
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
  }, [isRunning, traversal, speed]);

  const step = useCallback(() => {
    let allSteps = steps;
    if (!allSteps.length) {
      allSteps = TRAVERSALS[traversal](root);
      setSteps(allSteps);
    }
    const next = stepIndex + 1;
    if (next < allSteps.length) setStepIndex(next);
  }, [steps, stepIndex, traversal]);

  const getNodeColor = (id) => {
    if (id === currentId) return '#00d4ff';
    if (visitedIds.includes(id)) return '#8b5cf6';
    return '#1a1a2e';
  };

  const ORDER_DESCS = {
    inorder: 'Left → Root → Right — Produces sorted output for BST',
    preorder: 'Root → Left → Right — Used for copying/serializing trees',
    postorder: 'Left → Right → Root — Used for deleting trees, expression evaluation',
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {['inorder','preorder','postorder'].map(t => (
          <button key={t} onClick={() => { setTraversal(t); reset(); }}
            className={`px-4 py-2 rounded-lg font-display text-sm font-semibold capitalize transition-all ${traversal===t ? 'bg-accent-orange text-bg-primary' : 'bg-bg-card border border-border-dim text-slate-400 hover:border-accent-orange'}`}
            style={traversal===t?{boxShadow:'0 0 12px rgba(251,146,60,0.3)'}:{}}>
            {t}
          </button>
        ))}
      </div>

      <div className="bg-bg-card border border-border-dim rounded-xl p-4 flex flex-wrap gap-3 items-center">
        <button onClick={play} disabled={isRunning}
          className="px-5 py-2 bg-accent-orange text-bg-primary font-display font-bold rounded-lg text-sm disabled:opacity-40"
          style={{boxShadow:'0 0 12px rgba(251,146,60,0.3)'}}>
          ▶ Traverse
        </button>
        <button onClick={() => { runningRef.current = false; setIsRunning(false); }}
          className="px-4 py-2 bg-bg-hover border border-border-dim text-slate-400 rounded-lg text-sm hover:border-accent-yellow">
          ⏸ Pause
        </button>
        <button onClick={step} disabled={isRunning}
          className="px-4 py-2 bg-bg-hover border border-border-dim text-slate-400 rounded-lg text-sm disabled:opacity-40">
          ⏭ Step
        </button>
        <button onClick={reset}
          className="px-4 py-2 bg-bg-hover border border-border-dim text-slate-400 rounded-lg text-sm hover:border-accent-red">
          Reset
        </button>
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-500 font-mono uppercase">Speed</label>
          <input type="range" min="1" max="10" value={speed} onChange={e => setSpeed(+e.target.value)} className="w-20 accent-accent-orange" />
        </div>
      </div>

      {/* SVG Tree */}
      <div className="bg-bg-card border border-border-dim rounded-xl overflow-hidden">
        <svg width="100%" viewBox="0 0 600 320" className="w-full">
          {edges.map(([a, b], i) => {
            const na = nodeMap[a], nb = nodeMap[b];
            if (!na || !nb) return null;
            return <line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="#2d2d5a" strokeWidth="2" />;
          })}
          {nodes.map(node => {
            const color = getNodeColor(node.id);
            const isActive = node.id === currentId;
            return (
              <g key={node.id}>
                <circle cx={node.x} cy={node.y} r={isActive ? 26 : 22}
                  fill={color} stroke={isActive ? '#00d4ff' : '#2d2d5a'} strokeWidth={isActive ? 3 : 1.5}
                  style={{filter:isActive?'drop-shadow(0 0 10px rgba(0,212,255,0.7))':'none', transition:'all 0.3s ease'}} />
                <text x={node.x} y={node.y} textAnchor="middle" dominantBaseline="central"
                  fill="white" fontSize="14" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  {node.val}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Traversal order */}
      <div className="bg-bg-card border border-border-dim rounded-xl p-4">
        <div className="text-xs font-mono text-slate-500 uppercase mb-1 capitalize">{traversal} Traversal Order</div>
        <p className="text-xs text-slate-500 mb-3">{ORDER_DESCS[traversal]}</p>
        <div className="flex flex-wrap gap-2 items-center">
          {(steps.length ? steps : TRAVERSALS[traversal](root)).map((id, i) => (
            <React.Fragment key={i}>
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-mono font-bold transition-all ${
                i < stepIndex ? 'bg-accent-purple/40 text-accent-purple border border-accent-purple/50' :
                i === stepIndex ? 'bg-accent-cyan text-bg-primary scale-110' :
                'bg-bg-hover text-slate-500 border border-border-dim'
              }`}>{id}</div>
              {i < steps.length - 1 && <span className="text-slate-600 text-xs">→</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
