import { timingSafeEqual } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import type { GraphNode } from '../core/model.ts';
const TTL=300000;
let lastAt=0,rows=0,matched=0,unmatched=0,counts:Record<string,number>={};
const email=(x:unknown)=>typeof x==='string'&&x.length<=254&&/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(x.trim())?x.trim().toLowerCase():'';
// Exclude typical machine and bulk-mail identities even if saved as contacts.
const automatic=(a:string)=>/^(?:no[._-]?reply|do[._-]?not[._-]?reply|mailer[._-]?daemon|postmaster|newsletter|newsletters|marketing|notifications?|automated|bounce|bounces|updates|promotions)(?:[+._-]|@)/i.test(a);
export function emailAuthorized(auth:string|undefined){
  try{const a=Buffer.from(auth??''),b=Buffer.from('Bearer '+readFileSync(join(homedir(),'.mind-gmail','script-token'),'utf8').trim());return b.length>50&&a.length===b.length&&timingSafeEqual(a,b);}catch{return false;}
}
export function emailIngest(raw:unknown,nodes:GraphNode[],now=Date.now()){
  const x=raw as {scope?:string;rows:number;unread:{email:string;count:number}[]};
  if(!x||x.scope!=='personal-primary-api-v2'||!Number.isInteger(x.rows)||x.rows<0||x.rows>1000||!Array.isArray(x.unread)||x.unread.length>250||x.unread.some(y=>!y||!email(y.email)||!Number.isInteger(y.count)||y.count<1||y.count>9999))return null;
  const byAddress=new Map<string,string[]>();
  for(const n of nodes){if(n.type!=='Person')continue;const c=n.connectionContact;for(const a of new Set([c?.email,...(Array.isArray(c?.emails)?c.emails:[])].map(email).filter(Boolean)))byAddress.set(a,[...(byAddress.get(a)??[]),n.id]);}
  const next:Record<string,number>=Object.create(null);let yes=0,no=0;
  const addresses=new Set<string>();
  for(const y of x.unread){
    const a=email(y.email);if(automatic(a))continue;if(addresses.has(a))continue;addresses.add(a);
    const ids=byAddress.get(a);if(ids?.length!==1){no++;continue;}
    next[ids[0]]=(next[ids[0]]??0)+y.count;yes++;
  }
  counts=next;rows=x.rows;matched=Object.keys(next).length;unmatched=no;lastAt=now;return {ok:true,matched,unmatched};
}
export function emailStatus(now=Date.now()){
  const connected=lastAt>0&&now-lastAt<=TTL;
  return {connected,lastAt,rows,matched,unmatched,unread:connected?counts:{}};
}
