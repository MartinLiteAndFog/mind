const {baseUrl}=require('./e2e/base-url.cjs');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
const dir=process.argv[2];if(!dir||!pw)throw Error('snapshot dir required');
(async()=>{const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
try{const p=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
let errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errors.push(m.text().slice(0,2000))});
await p.route('**/city.html*',r=>r.fulfill({body:fs.readFileSync(path.join(dir,'city.html'),'utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js'),contentType:'text/html'}));await p.route('**/city/prototype.js*',r=>r.fulfill({path:path.join(dir,'prototype.js'),contentType:'text/javascript'}));
await p.goto(baseUrl()+'/city.html?layout=real&quality=city&hour=15',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>window.__quantOffice&&__cityFlight.stats.ready&&__mindCity.live.mode==='live',{},{timeout:120000});
await p.locator('#pause').click();
await p.evaluate(()=>{const {scene,renderer:r,camera}=__mindCity;window.__cBefore={objects:new Map(),clipping:r.localClippingEnabled,globalPlanes:r.clippingPlanes,pose:[...camera.position.toArray(),...camera.quaternion.toArray(),camera.zoom,camera.near,camera.far]};scene.traverse(o=>{if(o.isMesh)__cBefore.objects.set(o,{material:o.material,castShadow:o.castShadow,visible:o.visible})});});
const rows=[];
for(const [hour,enabled] of [[15,false],[15,true],[22,false],[22,true]]){
 await p.evaluate(({hour,enabled})=>{__cityTime.set(hour);window.__cCutaway=enabled;__quantOffice.open();},{hour,enabled});
 await p.waitForFunction(()=>__quantOffice.state==='inside',{},{timeout:20000});await p.waitForTimeout(300);
 const data=await p.evaluate(async()=>{
  const {scene,renderer:r}=__mindCity,cam=__quantOffice.camera,g=r.getContext(),e=g.getExtension('EXT_disjoint_timer_query_webgl2'),debug=g.getExtension('WEBGL_debug_renderer_info');
  r.render(scene,cam);const base={...r.info.render};let gpu=[],submit=[];
  for(let i=0;i<8;i++){const q=e?g.createQuery():null;if(q)g.beginQuery(e.TIME_ELAPSED_EXT,q);const t=performance.now();r.render(scene,cam);submit.push(performance.now()-t);
   if(q){g.endQuery(e.TIME_ELAPSED_EXT);g.flush();for(let j=0;j<90&&!g.getQueryParameter(q,g.QUERY_RESULT_AVAILABLE);j++)await new Promise(r=>setTimeout(r,5));if(!g.getParameter(e.GPU_DISJOINT_EXT)&&g.getQueryParameter(q,g.QUERY_RESULT_AVAILABLE))gpu.push(g.getQueryParameter(q,g.QUERY_RESULT)/1e6);g.deleteQuery(q)}}
  const cameraPose=[...cam.position.toArray(),...cam.quaternion.toArray(),cam.zoom];
  return {stats:__quantOffice.stats,base,gpu,submit,cameraPose,gpuRenderer:debug?g.getParameter(debug.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER),clipping:r.localClippingEnabled};
 });
 await p.screenshot({path:path.join(dir,'office-'+hour+'-'+(enabled?'cut':'base')+'.png')});
 // Exercise actual orbit and restore, without moving the Mind graph.
 await p.mouse.move(700,470);await p.mouse.down();await p.mouse.move(840,490,{steps:10});await p.mouse.up();await p.waitForTimeout(350);
 await p.screenshot({path:path.join(dir,'orbit-'+hour+'-'+(enabled?'cut':'base')+'.png')});
 await p.keyboard.press('Escape');await p.waitForFunction(()=>__quantOffice.state==='idle',{},{timeout:20000});
 const restored=await p.evaluate(()=>{const {scene,renderer:r,camera}=__mindCity,s=__cBefore;let material=0,shadow=0,removed=0;
 for(const [o,v] of s.objects){if(o.material!==v.material)material++;if(o.castShadow!==v.castShadow)shadow++;if(!o.parent)removed++}
 const now=[...camera.position.toArray(),...camera.quaternion.toArray(),camera.zoom,camera.near,camera.far];return {material,shadow,removed,clip:r.localClippingEnabled===s.clipping,global:r.clippingPlanes===s.globalPlanes,delta:Math.max(...now.map((x,i)=>Math.abs(x-s.pose[i]))),retained:__quantOffice.stats.retainedMeshes,restored:__quantOffice.stats.materialsRestored}
 });
 assert.equal(restored.material,0);assert.equal(restored.shadow,0);assert.equal(restored.removed,0);assert.ok(restored.clip&&restored.global&&restored.restored);assert.ok(restored.delta<.001);assert.equal(restored.retained,0);
 rows.push({hour,enabled,...data,restored});console.log(JSON.stringify({hour,enabled,stats:data.stats,draws:data.base.calls,tris:data.base.triangles,gpu:data.gpu,restored}));
}
const result={rows,errors};fs.writeFileSync(path.join(dir,'cutaway-report.json'),JSON.stringify(result,null,2));assert.equal(errors.length,0);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
