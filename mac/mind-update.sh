#!/bin/bash
# Mind self-update. Called by the background job (mind-launch.sh --server, every 5 minutes); looks for a new release once an hour.
# Installs only if the user chose automatic updates (~/.config/mind/auto-update = on); otherwise it only says once that one is ready.
# Never interrupts a working bot, never touches ~/Mind/data, returns to the previous version if the new one does not start.
#   Check right now: bash ~/Mind/app/mac/mind-update.sh --now     Turn off: echo off > ~/.config/mind/auto-update
main() {
  set -uo pipefail
  [ -z "${MIND_HOME:-}" ] && [ -f "$HOME/.config/mind/home" ] && MIND_HOME="$(head -1 "$HOME/.config/mind/home")"
  export MIND_HOME="${MIND_HOME:-$HOME/Mind}" MIND_PORT="${MIND_PORT:-5180}"
  local APP="$MIND_HOME/app" DIR="$MIND_HOME/updates" CONF="$HOME/.config/mind/auto-update"
  local BASE="${MIND_UPDATE_BASE:-https://github.com/MartinLiteAndFog/mind/releases/latest/download}"
  export PATH="$MIND_HOME/runtime/node/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin:$PATH"
  [ -d "$APP/.git" ] && return 0                       # developer checkout: updates come from git
  [ -f "$APP/version.json" ] || return 0
  mkdir -p "$DIR"
  log() { echo "$(date '+%Y-%m-%d %H:%M:%S') $*" >> "$DIR/update.log"; }
  tell() { osascript -e 'on run a' -e 'display notification (item 1 of a) with title "Mind"' -e 'end run' "$1" >/dev/null 2>&1 || true; }
  field() { node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"));process.stdout.write(String(j[process.argv[2]]??""))' "$1" "$2"; }

  # once an hour, unless an update is already waiting for a quiet moment
  if [ "${1:-}" != "--now" ] && [ ! -f "$DIR/pending" ] && [ -n "$(find "$DIR/checked" -mmin -60 2>/dev/null)" ]; then return 0; fi
  touch "$DIR/checked"
  curl -fsSL --max-time 30 "$BASE/mind-update.json" -o "$DIR/latest.json" || { log "check failed (offline?)"; return 0; }
  local new old sum
  new=$(field "$DIR/latest.json" build) && sum=$(field "$DIR/latest.json" sha256) && old=$(field "$APP/version.json" build) || { log "unreadable version"; return 0; }
  [[ "$new" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}\.[0-9]+$ && "$sum" =~ ^[0-9a-f]{64}$ ]] || { log "unexpected version file"; return 0; }
  if [ "$new" = "$old" ] || [ "$(printf '%s\n%s\n' "$old" "$new" | sort -V | tail -1)" != "$new" ]; then rm -f "$DIR/pending"; return 0; fi
  [ "$(cat "$DIR/failed" 2>/dev/null)" = "$new" ] && { rm -f "$DIR/pending"; return 0; }   # did not start here: wait for the next release

  if [ "$(cat "$CONF" 2>/dev/null)" != "on" ]; then
    [ "$(cat "$DIR/told" 2>/dev/null)" = "$new" ] || { echo "$new" > "$DIR/told"; tell "Update $new is available. Turn on automatic updates or download it again."; log "$new available, automatic updates are off"; }
    return 0
  fi
  echo "$new" > "$DIR/pending"
  # download once, keep it until a quiet moment
  if [ "$(shasum -a 256 "$DIR/mind.tar.gz" 2>/dev/null | cut -d' ' -f1)" != "$sum" ]; then
    curl -fsSL --max-time 900 "$BASE/mind-update.tar.gz" -o "$DIR/mind.part" || { log "download failed"; return 0; }
    [ "$(shasum -a 256 "$DIR/mind.part" | cut -d' ' -f1)" = "$sum" ] || { rm -f "$DIR/mind.part"; log "checksum mismatch, nothing installed"; return 0; }
    mv "$DIR/mind.part" "$DIR/mind.tar.gz"
  fi
  # a bot is working (or Mind does not answer): try again in 5 minutes
  curl -fsS --max-time 10 "http://127.0.0.1:$MIND_PORT/api/bot/runs" 2>/dev/null | node -e 'let s="";process.stdin.on("data",c=>s+=c).on("end",()=>{try{const r=JSON.parse(s);process.exit(Array.isArray(r)&&!r.some(x=>x.status==="läuft")?0:1)}catch{process.exit(1)}})' || { log "$new waiting: Mind is busy"; return 0; }

  log "installing $new (from $old)"
  local before; before=$(ls -d "$MIND_HOME"/app.before-* 2>/dev/null | wc -l)
  rm -rf "$DIR/run"; mkdir "$DIR/run"
  tar -xzf "$DIR/mind.tar.gz" -C "$DIR/run" --strip-components 1 '*/install.sh' || { log "archive unreadable"; return 0; }
  if MIND_TARBALL="$DIR/mind.tar.gz" MIND_NO_AUTOSTART=1 MIND_NO_OPEN=1 MIND_UPDATING=1 bash "$DIR/run/install.sh" >> "$DIR/update.log" 2>&1; then
    rm -f "$DIR/pending" "$DIR/mind.tar.gz"; log "ok: $new"
    ls -dt "$MIND_HOME"/app.before-* 2>/dev/null | tail -n +3 | while read -r d; do rm -rf "$d"; done   # keep the last two versions
    tell "Updated to $new. Reload the Mind window to see it."
    return 0
  fi
  # nothing was swapped yet (e.g. a bot started in the meantime, no network for packages): leave everything, try again later
  if [ "$(ls -d "$MIND_HOME"/app.before-* 2>/dev/null | wc -l)" -le "$before" ]; then log "$new not installed, will retry"; return 0; fi
  # swapped but it does not run: back to the previous version, skip this release
  local prev pid; prev=$(ls -dt "$MIND_HOME"/app.before-* | head -1)
  pid=$(lsof -nP -tiTCP:"$MIND_PORT" -sTCP:LISTEN 2>/dev/null || true); [ -n "$pid" ] && kill -TERM $pid 2>/dev/null; sleep 2
  rm -rf "$DIR/broken"; mv "$APP" "$DIR/broken" && mv "$prev" "$APP"
  echo "$new" > "$DIR/failed"; rm -f "$DIR/pending"
  MIND_UPDATING=1 /bin/zsh "$APP/mac/mind-launch.sh" --server
  log "$new did not start, back on $old"; tell "Update $new did not start. Mind is back on the previous version."
}
main "$@"; exit 0
