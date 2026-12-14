const cover = {
  ch: 'intro', name: 'Cover', src: 'W03 · Visual Example: One Design, Many Objects',
  steps: 0,
  html: `<style>
    .cv { position: absolute; inset: 84px 112px 120px; display: grid; grid-template-columns: 1fr 760px; gap: 80px; align-items: center; }
    .cv h1 { font-size: 132px; line-height: 1.02; font-weight: 600; letter-spacing: -0.045em; }
    .cv h1 span { display: block; animation: rise 1.1s var(--ease) both; }
    .cv h1 span:nth-child(2) { animation-delay: .12s; color: var(--gold); }
    .cv .sub { font-size: 40px; color: var(--ink-2); margin-top: 36px; line-height: 1.3; animation: rise 1s .3s var(--ease) both; }
    .cv .who { margin-top: 70px; font-size: 26px; color: var(--mute); line-height: 1.6; animation: rise 1s .45s var(--ease) both; }
    .cv .who b { color: var(--ink-2); font-weight: 500; }
    .bp { position: relative; height: 760px; }
    .bp .cls { position: absolute; left: 160px; top: 0; width: 440px; padding: 26px 30px; border: 2px dashed color-mix(in srgb, var(--gold) 70%, transparent); border-radius: 20px;
      background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px); background-size: 28px 28px; background-color: var(--bg-2);
      animation: rise 1s .5s var(--ease) both; }
    .bp .cls .h { font-family: var(--mono); font-size: 30px; color: var(--gold); margin-bottom: 14px; }
    .bp .cls .r { font-family: var(--mono); font-size: 25px; color: var(--ink-2); line-height: 1.55; }
    .bp .o { position: absolute; top: 470px; width: 340px; padding: 20px 24px; border-radius: 18px; background: var(--panel-2); border: 1.5px solid var(--line-2); box-shadow: var(--shadow); }
    .bp .o .h { font-family: var(--mono); font-size: 26px; color: var(--ref); margin-bottom: 8px; }
    .bp .o .r { font-family: var(--mono); font-size: 23px; color: var(--ink); line-height: 1.6; white-space: nowrap; overflow: hidden; width: 0; animation: type 0.9s steps(18) both; }
    .bp .o1 { left: 0; animation: stamp 0.9s 1.3s var(--ease) both; } .bp .o2 { right: 0; animation: stamp 0.9s 1.7s var(--ease) both; }
    .bp .o1 .r:nth-child(2) { animation-delay: 2.1s } .bp .o1 .r:nth-child(3) { animation-delay: 2.4s } .bp .o1 .r:nth-child(4) { animation-delay: 2.7s }
    .bp .o2 .r:nth-child(2) { animation-delay: 2.5s } .bp .o2 .r:nth-child(3) { animation-delay: 2.8s } .bp .o2 .r:nth-child(4) { animation-delay: 3.1s }
    .bp svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
    .bp svg path { fill: none; stroke: var(--gold); stroke-width: 3; stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw 1s var(--ease-io) forwards; }
    .bp .cap { position: absolute; left: 0; right: 0; bottom: 0; text-align: center; font-size: 26px; color: var(--mute); animation: rise 1s 3.3s var(--ease) both; }
    @keyframes rise { from { opacity: 0; transform: translateY(30px); } }
    @keyframes stamp { from { opacity: 0; transform: translateY(-120px) scale(.7); } }
    @keyframes type { to { width: 100%; } }
  </style>
  <div class="cv">
    <div>
      <h1><span>Object Oriented</span><span>Programming</span></h1>
      <p class="sub">Final class test revision. Java, Weeks 2 to 7, and the full mock exam.</p>
      <p class="who"><b>Dr. Hani Qusa</b> &nbsp;·&nbsp; CAT | NUST &nbsp;·&nbsp; Fall 2026/2027<br>Final class test due Wednesday 16 December 2026</p>
      <p class="who" style="margin-top:34px;color:var(--ink-2)"><kbd>&rarr;</kbd> travel &nbsp; <kbd>M</kbd> map of the whole course &nbsp; <kbd>F</kbd> full screen</p>
    </div>
    <div class="bp">
      <div class="cls"><div class="h">class StudentProfile</div>
        <div class="r">String name;</div><div class="r">int gpa;</div><div class="r">boolean active;</div>
        <div class="r">registerCourse()</div><div class="r">updateGpa()</div></div>
      <svg viewBox="0 0 760 760"><path pathLength="1" d="M300,330 C300,400 170,400 170,470" style="animation-delay:1.1s"/><path pathLength="1" d="M460,330 C460,400 590,400 590,470" style="animation-delay:1.5s"/></svg>
      <div class="o o1"><div class="h">student1</div><div class="r">name = "Ahmad"</div><div class="r">gpa = 80</div><div class="r">active = true</div></div>
      <div class="o o2"><div class="h">student2</div><div class="r">name = "Sara"</div><div class="r">gpa = 70</div><div class="r">active = false</div></div>
      <div class="cap">Same design, different object state.</div>
    </div>
  </div>`,
};

const exam = {
  ch: 'intro', name: 'The final class test', src: 'Endterm Test Instructions · OOP-Mock-Exam',
  html: `<style>
    .ex-bar { display: flex; height: 132px; border-radius: 22px; overflow: hidden; gap: 6px; margin-top: 8px; }
    .ex-bar div { width: 0; transition: width 1.4s var(--ease); display: flex; align-items: center; padding-left: 28px; font-size: 54px; font-weight: 600; color: #0b0f1d; white-space: nowrap; overflow: hidden; }
    .ex-bar.on .a { width: 10%; } .ex-bar.on .b { width: 15%; } .ex-bar.on .c { width: 75%; }
    .ex-bar .a { background: var(--ref); } .ex-bar .b { background: var(--out); } .ex-bar .c { background: var(--gold); transition-delay: .15s; }
    .ex-bar div small { font-size: 26px; font-weight: 500; margin-left: 12px; opacity: .8; }
    .ex-scale { display: flex; justify-content: space-between; font-family: var(--mono); font-size: 22px; color: var(--mute); margin-top: 12px; }
    .ex-cards { display: grid; grid-template-columns: 1fr 1fr 1.25fr; gap: 30px; margin-top: 54px; }
    .ex-card { padding: 30px 34px; border-top: 8px solid; }
    .ex-card h3 { font-size: 40px; font-weight: 600; letter-spacing: -0.02em; }
    .ex-card .m { font-family: var(--mono); font-size: 26px; color: var(--mute); margin-top: 6px; }
    .ex-card p { font-size: 29px; color: var(--ink-2); line-height: 1.35; margin-top: 18px; }
    .ex-dots { display: flex; gap: 10px; margin-top: 22px; flex-wrap: wrap; }
    .ex-dots i { width: 22px; height: 22px; border-radius: 50%; display: block; }
  </style>
  <h2 class="t">75 of the 100 marks come from <em>modifying programs</em>.</h2>
  <p class="lede">20 questions, three formats. Every format asks you to read Java and know exactly what it prints.</p>
  <div class="body">
    <div class="ex-bar" data-s="1" data-fx="fade"><div class="a">10</div><div class="b">15</div><div class="c">75 <small>marks</small></div></div>
    <div class="ex-scale" data-s="1" data-fx="fade"><span>0</span><span>25</span><span>50</span><span>75</span><span>100 marks</span></div>
    <div class="ex-cards">
      <div class="ex-card panel" data-s="2" style="border-top-color:var(--ref)"><h3>MCQ</h3><div class="m">10 questions · 10 marks</div><p>Expected output of a short program. Choose one of four.</p><div class="ex-dots">${'<i style="background:var(--ref)"></i>'.repeat(10)}</div></div>
      <div class="ex-card panel" data-s="3" style="border-top-color:var(--out)"><h3>Matching</h3><div class="m">5 questions · 15 marks</div><p>Three short programs, three outputs. Match each one.</p><div class="ex-dots">${'<i style="background:var(--out)"></i>'.repeat(5)}</div></div>
      <div class="ex-card panel" data-s="4" style="border-top-color:var(--gold)"><h3>Short answer</h3><div class="m">5 questions · 75 marks</div><p>A mini program, 4 to 5 modifications, and the expected output it must produce.</p><div class="ex-dots">${'<i style="background:var(--gold)"></i>'.repeat(5)}</div></div>
    </div>
  </div>`,
};

const stations = [
  ['W02', 'Programming concepts', 'variables · operators · loops · arrays'],
  ['W03', 'Classes, objects, methods I', 'new · dot · access · this'],
  ['W04', 'Classes, objects, methods II', 'constructors · overloading · static'],
  ['W05', 'Inheritance', 'extends · super · final · overriding'],
  ['W06', 'Packages and interfaces', 'import · implements · default'],
  ['W07', 'Exceptions and threads', 'try · catch · finally · Thread'],
  ['Arena', 'Mock exam', 'Q1 to Q20, every format'],
];
const map = {
  ch: 'intro', name: 'Route through the course', src: 'Course lectures W02 to W07 · OOP-Mock-Exam',
  html: `<style>
    .rt { position: relative; height: 560px; margin-top: 40px; }
    .rt svg { position: absolute; left: 0; top: 0; width: 1696px; height: 120px; overflow: visible; }
    .rt svg path { fill: none; stroke: var(--gold); stroke-width: 4; }
    .rt .st { position: absolute; top: 34px; width: 230px; }
    .rt .st .dot { width: 44px; height: 44px; border-radius: 50%; border: 4px solid var(--gold); background: var(--bg); margin-left: 0; }
    .rt .st.arena .dot { background: var(--gold); }
    .rt .st h4 { font-family: var(--mono); font-size: 30px; color: var(--gold); margin-top: 28px; font-weight: 600; }
    .rt .st p { font-size: 30px; line-height: 1.22; margin-top: 10px; font-weight: 500; letter-spacing: -0.01em; }
    .rt .st small { display: block; font-size: 22px; color: var(--mute); margin-top: 14px; line-height: 1.45; }
  </style>
  <h2 class="t">Six lectures, one route, then the arena.</h2>
  <p class="lede">Each week builds on the last: values, then objects, then families of objects, then contracts, then failures and threads.</p>
  <div class="body"><div class="rt">
    <svg viewBox="0 0 1696 120"><path d="M22,56 L1500,56" pathLength="1" data-s="1"/></svg>
    ${stations.map((s, i) => `<div class="st ${i === 6 ? 'arena' : ''}" data-s="1" style="left:${i * 246}px;transition-delay:${0.15 + i * 0.12}s"><div class="dot"></div><h4>${s[0]}</h4><p>${s[1]}</p><small>${s[2]}</small></div>`).join('')}
  </div></div>`,
};

export default [cover, exam, map];
