// Every drawable kind and how it is drawn. A renderer returns bare SVG plus
// any CSS of its own; draw() then checks text contrast, adds the theme and
// caches the result. Adding a format is one renderer here and its fence name
// in lib.ts.

import type { EngineInterface } from 'claude-code'

import type { ColorMode } from '../types'
import { renderChart } from './chart'
import { fixContrast } from './contrast'
import { dotAttrs, DOT_CSS, exToPx, fromSvgTag, type Kind, shortError, SVG_MAX, themeCss, withStyle } from './lib'
import { mermaidKind, type MermaidKind, mermaidPieToChart, mermaidToDot, mermaidXyToChart } from './mermaid'
import { renderPlot } from './plot'
import { renderSequence, sequenceCss } from './sequence'
import { texToSvg } from './vendor/mathjax.js'
import { makeViz, type Viz } from './vendor/viz.js'

// Renderers never see the engine: it traces $ statically and refuses one
// passed through a table. One that needs Graphviz returns `{ dot }` instead,
// and draw() lays it out.
export type Ctx = { px: number; mode: ColorMode }

export type Rendered = {
  svg: string
  /** CSS after the theme's, for this renderer's own classes. */
  css?: string
  /** How the contrast check reads the markup; 'svg' unless Graphviz drew it. */
  flavour?: 'graphviz' | 'svg'
  width?: number
  height?: number
}

export type Drawn = { svg: string; width?: number; height?: number } | { error: string }

type Renderer = {
  /** What the fallback note calls it: "Chart not drawn: …". */
  noun: string
  render: (src: string, ctx: Ctx) => Rendered | { dot: string }
}

// ---- Graphviz -----------------------------------------------------------------

// Graphviz compiles once per load, on the first diagram.
let vizP: Promise<Viz> | null = null
function vizOf($: EngineInterface): Promise<Viz> {
  vizP ??= makeViz($).catch((err: unknown) => {
    vizP = null
    throw err
  })
  return vizP
}

async function graphviz($: EngineInterface, src: string, ctx: Ctx): Promise<Rendered> {
  const viz = await vizOf($)
  // render, not renderString: a label Graphviz cannot read is dropped from the
  // drawing with only an error in the list, so any error fails the drawing.
  const result = viz.render(src, { format: 'svg', ...dotAttrs(ctx.px) })
  const errors = result.errors.filter(e => e.level !== 'warning').map(e => e.message.trim())
  if (result.status !== 'success' || !result.output || errors.length) throw new Error(errors.slice(0, 2).join(' ') || 'Graphviz could not lay out the graph')
  return { svg: fromSvgTag(result.output), css: DOT_CSS, flavour: 'graphviz' }
}

// ---- The table ----------------------------------------------------------------

const chart = (json: string, ctx: Ctx): Rendered => ({ svg: renderChart(json, ctx.px) })

const MERMAID: Record<MermaidKind, (src: string, ctx: Ctx) => Rendered | { dot: string }> = {
  flowchart: src => ({ dot: mermaidToDot(src) }),
  class: src => ({ dot: mermaidToDot(src) }),
  er: src => ({ dot: mermaidToDot(src) }),
  state: src => ({ dot: mermaidToDot(src) }),
  sequence: (src, ctx) => ({ svg: renderSequence(src, ctx.px), css: sequenceCss(ctx.px) }),
  pie: (src, ctx) => chart(mermaidPieToChart(src), ctx),
  xychart: (src, ctx) => chart(mermaidXyToChart(src), ctx),
}

export const RENDERERS: Record<Kind, Renderer> = {
  math: { noun: 'Math', render: (src, ctx) => exToPx(texToSvg(src, true), ctx.px) },
  dot: { noun: 'Diagram', render: src => ({ dot: src }) },
  mermaid: { noun: 'Diagram', render: (src, ctx) => MERMAID[mermaidKind(src)](src, ctx) },
  chart: { noun: 'Chart', render: chart },
  plot: { noun: 'Plot', render: (src, ctx) => ({ svg: renderPlot(src, ctx.px) }) },
  svg: { noun: 'SVG', render: src => ({ svg: fromSvgTag(src) }) },
}

// ---- Drawing ------------------------------------------------------------------

// Drawings by kind, colour mode, size and source: a redraw of the transcript
// does not typeset again.
const cache = new Map<string, Drawn>()
function remember(key: string, drawn: Drawn): Drawn {
  cache.set(key, drawn)
  if (cache.size > 300) cache.delete(cache.keys().next().value as string)
  return drawn
}

export async function draw($: EngineInterface, kind: Kind, src: string, ctx: Ctx): Promise<Drawn> {
  const key = `${kind}\u0000${ctx.mode}\u0000${ctx.px}\u0000${src}`
  const hit = cache.get(key)
  if (hit) return hit
  try {
    const first = RENDERERS[kind].render(src, ctx)
    const out = 'dot' in first ? await graphviz($, first.dot, ctx) : first
    // Labels left unreadable on what they sit on get a colour that reads.
    const fix = fixContrast(out.svg, ctx.mode, out.flavour ?? 'svg')
    const svg = withStyle(fix.svg, themeCss(ctx.mode, ctx.px) + (out.css ?? '') + fix.css)
    if (svg.length > SVG_MAX) throw new Error(`the drawing is ${Math.round(svg.length / 1024)} KB, over the 128 KB limit`)
    return remember(key, { svg, width: out.width, height: out.height })
  } catch (err) {
    return remember(key, { error: shortError(err) })
  }
}
