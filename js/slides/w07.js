import { P } from '../programs.js';
import { machineSlide } from '../machine.js';
import { diagram, esc } from '../util.js';
import { opener, compare } from './common.js';

const ch = 'w07';

const open = opener({ ch, wk: 'Week 07', title: 'Exceptions and multithreading', src: 'W07 · Learning outcomes',
  keys: ['try', 'catch', 'finally', 'throw', 'throws', 'checked and unchecked', 'Thread', 'Runnable', 'thread states'] });

const fin = machineSlide({
  ch, id: 'finally', name: 'try, catch, finally', src: P.finally.src + ' · try-catch-finally: execution flow',
  title: 'When an exception is thrown, control <em>jumps</em> to catch.',
  code: P.finally.code, trace: [
    { n: 'Java represents exceptions as objects that can be thrown and caught.' },
    { l: 'try {', n: '<code>try</code> encloses code that may throw an exception.' },
    { l: 'int[] marks', v: { marks: '{75, 88}' } },
    { l: 'marks[3]', ask: true, n: 'Valid indexes are 0 and 1. What happens at index 3?' },
    { l: 'catch (ArrayIndexOutOfBoundsException', o: { ex: { t: 'ArrayIndexOutOfBoundsException', tag: 'exception object', f: {} } }, v: { e: '@ex' }, n: 'An exception object is thrown. The rest of try is skipped; the matching catch runs.' },
    { l: '"Invalid array index"', out: 'Invalid array index' },
    { l: 'finally {', v: { e: '-' }, n: '<code>finally</code> runs whether an exception occurs or not.' },
    { l: '"Finally executed"', out: 'Finally executed' },
    { l: '"After the block"', out: 'After the block', n: 'Handled, so the program continues. Mock Q10 follows this exact flow.' },
  ],
});

const hier = {
  ch, name: 'Exception categories', src: 'W07 · Java exception categories · Common runtime exceptions',
  html: `<style>
    .hy .node b { font-family: var(--mono); font-size: 30px; font-weight: 500; }
    .hy .grp { align-items: flex-start; text-align: left; justify-content: flex-start; padding: 22px 26px; }
    .hy .grp b { font-family: var(--sans); font-size: 30px; font-weight: 600; }
    .hy .grp span { font-size: 24px; }
    .hy .grp .mono { font-family: var(--mono); font-size: 23px; color: var(--ink); line-height: 1.55; }
  </style>
  <h2 class="t">Three categories under one parent: <em>Throwable</em>.</h2>
  <div class="body hy">${diagram({
    w: 1696, h: 690,
    nodes: [
      { id: 't', x: 648, y: 0, w: 400, h: 96, cls: 'gold', html: '<b>Throwable</b>' },
      { id: 'e', x: 300, y: 180, w: 400, h: 96, s: 1, html: '<b>Exception</b>' },
      { id: 'r', x: 1180, y: 180, w: 400, h: 96, s: 4, cls: 'err', html: '<b>Error</b>' },
      { id: 'c', x: 0, y: 380, w: 520, h: 250, s: 2, cls: 'grp ref', html: '<b class="refc">Checked</b><span>The compiler requires handling or declaration.</span><div class="mono">IOException<br>SQLException</div>' },
      { id: 'u', x: 560, y: 380, w: 560, h: 300, s: 3, cls: 'grp gold', html: '<b class="gold">Unchecked</b><span>RuntimeException subclasses</span><div class="mono">ArithmeticException<br>ArrayIndexOutOfBoundsException<br>NullPointerException<br>NumberFormatException<br>IllegalArgumentException</div>' },
      { id: 'x', x: 1180, y: 380, w: 516, h: 250, s: 4, cls: 'grp err', html: '<b class="errc">Errors</b><span>Serious conditions.</span><div class="mono">OutOfMemoryError<br>StackOverflowError</div>' },
    ],
    edges: [
      { a: 't', b: 'e', s: 1 }, { a: 't', b: 'r', s: 4 },
      { a: 'e', b: 'c', s: 2, cls: 'ref' }, { a: 'e', b: 'u', s: 3, cls: 'gold' }, { a: 'r', b: 'x', s: 4, cls: 'err' },
    ],
  })}</div>`,
};

const multi = machineSlide({
  ch, id: 'multiCatch', name: 'Multiple catch blocks', src: P.multiCatch.src,
  title: 'Several catch blocks: only the <em>matching</em> one runs.',
  code: P.multiCatch.code, trace: [
    { n: 'Two different things can fail here: conversion and division.' },
    { l: 'String value = "abc"', v: { value: '"abc"' } },
    { l: 'Integer.parseInt(value)', ask: true, n: 'Can the text "abc" become an int?' },
    { l: 'catch (NumberFormatException', o: { ex: { t: 'NumberFormatException', tag: 'thrown', f: {} } }, v: { e: '@ex' }, n: 'No. A NumberFormatException is thrown; the division line never runs.' },
    { l: '"Not a valid number"', out: 'Not a valid number' },
    { l: null, n: 'The ArithmeticException catch does not match, so it is skipped. Mock Q20 needs both: "abc" and "0".' },
  ],
});

const RT = [
  ['int b = 0; 42 / b', 'ArithmeticException', 'illegal arithmetic: integer division by zero'],
  ['int[] marks = {75, 88}; marks[3]', 'ArrayIndexOutOfBoundsException', 'invalid array index'],
  ['using null where an object is required', 'NullPointerException', 'no object behind the reference'],
  ['Integer.parseInt("abc")', 'NumberFormatException', 'invalid numeric text'],
  ['throw new IllegalArgumentException(...)', 'IllegalArgumentException', 'invalid method argument'],
];
const runtime = {
  ch, name: 'Common runtime exceptions', src: 'W07 · Common runtime exceptions · Examples 1 to 4',
  html: `<style>
    .rt2 { display: flex; flex-direction: column; gap: 18px; }
    .rt2 .r { display: grid; grid-template-columns: 1fr 70px 1fr; align-items: center; padding: 20px 30px; }
    .rt2 .r .c { font-family: var(--mono); font-size: 27px; color: var(--ink-2); }
    .rt2 .r .ar { height: 3px; background: var(--err); position: relative; margin: 0 10px; }
    .rt2 .r .ar::after { content: ""; position: absolute; right: -2px; top: -7px; border: 8px solid transparent; border-left: 12px solid var(--err); border-right: 0; }
    .rt2 .r .x b { font-family: var(--mono); font-size: 29px; color: var(--err); font-weight: 500; display: block; }
    .rt2 .r .x span { font-size: 24px; color: var(--mute); }
  </style>
  <h2 class="t">Five runtime exceptions to <em>recognise on sight</em>.</h2>
  <div class="body"><div class="rt2">${RT.map((r, i) => `<div class="r panel" data-s="${i + 1}" data-fx="left"><div class="c">${esc(r[0])}</div><div class="ar"></div><div class="x"><b>${r[1]}</b><span>${r[2]}</span></div></div>`).join('')}</div></div>`,
};

const tt = compare({
  ch, name: 'throw vs throws', src: 'W07 · throw vs. throws · Examples 4, 5, 6',
  title: '<em>throw</em> raises an exception. <em>throws</em> declares one.',
  lede: 'A method may use both keywords.',
  left: ['<span class="mono gold">throw</span>', ['Used inside executable code', 'Followed by an exception object', '<code>throw new IllegalArgumentException("Not eligible to vote");</code>', 'Output: <span class="outc mono">Not eligible to vote</span>']],
  right: ['<span class="mono refc">throws</span>', ['Appears in a method declaration', 'Lists exception types; it does not throw by itself', '<code>static void loadFile() throws IOException</code>', 'Declaring an unchecked exception is optional']],
});

const proc = {
  ch, name: 'Process vs thread', src: 'W07 · Introduction to multithreading · Process vs. thread',
  html: `<style>
    .pt { display: grid; grid-template-columns: 1fr 640px; gap: 50px; height: 100%; }
    .pt .pr { position: relative; padding: 28px 32px; border: 2.5px solid var(--gold); border-radius: 28px; }
    .pt .pr > .h { font-size: 34px; font-weight: 600; } .pt .pr > .h small { font-size: 26px; font-weight: 400; color: var(--mute); margin-left: 12px; }
    .pt .heap { margin-top: 22px; padding: 20px 24px; border-radius: 18px; background: var(--ref-soft); border: 2px solid color-mix(in srgb, var(--ref) 60%, transparent); font-size: 30px; }
    .pt .heap span { color: var(--mute); font-size: 25px; margin-left: 12px; }
    .pt .lanes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; margin-top: 22px; }
    .pt .lane { border: 2px solid var(--line-2); border-radius: 18px; padding: 18px; display: flex; flex-direction: column; gap: 14px; align-items: center; }
    .pt .lane b { font-size: 28px; font-weight: 600; }
    .pt .lane .stk { width: 100%; height: 160px; border-radius: 12px; background: var(--gold-soft); border: 2px dashed color-mix(in srgb, var(--gold) 50%, transparent); display: grid; place-items: center; font-size: 24px; color: var(--ink-2); }
    .pt .lane svg { width: 40px; height: 120px; }
    .pt .lane svg path { fill: none; stroke: var(--gold); stroke-width: 4; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw 1.6s var(--ease-io) forwards; }
    .pt ul { list-style: none; display: flex; flex-direction: column; gap: 20px; }
    .pt li { padding: 22px 26px; font-size: 28px; line-height: 1.35; color: var(--ink-2); }
    .pt li b { color: var(--ink); }
  </style>
  <h2 class="t">Threads share one heap. Each has <em>its own stack</em>.</h2>
  <div class="body"><div class="pt">
    <div class="pr" data-s="1" data-fx="scale"><div class="h">Process<small>own address space</small></div>
      <div class="heap" data-s="2">Heap memory<span>shared by all threads</span></div>
      <div class="lanes">${[1, 2, 3].map((k) => `<div class="lane" data-s="3" style="transition-delay:${k * 0.12}s"><b>Thread ${k}</b><svg viewBox="0 0 40 120"><path pathLength="1" d="M20,0 C40,30 0,60 20,90 S30,110 20,120" style="animation-delay:${0.3 + k * 0.2}s"/></svg><div class="stk">own stack</div></div>`).join('')}</div>
    </div>
    <ul>
      <li class="panel" data-s="1"><b>Process:</b> an independently running program.</li>
      <li class="panel" data-s="3"><b>Thread:</b> an independent execution path within a process.</li>
      <li class="panel" data-s="4"><b>Lower overhead</b> to create and communicate than processes.</li>
      <li class="panel" data-s="5"><b>Shared data</b> makes synchronization and thread safety important.</li>
    </ul>
  </div></div>`,
};

const life = {
  ch, name: 'Thread life cycle', src: 'W07 · Thread life cycle: Java states · key methods', steps: 5,
  html: `<style>
    .lc { position: relative; }
    .lc .node b { font-family: var(--mono); font-size: 32px; font-weight: 600; }
    .lc .node span { font-size: 24px; }
    .lc .node.here { border-color: var(--gold); background: linear-gradient(var(--gold-soft), var(--gold-soft)), var(--panel); }
    .lc .tok { position: absolute; width: 36px; height: 36px; border-radius: 50%; background: var(--gold); box-shadow: 0 0 0 12px var(--gold-soft); transition: left 1s var(--ease), top 1s var(--ease); z-index: 4; }
    .lc .say { position: absolute; left: 0; bottom: -10px; font-size: 30px; color: var(--ink-2); max-width: 1000px; line-height: 1.35; }
    .lc .say code { font-family: var(--mono); color: var(--gold); }
  </style>
  <h2 class="t">A thread moves through <em>named states</em>.</h2>
  <div class="body"><div class="lc">${diagram({
    w: 1696, h: 640,
    nodes: [
      { id: 'n', x: 0, y: 250, w: 330, h: 130, html: '<b>NEW</b><span>created, not started</span>' },
      { id: 'r', x: 520, y: 250, w: 420, h: 130, html: '<b>RUNNABLE</b><span>eligible to run, or running</span>' },
      { id: 'b', x: 520, y: 0, w: 420, h: 120, html: '<b>BLOCKED</b><span>waiting for a monitor lock</span>' },
      { id: 'w', x: 1050, y: 470, w: 520, h: 130, html: '<b>WAITING / TIMED_WAITING</b><span>waiting indefinitely, or for a time</span>' },
      { id: 't', x: 1250, y: 250, w: 446, h: 130, html: '<b>TERMINATED</b><span>run() has completed</span>' },
    ],
    edges: [
      { a: 'n', b: 'r', from: 'r', to: 'l', cls: 'gold', label: 'start()', ly: -30 },
      { a: 'r', b: 'b', from: 't', to: 'b' },
      { a: 'r', b: 'w', from: 'b', to: 'l' },
      { a: 'r', b: 't', from: 'r', to: 'l', cls: 'gold', label: 'run() ends', ly: -30 },
    ],
  })}<div class="tok"></div><div class="say"></div></div></div>`,
  step(i, el) {
    const P2 = { n: [165, 315], r: [730, 315], b: [730, 60], w: [1310, 535], t: [1473, 315] };
    const seq = ['n', 'n', 'r', 'b', 'w', 't'][i];
    const SAY = [
      '<code>new Thread()</code> creates the object only. <code>getState()</code> returns NEW (mock Q15).',
      '<code>start()</code> schedules the thread; calling <code>run()</code> directly does not create a new thread.',
      'RUNNABLE: eligible to execute, or currently executing.',
      'BLOCKED: waiting to acquire an intrinsic monitor lock.',
      '<code>sleep(ms)</code> pauses temporarily; <code>join()</code> waits for another thread to terminate.',
      'TERMINATED: <code>run()</code> has completed.',
    ];
    const tok = el.querySelector('.tok');
    tok.style.left = P2[seq][0] - 18 + 'px'; tok.style.top = P2[seq][1] - 18 + 'px';
    el.querySelectorAll('.node').forEach((n, k) => n.classList.toggle('here', ['n', 'r', 'b', 'w', 't'][k] === seq));
    el.querySelector('.say').innerHTML = SAY[i];
  },
};

const join = {
  ch, name: 'start() and join()', src: P.extendThread.src + ' · Thread life cycle: key methods', steps: 4,
  html: `<style>
    .jn { display: grid; grid-template-columns: 1fr 520px; gap: 46px; }
    .jn .tl { position: relative; height: 520px; }
    .jn .ln { position: absolute; left: 0; right: 0; height: 120px; }
    .jn .ln > b { position: absolute; left: 0; top: 0; font-family: var(--mono); font-size: 30px; color: var(--ink-2); font-weight: 500; }
    .jn .axis { position: absolute; left: 150px; right: 0; top: 60px; height: 3px; background: var(--line-2); }
    .jn .seg { position: absolute; top: 34px; height: 56px; border-radius: 14px; display: flex; align-items: center; padding: 0 18px; font-family: var(--mono); font-size: 24px; white-space: nowrap; overflow: hidden;
      opacity: 0; transform: scaleX(0.6); transform-origin: left; transition: opacity .6s var(--ease), transform .8s var(--ease); }
    .jn .seg.on2 { opacity: 1; transform: none; }
    .jn .seg.a { background: var(--panel-2); border: 2px solid var(--line-2); }
    .jn .seg.g { background: var(--gold-soft); border: 2px solid var(--gold); color: var(--ink); }
    .jn .seg.w { border: 2px dashed var(--mute); color: var(--mute); }
    .jn .seg.o { background: var(--ok-soft); border: 2px solid var(--out); color: var(--out); }
    .jn .con { padding: 24px 30px; font-family: var(--mono); font-size: 32px; color: var(--out); line-height: 1.6; }
    .jn .keys { grid-column: 1 / -1; display: flex; gap: 16px; flex-wrap: wrap; }
    .jn .keys span { font-size: 26px; padding: 12px 22px; border-radius: 999px; border: 1.5px solid var(--line-2); color: var(--ink-2); }
    .jn .keys code { font-family: var(--mono); color: var(--gold); }
  </style>
  <h2 class="t"><em>join()</em> makes main wait for the worker.</h2>
  <div class="body"><div class="jn">
    <div class="tl">
      <div class="ln" style="top:20px"><b>main</b><div class="axis"></div>
        <div class="seg a s1" style="left:150px;width:200px">new ...()</div>
        <div class="seg g s2" style="left:360px;width:120px">start()</div>
        <div class="seg w s3" style="left:490px;width:380px">join(): waiting</div>
        <div class="seg o s4" style="left:880px;width:200px">"Finished"</div></div>
      <div class="ln" style="top:220px"><b>worker</b><div class="axis"></div>
        <div class="seg a s1" style="left:150px;width:200px">NEW</div>
        <div class="seg g s2" style="left:490px;width:380px">run(): Worker 1 to 3</div>
        <div class="seg a s3b" style="left:880px;width:220px">TERMINATED</div></div>
    </div>
    <div class="con panel"><div class="label" style="font-family:var(--sans)">Console output</div><div class="lines2"></div></div>
    <div class="keys" data-s="4"><span><code>start()</code> runs run() in a new thread</span><span>calling <code>run()</code> directly: no new thread</span><span><code>join()</code> waits for termination</span><span><code>getState()</code> returns Thread.State</span></div>
  </div></div>`,
  step(i, el) {
    const on = (sel, v) => el.querySelectorAll(sel).forEach((s) => s.classList.toggle('on2', v));
    on('.s1', i >= 1); on('.s2', i >= 2); on('.s3', i >= 3); on('.s3b', i >= 4); on('.s4', i >= 4);
    const lines = [...(i >= 2 ? ['Worker: 1', 'Worker: 2', 'Worker: 3'] : []), ...(i >= 4 ? ['Finished'] : [])];
    el.querySelector('.lines2').innerHTML = lines.map((l) => `<div>${l}</div>`).join('');
  },
};

function shuffleRun() {
  let a = 1, b = 1; const out = [];
  while (a <= 3 || b <= 3) {
    if (b > 3 || (a <= 3 && Math.random() < 0.5)) out.push('A: ' + a++); else out.push('B: ' + b++);
  }
  return [...out, 'Both finished'];
}
const inter = {
  ch, name: 'Two threads interleave', src: P.twoThreads.src + ' · Multithreading: important cautions', steps: 3,
  html: `<style>
    .il { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 36px; }
    .il .run { padding: 26px 30px; font-family: var(--mono); font-size: 32px; line-height: 1.55; }
    .il .run .label { font-family: var(--sans); margin-bottom: 10px; }
    .il .run div.a { color: var(--gold); } .il .run div.b { color: var(--ref); } .il .run div.f { color: var(--out); }
    .il .run div { animation: popIn .45s var(--ease) both; }
  </style>
  <h2 class="t">Scheduling is not deterministic. <em>Output can interleave.</em></h2>
  <p class="lede">Illustrative orders, shuffled fresh on every reveal: A and B lines can change between runs. "Both finished" is always last, because both <code>join()</code> calls wait.</p>
  <div class="body"><div class="il"><div class="run panel r1"></div><div class="run panel r2"></div><div class="run panel r3"></div></div></div>`,
  step(i, el) {
    [1, 2, 3].forEach((k) => {
      const box = el.querySelector('.r' + k);
      if (k > i) { box.innerHTML = `<div class="label">Run ${k}</div>`; box.style.opacity = 0.3; return; }
      box.style.opacity = 1;
      if (box.dataset.done) return;
      box.dataset.done = 1;
      box.innerHTML = `<div class="label">Run ${k}</div>` + shuffleRun().map((l, j) => `<div class="${l[0] === 'A' ? 'a' : l[0] === 'B' ? 'b' : 'f'}" style="animation-delay:${j * 0.12}s">${l}</div>`).join('');
    });
    el.querySelectorAll('.run').forEach((b, k) => { if (k + 1 > i) delete b.dataset.done; });
  },
};

const tr = compare({
  ch, name: 'Thread vs Runnable', src: 'W07 · Extending Thread vs. implementing Runnable · Examples 7, 8',
  title: 'Two ways to create a thread.',
  left: ['<span class="mono">extends Thread</span>', ['Override <code>run()</code> in a Thread subclass', '<code>CounterThread worker = new CounterThread();</code>', '<code>worker.start(); worker.join();</code>', 'Output: Worker: 1, 2, 3, then Finished']],
  right: ['<span class="mono">implements Runnable</span>', ['Define the task, pass it to a Thread object', '<code>Thread t = new Thread(new PrintTask());</code>', 'Separates task logic from the thread mechanism', 'The class may still extend another class']],
});

export default [open, fin, hier, multi, runtime, tt, proc, life, join, inter, tr];
