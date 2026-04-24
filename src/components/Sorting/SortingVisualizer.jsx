import React, { useState, useEffect, useRef, useCallback } from 'react';
import { bubbleSort, selectionSort, insertionSort, mergeSort, quickSort, ALGO_INFO } from '../../algorithms/sorting';
import { generateArray, speedToDelay, SORT_COLORS } from '../../utils/helpers';
import ControlPanel from '../Controls/ControlPanel';

const ALGORITHMS = { bubble: bubbleSort, selection: selectionSort, insertion: insertionSort, merge: mergeSort, quick: quickSort };

export default function SortingVisualizer() {
  const [arraySize, setArraySize] = useState(40);
  const [array, setArray] = useState(() => generateArray(40));
  const [algorithm, setAlgorithm] = useState('bubble');
  const [speed, setSpeed] = useState(5);
  const [isRunning, setIsRunning] = useState(false);
  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(-1);
  const [highlights, setHighlights] = useState({});
  const [sortedIndices, setSortedIndices] = useState(new Set());
  const [stats, setStats] = useState({ comparisons: 0, swaps: 0 });
  const [currentArray, setCurrentArray] = useState(null);
  const runningRef = useRef(false);
  const stepRef = useRef(0);

  const reset = useCallback(() => {
    runningRef.current = false;
    setIsRunning(false);
    const arr = generateArray(arraySize);
    setArray(arr);
    setCurrentArray(null);
    setSteps([]);
    setStepIndex(-1);
    setHighlights({});
    setSortedIndices(new Set());
    setStats({ comparisons: 0, swaps: 0 });
    stepRef.current = 0;
  }, [arraySize]);

  useEffect(() => { reset(); }, [arraySize]);

  const getSteps = useCallback(() => {
    return ALGORITHMS[algorithm]([...array]);
  }, [algorithm, array]);

  const applyStep = useCallback((allSteps, idx, statsRef) => {
    if (idx >= allSteps.length) return false;
    const step = allSteps[idx];
    setCurrentArray([...step.array]);
    const h = {};
    step.indices.forEach(i => { h[i] = step.type; });
    setHighlights(h);
    if (step.type === 'sorted') {
      setSortedIndices(prev => { const s = new Set(prev); step.indices.forEach(i => s.add(i)); return s; });
    }
    if (step.type === 'compare') statsRef.comparisons++;
    if (step.type === 'swap') statsRef.swaps++;
    setStats({ comparisons: statsRef.comparisons, swaps: statsRef.swaps });
    return true;
  }, []);

  const play = useCallback(async () => {
    if (isRunning) return;
    runningRef.current = true;
    setIsRunning(true);
    const allSteps = stepRef.current === 0 ? getSteps() : steps;
    if (stepRef.current === 0) setSteps(allSteps);
    const statsRef = { comparisons: stats.comparisons, swaps: stats.swaps };

    for (let i = stepRef.current; i < allSteps.length; i++) {
      if (!runningRef.current) { stepRef.current = i; return; }
      applyStep(allSteps, i, statsRef);
      setStepIndex(i);
      await new Promise(r => setTimeout(r, speedToDelay(speed)));
    }
    setIsRunning(false);
    runningRef.current = false;
    stepRef.current = 0;
  }, [isRunning, steps, speed, stats, getSteps, applyStep]);

  const pause = useCallback(() => {
    runningRef.current = false;
    setIsRunning(false);
  }, []);

  const step = useCallback(() => {
    if (isRunning) return;
    const allSteps = steps.length ? steps : getSteps();
    if (!steps.length) setSteps(allSteps);
    const idx = stepRef.current;
    if (idx < allSteps.length) {
      const statsRef = { comparisons: stats.comparisons, swaps: stats.swaps };
      applyStep(allSteps, idx, statsRef);
      setStepIndex(idx);
      stepRef.current = idx + 1;
    }
  }, [isRunning, steps, stats, getSteps, applyStep]);

  const displayArray = currentArray || array;
  const maxVal = Math.max(...displayArray);
  const info = ALGO_INFO[algorithm];

  const getBarColor = (i) => {
    if (sortedIndices.has(i) && !highlights[i]) return SORT_COLORS.sorted;
    const h = highlights[i];
    if (h === 'compare') return SORT_COLORS.compare;
    if (h === 'swap') return SORT_COLORS.swap;
    if (h === 'sorted') return SORT_COLORS.sorted;
    if (h === 'overwrite') return SORT_COLORS.overwrite;
    return SORT_COLORS.default;
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Algorithm selector */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(ALGO_INFO).map(([key, info]) => (
          <button key={key} onClick={() => { setAlgorithm(key); reset(); }}
            className={`px-4 py-2 rounded-lg font-display text-sm font-semibold transition-all ${algorithm === key ? 'bg-accent-cyan text-bg-primary shadow-lg' : 'bg-bg-card border border-border-dim text-slate-400 hover:border-accent-cyan hover:text-accent-cyan'}`}
            style={algorithm === key ? {boxShadow:'0 0 12px rgba(0,212,255,0.3)'} : {}}>
            {info.name}
          </button>
        ))}
      </div>

      {/* Controls */}
      <ControlPanel isRunning={isRunning} onPlay={play} onPause={pause} onReset={reset} onStep={step}
        speed={speed} onSpeedChange={setSpeed} stats={stats}>
        <div className="flex items-center gap-3">
          <label className="text-xs text-slate-500 font-mono uppercase tracking-wider">Size</label>
          <input type="range" min="10" max="80" value={arraySize} onChange={e => setArraySize(+e.target.value)}
            disabled={isRunning} className="w-24 accent-accent-purple" />
          <span className="text-xs text-accent-purple font-mono w-6">{arraySize}</span>
        </div>
        <button onClick={reset} disabled={isRunning}
          className="px-4 py-2 bg-bg-hover border border-border-dim text-slate-400 rounded-lg text-sm hover:border-accent-green hover:text-accent-green transition-all disabled:opacity-40 ml-1">
          ⟳ New Array
        </button>
      </ControlPanel>

      {/* Visualization */}
      <div className="bg-bg-card border border-border-dim rounded-xl p-4 h-64 flex items-end gap-px overflow-hidden">
        {displayArray.map((val, i) => (
          <div key={i} className="flex-1 rounded-t-sm transition-all duration-75"
            style={{ height: `${(val / maxVal) * 100}%`, backgroundColor: getBarColor(i), minWidth: 2 }} />
        ))}
      </div>

      {/* Legend */}
      <div className="flex gap-4 text-xs font-mono flex-wrap">
        {[['Default','#3b82f6'],['Comparing','#fbbf24'],['Swapping','#f43f5e'],['Sorted','#10d97a'],['Overwrite','#fb923c']].map(([label, color]) => (
          <div key={label} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm" style={{backgroundColor:color}}/>
            <span className="text-slate-500">{label}</span>
          </div>
        ))}
      </div>

      {/* Info Panel */}
      <div className="bg-bg-card border border-border-dim rounded-xl p-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[['Worst','⏱',info.time],['Best','⚡',info.best],['Space','💾',info.space],['Steps','👣',steps.length || '—']].map(([label, icon, val]) => (
          <div key={label} className="text-center">
            <div className="text-xs text-slate-500 font-mono uppercase mb-1">{icon} {label}</div>
            <div className="text-lg font-display font-bold text-accent-cyan">{val}</div>
          </div>
        ))}
        <div className="col-span-2 md:col-span-4 text-sm text-slate-400 border-t border-border-dim pt-3 mt-1">
          {info.desc}
        </div>
      </div>
    </div>
  );
}
