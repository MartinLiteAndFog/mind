// Guard: every test file in the repo is run by `npm test` / `npm run e2e` or listed here with a reason.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { discover } from "./run.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/** Test-like files that `npm test` does not run. Each needs a reason. */
export const EXEMPT = {
  "hub/selftest.mjs": "needs a running hub on port 8099 (package R6)",
};

const looksLikeTest = (f) =>
  /(\.test\.|-test\.|selftest|(^|\/)test_[^/]*\.py$|(^|\/)(verify|check)-[^/]*\.mjs$)/.test(f) &&
  !/^(docs|public|fixtures)\//.test(f) &&
  !f.endsWith(".pyc");

export function uncovered({ files, npmTest, discovered }) {
  const runByRunner = new Set([...discovered.run, ...discovered.skipped.map((s) => s.file)].map((f) => `scripts/${f}`));
  return files.filter((f) => {
    if (EXEMPT[f]) return false;
    if (runByRunner.has(f)) return false;
    if (/^scripts\/(e2e|teilen)\/[^/]+\.test\.mjs$/.test(f)) return false; // globs in `npm test`
    if (/^deploy\/.*test_[^/]*\.py$/.test(f)) return !npmTest.includes("unittest");
    return !npmTest.includes(f);
  });
}

test("every test file runs in npm test or is exempt with a reason", () => {
  const files = execFileSync("git", ["ls-files"], { cwd: root, encoding: "utf8" }).split("\n").filter(looksLikeTest);
  const npmTest = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).scripts.test;
  assert.deepEqual(uncovered({ files, npmTest, discovered: discover() }), []);
});

test("guard: a forgotten test file is reported", () => {
  const discovered = { run: [], skipped: [] };
  assert.deepEqual(uncovered({ files: ["scripts/x.test.mjs"], npmTest: "node a.mjs", discovered }), [
    "scripts/x.test.mjs",
  ]);
});

test("every exemption names a reason", () => {
  for (const [file, reason] of Object.entries(EXEMPT)) assert.ok(reason.length > 10, file);
});
