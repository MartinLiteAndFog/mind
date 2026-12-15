// Test server: free port, own copy of the synthetic data, port released after stop().
import { test } from "node:test";
import assert from "node:assert/strict";
import net from "node:net";
import os from "node:os";
import { startMind } from "./server.mjs";

const portFree = (port) =>
  new Promise((res) => {
    const s = net
      .createServer()
      .once("error", () => res(false))
      .once("listening", () => s.close(() => res(true)));
    s.listen(port, "127.0.0.1");
  });

test("startMind: own port, synthetic data, clean stop", async () => {
  const mind = await startMind();
  try {
    assert.notEqual(mind.port, 5180);
    assert.ok(
      mind.dataDir.startsWith(os.tmpdir()) || mind.dataDir.startsWith(process.env.TMPDIR ?? os.tmpdir()),
      mind.dataDir,
    );
    const r = await fetch(`${mind.url}/api/state`);
    assert.equal(r.status, 200);
    const st = await r.json();
    assert.ok(st.nodes.filter((n) => n.type !== "Person" && n.id !== "owner").length >= 5);
  } finally {
    await mind.stop();
  }
  assert.equal(await portFree(mind.port), true);
});

test("two servers at once get different ports and data", async () => {
  const [a, b] = await Promise.all([startMind(), startMind()]);
  try {
    assert.notEqual(a.port, b.port);
    assert.notEqual(a.dataDir, b.dataDir);
  } finally {
    await Promise.all([a.stop(), b.stop()]);
  }
});
