import { bureaucracyReport, candidates, tournament } from './governance.ts';
import { currentProjectPlan, startGoalReviews } from './goal-reviews.ts';
import { assignProject } from './projects.ts';
import { researchArenaStatus, researchArenaStart, researchArenaStop } from './research-arena.ts';
import {emailPreview} from './email-preview.ts';
import {subscribeMessageEvents,pushMessageEvents} from './message-events.ts';
import { emailAuthorized,emailIngest,emailStatus } from './email-unread.ts';
import { playlistApi } from './playlist-api.ts';
import {requestPreview,nextPreview,finishPreview,pollPreview} from './whatsapp-preview.ts';
import { waAuthorized, waIngest, waStatus } from './whatsapp-unread.ts';
import {readerMode, setReaderMode} from './page-reader.ts';
import { usageLast24Hours, usageReport } from './daylog.ts';
import { runCtx } from './usage-meter.ts';
import { reconcileDay, recordBilling, listBilling } from './billing.ts';
import {extractContactNote} from '../core/connection-ai.ts';
// Mind server: local API and connector. Used by the Vite dev server (vite.config.ts) and the standalone server (standalone.ts).
import { OWNER_ID, OWNER_ALIASES, tr } from '../core/i18n.ts';
import { migrateOwner, normalize } from '../core/io.ts';
import { join } from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { readFileSync, existsSync, statSync, renameSync, realpathSync } from 'node:fs';
import { readState, writeState, storeSourceFile, safeDataPath, writeTask, listReports, DATA_DIR, APP_DIR } from './store.ts';
/** version.json at the package root: read once at start, so /api/health names the build that is really running */
const VERSION = JSON.parse(readFileSync(join(APP_DIR, 'version.json'), 'utf8')) as { build: string; edition: string };
import { cleanupUndoStatus, restoreCleanup } from './cleanup-recovery.ts';
import { readPreview, startPreview, applyPreview, startNightly, cleanupRunning } from './cleanup.ts';
import { normalize as normalizeState } from '../core/io.ts';
import { starterState as starterOf } from '../core/seed.ts';
import { ownerWebLink, configureNetworkShare, startHub, hubStatus, setHub, contacts, syncShares, writeRemote, writeRemoteFile, fetchRemoteFile } from './hub.ts';
import { NODES_DIR, startRun, dgCommand, runs, setApiBase, ensureBin, ensureTestBot, restoreInbox, chatPending, cancelRun, newSection, updateBot, discardPending, listNodeFiles, readNodeFile, nodeFilePath, nodeDir, mutate, okCascade, blockerSweep, fillOk, pingStart, pingBack, pingStop, pingStatus, legatioStart, legatioResults, queued, autoStatus, setAuto, autoActive } from './bots.ts';
import { spawn, execFileSync } from 'node:child_process';
import { recordSegment, type Segment } from './audienz.ts';
import { synth, synthMac, publicTts, saveTts, readTts } from './tts.ts';
import { publicClaude, saveClaude, streamChat, transcribe, uiResult } from './claude-chat.ts';
import { isResearchNode, askWhy, researchStatus } from './research.ts';
import { handleMcp, connectorToken, rotateToken, tunnelStatus, setConnector, startTunnel, restartTunnel, setFixedTunnel } from './mcp.ts';

let serverPort = 5180;
const LOCAL_HOSTS = /^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/;

/** Reads the state so the current language is set (normalize does that), then picks the text. */
function t(de: string, en: string): string {
  try { const s = readState(); if (s) normalize(s); } catch { /* keep the current language */ }
  return tr(de, en);
}

function body(req: IncomingMessage): Promise<Buffer> {
  return new Promise((res, rej) => {
    const chunks: Buffer[] = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => res(Buffer.concat(chunks)));
    req.on('error', rej);
  });
}

function send(res: ServerResponse, code: number, data: unknown, type = 'application/json') {
  res.statusCode = code;
  res.setHeader('Content-Type', type);
  res.end(type === 'application/json' ? JSON.stringify(data) : (data as string | Buffer));
}


export const handler = async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
  const url = new URL(req.url ?? '/', 'http://local');
  // From outside (tunnel) only the connector with its secret key is reachable.
  const external = !LOCAL_HOSTS.test(String(req.headers.host ?? '')) || !!req.headers['cf-ray'];
  const mcpPath = `/mcp/${connectorToken()}`;
  if (external) console.log(`[connector] ${new Date().toISOString().slice(11, 19)} ${req.method} ${url.pathname === mcpPath ? 'mcp' : url.pathname.slice(0, 40)} ${url.pathname === mcpPath ? 'ok' : t('403 (falscher Pfad/Schlüssel)', '403 (wrong path/key)')}`);
  if (external && url.pathname !== mcpPath) return send(res, 403, { error: t('nicht erlaubt', 'not allowed') });
  if (url.pathname === mcpPath) {
    if (req.method === 'GET') { res.statusCode = 405; res.setHeader('Allow', 'POST'); return res.end(); }
    if (req.method === 'DELETE') { res.statusCode = 200; return res.end(); }
    if (req.method !== 'POST') { res.statusCode = 405; return res.end(); }
    let msg: unknown;
    try { msg = JSON.parse((await body(req)).toString('utf8')); } catch { return send(res, 400, { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }); }
    const out = await handleMcp(msg);
    if (!out) { res.statusCode = 202; return res.end(); }
    return send(res, 200, out);
  }
  if (!url.pathname.startsWith('/api/')) return next();
  try {
    if(url.pathname==='/api/direct'){
      res.setHeader('Cache-Control','no-store');
      if((req.headers.origin&&req.headers.origin!=='http://'+req.headers.host)||
         (req.headers['sec-fetch-site']&&req.headers['sec-fetch-site']!=='same-origin'))return send(res,403,{});
      const dm=await import('./hub.ts');
      if(req.method==='GET')return send(res,200,dm.directList());
      if(req.method!=='POST'||req.headers.origin!=='http://'+req.headers.host)return send(res,403,{});
      const b=JSON.parse((await body(req)).toString());
      return send(res,200,await dm.directSend(b.peer,b.text));
    }
    if (url.pathname === '/api/playlist' || url.pathname === '/api/playlist/media') return playlistApi(req,res,url,nodeDir('playlist'));
    if(url.pathname==='/api/contact-note/analyze'&&req.method==='POST'){
      const input=JSON.parse((await body(req)).toString('utf8'));
      if(typeof input?.subject!=='string'||typeof input?.note!=='string'||input.subject.length>160||input.note.length>6000||!input.note.trim())return send(res,400,{error:'Invalid note'});
      try{return send(res,200,await extractContactNote(input.subject,input.note));}
      catch{return send(res,503,{error:'Local AI unavailable or invalid response; original note remains saved.'});}
    }
    if (url.pathname === '/api/skill-spectrum' && req.method === 'POST') {
      const raw=JSON.parse((await body(req)).toString('utf8'));
      if(!Array.isArray(raw)||raw.length>300||raw.some(x=>!x||typeof x.sector!=='string'||typeof x.label!=='string'||x.sector.length>100||x.label.length>160))return send(res,400,{error:'Invalid skills'});
      const output=await new Promise<string>((resolve,reject)=>{
        const child=spawn('/usr/bin/swift',[join(APP_DIR,'scripts','skill-spectrum.swift')],{stdio:['pipe','pipe','pipe']});
        let out='',err='';const timer=setTimeout(()=>{child.kill();reject(new Error('Embedding timeout'))},15000);
        child.stdout.on('data',c=>out+=c);child.stderr.on('data',c=>err+=c);
        child.on('error',e=>{clearTimeout(timer);reject(e)});child.on('close',code=>{clearTimeout(timer);code===0?resolve(out):reject(new Error(err.slice(0,500)))});
        child.stdin.end(JSON.stringify(raw));
      });
      return send(res,200,JSON.parse(output));
    }
    if (url.pathname === '/api/hub/owner-web' && req.method==='POST') {
      if (req.headers.origin !== 'http://'+req.headers.host) return send(res,403,{ok:false});
      res.setHeader('Cache-Control','no-store');
      return send(res,200,{url:await ownerWebLink()});
    }
    if(url.pathname.startsWith('/api/whatsapp/preview/')){
      res.setHeader('Cache-Control','no-store');
      if(req.method!=='POST')return send(res,405,{error:'method'});
      const action=url.pathname.split('/').pop();
      if(action==='next'||action==='finish'){
        if(!waAuthorized(req.headers.authorization))return send(res,403,{error:'unauthorized'});
        if(action==='next')return send(res,200,{task:nextPreview()});
        if(Number(req.headers['content-length']??0)>1800000)return send(res,413,{error:'too large'});
        const raw=await body(req);if(raw.length>1800000)return send(res,413,{error:'too large'});
        const b=JSON.parse(raw.toString('utf8'));return send(res,200,{ok:finishPreview(b.ticket,b.result)});
      }
      if(req.headers.origin!=='http://'+req.headers.host || (req.headers['sec-fetch-site']&&req.headers['sec-fetch-site']!=='same-origin'))return send(res,403,{error:'same origin required'});
      const raw=await body(req);if(raw.length>4096)return send(res,413,{error:'too large'});
      const b=JSON.parse(raw.toString('utf8'));
      if(action==='request'){const t=requestPreview(b.id,readState()?.nodes??[]);return send(res,t?200:409,t??{error:'Kontakt nicht eindeutig oder Vorschau bereits aktiv'});}
      if(action==='poll')return send(res,200,pollPreview(String(b.ticket??'')));
      return send(res,404,{error:'unknown'});
    }
    if(url.pathname==='/api/messages/events'){
      if(req.method!=='GET'||(req.headers.origin&&req.headers.origin!=='http://'+req.headers.host)||(req.headers['sec-fetch-site']&&req.headers['sec-fetch-site']!=='same-origin'&&req.headers['sec-fetch-site']!=='none'))return send(res,403,{error:'local only'});
      return subscribeMessageEvents(res);
    }
    if(url.pathname==='/api/email/preview'){
      res.setHeader('Cache-Control','no-store');
      if(req.method!=='POST'||req.headers.origin!=='http://'+req.headers.host||(req.headers['sec-fetch-site']&&req.headers['sec-fetch-site']!=='same-origin'))return send(res,403,{error:'same origin required'});
      if(Number(req.headers['content-length']??0)>4096)return send(res,413,{error:'too large'});
      const raw=await body(req);if(raw.length>4096)return send(res,413,{error:'too large'});
      const b=JSON.parse(raw.toString('utf8'));
      return send(res,200,await emailPreview(b.action,b.id,b.ticket));
    }
    if(url.pathname==='/api/email/unread'){
      res.setHeader('Cache-Control','no-store');
      if(req.method==='GET'){
        if(req.headers.origin&&req.headers.origin!=='http://'+req.headers.host)return send(res,403,{error:'local only'});
        return send(res,200,emailStatus());
      }
      if(req.method!=='POST')return send(res,405,{error:'method'});
      if(!emailAuthorized(req.headers.authorization))return send(res,403,{error:'unauthorized'});
      if(Number(req.headers['content-length']??0)>64000)return send(res,413,{error:'too large'});
      const raw=await body(req);if(raw.length>64000)return send(res,413,{error:'too large'});
      let data:unknown;try{data=JSON.parse(raw.toString('utf8'));}catch{return send(res,400,{error:'invalid JSON'});}
      const result=emailIngest(data,readState()?.nodes??[]);if(result)pushMessageEvents();return send(res,result?200:400,result??{error:'invalid snapshot'});
    }
    if (url.pathname === '/api/whatsapp/unread') {
      res.setHeader('Cache-Control','no-store');
      if(req.method==='GET'){
        if(req.headers.origin && req.headers.origin !== 'http://'+req.headers.host) return send(res,403,{error:'local only'});
        return send(res,200,waStatus());
      }
      if(req.method==='POST'){
        if(!waAuthorized(req.headers.authorization))return send(res,403,{error:'unauthorized'});
        if(Number(req.headers['content-length']??0)>64000)return send(res,413,{error:'too large'});
        const raw=await body(req);if(raw.length>64000)return send(res,413,{error:'too large'});
        const result=waIngest(JSON.parse(raw.toString('utf8')),readState()?.nodes??[]);if(result)pushMessageEvents();
        return send(res,result?200:400,result??{error:'invalid snapshot'});
      }
      return send(res,405,{error:'method'});
    }
    if (url.pathname === '/api/health') return send(res, 200, { ok: true, ...VERSION, dataDir: DATA_DIR });
    if (url.pathname === '/api/legatio/reader-mode') {
      if (req.method === 'GET') return send(res, 200, {mode:readerMode()});
      if (req.method === 'PUT') {
        const b = JSON.parse((await body(req)).toString('utf8'));
        if (b.mode !== 'day' && b.mode !== 'night') return send(res,400,{error:'Ungültiger Lesemodus'});
        return send(res,200,setReaderMode(b.mode));
      }
    }
    if (url.pathname === '/api/governance/research-arena' && req.method === 'GET') return send(res,200,researchArenaStatus());
    if (url.pathname === '/api/governance/research-arena' && req.method === 'POST') {
      if(req.headers.origin !== 'http://'+req.headers.host) return send(res,403,{ok:false,error:'Local browser only'});
      const b=JSON.parse((await body(req)).toString('utf8'));
      const r=b.action==='start'?researchArenaStart(b.confirmedBudgetUsd):b.action==='stop'?researchArenaStop():{ok:false,error:'Unknown action'};
      return send(res,r.ok?200:409,r);
    }
    if (url.pathname === '/api/governance/bureaucracy' && req.method === 'GET') return send(res,200,bureaucracyReport(normalize(readState()??starterOf()),Number(url.searchParams.get('days'))||7));
    if (url.pathname === '/api/governance/tournament' && req.method === 'GET') return send(res,200,{...tournament,candidates});
    if (url.pathname === '/api/takt/faellig' && req.method === 'GET') { const { faelligFeed } = await import('./takt.ts'); return send(res, 200, faelligFeed(normalize(readState() ?? starterOf()), new Date().toISOString().slice(0, 10))); }
    if (url.pathname === '/api/usage/24h' && req.method === 'GET') return send(res, 200, usageLast24Hours());
    if (url.pathname === '/api/usage' && req.method === 'GET') {
      const to = Date.parse(url.searchParams.get('to') ?? '') || Date.now() + 1;
      const from = Date.parse(url.searchParams.get('from') ?? '') || to - 7 * 86400_000;
      const by = (['bot', 'model', 'run', 'round', 'billing', 'runtime'] as const).find((x) => x === url.searchParams.get('by')) ?? 'model';
      return send(res, 200, usageReport({ from, to, by }));
    }
    if (url.pathname === '/api/usage/reconcile' && req.method === 'GET') {
      try { return send(res, 200, await reconcileDay(url.searchParams.get('day') ?? new Date(Date.now() - 86400_000).toISOString().slice(0, 10))); }
      catch (e) { return send(res, 400, { error: (e as Error).message }); }
    }
    if (url.pathname === '/api/usage/billing' && req.method === 'GET') return send(res, 200, listBilling());
    if (url.pathname === '/api/usage/billing' && req.method === 'POST') {
      try { const b = JSON.parse((await body(req)).toString('utf8')); return send(res, 200, recordBilling({ provider: b.provider === 'openai' ? 'openai' : 'anthropic', day: String(b.day ?? ''), amountUsd: Number(b.amountUsd), source: 'manuell', note: b.note ? String(b.note).slice(0, 200) : undefined })); }
      catch (e) { return send(res, 400, { error: (e as Error).message }); }
    }
    if (url.pathname === '/api/state' && req.method === 'GET') {
      const st = readState();
      return st ? send(res, 200, st) : send(res, 404, { error: t('kein Stand', 'no state') });
    }
    if (url.pathname === '/api/state' && req.method === 'PUT') {
      const st = JSON.parse((await body(req)).toString('utf8'));
      const base = url.searchParams.get('force') === '1' ? null : (st.revision ?? 0);
      const r = writeState(st, base);
      return r.ok ? send(res, 200, r) : send(res, 409, r);
    }
    if (url.pathname === '/api/files' && req.method === 'POST') {
      const name = url.searchParams.get('name') ?? 'file';
      return send(res, 200, storeSourceFile(name, await body(req)));
    }
    if (url.pathname === '/api/file' && req.method === 'GET') {
      const abs = safeDataPath(url.searchParams.get('path') ?? '');
      if (!abs || !existsSync(abs)) return send(res, 404, { error: t('nicht gefunden', 'not found') });
      const type = abs.endsWith('.json') ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8';
      res.statusCode = 200; res.setHeader('Content-Type', type); return res.end(readFileSync(abs));
    }
    if (url.pathname.startsWith('/api/agent/tasks/') && req.method === 'POST') {
      const id = url.pathname.split('/').pop()!;
      const { markdown, task } = JSON.parse((await body(req)).toString('utf8'));
      return send(res, 200, { path: writeTask(id, markdown, task) });
    }
    if (url.pathname === '/api/agent/reports' && req.method === 'GET') return send(res, 200, listReports());
    if (url.pathname === '/api/rev') return send(res, 200, { revision: readState()?.revision ?? 0 });
    if (url.pathname === '/api/goals/assign' && req.method === 'POST') {
      if (req.headers.origin !== 'http://' + req.headers.host) return send(res, 403, { error: 'Local origin required' });
      try {
        const input = JSON.parse((await body(req)).toString('utf8'));
        const job = assignProject(input, currentProjectPlan);
        job.finished.catch(error => console.error('Project report failed', error));
        return send(res, 202, { taskId: job.taskId });
      } catch (error) {
        return send(res, 409, { error: (error as Error).message });
      }
    }
    if (url.pathname === '/api/bot/run' && req.method === 'POST') {
      const b = JSON.parse((await body(req)).toString('utf8'));
      const r = await startRun({ nodeId: b.nodeId, text: b.text, from: OWNER_ID, threadId: b.threadId ?? null, edgeId: b.edgeId ?? null, depth: 0, via: b.via ?? 'text', about: b.about ?? null, brief: !!b.brief }, !!b.wait);
      return send(res, 200, r);
    }
    if (url.pathname === '/api/cleanup' && req.method === 'GET') return send(res, 200, { undo: cleanupUndoStatus(), preview: readPreview(), running: cleanupRunning(), nightly: !!normalizeState(readState() ?? starterOf()).cleanupNightly });
    if (url.pathname === '/api/cleanup/undo' && req.method === 'POST') {
      if (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) return send(res,403,{ok:false});
      const result = restoreCleanup(JSON.parse((await body(req)).toString('utf8')).checkpointId);
      return send(res, result.ok ? 200 : 409, result);
    }
    if (url.pathname === '/api/cleanup/start' && req.method === 'POST') return send(res, 200, { preview: startPreview() });
    if (url.pathname === '/api/cleanup/apply' && req.method === 'POST') { const b = JSON.parse((await body(req)).toString('utf8')); return send(res, 200, applyPreview(Array.isArray(b.ids) ? b.ids : [])); }
    if(url.pathname==='/api/network-share'&&req.method==='POST'){
      const b=JSON.parse((await body(req)).toString('utf8'));
      if(!Array.isArray(b.mindIds)||!Array.isArray(b.personIds)||b.mindIds.length>100||b.personIds.length>10000||[...b.mindIds,...b.personIds].some(x=>typeof x!=='string'))return send(res,400,{error:'Invalid selection'});
      try{return send(res,200,await configureNetworkShare(b.mindIds,b.personIds));}catch(e){return send(res,400,{error:(e as Error).message});}
    }
    if (url.pathname === '/api/hub' && req.method === 'GET') return send(res, 200, hubStatus());
    if (url.pathname === '/api/hub/contacts' && req.method === 'GET') {
      try { return send(res, 200, { contacts: await contacts(), shares: hubStatus().shares }); } catch (e) { return send(res, 200, { contacts: [], shares: [], error: (e as Error).message }); }
    }
    if (url.pathname === '/api/hub/sync' && req.method === 'POST') { try { await syncShares(); } catch { /* offline */ } return send(res, 200, { ok: true }); }
    // Änderungen an einem gespiegelten Ast: gehen als haltbare Post an das Mind des Eigentümers.
    if (url.pathname === '/api/hub/write' && req.method === 'POST') {
      const b = JSON.parse((await body(req)).toString('utf8'));
      try { return send(res, 200, await writeRemote(String(b.nodeId ?? ''), String(b.cmd ?? ''), Array.isArray(b.args) ? b.args.map(String) : [], b.expect ?? null)); }
      catch (e) { return send(res, 400, { error: (e as Error).message }); }
    }
    if (url.pathname === '/api/hub/file' && req.method === 'GET') {
      try { return send(res, 200, await fetchRemoteFile(url.searchParams.get('id') ?? '', url.searchParams.get('path') ?? '')); }
      catch (e) { return send(res, 400, { error: (e as Error).message }); }
    }
    if (url.pathname === '/api/hub/file' && req.method === 'PUT') {
      const b = JSON.parse((await body(req)).toString('utf8'));
      try { return send(res, 200, await writeRemoteFile(String(b.nodeId ?? ''), String(b.path ?? ''), String(b.content ?? ''), String(b.baseHash ?? ''))); }
      catch (e) { return send(res, 400, { error: (e as Error).message }); }
    }
    if (url.pathname === '/api/hub' && req.method === 'PUT') {
      const b = JSON.parse((await body(req)).toString('utf8'));
      try { return send(res, 200, await setHub(String(b.url ?? ''), String(b.key ?? ''), b.enabled !== false)); } catch (e) { return send(res, 400, { error: (e as Error).message }); }
    }
    if (url.pathname === '/api/connector' && req.method === 'GET') return send(res, 200, tunnelStatus());
    if (url.pathname === '/api/connector' && req.method === 'PUT') { const b = JSON.parse((await body(req)).toString('utf8')); if (b.rotate) rotateToken(); if (b.restart) return send(res, 200, restartTunnel()); if (b.cfToken !== undefined) return send(res, 200, setFixedTunnel(String(b.cfToken ?? ''), String(b.cfHost ?? ''))); return send(res, 200, b.enabled === undefined ? tunnelStatus() : setConnector(!!b.enabled, serverPort)); }
    if (url.pathname === '/api/claude/settings' && req.method === 'GET') return send(res, 200, publicClaude());
    if (url.pathname === '/api/claude/settings' && req.method === 'PUT') return send(res, 200, saveClaude(JSON.parse((await body(req)).toString('utf8'))));
    if (url.pathname === '/api/claude/ui-result' && req.method === 'POST') { const b = JSON.parse((await body(req)).toString('utf8')); return send(res, 200, uiResult(String(b.id ?? ''), String(b.result ?? ''), b.image ? String(b.image) : undefined)); }
    if (url.pathname === '/api/claude/chat' && req.method === 'POST') return streamChat(res, JSON.parse((await body(req)).toString('utf8')));
    if (url.pathname === '/api/stt' && req.method === 'POST') {
      try { const r = await transcribe(await body(req), String(req.headers['content-type'] ?? 'audio/webm')); return send(res, 'error' in r ? 502 : 200, r); }
      catch (e) { return send(res, 502, { error: (e as Error).message }); }
    }
    if (url.pathname === '/api/tts/settings' && req.method === 'GET') return send(res, 200, await publicTts());
    if (url.pathname === '/api/tts/settings' && req.method === 'PUT') return send(res, 200, await saveTts(JSON.parse((await body(req)).toString('utf8'))));
    if (url.pathname === '/api/tts' && req.method === 'POST') {
      const { text, fast, nodeId, voice, provider } = JSON.parse((await body(req)).toString('utf8'));
      t('', ''); // sets the language for the voice instruction
      // `voice` previews a voice before it is saved; otherwise the speaking bot's own voice, if it has one.
      if (provider === 'system') {
        try {
          const wav = await synthMac(String(text ?? ''));
          res.statusCode = 200; res.setHeader('Content-Type', 'audio/wav'); return res.end(wav);
        } catch { return send(res, 502, {error:'Mac-Stimme konnte nicht erzeugt werden.'}); }
      }
      const selectedVoice = typeof voice === 'string' && voice ? voice : undefined;
      const botVoice = readTts().botVoices?.[String(nodeId ?? '')];
      const override = provider === 'openai' || provider === 'elevenlabs' ? {provider, voice:selectedVoice} : undefined;
      const r = await synth(String(text ?? ''), !!fast, override ? botVoice : selectedVoice ?? botVoice, override);
      if (!r) return send(res, 204, '', 'text/plain');
      if ('error' in r) return send(res, 502, r);
      res.statusCode = 200; res.setHeader('Content-Type', 'audio/mpeg'); return res.end(r.mp3);
    }
    if (url.pathname === '/api/research') {
      const s = normalizeState(readState() ?? starterOf()); const id = url.searchParams.get('id') ?? '';
      return send(res, 200, { ...researchStatus(), inScope: id ? isResearchNode(s, id) : null });
    }
    if (url.pathname === '/api/why') {
      const s = normalizeState(readState() ?? starterOf()); const id = url.searchParams.get('id') ?? ''; const q = (url.searchParams.get('q') ?? '').trim();
      if (!q) return send(res, 400, { error: t('Frage fehlt', 'question missing') });
      if (!researchStatus().enabled) return send(res, 400, { error: t('ZEP_API_KEY fehlt beim Mind-Server.', 'ZEP_API_KEY missing on the Mind server.') });
      try { return send(res, 200, { hits: await askWhy(s, id, q) }); } catch (e) { return send(res, 502, { error: String((e as Error).message) }); }
    }
    if (url.pathname === '/api/node-files') return send(res, 200, listNodeFiles(url.searchParams.get('id') ?? ''));
    if (url.pathname === '/api/node-raw') {
      // Serve a file raw (PDF/image/HTML) – for viewing and downloading in the node window.
      const nid = url.searchParams.get('id') ?? '', rel = url.searchParams.get('path') ?? '';
      const fp = /(^|\/)\./.test(rel) ? null : nodeFilePath(nid, rel);
      if (!fp || !existsSync(fp) || statSync(fp).isDirectory()) return send(res, 404, { error: t('Datei nicht gefunden', 'File not found') });
      // a link inside the node folder must not lead out of it
      { const real = realpathSync(fp), base = realpathSync(nodeDir(nid)); if (!real.startsWith(base + '/')) return send(res, 404, { error: t('Datei nicht gefunden', 'File not found') }); }
      const ext = (fp.split('.').pop() ?? '').toLowerCase();
      const types: Record<string, string> = { pdf: 'application/pdf', html: 'text/html; charset=utf-8', htm: 'text/html; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', md: 'text/plain; charset=utf-8', txt: 'text/plain; charset=utf-8', csv: 'text/csv; charset=utf-8', json: 'application/json' };
      const name = fp.split('/').pop()!;
      res.writeHead(200, { 'content-type': types[ext] ?? 'application/octet-stream', 'content-disposition': `${url.searchParams.get('dl') ? 'attachment' : 'inline'}; filename*=UTF-8''${encodeURIComponent(name)}`, 'cache-control': 'no-store' });
      return res.end(readFileSync(fp));
    }
    if (url.pathname === '/api/audienz' && req.method === 'POST') {
      // the audience leaves a planet (or the Optio): protocol for the antechamber, a quiet note at the node, no run
      const b = JSON.parse((await body(req)).toString('utf8')) as { segment?: Partial<Segment>; first?: boolean };
      const g = b.segment ?? {}, st = normalizeState(readState() ?? starterOf()), has = (id: unknown) => typeof id === 'string' && st.nodes.some((n) => n.id === id);
      if ((g.nodeId !== null && !has(g.nodeId)) || !has(g.bot) || typeof g.since !== 'string' || isNaN(Date.parse(g.since)) || !['weiter', 'zurück', 'ende'].includes(String(g.how))) return send(res, 400, { error: t('Abschnitt unvollständig', 'segment incomplete') });
      const seg: Segment = { nodeId: g.nodeId ?? null, bot: g.bot as string, matter: typeof g.matter === 'string' ? g.matter.slice(0, 1200) : undefined, since: new Date(g.since).toISOString(), until: new Date().toISOString(), how: g.how as Segment['how'] };
      const r = mutate((s) => recordSegment(s, seg, NODES_DIR, { first: !!b.first }));
      return send(res, 200, { ok: true, file: r.file ? r.file.slice(DATA_DIR.length + 1) : null, answers: r.answers });
    }
    if (url.pathname === '/api/node-file') { const r = readNodeFile(url.searchParams.get('id') ?? '', url.searchParams.get('path') ?? ''); return r.ok ? send(res, 200, r.text, 'text/plain; charset=utf-8') : send(res, 400, { error: r.text }); }
    if (url.pathname === '/api/chat/discard' && req.method === 'POST') { const b = JSON.parse((await body(req)).toString('utf8')); return send(res, 200, { discarded: discardPending(b) }); }
    if (url.pathname === '/api/chat/pending') return send(res, 200, [...chatPending.values()].map((p) => ({ key: p.key, nodeId: p.nodeId, threadId: p.threadId, readonly: p.readonly, createdAt: p.createdAt })));
    if (url.pathname === '/api/open' && req.method === 'POST') {
      // Opens desktop chat apps or chat web pages in the default browser (whitelist only).
      const b = JSON.parse((await body(req)).toString('utf8'));
      if (b.app && ['Claude', 'ChatGPT'].includes(b.app)) { spawn('open', ['-a', b.app], { detached: true, stdio: 'ignore' }).unref(); return send(res, 200, { ok: true }); }
      if (typeof b.url === 'string' && /^(https:\/\/(claude\.ai|chatgpt\.com|chat\.openai\.com)\/|claude:\/\/|codex:\/\/)/.test(b.url)) {
        if (b.dock && /^https:/.test(b.url) && existsSync('/Applications/Google Chrome.app')) {
          // slim Chrome app window at the right screen edge (acts like a side window next to Mind)
          let w = 1512, h = 982;
          try { const m = execFileSync('osascript', ['-e', 'tell application "Finder" to get bounds of window of desktop'], { encoding: 'utf8' }).match(/(\d+), (\d+)\s*$/); if (m) { w = +m[1]; h = +m[2]; } } catch { /* default size */ }
          const cw = Math.min(620, Math.round(w * 0.4));
          spawn('open', ['-na', 'Google Chrome', '--args', `--app=${b.url}`, `--window-size=${cw},${h - 40}`, `--window-position=${w - cw},25`], { detached: true, stdio: 'ignore' }).unref();
          return send(res, 200, { ok: true, docked: true });
        }
        spawn('open', [b.url], { detached: true, stdio: 'ignore' }).unref();
        return send(res, 200, { ok: true });
      }
      return send(res, 400, { error: t('Ziel nicht erlaubt', 'Target not allowed') });
    }
    if (url.pathname === '/api/bot/update' && req.method === 'POST') { const b = JSON.parse((await body(req)).toString('utf8')); const r = await updateBot(b.nodeId); return send(res, r ? 200 : 400, r ?? { error: t('kein Bot', 'not a bot') }); }
    if (url.pathname === '/api/bot/new-section' && req.method === 'POST') { const b = JSON.parse((await body(req)).toString('utf8')); newSection(b.nodeId); return send(res, 200, { ok: true }); }
    if (url.pathname === '/api/bot/cancel' && req.method === 'POST') { const b = JSON.parse((await body(req)).toString('utf8')); return send(res, 200, { ok: cancelRun(b.runId) }); }
    if (url.pathname === '/api/bot/runs') return send(res, 200, [...runs.values()].slice(-50));
    if (url.pathname === '/api/ok' && req.method === 'POST') { const b = JSON.parse((await body(req)).toString('utf8')); return send(res, 200, okCascade(b.nodeId, ['self', 'next', 'zone'].includes(b.scope) ? b.scope : 'self')); }
    if (url.pathname === '/api/ok-fill' && req.method === 'POST') { const b = JSON.parse((await body(req)).toString('utf8')); return send(res, 200, fillOk(b.nodeId)); }
    if (url.pathname === '/api/blockers/refresh' && req.method === 'POST') { const b = JSON.parse((await body(req)).toString('utf8')); return send(res, 200, blockerSweep(b.nodeId)); }
    if (url.pathname === '/api/legatio/results' && req.method === 'GET') return send(res, 200, legatioResults());
    if (url.pathname === '/api/ping' && req.method === 'GET') return send(res, 200, { ...(pingStatus() ?? { phase: null }), legatio: true });
    if (url.pathname === '/api/ping' && req.method === 'POST') { const b = JSON.parse((await body(req)).toString('utf8')); const r = b.action === 'back' ? pingBack() : b.action === 'stop' ? pingStop() : b.kind === 'ultra' ? legatioStart() : pingStart(b.nodeId); return send(res, r.ok ? 200 : 409, { ...r, ping: pingStatus() }); }
    if (url.pathname === '/api/auto' && req.method === 'GET') return send(res, 200, { ...autoStatus(), queued: queued() });
    if (url.pathname === '/api/auto' && req.method === 'PUT') { const b = JSON.parse((await body(req)).toString('utf8')); return send(res, 200, setAuto(!!b.on, b.nodeId, b.idleHours)); }
    if (url.pathname === '/api/active' && req.method === 'POST') { autoActive(); return send(res, 200, { ok: true }); }
    if (url.pathname === '/api/dg' && req.method === 'POST') {
      const cmdBody = JSON.parse((await body(req)).toString('utf8'));
      // the issuing run (if a bot called dg): follow-up runs inherit its run id and Vox/Legatio round for the usage log
      const r = await runCtx.run({ parentRunId: typeof cmdBody.parentRun === 'string' ? cmdBody.parentRun : null }, () => dgCommand(cmdBody));
      return send(res, r.code, r.text, 'text/plain; charset=utf-8');
    }
    return send(res, 404, { error: t('unbekannter Endpunkt', 'unknown endpoint') });
  } catch (e) {
    return send(res, 500, { error: String(e) });
  }
};

/** Once: switch the old root id (e.g. the owner's first name) in the stored state and the folder name to OWNER_ID. */
function migrateStoredOwner() {
  const raw = readState();
  if (!raw || !migrateOwner(raw)) return;
  const root = raw.nodes.find((n: { id: string }) => n.id === OWNER_ID);
  if (root?.agentProfile?.session) root.agentProfile.session = null; // the Claude session was tied to the old folder
  for (const old of OWNER_ALIASES) {
    const from = join(NODES_DIR, old), to = join(NODES_DIR, OWNER_ID);
    if (existsSync(from) && !existsSync(to)) renameSync(from, to);
  }
  writeState(raw, null);
  console.log('[mind] owner id migrated');
}

export const isLocalHost = (host: unknown) => LOCAL_HOSTS.test(String(host ?? ''));
/** After start: set the API address for the bots, restore tunnel and queues. */
export function onListening(port: number) {
  migrateStoredOwner();
  startHub();
  startNightly();
  startGoalReviews();
  setApiBase(`http://127.0.0.1:${port}`); serverPort = port;
  if (tunnelStatus().enabled) startTunnel(port);
  ensureBin(); ensureTestBot(); restoreInbox();
}
