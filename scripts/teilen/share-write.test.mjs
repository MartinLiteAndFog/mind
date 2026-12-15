// Rights of a partner in a shared branch: pure checks from share-write.ts (no network, no files).
// Characterisation: these pin today's behaviour. Run: node --import tsx --test scripts/teilen/share-write.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  WRITE_CMDS,
  MAX_FILE_BYTES,
  MAX_ARGS_CHARS,
  checkWriteCmd,
  checkPartnerRunCmd,
  checkFilePath,
  checkReadPath,
  checkFileWrite,
  checkWriteArgs,
  checkPartnerTarget,
  logName,
} from "../../src/server/share-write.ts";
import { starterState } from "../../src/core/seed.ts";
import { addChild } from "../../src/core/graph.ts";

const rejected = (r) => assert.equal(typeof r, "string", `expected a rejection text, got ${r}`);
const accepted = (r) => assert.equal(r, null);

test("checkWriteCmd allows exactly the positive list", () => {
  for (const c of WRITE_CMDS) accepted(checkWriteCmd(c));
  for (const c of [
    "remove",
    "move",
    "set-plane",
    "share",
    "share-with",
    "hub",
    "make-bot",
    "set-rules",
    "auto",
    "request",
    "",
  ])
    rejected(checkWriteCmd(c));
});

test("checkPartnerRunCmd: reading and the positive list, nothing else", () => {
  for (const c of ["show", "tree", "search", "read", "files", "messages", ...WRITE_CMDS])
    accepted(checkPartnerRunCmd(c));
  for (const c of ["remove", "share", "hub", "connect", "make-bot", "set-rules", "request"])
    rejected(checkPartnerRunCmd(c));
});

test("checkFilePath rejects paths that leave the node folder or touch bot memory", () => {
  for (const p of [
    "",
    " ",
    "/etc/x.md",
    "../a.md",
    "a/../b.md",
    "./a.md",
    "a\\b.md",
    ".hidden.md",
    "a/.vorher/x.md",
    "a//b.md",
    "a\0.md",
    "CLAUDE.md",
    "claude.local.md",
    "CLAUDE.private.md",
    "AGENTS.md",
    "AGENTS.override.md",
    "sub/CLAUDE.md",
    "x.sh",
    "x.md.exe",
    "x.json",
    "noext",
  ])
    rejected(checkFilePath(p));
  for (const p of ["notes/a.md", "t.csv", "t.txt", "A.MD", "deep/er/path/x.txt"]) accepted(checkFilePath(p));
});

test("checkReadPath: same confinement, any extension", () => {
  accepted(checkReadPath("bild.png"));
  accepted(checkReadPath("notes/a.md"));
  for (const p of ["", "../a", "/a", ".git/config", "a\\b", "CLAUDE.md", "agents.local.md"]) rejected(checkReadPath(p));
});

test("checkFileWrite: hash discipline and size", () => {
  const base = { path: "a.md", content: "x", baseHash: "", currentHash: "" };
  accepted(checkFileWrite(base)); // new file
  rejected(checkFileWrite({ ...base, currentHash: "h1" })); // exists, partner brought no base
  rejected(checkFileWrite({ ...base, baseHash: "h1" })); // vanished
  rejected(checkFileWrite({ ...base, baseHash: "h1", currentHash: "h2" })); // changed meanwhile
  accepted(checkFileWrite({ ...base, baseHash: "h1", currentHash: "h1" }));
  accepted(checkFileWrite({ ...base, content: "a".repeat(MAX_FILE_BYTES) }));
  rejected(checkFileWrite({ ...base, content: "a".repeat(MAX_FILE_BYTES + 1) }));
  rejected(checkFileWrite({ ...base, content: "ä".repeat(MAX_FILE_BYTES / 2 + 1) })); // bytes, not characters
  rejected(checkFileWrite({ ...base, path: "../a.md" })); // path check runs first
});

test("checkWriteArgs: payload cap", () => {
  accepted(checkWriteArgs(["a".repeat(MAX_ARGS_CHARS)]));
  rejected(checkWriteArgs(["a".repeat(MAX_ARGS_CHARS), "b"]));
  rejected(checkWriteArgs(["a".repeat(MAX_ARGS_CHARS / 2), "b".repeat(MAX_ARGS_CHARS / 2), "c"]));
});

test("logName: explicit attribution, else the actor", () => {
  assert.equal(logName("root", "Ann (shared)"), "Ann (shared)");
  assert.equal(logName("root", "  "), "root");
  assert.equal(logName("root", null), "root");
});

// ── checkPartnerTarget on a small graph: owner > root > (child, priv > deep), other ──
function fixture() {
  const s = starterState("Owner");
  const root = addChild(s, "owner", "Shared", "Thema");
  const child = addChild(s, root.id, "Child", "Thema");
  const priv = addChild(s, root.id, "Hidden", "Thema");
  const deep = addChild(s, priv.id, "Deep", "Thema");
  const other = addChild(s, "owner", "Elsewhere", "Thema");
  child.openPoints = ["call Ann", "send file"];
  child.lastWorkedAt = "2026-12-01T10:00:00.000Z";
  const mirror = addChild(s, root.id, "Mirror", "Thema");
  mirror.remote = {
    share: "sh_x",
    origin: "Bob",
    origId: "n1",
    bot: false,
    online: true,
    at: "2026-12-01T10:00:00.000Z",
    canWrite: true,
  };
  const hiddenIds = new Set([priv.id, deep.id]);
  const ask = (o) =>
    checkPartnerTarget({
      s,
      rootId: root.id,
      nodeId: child.id,
      cmd: "note",
      args: ["hi"],
      hidden: (id) => hiddenIds.has(id),
      ...o,
    });
  return { s, root, child, priv, deep, other, mirror, ask };
}

test("checkPartnerTarget: the valid case passes", () => {
  const f = fixture();
  accepted(f.ask({}));
  accepted(f.ask({ nodeId: f.root.id })); // the root itself is part of the branch
});

test("checkPartnerTarget: nodes outside the branch, private, mirrored or missing are refused", () => {
  const f = fixture();
  rejected(f.ask({ nodeId: f.other.id }));
  rejected(f.ask({ nodeId: f.priv.id }));
  rejected(f.ask({ nodeId: f.deep.id })); // inside a private sub-branch
  rejected(f.ask({ nodeId: f.mirror.id }));
  rejected(f.ask({ nodeId: "does-not-exist" }));
  rejected(f.ask({ nodeId: "owner" }));
});

test("checkPartnerTarget: command and payload rules", () => {
  const f = fixture();
  rejected(f.ask({ cmd: "remove" }));
  rejected(f.ask({ args: ["x".repeat(MAX_ARGS_CHARS + 1)] }));
  rejected(f.ask({ nodeId: f.root.id, cmd: "set-title", args: ["New"], at: "2099-01-01T00:00:00.000Z" })); // title of the root stays with the owner
});

test("checkPartnerTarget: replacing commands need a current snapshot", () => {
  const f = fixture();
  const fresh = "2026-12-02T00:00:00.000Z";
  const stale = "2026-11-30T00:00:00.000Z";
  accepted(f.ask({ cmd: "set-summary", args: ["s"], at: fresh }));
  rejected(f.ask({ cmd: "set-summary", args: ["s"], at: null })); // no base
  rejected(f.ask({ cmd: "set-summary", args: ["s"], at: stale })); // owner worked on it since
  rejected(f.ask({ cmd: "set-todos", args: ["a"], at: stale }));
  accepted(f.ask({ cmd: "note", args: ["adds only"], at: stale })); // additive commands need no base
});

test("checkPartnerTarget: close-open checks index and wording", () => {
  const f = fixture();
  accepted(f.ask({ cmd: "close-open", args: ["1"], expect: "call Ann" }));
  rejected(f.ask({ cmd: "close-open", args: ["0"], expect: "call Ann" }));
  rejected(f.ask({ cmd: "close-open", args: ["3"], expect: "call Ann" }));
  rejected(f.ask({ cmd: "close-open", args: ["abc"], expect: "call Ann" }));
  rejected(f.ask({ cmd: "close-open", args: ["1"] })); // no wording
  rejected(f.ask({ cmd: "close-open", args: ["1"], expect: "send file" })); // list shifted
});
