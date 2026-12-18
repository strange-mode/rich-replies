// Prepares MathJax for a readable build: splits it into parts, so that esbuild
// writes chunks a reviewer (and the plugin directory, up to 256 KiB a file)
// can read whole, and drops the pre-ES2015 `__proto__` branch of TypeScript's
// __extends helper and the eval in its version lookup.
import fs from 'node:fs'
import path from 'node:path'

const js = 'node_modules/mathjax-full/js'
const FALLBACK = /Object\.setPrototypeOf \|\|\s*\(\{ __proto__: \[\] \} instanceof Array && function \(d, b\) \{ d\.__proto__ = b; \}\) \|\|\s*function \(d, b\) \{ for \(var p in b\) if \(Object\.prototype\.hasOwnProperty\.call\(b, p\)\) d\[p\] = b\[p\]; \};/g
let dropped = 0
const walk = dir => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.posix.join(dir, e.name)
    if (e.isDirectory()) walk(p)
    else if (p.endsWith('.js')) {
      const was = fs.readFileSync(p, 'utf8')
      const now = was.replace(FALLBACK, () => (dropped++, 'Object.setPrototypeOf;'))
      if (now !== was) fs.writeFileSync(p, now)
    }
  }
}
walk(js)
if (!dropped) throw new Error('__extends patch missed')

// The version is fixed here; the original evals its way to package.json.
const version = JSON.parse(fs.readFileSync('node_modules/mathjax-full/package.json', 'utf8')).version
fs.writeFileSync(`${js}/components/version.js`, `"use strict";\nexports.VERSION = ${JSON.stringify(version)};\n`)

// The main font is one 600 KB table of glyph outlines, a glyph a line: deal it out.
const normal = `${js}/output/svg/fonts/tex/normal.js`
const [head, ...rest] = fs.readFileSync(normal, 'utf8').split('AddPaths)(normal_js_1.normal, {\n')
const end = rest.join('').indexOf('\n}')
const glyphs = rest.join('').slice(0, end).split('\n')
if (rest.length !== 1 || glyphs.length < 100 || !glyphs.every(g => /^\s+(0x)?[0-9A-F]+: '[^']*',?$/i.test(g))) throw new Error('normal font patch missed')
const SIZE = 180_000
const tables = [[]]
let room = SIZE
for (const g of glyphs) {
  if ((room -= g.length) < 0) { tables.push([]); room = SIZE - g.length }
  tables.at(-1).push(g.replace(/,?$/, ','))
}
tables.forEach((t, i) => fs.writeFileSync(normal.replace('.js', `-${i}.js`), `module.exports = {\n${t.join('\n')}\n};\n`))
fs.writeFileSync(normal, `${head}AddPaths)(normal_js_1.normal, Object.assign({}, ${tables.map((_, i) => `require("./normal-${i}.js")`).join(', ')})${rest[0].slice(end + 2)}`)

const fonts = fs.readdirSync(`${js}/output/svg/fonts/tex`).filter(f => f.endsWith('.js') && !/^normal/.test(f)).sort()
const parts = {
  ...Object.fromEntries(tables.map((_, i) => [`fontNormal${i}`, [`output/svg/fonts/tex/normal-${i}.js`]])),
  fontBold: ['output/svg/fonts/tex/bold.js', 'output/svg/fonts/tex/bold-italic.js'],
  fontItalic: ['output/svg/fonts/tex/italic.js', 'output/svg/fonts/tex/tex-variant.js'],
  fontSize: ['output/svg/fonts/tex/largeop.js', 'output/svg/fonts/tex/smallop.js', 'output/svg/fonts/tex/tex-mathit.js', 'output/svg/fonts/tex/monospace.js'],
  fontRest: [],
  mml: ['core/MathDocument.js', 'core/MmlTree/MML.js'],
  svgCommon: fs.readdirSync(`${js}/output/common/Wrappers`).filter(f => f.endsWith('.js')).sort().map(f => `output/common/Wrappers/${f}`),
  fontMetrics: ['output/common/fonts/tex/normal.js'],
  svg: ['output/svg.js'],
  texBase: ['input/tex.js', 'input/tex/base/BaseConfiguration.js'],
  texAms: ['input/tex/ams/AmsConfiguration.js', 'input/tex/mathtools/MathtoolsConfiguration.js'],
  texScience: ['input/tex/mhchem/MhchemConfiguration.js', 'input/tex/physics/PhysicsConfiguration.js'],
}
const placed = new Set(Object.values(parts).flat())
parts.fontRest = fonts.map(f => `output/svg/fonts/tex/${f}`).filter(f => !placed.has(f))
fs.mkdirSync('parts', { recursive: true })
for (const [name, files] of Object.entries(parts)) {
  fs.writeFileSync(`parts/${name}.js`, files.map(f => `import 'mathjax-full/js/${f}'\n`).join(''))
}
console.log(`__extends patched ${dropped} times; ${Object.keys(parts).length} parts`)
