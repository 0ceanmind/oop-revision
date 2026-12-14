// Deck engine: fixed 1920x1080 stage scaled to any screen, slides with build steps.
import { SLIDES, CHAPTERS } from './slides/index.js';

const stage = document.getElementById('stage');
const deck = document.getElementById('deck');
const srcEl = document.getElementById('src');
const countEl = document.getElementById('count');
const progress = document.getElementById('progress');
const chaptersEl = document.getElementById('chapters');
const overview = document.getElementById('overview');
const hint = document.getElementById('hint');

// rAF pauses in background pages; a timer guarantees the callback still runs.
export function afterPaint(fn) {
  let done = false;
  const go = () => { if (!done) { done = true; fn(); } };
  requestAnimationFrame(() => requestAnimationFrame(go));
  setTimeout(go, 80);
}
window.__afterPaint = afterPaint;

let scale = 1;
function fit() {
  scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  stage.style.transform = `scale(${scale}) translate(-50%, -50%)`;
  window.__scale = scale;
  window.dispatchEvent(new Event('stage-resize'));
}
window.addEventListener('resize', fit);
fit();

// Theme
const savedTheme = localStorage.getItem('oop-theme');
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
function toggleTheme() {
  const t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
  localStorage.setItem('oop-theme', t);
  setTimeout(() => window.dispatchEvent(new Event('stage-resize')), 50);
}

// Chapter progress pills
CHAPTERS.forEach(() => chaptersEl.appendChild(document.createElement('span')));

let idx = -1, step = 0, cur = null, busy = 0;

function stepsOf(s, el) {
  if (typeof s.steps === 'number') return s.steps;
  let max = 0;
  el.querySelectorAll('[data-s]').forEach((n) => (max = Math.max(max, +n.dataset.s)));
  return max;
}

function applyStep(dir) {
  const { def, el } = cur;
  el.querySelectorAll('[data-s]').forEach((n) => n.classList.toggle('on', +n.dataset.s <= step));
  el.querySelectorAll('[data-until]').forEach((n) => n.classList.toggle('off', step >= +n.dataset.until));
  el.querySelectorAll('[data-past]').forEach((n) => n.classList.toggle('past', step > +n.dataset.past));
  el.dataset.step = step;
  def.step && def.step.call(cur.ctx, step, el, dir);
}

function show(i, atEnd = false, dir = 1) {
  i = Math.max(0, Math.min(SLIDES.length - 1, i));
  if (i === idx && cur) return;
  const def = SLIDES[i];
  const el = document.createElement('section');
  el.className = 'slide ' + (def.cls || '');
  el.innerHTML = def.html;
  deck.appendChild(el);
  const ctx = {};
  def.mount && def.mount.call(ctx, el);
  const prev = cur;
  cur = { def, el, ctx, max: stepsOf(def, el) };
  idx = i;
  step = atEnd ? cur.max : 0;
  const mine = cur;
  // enter: apply the first step after the first paint so step-0 elements ease in with the slide
  afterPaint(() => {
    el.classList.add('is-active');
    if (cur === mine) applyStep(0);
  });
  if (prev) {
    prev.el.classList.remove('is-active');
    prev.el.classList.add('is-leaving');
    if (dir < 0) prev.el.classList.add('back');
    prev.def.unmount && prev.def.unmount.call(prev.ctx, prev.el);
    setTimeout(() => prev.el.remove(), 900);
  }
  // chrome
  srcEl.innerHTML = def.src ? `Source: <b>${def.src}</b>` : '';
  countEl.textContent = `${i + 1} / ${SLIDES.length}`;
  progress.style.width = `${((i + 1) / SLIDES.length) * 100}%`;
  const chi = CHAPTERS.findIndex((c) => c.id === def.ch);
  [...chaptersEl.children].forEach((p, k) => { p.className = k < chi ? 'done' : k === chi ? 'cur' : ''; });
  hint.style.opacity = i === 0 ? 1 : 0;
  history.replaceState(null, '', '#' + (i + 1));
  markOverview();
}

function next() {
  if (!cur) return;
  if (step < cur.max) { step++; applyStep(1); }
  else show(idx + 1, false, 1);
}
function prev() {
  if (!cur) return;
  if (step > 0) { step--; applyStep(-1); }
  else show(idx - 1, true, -1);
}
window.__deck = { next, prev, go: (i, end) => show(i, !!end), get step() { return step; } };

// Overview
function buildOverview() {
  const grid = document.getElementById('ov-grid');
  CHAPTERS.forEach((c) => {
    const col = document.createElement('div');
    col.className = 'ov-ch';
    col.innerHTML = `<h4>${c.label}</h4>`;
    SLIDES.forEach((s, i) => {
      if (s.ch !== c.id) return;
      const b = document.createElement('button');
      b.innerHTML = `<i>${String(i + 1).padStart(2, '0')}</i>${s.name || 'Slide'}`;
      b.dataset.i = i;
      b.onclick = (e) => { e.stopPropagation(); toggleOverview(false); show(i, false, i > idx ? 1 : -1); };
      col.appendChild(b);
    });
    grid.appendChild(col);
  });
}
function markOverview() { overview.querySelectorAll('button[data-i]').forEach((b) => b.classList.toggle('cur', +b.dataset.i === idx)); }
function toggleOverview(force) { overview.classList.toggle('open', force ?? !overview.classList.contains('open')); }
buildOverview();

// Input
window.addEventListener('keydown', (e) => {
  if (e.target.closest && e.target.closest('input, textarea')) return;
  const k = e.key;
  if (overview.classList.contains('open') && k !== 'o' && k !== 'O' && k !== 'Escape') return;
  if (['ArrowRight', ' ', 'PageDown', 'Enter', 'ArrowDown'].includes(k)) { e.preventDefault(); e.shiftKey ? show(idx + 1) : next(); }
  else if (['ArrowLeft', 'PageUp', 'Backspace', 'ArrowUp'].includes(k)) { e.preventDefault(); e.shiftKey ? show(idx - 1, false, -1) : prev(); }
  else if (k === 'Home') show(0, false, -1);
  else if (k === 'End') show(SLIDES.length - 1);
  else if (k === 'o' || k === 'O') toggleOverview();
  else if (k === 'Escape') toggleOverview(false);
  else if (k === 't' || k === 'T') toggleTheme();
  else if (k === 'f' || k === 'F') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  else if (cur && cur.def.key) cur.def.key.call(cur.ctx, k, cur.el);
});
stage.addEventListener('click', (e) => {
  if (e.target.closest('button, a, [data-click], #overview')) return;
  if (e.clientX < window.innerWidth * 0.2) prev(); else next();
});
let tx = null;
stage.addEventListener('touchstart', (e) => (tx = e.touches[0].clientX), { passive: true });
stage.addEventListener('touchend', (e) => {
  if (tx == null) return;
  const dx = e.changedTouches[0].clientX - tx; tx = null;
  if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
});

window.addEventListener('hashchange', () => {
  const n = parseInt(location.hash.slice(1), 10);
  if (Number.isFinite(n) && n - 1 !== idx) show(n - 1, false, n - 1 > idx ? 1 : -1);
});
const start = parseInt(location.hash.slice(1), 10);
document.fonts.ready.then(() => show(Number.isFinite(start) ? start - 1 : 0));
