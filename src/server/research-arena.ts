// Isolated research arena control. No paid call is made by importing this module.
import {existsSync,readFileSync,writeFileSync,mkdirSync,openSync,closeSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {spawn,type ChildProcess} from 'node:child_process';
import {DATA_DIR,APP_DIR,readState} from './store.ts';
const DIR=join(DATA_DIR,'nodes','quant','organisationsturnier');
const configFile=join(DIR,'research-tournament-config.json');
const stateFile=join(DIR,'research-arena-state.json');
const stopFile=join(DIR,'research-arena.stop');
const preflightFile=join(DIR,'research-arena-preflight.json');
let processRef:ChildProcess|null=null;
let startError:string|null=null;
function read(path:string){return JSON.parse(readFileSync(path,'utf8'));}
export function researchArenaStatus(){
 if(!existsSync(configFile))return {status:'not_configured'};
 const config=read(configFile);
 const preflight=existsSync(preflightFile)?read(preflightFile):null;
 const readiness={passed:preflight?.passed===true&&preflight?.mode==='open_python_v2',mode:preflight?.mode??null,catalogCount:preflight?.catalog_count??0,toolboxCount:preflight?.toolbox_count??0,at:preflight?.at??null};
 const state=existsSync(stateFile)?read(stateFile):null;
 if(!state){
  const nodes=readState()?.nodes??[];
  return {status:processRef?'starting':'ready',config,readiness,round:0,deadline:null,total_reserved:0,total_estimated:0,participants:Object.fromEntries(config.participants.map((id:string)=>[id,{title:nodes.find((n:any)=>n.id===id)?.title??id,team:[id],reserved:[0,0,0,0],estimated:[0,0,0,0],cpu:[0,0,0,0],calls:[0,0,0,0],ideas:[],best:null,status:'ready'}])),events:[],final_ranking:[],reward_status:'not_awarded',error:startError};
 }
 // Keep the dashboard bounded: return scores and counts, not full private strategy records.
 return {...state,readiness,status:processRef&&state.status==='ready'?'starting':state.status,participants:Object.fromEntries(Object.entries(state.participants??{}).map(([id,p]:[string,any])=>[id,{title:p.title,team:p.team,reserved:p.reserved,estimated:p.estimated,cpu:p.cpu,calls:p.calls,idea_count:p.ideas?.length??0,best:p.best?{strategy:{name:p.best.strategy.name},metrics:p.best.metrics}:null,candidates:(p.ideas??[]).filter((x:any)=>x.metrics).map((x:any)=>({name:x.name??x.strategy?.name,hash:x.hash,assets:x.assets??[],metrics:x.metrics,round:x.round})),nominations:p.nominations??[],disclosure_count:p.disclosures?.length??0,status:p.status}])),events:(state.events??[]).slice(-100),baseline:(state.baseline??[]).map((b:any)=>({name:b.strategy.name,metrics:b.metrics,kind:b.kind}))};
}
export function researchArenaStart(confirmed:number){
 const s=researchArenaStatus() as any;
 if(!s.readiness?.passed)return {ok:false,error:'Open Python isolation preflight has not passed.'};
 if(confirmed!==26||s.config?.participant_budget!==26||s.config?.budget_per_bot_per_round!==.5)return {ok:false,error:'Budget confirmation must equal 26 USD.'};
 if(processRef||!['ready','blocked','stopped','complete'].includes(s.status)||s.total_reserved>0)return {ok:false,error:'Existing arena run or unresolved reservation. No implicit restart.'};
 const ns=readState()?.nodes??[];
 if(!s.config.participants.every((id:string)=>{const n=ns.find((n:any)=>n.id===id);return n?.agentProfile?.members?.length===1&&n.agentProfile.members[0].runtime==='claude-api'&&n.agentProfile.members[0].model===s.config.model;}))return {ok:false,error:'Participant models changed.'};
 if(!existsSync('/opt/homebrew/bin/python3')||!existsSync('/usr/local/bin/docker'))return {ok:false,error:'Docker/Python environment not installed.'};
 mkdirSync(DIR,{recursive:true});
 startError=null;rmSync(stopFile,{force:true});mkdirSync(join(DIR,'numba-cache'),{recursive:true});
 const fd=openSync(join(DIR,'research-arena.log'),'a',0o600);
 try{
 const child=spawn('/opt/homebrew/bin/python3',['-u',join(APP_DIR,'scripts','research-arena-open.py'),'--run'],{cwd:APP_DIR,env:{...process.env,DECISION_GRAPH_DATA:DATA_DIR,NUMBA_CACHE_DIR:join(DIR,'numba-cache'),PYTHONDONTWRITEBYTECODE:'1'},stdio:['ignore',fd,fd]});
 processRef=child;
 child.once('error',e=>{startError=e.message;processRef=null;});
 child.once('exit',code=>{if(code!==0)startError='Arena process exited '+code;processRef=null;});
 return {ok:true,status:'starting'};
 } finally{closeSync(fd);}
}
export function researchArenaStop(){
 const s=researchArenaStatus() as any;
 if(!processRef&&!['preparing','running','validating','starting'].includes(s.status))return {ok:false,error:'No active arena.'};
 writeFileSync(stopFile,new Date().toISOString());
 return {ok:true,status:'stop_requested',note:'No further calls after current request. Reservations retained.'};
}

