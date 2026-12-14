import { MCQ, MATCH, MODS } from '../programs.js';
import { codeHTML, hlLine, fitFont, esc } from '../util.js';

const ch = 'arena';
const L = 'ABCD';

const open = {
  ch, name: 'Exam Arena', src: 'OOP-Mock-Exam · Final Class Test, 20 questions', cls: 'opener', steps: 0,
  html: `<style>
    .ar0 .fm { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; margin-top: 64px; }
    .ar0 .fm div { padding: 30px 34px; }
    .ar0 .fm b { font-size: 44px; font-weight: 600; letter-spacing: -0.02em; display: block; }
    .ar0 .fm span { font-family: var(--mono); font-size: 26px; color: var(--gold); }
    .ar0 .fm p { font-size: 28px; color: var(--ink-2); margin-top: 12px; line-height: 1.35; }
  </style>
  <div class="ar0">
    <h1 class="big" data-s="0">Exam Arena</h1>
    <div class="wk" data-s="0" data-fx="left" style="transition-delay:.15s">Mock exam · every answer verified by running Java</div>
    <div class="fm">
      <div class="panel" data-s="0" style="transition-delay:.25s"><span>Q1 to Q10</span><b>Choose</b><p>Predict the output. Press 1 to 4 or click an option.</p></div>
      <div class="panel" data-s="0" style="transition-delay:.35s"><span>Q11 to Q15</span><b>Match</b><p>Three programs, three outputs. Each one zooms in.</p></div>
      <div class="panel" data-s="0" style="transition-delay:.45s"><span>Q16 to Q20</span><b>Modify</b><p>Three modifications, applied live, then the output.</p></div>
    </div>
  </div>`,
};

/* ---------------- Choose ---------------- */
function mcqSlide(m) {
  return {
    ch, name: `Q${m.q} · ${m.topic}`, src: `OOP-Mock-Exam · Question ${m.q} · single choice`, steps: 1,
    html: `<style>
      .mq { display: grid; grid-template-columns: 1fr 620px; gap: 40px; height: 100%; }
      .mq .cp { padding: 30px 36px; }
      .mq .opts { display: flex; flex-direction: column; gap: 18px; }
      .mq .op { display: flex; align-items: center; gap: 24px; padding: 18px 26px; text-align: left; border-radius: 20px; border: 2px solid var(--line-2); background: var(--panel); min-height: 104px;
        transition: border-color .45s, background .45s, opacity .45s, transform .5s var(--ease); }
      .mq .op:hover { border-color: var(--gold); }
      .mq .op .lt { flex: none; width: 58px; height: 58px; border-radius: 14px; display: grid; place-items: center; font-weight: 700; font-size: 30px; background: var(--bg-2); color: var(--ink-2); transition: background .45s, color .45s; }
      .mq .op .vl { font-family: var(--mono); font-size: 36px; white-space: pre; line-height: 1.25; }
      .mq .op.pick { border-color: var(--gold); background: var(--gold-soft); }
      .mq .op.pick .lt { background: var(--gold); color: var(--gold-ink); }
      .mq.rev .op { opacity: .35; }
      .mq.rev .op.ok { opacity: 1; border-color: var(--out); background: var(--ok-soft); transform: scale(1.03); }
      .mq.rev .op.ok .lt { background: var(--out); color: #04120c; }
      .mq.rev .op.bad { opacity: 1; border-color: var(--err); background: var(--err-soft); }
      .mq .why { margin-top: 8px; padding: 22px 26px; font-size: 29px; line-height: 1.35; color: var(--ink); opacity: 0; transform: translateY(16px); transition: opacity .6s var(--ease), transform .7s var(--ease); }
      .mq.rev .why { opacity: 1; transform: none; }
      .mq .why b { color: var(--out); }
    </style>
    <h2 class="t" style="font-size:60px">Q${m.q}. What is the output?</h2>
    <div class="body"><div class="mq">
      <div class="cp panel"><div class="code autofit" data-code="${encodeURIComponent(m.code)}" data-max="34">${codeHTML(m.code)}</div></div>
      <div class="opts">
        ${m.options.map((o, k) => `<button class="op ${k === m.answer ? 'ok' : ''}" data-k="${k}"><span class="lt">${L[k]}</span><span class="vl">${esc(o)}</span></button>`).join('')}
        <div class="why panel"><b>Answer ${L[m.answer]}.</b> ${esc(m.why)}</div>
      </div>
    </div></div>`,
    mount(el) {
      fitIn(el);
      this.pick = (k) => {
        el.querySelectorAll('.op').forEach((o) => o.classList.toggle('pick', +o.dataset.k === k));
        el.querySelectorAll('.op').forEach((o) => o.classList.toggle('bad', +o.dataset.k === k && k !== m.answer));
        if (+el.dataset.step === 0) setTimeout(() => window.__deck.next(), 350);
      };
      el.querySelectorAll('.op').forEach((o) => (o.onclick = (e) => { e.stopPropagation(); this.pick(+o.dataset.k); }));
    },
    key(k) { const i = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k.toLowerCase()); if (i >= 0 && k.length === 1) this.pick(i); },
    step(i, el) { el.querySelector('.mq').classList.toggle('rev', i >= 1); },
  };
}

function fitIn(el) {
  el.querySelectorAll('.code.autofit').forEach((c) => {
    const box = c.parentElement, cs = getComputedStyle(box);
    const w = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const h = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - (c.offsetTop - box.offsetTop > 0 ? c.offsetTop - box.offsetTop - parseFloat(cs.paddingTop) : 0);
    c.style.fontSize = fitFont(decodeURIComponent(c.dataset.code), w, h, +(c.dataset.max || 32)) + 'px';
  });
}

/* ---------------- Match ---------------- */
function matchSlide(m) {
  const longest = (code) => Math.max(...code.split('\n').map((l) => l.length));
  return {
    ch, name: `Q${m.q} · ${m.topic}`, src: `OOP-Mock-Exam · Question ${m.q} · matching`, steps: 7,
    html: `<style>
      .mt { display: flex; flex-direction: column; height: 100%; gap: 26px; }
      .mt .cols { flex: 1; min-height: 0; display: grid; gap: 24px; transition: grid-template-columns .9s var(--ease); }
      .mt .pc { position: relative; padding: 22px 26px 96px; overflow: hidden; display: flex; flex-direction: column; transition: opacity .6s, border-color .5s; cursor: pointer; }
      .mt .pc.dim { opacity: .4; }
      .mt .pc.foc { border-color: var(--gold); }
      .mt .pc .ph { font-size: 24px; color: var(--mute); margin-bottom: 10px; }
      .mt .pc .code { transition: font-size .8s var(--ease); flex: 1; }
      .mt .slot { position: absolute; left: 26px; right: 26px; bottom: 20px; height: 62px; border-radius: 14px; border: 2px dashed var(--line-2); display: flex; align-items: center; gap: 14px; padding: 0 18px; font-family: var(--mono); font-size: 28px; color: var(--mute); }
      .mt .slot.ok { border: 2px solid var(--out); background: var(--ok-soft); color: var(--out); }
      .mt .slot .g { color: var(--gold); } .mt .slot .x { color: var(--err); text-decoration: line-through; }
      .mt .chips { display: flex; gap: 20px; align-items: center; }
      .mt .chips .lb { font-size: 26px; color: var(--mute); margin-right: 8px; }
      .mt .chip { font-family: var(--mono); font-size: 32px; padding: 12px 26px; border-radius: 16px; border: 2px solid var(--line-2); background: var(--panel); white-space: pre; line-height: 1.2; transition: border-color .4s, background .4s; }
      .mt .chip:hover { border-color: var(--gold); }
      .mt .chip.used { border-color: var(--out); background: var(--ok-soft); }
    </style>
    <h2 class="t" style="font-size:56px">Q${m.q}. Match each program with its exact output.</h2>
    <div class="body"><div class="mt">
      <div class="cols">${m.prompts.map((c, k) => `<div class="pc panel" data-k="${k}" data-click><div class="ph">Prompt ${k + 1}</div><div class="code" data-cols="${longest(c)}" data-lines="${c.split('\n').length}">${codeHTML(c)}</div><div class="slot">Select match</div></div>`).join('')}</div>
      <div class="chips"><span class="lb">Choices, in menu order</span>${m.choices.map((c, k) => `<button class="chip" data-k="${k}">${k + 1}) ${esc(c)}</button>`).join('')}</div>
    </div></div>`,
    mount(el) {
      this.guess = [null, null, null];
      this.focus = -1;
      el.querySelectorAll('.chip').forEach((b) => (b.onclick = (e) => {
        e.stopPropagation();
        if (this.focus < 0) return;
        this.guess[this.focus] = +b.dataset.k;
        this.render(el, +el.dataset.step);
      }));
      el.querySelectorAll('.pc').forEach((p) => (p.onclick = (e) => { e.stopPropagation(); }));
      this.render = (el2, i) => {
        const foc = i >= 1 && i <= 6 ? Math.floor((i - 1) / 2) : -1;
        this.focus = foc;
        const cols = el2.querySelector('.cols');
        cols.style.gridTemplateColumns = [0, 1, 2].map((k) => (foc < 0 ? '1fr' : k === foc ? '3.2fr' : '0.9fr')).join(' ');
        const W = 1696 - 48, tot = foc < 0 ? 3 : 5;
        el2.querySelectorAll('.pc').forEach((p, k) => {
          p.classList.toggle('foc', k === foc);
          p.classList.toggle('dim', foc >= 0 && k !== foc);
          const w = (foc < 0 ? W / 3 : k === foc ? (W * 3.2) / tot : (W * 0.9) / tot) - 52;
          const code = p.querySelector('.code');
          const h = cols.clientHeight - 140;
          const fs = Math.max(12, Math.min(32, Math.floor(Math.min(w / (+code.dataset.cols * 0.602), h / (+code.dataset.lines * 1.5)))));
          code.style.fontSize = fs + 'px';
          const revealed = i >= 2 * k + 2;
          const slot = p.querySelector('.slot');
          const ans = m.answer[k], g = this.guess[k];
          slot.className = 'slot' + (revealed ? ' ok' : '');
          if (revealed) slot.innerHTML = `${ans + 1}) ${esc(m.choices[ans]).replace(/\n/g, ' / ')}${g != null && g !== ans ? ` <span class="x">${g + 1}) ${esc(m.choices[g]).replace(/\n/g, ' / ')}</span>` : ''}`;
          else if (g != null) slot.innerHTML = `<span class="g">your pick: ${g + 1}) ${esc(m.choices[g]).replace(/\n/g, ' / ')}</span>`;
          else slot.textContent = k === foc ? 'Predict, then pick a choice below' : 'Select match';
        });
        el2.querySelectorAll('.chip').forEach((b) => b.classList.toggle('used', foc >= 0 && i === 2 * foc + 2 && +b.dataset.k === m.answer[foc]));
      };
    },
    key(k, el) { const i = '123'.indexOf(k); if (i >= 0 && this.focus >= 0) { this.guess[this.focus] = i; this.render(el, window.__deck.step); } },
    step(i, el) { this.render(el, i); },
  };
}

/* ---------------- Modify ---------------- */
function modSlide(m) {
  const maxLines = Math.max(...[0, 1, 2, 3].map((s) => m.lines.filter((l) => l[1] <= s && (l[2] === undefined || l[2] >= s)).length));
  const maxCols = Math.max(...m.lines.map((l) => l[0].length));
  return {
    ch, name: `Q${m.q} · ${m.topic}`, src: `OOP-Mock-Exam · Question ${m.q} · program modification`, steps: 4,
    html: `<style>
      .md { display: grid; grid-template-columns: 1fr 600px; gap: 34px; height: 100%; }
      .md .cp { padding: 24px 30px; overflow: hidden; }
      .md .mcode { line-height: 1.34; }
      .md .ml { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .7s var(--ease), opacity .6s var(--ease), background .6s; border-radius: 8px; }
      .md .ml > div { overflow: hidden; min-height: 0; white-space: pre; padding: 0 8px; }
      .md .ml.hid { grid-template-rows: 0fr; opacity: 0; }
      .md .ml.ins { background: var(--ok-soft); box-shadow: inset 4px 0 0 var(--out); }
      .md .ml.del { background: var(--err-soft); }
      .md .ml.del > div { text-decoration: line-through; text-decoration-color: var(--err); opacity: .7; }
      .md .side { display: flex; flex-direction: column; gap: 14px; min-height: 0; }
      .md .mod { padding: 16px 22px; display: flex; gap: 18px; align-items: flex-start; transition: border-color .5s, background .5s, opacity .5s; }
      .md .mod .n { flex: none; width: 46px; height: 46px; border-radius: 12px; display: grid; place-items: center; font-weight: 700; font-size: 24px; background: var(--bg-2); color: var(--ink-2); transition: background .5s, color .5s; }
      .md .mod p { font-size: 28px; line-height: 1.3; color: var(--ink-2); }
      .md .mod.cur { border-color: var(--gold); background: var(--gold-soft); }
      .md .mod.cur .n { background: var(--gold); color: var(--gold-ink); }
      .md .mod.done .n { background: var(--out); color: #04120c; }
      .md .mod.todo { opacity: .5; }
      .md .con { margin-top: auto; padding: 18px 24px; font-family: var(--mono); font-size: 25px; line-height: 1.34; color: var(--out); min-height: 120px; }
      .md .con .label { font-family: var(--sans); }
      .md .con .vf { font-family: var(--sans); font-size: 21px; color: var(--mute); margin-top: 8px; }
    </style>
    <h2 class="t" style="font-size:52px">Q${m.q}. Apply all three modifications <span class="mutec" style="font-weight:400">(5 marks each)</span>.</h2>
    <div class="body"><div class="md">
      <div class="cp panel"><div class="code mcode">${m.lines.map((l) => `<div class="ml"><div>${hlLine(l[0]) || ' '}</div></div>`).join('')}</div></div>
      <div class="side">
        ${m.mods.map((t, k) => `<div class="mod panel"><span class="n">${k + 1}</span><p>${esc(t)}</p></div>`).join('')}
        <div class="con panel"><div class="label">Expected output · verified in Java</div><div class="lines3"></div></div>
      </div>
    </div></div>`,
    mount(el) {
      const cp = el.querySelector('.cp'), cs = getComputedStyle(cp);
      const w = cp.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 20;
      const h = cp.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      el.querySelector('.mcode').style.fontSize = Math.max(16, Math.min(30, Math.floor(Math.min(w / (maxCols * 0.602), h / (maxLines * 1.36))))) + 'px';
    },
    step(i, el) {
      const s = Math.min(i, 3);
      el.querySelectorAll('.ml').forEach((d, k) => {
        const [, add, rem] = m.lines[k];
        const vis = add <= s && (rem === undefined || rem >= s);
        d.className = 'ml' + (vis ? '' : ' hid') + (vis && add === s && s > 0 && i < 4 ? ' ins' : '') + (rem === s && i < 4 ? ' del' : '');
        if (rem === s && i >= 4) d.classList.add('hid');
      });
      el.querySelectorAll('.mod').forEach((d, k) => { d.className = 'mod panel ' + (k + 1 === i ? 'cur' : k + 1 < i || i >= 4 ? 'done' : 'todo'); });
      const con = el.querySelector('.lines3');
      con.innerHTML = i >= 4 ? m.out.split('\n').map((l, k) => `<div style="animation:popIn .4s ${k * 0.12}s var(--ease) both">${esc(l)}</div>`).join('')  : '<span class="mutec" style="font-family:var(--sans);font-size:24px">Apply the modifications first.</span>';
    },
  };
}

/* ---------------- Close ---------------- */
const TRAPS = [
  ['x++ prints first, then increments', 'Q11', 'W02'],
  ['/ drops the fraction, % keeps the remainder', 'Q1 · Q11', 'W02'],
  ['Every object has its own fields', 'Q3 · Q12', 'W03'],
  ['Validation can reject input: if (n > 0)', 'Q4', 'W03'],
  ['static is one shared copy', 'Q6 · Q13', 'W04'],
  ['The object’s class picks the override', 'Q8 · Q18', 'W05'],
  ['finally runs after try or catch', 'Q10 · Q20', 'W07'],
  ['new Thread() is NEW until start()', 'Q15', 'W07'],
];
const recap = {
  ch, name: 'Eight things the mock exam tests', src: 'OOP-Mock-Exam · Course lectures W02 to W07',
  html: `<style>
    .rc { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
    .rc div { padding: 26px 28px; min-height: 220px; display: flex; flex-direction: column; }
    .rc p { font-size: 31px; line-height: 1.3; font-weight: 500; letter-spacing: -0.01em; }
    .rc span { margin-top: auto; font-family: var(--mono); font-size: 22px; color: var(--gold); }
    .rc span i { font-style: normal; color: var(--mute); margin-left: 10px; }
  </style>
  <h2 class="t">Eight ideas carry most of the <em>mock exam</em>.</h2>
  <div class="body"><div class="rc">${TRAPS.map((t, k) => `<div class="panel" data-s="1" style="transition-delay:${k * 0.07}s"><p>${esc(t[0])}</p><span>${t[1]}<i>${t[2]}</i></span></div>`).join('')}</div></div>`,
};
const thanks = {
  ch, name: 'Thank you', src: 'CAT | NUST · Fall 2026/2027', cls: 'opener', steps: 1,
  step(i) { if (i === 1) setTimeout(() => window.__deck.map(), 200); },
  html: `<h1 class="big" data-s="0">Thank you.</h1>
    <div class="wk" data-s="0" data-fx="left" style="transition-delay:.15s">Questions and discussion</div>
    <div class="keys"><span data-s="0" style="transition-delay:.3s">Final class test · Wednesday 16 December 2026</span></div>`,
};

export default [open, ...MCQ.map(mcqSlide), ...MATCH.map(matchSlide), ...MODS.map(modSlide), recap, thanks];
