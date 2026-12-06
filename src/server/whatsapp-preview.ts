import {readFileSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {randomBytes} from 'node:crypto';
import type {GraphNode} from '../core/model.ts';
type Msg={out:boolean;text:string;images:string[]};
type Result={ok:boolean;reason?:string;messages?:Msg[]};
type Ticket={phone:string;names:string[];expires:number;claimed:boolean;result?:Result};
const tickets=new Map<string,Ticket>();
const purge=()=>{for(const [id,t] of tickets)if(t.expires<Date.now())tickets.delete(id);};
export function requestPreview(id:unknown,nodes:GraphNode[]){
  purge();if(tickets.size>=4)return null;
  const n=nodes.find(n=>n.id===id&&n.type==='Person');
  const phone=n?.connectionContact?.phone?.replace(/\D/g,'').replace(/^00/,'');
  if(!n||!phone||!/^\d{7,15}$/.test(phone)||nodes.some(x=>x.id!==n.id&&x.connectionContact?.phone?.replace(/\D/g,'').replace(/^00/,'')===phone))return null;
  const ticket=randomBytes(24).toString('hex');
  let aliases:string[]=[];
  try{const a=JSON.parse(readFileSync(join(homedir(),'.mind-whatsapp','aliases.json'),'utf8'));aliases=Object.keys(a).filter(k=>a[k]===n.id&&!nodes.some(x=>x.id!==n.id&&x.title.toLowerCase()===k)).slice(0,7);}catch{}
  tickets.set(ticket,{phone,names:[n.title,...aliases],expires:Date.now()+45_000,claimed:false});
  const timer=setTimeout(()=>tickets.delete(ticket),45_000);timer.unref();
  return {ticket};
}
export function nextPreview(){
  purge();for(const [ticket,t] of tickets)if(!t.claimed&&!t.result){t.claimed=true;return {ticket,phone:t.phone,names:t.names};}return null;
}
export function finishPreview(ticket:unknown,raw:unknown){
  purge();const t=typeof ticket==='string'?tickets.get(ticket):undefined;
  if(!t?.claimed||t.result)return false;
  const r=raw as Result;
  if(!r||typeof r.ok!=='boolean')return false;
  if(!r.ok){t.result={ok:false,reason:String(r.reason??'Keine Vorschau verfügbar.').slice(0,240)};return true;}
  if(!Array.isArray(r.messages)||r.messages.length>30)return false;
  let count=0;
  if(r.messages.some(m=>!m||typeof m.out!=='boolean'||typeof m.text!=='string'||m.text.length>4000||!Array.isArray(m.images)||m.images.some(x=>++count>8||typeof x!=='string'||x.length>180000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x))))return false;
  t.result={ok:true,messages:r.messages.map(m=>({out:m.out,text:m.text,images:m.images}))};return true;
}
export function pollPreview(id:string){
  purge();const t=tickets.get(id);if(!t)return {state:'expired'};
  if(!t.result)return {state:'pending'};
  tickets.delete(id);return {state:'done',result:t.result};
}
