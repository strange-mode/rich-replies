# Third-party code in this folder

| Files | Project | Version | Licence |
| --- | --- | --- | --- |
| `mathjax.js`, `mathjax-chunk-*.js` | [MathJax](https://github.com/mathjax/MathJax-src) (`mathjax-full`) | 3.2.1, bundled, with a fallback for pre-ES2015 engines and an eval removed and its main font table split by `tools/vendor/split.mjs` | Apache 2.0, `LICENSE.mathjax` |
| `viz.js` | [Viz.js](https://github.com/mdaines/viz-js) (`@viz-js/viz`), its backend patched by `tools/vendor/extract.mjs` to load the WebAssembly separately and make no network call | 3.32.0 | MIT, `LICENSE.viz` |
| `graphviz.wasm` | [Graphviz](https://graphviz.org), compiled to WebAssembly by Viz.js | 16.1.3 | Eclipse Public License 2.0, `LICENSE.graphviz` |

`graphviz.wasm` is Graphviz in object code form, unmodified from the build Viz.js 3.32.0
publishes. Its source code is available from the Graphviz project at
<https://gitlab.com/graphviz/graphviz> (tag `16.1.3`), and the Viz.js build that compiles it at
<https://github.com/mdaines/viz-js>. Graphviz is distributed under the terms of the Eclipse
Public License 2.0; nothing in this repository's own licence changes those terms for these files.

`tools/vendor/build.sh` rebuilds every file here from those npm releases.
