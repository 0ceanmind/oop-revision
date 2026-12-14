# OOP Live Machine Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox syntax.

**Goal:** A keyboard-driven, large-screen revision presentation for the OOP final class test, deployed on GitHub Pages.

**Architecture:** Static site, no build. A deck engine scales a fixed 1920x1080 stage, walks slides and build steps
(`data-step` reveals plus per-slide `onStep` hooks). A reusable Execution Stage ("machine") renders full-state
traces (code spotlight, stack/heap memory with SVG arrows, console). All programs live in one ES module so a Node
script can compile and run each with Java 21 and diff the output against what the slides show.

**Tech Stack:** HTML, CSS, vanilla ES modules, SVG, Web Animations; Node + javac for verification; gh + GitHub Pages.

**Spec:** PROJECT_DNA.md

## Global Constraints
- Content only from W02 to W07 PDFs, OOP-Mock-Exam.pdf, Endterm Test Intructions.txt. Source tag on every slide.
- No emojis, no em dashes, no icon fonts or native icons as logo.
- Body text >= 34px, code >= 28px at 1920x1080. Dark default, T toggles light.
- Every displayed program output equals real Java 21 output (except explicitly non-deterministic thread demo).

## Review Focus
- Window resize / projector resolution change: stage must stay 16:9 and centred.
- Pressing Left after a machine ran: state must replay backwards exactly, no orphan arrows.
- Rapid key presses: animations must not stack or desync step counters.
- Light theme: every colour token must keep contrast.
- Offline fonts fail: fallback stack must keep code monospaced.

---

### Task 1: Program bank + verifier
**Files:** Create `js/programs.js`, `verify/check.mjs`
- [ ] Export `PROGRAMS: Record<id, {src, code, out, nondet?, noMain?}>`.
- [ ] `node verify/check.mjs` writes each to a temp dir, javac + java, compares stdout. Expected: `ALL OK`.

### Task 2: Deck engine + stage + theme
**Files:** `index.html`, `css/style.css`, `js/engine.js`
- [ ] Scale-to-fit stage, slide registry, steps, keys (arrows, space, O overview, T theme, F fullscreen, Home/End), hash routing, progress bar, chapter label, source tag.

### Task 3: Execution Stage
**Files:** `js/machine.js`
- [ ] `createMachine(el, {code, trace, layout})` returns `{steps, go(i)}`; keyed render of vars/objects/fields, SVG arrows, typed console.

### Task 4: Chapter slides W02 to W07
**Files:** `js/slides/*.js`
- [ ] One module per week, each exporting an array of slide defs `{id, chapter, src, html, steps, onStep?}`.

### Task 5: Exam Arena
**Files:** `js/slides/arena.js`
- [ ] MCQ Q1 to Q10 choose and reveal, matching Q11 to Q15 with connector lines, modification Q16 to Q20 with diff steps and expected output.

### Task 6: Verify in browser, deploy
- [ ] Walk every slide at 1920x1080 and 1366x768, both themes. Run verifier. Push to GitHub, enable Pages, confirm live URL returns 200.
