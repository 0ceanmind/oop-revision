# PROJECT DNA: "Live Machine" OOP Revision

## Sources (the only allowed content)
- W02 Programming Concepts, W03 Classes Objects Methods I, W04 Classes Objects Methods II,
  W05 Inheritance, W06 Packages and Interfaces, W07 Exception Handling and Multithreading
  (Dr. Hani Qusa, CAT | NUST, Fall 2026/2027)
- OOP-Mock-Exam.pdf and Endterm Test Intructions.txt
- Every slide carries a small source tag (for example `W04 · Example 9`). Nothing from outside these files.
- Every code output shown is compiled and run with Java 21 before it is published.

## 1. The default we are rejecting
A typical build: a reveal.js deck, purple gradient, glass cards, bullet lists copied from the
lectures, code blocks with static output, a quiz at the end. Text heavy, nothing moves with meaning.

## 2. Concepts explored
| # | Concept | Idea | Orig | Value | Diff | Feas | Usab | Score |
|---|---------|------|------|-------|------|------|------|-------|
| A | Execution Stage | Every idea is a small program you step through; a spotlight walks the code, objects appear in a live memory view, output types into a console | 8 | 10 | 8 | 8 | 9 | 43 |
| B | Blueprint Atelier | Classes as architectural drawings, objects as built rooms, inheritance as floors | 7 | 6 | 7 | 7 | 7 | 34 |
| C | Output Oracle | Game show: the room predicts output, then the reveal | 6 | 9 | 6 | 9 | 8 | 38 |
| D | Course Metro | Subway map of weeks, each station unfolds | 6 | 6 | 6 | 8 | 7 | 33 |
| E | Product Scroll | Apple product page scrollytelling | 5 | 6 | 5 | 8 | 6 | 30 |

Critique of A: step-through alone can feel like a debugger, slow for a live audience.
Fix: borrow C's "Predict, then reveal" beat, and keep each machine to 3 to 6 steps.

**v1 chosen: A + C, "Live Machine".** Rejected by the user on 14 Dec 2026 as static, boxy and idle, with overlaps.

**v2 chosen (user picked from three live prototypes): "The OOP Atlas".** The whole course is one star map.
Every slide is a place on it; the camera flies between places, dipping out to show where you are, then diving in.
Weeks are glowing worlds with their topics in orbit. Press M for the map; click any slide to fly there.
The Live Machine survives inside the atlas as the way code is shown, plus a hands-on "Your turn" lab in W03.

## 3. Cross-domain inspiration
- Theatre lighting: a single spotlight on the active line of code; everything else dims.
- Sports instant replay: every machine can be replayed backwards with the left arrow.
- Museum exhibit labels: a quiet source tag and one sentence, never a paragraph.
- Apple keynote: one idea, huge type, generous black space, motion with purpose.

## 4. Product philosophy
Show the program thinking. The exam asks "what is the output?", so every concept is taught as
code that runs in front of the room, with memory and output visible.

## 5. Target user
A presenter in front of judges and classmates on a large screen; viewers 5 to 15 metres away;
everyone preparing for the 16/12 final class test (MCQ output, matching, program modification).

## 6. Signature features
1. **Execution Stage**: code panel with spotlight line, memory panel (references and objects,
   arrows drawn live), console panel that types output.
2. **Predict beat**: before output appears the screen pauses with "Predict the output".
3. **Exam Arena**: all 20 mock questions in their real formats (choose, match, modify) with
   verified answers and animated modification diffs.
4. **Source tags** on every screen for academic traceability.
5. **Overview grid** (key O) and chapter jump for live Q&A.

## 7. Interaction principles
- Right arrow, Space, or click = next build step; Left = previous (replay).
- Every transition eases (cubic-bezier(.2,.7,.1,1)), 400 to 900 ms, never bouncy.
- Nothing moves unless it explains something. Respect prefers-reduced-motion.

## 8. Visual language
- Fixed 1920 x 1080 stage scaled to any screen, so the projector looks exactly like the laptop.
- Deep ink navy background, warm gold accent (from the National University course identity),
  white text. Semantic colours: soft blue = reference, gold = object/active, green = output, red = error.
- Type: Schibsted Grotesk for words, JetBrains Mono (ligatures off) for code. Display 62 to 150 px, body 28 to 40 px, code auto-fitted up to 34 px (at 1080p).
- No emojis, no em dashes, no icon fonts. Shapes are drawn in SVG/CSS.

## 9. Architecture
- Static site: index.html, css, js, no build step. Deployed on GitHub Pages.
- Slides are data driven; each machine is a small step function.
- Java sources for every example live in /verify and are run before publish.

## 10. Patterns to avoid
Bullet walls, glassmorphism, purple gradients, gratuitous particles, decorative icons,
English text that paraphrases beyond the lecture, any fact not in the sources.
