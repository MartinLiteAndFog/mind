#!/bin/bash
# Mind installer for macOS. Safe to run again: it updates the code and keeps your data.
#   curl -fsSL https://raw.githubusercontent.com/MartinLiteAndFog/mind/main/install.sh | bash
# Options (env): MIND_HOME (default ~/Mind) · MIND_PORT (default 5180) · MIND_NO_AUTOSTART=1 · MIND_NO_OPEN=1
# Testing: MIND_TARBALL=<local .tar.gz> · MIND_FORCE_NODE=1 (always use the private Node copy)
set -euo pipefail

REPO="${MIND_REPO:-MartinLiteAndFog/mind}"
MIND_HOME="${MIND_HOME:-$HOME/Mind}"
PORT="${MIND_PORT:-5180}"
APP="$MIND_HOME/app"
DATA="$MIND_HOME/data"
NODE_VERSION="v22.23.5"
say() { printf '\033[1m[mind]\033[0m %s\n' "$*"; }
fail() { printf '\033[31m[mind] %s\033[0m\n' "$*" >&2; exit 1; }

[ "$(uname -s)" = "Darwin" ] || fail "Mind runs on macOS only."
[[ "$PORT" =~ ^[0-9]+$ ]] || fail "Invalid Mind port."
check_idle() {
  local pid
  pid=$(lsof -nP -tiTCP:"$PORT" -sTCP:LISTEN 2>/dev/null || true)
  [ -n "$pid" ] || return 0
  [ -d "$APP" ] && lsof -a -p "$pid" -d cwd -Fn | grep -Fxq "n$(cd "$APP" && pwd -P)" || fail "Another app is using port $PORT. Quit it first."
  curl -fsS --max-time 10 "http://127.0.0.1:$PORT/api/bot/runs" | node -e 'let s=""; process.stdin.on("data",c=>s+=c).on("end",()=>{const r=JSON.parse(s);if(!Array.isArray(r)||r.some(x=>x.status==="läuft"))process.exit(1)})' || fail "Cannot confirm Mind is idle. Wait for jobs to finish and retry."
  RUNNING_PID=$pid
}
mkdir -p "$MIND_HOME" "$DATA"  "$HOME/.config/mind"
echo "$MIND_HOME" > "$HOME/.config/mind/home"

# 1) Node.js (>= 20). Use the system one if present, otherwise a private copy inside ~/Mind/runtime (no admin rights needed).
node_ok() { command -v node >/dev/null 2>&1 && [ "$(node -p 'process.versions.node.split(".")[0]')" -ge 20 ]; }
export PATH="$MIND_HOME/runtime/node/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if [ -n "${MIND_FORCE_NODE:-}" ] || ! node_ok; then
  ARCH=$([ "$(uname -m)" = "arm64" ] && echo arm64 || echo x64)
  say "Downloading Node.js $NODE_VERSION ($ARCH) …"
  rm -rf "$MIND_HOME/runtime/node" && mkdir -p "$MIND_HOME/runtime/node"
  curl -fsSL "https://nodejs.org/dist/$NODE_VERSION/node-$NODE_VERSION-darwin-$ARCH.tar.gz" | tar -xz -C "$MIND_HOME/runtime/node" --strip-components 1
  node_ok || fail "Node.js could not be installed."
fi
say "Node $(node -v)"

# 2) Code: prebuilt release from GitHub (no build step). Data in ~/Mind/data stays untouched.
check_idle
say "Downloading Mind …"
TMP=$(mktemp -d)
if [ -n "${MIND_TARBALL:-}" ]; then tar -xzf "$MIND_TARBALL" -C "$TMP" --strip-components 1   # local test package
else curl -fsSL "https://github.com/$REPO/archive/refs/heads/main.tar.gz" | tar -xz -C "$TMP" --strip-components 1; fi
[ -f "$TMP/dist/index.html" ] || fail "Download incomplete (no prebuilt app)."
[ -f "$TMP/src/server/mail.ts" ] && [ -f "$TMP/dist/universe.html" ] || fail "Inbox release missing. Existing installation untouched."
[ ! -e "$TMP/dist/city" ] && [ ! -e "$TMP/dist/city.html" ] || fail "Unexpected City bundle. Please retry with the Universe release."
say "Installing runtime packages …"

(cd "$TMP" && npm ci --omit=dev --no-audit --no-fund --loglevel=error)
RUNNING_PID=""
check_idle
if [ -n "$RUNNING_PID" ]; then
  kill -TERM "$RUNNING_PID" || fail "Could not stop Mind."
  for i in $(seq 1 30); do kill -0 "$RUNNING_PID" 2>/dev/null || break; sleep 0.5; done
  kill -0 "$RUNNING_PID" 2>/dev/null && fail "Mind is still running."
fi
previous="$MIND_HOME/app.before-$(date +%Y%m%d-%H%M%S)-$$"
if [ -d "$APP" ]; then mv "$APP" "$previous"; say "Previous app saved in $previous"; fi
if ! mv "$TMP" "$APP"; then
  if [ -d "$previous" ] && [ ! -e "$APP" ]; then mv "$previous" "$APP"; fi
  fail "Could not install Mind."
fi
cd "$APP"

# 3) AI subscriptions: Claude Code (claude) and optionally Codex (codex). Bots only use subscription logins, never API keys.
if ! command -v claude >/dev/null 2>&1 && [ ! -x "$HOME/.local/bin/claude" ]; then
  say "Installing Claude Code (official installer) …"
  curl -fsSL https://claude.ai/install.sh | bash || say "Claude Code could not be installed automatically – see https://claude.com/claude-code"
fi
CLAUDE_BIN=$(command -v claude || echo "$HOME/.local/bin/claude")
if [ -x "$CLAUDE_BIN" ] && ! env -u ANTHROPIC_API_KEY "$CLAUDE_BIN" auth status 2>/dev/null | grep -q '"loggedIn": *true'; then
  say "Claude Code is not logged in yet. Run once in Terminal:  claude auth login   (choose your claude.ai account)"
fi
command -v codex >/dev/null 2>&1 && say "Codex found (ChatGPT subscription can work too)." || say "Codex not found – optional: npm i -g @openai/codex && codex login"
[ -d "/Applications/Google Chrome.app" ] || say "Google Chrome not found – install it for the Mind window and PDF export: https://www.google.com/chrome/"

# Owner tool for setup and scripting: ~/Mind/bin/mind <dg command>  (acts as the owner)
mkdir -p "$MIND_HOME/bin"
printf '#!/bin/sh\nPATH="%s/runtime/node/bin:$PATH" DG_NODE=owner DG_MANDATE=owner exec "%s/data/bin/dg" "$@"\n' "$MIND_HOME" "$MIND_HOME" > "$MIND_HOME/bin/mind"
chmod +x "$MIND_HOME/bin/mind"

# 4) Mind.app on the Desktop (starts the server if needed and opens Mind in its own window)
DEST="$HOME/Desktop/Mind.app"
rm -rf "$DEST"; mkdir -p "$DEST/Contents/MacOS" "$DEST/Contents/Resources"
cp "$APP/mac/mind.icns" "$DEST/Contents/Resources/mind.icns"
cp "$APP/mac/mind-launch.sh" "$DEST/Contents/MacOS/mind"; chmod +x "$DEST/Contents/MacOS/mind"
cat > "$DEST/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>CFBundleName</key><string>Mind</string><key>CFBundleDisplayName</key><string>Mind</string>
  <key>CFBundleIdentifier</key><string>app.mind.launcher</string><key>CFBundleVersion</key><string>1</string>
  <key>CFBundlePackageType</key><string>APPL</string><key>CFBundleExecutable</key><string>mind</string>
  <key>CFBundleIconFile</key><string>mind</string><key>LSUIElement</key><true/>
</dict></plist>
PLIST
touch "$DEST"

# 5) Autostart at login (server only; checks every 5 minutes)
if [ -z "${MIND_NO_AUTOSTART:-}" ]; then
  PL="$HOME/Library/LaunchAgents/app.mind.server.plist"; mkdir -p "$(dirname "$PL")"
  cat > "$PL" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>app.mind.server</string>
  <key>ProgramArguments</key><array><string>/bin/zsh</string><string>$APP/mac/mind-launch.sh</string><string>--server</string></array>
  <key>EnvironmentVariables</key><dict><key>MIND_HOME</key><string>$MIND_HOME</string><key>MIND_PORT</key><string>$PORT</string></dict>
  <key>RunAtLoad</key><true/><key>StartInterval</key><integer>300</integer><key>AbandonProcessGroup</key><true/>
  <key>StandardOutPath</key><string>$MIND_HOME/autostart.log</string><key>StandardErrorPath</key><string>$MIND_HOME/autostart.log</string>
</dict></plist>
PLIST
  launchctl bootout "gui/$(id -u)/app.mind.server" 2>/dev/null || true
  launchctl bootstrap "gui/$(id -u)" "$PL" 2>/dev/null || true
fi

# 6) Automatic updates: ask once, off unless the user agrees
UPD="$HOME/.config/mind/auto-update"
if [ ! -f "$UPD" ] && [ -z "${MIND_NO_OPEN:-}" ]; then
  A=$(osascript 2>/dev/null <<'OSA' || true
button returned of (display dialog "Install future Mind updates automatically?" & return & return & "Mind then downloads new versions from the provider's release page and installs them by itself while no bot is working. Your data stays untouched, the previous version is kept." & return & return & "Deutsch: Künftige Updates automatisch installieren? Deine Daten bleiben unverändert." with title "Mind Updates" buttons {"No / Nein", "Yes / Ja"})
OSA
)
  if [ "$A" = "Yes / Ja" ]; then echo on > "$UPD"; elif [ -n "$A" ]; then echo off > "$UPD"; fi
fi

# 7) Start (or restart after an update) and check
BUILD=$(node -p 'JSON.parse(require("fs").readFileSync("version.json","utf8")).build')
MIND_UPDATING=1 MIND_HOME="$MIND_HOME" MIND_PORT="$PORT" /bin/zsh "$APP/mac/mind-launch.sh" --server
curl -fsS "http://127.0.0.1:$PORT/api/health" | grep -qF "\"build\":\"$BUILD\"" || fail "New Mind build did not start. Check $MIND_HOME/mind.log"
curl -fsS "http://127.0.0.1:$PORT/api/direct" | node -e 'let s="";process.stdin.on("data",c=>s+=c).on("end",()=>{if(!Array.isArray(JSON.parse(s)))process.exit(1)})' || fail "Inbox check failed."
curl -fsS "http://127.0.0.1:$PORT/universe.html" | cmp -s - "$APP/dist/universe.html" || fail "Universe page mismatch."
curl -fsS "http://127.0.0.1:$PORT/api/health" | grep -q '"universe-only"' || fail "Expected the Universe edition."
say "Verified Mind $BUILD (Universe edition). Reopen Universe and look for Messages."

[ -z "${MIND_NO_OPEN:-}" ] && open "$DEST" || true

say "Mind is running: http://127.0.0.1:$PORT  ·  data: $DATA"
say "Setup tool:  $MIND_HOME/bin/mind <command>   (e.g. $MIND_HOME/bin/mind tree)"
say "Next: continue with the setup interview described in $APP/INSTALL-AGENT.md (step 3)."
