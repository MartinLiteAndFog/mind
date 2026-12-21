// Mind ↔ hub: the Mac connects outbound to the hub (long-poll). Carries
//  1) the online connector (Claude/ChatGPT → hub → this Mind's MCP handler) – no tunnel or own domain needed,
//  2) shared branches: own branches are published as snapshots, branches shared by others are mirrored read-only,
//     and bots/owner can ask the bots of a shared branch.
import { NETWORK_ROOT, NETWORK_RELATIONS, networkSnapshot, peerAnchor, ensureNetwork, localPeople, type NetworkSnapshot } from '../core/network-sharing.ts';
import { randomBytes, createHash } from 'node:crypto';
import { statSync, existsSync, readFileSync, writeFileSync, copyFileSync, mkdirSync, readdirSync, rmSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { STATE_FILE, readState, writeState, DATA_DIR } from './store.ts';
import { syncPrivateState } from './private-sync.ts';
import { normalize } from '../core/io.ts';
import { starterState } from '../core/seed.ts';
import { nodeById, descendants, children, touch } from '../core/graph.ts';
import { OWNER_ID, OWNER, tr } from '../core/i18n.ts';
import type { GraphState, GraphNode } from '../core/model.ts';
import { readSecrets, writeSecrets, connectorToken, handleMcp } from './mcp.ts';
import { mutate, startRun, listNodeFiles, hiddenFor, addMessage, dgCommand, readNodeFile, nodeFilePath, botBusy } from './bots.ts';
import { checkPartnerTarget, checkFilePath, checkFileWrite, checkReadPath } from './share-write.ts';

type HubCfg = { url: string; key?: string; mindId: string; secret: string; enabled: boolean; owned?: Record<string, string>; done?: string[] };
type MailKind = 'ask' | 'answer' | 'write' | 'filewrite';
type WriteData = { cmd?: string; args?: string[]; expect?: string | null; at?: string | null; path?: string; content?: string; baseHash?: string };
type Mail = { id: string; from: string; fromName: string; kind: MailKind; share: string; nodeId: string; text: string; replyTo: string | null; ref: string | null; at: string; data?: WriteData | null };
type Remote = NonNullable<GraphNode['remote']>;

const G = globalThis as unknown as { __mindHub?: { gen: number; ok: boolean; err: string; lastPoll: string; shares: unknown[] } };
G.__mindHub ??= { gen: 0, ok: false, err: '', lastPoll: '', shares: [] };
const H = G.__mindHub;
let privateSyncStatus='pending';
const S = () => normalize(readState() ?? starterState());

function cfg(): HubCfg | null {
  const c = readSecrets().hub;
  return c?.url && c?.mindId && c?.secret ? c as HubCfg : null;
}
function privateSyncEnabled(c: HubCfg | null) {
  if (!c?.enabled) return false;
  try {
    const target = JSON.parse(readFileSync(join(DATA_DIR,'private-sync-target.json'),'utf8'));
    return target.url === base(c) && target.mindId === c.mindId;
  } catch { return false; }
}

function saveCfg(patch: Partial<HubCfg>) {
  const all = readSecrets();
  all.hub = { ...(all.hub ?? {}), ...patch };
  writeSecrets(all);
  return all.hub as HubCfg;
}
const base = (c: HubCfg) => c.url.replace(/\/+$/, '');
async function api(path: string, init: RequestInit & { json?: unknown; timeoutMs?: number } = {}) {
  const c = cfg(); if (!c) throw new Error(tr('Kein Hub eingerichtet.', 'No hub configured.'));
  const r = await fetch(base(c) + path, {
    method: init.method ?? (init.json !== undefined ? 'POST' : 'GET'),
    headers: { 'content-type': 'application/json', 'x-mind-id': c.mindId, 'x-mind-secret': c.secret },
    body: init.json !== undefined ? JSON.stringify(init.json) : undefined,
    signal: AbortSignal.timeout(init.timeoutMs ?? 20_000),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error ?? `hub ${r.status}`);
  return j;
}
const hello = (c: HubCfg, extra: Record<string, unknown> = {}) => { const s = S(); /* sets the owner name */ return { mindId: c.mindId, secret: c.secret, name: OWNER(), lang: s.lang ?? 'en', mcpToken: connectorToken(), ...extra }; };

export function hubStatus() {
  const c = cfg();
  return { privateSync:privateSyncEnabled(c)?privateSyncStatus:'disabled', configured: !!c, enabled: !!c?.enabled, url: c?.url ?? '', connected: H.ok, error: H.err, lastPoll: H.lastPoll,
    mcpUrl: c?.enabled ? `${c ? base(c) : ''}/mcp/${connectorToken()}` : '', shares: H.shares };
}

/** Connect to a hub. hubKey is needed for the first registration on a private hub (not when joining via invite). */
export async function ownerWebLink() {
  const c=cfg();
  if(!c?.enabled || !privateSyncEnabled(c)) throw Error('Private sync is disabled');
  const url=new URL(base(c));
  if(url.protocol!=='https:') throw Error('HTTPS required');
  const response=await fetch(new URL('/v1/private/web-grant',url),{method:'POST',headers:{'x-mind-id':c.mindId,'x-mind-secret':c.secret},redirect:'error',signal:AbortSignal.timeout(10000)});
  if(!response.ok) throw Error('Cloud login unavailable');
  const {grant}=await response.json();
  if(typeof grant!=='string'||!/^[A-Za-z0-9_-]{43}$/.test(grant)) throw Error('Invalid login receipt');
  return new URL('/odeon/#'+grant,url).href;
}

export async function setHub(url: string, hubKey = '', enabled = true) {
  const old = cfg();
  if (!/^https?:\/\/[^\s]+$/.test(url.trim())) throw new Error(tr('Hub-Adresse ungültig.', 'Invalid hub address.'));
  const c = saveCfg({ url: url.trim().replace(/\/+$/, ''), key: hubKey || old?.key, mindId: old?.mindId ?? `m${randomBytes(12).toString('hex')}`, secret: old?.secret ?? randomBytes(32).toString('hex'), enabled });
  if (enabled) {
    const r = await fetch(base(c) + '/v1/hello', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(hello(c, { hubKey: c.key })), signal: AbortSignal.timeout(15_000) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { H.err = j.error ?? `hub ${r.status}`; throw new Error(H.err); }
  }
  startHub();
  return hubStatus();
}

// ───────── poll loop ─────────
export function startHub() {
  const gen = ++H.gen; // a newer loop (after reload) stops older ones
  const c = cfg();
  if (!c?.enabled) { H.ok = false; return; }
  let lastHello = 0;
  (async () => {
    while (H.gen === gen && cfg()?.enabled) {
      const cc = cfg()!;
      try {
        if (Date.now() - lastHello > 10 * 60_000) {
          await fetch(base(cc) + '/v1/hello', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(hello(cc, { hubKey: cc.key })), signal: AbortSignal.timeout(15_000) });
          lastHello = Date.now();
        }
        const j = await api('/v1/poll', { timeoutMs: 40_000 });
        H.ok = true; H.err = ''; H.lastPoll = new Date().toISOString();
        for (const job of j.jobs ?? []) void handleJob(job);
        for (const m of (j.mail ?? []) as Mail[]) void handleMail(m);
      } catch (e) {
        H.ok = false; H.err = String((e as Error).message ?? e);
        await new Promise((r) => setTimeout(r, 5000));
      }
    }
  })();
  // Owner-only graph sync is independent of shared branches and the backup service.
  // Explicit opt-in during rollout: this sends the owner's full graph to the configured hub.
  const privateTick = async () => {
    if (H.gen !== gen || !privateSyncEnabled(cfg())) return;
    const cc = cfg()!;
    try {
      privateSyncStatus = await syncPrivateState({ url: base(cc), mindId: cc.mindId, secret: cc.secret, dataDir: DATA_DIR, readState, writeState,
        active: () => H.gen === gen && cfg()?.enabled === true && cfg()?.mindId === cc.mindId && cfg()?.url === cc.url });
    } catch (e) { privateSyncStatus='failed'; console.warn('[hub] private sync not completed:', (e as Error).message); }
    if (H.gen === gen) setTimeout(privateTick, 60_000);
  };
  setTimeout(privateTick, 3000);
  // share sync
  const tick = async () => { if (H.gen !== gen) return; try { await syncShares(); } catch (e) { H.err = String((e as Error).message ?? e); } setTimeout(tick, 60_000); };
  setTimeout(tick, 3000);
}

async function done(id: string, result: unknown) {
  try { await api('/v1/done', { json: { id, result } }); } catch { /* hub restarted – the caller times out */ }
}

async function handleJob(job: { id: string; kind: string; msg?: unknown; share?: string; nodeId?: string; path?: string }) {
  if (job.kind === 'mcp') return done(job.id, await handleMcp(job.msg));
  if (job.kind === 'sync') return syncShares().catch(() => {});
  if (job.kind === 'file') return done(job.id, readPartnerFile(String(job.share ?? ''), String(job.nodeId ?? ''), String(job.path ?? '')));
}

// ───────── durable mail between Minds ─────────
import {letters,record,routes,type Route} from './mail.ts';
const dmPrefix='mind-dm-v1:';
import {branchInbox} from './inbox.ts';
let inboxCache:{stamp:string;nodes:GraphState['nodes'];messages:GraphState['botMessages']}|undefined;
function inboxSource(){
  const st=statSync(STATE_FILE,{throwIfNoEntry:false});
  const stamp=st?[st.ino,st.mtimeMs,st.size].join('/'):'empty';
  if(inboxCache?.stamp!==stamp){
    const state=readState();
    inboxCache={stamp,nodes:state?.nodes??[],messages:state?.botMessages??[]};
  }
  return inboxCache;
}
export function directList(){
  const history=letters();
  const shares=H.shares as Route[], peers=routes(shares);
  if(!peers.length)return [];
  const {nodes,messages}=inboxSource();
  return peers.map(({peer,name,route})=>({
    branches:branchInbox(nodes,messages,shares,peer,name,peers.filter(p=>p.name===name).length===1),
    peer,name,canSend:route.own||history.some(m=>m.peer===peer&&!m.mine),
    messages:history.filter(m=>m.peer===peer)
  }));
}
export async function directSend(peer:string,text:string){
  const dest=routes(H.shares as Route[]).find(p=>p.peer===peer);
  if(!dest||typeof text!=='string'||!text.trim()||text.length>8000)throw Error('Invalid direct message');
  const {route}=dest;
  // Older owners would treat an ask as a bot command. Only reply after a v1 message.
  if(!route.own&&!letters().some(m=>m.peer===peer&&!m.mine))throw Error('Peer update required');
  const id=dmPrefix+randomBytes(16).toString('hex');
  const result=await api('/v1/mail',{json:{kind:route.own?'answer':'ask',to:peer,
    share:route.id,nodeId:route.rootId,ref:id,text:text.trim()}});
  record({peer,id,at:new Date().toISOString(),text:text.trim(),mine:true});
  return {online:!!result.online};
}
const busy = new Set<string>();
const pendingAsks = new Map<string, (text: string,at:string) => void>(); // ref -> resolver of a waiting remoteRun
const ack = (ids: string[]) => api('/v1/ack', { json: { ids } }).catch(() => {});
function markDone(id: string) { const d = [...(cfg()?.done ?? []), id].slice(-300); saveCfg({ done: d }); }

async function handleMail(m: Mail) {
  if (busy.has(m.id)) return; // still working on it; the hub offers it again later
  if (cfg()?.done?.includes(m.id)) return ack([m.id]);
  const sentAt=Number.isFinite(Date.parse(m.at))?new Date(m.at).toISOString():new Date().toISOString();
  busy.add(m.id);
  try {
    if ((m.kind==='ask'||m.kind==='answer') && typeof m.ref==='string' && /^mind-dm-v1:[0-9a-f]{32}$/.test(m.ref)) {
      record({peer:m.from,id:m.ref,at:sentAt,text:m.text,mine:false});
      markDone(m.id); await ack([m.id]); return;
    }
    if (m.kind === 'write' || m.kind === 'filewrite') {
      // Eine abgelehnte Änderung wird genauso beantwortet und quittiert wie eine angenommene –
      // sonst bietet der Hub sie nach Ablauf der Haltefrist endlos wieder an.
      let reply: string;
      try {
        const r = m.kind === 'write'
          ? await applyPartnerWrite(m.share, m.from, m.fromName, m.nodeId, m.data ?? {})
          : await applyPartnerFile(m.share, m.from, m.fromName, m.nodeId, m.data ?? {});
        reply = r.text;
        if (r.ok) void syncShares().catch(() => {}); // Ergebnis sofort zurückspiegeln, nicht erst im nächsten Takt
      } catch (e) {
        reply = tr(`Abgelehnt: ${(e as Error).message}`, `Rejected: ${(e as Error).message}`);
      }
      await api('/v1/mail', { json: { kind: 'answer', to: m.from, share: m.share, nodeId: m.nodeId, text: reply, replyTo: m.id, ref: m.ref } }).catch(() => {});
    } else if (m.kind === 'ask') {
      let reply: string;
      try { reply = await answerPartner(m.share, m.nodeId, m.text, m.fromName,m.from,sentAt); } catch (e) { reply = tr(`Fehler: ${(e as Error).message}`, `Error: ${(e as Error).message}`); }
      await api('/v1/mail', { json: { kind: 'answer', to: m.from, share: m.share, nodeId: m.nodeId, text: reply, replyTo: m.id, ref: m.ref } });
    } else {
      const wait = m.ref ? pendingAsks.get(m.ref) : undefined;
      if (wait) { pendingAsks.delete(m.ref!); wait(m.text,sentAt); }
      else { // the question was asked before a restart: record the late answer here
        const nid = mid(m.share, m.nodeId);
        addMessage({ threadId: `thr-hub-${m.share}`, from: nid, to: OWNER_ID, text: m.text, edgeId: null, runId: m.replyTo ?? m.id, kind: 'antwort', via: 'bot', runtime: tr(`Mind von ${m.fromName}`, `${m.fromName}'s Mind`), about: nid },sentAt);
        mutate((s) => { const n = nodeById(s, nid); if (n) n.lastWorkedAt = new Date().toISOString(); });
      }
    }
    markDone(m.id); await ack([m.id]);
  } finally { busy.delete(m.id); }
}

// ───────── shares: own side ─────────
const ownedRoot = (shareId: string) => Object.entries(cfg()?.owned ?? {}).find(([, v]) => v === shareId)?.[0] ?? null;

/** Does this Mind have write permission in one of our shares? Taken from the share list we fetched ourselves,
 *  not from the kind of mail the hub delivered – the hub should not be able to promote a question to a change. */
function isWriter(shareId: string, mindId: string): boolean {
  const sh = (H.shares as { id: string; own?: boolean; writers?: string[] }[]).find((x) => x.id === shareId);
  return !!sh?.own && (sh.writers ?? []).includes(mindId);
}

/** Publish a branch; returns a one-time invite code (valid 7 days). */
export async function shareBranch(rootId: string): Promise<{ code: string; expires: string; shareId: string }> {
  const s = S(); const n = nodeById(s, rootId);
  if (!n) throw new Error(tr(`Knoten ${rootId} gibt es nicht.`, `Node ${rootId} does not exist.`));
  if (rootId === OWNER_ID) throw new Error(tr('Das Zentrum kann nicht geteilt werden – teile einen Ast.', 'The centre cannot be shared – share a branch.'));
  if (n.remote) throw new Error(tr('Ein gespiegelter Ast kann nicht weitergeteilt werden.', 'A mirrored branch cannot be shared on.'));
  if (n.private || hiddenFor(s, '__partner__', rootId)) throw new Error(tr('Dieser Ast ist privat oder liegt in einem privaten Ast.', 'This branch is private or inside a private branch.'));
  const { id } = await api('/v1/shares', { json: { rootId, title: n.title } });
  saveCfg({ owned: { ...(cfg()?.owned ?? {}), [rootId]: id } });
  await pushSnapshot(rootId, id);
  const inv = await api(`/v1/shares/${id}/invite`, { json: {} }); // a one-time link for someone not yet connected
  mutate((st) => { const x = nodeById(st, rootId); if (x) x.sharedAs = id; });
  return { code: inv.code, expires: inv.expires, shareId: id };
}

export async function unshareBranch(rootId: string) {
  const id = cfg()?.owned?.[rootId];
  if (!id) throw new Error(tr('Dieser Ast ist nicht geteilt.', 'This branch is not shared.'));
  await api(`/v1/shares/${id}`, { method: 'DELETE' });
  const owned = { ...(cfg()?.owned ?? {}) }; delete owned[rootId]; saveCfg({ owned });
  mutate((st) => { const x = nodeById(st, rootId); if (x) delete x.sharedAs; });
}

/** Snapshot of a shared branch: structure, status, decisions, recent conversations, file names – no private sub-branches. */
function snapshotOf(s: GraphState, rootId: string) {
  const ids = (rootId===NETWORK_ROOT?[rootId]:[rootId, ...descendants(s, rootId)]).filter((id) => !hiddenFor(s, '__partner__', id) && !nodeById(s, id)?.remote);
  const set = new Set(ids);
  const title = (id: string) => (id === OWNER_ID ? OWNER() : id.startsWith('partner:') ? id.slice(8) : nodeById(s, id)?.title ?? id);
  return {
    rootId, owner: OWNER(), at: new Date().toISOString(),
    network: rootId===NETWORK_ROOT?networkSnapshot(s):undefined,
    nodes: ids.map((id) => {
      const n = nodeById(s, id)!;
      const parent = s.edges.find((e) => e.primary && e.to === id)?.from ?? null;
      return {
        id, parent: id === rootId ? null : parent, title: n.title, type: n.type, summary: rootId===NETWORK_ROOT?'Shared contact overview':n.summary, openPoints: rootId===NETWORK_ROOT?[]:n.openPoints,
        todos: rootId!==NETWORK_ROOT&&n.todos ? { pos: n.todos.pos, neg: n.todos.neg } : null, okNext: rootId===NETWORK_ROOT?null:n.okNext?.text ?? null, bot: rootId!==NETWORK_ROOT&&!!n.isBot, busy: rootId!==NETWORK_ROOT&&!!n.isBot&&botBusy(id),
        files: rootId===NETWORK_ROOT?[]:listNodeFiles(id).map((f) => f.path).filter((f) => !/^(CLAUDE|AGENTS)\.md$/.test(f)).slice(0, 40),
        msgs: rootId===NETWORK_ROOT?[]:s.botMessages.filter((m) => m.to === id || m.from === id).slice(-6).map((m) => ({ at: m.at, from: title(m.from), text: m.text.slice(0, 1500) })),
      };
    }),
    decisions: rootId===NETWORK_ROOT?[]:s.decisions.filter((d) => set.has(d.nodeId)).slice(-30).map((d) => ({ nodeId: d.nodeId, date: d.date, kind: d.kind, content: d.content, rationale: d.rationale })),
  };
}
async function pushSnapshot(rootId: string, shareId: string) {
  const s = S(); const n = nodeById(s, rootId);
  if (!n) return;
  await api(`/v1/shares/${shareId}/snapshot`, { method: 'PUT', json: { title: n.title, snapshot: snapshotOf(s, rootId) } });
}

/** A partner changes something in one of our shared branches. Validated against the branch, then run through the
 *  normal dg path so every existing check and the log entry apply. The owner's Mind stays the single source. */
export async function applyPartnerWrite(shareId: string, fromMindId: string, fromName: string, nodeId: string, d: WriteData): Promise<{ ok: boolean; text: string }> {
  const rootId = ownedRoot(shareId);
  if(rootId===NETWORK_ROOT)return {ok:false,text:'Network snapshots are read-only.'};
  if (!rootId) return { ok: false, text: tr('Diesen geteilten Ast gibt es nicht mehr.', 'This shared branch no longer exists.') };
  // Nicht auf die Entscheidung des Hubs verlassen: wir führen die Liste selbst mit und prüfen hier noch einmal.
  if (!isWriter(shareId, fromMindId)) {
    return { ok: false, text: tr('Abgelehnt: kein Schreibrecht für diesen Ast.', 'Rejected: no write permission for this branch.') };
  }
  const s = S();
  const bad = checkPartnerTarget({
    s, rootId, nodeId, cmd: String(d.cmd ?? ''), args: d.args ?? [], expect: d.expect ?? null, at: d.at ?? null,
    hidden: (id) => hiddenFor(s, '__partner__', id),
  });
  if (bad) return { ok: false, text: tr(`Abgelehnt: ${bad}`, `Rejected: ${bad}`) };

  const r = await dgCommand({
    cmd: String(d.cmd), args: d.args ?? [], node: nodeId, actor: rootId, thread: '', depth: 1,
    mandate: OWNER_ID, by: `${fromName} (${tr('geteilter Ast', 'shared branch')})`,
  });
  return { ok: r.code === 200, text: r.text };
}

/** Is this node one a partner of `shareId` may touch at all? Returns the branch root, or an error text. */
function partnerNode(shareId: string, nodeId: string): { rootId: string; s: GraphState } | { error: string } {
  const rootId = ownedRoot(shareId);
  if (!rootId) return { error: tr('Diesen geteilten Ast gibt es nicht mehr.', 'This shared branch no longer exists.') };
  const s = S();
  if (!nodeById(s, nodeId)) return { error: tr(`Den Knoten ${nodeId} gibt es nicht.`, `Node ${nodeId} does not exist.`) };
  if (nodeId !== rootId && !descendants(s, rootId).includes(nodeId)) {
    return { error: tr('Dieser Knoten gehört nicht zum geteilten Ast.', 'This node is not part of the shared branch.') };
  }
  if (hiddenFor(s, '__partner__', nodeId)) return { error: tr('Dieser Knoten ist privat.', 'This node is private.') };
  return { rootId, s };
}

const sha256 = (t: string) => createHash('sha256').update(t).digest('hex');

/** Keep the previous version before a partner overwrites a file – in a hidden folder, so it neither shows up in
 *  the file list nor can be read or written by the partner (dot segments are rejected). Last 5 per file. */
const KEEP_BACKUPS = 5;
function backupBefore(nodeId: string, rel: string, target: string) {
  const dir = nodeFilePath(nodeId, '.vorher')!;
  mkdirSync(dir, { recursive: true });
  const flat = rel.replace(/\//g, '__');
  copyFileSync(target, join(dir, `${flat}.${new Date().toISOString().replace(/[:.]/g, '-')}`));
  try {
    const mine = readdirSync(dir).filter((f) => f.startsWith(flat + '.')).sort();
    for (const f of mine.slice(0, Math.max(0, mine.length - KEEP_BACKUPS))) rmSync(join(dir, f), { force: true });
  } catch { /* Aufräumen ist Kür */ }
}

/** A partner reads one file of a shared branch. Goes through readNodeFile, which already confines the path,
 *  refuses binaries and truncates at 200 KB. CLAUDE.md/AGENTS.md stay out, as in the snapshot. */
export function readPartnerFile(shareId: string, nodeId: string, path: string): { ok: boolean; text: string } {
  if(ownedRoot(shareId)===NETWORK_ROOT)return {ok:false,text:'Network snapshots contain no files.'};
  const g = partnerNode(shareId, nodeId);
  if ('error' in g) return { ok: false, text: g.error };
  const bad = checkReadPath(path);
  if (bad) return { ok: false, text: bad };
  if (!insideNode(nodeId, path)) return { ok: false, text: tr('Der Pfad muss im Ordner des Knotens liegen.', 'The path must lie inside the node folder.') };
  return readNodeFile(nodeId, path);
}

/** Does this path really stay inside the node folder once symlinks are resolved? `nodeFilePath` compares strings;
 *  a symlink a bot left behind would otherwise be a way out of the folder. */
function insideNode(nodeId: string, rel: string): boolean {
  const p = nodeFilePath(nodeId, rel);
  if (!p) return false;
  const root = nodeFilePath(nodeId, 'x')!.slice(0, -1); // Ordner des Knotens mit abschließendem /
  try {
    const realRoot = realpathSync(root);
    const realTarget = existsSync(p) ? realpathSync(p) : realpathSync(dirname(p));
    return realTarget === realRoot || realTarget.startsWith(realRoot + '/');
  } catch { return false; }
}

/** A partner writes a text file into a shared branch. The previous version is kept beside it before overwriting. */
export async function applyPartnerFile(shareId: string, fromMindId: string, fromName: string, nodeId: string, d: WriteData): Promise<{ ok: boolean; text: string }> {
  if(ownedRoot(shareId)===NETWORK_ROOT)return {ok:false,text:'Network snapshots are read-only.'};
  if (!isWriter(shareId, fromMindId)) {
    return { ok: false, text: tr('Abgelehnt: kein Schreibrecht für diesen Ast.', 'Rejected: no write permission for this branch.') };
  }
  const g = partnerNode(shareId, nodeId);
  if ('error' in g) return { ok: false, text: tr(`Abgelehnt: ${g.error}`, `Rejected: ${g.error}`) };

  const rel = String(d.path ?? '');
  const content = String(d.content ?? '');
  const target = nodeFilePath(nodeId, rel);
  if (!target || !insideNode(nodeId, rel)) return { ok: false, text: tr('Abgelehnt: Der Pfad muss im Ordner des Knotens liegen.', 'Rejected: the path must lie inside the node folder.') };

  const currentHash = existsSync(target) ? sha256(readFileSync(target, 'utf8')) : '';
  const bad = checkFileWrite({ path: rel, content, baseHash: String(d.baseHash ?? ''), currentHash });
  if (bad) return { ok: false, text: tr(`Abgelehnt: ${bad}`, `Rejected: ${bad}`) };

  if (existsSync(target)) backupBefore(nodeId, rel, target);
  else mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content, 'utf8');

  const by = `${fromName} (${tr('geteilter Ast', 'shared branch')})`;
  mutate((s) => touch(s, nodeId, 'datei', tr(`${by}: Datei ${rel} geändert.`, `${by}: file ${rel} changed.`), undefined, currentHash ? `sha256:${currentHash}` : undefined));
  return { ok: true, text: tr(`ok: ${rel} gespeichert`, `ok: ${rel} saved`) };
}

/** A partner asks a bot of one of our shared branches. Runs like a connector call: own node folder only, no sending. */
async function answerPartner(shareId: string, nodeId: string, text: string, from: string,partnerPeer:string,partnerAt:string): Promise<string> {
  const rootId = ownedRoot(shareId);
  if(rootId===NETWORK_ROOT)throw new Error('Network snapshots do not grant bot access.');
  if (!rootId) throw new Error('share not found');
  const s = S();
  const inShare = nodeId === rootId || descendants(s, rootId).includes(nodeId);
  if (!inShare || hiddenFor(s, '__partner__', nodeId)) throw new Error(tr('Dieser Knoten gehört nicht zum geteilten Ast.', 'This node is not part of the shared branch.'));
  // nearest bot at or above the node, but inside the shared branch
  let bot: string | null = nodeId;
  while (bot && !nodeById(s, bot)?.isBot) { bot = bot === rootId ? null : s.edges.find((e) => e.primary && e.to === bot)?.from ?? null; }
  if (!bot) throw new Error(tr('In diesem geteilten Ast arbeitet kein Bot.', 'No bot works in this shared branch.'));
  const r = await startRun({ nodeId: bot, text, from: `partner:${from}`, edgeId: null, depth: 1, via: 'bot', about: nodeId !== bot ? nodeId : null, viaConnector: true, partnerShare: rootId,partnerPeer,partnerAt }, true);
  return r.reply ?? r.error ?? '';
}

// ───────── shares: partner side (mirror) ─────────
const mid = (shareId: string, id: string) => `x${shareId.replace(/^sh_/, '').slice(0, 8)}-${id}`;

export async function joinShare(code: string) {
  const c = cfg(); if (!c) throw new Error(tr('Erst einen Hub verbinden (Regeln → Hub).', 'Connect a hub first (Rules → Hub).'));
  const r = await fetch(base(c) + '/v1/join', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(hello(c, { code })), signal: AbortSignal.timeout(15_000) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error ?? `hub ${r.status}`);
  if (!c.enabled) saveCfg({ enabled: true });
  startHub();
  await syncShares();
  return j.share as { id: string; title: string; owner: string };
}

export async function leaveShare(shareId: string) {
  await api(`/v1/shares/${shareId}`, { method: 'DELETE' });
  await syncShares();
}

/** Push the snapshots of our shared branches soon (debounced), e.g. when a bot starts or stops working. */
let nudgeTimer: ReturnType<typeof setTimeout> | null = null;
export function nudgeShares() {
  if (nudgeTimer || !cfg()?.enabled) return;
  nudgeTimer = setTimeout(async () => { nudgeTimer = null; for (const [rootId, id] of Object.entries(cfg()?.owned ?? {})) { try { await pushSnapshot(rootId, id); } catch { /* next round */ } } }, 3000);
}

export async function syncShares() {
  const c = cfg(); if (!c?.enabled) return;
  for (const [rootId, id] of Object.entries(c.owned ?? {})) { try { await pushSnapshot(rootId, id); } catch { /* next round */ } }
  const { shares } = await api('/v1/shares');
  H.shares = shares.map((x: Record<string, unknown>) => ({ ...x, snapshot: undefined }));
  const joined = (shares as { id: string; own: boolean; owner: string; ownerId?:string; ownerOnline: boolean; title: string; canWrite?: boolean; snapshot: ReturnType<typeof snapshotOf> | null }[]).filter((x) => !x.own);
  mutate((s) => {
    // drop mirrors that are gone, then rebuild the current ones
    const keep = new Set(joined.map((x) => x.id));
    const stale = s.nodes.filter((n) => n.remote && !keep.has(n.remote.share)).map((n) => n.id);
    for (const j of joined) if (j.snapshot) stale.push(...s.nodes.filter((n) => n.remote?.share === j.id).map((n) => n.id));
    const gone = new Set(stale);
    s.nodes = s.nodes.filter((n) => !gone.has(n.id));
    s.edges = s.edges.filter((e) => !gone.has(e.from) && !gone.has(e.to));
    for (const j of joined) {
      const snap = j.snapshot; if (!snap) continue;
      if(snap.rootId===NETWORK_ROOT){
        // Ignore legacy full-branch network snapshots. Only opt-in minimal format is accepted.
        const net=snap.network as NetworkSnapshot|undefined;
        if(net?.version!==1||!Array.isArray(net.people)||!Array.isArray(net.edges))continue;
        const peer=j.ownerId??'', anchor=peerAnchor(s,peer);
        const rid=mid(j.id,NETWORK_ROOT);
        const remote=(id:string):Remote=>({share:j.id,origin:j.owner,origId:id,network:true,peerId:peer,bot:false,online:j.ownerOnline,at:snap.at,canWrite:false});
        s.nodes.push({id:rid,title:j.owner+' · Network',type:'Person',summary:'Shared network · read only',openPoints:[],sourceIds:[],createdAt:snap.at,lastWorkedAt:snap.at,connectionCloseness:5,connectionMind:{name:j.owner,peerId:peer},remote:remote(NETWORK_ROOT)});
        s.edges.push({id:OWNER_ID+'>'+rid,from:OWNER_ID,to:rid,primary:true,type:'GETEILT',sourceIds:[]});
        const allowed=new Set(net.people.filter(n=>n&&typeof n.id==='string'&&typeof n.title==='string'&&n.id!=='owner'&&n.id!==NETWORK_ROOT).map(n=>n.id));
        for(const n of net.people){
          if(!allowed.has(n.id))continue;
          const id=mid(j.id,n.id);if(nodeById(s,id))continue;
          const sector=typeof n.sector==='string'?n.sector.slice(0,100):'Weitere / offen',skill=typeof n.skill==='string'?n.skill.slice(0,160):'';
          s.nodes.push({id,title:n.title.slice(0,160),type:'Person',summary:'Shared by '+j.owner,openPoints:[],sourceIds:[],createdAt:snap.at,lastWorkedAt:snap.at,connectionCloseness:5,connectionSector:sector,connectionSkills:skill?[{sector,label:skill,source:'Shared Mind'}]:[],remote:remote(n.id)});
          s.edges.push({id:rid+'>'+id,from:rid,to:id,primary:true,type:'GETEILT',sourceIds:[]});
        }
        const map=(id:string)=>id==='owner'?(anchor?.id??rid):mid(j.id,id);
        for(const e of net.edges){
          if(!e||!NETWORK_RELATIONS.includes(e.type)||e.from===e.to||![e.from,e.to].every(id=>id==='owner'||allowed.has(id)))continue;
          const from=map(e.from),to=map(e.to);if(s.edges.some(x=>!x.primary&&x.from===from&&x.to===to))continue;
          s.edges.push({id:'network:'+j.id+':'+from+'>'+to,from,to,type:e.type,primary:false,sourceIds:[]});
          if(e.from==='owner'||e.to==='owner'){const n=nodeById(s,e.from==='owner'?to:from);if(n)n.connectionVia=anchor?.id??rid;}
        }
        continue;
      }
      for (const sn of snap.nodes) {
        const remote: Remote = { share: j.id, origin: j.owner, origId: sn.id, bot: sn.bot, busy: !!(sn as { busy?: boolean }).busy, online: j.ownerOnline, at: snap.at, files: sn.files, msgs: sn.msgs, canWrite: !!j.canWrite };
        s.nodes.push({
          id: mid(j.id, sn.id), title: sn.parent ? sn.title : tr(`${sn.title} (von ${j.owner})`, `${sn.title} (from ${j.owner})`), type: sn.type, summary: sn.summary,
          openPoints: sn.openPoints ?? [], sourceIds: [], lastWorkedAt: snap.at, createdAt: snap.at,
          ...(sn.todos ? { todos: { ...sn.todos, at: snap.at, by: j.owner } } : {}),
          ...(sn.okNext ? { okNext: { text: sn.okNext, at: snap.at, by: j.owner } } : {}),
          remote,
        });
        const parent = sn.parent ? mid(j.id, sn.parent) : OWNER_ID;
        s.edges.push({ id: `${parent}>${mid(j.id, sn.id)}`, from: parent, to: mid(j.id, sn.id), type: 'GETEILT', sourceIds: [], primary: true });
      }
    }
  });
}

/** Ask the bot of a mirrored node (partner side). The question is stored at the hub until the other Mind picks it up;
 *  resolves with the answer, or after 30 min with null (the answer is then recorded whenever it arrives). */
export async function askRemote(nodeId: string, text: string, onWait: () => void = () => {}, onTime:(at:string)=>void=()=>{}): Promise<string | null> {
  const s = S(); const n = nodeById(s, nodeId);
  if (!n?.remote) throw new Error('not a mirrored node');
  const ref = `r${randomBytes(8).toString('hex')}`;
  const got = new Promise<string>((res) => pendingAsks.set(ref, (text,at)=>{onTime(at);res(text)}));
  const r = await api('/v1/mail', { json: { kind: 'ask', share: n.remote.share, nodeId: n.remote.origId, text, ref } });
  if (!r.online) onWait();
  const late = new Promise<null>((res) => setTimeout(() => { pendingAsks.delete(ref); res(null); }, 30 * 60_000));
  return Promise.race([got, late]);
}

/** Change something in a branch another Mind shares with us. The change is queued at the hub and applied there;
 *  the answer (accepted or rejected, with the reason) comes back as mail and is recorded at the mirrored node. */
export async function writeRemote(nodeId: string, cmd: string, args: string[], expect: string | null = null): Promise<{ queued: boolean; online: boolean; error?: string }> {
  const s = S(); const n = nodeById(s, nodeId);
  if (!n?.remote) throw new Error(tr('Das ist kein gespiegelter Knoten.', 'That is not a mirrored node.'));
  if (!n.remote.canWrite) throw new Error(tr('In diesem geteilten Ast darfst du nur lesen.', 'You may only read in this shared branch.'));
  try {
    const r = await api('/v1/mail', { json: { kind: 'write', share: n.remote.share, nodeId: n.remote.origId, data: { cmd, args, expect, at: n.remote.at } } });
    return { queued: true, online: !!r.online };
  } catch (e) {
    return { queued: false, online: false, error: String((e as Error).message ?? e) };
  }
}

/** Fetch a file from a mirrored node on demand – the hub asks the owner's Mind directly, nothing is cached there. */
export async function fetchRemoteFile(nodeId: string, path: string): Promise<{ ok: boolean; text: string }> {
  const s = S(); const n = nodeById(s, nodeId);
  if (!n?.remote) throw new Error(tr('Das ist kein gespiegelter Knoten.', 'That is not a mirrored node.'));
  try {
    const r = await api(`/v1/shares/${n.remote.share}/file`, { json: { nodeId: n.remote.origId, path }, timeoutMs: 35_000 });
    return { ok: !!r.ok, text: String(r.text ?? '') };
  } catch (e) {
    return { ok: false, text: String((e as Error).message ?? e) };
  }
}

/** Write a text file into a branch another Mind shares with us. Queued like a change. */
export async function writeRemoteFile(nodeId: string, path: string, content: string, baseHash: string): Promise<{ queued: boolean; online: boolean; error?: string }> {
  const s = S(); const n = nodeById(s, nodeId);
  if (!n?.remote) throw new Error(tr('Das ist kein gespiegelter Knoten.', 'That is not a mirrored node.'));
  if (!n.remote.canWrite) throw new Error(tr('In diesem geteilten Ast darfst du nur lesen.', 'You may only read in this shared branch.'));
  const bad = checkFilePath(path);
  if (bad) return { queued: false, online: false, error: bad };
  try {
    const r = await api('/v1/mail', { json: { kind: 'filewrite', share: n.remote.share, nodeId: n.remote.origId, data: { path, content, baseHash } } });
    return { queued: true, online: !!r.online };
  } catch (e) {
    return { queued: false, online: false, error: String((e as Error).message ?? e) };
  }
}

// ───────── connections ─────────
export async function connectLink() {
  const r = await api('/v1/connect-invite', { json: {} });
  return { link: `${base(cfg()!)}#${r.code}`, expires: r.expires as string };
}
export async function contacts(): Promise<{ id: string; name: string; online: boolean }[]> {
  return (await api('/v1/contacts')).contacts;
}
export async function removeContact(id: string) { await api(`/v1/contacts/${id}`, { method: 'DELETE' }); await syncShares(); }

/** Accept a link from another Mind: a connection link (…#C…) or a share invitation (…#CODE). */
export async function acceptLink(input: string) {
  const [u, code] = input.includes('#') ? input.trim().split('#') : ['', input.trim()];
  if (!code) throw new Error(tr('Link fehlt.', 'Link missing.'));
  if (u && hubStatus().url !== u.replace(/\/+$/, '')) await setHub(u, '', false);
  if (!code.startsWith('C')) return { share: await joinShare(code) };
  const c = cfg(); if (!c) throw new Error(tr('Kein Hub.', 'No hub.'));
  const r = await fetch(base(c) + '/v1/connect', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(hello(c, { code })), signal: AbortSignal.timeout(15_000) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error ?? `hub ${r.status}`);
  if (!c.enabled) saveCfg({ enabled: true });
  startHub(); await syncShares();
  return { peer: j.peer as { id: string; name: string } };
}

/** Share a branch with connections (replaces the member list). `writers` is the subset that may also change things. */
export async function shareWith(rootId: string, mindIds: string[], writers: string[] = []) {
  let id = cfg()?.owned?.[rootId];
  if (!id && mindIds.length) id = (await shareBranch(rootId)).shareId;
  if (!id) return;
  const { shares } = await api('/v1/shares');
  const entry = shares.find((x: { id: string }) => x.id === id);
  const cur: string[] = entry?.memberIds ?? [];
  for (const m of mindIds) if (!cur.includes(m)) await api(`/v1/shares/${id}/members`, { json: { mindId: m } });
  for (const m of cur) if (!mindIds.includes(m)) await api(`/v1/shares/${id}/members/${m}`, { method: 'DELETE' });
  // Schreibrecht erst nach der Mitgliedschaft setzen – der Hub nimmt es nur für Mitglieder an.
  const want = rootId===NETWORK_ROOT?[]:writers.filter((w) => mindIds.includes(w));
  const curW: string[] = entry?.writers ?? [];
  for (const m of want) if (!curW.includes(m)) await api(`/v1/shares/${id}/writers`, { json: { mindId: m } });
  for (const m of curW) if (!want.includes(m)) await api(`/v1/shares/${id}/writers/${m}`, { method: 'DELETE' });
  if (!mindIds.length) await unshareBranch(rootId);
  await syncShares();
}

export const isMirror = (s: GraphState, id: string) => !!nodeById(s, id)?.remote;
export const mirrorChildren = (s: GraphState, id: string) => children(s, id).filter((c) => !!nodeById(s, c)?.remote);

/** Change recipients before publishing any newly selected contact data. */
export async function configureNetworkShare(mindIds:string[],personIds:string[]){
 const available=new Set((await contacts()).map(x=>x.id));
 if(mindIds.some(id=>!available.has(id)))throw new Error('Unknown Mind recipient');
 const allowed=new Set(personIds);
 mutate(s=>{ensureNetwork(s);for(const n of localPeople(s))n.connectionShare=false;});
 const old=cfg()?.owned?.[NETWORK_ROOT];
 if(old)await pushSnapshot(NETWORK_ROOT,old);
 await shareWith(NETWORK_ROOT,[...new Set(mindIds)],[]);
 if(mindIds.length){
  mutate(s=>{for(const n of localPeople(s))n.connectionShare=allowed.has(n.id);});
  const id=cfg()?.owned?.[NETWORK_ROOT];if(id)await pushSnapshot(NETWORK_ROOT,id);
 }
 await syncShares();
 return {ok:true,recipients:mindIds.length,contacts:networkSnapshot(S()).people.length};
}
