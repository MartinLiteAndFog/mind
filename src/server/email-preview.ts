import {execFile} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {existsSync} from 'node:fs';
const tickets=new Map<string,{id:string;messageId:string;expires:number}>();
let busy=false;
type Result={ok:boolean;error?:string;messageId?:string;from?:string;subject?:string;date?:string;text?:string;truncated?:boolean};
const root=join(homedir(),'.mind-gmail');
function call(input:object):Promise<Result>{
  const file=join(root,'read.py');
  if(!existsSync(file))return Promise.resolve({ok:false,error:'connector_not_installed'});
  return new Promise(resolve=>{
    const child=execFile('python3',[file],{timeout:45000,maxBuffer:2*1024*1024},(err,stdout)=>{
      if(err)return resolve({ok:false,error:'connector_unavailable'});
      try{resolve(JSON.parse(stdout))}catch{resolve({ok:false,error:'connector_unavailable'})}
    });
    child.stdin?.on('error',()=>{});child.stdin?.end(JSON.stringify(input));
  });
}
export async function emailPreview(action:unknown,id:unknown,ticket:unknown){
  if(typeof id!=='string'||id.length<1||id.length>160)return {ok:false,error:'invalid_contact'};
  for(const [k,v] of tickets)if(v.expires<Date.now())tickets.delete(k);
  if(busy)return {ok:false,error:'busy'};
  busy=true;
  try{
    if(action==='open'){
      const r=await call({action,id});
      if(!r.ok||!r.messageId)return r;
      const key=randomBytes(24).toString('base64url');
      if(tickets.size>=20)tickets.delete(tickets.keys().next().value!);
      tickets.set(key,{id,messageId:r.messageId,expires:Date.now()+10*60*1000});
      const {messageId,...result}=r;return {...result,ticket:key};
    }
    if(action==='mark'){
      const t=typeof ticket==='string'?tickets.get(ticket):undefined;
      if(!t||t.id!==id)return {ok:false,error:'preview_expired'};
      const r=await call({action,id,messageId:t.messageId});
      if(r.ok){
        tickets.delete(ticket as string);
        // Refresh authoritative unread counts; the normal connector poll remains the fallback.
        execFile('python3',[join(root,'poll.py')],{timeout:60000},()=>{});
      }
      return r;
    }
    return {ok:false,error:'invalid_action'};
  }finally{busy=false;}
}
