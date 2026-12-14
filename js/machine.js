// Execution Stage: code with a gliding spotlight, stack and heap with drawn reference arrows,
// and a console that types. A trace is a list of small changes; every step is folded into a
// full state so the presenter can step forward and backward freely.
import { codeHTML, fitFont, esc } from './util.js';

function locate(lines, loc) {
  if (loc == null) return null;
  if (typeof loc === 'number') return loc;
  const [needle, nth] = Array.isArray(loc) ? loc : [loc, 1];
  let seen = 0;
  for (let i = 0; i < lines.length; i++) if (lines[i].includes(needle) && ++seen === nth) return i;
  console.warn('machine: line not found', loc);
  return null;
}

const clone = (s) => JSON.parse(JSON.stringify(s));

export function compile(trace, lines) {
  const states = [];
  let s = { l: null, frames: [{ name: 'main', vars: {} }], objs: {}, order: [], out: [], n: '', ask: false };
  for (const t of trace) {
    s = clone(s);
    s.ask = !!t.ask;
    if ('l' in t) s.l = locate(lines, t.l);
    if ('n' in t) s.n = t.n;
    if (t.fr) s.frames = t.fr.map(([name, vars]) => ({ name, vars: { ...vars } }));
    if (t.push) s.frames.push({ name: t.push[0], vars: { ...t.push[1] } });
    if (t.pop) s.frames.pop();
    if (t.v) {
      const top = s.frames[s.frames.length - 1].vars;
      for (const [k, v] of Object.entries(t.v)) v === '-' ? delete top[k] : (top[k] = v);
    }
    if (t.o) for (const [id, o] of Object.entries(t.o)) {
      if (o.del) { delete s.objs[id]; s.order = s.order.filter((x) => x !== id); continue; }
      if (!s.objs[id]) { s.objs[id] = { t: '', f: {}, g: false, st: false }; s.order.push(id); }
      const ob = s.objs[id];
      if (o.t) ob.t = o.t;
      if ('g' in o) ob.g = o.g;
      if (o.st) ob.st = true;
      if (o.tag) ob.tag = o.tag;
      if (o.f) for (const [k, v] of Object.entries(o.f)) v === '-' ? delete ob.f[k] : (ob.f[k] = v);
    }
    if (t.outset) s.out = [...t.outset];
    if (t.out != null) s.out.push(...[].concat(t.out));
    states.push(s);
  }
  return states;
}

export function machineHTML(opts = {}) {
  const mem = opts.mem || 'full';
  return `<div class="mc ${mem === 'none' ? 'no-mem' : 'with-mem'}" style="${opts.cols ? `grid-template-columns:${opts.cols}` : ''}">
    <div class="mc-code panel"><div class="code-wrap"><div class="spot"></div><div class="code lit"></div></div><div class="mc-note"></div></div>
    <div class="mc-right">
      ${mem === 'none' ? '' : `<div class="mem panel" style="${mem === 'stack' || mem === 'heap' ? 'grid-template-columns:1fr' : ''}">
        ${mem === 'heap' ? '' : `<div class="mem-col"><div class="label">${opts.stackLabel || 'Stack: variables'}</div><div class="stack"></div></div>`}
        ${mem === 'stack' ? '' : `<div class="mem-col"><div class="label">${opts.heapLabel || 'Heap: objects'}</div><div class="heap"></div></div>`}
        <svg class="arrows"></svg></div>`}
      <div class="console panel"><div class="label"><span>Console output</span></div><div class="lines"></div></div>
    </div>
  </div>`;
}

export function createMachine(root, { code, trace, max = 34, noteless = false }) {
  let lines = code.split('\n');
  if (lines.length > 18) lines = lines.filter((l, i) => l.trim() !== '' || !/^\s/.test(lines[i + 1] || ''));
  code = lines.join('\n');
  const states = compile(trace, lines);
  const codeEl = root.querySelector('.code');
  const wrap = root.querySelector('.code-wrap');
  const spot = root.querySelector('.spot');
  const note = root.querySelector('.mc-note');
  const stack = root.querySelector('.stack');
  const heap = root.querySelector('.heap');
  const svg = root.querySelector('svg.arrows');
  const memEl = root.querySelector('.mem');
  const con = root.querySelector('.console .lines');
  if (noteless) note.remove();
  codeEl.innerHTML = codeHTML(code);
  const lnEls = [...codeEl.children];
  let cur = -1, typing = [], this_settle = 0;

  function sizeCode() {
    codeEl.style.fontSize = fitFont(code, wrap.clientWidth - 8, wrap.clientHeight - 4, max, 14, 1.45) + 'px';
  }
  sizeCode();

  const valHTML = (v) => {
    const s = String(v);
    if (s.startsWith('@')) return `<span class="v ref" data-to="${s.slice(1)}"></span>`;
    if (s === 'null') return `<span class="v null">null</span>`;
    return `<span class="v">${esc(s)}</span>`;
  };

  function render(i, prevState) {
    const s = states[i];
    // code spotlight
    lnEls.forEach((el, k) => el.classList.toggle('on', k === s.l));
    if (s.l != null) {
      const el = lnEls[s.l];
      spot.style.transform = `translateY(${el.offsetTop - 2}px)`;
      spot.style.height = el.offsetHeight + 4 + 'px';
      spot.classList.add('on');
      codeEl.classList.add('lit');
    } else { spot.classList.remove('on'); codeEl.classList.remove('lit'); }
    if (!noteless) note.innerHTML = s.n || '';

    // stack
    if (stack) {
      const pf = prevState ? prevState.frames : [];
      stack.innerHTML = s.frames.map((f, fi) => {
        const old = pf[fi] && pf[fi].name === f.name ? pf[fi].vars : null;
        const rows = Object.entries(f.vars).map(([k, v]) => {
          const isNew = !old || !(k in old);
          const changed = old && k in old && old[k] !== v;
          return `<div class="var${isNew ? '' : ' noanim'}${changed ? ' flash' : ''}" data-k="${esc(k)}"><span class="k">${esc(k)}</span>${valHTML(v)}</div>`;
        }).join('');
        return `<div class="sframe"><div class="fname">${esc(f.name)}</div>${rows || '<div class="var noanim" style="opacity:.4"><span class="k">&nbsp;</span></div>'}</div>`;
      }).reverse().join('');
    }
    // heap
    if (heap) {
      const po = prevState ? prevState.objs : {};
      heap.innerHTML = s.order.map((id) => {
        const o = s.objs[id];
        const old = po[id];
        let band = null, rows = '';
        for (const [k, v] of Object.entries(o.f)) {
          let name = k;
          if (k.includes('|')) {
            const [b, n] = k.split('|');
            name = n;
            if (b !== band) { band = b; rows += `<div class="band">${esc(b)}</div>`; }
          }
          const changed = old && k in old.f && old.f[k] !== v;
          rows += `<div class="var noanim${changed ? ' flash' : ''}"><span class="k">${esc(name)}</span>${valHTML(v)}</div>`;
        }
        return `<div class="obj${old ? ' noanim' : ''}${o.st ? ' static' : ''}${o.g ? ' gone' : ''}" data-id="${id}">
          <div class="otype"><span>${esc(o.t)}</span>${o.tag ? `<small>${esc(o.tag)}</small>` : ''}</div>${rows}</div>`;
      }).join('');
    }
    root.querySelectorAll('.noanim').forEach((e) => (e.style.animation = 'none'));
    (window.__afterPaint || requestAnimationFrame)(() => drawArrows(prevState));
    clearTimeout(this_settle);
    // the slide may still be easing in (scaled), so re-measure once it has settled
    this_settle = setTimeout(() => drawArrows(s), 950);

    // console
    typing.forEach(clearTimeout); typing = [];
    const prevOut = prevState ? prevState.out : [];
    const appended = prevState && i === cur + 1 && s.out.length > prevOut.length && s.out.slice(0, prevOut.length).every((x, k) => x === prevOut[k]);
    con.innerHTML = '';
    s.out.forEach((line, k) => {
      const d = document.createElement('div');
      d.className = 'ol';
      if (appended && k >= prevOut.length) {
        d.textContent = '';
        const delay = (k - prevOut.length) * 260;
        [...line].forEach((ch, c) => typing.push(setTimeout(() => (d.textContent += ch), delay + c * 22)));
        if (!line.length) d.textContent = '';
      } else d.textContent = line;
      con.appendChild(d);
    });
    if (s.ask) {
      const a = document.createElement('div');
      a.className = 'ol ask';
      a.textContent = 'Predict the output';
      con.appendChild(a);
    }
  }

  function drawArrows(prevState) {
    if (!svg) return;
    const sc = window.__scale || 1;
    const box = memEl.getBoundingClientRect();
    const prevRefs = new Set();
    if (prevState) prevState.frames.forEach((f) => Object.entries(f.vars).forEach(([k, v]) => String(v).startsWith('@') && prevRefs.add(f.name + k + v)));
    let html = '';
    root.querySelectorAll('.stack .var').forEach((row) => {
      const dot = row.querySelector('.v.ref');
      if (!dot) return;
      const target = heap && heap.querySelector(`.obj[data-id="${dot.dataset.to}"]`);
      if (!target) return;
      const a = dot.getBoundingClientRect(), b = target.getBoundingClientRect();
      const x1 = (a.left + a.width / 2 - box.left) / sc, y1 = (a.top + a.height / 2 - box.top) / sc;
      const x2 = (b.left - box.left) / sc - 4, y2 = (b.top - box.top) / sc + 26;
      const mx = (x1 + x2) / 2;
      const fname = row.closest('.sframe').querySelector('.fname').textContent;
      const isNew = !prevRefs.has(fname + row.dataset.k + '@' + dot.dataset.to);
      html += `<path class="${isNew ? 'new' : 'flow'}" pathLength="1" d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}"/><circle cx="${x2}" cy="${y2}" r="6"/>`;
    });
    svg.setAttribute('viewBox', `0 0 ${box.width / sc} ${box.height / sc}`);
    svg.innerHTML = html;
  }

  const onResize = () => { sizeCode(); if (cur >= 0) render(cur, null); };
  window.addEventListener('stage-resize', onResize);

  return {
    steps: states.length - 1,
    go(i) {
      i = Math.max(0, Math.min(states.length - 1, i));
      const prev = cur >= 0 ? states[cur] : null;
      render(i, prev);
      cur = i;
    },
    destroy() { typing.forEach(clearTimeout); window.removeEventListener('stage-resize', onResize); },
  };
}

// Convenience: a whole slide built around one machine.
export function machineSlide({ id, ch, name, src, title, lede, code, trace, mem, max, cols, stackLabel, heapLabel }) {
  return {
    id, ch, name, src,
    html: `<h2 class="t" style="font-size:62px">${title}</h2>${lede ? `<p class="lede">${lede}</p>` : ''}<div class="body">${machineHTML({ mem, cols, stackLabel, heapLabel })}</div>`,
    steps: trace.length - 1,
    mount(el) { this.m = createMachine(el, { code, trace, max }); },
    step(i) { this.m.go(i); },
    unmount() { this.m.destroy(); },
  };
}
