import React, { useState } from 'react';
import SortingVisualizer from './components/Sorting/SortingVisualizer';
// import PathfindingVisualizer from './components/Pathfinding/PathfindingVisualizer';
import GraphVisualizer from './components/Graph/GraphVisualizer';
import TreeVisualizer from './components/Trees/TreeVisualizer';
import StackQueueVisualizer from './components/StackQueue/StackQueueVisualizer';

const TABS = [
  { id: 'sorting', label: 'Sorting', icon: '📊', color: '#00d4ff', desc: 'Bubble · Selection · Insertion · Merge · Quick' },
  // { id: 'pathfinding', label: 'Pathfinding', icon: '🗺️', color: '#8b5cf6', desc: 'BFS · DFS · Dijkstra · A*' },
  { id: 'graph', label: 'Graph', icon: '🕸️', color: '#10d97a', desc: 'BFS · DFS Traversal' },
  { id: 'tree', label: 'Tree', icon: '🌳', color: '#fb923c', desc: 'Inorder · Preorder · Postorder' },
  { id: 'stackqueue', label: 'Stack & Queue', icon: '📚', color: '#f43f5e', desc: 'Push · Pop · Enqueue · Dequeue' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('sorting');

  const active = TABS.find(t => t.id === activeTab);

  return (
    <div className="min-h-screen bg-bg-primary text-slate-200" style={{fontFamily: "'DM Sans', sans-serif"}}>
      {/* Ambient background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-10"
          style={{background: 'radial-gradient(circle, #00d4ff 0%, transparent 70%)'}} />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full opacity-10"
          style={{background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)'}} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
          style={{background: 'radial-gradient(circle, #10d97a 0%, transparent 70%)'}} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-bg-primary font-bold text-sm"
                  style={{background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)'}}>A</div>
                <h1 className="text-2xl font-display font-extrabold tracking-tight"
                  style={{fontFamily: "'Syne', sans-serif", background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
                  AlgoVision
                </h1>
                <span className="text-xs bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30 px-2 py-0.5 rounded-full font-mono">v1.0</span>
              </div>
              <p className="text-slate-500 text-sm">Interactive Data Structures & Algorithms Visualizer</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600 font-mono">
              <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse"/>
              client-side only
            </div>
          </div>
        </header>

        {/* Tab Navigation */}
        <nav className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-display font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                activeTab === tab.id
                  ? 'text-bg-primary shadow-lg'
                  : 'bg-bg-card border border-border-dim text-slate-400 hover:text-slate-200 hover:border-border-bright'
              }`}
              style={activeTab === tab.id ? {
                backgroundColor: tab.color,
                boxShadow: `0 0 20px ${tab.color}40`,
              } : {}}>
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* Section Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-1 h-8 rounded-full" style={{backgroundColor: active.color}} />
          <div>
            <h2 className="text-lg font-display font-bold" style={{fontFamily: "'Syne', sans-serif"}}>{active.label} Visualizer</h2>
            <p className="text-xs text-slate-500 font-mono">{active.desc}</p>
          </div>
        </div>

        {/* Content */}
        <main className="animate-fade-in">
          {activeTab === 'sorting' && <SortingVisualizer />}
          {/* {activeTab === 'pathfinding' && <PathfindingVisualizer />} */}
          {activeTab === 'graph' && <GraphVisualizer />}
          {activeTab === 'tree' && <TreeVisualizer />}
          {activeTab === 'stackqueue' && <StackQueueVisualizer />}
        </main>

        {/* Footer */}
        <footer className="mt-12 text-center text-xs text-slate-700 font-mono">
          AlgoVision — Built with React & Tailwind CSS · All algorithms implemented from scratch
        </footer>
      </div>
    </div>
  );
}
