// Starts Mind for tests: free port, own copy of the synthetic data in the temp folder.
// Never touches the user's running app or the real data folder.
import { spawn } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const appDir = join(here, "..", "..");
export const FIXTURE_DIR = join(here, "fixtures", "minimal");
export const fixtureDir = (name = "minimal") => {
  const dir = join(here, "fixtures", name);
  if (!existsSync(dir)) throw new Error(`unknown fixture "${name}" (expected folder ${dir})`);
  return dir;
};

function freePort() {
  return new Promise((resolve, reject) => {
    const s = createServer();
    s.once("error", reject);
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });
}

async function waitReady(url, child, timeoutMs) {
  const end = Date.now() + timeoutMs;
  while (Date.now() < end) {
    if (child.exitCode !== null) throw new Error(`Mind server exited early (code ${child.exitCode})`);
    try {
      if ((await fetch(`${url}/api/state`)).ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Mind server not ready after ${timeoutMs} ms (${url})`);
}

/** @returns {Promise<{url:string, port:number, dataDir:string, stop():Promise<void>}>} */
export async function startMind({ dataDir, fixture = "minimal" } = {}) {
  const source = fixtureDir(fixture);
  const ownDir = dataDir ?? mkdtempSync(join(tmpdir(), "mind-e2e-"));
  cpSync(source, ownDir, { recursive: true });
  const port = await freePort();
  const child = spawn(process.execPath, ["--import", "tsx", join(appDir, "src/server/standalone.ts")], {
    cwd: appDir,
    env: { ...process.env, MIND_PORT: String(port), DECISION_GRAPH_DATA: ownDir },
    stdio: ["ignore", "ignore", "pipe"],
  });
  let err = "";
  child.stderr.on("data", (d) => {
    err += d;
  });
  const url = `http://127.0.0.1:${port}`;
  const stop = async () => {
    if (child.exitCode === null) {
      const done = new Promise((r) => child.once("exit", r));
      child.kill("SIGTERM");
      setTimeout(() => child.exitCode === null && child.kill("SIGKILL"), 3000).unref();
      await done;
    }
    if (!dataDir) rmSync(ownDir, { recursive: true, force: true });
  };
  try {
    await waitReady(url, child, 20000);
  } catch (e) {
    await stop();
    throw new Error(`${e.message}\n${err}`);
  }
  return { url, port, dataDir: ownDir, stop };
}
