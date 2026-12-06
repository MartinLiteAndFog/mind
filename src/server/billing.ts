// Provider billing: what Anthropic actually charged, per UTC day – fetched with an Admin API key, or entered by hand
// from the Console's Cost page. Compared with Mind's own list-price figure for its API-key use.
// The provider total covers the whole organisation (other apps and keys too), so a difference is shown, not explained away.
import { mkdirSync, readFileSync, writeFileSync, readdirSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { DATA_DIR } from './store.ts';
import { usageReport, fmtUsd, type Range } from './daylog.ts';

const DIR = join(DATA_DIR, 'billing');
export interface BillingEntry { provider: 'anthropic' | 'openai'; day: string; amountUsd: number; byModel?: Record<string, number>; source: 'admin-api' | 'manuell'; at: string; note?: string }
const file = (provider: string, day: string) => join(DIR, `${provider}-${day}.json`);
const isDay = (d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d);

export function recordBilling(e: Omit<BillingEntry, 'at'>): BillingEntry {
  if (!isDay(e.day)) throw new Error('Tag als JJJJ-MM-TT (UTC) angeben.');
  if (!Number.isFinite(e.amountUsd) || e.amountUsd < 0) throw new Error('Betrag in USD angeben.');
  mkdirSync(DIR, { recursive: true });
  const rec: BillingEntry = { ...e, at: new Date().toISOString() };
  writeFileSync(file(e.provider, e.day) + '.tmp', JSON.stringify(rec, null, 2)); renameSync(file(e.provider, e.day) + '.tmp', file(e.provider, e.day));
  return rec;
}
export function readBilling(provider: string, day: string): BillingEntry | null {
  try { return JSON.parse(readFileSync(file(provider, day), 'utf8')); } catch { return null; }
}
export function listBilling(): BillingEntry[] {
  try { return readdirSync(DIR).filter((f) => f.endsWith('.json')).flatMap((f) => { try { return [JSON.parse(readFileSync(join(DIR, f), 'utf8'))]; } catch { return []; } }); } catch { return []; }
}

async function adminKey(): Promise<string | null> {
  // ANTHROPIC_* is stripped from every bot's environment (cleanEnv), so the admin key never reaches a bot
  const env = process.env.ANTHROPIC_ADMIN_KEY;
  if (env) return env;
  try { const { readClaude } = await import('./claude-chat.ts'); const k = (readClaude() as { adminKey?: string }).adminKey; return k || null; } catch { return null; }
}

/** Cost report of one UTC day (Admin API, legacy Usage and Cost API). Amounts arrive as decimal strings in cents. */
export async function fetchAnthropicCost(day: string): Promise<BillingEntry> {
  const key = await adminKey();
  if (!key) throw new Error('Kein Anthropic-Admin-Key (sk-ant-admin…) hinterlegt – Abgleich nur manuell möglich.');
  const start = new Date(day + 'T00:00:00Z'); const end = new Date(start.getTime() + 86400_000);
  let page: string | null = null; let cents = 0; const byModel: Record<string, number> = {};
  for (let i = 0; i < 20; i++) {
    const q = new URLSearchParams({ starting_at: start.toISOString(), ending_at: end.toISOString(), bucket_width: '1d' });
    q.append('group_by[]', 'description'); if (page) q.set('page', page);
    const r = await fetch(`https://api.anthropic.com/v1/organizations/cost_report?${q}`, { headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'user-agent': 'Mind/1.0' } });
    if (!r.ok) throw new Error(`Anthropic Cost API ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const j = await r.json() as { data?: { results?: { amount?: string; model?: string | null }[] }[]; has_more?: boolean; next_page?: string | null };
    for (const b of j.data ?? []) for (const x of b.results ?? []) {
      const c = Number(x.amount ?? 0); if (!Number.isFinite(c)) continue;
      cents += c; const m = x.model ?? 'sonstiges'; byModel[m] = (byModel[m] ?? 0) + c / 100;
    }
    if (!j.has_more || !j.next_page) break; page = j.next_page;
  }
  return recordBilling({ provider: 'anthropic', day, amountUsd: cents / 100, byModel, source: 'admin-api', note: 'ganze Organisation, alle Schlüssel' });
}

export interface Reconciliation { day: string; computed: Range; billed: number | null; source: string | null; diff: Range | null; status: 'abgeglichen' | 'abweichung' | 'nicht abgeglichen'; note: string }
/** Mind's API-key use of a UTC day (list price) against the provider's bill for that day. */
export async function reconcileDay(day: string, fetchIfMissing = true): Promise<Reconciliation> {
  if (!isDay(day)) throw new Error('Tag als JJJJ-MM-TT (UTC) angeben.');
  const from = Date.parse(day + 'T00:00:00Z');
  const rep = usageReport({ from, to: from + 86400_000, by: 'billing' });
  const computed = rep.apiByUtcDay[day] ?? { low: 0, high: 0 };
  let b = readBilling('anthropic', day); let err = '';
  const dayOver = Date.now() > from + 86400_000 + 3600_000;
  if (!b && fetchIfMissing && dayOver) { try { b = await fetchAnthropicCost(day); } catch (e) { err = (e as Error).message; } }
  if (!b) return { day, computed, billed: null, source: null, diff: null, status: 'nicht abgeglichen',
    note: err || (dayOver ? 'Keine Abrechnung hinterlegt.' : 'Tag noch nicht abgeschlossen (Anthropic meldet Kosten erst nach Tagesende UTC).') };
  const diff = { low: b.amountUsd - computed.high, high: b.amountUsd - computed.low };
  const fits = diff.low <= 0.01 && diff.high >= -0.01;
  return { day, computed, billed: b.amountUsd, source: b.source, diff, status: fits ? 'abgeglichen' : 'abweichung',
    note: fits ? 'Abrechnung liegt in der berechneten Spanne.' : `Abweichung ${fmtUsd(diff)} – die Abrechnung umfasst die ganze Organisation (andere Apps/Schlüssel) oder Mind hat Aufrufe nicht erfasst.` };
}
