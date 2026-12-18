import Module from '../node_modules/@viz-js/viz/lib/backend.patched.js'
import Viz from '../node_modules/@viz-js/viz/src/viz.js'

// Graphviz as WebAssembly, from its module compiled by $.wasm.compile.
export async function makeViz(wasmModule) {
  const m = await Module({ wasmModule })
  return new Viz(m)
}
