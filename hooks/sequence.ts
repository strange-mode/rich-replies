// Mermaid sequenceDiagram drawn as SVG: participants and actors, solid and
// dashed messages with filled, open, cross or no heads, self messages,
// activations, notes, autonumber, and loop/alt/opt/par/critical/break frames.
// Classes come from themeCss (lib.ts), so it follows the reader's theme.

import { lines } from './mermaid'
import { esc, r1, textWidth } from './svg'

type Participant = { id: string; label: string; actor: boolean; x: number; w: number }
type Head = 'filled' | 'open' | 'cross' | 'none'
type Msg = { kind: 'msg'; from: string; to: string; text: string; dashed: boolean; head: Head; both: boolean; activate?: boolean; deactivate?: boolean; n?: number }
type Note = { kind: 'note'; pos: 'left' | 'right' | 'over'; who: string[]; text: string }
type Open = { kind: 'open'; frame: string; text: string }
type Else = { kind: 'else'; text: string }
type Close = { kind: 'close' }
type Act = { kind: 'act'; who: string; on: boolean }
type Ev = Msg | Note | Open | Else | Close | Act

const tw = textWidth
const text = (s: string) => s.replace(/<br\s*\/?>/gi, '\n').replace(/#59;/g, ';').trim()

// Longest arrows first.
const ARROWS: [string, boolean, Head, boolean][] = [
  ['<<-->>', true, 'filled', true], ['<<->>', false, 'filled', true],
  ['-->>', true, 'filled', false], ['->>', false, 'filled', false],
  ['--x', true, 'cross', false], ['-x', false, 'cross', false],
  ['--)', true, 'open', false], ['-)', false, 'open', false],
  ['-->', true, 'none', false], ['->', false, 'none', false],
]

function parse(src: string) {
  const ls = lines(src)
  ls.shift()
  const parts = new Map<string, Participant>()
  const order: string[] = []
  const ensure = (id: string, label?: string, actor = false) => {
    let p = parts.get(id)
    if (!p) {
      p = { id, label: label ?? id, actor, x: 0, w: 0 }
      parts.set(id, p)
      order.push(id)
    } else {
      if (label) p.label = label
      if (actor) p.actor = true
    }
    return p
  }
  const evs: Ev[] = []
  let autonumber = 0
  for (const line of ls) {
    if (/^autonumber\b/.test(line)) {
      autonumber = Number(line.split(/\s+/)[1]) || 1
      continue
    }
    if (/^(title|accTitle|accDescr|box|rect|link|links|properties|details|create|destroy)\b/.test(line)) {
      if (/^(box|rect)\b/.test(line)) evs.push({ kind: 'open', frame: '', text: '' })
      continue
    }
    const p = /^(participant|actor)\s+(.+?)(?:\s+as\s+(.+))?$/.exec(line)
    if (p) {
      ensure(p[2]!.trim(), p[3] ? text(p[3]) : undefined, p[1] === 'actor')
      continue
    }
    const act = /^(activate|deactivate)\s+(.+)$/.exec(line)
    if (act) {
      ensure(act[2]!.trim())
      evs.push({ kind: 'act', who: act[2]!.trim(), on: act[1] === 'activate' })
      continue
    }
    const note = /^note\s+(left of|right of|over)\s+([^:]+?)\s*:\s*(.*)$/i.exec(line)
    if (note) {
      const who = note[2]!.split(',').map(s => s.trim()).filter(Boolean)
      who.forEach(w => ensure(w))
      const pos = note[1]!.toLowerCase().startsWith('left') ? 'left' : note[1]!.toLowerCase().startsWith('right') ? 'right' : 'over'
      evs.push({ kind: 'note', pos, who, text: text(note[3]!) })
      continue
    }
    const frame = /^(loop|alt|opt|par|critical|break)\b\s*(.*)$/.exec(line)
    if (frame) {
      evs.push({ kind: 'open', frame: frame[1]!, text: text(frame[2] ?? '') })
      continue
    }
    const els = /^(else|and|option)\b\s*(.*)$/.exec(line)
    if (els) {
      evs.push({ kind: 'else', text: text(els[2] ?? '') })
      continue
    }
    if (line === 'end') {
      evs.push({ kind: 'close' })
      continue
    }
    const msg = parseMessage(line)
    if (msg) {
      ensure(msg.from)
      ensure(msg.to)
      if (autonumber) msg.n = autonumber++
      evs.push(msg)
      continue
    }
    throw new Error(`could not read "${line.slice(0, 40)}"`)
  }
  if (!order.length) throw new Error('the sequence has no participants')
  return { parts, order, evs }
}

function parseMessage(line: string): Msg | null {
  const colon = line.indexOf(':')
  const head = colon < 0 ? line : line.slice(0, colon)
  const body = colon < 0 ? '' : line.slice(colon + 1)
  for (const [op, dashed, kind, both] of ARROWS) {
    const at = head.indexOf(op)
    if (at <= 0) continue
    const from = head.slice(0, at).trim()
    let to = head.slice(at + op.length).trim()
    let activate = false
    let deactivate = false
    if (to.startsWith('+')) {
      activate = true
      to = to.slice(1).trim()
    } else if (to.startsWith('-')) {
      deactivate = true
      to = to.slice(1).trim()
    }
    if (!from || !to) continue
    return { kind: 'msg', from, to, text: text(body), dashed, head: kind, both, activate, deactivate }
  }
  return null
}

export function renderSequence(src: string, px: number): string {
  const { parts, order, evs } = parse(src)
  const sm = px * 0.85
  const out: string[] = []
  const gap = 36
  const boxH = px * 2.4

  // Columns: wide enough for each participant's box and the messages between neighbours.
  const need = new Map<string, number>()
  for (const e of evs) {
    if (e.kind !== 'msg') continue
    const a = order.indexOf(e.from)
    const b = order.indexOf(e.to)
    const lineW = Math.max(...e.text.split('\n').map(l => tw(l, sm))) + 24 + (e.n ? 22 : 0)
    if (a === b) {
      need.set(`self:${a}`, Math.max(need.get(`self:${a}`) ?? 0, lineW + 30))
      continue
    }
    const lo = Math.min(a, b)
    const span = Math.abs(a - b)
    need.set(`${lo}`, Math.max(need.get(`${lo}`) ?? 0, lineW / span))
  }
  for (const e of evs) {
    if (e.kind === 'note' && e.who.length === 1) {
      const i = order.indexOf(e.who[0]!)
      const w = Math.max(...e.text.split('\n').map(l => tw(l, sm))) + 40
      if (e.pos === 'right') need.set(`${i}`, Math.max(need.get(`${i}`) ?? 0, w))
      if (e.pos === 'left' && i > 0) need.set(`${i - 1}`, Math.max(need.get(`${i - 1}`) ?? 0, w))
    }
  }
  let x = 8
  const left0 = Math.max(0, ...evs.filter((e): e is Note => e.kind === 'note' && e.pos === 'left' && order.indexOf(e.who[0]!) === 0).map(e => Math.max(...e.text.split('\n').map(l => tw(l, sm))) + 30))
  order.forEach((id, i) => {
    const p = parts.get(id)!
    p.w = Math.max(tw(p.label, px) + 28, 90)
    if (i === 0) x += Math.max(0, left0 - p.w / 2)
    p.x = x + p.w / 2
    const toNext = Math.max(p.w / 2 + gap, need.get(`${i}`) ?? 0, need.get(`self:${i}`) ?? 0)
    const next = order[i + 1] ? parts.get(order[i + 1]!)! : null
    const nextW = next ? Math.max(tw(next.label, px) + 28, 90) : 0
    x = p.x + Math.max(toNext, p.w / 2 + gap + nextW / 2) - nextW / 2
  })
  const last = parts.get(order[order.length - 1]!)!
  let width = last.x + last.w / 2 + 8
  width = Math.max(width, last.x + (need.get(`self:${order.length - 1}`) ?? 0) + 8)
  for (const e of evs) {
    if (e.kind === 'note' && e.pos === 'right' && e.who[0] === last.id) {
      width = Math.max(width, last.x + Math.max(...e.text.split('\n').map(l => tw(l, sm))) + 40)
    }
  }

  // Rows, top to bottom.
  let y = boxH + 18
  const rows: string[] = []
  const frames: { frame: string; text: string; y: number; seps: { y: number; text: string }[]; lo: number; hi: number }[] = []
  const done: { y0: number; y1: number; frame: string; text: string; seps: { y: number; text: string }[]; lo: number; hi: number; depth: number }[] = []
  const active = new Map<string, number[]>()
  const bars: { id: string; y0: number; y1: number; depth: number }[] = []
  const xOf = (id: string) => parts.get(id)!.x
  const actDepth = (id: string) => (active.get(id) ?? []).length
  const touch = (...ids: string[]) => {
    for (const f of frames) for (const id of ids) {
      const i = order.indexOf(id)
      f.lo = Math.min(f.lo, i)
      f.hi = Math.max(f.hi, i)
    }
  }
  const startAct = (id: string, at: number) => active.set(id, [...(active.get(id) ?? []), at])
  const endAct = (id: string, at: number) => {
    const st = active.get(id) ?? []
    const y0 = st.pop()
    if (y0 !== undefined) bars.push({ id, y0, y1: at, depth: st.length })
    active.set(id, st)
  }

  for (const e of evs) {
    if (e.kind === 'act') {
      if (e.on) startAct(e.who, y - 6)
      else endAct(e.who, y - 6)
      continue
    }
    if (e.kind === 'open') {
      y += e.frame ? px * 0.6 : 0
      frames.push({ frame: e.frame, text: e.text, y, seps: [], lo: Infinity, hi: -Infinity })
      y += e.frame ? px * 2 : 4
      continue
    }
    if (e.kind === 'else') {
      const f = frames[frames.length - 1]
      if (f) {
        y += px * 0.4
        f.seps.push({ y, text: e.text })
        y += px * 1.8
      }
      continue
    }
    if (e.kind === 'close') {
      const f = frames.pop()
      if (f) {
        y += px * 0.6
        done.push({ ...f, y0: f.y, y1: y, depth: frames.length })
        // Frames inside widen the one around them.
        for (const outer of frames) {
          outer.lo = Math.min(outer.lo, f.lo)
          outer.hi = Math.max(outer.hi, f.hi)
        }
        y += px * 0.6
      }
      continue
    }
    if (e.kind === 'note') {
      const ls = e.text.split('\n')
      const h = ls.length * sm * 1.35 + 12
      const tW = Math.max(...ls.map(l => tw(l, sm))) + 20
      let nx: number
      let nw = tW
      if (e.pos === 'over') {
        const xs = e.who.map(xOf)
        const lo = Math.min(...xs)
        const hi = Math.max(...xs)
        nw = Math.max(tW, hi - lo + 40)
        nx = (lo + hi) / 2 - nw / 2
      } else if (e.pos === 'right') nx = xOf(e.who[0]!) + 12
      else nx = xOf(e.who[0]!) - 12 - tW
      touch(...e.who)
      rows.push(`<rect x="${r1(nx)}" y="${r1(y)}" width="${r1(nw)}" height="${r1(h)}" rx="4" class="note"/>`)
      ls.forEach((l, i) => rows.push(`<text x="${r1(nx + nw / 2)}" y="${r1(y + 6 + sm * (i + 1) * 1.2)}" text-anchor="middle" class="small">${esc(l)}</text>`))
      y += h + 14
      continue
    }

    // A message.
    const ls = e.text ? e.text.split('\n') : []
    const labelH = ls.length * sm * 1.3
    y += labelH + 4
    const from = xOf(e.from)
    const to = xOf(e.to)
    touch(e.from, e.to)
    if (e.activate) startAct(e.to, y - 4)
    const off = (id: string, dir: number) => (actDepth(id) ? 5 * dir : 0)
    const cls = `msg${e.dashed ? ' dash' : ''}`
    const marker = e.head === 'filled' ? 'url(#h)' : e.head === 'open' ? 'url(#o)' : e.head === 'cross' ? 'url(#x)' : ''
    const startMarker = e.both ? (e.head === 'filled' ? 'url(#hs)' : '') : ''
    if (e.from === e.to) {
      const sx = from + off(e.from, 1)
      const loopW = 34
      const h = px * 1.4
      rows.push(`<path d="M${r1(sx)} ${r1(y)}H${r1(sx + loopW)}V${r1(y + h)}H${r1(sx + 2)}" class="${cls}"${marker ? ` marker-end="${marker}"` : ''}/>`)
      ls.forEach((l, i) => rows.push(`<text x="${r1(sx + loopW + 6)}" y="${r1(y - labelH + sm * (i + 1) * 1.2 + 4)}" class="small">${esc(l)}</text>`))
      if (e.n) rows.push(num(sx - 2, y, e.n, sm))
      y += h + 14
    } else {
      const dir = to > from ? 1 : -1
      const sx = from + off(e.from, dir)
      const ex = to - off(e.to, dir) - (e.activate ? 5 * dir : 0)
      rows.push(`<line x1="${r1(sx)}" y1="${r1(y)}" x2="${r1(ex)}" y2="${r1(y)}" class="${cls}"${marker ? ` marker-end="${marker}"` : ''}${startMarker ? ` marker-start="${startMarker}"` : ''}/>`)
      const mid = (from + to) / 2
      ls.forEach((l, i) => rows.push(`<text x="${r1(mid)}" y="${r1(y - labelH - 2 + sm * (i + 1) * 1.25)}" text-anchor="middle" class="small">${esc(l)}</text>`))
      if (e.n) rows.push(num(sx, y, e.n, sm))
      y += 16
    }
    if (e.deactivate) endAct(e.from, y - 10)
  }
  for (const [id, st] of active) while (st.length) endAct(id, y)
  const bottom = y + 8

  // Frames behind everything, then lifelines, bars, rows and headers.
  done.sort((a, b) => a.depth - b.depth)
  for (const f of done) {
    const lo = Number.isFinite(f.lo) ? f.lo : 0
    const hi = Number.isFinite(f.hi) ? f.hi : order.length - 1
    const inset = f.depth * 8
    const x0 = Math.max(2, xOf(order[lo]!) - parts.get(order[lo]!)!.w / 2 - 6 + inset)
    const x1 = Math.min(width - 2, xOf(order[hi]!) + Math.max(parts.get(order[hi]!)!.w / 2 + 6, need.get(`self:${hi}`) ?? 0) - inset)
    if (!f.frame) {
      out.push(`<rect x="${r1(x0)}" y="${r1(f.y0)}" width="${r1(x1 - x0)}" height="${r1(f.y1 - f.y0)}" rx="4" class="cluster"/>`)
      continue
    }
    out.push(`<rect x="${r1(x0)}" y="${r1(f.y0)}" width="${r1(x1 - x0)}" height="${r1(f.y1 - f.y0)}" rx="4" class="frame"/>`)
    const tabW = tw(f.frame, sm) + 16
    out.push(`<path d="M${r1(x0)} ${r1(f.y0 + 4)}Q${r1(x0)} ${r1(f.y0)} ${r1(x0 + 4)} ${r1(f.y0)}H${r1(x0 + tabW)}V${r1(f.y0 + sm * 1.2)}L${r1(x0 + tabW - 6)} ${r1(f.y0 + sm * 1.6)}H${r1(x0)}Z" class="tab"/>`)
    out.push(`<text x="${r1(x0 + 7)}" y="${r1(f.y0 + sm * 1.15)}" class="small title">${esc(f.frame)}</text>`)
    if (f.text) out.push(`<text x="${r1(x0 + tabW + 8)}" y="${r1(f.y0 + sm * 1.15)}" class="small muted">[${esc(f.text)}]</text>`)
    for (const s of f.seps) {
      out.push(`<line x1="${r1(x0)}" y1="${r1(s.y)}" x2="${r1(x1)}" y2="${r1(s.y)}" class="frame sep"/>`)
      if (s.text) out.push(`<text x="${r1(x0 + 8)}" y="${r1(s.y + sm * 1.25)}" class="small muted">[${esc(s.text)}]</text>`)
    }
  }
  for (const id of order) out.push(`<line x1="${r1(xOf(id))}" y1="${r1(boxH + 4)}" x2="${r1(xOf(id))}" y2="${r1(bottom)}" class="lifeline"/>`)
  for (const b of bars) out.push(`<rect x="${r1(xOf(b.id) - 5 + b.depth * 4)}" y="${r1(b.y0)}" width="10" height="${r1(Math.max(6, b.y1 - b.y0))}" class="bar"/>`)
  out.push(...rows)
  for (const id of order) {
    const p = parts.get(id)!
    if (p.actor) {
      const cx = p.x
      out.push(`<g class="actor"><circle cx="${r1(cx)}" cy="${r1(px * 0.55)}" r="${r1(px * 0.4)}"/><path d="M${r1(cx)} ${r1(px * 0.95)}V${r1(px * 1.55)}M${r1(cx - px * 0.55)} ${r1(px * 1.15)}H${r1(cx + px * 0.55)}M${r1(cx - px * 0.45)} ${r1(px * 2.1)}L${r1(cx)} ${r1(px * 1.55)}L${r1(cx + px * 0.45)} ${r1(px * 2.1)}"/></g>`)
      out.push(`<text x="${r1(cx)}" y="${r1(boxH + px * 0.2)}" text-anchor="middle" class="small">${esc(p.label)}</text>`)
    } else {
      out.push(`<rect x="${r1(p.x - p.w / 2)}" y="2" width="${r1(p.w)}" height="${r1(boxH - 4)}" rx="6" class="box"/>`)
      out.push(`<text x="${r1(p.x)}" y="${r1(boxH / 2 + px * 0.35)}" text-anchor="middle">${esc(p.label)}</text>`)
    }
  }

  const h = Math.ceil(bottom + 4)
  const w = Math.ceil(width)
  const defs = `<defs>` +
    `<marker id="h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10Z" class="mk"/></marker>` +
    `<marker id="hs" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M10 0L0 5L10 10Z" class="mk"/></marker>` +
    `<marker id="o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1L9 5L1 9" class="mko"/></marker>` +
    `<marker id="x" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1L9 9M9 1L1 9" class="mko"/></marker>` +
    `</defs>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${defs}${out.join('')}</svg>`
}

function num(x: number, y: number, n: number, sm: number): string {
  const r = sm * 0.62
  return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" class="numdot"/><text x="${r1(x)}" y="${r1(y + sm * 0.3)}" text-anchor="middle" class="numtext">${n}</text>`
}

// Theme classes the sequence diagram draws with, on top of themeCss.
export function sequenceCss(px: number): string {
  const sm = Math.round(px * 0.85)
  return (
    `.box{fill:var(--node);stroke:var(--node-line);stroke-width:1.2px}` +
    `.note{fill:var(--cluster);stroke:var(--line);stroke-width:1px}` +
    `.lifeline{stroke:var(--line);stroke-width:1px;stroke-dasharray:3 4}` +
    `.bar{fill:var(--node);stroke:var(--node-line);stroke-width:1px}` +
    `.msg{stroke:var(--fg);stroke-width:1.3px;fill:none}.dash{stroke-dasharray:5 4}` +
    `.mk{fill:var(--fg)}.mko{fill:none;stroke:var(--fg);stroke-width:1.5px}` +
    `.frame{fill:none;stroke:var(--line);stroke-width:1px}.sep{stroke-dasharray:5 4}` +
    `.tab{fill:var(--grid)}.cluster{fill:var(--cluster);stroke:none}` +
    `.actor{fill:none;stroke:var(--node-line);stroke-width:1.5px}` +
    `.numdot{fill:var(--accent)}.numtext{fill:#fff;font-size:${Math.round(sm * 0.8)}px;font-weight:600}`
  )
}
