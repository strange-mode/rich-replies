// Every command the mod can run, as an argument list, by platform: register.tsx
// runs them when a drawing's icon is pressed. A plugin's
// SendUserFile call never returned on the desktop (0.4.0), so Open hands the
// viewer page to the OS's default browser, and Save writes to the Downloads
// folder the OS names and shows the file selected in the file manager.

export type Platform = 'macos' | 'windows' | 'wsl' | 'linux' | 'unknown'

export const win = (path: string) => path.replace(/\//g, '\\')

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

// Chromium browsers that can screenshot a page headless, by platform.
export const BROWSERS: Partial<Record<Platform, string[]>> = {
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

// The argv that says whether the OS is in dark mode, where one can.
export function darkModeArgv(platform: Platform): string[] | undefined {
  if (platform === 'windows') return ['reg.exe', 'query', 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize', '/v', 'AppsUseLightTheme']
  if (platform === 'macos') return ['defaults', 'read', '-g', 'AppleInterfaceStyle']
  return undefined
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
