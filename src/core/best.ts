// Best variant of a strategy node: parsing the dg set-best entries and the inherited ranking rule.
import { tr } from './i18n.ts';
import { nodeById, ancestors } from './graph.ts';
import type { GraphState, BestEntry } from './model.ts';

/** "Name | geld=3861 | sharpe=1,4 | dd=38 | vorwärts=ja | basis=…" → BestEntry (also English keys money/forward). */
export function parseBest(line: string): BestEntry | null {
  const [name, ...kv] = line.split('|').map((x) => x.trim());
  if (!name) return null;
  const e: BestEntry = { name: name.slice(0, 120) };
  const num = (v: string) => { const n = Number(v.replace(/[€%\s+]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')); return Number.isFinite(n) ? n : undefined; };
  for (const x of kv) {
    const m = x.match(/^([a-zäöü]+)\s*[=:]\s*(.+)$/i); if (!m) continue;
    const k = m[1].toLowerCase(); const v = m[2].trim();
    if (k === 'geld' || k === 'money' || k === 'eur') e.profitEur = num(v);
    else if (k === 'sharpe') e.sharpe = num(v);
    else if (k === 'dd' || k === 'drawdown') e.maxDdPct = num(v);
    else if (k.startsWith('vorw') || k === 'forward' || k === 'wf') e.forward = /^(ja|yes|✓|ok|true)/i.test(v) ? 'ja' : /^(nein|no|✗|x|false)/i.test(v) ? 'nein' : 'offen';
    else if (k === 'basis') e.basis = v.slice(0, 200);
    else if (k === 'einheit' || k === 'unit') { const u = v.trim().slice(0, 8); if (u && u !== '€' && u.toUpperCase() !== 'EUR') e.unit = u; }
  }
  return e;
}

/** Nearest bestRule on the node or its ancestors. */
export function bestRuleFor(s: GraphState, id: string): { text: string; from: string } | null {
  for (const x of [id, ...ancestors(s, id).reverse()]) { const r = nodeById(s, x)?.bestRule; if (r?.text) return { text: r.text, from: x }; }
  return null;
}

export function bestLine(e: BestEntry): string {
  const f = (n: number | undefined, d = 0) => n === undefined ? '?' : n.toLocaleString('de-DE', { maximumFractionDigits: d });
  return `${e.name} · ${e.profitEur === undefined ? '?' : (e.profitEur >= 0 ? '+' : '') + f(e.profitEur)} ${e.unit ?? '€'} · Sharpe ${f(e.sharpe, 2)} · DD ${f(e.maxDdPct, 1)} % · ${tr('vorwärts', 'forward')} ${e.forward === 'ja' ? '✓' : e.forward === 'nein' ? '✗' : '?'}${e.basis ? ` · ${e.basis}` : ''}`;
}
