#!/bin/sh
# Look-Team: baut eine Vorschau NUR für ein Look-Paket. Fasst dist/city und city.html nicht an.
# Aufruf: scripts/look-build.sh <paket>   ->  ${MIND_E2E_URL:-<server from npm run e2e>}/city-look-<paket>.html?layout=real&hour=12&quality=auto
set -e
cd "$(dirname "$0")/.."
P="$1"
[ -n "$P" ] && [ -f "src/city/look/$P/dev-entry.js" ] || { echo "usage: look-build.sh <paket> (src/city/look/<paket>/dev-entry.js fehlt)"; exit 1; }
mkdir -p dist/look
./node_modules/.bin/esbuild "src/city/look/$P/dev-entry.js" --bundle --format=esm --outfile="dist/look/$P.js" --log-level=warning
sed "s@/src/city/prototype.js?v=[0-9]*@/look/$P.js?t=$(date +%s)@" city.html > "dist/city-look-$P.html"
grep -q "/look/$P.js" "dist/city-look-$P.html" || { echo "Skript-Anker in city.html nicht gefunden"; exit 1; }
echo "ok dist/city-look-$P.html"
