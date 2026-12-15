// Paste-able checker: reports text that overlaps other text, spills out of its card, or leaves the frame.
// Usage in the page: await window.__overlap(fromIndex, toIndex)
window.__overlap = async function (from = 0, to = 999) {
  if (!document.getElementById('qa-style')) { const st = document.createElement('style'); st.id = 'qa-style'; st.textContent = '*, *::before, *::after { transition: none !important; animation-duration: 0s !important; animation-delay: 0s !important; }'; document.head.appendChild(st); }
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // one rectangle per rendered line, trimmed to the glyph band so tight leading is not an overlap
  const lineRects = (n) => {
    const out = [];
    for (const c of n.childNodes) {
      if (c.nodeType !== 3 || !c.textContent.trim()) continue;
      const rg = document.createRange(); rg.selectNodeContents(c);
      for (const q of rg.getClientRects()) { if (q.width < 1 || q.height < 1) continue; const pad = q.height * 0.14; out.push({ l: q.left, r: q.right, t: q.top + pad, b: q.bottom - pad }); }
    }
    return out;
  };
  const visible = (n, root) => { for (let a = n; a && a !== root.parentElement; a = a.parentElement) { const cs = getComputedStyle(a); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) return false; } return true; };
  const report = [];
  const total = +document.getElementById('count').textContent.split('/')[1];
  for (let i = from; i < Math.min(to, total); i++) {
    window.__deck.go(i, true);
    await wait(150); while (window.__deck.flying) await wait(50); await wait(window.__fast ? 1700 : 2300);
    const all = document.querySelectorAll('#world .frame .slide'); const el = all[all.length - 1];
    if (!el) { report.push([i + 1, 'no live slide']); continue; }
    const fr = el.getBoundingClientRect();
    const leaves = [...el.querySelectorAll('*')].filter((n) => !n.closest('svg, [data-free]') && [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()) && visible(n, el));
    const boxes = leaves.flatMap((n) => lineRects(n).map((r) => ({ n, r })));
    const issues = [];
    const sc = fr.width / 1920;
    for (const b of boxes) {
      const { r } = b;
      if (r.l < fr.left - 2 || r.r > fr.right + 2 || r.t < fr.top - 2 || r.b > fr.bottom + 2) issues.push('OUT ' + b.n.textContent.trim().slice(0, 40));
      const card = b.n.parentElement.closest('.panel, .node, .obj, .op, .chip, .slot, .bx, .call, .sig, .mod, .seg');
      if (card) { const c = card.getBoundingClientRect(); if (r.l < c.left - 2 || r.r > c.right + 2 || r.t < c.top - 2 || r.b > c.bottom + 2) issues.push('SPILL ' + b.n.textContent.trim().slice(0, 40)); }
    }
    for (let a = 0; a < boxes.length; a++) for (let c = a + 1; c < boxes.length; c++) {
      const A = boxes[a], B = boxes[c];
      if (A.n.contains(B.n) || B.n.contains(A.n)) continue;
      const w = Math.min(A.r.r, B.r.r) - Math.max(A.r.l, B.r.l), h = Math.min(A.r.b, B.r.b) - Math.max(A.r.t, B.r.t);
      if (w > 3 * sc && h > 3 * sc) issues.push('HIT "' + A.n.textContent.trim().slice(0, 28) + '" x "' + B.n.textContent.trim().slice(0, 28) + '"');
    }
    if (issues.length) report.push([i + 1, ...new Set(issues)]);
  }
  return report;
};
