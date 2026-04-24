export function buildDefaultTree() {
  return {
    id: 1, val: 1,
    left: {
      id: 2, val: 2,
      left: { id: 4, val: 4, left: null, right: null },
      right: { id: 5, val: 5, left: null, right: null },
    },
    right: {
      id: 3, val: 3,
      left: { id: 6, val: 6, left: null, right: null },
      right: { id: 7, val: 7, left: null, right: null },
    },
  };
}

export function inorder(root) {
  const steps = [];
  function traverse(node) {
    if (!node) return;
    traverse(node.left);
    steps.push(node.id);
    traverse(node.right);
  }
  traverse(root);
  return steps;
}

export function preorder(root) {
  const steps = [];
  function traverse(node) {
    if (!node) return;
    steps.push(node.id);
    traverse(node.left);
    traverse(node.right);
  }
  traverse(root);
  return steps;
}

export function postorder(root) {
  const steps = [];
  function traverse(node) {
    if (!node) return;
    traverse(node.left);
    traverse(node.right);
    steps.push(node.id);
  }
  traverse(root);
  return steps;
}

export function getTreeLayout(root, x, y, spread) {
  if (!root) return [];
  const nodes = [];
  function layout(node, nx, ny, dx) {
    if (!node) return;
    nodes.push({ id: node.id, val: node.val, x: nx, y: ny });
    if (node.left) layout(node.left, nx - dx, ny + 80, dx / 2);
    if (node.right) layout(node.right, nx + dx, ny + 80, dx / 2);
  }
  layout(root, x, y, spread);
  return nodes;
}

export function getTreeEdges(root) {
  const edges = [];
  function traverse(node) {
    if (!node) return;
    if (node.left) { edges.push([node.id, node.left.id]); traverse(node.left); }
    if (node.right) { edges.push([node.id, node.right.id]); traverse(node.right); }
  }
  traverse(root);
  return edges;
}
