export function generateArray(size, min = 5, max = 100) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}

export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function speedToDelay(speed) {
  // speed 1-10, delay 500ms - 10ms
  return Math.max(10, 510 - speed * 50);
}

export const SORT_COLORS = {
  default: '#3b82f6',
  compare: '#fbbf24',
  swap: '#f43f5e',
  sorted: '#10d97a',
  overwrite: '#fb923c',
  pivot: '#8b5cf6',
};

export const GRID_COLORS = {
  empty: 'bg-bg-secondary border-border-dim',
  wall: 'bg-gray-700',
  start: 'bg-accent-green',
  end: 'bg-accent-red',
  visited: 'bg-accent-purple/60',
  path: 'bg-accent-yellow',
};
