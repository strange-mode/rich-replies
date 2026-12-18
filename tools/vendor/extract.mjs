import fs from 'node:fs'
const src = fs.readFileSync('node_modules/@viz-js/viz/lib/backend.js', 'latin1')
const start = src.indexOf("return binaryDecode('") + "return binaryDecode(".length
// find end of the single-quoted literal
let i = start + 1
while (src[i] !== "'") { if (src[i] === '\\') i++; i++ }
const lit = src.slice(start, i + 1)
const str = Function('return ' + Buffer.from(lit, 'latin1').toString('utf8'))()
const o = new Uint8Array(str.length)
for (let k = 0; k < str.length; k++) { const c = str.charCodeAt(k); o[k] = ~c >> 8 & c }
fs.mkdirSync('out', { recursive: true })
fs.writeFileSync('out/graphviz.wasm', o)
let patched = Buffer.from(src, 'latin1').toString('utf8')
patched = patched.replace(lit === undefined ? '' : Buffer.from(lit, 'latin1').toString('utf8'), "''")
const before = patched.length
patched = patched.replace('var instance=await WebAssembly.instantiate(binary,imports);return instance',
  'var instance={instance:await WebAssembly.instantiate(Module["wasmModule"],imports)};return instance')
patched = patched.replace('return getBinarySync(binaryFile)', 'return null')
// The loader for files by URL is never used here: leave no network call behind.
const fetches = /var response=await fetch\(url,\{credentials:"same-origin"\}\);if\(response\.ok\)return response\.arrayBuffer\(\);throw new Error\([^;}]*\)/
patched = patched.replace(fetches, 'throw new Error("no file loading: "+url)')
if (patched.includes('fetch(')) throw new Error('fetch patch missed')
if (patched.length === before) throw new Error('instantiate patch missed')
fs.writeFileSync('node_modules/@viz-js/viz/lib/backend.patched.js', patched)
console.log('wasm bytes', o.length, 'magic', Buffer.from(o.slice(0,4)).toString('hex'), 'js', patched.length)
