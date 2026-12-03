// Zep-Cloud-Adapter (bot-neutral): Gedächtnis je Bot/Person über User + Thread.
// Key nur aus Umgebungsvariable ZEP_API_KEY. Ohne Key bleibt alles aus (enabled() = false).
const BASE = process.env.ZEP_API_URL || 'https://api.getzep.com/api/v2';

export const zepEnabled = (): boolean => !!process.env.ZEP_API_KEY;

async function call(method: string, path: string, body?: unknown): Promise<any> {
  const key = process.env.ZEP_API_KEY;
  if (!key) throw new Error('ZEP_API_KEY fehlt');
  const res = await fetch(BASE + path, {
    method,
    headers: { Authorization: `Api-Key ${key}`, 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Zep ${method} ${path}: ${res.status} ${text.slice(0, 200)}`);
  return text ? JSON.parse(text) : {};
}

const uid = (botId: string, person: string) => `${botId}:${person}`;

/** Key-Test: listet höchstens einen User. */
export const zepPing = () => call('GET', '/users-ordered?pageSize=1');

export async function zepEnsure(botId: string, person: string, threadId: string): Promise<void> {
  const user_id = uid(botId, person);
  try { await call('POST', '/users', { user_id, first_name: person }); } catch (e) { if (!/ 40[09] /.test(String(e))) throw e; }
  try { await call('POST', '/threads', { thread_id: threadId, user_id }); } catch (e) { if (!/ 40[09] /.test(String(e))) throw e; }
}

export interface ZepMsg { role: 'user' | 'assistant'; name?: string; content: string; created_at?: string }

export const zepAdd = (threadId: string, messages: ZepMsg[]) =>
  call('POST', `/threads/${encodeURIComponent(threadId)}/messages`, { messages });

/** Kontext-Block, der vor der Antwort in den Prompt gehört. */
export async function zepContext(threadId: string): Promise<string> {
  const r = await call('GET', `/threads/${encodeURIComponent(threadId)}/context`);
  return String(r.context || '');
}

/** Löschen/Korrigieren im Knotenfenster. */
export const zepDeleteThread = (threadId: string) => call('DELETE', `/threads/${encodeURIComponent(threadId)}`);
export const zepDeleteUser = (botId: string, person: string) => call('DELETE', `/users/${encodeURIComponent(uid(botId, person))}`);

/** Import mit Hash-Muster: gleicher Inhalt wird nicht doppelt gesendet. */
export async function zepImport(botId: string, person: string, threadId: string, msgs: ZepMsg[], seenHashes: Set<string>) {
  const { createHash } = await import('node:crypto');
  const fresh = msgs.filter((m) => {
    const h = createHash('sha256').update(`${threadId}|${m.role}|${m.content}`).digest('hex');
    if (seenHashes.has(h)) return false;
    seenHashes.add(h);
    return true;
  });
  await zepEnsure(botId, person, threadId);
  for (let i = 0; i < fresh.length; i += 30) await zepAdd(threadId, fresh.slice(i, i + 30));
  return { sent: fresh.length, skipped: msgs.length - fresh.length };
}

// ───────── Memory of a contact person (one Zep user per person node, speakers named) ─────────

export const personUser = (nodeId: string) => `person:${nodeId}`;
export const personThread = (nodeId: string) => `person-${nodeId}-talks`;

/** Create the person in Zep (idempotent). */
export async function personEnsure(nodeId: string, fullName: string): Promise<void> {
  const [first, ...rest] = fullName.trim().split(/\s+/);
  const user_id = personUser(nodeId);
  try { await call('POST', '/users', { user_id, first_name: first || fullName, last_name: rest.join(' ') || undefined }); } catch (e) { if (!/ 40[09] /.test(String(e))) throw e; }
  try { await call('POST', '/threads', { thread_id: personThread(nodeId), user_id }); } catch (e) { if (!/ 40[09] /.test(String(e))) throw e; }
}

/**
 * A conversation as text, lines like "Anna: …" / "Ben: …" (lines without a speaker continue the previous one).
 * The person's lines become role "user", everybody else "assistant" – always with the speaker's name.
 */
export function parseTalk(text: string, personName: string, ownerName: string): ZepMsg[] {
  const first = (x: string) => x.trim().split(/\s+/)[0].toLowerCase();
  const out: ZepMsg[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim(); if (!line) continue;
    const m = line.match(/^([A-Za-zÄÖÜäöüß][\wÄÖÜäöüß .'-]{0,40}?)\s*:\s+(.+)$/);
    if (m) {
      const who = m[1].trim();
      const isPerson = first(who) === first(personName) || who.toLowerCase() === personName.toLowerCase();
      out.push({ role: isPerson ? 'user' : 'assistant', name: isPerson ? personName : (first(who) === first(ownerName) ? ownerName : who), content: m[2] });
    } else if (out.length) out[out.length - 1].content += `\n${line}`;
    else out.push({ role: 'assistant', name: `${ownerName} (Notiz)`, content: line });
  }
  return out.map((x) => ({ ...x, content: x.content.slice(0, 4000) }));
}

export async function personAdd(nodeId: string, fullName: string, msgs: ZepMsg[]) {
  await personEnsure(nodeId, fullName);
  for (let i = 0; i < msgs.length; i += 30) await zepAdd(personThread(nodeId), msgs.slice(i, i + 30));
  return msgs.length;
}
export const personContext = (nodeId: string) => zepContext(personThread(nodeId));
export const personDelete = (nodeId: string) => call('DELETE', `/users/${encodeURIComponent(personUser(nodeId))}`);
/** Removes the old, wrongly attributed memory (bot runs saved as the person). */
export const legacyDelete = (botId: string, person: string) => call('DELETE', `/users/${encodeURIComponent(uid(botId, person))}`);

// ───────── Research graph: why did a research step happen, what did we expect? ─────────
// One Zep graph (not bound to a bot or person) for the reasoning of the quant bots.
// Every `dg decide` in a research node becomes one episode; the graph links steps over time.

export const RESEARCH_GRAPH = process.env.ZEP_RESEARCH_GRAPH || 'mind-quant-research';

export async function graphEnsure(graphId: string, name: string): Promise<void> {
  try { await call('POST', '/graph/create', { graph_id: graphId, name }); } catch (e) { if (!/ 40[09] /.test(String(e))) throw e; }
}

export const graphAdd = (graphId: string, data: string, createdAt?: string, sourceDescription?: string) =>
  call('POST', '/graph', { graph_id: graphId, type: 'text', data: data.slice(0, 9500), created_at: createdAt, source_description: sourceDescription });

export interface GraphHit { kind: 'fact' | 'episode'; text: string; validAt?: string | null; invalidAt?: string | null; createdAt?: string | null; score?: number | null }

/** Search facts (edges) and the episodes themselves – facts answer "what", episodes keep the original wording. */
export async function graphSearch(graphId: string, query: string, limit = 8): Promise<GraphHit[]> {
  const q = query.slice(0, 400);
  const [edges, eps] = await Promise.all([
    call('POST', '/graph/search', { graph_id: graphId, query: q, scope: 'edges', limit }).catch(() => ({})),
    call('POST', '/graph/search', { graph_id: graphId, query: q, scope: 'episodes', limit: Math.min(limit, 5) }).catch(() => ({})),
  ]);
  const out: GraphHit[] = [];
  for (const e of eps.episodes ?? []) out.push({ kind: 'episode', text: String(e.content ?? ''), createdAt: e.created_at ?? null, score: e.score ?? null });
  for (const e of edges.edges ?? []) out.push({ kind: 'fact', text: String(e.fact ?? ''), validAt: e.valid_at ?? null, invalidAt: e.invalid_at ?? null, createdAt: e.created_at ?? null, score: e.score ?? null });
  if (!out.some((h) => h.kind === 'episode')) {
    // Fallback: original wording via the episodes the top facts came from
    const uuids = [...new Set((edges.edges ?? []).flatMap((e: any) => (Array.isArray(e.episodes) ? e.episodes : [])))].slice(0, 4) as string[];
    const got = await Promise.all(uuids.map((u) => call('GET', `/graph/episodes/${encodeURIComponent(u)}`).catch(() => null)));
    got.filter(Boolean).forEach((e: any) => out.unshift({ kind: 'episode', text: String(e.content ?? ''), createdAt: e.created_at ?? null }));
  }
  const seen = new Set<string>();
  return out.filter((h) => { const k = `${h.kind}|${h.text}`; if (!h.text || seen.has(k)) return false; seen.add(k); return true; });
}

export const graphDelete = (graphId: string) => call('DELETE', `/graph/${encodeURIComponent(graphId)}`);

// ───────── Search a person node's memory (facts across all its threads) – used by the Mind voice on the owner node ─────────
export async function personSearch(nodeId: string, query: string, limit = 10): Promise<string[]> {
  const r = await call('POST', '/graph/search', { user_id: personUser(nodeId), query: query.slice(0, 400), scope: 'edges', limit });
  return (r.edges ?? []).map((e: any) => `${String(e.fact ?? '')}${e.valid_at ? ` (seit ${String(e.valid_at).slice(0, 10)})` : ''}${e.invalid_at ? ` (bis ${String(e.invalid_at).slice(0, 10)})` : ''}`).filter(Boolean);
}
/** Latest messages of a person's thread (verbatim) – facts need minutes to be extracted, these are there at once. */
export async function personRecent(nodeId: string, limit = 60): Promise<ZepMsg[]> {
  const r = await call('GET', `/threads/${encodeURIComponent(personThread(nodeId))}/messages?limit=${limit}&lastn=${limit}`);
  return (r.messages ?? []).map((m: any) => ({ role: m.role, name: m.name, content: String(m.content ?? ''), created_at: m.created_at }));
}

// ───────── Lean memory for the Mind voice: store selectively, read a short summary, search on demand ─────────
export type TaggedMsg = ZepMsg & { metadata?: Record<string, string | number | boolean> };
/** Only the owner's lines go into the graph (assistant lines stay as thread context only). */
export const personAddTagged = (nodeId: string, messages: TaggedMsg[]) =>
  call('POST', `/threads/${encodeURIComponent(personThread(nodeId))}/messages`, { messages, ignore_roles: ['assistant'] });
/** Zep's own short description of the person (user node summary). */
export async function personSummary(nodeId: string): Promise<string> {
  const r = await call('GET', `/users/${encodeURIComponent(personUser(nodeId))}/node`);
  return String(r?.node?.summary ?? '');
}
/** Best facts for a query, re-ranked (cross encoder), small limit. */
export async function personSearchRanked(nodeId: string, query: string, limit = 8): Promise<string[]> {
  const r = await call('POST', '/graph/search', { user_id: personUser(nodeId), query: query.slice(0, 400), scope: 'edges', limit, reranker: 'cross_encoder' });
  return (r.edges ?? []).filter((e: any) => !e.invalid_at).map((e: any) => `${String(e.fact ?? '')}${e.valid_at ? ` (seit ${String(e.valid_at).slice(0, 10)})` : ''}`).filter(Boolean);
}
/** Tells Zep what matters for this person (extraction) and how to write the summary. Idempotent per instruction name. */
export async function personInstruct(nodeId: string, extract: string, summary: string): Promise<string[]> {
  const u = personUser(nodeId), out: string[] = [];
  const one = async (path: string, name: string, text: string) => {
    try {
      const have = ((await call('GET', `${path}?user_id=${encodeURIComponent(u)}`)).instructions ?? []).map((i: any) => i.name);
      if (!have.includes(name)) await call('POST', path, { user_ids: [u], instructions: [{ name, text }] });
      out.push(`${path}: ok`);
    } catch (e) { out.push(`${path}: ${String((e as Error).message).replace(/.*"message":"([^"]+)".*/, '$1').slice(0, 120)}`); }
  };
  await one('/custom-instructions', 'mind_voice_focus', extract);
  await one('/user-summary-instructions', 'mind_voice_summary', summary);
  return out;
}
export async function personEpisodes(nodeId: string, lastn = 500): Promise<{ uuid: string; content: string; created_at: string; role_type?: string }[]> {
  const r = await call('GET', `/graph/episodes/user/${encodeURIComponent(personUser(nodeId))}?lastn=${lastn}`);
  return r.episodes ?? [];
}
export const deleteEpisode = (uuid: string) => call('DELETE', `/graph/episodes/${encodeURIComponent(uuid)}`);
