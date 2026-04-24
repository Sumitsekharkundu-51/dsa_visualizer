import React, { useState } from 'react';

export default function StackQueueVisualizer() {
  const [mode, setMode] = useState('stack');
  const [stack, setStack] = useState([30, 20, 10]);
  const [queue, setQueue] = useState([10, 20, 30]);
  const [inputVal, setInputVal] = useState('');
  const [lastOp, setLastOp] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(-1);

  const items = mode === 'stack' ? stack : queue;
  const setItems = mode === 'stack' ? setStack : setQueue;

  const animate = async (op, idx) => {
    setAnimating(true);
    setLastOp(op);
    setHighlightIdx(idx);
    await new Promise(r => setTimeout(r, 500));
    setHighlightIdx(-1);
    setAnimating(false);
  };

  const handlePush = async () => {
    const v = parseInt(inputVal);
    if (isNaN(v)) return;
    if (mode === 'stack') {
      setStack(prev => [...prev, v]);
      await animate('push', stack.length);
    } else {
      setQueue(prev => [...prev, v]);
      await animate('enqueue', queue.length);
    }
    setInputVal('');
  };

  const handlePop = async () => {
    if (!items.length) return;
    if (mode === 'stack') {
      await animate('pop', stack.length - 1);
      setStack(prev => prev.slice(0, -1));
    } else {
      await animate('dequeue', 0);
      setQueue(prev => prev.slice(1));
    }
  };

  const opLabel = mode === 'stack' ? ['Push','Pop'] : ['Enqueue','Dequeue'];

  return (
    <div className="flex flex-col gap-4">
      {/* Mode selector */}
      <div className="flex gap-2">
        {[['stack','📚 Stack'],['queue','🚶 Queue']].map(([m, label]) => (
          <button key={m} onClick={() => setMode(m)}
            className={`px-5 py-2 rounded-lg font-display text-sm font-semibold transition-all ${mode===m ? 'bg-accent-cyan text-bg-primary' : 'bg-bg-card border border-border-dim text-slate-400 hover:border-accent-cyan'}`}
            style={mode===m?{boxShadow:'0 0 12px rgba(0,212,255,0.3)'}:{}}>
            {label}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="bg-bg-card border border-border-dim rounded-xl p-4 flex flex-wrap gap-3 items-center">
        <input type="number" value={inputVal} onChange={e => setInputVal(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handlePush()}
          placeholder="Enter value..."
          className="bg-bg-hover border border-border-bright text-slate-300 rounded-lg px-3 py-2 text-sm font-mono w-36 focus:outline-none focus:border-accent-cyan transition-colors" />
        <button onClick={handlePush} disabled={animating || !inputVal}
          className="px-5 py-2 bg-accent-green text-bg-primary font-display font-bold rounded-lg text-sm disabled:opacity-40"
          style={{boxShadow:'0 0 12px rgba(16,217,122,0.3)'}}>
          + {opLabel[0]}
        </button>
        <button onClick={handlePop} disabled={animating || !items.length}
          className="px-5 py-2 bg-accent-red text-white font-display font-bold rounded-lg text-sm disabled:opacity-40"
          style={{boxShadow:'0 0 12px rgba(244,63,94,0.3)'}}>
          − {opLabel[1]}
        </button>
        <button onClick={() => setItems([])}
          className="px-4 py-2 bg-bg-hover border border-border-dim text-slate-400 rounded-lg text-sm hover:border-accent-red transition-all">
          Clear
        </button>
        {lastOp && (
          <div className="ml-auto text-sm font-mono">
            Last op: <span className="text-accent-cyan font-bold">{lastOp.toUpperCase()}</span>
          </div>
        )}
      </div>

      {/* Visualization */}
      <div className="grid grid-cols-2 gap-6">
        {/* Stack/Queue visual */}
        <div className="bg-bg-card border border-border-dim rounded-xl p-6">
          <div className="text-xs font-mono text-slate-500 uppercase mb-4 flex items-center gap-2">
            <span className="text-accent-cyan">●</span>
            {mode === 'stack' ? 'Stack (LIFO — Last In First Out)' : 'Queue (FIFO — First In First Out)'}
          </div>

          {mode === 'stack' ? (
            <div className="flex flex-col-reverse gap-2">
              {items.map((val, i) => {
                const isTop = i === items.length - 1;
                const isHighlit = i === highlightIdx;
                return (
                  <div key={i} className={`flex items-center gap-3 rounded-lg px-4 py-3 border transition-all duration-300 ${
                    isHighlit ? 'bg-accent-cyan/20 border-accent-cyan scale-105' :
                    isTop ? 'bg-accent-purple/20 border-accent-purple' :
                    'bg-bg-hover border-border-dim'
                  }`}>
                    <span className="text-xs text-slate-500 font-mono w-6">{i}</span>
                    <span className="text-lg font-display font-bold text-white flex-1 text-center">{val}</span>
                    {isTop && <span className="text-xs text-accent-purple font-mono bg-accent-purple/20 px-2 py-0.5 rounded">TOP</span>}
                  </div>
                );
              })}
              {!items.length && <div className="text-center text-slate-600 font-mono text-sm py-8">Stack is empty</div>}
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {items.map((val, i) => {
                const isFront = i === 0;
                const isBack = i === items.length - 1;
                const isHighlit = i === highlightIdx;
                return (
                  <div key={i} className={`flex items-center gap-3 rounded-lg px-4 py-3 border transition-all duration-300 ${
                    isHighlit ? 'bg-accent-cyan/20 border-accent-cyan scale-105' :
                    isFront ? 'bg-accent-green/20 border-accent-green' :
                    isBack ? 'bg-accent-orange/20 border-accent-orange' :
                    'bg-bg-hover border-border-dim'
                  }`}>
                    <span className="text-xs text-slate-500 font-mono w-6">{i}</span>
                    <span className="text-lg font-display font-bold text-white flex-1 text-center">{val}</span>
                    {isFront && <span className="text-xs text-accent-green font-mono bg-accent-green/20 px-2 py-0.5 rounded">FRONT</span>}
                    {isBack && !isFront && <span className="text-xs text-accent-orange font-mono bg-accent-orange/20 px-2 py-0.5 rounded">BACK</span>}
                  </div>
                );
              })}
              {!items.length && <div className="text-center text-slate-600 font-mono text-sm py-8">Queue is empty</div>}
            </div>
          )}
        </div>

        {/* Info Panel */}
        <div className="flex flex-col gap-4">
          <div className="bg-bg-card border border-border-dim rounded-xl p-4">
            <div className="text-xs font-mono text-slate-500 uppercase mb-3">Operations</div>
            <div className="space-y-3 text-sm">
              {(mode === 'stack' ? [
                ['Push','Add element to top','O(1)','#10d97a'],
                ['Pop','Remove element from top','O(1)','#f43f5e'],
                ['Peek','View top element','O(1)','#fbbf24'],
                ['isEmpty','Check if empty','O(1)','#8b5cf6'],
              ] : [
                ['Enqueue','Add element to back','O(1)','#10d97a'],
                ['Dequeue','Remove element from front','O(1)','#f43f5e'],
                ['Front','View front element','O(1)','#fbbf24'],
                ['isEmpty','Check if empty','O(1)','#8b5cf6'],
              ]).map(([op, desc, complexity, color]) => (
                <div key={op} className="flex items-start gap-3 p-2 rounded-lg bg-bg-hover">
                  <span className="font-mono font-bold text-sm" style={{color}}>{op}</span>
                  <div className="flex-1">
                    <div className="text-slate-300 text-xs">{desc}</div>
                  </div>
                  <span className="text-xs font-mono text-slate-500 bg-bg-card px-2 py-0.5 rounded">{complexity}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-bg-card border border-border-dim rounded-xl p-4">
            <div className="text-xs font-mono text-slate-500 uppercase mb-2">Stats</div>
            <div className="flex gap-4">
              <div className="text-center flex-1">
                <div className="text-2xl font-display font-bold text-accent-cyan">{items.length}</div>
                <div className="text-xs text-slate-500 font-mono">Size</div>
              </div>
              <div className="text-center flex-1">
                <div className="text-2xl font-display font-bold text-accent-purple">{items[mode==='stack'?items.length-1:0] ?? '—'}</div>
                <div className="text-xs text-slate-500 font-mono">{mode==='stack'?'Top':'Front'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
