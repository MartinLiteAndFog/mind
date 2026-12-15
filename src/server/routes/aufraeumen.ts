import type { IncomingMessage, ServerResponse } from 'node:http';
import { readState } from '../store.ts';
import { cleanupUndoStatus, restoreCleanup } from '../cleanup-recovery.ts';
import { readPreview, startPreview, applyPreview, cleanupRunning } from '../cleanup.ts';
import { normalize as normalizeState } from '../../core/io.ts';
import { starterState as starterOf } from '../../core/seed.ts';
import { body, send } from './http.ts';

/** Routen dieses Moduls. true = beantwortet, false = nächstes Modul. */
export async function handle(req: IncomingMessage, res: ServerResponse, url: URL): Promise<boolean> {
    if (url.pathname === '/api/cleanup' && req.method === 'GET') return send(res, 200, { undo: cleanupUndoStatus(), preview: readPreview(), running: cleanupRunning(), nightly: !!normalizeState(readState() ?? starterOf()).cleanupNightly });
    if (url.pathname === '/api/cleanup/undo' && req.method === 'POST') {
      if (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) return send(res,403,{ok:false});
      const result = restoreCleanup(JSON.parse((await body(req)).toString('utf8')).checkpointId);
      return send(res, result.ok ? 200 : 409, result);
    }
    if (url.pathname === '/api/cleanup/start' && req.method === 'POST') return send(res, 200, { preview: startPreview() });
    if (url.pathname === '/api/cleanup/apply' && req.method === 'POST') { const b = JSON.parse((await body(req)).toString('utf8')); return send(res, 200, applyPreview(Array.isArray(b.ids) ? b.ids : [])); }
  return false;
}
