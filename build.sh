set -eu
node_modules/.bin/esbuild chain=app.js eye=symbol.js preview=play-model.js --loader:.svg=text --bundle --splitting --format=esm --minify --outdir=dist/gpu
node cache-build.mjs
