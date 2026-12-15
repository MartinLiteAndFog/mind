import type { IncomingMessage, ServerResponse } from 'node:http';
import { usageLast24Hours, usageReport } from '../daylog.ts';
import { reconcileDay, recordBilling, listBilling } from '../billing.ts';
import { body, send } from './http.ts';

/** Routen dieses Moduls. true = beantwortet, false = nächstes Modul. */
export async function handle(req: IncomingMessage, res: ServerResponse, url: URL): Promise<boolean> {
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
  return false;
}
