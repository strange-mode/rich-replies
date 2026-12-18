type Attributes = Record<string, string | number | boolean>
export interface RenderOptions {
  format?: string
  engine?: string
  graphAttributes?: Attributes
  nodeAttributes?: Attributes
  edgeAttributes?: Attributes
}
export interface RenderResult {
  status: 'success' | 'failure'
  output?: string
  errors: { level?: 'error' | 'warning'; message: string }[]
}
export interface Viz {
  /** Never throws: a graph it could only partly read is 'success' with errors. */
  render(src: string, options?: RenderOptions): RenderResult
  /** Throws when the graph does not parse. */
  renderString(src: string, options?: RenderOptions): string
}
export function makeViz($: { wasm: { compile: (source: string) => Promise<WebAssembly.Module> } }): Promise<Viz>
