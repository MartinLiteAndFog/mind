#!/usr/bin/env bash
set -euo pipefail
dir="$(cd "$(dirname "$0")" && pwd)"
volume="$(docker volume create)"
trap 'docker volume rm "$volume" >/dev/null' EXIT
for phase in write read; do
 docker run --rm -i --network none -v "$volume:/data" -e STAGE_PHASE="$phase" -e DG_BOT_RUNTIME=test odeon-mind-private:staging sh -ec '
npm run serve > /tmp/mind-persistence.log 2>&1 &
pid=$!
trap "kill $pid 2>/dev/null || true; cat /tmp/mind-persistence.log" EXIT
node --import tsx --input-type=module
' < "$dir/persistence.mjs"
done
