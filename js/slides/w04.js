import { P } from '../programs.js';
import { machineSlide } from '../machine.js';
import { opener, compare } from './common.js';

const ch = 'w04';

const open = opener({ ch, wk: 'Week 04', title: 'Constructors, overloading and static', src: 'W04 · Outline',
  keys: ['constructors', 'default values', 'constructor overloading', 'method overloading', 'static', 'garbage collection', 'finalize()'] });

const flow = {
  ch, name: 'What a constructor does', src: 'W04 · Object Creation and Constructor Execution · Constructor Syntax',
  html: `<style>
    .cf .stmt { font-family: var(--mono); font-size: 58px; text-align: center; padding: 10px 0 50px; }
    .cf .steps3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 60px; position: relative; }
    .cf .st { padding: 34px 36px; min-height: 250px; }
    .cf .st .n { width: 58px; height: 58px; border-radius: 50%; display: grid; place-items: center; font-family: var(--mono); font-size: 30px; background: var(--gold); color: var(--gold-ink); font-weight: 700; }
    .cf .st p { font-size: 34px; line-height: 1.3; margin-top: 22px; }
    .cf .st p code { font-family: var(--mono); color: var(--gold); font-size: 0.9em; }
    .cf .rules { display: flex; gap: 18px; margin-top: 56px; justify-content: center; flex-wrap: wrap; }
    .cf .rules span { font-size: 30px; padding: 14px 26px; border-radius: 999px; border: 1.5px solid var(--line-2); color: var(--ink-2); }
    .cf .rules span b { color: var(--gold); font-weight: 600; }
  </style>
  <h2 class="t">A constructor runs <em>automatically</em> when new creates an object.</h2>
  <div class="body cf">
    <div class="stmt">Student s = <span class="tk-kw">new</span> <span class="gold">Student(101, "Maha")</span>;</div>
    <div class="steps3">
      <div class="st panel" data-s="1"><div class="n">1</div><p><code>new</code> requests a Student object.</p></div>
      <div class="st panel" data-s="2"><div class="n">2</div><p><code>Student(...)</code> constructor runs immediately and initialises it.</p></div>
      <div class="st panel" data-s="3"><div class="n">3</div><p><code>s</code> now refers to the initialised object with values (101, "Maha").</p></div>
    </div>
    <div class="rules">
      <span data-s="4"><b>Name</b> = class name</span><span data-s="4" style="transition-delay:.08s"><b>No return type</b>, not even void</span><span data-s="4" style="transition-delay:.16s"><b>Called with</b> new</span><span data-s="4" style="transition-delay:.24s"><b>Parameters</b> are optional</span>
    </div>
  </div>`,
};

const defaults = machineSlide({
  ch, id: 'ctorDefault', name: 'Default values, then the constructor', src: P.ctorDefault.src + ' · Default Values vs. Constructor Values',
  title: 'Fields start with <em>defaults</em>. The constructor replaces them.',
  code: P.ctorDefault.code, trace: [
    { n: 'Defaults: int 0, double 0.0, boolean false, String null.' },
    { l: 'Student s = new Student();', o: { s1: { t: 'Student', f: { id: 0, name: 'null' } } }, n: '<code>new</code> creates the object with default values.' },
    { l: 'Student() {', push: ['Student()', { this: '@s1' }], n: 'The no-argument constructor runs automatically.' },
    { l: 'id = 100', o: { s1: { f: { id: 100 } } } },
    { l: 'name = "New Student"', o: { s1: { f: { name: '"New Student"' } } }, n: 'Meaningful values replace the defaults.' },
    { l: 'Student s = new Student();', pop: true, v: { s: '@s1' }, n: 'Now <code>s</code> refers to the initialised object.' },
    { l: 'println(s.id)', ask: true },
    { l: 'println(s.id)', out: '100' },
    { l: 'println(s.name)', out: 'New Student' },
  ],
});

const ctorOver = machineSlide({
  ch, id: 'ctorOverload', name: 'Constructor overloading', src: P.ctorOverload.src,
  title: 'Two constructors, two ways to <em>start</em> an object.',
  code: P.ctorOverload.code, trace: [
    { n: 'Java picks the constructor whose parameter list matches the arguments.' },
    { l: 'Course c1 = new Course("COMP220")', n: 'One String argument.' },
    { l: 'Course(String code) {', o: { c1: { t: 'Course', f: { code: '"COMP220"', credits: 0 } } }, n: 'Matches <code>Course(String code)</code>.' },
    { l: 'credits = 3;', o: { c1: { f: { credits: 3 } } }, v: { c1: '@c1' }, n: 'This version applies a default of 3 credits.' },
    { l: 'Course c2 = new Course("COMP310", 4)', n: 'A String and an int.' },
    { l: 'Course(String code, int credits) {', o: { c2: { t: 'Course', f: { code: '"COMP310"', credits: 0 } } }, n: 'Matches the two-parameter constructor.' },
    { l: 'this.credits = credits;', o: { c2: { f: { credits: 4 } } }, v: { c2: '@c2' }, n: 'The caller supplied an explicit value.' },
    { l: 'c1.code + ": "', ask: true },
    { l: 'c1.code + ": "', out: 'COMP220: 3' },
    { l: 'c2.code + ": "', out: 'COMP310: 4', n: 'Mock Q5 is the same idea with Ticket.' },
  ],
});

const SIGS = [
  ['double calculateGrade(double exam)', 'by type: a number'],
  ['void calculateGrade(String examName)', 'by type: a String'],
  ['double calculateGrade(double coursework, double exam)', 'by number: two values'],
];
const CALLS = [['g.calculateGrade("OOP")', 1, 'OOP'], ['g.calculateGrade(78)', 0, '78.0'], ['g.calculateGrade(80, 70)', 2, '74.0']];
const overload = {
  ch, name: 'Method overloading', src: P.overload.src + ' · What Is Method Overloading?', steps: 4,
  html: `<style>
    .ov2 { display: grid; grid-template-columns: 700px 1fr; gap: 56px; position: relative; }
    .ov2 .calls, .ov2 .sigs { display: flex; flex-direction: column; gap: 28px; }
    .ov2 .call { font-family: var(--mono); font-size: 30px; padding: 26px 28px; display: flex; justify-content: space-between; gap: 20px; transition: border-color .5s, background .5s, opacity .5s; }
    .ov2 .call.act { border-color: var(--gold); background: var(--gold-soft); }
    .ov2 .call.done { opacity: .55; }
    .ov2 .call .o { color: var(--out); opacity: 0; transition: opacity .5s; }
    .ov2 .call.done .o, .ov2 .call.act .o { opacity: 1; }
    .ov2 .sig { font-family: var(--mono); font-size: 26px; padding: 26px 28px; transition: border-color .5s, background .5s, transform .6s var(--ease); }
    .ov2 .sig small { display: block; font-family: var(--sans); font-size: 24px; color: var(--mute); margin-top: 8px; }
    .ov2 .sig.act { border-color: var(--gold); background: var(--gold-soft); transform: translateX(-12px); }
    .ov2 svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
    .ov2 svg path { fill: none; stroke: var(--gold); stroke-width: 4; stroke-dasharray: 1; stroke-dashoffset: 1; }
    .ov2 svg path.go { animation: draw .8s var(--ease-io) forwards; }
    .ov2 .rule { grid-column: 1 / -1; font-size: 30px; color: var(--ink-2); line-height: 1.4; }
  </style>
  <h2 class="t">Same name, <em>different parameter list</em>.</h2>
  <div class="body"><div class="ov2">
    <div class="calls">${CALLS.map((c) => `<div class="call panel">${c[0]}<span class="o">${c[2]}</span></div>`).join('')}</div>
    <div class="sigs">${SIGS.map((s) => `<div class="sig panel">${s[0]}<small>${s[1]}</small></div>`).join('')}</div>
    <svg><path pathLength="1"/></svg>
    <p class="rule" data-s="4">Java chooses the version at <b class="gold">compile time</b> from the arguments. The return type alone cannot tell overloads apart.</p>
  </div></div>`,
  step(i, el) {
    const calls = [...el.querySelectorAll('.call')], sigs = [...el.querySelectorAll('.sig')];
    calls.forEach((c, k) => { c.classList.toggle('act', k === i - 1); c.classList.toggle('done', k < i - 1 || (i >= 4)); });
    sigs.forEach((s, k) => s.classList.toggle('act', i >= 1 && i <= 3 && CALLS[i - 1][1] === k));
    const path = el.querySelector('svg path');
    path.classList.remove('go');
    if (i >= 1 && i <= 3) {
      (window.__afterPaint || requestAnimationFrame)(() => {
        const sc = window.__scale || 1, box = el.querySelector('.ov2').getBoundingClientRect();
        const a = calls[i - 1].getBoundingClientRect(), b = sigs[CALLS[i - 1][1]].getBoundingClientRect();
        const x1 = (a.right - box.left) / sc, y1 = (a.top + a.height / 2 - box.top) / sc;
        const x2 = (b.left - box.left) / sc, y2 = (b.top + b.height / 2 - box.top) / sc;
        path.setAttribute('d', `M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2 - 6},${y2}`);
        void path.getBBox(); path.classList.add('go');
      });
    }
  },
};

const ovCmp = compare({
  ch, name: 'Constructor vs method overloading', src: 'W04 · Constructor vs. Method Overloading',
  title: 'Two kinds of overloading, one idea: <em>more than one way in</em>.',
  left: ['Constructor overloading', ['Same class name', 'Used during object creation', 'No return type', 'Called through <code>new</code>', 'Different initialization options']],
  right: ['Method overloading', ['Same method name', 'Used after an object or class is available', 'Has a return type or <code>void</code>', 'Called by method invocation', 'Different forms of one operation']],
});

const stat = machineSlide({
  ch, id: 'staticCounter', name: 'static: one shared copy', src: P.staticCounter.src + ' · Visualizing Shared static Data',
  title: 'A <em>static</em> field is shared by every object.', mem: 'heap', heapLabel: 'Class data and objects',
  code: P.staticCounter.code, trace: [
    { n: 'Instance fields belong to each object. A static field belongs to the class.' },
    { l: 'static int totalStudents', o: { cls: { t: 'Student.totalStudents', st: true, tag: 'one shared copy', f: { totalStudents: 0 } } }, n: 'One class variable exists before any object.' },
    { l: 'new Student(111', o: { a: { t: 'Student A', f: { id: 111, name: '"Ahmad"' } } }, n: 'Each object gets its own id and name...' },
    { l: 'totalStudents++', o: { cls: { f: { totalStudents: 1 } } }, n: '...and every constructor call increments the same counter.' },
    { l: 'new Student(222', o: { b: { t: 'Student B', f: { id: 222, name: '"Sara"' } } } },
    { l: 'totalStudents++', o: { cls: { f: { totalStudents: 2 } } } },
    { l: 'new Student(333', o: { c: { t: 'Student C', f: { id: 333, name: '"Ali"' } } } },
    { l: 'totalStudents++', o: { cls: { f: { totalStudents: 3 } } } },
    { l: 'Student.totalStudents', ask: true, n: 'Static members are accessed as <code>ClassName.member</code>.' },
    { l: 'Student.totalStudents', out: '3', n: 'Mock Q6 and Q13 (prompt 3) use this pattern.' },
  ],
});

const gc = machineSlide({
  ch, id: 'gc', name: 'Garbage collection', src: P.gc.src + ' · When Does an Object Become Eligible? · finalize()',
  title: 'No live reference, <em>eligible</em> for garbage collection.',
  code: P.gc.code, trace: [
    { n: 'Java reclaims memory from unreachable objects automatically.' },
    { l: 'Student s = new Student("Maha")', v: { s: '@m' }, o: { m: { t: 'Student', f: { name: '"Maha"' } } }, n: 'A live reference points to the object.' },
    { l: 'println(s.name)', out: 'Maha' },
    { l: 's = null;', v: { s: 'null' }, o: { m: { g: true, tag: 'eligible' } }, n: 'No live reference: the object becomes eligible for collection.' },
    { l: 's = null;', n: 'Eligible is not collected immediately. The JVM controls timing; <code>System.gc()</code> only asks.' },
    { l: null, n: '<code>finalize()</code> is a deprecated legacy idea: it might never run. Do not rely on it.' },
  ],
});

export default [open, flow, defaults, ctorOver, overload, ovCmp, stat, gc];
