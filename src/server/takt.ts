// Takt: Prüfdatum an Entscheidungen und der Feed „heute fällig“ (ohne KI, reine Funktionen auf dem Graphzustand).
import type { GraphState, Decision } from '../core/model.ts';

export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export const validDate = (d: string) => DATE_RE.test(d) && !Number.isNaN(Date.parse(d + 'T00:00:00Z')) && new Date(d + 'T00:00:00Z').toISOString().slice(0, 10) === d;
const dayDiff = (a: string, b: string) => Math.round((Date.parse(a + 'T00:00:00Z') - Date.parse(b + 'T00:00:00Z')) / 86_400_000);
const MONEY = /geld|zahlung|order|live|konto|budget|ausgabe|€|\beur\b/i;

export type TaktItem = {
  kind: 'entscheidung' | 'blocker';
  id: string; nodeId: string; title: string;
  /** Prüfdatum bzw. Blocker-Datum */ due: string;
  /** Tage bis fällig (negativ = überfällig); bei Blockern: Alter in Tagen */ days: number;
  status: 'offen' | 'geprüft' | 'abgeschrieben';
  /** 0 Geld/Vorbehalt, 1 Blocker >7 Tage, 2 Rest */ rank: 0 | 1 | 2;
  owner: string;
};

const open = (d: Decision) => !!d.checkOn && (d.checkState ?? 'offen') === 'offen';

/** Alle offenen Prüftermine und Blocker, sortiert nach Rang, dann Dringlichkeit. */
export function taktItems(s: GraphState, today: string): TaktItem[] {
  const node = (id: string) => s.nodes.find((n) => n.id === id);
  const items: TaktItem[] = [];
  for (const d of s.decisions) {
    if (!open(d)) continue;
    const days = dayDiff(d.checkOn!, today);
    const reserved = MONEY.test(`${d.content} ${d.rationale ?? ''}`);
    items.push({ kind: 'entscheidung', id: d.id, nodeId: d.nodeId, title: d.content.slice(0, 140), due: d.checkOn!, days, status: 'offen', rank: reserved ? 0 : 2, owner: d.nodeId });
  }
  for (const n of s.nodes) {
    if (!n.blocker) continue;
    const age = dayDiff(today, n.blocker.at.slice(0, 10));
    const reserved = !!n.blocker.reserve && n.blocker.reserve !== 'keiner';
    if (age <= 7 && !reserved) continue;
    items.push({ kind: 'blocker', id: n.id, nodeId: n.id, title: (n.blocker.question ?? n.blocker.text).slice(0, 140), due: n.blocker.at.slice(0, 10), days: age, status: 'offen', rank: reserved ? 0 : 1, owner: n.id });
  }
  return items.sort((a, b) => a.rank - b.rank || (a.kind === 'blocker' ? -b.days : a.days) - (b.kind === 'blocker' ? -a.days : b.days));
}

/** „Heute fällig“: höchstens 5 Zeilen; Überschuss in der Montagsliste; ohne Fälliges leer. */
export function faelligFeed(s: GraphState, today: string, max = 5) {
  const all = taktItems(s, today).filter((i) => i.kind === 'blocker' || i.days <= 0);
  const heute = all.slice(0, max), montag = all.slice(max);
  const in14 = taktItems(s, today).filter((i) => i.kind === 'entscheidung' && i.days > 0 && i.days <= 14);
  const pingAt = heute.filter((i) => i.kind === 'entscheidung' && i.days >= -1 && i.days <= 1).length > 0; // Frist < 48 h
  return { date: today, heute, montag, in14, ping: pingAt, ungeprueft: s.decisions.filter(open).length };
}

export function faelligText(f: ReturnType<typeof faelligFeed>, tr: (de: string, en: string) => string): string {
  const row = (i: TaktItem) => i.kind === 'blocker'
    ? `- ${i.title} (${i.nodeId}, ${tr('Blocker seit', 'blocker for')} ${i.days} ${tr('Tagen', 'days')})`
    : `- ${i.title} (${i.id}, ${tr('Prüfdatum', 'check on')} ${i.due}${i.days < 0 ? tr(`, ${-i.days} Tage überfällig`, `, ${-i.days} days overdue`) : ''})`;
  if (!f.heute.length) return '';
  return `${tr('Heute fällig', 'Due today')} (${f.heute.length}${f.montag.length ? tr(`, +${f.montag.length} in der Montagsliste`, `, +${f.montag.length} in the Monday list`) : ''}):\n${f.heute.map(row).join('\n')}`;
}

export function in14Text(f: ReturnType<typeof faelligFeed>, tr: (de: string, en: string) => string): string {
  return f.in14.length ? f.in14.map((i) => `- ${i.due} · ${i.id} · ${i.nodeId}: ${i.title}`).join('\n') : tr('Nichts in den nächsten 14 Tagen fällig.', 'Nothing due in the next 14 days.');
}
