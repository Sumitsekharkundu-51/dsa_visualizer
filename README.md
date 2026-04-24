# 🎯 AlgoVision — Interactive DSA Visualizer

A production-ready React.js application that visually demonstrates core data structures and algorithms with smooth animations, step-by-step controls, and detailed complexity information.

## ✨ Features

### 📊 Sorting Visualizer
- Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort
- Animated color-coded bars (comparing=yellow, swapping=red, sorted=green)
- Real-time comparisons & swaps counter
- Adjustable array size (10–80 elements) & speed (1–10)
- Step-by-step mode

### 🗺️ Pathfinding Visualizer  
- BFS, DFS, Dijkstra's, A* on an interactive 20×40 grid
- Click/drag to draw walls, set start/end nodes
- Animated visited cells + shortest path highlight
- Shows visited count & path length

### 🕸️ Graph Visualizer
- BFS & DFS on a 9-node graph
- Step-by-step traversal with highlighted nodes
- Shows traversal order sequence

### 🌳 Tree Visualizer
- Binary Tree with Inorder, Preorder, Postorder traversal
- SVG tree rendering with animated node highlighting
- Step-by-step mode with traversal order display

### 📚 Stack & Queue
- Push/Pop (Stack) and Enqueue/Dequeue (Queue)
- Animated LIFO/FIFO visualization
- TOP/FRONT/BACK indicators

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# → Open http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

## 📦 Deploy to Netlify

```bash
npm run build
# Drag the `dist/` folder to netlify.com/drop
```
Or connect your GitHub repo and set:
- Build command: `npm run build`
- Publish directory: `dist`

---

## 🗂️ Project Structure

```
src/
├── algorithms/
│   ├── sorting.js        # Bubble, Selection, Insertion, Merge, Quick
│   ├── pathfinding.js    # BFS, DFS, Dijkstra, A*
│   ├── graph.js          # Graph BFS, DFS
│   └── tree.js           # Tree traversals + layout
├── components/
│   ├── Sorting/          # SortingVisualizer.jsx
│   ├── Pathfinding/      # PathfindingVisualizer.jsx
│   ├── Graph/            # GraphVisualizer.jsx
│   ├── Trees/            # TreeVisualizer.jsx
│   ├── StackQueue/       # StackQueueVisualizer.jsx
│   └── Controls/         # ControlPanel.jsx
├── utils/
│   └── helpers.js        # Array generation, speed utils, color constants
├── App.jsx
├── main.jsx
└── index.css
```

## 🛠️ Tech Stack

- **React 18** — Functional components + Hooks
- **Vite** — Build tool
- **Tailwind CSS v3** — Utility-first styling
- **SVG** — Graph and tree visualizations
- All algorithms implemented from scratch — no libraries
