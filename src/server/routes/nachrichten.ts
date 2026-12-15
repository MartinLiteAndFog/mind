import type { IncomingMessage, ServerResponse } from 'node:http';
import { emailPreview } from '../email-preview.ts';
import { subscribeMessageEvents, pushMessageEvents } from '../message-events.ts';
import { emailAuthorized, emailIngest, emailStatus } from '../email-unread.ts';
import { requestPreview, nextPreview, finishPreview, pollPreview } from '../whatsapp-preview.ts';
import { waAuthorized, waIngest, waStatus } from '../whatsapp-unread.ts';
import { readState } from '../store.ts';
import { body, send, t } from './http.ts';

/** Routen dieses Moduls. true = beantwortet, false = nächstes Modul. */
export async function handle(req: IncomingMessage, res: ServerResponse, url: URL): Promise<boolean> {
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
      subscribeMessageEvents(res); return true;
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
  return false;
}
