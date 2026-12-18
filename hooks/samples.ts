// One reference sample per format: drawn by the tests on every surface and
// in both colour modes, and handy to paste into a reply to eyeball a change.

const fence = (lang: string, body: string) => '```' + lang + '\n' + body.trim() + '\n```'
const json = (o: unknown) => JSON.stringify(o)

export const SAMPLES: Record<string, string> = {
  math: '$$\n\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}\n$$',
  dot: fence('dot', `
digraph {
  rankdir=LR
  build -> test -> deploy
  deploy [style=filled, fillcolor="#eef2ff"]
}`),
  'mermaid-flowchart': fence('mermaid', 'flowchart LR\n  a[Start] --> b{Ok?}\n  b -- yes --> c[(DB)]\n  b -- no --> a'),
  'mermaid-sequence': fence('mermaid', 'sequenceDiagram\n  A->>B: ping\n  B-->>A: pong'),
  'mermaid-pie': fence('mermaid', 'pie title Pets\n  "Dogs" : 386\n  "Cats" : 85'),
  'mermaid-xychart': fence('mermaid', `
xychart-beta
  title "Sales Revenue"
  x-axis [jan, feb, mar, apr, may, jun]
  y-axis "Revenue (in $)" 4000 --> 11000
  bar [5000, 6000, 7500, 8200, 9500, 10500]
  line [5000, 6000, 7500, 8200, 9500, 10500]`),
  'chart-column': fence('chart', json({ type: 'column', title: 'Builds', data: [['Mon', 12], ['Tue', 19], ['Wed', 7]] })),
  'chart-combo': fence('chart', json({
    type: 'column', labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    series: [{ name: 'Revenue', values: [120, 150, 170, 210] }, { name: 'Target', values: [130, 140, 180, 200], type: 'line' }],
  })),
  'chart-histogram': fence('chart', json({
    type: 'histogram', title: 'Response times', unit: 'ms',
    values: [12, 15, 15, 18, 21, 22, 22, 23, 25, 27, 28, 30, 31, 33, 35, 38, 41, 45, 52, 60, 75, 110],
  })),
  'chart-box': fence('chart', json({
    type: 'box', title: 'Latency by region', unit: 'ms',
    series: [
      { name: 'eu', values: [20, 22, 25, 27, 30, 31, 35, 90] },
      { name: 'us', values: [30, 33, 36, 40, 41, 44, 50, 52] },
      { name: 'ap', values: [55, 60, 62, 64, 70, 72, 80, 81] },
    ],
  })),
  'chart-heatmap': fence('chart', json({
    type: 'heatmap', title: 'Deploys by day and hour',
    x: ['00', '06', '12', '18'], y: ['Mon', 'Tue', 'Wed'],
    values: [[0, 3, 9, 4], [1, 5, 12, 2], [0, 2, null, 7]],
  })),
  'chart-spark': fence('chart', json({ type: 'spark', values: [3, 5, 4, 8, 7, 9, 12, 10] })),
  plot: fence('plot', 'y = x^2\ny = n*log2(n)\nx: 1..20'.replace('n*log2(n)', 'x*log2(x)')),
  svg: fence('svg', '<svg width="120" height="40" viewBox="0 0 120 40"><rect x="0" y="0" width="120" height="40" class="s1"/><text x="10" y="25" fill="#ffffff">hello</text></svg>'),
}
