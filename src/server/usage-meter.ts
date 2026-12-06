// Usage meter: collects the tokens of every model call per run and writes one log record per (run, model, source).
// Rules: tokens only, no prices (they are applied when reading); every message counted once; failed and cancelled
// runs are written too; the billing path (subscription vs API key) is recorded, never guessed from the CLI's cost field.
import { AsyncLocalStorage } from 'node:async_hooks';
import { logEvent } from './daylog.ts';
import { type TokenSplit, emptySplit, addSplit, isLongPrompt, splitFromAnthropicUsage } from '../core/pricing.ts';

export type Billing = 'abo' | 'api' | 'unbekannt';
export type Round = 'census' | 'edictum' | 'legatio';
export type Source = 'gateway' | 'stream' | 'result' | 'sdk' | 'codex' | 'tts';
export type Provider = 'anthropic' | 'openai' | 'elevenlabs';

export interface UsageV2 {
  type: 'usage'; v: 2; runId: string; parentRunId?: string | null; node: string;
  round?: Round | null; roundId?: string | null;
  provider: Provider; runtime: string; model: string; billing: Billing; status: string; source: Source;
  requests: number; tok: TokenSplit; tokLong?: TokenSplit; tierKnown: boolean; complete: boolean;
  /** what the Claude CLI reported as total_cost_usd – cumulative over a resumed session, kept for audit only */
  cliUsdCumulative?: number | null; sessionId?: string | null; chars?: number; seconds?: number; note?: string;
}

let sink: (e: UsageV2) => void = (e) => logEvent(e as never);
/** Tests only: capture records instead of writing the day log. */
export function setUsageSink(f: ((e: UsageV2) => void) | null) { sink = f ?? ((e) => logEvent(e as never)); }

export interface RunMeta { node: string; runtime: string; billing: Billing; round?: Round | null; roundId?: string | null; parentRunId?: string | null }

/** Context of a `dg` command: which run issued it, so follow-up runs inherit run and round. */
export const runCtx = new AsyncLocalStorage<{ parentRunId: string | null }>();
const runRound = new Map<string, { round: Round | null; roundId: string | null }>();
export function roundOf(runId: string | null | undefined) { return (runId && runRound.get(runId)) || { round: null, roundId: null }; }

interface Part { provider: Provider; model: string; source: Source; billing: Billing; requests: number; tok: TokenSplit; tokLong: TokenSplit; tierKnown: boolean;
  msgs?: Map<string, { model: string; u: TokenSplit }>; cliUsd?: number | null; sessionId?: string | null }
interface Run { meta: RunMeta; parts: Map<string, Part> }
const live = new Map<string, Run>();

export function meterStart(runId: string, meta: RunMeta) {
  live.set(runId, { meta, parts: new Map() });
  runRound.set(runId, { round: meta.round ?? null, roundId: meta.roundId ?? null });
  if (runRound.size > 5000) runRound.delete(runRound.keys().next().value!);
}
export const meterActive = (runId: string) => live.has(runId);
const part = (r: Run, source: Source, model: string, billing: Billing, provider: Provider = 'anthropic') => {
  const k = `${source}|${billing}|${model}`;
  let p = r.parts.get(k);
  if (!p) r.parts.set(k, p = { provider, model, source, billing, requests: 0, tok: emptySplit(), tokLong: emptySplit(), tierKnown: true });
  return p;
};
function addRequest(p: Part, model: string, u: TokenSplit) {
  p.requests++;
  addSplit(isLongPrompt(model, u) ? p.tokLong : p.tok, u);
}

/** Claude CLI stream: one `assistant` event per content block, all carrying the message's usage → keep the max per field. */
export function meterMessage(runId: string, billing: Billing, model: string, msgId: string, usage: unknown) {
  const r = live.get(runId); if (!r || !msgId || !model || model === '<synthetic>') return;
  const p = part(r, 'stream', '*', billing);
  const u = splitFromAnthropicUsage(usage);
  const prev = (p.msgs ??= new Map()).get(msgId);
  if (!prev) { p.msgs.set(msgId, { model, u }); return; }
  for (const k of Object.keys(u) as (keyof TokenSplit)[]) prev.u[k] = Math.max(prev.u[k], u[k]);
}
/** One finished API request whose usage is final (the API-key gateway). */
export function meterRequest(runId: string, source: Source, model: string, usage: unknown) {
  const r = live.get(runId); if (!r) return;
  addRequest(part(r, source, model, 'api'), model, splitFromAnthropicUsage(usage));
}
/** The CLI's closing summary: kept for audit, used for tokens only when no message-level data arrived. */
export function meterResult(runId: string, billing: Billing, model: string, usage: unknown, cliUsd: number | null, sessionId: string | null) {
  const r = live.get(runId); if (!r) return;
  const p = part(r, 'result', model, billing);
  addSplit(p.tok, splitFromAnthropicUsage(usage));
  p.requests++; p.tierKnown = false;
  p.cliUsd = cliUsd; p.sessionId = sessionId;
}
/** Codex `turn.completed`: input_tokens include the cached part. */
export function meterCodex(runId: string, billing: Billing, model: string, usage: any) {
  const r = live.get(runId); if (!r) return;
  const p = part(r, 'codex', model || 'codex', billing, 'openai');
  const input = Number(usage?.input_tokens ?? 0) || 0, cached = Number(usage?.cached_input_tokens ?? 0) || 0;
  p.requests++;
  addSplit(p.tok, { in: Math.max(0, input - cached), cacheRead: cached, out: Number(usage?.output_tokens ?? 0) || 0 });
}

const METERED = new Set(['claude', 'claude-api', 'codex', 'chat']);
/** Writes the run's records and forgets it. Called once per run, whatever its outcome. */
export function meterFlush(runId: string, status: string): UsageV2[] {
  const r = live.get(runId); if (!r) return [];
  live.delete(runId);
  const m = r.meta, ok = status === 'fertig';
  const base = { type: 'usage' as const, v: 2 as const, runId, parentRunId: m.parentRunId ?? null, node: m.node, round: m.round ?? null, roundId: m.roundId ?? null, status };
  const out: UsageV2[] = [];
  const parts = [...r.parts.values()];
  for (const billing of ['abo', 'api', 'unbekannt'] as Billing[]) {
    const mine = parts.filter((p) => p.billing === billing && p.provider === 'anthropic');
    if (!mine.length) continue;
    const gateway = mine.filter((p) => p.source === 'gateway');
    const stream = mine.find((p) => p.source === 'stream');
    const results = mine.filter((p) => p.source === 'result');
    const cli = results.find((p) => p.cliUsd != null || p.sessionId);
    const audit = { cliUsdCumulative: cli?.cliUsd ?? null, sessionId: cli?.sessionId ?? null };
    const runtime = billing === 'api' ? 'claude-api' : 'claude';
    if (gateway.length) {
      // API key: the gateway saw every request Anthropic bills – the only source used; stream and summary are not added on top
      gateway.forEach((p, i) => out.push({ ...base, provider: 'anthropic', runtime, model: p.model, billing, source: 'gateway', requests: p.requests, tok: p.tok, tokLong: p.tokLong, tierKnown: true, complete: true, ...(i ? {} : audit) }));
    } else if (stream?.msgs?.size) {
      const byModel = new Map<string, Part>();
      for (const [, x] of stream.msgs) {
        let q = byModel.get(x.model);
        if (!q) byModel.set(x.model, q = { provider: 'anthropic', model: x.model, source: 'stream', billing, requests: 0, tok: emptySplit(), tokLong: emptySplit(), tierKnown: true });
        addRequest(q, x.model, x.u);
      }
      const complete = ok && results.length > 0;
      [...byModel.values()].forEach((q, i) => out.push({ ...base, provider: 'anthropic', runtime, model: q.model, billing, source: 'stream', requests: q.requests, tok: q.tok, tokLong: q.tokLong, tierKnown: true, complete,
        ...(i ? {} : audit), ...(complete ? {} : { note: 'Lauf nicht regulär beendet – nur gemeldete Nachrichten gezählt' }) }));
    } else for (const p of results)
      out.push({ ...base, provider: 'anthropic', runtime, model: p.model, billing, source: 'result', requests: p.requests, tok: p.tok, tierKnown: false, complete: true,
        cliUsdCumulative: p.cliUsd ?? null, sessionId: p.sessionId ?? null, note: 'nur Abschlusszusammenfassung der CLI' });
  }
  for (const p of parts.filter((x) => x.source === 'codex'))
    out.push({ ...base, provider: 'openai', runtime: 'codex', model: p.model, billing: p.billing, source: 'codex', requests: p.requests, tok: p.tok, tierKnown: true, complete: ok });
  if (!out.length && METERED.has(m.runtime))
    out.push({ ...base, provider: m.runtime === 'codex' ? 'openai' : 'anthropic', runtime: m.runtime, model: '?', billing: m.billing, source: 'result', requests: 0, tok: emptySplit(), tierKnown: false, complete: false,
      note: m.runtime === 'chat' ? 'Chat per Kopieren/Einfügen – Verbrauch nicht messbar' : 'Verbrauch unbekannt – keine Nutzungsdaten gemeldet' });
  for (const e of out) sink(e);
  return out;
}

/** Calls outside a bot run (voice, page reader, read-aloud): one record per call, written at once. */
export function meterOneShot(e: Omit<UsageV2, 'type' | 'v'>) { const rec: UsageV2 = { type: 'usage', v: 2, ...e }; sink(rec); return rec; }
export function oneShotFromRequests(model: string, reqs: unknown[]): { tok: TokenSplit; tokLong: TokenSplit; requests: number } {
  const p: Part = { provider: 'anthropic', model, source: 'sdk', billing: 'api', requests: 0, tok: emptySplit(), tokLong: emptySplit(), tierKnown: true };
  for (const u of reqs) addRequest(p, model, splitFromAnthropicUsage(u));
  return { tok: p.tok, tokLong: p.tokLong, requests: p.requests };
}
