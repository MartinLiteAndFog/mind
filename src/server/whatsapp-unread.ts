import { timingSafeEqual } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import type { GraphNode } from '../core/model.ts';
const TTL = 90_000;
const seen = new Map<string,{count:number;at:number}>();
let lastAt=0, rows=0, matched=0, unmatched=0;
const key=(s:string)=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const phone=(s:string)=>/^\+?[\d\s().-]+$/.test(s)&&s.replace(/\D/g,'').length>=7?s.replace(/\D/g,'').replace(/^00/,''):'';
// Explicit aliases previously confirmed by the owner; never use fuzzy or first-name matching.
function localAliases():Record<string,string>{
  try{const a=JSON.parse(readFileSync(join(homedir(),'.mind-whatsapp','aliases.json'),'utf8'));return a&&typeof a==='object'&&!Array.isArray(a)?a:{};}catch{return {};}
}
export function waAuthorized(auth:string|undefined){
  try{const a=Buffer.from(auth??''), b=Buffer.from('Bearer '+readFileSync(join(homedir(),'.mind-whatsapp','token'),'utf8').trim());return b.length>50&&a.length===b.length&&timingSafeEqual(a,b);}catch{return false;}
}
export function waIngest(raw:unknown,nodes:GraphNode[],now=Date.now(),aliases=localAliases()){
  const b=raw as {rows?:number;unread?:{title:string;count:number}[]};
  if(!b||!Number.isInteger(b.rows)||b.rows!<0||b.rows!>10000||!Array.isArray(b.unread)||b.unread.length>250||b.unread.some(x=>!x||typeof x.title!=='string'||x.title.length>120||!Number.isInteger(x.count)||x.count<1||x.count>9999))return null;
  const people=nodes.filter(n=>n.type==='Person');
  let nMatch=0,nMiss=0;
  for(const item of b.unread){
    const k=key(item.title),p=phone(item.title);
    const candidates=people.filter(n=>key(n.title)===k||(aliases[k]===n.id)||(p&&phone(n.connectionContact?.phone??'')===p));
    if(candidates.length!==1){nMiss++;continue;}
    seen.set(candidates[0].id,{count:item.count,at:now});nMatch++;
  }
  lastAt=now;rows=b.rows!;matched=nMatch;unmatched=nMiss;
  return {ok:true,matched,unmatched};
}
export function waStatus(now=Date.now()){
  for(const [id,x] of seen)if(now-x.at>TTL)seen.delete(id);
  return {connected:lastAt>0&&now-lastAt<=TTL,lastAt,rows,matched,unmatched,unread:Object.fromEntries([...seen].map(([id,x])=>[id,x.count]))};
}
