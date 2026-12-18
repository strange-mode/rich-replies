// Text contrast: find text whose colour is too close to what it sits on, in
// each colour mode the drawing is shown in, and give it a readable colour.
//
// The usual failure: a graph sets a light fillcolor on a node and leaves the
// font colour alone, so the theme paints the label in the dark mode's light
// text colour, light on light. A colour the graph names itself is moved toward
// black or white only as far as it needs to read, so it keeps its hue.

import type { ColorMode } from '../types'
import { SENTINEL, THEME } from './lib'

export type Rgb = [number, number, number]

// WCAG AA for body text.
export const MIN_CONTRAST = 4.5

// What a transparent drawing sits on in each mode.
export const PAGE: Record<'light' | 'dark', string> = { light: '#ffffff', dark: '#1e1e1e' }

type Shade = 'light' | 'dark'
const shadesOf = (mode: ColorMode): Shade[] => (mode === 'auto' ? ['light', 'dark'] : [mode])

// ---- Colours ---------------------------------------------------------------

const NAMED: Record<string, string> = Object.fromEntries(
  (
    'aliceblue:f0f8ff,antiquewhite:faebd7,aqua:00ffff,aquamarine:7fffd4,azure:f0ffff,beige:f5f5dc,bisque:ffe4c4,' +
    'black:000000,blanchedalmond:ffebcd,blue:0000ff,blueviolet:8a2be2,brown:a52a2a,burlywood:deb887,cadetblue:5f9ea0,' +
    'chartreuse:7fff00,chocolate:d2691e,coral:ff7f50,cornflowerblue:6495ed,cornsilk:fff8dc,crimson:dc143c,cyan:00ffff,' +
    'darkblue:00008b,darkcyan:008b8b,darkgoldenrod:b8860b,darkgray:a9a9a9,darkgreen:006400,darkgrey:a9a9a9,' +
    'darkkhaki:bdb76b,darkmagenta:8b008b,darkolivegreen:556b2f,darkorange:ff8c00,darkorchid:9932cc,darkred:8b0000,' +
    'darksalmon:e9967a,darkseagreen:8fbc8f,darkslateblue:483d8b,darkslategray:2f4f4f,darkslategrey:2f4f4f,' +
    'darkturquoise:00ced1,darkviolet:9400d3,deeppink:ff1493,deepskyblue:00bfff,dimgray:696969,dimgrey:696969,' +
    'dodgerblue:1e90ff,firebrick:b22222,floralwhite:fffaf0,forestgreen:228b22,fuchsia:ff00ff,gainsboro:dcdcdc,' +
    'ghostwhite:f8f8ff,gold:ffd700,goldenrod:daa520,gray:808080,green:008000,greenyellow:adff2f,grey:808080,' +
    'honeydew:f0fff0,hotpink:ff69b4,indianred:cd5c5c,indigo:4b0082,ivory:fffff0,khaki:f0e68c,lavender:e6e6fa,' +
    'lavenderblush:fff0f5,lawngreen:7cfc00,lemonchiffon:fffacd,lightblue:add8e6,lightcoral:f08080,lightcyan:e0ffff,' +
    'lightgoldenrodyellow:fafad2,lightgray:d3d3d3,lightgreen:90ee90,lightgrey:d3d3d3,lightpink:ffb6c1,' +
    'lightsalmon:ffa07a,lightseagreen:20b2aa,lightskyblue:87cefa,lightslategray:778899,lightslategrey:778899,' +
    'lightsteelblue:b0c4de,lightyellow:ffffe0,lime:00ff00,limegreen:32cd32,linen:faf0e6,magenta:ff00ff,maroon:800000,' +
    'mediumaquamarine:66cdaa,mediumblue:0000cd,mediumorchid:ba55d3,mediumpurple:9370db,mediumseagreen:3cb371,' +
    'mediumslateblue:7b68ee,mediumspringgreen:00fa9a,mediumturquoise:48d1cc,mediumvioletred:c71585,' +
    'midnightblue:191970,mintcream:f5fffa,mistyrose:ffe4e1,moccasin:ffe4b5,navajowhite:ffdead,navy:000080,' +
    'oldlace:fdf5e6,olive:808000,olivedrab:6b8e23,orange:ffa500,orangered:ff4500,orchid:da70d6,palegoldenrod:eee8aa,' +
    'palegreen:98fb98,paleturquoise:afeeee,palevioletred:db7093,papayawhip:ffefd5,peachpuff:ffdab9,peru:cd853f,' +
    'pink:ffc0cb,plum:dda0dd,powderblue:b0e0e6,purple:800080,rebeccapurple:663399,red:ff0000,rosybrown:bc8f8f,' +
    'royalblue:4169e1,saddlebrown:8b4513,salmon:fa8072,sandybrown:f4a460,seagreen:2e8b57,seashell:fff5ee,' +
    'sienna:a0522d,silver:c0c0c0,skyblue:87ceeb,slateblue:6a5acd,slategray:708090,slategrey:708090,snow:fffafa,' +
    'springgreen:00ff7f,steelblue:4682b4,tan:d2b48c,teal:008080,thistle:d8bfd8,tomato:ff6347,turquoise:40e0d0,' +
    'violet:ee82ee,wheat:f5deb3,white:ffffff,whitesmoke:f5f5f5,yellow:ffff00,yellowgreen:9acd32'
  )
    .split(',')
    .map(pair => pair.split(':') as [string, string]),
)

// #rgb, #rgba, #rrggbb, #rrggbbaa, rgb()/rgba() or a CSS name; null for none,
// transparent, currentColor, url(…) and anything else not one fixed colour.
export function parseColor(value: string): { rgb: Rgb; alpha: number } | null {
  let v = value.trim().toLowerCase()
  if (NAMED[v]) v = '#' + NAMED[v]
  let m = /^#([0-9a-f]{3,4})$/.exec(v)
  if (m) v = '#' + [...(m[1] ?? '')].map(c => c + c).join('')
  m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/.exec(v)
  if (m) {
    const n = parseInt(m[1] ?? '0', 16)
    return { rgb: [(n >> 16) & 255, (n >> 8) & 255, n & 255], alpha: m[2] ? parseInt(m[2], 16) / 255 : 1 }
  }
  m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/.exec(v)
  if (m) {
    const a = m[4] === undefined ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4])
    return { rgb: [Number(m[1]), Number(m[2]), Number(m[3])], alpha: Math.max(0, Math.min(1, a)) }
  }
  return null
}

const rgbOf = (hex: string): Rgb => parseColor(hex)?.rgb ?? [0, 0, 0]

export const toHex = (c: Rgb) => '#' + c.map(x => Math.round(x).toString(16).padStart(2, '0')).join('')

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

export function luminance([r, g, b]: Rgb): number {
  const lin = (x: number) => {
    const s = x / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

export function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (hi + 0.05) / (lo + 0.05)
}

// The text colour moved toward black or white just far enough to reach the
// target ratio: whichever pole gets there with the smaller change, so the hue
// survives where it can. Contrast is not monotonic along a mix that crosses
// the background's luminance, hence a scan rather than a bisection.
export function readable(text: Rgb, bg: Rgb, target = MIN_CONTRAST): Rgb {
  if (contrast(text, bg) >= target) return text
  let best: { t: number; c: Rgb } | null = null
  for (const pole of [[0, 0, 0], [255, 255, 255]] as Rgb[]) {
    if (contrast(pole, bg) < target) continue
    for (let i = 1; i <= 100; i++) {
      const c = mix(text, pole, i / 100)
      if (contrast(c, bg) >= target) {
        if (!best || i / 100 < best.t) best = { t: i / 100, c }
        break
      }
    }
  }
  if (best) return best.c
  return contrast([0, 0, 0], bg) >= contrast([255, 255, 255], bg) ? [0, 0, 0] : [255, 255, 255]
}

// ---- Drawings --------------------------------------------------------------

const attr = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1]
const num = (tag: string, name: string) => {
  const v = attr(tag, name)
  return v !== undefined && /^-?[\d.]+(px)?$/.test(v.trim()) ? parseFloat(v) : undefined
}

// A filled shape's colour as seen in each mode: a translucent fill is mixed
// over the page, and the theme's own node fill counts as the page. A theme
// class (s1…s8) stands for that series colour in each mode.
function backdropOf(tag: string): ((s: Shade) => Rgb) | null {
  const fill = attr(tag, 'fill')
  const series = /\bclass="[^"]*\bs([1-8])\b/.exec(tag)?.[1]
  const opacity = Number(attr(tag, 'fill-opacity') ?? attr(tag, 'opacity') ?? 1)
  const alphaOf = (a: number) => a * (Number.isFinite(opacity) ? opacity : 1)
  if (series) {
    if (alphaOf(1) < 0.05) return null
    return s => mix(rgbOf(PAGE[s]), rgbOf(THEME[s][`s${series}`] ?? PAGE[s]), alphaOf(1))
  }
  // The line colour as a fill is a table's hairline rule, not a background.
  if (!fill || fill === SENTINEL.nodeFill || fill === SENTINEL.nodeLine) return null
  const c = parseColor(fill)
  if (!c || alphaOf(c.alpha) < 0.05) return null
  return s => mix(rgbOf(PAGE[s]), c.rgb, alphaOf(c.alpha))
}

// A text's colour in each mode, or null when the theme's CSS colours it in a
// way the page already suits, or it has no single colour.
function textColorOf(tag: string, flavour: 'graphviz' | 'svg'): ((s: Shade) => Rgb) | null {
  const fill = attr(tag, 'fill')
  if (flavour === 'svg') {
    // Unset or classed text is themed; only a colour Claude wrote is checked.
    if (!fill || /\bclass="[^"]*\b(s[1-8]|muted)\b/.test(tag)) return null
  }
  if (!fill || fill === 'black') return s => rgbOf(THEME[s].fg)
  if (fill === SENTINEL.edgeText) return s => rgbOf(THEME[s].muted)
  const c = parseColor(fill)
  return c && c.alpha > 0 ? () => c.rgb : null
}

function hash(text: string): string {
  let h = 5381
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0
  return (h >>> 0).toString(36)
}

export type ContrastFix = { svg: string; css: string; fixed: number }

type Box = { x: number; y: number; w: number; h: number; color: (s: Shade) => Rgb }

// Walks the drawing's shapes and text in order. In Graphviz output a node or
// cluster is a flat <g> whose first filled shape is what its label sits on,
// and edge labels sit on the page. Elsewhere a text sits on the last filled
// <rect> drawn under its anchor point, or on the page; anything under a
// transform is taken to sit on the page. Text that fails gets a class, and
// the CSS gives it a readable colour per mode, after the theme's own rules so
// it wins.
export function fixContrast(svg: string, mode: ColorMode, flavour: 'graphviz' | 'svg'): ContrastFix {
  const shades = shadesOf(mode)
  const prefix = `rr${hash(svg)}-`
  const rules: Record<Shade, string[]> = { light: [], dark: [] }
  let backdrop: ((s: Shade) => Rgb) | null = null
  let inShape = false // inside a node or cluster group, before its first filled shape
  const transformed: boolean[] = [] // the open <g>s: does each move its content?
  const boxes: Box[] = []
  let fixed = 0

  const out = svg.replace(
    /<\/g>|<g\b[^>]*>|<(?:polygon|path|ellipse|rect|circle)\b[^>]*>|<text\b[^>]*>/g,
    tag => {
      if (tag === '</g>') {
        transformed.pop()
        return tag
      }
      if (tag.startsWith('<g')) {
        if (!tag.endsWith('/>')) transformed.push(attr(tag, 'transform') !== undefined)
        const cls = attr(tag, 'class')
        if (flavour === 'graphviz' && cls && /^(node|cluster|edge|graph)$/.test(cls)) {
          backdrop = null
          inShape = cls === 'node' || cls === 'cluster'
        }
        return tag
      }
      const moved = transformed.includes(true) || attr(tag, 'transform') !== undefined
      if (!tag.startsWith('<text')) {
        if (inShape) {
          const b = backdropOf(tag)
          if (b) {
            backdrop = b
            inShape = false
          }
        }
        if (flavour === 'svg' && tag.startsWith('<rect') && !moved) {
          const [x, y, w, h] = [num(tag, 'x') ?? 0, num(tag, 'y') ?? 0, num(tag, 'width'), num(tag, 'height')]
          const color = backdropOf(tag)
          if (w && h && color) boxes.push({ x, y, w, h, color })
        }
        return tag
      }

      const color = textColorOf(tag, flavour)
      if (!color) return tag
      let bg: (s: Shade) => Rgb = backdrop ?? (s => rgbOf(PAGE[s]))
      if (flavour === 'svg' && !moved) {
        const [tx, ty] = [num(tag, 'x'), num(tag, 'y')]
        if (tx !== undefined && ty !== undefined) {
          const under = [...boxes].reverse().find(b => tx >= b.x && tx <= b.x + b.w && ty - 4 >= b.y && ty - 4 <= b.y + b.h)
          if (under) bg = under.color
        }
      }
      const needs = shades.some(s => contrast(color(s), bg(s)) < MIN_CONTRAST)
      if (!needs) return tag

      const name = `${prefix}${fixed++}`
      for (const s of shades) rules[s].push(`text.${name}{fill:${toHex(readable(color(s), bg(s)))}}`)
      const cls = attr(tag, 'class')
      return cls === undefined
        ? tag.replace(/^<text\b/, `<text class="${name}"`)
        : tag.replace(/\sclass="[^"]*"/, ` class="${cls} ${name}"`)
    },
  )

  const css =
    mode === 'auto'
      ? rules.light.join('') + (rules.dark.length ? `@media (prefers-color-scheme: dark){${rules.dark.join('')}}` : '')
      : rules[mode].join('')
  return { svg: out, css, fixed }
}
