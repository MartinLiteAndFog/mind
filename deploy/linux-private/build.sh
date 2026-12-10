#!/usr/bin/env bash
set -euo pipefail
app="$(cd "$(dirname "$0")/../.." && pwd)"
context="$(mktemp -d)"
trap 'rm -rf "$context"' EXIT
# Explicit allowlist; never include data, local credentials, git or node_modules.
cp "$app/package.json" "$app/package-lock.json" "$context/"
cp -R "$app/src" "$app/dist" "$context/"
# Legacy pilot seed is private and not necessary for a restored or fresh Mind.
cp "$app/public-kit/seed-legacy.stub.ts" "$context/src/core/seed-legacy.ts"
cp "$app/deploy/linux-private/Dockerfile" "$context/Dockerfile"
docker build -t odeon-mind-private:staging "$context"
