// One command for all E2E scripts: starts a test server (own port, synthetic data), sets MIND_E2E_URL,
// runs every test script and lists what was skipped and why. Nothing is skipped silently.
//   npm run e2e                 all
//   npm run e2e -- city-spaces  only scripts whose name contains the text
//   npm run e2e -- --list       show what would run and what is skipped
import { spawn } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { startMind } from "./server.mjs";

export const scriptsDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const { browserAvailable } = createRequire(import.meta.url)("./browser.cjs");
const TIMEOUT_MS = 240_000;

/** Scripts that cannot run unattended yet. Each needs a reason; a new issue tracks the fix. */
export const SKIPPED = {
  "look-rooftop-bar-mika-test.cjs": "needs a Look build (city-look-rooftop-bar.html is not part of dist/)",
  "look-skyline-test.cjs": "needs a Look build (city-look-*.html is not part of dist/)",
};

const isTest = (f) => /(-test\.cjs|\.test\.(cjs|mjs))$/.test(f);
const source = (f) => readFileSync(join(scriptsDir, f), "utf8");
const usesBrowser = (f) => /chromium\.launch/.test(source(f));
const needsSnapshotDir = (f) => /process\.argv\[2\]/.test(source(f)) && usesBrowser(f);

/** "e2e" needs the shared test server (reads MIND_E2E_URL), "own" starts its own servers (marker line
 *  `// e2e: own-servers`, e.g. a hub plus several Minds), "unit" runs on its own. */
export const kindOf = (f) => {
  const src = source(f);
  if (src.includes("// e2e: own-servers")) return "own";
  return src.includes("base-url.cjs") ? "e2e" : "unit";
};

export function discover({ chromeAvailable = browserAvailable(), kind } = {}) {
  const run = [];
  const skipped = [];
  for (const f of readdirSync(scriptsDir)
    .filter(isTest)
    .filter((f) => !kind || kindOf(f) === kind)
    .sort()) {
    if (SKIPPED[f]) skipped.push({ file: f, reason: SKIPPED[f] });
    else if (needsSnapshotDir(f))
      skipped.push({
        file: f,
        reason: "needs a snapshot folder as argument (frozen build, see issue Selbsttest-Fassung)",
      });
    else if (usesBrowser(f) && !chromeAvailable)
      skipped.push({ file: f, reason: "needs a browser: set MIND_E2E_CHROME or install the Chrome app" });
    else run.push(f);
  }
  return { run, skipped };
}

/** One line that says how much was really checked, so a green run cannot hide skipped scripts. */
export const summaryLine = (ran, skipped) => `geprüft: ${ran} von ${ran + skipped} Skripten`;

function runScript(file, env) {
  return new Promise((resolve) => {
    const started = Date.now();
    const child = spawn(process.execPath, [join(scriptsDir, file)], {
      cwd: join(scriptsDir, ".."),
      env,
      stdio: ["ignore", "pipe", "pipe"],
    });
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (out += d));
    const timer = setTimeout(() => child.kill("SIGKILL"), TIMEOUT_MS);
    child.on("exit", (code, signal) => {
      clearTimeout(timer);
      resolve({
        file,
        ok: code === 0,
        seconds: ((Date.now() - started) / 1000).toFixed(1),
        tail: out.trim().split("\n").slice(-6).join("\n"),
        signal,
      });
    });
  });
}

async function main() {
  const args = process.argv.slice(2);
  const unit = args.includes("--unit");
  const found = discover({ kind: unit ? "unit" : "e2e" });
  const own = unit ? { run: [], skipped: [] } : discover({ kind: "own" });
  const run = [...found.run, ...own.run];
  const skipped = [...found.skipped, ...own.skipped];
  const filter = args.find((a) => !a.startsWith("--"));
  const todo = filter ? run.filter((f) => f.includes(filter)) : run;
  if (args.includes("--list")) {
    console.log(`run (${run.length}):\n  ${run.join("\n  ")}`);
    console.log(`skipped (${skipped.length}):\n  ${skipped.map((s) => `${s.file}: ${s.reason}`).join("\n  ")}`);
    return 0;
  }
  const mind = unit ? null : await startMind();
  if (mind) console.log(`test server ${mind.url} (data ${mind.dataDir})`);
  const results = [];
  try {
    for (const f of todo) {
      const r = await runScript(f, mind && kindOf(f) === "e2e" ? { ...process.env, MIND_E2E_URL: mind.url } : process.env);
      results.push(r);
      console.log(`${r.ok ? "PASS" : "FAIL"} ${f} (${r.seconds} s)`);
      if (!r.ok) console.log(r.tail.replace(/^/gm, "    "));
    }
  } finally {
    await mind?.stop();
  }
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${summaryLine(results.length, skipped.length)}`);
  console.log(`${results.length - failed.length} passed, ${failed.length} failed, ${skipped.length} skipped`);
  for (const s of skipped) console.log(`  skipped ${s.file}: ${s.reason}`);
  return failed.length ? 1 : 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) process.exit(await main());
