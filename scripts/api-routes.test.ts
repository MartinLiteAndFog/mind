// Kennlinie des heutigen API-Verhaltens (vor dem Umbau von api.ts in Routen-Dateien).
// Hält je Fall nur Status, Content-Type und Schlüssel fest, nie Werte.
// Golden neu schreiben: GOLDEN_SCHREIBEN=1 npx tsx --test scripts/api-routes.test.ts
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { mkdtempSync, rmSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROUTEN, SICHER, SONDER, type Fall } from './api-routes.cases.ts';

const HIER = dirname(fileURLToPath(import.meta.url));
const GOLDEN = join(HIER, 'api-routes.golden.json');
const TMP = mkdtempSync(join(tmpdir(), 'mind-api-kennlinie-'));
process.env.DECISION_GRAPH_DATA = TMP; // vor dem Import: DATA_DIR wird beim Import gelesen

type Antwort = { status: number; type: string; keys: string[] };

after(() => {
  // bots.ts startet beim Import ein Intervall (Orphan-Sweep), das den Prozess sonst offen hält.
  const g = globalThis as unknown as { __mindOrphanSweep?: ReturnType<typeof setInterval> };
  if (g.__mindOrphanSweep) clearInterval(g.__mindOrphanSweep);
  rmSync(TMP, { recursive: true, force: true });
});

function form(raw: string, type: string): string[] {
  if (!raw) return [];
  if (!/json/.test(type)) return ['text'];
  try {
    const v = JSON.parse(raw);
    if (Array.isArray(v)) return ['array'];
    if (v && typeof v === 'object') return Object.keys(v).sort();
    return ['text'];
  } catch { return ['text']; }
}

async function lauf(handler: (req: any, res: any, next: () => void) => Promise<unknown>, f: Fall): Promise<Antwort> {
  const req: any = Readable.from(f.body === undefined ? [] : [Buffer.from(f.body)]);
  req.method = f.method;
  req.url = f.path;
  req.headers = { host: f.host ?? '127.0.0.1:5181', ...(f.headers ?? {}) };
  const out = { status: 0, type: '', raw: '', done: false, next: false };
  const hdr: Record<string, string> = {};
  const res: any = {
    statusCode: 200,
    setHeader(k: string, v: string) { hdr[k.toLowerCase()] = String(v); },
    getHeader(k: string) { return hdr[k.toLowerCase()]; },
    writeHead(code: number, h?: Record<string, string>) { res.statusCode = code; for (const [k, v] of Object.entries(h ?? {})) hdr[k.toLowerCase()] = String(v); return res; },
    end(d?: unknown) { out.status = res.statusCode; out.type = (hdr['content-type'] ?? '').split(';')[0]; out.raw = d == null ? '' : Buffer.isBuffer(d) ? '' : String(d); out.done = true; },
  };
  await handler(req, res, () => { out.next = true; });
  if (out.next) return { status: 0, type: 'next()', keys: [] };
  assert.ok(out.done, `${f.method} ${f.path}: weder end() noch next() gerufen`);
  return { status: out.status, type: out.type, keys: form(out.raw, out.type) };
}

test('ROUTEN: keine doppelten Paare', () => {
  const s = new Set(ROUTEN.map(([m, p]) => `${m} ${p}`));
  assert.equal(s.size, ROUTEN.length);
});

test('kennlinie', async () => {
  const { handler } = await import('../src/server/api.ts');
  const faelle: Fall[] = [...SICHER.map(([method, path]) => ({ method, path })), ...SONDER];
  const ist: Record<string, Antwort> = {};
  for (const f of faelle) ist[f.name ?? `${f.method} ${f.path}`] = await lauf(handler, f);

  if (process.env.GOLDEN_SCHREIBEN === '1') {
    writeFileSync(GOLDEN, JSON.stringify(ist, null, 2) + '\n');
    return;
  }
  assert.ok(existsSync(GOLDEN), 'api-routes.golden.json fehlt (GOLDEN_SCHREIBEN=1 zum Anlegen)');
  const soll = JSON.parse(readFileSync(GOLDEN, 'utf8'));
  assert.deepEqual(ist, soll);
});
