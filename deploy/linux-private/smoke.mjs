import {request} from "node:http";
import {starterState} from "./src/core/seed.ts";
const base = "http://127.0.0.1:5180";
for (let i=0;i<60;i++) {try {if ((await fetch(base)).ok) break;} catch {} await new Promise(r=>setTimeout(r,500));}
const assert=(v,m)=>{if(!v) throw Error(m);};
assert((await fetch(base)).status===200,"UI");
const external=await new Promise((resolve,reject)=>{const req=request(base+"/api/state",{headers:{Host:"public.example"}},r=>{r.resume();resolve(r.statusCode);});req.on("error",reject);req.end();});
console.log("External Host status",external);assert(external===403,"public host blocked");
const s=await fetch(base+"/api/state"); assert([200,404].includes(s.status),"local state endpoint");
const test=starterState("Linux staging only");
const w=await fetch(base+"/api/state",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(test)});
assert(w.ok,"state write: "+w.status);
const saved=await (await fetch(base+"/api/state")).json();
assert(saved.nodes.some(n=>n.title==="Linux staging only"),"state readback");
console.log("PASS UI, local API, external Host blocked, synthetic state write/read");
