import {starterState} from "./src/core/seed.ts";
const base="http://127.0.0.1:5180";
const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
async function call(path,body){const r=await fetch(base+path,body===undefined?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});assert(r.ok,path+" "+r.status);return r.json();}
for(let i=0;i<80;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,500));}
const marker="Linux persistence agent marker";
if(process.env.STAGE_PHASE==="write"){
 const s=starterState("Synthetic staging");
 const node=s.nodes[0];node.agentProfile={provider:"test",model:"test",members:[{runtime:"test",model:"test"}]};
 const r=await fetch(base+"/api/state",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(s)});assert(r.ok,"initial state");
 const result=await call("/api/bot/run",{nodeId:node.id,text:"offen: "+marker,wait:true});
 assert(result.status==="fertig","test agent: "+JSON.stringify(result).slice(0,800));
 const saved=await call("/api/state");
 console.log("Agent result",result.reply);
 assert(saved.nodes.some(n=>n.openPoints.some(x=>x.split("\n")[0]===marker)),"agent mutation missing");
 console.log("PASS deterministic agent completed and changed synthetic graph");
}else{
 const saved=await call("/api/state");
 assert(saved.nodes.some(n=>n.openPoints.some(x=>x.split("\n")[0]===marker)),"missing state after restart");
 assert(saved.botMessages.some(m=>String(m.text).includes(marker)),"missing conversation after restart");
 console.log("PASS state and agent conversation survived container replacement");
}
