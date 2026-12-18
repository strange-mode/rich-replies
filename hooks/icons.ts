// The icons on a drawing's hover controls (0.6.0): small line icons in the
// theme's muted colour, and a spinner turned by SMIL, which runs even where
// the surface draws the Svg as an image.

import type { ColorMode } from '../types'
import { THEME } from './lib'

export type Icon = 'open' | 'save' | 'copy' | 'ok' | 'fail' | 'busy'

const PATHS: Record<Exclude<Icon, 'busy'>, string> = {
  // Out of a box: opens elsewhere.
  open: 'M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6',
  // Down into a tray.
  save: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  // Two sheets.
  copy: 'M11 9h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1',
  ok: 'M20 6 9 17l-5-5',
  fail: 'M18 6 6 18M6 6l12 12',
}

// The glyph draws at ~23px (1.5x the first 18px icons); the 3.5-unit margin
// leaves a ~7px gap between neighbours.
export const ICON_PX = 30

function stroke(mode: ColorMode): string {
  const css = (s: 'light' | 'dark') => `.i{stroke:${THEME[s].muted}}.ok{stroke:${THEME[s].s3}}.fail{stroke:#d64545}`
  if (mode !== 'auto') return css(mode)
  return `${css('light')}@media (prefers-color-scheme: dark){${css('dark')}}`
}

export function iconSvg(icon: Icon, mode: ColorMode): string {
  const cls = icon === 'ok' ? 'i ok' : icon === 'fail' ? 'i fail' : 'i'
  const body =
    icon === 'busy'
      ? `<g class="i"><circle cx="12" cy="12" r="8.5" opacity=".25"/><path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur=".8s" repeatCount="indefinite"/></path></g>`
      : `<path class="${cls}" d="${PATHS[icon]}"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3.5 -3.5 31 31" width="${ICON_PX}" height="${ICON_PX}"><style>${stroke(mode)}*{fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}</style>${body}</svg>`
}
