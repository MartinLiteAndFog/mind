// Day log: one line per finished run, gate decision and cockpit snapshot, so the government can measure instead of estimate.
// Append-only JSONL under data/log/YYYY-MM-DD.jsonl. Holds no message text – only who, which model, how it ended.
import { appendFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { DATA_DIR } from './store.ts';
import type { UsageV2 } from './usage-meter.ts';
import { priceTokens, priceOpenAI, priceElevenLabs, emptySplit, addSplit, type TokenSplit, type Priced } from '../core/pricing.ts';

const DIR = join(DATA_DIR, 'log');
export type DayEvent =
  | { type: 'run'; runId?: string; parentRunId?: string | null; round?: string | null; roundId?: string | null; node: string; from: string; runtime: string; model: string; status: string; ms: number; via?: string; error?: string }
  | { type: 'gate'; node: string; by?: string; result: 'frei' | 'zurück' | 'ungeprüft' }
  | { type: 'unblock'; node: string; by: string; ageDays: number }
  /** the gate before the owner: a blocker of a bot whose chief is not the owner either goes to that chief or passes as reserved for the owner */
  | { type: 'tor'; node: string; chef: string | null; result: 'an-chef' | 'vorbehalten' | 'direkt' | 'abgelehnt'; reserve?: string }
  | { type: 'audienz'; node: string | null; bot: string; how: string; answers: number }
  | { type: 'cockpit'; n: number; oldestDays: number; medianDays: number }
  /** v1 (05.12.2026, until the meter): one summary per run; `usd` is the CLI's session-cumulative total_cost_usd – never summed */
  | UsageV1
  /** v2: tokens of one model within one run, split by billing path – see usage-meter.ts */
  | UsageV2;
export type UsageV1 = { type: 'usage'; v?: undefined; node: string; model: string; inTok: number; outTok: number; cacheRead: number; cacheWrite: number; usd: number | null; via: 'cli' | 'cli-api' | 'api' };
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function logEvent(e: DayEvent) {
  try { mkdirSync(DIR, { recursive: true }); appendFileSync(join(DIR, `${day()}.jsonl`), JSON.stringify({ at: new Date().toISOString(), ...e }) + '\n'); } catch { /* the log must never break a run */ }
}
const read = (d: string): (DayEvent & { at: string })[] => {
  const f = join(DIR, `${d}.jsonl`); if (!existsSync(f)) return [];
  return readFileSync(f, 'utf8').split('\n').filter(Boolean).flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });
};
/** Read existing append-only records without any provider calls. */
export function readDayEvents(from:number,to:number) {
 const all:(DayEvent & {at:string})[]=[]; const d=new Date(from);d.setHours(0,0,0,0);
 for(;d.getTime()<=to;d.setDate(d.getDate()+1)) all.push(...read(day(d)));
 return all.filter(e=>Date.parse(e.at)>=from&&Date.parse(e.at)<to);
}
/* usage reports: see the end of this file */

/** Summary of the last `days` days (today first). */
export function statsText(days = 7): string {
  const out: string[] = [];
  for (let i = 0; i < Math.min(Math.max(days, 1), 60); i++) {
    const d = day(new Date(Date.now() - i * 86400_000)); const ev = read(d); if (!ev.length) continue;
    const runs = ev.filter((e) => e.type === 'run') as Extract<DayEvent, { type: 'run' }>[];
    const gates = ev.filter((e) => e.type === 'gate') as Extract<DayEvent, { type: 'gate' }>[];
    const cock = (ev.filter((e) => e.type === 'cockpit') as Extract<DayEvent, { type: 'cockpit' }>[]).at(-1);
    const count = <T,>(xs: T[], key: (x: T) => string) => { const m = new Map<string, number>(); for (const x of xs) m.set(key(x), (m.get(key(x)) ?? 0) + 1); return [...m.entries()].sort((a, b) => b[1] - a[1]); };
    const failed = runs.filter((r) => r.status !== 'fertig');
    const mins = Math.round(runs.reduce((a, r) => a + r.ms, 0) / 60000);
    out.push(`## ${d}`);
    out.push(cock ? `Cockpit: ${cock.n} Punkte, ältester ${cock.oldestDays} Tage, Median ${cock.medianDays} Tage` : 'Cockpit: kein Stand erfasst');
    out.push(`Tor: ${gates.filter((g) => g.result === 'frei').length} freigegeben, ${gates.filter((g) => g.result === 'zurück').length} zurückgeschickt, ${gates.filter((g) => g.result === 'ungeprüft').length} ungeprüft durchgelassen`);
    const tor = ev.filter((e) => e.type === 'tor') as Extract<DayEvent, { type: 'tor' }>[];
    if (tor.length) out.push(`Tor vor dem Imperator: ${tor.filter((g) => g.result === 'an-chef').length} an den Chef gegeben, ${tor.filter((g) => g.result === 'vorbehalten').length} als vorbehalten durchgelassen, ${tor.filter((g) => g.result === 'direkt').length} direkt (ohne Chef darunter), ${tor.filter((g) => g.result === 'abgelehnt').length} abgelehnt (Form)`);
    const aud = ev.filter((e) => e.type === 'audienz') as Extract<DayEvent, { type: 'audienz' }>[];
    if (aud.length) out.push(`Audienz: ${aud.filter((a) => a.node).length} Anliegen, ${aud.reduce((n, a) => n + a.answers, 0)} gesprochene Antworten`);
    const un = ev.filter((e) => e.type === 'unblock') as Extract<DayEvent, { type: 'unblock' }>[];
    out.push(`Blocker aufgehoben: ${un.length}${un.length ? ` (${un.map((u) => `${u.node} nach ${u.ageDays} T. durch ${u.by}`).join(', ')})` : ''}`);
    out.push(`Läufe: ${runs.length}, davon ${failed.length} fehlgeschlagen, zusammen ${mins} Min. Laufzeit`);
    if (runs.length) out.push(`  nach Modell: ${count(runs, (r) => r.model || r.runtime).map(([k, n]) => `${k} ${n}`).join(', ')}`);
    if (runs.length) out.push(`  meiste Läufe: ${count(runs, (r) => r.node).slice(0, 6).map(([k, n]) => `${k} ${n}`).join(', ')}`);
    const rep = usageReport({ from: Date.parse(d + 'T00:00:00'), to: Date.parse(d + 'T00:00:00') + 86400_000, by: 'round', events: ev });
    if (rep.records) out.push(...usageLines(rep));
    if (failed.length) out.push(`  Ausfälle: ${count(failed, (r) => `${r.node} (${(r.error ?? '?').slice(0, 60)})`).slice(0, 6).map(([k, n]) => `${k} ×${n}`).join('; ')}`);
  }
  return out.length ? out.join('\n') + '\n\nToken seit 05.12.2026 je Lauf; ab dem Verbrauchsmesser je Lauf, Modell, Abrechnungsweg und Runde. Die CLI-Kostenangabe ist je Sitzung kumuliert und wird nicht summiert.' : 'Noch kein Tagesprotokoll – es beginnt mit dem ersten Lauf nach dem Einschalten.';
}

/** Runs of a bot since a moment, from the log (which only starts when it was switched on). */
export function runsSince(node: string, since: string): number {
  let n = 0; const start = Date.parse(since);
  for (let i = 0; i < 60; i++) {
    const d = new Date(Date.now() - i * 86400_000); if (d.getTime() < start - 86400_000) break;
    n += read(day(d)).filter((e) => e.type === 'run' && e.node === node && Date.parse(e.at) > start).length;
  }
  return n;
}

// ───────── Usage reports ─────────
// Three things are kept apart: (1) subscription use – tokens and what they WOULD cost on the API, not paid;
// (2) API-key use – priced at list price, this is what Anthropic will bill; (3) what the provider actually billed,
// which only billing.ts knows (Admin API or a manual entry). A missing price or missing data is "unbekannt", never 0.

export type Range = { low: number; high: number };
export interface UsageRow {
  at: string; runId: string | null; parentRunId: string | null; node: string; round: string | null; roundId: string | null; roundInferred?: boolean;
  provider: string; runtime: string; model: string; billing: 'abo' | 'api' | 'unbekannt'; status: string; source: string; legacy: boolean;
  requests: number; tok: TokenSplit; tokLong?: TokenSplit; tierKnown: boolean; complete: boolean; chars?: number; seconds?: number; note?: string; cliUsdCumulative?: number | null;
}
export function toRow(e: any): UsageRow {
  if (e.v === 2) return { at: e.at, runId: e.runId ?? null, parentRunId: e.parentRunId ?? null, node: e.node, round: e.round ?? null, roundId: e.roundId ?? null,
    provider: e.provider, runtime: e.runtime, model: e.model, billing: e.billing, status: e.status, source: e.source, legacy: false, requests: e.requests ?? 0,
    tok: { ...emptySplit(), ...e.tok }, tokLong: e.tokLong ? { ...emptySplit(), ...e.tokLong } : undefined, tierKnown: e.tierKnown !== false, complete: e.complete !== false,
    chars: e.chars, seconds:e.seconds, note: e.note, cliUsdCumulative: e.cliUsdCumulative ?? null };
  // v1: CLI summary per run, cache writes without TTL; `usd` was session-cumulative and is kept only for the audit
  const via = e.via as UsageV1['via'];
  return { at: e.at, runId: null, parentRunId: null, node: e.node, round: null, roundId: null, provider: 'anthropic',
    runtime: via === 'cli' ? 'claude' : via === 'cli-api' ? 'claude-api' : e.node === 'legatio-reader' ? 'reader' : 'voice',
    model: e.model, billing: via === 'cli' ? 'abo' : 'api', status: '?', source: via === 'api' ? 'sdk' : 'result', legacy: true, requests: 0,
    tok: { ...emptySplit(), in: e.inTok ?? 0, out: e.outTok ?? 0, cacheRead: e.cacheRead ?? 0, cwUnknown: e.cacheWrite ?? 0 },
    tierKnown: false, complete: true, cliUsdCumulative: via === 'api' ? null : e.usd ?? null, note: 'Altdaten v1' };
}
export function priceRow(r: UsageRow): Priced | null {
  if (!r.complete && r.requests === 0) return null;
  if (r.provider === 'openai') return priceOpenAI(r.model,r.tok,{seconds:r.seconds,chars:r.chars});
  if (r.provider === 'elevenlabs') return priceElevenLabs(r.model,r.chars);
  if (r.provider !== 'anthropic') return null;
  return priceTokens(r.model, r.tok, { long: r.tokLong, tierKnown: r.tierKnown });
}

/**
 * Old records (v1) carry no run id. The bot messages do: each run has a question (to the bot) and an answer (from it)
 * with the run id. A v1 record of that bot logged inside [question, answer + 15 s] belongs to that run. The round comes
 * from the thread: a thread whose first question is a Vox Census / Edictum or Legatio prompt belongs to that round.
 * Marked `roundInferred`, so nobody mistakes it for a measured attribution.
 */
type Msg = { at: string; threadId: string; from: string; to: string; text?: string; runId?: string; kind?: string };
export function attributeLegacy(rows: UsageRow[], messages: Msg[]) {
  if (!rows.some((r) => r.legacy) || !messages.length) return rows;
  const threadRound = new Map<string, string>();
  for (const m of [...messages].sort((a, b) => a.at.localeCompare(b.at))) {
    if (m.kind !== 'frage' || threadRound.has(m.threadId)) continue;
    const t = m.text ?? '';
    threadRound.set(m.threadId, /Vox · Census/.test(t) ? 'census' : /Vox · Edictum/.test(t) ? 'edictum' : /^Legatio\.|Du bist Legat/.test(t) ? 'legatio' : '');
  }
  const win = new Map<string, { node: string; start: number; end: number; threadId: string }>();
  for (const m of messages) {
    if (!m.runId) continue;
    const w = win.get(m.runId);
    const t = Date.parse(m.at);
    if (m.kind === 'frage') win.set(m.runId, { node: m.to, start: t, end: w?.end ?? Infinity, threadId: m.threadId });
    else if (w) w.end = t; else win.set(m.runId, { node: m.from, start: -Infinity, end: t, threadId: m.threadId });
  }
  const list = [...win.entries()].filter(([, w]) => isFinite(w.start) && isFinite(w.end));
  for (const r of rows) {
    if (r.legacy && r.runtime === 'reader') { r.round ??= 'legatio'; r.roundInferred = true; continue; }
    if (!r.legacy || r.runtime === 'voice') continue;
    const t = Date.parse(r.at);
    const hit = list.filter(([, w]) => w.node === r.node && t >= w.start && t <= w.end + 15_000).sort((a, b) => (a[1].end - a[1].start) - (b[1].end - b[1].start))[0];
    if (!hit) continue;
    r.runId = hit[0];
    const rd = threadRound.get(hit[1].threadId);
    if (rd) { r.round = rd; r.roundInferred = true; }
  }
  return rows;
}

export interface UsageGroup {
  key: string; records: number; runs: number; requests: number; tok: TokenSplit; chars: number;
  /** subscription: what these tokens would cost on the API – not paid */
  aboValue: Range;
  /** API key: list price – what the provider bills */
  apiCost: Range;
  /** records without a price (model not on the list, other provider) or without usage data */
  unpriced: number; incomplete: number; legacy: number; inferred: number;
}
export interface UsageReport { from: string; to: string; by: string; records: number; total: UsageGroup; abo: UsageGroup; api: UsageGroup; unknown: UsageGroup; groups: UsageGroup[];
  cliUsdCumulativeIgnored: number; apiByUtcDay: Record<string, Range> }

const newGroup = (key: string): UsageGroup => ({ key, records: 0, runs: 0, requests: 0, tok: emptySplit(), chars: 0, aboValue: { low: 0, high: 0 }, apiCost: { low: 0, high: 0 }, unpriced: 0, incomplete: 0, legacy: 0, inferred: 0 });
function addRow(g: UsageGroup & { _runs?: Set<string> }, r: UsageRow, p: Priced | null) {
  g.records++; g.requests += r.requests; addSplit(g.tok, r.tok); if (r.tokLong) addSplit(g.tok, r.tokLong); g.chars += r.chars ?? 0;
  (g._runs ??= new Set()).add(r.runId ?? `${r.node}@${r.at}`); g.runs = g._runs.size;
  if (!r.complete) g.incomplete++;
  if (r.legacy) g.legacy++;
  if (r.roundInferred) g.inferred++;
  if (!p) { g.unpriced++; return; }
  const target = r.billing === 'abo' ? g.aboValue : r.billing === 'api' ? g.apiCost : null;
  if (!target) { g.unpriced++; return; }
  target.low += p.low; target.high += p.high;
}
const strip = (g: UsageGroup & { _runs?: Set<string> }): UsageGroup => { const { _runs, ...rest } = g; return rest; };

export function readUsageRows(from: number, to: number, events?: any[]): UsageRow[] {
  const evs: any[] = events ?? (() => {
    const all: any[] = []; const d = new Date(from); d.setHours(0, 0, 0, 0);
    for (; d.getTime() <= to; d.setDate(d.getDate() + 1)) all.push(...read(day(d)));
    return all;
  })();
  return evs.filter((e) => e.type === 'usage').map(toRow).filter((r) => { const t = Date.parse(r.at); return t >= from && t < to; });
}

let messageSource: () => Msg[] = () => [];
/** Lets the server hand over the bot messages for the attribution of old records (keeps this module free of state code). */
export function setMessageSource(f: () => Msg[]) { messageSource = f; }

export function usageReport(o: { from: number; to: number; by: 'bot' | 'model' | 'run' | 'round' | 'billing' | 'runtime'; events?: any[] }): UsageReport {
  const rows = attributeLegacy(readUsageRows(o.from, o.to, o.events), safeMessages());
  const key = (r: UsageRow) => o.by === 'bot' ? r.node : o.by === 'model' ? `${r.billing} · ${r.model}` : o.by === 'run' ? (r.runId ?? `${r.node} (ohne Lauf-ID)`)
    : o.by === 'round' ? (r.round ? `${r.round}${r.roundId ? ' ' + r.roundId : ''}${r.roundInferred ? ' (zugeordnet)' : ''}` : 'außerhalb einer Runde') : o.by === 'billing' ? r.billing : r.runtime;
  const groups = new Map<string, UsageGroup>();
  const total = newGroup('gesamt'), abo = newGroup('abo'), api = newGroup('api'), unknown = newGroup('unbekannt');
  const apiByUtcDay: Record<string, Range> = {};
  let cliIgnored = 0;
  for (const r of rows) {
    const p = priceRow(r);
    const k = key(r); let g = groups.get(k); if (!g) groups.set(k, g = newGroup(k));
    addRow(g, r, p); addRow(total, r, p);
    addRow(r.billing === 'abo' ? abo : r.billing === 'api' ? api : unknown, r, p);
    if (r.billing === 'api' && r.provider === 'anthropic' && p) { const u = (apiByUtcDay[r.at.slice(0, 10)] ??= { low: 0, high: 0 }); u.low += p.low; u.high += p.high; }
    if (r.cliUsdCumulative) cliIgnored += r.cliUsdCumulative;
  }
  const sorted = [...groups.values()].map(strip).sort((a, b) => (b.aboValue.high + b.apiCost.high) - (a.aboValue.high + a.apiCost.high));
  return { from: new Date(o.from).toISOString(), to: new Date(o.to).toISOString(), by: o.by, records: rows.length, total: strip(total), abo: strip(abo), api: strip(api), unknown: strip(unknown),
    groups: sorted, cliUsdCumulativeIgnored: cliIgnored, apiByUtcDay };
}
function safeMessages(): Msg[] { try { return messageSource(); } catch { return []; } }

export function usageLast24Hours(now = new Date()) {
  const to = now.getTime() + 1, from = to - 24 * 3600_000;
  return { byModel: usageReport({ from, to, by: 'model' }), byBot: usageReport({ from, to, by: 'bot' }).groups, byRound: usageReport({ from, to, by: 'round' }).groups };
}

export const fmtUsd = (r: Range) => Math.abs(r.high - r.low) < 0.005 ? `$${r.low.toFixed(2)}` : `$${r.low.toFixed(2)}–${r.high.toFixed(2)}`;
const kTok = (t: TokenSplit) => `${Math.round((t.in + t.cacheRead + t.cw5m + t.cw1h + t.cwUnknown) / 1000).toLocaleString('de-DE')}k rein (davon ${Math.round(t.cacheRead / 1000).toLocaleString('de-DE')}k Cache gelesen, ${Math.round((t.cw5m + t.cw1h + t.cwUnknown) / 1000).toLocaleString('de-DE')}k Cache geschrieben), ${Math.round(t.out / 1000).toLocaleString('de-DE')}k raus`;
/** Text lines for `dg statistik`. Billed amounts are added by the caller (billing.ts) where known. */
export function usageLines(rep: UsageReport): string[] {
  const out: string[] = [];
  const g = rep.total;
  out.push(`KI-Verbrauch: ${g.records} Einträge aus ${g.runs} Läufen/Aufrufen`);
  if (rep.abo.records) out.push(`  Abo (Max/ChatGPT, nicht extra bezahlt): ${kTok(rep.abo.tok)} · API-Gegenwert ${fmtUsd(rep.abo.aboValue)} (theoretisch)`);
  if (rep.api.records) out.push(`  API-Schlüssel (wird abgerechnet): ${kTok(rep.api.tok)} · Listenpreis ${fmtUsd(rep.api.apiCost)}${rep.api.unpriced ? ` + ${rep.api.unpriced} Einträge ohne Preis` : ''}`);
  if (rep.unknown.records) out.push(`  Abrechnungsweg unbekannt: ${rep.unknown.records} Einträge`);
  const unp = g.unpriced, inc = g.incomplete;
  if (unp || inc) out.push(`  Unbekannt, nicht 0: ${unp} Einträge ohne Preis (Modell nicht auf der Preisliste, Codex, Sprache), ${inc} ohne vollständige Nutzungsdaten`);
  if (g.legacy) out.push(`  ${g.legacy} Alteinträge (v1): Cache-Laufzeit nicht gemeldet → Spanne; ${g.inferred} davon einer Runde nachträglich zugeordnet`);
  if (rep.by === 'round') for (const x of rep.groups.slice(0, 8)) out.push(`  ${x.key}: ${x.runs} Läufe · Abo-Gegenwert ${fmtUsd(x.aboValue)} · API ${fmtUsd(x.apiCost)}${x.unpriced ? ` · ${x.unpriced} ohne Preis` : ''}`);
  if (rep.cliUsdCumulativeIgnored) out.push(`  Nicht verwendet: CLI-Angabe total_cost_usd (${rep.cliUsdCumulativeIgnored.toFixed(2)} $ summiert) – kumuliert je fortgesetzter Sitzung, daher mehrfach gezählt`);
  return out;
}
