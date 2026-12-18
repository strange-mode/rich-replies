// Helpers every hand-laid renderer shares: escaping, rounding, rough text
// metrics, tick maths and number formatting, and the outer <svg> element.

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// One decimal place: enough for crisp lines, short markup.
export const r1 = (v: number) => Math.round(v * 10) / 10

export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))

// Rough width of text in the UI font: good enough to lay out margins.
export const textWidth = (s: string, px: number) => s.length * px * 0.5

// `s` cut with an ellipsis to fit `maxW`.
export function clip(s: string, maxW: number, px: number): string {
  if (textWidth(s, px) <= maxW) return s
  const n = Math.max(1, Math.floor(maxW / (px * 0.5)) - 1)
  return s.slice(0, n) + '…'
}

// A hover tooltip for an interactive drawing, as a mark's first child.
export const tip = (text: string) => `<title>${esc(text)}</title>`

// Tick values covering [lo, hi] at a 1, 2, 2.5 or 5 step.
export function niceTicks(lo: number, hi: number, count = 5): number[] {
  if (lo === hi) {
    const pad = Math.abs(lo) || 1
    lo -= pad
    hi += pad
  }
  const raw = (hi - lo) / Math.max(1, count - 1)
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = ([1, 2, 2.5, 5, 10].find(m => m * mag >= raw) ?? 10) * mag
  const start = Math.floor(lo / step + 1e-9) * step
  const end = Math.ceil(hi / step - 1e-9) * step
  const out: number[] = []
  for (let v = start; v <= end + step / 2; v += step) out.push(Math.abs(v) < step / 1e6 ? 0 : +v.toPrecision(12))
  return out
}

// 1234 → "1,234", 12345 → "12.3k", 2.5e6 → "2.5M"; decimals as the step needs.
export function fmt(v: number, step = 0, compact = Math.abs(v) >= 1e4): string {
  const a = Math.abs(v)
  if (!compact) return plain(v, step)
  const trim = (s: string) => s.replace(/\.0+$|(\.\d*?)0+$/, '$1')
  if (a >= 1e9) return trim((v / 1e9).toFixed(1)) + 'B'
  if (a >= 1e6) return trim((v / 1e6).toFixed(1)) + 'M'
  if (a >= 1e3) return trim((v / 1e3).toFixed(a >= 1e5 ? 0 : 1)) + 'k'
  return plain(v, step)
}

function plain(v: number, step: number): string {
  const a = Math.abs(v)
  const stepDigits = (String(+step.toFixed(6)).split('.')[1] ?? '').length
  // Ticks keep the step's decimals; a lone value shows up to 2, trailing zeros dropped.
  const decimals = step > 0 ? Math.min(4, stepDigits) : Number.isInteger(v) ? 0 : a < 1 ? 3 : 2
  let fixed = v.toFixed(decimals)
  if (step <= 0 && fixed.includes('.')) fixed = fixed.replace(/0+$/, '').replace(/\.$/, '')
  const [int = '', frac] = fixed.split('.')
  return int.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (frac ? '.' + frac : '')
}

// The standalone document: viewBox equal to its size, 1 unit = 1 CSS px.
export function svgDoc(w: number, h: number, parts: readonly string[]): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${parts.join('')}</svg>`
}
