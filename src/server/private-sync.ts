import { createHash, randomUUID } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync, renameSync, unlinkSync, existsSync, openSync, closeSync, fsyncSync } from 'node:fs';
import { join } from 'node:path';

type State = { revision: number; nodes: unknown[]; edges: unknown[]; [key: string]: unknown };
type Checkpoint = { localRevision: number; localHash: string; cloudRevision: number };
type Options = {url:string;mindId:string;secret:string;dataDir:string;readState:()=>State|null;writeState:(s:State,base:number|null)=>{ok:true;revision:number}|{ok:false;current:number};active:()=>boolean};
let running=false;
const hash=(s:unknown)=>createHash('sha256').update(JSON.stringify(s)).digest('hex');
const valid=(s:any):s is State=>!!s&&Number.isSafeInteger(s.revision)&&s.revision>=0&&Array.isArray(s.nodes)&&Array.isArray(s.edges);
function atomic(path:string, value:unknown){
  const tmp=path+'.'+randomUUID()+'.tmp';
  try{const fd=openSync(tmp,'wx',0o600);try{writeFileSync(fd,JSON.stringify(value));fsyncSync(fd);}finally{closeSync(fd);}renameSync(tmp,path);}
  finally{if(existsSync(tmp))unlinkSync(tmp);}
}
export async function syncPrivateState(o:Options):Promise<string>{
  if(running||!o.active())return 'busy';
  running=true;
  try{
    const url=new URL(o.url);
    if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash)throw Error('Private sync requires HTTPS');
    const dir=join(o.dataDir,'private-sync');mkdirSync(dir,{recursive:true,mode:0o700});
    const file=join(dir,hash([url.origin,url.pathname,o.mindId])+'.json');
    let cp:Checkpoint|null=null;
    if(existsSync(file))cp=JSON.parse(readFileSync(file,'utf8'));
    if(cp&&(!Number.isSafeInteger(cp.localRevision)||!Number.isSafeInteger(cp.cloudRevision)||typeof cp.localHash!=='string'))throw Error('Invalid checkpoint');
    const headers={'content-type':'application/json','x-mind-id':o.mindId,'x-mind-secret':o.secret};
    const endpoint=new URL('/v1/private/state',url);
    const response=await fetch(endpoint,{headers,redirect:'error',signal:AbortSignal.timeout(30000)});
    if(response.status===404 && (await response.json()).error!=='No snapshot')throw Error('Private sync endpoint unavailable');
    const remote=response.ok?await response.json():null;
    if(!response.ok&&response.status!==404)throw Error('Private sync HTTP '+response.status);
    if(response.ok&&(!remote||!Number.isSafeInteger(remote.cloudRevision)||remote.cloudRevision<1||!valid(remote.state)))throw Error('Invalid cloud snapshot');
    if(!o.active())return 'inactive';
    const local=o.readState();
    if(local&&!valid(local))throw Error('Invalid local graph');
    if(!local&&!remote)return 'empty';
    if(cp&&(!local||!remote))return 'conflict';
    // Some local maintenance writes advance only the revision. Compare the full payload
    // using the revision at which the checkpoint hash was taken.
    const localChanged=!!local&&(!cp||hash({...local,revision:cp.localRevision})!==cp.localHash);
    const remoteChanged=!!remote&&(!cp||remote.cloudRevision!==cp.cloudRevision);
    if(local && remote && (!cp || localChanged || remoteChanged) && hash({...local,revision:remote.state.revision}) === hash(remote.state)) {
      atomic(file,{localRevision:local.revision,localHash:hash(local),cloudRevision:remote.cloudRevision});
      return 'unchanged';
    }
    if(local&&remote&&(!cp||localChanged&&remoteChanged))return 'conflict';
    if(local&&(!remote||localChanged)){
      const sent=JSON.parse(JSON.stringify(local));
      const r=await fetch(endpoint,{method:'PUT',headers,body:JSON.stringify({expected:remote?.cloudRevision??0,state:sent}),redirect:'error',signal:AbortSignal.timeout(30000)});
      if(r.status===409)return 'conflict';
      if(!r.ok)throw Error('Private sync HTTP '+r.status);
      const saved=await r.json();
      if(!saved.ok||!Number.isSafeInteger(saved.snapshot?.cloudRevision)||saved.snapshot.cloudRevision!==(remote?.cloudRevision??0)+1)throw Error('Invalid write receipt');
      atomic(file,{localRevision:sent.revision,localHash:hash(sent),cloudRevision:saved.snapshot.cloudRevision});return 'push';
    }
    if(remote&&(!local||remoteChanged)){
      if(!o.active())return 'inactive';
      // No await between comparing local state and writing in this single local server process.
      const fresh=o.readState();
      if((fresh?hash(fresh):null)!==(local?hash(local):null))return 'conflict';
      if(fresh)atomic(join(dir,'recovery-'+randomUUID()+'.json'),fresh);
      const result=o.writeState(JSON.parse(JSON.stringify(remote.state)),fresh?.revision??null);
      if(!result.ok)return 'conflict';
      const restored=o.readState();if(!restored||restored.revision!==result.revision)throw Error('Local write receipt mismatch');
      atomic(file,{localRevision:restored.revision,localHash:hash(restored),cloudRevision:remote.cloudRevision});return 'pull';
    }
    return 'unchanged';
  }finally{running=false;}
}
