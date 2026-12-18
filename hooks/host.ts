// Opening and revealing files on the machine Claude Code runs on. A plugin's
// SendUserFile call never returned on the desktop (0.4.0), so Open hands the
// viewer page to the OS's default browser, and Save writes to the Downloads
// folder the OS names and shows the file selected in the file manager.

import type { EngineInterface } from 'claude-code'

export type Platform = 'macos' | 'windows' | 'wsl' | 'linux' | 'unknown'

const win = (path: string) => path.replace(/\//g, '\\')

const powershell = (script: string) => ['powershell.exe', '-NoProfile', '-NonInteractive', '-Command', script]

// The argv that opens a file with its default app.
export function openArgv(platform: Platform, file: string): string[] {
  if (platform === 'windows') return ['explorer.exe', win(file)]
  if (platform === 'macos') return ['open', file]
  if (platform === 'wsl') return ['wslview', file]
  return ['xdg-open', file]
}

// The argv that shows a file selected in the file manager. On Windows the
// "/select," argument goes through PowerShell: passed straight, nothing showed.
// The script is fixed and reads the path from $env:RICH_REPLIES_FILE, so no
// path is ever parsed as PowerShell. [char]34 is a double quote.
export function revealArgv(platform: Platform, file: string): string[] {
  if (platform === 'windows') return powershell(`Start-Process explorer.exe -ArgumentList ('/select,' + [char]34 + $env:RICH_REPLIES_FILE + [char]34)`)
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

// Both ignore exit codes: explorer.exe exits 1 when it worked.
export async function openFile($: EngineInterface, platform: Platform, file: string): Promise<void> {
  await $.process.run(openArgv(platform, file), { timeoutMs: 10_000 })
}
export async function revealFile($: EngineInterface, platform: Platform, file: string): Promise<void> {
  const env = { RICH_REPLIES_FILE: platform === 'windows' ? win(file) : file }
  await $.process.run(revealArgv(platform, file), { timeoutMs: 10_000, env })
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
      ? ['reg.exe', 'query', 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize', '/v', 'AppsUseLightTheme']
      : platform === 'macos'
        ? ['defaults', 'read', '-g', 'AppleInterfaceStyle']
        : undefined
  if (!argv) return false
  try {
    const { exitCode, stdout } = await $.process.run(argv, { timeoutMs: 10_000 })
    return platform === 'windows' ? exitCode === 0 && /\b0x0\b/.test(stdout) : exitCode === 0 && /dark/i.test(stdout)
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
