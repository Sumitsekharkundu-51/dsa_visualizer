// Returns array of animation steps: [{indices, type, array}]
// types: 'compare', 'swap', 'sorted', 'overwrite'

export function bubbleSort(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      steps.push({ indices: [j, j + 1], type: 'compare', array: [...a] });
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push({ indices: [j, j + 1], type: 'swap', array: [...a] });
      }
    }
    steps.push({ indices: [n - 1 - i], type: 'sorted', array: [...a] });
  }
  steps.push({ indices: [0], type: 'sorted', array: [...a] });
  return steps;
}

export function selectionSort(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      steps.push({ indices: [minIdx, j], type: 'compare', array: [...a] });
      if (a[j] < a[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      steps.push({ indices: [i, minIdx], type: 'swap', array: [...a] });
    }
    steps.push({ indices: [i], type: 'sorted', array: [...a] });
  }
  steps.push({ indices: [n - 1], type: 'sorted', array: [...a] });
  return steps;
}

export function insertionSort(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  steps.push({ indices: [0], type: 'sorted', array: [...a] });
  for (let i = 1; i < n; i++) {
    let j = i;
    while (j > 0) {
      steps.push({ indices: [j - 1, j], type: 'compare', array: [...a] });
      if (a[j] < a[j - 1]) {
        [a[j], a[j - 1]] = [a[j - 1], a[j]];
        steps.push({ indices: [j - 1, j], type: 'swap', array: [...a] });
        j--;
      } else break;
    }
    steps.push({ indices: [i], type: 'sorted', array: [...a] });
  }
  return steps;
}

export function mergeSort(arr) {
  const steps = [];
  const a = [...arr];
  function mergeSortHelper(arr, left, right) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    mergeSortHelper(arr, left, mid);
    mergeSortHelper(arr, mid + 1, right);
    merge(arr, left, mid, right);
  }
  function merge(arr, left, mid, right) {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);
    let i = 0, j = 0, k = left;
    while (i < leftArr.length && j < rightArr.length) {
      steps.push({ indices: [left + i, mid + 1 + j], type: 'compare', array: [...arr] });
      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i++];
      } else {
        arr[k] = rightArr[j++];
      }
      steps.push({ indices: [k], type: 'overwrite', array: [...arr] });
      k++;
    }
    while (i < leftArr.length) { arr[k] = leftArr[i++]; steps.push({ indices: [k], type: 'overwrite', array: [...arr] }); k++; }
    while (j < rightArr.length) { arr[k] = rightArr[j++]; steps.push({ indices: [k], type: 'overwrite', array: [...arr] }); k++; }
    for (let x = left; x <= right; x++) steps.push({ indices: [x], type: 'sorted', array: [...arr] });
  }
  mergeSortHelper(a, 0, a.length - 1);
  return steps;
}

export function quickSort(arr) {
  const steps = [];
  const a = [...arr];
  function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      steps.push({ indices: [j, high], type: 'compare', array: [...arr] });
      if (arr[j] <= pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        steps.push({ indices: [i, j], type: 'swap', array: [...arr] });
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    steps.push({ indices: [i + 1, high], type: 'swap', array: [...arr] });
    return i + 1;
  }
  function quickSortHelper(arr, low, high) {
    if (low < high) {
      const pi = partition(arr, low, high);
      steps.push({ indices: [pi], type: 'sorted', array: [...arr] });
      quickSortHelper(arr, low, pi - 1);
      quickSortHelper(arr, pi + 1, high);
    } else if (low === high) {
      steps.push({ indices: [low], type: 'sorted', array: [...arr] });
    }
  }
  quickSortHelper(a, 0, a.length - 1);
  return steps;
}

export const ALGO_INFO = {
  bubble: { name: 'Bubble Sort', time: 'O(n²)', space: 'O(1)', best: 'O(n)', desc: 'Repeatedly swaps adjacent elements if they are in the wrong order. Simple but inefficient for large datasets.' },
  selection: { name: 'Selection Sort', time: 'O(n²)', space: 'O(1)', best: 'O(n²)', desc: 'Finds the minimum element and places it at the beginning. Performs fewer swaps than bubble sort.' },
  insertion: { name: 'Insertion Sort', time: 'O(n²)', space: 'O(1)', best: 'O(n)', desc: 'Builds a sorted array one element at a time. Efficient for small or nearly sorted datasets.' },
  merge: { name: 'Merge Sort', time: 'O(n log n)', space: 'O(n)', best: 'O(n log n)', desc: 'Divide and conquer: splits array into halves, sorts them, then merges. Stable and predictable.' },
  quick: { name: 'Quick Sort', time: 'O(n log n)', space: 'O(log n)', best: 'O(n log n)', desc: 'Picks a pivot, partitions array, and recursively sorts. Fast in practice with good pivot selection.' },
};
