// Browser scripts find Playwright and the browser in one place, without machine paths (issue #84).
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromePath } = require("./browser.cjs");
const scriptsDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const MAC = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

test("MIND_E2E_CHROME wins over CHROME_PATH and the Mac default", () => {
  const env = { MIND_E2E_CHROME: "/a/chrome", CHROME_PATH: "/b/chrome" };
  assert.equal(chromePath({ env, exists: () => true }), "/a/chrome");
  assert.equal(chromePath({ env: { CHROME_PATH: "/b/chrome" }, exists: () => true }), "/b/chrome");
});

test("without a variable the Mac Chrome app is used only if it exists", () => {
  assert.equal(chromePath({ env: {}, exists: (p) => p === MAC }), MAC);
  assert.equal(
    chromePath({ env: {}, exists: () => false }),
    undefined,
    "undefined lets Playwright use its own Chromium",
  );
});

test("a browser is available through Playwright's own Chromium when no Chrome is set", () => {
  const { browserAvailable } = require("./browser.cjs");
  const load = () => ({ chromium: { executablePath: () => "/pw/chromium" } });
  assert.equal(browserAvailable({ env: {}, exists: (p) => p === "/pw/chromium", load }), true);
  assert.equal(browserAvailable({ env: {}, exists: () => false, load }), false);
  assert.equal(
    browserAvailable({
      env: {},
      exists: () => false,
      load: () => {
        throw new Error("none");
      },
    }),
    false,
  );
});

test("no script hard-codes a Chrome path or fetches Playwright from the npx cache", () => {
  const offenders = readdirSync(scriptsDir)
    .filter((f) => /\.(cjs|mjs|js)$/.test(f))
    .filter((f) => /Google Chrome\.app|_npx/.test(readFileSync(join(scriptsDir, f), "utf8")));
  assert.deepEqual(offenders, []);
});
