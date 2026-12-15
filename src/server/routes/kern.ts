import type { IncomingMessage, ServerResponse } from 'node:http';
import { bureaucracyReport, candidates, tournament } from '../governance.ts';
import { readerMode, setReaderMode } from '../page-reader.ts';
import { normalize } from '../../core/io.ts';
import { join } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';
import { readState, writeState, storeSourceFile, safeDataPath, writeTask, listReports, DATA_DIR, APP_DIR } from '../store.ts';
import { normalize as normalizeState } from '../../core/io.ts';
import { starterState as starterOf } from '../../core/seed.ts';
import { NODES_DIR, mutate } from '../bots.ts';
import { spawn, execFileSync } from 'node:child_process';
import { recordSegment, type Segment } from '../audienz.ts';
import { publicClaude, saveClaude, streamChat, uiResult } from '../claude-chat.ts';
import { rotateToken, tunnelStatus, setConnector, restartTunnel, setFixedTunnel } from '../mcp.ts';
import { body, send, t, serverPort } from './http.ts';

/** Routen dieses Moduls. true = beantwortet, false = nächstes Modul. */
export async function handle(req: IncomingMessage, res: ServerResponse, url: URL): Promise<boolean> {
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
    if (url.pathname === '/api/health') return send(res, 200, { ok: true, dataDir: DATA_DIR });
    if (url.pathname === '/api/legatio/reader-mode') {
      if (req.method === 'GET') return send(res, 200, {mode:readerMode()});
      if (req.method === 'PUT') {
        const b = JSON.parse((await body(req)).toString('utf8'));
        if (b.mode !== 'day' && b.mode !== 'night') return send(res,400,{error:'Ungültiger Lesemodus'});
        return send(res,200,setReaderMode(b.mode));
      }
    }
    if (url.pathname === '/api/governance/bureaucracy' && req.method === 'GET') return send(res,200,bureaucracyReport(normalize(readState()??starterOf()),Number(url.searchParams.get('days'))||7));
    if (url.pathname === '/api/governance/tournament' && req.method === 'GET') return send(res,200,{...tournament,candidates});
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
      res.statusCode = 200; res.setHeader('Content-Type', type); res.end(readFileSync(abs)); return true;
    }
    if (url.pathname.startsWith('/api/agent/tasks/') && req.method === 'POST') {
      const id = url.pathname.split('/').pop()!;
      const { markdown, task } = JSON.parse((await body(req)).toString('utf8'));
      return send(res, 200, { path: writeTask(id, markdown, task) });
    }
    if (url.pathname === '/api/agent/reports' && req.method === 'GET') return send(res, 200, listReports());
    if (url.pathname === '/api/rev') return send(res, 200, { revision: readState()?.revision ?? 0 });
    if (url.pathname === '/api/connector' && req.method === 'GET') return send(res, 200, tunnelStatus());
    if (url.pathname === '/api/connector' && req.method === 'PUT') { const b = JSON.parse((await body(req)).toString('utf8')); if (b.rotate) rotateToken(); if (b.restart) return send(res, 200, restartTunnel()); if (b.cfToken !== undefined) return send(res, 200, setFixedTunnel(String(b.cfToken ?? ''), String(b.cfHost ?? ''))); return send(res, 200, b.enabled === undefined ? tunnelStatus() : setConnector(!!b.enabled, serverPort)); }
    if (url.pathname === '/api/claude/settings' && req.method === 'GET') return send(res, 200, publicClaude());
    if (url.pathname === '/api/claude/settings' && req.method === 'PUT') return send(res, 200, saveClaude(JSON.parse((await body(req)).toString('utf8'))));
    if (url.pathname === '/api/claude/ui-result' && req.method === 'POST') { const b = JSON.parse((await body(req)).toString('utf8')); return send(res, 200, uiResult(String(b.id ?? ''), String(b.result ?? ''), b.image ? String(b.image) : undefined)); }
    if (url.pathname === '/api/claude/chat' && req.method === 'POST') { await streamChat(res, JSON.parse((await body(req)).toString('utf8'))); return true; }
    if (url.pathname === '/api/audienz' && req.method === 'POST') {
      // the audience leaves a planet (or the Optio): protocol for the antechamber, a quiet note at the node, no run
      const b = JSON.parse((await body(req)).toString('utf8')) as { segment?: Partial<Segment>; first?: boolean };
      const g = b.segment ?? {}, st = normalizeState(readState() ?? starterOf()), has = (id: unknown) => typeof id === 'string' && st.nodes.some((n) => n.id === id);
      if ((g.nodeId !== null && !has(g.nodeId)) || !has(g.bot) || typeof g.since !== 'string' || isNaN(Date.parse(g.since)) || !['weiter', 'zurück', 'ende'].includes(String(g.how))) return send(res, 400, { error: t('Abschnitt unvollständig', 'segment incomplete') });
      const seg: Segment = { nodeId: g.nodeId ?? null, bot: g.bot as string, matter: typeof g.matter === 'string' ? g.matter.slice(0, 1200) : undefined, since: new Date(g.since).toISOString(), until: new Date().toISOString(), how: g.how as Segment['how'] };
      const r = mutate((s) => recordSegment(s, seg, NODES_DIR, { first: !!b.first }));
      return send(res, 200, { ok: true, file: r.file ? r.file.slice(DATA_DIR.length + 1) : null, answers: r.answers });
    }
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
  return false;
}
