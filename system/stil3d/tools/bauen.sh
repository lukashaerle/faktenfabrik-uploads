#!/bin/sh
# Bündelt episode.js (+ three.js + core + objekte) zu app.js im Episodenordner. Kein Netz beim Rendern nötig.
# Aufruf: sh system/stil3d/tools/bauen.sh system/ep_<datum>_<slot>
set -e
D=$(cd "$1" && pwd)
S=$(cd "$(dirname "$0")/.." && pwd)
if [ ! -d "$S/node_modules/three" ] || [ ! -x "$S/node_modules/.bin/esbuild" ]; then
  (cd "$S" && npm ci --no-audit --no-fund --loglevel=error || npm i --no-audit --no-fund --loglevel=error)
fi
[ -f "$D/index.html" ] || cp "$S/vorlage/index.html" "$D/index.html"
NODE_PATH="$S/node_modules" "$S/node_modules/.bin/esbuild" "$D/episode.js" --bundle --format=iife --loader:.json=json \
  --outfile="$D/app.js" --log-level=warning
echo "app.js gebaut: $(du -k "$D/app.js" | cut -f1) KB"
