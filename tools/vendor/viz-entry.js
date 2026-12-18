import Module from '../node_modules/@viz-js/viz/lib/backend.patched.js'
import Viz from '../node_modules/@viz-js/viz/src/viz.js'

// Graphviz as WebAssembly. The compile happens here so this module is the
// one granted a WebAssembly global.
export async function makeViz($) {
  const wasmModule = await $.wasm.compile('./graphviz.wasm')
  const m = await Module({ wasmModule })
  return new Viz(m)
}
