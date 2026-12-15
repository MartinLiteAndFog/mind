const {baseUrl}=require('./e2e/base-url.cjs');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
const dir=process.argv[2];if(!dir||!pw)throw Error('snapshot dir required');
(async()=>{const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
try{const p=await browser.newPage({viewport:{width:1250,height:800},deviceScaleFactor:1});
let errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errors.push(m.text().slice(0,200))});
const html=fs.readFileSync(path.join(dir,'city.html'),'utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js');
await p.route('**/city.html*',r=>r.fulfill({body:html,contentType:'text/html'}));await p.route('**/city/prototype.js*',r=>r.fulfill({path:path.join(dir,'prototype.js'),contentType:'text/javascript'}));
await p.goto(baseUrl()+'/city.html?layout=real&quality=city&hour=13',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>window.__cShadows&&window.__cityFlight?.stats.ready&&!window.__cityFlight.flying&&window.__mindCity.live.mode==='live',{},{timeout:120000});
await p.locator('#pause').click();
const result=await p.evaluate(async()=>{
 const {scene,renderer:r,camera,version}=__mindCity,g=r.getContext(),e=g.getExtension('EXT_disjoint_timer_query_webgl2'),debug=g.getExtension('WEBGL_debug_renderer_info');
 const c=__cShadows,phases=[],images={};const source=c.roots.map(o=>o.position.toArray());
 function render(cam,enabled){window.__cShadowEnabled=enabled;c.update();r.render(scene,cam);const a=new Uint8Array(g.drawingBufferWidth*g.drawingBufferHeight*4);g.readPixels(0,0,g.drawingBufferWidth,g.drawingBufferHeight,g.RGBA,g.UNSIGNED_BYTE,a);return {a,draws:r.info.render.calls,tris:r.info.render.triangles,count:c.mesh.count,png:r.domElement.toDataURL('image/png')}}
 function diff(a,b){let changed=0,darkened=0,lightened=0,max=0;for(let i=0;i<a.length;i+=4){const d=b[i]+b[i+1]+b[i+2]-a[i]-a[i+1]-a[i+2];if(d){changed++;if(d<0)darkened++;else lightened++;max=Math.max(max,Math.abs(d))}}return {changed,darkened,lightened,max}}
 for(const [label,hour] of [['day',13],['night',22]]){
  __cityTime.set(hour);
  for(const [view,eye,target] of [['east',[-24,2.4,12.5],[8,1.4,13.4]],['west',[6,2.2,12.5],[-25,1.5,13.4]]]){
   const cam=__cityNick.camera.clone();cam.position.fromArray(eye);cam.lookAt(...target);cam.fov=65;cam.aspect=1250/800;cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
   r.shadowMap.needsUpdate=true;r.render(scene,cam);
   const a=render(cam,false),b=render(cam,true);
   images[label+'-'+view+'-before']=a.png;images[label+'-'+view+'-after']=b.png;
   phases.push({label,view,stats:c.stats(),before:{draws:a.draws,tris:a.tris,count:a.count},after:{draws:b.draws,tris:b.tris,count:b.count},pixels:diff(a.a,b.a)});
  }
 }
 const timing={old:[],new:[]},gpu={old:[],new:[]};
 for(let i=0;i<8;i++)for(const enabled of i%2?[true,false]:[false,true]){
  window.__cShadowEnabled=enabled;
  const start=performance.now();for(let j=0;j<20;j++)c.update();timing[enabled?'new':'old'].push((performance.now()-start)/20);
  if(e){const q=g.createQuery();g.beginQuery(e.TIME_ELAPSED_EXT,q);r.render(scene,camera);g.endQuery(e.TIME_ELAPSED_EXT);g.flush();for(let j=0;j<60&&!g.getQueryParameter(q,g.QUERY_RESULT_AVAILABLE);j++)await new Promise(r=>setTimeout(r,5));if(!g.getParameter(e.GPU_DISJOINT_EXT)&&g.getQueryParameter(q,g.QUERY_RESULT_AVAILABLE))gpu[enabled?'new':'old'].push(g.getQueryParameter(q,g.QUERY_RESULT)/1e6);g.deleteQuery(q)}
 }
 window.__cShadowEnabled=true;c.update();
 return {version,gpuRenderer:debug?g.getParameter(debug.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER),phases,timing,gpu,rootPositionsUnchanged:source.every((v,i)=>v.every((x,j)=>x===c.roots[i].position.toArray()[j])),images};
});
for(const [k,v] of Object.entries(result.images))fs.writeFileSync(path.join(dir,k+'.png'),Buffer.from(v.split(',')[1],'base64'));delete result.images;
result.errors=errors;fs.writeFileSync(path.join(dir,'shadow-report.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));if(errors.length)process.exitCode=1;
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
