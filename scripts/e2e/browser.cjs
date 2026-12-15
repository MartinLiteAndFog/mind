// One place for Playwright and the browser path, used by every browser script (issue #84).
//   MIND_E2E_CHROME=/path/to/chrome   (or CHROME_PATH)  use this browser
//   nothing set                       macOS Chrome app if present, else Playwright's own Chromium
const { existsSync } = require("node:fs");

const MAC_CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

/** Browser executable for `chromium.launch({ executablePath })`; undefined means Playwright's own Chromium. */
function chromePath({ env = process.env, exists = existsSync } = {}) {
  const set = env.MIND_E2E_CHROME || env.CHROME_PATH;
  if (set) return set;
  return exists(MAC_CHROME) ? MAC_CHROME : undefined;
}

function playwright() {
  try {
    return require("playwright");
  } catch {
    throw new Error("playwright is not installed. Run `npm ci` in the repository.");
  }
}

/** True if a browser can start: a configured/Mac Chrome, or Playwright's own Chromium is installed. */
function browserAvailable({ env = process.env, exists = existsSync, load = playwright } = {}) {
  if (chromePath({ env, exists })) return true;
  try {
    return exists(load().chromium.executablePath());
  } catch {
    return false;
  }
}

module.exports = { chromePath, playwright, browserAvailable };
