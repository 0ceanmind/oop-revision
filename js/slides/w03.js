import { P } from '../programs.js';
import { machineSlide } from '../machine.js';
import { diagram } from '../util.js';
import { opener } from './common.js';

const ch = 'w03';

const open = opener({ ch, wk: 'Week 03', title: 'Classes, objects and methods', src: "W03 · Main Concepts' Map",
  keys: ['class', 'object', 'attributes', 'methods', 'new and the dot operator', 'access specifiers', 'this'] });

const design = {
  ch, name: 'One design, many objects', src: 'W03 · Visual Example: One Design, Many Objects · What Is an Object?',
  html: `<style>
    .od .node { align-items: flex-start; text-align: left; justify-content: flex-start; padding: 22px 28px; }
    .od .node b { font-family: var(--mono); font-size: 32px; font-weight: 500; }
    .od .node .r { font-family: var(--mono); font-size: 26px; color: var(--ink-2); line-height: 1.55; }
    .od .cls { border-style: dashed !important; background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px) !important; background-size: 26px 26px !important; }
    .od .trio { position: absolute; left: 0; right: 0; bottom: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; }
    .od .trio div { padding: 22px 28px; font-size: 29px; color: var(--ink-2); line-height: 1.35; }
    .od .trio b { display: block; color: var(--gold); font-size: 34px; font-weight: 600; margin-bottom: 6px; }
  </style>
  <h2 class="t">A class is the design. Objects are the <em>instances</em>.</h2>
  <div class="body od">${diagram({
    w: 1696, h: 470,
    nodes: [
      { id: 'c', x: 0, y: 40, w: 520, h: 380, cls: 'gold cls', html: '<b>StudentProfile class</b><div class="r">name<br>gpa<br>active<br>registerCourse()<br>updateGpa()</div>' },
      { id: 'a', x: 820, y: 0, w: 460, h: 200, s: 1, html: '<b class="refc">student1</b><div class="r">name = "Ahmad"<br>gpa = 80<br>active = true</div>' },
      { id: 'b', x: 820, y: 250, w: 460, h: 200, s: 2, html: '<b class="refc">student2</b><div class="r">name = "Sara"<br>gpa = 70<br>active = false</div>' },
      { id: 'n', x: 1340, y: 160, w: 356, h: 130, s: 3, cls: 'ghost', html: '<span style="color:var(--ink-2)">Same design, different object state.</span>' },
    ],
    edges: [
      { a: 'c', b: 'a', from: 'r', to: 'l', s: 1, cls: 'gold', label: 'new' },
      { a: 'c', b: 'b', from: 'r', to: 'l', s: 2, cls: 'gold', label: 'new' },
    ],
  })}
  <p class="small" data-s="3" style="position:absolute;left:0;top:432px">Defining a class does not create an object.</p>
  <div class="trio">
    <div class="panel" data-s="4"><b>Identity</b>Each object can be told apart from every other.</div>
    <div class="panel" data-s="5"><b>State</b>The current values of its attributes.</div>
    <div class="panel" data-s="6"><b>Behavior</b>The methods it can execute.</div>
  </div></div>
  `,
};

const two = machineSlide({
  ch, id: 'twoObjects', name: 'References and objects', src: P.twoObjects.src + ' · Visualizing an Object Reference',
  title: 'The variable holds a <em>reference</em>. The object lives elsewhere.',
  code: P.twoObjects.code, trace: [
    { n: 'Watch the arrows: a reference variable points to an object in memory.' },
    { l: 'section1 = new', v: { section1: '@a' }, o: { a: { t: 'CourseSection', f: { sectionName: 'null', capacity: '0.0' } } }, n: '<code>new CourseSection()</code> creates the object; <code>section1</code> stores a reference.' },
    { l: 'section2 = new', v: { section2: '@b' }, o: { b: { t: 'CourseSection', f: { sectionName: 'null', capacity: '0.0' } } }, n: 'A second <code>new</code> means a second, separate object.' },
    { l: 'section1.sectionName =', o: { a: { f: { sectionName: '"OOP Section A"' } } }, n: 'The dot operator: <code>reference.member</code> reaches into the object.' },
    { l: 'section1.capacity', o: { a: { f: { capacity: '22.5' } } } },
    { l: 'section2.sectionName =', o: { b: { f: { sectionName: '"OOP Section B"' } } } },
    { l: 'section2.capacity', o: { b: { f: { capacity: '18.0' } } }, n: 'Changing one object does not change the other.' },
    { l: 'println(section1.sectionName', ask: true },
    { l: 'println(section1.sectionName', out: 'OOP Section A: 22.5' },
    { l: 'println(section2.sectionName', out: 'OOP Section B: 18.0', n: 'Mock Q3 and Q12 test this independence.' },
  ],
});

const stateTime = {
  ch, name: 'State changes over time', src: 'W03 · State Changes Over Time · Example 4',
  steps: 3,
  html: `<style>
    .stt { position: relative; height: 100%; }
    .stt .track { position: absolute; left: 60px; right: 60px; top: 420px; height: 4px; background: var(--line-2); border-radius: 2px; }
    .stt .fill { position: absolute; left: 60px; top: 420px; height: 4px; background: var(--gold); border-radius: 2px; width: 0; transition: width 1s var(--ease); }
    .stt .tick { position: absolute; top: 440px; font-size: 32px; color: var(--mute); transform: translateX(-50%); transition: color .5s; }
    .stt .tick.on2 { color: var(--ink); }
    .stt .obj2 { position: absolute; top: 70px; width: 600px; padding: 28px 34px; transform: translateX(-50%); transition: left 1s var(--ease); }
    .stt .obj2 .h { font-family: var(--mono); font-size: 30px; color: var(--gold); }
    .stt .obj2 .v { font-family: var(--mono); font-size: 40px; margin-top: 14px; }
    .stt .obj2 .v b { display: inline-block; color: var(--ink); font-weight: 600; transition: transform .5s var(--ease); }
    .stt .pin { position: absolute; top: 402px; width: 40px; height: 40px; border-radius: 50%; background: var(--gold); transform: translateX(-50%); transition: left 1s var(--ease); box-shadow: 0 0 0 10px var(--gold-soft); }
    .stt .cap { position: absolute; left: 0; right: 0; bottom: 30px; text-align: center; font-size: 34px; color: var(--ink-2); }
  </style>
  <h2 class="t">Same object. Its <em>state</em> changes as the program runs.</h2>
  <div class="body"><div class="stt">
    <div class="track"></div><div class="fill"></div>
    <div class="tick t0" style="left:260px">Morning</div><div class="tick t1" style="left:848px">Afternoon</div><div class="tick t2" style="left:1436px">Evening</div>
    <div class="pin"></div>
    <div class="obj2 panel"><div class="h">StudentProgress object</div><div class="v">completedCredits = <b>1200</b></div></div>
    <div class="cap" data-s="3">The object is the same; its attribute value changes.</div>
  </div></div>`,
  step(i, el) {
    const k = Math.min(i, 2);
    const xs = [260, 848, 1436], vals = [1200, 5200, 9100];
    el.querySelector('.pin').style.left = xs[k] + 'px';
    el.querySelector('.obj2').style.left = Math.min(Math.max(xs[k], 300), 1396) + 'px';
    el.querySelector('.fill').style.width = xs[k] - 60 + 'px';
    const b = el.querySelector('.obj2 b');
    if (b.textContent != vals[k]) { b.textContent = vals[k]; b.classList.remove('flash'); void b.offsetWidth; b.classList.add('flash'); }
    el.querySelectorAll('.tick').forEach((t, j) => t.classList.toggle('on2', j <= k));
  },
};

const anatomy = {
  ch, name: 'Method anatomy', src: 'W03 · Method Anatomy',
  html: `<style>
    .an { display: flex; flex-direction: column; align-items: center; padding-top: 70px; }
    .an .sig { font-family: var(--mono); font-size: 76px; display: flex; gap: 30px; align-items: flex-start; }
    .an .part { display: flex; flex-direction: column; align-items: center; gap: 20px; }
    .an .part > span:first-child { padding: 6px 14px; border-radius: 14px; transition: background .5s, color .5s; }
    .an .part.hl > span:first-child { background: var(--gold-soft); }
    .an .br { width: 100%; height: 22px; border: 3px solid var(--gold); border-top: 0; border-radius: 0 0 14px 14px; }
    .an .lab { font-family: var(--sans); font-size: 30px; color: var(--ink); text-align: center; max-width: 330px; line-height: 1.25; }
    .an .lab small { display: block; font-size: 24px; color: var(--mute); margin-top: 6px; }
    .an .body2 { margin-top: 90px; font-family: var(--mono); font-size: 40px; color: var(--ink-2); padding: 26px 44px; }
  </style>
  <h2 class="t">Every method has the <em>same five parts</em>.</h2>
  <div class="body"><div class="an">
    <div class="sig">
      <div class="part" data-past="1"><span class="tk-kw">public</span><div class="br" data-s="1" data-fx="fade"></div><div class="lab" data-s="1">Access specifier<small>who may call it</small></div></div>
      <div class="part"><span class="tk-kw">double</span><div class="br" data-s="2" data-fx="fade"></div><div class="lab" data-s="2">Return type<small>result type, or void</small></div></div>
      <div class="part"><span>calculateFare</span><div class="br" data-s="3" data-fx="fade"></div><div class="lab" data-s="3">Name<small>a verb or action phrase</small></div></div>
      <div class="part"><span>(<span class="tk-kw">int</span> z)</span><div class="br" data-s="4" data-fx="fade"></div><div class="lab" data-s="4">Parameters<small>values the method receives</small></div></div>
    </div>
    <div class="body2 panel" data-s="5">{ <span class="mutec" style="font-family:var(--sans);font-size:32px">&nbsp;the body: statements that implement the behavior&nbsp;</span> }</div>
  </div></div>`,
};

const valid = machineSlide({
  ch, id: 'validation', name: 'Methods protect state', src: P.validation.src,
  title: 'A method can <em>refuse</em> bad input.',
  code: P.validation.code, trace: [
    { n: 'One method updates the object. Watch what happens to a negative value.' },
    { l: 'StudentProgress progress = new', v: { progress: '@p' }, o: { p: { t: 'StudentProgress', f: { completedCredits: 0 } } }, n: 'An <code>int</code> field starts at 0.' },
    { l: 'addCredits(30)', n: 'Call with 30.' },
    { l: 'if (amount > 0)', push: ['addCredits(int amount)', { amount: 30, this: '@p' }], n: '<code>30 &gt; 0</code> is true.' },
    { l: 'completedCredits = completedCredits', o: { p: { f: { completedCredits: 30 } } }, n: 'State updated: 0 becomes 30.' },
    { l: 'addCredits(-3)', pop: true, n: 'Now a negative amount.' },
    { l: 'if (amount > 0)', push: ['addCredits(int amount)', { amount: -3, this: '@p' }], n: '<code>-3 &gt; 0</code> is false, so the update is skipped.' },
    { l: '"Completed credits = "', pop: true, ask: true, n: 'Validation stopped an impossible state.' },
    { l: '"Completed credits = "', out: 'Completed credits = 30', n: 'Mock Q4 uses this exact guard: <code>if (n &gt; 0)</code>.' },
  ],
});

const ACC = [
  ['public', ['Yes', 'Yes', 'Yes', 'Yes']],
  ['protected', ['Yes', 'Yes', 'Yes*', 'Limited*']],
  ['(default)', ['Yes', 'Yes', 'No', 'No']],
  ['private', ['Yes', 'No', 'No', 'No']],
];
const access = {
  ch, name: 'Access specifiers', src: 'W03 · Java Access Specifiers',
  html: `<style>
    .ac { display: grid; grid-template-columns: 300px repeat(4, 1fr); gap: 12px; }
    .ac .h { font-size: 30px; color: var(--mute); padding: 14px 20px; text-align: center; }
    .ac .k { font-family: var(--mono); font-size: 38px; color: var(--gold); padding: 26px 20px; display: flex; align-items: center; }
    .ac .c { font-size: 36px; font-weight: 500; display: grid; place-items: center; height: 104px; border-radius: 18px; }
    .ac .c.y { background: var(--ok-soft); color: var(--out); border: 2px solid color-mix(in srgb, var(--out) 45%, transparent); }
    .ac .c.n { background: transparent; color: var(--mute); border: 2px dashed var(--line-2); }
    .ac .c.p { background: var(--gold-soft); color: var(--gold); border: 2px solid color-mix(in srgb, var(--gold) 45%, transparent); }
  </style>
  <h2 class="t">Access specifiers draw the <em>visibility boundary</em>.</h2>
  <div class="body"><div class="ac">
    <div></div><div class="h">Same class</div><div class="h">Same package</div><div class="h">Subclass</div><div class="h">Other package</div>
    ${ACC.map(([k, v], r) => `<div class="k" data-s="${r + 1}" data-fx="left">${k}</div>` + v.map((x, c) => `<div class="c ${x === 'Yes' ? 'y' : x === 'No' ? 'n' : 'p'}" data-s="${r + 1}" data-fx="scale" style="transition-delay:${c * 0.08}s">${x}</div>`).join('')).join('')}
  </div>
  <p class="small" data-s="5" style="margin-top:26px">* protected also has special subclass access rules across packages. No keyword written means package/default access.</p></div>`,
};

const encap = {
  ch, name: 'Encapsulation', src: 'W03 · Encapsulation: A Simple Picture · Example 11',
  html: `<style>
    .en .node b { font-family: var(--mono); font-size: 32px; font-weight: 500; }
    .en .shell { border-radius: 34px; }
    .en .bal { font-family: var(--mono); font-size: 30px; color: var(--ink); }
    .en .elabel { font-size: 24px; }
    .en .con { position: absolute; left: 0; top: 500px; width: 600px; padding: 22px 28px; font-family: var(--mono); font-size: 30px; color: var(--out); }
    .en .shtitle { position: absolute; left: 800px; top: 26px; font-family: var(--mono); font-size: 28px; color: var(--gold); }
    .en .nope { position: absolute; left: 330px; top: 30px; padding: 12px 20px; font-size: 27px; color: var(--err); border-color: var(--err); }
  </style>
  <h2 class="t">Outside code uses the <em>public operation</em>, never the data.</h2>
  <div class="body en">${diagram({
    w: 1696, h: 700,
    nodes: [
      { id: 'out', x: 0, y: 250, w: 330, h: 140, html: '<b class="refc" style="font-family:var(--sans);font-size:38px">Outside code</b><span>Demo.main()</span>' },
      { id: 'obj', x: 770, y: 0, w: 640, h: 640, cls: 'shell', html: '' },
      { id: 'pv', x: 840, y: 110, w: 500, h: 150, cls: 'err', html: '<b>private tuitionBalance</b><span class="bal">= <span class="bv">0.0</span></span>' },
      { id: 'pb', x: 840, y: 400, w: 500, h: 150, cls: 'ok', html: '<b>public addPayment()</b><span>checks amount &gt; 0</span>' },
    ],
    edges: [
      { a: 'out', b: 'pv', from: 'r', to: 'l', s: 1, cls: 'err', label: 'account.tuitionBalance = 25', ly: -36 },
      { a: 'out', b: 'pb', from: 'r', to: 'l', s: 3, cls: 'gold', label: 'account.addPayment(25)', ly: 36 },
      { a: 'pb', b: 'pv', s: 4, from: 'r', to: 'r', bend: 46, cls: 'gold' },
    ],
  })}
  <div class="shtitle">StudentAccount object</div>
  <div class="nope panel" data-s="2" data-fx="scale">Not allowed: the field is private</div>
  <div class="con panel" data-s="5" data-fx="left"><div class="label" style="font-family:var(--sans)">Console output</div>Tuition balance = 25.0</div>
  </div>`,
  step(i, el) { el.querySelector('.bv').textContent = i >= 4 ? '25.0' : '0.0'; },
};

const thisSlide = {
  ch, name: 'this resolves a name conflict', src: 'W03 · Example 12 · Example 13',
  html: `<style>
    .th { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; height: 100%; }
    .th .side { padding: 34px 38px; position: relative; display: flex; flex-direction: column; }
    .th .side h3 { font-family: var(--mono); font-size: 38px; font-weight: 500; }
    .th .side h3.bad { color: var(--err); } .th .side h3.good { color: var(--out); }
    .th .side .sub { font-size: 27px; color: var(--mute); margin-top: 8px; }
    .th .boxes { position: relative; height: 330px; margin-top: 34px; }
    .th .bx { position: absolute; width: 300px; padding: 18px 22px; border-radius: 18px; border: 2px solid var(--line-2); background: var(--panel-2); }
    .th .bx .l { font-size: 22px; color: var(--mute); }
    .th .bx .v { font-family: var(--mono); font-size: 32px; margin-top: 6px; }
    .th .bx .v b { color: var(--gold); font-weight: 500; }
    .th svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
    .th svg path { fill: none; stroke-width: 4; stroke-linecap: round; }
    .th .res { margin-top: auto; font-family: var(--mono); font-size: 34px; }
    .th .res span { color: var(--mute); font-family: var(--sans); font-size: 28px; }
  </style>
  <h2 class="t">Without <em>this</em>, the parameter assigns to itself.</h2>
  <div class="body"><div class="th">
    <div class="side panel"><h3 class="bad">yearLevel = yearLevel;</h3><div class="sub">f.setYearLevel(3)</div>
      <div class="boxes">
        <div class="bx" style="left:0;top:0"><div class="l">parameter</div><div class="v">yearLevel = <b>3</b></div></div>
        <div class="bx" style="right:0;top:170px"><div class="l">field of object f</div><div class="v">yearLevel = <b class="l1">0</b></div></div>
        <svg viewBox="0 0 700 330"><path d="M300,40 C420,-30 420,120 300,70" stroke="var(--err)" pathLength="1" data-s="1"/></svg>
      </div>
      <div class="res" data-s="2">Output: <b class="errc">0</b> <span>the field keeps its default</span></div></div>
    <div class="side panel"><h3 class="good">this.yearLevel = yearLevel;</h3><div class="sub">f.setYearLevel(3)</div>
      <div class="boxes">
        <div class="bx" style="left:0;top:0"><div class="l">parameter</div><div class="v">yearLevel = <b>3</b></div></div>
        <div class="bx" style="right:0;top:170px"><div class="l">this.yearLevel: field of f</div><div class="v">yearLevel = <b class="r1">0</b></div></div>
        <svg viewBox="0 0 700 330"><path d="M300,55 C460,55 470,120 520,170" stroke="var(--out)" pathLength="1" data-s="3"/></svg>
      </div>
      <div class="res" data-s="4">Output: <b class="outc">3</b> <span>this means the current object</span></div></div>
  </div></div>`,
  step(i, el) { el.querySelector('.r1').textContent = i >= 3 ? '3' : '0'; },
};

export default [open, design, two, stateTime, anatomy, valid, access, encap, thisSlide];
