// Research memory: the reasoning behind every research step of the quant bots as a temporal knowledge graph (Zep).
// Each `dg decide` (decision, assumption, correction) in a research node becomes one episode:
// thought/hypothesis, expectation beforehand, result, source (path, date) – linked to the step it refers to
// and to the previous step in the same node. Later: "Why is this stage here, what did we expect back then?"
//
// Sent once per decision (ledger data/zep-research.json, outside the map state). Failures wait in the
// ledger's queue and are sent again with the next push. Without ZEP_API_KEY nothing leaves the machine.
import { existsSync, readFileSync, writeFileSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { DATA_DIR } from './store.ts';
import { nodeById, ancestors } from '../core/graph.ts';
import type { GraphState, Decision } from '../core/model.ts';
import { zepEnabled, graphEnsure, graphAdd, graphSearch, RESEARCH_GRAPH, type GraphHit } from './zep.ts';

/** Research roots: decisions in these nodes and everything below them go to the research graph. */
export const RESEARCH_ROOTS = (process.env.ZEP_RESEARCH_NODES || 'quant,strategien,strategy,lernende-strategierangliste,research-development-r-d,gemeinsame-validierung')
  .split(',').map((x) => x.trim()).filter(Boolean);

export function isResearchNode(s: GraphState, nodeId: string): boolean {
  if (!nodeById(s, nodeId)) return false;
  return [nodeId, ...ancestors(s, nodeId)].some((x) => RESEARCH_ROOTS.includes(x));
}

const KIND_DE: Record<string, string> = { entscheidung: 'Entscheidung', annahme: 'Annahme', korrektur: 'Korrektur' };

/** Picks the fixed format "Beobachtet: … Ursache: … Erwartet: … Ergebnis: … Quelle: …" apart (all parts optional). */
export function splitRationale(r: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!r) return out;
  const keys: [string, RegExp][] = [
    ['beobachtet', /\b(Beobachtet|Observed|Gedanke|Hypothese|Hypothesis)\s*:/i],
    ['ursache', /\b(Ursache|Cause)\s*:/i],
    ['erwartet', /\b(Erwartet|Erwartung|Expected|Expectation)\s*:/i],
    ['ergebnis', /\b(Ergebnis|Result|Tatsächlich|Actual)\s*:/i],
    ['quelle', /\b(Quelle|Quellen|Source|Sources|Beleg)\s*:/i],
  ];
  const marks = keys.map(([k, re]) => { const m = re.exec(r); return m ? { k, at: m.index, end: m.index + m[0].length } : null; })
    .filter((x): x is { k: string; at: number; end: number } => !!x).sort((a, b) => a.at - b.at);
  if (!marks.length) return { text: r.trim() };
  if (marks[0].at > 0 && r.slice(0, marks[0].at).trim()) out.text = r.slice(0, marks[0].at).trim();
  marks.forEach((m, i) => { out[m.k] = r.slice(m.end, i + 1 < marks.length ? marks[i + 1].at : undefined).trim().replace(/[.;]\s*$/, ''); });
  return out;
}

/** File paths mentioned in the text (sources such as research/…/report.md, ~/…/x.csv). */
export function pathsIn(t: string): string[] {
  return [...new Set((t.match(/(?:~\/|\/|\b)[\w.-]+(?:\/[\w.@-]+)+\.(?:md|csv|json|py|ts|pine|txt|html|pdf|ipynb|parquet)\b/g) ?? []))].slice(0, 10);
}

const short = (t: string, n = 220) => (t.length > n ? t.slice(0, n - 1) + '…' : t);

/** One research step as a self-contained text episode (German like the decisions themselves). */
export function episodeText(s: GraphState, d: Decision): string {
  const n = nodeById(s, d.nodeId);
  const path = [...ancestors(s, d.nodeId), d.nodeId].map((x) => nodeById(s, x)?.title ?? x).join(' › ');
  const parts = splitRationale(d.rationale);
  const ref = d.refersTo ? s.decisions.find((x) => x.id === d.refersTo) : null;
  const sameNode = s.decisions.filter((x) => x.nodeId === d.nodeId && x.id !== d.id && (x.at ?? x.date ?? '') <= (d.at ?? d.date ?? ''));
  const prev = sameNode.length ? sameNode[sameNode.length - 1] : null;
  const srcs = [...new Set([...pathsIn(`${d.content} ${d.rationale ?? ''}`), ...d.sourceIds.map((id) => (s.sources.find((x) => x.id === id)?.path ?? s.sources.find((x) => x.id === id)?.title ?? id))])];
  const lines = [
    `Forschungsschritt ${d.id} (${KIND_DE[d.kind] ?? d.kind}) vom ${d.date ?? (d.at ?? '').slice(0, 10)} im Mind-Knoten „${n?.title ?? d.nodeId}“ (${d.nodeId}), Pfad: ${path}.`,
    `Festgehalten von: ${d.by ?? 'unbekannt'}${d.at ? ` am ${d.at.slice(0, 16).replace('T', ' ')}` : ''}.`,
    `${KIND_DE[d.kind] ?? 'Schritt'}: ${d.content}`,
    parts.text ? `Begründung: ${parts.text}` : '',
    parts.beobachtet ? `Gedanke/Beobachtung: ${parts.beobachtet}` : '',
    parts.ursache ? `Vermutete Ursache (Hypothese): ${parts.ursache}` : '',
    parts.erwartet ? `Erwartung vorab: ${parts.erwartet}` : '',
    parts.ergebnis ? `Ergebnis: ${parts.ergebnis}` : (d.kind === 'korrektur' ? 'Ergebnis: siehe Korrektur oben.' : ''),
    parts.quelle ? `Quelle laut Bot: ${parts.quelle}` : '',
    srcs.length ? `Quellen (Pfade): ${srcs.join(', ')}` : '',
    ref ? `Bezieht sich auf ${ref.id} (${KIND_DE[ref.kind] ?? ref.kind} vom ${ref.date ?? '?'}): ${short(ref.content)}${d.kind === 'korrektur' ? ` – ${d.id} korrigiert bzw. ergänzt ${ref.id}.` : ''}` : '',
    prev && prev.id !== ref?.id ? `Vorheriger Schritt im selben Knoten: ${prev.id} (${prev.date ?? '?'}): ${short(prev.content, 160)}` : '',
  ];
  return lines.filter(Boolean).join('\n');
}

// ───────── ledger (which decision went to Zep, which waits) ─────────

const LEDGER = () => join(DATA_DIR, 'zep-research.json');
interface Ledger { graph: string; sent: Record<string, string>; queue: string[]; lastError?: string | null }
function readLedger(): Ledger {
  try { if (existsSync(LEDGER())) { const l = JSON.parse(readFileSync(LEDGER(), 'utf8')); if (l.graph === RESEARCH_GRAPH) return { sent: {}, queue: [], ...l }; } } catch { /* fresh */ }
  return { graph: RESEARCH_GRAPH, sent: {}, queue: [] };
}
function saveLedger(l: Ledger) { const tmp = LEDGER() + '.tmp'; writeFileSync(tmp, JSON.stringify(l, null, 2)); renameSync(tmp, LEDGER()); }

/** Test seam: replace the Zep calls (selftest runs without network). */
export const transport = { ensure: graphEnsure, add: graphAdd, search: graphSearch, enabled: zepEnabled };

let ensured = false;
let chain: Promise<unknown> = Promise.resolve();

/** Sends the given decisions (and everything still queued) – serially, so episodes arrive in order. */
export function pushResearch(s: GraphState, ids: string[]): Promise<{ sent: string[]; failed: string[]; skipped: string[] }> {
  const run = async () => {
    const l = readLedger();
    const want = [...new Set([...l.queue, ...ids])];
    const res = { sent: [] as string[], failed: [] as string[], skipped: [] as string[] };
    const todo = want.map((id) => s.decisions.find((d) => d.id === id)).filter((d): d is Decision => !!d && isResearchNode(s, d.nodeId));
    for (const id of want) if (!todo.some((d) => d.id === id)) res.skipped.push(id);
    todo.sort((a, b) => (a.at ?? a.date ?? '').localeCompare(b.at ?? b.date ?? ''));
    if (!transport.enabled()) { l.queue = []; saveLedger(l); return { ...res, skipped: [...res.skipped, ...todo.map((d) => d.id)] }; }
    try { if (!ensured) { await transport.ensure(RESEARCH_GRAPH, 'Mind · Quant-Forschung (Begründungen)'); ensured = true; } } catch (e) { l.lastError = (e as Error).message; l.queue = todo.map((d) => d.id); saveLedger(l); return { ...res, failed: l.queue }; }
    for (const d of todo) {
      const text = episodeText(s, d);
      if (l.sent[d.id] === text) { res.skipped.push(d.id); continue; }
      try {
        await transport.add(RESEARCH_GRAPH, text, d.at ?? (d.date ? `${d.date}T12:00:00Z` : undefined), `mind dg decide ${d.id} · ${d.nodeId}`);
        l.sent[d.id] = text; res.sent.push(d.id); l.lastError = null;
      } catch (e) { res.failed.push(d.id); l.lastError = (e as Error).message; }
    }
    l.queue = res.failed;
    saveLedger(l);
    return res;
  };
  const p = chain.then(run, run);
  chain = p.catch(() => {});
  return p;
}

/** All research decisions not yet sent (one-off import of the history). */
export function pendingResearch(s: GraphState): string[] {
  const l = readLedger();
  return s.decisions.filter((d) => isResearchNode(s, d.nodeId) && !l.sent[d.id]).map((d) => d.id);
}

export function researchStatus() {
  const l = readLedger();
  return { enabled: transport.enabled(), graph: RESEARCH_GRAPH, roots: RESEARCH_ROOTS, sent: Object.keys(l.sent).length, queued: l.queue.length, lastError: l.lastError ?? null };
}

/** "Why …?" – search the research graph; the node's title steers the query towards its area. */
export async function askWhy(s: GraphState, nodeId: string, question: string): Promise<GraphHit[]> {
  const n = nodeById(s, nodeId);
  const q = n && !RESEARCH_ROOTS.includes(nodeId) && !question.toLowerCase().includes(n.title.toLowerCase()) ? `${question} (${n.title})` : question;
  return transport.search(RESEARCH_GRAPH, q, 10);
}

export function whyText(hits: GraphHit[]): string {
  if (!hits.length) return 'Im Forschungsgedächtnis nichts dazu gefunden (Zep verarbeitet neue Schritte mit einigen Sekunden bis Minuten Verzögerung).';
  const eps = hits.filter((h) => h.kind === 'episode');
  const facts = hits.filter((h) => h.kind === 'fact');
  const d = (x?: string | null) => (x ? x.slice(0, 10) : '?');
  return [
    eps.length ? `## Forschungsschritte (Wortlaut)\n${eps.map((h) => `---\n${h.text}`).join('\n')}` : '',
    facts.length ? `## Fakten im Wissensnetz\n${facts.map((h) => `- ${h.text} (gültig ab ${d(h.validAt ?? h.createdAt)}${h.invalidAt ? `, überholt ${d(h.invalidAt)}` : ''})`).join('\n')}` : '',
  ].filter(Boolean).join('\n\n');
}

// ───────── Reconstructed steps from other chats (ChatGPT, Claude): JSON Lines in the node folder ─────────
// One line = one step: {"datum","chat","stufe","id","kind","was","gedanke","ursache","erwartet","ergebnis","zahlen",
// "quelle","bezug","sicherheit","zitat"}. Goes to Zep only (not into the decision list), dated with the chat's date.

export interface ChatStep {
  datum: string; chat: string; stufe: string; id: string; kind: string; was: string;
  gedanke?: string; ursache?: string; erwartet?: string; ergebnis?: string; zahlen?: string;
  quelle?: string; bezug?: string; sicherheit?: string; zitat?: string;
}

/** Reads JSON Lines (also tolerates a ```-code block around it and blank lines). Bad lines are reported, not guessed. */
export function parseChatSteps(text: string): { steps: ChatStep[]; errors: string[] } {
  const steps: ChatStep[] = []; const errors: string[] = []; const ids = new Set<string>();
  text.split(/\r?\n/).forEach((raw, i) => {
    const line = raw.trim().replace(/,$/, '');
    if (!line || line.startsWith('```') || /^weiter mit:/i.test(line)) return;
    let o: any;
    try { o = JSON.parse(line); } catch { errors.push(`Zeile ${i + 1}: kein gültiges JSON`); return; }
    const str = (k: string) => (o[k] === undefined || o[k] === null ? '' : String(o[k]).trim());
    const st: ChatStep = { datum: str('datum'), chat: str('chat'), stufe: str('stufe'), id: str('id'), kind: str('kind') || 'annahme', was: str('was'),
      gedanke: str('gedanke'), ursache: str('ursache'), erwartet: str('erwartet'), ergebnis: str('ergebnis'), zahlen: str('zahlen'),
      quelle: str('quelle'), bezug: str('bezug'), sicherheit: str('sicherheit'), zitat: str('zitat') };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(st.datum)) { errors.push(`Zeile ${i + 1}: datum fehlt oder nicht JJJJ-MM-TT`); return; }
    if (!st.id) { errors.push(`Zeile ${i + 1}: id fehlt`); return; }
    if (ids.has(st.id)) { errors.push(`Zeile ${i + 1}: id ${st.id} doppelt`); return; }
    if (!st.was && st.sicherheit !== 'nicht gefunden') { errors.push(`Zeile ${i + 1} (${st.id}): was fehlt`); return; }
    if (!['entscheidung', 'annahme', 'korrektur'].includes(st.kind)) st.kind = 'annahme';
    ids.add(st.id); steps.push(st);
  });
  return { steps, errors };
}

/** Episode text of a reconstructed step; `known` resolves "bezug" to earlier steps (this file, earlier imports, Mind decisions). */
export function chatStepText(s: GraphState, st: ChatStep, file: string, nodeId: string, known: Record<string, string>): string {
  const dec = st.bezug ? s.decisions.find((d) => d.id === st.bezug) : null;
  const refText = st.bezug ? (dec ? `${KIND_DE[dec.kind] ?? dec.kind} vom ${dec.date ?? '?'}: ${short(dec.content)}` : known[st.bezug] ?? null) : null;
  const n = nodeById(s, nodeId);
  return [
    `Rekonstruierter Forschungsschritt ${st.id} (${KIND_DE[st.kind] ?? st.kind}, Stufe „${st.stufe || '?'}“) vom ${st.datum}, aus dem Chat „${st.chat || '?'}“ (ChatGPT-/Chat-Verlauf, nachträglich übernommen).`,
    `Sicherheit der Rekonstruktion: ${st.sicherheit || 'unbekannt'}.`,
    st.sicherheit === 'nicht gefunden' ? `Zu dieser Stufe wurde im Chatverlauf nichts gefunden.${st.was ? ` ${st.was}` : ''}` : `${KIND_DE[st.kind] ?? 'Schritt'}: ${st.was}`,
    st.gedanke ? `Gedanke/Hypothese: ${st.gedanke}` : '',
    st.ursache ? `Vermutete Ursache: ${st.ursache}` : '',
    st.erwartet ? `Erwartung vorab: ${st.erwartet}` : '',
    st.ergebnis ? `Ergebnis: ${st.ergebnis}` : '',
    st.zahlen ? `Zahlen laut Chat (nicht nachgerechnet): ${st.zahlen}` : '',
    st.zitat ? `Zitat aus dem Chat: „${st.zitat}“` : '',
    `Quelle: ${st.quelle || st.chat || '?'}; Beleg-Datei ${file} im Mind-Knoten „${n?.title ?? nodeId}“ (${nodeId}).`,
    st.bezug ? `Bezieht sich auf ${st.bezug}${refText ? ` (${refText})` : ''}${st.kind === 'korrektur' ? ` – ${st.id} korrigiert bzw. ergänzt ${st.bezug}.` : ''}` : '',
  ].filter(Boolean).join('\n');
}

/** Sends the steps of one file (once per step and wording; changed lines are sent again). */
export function importChatSteps(s: GraphState, nodeId: string, file: string, steps: ChatStep[], dry = false): Promise<{ sent: string[]; skipped: string[]; failed: string[] }> {
  const run = async () => {
    // ids are only unique within one file (two ChatGPT runs may both use cg-wls-1): ledger and "bezug" are scoped per file;
    // a bezug to another file is only resolved when exactly one earlier file has that id.
    const l = readLedger() as Ledger & { chat?: Record<string, string>; chatWhat?: Record<string, Record<string, string>> };
    l.chat ??= {}; l.chatWhat ??= {};
    const res = { sent: [] as string[], skipped: [] as string[], failed: [] as string[] };
    const known: Record<string, string> = {};
    const elsewhere: Record<string, string[]> = {};
    for (const [f, m] of Object.entries(l.chatWhat)) if (f !== file && m && typeof m === 'object') for (const [id, w] of Object.entries(m)) (elsewhere[id] ??= []).push(`${w} (aus ${f})`);
    for (const [id, ws] of Object.entries(elsewhere)) if (ws.length === 1) known[id] = ws[0];
    for (const st of steps) known[st.id] = `Stufe ${st.stufe || '?'} vom ${st.datum}: ${short(st.was || '(nichts gefunden)')}`;
    const ordered = [...steps].sort((a, b) => a.datum.localeCompare(b.datum));
    if (!dry && !transport.enabled()) throw new Error('ZEP_API_KEY fehlt');
    if (!dry && !ensured) { await transport.ensure(RESEARCH_GRAPH, 'Mind · Quant-Forschung (Begründungen)'); ensured = true; }
    for (const st of ordered) {
      const key = `${nodeId}:${file}:${st.id}`;
      const text = chatStepText(s, st, file, nodeId, known);
      if (l.chat[key] === text) { res.skipped.push(st.id); continue; }
      if (dry) { res.sent.push(st.id); continue; }
      try {
        await transport.add(RESEARCH_GRAPH, text, `${st.datum}T12:00:00Z`, `chat-rekonstruktion ${file} · ${st.id} · ${st.sicherheit || '?'}`);
        l.chat[key] = text; (l.chatWhat[file] ??= {})[st.id] = known[st.id]; res.sent.push(st.id);
      } catch (e) { res.failed.push(st.id); l.lastError = (e as Error).message; }
    }
    if (!dry) saveLedger(l);
    return res;
  };
  const p = chain.then(run, run);
  chain = p.catch(() => {});
  return p;
}
