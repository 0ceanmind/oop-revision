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
world.style.width = WORLD_W + 'px'; world.style.height = WORLD_H + 'px';

// routes between clusters, orbs and giant labels for the map view
const clusterBox = (ch) => {
  const idx = SLIDES.map((s, i) => (s.ch === ch ? i : -1)).filter((i) => i >= 0);
  const xs = idx.map((i) => pos[i].x), ys = idx.map((i) => pos[i].y);
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs) + FW, y1: Math.max(...ys) + FH };
};
let routes = '';
const order = CHAPTERS.map((c) => c.id);
order.forEach((ch, k) => {
  const b = clusterBox(ch);
  const cx = (b.x0 + b.x1) / 2, top = b.y0;
  // orb and giant label float above each cluster, never over a slide
  const R = 1300, oy = top - 2500, ox = b.x0 + R / 2;
  const halo = document.createElement('div'); halo.className = 'orb-halo';
  Object.assign(halo.style, { left: ox - R * 1.6 + 'px', top: oy + R / 2 - R * 1.6 + 'px', width: R * 3.2 + 'px', height: R * 3.2 + 'px' });
  const orb = document.createElement('div'); orb.className = 'orb';
  Object.assign(orb.style, { left: ox - R / 2 + 'px', top: oy + 'px', width: R + 'px', height: R + 'px' });
  world.append(halo, orb);
  gsap.to(halo, { scale: 1.08, opacity: 0.75, duration: 4 + k * 0.3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  const lab = document.createElement('div'); lab.className = 'wlabel';
  const c = CHAPTERS[k];
  lab.innerHTML = `<b>${c.tag}</b><span>${c.title}</span>`;
  Object.assign(lab.style, { left: ox + R / 2 + 300 + 'px', top: oy + 150 + 'px' });
  world.append(lab);
  if (k) {
    const p = clusterBox(order[k - 1]);
    const ax = p.x0 + R / 2, ay = p.y0 - 2500 + R / 2, bx = ox, by = oy + R / 2;
    routes += ax === bx ? `M${ax},${ay} C${ax + 7000},${ay} ${bx + 7000},${by} ${bx},${by} ` : `M${ax},${ay} Q${(ax + bx) / 2},${ay - 2600} ${bx},${by} `;
  }
});
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
svg.setAttribute('class', 'routes'); svg.setAttribute('width', WORLD_W); svg.setAttribute('height', WORLD_H);
svg.innerHTML = `<path d="${routes}"/>`;
world.prepend(svg);
gsap.to(svg.querySelector('path'), { strokeDashoffset: -2800, duration: 8, repeat: -1, ease: 'none' });

// frames with their ghost (what you see from far away)
const frames = SLIDES.map((s, i) => {
  const f = document.createElement('div');
  f.className = 'frame';
  f.style.left = pos[i].x + 'px'; f.style.top = pos[i].y + 'px';
  const ch = CHAPTERS.find((c) => c.id === s.ch);
  f.innerHTML = `<div class="fghost" data-i="${i}"><i>${ch.tag}</i><b>${s.name || ''}</b></div>`;
  f.querySelector('.fghost').addEventListener('click', (e) => { e.stopPropagation(); show(i, false); });
  world.appendChild(f);
  return f;
});

/* ---------------- Camera ---------------- */
const cam = { x: pos[0].x + FW / 2, y: pos[0].y + FH / 2, s: 1 };
let stageScale = 1;
const MAP = { x: WORLD_W / 2, y: WORLD_H / 2 - 1100, s: 0.94 * Math.min(FW / (WORLD_W + 3000), FH / (WORLD_H + 4200)) };

const sky = document.getElementById('sky');
const sctx = sky.getContext('2d');
const stars = Array.from({ length: 520 }, () => ({ x: Math.random() * 1920, y: Math.random() * 1080, z: Math.random() * 0.9 + 0.1, r: Math.random() * 1.6 + 0.35, t: Math.random() * 6.28 }));
let tw = 0;
function drawSky() {
  sctx.clearRect(0, 0, 1920, 1080);
  for (const st of stars) {
    const px = (((st.x - cam.x * st.z * 0.045) % 1920) + 1920) % 1920;
    const py = (((st.y - cam.y * st.z * 0.045) % 1080) + 1080) % 1080;
    sctx.globalAlpha = (0.25 + st.z * 0.6) * (0.75 + 0.25 * Math.sin(tw + st.t));
    sctx.fillStyle = st.z > 0.8 ? '#ffe9b8' : '#cfe0ff';
    sctx.beginPath(); sctx.arc(px, py, st.r * (0.7 + Math.min(cam.s, 1) * 0.5), 0, 6.283); sctx.fill();
  }
}
gsap.ticker.add(() => { tw += 0.02; drawSky(); });

function apply() {
  world.style.transform = `translate(${960 - cam.x * cam.s}px, ${540 - cam.y * cam.s}px) scale(${cam.s})`;
  window.__scale = stageScale * cam.s;
  const u = mini.querySelector('u');
  if (u) {
    const w = (FW / cam.s / WORLD_W) * 150, h = (FH / cam.s / WORLD_H) * 62;
    Object.assign(u.style, { width: Math.max(4, w) + 'px', height: Math.max(3, h) + 'px', left: (cam.x / WORLD_W) * 150 - w / 2 + 'px', top: (cam.y / WORLD_H) * 62 - h / 2 + 'px' });
  }
}

let flight = null;
function fly(to, done) {
  if (flight) flight.kill();
  const d = Math.hypot(to.x - cam.x, to.y - cam.y);
  const far = d > 4000;
  const dur = window.__fast ? 0.05 : far ? 2.4 : d > 10 ? 1.25 : 0.6;
  const dip = far ? Math.max(MAP.s * 1.6, Math.min(0.18, 2200 / d)) : Math.min(cam.s, to.s) * (d > 10 ? 0.72 : 1);
  world.classList.add('flying');
  flight = gsap.timeline({ onUpdate: apply, onComplete: () => { world.classList.remove('flying'); flight = null; apply(); done && done(); } })
    .to(cam, { x: to.x, y: to.y, duration: dur, ease: 'power3.inOut' }, 0)
    .to(cam, { s: dip, duration: dur * 0.48, ease: 'power2.inOut' }, 0)
    .to(cam, { s: to.s, duration: dur * 0.52, ease: 'power3.out' }, dur * 0.48);
}

function fit() {
  stageScale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  stage.style.transform = `scale(${stageScale}) translate(-50%, -50%)`;
  apply();
  window.dispatchEvent(new Event('stage-resize'));
}
window.addEventListener('resize', fit);

// minimap dots
SLIDES.forEach((s, i) => { const d = document.createElement('i'); d.style.left = (pos[i].x / WORLD_W) * 150 + 'px'; d.style.top = (pos[i].y / WORLD_H) * 62 + 'px'; mini.appendChild(d); });
mini.appendChild(document.createElement('u'));
mini.addEventListener('click', (e) => { e.stopPropagation(); toggleMap(); });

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
  c.frame.classList.remove('live');
  gsap.to(c.el, { opacity: 0, duration: 0.5, onComplete: () => c.el.remove() });
}
function titleIn(el) {
  const t = el.querySelector('.t, .big');
  if (!t || !window.SplitText) return;
  const sp = new window.SplitText(t, { type: 'words', wordsClass: 'w' });
  gsap.from(sp.words, { opacity: 0, y: 46, filter: 'blur(10px)', stagger: 0.05, duration: 0.9, ease: 'expo.out', onComplete: () => sp.revert() });
}

let mounted = [];
function show(i, atEnd = false) {
  i = Math.max(0, Math.min(SLIDES.length - 1, i));
  if (mapOpen) closeMap(false);
  if (i === idx && cur) { fly({ x: pos[i].x + FW / 2, y: pos[i].y + FH / 2, s: 1 }); return; }
  const def = SLIDES[i];
  const frame = frames[i];
  const el = document.createElement('section');
  el.className = 'slide ' + (def.cls || '');
  el.innerHTML = def.html;
  el.style.opacity = 0;
  frame.appendChild(el);
  const ctx = {};
  const mine = { def, el, ctx, frame, max: 0 };
  cur = mine;
  idx = i;
  step = 0;
  mounted.push(mine);
  chrome(i);
  fly({ x: pos[i].x + FW / 2, y: pos[i].y + FH / 2, s: 1 }, () => {
    if (cur !== mine) return;
    mounted.forEach((m) => m !== mine && unmount(m));
    mounted = [mine];
    frame.classList.add('live');
    def.mount && def.mount.call(ctx, el);
    mine.max = stepsOf(def, el);
    step = atEnd ? mine.max : 0;
    gsap.to(el, { opacity: 1, duration: 0.6 });
    titleIn(el);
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

/* ---------------- Input ---------------- */
window.addEventListener('keydown', (e) => {
  if (e.target.closest && e.target.closest('input, textarea')) return;
  const k = e.key;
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
  if (e.target.closest('button, a, [data-click], .fghost, #mini')) return;
  if (mapOpen) return;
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
  Object.assign(cam, MAP); apply();
  setTimeout(() => show(first), 500);
});
