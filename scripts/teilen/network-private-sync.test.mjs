// Network sharing (what a contact list may reveal) and the owner-only private sync (HTTPS, conflicts, secrets).
// Characterisation. Run: node --import tsx --test scripts/teilen/network-private-sync.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  NETWORK_RELATIONS,
  addLocalContact,
  approvedPeople,
  networkSnapshot,
  peerAnchor,
} from "../../src/core/network-sharing.ts";
import { syncPrivateState } from "../../src/server/private-sync.ts";
import { starterState } from "../../src/core/seed.ts";

function network() {
  const s = starterState("Owner");
  const ann = addLocalContact(s, "Ann", "Law", "Legal", 1);
  const bob = addLocalContact(s, "Bob", "Tax", "Finance", 2);
  const cy = addLocalContact(s, "Cy", "Art", "Culture", 5);
  const dee = addLocalContact(s, "Dee", "Code", "Tech", 3);
  for (const n of [ann, bob, dee]) n.connectionShare = true;
  cy.connectionShare = false; // not approved
  bob.private = true; // approved but private
  dee.summary = "secret notes about Dee";
  dee.connectionMind = { name: "Dee", peerId: "peer-dee" };
  return { s, ann, bob, cy, dee };
}

test("approvedPeople: only approved, public people", () => {
  const { s, ann, dee } = network();
  assert.deepEqual(
    approvedPeople(s)
      .map((n) => n.id)
      .sort(),
    [ann.id, dee.id].sort(),
  );
});

test("approvedPeople: a private ancestor hides the person", () => {
  const { s, ann } = network();
  const parent = s.edges.find((e) => e.primary && e.to === ann.id).from;
  s.nodes.find((n) => n.id === parent).private = true;
  assert.equal(approvedPeople(s).length, 0);
});

test("networkSnapshot: only id, title, sector, skill; no closeness, notes, contact data", () => {
  const { s, dee } = network();
  dee.title = "D".repeat(300);
  const snap = networkSnapshot(s);
  assert.equal(snap.version, 1);
  for (const p of snap.people) assert.deepEqual(Object.keys(p).sort(), ["id", "sector", "skill", "title"]);
  assert.equal(snap.people.find((p) => p.id === dee.id).title.length, 160);
  assert.doesNotMatch(JSON.stringify(snap), /secret notes|connectionCloseness|peer-dee/);
});

test("networkSnapshot: only edges of the allowed kinds between shared people", () => {
  const { s, ann, bob, dee } = network();
  const edge = (from, to, type) =>
    s.edges.push({ id: `${from}>${to}:${type}`, from, to, primary: false, type, sourceIds: [] });
  edge(ann.id, dee.id, "FRIEND"); // allowed
  edge("owner", ann.id, "KENNT"); // owner is part of the set
  edge(ann.id, dee.id, "SECRET_LINK"); // kind not in NETWORK_RELATIONS
  edge(ann.id, bob.id, "FRIEND"); // bob is private
  const types = networkSnapshot(s).edges.map((e) => `${e.from}>${e.to}:${e.type}`);
  assert.ok(types.includes(`${ann.id}>${dee.id}:FRIEND`));
  assert.ok(types.includes(`owner>${ann.id}:KENNT`));
  assert.ok(!types.some((t) => t.includes("SECRET_LINK") || t.includes(bob.id)));
  assert.ok(NETWORK_RELATIONS.includes("FRIEND") && !NETWORK_RELATIONS.includes("SECRET_LINK"));
});

test("peerAnchor: finds a local person by peer id, nothing for unknown or empty ids", () => {
  const { s, dee } = network();
  assert.equal(peerAnchor(s, "peer-dee").id, dee.id);
  assert.equal(peerAnchor(s, "peer-unknown"), undefined);
  assert.equal(peerAnchor(s, ""), undefined);
});

// ── private sync: fetch is replaced, the "cloud" is a variable ──
const state = (revision, extra = {}) => ({ revision, nodes: [{ id: "owner" }], edges: [], ...extra });
const CANARY = `canary-${Date.now()}`;

function harness({ url = "https://hub.example", local = state(1), cloud = null } = {}) {
  const dataDir = mkdtempSync(join(tmpdir(), "mind-psync-"));
  const calls = [];
  const h = { local, cloud, writes: [] };
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (u, init = {}) => {
    calls.push({ url: String(u), method: init.method ?? "GET", headers: init.headers ?? {}, body: init.body ?? "" });
    const json = (status, body) => new Response(JSON.stringify(body), { status });
    if ((init.method ?? "GET") === "GET") return h.cloud ? json(200, h.cloud) : json(404, { error: "No snapshot" });
    const sent = JSON.parse(init.body);
    const rev = (h.cloud?.cloudRevision ?? 0) + 1;
    h.cloud = { cloudRevision: rev, state: sent.state };
    return json(200, { ok: true, snapshot: { cloudRevision: rev } });
  };
  const options = {
    url,
    mindId: "m1",
    secret: CANARY,
    dataDir,
    readState: () => h.local,
    writeState: (s) => {
      h.local = { ...s };
      h.writes.push(s.revision);
      return { ok: true, revision: s.revision };
    },
    active: () => true,
  };
  const done = () => {
    globalThis.fetch = realFetch;
    rmSync(dataDir, { recursive: true, force: true });
  };
  return { h, calls, options, dataDir, done };
}

test("private sync: refuses anything but a plain HTTPS address", async () => {
  for (const url of [
    "http://hub.example",
    "https://user:pw@hub.example",
    "https://hub.example/?x=1",
    "https://hub.example/#frag",
  ]) {
    const t = harness({ url });
    try {
      await assert.rejects(syncPrivateState(t.options), /HTTPS/);
      assert.equal(t.calls.length, 0, `no request for ${url}`);
    } finally {
      t.done();
    }
  }
});

test("private sync: inactive means no work and no request", async () => {
  const t = harness();
  try {
    assert.equal(await syncPrivateState({ ...t.options, active: () => false }), "busy");
    assert.equal(t.calls.length, 0);
  } finally {
    t.done();
  }
});

test("private sync: first run pushes; the secret travels only in the header", async () => {
  const t = harness();
  try {
    assert.equal(await syncPrivateState(t.options), "push");
    const put = t.calls.find((c) => c.method === "PUT");
    assert.equal(put.headers["x-mind-secret"], CANARY);
    for (const c of t.calls) {
      assert.ok(!c.url.includes(CANARY), "secret in URL");
      assert.ok(!String(c.body).includes(CANARY), "secret in body");
    }
    assert.equal(t.h.cloud.cloudRevision, 1);
  } finally {
    t.done();
  }
});

test("private sync: both sides differ without a checkpoint is a conflict, nothing is written", async () => {
  const t = harness({ local: state(3), cloud: { cloudRevision: 2, state: state(9, { nodes: [{ id: "x" }] }) } });
  try {
    assert.equal(await syncPrivateState(t.options), "conflict");
    assert.equal(t.calls.filter((c) => c.method === "PUT").length, 0);
    assert.deepEqual(t.h.writes, []);
  } finally {
    t.done();
  }
});

test("private sync: a newer cloud state is pulled and the local state is kept as a recovery file", async () => {
  const t = harness();
  try {
    assert.equal(await syncPrivateState(t.options), "push");
    t.h.cloud = { cloudRevision: 2, state: state(5, { nodes: [{ id: "owner" }, { id: "new" }] }) };
    assert.equal(await syncPrivateState(t.options), "pull");
    assert.deepEqual(t.h.writes, [5]);
    const files = readdirSync(join(t.dataDir, "private-sync"));
    assert.ok(
      files.some((f) => f.startsWith("recovery-")),
      `recovery file missing: ${files}`,
    );
  } finally {
    t.done();
  }
});

test("private sync: nothing changed is reported as unchanged", async () => {
  const t = harness();
  try {
    await syncPrivateState(t.options);
    assert.equal(await syncPrivateState(t.options), "unchanged");
    assert.equal(t.calls.filter((c) => c.method === "PUT").length, 1);
  } finally {
    t.done();
  }
});
