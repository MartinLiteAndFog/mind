import type { IncomingMessage, ServerResponse } from 'node:http';
import { ownerWebLink, configureNetworkShare, hubStatus, setHub, contacts, syncShares, writeRemote, writeRemoteFile, fetchRemoteFile } from '../hub.ts';
import { body, send } from './http.ts';

/** Routen dieses Moduls. true = beantwortet, false = nächstes Modul. */
export async function handle(req: IncomingMessage, res: ServerResponse, url: URL): Promise<boolean> {
    if (url.pathname === '/api/hub/owner-web' && req.method==='POST') {
      if (req.headers.origin !== 'http://'+req.headers.host) return send(res,403,{ok:false});
      res.setHeader('Cache-Control','no-store');
      return send(res,200,{url:await ownerWebLink()});
    }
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
  return false;
}
