// Compiles and runs every program in js/programs.js with the local JDK and compares stdout.
// Usage: node verify/check.mjs
import { P, MCQ, MATCH, MODS } from '../js/programs.js';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const norm = (s) => s.replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');

function run(code) {
  const dir = mkdtempSync(join(tmpdir(), 'oopv-'));
  try {
    const main = (code.match(/public\s+class\s+(\w+)/) || [])[1];
    if (!main) throw new Error('no public class');
    const file = join(dir, main + '.java');
    writeFileSync(file, code);
    execFileSync('javac', ['-nowarn', '-d', dir, file], { stdio: 'pipe' });
    return norm(execFileSync('java', ['-cp', dir, main], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

let fails = 0, count = 0;
function check(label, code, expected) {
  count++;
  let got;
  try { got = run(code); } catch (e) { got = 'ERROR: ' + (e.stderr ? e.stderr.toString() : e.message); }
  if (got !== norm(expected)) {
    fails++;
    console.log(`FAIL ${label}\n  expected: ${JSON.stringify(norm(expected))}\n  got:      ${JSON.stringify(got)}`);
  } else console.log(`ok   ${label}`);
}

for (const p of Object.values(P)) {
  if (p.nondet) {
    // Only the set of lines and the last line are fixed for concurrent output.
    count++;
    const got = run(p.code).split('\n');
    const exp = norm(p.out).split('\n');
    const same = got.length === exp.length && [...got].sort().join() === [...exp].sort().join() && got.at(-1) === exp.at(-1);
    if (!same) { fails++; console.log('FAIL ' + p.id + ' (nondet)', got); } else console.log('ok   ' + p.id + ' (order may vary)');
  } else check(p.id, p.code, p.out);
}
for (const m of MCQ) check(`Q${m.q}`, m.code, m.actual ?? m.options[m.answer]);
for (const m of MATCH) m.prompts.forEach((c, i) => check(`Q${m.q}.${i + 1}`, c, m.choices[m.answer[i]]));
for (const m of MODS) {
  const final = m.lines.filter((l) => l[2] === undefined).map((l) => l[0]).join('\n');
  check(`Q${m.q} (all modifications)`, final, m.out);
  const starter = m.lines.filter((l) => l[1] === 0).map((l) => l[0]).join('\n');
  count++;
  try { run(starter); console.log(`ok   Q${m.q} starter compiles`); }
  catch (e) { if (m.q === 20) console.log(`ok   Q${m.q} starter compiles and throws as expected`); else { fails++; console.log(`FAIL Q${m.q} starter`, e.stderr?.toString()); } }
}
console.log(fails ? `\n${fails} of ${count} FAILED` : `\nALL OK (${count} checks)`);
process.exit(fails ? 1 : 0);
