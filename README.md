# Rich replies

A Claude Code mod that draws the parts of Claude's replies that a Markdown renderer can't, in the
VS Code extension and the desktop app. Everything else stays native Markdown, so text is
selectable and links are clickable. The terminal is left alone.

- **Display math:** `$$ … $$` or `\[ … \]` on their own lines, and ```` ```math ```` fences, typeset
  by MathJax 3 (all standard TeX packages). Inline math is not rendered.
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

`/rich-replies` shows the status; `/rich-replies mode auto|light|dark` sets the drawing colours
(`auto` follows `prefers-color-scheme`). Text in every drawing is checked against what it sits on
(a node or cluster fill, a filled rect, or the page) in each colour mode, and recoloured just enough to reach WCAG AA (4.5:1). `/rich-replies size <px>|auto` matches drawings to your text size
(defaults: 13px in VS Code, 16px in the desktop app).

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
| **Save PNG** | Edge, Chrome or Chromium, headless, with a throwaway profile; then your file manager, to show the file. On Windows, PowerShell finds the Downloads folder and starts Explorer, and `reg query` reads whether Windows is in dark mode. On macOS `defaults read` does that, and `sh` finds Downloads there and on Linux | A PNG in Downloads, or the SVG if no browser is found; a page and the browser profile in the scratchpad |
| **Copy source** | Nothing | The clipboard |

Every command is in `hooks/host.ts`, in plain text. A drawing's markup is never trusted in the browser:
Open strips scripts and non-SVG elements and sets a content security policy that blocks other scripts
and all network loads, and Save renders it as an image. An SVG saved as the fallback is kept as written.

## Develop

A clone is its own marketplace: `claude plugin install rich-replies --marketplace <path to the clone>`,
then `claude plugin marketplace update rich-replies` and `claude plugin update rich-replies@rich-replies`
after a change. `claude plugin validate .` and `claude plugin test .` check it. `tools/vendor/build.sh`
rebuilds the bundled MathJax and Graphviz files.

## Licence

MIT, see `LICENSE`. The bundled MathJax (Apache 2.0), Viz.js (MIT) and Graphviz (Eclipse Public
License 2.0) keep their own licences; `hooks/vendor/NOTICE.md` lists them and where their source is.
