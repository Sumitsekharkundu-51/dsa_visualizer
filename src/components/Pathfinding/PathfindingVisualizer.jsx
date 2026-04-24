import React, { useState, useCallback, useRef } from 'react';
import { bfs, dfs, dijkstra, astar, PATH_ALGO_INFO } from '../../algorithms/pathfinding';

const ROWS = 20, COLS = 40;
const createGrid = () => Array.from({ length: ROWS }, (_, r) =>
  Array.from({ length: COLS }, (_, c) => ({ row: r, col: c, isWall: false }))
);

const START = { row: 10, col: 5 };
const END = { row: 10, col: 34 };

const ALGOS = { bfs, dfs, dijkstra, astar };

export default function PathfindingVisualizer() {
  const [grid, setGrid] = useState(createGrid);
  const [algorithm, setAlgorithm] = useState('bfs');
  const [visited, setVisited] = useState(new Set());
  const [path, setPath] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(5);
  const [mode, setMode] = useState('wall'); // 'wall' | 'start' | 'end'
  const [startNode, setStartNode] = useState(START);
  const [endNode, setEndNode] = useState(END);
  const [stats, setStats] = useState({ visited: 0, pathLen: 0 });
  const isDrawing = useRef(false);
  const runningRef = useRef(false);

  const reset = useCallback(() => {
    runningRef.current = false;
    setIsRunning(false);
    setGrid(createGrid());
    setVisited(new Set());
    setPath([]);
    setStartNode(START);
    setEndNode(END);
    setStats({ visited: 0, pathLen: 0 });
  }, []);

  const clearPaths = useCallback(() => {
    runningRef.current = false;
    setIsRunning(false);
    setVisited(new Set());
    setPath([]);
    setStats({ visited: 0, pathLen: 0 });
  }, []);

  const cellKey = (r, c) => `${r},${c}`;

  const handleCellInteract = useCallback((row, col) => {
    if (isRunning) return;
    if (mode === 'start') { setStartNode({ row, col }); return; }
    if (mode === 'end') { setEndNode({ row, col }); return; }
    setGrid(prev => {
      const newGrid = prev.map(r => r.map(c => ({ ...c })));
      if ((row === startNode.row && col === startNode.col) || (row === endNode.row && col === endNode.col)) return newGrid;
      newGrid[row][col].isWall = !newGrid[row][col].isWall;
      return newGrid;
    });
  }, [isRunning, mode, startNode, endNode]);

  const visualize = useCallback(async () => {
    if (isRunning) return;
    clearPaths();
    runningRef.current = true;
    setIsRunning(true);
    const delay = Math.max(5, 60 - speed * 5);

    const result = ALGOS[algorithm](grid, startNode, endNode);
    const visitedSet = new Set();

    for (const node of result.visited) {
      if (!runningRef.current) break;
      visitedSet.add(cellKey(node.row, node.col));
      setVisited(new Set(visitedSet));
      await new Promise(r => setTimeout(r, delay));
    }

    if (runningRef.current) {
      const pathSet = result.path.map(n => cellKey(n.row, n.col));
      for (let i = 0; i < pathSet.length; i++) {
        if (!runningRef.current) break;
        setPath(pathSet.slice(0, i + 1));
        await new Promise(r => setTimeout(r, delay * 3));
      }
      setStats({ visited: result.visited.length, pathLen: result.path.length });
    }

    setIsRunning(false);
    runningRef.current = false;
  }, [isRunning, algorithm, grid, startNode, endNode, speed, clearPaths]);

  const getCellClass = useCallback((row, col) => {
    const k = cellKey(row, col);
    if (row === startNode.row && col === startNode.col) return 'bg-accent-green';
    if (row === endNode.row && col === endNode.col) return 'bg-accent-red';
    if (grid[row][col].isWall) return 'bg-slate-600';
    if (path.includes(k)) return 'bg-accent-yellow';
    if (visited.has(k)) return 'bg-accent-purple/50';
    return 'bg-bg-secondary';
  }, [grid, startNode, endNode, path, visited]);

  const info = PATH_ALGO_INFO[algorithm];

  return (
    <div className="flex flex-col gap-4">
      {/* Algorithm selector */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(PATH_ALGO_INFO).map(([key, info]) => (
          <button key={key} onClick={() => { setAlgorithm(key); clearPaths(); }}
            className={`px-4 py-2 rounded-lg font-display text-sm font-semibold transition-all ${algorithm === key ? 'bg-accent-purple text-white shadow-lg' : 'bg-bg-card border border-border-dim text-slate-400 hover:border-accent-purple hover:text-accent-purple'}`}
            style={algorithm === key ? {boxShadow:'0 0 12px rgba(139,92,246,0.4)'} : {}}>
            {info.name}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="bg-bg-card border border-border-dim rounded-xl p-4 flex flex-wrap gap-3 items-center">
        <button onClick={visualize} disabled={isRunning}
          className="px-5 py-2 bg-accent-purple text-white font-display font-bold rounded-lg text-sm hover:brightness-110 transition-all disabled:opacity-40 flex items-center gap-2"
          style={{boxShadow:'0 0 12px rgba(139,92,246,0.3)'}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
          Visualize
        </button>
        <button onClick={clearPaths} className="px-4 py-2 bg-bg-hover border border-border-dim text-slate-400 rounded-lg text-sm hover:border-accent-yellow transition-all">
          Clear Path
        </button>
        <button onClick={reset} className="px-4 py-2 bg-bg-hover border border-border-dim text-slate-400 rounded-lg text-sm hover:border-accent-red transition-all">
          Reset Grid
        </button>
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-500 font-mono uppercase">Speed</label>
          <input type="range" min="1" max="10" value={speed} onChange={e => setSpeed(+e.target.value)} className="w-20 accent-accent-purple" />
        </div>
        <div className="flex gap-2 ml-auto">
          {[['wall','🧱 Wall'],['start','🟢 Start'],['end','🔴 End']].map(([m, label]) => (
            <button key={m} onClick={() => setMode(m)}
              className={`px-3 py-1.5 rounded-lg text-xs font-display transition-all ${mode===m ? 'bg-accent-cyan text-bg-primary font-bold' : 'bg-bg-hover text-slate-400 border border-border-dim'}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="flex gap-4">
        {[['Visited',stats.visited,'#8b5cf6'],['Path Length',stats.pathLen,'#fbbf24']].map(([label,val,color]) => (
          <div key={label} className="bg-bg-card border border-border-dim rounded-lg px-4 py-2 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full" style={{backgroundColor:color}}/>
            <span className="text-xs text-slate-500 font-mono uppercase">{label}:</span>
            <span className="text-lg font-display font-bold" style={{color}}>{val || 0}</span>
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="bg-bg-card border border-border-dim rounded-xl p-3 overflow-auto">
        <div
          className="grid gap-px select-none cursor-pointer"
          style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
          onMouseLeave={() => { isDrawing.current = false; }}
        >
          {grid.map((row, r) => row.map((cell, c) => (
            <div key={`${r},${c}`}
              className={`aspect-square rounded-sm transition-all duration-75 ${getCellClass(r, c)}`}
              style={{ minWidth: 14, minHeight: 14 }}
              onMouseDown={() => { isDrawing.current = true; handleCellInteract(r, c); }}
              onMouseEnter={() => { if (isDrawing.current && mode === 'wall') handleCellInteract(r, c); }}
              onMouseUp={() => { isDrawing.current = false; }}
            />
          )))}
        </div>
      </div>

      {/* Legend + Info */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-bg-card border border-border-dim rounded-xl p-4">
          <div className="text-xs font-mono text-slate-500 uppercase mb-3">Legend</div>
          <div className="flex flex-wrap gap-3 text-xs font-mono">
            {[['Start','#10d97a'],['End','#f43f5e'],['Wall','#475569'],['Visited','rgba(139,92,246,0.6)'],['Path','#fbbf24']].map(([label,color]) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-sm" style={{backgroundColor:color}}/>
                <span className="text-slate-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-bg-card border border-border-dim rounded-xl p-4">
          <div className="text-xs font-mono text-slate-500 uppercase mb-2">{info.name}</div>
          <div className="flex gap-4 mb-2">
            <span className="text-xs text-accent-cyan font-mono">{info.time}</span>
            <span className="text-xs text-accent-purple font-mono">{info.space}</span>
          </div>
          <p className="text-xs text-slate-400">{info.desc}</p>
        </div>
      </div>
    </div>
  );
}
