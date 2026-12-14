# Design: Live Machine

Recorded from the shipped build (css/style.css, js/machine.js). Dark is the default; `T` toggles light.

## Stage
- Fixed 1920 x 1080 canvas, scaled uniformly to the window and centred. Slide padding 84 / 112 / 120 px.
- Chrome sits in the bottom 40 px band: source citation (left), chapter progress pills (centre), slide count (right), 4 px gold progress line on the bottom edge.

## Colour tokens
| Token | Dark | Light | Job |
|---|---|---|---|
| --bg | #070b18 | #f4f1ea | stage field |
| --panel / --panel-2 | #0f1831 / #142042 | #ffffff / #f6f2e8 | code sheets, cards, objects |
| --ink / --ink-2 / --mute | #f3efe6 / #c9cede / #8e98b8 | #0f1638 / #2b3358 / #5a6283 | text levels |
| --gold | #e8b84a | #a8740a | active line, emphasis, objects being created |
| --ref | #86adff | #2852c8 | references and reference arrows |
| --out | #74e0b4 | #0b7a52 | console output, correct answers |
| --err | #ff8270 | #c0392b | exceptions, blocked access, wrong answers |

## Type
- Words: Schibsted Grotesk (self-hosted, variable 400 to 900). Titles 62 to 72 px, openers 150 px, body 28 to 40 px.
- Code: JetBrains Mono (self-hosted), ligatures and contextual alternates off so `--`, `++`, `>=` show literally. Code auto-fits its panel up to 34 px.

## Components
- **Execution Stage** (`machineHTML` / `createMachine`): code sheet with a gold spotlight bar that glides to the active line; Stack and Heap columns with SVG reference arrows drawn on change; console that types new lines; one-sentence narration under the code; "Predict the output" pulse before reveals.
- **Diagram** (`diagram()`): absolutely placed nodes with cubic SVG connectors that draw in (`stroke-dashoffset`) per build step. Node variants: gold, ref, ok, err, ghost.
- **Compare**: two-column contrast panels, list items reveal one per step.
- **Arena**: choose (4 option buttons, keys 1 to 4), match (zoom-focus columns, keys 1 to 3), modify (line-level diff with collapse/expand rows and checked modification list).

## Motion
- One ease family: `cubic-bezier(0.2, 0.75, 0.1, 1)` for entrances, `cubic-bezier(0.65, 0, 0.25, 1)` for drawn lines.
- Slides: fade, 28 px rise, 6 px blur release, 0.7 to 0.9 s. Build steps: fade plus 22 px rise.
- `prefers-reduced-motion` collapses all durations.

## Rules
- No emojis, no em dashes, no icon fonts. Every slide cites its source lecture and example.
- Every program output on screen is produced by `node verify/check.mjs` against Java 21.
