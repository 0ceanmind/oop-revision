// Atlas engine: the whole course is one world. Every slide is a 1920x1080 frame placed in it,
// and the camera flies between frames. Build steps run inside the frame you are visiting.
import { SLIDES, CHAPTERS } from './slides/index.js';

const gsap = window.gsap;
gsap.ticker.lagSmoothing(0);

const stage = document.getElementById('stage');
const world = document.getElementById('world');
const srcEl = document.getElementById('src');
const countEl = document.getElementById('count');
const progress = document.getElementById('progress');
const whereEl = document.getElementById('hud-where');
const mini = document.getElementById('mini');
const mapHint = document.getElementById('maphint');

// rAF pauses in background pages; a timer guarantees the callback still runs.
export function afterPaint(fn) {
  let done = false;
  const go = () => { if (!done) { done = true; fn(); } };
  requestAnimationFrame(() => requestAnimationFrame(go));
  setTimeout(go, 80);
}
window.__afterPaint = afterPaint;

/* ---------------- Layout of the world ---------------- */
const FW = 1920, FH = 1080, GX = 2360, GY = 1420, COLS = 4;
// cluster origins along a two-row route through the course
const ORIGIN = {
  intro: [0, 3200], w02: [11800, 3200], w03: [23600, 3200], w04: [35400, 3200],
  w05: [35400, 15600], w06: [23600, 15600], w07: [11800, 15600], arena: [0, 15600],
};
const pos = [];
const perCh = {};
SLIDES.forEach((s, i) => {
  const k = (perCh[s.ch] = (perCh[s.ch] ?? -1) + 1);
  const row = Math.floor(k / COLS), c = k % COLS, col = row % 2 ? COLS - 1 - c : c;
  const [ox, oy] = ORIGIN[s.ch];
  pos[i] = { x: ox + col * GX, y: oy + row * GY };
});
const WORLD_W = 35400 + COLS * GX, WORLD_H = 15600 + 6 * GY + 400;

// Everything far away (stars, routes, worlds, labels, slide thumbnails) is drawn on ONE screen-sized
// canvas. Only the slide you are visiting is real HTML, moved with a GPU transform. This keeps every
// frame cheap: nothing huge is ever repainted.
const clusterBox = (ch) => {
  const idx = SLIDES.map((s, i) => (s.ch === ch ? i : -1)).filter((i) => i >= 0);
  const xs = idx.map((i) => pos[i].x), ys = idx.map((i) => pos[i].y);
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs) + FW, y1: Math.max(...ys) + FH };
};
const R = 1300;
const worlds = CHAPTERS.map((c, k) => {
  const b = clusterBox(c.id);
  return { tag: c.tag, title: c.title, ox: b.x0 + R / 2, oy: b.y0 - 2500 + R / 2, k };
});
const routes = worlds.slice(1).map((w, k) => {
  const a = worlds[k];
  return a.ox === w.ox ? { a, b: w, c1: [a.ox + 7000, a.oy], c2: [w.ox + 7000, w.oy] } : { a, b: w, q: [(a.ox + w.ox) / 2, a.oy - 2600] };
});
const names = SLIDES.map((s) => s.name || '');
const tags = SLIDES.map((s) => CHAPTERS.find((c) => c.id === s.ch).tag);

/* ---------------- Camera ---------------- */
const cam = { x: pos[0].x + FW / 2, y: pos[0].y + FH / 2, s: 1 };
let stageScale = 1;
const MAP = { x: WORLD_W / 2, y: WORLD_H / 2 + 600, s: 0.94 * Math.min(FW / (WORLD_W + 3000), FH / (WORLD_H + 4200)) };

const cv = document.getElementById('sky');
const g = cv.getContext('2d');
let Q = 1; // backing-store density
function sizeCanvas() {
  Q = Math.min(1.5, Math.max(1, (window.devicePixelRatio || 1) * stageScale));
  cv.width = Math.round(1920 * Q); cv.height = Math.round(1080 * Q);
}
const stars = Array.from({ length: 380 }, () => ({ x: Math.random() * 1920, y: Math.random() * 1080, z: Math.random() * 0.9 + 0.1, r: Math.random() * 1.5 + 0.4, t: Math.random() * 6.28 }));
let tw = 0, dash = 0;
const live = new Set(); // indexes whose real HTML is mounted (their thumbnails are not drawn)

function toScreen(x, y) { return [960 + (x - cam.x) * cam.s, 540 + (y - cam.y) * cam.s]; }
function draw() {
  g.setTransform(Q, 0, 0, Q, 0, 0);
  g.clearRect(0, 0, 1920, 1080);
  // stars, parallax
  for (const st of stars) {
    const px = (((st.x - cam.x * st.z * 0.045) % 1920) + 1920) % 1920;
    const py = (((st.y - cam.y * st.z * 0.045) % 1080) + 1080) % 1080;
    g.globalAlpha = (0.25 + st.z * 0.6) * (0.75 + 0.25 * Math.sin(tw + st.t));
    g.fillStyle = st.z > 0.8 ? '#ffe9b8' : '#cfe0ff';
    g.fillRect(px, py, st.r * 1.3, st.r * 1.3);
  }
  g.globalAlpha = 1;
  // world space
  const s = cam.s;
  g.setTransform(Q * s, 0, 0, Q * s, Q * (960 - cam.x * s), Q * (540 - cam.y * s));
  const vx0 = cam.x - 960 / s, vy0 = cam.y - 540 / s, vx1 = cam.x + 960 / s, vy1 = cam.y + 540 / s;
  // routes
  g.strokeStyle = 'rgba(121,227,255,0.42)'; g.lineWidth = Math.max(80, 3 / s); g.lineCap = 'round';
  g.setLineDash([60, 220]); g.lineDashOffset = -dash;
  g.beginPath();
  for (const r of routes) {
    g.moveTo(r.a.ox, r.a.oy);
    r.q ? g.quadraticCurveTo(r.q[0], r.q[1], r.b.ox, r.b.oy) : g.bezierCurveTo(r.c1[0], r.c1[1], r.c2[0], r.c2[1], r.b.ox, r.b.oy);
  }
  g.stroke(); g.setLineDash([]);
  // worlds: halo, planet, label
  for (const w of worlds) {
    if (w.ox + 3000 < vx0 || w.ox - 3000 > vx1 || w.oy + 3000 < vy0 || w.oy - 3000 > vy1) { if (!(w.ox + 9000 > vx0 && w.ox < vx1 && w.oy + 2000 > vy0 && w.oy - 2000 < vy1)) continue; }
    const pulse = 1 + 0.05 * Math.sin(tw * 0.4 + w.k);
    const hr = R * 1.6 * pulse;
    let gr = g.createRadialGradient(w.ox, w.oy, 0, w.ox, w.oy, hr);
    gr.addColorStop(0, 'rgba(242,193,78,0.30)'); gr.addColorStop(0.4, 'rgba(242,193,78,0.07)'); gr.addColorStop(1, 'rgba(242,193,78,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(w.ox, w.oy, hr, 0, 6.283); g.fill();
    gr = g.createRadialGradient(w.ox - R * 0.16, w.oy - R * 0.2, 0, w.ox, w.oy, R / 2);
    gr.addColorStop(0, '#fff6da'); gr.addColorStop(0.3, '#f2c14e'); gr.addColorStop(0.65, '#a8721a'); gr.addColorStop(1, '#3a2608');
    g.fillStyle = gr; g.beginPath(); g.arc(w.ox, w.oy, R / 2, 0, 6.283); g.fill();
    g.textBaseline = 'top';
    g.fillStyle = '#f2c14e'; g.font = '600 640px "JetBrains Mono", monospace'; g.fillText(w.tag, w.ox + R / 2 + 300, w.oy - R / 2 + 150);
    g.fillStyle = '#eef3ff'; g.font = '700 440px "Schibsted Grotesk", sans-serif'; g.fillText(w.title, w.ox + R / 2 + 300, w.oy - R / 2 + 830);
  }
  // slide thumbnails
  const showText = 140 * s > 4;
  for (let i = 0; i < pos.length; i++) {
    if (live.has(i)) continue;
    const { x, y } = pos[i];
    if (x + FW < vx0 || x > vx1 || y + FH < vy0 || y > vy1) continue;
    g.fillStyle = i === hover ? 'rgba(24,36,80,0.85)' : 'rgba(10,18,44,0.6)';
    g.strokeStyle = i === hover ? '#f2c14e' : 'rgba(121,227,255,0.24)';
    g.lineWidth = Math.max(5, 1.5 / s);
    g.beginPath(); g.roundRect(x, y, FW, FH, 56); g.fill(); g.stroke();
    if (showText) {
      g.textBaseline = 'alphabetic';
      g.fillStyle = '#f2c14e'; g.font = '500 90px "JetBrains Mono", monospace'; g.fillText(tags[i], x + 110, y + FH - 320);
      g.fillStyle = '#eef3ff'; g.font = '700 128px "Schibsted Grotesk", sans-serif';
      wrapText(names[i], x + 110, y + FH - 200, FW - 220, 140);
    }
  }
}
const wrapCache = new Map();
function wrapText(t, x, y, maxW, lh) {
  let lines = wrapCache.get(t);
  if (!lines) {
    lines = []; let line = '';
    for (const w of t.split(' ')) { const test = line ? line + ' ' + w : w; if (g.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test; }
    lines.push(line); lines = lines.slice(-2); wrapCache.set(t, lines);
  }
  lines.forEach((l, k) => g.fillText(l, x, y - (lines.length - 1 - k) * lh));
}
gsap.ticker.add(() => { tw += 0.02; dash += 6; draw(); placeFrames(); });
window.__atlasDraw = () => { draw(); placeFrames(); };

const frameEls = new Map(); // index -> element
function placeFrames() {
  for (const [i, el] of frameEls) {
    const [sx, sy] = toScreen(pos[i].x, pos[i].y);
    el.style.transform = `translate3d(${sx}px, ${sy}px, 0) scale(${cam.s})`;
  }
}
function apply() {
  window.__scale = stageScale * cam.s;
  placeFrames();
  const u = mini.querySelector('u');
  if (u) {
    const w = (FW / cam.s / WORLD_W) * 150, h = (FH / cam.s / WORLD_H) * 62;
    Object.assign(u.style, { width: Math.max(4, w) + 'px', height: Math.max(3, h) + 'px', left: (cam.x / WORLD_W) * 150 - w / 2 + 'px', top: (cam.y / WORLD_H) * 62 - h / 2 + 'px' });
  }
}

let flight = null;
function fly(to, done) {
  if (flight) flight.kill();
  if (window.__fast) { flight = null; Object.assign(cam, { x: to.x, y: to.y, s: to.s }); apply(); done && done(); return; }
  const d = Math.hypot(to.x - cam.x, to.y - cam.y);
  const far = d > 4000;
  const dur = window.__fast ? 0.05 : far ? 2.2 : d > 10 ? 1.1 : 0.6;
  const dip = far ? Math.max(MAP.s * 1.6, Math.min(0.18, 2200 / d)) : Math.min(cam.s, to.s) * (d > 10 ? 0.74 : 1);
  world.classList.add('flying');
  flight = gsap.timeline({ onUpdate: apply, onComplete: () => { world.classList.remove('flying'); flight = null; apply(); done && done(); } })
    .to(cam, { x: to.x, y: to.y, duration: dur, ease: 'power3.inOut' }, 0)
    .to(cam, { s: dip, duration: dur * 0.48, ease: 'power2.inOut' }, 0)
    .to(cam, { s: to.s, duration: dur * 0.52, ease: 'power3.out' }, dur * 0.48);
}

function fit() {
  stageScale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  stage.style.transform = `scale(${stageScale}) translate(-50%, -50%)`;
  sizeCanvas();
  apply();
  window.dispatchEvent(new Event('stage-resize'));
}
window.addEventListener('resize', fit);

// minimap dots
SLIDES.forEach((s, i) => { const d = document.createElement('i'); d.style.left = (pos[i].x / WORLD_W) * 150 + 'px'; d.style.top = (pos[i].y / WORLD_H) * 62 + 'px'; mini.appendChild(d); });
mini.appendChild(document.createElement('u'));
mini.addEventListener('click', (e) => { e.stopPropagation(); toggleMap(); });

// which slide thumbnail is under the pointer (world hit test)
let hover = -1;
function hitTest(e) {
  const r = stage.getBoundingClientRect();
  const sx = (e.clientX - r.left) / stageScale, sy = (e.clientY - r.top) / stageScale;
  const wx = cam.x + (sx - 960) / cam.s, wy = cam.y + (sy - 540) / cam.s;
  for (let i = 0; i < pos.length; i++) if (!live.has(i) && wx >= pos[i].x && wx <= pos[i].x + FW && wy >= pos[i].y && wy <= pos[i].y + FH) return i;
  return -1;
}
stage.addEventListener('mousemove', (e) => {
  if (e.target !== cv && e.target !== stage && e.target !== world) { if (hover !== -1) hover = -1; return; }
  hover = hitTest(e); cv.style.cursor = hover >= 0 ? 'pointer' : '';
});

/* ---------------- Slides inside frames ---------------- */
let idx = -1, step = 0, cur = null, mapOpen = false;

function stepsOf(s, el) {
  if (typeof s.steps === 'number') return s.steps;
  let max = 0;
  el.querySelectorAll('[data-s]').forEach((n) => (max = Math.max(max, +n.dataset.s)));
  return max;
}
function applyStep(dir) {
  const { def, el } = cur;
  el.querySelectorAll('[data-s]').forEach((n) => n.classList.toggle('on', +n.dataset.s <= step));
  el.querySelectorAll('[data-past]').forEach((n) => n.classList.toggle('past', step > +n.dataset.past));
  el.dataset.step = step;
  def.step && def.step.call(cur.ctx, step, el, dir);
}
function unmount(c) {
  if (!c) return;
  c.def.unmount && c.def.unmount.call(c.ctx, c.el);
  gsap.to(c.frame, { opacity: 0, duration: 0.4, onComplete: () => { c.frame.remove(); if (frameEls.get(c.i) === c.frame) { frameEls.delete(c.i); live.delete(c.i); } } });
}
function titleIn(el) {
  const t = el.querySelector('.t, .big');
  if (!t || !window.SplitText) return;
  const sp = new window.SplitText(t, { type: 'words', wordsClass: 'w' });
  gsap.from(sp.words, { opacity: 0, y: 40, stagger: 0.05, duration: 0.8, ease: 'expo.out', onComplete: () => sp.revert() });
}

let mounted = [];
function show(i, atEnd = false) {
  i = Math.max(0, Math.min(SLIDES.length - 1, i));
  if (mapOpen) closeMap(false);
  if (i === idx && cur) { fly({ x: pos[i].x + FW / 2, y: pos[i].y + FH / 2, s: 1 }); return; }
  const def = SLIDES[i];
  if (frameEls.has(i)) { const old = mounted.find((m) => m.i === i); if (old) { old.def.unmount && old.def.unmount.call(old.ctx, old.el); mounted = mounted.filter((m) => m !== old); } frameEls.get(i).remove(); }
  const frame = document.createElement('div');
  frame.className = 'frame';
  const el = document.createElement('section');
  el.className = 'slide ' + (def.cls || '');
  el.innerHTML = def.html;
  el.style.opacity = 0;
  frame.appendChild(el);
  world.appendChild(frame);
  frameEls.set(i, frame); live.add(i);
  placeFrames();
  const ctx = {};
  const mine = { def, el, ctx, frame, max: 0, i };
  cur = mine;
  idx = i;
  step = 0;
  mounted.push(mine);
  chrome(i);
  fly({ x: pos[i].x + FW / 2, y: pos[i].y + FH / 2, s: 1 }, () => {
    if (cur !== mine) return;
    mounted.forEach((m) => m !== mine && unmount(m));
    mounted = [mine];
    def.mount && def.mount.call(ctx, el);
    decorateCode(el);
    mine.max = stepsOf(def, el);
    step = atEnd ? mine.max : 0;
    if (window.__fast) el.style.opacity = 1; else { gsap.to(el, { opacity: 1, duration: 0.6 }); titleIn(el); }
    afterPaint(() => { if (cur === mine) applyStep(0); });
  });
}

function chrome(i) {
  const def = SLIDES[i];
  const ch = CHAPTERS.find((c) => c.id === def.ch);
  srcEl.innerHTML = def.src ? `Source: <b>${def.src}</b>` : '';
  countEl.textContent = `${i + 1} / ${SLIDES.length}`;
  progress.style.width = `${((i + 1) / SLIDES.length) * 100}%`;
  whereEl.innerHTML = `<b>${ch.tag}</b><span>${ch.title}</span>`;
  mini.querySelectorAll('i').forEach((d, k) => d.classList.toggle('done', k <= i));
  history.replaceState(null, '', '#' + (i + 1));
}

function next() {
  if (!cur || flight) { if (flight) flight.progress(1); return; }
  if (step < cur.max) { step++; applyStep(1); } else show(idx + 1);
}
function prev() {
  if (!cur || flight) { if (flight) flight.progress(1); return; }
  if (step > 0) { step--; applyStep(-1); } else show(idx - 1, true);
}

function toggleMap() { mapOpen ? closeMap(true) : openMap(); }
function openMap() { mapOpen = true; mapHint.classList.add('on'); fly(MAP); }
function closeMap(back) { mapOpen = false; mapHint.classList.remove('on'); if (back && idx >= 0) fly({ x: pos[idx].x + FW / 2, y: pos[idx].y + FH / 2, s: 1 }); }

window.__deck = { next, prev, go: (i, end) => show(i, !!end), get step() { return step; }, get flying() { return !!flight; }, map: toggleMap };

/* ---------------- Copy code ---------------- */
function panelCode(panel) {
  const rows = panel.querySelectorAll('.ml');
  if (rows.length) return [...rows].filter((r) => !r.classList.contains('hid') && !r.classList.contains('del')).map((r) => r.textContent.replace(/\s+$/, '')).join('\n');
  const lns = panel.querySelectorAll('.ln');
  if (lns.length) return [...lns].map((r) => r.textContent.replace(/ /g, ' ').replace(/\s+$/, '')).join('\n');
  const pre = panel.querySelector('pre');
  if (pre) return pre.textContent;
  return (panel.querySelector('.code') || panel).innerText;
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) {
    const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy'); ta.remove(); return ok;
  }
}
function flashCopied(btn, ok) {
  btn.textContent = ok ? 'Copied' : 'Copy failed'; btn.classList.toggle('ok', ok);
  clearTimeout(btn._t); btn._t = setTimeout(() => { btn.textContent = 'Copy code'; btn.classList.remove('ok'); }, 1600);
}
function decorateCode(el) {
  const panels = [...el.querySelectorAll('.panel')].filter((p) => p.querySelector('.code, pre, .ln, .ml') && !p.querySelector('.panel'));
  panels.forEach((p) => {
    if (p.querySelector(':scope > .copybtn')) return;
    if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
    const b = document.createElement('button');
    b.className = 'copybtn'; b.type = 'button'; b.textContent = 'Copy code'; b.title = 'Copy this code (Ctrl+C)';
    b.addEventListener('click', async (e) => { e.stopPropagation(); flashCopied(b, await copyText(panelCode(p))); });
    p.appendChild(b);
  });
}
async function copyCurrent() {
  if (!cur) return;
  const p = cur.el.querySelector('.pc.foc') || [...cur.el.querySelectorAll('.panel')].find((x) => x.querySelector(':scope > .copybtn'));
  if (!p) return;
  flashCopied(p.querySelector(':scope > .copybtn'), await copyText(panelCode(p)));
}

/* ---------------- Input ---------------- */
window.addEventListener('keydown', (e) => {
  if (e.target.closest && e.target.closest('input, textarea')) return;
  const k = e.key;
  if ((e.ctrlKey || e.metaKey) && (k === 'c' || k === 'C')) { if (!String(window.getSelection())) { e.preventDefault(); copyCurrent(); } return; }
  if (['ArrowRight', ' ', 'PageDown', 'Enter', 'ArrowDown'].includes(k)) { e.preventDefault(); if (mapOpen) closeMap(true); else e.shiftKey ? show(idx + 1) : next(); }
  else if (['ArrowLeft', 'PageUp', 'Backspace', 'ArrowUp'].includes(k)) { e.preventDefault(); if (mapOpen) closeMap(true); else e.shiftKey ? show(idx - 1) : prev(); }
  else if (k === 'Home') show(0);
  else if (k === 'End') show(SLIDES.length - 1);
  else if (k === 'o' || k === 'O' || k === 'm' || k === 'M') toggleMap();
  else if (k === 'Escape') { if (mapOpen) closeMap(true); }
  else if (k === 'f' || k === 'F') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  else if (cur && cur.def.key) cur.def.key.call(cur.ctx, k, cur.el);
});
stage.addEventListener('click', (e) => {
  if (String(window.getSelection())) return; // selecting code to copy must not change slide
  if (e.target.closest('button, a, [data-click], #mini')) return;
  if (e.target === cv || e.target === stage || e.target === world || mapOpen) { const h = hitTest(e); if (h >= 0) { show(h); return; } if (mapOpen) return; }
  if (e.clientX < window.innerWidth * 0.18) prev(); else next();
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
  if (Number.isFinite(n) && n - 1 !== idx) show(n - 1);
});

fit();
const start = parseInt(location.hash.slice(1), 10);
document.fonts.ready.then(() => {
  const first = Number.isFinite(start) ? start - 1 : 0;
  // open on the map, then dive into the first frame
  Object.assign(cam, MAP); sizeCanvas(); apply();
  setTimeout(() => show(first), 500);
});
