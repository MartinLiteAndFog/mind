import type { IncomingMessage, ServerResponse } from 'node:http';
import { playlistApi } from '../playlist-api.ts';
import { runCtx } from '../usage-meter.ts';
import { OWNER_ID } from '../../core/i18n.ts';
import { readFileSync, existsSync, statSync, realpathSync } from 'node:fs';
import { startRun, dgCommand, runs, chatPending, cancelRun, newSection, updateBot, discardPending, listNodeFiles, readNodeFile, nodeFilePath, nodeDir, okCascade, blockerSweep, fillOk, pingStart, pingBack, pingStop, pingStatus, legatioStart, legatioResults, queued, autoStatus, setAuto, autoActive } from '../bots.ts';
import { body, send, t } from './http.ts';

/** Routen dieses Moduls. true = beantwortet, false = nächstes Modul. */
export async function handle(req: IncomingMessage, res: ServerResponse, url: URL): Promise<boolean> {
    if (url.pathname === '/api/playlist' || url.pathname === '/api/playlist/media') { await playlistApi(req,res,url,nodeDir('playlist')); return true; }
    if (url.pathname === '/api/bot/run' && req.method === 'POST') {
      const b = JSON.parse((await body(req)).toString('utf8'));
      const r = await startRun({ nodeId: b.nodeId, text: b.text, from: OWNER_ID, threadId: b.threadId ?? null, edgeId: b.edgeId ?? null, depth: 0, via: b.via ?? 'text', about: b.about ?? null, brief: !!b.brief }, !!b.wait);
      return send(res, 200, r);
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
      res.end(readFileSync(fp)); return true;
    }
    if (url.pathname === '/api/node-file') { const r = readNodeFile(url.searchParams.get('id') ?? '', url.searchParams.get('path') ?? ''); return r.ok ? send(res, 200, r.text, 'text/plain; charset=utf-8') : send(res, 400, { error: r.text }); }
    if (url.pathname === '/api/chat/discard' && req.method === 'POST') { const b = JSON.parse((await body(req)).toString('utf8')); return send(res, 200, { discarded: discardPending(b) }); }
    if (url.pathname === '/api/chat/pending') return send(res, 200, [...chatPending.values()].map((p) => ({ key: p.key, nodeId: p.nodeId, threadId: p.threadId, readonly: p.readonly, createdAt: p.createdAt })));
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
  return false;
}
