#!/usr/bin/env bash
# Usage: build.sh <folder to write to>
# Rebuilds the vendored libraries from npm: MathJax 3 (readable, in chunks well
# under the engine's 1 MiB per-file limit) and @viz-js/viz with its WASM pulled out,
# so the mod compiles it through $.wasm.compile.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
out="$(cd "${1:?give the folder to write to}" && pwd)"; work="$(mktemp -d)"
cp "$here"/*.mjs "$here"/*.js "$work/"
cd "$work"
npm init -y >/dev/null && npm pkg set type=module >/dev/null
npm i --no-audit --no-fund mathjax-full@3.2.1 @viz-js/viz@3.32.0 esbuild >/dev/null
sed -i 's#\.\./node_modules/#./node_modules/#' viz-entry.js
node extract.mjs                      # out/graphviz.wasm + backend.patched.js
node split.mjs                        # parts/*.js
npx esbuild math-entry.js parts/*.js --bundle --splitting --format=esm \
  --platform=neutral --main-fields=module,main --charset=utf8 --legal-comments=eof \
  --chunk-names=mathjax-[name]-[hash] --outdir=outm
npx esbuild viz-entry.js --bundle --format=esm --platform=neutral --legal-comments=eof --outfile=out/viz.js
node visible.mjs outm/*.js
rm -f "$out"/mathjax*.js
cp outm/math-entry.js "$out/mathjax.js"; cp outm/mathjax-chunk-*.js "$out/"
cp out/viz.js out/graphviz.wasm "$out/"
cp node_modules/mathjax-full/LICENSE "$out/LICENSE.mathjax"
echo "vendor rebuilt in $out"
