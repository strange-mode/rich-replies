// Opening and revealing files on the machine Claude Code runs on. A plugin's
// SendUserFile call never returned on the desktop (0.4.0), so Open hands the
// viewer page to the OS's default browser, and Save writes to the Downloads
// folder the OS names and shows the file selected in the file manager.

import type { EngineInterface } from 'claude-code'

export type Platform = 'macos' | 'windows' | 'wsl' | 'linux' | 'unknown'

const win = (path: string) => path.replace(/\//g, '\\')

const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
function base64(bytes: number[]): string {
  let out = ''
  for (let i = 0; i < bytes.length; i += 3) {
    const [a, b, c] = [bytes[i]!, bytes[i + 1], bytes[i + 2]]
    const n = (a << 16) | ((b ?? 0) << 8) | (c ?? 0)
    out += B64[(n >> 18) & 63]! + B64[(n >> 12) & 63]! + (b === undefined ? '=' : B64[(n >> 6) & 63]!) + (c === undefined ? '=' : B64[n & 63]!)
  }
  return out
}

// A PowerShell argv that runs `script` as -EncodedCommand (UTF-16LE, base64),
// so no quoting stands between it and PowerShell.
export function powershell(script: string): string[] {
  const bytes: number[] = []
  for (let i = 0; i < script.length; i++) {
    const code = script.charCodeAt(i)
    bytes.push(code & 255, code >> 8)
  }
  return ['powershell.exe', '-NoProfile', '-NonInteractive', '-EncodedCommand', base64(bytes)]
}

const psString = (text: string) => `'${text.replace(/'/g, "''")}'`

// The argv that opens a file with its default app.
export function openArgv(platform: Platform, file: string): string[] {
  if (platform === 'windows') return ['explorer.exe', win(file)]
  if (platform === 'macos') return ['open', file]
  if (platform === 'wsl') return ['wslview', file]
  return ['xdg-open', file]
}

// The argv that shows a file selected in the file manager. On Windows the
// "/select," argument goes through PowerShell: passed straight, nothing showed.
export function revealArgv(platform: Platform, file: string): string[] {
  if (platform === 'windows') return powershell(`Start-Process explorer.exe -ArgumentList ('/select,"' + ${psString(win(file))} + '"')`)
  if (platform === 'macos') return ['open', '-R', file]
  return ['xdg-open', file.replace(/\/[^/]*$/, '')]
}

// The argv that prints the Downloads folder, as the OS names it.
export function downloadsArgv(platform: Platform): string[] {
  if (platform === 'windows') return powershell(`(New-Object -ComObject Shell.Application).NameSpace('shell:Downloads').Self.Path`)
  if (platform === 'linux' || platform === 'wsl') return ['sh', '-c', 'xdg-user-dir DOWNLOAD 2>/dev/null || printf "%s/Downloads" "$HOME"']
  return ['sh', '-c', 'printf "%s/Downloads" "$HOME"']
}

let downloads: string | undefined

// The Downloads folder, asked once per load; undefined when the OS says nothing.
export async function downloadsDir($: EngineInterface, platform: Platform): Promise<string | undefined> {
  if (downloads) return downloads
  const { exitCode, stdout } = await $.process.run(downloadsArgv(platform), { timeoutMs: 10_000 })
  const dir = stdout.trim().replace(/\\/g, '/')
  if (exitCode === 0 && dir) downloads = dir
  return downloads
}

// Runs argv, ignoring exit codes: explorer.exe exits 1 when it worked.
export async function launch($: EngineInterface, argv: string[]): Promise<void> {
  await $.process.run(argv, { timeoutMs: 10_000 })
}

// Chromium browsers that can screenshot a page headless, by platform.
const BROWSERS: Partial<Record<Platform, string[]>> = {
  windows: [
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  ],
  macos: [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ],
  linux: ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge', '/snap/bin/chromium'],
}

let browser: string | null | undefined

// A headless-capable browser on this machine, looked for once per load.
export async function findBrowser($: EngineInterface, platform: Platform): Promise<string | undefined> {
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
export async function isOsDark($: EngineInterface, platform: Platform): Promise<boolean> {
  const argv =
    platform === 'windows'
      ? powershell(`Get-ItemPropertyValue 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize' AppsUseLightTheme`)
      : platform === 'macos'
        ? ['defaults', 'read', '-g', 'AppleInterfaceStyle']
        : undefined
  if (!argv) return false
  try {
    const { exitCode, stdout } = await $.process.run(argv, { timeoutMs: 10_000 })
    return platform === 'windows' ? exitCode === 0 && stdout.trim() === '0' : exitCode === 0 && /dark/i.test(stdout)
  } catch {
    return false
  }
}

// The argv that screenshots `page` (a local HTML file) to `png` at 2x.
export function screenshotArgv(
  exe: string,
  opts: { page: string; png: string; width: number; height: number; dark: boolean; profile: string },
): string[] {
  const native = (p: string) => (/^[A-Za-z]:/.test(p) ? win(p) : p)
  const parts = opts.page.replace(/\\/g, '/').split('/')
  const drive = /^[A-Za-z]:$/.test(parts[0]!) ? `/${parts.shift()}` : ''
  const url = `file://${drive}${drive ? '/' : ''}${parts.map(encodeURIComponent).join('/')}`
  return [
    native(exe),
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--force-device-scale-factor=2',
    ...(opts.dark ? ['--force-dark-mode'] : []),
    `--window-size=${Math.ceil(opts.width)},${Math.ceil(opts.height)}`,
    `--user-data-dir=${native(opts.profile)}`,
    `--screenshot=${native(opts.png)}`,
    url,
  ]
}
