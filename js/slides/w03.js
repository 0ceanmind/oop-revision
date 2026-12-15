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


/* Your turn: a live lab. Right arrow runs the program line by line; then the room can drag
   numbers, spawn an object, or set a reference to null (W04 garbage collection, W07 NullPointerException). */
const LAB_LINES = [
  ['section1 = new', (S) => S.mk('section1', 'a')],
  ['section2 = new', (S) => S.mk('section2', 'b')],
  ['section1.sectionName', (S) => S.set('a', 'name', '"OOP Section A"')],
  ['section1.capacity', (S) => S.set('a', 'cap', S.val.a)],
  ['section2.sectionName', (S) => S.set('b', 'name', '"OOP Section B"')],
  ['section2.capacity', (S) => S.set('b', 'cap', S.val.b)],
  ['print1', () => {}],
  ['print2', () => {}],
];
const lab = {
  ch, name: 'Your turn: change the program', src: 'W03 · Example 3 · W04 · Garbage Collection · W07 · Common runtime exceptions',
  steps: 8,
  html: `<style>
    .lb { display: grid; grid-template-columns: 790px 1fr; grid-template-rows: 1fr 150px; gap: 26px; height: 100%; }
    .lb .cd { padding: 24px 26px; font-family: var(--mono); font-size: 25px; line-height: 1.6; }
    .lb .cd .ln { white-space: pre; padding: 0 12px; border-radius: 10px; color: var(--ink-2); opacity: .35; transition: opacity .4s, background .4s; }
    .lb .cd .ln.done { opacity: 1; }
    .lb .cd .ln.on { opacity: 1; background: var(--gold-soft); box-shadow: inset 0 0 0 1.5px rgba(242,193,78,.5); }
    .lb .num { display: inline-block; padding: 0 12px; border-radius: 10px; background: rgba(255,180,138,.16); color: var(--num); cursor: ew-resize; user-select: none; touch-action: none; }
    .lb .num:hover { background: rgba(255,180,138,.3); }
    .lb .mem { position: relative; padding: 0; }
    .lb .mem .label { position: absolute; left: 26px; top: 20px; }
    .lb .pill { position: absolute; left: 26px; font-family: var(--mono); font-size: 27px; padding: 10px 20px; border-radius: 999px; border: 2px solid var(--gold); background: rgba(8,14,34,.9); z-index: 2; }
    .lb .pill.null { border-color: var(--line-2); color: var(--mute); }
    .lb .ob { position: absolute; width: 500px; padding: 12px 20px; border-radius: 20px; background: var(--panel-2); border: 1.5px solid var(--line-2); font-family: var(--mono); cursor: grab; touch-action: none; z-index: 2; box-shadow: var(--shadow); transition: opacity .6s, filter .6s; }
    .lb .ob .h { font-size: 23px; color: var(--gold); display: flex; justify-content: space-between; }
    .lb .ob .h small { font-size: 18px; color: var(--mute); }
    .lb .ob .r { font-size: 23px; display: flex; justify-content: space-between; gap: 16px; padding: 3px 8px; border-radius: 8px; margin-top: 3px; }
    .lb .ob.gone { opacity: .4; filter: grayscale(1); border-style: dashed; }
    .lb svg.wr { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; overflow: visible; }
    .lb svg.wr path { fill: none; stroke: var(--ref); stroke-width: 3.5; stroke-dasharray: 14 11; animation: flow 1.1s linear infinite; }
    .lb .con { grid-column: 1 / -1; display: flex; align-items: center; gap: 36px; padding: 20px 30px; }
    .lb .con .label { width: 150px; flex: none; }
    .lb .con .o { font-family: var(--mono); font-size: 29px; line-height: 1.45; color: var(--out); flex: 1; }
    .lb .con .o .e { color: var(--err); }
    .lb .acts { position: absolute; right: 0; top: -92px; display: flex; gap: 14px; }
    .lb .acts button { font-size: 24px; padding: 12px 24px; border-radius: 999px; border: 1.5px solid var(--line-2); background: rgba(10,18,44,.9); color: var(--ink); transition: border-color .3s, transform .3s; }
    .lb .acts button:hover { border-color: var(--gold); transform: translateY(-2px); }
    .lb .acts button code { font-family: var(--mono); color: var(--gold); }
  </style>
  <h2 class="t" style="font-size:62px">Your turn: <em>change the program</em>.</h2>
  <div class="body"><div class="lb">
    <div class="acts"><button data-a="new"><code>new</code> object</button><button data-a="null">section2 = <code>null</code></button><button data-a="pred">Predict mode</button></div>
    <div class="cd panel"></div>
    <div class="mem panel"><div class="label">Memory · drag the objects</div><svg class="wr"></svg></div>
    <div class="con panel"><div class="label">Console</div><div class="o"></div></div>
  </div></div>`,
  mount(el) {
    const S = this.S = { val: { a: 22.5, b: 18.0, c: 30.0 }, objs: {}, vars: {}, ran: 0, pred: false, extra: false, pos: {} };
    const cdp = el.querySelector('.cd'); cdp.innerHTML = '<div class="cdl"></div>'; const cd = cdp.querySelector('.cdl'), mem = el.querySelector('.mem'), wr = el.querySelector('.wr'), out = el.querySelector('.con .o');
    const num = (id) => `<span class="num" data-id="${id}">${S.val[id].toFixed(1)}</span>`;
    const code = () => [
      `<span class="tk-type">CourseSection</span> section1 = <span class="tk-kw">new</span> <span class="tk-type">CourseSection</span>();`,
      `<span class="tk-type">CourseSection</span> section2 = <span class="tk-kw">new</span> <span class="tk-type">CourseSection</span>();`,
      ...(S.extra ? [`<span class="tk-type">CourseSection</span> section3 = <span class="tk-kw">new</span> <span class="tk-type">CourseSection</span>();`] : []),
      `section1.sectionName = <span class="tk-str">"OOP Section A"</span>;`,
      `section1.capacity = ${num('a')};`,
      `section2.sectionName = <span class="tk-str">"OOP Section B"</span>;`,
      `section2.capacity = ${num('b')};`,
      `System.out.println(section1.sectionName\n    + ": " + section1.capacity);`,
      `System.out.println(section2.sectionName\n    + ": " + section2.capacity);`,
    ];
    S.mk = (v, id) => { S.objs[id] = { name: 'null', cap: '0.0', gone: false }; S.vars[v] = id; };
    S.set = (id, k, v) => { if (!S.objs[id]) return; S.objs[id][k] = k === 'cap' ? (+v).toFixed(1) : v; S.flash = id + k; };
    const place = { a: [370, 58], b: [370, 222], c: [370, 386] };
    this.render = () => {
      const lines = code(), off = S.extra ? 1 : 0;
      cd.innerHTML = lines.map((l, i) => { const j = i < 2 ? i : i - off; const st = (S.extra && i === 2) ? 'done' : j < S.ran - 1 ? 'done' : j === S.ran - 1 ? 'on' : ''; return `<div class="ln ${st}">${l}</div>`; }).join('');
      cd.querySelectorAll('.num').forEach((n) => n.addEventListener('pointerdown', (e) => {
        e.stopPropagation(); e.preventDefault(); const id = n.dataset.id, x0 = e.clientX, v0 = S.val[id];
        const mv = (ev) => { S.val[id] = Math.max(0, Math.min(99.5, Math.round((v0 + (ev.clientX - x0) / (window.__scale || 1) / 10) * 2) / 2)); n.textContent = S.val[id].toFixed(1);
          const li = id === 'a' ? 3 : 5; if (S.ran >= li + 1 && S.objs[id]) { S.set(id, 'cap', S.val[id]); this.heap(); } };
        const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); };
        addEventListener('pointermove', mv); addEventListener('pointerup', up);
      }));
      this.heap();
    };
    this.heap = () => {
      mem.querySelectorAll('.ob, .pill').forEach((n) => n.remove());
      Object.entries(S.vars).forEach(([v, id], i) => {
        const p = document.createElement('div'); p.className = 'pill' + (id ? '' : ' null'); p.dataset.v = v; p.textContent = id ? v : v + ' = null';
        p.style.top = 74 + i * 164 + 'px'; mem.appendChild(p);
      });
      Object.entries(S.objs).forEach(([id, o]) => {
        const b = document.createElement('div'); b.className = 'ob' + (o.gone ? ' gone' : ''); b.dataset.o = id;
        const [x, y] = S.pos[id] || place[id]; b.style.left = x + 'px'; b.style.top = y + 'px';
        b.innerHTML = `<div class="h"><span>CourseSection</span><small>${o.gone ? 'eligible for GC' : 'object'}</small></div><div class="r"><span>sectionName</span><span>${o.name}</span></div><div class="r" data-f="cap"><span>capacity</span><span>${o.cap}</span></div>`;
        mem.appendChild(b);
        if (S.born === id) { window.gsap.from(b, { scale: .3, opacity: 0, y: -50, duration: .9, ease: 'back.out(1.6)', onUpdate: this.wires }); S.born = null; }
        if (S.flash && S.flash.startsWith(id)) { window.gsap.fromTo(b.querySelector('[data-f="cap"]'), { backgroundColor: 'rgba(242,193,78,.45)' }, { backgroundColor: 'rgba(242,193,78,0)', duration: 1.2 }); }
        b.addEventListener('pointerdown', (e) => {
          e.stopPropagation(); const sx = e.clientX, sy = e.clientY, [ox, oy] = S.pos[id] || place[id], sc = window.__scale || 1;
          const mv = (ev) => { S.pos[id] = [ox + (ev.clientX - sx) / sc, oy + (ev.clientY - sy) / sc]; b.style.left = S.pos[id][0] + 'px'; b.style.top = S.pos[id][1] + 'px'; this.wires(); };
          const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); };
          addEventListener('pointermove', mv); addEventListener('pointerup', up);
        });
      });
      S.flash = null;
      this.wires(); this.out();
    };
    this.wires = () => {
      let h = '';
      for (const [v, id] of Object.entries(S.vars)) {
        if (!id) continue; const a = mem.querySelector(`[data-v="${v}"]`), b = mem.querySelector(`[data-o="${id}"]`); if (!a || !b) continue;
        const x1 = a.offsetLeft + a.offsetWidth, y1 = a.offsetTop + a.offsetHeight / 2, x2 = b.offsetLeft, y2 = b.offsetTop + 28, mx = (x1 + x2) / 2;
        h += `<path d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}"/>`;
      }
      wr.innerHTML = h;
    };
    this.out = () => {
      if (S.pred) { out.innerHTML = '<span style="color:var(--mute)">Predict the output, then press Predict mode again to reveal.</span>'; return; }
      const pr = (v) => { const id = S.vars[v]; if (id === null) return `<span class="e">NullPointerException</span> <span style="color:var(--mute)">(${v} is null where an object is required)</span>`; const o = S.objs[id]; return `${o.name.replace(/"/g, '')}: ${o.cap}`; };
      const l = []; if (S.ran > 6) l.push(pr('section1')); if (S.ran > 7) l.push(pr('section2'));
      out.innerHTML = l.join('<br>') || '<span style="color:var(--mute)">Nothing printed yet. Press the right arrow to run the next line.</span>';
    };
    el.querySelectorAll('.acts button').forEach((b) => (b.onclick = (e) => {
      e.stopPropagation(); const a = b.dataset.a;
      if (a === 'pred') { S.pred = !S.pred; b.textContent = S.pred ? 'Reveal output' : 'Predict mode'; this.out(); }
      if (a === 'null' && S.vars.section2) { const id = S.vars.section2; S.vars.section2 = null; if (!Object.values(S.vars).includes(id)) S.objs[id].gone = true; this.heap(); }
      if (a === 'new' && !S.extra && S.ran >= 2) { S.extra = true; S.mk('section3', 'c'); S.born = 'c'; this.render(); }
    }));
  },
  step(i) {
    const S = this.S;
    const keep = { extra: S.extra };
    S.objs = {}; S.vars = {}; S.ran = 0;
    for (let k = 0; k < i; k++) { LAB_LINES[k][1](S); S.ran = k + 1; }
    if (i >= 1 && i <= 2) S.born = i === 1 ? 'a' : 'b';
    if (keep.extra && i >= 2) { S.mk('section3', 'c'); } else S.extra = false;
    this.render();
  },
};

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

export default [open, design, two, lab, stateTime, anatomy, valid, access, encap, thisSlide];
