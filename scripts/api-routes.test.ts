// Kennlinie des heutigen API-Verhaltens (vor dem Umbau von api.ts in Routen-Dateien).
// Hält je Fall nur Status, Content-Type und Schlüssel fest, nie Werte.
// Golden neu schreiben: GOLDEN_SCHREIBEN=1 npx tsx --test scripts/api-routes.test.ts
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { mkdtempSync, rmSync, existsSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROUTEN, AUSNAHMEN, alleFaelle, type Fall } from './api-routes.cases.ts';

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
    headersSent: false,
    // Streams (SSE/Chat): nur sammeln bzw. no-op; die heutigen Fälle antworten nie per Stream.
    write() { return true; },
    on() { return res; },
    flushHeaders() {},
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

// Liest api.ts und (falls vorhanden) src/server/routes/*.ts: so gilt der Test auch nach dem Umbau in Routen-Dateien.
function quellen(): string {
  const dir = join(HIER, '..', 'src', 'server');
  const teile = [readFileSync(join(dir, 'api.ts'), 'utf8')];
  const rd = join(dir, 'routes');
  if (existsSync(rd)) for (const f of readdirSync(rd).filter((x) => x.endsWith('.ts')).sort()) teile.push(readFileSync(join(rd, f), 'utf8'));
  return teile.join('\n');
}

/** Paare Methode/Pfad aus dem Quelltext: je Zeile `pathname === '…'` oder `pathname.startsWith('…')`; Methode = `req.method === 'X'` in derselben Zeile, sonst `*`. */
function paareAusQuelltext(src: string): string[] {
  const paare = new Set<string>();
  for (const zeile of src.split('\n')) {
    const pfade: string[] = [];
    for (const m of zeile.matchAll(/pathname\s*===\s*['"](\/api\/[^'"]*)['"]/g)) pfade.push(m[1]);
    for (const m of zeile.matchAll(/pathname\.startsWith\(\s*['"](\/api\/[^'"]+)['"]\s*\)/g)) pfade.push(m[1]);
    if (!pfade.length) continue;
    const meth = /req\.method\s*===\s*['"](\w+)['"]/.exec(zeile)?.[1] ?? '*';
    for (const p of pfade) paare.add(`${meth} ${p}`);
  }
  return [...paare].sort();
}

test('ROUTEN stimmt mit dem Quelltext überein (api.ts + routes/*.ts)', () => {
  assert.deepEqual(paareAusQuelltext(quellen()), ROUTEN.map(([m, p]) => `${m} ${p}`).sort());
});

test('jede_route_genau_einmal', () => {
  const dir = join(HIER, '..', 'src', 'server');
  const rd = join(dir, 'routes');
  const dateien = existsSync(rd) ? readdirSync(rd).filter((x) => x.endsWith('.ts') && x !== 'http.ts').sort() : [];
  assert.ok(dateien.length > 0, 'src/server/routes/ enthält keine Routen-Dateien');
  const paare = dateien.map((f) => ({ f, paare: new Set(paareAusQuelltext(readFileSync(join(rd, f), 'utf8'))) }));
  for (const [m, p] of ROUTEN) {
    const in_ = paare.filter((x) => x.paare.has(`${m} ${p}`)).map((x) => x.f);
    assert.equal(in_.length, 1, `${m} ${p}: steht in ${in_.length} routes-Dateien (${in_.join(', ') || 'keiner'}), erwartet genau 1`);
  }
  const api = readFileSync(join(dir, 'api.ts'), 'utf8');
  const literale = [...api.matchAll(/['"`](\/api\/[^'"`]*)['"`]/g)].map((m) => m[1]).filter((l) => l !== '/api/');
  assert.deepEqual(literale, [], `api.ts enthält noch Routen-Literale: ${literale.join(', ')}`);
});

test('jedes ROUTEN-Paar hat einen Golden-Fall oder steht in AUSNAHMEN', () => {
  const faelle = alleFaelle();
  const hat = ([m, p]: [string, string]) => faelle.some((f) => {
    const pfad = f.path.split('?')[0];
    const pfadOk = p.endsWith('/') ? pfad.startsWith(p) : pfad === p;
    return pfadOk && (m === '*' || f.method === m);
  });
  const ausnahme = (m: string, p: string) => AUSNAHMEN.some(([am, ap]) => am === m && ap === p);
  for (const [m, p] of ROUTEN) {
    assert.ok(hat([m, p]) !== ausnahme(m, p), `${m} ${p}: ${hat([m, p]) ? 'hat einen Fall und steht trotzdem in AUSNAHMEN' : 'weder Fall noch AUSNAHME'}`);
  }
  for (const [m, p] of AUSNAHMEN) assert.ok(ROUTEN.some(([rm, rp]) => rm === m && rp === p), `AUSNAHME ${m} ${p} ist kein ROUTEN-Paar`);
});

test('kennlinie', async () => {
  const { handler } = await import('../src/server/api.ts');
  const faelle: Fall[] = alleFaelle();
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
