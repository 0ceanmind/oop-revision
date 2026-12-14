import { P } from '../programs.js';
import { machineSlide } from '../machine.js';
import { diagram } from '../util.js';
import { opener, compare } from './common.js';

const ch = 'w05';

const open = opener({ ch, wk: 'Week 05', title: 'Inheritance', src: 'W05 · Topic Roadmap',
  keys: ['superclass and subclass', 'extends', 'single · multilevel · hierarchical', 'super', 'final', 'overriding'] });

const tree = {
  ch, name: 'Superclass and subclasses', src: 'W05 · A Simple University Example · Why Use Inheritance?',
  html: `<style>
    .tr .node b { font-size: 40px; }
    .tr .node span.mono { font-family: var(--mono); color: var(--ink-2); }
    .tr .syn { position: absolute; font-size: 27px; color: var(--mute); line-height: 1.45; width: 380px; }
    .tr .syn b { color: var(--ink); font-weight: 600; }
    .tr .code1 { position: absolute; left: 50%; transform: translateX(-50%); bottom: 0; font-family: var(--mono); font-size: 36px; padding: 18px 34px; }
    .tr .code1.on { transform: translateX(-50%); }
  </style>
  <h2 class="t">A subclass <em>is a</em> specialised form of its superclass.</h2>
  <div class="body tr">${diagram({
    w: 1696, h: 560,
    nodes: [
      { id: 'p', x: 548, y: 0, w: 600, h: 150, cls: 'gold', html: '<b>Person</b><span class="mono">name · email · showInfo()</span>' },
      { id: 's', x: 150, y: 330, w: 520, h: 150, s: 1, html: '<b>Student</b><span class="mono">adds: studentId, gpa</span>' },
      { id: 'l', x: 1026, y: 330, w: 520, h: 150, s: 2, html: '<b>Lecturer</b><span class="mono">adds: department</span>' },
    ],
    edges: [
      { a: 'p', b: 's', s: 1, cls: 'gold', label: 'extends' },
      { a: 'p', b: 'l', s: 2, cls: 'gold', label: 'extends' },
    ],
  })}
    <div class="syn" style="left:0;top:20px" data-s="3" data-fx="left"><b>Superclass</b><br>base class, parent class: general, reusable</div>
    <div class="syn" style="right:0;top:20px;text-align:right" data-s="3" data-fx="right"><b>Subclass</b><br>derived class, child class: specialised</div>
    <div class="code1 panel" data-s="4">class Student <span class="tk-kw">extends</span> Person { ... }</div>
  </div>`,
};

const inherit = machineSlide({
  ch, id: 'inherit1', name: 'What the subclass object holds', src: P.inherit1.src + ' · Example 2',
  title: 'One object, an <em>inherited part</em> and a new part.',
  code: P.inherit1.code, trace: [
    { n: 'Student reuses accessible members of Person instead of duplicating them.' },
    { l: 'Student s = new Student();', v: { s: '@s' }, o: { s: { t: 'Student', f: { 'from Person|name': 'null', 'declared in Student|studentId': 0 } } }, n: 'The Student object contains Person’s <code>name</code> plus its own <code>studentId</code>.' },
    { l: 's.name = "Maha"', o: { s: { f: { 'from Person|name': '"Maha"' } } }, n: 'The inherited field is used like its own.' },
    { l: 's.studentId = 101', o: { s: { f: { 'declared in Student|studentId': 101 } } } },
    { l: 's.showName()', ask: true, n: '<code>showName()</code> is inherited from Person.' },
    { l: '"Name: " + name', out: 'Name: Maha' },
    { l: '"ID: "', out: 'ID: 101' },
    { l: '" registered OOP"', out: 'Maha registered OOP', n: 'New subclass behavior can use inherited fields.' },
    { l: null, n: 'Private superclass members are not directly accessible to the subclass. Constructors are not inherited.' },
  ],
});

const mini = (x, nodes, edges, s) => ({ nodes: nodes.map((n) => ({ ...n, x: n.x + x, s })), edges: edges.map((e) => ({ ...e, s })) });
const T1 = mini(0, [
  { id: 'a1', x: 40, y: 80, w: 300, h: 90, html: '<b style="font-size:30px">Person</b>' },
  { id: 'a2', x: 40, y: 300, w: 300, h: 90, html: '<b style="font-size:30px">Student</b>' }],
  [{ a: 'a1', b: 'a2', cls: 'gold' }], 1);
const T2 = mini(420, [
  { id: 'b1', x: 0, y: 0, w: 340, h: 84, html: '<b style="font-size:30px">Person</b>' },
  { id: 'b2', x: 0, y: 190, w: 340, h: 84, html: '<b style="font-size:30px">Student</b>' },
  { id: 'b3', x: 0, y: 380, w: 340, h: 84, html: '<b style="font-size:26px">PostgraduateStudent</b>' }],
  [{ a: 'b1', b: 'b2', cls: 'gold' }, { a: 'b2', b: 'b3', cls: 'gold' }], 2);
const T3 = mini(860, [
  { id: 'c1', x: 130, y: 80, w: 280, h: 90, html: '<b style="font-size:30px">Person</b>' },
  { id: 'c2', x: 0, y: 300, w: 250, h: 90, html: '<b style="font-size:30px">Student</b>' },
  { id: 'c3', x: 290, y: 300, w: 250, h: 90, html: '<b style="font-size:30px">Lecturer</b>' }],
  [{ a: 'c1', b: 'c2', cls: 'gold' }, { a: 'c1', b: 'c3', cls: 'gold' }], 3);
const T4 = mini(1440, [
  { id: 'd1', x: 0, y: 80, w: 120, h: 90, cls: 'err', html: '<b style="font-size:28px">A</b>' },
  { id: 'd2', x: 136, y: 80, w: 120, h: 90, cls: 'err', html: '<b style="font-size:28px">B</b>' },
  { id: 'd3', x: 40, y: 300, w: 176, h: 90, cls: 'err', html: '<b style="font-size:28px">C</b>' }],
  [{ a: 'd1', b: 'd3', cls: 'err' }, { a: 'd2', b: 'd3', cls: 'err' }], 4);
const types = {
  ch, name: 'Types of inheritance', src: 'W05 · Types of Inheritance · Examples 3, 4, 6',
  html: `<style>
    .tp .cap { position: absolute; top: 500px; font-size: 34px; font-weight: 600; text-align: center; }
    .tp .cap small { display: block; font-size: 25px; font-weight: 400; color: var(--mute); margin-top: 6px; line-height: 1.3; }
  </style>
  <h2 class="t">Java classes support <em>three</em> inheritance shapes.</h2>
  <div class="body tp">${diagram({ w: 1696, h: 480, nodes: [...T1.nodes, ...T2.nodes, ...T3.nodes, ...T4.nodes], edges: [...T1.edges, ...T2.edges, ...T3.edges, ...T4.edges] })}
    <div class="cap" style="left:0;width:380px" data-s="1">Single<small>one subclass extends one superclass</small></div>
    <div class="cap" style="left:400px;width:380px" data-s="2">Multilevel<small>a subclass becomes a superclass</small></div>
    <div class="cap" style="left:860px;width:540px" data-s="3">Hierarchical<small>several subclasses share one superclass</small></div>
    <div class="cap errc" style="left:1420px;width:276px" data-s="4">Not allowed<small>a class cannot extend two classes</small></div>
  </div>`,
};

const sup = {
  ch, name: 'Three uses of super', src: 'W05 · Three Common Uses of super · Constructor Execution Order',
  html: `<style>
    .sp { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
    .sp .c { padding: 34px 36px; display: flex; flex-direction: column; gap: 20px; min-height: 330px; }
    .sp .c .k { font-family: var(--mono); font-size: 42px; color: var(--gold); }
    .sp .c p { font-size: 31px; color: var(--ink-2); line-height: 1.35; }
    .sp .c .ex { margin-top: auto; font-family: var(--mono); font-size: 26px; color: var(--ink); background: var(--bg-2); border-radius: 12px; padding: 12px 16px; }
    .sp2 { margin-top: 40px; padding: 26px 36px; font-size: 31px; line-height: 1.4; color: var(--ink-2); }
    .sp2 b { color: var(--ink); }
  </style>
  <h2 class="t"><em>super</em> reaches the superclass part of the object.</h2>
  <div class="body">
    <div class="sp">
      <div class="c panel" data-s="1"><div class="k">super(...)</div><p>Invokes a superclass constructor.</p><div class="ex">super(name);</div></div>
      <div class="c panel" data-s="2"><div class="k">super.field</div><p>Reaches a superclass field hidden by a subclass field.</p><div class="ex">super.title</div></div>
      <div class="c panel" data-s="3"><div class="k">super.method()</div><p>Runs the superclass version of an overridden method.</p><div class="ex">super.showDetails();</div></div>
    </div>
    <div class="sp2 panel" data-s="4"><b>super(...) must be the first statement</b> in a subclass constructor. Without it, Java may insert <code class="gold mono">super()</code> automatically, which needs an accessible no-argument superclass constructor.</div>
  </div>`,
};

const order = machineSlide({
  ch, id: 'ctorOrder', name: 'Constructor execution order', src: P.ctorOrder.src,
  title: 'The superclass is built <em>first</em>.',
  code: P.ctorOrder.code, trace: [
    { n: 'Creating a Student also creates its Person part. Which constructor prints first?' },
    { l: 'Student s = new Student();', ask: true, o: { s: { t: 'Student', f: {} } } },
    { l: 'Person() {', o: { s: { f: { 'Person part|title': '"Member"' } } }, n: 'No explicit <code>super(...)</code>, so Java calls <code>super()</code> first.' },
    { l: '"Person constructor"', out: 'Person constructor' },
    { l: 'Student() {', o: { s: { f: { 'Student part|title': '"Lecturer"' } } }, n: 'Then initialization continues in the subclass constructor.' },
    { l: '"Student constructor"', out: 'Student constructor' },
    { l: 's.printTitles()', v: { s: '@s' }, n: 'Two fields named title: one per level.' },
    { l: 'println(title)', ask: true, n: 'Unqualified <code>title</code> selects the subclass field.' },
    { l: 'println(title)', out: 'Lecturer' },
    { l: 'super.title', out: 'Member', n: '<code>super.title</code> selects the superclass field. Mock Q13 prompt 2 hides a field the same way.' },
  ],
});

const fin = {
  ch, name: 'final classes and methods', src: 'W05 · final Class · final Method · Examples 11, 12',
  html: `<style>
    .fn { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; height: 100%; }
    .fn .side { position: relative; padding: 30px 36px; }
    .fn .side h3 { font-size: 40px; font-weight: 600; letter-spacing: -0.02em; }
    .fn .side h3 code { font-family: var(--mono); color: var(--gold); font-size: .9em; }
    .fn .side p { font-size: 28px; color: var(--mute); margin-top: 8px; }
    .fn .node b { font-family: var(--mono); font-size: 28px; font-weight: 500; }
    .fn .node span { font-size: 23px; }
    .fn .stamp { position: absolute; font-family: var(--mono); font-size: 26px; color: var(--err); border: 2px solid var(--err); border-radius: 10px; padding: 6px 14px; background: var(--bg); }
  </style>
  <h2 class="t"><em>final</em> closes a class or a method to change.</h2>
  <div class="body"><div class="fn">
    <div class="side panel"><h3><code>final</code> class</h3><p>Cannot be extended. Objects can still be created.</p>
      <div style="position:relative;height:500px;margin-top:20px">${diagram({ w: 760, h: 500,
        nodes: [
          { id: 'u', x: 150, y: 20, w: 460, h: 120, cls: 'gold', html: '<b>final class UniversityPolicy</b><span>showPolicy()</span>' },
          { id: 'd', x: 150, y: 330, w: 460, h: 110, cls: 'err', s: 1, html: '<b>DepartmentPolicy</b><span>extends UniversityPolicy</span>' }],
        edges: [{ a: 'u', b: 'd', cls: 'err', s: 1 }] })}
        <div class="stamp" data-s="2" data-fx="scale" style="left:250px;top:210px">compile-time error</div></div></div>
    <div class="side panel"><h3><code>final</code> method</h3><p>Inherited and usable, but cannot be overridden.</p>
      <div style="position:relative;height:500px;margin-top:20px">${diagram({ w: 760, h: 500,
        nodes: [
          { id: 's', x: 150, y: 20, w: 460, h: 120, cls: 'gold', html: '<b>Student</b><span>final void showUniversity()</span>' },
          { id: 'p', x: 150, y: 330, w: 460, h: 110, cls: 'ok', s: 3, html: '<b>PostgraduateStudent</b><span>p.showUniversity() works</span>' }],
        edges: [{ a: 's', b: 'p', cls: 'gold', s: 3 }] })}
        <div class="stamp" data-s="4" data-fx="scale" style="left:170px;top:200px">overriding it: not allowed</div></div></div>
  </div></div>`,
};

const override = {
  ch, name: 'Method overriding', src: P.twoOverride.src + ' · Overriding Rules to Remember',
  html: `<style>
    .orr { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 44px; height: 100%; }
    .orr .dgw { position: relative; }
    .orr .node b { font-family: var(--mono); font-size: 30px; font-weight: 500; }
    .orr .node span { font-family: var(--mono); font-size: 24px; }
    .orr ul { list-style: none; display: flex; flex-direction: column; gap: 14px; padding: 30px 34px; }
    .orr li { font-size: 28px; line-height: 1.32; color: var(--ink-2); padding-left: 28px; position: relative; }
    .orr li::before { content: ""; position: absolute; left: 2px; top: .5em; width: 11px; height: 11px; background: var(--gold); transform: rotate(45deg); border-radius: 2px; }
    .orr li code { font-family: var(--mono); color: var(--gold); font-size: .9em; }
  </style>
  <h2 class="t">Overriding: the subclass supplies its <em>own version</em>.</h2>
  <div class="body"><div class="orr"><div class="dgw">${diagram({ w: 960, h: 700,
    nodes: [
      { id: 'u', x: 230, y: 0, w: 500, h: 130, html: '<b>UniversityMember</b><span>"General portal"</span>' },
      { id: 's', x: 0, y: 260, w: 430, h: 130, s: 1, cls: 'gold', html: '<b>Student</b><span>@Override "Student portal"</span>' },
      { id: 'l', x: 530, y: 260, w: 430, h: 130, s: 2, cls: 'gold', html: '<b>Lecturer</b><span>@Override "Lecturer portal"</span>' },
      { id: 'c', x: 0, y: 500, w: 960, h: 170, s: 3, cls: 'ok', html: '<span style="color:var(--ink-2)">new Student().accessPortal(); &nbsp; new Lecturer().accessPortal();</span><b style="color:var(--out);font-size:30px">Student portal &nbsp;·&nbsp; Lecturer portal</b>' }],
    edges: [{ a: 'u', b: 's', s: 1 }, { a: 'u', b: 'l', s: 2 }] })}</div>
    <ul class="panel" data-s="4" data-fx="right">
      <li>Same name and parameter list as the inherited method</li>
      <li>Use <code>@Override</code> so the compiler checks it</li>
      <li>Cannot reduce access visibility</li>
      <li><code>private</code> and <code>final</code> methods are not overridden</li>
      <li><code>static</code> methods are hidden, constructors never overridden</li>
      <li>Supports runtime polymorphic behavior</li>
    </ul>
  </div></div>`,
};

const superOv = machineSlide({
  ch, id: 'overrideSuper', name: 'Override and reuse with super', src: P.overrideSuper.src,
  title: 'Override, then <em>reuse</em> the original with super.',
  code: P.overrideSuper.code, trace: [
    { n: 'An override can keep the superclass behavior and add to it.' },
    { l: 'OnlineCourse c = new', v: { c: '@c' }, o: { c: { t: 'OnlineCourse', f: {} } } },
    { l: 'c.showDetails()', ask: true, n: 'The object is an OnlineCourse, so its version runs.' },
    { l: 'super.showDetails();', n: 'First, jump up to the superclass version.' },
    { l: '"Course details"', out: 'Course details' },
    { l: '"Delivery: Online"', out: 'Delivery: Online', n: 'Then the specialised part. Mock Q8 and Q18 work the same way.' },
  ],
});

const olov = compare({
  ch, name: 'Overloading vs overriding', src: 'W05 · Overloading vs. Overriding',
  title: 'Overloading is chosen at <em>compile time</em>. Overriding at <em>run time</em>.',
  left: ['Overloading', ['Usually within the same class', 'Same method name', 'Different parameter lists', 'Selected from arguments at compile time', 'No inheritance required']],
  right: ['Overriding', ['Requires inheritance', 'Same method signature', 'Subclass provides a new implementation', 'Relevant to runtime polymorphism', '<code>@Override</code> is recommended']],
});

export default [open, tree, inherit, types, sup, order, fin, override, superOv, olov];
