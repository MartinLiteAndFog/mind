const {baseUrl}=require('./e2e/base-url.cjs');
// Isolated hardware profiling of the served City; no live writes.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const dir=process.argv[2];if(!dir)throw Error('snapshot dir required');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
(async()=>{const b=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
try{const p=await b.newPage({viewport:{width:1250,height:800},deviceScaleFactor:1});
let errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errors.push(m.text().slice(0,200))});
const html=fs.readFileSync(path.join(dir,'city.html'),'utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js');
await p.route('**/city.html*',r=>r.fulfill({body:html,contentType:'text/html'}));await p.route('**/city/prototype.js*',r=>r.fulfill({path:path.join(dir,'profile.js'),contentType:'text/javascript'}));
await p.goto(baseUrl()+'/city.html?layout=real&quality=city&hour=13',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>window.__cityFlight?.stats.ready&&!window.__cityFlight.flying&&window.__cityNick,{},{timeout:120000});
const info=await p.evaluate(()=>{
 const c=window.__mindCity,r=c.renderer,g=r.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');
 const groups={};c.scene.traverse(o=>{if(!o.isMesh)return;let a=o;while(a.parent&&a.parent!==c.scene)a=a.parent;const k=a.name||a.type;const q=groups[k]??={meshes:0,triangles:0};q.meshes++;q.triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});
 return {version:c.version,cache:window.__cityFlight.stats.cacheUsed,gpu:e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER),timer:!!g.getExtension('EXT_disjoint_timer_query_webgl2'),groups}
});
await p.evaluate(()=>{
 const r=window.__mindCity.renderer,g=r.getContext(),e=g.getExtension('EXT_disjoint_timer_query_webgl2'),original=r.render;let phase=null,pending=[],busy=false;
 function poll(){if(!e)return;const d=g.getParameter(e.GPU_DISJOINT_EXT);pending=pending.filter(a=>{if(d)a.phase.disjoint=true;if(d||g.getQueryParameter(a.q,g.QUERY_RESULT_AVAILABLE)){if(!d)a.phase.gpu.push(g.getQueryParameter(a.q,g.QUERY_RESULT)/1e6);g.deleteQuery(a.q);return false}return true})}
 r.render=function(...args){if(busy||!phase)return original.apply(this,args);busy=true;poll();const s=phase,q=e&&pending.length<5?g.createQuery():null;if(q)g.beginQuery(e.TIME_ELAPSED_EXT,q);const t=performance.now();try{return original.apply(this,args)}finally{s.submit.push(performance.now()-t);s.draws.push(r.info.render.calls);s.tris.push(r.info.render.triangles);if(q){g.endQuery(e.TIME_ELAPSED_EXT);pending.push({q,phase:s})}busy=false}};
 window.__streetBench={start(){phase={gpu:[],submit:[],draws:[],tris:[],frame:[],disjoint:false};return phase},stop(){phase=null},poll};
});
const sample=async(name,walk=false,optimized=false)=>{const a=await p.evaluate(async({walk,optimized})=>{
 const b=window.__streetBench,n=window.__cityNick,c=window.__cPerf;c.optimized=optimized;c.rows=[];c.enabled=true;const startDistance=n.stats.distance,s=b.start();if(walk)n.setInput('w',true);
 const t=performance.now();let last=null;await new Promise(resolve=>{function tick(now){if(last!==null)s.frame.push(now-last);last=now;if(now-t>=2000)resolve();else requestAnimationFrame(tick)}requestAnimationFrame(tick)});
 if(walk)n.setInput('w',false);b.stop();c.enabled=false;await new Promise(resolve=>{let i=0;function tick(){b.poll();if(++i===8)resolve();else requestAnimationFrame(tick)}requestAnimationFrame(tick)});
 return {...s,player:n.stats,moved:n.stats.distance-startDistance,sections:c.rows,lod:window.__mindCity.perf.lod,matrices:window.__cCheckMatrices()}
},{walk,optimized});
 const summary=x=>{const s=[...x].sort((a,b)=>a-b);return {n:s.length,median:s[Math.floor(s.length*.5)],p95:s[Math.floor(s.length*.95)],max:s.at(-1)}};
 const cpu={};for(const k of Object.keys(a.sections[0]||{}))cpu[k]=summary(a.sections.map(r=>r[k]).filter(Number.isFinite));
 if(walk&&a.moved<.1)throw Error('No movement '+name+' '+a.moved);if(a.matrices.maxDelta>1e-10)throw Error('Matrix mismatch '+JSON.stringify(a.matrices));
 return {name,optimized,moved:a.moved,cpu,matrices:a.matrices,fps:1000*a.frame.length/a.frame.reduce((x,y)=>x+y,0),frame:summary(a.frame),gpu:a.disjoint?null:summary(a.gpu),submit:summary(a.submit),draws:summary(a.draws),triangles:summary(a.tris),player:a.player,lod:a.lod}
};
const phases=[];
for(const [i,opt] of [false,true,true,false].entries()){phases.push(await sample('overview-'+i,false,opt));}
for(const [i,opt] of [false,true,true,false].entries()){
 await p.evaluate(()=>{window.__cityNick.leave();if(!window.__cityNick.enter(-26,14.21))throw Error('enter');});
 await p.waitForTimeout(300);
 phases.push(await sample('street-'+i,false,opt));
 phases.push(await sample('walk-'+i,true,opt));
}
await p.evaluate(()=>window.__cityTime.set(22));await p.waitForTimeout(300);
for(const [i,opt] of [false,true].entries())phases.push(await sample('night-'+i,false,opt));
await p.evaluate(()=>window.__cityNick.leave());
phases.push(await sample('return',false,true));
const report={info,phases,errors};fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({info:{...info,groups:undefined},phases:phases.map(v=>({name:v.name,optimized:v.optimized,moved:v.moved,fps:v.fps,frame:v.frame,gpu:v.gpu,submit:v.submit,draws:v.draws,triangles:v.triangles,cpu:v.cpu,matrices:v.matrices})),errors}));if(errors.length)process.exitCode=1;
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
