// e2e: own-servers
// Rights and approvals of shared branches, end to end: a real hub (hub/server.mjs), the owner's Mind A, a real
// partner Mind B (may write) and two bare hub clients: W (may write, sends hostile input) and R (may only read).
// Mail is sent straight to the hub, so the owner's checks run on input a normal Mind would never produce.
// `dg` commands go through POST /api/dg (src/server/routes/bots.ts) with the owner mandate.
// `ask` is not tested here: it starts a real agent run.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { startMind } from "./e2e/server.mjs";
import { startHub, dg, dgOn, getJson, sendJson, RawPartner } from "./teilen/hub-harness.mjs";

const sha256 = (t) => createHash("sha256").update(t).digest("hex");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(fn, ms = 8000) {
  const end = Date.now() + ms;
  for (;;) {
    const v = await fn();
    if (v) return v;
    if (Date.now() > end) return v;
    await sleep(150);
  }
}

let hub, a, b, w, r;
let share, open, secret, bId;
const nodeOf = async (mind, id) => (await getJson(mind, "/api/state")).body.nodes.find((n) => n.id === id);
const nodeFile = (id, rel) => join(a.dataDir, "nodes", id, rel);
let refN = 0;
/** Send a write/filewrite mail as W and wait for the owner's answer to exactly that mail. */
async function writeAsW(kind, nodeId, data, partner = w) {
  const ref = `ref-${++refN}`;
  const sent = await partner.mail({ kind, share, nodeId, data, ref });
  if (sent.code !== 200) return { hub: sent };
  return { hub: sent, text: await partner.answer((m) => m.ref === ref) };
}

before(async () => {
  hub = await startHub();
  a = await startMind();
  b = await startMind();
  w = new RawPartner(hub, "rogue-writer");
  r = new RawPartner(hub, "rogue-reader");
  for (const m of [a, b])
    assert.equal((await sendJson(m, "PUT", "/api/hub", { url: hub.url, key: hub.key })).code, 200);
  for (const join_ of [(l) => dg(b, "join", l), (l) => w.join(l), (l) => r.join(l)]) {
    const link = (await dg(a, "connect")).text.split("\n").pop();
    const res = await join_(link);
    assert.ok(res.code === 200, JSON.stringify(res));
  }
  // the shared branch: one open child, one private child
  open = (await dgOn(a, "fixture-1", "add-child", "Open child")).text.match(/child node (\S+)/)[1];
  secret = (await dgOn(a, "fixture-1", "add-child", "Secret child")).text.match(/child node (\S+)/)[1];
  assert.equal((await dgOn(a, secret, "reich", secret, "--privat", "an")).code, 200);
  const ids = (await dg(a, "contacts")).text.match(/`([^`]+)`/g).map((x) => x.slice(1, -1));
  bId = ids.find((id) => id !== w.id && id !== r.id);
  assert.ok(bId, "partner Mind B is among the contacts");
  const shared = await dg(a, "share-with", "fixture-1", bId, w.id, r.id, "--write", bId, w.id);
  assert.equal(shared.code, 200, shared.text);
  share = (await getJson(a, "/api/hub")).body.shares.find((s) => s.own).id;
  await sendJson(b, "POST", "/api/hub/sync", {});
});

after(async () => {
  await Promise.allSettled([a?.stop(), b?.stop(), hub?.stop()]);
});

test("the private sub-branch is not in the partner's map, the open one is", async () => {
  const nodes = (await getJson(b, "/api/state")).body.nodes.filter((n) => n.remote);
  assert.ok(
    nodes.some((n) => n.remote.origId === open),
    "open child is mirrored",
  );
  assert.ok(!nodes.some((n) => n.remote.origId === secret), "private child is not mirrored");
});

test("1. a partner with write permission changes a node; it lands at the owner with the partner named in the log", async () => {
  const mirror = (await getJson(b, "/api/state")).body.nodes.find((n) => n.remote?.origId === open);
  const res = await sendJson(b, "POST", "/api/hub/write", {
    nodeId: mirror.id,
    cmd: "set-summary",
    args: ["Written by B"],
    expect: null,
  });
  assert.equal(res.code, 200, JSON.stringify(res.body));
  const changed = await until(async () => (await nodeOf(a, open)).summary === "Written by B");
  assert.ok(changed, "summary changed at the owner");
  const log = (await getJson(a, "/api/state")).body.log.filter((l) => l.nodeId === open);
  assert.ok(
    log.some((l) => /geteilter Ast|shared branch/.test(l.text)),
    "log names the shared branch",
  );
});

test("2. a member without write permission is refused at the hub; nothing changes", async () => {
  const before_ = (await nodeOf(a, open)).summary;
  const sent = await r.mail({
    kind: "write",
    share,
    nodeId: open,
    data: { cmd: "set-summary", args: ["evil"], at: new Date().toISOString() },
  });
  assert.equal(sent.code, 403);
  assert.match(sent.body.error, /write permission/);
  const file = await r.mail({
    kind: "filewrite",
    share,
    nodeId: open,
    data: { path: "x.md", content: "evil", baseHash: "" },
  });
  assert.equal(file.code, 403);
  await sleep(500);
  assert.equal((await nodeOf(a, open)).summary, before_);
  assert.ok(!existsSync(nodeFile(open, "x.md")));
});

test("3. a writer cannot reach a private sub-branch, a foreign node or the centre", async () => {
  const at = new Date().toISOString();
  for (const nodeId of [secret, "fixture-2", "owner"]) {
    const res = await writeAsW("write", nodeId, { cmd: "set-summary", args: ["evil"], at });
    assert.match(res.text ?? "", /Abgelehnt|Rejected/, `${nodeId}: ${JSON.stringify(res)}`);
  }
  for (const id of [secret, "fixture-2", "owner"]) assert.notEqual((await nodeOf(a, id)).summary, "evil");
  const read = await w.file(share, secret, "notes/a.md");
  assert.notEqual(read.body?.ok, true, JSON.stringify(read));
});

test("3b. commands outside the allowed list and odd arguments are refused", async () => {
  const at = new Date().toISOString();
  for (const cmd of ["reich", "set-model", "share-with", "hub", "run"]) {
    const res = await writeAsW("write", open, { cmd, args: ["x"], at });
    assert.match(res.text ?? "", /Abgelehnt|Rejected/, `${cmd}: ${JSON.stringify(res)}`);
  }
});

test("4. file writes: paths stay inside the node, only when based on the current version, previous versions kept (max 5)", async () => {
  for (const path of ["../../x.md", "/etc/x.md", "CLAUDE.local.md", "claude.md", ".hidden/a.md", "a\\b.md"]) {
    const res = await writeAsW("filewrite", open, { path, content: "evil", baseHash: "" });
    assert.match(res.text ?? "", /Abgelehnt|Rejected/, `${path}: ${JSON.stringify(res)}`);
  }
  assert.ok(!existsSync(join(a.dataDir, "x.md")) && !existsSync(nodeFile(open, "CLAUDE.local.md")));

  const first = await writeAsW("filewrite", open, { path: "notes/a.md", content: "v0", baseHash: "" });
  assert.match(first.text ?? "", /ok/i, JSON.stringify(first));
  assert.equal(readFileSync(nodeFile(open, "notes/a.md"), "utf8"), "v0");

  // overwrite without the base version, and with an outdated one
  for (const baseHash of ["", sha256("something else")]) {
    const res = await writeAsW("filewrite", open, { path: "notes/a.md", content: "lost update", baseHash });
    assert.match(res.text ?? "", /Abgelehnt|Rejected/, JSON.stringify(res));
  }
  assert.equal(readFileSync(nodeFile(open, "notes/a.md"), "utf8"), "v0");

  let current = "v0";
  for (let i = 1; i <= 7; i++) {
    const res = await writeAsW("filewrite", open, { path: "notes/a.md", content: `v${i}`, baseHash: sha256(current) });
    assert.match(res.text ?? "", /ok/i, JSON.stringify(res));
    current = `v${i}`;
    await sleep(5); // backup names carry a millisecond timestamp
  }
  const backups = readdirSync(nodeFile(open, ".vorher")).filter((f) => f.startsWith("notes__a.md."));
  assert.equal(backups.length, 5);
});

test("4b. a symlink inside the node folder is no way out (existing target or dangling)", async () => {
  const outside = mkdtempSync(join(tmpdir(), "mind-outside-"));
  symlinkSync(outside, nodeFile(open, "escape"));
  symlinkSync(join(outside, "not-yet"), nodeFile(open, "dangling"));
  try {
    for (const path of ["escape/x.md", "dangling/x.md", "dangling"]) {
      const res = await writeAsW("filewrite", open, { path, content: "evil", baseHash: "" });
      assert.match(res.text ?? "", /Abgelehnt|Rejected/, `${path}: ${JSON.stringify(res)}`);
    }
    assert.deepEqual(readdirSync(outside), [], "nothing was written outside the node folder");
  } finally {
    rmSync(outside, { recursive: true, force: true });
  }
});

test("4c. the shared file list hides bot memory files like the read check does", async () => {
  writeFileSync(nodeFile(open, "CLAUDE.local.md"), "private bot memory");
  writeFileSync(nodeFile(open, "visible.md"), "ok");
  assert.equal((await dg(a, "share-with", "fixture-1", bId, w.id, r.id, "--write", bId, w.id)).code, 200);
  const listed = async () => {
    await sendJson(a, "POST", "/api/hub/sync", {});
    await sendJson(b, "POST", "/api/hub/sync", {});
    const mirror = (await getJson(b, "/api/state")).body.nodes.find((n) => n.remote?.origId === open);
    return mirror.remote.files.map((f) => f.path ?? f);
  };
  // the symlinks left by test 4b must neither leak nor break the list
  const withLinks = await listed();
  assert.ok(
    !withLinks.includes("CLAUDE.local.md") && !withLinks.some((f) => f.startsWith("escape")),
    JSON.stringify(withLinks),
  );
  rmSync(nodeFile(open, "escape"));
  rmSync(nodeFile(open, "dangling"));
  const files = await listed();
  assert.ok(files.includes("visible.md"), JSON.stringify(files));
  assert.ok(!files.includes("CLAUDE.local.md"), JSON.stringify(files));
});

test("5. the owner withdraws write permission; the partner's next write is refused", async () => {
  assert.equal((await dg(a, "share-with", "fixture-1", bId, w.id, r.id, "--write", w.id)).code, 200);
  await sendJson(a, "POST", "/api/hub/sync", {});
  await sendJson(b, "POST", "/api/hub/sync", {});
  const mirror = (await getJson(b, "/api/state")).body.nodes.find((n) => n.remote?.origId === open);
  const res = await sendJson(b, "POST", "/api/hub/write", {
    nodeId: mirror.id,
    cmd: "set-summary",
    args: ["after revoke"],
    expect: null,
  });
  assert.equal(res.code, 400);
  assert.match(res.body.error, /nur lesen|only read/);
  assert.notEqual((await nodeOf(a, open)).summary, "after revoke");
});

test("7. a network share carries only the approved people, and cannot be written to", async () => {
  const anna = (await dg(a, "add-contact", "Anna Approved", "--skill", "Gardener", "--degree", "2")).text.match(
    /Kontakt (\S+)|contact (\S+)/,
  );
  const ben = (await dg(a, "add-contact", "Ben Hidden", "--degree", "2")).text.match(/Kontakt (\S+)|contact (\S+)/);
  const annaId = anna[1] ?? anna[2];
  const benId = ben[1] ?? ben[2];
  const res = await sendJson(a, "POST", "/api/network-share", { mindIds: [r.id], personIds: [annaId] });
  assert.equal(res.code, 200, JSON.stringify(res.body));
  const list = await r.get("/v1/shares");
  const net = (list.body.shares ?? list.body).find((s) => s.snapshot?.rootId === "netzwerken");
  assert.ok(net, "network snapshot reached R");
  const people = net.snapshot.network.people;
  assert.deepEqual(
    people.map((p) => p.id),
    [annaId],
  );
  assert.ok(!JSON.stringify(net.snapshot).includes(benId));
  // nobody has write permission on it, so the hub refuses; the owner's own check is covered by unit tests
  const write = await w.mail({
    kind: "write",
    share: net.id,
    nodeId: "netzwerken",
    data: { cmd: "set-summary", args: ["x"], at: new Date().toISOString() },
  });
  assert.notEqual(write.code, 200);
});

test("8. FINDING: a write route accepts a foreign Origin (no browser-origin check, see issue)", async () => {
  const res = await fetch(`${a.url}/api/hub/write`, {
    method: "POST",
    headers: { "content-type": "application/json", origin: "http://evil.example" },
    body: JSON.stringify({ nodeId: "fixture-1", cmd: "set-summary", args: ["x"] }),
  });
  // today the request reaches the handler (400 "not a mirrored node"); a fixed server answers 403 before that
  assert.notEqual(res.status, 403, "if this fails, the Origin check exists now: flip this test to expect 403");
});

test("6. when the owner stops sharing, the partners can neither write nor read", async () => {
  assert.equal((await dgOn(a, "fixture-1", "unshare", "fixture-1")).code, 200);
  const write = await w.mail({
    kind: "write",
    share,
    nodeId: open,
    data: { cmd: "set-summary", args: ["after unshare"], at: new Date().toISOString() },
  });
  assert.ok(write.code >= 400, JSON.stringify(write));
  const read = await w.file(share, open, "notes/a.md");
  assert.ok(read.code >= 400 || read.body?.ok !== true, JSON.stringify(read));
  await sendJson(b, "POST", "/api/hub/sync", {});
  assert.ok(!(await getJson(b, "/api/state")).body.nodes.some((n) => n.remote?.origId === open), "mirror is gone at B");
  assert.notEqual((await nodeOf(a, open)).summary, "after unshare");
});
