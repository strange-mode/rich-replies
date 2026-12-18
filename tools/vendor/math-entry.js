import { mathjax } from 'mathjax-full/js/mathjax.js'
import { TeX } from 'mathjax-full/js/input/tex.js'
import { SVG } from 'mathjax-full/js/output/svg.js'
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js'
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js'
import { AllPackages } from 'mathjax-full/js/input/tex/AllPackages.js'

let doc = null
let adaptor = null
function init() {
  adaptor = liteAdaptor()
  RegisterHTMLHandler(adaptor)
  const packages = AllPackages.filter(p => p !== 'bussproofs' && p !== 'require' && p !== 'autoload')
  doc = mathjax.document('', {
    InputJax: new TeX({ packages, formatError: (_jax, err) => { throw new Error(err.message) } }),
    OutputJax: new SVG({ fontCache: 'local' }),
  })
}

// TeX source -> { svg, width, height } in ex units converted to px at exPx.
export function texToSvg(tex, display = true) {
  if (!doc) init()
  const node = doc.convert(tex, { display })
  const svgNode = adaptor.firstChild(node)
  return adaptor.outerHTML(svgNode)
}
