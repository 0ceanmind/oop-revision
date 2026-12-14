# Design: The OOP Atlas

Recorded from the shipped build (css/style.css, js/engine.js, js/machine.js). Dark only.

## World
- One world, about 45,000 x 24,000 units. Every slide is a 1920 x 1080 frame placed in it: each week is a cluster of
  frames (4 columns, snake order) under a glowing world with a giant label. Clusters follow a two-row route.
- Camera: `{x, y, s}`. Moving to the next slide pans with a gentle zoom dip (1.25 s); moving between weeks dips out
  to show the map, then dives in (2.4 s). `M` flies to the whole map; any frame thumbnail is clickable.
- Far frames render as ghost cards (week tag + slide name); only the visited frame mounts its live content.
- Sky: a canvas of 520 parallax stars that drift with the camera and twinkle. Routes between worlds flow.

## Colour tokens
| Token | Value | Job |
|---|---|---|
| --bg | #03050d | space |
| --panel / --panel-2 | rgba(12,21,48,.82) / rgba(20,34,74,.9) | code sheets, cards, objects (stars show through) |
| --ink / --ink-2 / --mute | #eef3ff / #c3cde8 / #8291ba | text levels |
| --gold | #f2c14e | worlds, active line, emphasis |
| --ref | #79e3ff | references, threads, routes |
| --out | #7ef0b8 | console output, correct answers |
| --err | #ff7d6e | exceptions, blocked access, wrong answers |

## Type
- Schibsted Grotesk (self-hosted variable) for words; JetBrains Mono (ligatures off) for code, auto-fitted up to 34 px.

## Signature components
- **Week world**: planet with a breathing halo, topics orbiting on a tilted ring in pseudo-3D (front chips larger, brighter).
- **Execution Stage**: code with a breathing gold spotlight, stack and heap with flowing reference threads, typing console.
- **Your turn lab** (W03): run line by line, drag numbers, spawn an object, set `section2 = null` to show garbage
  collection eligibility and a NullPointerException, drag objects around.
- **Arena**: choose (keys 1 to 4), match (zoom-focus), modify (live line diff).

## Motion
- GSAP 3.15 (self-hosted, lag smoothing off so motion finishes on time on slow machines).
- Titles split into words that rise out of a blur on arrival; build steps release a blur as they appear.

## Quality gates
- `node verify/check.mjs`: every program output on screen equals Java 21 output.
- `verify/overlap.js`: walks every slide's final state and reports text overlapping text, spilling out of its card,
  or leaving the frame.
