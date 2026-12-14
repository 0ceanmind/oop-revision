export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const KW = new Set('public private protected class interface extends implements static final void int double float long short byte char boolean new return if else for while do switch case break continue default try catch finally throw throws this super import package true false null'.split(' '));

// Tokenise one line of Java into highlighted HTML.
export function hlLine(line) {
  let out = '', i = 0;
  const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|('(?:[^'\\]|\\.)')|(@\w+)|(\b\d+(?:\.\d+)?[LFf]?\b)|([A-Za-z_]\w*)|(\s+)|(.)/g;
  let m;
  while ((m = re.exec(line))) {
    const [t, com, str, ch, ann, num, word] = m;
    if (com) out += `<span class="tk-com">${esc(com)}</span>`;
    else if (str || ch) out += `<span class="tk-str">${esc(t)}</span>`;
    else if (ann) out += `<span class="tk-ann">${esc(ann)}</span>`;
    else if (num) out += `<span class="tk-num">${t}</span>`;
    else if (word) {
      if (KW.has(word)) out += `<span class="tk-kw">${word}</span>`;
      else if (/^[A-Z]/.test(word)) out += `<span class="tk-type">${word}</span>`;
      else out += word;
    } else out += esc(t);
  }
  return out;
}

export function codeHTML(code, opts = {}) {
  const lines = code.split('\n');
  return lines.map((l, i) => `<div class="ln" data-i="${i}">${hlLine(l) || ' '}</div>`).join('');
}

// Largest font size (px) so `code` fits inside w x h at line-height lh.
export function fitFont(code, w, h, max = 30, min = 18, lh = 1.5) {
  const lines = code.split('\n');
  const cols = Math.max(...lines.map((l) => l.length), 10);
  const byH = h / (lines.length * lh);
  const byW = w / (cols * 0.602);
  return Math.max(min, Math.min(max, Math.floor(Math.min(byH, byW))));
}

// A static code block that sizes itself to its box once mounted.
export function codeBlock(code, cls = '') {
  return `<div class="code autofit ${cls}" data-code="${encodeURIComponent(code)}">${codeHTML(code)}</div>`;
}
export function autofit(root, max = 30) {
  root.querySelectorAll('.code.autofit').forEach((el) => {
    const box = el.parentElement;
    const cs = getComputedStyle(box);
    const w = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const h = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - (el.offsetTop - box.firstElementChild.offsetTop);
    const m = +(el.dataset.max || max);
    el.style.fontSize = fitFont(decodeURIComponent(el.dataset.code), w, h, m) + 'px';
  });
}

/* Diagram: absolutely positioned nodes with SVG connectors whose geometry is known up front.
   nodes: [{id, x, y, w, h, html, cls, s, fx}]
   edges: [{a, b, s, cls, from:'b'|'r'|'l'|'t', to:'t'|'l'|'r'|'b', label, bend}] */
export function diagram({ nodes, edges = [], w = 1696, h = 760 }) {
  const N = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const pt = (n, side) => ({
    t: [n.x + n.w / 2, n.y], b: [n.x + n.w / 2, n.y + n.h],
    l: [n.x, n.y + n.h / 2], r: [n.x + n.w, n.y + n.h / 2],
  })[side];
  let labels = '';
  const paths = edges.map((e) => {
    const A = N[e.a], B = N[e.b];
    const [x1, y1] = pt(A, e.from || 'b');
    const [x2, y2] = pt(B, e.to || 't');
    let d;
    if ((e.from || 'b') === 'b' && (e.to || 't') === 't') {
      const my = (y1 + y2) / 2;
      d = `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
    } else if (e.straight) d = `M${x1},${y1} L${x2},${y2}`;
    else if ((e.from === 'r' && e.to === 'r') || (e.from === 'l' && e.to === 'l')) {
      const b = (e.from === 'r' ? 1 : -1) * (e.bend || 120);
      const bx = e.from === 'r' ? Math.max(x1, x2) : Math.min(x1, x2);
      d = `M${x1},${y1} C${bx + b},${y1} ${bx + b},${y2} ${x2},${y2}`;
    }
    else {
      const mx = (x1 + x2) / 2;
      d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
    }
    if (e.label) labels += `<div class="elabel" ${e.s != null ? `data-s="${e.s}" data-fx="fade"` : ''} style="left:${(x1 + x2) / 2 + (e.lx || 0)}px;top:${(y1 + y2) / 2 + (e.ly || 0)}px">${e.label}</div>`;
    return `<path d="${d}" pathLength="1" class="${e.cls || ''}" ${e.s != null ? `data-s="${e.s}"` : ''} marker-end="${e.arrow ? 'url(#ah)' : ''}"/>`;
  }).join('');
  const boxes = nodes.map((n) => `<div class="node ${n.cls || ''}" ${n.s != null ? `data-s="${n.s}"` : ''} ${n.fx ? `data-fx="${n.fx}"` : 'data-fx="scale"'} ${n.past != null ? `data-past="${n.past}"` : ''}
      style="left:${n.x}px;top:${n.y}px;width:${n.w}px;height:${n.h}px">${n.html}</div>`).join('');
  return `<div class="dg" style="width:${w}px;height:${h}px"><svg viewBox="0 0 ${w} ${h}">${paths}</svg>${boxes}${labels}</div>`;
}
