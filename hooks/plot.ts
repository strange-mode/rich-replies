// The ```plot fence: functions of one variable drawn as line series.
//
//   y = x^2
//   n*log2(n)
//   x: 0..100        (the range, ends may be expressions: 0..2*pi)
//   y: -1..1         (optional value range; otherwise poles are trimmed)
//   title: Growth
//
// Expressions are parsed here and never evaluated as code.

import { quantile, renderSpec, type Spec } from './chart'

type Fn = (x: number) => number
type Node = (env: { x: number }) => number

const FUNCS: Record<string, (...a: number[]) => number> = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan,
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
  sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, exp: Math.exp,
  ln: Math.log, log: Math.log10, log10: Math.log10, log2: Math.log2,
  floor: Math.floor, ceil: Math.ceil, round: Math.round, sign: Math.sign,
  min: Math.min, max: Math.max, pow: Math.pow,
}
const CONSTS: Record<string, number> = { pi: Math.PI, e: Math.E, tau: Math.PI * 2 }

type Tok = { t: 'num'; v: number } | { t: 'id'; v: string } | { t: 'op'; v: string }

function tokenize(src: string): Tok[] {
  const out: Tok[] = []
  const re = /\s*(?:(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?)|([A-Za-z_]\w*)|(\*\*|[-+*/^%(),π]))/giy
  let i = 0
  while (i < src.length) {
    if (/^\s*$/.test(src.slice(i))) break
    re.lastIndex = i
    const m = re.exec(src)
    if (!m) throw new Error(`unexpected "${src.slice(i).trim()[0]}" in "${src}"`)
    if (m[1] !== undefined) out.push({ t: 'num', v: Number(m[1]) })
    else if (m[2] !== undefined) out.push({ t: 'id', v: m[2].toLowerCase() })
    else if (m[3] === 'π') out.push({ t: 'id', v: 'pi' })
    else out.push({ t: 'op', v: m[3] === '**' ? '^' : (m[3] ?? '') })
    i = re.lastIndex
  }
  return out
}

// Recursive descent: + - over * / % (and implied *) over unary - over ^ (right-assoc).
export function parseExpr(src: string, free: Set<string> = new Set()): Node {
  const toks = tokenize(src)
  let p = 0
  const peek = () => toks[p]
  const isOp = (v: string) => peek()?.t === 'op' && peek()!.v === v
  const expect = (v: string) => {
    if (!isOp(v)) throw new Error(`expected "${v}" in "${src}"`)
    p++
  }

  const expr = (): Node => {
    let a = term()
    while (isOp('+') || isOp('-')) {
      const op = toks[p++]!.v
      const l = a
      const r = term()
      a = op === '+' ? e => l(e) + r(e) : e => l(e) - r(e)
    }
    return a
  }
  const term = (): Node => {
    let a = unary()
    for (;;) {
      const t = peek()
      if (t?.t === 'op' && (t.v === '*' || t.v === '/' || t.v === '%')) {
        p++
        const l = a
        const r = unary()
        a = t.v === '*' ? e => l(e) * r(e) : t.v === '/' ? e => l(e) / r(e) : e => l(e) % r(e)
      } else if (t && (t.t === 'num' || t.t === 'id' || (t.t === 'op' && t.v === '('))) {
        const l = a // implied multiplication: 2x, 3(x+1), x sin(x)
        const r = power()
        a = e => l(e) * r(e)
      } else return a
    }
  }
  const unary = (): Node => {
    if (isOp('-')) {
      p++
      const a = unary()
      return e => -a(e)
    }
    if (isOp('+')) {
      p++
      return unary()
    }
    return power()
  }
  const power = (): Node => {
    const base = primary()
    if (!isOp('^')) return base
    p++
    const ex = unary()
    return e => base(e) ** ex(e)
  }
  const primary = (): Node => {
    const t = toks[p++]
    if (!t) throw new Error(`"${src}" ends too soon`)
    if (t.t === 'num') return () => t.v
    if (t.t === 'op' && t.v === '(') {
      const a = expr()
      expect(')')
      return a
    }
    if (t.t === 'id') {
      const f = FUNCS[t.v]
      if (f && isOp('(')) {
        p++
        const args: Node[] = [expr()]
        while (isOp(',')) {
          p++
          args.push(expr())
        }
        expect(')')
        return e => f(...args.map(a => a(e)))
      }
      if (f) throw new Error(`${t.v} needs brackets: ${t.v}(…)`)
      const c = CONSTS[t.v]
      if (c !== undefined) return () => c
      free.add(t.v)
      return e => e.x
    }
    throw new Error(`unexpected "${t.v}" in "${src}"`)
  }

  const root = expr()
  if (p < toks.length) throw new Error(`unexpected "${String(toks[p]!.v)}" in "${src}"`)
  return root
}

const constant = (src: string): number => {
  const free = new Set<string>()
  const v = parseExpr(src, free)({ x: 0 })
  if (free.size || !Number.isFinite(v)) throw new Error(`"${src}" must be a number`)
  return v
}

export type PlotSpec = {
  exprs: { label: string; fn: Fn }[]
  variable: string
  x: [number, number]
  y?: [number, number]
  title?: string
  xLabel?: string
  yLabel?: string
}

export function parsePlot(src: string): PlotSpec {
  const exprs: { label: string; node: Node; free: Set<string> }[] = []
  let x: [number, number] | undefined
  let y: [number, number] | undefined
  let rangeVar: string | undefined
  let title: string | undefined
  let xLabel: string | undefined
  let yLabel: string | undefined
  for (const raw of src.split('\n')) {
    const line = raw.trim()
    if (!line || line.startsWith('#') || line.startsWith('//')) continue
    const opt = /^(title|xlabel|ylabel)\s*[:=]\s*(.+)$/i.exec(line)
    if (opt) {
      const [, k = '', v = ''] = opt
      if (k.toLowerCase() === 'title') title = v
      else if (k.toLowerCase() === 'xlabel') xLabel = v
      else yLabel = v
      continue
    }
    const range = /^([A-Za-z]\w*)\s*(?:[:=]|\bin\b)\s*(.+?)\s*\.\.\s*(.+)$/.exec(line)
    if (range) {
      const [, name = '', a = '', b = ''] = range
      const r: [number, number] = [constant(a), constant(b)]
      if (r[0] === r[1]) throw new Error(`the range ${line} is empty`)
      if (r[0] > r[1]) r.reverse()
      if (name.toLowerCase() === 'y') y = r
      else {
        x = r
        rangeVar = name.toLowerCase()
      }
      continue
    }
    // "y = …", "f(x) = …" or a bare expression.
    const body = /^(?:[A-Za-z]\w*(?:\s*\(\s*[A-Za-z]\w*\s*\))?\s*=)?\s*(.+)$/.exec(line)?.[1] ?? line
    const free = new Set<string>()
    exprs.push({ label: line, node: parseExpr(body, free), free })
  }
  if (!exprs.length) throw new Error('the plot has no expression: write one per line, like y = x^2')
  if (exprs.length > 8) throw new Error('at most 8 expressions')
  const vars = new Set(exprs.flatMap(e => [...e.free]))
  if (vars.size > 1) throw new Error(`plot one variable at a time (found ${[...vars].join(', ')})`)
  const variable = [...vars][0] ?? rangeVar ?? 'x'
  if (rangeVar && vars.size && rangeVar !== variable) throw new Error(`the range is for ${rangeVar} but the expressions use ${variable}`)
  return {
    exprs: exprs.map(e => ({ label: e.label, fn: (v: number) => e.node({ x: v }) })),
    variable, x: x ?? [-10, 10], y, title, xLabel: xLabel ?? variable, yLabel,
  }
}

const SAMPLES = 240

// Each expression sampled across the range, broken at poles: a jump bigger
// than twice the shown range between neighbours is a discontinuity, not a line.
export function plotToSpec(p: PlotSpec): Spec {
  const [a, b] = p.x
  const raw = p.exprs.map(e => {
    const pts: [number, number][] = []
    for (let i = 0; i <= SAMPLES; i++) {
      const xv = a + ((b - a) * i) / SAMPLES
      const yv = e.fn(xv)
      pts.push([xv, Number.isFinite(yv) ? yv : NaN])
    }
    return { name: e.label, points: pts }
  })
  const ys = raw.flatMap(s => s.points.map(pt => pt[1])).filter(Number.isFinite).sort((m, n) => m - n)
  if (!ys.length) throw new Error(`no expression has a value for ${p.variable} in ${a}..${b}`)
  let range = p.y
  if (!range) {
    const [lo, hi] = [ys[0]!, ys[ys.length - 1]!]
    const [p2, p98] = [quantile(ys, 0.02), quantile(ys, 0.98)]
    if (p98 > p2 && hi - lo > 4 * (p98 - p2)) {
      const pad = (p98 - p2) * 0.15
      range = [p2 - pad, p98 + pad]
    }
  }
  const span = range ? range[1] - range[0] : ys[ys.length - 1]! - ys[0]! || 1
  for (const s of raw) {
    for (let i = 1; i < s.points.length; i++) {
      const [prev, cur] = [s.points[i - 1]![1], s.points[i]![1]]
      if (Number.isFinite(prev) && Number.isFinite(cur) && Math.abs(cur - prev) > span * 2) s.points[i - 1]![1] = NaN
    }
  }
  const single = raw.length === 1
  return {
    type: 'line',
    title: p.title ?? (single ? raw[0]!.name : undefined),
    xLabel: p.xLabel,
    yLabel: p.yLabel,
    width: 560,
    height: 320,
    labels: [],
    series: [],
    points: raw,
    xRange: [a, b],
    min: range?.[0],
    max: range?.[1],
  }
}

export function renderPlot(src: string, px: number): string {
  return renderSpec(plotToSpec(parsePlot(src)), px)
}
