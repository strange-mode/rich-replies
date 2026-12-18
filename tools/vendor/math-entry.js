import { mathjax } from 'mathjax-full/js/mathjax.js'
import { TeX } from 'mathjax-full/js/input/tex.js'
import { SVG } from 'mathjax-full/js/output/svg.js'
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js'
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js'
import { AllPackages } from 'mathjax-full/js/input/tex/AllPackages.js'

let adaptor = null
const docs = {}
// `strict` throws on a command no package knows; the others draw it in red.
function docOf(kind) {
  if (!adaptor) {
    adaptor = liteAdaptor()
    RegisterHTMLHandler(adaptor)
  }
  if (docs[kind]) return docs[kind]
  const skip = ['bussproofs', 'require', 'autoload', ...(kind === 'standard' ? [] : ['noundefined'])]
  const packages = [...AllPackages.filter(p => !skip.includes(p)), ...(kind === 'physics' ? ['physics'] : [])]
  return docs[kind] = mathjax.document('', {
    InputJax: new TeX({ packages, formatError: (_jax, err) => { throw new Error(err.message) } }),
    OutputJax: new SVG({ fontCache: 'local' }),
  })
}

const UNDEFINED = /^Undefined control sequence/

// TeX source -> SVG markup, sized in ex. The physics package redefines standard
// commands (\\div becomes a divergence), so it is used only for a formula with a
// command the other packages lack. One nothing knows is drawn in red.
export function texToSvg(tex, display = true) {
  let node
  for (const kind of ['strict', 'physics', 'standard']) {
    try {
      node = docOf(kind).convert(tex, { display })
      break
    } catch (err) {
      if (kind === 'standard' || !UNDEFINED.test(err.message)) throw err
    }
  }
  const svgNode = adaptor.firstChild(node)
  return adaptor.outerHTML(svgNode)
}
