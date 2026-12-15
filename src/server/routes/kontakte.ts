import type { IncomingMessage, ServerResponse } from 'node:http';
import { extractContactNote } from '../../core/connection-ai.ts';
import { body, send } from './http.ts';

/** Routen dieses Moduls. true = beantwortet, false = nächstes Modul. */
export async function handle(req: IncomingMessage, res: ServerResponse, url: URL): Promise<boolean> {
    if(url.pathname==='/api/contact-note/analyze'&&req.method==='POST'){
      const input=JSON.parse((await body(req)).toString('utf8'));
      if(typeof input?.subject!=='string'||typeof input?.note!=='string'||input.subject.length>160||input.note.length>6000||!input.note.trim())return send(res,400,{error:'Invalid note'});
      try{return send(res,200,await extractContactNote(input.subject,input.note));}
      catch{return send(res,503,{error:'Local AI unavailable or invalid response; original note remains saved.'});}
    }
  return false;
}
