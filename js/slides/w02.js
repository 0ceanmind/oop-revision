import { P } from '../programs.js';
import { machineSlide } from '../machine.js';
import { diagram, codeBlock, autofit, esc } from '../util.js';
import { opener } from './common.js';

const ch = 'w02';

const open = opener({ ch, wk: 'Week 02', title: 'Programming concepts', src: 'W02 · Outline',
  keys: ['variables', 'data types', 'operators', 'conditions', 'loops', 'break / continue', 'arrays'] });

const vars = machineSlide({
  ch, id: 'vars', name: 'Variables change value', src: P.vars.src, mem: 'stack', stackLabel: 'Memory: named locations',
  title: 'A variable is a <em>named memory location</em>.',
  code: P.vars.code, trace: [
    { n: 'Every declaration gives a <b>type</b> and a <b>name</b>. Watch the memory column.' },
    { l: 'String studentName', v: { studentName: '"Ali"' }, n: '<code>String</code> is a reference type; the value is text.' },
    { l: 'int age = 19', v: { age: 19 }, n: '<code>int</code> stores a whole number.' },
    { l: 'double gpa', v: { gpa: 3.45 }, n: '<code>double</code> stores a floating-point number.' },
    { l: 'age = 20;', v: { age: 20 }, n: 'Same location, new value: its value can change during execution.' },
    { l: '"Name: "', ask: true, n: 'Three prints. What appears?' },
    { l: '"Name: "', out: 'Name: Ali', n: '<code>+</code> joins text and the stored value.' },
    { l: '"Age: "', out: 'Age: 20', n: 'The latest value of <code>age</code> is printed, not 19.' },
    { l: '"GPA: "', out: 'GPA: 3.45' },
  ],
});

const types = {
  ch, name: 'Data types', src: 'W02 · Java Data Types · Primitive Data Types example',
  html: `<style>
    .ty { display: grid; grid-template-columns: 1.55fr 0.75fr 0.75fr 1.25fr; gap: 26px; height: calc(100% - 64px); }
    .ty .g { padding: 30px; display: flex; flex-direction: column; gap: 16px; }
    .ty .g h3 { font-size: 34px; font-weight: 600; letter-spacing: -0.01em; }
    .ty .g .d { font-size: 25px; color: var(--mute); line-height: 1.35; min-height: 68px; }
    .ty .chips { display: flex; flex-wrap: wrap; gap: 12px; }
    .ty .chip { font-family: var(--mono); font-size: 30px; padding: 8px 18px; border-radius: 12px; border: 1.5px solid var(--line-2); }
    .ty .lit { margin-top: auto; padding-top: 18px; border-top: 1.5px solid var(--line); font-family: var(--mono); font-size: 26px; line-height: 1.7; color: var(--ink-2); }
    .ty .lit b { color: var(--gold); font-weight: 500; }
    .ty .prim .chip { border-color: color-mix(in srgb, var(--gold) 55%, transparent); }
    .ty .ref .chip { border-color: color-mix(in srgb, var(--ref) 60%, transparent); color: var(--ref); }
  </style>
  <h2 class="t">The type decides what a variable <em>can hold</em>.</h2>
  <div class="body"><div class="ty">
    <div class="g panel prim" data-s="1"><h3>Integer</h3><div class="d">Whole numbers</div><div class="chips"><span class="chip">byte</span><span class="chip">short</span><span class="chip">int</span><span class="chip">long</span></div>
      <div class="lit">int age = <b>35</b>;<br>long population = <b>5000000L</b>;</div></div>
    <div class="g panel prim" data-s="2"><h3>Floating</h3><div class="d">Fractions</div><div class="chips"><span class="chip">float</span><span class="chip">double</span></div>
      <div class="lit"><b>9.99F</b><br><b>5500.75</b></div></div>
    <div class="g panel prim" data-s="3"><h3>char · boolean</h3><div class="d">One Unicode character · true or false</div><div class="chips"><span class="chip">char</span><span class="chip">boolean</span></div>
      <div class="lit"><b>'A'</b><br><b>true</b></div></div>
    <div class="g panel ref" data-s="4"><h3>Reference types</h3><div class="d">Non-primitive: they refer to objects</div><div class="chips"><span class="chip">String</span><span class="chip">arrays</span><span class="chip">objects</span><span class="chip">classes</span></div>
      <div class="lit">String studentName = <b>"Ali"</b>;<br>int[] marks = <b>{90, 85, 78}</b>;</div></div>
  </div><p class="small" data-s="5" style="margin-top:20px">Suffix <code>F</code> marks a float literal; a char value uses single quotes.</p></div>
  `,
};

const arith = {
  ch, name: 'Integer division and %', src: P.arith.src,
  steps: 3,
  html: `<style>
    .ar { display: grid; grid-template-columns: 1fr 560px; gap: 40px; height: 100%; }
    .ar .stage2 { position: relative; }
    .ar .dot { position: absolute; width: 46px; height: 46px; border-radius: 50%; background: var(--ink-2); transition: left 1s var(--ease), top 1s var(--ease), background .6s, box-shadow .6s; }
    .ar .dot.rem { background: var(--gold); box-shadow: 0 0 0 8px var(--gold-soft); }
    .ar .grp { position: absolute; top: 250px; height: 110px; border: 2px solid var(--line-2); border-radius: 22px; opacity: 0; transition: opacity .6s var(--ease); }
    .ar .grp.on2 { opacity: 1; }
    .ar .grp span { position: absolute; bottom: -46px; left: 0; right: 0; text-align: center; font-family: var(--mono); font-size: 26px; color: var(--mute); }
    .ar .eq { position: absolute; left: 0; font-family: var(--mono); font-size: 64px; font-weight: 600; opacity: 0; transform: translateY(20px); transition: opacity .6s var(--ease), transform .8s var(--ease); }
    .ar .eq.on2 { opacity: 1; transform: none; }
    .ar .eq small { font-family: var(--sans); font-size: 30px; font-weight: 400; color: var(--mute); margin-left: 20px; }
    .ar .con { padding: 30px 34px; font-family: var(--mono); font-size: 34px; line-height: 1.75; }
    .ar .con div { color: var(--mute); transition: color .5s, background .5s; border-radius: 10px; padding: 0 12px; }
    .ar .con div.hl { color: var(--out); background: var(--ok-soft); }
  </style>
  <h2 class="t">Integer division drops the fraction. <em>%</em> keeps the remainder.</h2>
  <div class="body"><div class="ar">
    <div class="stage2">
      <div class="eq e0 on2" style="top:0"><span class="gold">a = 17</span>, <span class="refc">b = 5</span></div>
      <div class="eq e1" style="top:470px">17 / 5 = 3 <small>three full groups</small></div>
      <div class="eq e2" style="top:570px"><span class="gold">17 % 5 = 2</span> <small>left over</small></div>
      ${[0, 1, 2].map((g) => `<div class="grp g${g}" style="left:${g * 330 - 18}px;width:${5 * 58 + 26}px"><span>5</span></div>`).join('')}
      ${Array.from({ length: 17 }, (_, k) => `<i class="dot" data-k="${k}"></i>`).join('')}
    </div>
    <div class="con panel"><div class="label" style="margin-bottom:12px">Console output</div>
      <div>a + b = 22</div><div>a - b = 12</div><div>a * b = 85</div><div class="dv">a / b = 3</div><div class="md">a % b = 2</div></div>
  </div></div>`,
  step(i, el) {
    el.querySelectorAll('.dot').forEach((d) => {
      const k = +d.dataset.k;
      let x, y;
      if (i === 0) { x = k * 62; y = 150 + (k % 2) * 30; }
      else { const g = Math.floor(k / 5), j = k % 5; x = g < 3 ? g * 330 + j * 58 : 3 * 330 + 30 + j * 58; y = 282; }
      d.style.left = x + 'px'; d.style.top = y + 'px';
      d.style.transitionDelay = (k * 0.025) + 's';
      d.classList.toggle('rem', i >= 2 && k >= 15);
    });
    el.querySelectorAll('.grp').forEach((g) => g.classList.toggle('on2', i >= 1));
    el.querySelector('.e1').classList.toggle('on2', i >= 1);
    el.querySelector('.e2').classList.toggle('on2', i >= 2);
    el.querySelector('.dv').classList.toggle('hl', i === 1 || i === 3);
    el.querySelector('.md').classList.toggle('hl', i >= 2);
    el.querySelectorAll('.con div:not(.label)').forEach((d) => (d.style.opacity = i >= 3 || d.classList.contains('dv') && i >= 1 || d.classList.contains('md') && i >= 2 ? 1 : 0.25));
  },
};

const unary = machineSlide({
  ch, id: 'unary', name: '++x versus x++', src: P.unary.src, mem: 'stack',
  title: '<em>++x</em> changes first. <em>x++</em> uses first.',
  code: P.unary.code, trace: [
    { n: 'Track the value of <code>x</code> and what each line prints.' },
    { l: 'int x = 5', v: { x: 5 } },
    { l: ['"x = " + x', 1], out: 'x = 5' },
    { l: '++x', ask: true, n: 'Prefix: increment <b>before</b> the value is used.' },
    { l: '++x', v: { x: 6 }, out: '++x = 6', n: 'x becomes 6, and 6 is printed.' },
    { l: 'x++', ask: true, n: 'Postfix: use the current value, increment <b>afterwards</b>.' },
    { l: 'x++', out: 'x++ = 6', v: { x: 7 }, n: 'Prints 6, but x is now 7.' },
    { l: ['"x = " + x', 2], out: 'x = 7', n: 'The hidden increment shows up here.' },
    { l: '--x', v: { x: 6 }, out: '--x = 6', n: 'Same rule for <code>--</code>. Mock Q11 tests exactly this.' },
  ],
});

const logic = {
  ch, name: 'Relational, logical, ternary', src: 'W02 · Logical Operators · Ternary Operator',
  html: `<style>
    .lg { display: flex; flex-direction: column; gap: 34px; }
    .lg .ctx { font-family: var(--mono); font-size: 30px; color: var(--ink-2); }
    .lg .ctx b { color: var(--gold); font-weight: 500; }
    .lg .rw { display: grid; grid-template-columns: 1fr 120px; align-items: center; padding: 26px 34px; }
    .lg .ex { display: flex; align-items: flex-start; gap: 22px; font-family: var(--mono); font-size: 40px; }
    .lg .tk { display: flex; flex-direction: column; align-items: center; gap: 12px; }
    .lg .tk .vv { font-size: 28px; padding: 4px 16px; border-radius: 10px; }
    .lg .vv.t { color: var(--out); background: var(--ok-soft); } .lg .vv.f { color: var(--err); background: var(--err-soft); } .lg .vv.s { color: var(--gold); background: var(--gold-soft); }
    .lg .op { color: var(--gold); }
    .lg .res { font-family: var(--mono); font-size: 40px; text-align: right; }
  </style>
  <h2 class="t">Conditions always produce <em>true</em> or <em>false</em>.</h2>
  <div class="body"><div class="lg">
    <div class="ctx">int <b>age</b> = 22; &nbsp; boolean <b>hasID</b> = true; &nbsp; int <b>mark</b> = 72;</div>
    <div class="rw panel">
      <div class="ex"><span>allowed =</span>
        <span class="tk">age &gt;= 18<span class="vv t" data-s="1">true</span></span><span class="op">&amp;&amp;</span>
        <span class="tk">hasID<span class="vv t" data-s="1">true</span></span></div>
      <div class="res" data-s="2"><span class="vv t" style="font-size:40px;padding:4px 14px;border-radius:12px;color:var(--out);background:var(--ok-soft)">true</span></div>
    </div>
    <div class="rw panel">
      <div class="ex"><span>specialCase =</span>
        <span class="tk">age &lt; 18<span class="vv f" data-s="3">false</span></span><span class="op">||</span>
        <span class="tk">!hasID<span class="vv f" data-s="3">false</span></span></div>
      <div class="res" data-s="4"><span style="padding:4px 14px;border-radius:12px;color:var(--err);background:var(--err-soft)">false</span></div>
    </div>
    <div class="rw panel">
      <div class="ex"><span>result =</span>
        <span class="tk">mark &gt;= 50<span class="vv t" data-s="5">true</span></span><span class="op">?</span>
        <span class="tk">"Pass"<span class="vv s" data-s="6">chosen</span></span><span class="op">:</span><span class="tk" style="opacity:.45">"Fail"</span></div>
      <div class="res" data-s="6" style="color:var(--str)">"Pass"</div>
    </div>
    <p class="small" data-s="7"><code>&amp;&amp;</code> is true only when both sides are true. <code>||</code> needs one. <code>!</code> reverses. The ternary picks one of two values.</p>
  </div></div>`,
};

const BITS = { a: '0110', b: '0011' };
const OPS = [
  null,
  { op: 'a & b', r: '0010', d: 2, why: '1 only where both bits are 1' },
  { op: 'a | b', r: '0111', d: 7, why: '1 where either bit is 1' },
  { op: 'a ^ b', r: '0101', d: 5, why: '1 where the bits differ' },
  { op: 'a << 1', r: '1100', d: 12, why: 'every bit moves one place left' },
  { op: 'a >> 1', r: '0011', d: 3, why: 'every bit moves one place right' },
];
const bitRow = (bits, cls = '') => [...bits].map((b) => `<span class="bit ${b === '1' ? 'one' : ''} ${cls}">${b}</span>`).join('');
const bitwise = {
  ch, name: 'Bitwise operators', src: P.bitwise.src, steps: 5,
  html: `<style>
    .bw { display: grid; grid-template-columns: 1fr 520px; gap: 60px; align-items: start; }
    .bw .grid { display: grid; grid-template-columns: 240px repeat(4, 120px) 1fr; gap: 18px 18px; align-items: center; }
    .bw .nm { font-family: var(--mono); font-size: 40px; color: var(--ink-2); }
    .bw .bit { width: 120px; height: 120px; display: grid; place-items: center; font-family: var(--mono); font-size: 56px; border-radius: 20px; border: 2px solid var(--line-2); color: var(--mute); }
    .bw .bit.one { color: var(--ink); border-color: var(--line-2); background: var(--panel-2); }
    .bw .res .bit { animation: popIn .55s var(--ease) both; }
    .bw .res .bit.one { background: var(--gold); color: var(--gold-ink); border-color: var(--gold); }
    .bw .dec { font-family: var(--mono); font-size: 40px; color: var(--mute); padding-left: 16px; }
    .bw .sep { grid-column: 1 / -1; height: 3px; background: var(--line-2); border-radius: 2px; margin: 6px 0; }
    .bw .side { padding: 34px; }
    .bw .side .o { font-family: var(--mono); font-size: 54px; color: var(--gold); }
    .bw .side .w { font-size: 32px; color: var(--ink-2); margin-top: 16px; line-height: 1.35; min-height: 90px; }
    .bw .side .out { font-family: var(--mono); font-size: 30px; color: var(--out); margin-top: 26px; line-height: 1.6; }
  </style>
  <h2 class="t">Bitwise operators work <em>bit by bit</em>.</h2>
  <p class="lede">a = 6 is binary 110. b = 3 is binary 011.</p>
  <div class="body"><div class="bw">
    <div class="grid">
      <span class="nm">a</span>${bitRow(BITS.a)}<span class="dec">= 6</span>
      <span class="nm rb">b</span><span class="rbits" style="display:contents">${bitRow(BITS.b)}</span><span class="dec rb">= 3</span>
      <div class="sep"></div>
      <span class="nm opn">?</span><span class="res" style="display:contents"></span><span class="dec rd"></span>
    </div>
    <div class="side panel"><div class="o">Press next</div><div class="w"></div><div class="out"></div></div>
  </div></div>`,
  step(i, el) {
    const o = OPS[i];
    const shift = i >= 4;
    el.querySelectorAll('.rbits .bit, .rb').forEach((b) => (b.style.opacity = shift ? 0.2 : 1));
    el.querySelector('.opn').textContent = o ? o.op.replace(/^a /, '') : '?';
    el.querySelector('.res').innerHTML = o ? [...o.r].map((b, k) => `<span class="bit ${b === '1' ? 'one' : ''}" style="animation-delay:${k * 0.08}s">${b}</span>`).join('') : bitRow('....');
    el.querySelector('.rd').textContent = o ? '= ' + o.d : '';
    el.querySelector('.side .o').textContent = o ? o.op : 'Five operators';
    el.querySelector('.side .w').textContent = o ? o.why : 'AND, OR, XOR, left shift, right shift.';
    el.querySelector('.side .out').innerHTML = OPS.slice(1, i + 1).map((x) => `${esc(x.op)} = ${x.d}`).join('<br>');
  },
};

const ladder = {
  ch, name: 'else-if ladder and switch', src: 'W02 · else-if Ladder · switch Statement',
  html: `<style>
    .ld { display: grid; grid-template-columns: 1040px 1fr; gap: 50px; height: 100%; }
    .ld .dgw { position: relative; }
    .ld .node b { font-family: var(--mono); font-size: 32px; font-weight: 500; }
    .ld .sw { padding: 30px 34px; font-family: var(--mono); font-size: 30px; line-height: 1.6; }
    .ld .sw .c { padding: 2px 14px; border-radius: 10px; color: var(--mute); transition: background .5s, color .5s; }
    .ld .sw.on .c.hit { background: var(--gold-soft); color: var(--ink); }
    .ld .sw .note { font-family: var(--sans); font-size: 27px; color: var(--ink-2); margin-top: 18px; line-height: 1.35; }
  </style>
  <h2 class="t">Conditions are tested <em>top to bottom</em>. The first true one wins.</h2>
  <div class="body"><div class="ld"><div class="dgw">${diagram({
    w: 1040, h: 740,
    nodes: [
      { id: 's', x: 0, y: 0, w: 380, h: 92, html: '<b>mark = 84</b>', cls: 'gold' },
      { id: 'c1', x: 0, y: 150, w: 380, h: 92, html: '<b>mark &gt;= 90</b>', s: 1 },
      { id: 'c2', x: 0, y: 300, w: 380, h: 92, html: '<b>mark &gt;= 80</b>', s: 2, cls: 'ok' },
      { id: 'c3', x: 0, y: 450, w: 380, h: 92, html: '<b>mark &gt;= 70</b>', s: 4, cls: 'ghost' },
      { id: 'c4', x: 0, y: 600, w: 380, h: 92, html: '<b>else</b>', s: 4, cls: 'ghost' },
      { id: 'o1', x: 620, y: 150, w: 360, h: 92, html: '<b>Grade A</b>', s: 4, cls: 'ghost' },
      { id: 'o2', x: 620, y: 300, w: 360, h: 92, html: '<b>Grade B</b>', s: 3, cls: 'gold' },
      { id: 'o3', x: 620, y: 450, w: 360, h: 92, html: '<b>Grade C</b>', s: 4, cls: 'ghost' },
      { id: 'o4', x: 620, y: 600, w: 360, h: 92, html: '<b>Grade D/F</b>', s: 4, cls: 'ghost' },
    ],
    edges: [
      { a: 's', b: 'c1', s: 1, cls: 'gold' },
      { a: 'c1', b: 'c2', s: 2, cls: 'gold', label: 'false', lx: 70 },
      { a: 'c2', b: 'o2', from: 'r', to: 'l', s: 3, cls: 'gold', label: 'true' },
    ],
  })}</div>
  <div class="sw panel" data-s="5" data-fx="right"><div class="label" style="font-family:var(--sans);margin-bottom:10px">switch: int day = 3;</div>
    <div class="c">case 1: "Sunday"</div><div class="c">case 2: "Monday"</div><div class="c hit">case 3: "Tuesday"; break;</div><div class="c">default: "Invalid day"</div>
    <div class="note"><code class="gold">break</code> stops execution falling into the next case. Output: <span class="outc mono">Tuesday</span></div></div>
  </div></div>`,
  step(i, el) { el.querySelector('.sw').classList.toggle('on', i >= 5); },
};

const loops = {
  ch, name: 'while versus do-while', src: 'W02 · Loop Concepts · do-while Loop',
  steps: 5,
  html: `<style>
    .lp { position: relative; height: 100%; }
    .lp .node b { font-family: var(--mono); font-size: 30px; font-weight: 500; }
    .lp .node span { font-size: 24px; }
    .lp .tok { position: absolute; width: 34px; height: 34px; border-radius: 50%; background: var(--gold); box-shadow: 0 0 0 10px var(--gold-soft); z-index: 5;
      transition: left .8s var(--ease), top .8s var(--ease), opacity .4s; opacity: 0; }
    .lp .hd { position: absolute; top: 0; font-size: 40px; font-weight: 600; letter-spacing: -0.02em; }
    .lp .hd small { display: block; font-size: 27px; font-weight: 400; color: var(--mute); margin-top: 6px; letter-spacing: 0; }
    .lp .con { position: absolute; left: 0; bottom: 0; width: 760px; padding: 22px 28px; font-family: var(--mono); font-size: 30px; }
    .lp .con .ol { color: var(--out); min-height: 1.4em; }
    .lp .st { position: absolute; left: 1010px; bottom: 0; font-size: 28px; color: var(--ink-2); width: 120px; }
  </style>
  <h2 class="t" style="font-size:62px"><em>while</em> checks first. <em>do-while</em> runs the body first.</h2>
  <div class="body"><div class="lp">
    <div class="hd" style="left:0" data-s="1">while<small>may execute zero times</small></div>
    <div class="hd" style="left:900px" data-s="2">do-while<small>executes at least once</small></div>
    <div style="position:absolute;left:0;top:130px">${diagram({
      w: 1700, h: 560,
      nodes: [
        { id: 'w1', x: 0, y: 0, w: 400, h: 96, html: '<b>count &lt;= 5 ?</b>', s: 1 },
        { id: 'w2', x: 0, y: 190, w: 400, h: 96, html: '<b>body</b><span>print, count++</span>', s: 1 },
        { id: 'w3', x: 470, y: 0, w: 220, h: 96, html: '<b>exit</b>', s: 1, cls: 'ghost' },
        { id: 'd1', x: 900, y: 0, w: 400, h: 96, html: '<b>body</b><span>print, number++</span>', s: 2 },
        { id: 'd2', x: 900, y: 190, w: 400, h: 96, html: '<b>number &lt; 3 ?</b>', s: 2 },
        { id: 'd3', x: 900, y: 380, w: 400, h: 96, html: '<b>exit</b>', s: 2, cls: 'ghost' },
      ],
      edges: [
        { a: 'w1', b: 'w2', s: 1, label: 'true', lx: 50 },
        { a: 'w2', b: 'w1', from: 'l', to: 'l', s: 1, bend: 90 },
        { a: 'w1', b: 'w3', from: 'r', to: 'l', s: 1, label: 'false', ly: -24 },
        { a: 'd1', b: 'd2', s: 2 },
        { a: 'd2', b: 'd1', from: 'r', to: 'r', s: 2, bend: 110, label: 'true', lx: 150 },
        { a: 'd2', b: 'd3', s: 4, cls: 'gold', label: 'false', lx: 60 },
      ],
    })}</div>
    <div class="tok"></div>
    <div class="con panel" data-s="3" data-fx="right"><div class="label" style="font-family:var(--sans)">int number = 5;</div><div class="ol o1"></div><div class="ol o2" style="color:var(--ink-2)"></div></div>
  </div></div>`,
  step(i, el) {
    const t = el.querySelector('.tok');
    const pos = { 3: [900 + 200 - 17, 130 + 48 - 17], 4: [900 + 200 - 17, 130 + 190 + 48 - 17], 5: [900 + 200 - 17, 130 + 380 + 48 - 17] }[i];
    t.style.opacity = pos ? 1 : 0;
    if (pos) { t.style.left = pos[0] + 'px'; t.style.top = pos[1] + 'px'; }
    el.querySelector('.o1').textContent = i >= 3 ? 'Number = 5' : '';
    el.querySelector('.o2').innerHTML = i === 4 ? 'number is now 6: 6 &lt; 3 is false' : i >= 5 ? 'Body ran once, condition never true.' : '';
  },
};

const tiles = (n, cls) => Array.from({ length: n }, (_, k) => `<span class="tl ${cls}" data-k="${k + 1}">${k + 1}</span>`).join('');
const branch = {
  ch, name: 'break and continue', src: 'W02 · Branching Statements · break · continue · return',
  steps: 5,
  html: `<style>
    .br { display: flex; flex-direction: column; gap: 40px; }
    .br .rw { padding: 28px 34px; }
    .br .hd { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 22px; }
    .br .hd b { font-family: var(--mono); font-size: 36px; color: var(--gold); font-weight: 500; }
    .br .hd span { font-size: 28px; color: var(--mute); }
    .br .tiles { display: flex; gap: 16px; }
    .br .tl { width: 112px; height: 104px; display: grid; place-items: center; border-radius: 18px; border: 2px solid var(--line-2); font-family: var(--mono); font-size: 44px; color: var(--mute);
      transition: background .45s var(--ease), color .45s, border-color .45s, opacity .45s, transform .5s var(--ease); }
    .br .tl.lit { background: var(--panel-2); color: var(--ink); border-color: var(--out); }
    .br .tl.stop { background: var(--err-soft); border-color: var(--err); color: var(--err); transform: scale(1.06); }
    .br .tl.dead { opacity: 0.18; }
    .br .tl.skip { opacity: 0.35; text-decoration: line-through; border-style: dashed; transform: translateY(14px); }
    .br .out { font-family: var(--mono); font-size: 32px; color: var(--out); margin-top: 20px; min-height: 1.4em; }
  </style>
  <h2 class="t"><em>break</em> leaves the loop. <em>continue</em> skips one turn.</h2>
  <div class="body"><div class="br">
    <div class="rw panel"><div class="hd"><b>for i = 1 to 10: if (i == 6) break;</b><span>BreakExample</span></div><div class="tiles t1">${tiles(10, '')}</div><div class="out o1"></div></div>
    <div class="rw panel"><div class="hd"><b>for i = 1 to 5: if (i == 3) continue;</b><span>ContinueExample</span></div><div class="tiles t2">${tiles(5, '')}</div><div class="out o2"></div></div>
    <p class="small" data-s="5"><code>return</code> ends the current method: <code>checkAge(-2)</code> prints Invalid age and returns early.</p>
  </div></div>`,
  step(i, el) {
    el.querySelectorAll('.t1 .tl').forEach((t) => {
      const k = +t.dataset.k;
      t.className = 'tl';
      t.style.transitionDelay = i === 1 ? k * 0.12 + 's' : '0s';
      if (i >= 1 && k <= 5) t.classList.add('lit');
      if (i >= 2 && k === 6) t.classList.add('stop');
      if (i >= 2 && k > 6) t.classList.add('dead');
    });
    el.querySelector('.o1').textContent = i >= 2 ? '1 2 3 4 5' : '';
    el.querySelectorAll('.t2 .tl').forEach((t) => {
      const k = +t.dataset.k;
      t.className = 'tl';
      t.style.transitionDelay = i === 3 ? k * 0.15 + 's' : '0s';
      if (i >= 3) t.classList.add(k === 3 ? 'skip' : 'lit');
    });
    el.querySelector('.o2').textContent = i >= 4 ? '1 2 4 5' : '';
  },
};

const arrays = {
  ch, name: 'Arrays and indexes', src: P.array.src + ' · Array Fundamentals',
  html: `<style>
    .ay { display: flex; flex-direction: column; align-items: flex-start; gap: 0; }
    .ay .decl { font-family: var(--mono); font-size: 40px; color: var(--ink-2); margin-bottom: 50px; }
    .ay .decl b { color: var(--gold); font-weight: 500; }
    .ay .cells { display: flex; gap: 14px; position: relative; }
    .ay .cell { width: 196px; display: flex; flex-direction: column; align-items: center; gap: 16px; }
    .ay .box { width: 196px; height: 140px; display: grid; place-items: center; font-family: var(--mono); font-size: 64px; border: 2px solid var(--line-2); border-radius: 22px; background: var(--panel);
      transition: background .5s, border-color .5s, transform .6s var(--ease); }
    .ay .ix { font-family: var(--mono); font-size: 32px; color: var(--mute); }
    .ay .cell.pick .box { border-color: var(--gold); background: var(--gold-soft); transform: translateY(-14px); }
    .ay .cell.pick .ix { color: var(--gold); }
    .ay .ghost .box { border-style: dashed; color: var(--err); border-color: var(--err); background: var(--err-soft); font-size: 40px; }
    .ay .brace { margin-top: 30px; height: 26px; border: 3px solid var(--ref); border-top: 0; border-radius: 0 0 16px 16px; width: 826px; }
    .ay .bl { font-family: var(--mono); font-size: 32px; color: var(--ref); margin-top: 12px; width: 826px; text-align: center; }
    .ar-out { position: absolute; right: 0; top: 0; width: 560px; padding: 28px 32px; font-family: var(--mono); font-size: 34px; color: var(--out); line-height: 1.7; }
  </style>
  <h2 class="t">Indexes start at <em>0</em>. The last one is <em>n - 1</em>.</h2>
  <div class="body"><div class="ay">
    <div class="decl">int[] <b>marks</b> = {90, 85, 78, 92};</div>
    <div class="cells">
      ${[90, 85, 78, 92].map((v, k) => `<div class="cell c${k}" data-s="1" style="transition-delay:${k * 0.1}s"><div class="box">${v}</div><div class="ix">[${k}]</div></div>`).join('')}
      <div class="cell ghost" data-s="5" data-fx="right"><div class="box">none</div><div class="ix">[4]</div></div>
    </div>
    <div class="brace" data-s="4" data-fx="fade"></div><div class="bl" data-s="4" data-fx="fade">marks.length = 4</div>
  </div>
  <div class="ar-out panel" data-s="2" data-fx="right"><div class="label" style="font-family:var(--sans);margin-bottom:8px">Console output</div>
    <div data-s="2">First = 90</div><div data-s="3">Third = 78</div><div data-s="4">Length = 4</div>
    <div data-s="5" style="color:var(--err);font-size:28px;line-height:1.35;margin-top:10px">marks[4] is not a valid index. W07 shows the exception it causes.</div></div>
  </div>`,
  step(i, el) {
    el.querySelectorAll('.cell').forEach((c) => c.classList.remove('pick'));
    if (i === 2) el.querySelector('.c0').classList.add('pick');
    if (i === 3) el.querySelector('.c2').classList.add('pick');
  },
};

const highest = machineSlide({
  ch, id: 'highest', name: 'Mini program: highest mark', src: P.highest.src, mem: 'stack',
  title: 'Scan the array, keep the <em>largest so far</em>.',
  code: P.highest.code, trace: [
    { n: 'Arrays, a loop, an if, and assignment working together.' },
    { l: 'int[] marks', v: { marks: '{72, 88, 91, 65, 84}' } },
    { l: 'int highest = marks[0]', v: { highest: 72 }, n: 'Start with the first element.' },
    { l: 'if (mark > highest)', v: { mark: 72 }, n: '<code>72 &gt; 72</code> is false.' },
    { l: 'if (mark > highest)', v: { mark: 88 }, n: '<code>88 &gt; 72</code> is true.' },
    { l: 'highest = mark;', v: { highest: 88 } },
    { l: 'if (mark > highest)', v: { mark: 91 }, n: '<code>91 &gt; 88</code> is true.' },
    { l: 'highest = mark;', v: { highest: 91 } },
    { l: 'if (mark > highest)', v: { mark: 65 }, n: '<code>65 &gt; 91</code> is false.' },
    { l: 'if (mark > highest)', v: { mark: 84 }, n: '<code>84 &gt; 91</code> is false. The loop ends.' },
    { l: '"Highest mark = "', v: { mark: '-' }, ask: true, n: 'Mock Q16 uses the same loop-plus-if shape.' },
    { l: '"Highest mark = "', out: 'Highest mark = 91' },
  ],
});

export default [open, vars, types, arith, unary, logic, bitwise, ladder, loops, branch, arrays, highest];
