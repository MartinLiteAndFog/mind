import { test } from "node:test";
import assert from "node:assert/strict";
import { host, setHubHost } from "../../src/server/hub-host.ts";

test("without a host the hub fails closed", () => {
  setHubHost(null);
  assert.throws(() => host(), /hub host not set/);
});

test("the host that was set is the one used", () => {
  const fake = { nodeFilePath: () => "/x" };
  setHubHost(fake);
  assert.equal(host().nodeFilePath("a", "b"), "/x");
  setHubHost(null);
});

test("hub.ts and hub-host.ts do not import bots.ts", async () => {
  const { readFileSync } = await import("node:fs");
  for (const f of ["hub.ts", "hub-host.ts"]) {
    const src = readFileSync(new URL(`../../src/server/${f}`, import.meta.url), "utf8");
    assert.ok(!/from\s+['"]\.\/bots(\.ts)?['"]/.test(src), `${f} imports bots.ts`);
  }
});
