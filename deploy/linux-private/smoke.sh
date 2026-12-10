#!/usr/bin/env bash
set -euo pipefail
dir="$(cd "$(dirname "$0")" && pwd)"
docker run --rm -i --network none --tmpfs /data:rw,uid=1000,gid=1000,mode=0700 odeon-mind-private:staging sh -ec '
npm run serve > /tmp/mind-smoke.log 2>&1 &
pid=$!
trap "kill $pid 2>/dev/null || true; cat /tmp/mind-smoke.log" EXIT
node --import tsx --input-type=module
' < "$dir/smoke.mjs"
