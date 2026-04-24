import React from 'react';

export default function ControlPanel({
  isRunning, onPlay, onPause, onReset, onStep,
  speed, onSpeedChange,
  children,
  stats,
}) {
  return (
    <div className="bg-bg-card border border-border-dim rounded-xl p-4 flex flex-wrap gap-4 items-center">
      <div className="flex gap-2">
        {!isRunning ? (
          <button onClick={onPlay}
            className="px-5 py-2 bg-accent-cyan text-bg-primary font-display font-bold rounded-lg text-sm hover:brightness-110 transition-all flex items-center gap-2 shadow-lg"
            style={{boxShadow:'0 0 12px rgba(0,212,255,0.4)'}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
            Play
          </button>
        ) : (
          <button onClick={onPause}
            className="px-5 py-2 bg-accent-yellow text-bg-primary font-display font-bold rounded-lg text-sm hover:brightness-110 transition-all flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            Pause
          </button>
        )}
        {onStep && (
          <button onClick={onStep} disabled={isRunning}
            className="px-4 py-2 bg-bg-hover border border-border-bright text-slate-300 font-display rounded-lg text-sm hover:border-accent-purple transition-all disabled:opacity-40 flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 15,12 5,21"/><rect x="16" y="3" width="3" height="18"/></svg>
            Step
          </button>
        )}
        <button onClick={onReset}
          className="px-4 py-2 bg-bg-hover border border-border-dim text-slate-400 font-display rounded-lg text-sm hover:border-accent-red hover:text-accent-red transition-all flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
          Reset
        </button>
      </div>

      <div className="flex items-center gap-3">
        <label className="text-xs text-slate-500 font-mono uppercase tracking-wider">Speed</label>
        <input type="range" min="1" max="10" value={speed} onChange={e => onSpeedChange(+e.target.value)}
          className="w-24 accent-accent-cyan" />
        <span className="text-xs text-accent-cyan font-mono w-4">{speed}</span>
      </div>

      {stats && (
        <div className="flex gap-4 ml-auto">
          {Object.entries(stats).map(([k, v]) => (
            <div key={k} className="text-center">
              <div className="text-lg font-display font-bold text-accent-cyan">{v}</div>
              <div className="text-xs text-slate-500 font-mono uppercase">{k}</div>
            </div>
          ))}
        </div>
      )}

      {children}
    </div>
  );
}
