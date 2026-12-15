import type { IncomingMessage, ServerResponse } from 'node:http';
import { researchArenaStatus, researchArenaStart, researchArenaStop } from '../research-arena.ts';
import { readState } from '../store.ts';
import { normalize as normalizeState } from '../../core/io.ts';
import { starterState as starterOf } from '../../core/seed.ts';
import { isResearchNode, askWhy, researchStatus } from '../research.ts';
import { body, send, t } from './http.ts';

/** Routen dieses Moduls. true = beantwortet, false = nächstes Modul. */
export async function handle(req: IncomingMessage, res: ServerResponse, url: URL): Promise<boolean> {
    if (url.pathname === '/api/governance/research-arena' && req.method === 'GET') return send(res,200,researchArenaStatus());
    if (url.pathname === '/api/governance/research-arena' && req.method === 'POST') {
      if(req.headers.origin !== 'http://'+req.headers.host) return send(res,403,{ok:false,error:'Local browser only'});
      const b=JSON.parse((await body(req)).toString('utf8'));
      const r=b.action==='start'?researchArenaStart(b.confirmedBudgetUsd):b.action==='stop'?researchArenaStop():{ok:false,error:'Unknown action'};
      return send(res,r.ok?200:409,r);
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
  return false;
}
