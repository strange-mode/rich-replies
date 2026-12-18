# Rich replies

A Claude Code mod that draws the parts of Claude's replies that a Markdown renderer can't, in the
VS Code extension and the desktop app. Everything else stays native Markdown, so text is
selectable and links are clickable. The terminal is left alone.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/schema-dark.png">
  <img src="docs/images/schema-light.png" width="720" alt="A database schema with five tables, keys and crow's-foot relations">
</picture>

```
/plugin install rich-replies --marketplace strange-mode/rich-replies
```

## What it draws

Ask for what you want ("show me the schema", "plot that function") or let Claude decide. These
pictures come from the mod's own renderer, as **Save PNG** writes them.

### UML class diagrams

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/uml-dark.png">
  <img src="docs/images/uml-light.png" width="400" alt="A UML class diagram with an interface, an abstract class and four other classes">
</picture>

### Sequence diagrams

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/sequence-dark.png">
  <img src="docs/images/sequence-light.png" width="500" alt="A numbered sequence diagram with activations and an alt block">
</picture>

### Flowcharts and architecture

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/architecture-dark.png">
  <img src="docs/images/architecture-light.png" width="680" alt="An architecture diagram: a gateway, two services, their databases and a queue">
</picture>

### Charts

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/chart-dark.png">
  <img src="docs/images/chart-light.png" width="480" alt="Grouped columns with a target line over them">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/heatmap-dark.png">
  <img src="docs/images/heatmap-light.png" width="540" alt="A heatmap of deploys by day and hour">
</picture>

### Function plots

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/plot-dark.png">
  <img src="docs/images/plot-light.png" width="540" alt="A damped oscillation and its envelope">
</picture>

### Math

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/math-dark.png">
  <img src="docs/images/math-light.png" width="290" alt="A Fourier transform, the Ampère-Maxwell law and the Euler product">
</picture>

## Formats

- **Display math:** `$$ … $$` or `\[ … \]` on their own lines, and ```` ```math ```` fences, typeset
  by MathJax 3 (AMS, mhchem, physics and the other standard packages). Inline math is not rendered.
- **Diagrams:** ```` ```dot ```` fences, laid out by Graphviz (WebAssembly).
- **Software diagrams:** ```` ```mermaid ```` fences in Mermaid syntax, with no Mermaid inside: flowcharts (architecture, network), class diagrams (UML), ER diagrams (database schemas, crow's feet) and state diagrams are translated to Graphviz; sequence diagrams have their own SVG renderer; a Mermaid pie or xychart (bars, lines or both) becomes a chart. Other Mermaid types fall back to code with a note.
- **Data charts:** ```` ```chart ```` fences holding a small JSON spec: column, bar, stacked, line, area,
  scatter, pie, donut, histogram, box plot, heatmap (diverging around 0) and sparkline, plus a line
  series over columns. Nice ticks, legends, value labels, and an optional fixed value range.
- **Function plots:** ```` ```plot ```` fences with one expression per line (`y = x^2`, `n*log2(n)`)
  and an optional range (`x: 0..2pi`). A small parser reads the maths, so nothing is evaluated as
  code. Poles break the line, and runaway values are trimmed from the range.
- **Other drawings:** ```` ```svg ```` fences, drawn as written, with theme classes for colours.

A system-prompt section tells Claude these formats exist, only where a non-terminal surface is attached.
Drawing needs no external tools: MathJax and Graphviz are bundled in `hooks/vendor/`.

Hover a drawing for three icons: **Open** (a zoomable view in your browser), **Save PNG** (a 2× PNG in Downloads, drawn by headless Edge or Chrome; the SVG where neither is installed) and **Copy source** (its fence, ready to paste and edit).

Text in every drawing is checked against what it sits on (a node or cluster fill, a filled rect, or
the page) in each colour mode, and recoloured just enough to reach WCAG AA (4.5:1).

## The `/rich-replies` command

| Command | What it does |
| --- | --- |
| `/rich-replies` or `/rich-replies status` | Shows the colour mode, the text size, where drawings appear and the formats |
| `/rich-replies mode auto` | Drawing colours follow your system's light or dark setting (the default) |
| `/rich-replies mode light` | Always uses light-theme colours |
| `/rich-replies mode dark` | Always uses dark-theme colours |
| `/rich-replies size <px>` | Matches drawings to your reply text size, from 9 to 32, such as `/rich-replies size 18` |
| `/rich-replies size auto` | Goes back to the default size: 13px in VS Code, 16px in the desktop app |

Settings apply at once, to drawings already in the conversation too, and are kept for later sessions.
If drawings are hard to read because Claude's theme differs from your system's, set `mode` to match Claude.

## Install

In any Claude Code session (terminal, desktop app or VS Code):

```
/plugin install rich-replies --marketplace strange-mode/rich-replies
```

or from a shell: `claude plugin install rich-replies --marketplace strange-mode/rich-replies`.
It installs at user scope and loads in every session. Restart Claude after installing or updating.

## What it runs and writes

The mod makes no network requests of its own and collects nothing. Drawing happens inside Claude Code.
It starts other programs and writes files only when you press one of a drawing's icons:

| Icon | Runs | Writes |
| --- | --- | --- |
| **Open** | Your default browser (through `explorer.exe`, `open`, `wslview` or `xdg-open`) | An HTML page in the session's scratchpad folder |
| **Save PNG** | Edge, Chrome or Chromium, headless, twice, with throwaway profiles (the PNG is kept once two shots match); then your file manager, to show the file. On Windows, PowerShell finds the Downloads folder and starts Explorer, and `reg query` reads whether Windows is in dark mode. On macOS `defaults read` does that, and `sh` finds Downloads there and on Linux | A PNG in Downloads, or the SVG if no browser is found; a page, a check PNG and the browser profiles in the scratchpad |
| **Copy source** | Nothing | The clipboard |

Every command is written out in `hooks/host.ts`, and everything the mod asks of Claude Code (running a
program, writing a file, keeping a setting) is called from `hooks/register.tsx`. To decide whether to
draw a PNG it checks that a browser and then the PNG exist; it reads no other files. It also adds one
section to Claude's system prompt, describing the formats, and answers its own `/rich-replies` command.
A drawing's markup is never trusted in the browser:
Open strips scripts and non-SVG elements and sets a content security policy that blocks other scripts
and all network loads, and Save renders it as an image. An SVG saved as the fallback is kept as written.

## Develop

A clone is its own marketplace: `claude plugin install rich-replies --marketplace <path to the clone>`,
then `claude plugin marketplace update rich-replies` and `claude plugin update rich-replies@rich-replies`
after a change. `claude plugin validate .` and `claude plugin test .` check it. `tools/vendor/build.sh <folder>`
rebuilds the bundled MathJax and Graphviz files into a folder, as readable source.

## Licence

MIT, see `LICENSE`. The bundled MathJax (Apache 2.0), Viz.js (MIT) and Graphviz (Eclipse Public
License 2.0) keep their own licences; `hooks/vendor/NOTICE.md` lists them and where their source is.
