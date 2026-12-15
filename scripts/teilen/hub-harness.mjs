// Test helper: a real hub (hub/server.mjs) on a free port plus helpers to wire Minds to it.
// Never touches the user's app, data folder or a public hub.
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const hubScript = join(here, "..", "..", "hub", "server.mjs");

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

/** @returns {Promise<{url:string, key:string, stop():Promise<void>}>} */
export async function startHub() {
  const port = await freePort();
  const dir = mkdtempSync(join(tmpdir(), "mind-hub-e2e-"));
  const key = `test-key-${Date.now()}`;
  const child = spawn(process.execPath, [hubScript], {
    env: { ...process.env, PORT: String(port), HUB_DATA: dir, HUB_KEY: key },
    stdio: ["ignore", "ignore", "pipe"],
  });
  let err = "";
  child.stderr.on("data", (d) => (err += d));
  const url = `http://127.0.0.1:${port}`;
  const end = Date.now() + 10000;
  for (;;) {
    if (child.exitCode !== null) throw new Error(`hub exited early: ${err}`);
    try {
      if ((await fetch(`${url}/v1/hello`, { method: "POST", body: "{}" })).status < 500) break;
    } catch {
      /* not up yet */
    }
    if (Date.now() > end) throw new Error(`hub not ready: ${err}`);
    await new Promise((r) => setTimeout(r, 100));
  }
  const stop = async () => {
    if (child.exitCode === null) {
      const done = new Promise((r) => child.once("exit", r));
      child.kill("SIGTERM");
      setTimeout(() => child.exitCode === null && child.kill("SIGKILL"), 3000).unref();
      await done;
    }
    rmSync(dir, { recursive: true, force: true });
  };
  return { url, key, stop };
}

/** Owner-only `dg` command on a Mind (same path as the chat: POST /api/dg with the owner mandate). */
export async function dgOn(mind, node, cmd, ...args) {
  const r = await fetch(`${mind.url}/api/dg`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ cmd, args, node, actor: "owner", thread: "e2e", depth: 0, mandate: "owner", as: "owner" }),
  });
  return { code: r.status, text: await r.text() };
}

export const dg = (mind, cmd, ...args) => dgOn(mind, null, cmd, ...args);

/** A bare hub client without a Mind behind it: lets a test send exactly the mail it wants (hostile inputs). */
export class RawPartner {
  constructor(hub, name) {
    this.hub = hub;
    this.name = name;
    this.id = `raw${randomBytes(8).toString("hex")}`;
    this.secret = randomBytes(24).toString("hex");
  }
  headers() {
    return { "content-type": "application/json", "x-mind-id": this.id, "x-mind-secret": this.secret };
  }
  /** Join through a one-time connection link (as printed by `dg connect`). */
  async join(link) {
    const code = link.trim().split("#")[1];
    const r = await fetch(`${this.hub.url}/v1/connect`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ mindId: this.id, secret: this.secret, name: this.name, code }),
    });
    return { code: r.status, body: await r.json().catch(() => null) };
  }
  async post(path, data) {
    const r = await fetch(`${this.hub.url}${path}`, {
      method: "POST",
      headers: this.headers(),
      body: JSON.stringify(data),
    });
    return { code: r.status, body: await r.json().catch(() => null) };
  }
  mail(data) {
    return this.post("/v1/mail", data);
  }
  async get(path) {
    const r = await fetch(`${this.hub.url}${path}`, { headers: this.headers() });
    return { code: r.status, body: await r.json().catch(() => null) };
  }
  /** Ask the owner's Mind for a file through the hub (the owner answers with ok/text). */
  file(share, nodeId, path) {
    return this.post(`/v1/shares/${share}/file`, { nodeId, path });
  }
  /** Wait for an `answer` mail that satisfies `pred`; returns its text, or null on timeout. */
  async answer(pred = () => true, timeoutMs = 8000) {
    const end = Date.now() + timeoutMs;
    while (Date.now() < end) {
      let j = null;
      try {
        const r = await fetch(`${this.hub.url}/v1/poll`, {
          headers: this.headers(),
          signal: AbortSignal.timeout(1500),
        });
        j = await r.json();
      } catch {
        continue; // long poll cut short, try again
      }
      for (const m of j.mail ?? []) {
        await this.post("/v1/ack", { ids: [m.id] });
        if (m.kind === "answer" && pred(m)) return m.text;
      }
    }
    return null;
  }
}

export async function getJson(mind, path) {
  const r = await fetch(`${mind.url}${path}`);
  return { code: r.status, body: await r.json().catch(() => null) };
}

export async function sendJson(mind, method, path, data) {
  const r = await fetch(`${mind.url}${path}`, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });
  return { code: r.status, body: await r.json().catch(() => null) };
}
