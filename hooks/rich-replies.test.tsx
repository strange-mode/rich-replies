import { expect, test } from 'claude-code/testing'
import type { TestBody } from 'claude-code/testing'

import { boxStats, fmt, histogram, niceTicks, parseChart, quantile, renderChart, renderSpec } from './chart'
import { contrast, fixContrast, MIN_CONTRAST, parseColor, readable } from './contrast'
import { fromSvgTag, splitReply } from './lib'
import { mermaidKind, mermaidPieToChart, mermaidToDot, mermaidXyToChart } from './mermaid'
import { parseExpr, parsePlot, plotToSpec } from './plot'
import { RENDERERS } from './registry'
import { SAMPLES } from './samples'
import { renderSequence } from './sequence'
import { revealArgv } from './host'
import { ICON_PX } from './icons'
import { texToSvg } from './vendor/mathjax.js'
import { shotHtml, viewerHtml } from './viewer'

const REPLY = [
  'The Gaussian integral:',
  '',
  '$$',
  '\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}',
  '$$',
  '',
  'And a graph:',
  '',
  '```dot',
  'digraph { a -> b }',
  '```',
  '',
  '```ts',
  'const price = "$$ not math $$"',
  '```',
].join('\n')

type Ui = { findAll: (q: { type: string }) => Promise<{ props: Record<string, unknown> }[]> }
const drawings = async (ui: Ui) => (await ui.findAll({ type: 'Svg' })).filter(s => s.props.width !== ICON_PX)

const message = (text: string) =>
  ({
    plugin: 'rich-replies',
    component: 'AssistantMessage',
    props: { text, isFirstOfReply: true },
  }) as const

test('the splitter finds math and fences, and leaves other code alone', () => {
  const kinds = splitReply(REPLY).map(s => s.kind)
  expect(kinds).toEqual(['md', 'math', 'md', 'dot', 'md'])
  expect(splitReply('$$x^2$$').map(s => s.kind)).toEqual(['math'])
  expect(splitReply('costs $$5 and $$6').map(s => s.kind)).toEqual(['md'])
  expect(splitReply('$$\nunclosed').map(s => s.kind)).toEqual(['md'])
})

test('math and graphs draw as Svg on the editor surfaces', async ($, on) => {
  on('state.get', (_, e) => ({ value: { value: e.key === 'size' ? 0 : 'auto', version: 1 } }))

  for (const surface of ['vscode', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...message(REPLY), surface })
    const svgs = await drawings(ui)
    expect(svgs.length).toBe(2)
    const md = await ui.findAll({ type: 'Markdown' })
    expect(md.length).toBe(3)
    await ui.unmount()
  }
})

test('a TeX error falls back to code with a note', async ($, on) => {
  on('state.get', (_, e) => ({ value: { value: e.key === 'size' ? 0 : 'auto', version: 1 } }))
  const ui = await $.ui.mount({ ...message('$$\\frac{1}{$$'), surface: 'vscode' })
  expect(await ui.find({ type: 'Svg' })).toBeUndefined()
  expect((await ui.find({ type: 'Text', text: /not drawn/ }))?.text).toMatch(/Math not drawn/)
  await ui.unmount()
})

test('the terminal and plain replies are left to the engine', async ($, on) => {
  on('state.get', (_, e) => ({ value: { value: e.key === 'size' ? 0 : 'auto', version: 1 } }))
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)
    return <Text>engine</Text>
  })

  const term = await $.ui.mount({ ...message(REPLY), surface: 'terminal' })
  expect((await term.find({ type: 'Text' }))?.text).toBe('engine')
  await term.unmount()

  const plain = await $.ui.mount({ ...message('Just **text**.'), surface: 'vscode' })
  expect((await plain.find({ type: 'Text' }))?.text).toBe('engine')
  await plain.unmount()
})

test('chart ticks and numbers read cleanly', () => {
  expect(niceTicks(0, 985)).toEqual([0, 250, 500, 750, 1000])
  expect(niceTicks(-15, 12)).toEqual([-20, -10, 0, 10, 20])
  expect(fmt(1234)).toBe('1,234')
  expect(fmt(18234, 0, true)).toBe('18.2k')
  expect(fmt(2500, 0, true)).toBe('2.5k')
  expect(fmt(0.25, 0.25)).toBe('0.25')
  expect(fmt(1.5)).toBe('1.5')
  expect(fmt(2.0)).toBe('2')
  expect(fmt(0.125)).toBe('0.125')
})

test('a chart spec is checked, with a reason when it is wrong', () => {
  expect(() => parseChart('{oops')).toThrow(/not valid JSON/)
  expect(() => parseChart('{"type":"radar","data":[["a",1]]}')).toThrow(/unknown chart type/)
  expect(() => parseChart('{"labels":["a","b"],"series":[{"name":"x","values":[1]}]}')).toThrow(/needs 2 numeric values/)
  expect(() => parseChart('{"type":"scatter","data":[["a",1]]}')).toThrow(/points/)
  expect(parseChart('{"data":[["a",1],["b",2]]}').series[0]?.values).toEqual([1, 2])
})

test('a pie shows each slice with its share', () => {
  const svg = renderChart('{"type":"donut","unit":"KB","data":[["MathJax",1778],["Graphviz",985],["viz.js",92]]}', 16)
  expect(svg.startsWith('<svg')).toBe(true)
  for (const share of ['62%', '35%', '3%']) expect(svg.includes(`>${share}<`)).toBe(true)
  expect((svg.match(/class="s\d"/g) ?? []).length).toBe(6) // 3 wedges + 3 swatches
})

test('a chart fence draws as Svg', async ($, on) => {
  on('state.get', (_, e) => ({ value: { value: e.key === 'size' ? 0 : 'auto', version: 1 } }))
  const text = 'Sizes:\n\n```chart\n{"type":"column","data":[["a",3],["b",5]]}\n```'
  const ui = await $.ui.mount({ ...message(text), surface: 'vscode' })
  expect((await drawings(ui)).length).toBe(1)
  await ui.unmount()
})

test('mermaid diagrams translate to Graphviz', () => {
  expect(mermaidKind('flowchart LR\n a-->b')).toBe('flowchart')
  expect(() => mermaidKind('gantt\n title x')).toThrow(/not supported/)
  const flow = mermaidToDot('flowchart LR\n  a[Start] -->|go| b{Ok?}\n  b -- yes --> c[(DB)] & d\n  subgraph S [Zone]\n    d\n  end')
  expect(flow).toContain('rankdir=LR')
  expect(flow).toContain('"a" -> "b" [label="go"')
  expect(flow).toContain('"b" -> "c" [label="yes"')
  expect(flow).toContain('"b" -> "d"')
  expect(flow).toContain('shape="cylinder"')
  expect(flow).toContain('label="Zone"')
  const cls = mermaidToDot('classDiagram\n  class A {\n    <<interface>>\n    +run() void\n  }\n  B ..|> A\n  C "1" o-- "*" A : has')
  expect(cls).toContain('«interface»')
  expect(cls).toContain('arrowhead="onormal"')
  expect(cls).toContain('arrowtail="odiamond"')
  expect(cls).toContain('headlabel="*"')
  const er = mermaidToDot('erDiagram\n  A ||--o{ B : has\n  A {\n    int id PK\n    string note\n  }')
  expect(er).toContain('arrowhead="crowodot"')
  expect(er).not.toContain('></FONT>') // Graphviz refuses empty elements
  const st = mermaidToDot('stateDiagram-v2\n  [*] --> Idle\n  Idle --> Busy : go\n  Busy --> [*]')
  expect(st).toContain('"Idle" -> "Busy" [label="go"]')
  expect(JSON.parse(mermaidPieToChart('pie title T\n  "a" : 2\n  "b" : 3')).data).toEqual([['a', 2], ['b', 3]])
})

test('a sequence diagram draws every message', () => {
  const svg = renderSequence('sequenceDiagram\n  autonumber\n  actor U\n  U->>+S: hi\n  alt ok\n    S-->>-U: 200\n  else\n    S--xU: fail\n  end\n  Note right of S: done', 16)
  expect(svg.startsWith('<svg')).toBe(true)
  expect(svg).toContain('>hi<')
  expect(svg).toContain('>alt<')
  expect(svg).toContain('>done<')
  expect((svg.match(/class="msg/g) ?? []).length).toBe(3)
  expect(svg).toContain('marker-end="url(#x)"')
  expect(() => renderSequence('sequenceDiagram\n  what is this', 16)).toThrow(/could not read/)
})

test('a mermaid fence draws as Svg', async ($, on) => {
  on('state.get', (_, e) => ({ value: { value: e.key === 'size' ? 0 : 'auto', version: 1 } }))
  const text = '```mermaid\nsequenceDiagram\n  A->>B: ping\n  B-->>A: pong\n```'
  const ui = await $.ui.mount({ ...message(text), surface: 'vscode' })
  expect((await drawings(ui)).length).toBe(1)
  await ui.unmount()
})

test('contrast maths matches WCAG', () => {
  expect(Math.round(contrast([0, 0, 0], [255, 255, 255]))).toBe(21)
  expect(contrast([255, 255, 255], [255, 255, 255])).toBe(1)
  expect(parseColor('lightblue')?.rgb).toEqual([173, 216, 230])
  expect(parseColor('#abc')?.rgb).toEqual([170, 187, 204])
  expect(Math.round((parseColor('#00000080')?.alpha ?? 0) * 100)).toBe(50)
  expect(parseColor('none')).toBeNull()
  // A colour that already reads is kept; one that does not moves only as far as it must.
  expect(readable([0, 0, 0], [255, 255, 255])).toEqual([0, 0, 0])
  const red = readable([204, 0, 0], [30, 30, 30])
  expect(contrast(red, [30, 30, 30])).toBeGreaterThanOrEqual(MIN_CONTRAST)
  expect(contrast(red, [30, 30, 30])).toBeLessThan(MIN_CONTRAST + 0.5)
})

const NODE_SVG = [
  '<svg width="100" height="50">',
  '<g id="graph0" class="graph"><polygon fill="white" points="0,0"/>',
  '<g id="node1" class="node"><title>a</title>',
  '<path fill="#eef2ff" stroke="#010101" d="M0,0"/>',
  '<text text-anchor="middle" x="1" y="1" fill="black">Build</text>',
  '</g>',
  '<g id="node2" class="node"><title>b</title>',
  '<path fill="#020202" stroke="#010101" d="M0,0"/>',
  '<text text-anchor="middle" x="1" y="1" fill="black">Themed</text>',
  '</g>',
  '<g id="edge1" class="edge"><title>a&#45;&gt;b</title>',
  '<path fill="none" stroke="#cc0000" d="M0,0"/><polygon fill="#cc0000" stroke="#cc0000" points="0,0"/>',
  '<text text-anchor="middle" x="1" y="1" fill="#cc0000">red</text>',
  '</g>',
  '</g></svg>',
].join('')

test('theme text on a light node fill is fixed in dark mode, and themed nodes are left alone', () => {
  const dark = fixContrast(NODE_SVG, 'dark', 'graphviz')
  expect(dark.fixed).toBe(2) // "Build" on #eef2ff and the red edge label on the dark page
  expect(dark.svg).not.toMatch(/class="[^"]*"[^>]*>Themed</)
  expect(dark.css).not.toContain('@media')
  const light = fixContrast(NODE_SVG, 'light', 'graphviz')
  expect(light.fixed).toBe(0) // dark text on #eef2ff and #cc0000 on white both read
  const auto = fixContrast(NODE_SVG, 'auto', 'graphviz')
  expect(auto.fixed).toBe(2)
  expect(auto.css).toContain('@media (prefers-color-scheme: dark)')
  // The fix for "Build" is near-black, readable on the light fill in both modes.
  const rule = /text\.(rr[\w-]+)\{fill:(#[0-9a-f]{6})\}/.exec(auto.css)
  expect(rule).not.toBeNull()
  expect(contrast(parseColor(rule?.[2] ?? '')!.rgb, [238, 242, 255])).toBeGreaterThanOrEqual(MIN_CONTRAST)
})

test('an svg fence only has the colours it wrote checked', () => {
  const svg = '<svg width="10" height="10"><text fill="#ffff00">yellow</text><text class="muted">themed</text><text>plain</text></svg>'
  expect(fixContrast(svg, 'light', 'svg').fixed).toBe(1)
  expect(fixContrast(svg, 'dark', 'svg').fixed).toBe(0)
})

test('a dot graph with a light fill draws with a readable label', async ($, on) => {
  on('state.get', (_, e) => ({ value: { value: e.key === 'size' ? 0 : 'dark', version: 1 } }))
  const text = '```dot\ndigraph { a [label="Build", style="filled", fillcolor="#eef2ff"] }\n```'
  const ui = await $.ui.mount({ ...message(text), surface: 'desktop' })
  const [svg] = await drawings(ui)
  const source = String((svg as unknown as { props: { source: string } } | undefined)?.props.source ?? '')
  expect(source).toMatch(/<text class="rr[\w-]+"[^>]*>Build</)
  expect(source).toMatch(/text\.rr[\w-]+\{fill:#[0-9a-f]{6}\}/)
  await ui.unmount()
})

// ---- Phase 0 + 1 ------------------------------------------------------------

test('every sample draws as one Svg in light and dark, with nothing left as code', async ($, on) => {
  let shade: 'light' | 'dark' = 'light'
  on('state.get', (_, e) => ({ value: { value: e.key === 'size' ? 0 : shade, version: 1 } }))
  for (shade of ['light', 'dark'] as const) {
    for (const [name, md] of Object.entries(SAMPLES)) {
      const ui = await $.ui.mount({ ...message(`${name}:\n\n${md}`), surface: 'desktop' })
      const note = await ui.find({ type: 'Text', text: /not drawn/ })
      expect(note?.text ?? `${name} ok`).toBe(`${name} ok`)
      expect((await drawings(ui)).length).toBe(1)
      await ui.unmount()
    }
  }
})

test('our own renderers never need a contrast fix', () => {
  const own = ['mermaid-sequence', 'mermaid-pie', 'mermaid-xychart', 'chart-column', 'chart-combo', 'chart-histogram', 'chart-box', 'chart-spark', 'plot']
  for (const name of own) {
    const seg = splitReply(SAMPLES[name]!).find(s => s.kind !== 'md')
    if (!seg || !('src' in seg)) throw new Error(`${name} has no drawing`)
    // None of these reach Graphviz, the one renderer that uses the engine.
    const out = RENDERERS[seg.kind].render(seg.src, { px: 16, mode: 'auto' })
    if ('dot' in out) throw new Error(`${name} is drawn by Graphviz`)
    expect(`${name}: ${fixContrast(out.svg, 'auto', out.flavour ?? 'svg').fixed}`).toBe(`${name}: 0`)
  }
})

test('charts draw as plain images, with each mark titled', async ($, on) => {
  on('state.get', (_, e) => ({ value: { value: e.key === 'size' ? 0 : 'auto', version: 1 } }))
  const ui = await $.ui.mount({ ...message(`${SAMPLES['chart-column']}\n\n${SAMPLES.dot}`), surface: 'desktop' })
  const [chart, dot] = (await drawings(ui)) as unknown as { props: { isInteractive?: boolean; source: string } }[]
  expect(chart?.props.isInteractive).toBeUndefined()
  expect(chart?.props.source).toContain('<title>Tue: 19</title>')
  expect(dot?.props.isInteractive).toBeUndefined()
  await ui.unmount()
})

test('histogram bins cover every value on nice edges', () => {
  const values = [1, 2, 2, 3, 3, 3, 4, 4, 5, 9.5]
  const h = histogram(values)
  expect(h.counts.reduce((a, b) => a + b, 0)).toBe(values.length)
  expect(h.edges.length).toBe(h.counts.length + 1)
  expect(h.edges[0]! <= 1).toBe(true)
  expect(h.edges[h.edges.length - 1]! > 9.5).toBe(true)
  expect(histogram([5, 5, 5]).counts.reduce((a, b) => a + b, 0)).toBe(3)
  expect(histogram(values, 3).counts.length <= 4).toBe(true)
})

test('box statistics follow the 1.5×IQR rule', () => {
  expect(quantile([1, 2, 3, 4], 0.5)).toBe(2.5)
  const b = boxStats([20, 22, 25, 27, 30, 31, 35, 90])
  expect(b.median).toBe(28.5)
  expect(b.outliers).toEqual([90])
  expect(b.hi).toBe(35)
  expect(b.lo).toBe(20)
})

test('chart specs for the new shapes are checked', () => {
  expect(() => parseChart('{"type":"heatmap","x":["a"],"y":["b"],"values":[[1,2]]}')).toThrow(/needs 1 values/)
  expect(() => parseChart('{"type":"bar","labels":["a"],"series":[{"name":"x","values":[1],"type":"line"}]}')).toThrow(/column chart only/)
  expect(() => parseChart('{"type":"histogram"}')).toThrow(/values/)
  expect(parseChart('{"type":"spark","values":[1,2,3]}').width).toBe(160)
  const svg = renderChart('{"type":"column","min":50,"labels":["a","b"],"series":[{"name":"x","values":[60,80]}]}', 16)
  expect(svg).toContain('clip-path="url(#plot)"')
})

test('expressions parse with the usual precedence and never run as code', () => {
  const at = (src: string, x = 0) => parseExpr(src)({ x })
  expect(at('-x^2', 3)).toBe(-9)
  expect(at('2x + 1', 3)).toBe(7)
  expect(at('2^-1')).toBe(0.5)
  expect(at('2^3^2')).toBe(512)
  expect(Math.round(at('sin(pi/2)') * 1e9) / 1e9).toBe(1)
  expect(at('max(1, x, 3)', 7)).toBe(7)
  expect(at('3(x+1)', 1)).toBe(6)
  // Unknown names are the variable, never something to call: alert(1) is alert × 1.
  expect(at('alert(1)', 3)).toBe(3)
  expect(() => parseExpr('x +')).toThrow(/ends too soon/)
  expect(() => parsePlot('y = a*x')).toThrow(/one variable/)
  expect(() => parsePlot('sin x')).toThrow(/brackets/)
})

test('a plot breaks its line at a pole and trims the range', () => {
  const spec = plotToSpec(parsePlot('y = 1/x\nx: -2..2'))
  const ys = spec.points![0]!.points.map(p => p[1])
  expect(ys.some(y => Number.isNaN(y))).toBe(true)
  expect(spec.max! < 1000).toBe(true)
  expect(spec.title).toBe('y = 1/x')
  const two = plotToSpec(parsePlot('n^2\nn*log2(n)\nn: 1..32'))
  expect(two.points!.length).toBe(2)
  expect(two.xLabel).toBe('n')
  expect(renderSpec(plotToSpec(parsePlot('sin(x)\nx: -2pi..2pi')), 16)).not.toContain('>-10<')
})

test('a mermaid xychart becomes a column chart with a line over it', () => {
  const spec = JSON.parse(mermaidXyToChart(SAMPLES['mermaid-xychart']!.split('\n').slice(1, -1).join('\n')))
  expect(spec.type).toBe('column')
  expect(spec.min).toBe(4000)
  expect(spec.max).toBe(11000)
  expect(spec.labels.length).toBe(6)
  expect(spec.series[1].type).toBe('line')
  expect(JSON.parse(mermaidXyToChart('xychart-beta horizontal\n  bar [1, 2]')).type).toBe('bar')
})

test('text on a coloured rect is checked against the rect, per mode', () => {
  const svg = '<svg width="200" height="60"><rect x="0" y="0" width="100" height="40" class="s1"/><text x="10" y="25" fill="#ffffff">on blue</text><text x="150" y="25" fill="#ffffff">on page</text></svg>'
  const light = fixContrast(svg, 'light', 'svg')
  expect(light.fixed).toBe(2) // white on mid blue (4.1:1) and white on the white page
  const dark = fixContrast(svg, 'dark', 'svg')
  expect(dark.fixed).toBe(1) // only the blue: white on the dark page reads
  // Moving white past a mid background's luminance still lands on a readable colour.
  const fixedBlue = readable([255, 255, 255], [37, 125, 224])
  expect(contrast(fixedBlue, [37, 125, 224])).toBeGreaterThanOrEqual(MIN_CONTRAST)
})

test('an svg without a namespace gets one, so it draws as an image', () => {
  expect(fromSvgTag('<svg width="1" height="1"></svg>')).toBe('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"></svg>')
  const ns = '<svg xmlns="http://www.w3.org/2000/svg"></svg>'
  expect(fromSvgTag(`<?xml version="1.0"?>${ns}`)).toBe(ns)
})

test('each drawing has Open, Save PNG and Copy source', async $ => {
  const ui = await $.ui.mount({ ...message(`${SAMPLES.dot}\n\n${SAMPLES['chart-spark']}`), surface: 'desktop' })
  const buttons = await ui.findAll({ type: 'Button' })
  expect(buttons.map(b => b.text)).toEqual(['Open', 'Save PNG', 'Copy source', 'Open', 'Save PNG', 'Copy source'])
  expect(new Set(buttons.map(b => b.key)).size).toBe(6)
  await ui.unmount()
})

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const ok = (stdout = '') => ({ value: { exitCode: 0, stdout, stderr: '', isStdoutTruncated: false, isStderrTruncated: false } as never })
const pressUnder = async (...[$, on, label, hasBrowser = true, sizes = []]: [...Parameters<TestBody>, string, boolean?, number[]?]) => {
  const ran: string[][] = []
  const envs: (Record<string, string> | undefined)[] = []
  const written: Record<string, string> = {}
  const files = new Set<string>(hasBrowser ? [EDGE] : [])
  const norm = (p: string) => p.replace(/\\/g, '/')
  on('session.info', () => ({ value: { transcriptPath: '', scratchpadDir: 'C:\\scratch', configRoot: 'C:\\Users\\pat\\.claude', platform: 'windows' } }))
  on('fs.write', (_, e) => {
    written[norm(e.path)] = e.text
    return { value: undefined }
  })
  on('clock.sleep', () => ({ value: undefined }))
  const late = new Map<string, number>()
  const shots = new Map<string, { size: number; mtimeMs: number }>() // sizes: each shot's, in order
  on('fs.stat', (_, e) => {
    const path = norm(e.path)
    // A screenshot lands a beat after the browser exits, as Edge's does.
    if (late.has(path) && late.get(path)! > 0) {
      late.set(path, late.get(path)! - 1)
      return { deny: 'ENOENT' }
    }
    return files.has(path) ? { value: { size: 1, mtimeMs: 1, ...shots.get(path) } as never } : { deny: 'ENOENT' }
  })
  on('process.run', (_, e) => {
    ran.push([...e.argv])
    envs.push(e.init?.env)
    const shot = e.argv.find(a => a.startsWith('--screenshot='))
    if (shot) {
      files.add(norm(shot.slice('--screenshot='.length)))
      shots.set(norm(shot.slice('--screenshot='.length)), { size: sizes.shift() ?? 9, mtimeMs: ran.length })
      late.set(norm(shot.slice('--screenshot='.length)), 2)
    }
    return e.argv[0] === 'powershell.exe' && ran.length === 1 ? ok('C:\\Users\\pat\\Downloads\r\n') : ok()
  })
  const ui = await $.ui.mount({ ...message(SAMPLES.dot!), surface: 'desktop' })
  const button = await ui.find({ type: 'Button', text: label })
  await ui.press({ key: button!.key! })
  const labels = (await ui.findAll({ type: 'Button' })).map(b => b.text)
  await ui.unmount()
  return { ran, envs, written, labels }
}

test('Open writes the viewer page and opens it in the default browser', async ($, on) => {
  const { ran, written, labels } = await pressUnder($, on, 'Open')
  const [file] = Object.keys(written)
  expect(file).toMatch(/^C:\/scratch\/drawings\/diagram-[a-z0-9]+\.html$/)
  expect(written[file!]).toContain('const source = "\\u003csvg')
  expect(ran).toEqual([['explorer.exe', file!.replace(/\//g, '\\')]])
  expect(labels).toEqual(['Open', 'Save PNG', 'Copy source'])
})

test('Save PNG screenshots the drawing in headless Edge into Downloads', async ($, on) => {
  const { ran, envs, written, labels } = await pressUnder($, on, 'Save PNG')
  expect(envs.at(-1)?.RICH_REPLIES_FILE).toMatch(/^C:\\Users\\pat\\Downloads\\diagram-[a-z0-9]+\.png$/)
  expect(Object.keys(written)).toEqual([expect.stringMatching(/^C:\/scratch\/drawings\/diagram-[a-z0-9]+\.shot\.html$/) as never])
  expect(Object.keys(written).some(f => f.endsWith('.svg'))).toBe(false)
  const shot = ran.find(argv => argv[0]!.endsWith('msedge.exe'))!
  expect(shot[0]).toBe(EDGE.replace(/\//g, '\\'))
  expect(shot).toContain('--force-device-scale-factor=2')
  expect(shot.find(a => a.startsWith('--screenshot='))).toMatch(/^--screenshot=C:\\Users\\pat\\Downloads\\diagram-[a-z0-9]+\.png$/)
  expect(shot.at(-1)).toMatch(/^file:\/\/\/C:\/scratch\/drawings\/diagram-[a-z0-9]+\.shot\.html$/)
  expect(ran.at(-1)![0]).toBe('powershell.exe')
  expect(labels).toEqual(['Open', 'Save PNG', 'Copy source'])
})

test('Save PNG shoots again when two shots differ', async ($, on) => {
  const { ran } = await pressUnder($, on, 'Save PNG', true, [5, 9, 9, 9])
  const shots = ran.filter(argv => argv[0]!.endsWith('msedge.exe'))
  expect(shots.length).toBe(4)
  expect(shots.filter(argv => argv.some(a => a.startsWith('--screenshot=C:\\Users\\pat\\Downloads'))).length).toBe(2)
  expect(ran.at(-1)![0]).toBe('powershell.exe')
})

test('Save falls back to the SVG where no browser is found', async ($, on) => {
  const { ran, written, labels } = await pressUnder($, on, 'Save PNG', false)
  const svg = Object.keys(written).find(f => f.endsWith('.svg'))
  expect(svg).toMatch(/^C:\/Users\/pat\/Downloads\/diagram-[a-z0-9]+\.svg$/)
  expect(written[svg!]!.startsWith('<svg')).toBe(true)
  expect(ran.some(argv => argv[0]!.endsWith('msedge.exe'))).toBe(false)
  expect(labels).toEqual(['Open', 'Save PNG', 'Copy source'])
})

test('the reveal script is fixed and readable: the path goes in the environment', () => {
  const argv = revealArgv('windows', "C:/Users/o'neil/a b.svg")
  expect(argv).toEqual(revealArgv('windows', 'C:/other.svg'))
  expect(argv.join(' ')).not.toContain('Encoded')
  expect(argv.join(' ')).toContain('$env:RICH_REPLIES_FILE')
})

test('pages for the browser carry the drawing as data, under a strict policy', () => {
  const evil = '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg></script><script>alert(2)</script>'
  for (const html of [viewerHtml(evil, 'x', 'auto'), shotHtml(evil, 'auto')]) {
    expect(html).not.toContain('<script>')
    expect(html).not.toContain('alert(1)</script>')
    expect(html).toContain("default-src 'none'")
  }
  const nonces = [1, 2].map(() => /nonce="([^"]+)"/.exec(viewerHtml(evil, 'x', 'auto'))![1])
  expect(nonces[0] === nonces[1]).toBe(false)
})

test('the viewer page holds the drawing inline, with zoom controls and theme colours', () => {
  const html = viewerHtml('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><title>hi</title></svg>', 'Chart <1>', 'auto')
  expect(html).toContain('<title>Chart &lt;1&gt;</title>')
  expect(html).toContain('const source = "\\u003csvg')
  expect(html).toContain('prefers-color-scheme: dark')
  expect(html).toContain('addEventListener(\'wheel\'')
})

test('UML and schema text keeps the theme colour: a divider is not a background', async ($, on) => {
  on('state.get', (_, e) => ({ value: { value: e.key === 'size' ? 0 : 'light', version: 1 } }))
  for (const src of ['classDiagram\n  class A {\n    +int id\n    +Run() void\n  }', 'erDiagram\n  A {\n    int id PK\n    string name\n  }']) {
    const ui = await $.ui.mount({ ...message('```mermaid\n' + src + '\n```'), surface: 'desktop' })
    const [drawing] = (await drawings(ui)) as unknown as { props: { source: string } }[]
    expect(drawing!.props.source).toContain('<text')
    expect(drawing!.props.source).not.toContain('class="rr')
    await ui.unmount()
  }
})

test('physics commands draw, and leave standard ones alone', () => {
  const plain = (tex: string) => texToSvg(tex).replace(/MJX-\d+-/g, '')
  const before = plain('6 \\div 2')
  expect(texToSvg('\\pdv{u}{t} + \\qty(\\frac12)')).not.toContain('fill="red"')
  expect(plain('6 \\div 2')).toBe(before)
  expect(texToSvg('\\nosuch{x}')).toContain('fill="red"')
})
