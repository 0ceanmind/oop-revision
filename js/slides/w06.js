import { P } from '../programs.js';
import { machineSlide } from '../machine.js';
import { diagram } from '../util.js';
import { opener, compare, facts } from './common.js';

const ch = 'w06';

const open = opener({ ch, wk: 'Week 06', title: 'Packages and interfaces', src: 'W06 · Topic Roadmap',
  keys: ['package', 'import', 'fully qualified names', 'interface', 'implements', 'default and static methods', 'class vs interface'] });

const pkg = {
  ch, name: 'Packages organise classes', src: 'W06 · Organizing a University Application · Package Declaration',
  html: `<style>
    .pk { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 50px; height: 100%; }
    .pk .root { padding: 30px 34px; position: relative; }
    .pk .root > .h { font-family: var(--mono); font-size: 36px; color: var(--gold); }
    .pk .subs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; margin-top: 26px; }
    .pk .sub { border: 2px solid var(--line-2); border-radius: 18px; padding: 20px 22px; min-height: 230px; }
    .pk .sub .h { font-family: var(--mono); font-size: 30px; color: var(--ref); }
    .pk .sub div { font-family: var(--mono); font-size: 25px; color: var(--ink-2); margin-top: 12px; }
    .pk .sub.hl { border-color: var(--gold); background: var(--gold-soft); }
    .pk .map { display: flex; flex-direction: column; gap: 22px; }
    .pk .map .m { padding: 24px 28px; font-family: var(--mono); font-size: 30px; }
    .pk .map .m small { display: block; font-family: var(--sans); font-size: 24px; color: var(--mute); margin-bottom: 8px; }
    .pk .map .arrow { text-align: center; font-size: 26px; color: var(--mute); }
    .pk ul { list-style: none; font-size: 27px; color: var(--ink-2); line-height: 1.5; padding: 22px 28px; }
  </style>
  <h2 class="t">A package is a <em>namespace</em> for related classes.</h2>
  <div class="body"><div class="pk">
    <div class="root panel"><div class="h">university</div>
      <div class="subs">
        <div class="sub s1" data-s="1"><div class="h">students</div><div>Student</div><div>StudentAccount</div></div>
        <div class="sub" data-s="1" style="transition-delay:.1s"><div class="h">courses</div><div>Course</div><div>CourseSection</div></div>
        <div class="sub" data-s="1" style="transition-delay:.2s"><div class="h">services</div><div>Registration</div><div>Payment</div></div>
      </div>
      <p class="small" data-s="2" style="margin-top:26px">Organisation, fewer naming conflicts, package-level access control, easier maintenance, reuse.</p>
    </div>
    <div class="map">
      <div class="m panel" data-s="3" data-fx="right"><small>first statement of the source file</small><span class="tk-kw">package</span> university.students;</div>
      <div class="arrow" data-s="4">stored under the matching directory</div>
      <div class="m panel" data-s="4" data-fx="right"><small>directory structure</small>university/students/Student.java</div>
      <ul class="panel" data-s="5"><li>Lowercase names, no spaces or hyphens</li><li>One package declaration per file</li><li>No declaration: the unnamed package</li></ul>
    </div>
  </div></div>`,
  step(i, el) { el.querySelector('.s1').classList.toggle('hl', i >= 3); },
};

const imp = {
  ch, name: 'import and fully qualified names', src: 'W06 · Using import · Example 3',
  html: `<style>
    .im { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
    .im .p { padding: 30px 34px; }
    .im .p h3 { font-size: 36px; font-weight: 600; margin-bottom: 18px; }
    .im .p pre { font-family: var(--mono); font-size: 27px; line-height: 1.55; color: var(--ink-2); white-space: pre; }
    .im .p pre b { color: var(--gold); font-weight: 500; }
    .im .p .o { margin-top: 18px; font-family: var(--mono); font-size: 28px; color: var(--out); }
    .im .chips { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
    .im .chips div { padding: 20px 24px; font-size: 26px; line-height: 1.35; color: var(--ink-2); }
    .im .chips div b { display: block; color: var(--ink); font-size: 28px; margin-bottom: 4px; }
  </style>
  <h2 class="t">import lets you use the <em>simple name</em>.</h2>
  <div class="body"><div class="im">
    <div class="p panel" data-s="1" data-fx="left"><h3>With import</h3><pre><b>import university.students.Student;</b>

Student s = new Student();
System.out.println(s.name);</pre><div class="o">Maha</div></div>
    <div class="p panel" data-s="2" data-fx="right"><h3>Fully qualified, no import</h3><pre><b>java.util.ArrayList</b>&lt;String&gt; courses =
    new <b>java.util.ArrayList</b>&lt;String&gt;();
courses.add("OOP");
courses.add("Web Development");
System.out.println(courses.size());</pre><div class="o">2</div></div>
    <div class="chips">
      <div class="panel" data-s="3"><b>java.lang is automatic</b>String and System need no import.</div>
      <div class="panel" data-s="3" style="transition-delay:.08s"><b>Same package</b>No import needed.</div>
      <div class="panel" data-s="3" style="transition-delay:.16s"><b>Nothing is copied</b>The compiler only resolves names.</div>
      <div class="panel" data-s="3" style="transition-delay:.24s"><b>.* is not recursive</b>Subpackages are not included.</div>
    </div>
  </div></div>`,
};

const contract = {
  ch, name: 'Interface as a contract', src: 'W06 · Interface as a Common Contract · What Is an Interface?',
  html: `<style>.ct .node b { font-size: 36px; } .ct .node span { font-family: var(--mono); }</style>
  <h2 class="t">An interface is a <em>promise</em> of behavior.</h2>
  <div class="body ct">${diagram({
    w: 1696, h: 560,
    nodes: [
      { id: 'p', x: 548, y: 0, w: 600, h: 150, cls: 'gold', html: '<b>interface Payable</b><span>pay(double amount)</span>' },
      { id: 'a', x: 0, y: 340, w: 460, h: 140, s: 1, html: '<b>StudentAccount</b><span style="font-family:var(--sans)">pays tuition</span>' },
      { id: 'b', x: 618, y: 340, w: 460, h: 140, s: 2, html: '<b>LibraryAccount</b><span style="font-family:var(--sans)">pays fines</span>' },
      { id: 'c', x: 1236, y: 340, w: 460, h: 140, s: 3, html: '<b>EventAccount</b><span style="font-family:var(--sans)">pays fees</span>' },
    ],
    edges: [
      { a: 'p', b: 'a', s: 1, cls: 'gold', label: 'implements' },
      { a: 'p', b: 'b', s: 2, cls: 'gold', label: 'implements', lx: 0 },
      { a: 'p', b: 'c', s: 3, cls: 'gold', label: 'implements' },
    ],
  })}
  <p class="lede" data-s="4" style="position:absolute;bottom:0;left:0;margin:0">Different classes promise the same behavior without sharing a superclass implementation.</p></div>`,
};

const feat = facts({
  ch, name: 'Interface features', src: 'W06 · Core Interface Features',
  title: 'Six rules of an interface.', cols: 3,
  items: [
    ['1', '<b>Methods are public.</b> Abstract instance methods have no body.'],
    ['2', '<b>Fields are constants:</b> implicitly <code>public static final</code>.'],
    ['3', '<b>default methods</b> carry an implementation.'],
    ['4', '<b>static methods</b> belong to the interface, called by its name.'],
    ['5', '<b>private methods</b> (modern Java) support reuse inside it.'],
    ['6', '<b>Cannot be instantiated</b> directly. A class implements it.'],
  ],
});

const ref = machineSlide({
  ch, id: 'ifaceRef', name: 'An interface reference', src: P.ifaceRef.src,
  title: 'An interface type can <em>refer</em> to an implementing object.',
  code: P.ifaceRef.code, trace: [
    { n: 'The variable type is the interface; the object is a real class.' },
    { l: 'Registrable r = new', v: { 'r (Registrable)': '@o' }, o: { o: { t: 'CourseRegistration', f: {} } } },
    { l: 'r.register()', ask: true, n: 'The call runs the class’s implementation.' },
    { l: '"Course registered"', out: 'Course registered' },
    { l: '"Pass Mark: "', out: 'Pass Mark: 50', n: '<code>PASS_MARK</code> is a constant. Mock Q9 and Q14 test this.' },
  ],
});

const def = machineSlide({
  ch, id: 'ifaceDefault', name: 'default and static interface methods', src: P.ifaceDefault.src,
  title: 'default methods are inherited. static methods use the <em>interface name</em>.',
  code: P.ifaceDefault.code, trace: [
    { n: 'Student only implements <code>login()</code>, the required abstract method.' },
    { l: 'Student s = new Student()', v: { s: '@s' }, o: { s: { t: 'Student', f: {} } } },
    { l: 's.login()', out: 'Student login' },
    { l: 's.showUniversity()', ask: true, n: 'Student never wrote this method.' },
    { l: 's.showUniversity()', out: 'National University', n: 'The default method provides reusable behavior.' },
    { l: 'UniversityUser.isPass(72)', out: 'true', n: 'A static interface method is called with the interface name: <code>UniversityUser.isPass(72)</code>.' },
  ],
});

const ext = {
  ch, name: 'Interfaces extend interfaces', src: P.ifaceExtends.src + ' · Implementing an Interface',
  html: `<style>.ix .node b { font-family: var(--mono); font-size: 30px; font-weight: 500; } .ix .node span { font-family: var(--mono); font-size: 24px; }</style>
  <h2 class="t">An interface can extend <em>more than one</em> interface.</h2>
  <div class="body ix">${diagram({
    w: 1696, h: 640,
    nodes: [
      { id: 'a', x: 0, y: 0, w: 420, h: 120, html: '<b>Printable</b><span>void print()</span>' },
      { id: 'b', x: 520, y: 0, w: 420, h: 120, html: '<b>Downloadable</b><span>void download()</span>' },
      { id: 'r', x: 240, y: 250, w: 460, h: 110, s: 1, cls: 'gold', html: '<b>ReportService</b><span>extends both</span>' },
      { id: 'g', x: 240, y: 480, w: 460, h: 120, s: 2, cls: 'ok', html: '<b>GradeReport</b><span>implements print() and download()</span>' },
      { id: 'o', x: 1100, y: 250, w: 596, h: 350, s: 3, cls: 'ghost', html: '<span style="color:var(--ink-2);font-size:28px">r.print(); r.download();</span><b style="color:var(--out);font-size:32px;line-height:1.6">Report printed<br>Report downloaded</b><span style="font-family:var(--sans);font-size:26px;margin-top:10px">A class extends one class, but can implement many interfaces.</span>' },
    ],
    edges: [
      { a: 'a', b: 'r', s: 1, cls: 'gold' }, { a: 'b', b: 'r', s: 1, cls: 'gold' },
      { a: 'r', b: 'g', s: 2, cls: 'gold', label: 'implements' },
    ],
  })}</div>`,
};

const cvi = compare({
  ch, name: 'Class vs interface', src: 'W06 · Classes vs. Interfaces',
  title: 'A class is state plus behavior. An interface is a <em>contract</em>.',
  left: ['Class', ['Can be instantiated if concrete', 'Can have instance fields', 'Can have constructors', 'Can contain implemented methods', 'Directly extends only one class']],
  right: ['Interface', ['Cannot be instantiated directly', 'Fields are <code>public static final</code>', 'Has no constructors', 'abstract, default, static, private methods', 'Can extend multiple interfaces']],
});

export default [open, pkg, imp, contract, feat, ref, def, ext, cvi];
