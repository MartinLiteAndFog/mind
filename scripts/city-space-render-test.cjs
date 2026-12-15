const {baseUrl}=require('./e2e/base-url.cjs');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
const dir=process.argv[2];if(!dir||!pw)throw Error('snapshot dir required');
(async()=>{const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
try{const p=await browser.newPage({viewport:{width:1250,height:800},deviceScaleFactor:1});
let errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errors.push(m.text().slice(0,1000))});
const html=fs.readFileSync(path.join(dir,'city.html'),'utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js');
await p.route('**/city.html*',r=>r.fulfill({body:html,contentType:'text/html'}));await p.route('**/city/prototype.js*',r=>r.fulfill({path:path.join(dir,'review.js'),contentType:'text/javascript'}));
await p.goto(baseUrl()+'/city.html?layout=real&quality=city&hour=13',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>window.__cSpaceTest&&window.__cityFlight?.stats.ready&&!window.__cityFlight.flying,{},{timeout:120000});
await p.locator('#pause').click();
const result=await p.evaluate(()=>{
 const {scene,renderer:r,camera:originalCamera,version}=window.__mindCity,{geometry,controller:c,cameraFor}=window.__cSpaceTest;
 const g=r.getContext(),debug=g.getExtension('WEBGL_debug_renderer_info'),ids=c.supportedIds;
 if(ids.length!==2)throw Error('Expected two supported rooms: '+JSON.stringify(ids));
 const root=scene.getObjectByName('18 East 23rd Street · reference facade'),local=new Set();root.traverse(o=>local.add(o));
 const before=new Map();scene.traverse(o=>{if(o.isMesh)before.set(o,{geometry:o.geometry,material:o.material})});
 const cameraState=JSON.stringify(originalCamera.toJSON()),clipping=r.clippingPlanes,localClipping=r.localClippingEnabled,shadowAuto=r.shadowMap.autoUpdate;
 const scenes=[],snapshots={};
 const capture=()=>{const pixels=new Uint8Array(g.drawingBufferWidth*g.drawingBufferHeight*4);g.readPixels(0,0,g.drawingBufferWidth,g.drawingBufferHeight,g.RGBA,g.UNSIGNED_BYTE,pixels);return pixels};
 function draw(camera){const t=performance.now();r.render(scene,camera);return {cpuMs:performance.now()-t,calls:r.info.render.calls,tris:r.info.render.triangles,shadowDirty:r.shadowMap.needsUpdate}}
 const diff=(a,b)=>{let n=0,max=0;for(let i=0;i<a.length;i+=4){let d=0;for(let j=0;j<3;j++)d=Math.max(d,Math.abs(a[i+j]-b[i+j]));if(d)n++;max=Math.max(max,d)}return {pixels:n,max}};
 function verify(closed){let changes=0,foreign=0,materials=0;for(const [o,v] of before){if(o.geometry!==v.geometry){changes++;if(!local.has(o))foreign++;}if(o.material!==v.material)materials++;}if(foreign||materials||closed&&changes)throw Error('Unexpected mesh change');if(r.clippingPlanes!==clipping||r.localClippingEnabled!==localClipping||r.shadowMap.autoUpdate!==shadowAuto)throw Error('Global render state changed');return changes;}
 for(const [name,hour] of [['day',13],['night',22]]){
  window.__cityTime.set(hour);
  for(const [i,id] of ids.entries()){
   const cam=cameraFor(id);r.shadowMap.needsUpdate=true;draw(cam);const base=draw(cam),a=capture();
   snapshots[name+'-L'+(i+1)+'-closed']=r.domElement.toDataURL('image/png');
   const start=performance.now();if(!c.open(id)||!r.shadowMap.needsUpdate)throw Error('open/dirty failed');const openMs=performance.now()-start;
   const changed=verify(false);const openShadow=draw(cam),opened=draw(cam),b=capture();
   snapshots[name+'-L'+(i+1)+'-open']=r.domElement.toDataURL('image/png');
   if(openShadow.shadowDirty)throw Error('Shadow invalidation not consumed');
   if(c.open('bad-id')||c.activeId!==id||geometry.activeId!==id)throw Error('invalid id changed state');
   if(!c.close()||!r.shadowMap.needsUpdate)throw Error('close/dirty failed');
   verify(true);const closeShadow=draw(cam),closed=draw(cam),z=capture();
   if(closeShadow.shadowDirty)throw Error('close shadow not consumed');
   scenes.push({name,id,base,opened,closed,openMs,changed,openShadow,closeShadow,openPixels:diff(a,b),restoredPixels:diff(a,z)});
  }
 }
 const cam=cameraFor(ids[0]);cam.fov=65;cam.position.z+=2.6;cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
 if(!c.open(ids[0]))throw Error('direct switch L1');
 draw(cam);snapshots['day-or-night-close-view-L1']=r.domElement.toDataURL('image/png');
 if(!c.open(ids[1])||c.activeId!==ids[1]||geometry.activeId!==ids[1])throw Error('direct switch L2');
 draw(cam);if(!c.close())throw Error('direct switch close');draw(cam);verify(true);
 const memoryBefore={...r.info.memory},cacheBefore=geometry.stats;
 for(let i=0;i<12;i++){if(!c.open(ids[i%2]))throw Error('cycle open');draw(cam);if(!c.close())throw Error('cycle close');draw(cam);verify(true)}
 const memoryAfter={...r.info.memory},cacheAfter=geometry.stats;
 if(JSON.stringify(originalCamera.toJSON())!==cameraState)throw Error('Original camera changed');
 if(memoryAfter.geometries!==memoryBefore.geometries||memoryAfter.textures!==memoryBefore.textures||cacheAfter.cachedGeometries!==cacheBefore.cachedGeometries)throw Error('Resource growth');
 return {version,gpu:debug?g.getParameter(debug.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER),ids,scenes,memoryBefore,memoryAfter,cacheBefore,cacheAfter,snapshots,originalCameraUnchanged:true};
});
for(const [name,png] of Object.entries(result.snapshots))fs.writeFileSync(path.join(dir,name+'.png'),Buffer.from(png.split(',')[1],'base64'));delete result.snapshots;
result.errors=errors;fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));if(errors.length)process.exitCode=1;
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
