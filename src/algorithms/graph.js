export function graphBFS(adjacency, startId) {
  const steps = [];
  const visited = new Set();
  const queue = [startId];
  visited.add(startId);
  steps.push({ visited: [...visited], current: startId, queue: [...queue] });

  while (queue.length > 0) {
    const current = queue.shift();
    const neighbors = adjacency[current] || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
        steps.push({ visited: [...visited], current: neighbor, queue: [...queue], from: current });
      }
    }
  }
  return steps;
}

export function graphDFS(adjacency, startId) {
  const steps = [];
  const visited = new Set();
  function dfs(nodeId, from) {
    visited.add(nodeId);
    steps.push({ visited: [...visited], current: nodeId, from });
    const neighbors = adjacency[nodeId] || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) dfs(neighbor, nodeId);
    }
  }
  dfs(startId, null);
  return steps;
}

export const DEFAULT_GRAPH = {
  nodes: [
    { id: 0, x: 300, y: 80 },
    { id: 1, x: 160, y: 200 },
    { id: 2, x: 440, y: 200 },
    { id: 3, x: 80, y: 330 },
    { id: 4, x: 240, y: 330 },
    { id: 5, x: 370, y: 330 },
    { id: 6, x: 520, y: 330 },
    { id: 7, x: 160, y: 450 },
    { id: 8, x: 440, y: 450 },
  ],
  edges: [
    [0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[3,7],[4,7],[5,8],[6,8]
  ],
};
