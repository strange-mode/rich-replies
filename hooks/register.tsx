import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, RenderSurface } from 'claude-code'

import type { ColorMode } from '../types'
import { keyOf, splitReply, svgSize, TEXT_PX } from './lib'
import { draw, RENDERERS } from './registry'
import { BROWSERS, darkModeArgv, downloadsArgv, openArgv, type Platform, revealArgv, screenshotArgv, win } from './host'
import { ICON_PX, type Icon, iconSvg } from './icons'
import { makeViz, type Viz } from './vendor/viz.js'
import { SHOT_PAD, shotHtml, viewerHtml } from './viewer'

const COMMAND = 'rich-replies'
const MODES: readonly ColorMode[] = ['auto', 'light', 'dark']
const mode = atom({ plugin: 'rich-replies', key: 'mode' } as const, 'auto')
const size = atom({ plugin: 'rich-replies', key: 'size' } as const, 0)
// What the last press on each drawing's controls did, by drawing key, as
// "<action>:<busy|ok|fail>". The button says it in its own label (toasts did
// not show on the desktop, and a note beside the buttons ran long).
const notes = atom({ plugin: 'rich-replies', key: 'notes' } as const, {} as Record<string, string>, { shape: 'notes-1' })
type Action = 'open' | 'save' | 'copy'
const LABELS: Record<Action, Record<'idle' | 'busy' | 'ok' | 'fail', string>> = {
  open: { idle: 'Open', busy: 'Opening…', ok: 'Opened', fail: 'Open failed' },
  save: { idle: 'Save PNG', busy: 'Saving…', ok: 'Saved', fail: 'Save failed' },
  copy: { idle: 'Copy source', busy: 'Copying…', ok: 'Copied', fail: 'Copy failed' },
}
const stateOf = (action: Action, status: string | undefined) => {
  const [was, state] = (status ?? '').split(':')
  return was === action && (state === 'busy' || state === 'ok' || state === 'fail') ? state : 'idle'
}
const labelOf = (action: Action, status: string | undefined) => LABELS[action][stateOf(action, status)]
const iconOf = (action: Action, status: string | undefined): Icon => {
  const state = stateOf(action, status)
  return state === 'idle' ? action : state
}

const fileStem = (noun: string, key: string) => `${noun.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${key}`
const PROMPT = {
  id: 'rich-replies:formats',
  scope: 'session',
  text: [
    '# Rich replies',
    'This client draws some blocks of your replies as pictures. Use them when a picture explains more than words; keep everything else plain Markdown.',
    '- Display math: TeX between `$$` lines (or `\\[` … `\\]`), alone on its lines, typeset with MathJax (AMS, physics, mhchem and the other standard packages).',
    '- Inline math is NOT rendered: in running text write maths as plain text or Unicode (x², α, ≤), never `$…$`.',
    '- Diagrams: a ```dot fence holding a Graphviz graph. Nodes default to themed rounded boxes and edges to a muted line; set shapes freely, but leave colours and fonts at their defaults unless colour carries meaning.',
    '- Software diagrams: a ```mermaid fence, in Mermaid syntax: flowchart/graph (flows, architecture and network diagrams: use subgraphs for zones, [(db)] cylinders, {{service}} hexagons), classDiagram (UML classes, members, generics, <<interface>>, all relation arrows and multiplicities), erDiagram (database schemas: entities with typed attributes and PK/FK/UK keys, crow\'s-foot relations), stateDiagram-v2 (states, [*], composite states, <<choice>>/<<fork>>/<<join>>) and sequenceDiagram (participants, actors, all arrow kinds, activations, notes, autonumber, loop/alt/opt/par/critical/break), pie and xychart-beta (bar and line series; drawn as a chart). Leave out classDef, style and click lines: the client themes the drawing. Other Mermaid diagram types are not drawn.',
    '- Data charts: a ```chart fence holding JSON, drawn with exact geometry in the reader\'s theme. Prefer it to hand-drawn SVG for any chart. Fields: `type` (column, bar, stacked-column, stacked-bar, line, area, scatter, pie, donut, histogram, box, heatmap, spark), optional `title`, `unit`, `xLabel`, `yLabel`, `width` (240–640), `height` (140–480), and the data as ONE of: `"data": [["label", value], …]` for one series; `"labels": [ … ], "series": [{"name": …, "values": [ … ]}, …]` for several (one value per label); or `"series": [{"name": …, "points": [[x, y], …]}, …]` for a numeric x axis (scatter, line, area). Other shapes: histogram takes raw `"values": [ … ]` and optional `bins`; box takes `"series": [{"name": …, "values": [raw samples]}]`; heatmap takes `"x": [ … ], "y": [ … ], "values": [[a row per y]]` (null for no value); spark (a tiny inline trend, about 160×32) takes `"values": [ … ]`. In a column chart a series with `"type": "line"` is drawn as a line over the columns. Optional `min`/`max` fix the value axis. At most 8 series; pie and donut take one series and fold slices past 7 into Other. Plot only real numbers: never invent data to fill a chart.',
    '- Function plots: a ```plot fence, one expression per line (`y = x^2`, `n*log2(n)`, `sin(x)/x`), optional `x: 0..2*pi` (default -10..10), `y: -1..1`, `title: …`, `xlabel: …`, `ylabel: …`. Functions: sin cos tan asin acos atan sinh cosh tanh sqrt cbrt abs exp ln log (base 10) log2 floor ceil round sign min max pow; constants pi, e, tau; `^` for powers.',
    '- Other drawings: a ```svg fence holding one standalone <svg> whose viewBox equals its width and height (1 unit = 1 px), at most 640 wide, under 100 KB. The client styles it to match the reader\'s theme and text: do not set font-family, font-size or colours on text, and use these classes instead of colours: `s1`…`s8` fill a mark with categorical colours in that order (one per series, never cycled), `l1`…`l8` stroke a line series in the same colours, `axis` and `grid` for axis and grid lines, `muted` for secondary text, `small` for tick labels, `title` for a bold label. Leave a 2 px gap between adjacent bars, keep gridlines light and few, label series directly where there are four or fewer, and add a legend for two or more. No scripts, external images or fonts.',
  ].join('\n'),
} as const


const USAGE = `Usage: /${COMMAND} [status | mode auto|light|dark | size <px>|auto]`

// ---- Engine helpers -------------------------------------------------------------
// Everything that uses $ is in this file, so what the mod can reach reads here.

// Graphviz compiles once per load, on the first diagram.
let vizP: Promise<Viz> | null = null
function vizOf($: EngineInterface): Promise<Viz> {
  vizP ??= $.wasm.compile('./vendor/graphviz.wasm').then(makeViz).catch((err: unknown) => {
    vizP = null
    throw err
  })
  return vizP
}

let downloads: string | undefined

// The Downloads folder, asked once per load; undefined when the OS says nothing.
async function downloadsDir($: EngineInterface, platform: Platform): Promise<string | undefined> {
  if (downloads) return downloads
  const { exitCode, stdout } = await $.process.run(downloadsArgv(platform), { timeoutMs: 10_000 })
  const dir = stdout.trim().replace(/\\/g, '/')
  if (exitCode === 0 && dir) downloads = dir
  return downloads
}

// Both ignore exit codes: explorer.exe exits 1 when it worked.
async function openFile($: EngineInterface, platform: Platform, file: string): Promise<void> {
  await $.process.run(openArgv(platform, file), { timeoutMs: 10_000 })
}
async function revealFile($: EngineInterface, platform: Platform, file: string): Promise<void> {
  const env = { RICH_REPLIES_FILE: platform === 'windows' ? win(file) : file }
  await $.process.run(revealArgv(platform, file), { timeoutMs: 10_000, env })
}

let browser: string | null | undefined

// A headless-capable browser on this machine, looked for once per load.
async function findBrowser($: EngineInterface, platform: Platform): Promise<string | undefined> {
  if (browser !== undefined) return browser ?? undefined
  browser = null
  for (const path of BROWSERS[platform] ?? []) {
    try {
      await $.fs.stat(path)
      browser = path
      break
    } catch {}
  }
  return browser ?? undefined
}

// Whether the OS is in dark mode; light where it cannot say.
async function isOsDark($: EngineInterface, platform: Platform): Promise<boolean> {
  const argv = darkModeArgv(platform)
  if (!argv) return false
  try {
    const { exitCode, stdout } = await $.process.run(argv, { timeoutMs: 10_000 })
    return exitCode === 0 && (platform === 'windows' ? /\b0x0\b/ : /dark/i).test(stdout)
  } catch {
    return false
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: COMMAND,
      description: 'Rich replies: status, `mode auto|light|dark` for drawing colours, `size <px>|auto` for their text size',
    })
    const storedMode = await $.store.get('mode')
    if (typeof storedMode === 'string' && (MODES as readonly string[]).includes(storedMode)) {
      await update($, mode, () => storedMode as ColorMode)
    }
    const storedSize = Number(await $.store.get('size'))
    if (storedSize >= 9 && storedSize <= 32) await update($, size, () => storedSize)
    return next(e)
  })

  on('command.run', { command: COMMAND }, async ($, e) => {
    const [sub, value = ''] = e.args.trim().split(/\s+/)
    if (sub === 'mode') {
      if (!(MODES as readonly string[]).includes(value)) return { text: USAGE }
      await update($, mode, () => value as ColorMode)
      await $.store.set('mode', value)
      return { text: `Drawings now use ${value} colours.` }
    }
    if (sub === 'size') {
      const px = value === 'auto' ? 0 : Number(value)
      if (!(px === 0 || (px >= 9 && px <= 32))) return { text: `${USAGE}\nThe size is the reply text size in px, 9 to 32.` }
      await update($, size, () => px)
      await $.store.set('size', px)
      return { text: px ? `Drawings now match ${px}px text.` : 'Drawings now use each surface\'s own text size.' }
    }
    if (sub && sub !== 'status') return { text: USAGE }
    const now = await read($, mode)
    const px = await read($, size)
    const surfaces = (await $.session.surfaces()).filter(s => s !== 'terminal')
    return {
      text: [
        `Colour mode ${now}; text size ${px ? `${px}px` : `auto (${surfaces.map(s => `${s} ${TEXT_PX[s] ?? 14}px`).join(', ') || 'per surface'})`}.`,
        `Draws on: ${surfaces.join(', ') || 'no surface here (the terminal is left alone)'}.`,
        'Renders $$ display math (MathJax), ```dot (Graphviz), ```mermaid (flowchart, class, ER, state, sequence, pie, xychart), ```chart, ```plot and ```svg fences.',
      ].join('\n'),
    }
  })

  on('prompt.compose', async ($, e, next) => {
    const composed = await next(e)
    if (!e.surfaces.some(s => s !== 'terminal')) return composed
    return { sections: [...composed.sections, PROMPT] }
  })

  on('ui.render', { component: 'AssistantMessage' }, async ($, e, next) => {
    if (e.surface === 'terminal' || e.props.isSummary) return next(e)
    const segments = splitReply(e.props.text)
    if (!segments.some(s => s.kind !== 'md')) return next(e)

    const colorMode = await read($, mode)
    const setPx = Number(await read($, size))
    const textPx = setPx >= 9 && setPx <= 32 ? setPx : (TEXT_PX[e.surface] ?? 14)
    const { Box, Button, Markdown, Svg, Text } = $.ui.resolve(e)
    const noted = await read($, notes)
    const parts = await Promise.all(
      segments.map(async (seg, i) => {
        if (seg.kind === 'md') return <Markdown text={seg.text} />
        const drawn = await draw(() => vizOf($), seg.kind, seg.src, { px: textPx, mode: colorMode })
        if ('error' in drawn) {
          return (
            <Box flexDirection="column">
              <Markdown text={seg.kind === 'math' ? '```latex\n' + seg.src + '\n```' : seg.raw} />
              <Text dimColor>
                {RENDERERS[seg.kind].noun} not drawn: {drawn.error}
              </Text>
            </Box>
          )
        }
        const alt = seg.kind === 'math' ? seg.src : seg.raw
        const key = `${keyOf(seg.raw)}-${i}`
        const noun = RENDERERS[seg.kind].noun
        // A spinner while the action runs; its own icon again once it is done,
        // either way (a failure goes to the log).
        const mark = (action: Action, state: 'busy' | 'ok' | 'fail') =>
          update($, notes, all => {
            const rest = Object.fromEntries(Object.entries(all).filter(([k]) => k !== key).slice(-30))
            return state === 'busy' ? { ...rest, [key]: `${action}:busy` } : rest
          })
        const name = fileStem(noun, keyOf(seg.src))
        // Renders the drawing to `<dir>/<name>.png` in a headless browser at 2x,
        // in the theme it showed in; undefined where no browser could.
        const savePng = async (dir: string, scratch: string, platform: Platform) => {
          const exe = await findBrowser($, platform)
          const size = drawn.width && drawn.height ? { width: drawn.width, height: drawn.height } : svgSize(drawn.svg)
          if (!exe || !size) return undefined
          const dark = colorMode === 'dark' || (colorMode === 'auto' && (await isOsDark($, platform)))
          const page = `${scratch}/${name}.shot.html`
          const png = `${dir}/${name}.png`
          await $.fs.write(page, shotHtml(drawn.svg, colorMode))
          // One shot into `file`: its size, or 0 if none came. Edge's launcher exits
          // before the screenshot lands (0.5.0 saved an SVG beside it): wait up to
          // 10 s for a new PNG that has stopped growing.
          const shoot = async (file: string, profile: string): Promise<number> => {
            const argv = screenshotArgv(exe, {
              page,
              png: file,
              width: size.width + 2 * SHOT_PAD,
              height: size.height + 2 * SHOT_PAD,
              dark,
              profile: `${scratch}/${profile}`,
            })
            let before = -1
            try {
              before = (await $.fs.stat(file)).mtimeMs
            } catch {}
            const run = await $.process.run(argv, { timeoutMs: 30_000 })
            let last = -1
            for (let tries = 0; tries < 40; tries++) {
              try {
                const now = await $.fs.stat(file)
                if (now.mtimeMs !== before && now.size > 0) {
                  if (now.size === last) return last
                  last = now.size
                }
              } catch {}
              await $.clock.sleep(250)
            }
            $.ui.log(`rich-replies: PNG not written (exit ${run.exitCode}): ${run.stderr.slice(-300)}`)
            return 0
          }
          // About one headless shot in 200 comes out with its bottom unpainted, and
          // good ones are identical: take two at once, and again until they agree.
          for (let round = 0; round < 3; round++) {
            const [kept, check] = await Promise.all([shoot(png, 'browser-profile'), shoot(`${scratch}/${name}.check.png`, 'browser-profile-2')])
            if (!kept) return undefined
            if (!check || kept === check) return png
          }
          $.ui.log('rich-replies: the PNG may be incomplete: no two shots agreed')
          return png
        }
        const send = async (action: 'open' | 'save') => {
          const verb = action === 'open' ? 'Open' : 'Save'
          try {
            await mark(action, 'busy')
            const info = await $.session.info()
            const platform = info.platform ?? 'unknown'
            if (action === 'open') {
              const dir = `${(info.scratchpadDir ?? `${info.configRoot ?? $.plugin.root}/rich-replies`).replace(/\\/g, '/')}/drawings`
              const file = `${dir}/${name}.html`
              await $.fs.write(file, viewerHtml(drawn.svg, noun, colorMode))
              await openFile($, platform, file)
              await mark('open', 'ok')
            } else {
              const downloads = await downloadsDir($, platform)
              const dir = downloads ?? `${(info.scratchpadDir ?? $.plugin.root).replace(/\\/g, '/')}/drawings`
              const scratch = `${(info.scratchpadDir ?? `${info.configRoot ?? $.plugin.root}/rich-replies`).replace(/\\/g, '/')}/drawings`
              const file = (await savePng(dir, scratch, platform)) ?? `${dir}/${name}.svg`
              if (file.endsWith('.svg')) await $.fs.write(file, drawn.svg)
              await revealFile($, platform, file)
              await mark('save', 'ok')
            }
          } catch (err) {
            $.ui.log(`rich-replies: ${verb} failed: ${err instanceof Error ? err.message : String(err)}`)
            await mark(action, 'fail')
          }
        }
        return (
          <Box key={`${key}:frame`} flexDirection="row" justifyContent="center">
            <Svg source={drawn.svg} alt={alt.slice(0, 2000)} width={drawn.width} height={drawn.height} />
            {/* Copy works on the desktop (0.3.0); a pane (Expand) was not placed there,
                a source block toggled under the drawing made the transcript jump, and
                SendUserFile never returned (0.4.0), so Open and Save go through the OS.
                The controls float over the drawing's corner on hover: no reflow. */}
            <Box position="absolute" top={0} right={0} display="none" hover={{ display: 'flex' }} flexDirection="row" gap={0}>
                {([
                  ['open', () => send('open')],
                  ['save', () => send('save')],
                  ['copy', async (press: { surface: RenderSurface }) => {
                    await mark('copy', 'busy')
                    const copied = await $.ui.copy({ text: seg.raw, surface: press.surface })
                    if (!copied.isCopied) $.ui.log(`rich-replies: copy failed: ${copied.reason}`)
                    await mark('copy', copied.isCopied ? 'ok' : 'fail')
                  }],
                ] as const).map(([action, onPress]) => (
                  <Button key={`${key}:${action}`} label={labelOf(action, noted[key])} plain onPress={onPress}>
                    <Svg source={iconSvg(iconOf(action, noted[key]), colorMode)} alt={labelOf(action, noted[key])} width={ICON_PX} height={ICON_PX} />
                  </Button>
                ))}
            </Box>
          </Box>
        )
      }),
    )

    return (
      <Box flexDirection="column" gap={1}>
        {parts}
      </Box>
    )
  })
}
