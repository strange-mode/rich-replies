// The page Open shows in the default browser: the drawing inline (so its
// <title> tooltips work on hover), on the theme's background, with wheel-zoom
// around the pointer, drag-to-pan, Fit and 1:1.
//
// A drawing's markup comes from a reply, so it is not trusted here. The page
// gets it as a string, parses it as XML, drops everything that is not a plain
// SVG element, and its policy runs no script but this page's own (by a nonce
// made per page) and loads nothing from the network.

import type { ColorMode } from '../types'
import { esc } from './svg'

const BG = { light: '#ffffff', dark: '#1e1e1e' }
const FG = { light: '#191919', dark: '#efefef' }

function colours(mode: ColorMode): string {
  const vars = (s: 'light' | 'dark') => `--bg:${BG[s]};--fg:${FG[s]}`
  if (mode !== 'auto') return `:root{${vars(mode)}}`
  return `:root{${vars('light')}}@media (prefers-color-scheme: dark){:root{${vars('dark')}}}`
}

const SCRIPT = `
const stage = document.getElementById('stage'), view = document.getElementById('view')
const zoom = document.getElementById('zoom')
const doc = new DOMParser().parseFromString(source, 'image/svg+xml')
for (const el of [...doc.querySelectorAll('*')]) {
  if (el.namespaceURI !== 'http://www.w3.org/2000/svg' || /^(script|foreignObject)$/i.test(el.localName)) el.remove()
}
const svg = document.importNode(doc.documentElement, true)
stage.append(svg)
const own = { w: svg.width.baseVal.value || svg.getBoundingClientRect().width, h: svg.height.baseVal.value || svg.getBoundingClientRect().height }
let s = 1, x = 0, y = 0
const apply = () => { stage.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')'; zoom.textContent = Math.round(s * 100) + '%' }
const fit = () => {
  const r = view.getBoundingClientRect()
  s = Math.min((r.width - 32) / own.w, (r.height - 32) / own.h, 4)
  x = (r.width - own.w * s) / 2; y = (r.height - own.h * s) / 2; apply()
}
const at = (k, cx, cy) => { const n = Math.min(Math.max(s * k, 0.1), 20); x = cx - (cx - x) * n / s; y = cy - (cy - y) * n / s; s = n; apply() }
view.addEventListener('wheel', ev => { ev.preventDefault(); const r = view.getBoundingClientRect(); at(Math.exp(-ev.deltaY * 0.0015), ev.clientX - r.left, ev.clientY - r.top) }, { passive: false })
let drag = null
view.addEventListener('pointerdown', ev => { ev.preventDefault(); drag = { px: ev.clientX - x, py: ev.clientY - y }; view.setPointerCapture(ev.pointerId); view.classList.add('drag') })
view.addEventListener('pointermove', ev => { if (drag) { x = ev.clientX - drag.px; y = ev.clientY - drag.py; apply() } })
view.addEventListener('pointerup', () => { drag = null; view.classList.remove('drag') })
const mid = k => { const r = view.getBoundingClientRect(); at(k, r.width / 2, r.height / 2) }
document.getElementById('in').onclick = () => mid(1.25)
document.getElementById('out').onclick = () => mid(0.8)
document.getElementById('fit').onclick = fit
document.getElementById('one').onclick = () => { const r = view.getBoundingClientRect(); s = 1; x = (r.width - own.w) / 2; y = (r.height - own.h) / 2; apply() }
addEventListener('keydown', ev => { if (ev.key === '+' || ev.key === '=') mid(1.25); else if (ev.key === '-') mid(0.8); else if (ev.key === '0') fit() })
addEventListener('resize', fit)
document.body.classList.add('js')
fit()
`

const policy = (script: string) =>
  `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; ${script}base-uri 'none'; form-action 'none'">`

export function viewerHtml(svg: string, title: string, mode: ColorMode): string {
  const nonce = crypto.randomUUID()
  // "<" escaped, so the markup cannot end the script element.
  const source = JSON.stringify(svg).replace(/</g, '\\u003c')
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">${policy(`script-src 'nonce-${nonce}'; `)}<title>${esc(title)}</title>
<style>
${colours(mode)}
html,body{margin:0;height:100%;background:var(--bg);color:var(--fg);font:13px system-ui,-apple-system,'Segoe UI',sans-serif}
#bar{position:fixed;top:8px;right:8px;display:none;gap:4px;align-items:center;z-index:1}
.js #bar{display:flex}
#bar button{font:inherit;color:inherit;background:transparent;border:1px solid color-mix(in srgb,var(--fg) 25%,transparent);border-radius:6px;padding:3px 9px;cursor:pointer}
#bar button:hover{background:color-mix(in srgb,var(--fg) 8%,transparent)}
#zoom{min-width:44px;text-align:right;opacity:.7}
#view{position:fixed;inset:0;overflow:auto}
.js #view{overflow:hidden;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
.js #view.drag{cursor:grabbing}
#stage{padding:16px;display:inline-block}
.js #stage{padding:0;transform-origin:0 0;position:absolute;left:0;top:0}
#stage svg{display:block}
</style></head>
<body>
<div id="bar"><span id="zoom"></span><button id="out" title="Zoom out (-)">−</button><button id="in" title="Zoom in (+)">+</button><button id="fit" title="Fit (0)">Fit</button><button id="one">1:1</button></div>
<div id="view"><div id="stage"></div></div>
<script nonce="${nonce}">const source = ${source}${SCRIPT}</script>
</body></html>
`
}

// The page Save screenshots: the drawing alone on the theme's background,
// padded so labels at the edge are not cut. It is an <img>, as in the reply,
// so nothing in it can run or load.
export const SHOT_PAD = 16
export function shotHtml(svg: string, mode: ColorMode): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8">${policy('')}<style>${colours(mode)}
html,body{margin:0;background:var(--bg)}body{padding:${SHOT_PAD}px;display:inline-block}img{display:block}</style></head><body><img alt="" src="data:image/svg+xml,${encodeURIComponent(svg)}"></body></html>
`
}
