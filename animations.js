/**
 * ============================================================
 * ANIMATIONS.JS — Algorithm step generators
 * Each function returns an array of "frames" describing state.
 * ============================================================
 */

/* ── Linear Search Steps ── */
function linearSearchSteps(arr, target) {
  const steps = [];
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    const cells = arr.map((v, j) => ({
      value: v,
      cls: j < i ? 'cell-discard' : j === i ? 'cell-active' : 'cell-default',
    }));
    if (arr[i] === target) {
      cells[i].cls = 'cell-found';
      steps.push({ cells, status: 'found', idx: i, checked: i + 1 });
      return steps;
    }
    steps.push({ cells, status: 'checking', idx: i });
  }
  steps.push({
    cells: arr.map(v => ({ value: v, cls: 'cell-discard' })),
    status: 'notFound',
    checked: n,
  });
  return steps;
}

/* ── Binary Search Steps ── */
function binarySearchSteps(arr, target) {
  const steps = [];
  let lo = 0, hi = arr.length - 1;
  const eliminated = new Set();

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const cells = arr.map((v, i) => {
      if (eliminated.has(i)) return { value: v, cls: 'cell-discard' };
      if (i === lo && i !== mid) return { value: v, cls: 'cell-lo' };
      if (i === hi && i !== mid) return { value: v, cls: 'cell-hi' };
      if (i === mid) return { value: v, cls: 'cell-mid' };
      return { value: v, cls: 'cell-default' };
    });
    // lo/hi override only if not mid
    if (arr[lo] !== undefined && lo !== mid) cells[lo].cls += ' cell-lo';
    if (arr[hi] !== undefined && hi !== mid) cells[hi].cls += ' cell-hi';

    steps.push({ cells, lo, hi, mid, midVal: arr[mid], status: 'checking' });

    if (arr[mid] === target) {
      const found = arr.map((v, i) => ({
        value: v,
        cls: eliminated.has(i) ? 'cell-discard' : i === mid ? 'cell-found' : 'cell-default',
      }));
      steps.push({ cells: found, lo, hi, mid, status: 'found', idx: mid, steps: steps.length });
      return steps;
    } else if (arr[mid] < target) {
      for (let i = lo; i <= mid; i++) eliminated.add(i);
      lo = mid + 1;
    } else {
      for (let i = mid; i <= hi; i++) eliminated.add(i);
      hi = mid - 1;
    }
  }

  steps.push({
    cells: arr.map(v => ({ value: v, cls: 'cell-discard' })),
    status: 'notFound',
    steps: steps.length,
  });
  return steps;
}

/* ── Bubble Sort Steps ── */
function bubbleSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const sortedFrom = n; // track from right

  function snap(compare = [], swapped = [], sortedIdx = n) {
    return a.map((v, i) => ({
      value: v,
      height: v,
      cls: i >= sortedIdx ? 'bar-sorted'
         : compare.includes(i) && swapped.length ? 'bar-swap'
         : compare.includes(i) ? 'bar-compare'
         : 'bar-default',
    }));
  }

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({ bars: snap([j, j + 1], [], n - i), pass: i + 1, pos: j, action: 'compare', info: `Taqqoslash: arr[${j}]=${a[j]} va arr[${j+1}]=${a[j+1]}` });
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push({ bars: snap([j, j + 1], [j, j + 1], n - i), pass: i + 1, pos: j, action: 'swap', info: `Almashtirish: ${a[j+1]} ↔ ${a[j]}` });
      }
    }
    steps.push({ bars: snap([], [], n - i - 1), pass: i + 1, pos: -1, action: 'pass', info: `O'tish ${i + 1} tugadi. ${a[n - i - 1]} o'z joyida.` });
  }
  steps.push({ bars: snap([], [], 0), action: 'done', info: 'Saralash tugadi!' });
  return steps;
}

/* ── Selection Sort Steps ── */
function selectionSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;

  function snap(sorted, selected, minIdx, comparing) {
    return a.map((v, i) => ({
      value: v, height: v,
      cls: i < sorted ? 'bar-sorted'
         : i === minIdx ? 'bar-min'
         : i === selected ? 'bar-selected'
         : comparing.includes(i) ? 'bar-compare'
         : 'bar-default',
    }));
  }

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push({ bars: snap(i, i, i, []), action: 'start', info: `O'tish ${i + 1}: indeks ${i} dan minimum qidiramiz` });

    for (let j = i + 1; j < n; j++) {
      steps.push({ bars: snap(i, i, minIdx, [j]), action: 'compare', info: `arr[${j}]=${a[j]} — hozirgi minimum arr[${minIdx}]=${a[minIdx]} bilan taqqos` });
      if (a[j] < a[minIdx]) {
        minIdx = j;
        steps.push({ bars: snap(i, i, minIdx, [j]), action: 'newmin', info: `Yangi minimum topildi: arr[${j}]=${a[j]}` });
      }
    }

    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      steps.push({ bars: snap(i, minIdx, i, []), action: 'swap', info: `Almashtirish: arr[${i}] ↔ arr[${minIdx}]` });
    }
    steps.push({ bars: snap(i + 1, -1, -1, []), action: 'placed', info: `${a[i]} o'z joyiga qo'yildi.` });
  }
  steps.push({ bars: snap(n, -1, -1, []), action: 'done', info: 'Saralash tugadi!' });
  return steps;
}

/* ── Insertion Sort Steps ── */
function insertionSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;

  function snap(sortedTo, keyIdx, shiftIdx) {
    return a.map((v, i) => ({
      value: v, height: v,
      cls: i < sortedTo && i !== keyIdx ? 'bar-sorted'
         : i === keyIdx ? 'bar-insert'
         : i === shiftIdx ? 'bar-compare'
         : 'bar-default',
    }));
  }

  steps.push({ bars: snap(1, -1, -1), action: 'start', info: `arr[0]=${a[0]} — birinchi element allaqachon saralangan` });

  for (let i = 1; i < n; i++) {
    const key = a[i];
    steps.push({ bars: snap(i, i, -1), action: 'pick', info: `Kalit tanlanadi: arr[${i}]=${key}` });
    let j = i - 1;
    while (j >= 0 && a[j] > key) {
      steps.push({ bars: snap(i, i, j), action: 'shift', info: `arr[${j}]=${a[j]} > ${key} → o'ngga siljitamiz` });
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
    steps.push({ bars: snap(i + 1, -1, -1), action: 'insert', info: `${key} indeks ${j + 1} ga kiritildi` });
  }
  steps.push({ bars: snap(n, -1, -1), action: 'done', info: 'Saralash tugadi!' });
  return steps;
}

/* ── Merge Sort Steps ── */
function mergeSortSteps(arr) {
  const steps = [];

  function ms(a) {
    if (a.length <= 1) return a;
    const mid = Math.floor(a.length / 2);
    const L = ms(a.slice(0, mid));
    const R = ms(a.slice(mid));
    const merged = [];
    let i = 0, j = 0;
    while (i < L.length && j < R.length) {
      merged.push(L[i] <= R[j] ? L[i++] : R[j++]);
    }
    while (i < L.length) merged.push(L[i++]);
    while (j < R.length) merged.push(R[j++]);
    steps.push({ left: [...L], right: [...R], merged: [...merged], info: `[${L.join(',')}] + [${R.join(',')}] → [${merged.join(',')}]` });
    return merged;
  }

  steps.push({ left: [], right: [], merged: [...arr], info: `Boshlang'ich massiv: [${arr.join(', ')}]` });
  ms([...arr]);
  return steps;
}

/* ── Quick Sort Steps ── */
function quickSortSteps(arr) {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const sortedSet = new Set();

  function snap(pivotIdx, ltZone, gtZone, done = false) {
    return a.map((v, i) => ({
      value: v, height: v,
      cls: sortedSet.has(i) ? 'bar-sorted'
         : done ? 'bar-sorted'
         : i === pivotIdx ? 'bar-pivot'
         : ltZone.includes(i) ? 'bar-default' // purple tint via class below
         : gtZone.includes(i) ? 'bar-compare'
         : 'bar-default',
    }));
  }

  function qs(lo, hi) {
    if (lo >= hi) {
      if (lo === hi) { sortedSet.add(lo); steps.push({ bars: snap(-1, [], []), action: 'place', info: `arr[${lo}]=${a[lo]} o'z joyida` }); }
      return;
    }
    const pivot = a[hi];
    steps.push({ bars: snap(hi, [], []), action: 'pivot', info: `Tayanch (pivot) = arr[${hi}] = ${pivot}` });

    let i = lo - 1;
    const lt = [], gt = [];

    for (let j = lo; j < hi; j++) {
      if (a[j] <= pivot) {
        lt.push(j); i++;
        [a[i], a[j]] = [a[j], a[i]];
        steps.push({ bars: snap(hi, [...lt], [...gt]), action: 'partition', info: `arr[${j}]=${a[j]} ≤ ${pivot} → chapga` });
      } else {
        gt.push(j);
        steps.push({ bars: snap(hi, [...lt], [...gt]), action: 'skip', info: `arr[${j}]=${a[j]} > ${pivot} → o'ngga` });
      }
    }
    [a[i + 1], a[hi]] = [a[hi], a[i + 1]];
    sortedSet.add(i + 1);
    steps.push({ bars: snap(i + 1, [], []), action: 'place', info: `Pivot ${pivot} indeks ${i + 1} ga qo'yildi` });

    qs(lo, i);
    qs(i + 2, hi);
  }

  qs(0, n - 1);
  steps.push({ bars: a.map(v => ({ value: v, height: v, cls: 'bar-sorted' })), action: 'done', info: 'Saralash tugadi!' });
  return steps;
}

/* ── Parse custom array input ── */
function parseArrayInput(str, fallback) {
  try {
    const nums = str.split(/[\s,]+/).map(Number).filter(n => !isNaN(n) && n > 0 && n <= 200);
    return nums.length >= 2 ? nums : fallback;
  } catch { return fallback; }
}
