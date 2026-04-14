/**
 * ============================================================
 * ALGO SLIDES v3 — script.js
 *
 * NAVIGATION FIX (root cause of back button bug):
 *   The previous version had `transition` defined on .slide in CSS.
 *   When `.active` was removed, the browser immediately started its
 *   OWN transition back to opacity:0, fighting with the exit classes.
 *
 *   FIX: .slide has NO transition in CSS (see style.css).
 *   All transitions are set/cleared exclusively via inline styles here.
 *   This gives us 100% control over direction and timing.
 * ============================================================
 */

/* ─────────────────────────────────────────────────────────────
   SLIDE NAVIGATION — pure JS, no CSS transitions on .slide
───────────────────────────────────────────────────────────── */
const slides     = Array.from(document.querySelectorAll('.slide'));
const btnPrev    = document.getElementById('btnPrev');
const btnNext    = document.getElementById('btnNext');
const counter    = document.getElementById('slideCounter');
const progressEl = document.getElementById('progressBar');
const TOTAL      = slides.length;
let   current    = 0;
let   animating  = false;  // guard: block clicks during transition

const EASING  = 'cubic-bezier(0.4, 0, 0.2, 1)';
const DURATION = 380; // ms

/**
 * Instantly set a slide's visual position without transition.
 */
function setInstant(el, opacity, tx) {
  el.style.transition  = 'none';
  el.style.opacity     = opacity;
  el.style.transform   = `translateX(${tx}px)`;
  el.style.pointerEvents = opacity === '1' ? 'all' : 'none';
}

/**
 * Animate a slide to a target state.
 */
function setAnimated(el, opacity, tx) {
  el.style.transition    = `opacity ${DURATION}ms ${EASING}, transform ${DURATION}ms ${EASING}`;
  el.style.opacity       = opacity;
  el.style.transform     = `translateX(${tx}px)`;
  el.style.pointerEvents = opacity === '1' ? 'all' : 'none';
}

/**
 * goTo(idx, dir)
 *   dir = +1 → forward  (old exits LEFT,  new enters from RIGHT)
 *   dir = -1 → backward (old exits RIGHT, new enters from LEFT)
 */
function goTo(idx, dir) {
  if (idx < 0 || idx >= TOTAL || idx === current || animating) return;
  animating = true;

  const oldEl  = slides[current];
  const newEl  = slides[idx];
  const enterX = dir > 0 ? 60 : -60;  // where new slide starts
  const exitX  = dir > 0 ? -60 : 60;  // where old slide ends

  /* 1. Park new slide off-screen instantly (no transition) */
  setInstant(newEl, '0', enterX);

  /* 2. Force browser to paint the parked position before animating.
        void el.offsetWidth triggers a synchronous reflow. */
  void newEl.offsetWidth;

  /* 3. Animate old slide OUT and new slide IN simultaneously */
  setAnimated(oldEl, '0', exitX);
  setAnimated(newEl, '1', 0);

  current = idx;
  updateUI();

  /* 4. Cleanup after animation completes */
  setTimeout(() => {
    /* Reset old slide back to neutral hidden position */
    setInstant(oldEl, '0', 0);
    animating = false;
  }, DURATION + 20);
}

function updateUI() {
  btnPrev.disabled       = current === 0;
  btnNext.disabled       = current === TOTAL - 1;
  counter.textContent    = `${current + 1} / ${TOTAL}`;
  progressEl.style.width = `${((current + 1) / TOTAL) * 100}%`;
}

/* Buttons */
btnPrev.addEventListener('click', () => goTo(current - 1, -1));
btnNext.addEventListener('click', () => goTo(current + 1,  1));

/* Keyboard */
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') goTo(current + 1,  1);
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')                    goTo(current - 1, -1);
});

/* Init: show first slide with no animation */
(function init() {
  setInstant(slides[0], '1', 0);
  updateUI();
})();


/* ─────────────────────────────────────────────────────────────
   COPY TO CLIPBOARD
───────────────────────────────────────────────────────────── */
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const pre  = document.getElementById(btn.dataset.target);
    if (!pre) return;
    const text = pre.innerText || pre.textContent;
    const done = () => {
      btn.textContent = '✓ Copied';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 1800);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallback(text, done));
    } else {
      fallback(text, done);
    }
  });
});

function fallback(text, cb) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;opacity:0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); cb(); } catch {}
  document.body.removeChild(ta);
}


/* ─────────────────────────────────────────────────────────────
   ANIMATION ENGINE
───────────────────────────────────────────────────────────── */
class AnimRunner {
  constructor(frames, applyFn, labelEl) {
    this.frames  = frames;
    this.applyFn = applyFn;
    this.labelEl = labelEl;
    this.idx     = -1;
    this.timer   = null;
    this.running = false;
  }

  step() {
    if (this.idx >= this.frames.length - 1) return;
    this.idx++;
    const f = this.frames[this.idx];
    this.applyFn(f);
    if (f.label && this.labelEl) this.labelEl.textContent = f.label;
  }

  play(ms) {
    if (this.running) return;
    this.running = true;
    this.timer = setInterval(() => {
      if (this.idx >= this.frames.length - 1) { this.stop(); return; }
      this.step();
    }, ms);
  }

  stop() {
    clearInterval(this.timer);
    this.running = false;
    this.timer   = null;
  }

  reset(newFrames) {
    this.stop();
    this.frames = newFrames;
    this.idx    = -1;
    if (this.labelEl) this.labelEl.textContent = '▶ Start tugmasini bosing';
  }
}


/* ─────────────────────────────────────────────────────────────
   DOM HELPERS
───────────────────────────────────────────────────────────── */
function initCells(id, arr) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = '';
  arr.forEach(v => {
    const c = document.createElement('div');
    c.className = 'arr-cell';
    c.textContent = v;
    el.appendChild(c);
  });
}

function applyCells(id, states) {
  const cells = document.querySelectorAll(`#${id} .arr-cell`);
  states.forEach((s, i) => {
    if (!cells[i]) return;
    cells[i].className = `arr-cell${s.cls ? ' ' + s.cls : ''}`;
    cells[i].querySelector('.cell-ptr')?.remove();
    if (s.ptr) {
      const p = document.createElement('span');
      p.className   = `cell-ptr ptr-${s.ptr}`;
      p.textContent = s.ptr;
      cells[i].appendChild(p);
    }
  });
}

function initBars(id, arr) {
  const el = document.getElementById(id);
  if (!el) return;
  const max = Math.max(...arr);
  el.innerHTML = '';
  arr.forEach(v => {
    const bar = document.createElement('div');
    bar.className    = 'bar default';
    bar.style.height = Math.max(10, (v / max) * 128) + 'px';
    const lbl        = document.createElement('span');
    lbl.className    = 'bar-val';
    lbl.textContent  = v;
    bar.appendChild(lbl);
    el.appendChild(bar);
  });
}

function applyBars(id, states) {
  const bars = document.querySelectorAll(`#${id} .bar`);
  const max  = Math.max(...states.map(s => s.h));
  states.forEach((s, i) => {
    if (!bars[i]) return;
    bars[i].className    = `bar ${s.cls}`;
    bars[i].style.height = Math.max(10, (s.h / max) * 128) + 'px';
    const lbl = bars[i].querySelector('.bar-val');
    if (lbl) lbl.textContent = s.h;
  });
}


/* ─────────────────────────────────────────────────────────────
   FRAME GENERATORS
───────────────────────────────────────────────────────────── */

/* ── Linear Search ── */
function genLinear(arr, target) {
  const frames = [];
  for (let i = 0; i < arr.length; i++) {
    const cells = arr.map((v, j) => ({
      cls: j < i ? '' : j === i ? 'state-active' : '',
      ptr: null,
    }));
    if (arr[i] === target) {
      cells[i].cls = 'state-found';
      frames.push({ cells, label: `✓ Topildi! arr[${i}] = ${target}` });
      return frames;
    }
    frames.push({ cells, label: `Tekshirilmoqda arr[${i}] = ${arr[i]}…` });
  }
  frames.push({ cells: arr.map(() => ({ cls: 'state-out', ptr: null })), label: `✗ ${target} topilmadi` });
  return frames;
}

/* ── Binary Search ── */
function genBinary(arr, target) {
  const frames = [];
  let lo = 0, hi = arr.length - 1;
  const elim = new Set();

  while (lo <= hi) {
    const mid   = Math.floor((lo + hi) / 2);
    const cells = arr.map((v, i) => {
      if (elim.has(i)) return { cls: 'state-out', ptr: null };
      if (i === mid)   return { cls: 'state-mid', ptr: 'mid' };
      if (i === lo)    return { cls: 'state-lo',  ptr: 'lo'  };
      if (i === hi)    return { cls: 'state-hi',  ptr: 'hi'  };
      return { cls: '', ptr: null };
    });

    if (arr[mid] === target) {
      cells[mid] = { cls: 'state-found', ptr: null };
      frames.push({ cells, label: `✓ Topildi! arr[${mid}] = ${target}` });
      return frames;
    }

    frames.push({ cells, label: `mid=${mid} → arr[${mid}]=${arr[mid]}. Maqsad: ${target}` });

    if (arr[mid] < target) {
      frames.push({ cells, label: `${arr[mid]} < ${target} → chap yarmi o'chiriladi` });
      for (let i = lo; i <= mid; i++) elim.add(i);
      lo = mid + 1;
    } else {
      frames.push({ cells, label: `${arr[mid]} > ${target} → o'ng yarmi o'chiriladi` });
      for (let i = mid; i <= hi; i++) elim.add(i);
      hi = mid - 1;
    }
  }
  frames.push({ cells: arr.map(() => ({ cls: 'state-out', ptr: null })), label: `✗ ${target} topilmadi` });
  return frames;
}

/* ── Bubble Sort ── */
function genBubble(arr) {
  const a = [...arr], n = a.length, frames = [];
  const done = new Set();
  const snap = (cmp = [], swp = false) => a.map((v, i) => ({
    h:   v,
    cls: done.has(i)            ? 'sorted'
       : cmp.includes(i) && swp ? 'swap'
       : cmp.includes(i)        ? 'compare'
       : 'default',
  }));
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      frames.push({ bars: snap([j, j+1]),       label: `Taqqoslash: arr[${j}]=${a[j]} vs arr[${j+1}]=${a[j+1]}` });
      if (a[j] > a[j+1]) {
        [a[j], a[j+1]] = [a[j+1], a[j]];
        frames.push({ bars: snap([j, j+1], true), label: `Almashtirish ↔` });
      }
    }
    done.add(n - 1 - i);
    frames.push({ bars: snap(), label: `O'tish ${i+1} tugadi` });
  }
  done.add(0);
  frames.push({ bars: a.map(v => ({ h: v, cls: 'sorted' })), label: '✓ Saralash tugadi!' });
  return frames;
}

/* ── Selection Sort ── */
function genSelection(arr) {
  const a = [...arr], n = a.length, frames = [];
  const done = new Set();
  const snap = (minI = -1, cmpI = -1) => a.map((v, i) => ({
    h:   v,
    cls: done.has(i) ? 'sorted' : i === minI ? 'min' : i === cmpI ? 'compare' : 'default',
  }));
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    frames.push({ bars: snap(i), label: `O'tish ${i+1}: minimum = arr[${i}]=${a[i]}` });
    for (let j = i + 1; j < n; j++) {
      frames.push({ bars: snap(minIdx, j), label: `arr[${j}]=${a[j]} vs minimum arr[${minIdx}]=${a[minIdx]}` });
      if (a[j] < a[minIdx]) {
        minIdx = j;
        frames.push({ bars: snap(minIdx, j), label: `Yangi minimum: arr[${j}]=${a[j]}` });
      }
    }
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      frames.push({ bars: snap(i, minIdx), label: `Almashtirish: arr[${i}] ↔ arr[${minIdx}]` });
    }
    done.add(i);
    frames.push({ bars: snap(), label: `${a[i]} o'z joyida ✓` });
  }
  done.add(n - 1);
  frames.push({ bars: a.map(v => ({ h: v, cls: 'sorted' })), label: '✓ Saralash tugadi!' });
  return frames;
}

/* ── Insertion Sort ── */
function genInsertion(arr) {
  const a = [...arr], n = a.length, frames = [];
  let sortedTo = 1;
  const snap = (keyI = -1, cmpI = -1, upto = sortedTo) => a.map((v, i) => ({
    h:   v,
    cls: i === keyI ? 'key' : i === cmpI ? 'compare' : i < upto ? 'sorted' : 'default',
  }));
  frames.push({ bars: snap(-1, -1, 1), label: 'arr[0] allaqachon saralangan' });
  for (let i = 1; i < n; i++) {
    const key = a[i];
    frames.push({ bars: snap(i, -1, i), label: `Kalit: arr[${i}] = ${key}` });
    let j = i - 1;
    while (j >= 0 && a[j] > key) {
      frames.push({ bars: snap(i, j, i), label: `arr[${j}]=${a[j]} > ${key} → siljit` });
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
    sortedTo = i + 1;
    frames.push({ bars: snap(-1, -1, sortedTo), label: `${key} → indeks ${j+1} ga kiritildi` });
  }
  frames.push({ bars: a.map(v => ({ h: v, cls: 'sorted' })), label: '✓ Saralash tugadi!' });
  return frames;
}

/* ── Quick Sort ── */
function genQuick(arr) {
  const a = [...arr], frames = [];
  const placed = new Set();
  const snap = (pivI = -1, cmpI = -1) => a.map((v, i) => ({
    h:   v,
    cls: placed.has(i) ? 'sorted' : i === pivI ? 'pivot' : i === cmpI ? 'compare' : 'default',
  }));
  function qs(lo, hi) {
    if (lo >= hi) { if (lo === hi) placed.add(lo); return; }
    const pv = a[hi];
    frames.push({ bars: snap(hi), label: `Pivot = arr[${hi}] = ${pv}` });
    let i = lo - 1;
    for (let j = lo; j < hi; j++) {
      frames.push({ bars: snap(hi, j), label: `arr[${j}]=${a[j]} ${a[j] <= pv ? '≤' : '>'} pivot ${pv}` });
      if (a[j] <= pv) {
        i++;
        if (i !== j) { [a[i], a[j]] = [a[j], a[i]]; frames.push({ bars: snap(hi, i), label: `Almashtirish arr[${i}] ↔ arr[${j}]` }); }
      }
    }
    [a[i+1], a[hi]] = [a[hi], a[i+1]];
    placed.add(i + 1);
    frames.push({ bars: snap(), label: `Pivot ${pv} → indeks ${i+1} ✓` });
    qs(lo, i); qs(i + 2, hi);
  }
  qs(0, a.length - 1);
  frames.push({ bars: a.map(v => ({ h: v, cls: 'sorted' })), label: '✓ Saralash tugadi!' });
  return frames;
}


/* ─────────────────────────────────────────────────────────────
   WIRE ANIMATIONS TO BUTTONS
───────────────────────────────────────────────────────────── */

function setupSearch(id, arr, target, genFn) {
  const arrId   = `${id}Array`;
  const labelEl = document.getElementById(`${id}Label`);
  const startEl = document.getElementById(`${id}Start`);
  const resetEl = document.getElementById(`${id}Reset`);
  const speedEl = document.getElementById(`${id}Speed`);
  if (!startEl) return;

  let frames = genFn(arr, target);
  const runner = new AnimRunner(frames, f => applyCells(arrId, f.cells), labelEl);
  initCells(arrId, arr);

  startEl.addEventListener('click', () => {
    if (!runner.running) runner.play(1700 - parseInt(speedEl.value));
    else runner.stop();
  });
  resetEl.addEventListener('click', () => {
    frames = genFn(arr, target);
    runner.reset(frames);
    initCells(arrId, arr);
  });
}

function setupSort(id, arr, genFn) {
  const barsId  = `${id}Bars`;
  const labelEl = document.getElementById(`${id}Label`);
  const startEl = document.getElementById(`${id}Start`);
  const resetEl = document.getElementById(`${id}Reset`);
  const speedEl = document.getElementById(`${id}Speed`);
  if (!startEl) return;

  let frames = genFn([...arr]);
  const runner = new AnimRunner(frames, f => applyBars(barsId, f.bars), labelEl);
  initBars(barsId, arr);

  startEl.addEventListener('click', () => {
    if (!runner.running) runner.play(1100 - parseInt(speedEl.value));
    else runner.stop();
  });
  resetEl.addEventListener('click', () => {
    const fresh = [...arr];
    frames = genFn(fresh);
    runner.reset(frames);
    initBars(barsId, fresh);
  });
}

/* Default data */
const SEARCH = [3, 7, 12, 18, 25, 31, 40, 47, 53, 61];
const SORT   = [64, 34, 25, 12, 22, 11, 90, 45];

setupSearch('lin', SEARCH, 31,  genLinear);
setupSearch('bin', SEARCH, 40,  genBinary);
setupSort('bubble', SORT,       genBubble);
setupSort('sel',    SORT,       genSelection);
setupSort('ins',    SORT,       genInsertion);
setupSort('quick',  SORT,       genQuick);
