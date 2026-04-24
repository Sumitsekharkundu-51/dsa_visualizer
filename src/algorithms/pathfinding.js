export function bfs(grid, startNode, endNode) {
  const visited = [];
  const queue = [startNode];
  const prev = {};
  const key = (r, c) => `${r},${c}`;
  const visited_set = new Set([key(startNode.row, startNode.col)]);

  while (queue.length > 0) {
    const current = queue.shift();
    visited.push({ ...current });
    if (current.row === endNode.row && current.col === endNode.col) break;
    const neighbors = getNeighbors(grid, current);
    for (const n of neighbors) {
      const k = key(n.row, n.col);
      if (!visited_set.has(k)) {
        visited_set.add(k);
        prev[k] = current;
        queue.push(n);
      }
    }
  }
  return { visited, path: getPath(prev, endNode) };
}

export function dfs(grid, startNode, endNode) {
  const visited = [];
  const stack = [startNode];
  const prev = {};
  const visited_set = new Set();
  const key = (r, c) => `${r},${c}`;

  while (stack.length > 0) {
    const current = stack.pop();
    const k = key(current.row, current.col);
    if (visited_set.has(k)) continue;
    visited_set.add(k);
    visited.push({ ...current });
    if (current.row === endNode.row && current.col === endNode.col) break;
    const neighbors = getNeighbors(grid, current);
    for (const n of neighbors) {
      const nk = key(n.row, n.col);
      if (!visited_set.has(nk)) {
        prev[nk] = current;
        stack.push(n);
      }
    }
  }
  return { visited, path: getPath(prev, endNode) };
}

export function dijkstra(grid, startNode, endNode) {
  const visited = [];
  const key = (r, c) => `${r},${c}`;
  const dist = {};
  const prev = {};
  const unvisited = new Set();

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      dist[key(r, c)] = Infinity;
      unvisited.add(key(r, c));
    }
  }
  dist[key(startNode.row, startNode.col)] = 0;

  while (unvisited.size > 0) {
    let u = null;
    let minDist = Infinity;
    for (const k of unvisited) {
      if (dist[k] < minDist) { minDist = dist[k]; u = k; }
    }
    if (!u || dist[u] === Infinity) break;
    unvisited.delete(u);
    const [r, c] = u.split(',').map(Number);
    visited.push({ row: r, col: c });
    if (r === endNode.row && c === endNode.col) break;
    const neighbors = getNeighbors(grid, { row: r, col: c });
    for (const n of neighbors) {
      const nk = key(n.row, n.col);
      if (!unvisited.has(nk)) continue;
      const alt = dist[u] + 1;
      if (alt < dist[nk]) {
        dist[nk] = alt;
        prev[nk] = { row: r, col: c };
      }
    }
  }
  return { visited, path: getPath(prev, endNode) };
}

export function astar(grid, startNode, endNode) {
  const visited = [];
  const key = (r, c) => `${r},${c}`;
  const heuristic = (a, b) => Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
  const openSet = new Set([key(startNode.row, startNode.col)]);
  const cameFrom = {};
  const gScore = {};
  const fScore = {};

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      gScore[key(r, c)] = Infinity;
      fScore[key(r, c)] = Infinity;
    }
  }
  gScore[key(startNode.row, startNode.col)] = 0;
  fScore[key(startNode.row, startNode.col)] = heuristic(startNode, endNode);

  while (openSet.size > 0) {
    let current = null;
    let minF = Infinity;
    for (const k of openSet) {
      if (fScore[k] < minF) { minF = fScore[k]; current = k; }
    }
    if (!current) break;
    openSet.delete(current);
    const [r, c] = current.split(',').map(Number);
    visited.push({ row: r, col: c });
    if (r === endNode.row && c === endNode.col) break;
    for (const n of getNeighbors(grid, { row: r, col: c })) {
      const nk = key(n.row, n.col);
      const tentativeG = gScore[current] + 1;
      if (tentativeG < gScore[nk]) {
        cameFrom[nk] = { row: r, col: c };
        gScore[nk] = tentativeG;
        fScore[nk] = tentativeG + heuristic(n, endNode);
        openSet.add(nk);
      }
    }
  }
  return { visited, path: getPath(cameFrom, endNode) };
}

function getNeighbors(grid, node) {
  const { row, col } = node;
  const dirs = [[-1,0],[1,0],[0,-1],[0,1]];
  const neighbors = [];
  for (const [dr, dc] of dirs) {
    const r = row + dr, c = col + dc;
    if (r >= 0 && r < grid.length && c >= 0 && c < grid[0].length && !grid[r][c].isWall) {
      neighbors.push({ row: r, col: c });
    }
  }
  return neighbors;
}

function getPath(prev, endNode) {
  const path = [];
  const key = (r, c) => `${r},${c}`;
  let current = key(endNode.row, endNode.col);
  while (prev[current]) {
    const [r, c] = current.split(',').map(Number);
    path.unshift({ row: r, col: c });
    current = key(prev[current].row, prev[current].col);
  }
  return path;
}

export const PATH_ALGO_INFO = {
  bfs: { name: 'BFS', time: 'O(V+E)', space: 'O(V)', desc: 'Explores all nodes at present depth before moving deeper. Guarantees shortest path on unweighted graphs.' },
  dfs: { name: 'DFS', time: 'O(V+E)', space: 'O(V)', desc: 'Explores as far as possible along each branch before backtracking. Does NOT guarantee shortest path.' },
  dijkstra: { name: "Dijkstra's", time: 'O(V²)', space: 'O(V)', desc: "Finds shortest path in weighted graphs. Explores nodes in order of their distance from the source." },
  astar: { name: 'A*', time: 'O(E log V)', space: 'O(V)', desc: "Uses heuristic to guide search toward target. More efficient than Dijkstra's for single-target search." },
};
