// No test script may hard-code the port of the user's running app.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const scriptsDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const FIXED = /(127\.0\.0\.1|localhost):5180/;

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === "fixtures" || name === "node_modules") continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else yield p;
  }
}

test("no script hard-codes the app port", () => {
  const hits = [];
  for (const f of walk(scriptsDir)) {
    if (!/\.(c?js|mjs|ts|sh|py)$/.test(f) || f === fileURLToPath(import.meta.url)) continue;
    if (FIXED.test(readFileSync(f, "utf8"))) hits.push(relative(scriptsDir, f));
  }
  assert.deepEqual(hits, []);
});

test("baseUrl reads MIND_E2E_URL and fails with a hint without it", () => {
  const { baseUrl } = createRequire(import.meta.url)("./base-url.cjs");
  const old = process.env.MIND_E2E_URL;
  try {
    process.env.MIND_E2E_URL = "http://127.0.0.1:4000/";
    assert.equal(baseUrl(), "http://127.0.0.1:4000");
    delete process.env.MIND_E2E_URL;
    assert.throws(() => baseUrl(), /npm run e2e/);
  } finally {
    if (old === undefined) delete process.env.MIND_E2E_URL;
    else process.env.MIND_E2E_URL = old;
  }
});
