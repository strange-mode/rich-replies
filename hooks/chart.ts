// The ```chart fence: a JSON spec drawn as a themed SVG with exact geometry.
// Colours are theme classes (s1–s8, axis, grid, muted, small, title), so the
// drawing follows the reader's light or dark theme like every other one.
// Marks carry a <title> with their value. Drawn as an image, as every surface
// draws them, it is not shown on hover: the desktop's interactive frame drew
// charts at about half size and passed no hover through (0.2.0).

import { clamp, clip, esc, fmt, niceTicks, r1, svgDoc, textWidth, tip } from './svg'

export { fmt, niceTicks } from './svg'

export type ChartType =
  | 'column' | 'bar' | 'stacked-column' | 'stacked-bar'
  | 'line' | 'area' | 'scatter' | 'pie' | 'donut'
  | 'histogram' | 'box' | 'heatmap' | 'spark'

const TYPES: readonly ChartType[] = [
  'column', 'bar', 'stacked-column', 'stacked-bar', 'line', 'area', 'scatter', 'pie', 'donut',
  'histogram', 'box', 'heatmap', 'spark',
]

// `line`: in a column chart, this series is drawn as a line over the columns.
type Series = { name: string; values: number[]; line?: boolean }
// A y that is not finite breaks the line there (a plot's poles and gaps).
type PointSeries = { name: string; points: [number, number][] }
export type BoxStats = { name: string; n: number; q1: number; median: number; q3: number; lo: number; hi: number; outliers: number[] }
type Heat = { x: string[]; y: string[]; values: (number | null)[][] }

export type Spec = {
  type: ChartType
  title?: string
  unit?: string
  xLabel?: string
  yLabel?: string
  width: number
  /** 0 for a heatmap sized by its rows. */
  height: number
  labels: string[]
  series: Series[]
  points: PointSeries[] | null
  /** Value-axis range, overriding the data's. */
  min?: number
  max?: number
  /** An exact x range for numeric points (a plot's), ticks kept inside it. */
  xRange?: [number, number]
  boxes?: BoxStats[]
  heat?: Heat
}

const MAX_SERIES = 8

// ---- Parsing ------------------------------------------------------------------

const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)
const str = (v: unknown) => (v === undefined || v === null ? undefined : String(v))
const obj = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {})

// Plain numbers, or [label, value] rows read for their values.
function numbers(v: unknown, what: string): number[] {
  if (!Array.isArray(v) || !v.length) throw new Error(`${what} needs "values": [numbers]`)
  return v.map((x, i) => {
    const n = Array.isArray(x) ? x[1] : x
    if (!isNum(n)) throw new Error(`${what} value ${i + 1} is not a number`)
    return n
  })
}

export function parseChart(src: string): Spec {
  let raw: unknown
  try {
    raw = JSON.parse(src)
  } catch (err) {
    throw new Error(`the chart is not valid JSON (${err instanceof Error ? err.message : String(err)})`)
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('the chart must be a JSON object')
  const o = raw as Record<string, unknown>
  const type = (str(o.type) ?? 'column').toLowerCase() as ChartType
  if (!TYPES.includes(type)) throw new Error(`unknown chart type "${type}" (use ${TYPES.join(', ')})`)

  const isPie = type === 'pie' || type === 'donut'
  const isSpark = type === 'spark'
  const width = isSpark ? clamp(isNum(o.width) ? o.width : 160, 60, 640) : clamp(isNum(o.width) ? o.width : isPie ? 460 : 560, 240, 640)
  const height = isSpark
    ? clamp(isNum(o.height) ? o.height : 32, 16, 120)
    : type === 'heatmap' && !isNum(o.height)
      ? 0
      : clamp(isNum(o.height) ? o.height : isPie ? 240 : 300, 140, 480)
  const base = {
    type, title: str(o.title), unit: str(o.unit), xLabel: str(o.xLabel), yLabel: str(o.yLabel), width, height,
    min: isNum(o.min) ? o.min : undefined, max: isNum(o.max) ? o.max : undefined,
  }
  const none = { labels: [] as string[], series: [] as Series[], points: null }

  if (type === 'histogram') {
    const bins = isNum(o.bins) ? clamp(Math.round(o.bins), 1, 60) : undefined
    const h = histogram(numbers(o.values ?? o.data, 'a histogram'), bins)
    return { ...base, yLabel: base.yLabel ?? 'count', labels: h.labels, series: [{ name: '', values: h.counts }], points: null }
  }

  if (type === 'box') {
    const groups: [string, unknown][] = Array.isArray(o.series)
      ? o.series.map((s, i) => [str(obj(s).name) ?? `Series ${i + 1}`, obj(s).values])
      : Array.isArray(o.data)
        ? o.data.map((row, i) => (Array.isArray(row) ? [String(row[0] ?? i + 1), row[1]] : [String(i + 1), undefined]))
        : [['', o.values]]
    if (groups.length > 24) throw new Error('at most 24 boxes')
    return { ...base, ...none, boxes: groups.map(([name, v]) => ({ name, ...boxStats(numbers(v, `box "${name}"`)) })) }
  }

  if (type === 'heatmap') {
    if (!Array.isArray(o.x) || !Array.isArray(o.y) || !Array.isArray(o.values)) {
      throw new Error('a heatmap needs "x": [labels], "y": [labels] and "values": [[a row per y label]]')
    }
    const x = o.x.map(String)
    const y = o.y.map(String)
    if (o.values.length !== y.length) throw new Error(`a heatmap needs ${y.length} rows of values, one per y label`)
    const values = o.values.map((row, i) => {
      if (!Array.isArray(row) || row.length !== x.length) throw new Error(`heatmap row ${i + 1} needs ${x.length} values, one per x label`)
      return row.map(v => (isNum(v) ? v : null))
    })
    if (x.length * y.length > 1600) throw new Error('a heatmap takes at most 1,600 cells')
    return { ...base, ...none, heat: { x, y, values } }
  }

  if (isSpark) {
    const v = o.values ?? o.data ?? (Array.isArray(o.series) ? obj(o.series[0]).values : undefined)
    return { ...base, ...none, series: [{ name: '', values: numbers(v, 'a sparkline') }] }
  }

  // [[label, value], …] or [{ label, value }, …]: one series.
  if (Array.isArray(o.data)) {
    const labels: string[] = []
    const values: number[] = []
    for (const row of o.data) {
      const [label, value] = Array.isArray(row) ? [row[0], row[1]] : [obj(row).label, obj(row).value]
      if (!isNum(value)) throw new Error(`data row ${labels.length + 1} has no numeric value`)
      labels.push(String(label ?? labels.length + 1))
      values.push(value)
    }
    if (!values.length) throw new Error('the chart has no data')
    if (type === 'scatter') throw new Error('a scatter chart takes series with points: [[x, y], …]')
    return { ...base, labels, series: [{ name: '', values }], points: null }
  }

  if (!Array.isArray(o.series) || !o.series.length) throw new Error('give "data": [[label, value], …] or "series": [{ name, values | points }, …]')
  if (o.series.length > MAX_SERIES) throw new Error(`at most ${MAX_SERIES} series: fold the rest into "Other" or split the chart`)
  const rows = o.series.map(obj)

  if (rows.some(s => Array.isArray(s.points))) {
    if (isPie || type.endsWith('bar') || type.endsWith('column')) throw new Error(`a ${type} chart takes labels and values, not points`)
    const points = rows.map((s, i) => {
      if (!Array.isArray(s.points)) throw new Error(`series ${i + 1} has no points`)
      const pts = s.points.map((p, j) => {
        if (!Array.isArray(p) || !isNum(p[0]) || !isNum(p[1])) throw new Error(`series ${i + 1}, point ${j + 1} is not [x, y]`)
        return [p[0], p[1]] as [number, number]
      })
      if (type !== 'scatter') pts.sort((a, b) => a[0] - b[0])
      return { name: str(s.name) ?? `Series ${i + 1}`, points: pts }
    })
    return { ...base, labels: [], series: [], points }
  }

  if (type === 'scatter') throw new Error('a scatter chart takes series with points: [[x, y], …]')
  if (!Array.isArray(o.labels)) throw new Error('series with "values" need "labels": [ … ] for the x axis')
  const labels = o.labels.map(l => String(l))
  const series = rows.map((s, i) => {
    if (!Array.isArray(s.values) || s.values.length !== labels.length || !s.values.every(isNum)) {
      throw new Error(`series ${i + 1} needs ${labels.length} numeric values, one per label`)
    }
    const line = str(s.type) === 'line'
    if (line && type !== 'column') throw new Error('"type": "line" on a series works in a column chart only')
    return { name: str(s.name) ?? `Series ${i + 1}`, values: s.values as number[], ...(line ? { line } : {}) }
  })
  if (isPie && series.length > 1) throw new Error('a pie or donut chart takes one series')
  return { ...base, labels, series, points: null }
}

// ---- Statistics ---------------------------------------------------------------

// The p-quantile of sorted values, interpolated (R's type 7, as numpy).
export function quantile(sorted: readonly number[], p: number): number {
  const h = (sorted.length - 1) * p
  const lo = Math.floor(h)
  const a = sorted[lo] ?? 0
  return a + (h - lo) * ((sorted[lo + 1] ?? a) - a)
}

export function boxStats(values: readonly number[]): Omit<BoxStats, 'name'> {
  const s = [...values].sort((a, b) => a - b)
  const q1 = quantile(s, 0.25)
  const q3 = quantile(s, 0.75)
  const fence = 1.5 * (q3 - q1)
  const inside = s.filter(v => v >= q1 - fence && v <= q3 + fence)
  return {
    n: s.length, q1, median: quantile(s, 0.5), q3,
    lo: inside[0] ?? q1, hi: inside[inside.length - 1] ?? q3,
    outliers: s.filter(v => v < q1 - fence || v > q3 + fence),
  }
}

// Counts per bin on nice edges; the bin count by Freedman–Diaconis unless given.
export function histogram(values: readonly number[], bins?: number): { edges: number[]; counts: number[]; labels: string[] } {
  const s = [...values].sort((a, b) => a - b)
  const min = s[0] ?? 0
  const max = s[s.length - 1] ?? 0
  let k = bins
  if (!k) {
    const width = (2 * (quantile(s, 0.75) - quantile(s, 0.25))) / Math.cbrt(s.length)
    k = width > 0 ? Math.ceil((max - min) / width) : Math.ceil(Math.log2(s.length) + 1)
  }
  const edges = niceTicks(min, max, clamp(k, 1, 40) + 1)
  if ((edges[edges.length - 1] ?? 0) <= max) edges.push((edges[edges.length - 1] ?? 0) + ((edges[1] ?? 1) - (edges[0] ?? 0)))
  const counts = new Array<number>(edges.length - 1).fill(0)
  for (const v of s) {
    let i = edges.findIndex((e, j) => j > 0 && v < e) - 1
    if (i < 0) i = counts.length - 1
    counts[i] = (counts[i] ?? 0) + 1
  }
  // Trim empty bins the nice edges added at the ends.
  while (counts.length > 1 && counts[counts.length - 1] === 0) {
    counts.pop()
    edges.pop()
  }
  while (counts.length > 1 && counts[0] === 0) {
    counts.shift()
    edges.shift()
  }
  const step = (edges[1] ?? 1) - (edges[0] ?? 0)
  const labels = counts.map((_, i) => `${fmt(edges[i] ?? 0, step)}–${fmt(edges[i + 1] ?? 0, step)}`)
  return { edges, counts, labels }
}

// ---- Shared pieces ------------------------------------------------------------

// A bar with its data end rounded (radius r) and its baseline end square.
// `dir` is where the data end points: up, down, right or left.
function barPath(x: number, y: number, w: number, h: number, dir: 'up' | 'down' | 'right' | 'left', r = 4): string {
  if (w <= 0 || h <= 0) return ''
  const rr = Math.min(r, (dir === 'up' || dir === 'down' ? w : h) / 2, dir === 'up' || dir === 'down' ? h : w)
  const [X, Y, W, H] = [r1(x), r1(y), r1(w), r1(h)]
  switch (dir) {
    case 'up':
      return `M${X} ${Y + H}V${r1(Y + rr)}Q${X} ${Y} ${r1(X + rr)} ${Y}H${r1(X + W - rr)}Q${r1(X + W)} ${Y} ${r1(X + W)} ${r1(Y + rr)}V${r1(Y + H)}Z`
    case 'down':
      return `M${X} ${Y}V${r1(Y + H - rr)}Q${X} ${r1(Y + H)} ${r1(X + rr)} ${r1(Y + H)}H${r1(X + W - rr)}Q${r1(X + W)} ${r1(Y + H)} ${r1(X + W)} ${r1(Y + H - rr)}V${Y}Z`
    case 'right':
      return `M${X} ${Y}H${r1(X + W - rr)}Q${r1(X + W)} ${Y} ${r1(X + W)} ${r1(Y + rr)}V${r1(Y + H - rr)}Q${r1(X + W)} ${r1(Y + H)} ${r1(X + W - rr)} ${r1(Y + H)}H${X}Z`
    case 'left':
      return `M${r1(X + W)} ${Y}H${r1(X + rr)}Q${X} ${Y} ${X} ${r1(Y + rr)}V${r1(Y + H - rr)}Q${X} ${r1(Y + H)} ${r1(X + rr)} ${r1(Y + H)}H${r1(X + W)}Z`
  }
}

// Title and legend rows; returns where the plot may start. Unnamed series
// keep their colour but stay out of the legend.
function header(spec: Spec, names: string[], px: number, out: string[], legend = true): number {
  let y = 4
  if (spec.title) {
    const unit = spec.unit && spec.type !== 'donut' ? `<tspan class="muted" font-weight="400"> (${esc(spec.unit)})</tspan>` : ''
    out.push(`<text x="0" y="${r1(y + px)}" class="title">${esc(spec.title)}${unit}</text>`)
    y += px * 1.7
  }
  const named = names.map((name, i) => ({ name, i })).filter(n => n.name)
  if (legend && named.length >= 2) {
    const sm = px * 0.85
    let x = 0
    let row = y
    for (const { name, i } of named) {
      const w = 16 + textWidth(name, sm) + 18
      if (x > 0 && x + w > spec.width) {
        x = 0
        row += sm * 1.6
      }
      out.push(`<rect x="${r1(x)}" y="${r1(row + sm * 0.25)}" width="10" height="10" rx="2" class="s${i + 1}"/>`)
      out.push(`<text x="${r1(x + 16)}" y="${r1(row + sm * 0.95)}" class="small">${esc(name)}</text>`)
      x += w
    }
    y = row + sm * 1.9
  }
  return y
}

// "label · series: value", leaving out what is unnamed.
const tipText = (label: string, name: string, v: string) => `${label}${name ? ` · ${name}` : ''}: ${v}`

// ---- Cartesian charts ---------------------------------------------------------

function cartesian(spec: Spec, px: number): string {
  const out: string[] = [] // grid, axes and category labels
  const marks: string[] = [] // clipped to the plot
  const late: string[] = [] // value labels, over the marks
  const sm = px * 0.85
  const isHist = spec.type === 'histogram'
  const horizontal = spec.type === 'bar' || spec.type === 'stacked-bar'
  const stacked = spec.type.startsWith('stacked')
  const numericX = !!spec.points
  const names = numericX ? spec.points!.map(s => s.name) : spec.series.map(s => s.name)
  let top = header(spec, names, px, out)
  if (!spec.yLabel && !spec.title && spec.unit) spec = { ...spec, [horizontal ? 'xLabel' : 'yLabel']: spec.unit }
  if (spec.yLabel && !horizontal) {
    out.push(`<text x="0" y="${r1(top + sm)}" class="muted small">${esc(spec.yLabel)}</text>`)
    top += sm * 1.6
  }
  top += sm * 0.6

  // Value range.
  let lo = 0
  let hi = 0
  if (numericX) {
    const ys = spec.points!.flatMap(s => s.points.map(p => p[1])).filter(Number.isFinite)
    lo = ys.length ? Math.min(...ys) : 0
    hi = ys.length ? Math.max(...ys) : 1
    if (spec.type === 'area') lo = Math.min(lo, 0)
  } else if (stacked) {
    spec.labels.forEach((_, i) => {
      let pos = 0
      let neg = 0
      for (const s of spec.series) {
        const v = s.values[i] ?? 0
        if (v >= 0) pos += v
        else neg += v
      }
      hi = Math.max(hi, pos)
      lo = Math.min(lo, neg)
    })
  } else {
    const vs = spec.series.flatMap(s => s.values)
    hi = Math.max(0, ...vs)
    lo = Math.min(0, ...vs)
    if (spec.type === 'line') {
      lo = Math.min(...vs)
      hi = Math.max(...vs)
      if (lo > 0 && lo < hi * 0.4) lo = 0
    }
  }
  if (spec.min !== undefined) lo = spec.min
  if (spec.max !== undefined) hi = spec.max
  if (hi < lo) [lo, hi] = [hi, lo]
  const ticks = niceTicks(lo, hi)
  const step = (ticks[1] ?? 1) - (ticks[0] ?? 0)
  const vMin = ticks[0] ?? lo
  const vMax = ticks[ticks.length - 1] ?? hi
  const compact = Math.max(Math.abs(vMin), Math.abs(vMax)) >= 1e4
  const tickText = (v: number) => fmt(v, step, compact)

  // x range for numeric points.
  let xTicks: number[] = []
  let xMin = 0
  let xMax = 1
  if (numericX) {
    const xs = spec.points!.flatMap(s => s.points.map(p => p[0]))
    if (spec.xRange) {
      ;[xMin, xMax] = spec.xRange
      const eps = (xMax - xMin) * 1e-9
      xTicks = niceTicks(xMin, xMax, 7).filter(t => t >= xMin - eps && t <= xMax + eps)
    } else {
      xTicks = niceTicks(Math.min(...xs), Math.max(...xs), 6)
      xMin = xTicks[0] ?? 0
      xMax = xTicks[xTicks.length - 1] ?? 1
    }
  }
  const xStep = (xTicks[1] ?? 1) - (xTicks[0] ?? 0)

  // Margins.
  const valueLabelsW = Math.max(...ticks.map(t => textWidth(tickText(t), sm)))
  const catLabelsW = numericX ? 0 : Math.max(...spec.labels.map(l => textWidth(l, sm)))
  const left = horizontal ? Math.min(catLabelsW, spec.width * 0.4) + 12 : valueLabelsW + 10
  const lastTick = horizontal ? textWidth(tickText(vMax), sm) / 2 : numericX ? textWidth(fmt(xMax, xStep), sm) / 2 : 0
  const right = Math.max(12, lastTick + 4)
  const plotW = spec.width - left - right
  const n = numericX ? 0 : spec.labels.length
  const band = horizontal ? 0 : plotW / Math.max(1, n)
  const rotate = !horizontal && !numericX && catLabelsW > band - 6
  let bottom = sm * 1.8
  if (rotate) bottom = Math.min(catLabelsW, 140) * 0.64 + sm * 1.4
  if (spec.xLabel) bottom += sm * 1.6
  const plotH = spec.height - top - bottom
  if (plotH < 40) throw new Error('the chart is too small for its labels: raise "height"')

  const val = (v: number) => (horizontal ? left + ((v - vMin) / (vMax - vMin)) * plotW : top + plotH - ((v - vMin) / (vMax - vMin)) * plotH)
  const xNum = (x: number) => left + ((x - xMin) / (xMax - xMin || 1)) * plotW
  const zero = val(clamp(0, vMin, vMax)) // bars grow from 0, or the axis end nearest it

  // Grid and value axis.
  for (const t of ticks) {
    const p = r1(val(t))
    if (horizontal) {
      out.push(`<line x1="${p}" y1="${r1(top)}" x2="${p}" y2="${r1(top + plotH)}" class="${t === 0 ? 'axis' : 'grid'}"/>`)
      out.push(`<text x="${p}" y="${r1(top + plotH + sm * 1.3)}" text-anchor="middle" class="muted small">${esc(tickText(t))}</text>`)
    } else {
      out.push(`<line x1="${r1(left)}" y1="${p}" x2="${r1(left + plotW)}" y2="${p}" class="${t === 0 ? 'axis' : 'grid'}"/>`)
      out.push(`<text x="${r1(left - 8)}" y="${r1(p + sm * 0.35)}" text-anchor="end" class="muted small">${esc(tickText(t))}</text>`)
    }
  }
  if (!ticks.includes(0) || numericX) {
    // A visible baseline when 0 is off the scale (or x is numeric).
    if (horizontal) out.push(`<line x1="${r1(left)}" y1="${r1(top)}" x2="${r1(left)}" y2="${r1(top + plotH)}" class="axis"/>`)
    else out.push(`<line x1="${r1(left)}" y1="${r1(top + plotH)}" x2="${r1(left + plotW)}" y2="${r1(top + plotH)}" class="axis"/>`)
  }

  const barIdx = spec.series.map((s, i) => (s.line ? -1 : i)).filter(i => i >= 0)
  const lineIdx = spec.series.map((s, i) => (s.line || spec.type === 'line' || spec.type === 'area' ? i : -1)).filter(i => i >= 0)
  const ctx: BarCtx = { marks, late, spec, val, zero, sm, compact, barIdx, labelled: barIdx.length === 1 && lineIdx.length === 0, hist: isHist }

  if (numericX) {
    for (const t of xTicks) {
      out.push(`<text x="${r1(xNum(t))}" y="${r1(top + plotH + sm * 1.3)}" text-anchor="middle" class="muted small">${esc(fmt(t, xStep))}</text>`)
    }
    spec.points!.forEach((s, i) => {
      const cls = i + 1
      const pts = s.points.map(([x, y]) => [r1(xNum(x)), Number.isFinite(y) ? r1(val(y)) : NaN] as const)
      if (spec.type === 'scatter') {
        s.points.forEach(([x, y], j) => {
          const [cx, cy] = pts[j]!
          if (Number.isFinite(cy)) marks.push(`<circle cx="${cx}" cy="${cy}" r="4" class="s${cls}" fill-opacity="0.85">${tip(`${s.name}: (${fmt(x)}, ${fmt(y)})`)}</circle>`)
        })
        return
      }
      const tips = s.points.map(([x, y]) => `${s.name}: (${fmt(x)}, ${fmt(y)})`)
      line(marks, pts, cls, spec.type === 'area', r1(zero), tips)
    })
  } else if (horizontal) {
    const bandH = plotH / n
    const inner = bandH * 0.72
    spec.labels.forEach((label, i) => {
      const y0 = top + i * bandH + (bandH - inner) / 2
      out.push(`<text x="${r1(left - 8)}" y="${r1(top + i * bandH + bandH / 2 + sm * 0.35)}" text-anchor="end" class="small">${esc(clip(label, left - 10, sm))}</text>`)
      bars(ctx, i, y0, inner, stacked, 'h')
    })
  } else {
    const inner = isHist ? Math.max(1, band - 2) : band * 0.72
    spec.labels.forEach((label, i) => {
      const x0 = left + i * band + (band - inner) / 2
      const cx = r1(left + i * band + band / 2)
      if (spec.type === 'column' || isHist || stacked) bars(ctx, i, x0, inner, stacked, 'v')
      const ly = r1(top + plotH + sm * 1.3)
      if (rotate) {
        out.push(`<text x="${cx}" y="${ly}" text-anchor="end" transform="rotate(-38 ${cx} ${ly})" class="small">${esc(clip(label, 140, sm))}</text>`)
      } else {
        out.push(`<text x="${cx}" y="${ly}" text-anchor="middle" class="small">${esc(label)}</text>`)
      }
    })
    if (lineIdx.length) {
      const xAt = (i: number) => (n === 1 ? left + plotW / 2 : left + band / 2 + i * band)
      for (const si of lineIdx) {
        const s = spec.series[si]!
        const pts = s.values.map((v, i) => [r1(xAt(i)), r1(val(v))] as const)
        const tips = s.values.map((v, i) => tipText(spec.labels[i] ?? '', s.name, fmt(v)))
        line(marks, pts, si + 1, spec.type === 'area', r1(zero), tips)
      }
    }
  }

  if (spec.xLabel) {
    late.push(`<text x="${r1(left + plotW / 2)}" y="${r1(spec.height - sm * 0.4)}" text-anchor="middle" class="muted small">${esc(spec.xLabel)}</text>`)
  }
  if (spec.yLabel && horizontal) {
    late.push(`<text x="${r1(left + plotW)}" y="${r1(spec.height - sm * 0.4)}" text-anchor="end" class="muted small">${esc(spec.yLabel)}</text>`)
  }
  // Marks are clipped to the plot (with room for dots on its edges), so a
  // fixed range or a plot's poles never draw over the labels.
  const pad = 6
  out.push(
    `<clipPath id="plot"><rect x="${r1(left - pad)}" y="${r1(top - pad)}" width="${r1(plotW + pad * 2)}" height="${r1(plotH + pad * 2)}"/></clipPath>`,
    `<g clip-path="url(#plot)">${marks.join('')}</g>`,
    ...late,
  )
  return svgDoc(spec.width, spec.height, out)
}

// One line series, broken where a y is not finite; dots (with tooltips) when
// there are few enough points to read them.
function line(out: string[], pts: readonly (readonly [number, number])[], cls: number, area: boolean, base: number, tips: readonly string[] = []) {
  const runs: (readonly [number, number])[][] = [[]]
  for (const p of pts) {
    if (Number.isFinite(p[1])) runs[runs.length - 1]!.push(p)
    else if (runs[runs.length - 1]!.length) runs.push([])
  }
  for (const run of runs) {
    if (!run.length) continue
    const d = run.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')
    if (area && run.length > 1) {
      out.push(`<path d="${d}L${run[run.length - 1]![0]} ${base}L${run[0]![0]} ${base}Z" class="s${cls}" fill-opacity="0.18"/>`)
    }
    out.push(`<path d="${d}" class="l${cls}"/>`)
  }
  if (pts.length <= 16) {
    pts.forEach(([x, y], i) => {
      if (Number.isFinite(y)) out.push(`<circle cx="${x}" cy="${y}" r="4" class="s${cls}">${tips[i] ? tip(tips[i]!) : ''}</circle>`)
    })
  }
}

type BarCtx = {
  marks: string[]
  late: string[]
  spec: Spec
  val: (v: number) => number
  zero: number
  sm: number
  compact: boolean
  barIdx: number[]
  labelled: boolean // one bar series and no lines: values printed on the bars
  hist: boolean
}

function bars(c: BarCtx, i: number, start: number, inner: number, stacked: boolean, o: 'v' | 'h') {
  const { spec, val, zero, sm, compact, marks, late } = c
  const label = spec.labels[i] ?? ''
  const radius = c.hist ? 2 : 4
  const gap = 2
  if (stacked) {
    let pos = 0
    let neg = 0
    const segs = spec.series.map((s, si) => {
      const v = s.values[i] ?? 0
      const from = v >= 0 ? pos : neg
      const to = from + v
      if (v >= 0) pos = to
      else neg = to
      return { si, from, to, v }
    })
    // Only the outermost segment on each side gets the rounded data end.
    const lastPos = [...segs].reverse().find(s => s.v > 0)?.si
    const lastNeg = [...segs].reverse().find(s => s.v < 0)?.si
    for (const s of segs) {
      if (s.v === 0) continue
      const a = val(s.from)
      const b = val(s.to)
      const isEnd = s.si === (s.v > 0 ? lastPos : lastNeg)
      const lo = Math.min(a, b)
      const len = Math.abs(b - a) - (isEnd ? 0 : gap)
      const offset = o === 'v' ? (s.v > 0 && !isEnd ? gap : 0) : (s.v < 0 && !isEnd ? gap : 0)
      const t = tip(tipText(label, spec.series[s.si]?.name ?? '', fmt(s.v)))
      if (o === 'v') {
        const dir = s.v > 0 ? 'up' : 'down'
        const y = s.v > 0 ? lo + offset : lo
        marks.push(`<path d="${barPath(start, y, inner, len, dir, isEnd ? radius : 0)}" class="s${s.si + 1}">${t}</path>`)
      } else {
        const dir = s.v > 0 ? 'right' : 'left'
        const x = s.v > 0 ? lo : lo + offset
        marks.push(`<path d="${barPath(x, start, len, inner, dir, isEnd ? radius : 0)}" class="s${s.si + 1}">${t}</path>`)
      }
    }
    return
  }
  const k = c.barIdx.length
  const w = (inner - gap * (k - 1)) / k
  c.barIdx.forEach((si, bi) => {
    const s = spec.series[si]!
    const v = s.values[i] ?? 0
    const p = val(v)
    const b = start + bi * (w + gap)
    const t = tip(tipText(label, s.name, fmt(v)))
    if (o === 'v') {
      const y = Math.min(p, zero)
      marks.push(`<path d="${barPath(b, y, w, Math.abs(zero - p), p <= zero ? 'up' : 'down', radius)}" class="s${si + 1}">${t}</path>`)
      if (c.labelled && spec.labels.length <= 14) {
        const ty = p <= zero ? p - sm * 0.45 : p + sm * 1.15
        late.push(`<text x="${r1(b + w / 2)}" y="${r1(ty)}" text-anchor="middle" class="muted small">${esc(fmt(v, 0, compact))}</text>`)
      }
    } else {
      const x = Math.min(p, zero)
      marks.push(`<path d="${barPath(x, b, Math.abs(zero - p), w, p >= zero ? 'right' : 'left', radius)}" class="s${si + 1}">${t}</path>`)
      if (c.labelled && spec.labels.length <= 20) {
        const tx = p >= zero ? p + 6 : p - 6
        late.push(`<text x="${r1(tx)}" y="${r1(b + w / 2 + sm * 0.35)}" text-anchor="${p >= zero ? 'start' : 'end'}" class="muted small">${esc(fmt(v, 0, compact))}</text>`)
      }
    }
  })
}

// ---- Box plot -----------------------------------------------------------------

function boxPlot(spec: Spec, px: number): string {
  const out: string[] = []
  const sm = px * 0.85
  const boxes = spec.boxes ?? []
  let top = header(spec, [], px, out, false)
  if (spec.yLabel || spec.unit) {
    out.push(`<text x="0" y="${r1(top + sm)}" class="muted small">${esc(spec.yLabel ?? spec.unit ?? '')}</text>`)
    top += sm * 1.6
  }
  top += sm * 0.6
  const all = boxes.flatMap(b => [b.lo, b.hi, ...b.outliers])
  const ticks = niceTicks(spec.min ?? Math.min(...all), spec.max ?? Math.max(...all))
  const step = (ticks[1] ?? 1) - (ticks[0] ?? 0)
  const vMin = ticks[0] ?? 0
  const vMax = ticks[ticks.length - 1] ?? 1
  const compact = Math.max(Math.abs(vMin), Math.abs(vMax)) >= 1e4
  const left = Math.max(...ticks.map(t => textWidth(fmt(t, step, compact), sm))) + 10
  const plotW = spec.width - left - 12
  const band = plotW / Math.max(1, boxes.length)
  const catW = Math.max(...boxes.map(b => textWidth(b.name, sm)))
  const rotate = catW > band - 6
  const bottom = (rotate ? Math.min(catW, 140) * 0.64 + sm * 1.4 : sm * 1.8) + (spec.xLabel ? sm * 1.6 : 0)
  const plotH = spec.height - top - bottom
  if (plotH < 40) throw new Error('the chart is too small for its labels: raise "height"')
  const val = (v: number) => top + plotH - ((v - vMin) / (vMax - vMin || 1)) * plotH

  for (const t of ticks) {
    const p = r1(val(t))
    out.push(`<line x1="${r1(left)}" y1="${p}" x2="${r1(left + plotW)}" y2="${p}" class="grid"/>`)
    out.push(`<text x="${r1(left - 8)}" y="${r1(p + sm * 0.35)}" text-anchor="end" class="muted small">${esc(fmt(t, step, compact))}</text>`)
  }
  out.push(`<line x1="${r1(left)}" y1="${r1(top + plotH)}" x2="${r1(left + plotW)}" y2="${r1(top + plotH)}" class="axis"/>`)

  boxes.forEach((b, i) => {
    const cx = left + i * band + band / 2
    const w = Math.min(band * 0.5, 64)
    const x0 = r1(cx - w / 2)
    const [y1, yMed, y3, yLo, yHi] = [val(b.q1), val(b.median), val(b.q3), val(b.lo), val(b.hi)].map(r1) as [number, number, number, number, number]
    const thin = 'style="stroke-width:1.5px"'
    out.push(`<line x1="${r1(cx)}" y1="${yHi}" x2="${r1(cx)}" y2="${y3}" class="l1" ${thin}/>`)
    out.push(`<line x1="${r1(cx)}" y1="${y1}" x2="${r1(cx)}" y2="${yLo}" class="l1" ${thin}/>`)
    for (const y of [yLo, yHi]) out.push(`<line x1="${r1(cx - w / 4)}" y1="${y}" x2="${r1(cx + w / 4)}" y2="${y}" class="l1" ${thin}/>`)
    const stats = `${b.name ? b.name + ': ' : ''}median ${fmt(b.median)}, Q1–Q3 ${fmt(b.q1)}–${fmt(b.q3)}, whiskers ${fmt(b.lo)}–${fmt(b.hi)}, n=${b.n}`
    out.push(`<rect x="${x0}" y="${y3}" width="${r1(w)}" height="${r1(Math.max(1, y1 - y3))}" rx="3" class="s1" fill-opacity="0.22">${tip(stats)}</rect>`)
    out.push(`<rect x="${x0}" y="${y3}" width="${r1(w)}" height="${r1(Math.max(1, y1 - y3))}" rx="3" class="l1" ${thin}/>`)
    out.push(`<line x1="${x0}" y1="${yMed}" x2="${r1(cx + w / 2)}" y2="${yMed}" class="l1" style="stroke-width:2.5px"/>`)
    for (const v of b.outliers) out.push(`<circle cx="${r1(cx)}" cy="${r1(val(v))}" r="3" class="l1" ${thin}>${tip(fmt(v))}</circle>`)
    const ly = r1(top + plotH + sm * 1.3)
    out.push(
      rotate
        ? `<text x="${r1(cx)}" y="${ly}" text-anchor="end" transform="rotate(-38 ${r1(cx)} ${ly})" class="small">${esc(clip(b.name, 140, sm))}</text>`
        : `<text x="${r1(cx)}" y="${ly}" text-anchor="middle" class="small">${esc(b.name)}</text>`,
    )
  })
  if (spec.xLabel) out.push(`<text x="${r1(left + plotW / 2)}" y="${r1(spec.height - sm * 0.4)}" text-anchor="middle" class="muted small">${esc(spec.xLabel)}</text>`)
  return svgDoc(spec.width, spec.height, out)
}

// ---- Heatmap ------------------------------------------------------------------

// Cells shaded in the first series colour by value; with negatives too, the
// second colour carries them (a diverging scale around 0).
function heatmap(spec: Spec, px: number): string {
  const out: string[] = []
  const sm = px * 0.85
  const { x, y, values } = spec.heat!
  const top = header(spec, [], px, out, false) + sm * 0.4
  const vs = values.flat().filter((v): v is number => v !== null)
  if (!vs.length) throw new Error('the heatmap has no numeric values')
  const lo = spec.min ?? Math.min(...vs)
  const hi = spec.max ?? Math.max(...vs)
  const diverging = lo < 0 && hi > 0
  const span = diverging ? Math.max(-lo, hi) : hi - lo || 1
  const shade = (v: number) => {
    const t = diverging ? Math.abs(v) / span : (v - lo) / span
    return { cls: diverging && v < 0 ? 's2' : 's1', a: clamp(0.08 + 0.92 * t, 0.08, 1) }
  }

  // Row labels end at the cells, so they get room for wide glyphs (M, W).
  const left = Math.min(Math.max(...y.map(l => textWidth(l, sm) * 1.3)), spec.width * 0.35) + 12
  const cellW = (spec.width - left - 4) / x.length
  const xLabW = Math.max(...x.map(l => textWidth(l, sm)))
  const rotate = xLabW > cellW - 4
  const bottom = (rotate ? Math.min(xLabW, 120) * 0.64 + sm * 1.4 : sm * 1.8) + sm * 2.6 + (spec.xLabel ? sm * 1.6 : 0)
  const height = spec.height || Math.round(clamp(top + y.length * Math.min(32, Math.max(18, cellW)) + bottom, 140, 640))
  const cellH = (height - top - bottom) / y.length
  if (cellH < 6) throw new Error('the heatmap is too short for its rows: raise "height"')
  const compact = Math.max(Math.abs(lo), Math.abs(hi)) >= 1e4
  const showValues = vs.every(v => textWidth(fmt(v, 0, compact), sm) <= cellW - 6) && cellH >= sm * 1.3

  y.forEach((yl, r) => {
    out.push(`<text x="${r1(left - 8)}" y="${r1(top + r * cellH + cellH / 2 + sm * 0.35)}" text-anchor="end" class="small">${esc(clip(yl, left - 10, sm))}</text>`)
    x.forEach((xl, c) => {
      const v = values[r]?.[c] ?? null
      const [cx, cy] = [left + c * cellW, top + r * cellH]
      if (v === null) return
      const { cls, a } = shade(v)
      out.push(`<rect x="${r1(cx + 1)}" y="${r1(cy + 1)}" width="${r1(cellW - 2)}" height="${r1(cellH - 2)}" rx="2" class="${cls}" fill-opacity="${a.toFixed(2)}">${tip(`${yl} · ${xl}: ${fmt(v)}`)}</rect>`)
      if (showValues) {
        // Strong cells take white text; the contrast check fixes any mode where that fails.
        const fill = a > 0.55 ? ' fill="#ffffff"' : ''
        out.push(`<text x="${r1(cx + cellW / 2)}" y="${r1(cy + cellH / 2 + sm * 0.35)}" text-anchor="middle" class="small"${fill}>${esc(fmt(v, 0, compact))}</text>`)
      }
    })
  })
  const ly = top + y.length * cellH + sm * 1.3
  x.forEach((xl, c) => {
    const cx = r1(left + c * cellW + cellW / 2)
    out.push(
      rotate
        ? `<text x="${cx}" y="${r1(ly)}" text-anchor="end" transform="rotate(-38 ${cx} ${r1(ly)})" class="small">${esc(clip(xl, 120, sm))}</text>`
        : `<text x="${cx}" y="${r1(ly)}" text-anchor="middle" class="small">${esc(xl)}</text>`,
    )
  })

  // Legend: the scale from low to high.
  const gy = height - sm * 1.4 - (spec.xLabel ? sm * 1.6 : 0)
  const steps = 6
  const gw = Math.min(180, spec.width - left - 120)
  const gx = left
  const from = diverging ? -span : lo
  const to = diverging ? span : hi
  out.push(`<text x="${r1(gx - 6)}" y="${r1(gy + sm * 0.8)}" text-anchor="end" class="muted small">${esc(fmt(from, 0, compact))}</text>`)
  for (let i = 0; i < steps; i++) {
    const v = from + ((to - from) * (i + 0.5)) / steps
    const { cls, a } = shade(v)
    out.push(`<rect x="${r1(gx + (i * gw) / steps)}" y="${r1(gy)}" width="${r1(gw / steps - 1)}" height="${r1(sm)}" class="${cls}" fill-opacity="${a.toFixed(2)}"/>`)
  }
  out.push(`<text x="${r1(gx + gw + 6)}" y="${r1(gy + sm * 0.8)}" class="muted small">${esc(fmt(to, 0, compact))}${spec.unit ? ' ' + esc(spec.unit) : ''}</text>`)
  if (spec.xLabel) out.push(`<text x="${r1(left + (spec.width - left) / 2)}" y="${r1(height - sm * 0.4)}" text-anchor="middle" class="muted small">${esc(spec.xLabel)}</text>`)
  return svgDoc(spec.width, height, out)
}

// ---- Sparkline ----------------------------------------------------------------

function spark(spec: Spec): string {
  const vs = spec.series[0]?.values ?? []
  const { width: w, height: h } = spec
  const lo = spec.min ?? Math.min(...vs)
  const hi = spec.max ?? Math.max(...vs)
  const pad = 3
  const x = (i: number) => r1(pad + (vs.length === 1 ? (w - pad * 2) / 2 : (i * (w - pad * 2)) / (vs.length - 1)))
  const y = (v: number) => r1(h - pad - ((v - lo) / (hi - lo || 1)) * (h - pad * 2))
  const d = vs.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join('')
  const last = vs.length - 1
  return svgDoc(w, h, [
    `<path d="${d}L${x(last)} ${h}L${x(0)} ${h}Z" class="s1" fill-opacity="0.14"/>`,
    `<path d="${d}" class="l1" style="stroke-width:1.5px"/>`,
    `<circle cx="${x(last)}" cy="${y(vs[last] ?? 0)}" r="2.5" class="s1">${tip(`last ${fmt(vs[last] ?? 0)} · min ${fmt(Math.min(...vs))} · max ${fmt(Math.max(...vs))}`)}</circle>`,
  ])
}

// ---- Pie and donut ------------------------------------------------------------

function pie(spec: Spec, px: number): string {
  const out: string[] = []
  const top = header(spec, [], px, out, false)
  let rows = spec.labels.map((label, i) => ({ label, value: spec.series[0]?.values[i] ?? 0 }))
  if (rows.some(r => r.value < 0)) throw new Error('a pie or donut takes no negative values')
  rows = rows.filter(r => r.value > 0)
  if (!rows.length) throw new Error('the pie has nothing above zero')
  if (rows.length > MAX_SERIES) {
    const sorted = [...rows].sort((a, b) => b.value - a.value)
    const kept = sorted.slice(0, MAX_SERIES - 1)
    const rest = sorted.slice(MAX_SERIES - 1).reduce((a, r) => a + r.value, 0)
    rows = [...rows.filter(r => kept.includes(r)), { label: 'Other', value: rest }]
  }
  const total = rows.reduce((a, r) => a + r.value, 0)
  const R = Math.min((spec.height - top - 8) / 2, spec.width * 0.24)
  const inner = spec.type === 'donut' ? R * 0.6 : 0
  const cx = R + 2
  const cy = top + (spec.height - top) / 2
  const gap = rows.length > 1 ? 2 : 0

  let a = -Math.PI / 2
  rows.forEach((r, i) => {
    const sweep = (r.value / total) * Math.PI * 2
    const s = a
    const e = a + sweep
    a = e
    const pct = (r.value / total) * 100
    out.push(`<path d="${wedge(cx, cy, R, inner, s, e, gap)}" class="s${i + 1}">${tip(`${r.label}: ${fmt(r.value)} (${pct < 1 ? '<1' : Math.round(pct)}%)`)}</path>`)
  })
  if (spec.type === 'donut') {
    out.push(`<text x="${r1(cx)}" y="${r1(cy + px * 0.1)}" text-anchor="middle" class="title">${esc(fmt(total))}${spec.unit ? ' ' + esc(spec.unit) : ''}</text>`)
    out.push(`<text x="${r1(cx)}" y="${r1(cy + px * 1.3)}" text-anchor="middle" class="muted small">total</text>`)
  }

  // Legend with shares, right of the pie.
  const lx = cx + R + 28
  const lineH = Math.max(px * 1.7, 22)
  const ly = cy - ((rows.length - 1) * lineH) / 2
  rows.forEach((r, i) => {
    const y = ly + i * lineH
    const pct = (r.value / total) * 100
    out.push(`<rect x="${r1(lx)}" y="${r1(y - 6)}" width="12" height="12" rx="2" class="s${i + 1}"/>`)
    out.push(`<text x="${r1(lx + 20)}" y="${r1(y + px * 0.35)}">${esc(clip(r.label, spec.width - lx - 90, px))}</text>`)
    out.push(`<text x="${r1(spec.width - 4)}" y="${r1(y + px * 0.35)}" text-anchor="end" class="muted small">${pct < 1 && pct > 0 ? '<1' : Math.round(pct)}%</text>`)
  })
  return svgDoc(spec.width, spec.height, out)
}

// One wedge from angle s to e, with a gap of about `gap` px to its neighbours.
function wedge(cx: number, cy: number, R: number, r: number, s: number, e: number, gap: number): string {
  const full = e - s >= Math.PI * 2 - 1e-6
  const pt = (t: number, rad: number) => `${r1(cx + rad * Math.cos(t))} ${r1(cy + rad * Math.sin(t))}`
  if (full) {
    const ring = `M${pt(0, R)}A${R} ${R} 0 1 1 ${pt(Math.PI, R)}A${R} ${R} 0 1 1 ${pt(0, R)}Z`
    return r ? ring + `M${pt(0, r)}A${r} ${r} 0 1 0 ${pt(Math.PI, r)}A${r} ${r} 0 1 0 ${pt(0, r)}Z` : ring
  }
  const padO = gap / 2 / R
  const padI = r ? gap / 2 / r : 0
  const so = s + padO
  const eo = e - padO
  const large = eo - so > Math.PI ? 1 : 0
  if (!r) {
    // Pull the apex out along the bisector so the gap keeps its width.
    const mid = (s + e) / 2
    const off = gap / 2 / Math.max(Math.sin((e - s) / 2), 0.05)
    const ax = r1(cx + Math.min(off, R / 3) * Math.cos(mid))
    const ay = r1(cy + Math.min(off, R / 3) * Math.sin(mid))
    return `M${ax} ${ay}L${pt(so, R)}A${R} ${R} 0 ${large} 1 ${pt(eo, R)}Z`
  }
  const si = s + padI
  const ei = e - padI
  const largeI = ei - si > Math.PI ? 1 : 0
  return `M${pt(so, R)}A${R} ${R} 0 ${large} 1 ${pt(eo, R)}L${pt(ei, r)}A${r} ${r} 0 ${largeI} 0 ${pt(si, r)}Z`
}

// ---- Entry --------------------------------------------------------------------

// A parsed (or built) spec drawn as standalone SVG, for text of `px` CSS pixels.
export function renderSpec(spec: Spec, px: number): string {
  switch (spec.type) {
    case 'pie':
    case 'donut':
      return pie(spec, px)
    case 'box':
      return boxPlot(spec, px)
    case 'heatmap':
      return heatmap(spec, px)
    case 'spark':
      return spark(spec)
    default:
      return cartesian(spec, px)
  }
}

export function renderChart(src: string, px: number): string {
  return renderSpec(parseChart(src), px)
}
