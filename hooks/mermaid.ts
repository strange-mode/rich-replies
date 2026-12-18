// Mermaid diagrams without Mermaid: flowcharts, class diagrams, ER diagrams
// and state diagrams are translated to Graphviz DOT, drawn by the Graphviz
// pipeline. Colours are the sentinels DOT_CSS maps to theme roles
// (SENTINEL in lib.ts), so these follow the reader's theme like a ```dot fence.

import { SENTINEL } from './lib'

export type MermaidKind = 'flowchart' | 'class' | 'er' | 'state' | 'sequence' | 'pie' | 'xychart'

// The diagram type a Mermaid source declares on its first real line.
export function mermaidKind(src: string): MermaidKind {
  const first = lines(src)[0] ?? ''
  const word = first.split(/\s+/)[0]?.toLowerCase() ?? ''
  if (word === 'flowchart' || word === 'graph') return 'flowchart'
  if (word === 'classdiagram' || word === 'classdiagram-v2') return 'class'
  if (word === 'erdiagram') return 'er'
  if (word === 'statediagram' || word === 'statediagram-v2') return 'state'
  if (word === 'sequencediagram') return 'sequence'
  if (word === 'pie') return 'pie'
  if (word === 'xychart-beta' || word === 'xychart') return 'xychart'
  throw new Error(`Mermaid "${first.slice(0, 30)}" is not supported here (flowchart, classDiagram, erDiagram, stateDiagram, sequenceDiagram, pie and xychart are)`)
}

// Source lines without comments, front matter or blank lines.
export function lines(src: string): string[] {
  let text = src.replace(/\r/g, '')
  if (text.trimStart().startsWith('---')) {
    const m = /^\s*---\n[\s\S]*?\n---\n?/.exec(text)
    if (m) text = text.slice(m[0].length)
  }
  return text
    .split('\n')
    .map(l => l.replace(/%%.*$/, '').trim())
    .filter(l => l && !/^%%\{.*\}%%$/.test(l))
}

// ---- DOT helpers ----------------------------------------------------------------

const q = (s: string) => `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n')}"`
const html = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const attrs = (a: Record<string, string | number | undefined>) =>
  Object.entries(a)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${k}=${typeof v === 'number' ? v : k === 'label' && String(v).startsWith('<') ? v : q(String(v))}`)
    .join(', ')

// Mermaid label text: quotes and markdown backticks dropped, <br> as a line break.
function labelText(s: string): string {
  let t = s.trim()
  if (t.startsWith('"') && t.endsWith('"') && t.length >= 2) t = t.slice(1, -1)
  if (t.startsWith('`') && t.endsWith('`') && t.length >= 2) t = t.slice(1, -1)
  return t
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/&quot;/g, '"')
    .replace(/#quot;/g, '"')
}

const RANKDIR: Record<string, string> = { TD: 'TB', TB: 'TB', BT: 'BT', LR: 'LR', RL: 'RL' }

// ---- Flowchart ------------------------------------------------------------------

type Shape = { open: string; close: string; dot: Record<string, string | number> }

// Longest openers first, so "((" wins over "(".
const SHAPES: Shape[] = [
  { open: '(((', close: ')))', dot: { shape: 'doublecircle' } },
  { open: '([', close: '])', dot: { shape: 'box', style: 'rounded,filled' } },
  { open: '[[', close: ']]', dot: { shape: 'box', style: 'filled', peripheries: 2 } },
  { open: '[(', close: ')]', dot: { shape: 'cylinder', style: 'filled' } },
  { open: '((', close: '))', dot: { shape: 'circle', style: 'filled' } },
  { open: '{{', close: '}}', dot: { shape: 'hexagon', style: 'filled' } },
  { open: '[/', close: '/]', dot: { shape: 'parallelogram', style: 'filled' } },
  { open: '[\\', close: '\\]', dot: { shape: 'parallelogram', style: 'filled' } },
  { open: '[/', close: '\\]', dot: { shape: 'trapezium', style: 'filled' } },
  { open: '[\\', close: '/]', dot: { shape: 'invtrapezium', style: 'filled' } },
  { open: '[', close: ']', dot: { shape: 'box', style: 'filled' } },
  { open: '(', close: ')', dot: { shape: 'box', style: 'rounded,filled' } },
  { open: '{', close: '}', dot: { shape: 'diamond', style: 'filled' } },
  { open: '>', close: ']', dot: { shape: 'cds', style: 'filled' } },
]

type FNode = { id: string; label: string; dot: Record<string, string | number> }

// A node reference at the start of `s`: `id`, or `id` with a shaped label.
function nodeRef(s: string): { node: FNode; rest: string; hasShape: boolean } | null {
  const m = /^([A-Za-z0-9_À-￿][\wÀ-￿]*)/.exec(s)
  if (!m) return null
  const id = m[1]!
  let rest = s.slice(id.length)
  for (const sh of SHAPES) {
    if (!rest.startsWith(sh.open)) continue
    const body = rest.slice(sh.open.length)
    let end: number
    if (body.trimStart().startsWith('"')) {
      const startQ = body.indexOf('"')
      const endQ = body.indexOf('"', startQ + 1)
      end = endQ < 0 ? -1 : body.indexOf(sh.close, endQ)
    } else {
      end = body.indexOf(sh.close)
    }
    if (end < 0) continue
    const label = labelText(body.slice(0, end))
    rest = body.slice(end + sh.close.length)
    return { node: { id, label, dot: sh.dot }, rest, hasShape: true }
  }
  return { node: { id, label: id, dot: {} }, rest, hasShape: false }
}

type Edge = { from: string; to: string; label?: string; dot: Record<string, string | number> }

// An edge operator (and its inline label) at the start of `s`.
function edgeOp(s: string): { dot: Record<string, string | number>; label?: string; rest: string } | null {
  const t = s.trimStart()
  // "-- label -->", "== label ==>", "-. label .->"
  let m = /^(<)?(--|==|-\.)\s+(.+?)\s+(-{2,}>|={2,}>|\.-+>|-{2,}[ox]|-{3,}|={3,}|\.-+)(?=\s|$|[A-Za-z0-9_])/.exec(t)
  let label: string | undefined
  let op: string
  let back = false
  if (m) {
    back = !!m[1]
    op = m[2]! + m[4]!
    label = labelText(m[3]!)
  } else {
    m = /^(<)?(-{2,}>|={2,}>|-\.+->|-\.+-|-{3,}|={3,}|-{2,}[ox]|={2,}[ox]|-\.+-[ox])/.exec(t)
    if (!m) return null
    back = !!m[1]
    op = m[2]!
  }
  let rest = t.slice(m[0].length)
  const pipe = /^\s*\|([^|]*)\|/.exec(rest)
  if (pipe) {
    label = labelText(pipe[1]!)
    rest = rest.slice(pipe[0].length)
  }
  const dotted = op.includes('.')
  const thick = op.includes('=')
  const last = op[op.length - 1]
  const head = last === '>' ? 'normal' : last === 'o' ? 'odot' : last === 'x' ? 'none' : 'none'
  const dot: Record<string, string | number> = {
    style: dotted ? 'dashed' : '',
    penwidth: thick ? 2.4 : 1.1,
    arrowhead: last === 'x' ? 'tee' : head,
  }
  if (back) {
    dot.dir = 'both'
    dot.arrowtail = 'normal'
  }
  return { dot, label, rest }
}

function flowchart(src: string): string {
  const ls = lines(src)
  const header = ls.shift() ?? ''
  const dir = RANKDIR[(header.split(/\s+/)[1] ?? 'TB').toUpperCase()] ?? 'TB'
  const nodes = new Map<string, FNode>()
  const edges: Edge[] = []
  // Subgraph tree: each scope holds its node ids and child scopes.
  type Scope = { id: string; label: string; nodes: string[]; kids: Scope[]; dir?: string }
  const root: Scope = { id: 'root', label: '', nodes: [], kids: [] }
  const stack: Scope[] = [root]
  const placed = new Set<string>()
  let n = 0

  const see = (node: FNode, withShape: boolean) => {
    const known = nodes.get(node.id)
    if (!known || withShape) nodes.set(node.id, known && !withShape ? known : node)
    if (!placed.has(node.id)) {
      placed.add(node.id)
      stack[stack.length - 1]!.nodes.push(node.id)
    }
  }

  for (const line of ls) {
    if (/^(classDef|class|style|linkStyle|click|accTitle|accDescr)\b/.test(line)) continue
    const sub = /^subgraph\s+(.*)$/.exec(line)
    if (sub) {
      const body = sub[1]!.trim()
      const m = /^([\w-]+)\s*\[(.*)\]$/.exec(body)
      const scope: Scope = { id: `cluster_${n++}`, label: labelText(m ? m[2]! : body), nodes: [], kids: [] }
      stack[stack.length - 1]!.kids.push(scope)
      stack.push(scope)
      continue
    }
    if (line === 'end') {
      if (stack.length > 1) stack.pop()
      continue
    }
    const d = /^direction\s+(\w+)/.exec(line)
    if (d) {
      stack[stack.length - 1]!.dir = RANKDIR[d[1]!.toUpperCase()]
      continue
    }
    // A statement: groups of nodes (joined by &) linked by edge operators.
    for (const stmt of line.split(/;\s*/)) {
      let rest = stmt.trim()
      let prev: string[] | null = null
      let pending: ReturnType<typeof edgeOp> = null
      while (rest) {
        const group: string[] = []
        for (;;) {
          const ref = nodeRef(rest)
          if (!ref) break
          see(ref.node, ref.hasShape)
          group.push(ref.node.id)
          rest = ref.rest.replace(/^:::\w+/, '').trimStart()
          if (rest.startsWith('&')) {
            rest = rest.slice(1).trimStart()
            continue
          }
          break
        }
        if (!group.length) throw new Error(`could not read "${stmt.slice(0, 40)}"`)
        if (prev && pending) for (const a of prev) for (const b of group) edges.push({ from: a, to: b, label: pending.label, dot: pending.dot })
        prev = group
        if (!rest) break
        pending = edgeOp(rest)
        if (!pending) throw new Error(`could not read the link in "${stmt.slice(0, 40)}"`)
        rest = pending.rest.trimStart()
      }
    }
  }

  const out: string[] = [`digraph G {`, `rankdir=${dir};`]
  const emit = (scope: Scope, indent: string) => {
    for (const id of scope.nodes) {
      const node = nodes.get(id)!
      out.push(`${indent}${q(id)} [${attrs({ label: node.label, ...node.dot })}];`)
    }
    for (const kid of scope.kids) {
      out.push(`${indent}subgraph ${kid.id} {`, `${indent}  label=${q(kid.label)}; labeljust="l";`)
      emit(kid, indent + '  ')
      out.push(`${indent}}`)
    }
  }
  emit(root, '')
  for (const e of edges) out.push(`${q(e.from)} -> ${q(e.to)} [${attrs({ label: e.label, ...e.dot })}];`)
  out.push('}')
  return out.join('\n')
}

// ---- HTML-table nodes (class and ER) --------------------------------------------

// A table node: a tinted header and rows of cells; `sections` are split by rules.
function tableNode(header: string[], sections: string[][][]): string {
  const cols = Math.max(1, ...sections.flat().map(r => r.length))
  const rows: string[] = [
    `<TR><TD BGCOLOR="${SENTINEL.nodeFill}" COLSPAN="${cols}" CELLPADDING="9">${header.join('<BR/>')}</TD></TR>`,
  ]
  for (const section of sections) {
    rows.push('<HR/>')
    if (!section.length) {
      rows.push(`<TR><TD COLSPAN="${cols}" CELLPADDING="3"> </TD></TR>`)
      continue
    }
    for (const r of section) {
      const cells = r.map((c, i) => `<TD ALIGN="LEFT" BALIGN="LEFT"${i === r.length - 1 && r.length < cols ? ` COLSPAN="${cols - r.length + 1}"` : ''}>${c}</TD>`)
      rows.push(`<TR>${cells.join('')}</TR>`)
    }
  }
  return `<<TABLE BORDER="1" CELLBORDER="0" CELLSPACING="0" CELLPADDING="5" COLOR="${SENTINEL.nodeLine}" STYLE="ROUNDED">${rows.join('')}</TABLE>>`
}

// Graphviz refuses an empty element in an HTML label, so empty text gets none.
const muted = (s: string) => (s ? `<FONT COLOR="${SENTINEL.edgeText}">${s}</FONT>` : ' ')
const bold = (s: string) => (s ? `<B>${s}</B>` : ' ')

// ---- Class diagram ---------------------------------------------------------------

type Klass = { name: string; label: string; stereo?: string; attrs: string[]; methods: string[] }

const REL = /^(\S+?)\s*(?:"([^"]*)"\s*)?(<\|--|<\|\.\.|\*--|o--|<--|<\.\.|--\|>|\.\.\|>|--\*|--o|-->|\.\.>|--|\.\.)\s*(?:"([^"]*)"\s*)?(\S+?)\s*(?::\s*(.+))?$/

function member(raw: string): string {
  let s = raw.trim()
  let style = (t: string) => t
  if (s.endsWith('$')) {
    s = s.slice(0, -1)
    style = t => `<U>${t}</U>`
  } else if (s.endsWith('*')) {
    s = s.slice(0, -1)
    style = t => `<I>${t}</I>`
  }
  return style(html(s.replace(/~([^~]+)~/g, '<$1>')))
}

function classDiagram(src: string): string {
  const ls = lines(src)
  ls.shift()
  let dir = 'TB'
  const classes = new Map<string, Klass>()
  const rels: string[] = []
  const ensure = (raw: string) => {
    const name = raw.replace(/~.*~$/, '')
    let k = classes.get(name)
    if (!k) {
      k = { name, label: raw.replace(/~([^~]+)~/g, '<$1>'), attrs: [], methods: [] }
      classes.set(name, k)
    }
    return k
  }
  const addMember = (k: Klass, text: string) => {
    const t = text.trim()
    if (!t) return
    const stereo = /^<<(.+)>>$/.exec(t)
    if (stereo) k.stereo = stereo[1]
    else if (t.includes('(')) k.methods.push(member(t))
    else k.attrs.push(member(t))
  }
  let open: Klass | null = null
  for (const line of ls) {
    if (open) {
      if (line === '}') open = null
      else addMember(open, line)
      continue
    }
    const d = /^direction\s+(\w+)/.exec(line)
    if (d) {
      dir = RANKDIR[d[1]!.toUpperCase()] ?? dir
      continue
    }
    if (/^(classDef|style|cssClass|click|callback|link|note)\b/.test(line)) continue
    const cls = /^class\s+([\w~<>,\s]+?)(?:\s*\["?([^"\]]*)"?\])?\s*(\{)?\s*(?:\{(.*)\})?$/.exec(line)
    if (cls) {
      const k = ensure(cls[1]!.trim())
      if (cls[2]) k.label = cls[2]
      if (cls[3]) open = k
      continue
    }
    const stereo = /^<<(.+)>>\s+(\S+)$/.exec(line)
    if (stereo) {
      ensure(stereo[2]!).stereo = stereo[1]
      continue
    }
    const mem = /^(\w[\w~]*)\s*:\s*(.+)$/.exec(line)
    if (mem && !REL.test(line.replace(/:.*/, ''))) {
      addMember(ensure(mem[1]!), mem[2]!)
      continue
    }
    const r = REL.exec(line)
    if (r) {
      const [, a, ma, op, mb, b, label] = r as unknown as [string, string, string | undefined, string, string | undefined, string, string | undefined]
      ensure(a)
      ensure(b)
      const left = op.startsWith('<|') ? 'onormal' : op.startsWith('*') ? 'diamond' : op.startsWith('o') ? 'odiamond' : op.startsWith('<') ? 'vee' : 'none'
      const right = op.endsWith('|>') ? 'onormal' : op.endsWith('*') ? 'diamond' : op.endsWith('o') && op.length > 2 ? 'odiamond' : op.endsWith('>') ? 'vee' : 'none'
      rels.push(`${q(a)} -> ${q(b)} [${attrs({
        dir: 'both', arrowtail: left, arrowhead: right, style: op.includes('..') ? 'dashed' : '',
        label: label ? labelText(label) : undefined, taillabel: ma, headlabel: mb, arrowsize: 0.9,
      })}];`)
      continue
    }
    throw new Error(`could not read "${line.slice(0, 40)}"`)
  }
  if (open) throw new Error(`class ${open.name} has no closing }`)

  const out = [`digraph G {`, `rankdir=${dir};`, `node [shape=plain, style=""];`]
  for (const k of classes.values()) {
    const header = [...(k.stereo ? [muted(`«${html(k.stereo)}»`)] : []), bold(html(k.label))]
    out.push(`${q(k.name)} [label=${tableNode(header, [k.attrs.map(a => [a]), k.methods.map(m => [m])])}];`)
  }
  out.push(...rels, '}')
  return out.join('\n')
}

// ---- ER diagram ------------------------------------------------------------------

// Crow's foot ends: the mark nearest the entity first.
const ER_LEFT: Record<string, string> = { '|o': 'teeodot', '||': 'teetee', '}o': 'crowodot', '}|': 'crowtee' }
const ER_RIGHT: Record<string, string> = { 'o|': 'teeodot', '||': 'teetee', 'o{': 'crowodot', '|{': 'crowtee' }

function erDiagram(src: string): string {
  const ls = lines(src)
  ls.shift()
  let dir = 'LR'
  type Entity = { name: string; label: string; rows: string[][] }
  const entities = new Map<string, Entity>()
  const ensure = (name: string, label?: string) => {
    let e = entities.get(name)
    if (!e) {
      e = { name, label: label ?? name, rows: [] }
      entities.set(name, e)
    } else if (label) e.label = label
    return e
  }
  const rels: string[] = []
  let open: Entity | null = null
  for (const line of ls) {
    if (open) {
      if (line === '}') {
        open = null
        continue
      }
      const a = /^([\w\-()[\],.]+)\s+([\w\-]+)(?:\s+((?:PK|FK|UK)(?:\s*,\s*(?:PK|FK|UK))*))?(?:\s+"([^"]*)")?$/.exec(line)
      if (!a) throw new Error(`could not read the attribute "${line.slice(0, 40)}"`)
      const keys = a[3] ? a[3].replace(/\s+/g, '') : ''
      const name = keys.includes('PK') ? bold(html(a[2]!)) : html(a[2]!)
      open.rows.push([name, muted(html(a[1]!)), muted(keys + (a[4] ? (keys ? ' ' : '') + html(a[4]) : ''))])
      continue
    }
    const d = /^direction\s+(\w+)/.exec(line)
    if (d) {
      dir = RANKDIR[d[1]!.toUpperCase()] ?? dir
      continue
    }
    const ent = /^([\w-]+)(?:\s*\["?([^"\]]*)"?\])?\s*\{$/.exec(line)
    if (ent) {
      open = ensure(ent[1]!, ent[2])
      continue
    }
    const rel = /^([\w-]+)\s*(\|o|\|\||\}o|\}\|)(--|\.\.)(o\||\|\||o\{|\|\{)\s*([\w-]+)\s*(?::\s*(.+))?$/.exec(line)
    if (rel) {
      const [, a, l, mid, r, b, label] = rel as unknown as [string, string, string, string, string, string, string | undefined]
      ensure(a)
      ensure(b)
      rels.push(`${q(a)} -> ${q(b)} [${attrs({
        dir: 'both', arrowtail: ER_LEFT[l], arrowhead: ER_RIGHT[r], style: mid === '..' ? 'dashed' : '',
        label: label ? labelText(label) : undefined, arrowsize: 0.9,
      })}];`)
      continue
    }
    const bare = /^([\w-]+)(?:\s*\["?([^"\]]*)"?\])?$/.exec(line)
    if (bare) {
      ensure(bare[1]!, bare[2])
      continue
    }
    throw new Error(`could not read "${line.slice(0, 40)}"`)
  }
  if (open) throw new Error(`entity ${open.name} has no closing }`)

  const out = [`digraph G {`, `rankdir=${dir};`, `node [shape=plain, style=""];`, `nodesep=0.5; ranksep=0.8;`]
  for (const e of entities.values()) out.push(`${q(e.name)} [label=${tableNode([bold(html(e.label))], [e.rows])}];`)
  out.push(...rels, '}')
  return out.join('\n')
}

// ---- State diagram ---------------------------------------------------------------

function stateDiagram(src: string): string {
  const ls = lines(src)
  ls.shift()
  let dir = 'TB'
  type Scope = { id: string; label: string; body: string[]; kids: Scope[] }
  const root: Scope = { id: '', label: '', body: [], kids: [] }
  const stack: Scope[] = [root]
  const labels = new Map<string, string>()
  const kinds = new Map<string, string>()
  const declared = new Set<string>()
  const edges: string[] = []
  let n = 0
  const scope = () => stack[stack.length - 1]!
  const pseudo = (end: boolean) => {
    const id = `__${end ? 'end' : 'start'}_${scope().id || 'root'}`
    if (!declared.has(id)) {
      declared.add(id)
      scope().body.push(end
        ? `${q(id)} [shape=doublecircle, label="", width=0.2, height=0.2, style=filled, fillcolor="black", color=${q(SENTINEL.nodeLine)}];`
        : `${q(id)} [shape=circle, label="", width=0.18, height=0.18, style=filled, fillcolor="black", color="black"];`)
    }
    return id
  }
  const state = (id: string) => {
    if (id === '[*]') return id
    if (!declared.has(id)) {
      declared.add(id)
      scope().body.push(`\u0000${id}`)
    }
    return id
  }
  for (const line of ls) {
    const d = /^direction\s+(\w+)/.exec(line)
    if (d) {
      dir = RANKDIR[d[1]!.toUpperCase()] ?? dir
      continue
    }
    if (/^(classDef|class|style|note|end note)\b/.test(line) || line.startsWith(':::')) continue
    const comp = /^state\s+(?:"([^"]+)"\s+as\s+)?([\w-]+)\s*\{$/.exec(line)
    if (comp) {
      const id = comp[2]!
      declared.add(id)
      const s: Scope = { id: `cluster_${n++}`, label: comp[1] ?? id, body: [], kids: [] }
      labels.set(id, s.label)
      kinds.set(id, s.id)
      scope().kids.push(s)
      stack.push(s)
      continue
    }
    if (line === '}') {
      if (stack.length > 1) stack.pop()
      continue
    }
    if (line === '--') continue // concurrent regions: drawn together
    const alias = /^state\s+"([^"]+)"\s+as\s+([\w-]+)$/.exec(line)
    if (alias) {
      labels.set(alias[2]!, alias[1]!)
      state(alias[2]!)
      continue
    }
    const special = /^state\s+([\w-]+)\s+<<(fork|join|choice)>>$/.exec(line)
    if (special) {
      kinds.set(special[1]!, special[2]!)
      state(special[1]!)
      continue
    }
    const desc = /^([\w-]+)\s*:\s*(.+)$/.exec(line)
    if (desc && !line.includes('-->')) {
      labels.set(desc[1]!, `${labels.get(desc[1]!) ?? desc[1]}\n${desc[2]!.trim()}`)
      state(desc[1]!)
      continue
    }
    const tr = /^(\[\*\]|[\w-]+)\s*-->\s*(\[\*\]|[\w-]+)\s*(?::\s*(.+))?$/.exec(line)
    if (tr) {
      const a = tr[1] === '[*]' ? pseudo(false) : state(tr[1]!)
      const b = tr[2] === '[*]' ? pseudo(true) : state(tr[2]!)
      edges.push(`${q(a)} -> ${q(b)} [${attrs({ label: tr[3] ? labelText(tr[3]) : undefined })}];`)
      continue
    }
    const bare = /^([\w-]+)$/.exec(line)
    if (bare) {
      state(bare[1]!)
      continue
    }
    throw new Error(`could not read "${line.slice(0, 40)}"`)
  }

  const nodeLine = (id: string) => {
    const kind = kinds.get(id)
    if (kind === 'fork' || kind === 'join') return `${q(id)} [shape=box, label="", width=1.1, height=0.08, style=filled, fillcolor=${q(SENTINEL.nodeLine)}, color=${q(SENTINEL.nodeLine)}];`
    if (kind === 'choice') return `${q(id)} [shape=diamond, label="", width=0.3, height=0.3];`
    if (kind?.startsWith('cluster_')) return '' // a composite state is its cluster
    return `${q(id)} [${attrs({ label: labels.get(id) ?? id })}];`
  }
  const out = [`digraph G {`, `rankdir=${dir};`, `compound=true;`]
  const emit = (s: Scope, indent: string) => {
    for (const line of s.body) out.push(indent + (line.startsWith('\u0000') ? nodeLine(line.slice(1)) : line))
    for (const k of s.kids) {
      out.push(`${indent}subgraph ${k.id} {`, `${indent}  label=${q(k.label)}; labeljust="l";`)
      emit(k, indent + '  ')
      // An empty composite still needs a node for its edges to meet.
      out.push(`${indent}  ${q(`__in_${k.id}`)} [shape=point, style=invis, width=0.01];`, `${indent}}`)
    }
  }
  emit(root, '')
  // Edges to or from a composite state meet its invisible anchor and clip at the cluster.
  for (const e of edges) {
    out.push(e.replace(/"([\w-]+)"( -> |\s\[)/g, (m, id: string, tail: string) => {
      const cl = kinds.get(id)
      return cl?.startsWith('cluster_') ? `${q(`__in_${cl}`)}${tail}` : m
    }))
  }
  out.push('}')
  return out.join('\n')
}

// ---- Entry -------------------------------------------------------------------------

// DOT for a Graphviz-drawn Mermaid diagram.
export function mermaidToDot(src: string): string {
  const kind = mermaidKind(src)
  if (kind === 'flowchart') return flowchart(src)
  if (kind === 'class') return classDiagram(src)
  if (kind === 'er') return erDiagram(src)
  if (kind === 'state') return stateDiagram(src)
  throw new Error(`${kind} is not a Graphviz diagram`)
}

// A Mermaid pie as a ```chart spec.
export function mermaidPieToChart(src: string): string {
  const ls = lines(src)
  const head = ls.shift() ?? ''
  let title = /title\s+(.+)$/.exec(head)?.[1]
  const data: [string, number][] = []
  for (const line of ls) {
    const t = /^title\s+(.+)$/.exec(line)
    if (t) {
      title = t[1]
      continue
    }
    const m = /^"([^"]+)"\s*:\s*([-\d.]+)$/.exec(line)
    if (m) data.push([m[1]!, Number(m[2])])
  }
  if (!data.length) throw new Error('the pie has no "label" : value lines')
  return JSON.stringify({ type: 'pie', title, data })
}

// ---- xychart ----------------------------------------------------------------------

// `[a, "b c", 3]` → its items, quotes dropped.
function list(s: string): string[] {
  const inner = /\[(.*)\]/.exec(s)?.[1] ?? ''
  return [...inner.matchAll(/\s*("([^"]*)"|[^,]+)\s*(?:,|$)/g)].map(m => (m[2] ?? m[1] ?? '').trim()).filter(Boolean)
}

// `"Label" 0 --> 100`, `"Label" [..]`, `0 --> 100` or `"Label"`.
function axis(rest: string): { label?: string; range?: [number, number]; cats?: string[] } {
  const label = /^"([^"]*)"/.exec(rest)?.[1] ?? (/^([^\s["\d-][^[]*?)\s*(?:\[|-?\d|$)/.exec(rest)?.[1] || undefined)
  const range = /(-?[\d.]+)\s*-->\s*(-?[\d.]+)/.exec(rest)
  return {
    label,
    range: range ? [Number(range[1]), Number(range[2])] : undefined,
    cats: rest.includes('[') ? list(rest) : undefined,
  }
}

// A Mermaid xychart as a ```chart spec: bars, lines or both on one axis.
export function mermaidXyToChart(src: string): string {
  const ls = lines(src)
  const head = ls.shift() ?? ''
  const horizontal = /\bhorizontal\b/.test(head)
  let title: string | undefined
  let x: ReturnType<typeof axis> = {}
  let y: ReturnType<typeof axis> = {}
  const series: { name: string; values: number[]; type?: 'line' }[] = []
  for (const line of ls) {
    const m = /^(title|x-axis|y-axis|bar|line)\b\s*(.*)$/.exec(line)
    if (!m) throw new Error(`could not read "${line.slice(0, 40)}"`)
    const [, key, rest = ''] = m
    if (key === 'title') title = rest.replace(/^"|"$/g, '')
    else if (key === 'x-axis') x = axis(rest)
    else if (key === 'y-axis') y = axis(rest)
    else {
      const values = list(rest).map(Number)
      if (!values.length || values.some(v => !Number.isFinite(v))) throw new Error(`${key} needs [numbers]`)
      const name = /^"([^"]*)"/.exec(rest)?.[1] ?? ''
      series.push({ name, values, ...(key === 'line' ? { type: 'line' as const } : {}) })
    }
  }
  if (!series.length) throw new Error('the xychart has no bar or line')
  const n = Math.max(...series.map(s => s.values.length))
  for (const s of series) if (s.values.length !== n) throw new Error('every bar and line needs the same number of values')
  const labels = x.cats ?? Array.from({ length: n }, (_, i) => {
    if (!x.range) return String(i + 1)
    const [a, b] = x.range
    return String(+(a + (n === 1 ? 0 : ((b - a) * i) / (n - 1))).toPrecision(6))
  })
  if (labels.length !== n) throw new Error(`the x-axis has ${labels.length} labels for ${n} values`)
  const allLines = series.every(s => s.type)
  const anyLine = series.some(s => s.type)
  const type = allLines ? 'line' : horizontal && !anyLine ? 'bar' : 'column'
  return JSON.stringify({
    type, title, labels, xLabel: x.label, yLabel: y.label, min: y.range?.[0], max: y.range?.[1],
    series: series.map(s => (allLines ? { name: s.name, values: s.values } : s)),
  })
}
