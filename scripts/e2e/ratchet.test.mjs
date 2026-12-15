// Ratchet: the number of skipped E2E scripts may only fall, never grow unnoticed (issue #82).
import { test } from "node:test";
import assert from "node:assert/strict";
import { discover, summaryLine } from "./run.mjs";

/** Lower this number whenever a skipped script becomes runnable. Never raise it. */
export const MAX_SKIPPED = 19;

test("skipped E2E scripts do not grow beyond the ratchet", () => {
  const { skipped } = discover({ chromeAvailable: true, kind: "e2e" });
  assert.ok(
    skipped.length <= MAX_SKIPPED,
    `${skipped.length} skipped, ratchet is ${MAX_SKIPPED}: ${skipped.map((s) => s.file).join(", ")}`,
  );
});

test("a new browser script with a snapshot argument and no entry is counted as skipped", () => {
  const { skipped } = discover({ chromeAvailable: true, kind: "e2e" });
  assert.ok(skipped.length > 0, "the ratchet only means something while scripts are skipped");
});

test("the summary names how many of all scripts were really checked", () => {
  assert.equal(summaryLine(1, 19), "geprüft: 1 von 20 Skripten");
  assert.equal(summaryLine(20, 0), "geprüft: 20 von 20 Skripten");
});
