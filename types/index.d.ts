export type ColorMode = 'auto' | 'light' | 'dark'

declare module 'claude-code' {
  interface PluginState {
    'rich-replies': {
      mode: ColorMode
      /** Body text size in CSS px the drawings match; 0 picks each surface's own. */
      size: number
      /** Spike: what the last press under each drawing did, by drawing key. */
      notes: Shaped<Record<string, string>>
    }
  }
}
