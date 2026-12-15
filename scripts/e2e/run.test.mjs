// The runner must never skip silently: every test script is either run or listed with a reason.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { SKIPPED, discover, kindOf, scriptsDir } from "./run.mjs";

test("every skip entry names an existing script and gives a reason", () => {
  for (const [file, reason] of Object.entries(SKIPPED)) {
    assert.ok(existsSync(join(scriptsDir, file)), `${file} does not exist`);
    assert.ok(typeof reason === "string" && reason.length > 10, `${file} needs a reason`);
  }
});

test("discover splits all test scripts into run and skipped, nothing lost", () => {
  const { run, skipped } = discover({ chromeAvailable: true });
  const names = [...run, ...skipped.map((s) => s.file)];
  assert.equal(new Set(names).size, names.length, "no script twice");
  assert.ok(run.includes("city-spaces.test.mjs"));
  assert.ok(!run.some((f) => f.endsWith("-shot.cjs")), "shot tools are not tests");
  for (const s of skipped) assert.ok(s.reason);
});

test("without Chrome, browser scripts are skipped with a reason, not dropped", () => {
  const withChrome = discover({ chromeAvailable: true });
  const without = discover({ chromeAvailable: false });
  assert.ok(without.skipped.length >= withChrome.skipped.length);
  assert.ok(without.skipped.every((s) => s.reason));
  assert.ok(without.run.includes("city-spaces.test.mjs"), "node-only scripts still run");
});

test("browser scripts that need a snapshot folder argument are skipped with that reason", () => {
  const { run, skipped } = discover({ chromeAvailable: true });
  const snap = skipped.filter((s) => /snapshot/.test(s.reason)).map((s) => s.file);
  assert.ok(snap.includes("city-batch-test.cjs"));
  assert.ok(snap.includes("city-street-mouse-test.cjs"));
  assert.ok(!run.includes("city-batch-test.cjs"));
});

test("Look-build scripts are skipped with that reason", () => {
  const { skipped } = discover({ chromeAvailable: true });
  assert.ok(skipped.some((s) => s.file === "look-skyline-test.cjs" && /Look build/.test(s.reason)));
});

test("scripts that start their own servers carry the marker and are neither unit nor shared-server e2e", () => {
  assert.equal(kindOf("teilen-rechte.test.mjs"), "own");
  const own = discover({ kind: "own" }).run;
  assert.ok(own.includes("teilen-rechte.test.mjs"));
  assert.ok(!discover({ kind: "unit" }).run.includes("teilen-rechte.test.mjs"));
  assert.ok(!discover({ kind: "e2e" }).run.includes("teilen-rechte.test.mjs"));
});

test("scripts without a server need are unit scripts, the rest e2e", () => {
  const unit = discover({ kind: "unit" }).run;
  const e2e = discover({ kind: "e2e" }).run;
  assert.ok(unit.includes("city-rigged-character.test.mjs"));
  assert.ok(!unit.includes("city-spaces.test.mjs"));
  assert.ok(e2e.includes("city-spaces.test.mjs"));
  assert.ok(!e2e.includes("city-rigged-character.test.mjs"));
});
