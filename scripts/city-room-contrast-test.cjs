const {baseUrl}=require('./e2e/base-url.cjs');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
const dir=process.argv[2];if(!dir||!pw)throw Error('snapshot dir required');
(async()=>{
 const b=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:1250,height:800},deviceScaleFactor:1});
 let errors=[],warnings=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errors.push(m.text().slice(0,1000));if(m.type()==='warning'&&/Connected storefront|attribute|shader/i.test(m.text()))warnings.push(m.text().slice(0,500))});
 try{
 const html=fs.readFileSync(path.join(dir,'city.html'),'utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js');
 await p.route('**/city.html*',r=>r.fulfill({body:html,contentType:'text/html'}));await p.route('**/city/prototype.js*',r=>r.fulfill({path:path.join(dir,'review.js'),contentType:'text/javascript'}));
 await p.goto(baseUrl()+'/city.html?layout=real&view=retail&quality=city&hour=13',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.__cityFlight?.stats.ready&&!window.__cityFlight.flying&&document.querySelector('#loading').classList.contains('hidden'),{},{timeout:120000});
 await p.locator('#pause').click();
 const info=await p.evaluate(()=>{const c=window.__mindCity;return {version:c.version,cache:window.__cityFlight.stats.cacheUsed,rooms:window.__cityLighting.rooms}});
 const result={info,phases:{},errors,warnings};
 async function phase(name,hour,angle){
  await p.evaluate(h=>window.__cityTime.set(h),hour);await p.waitForTimeout(250);
  const out=await p.evaluate(async({angle})=>{
   const {scene,renderer:r,camera}=window.__mindCity,g=r.getContext(),e=g.getExtension('EXT_disjoint_timer_query_webgl2');
   const c=camera.clone();c.position.set(1+angle*8,3.8,2);c.lookAt(1,1.8,17.47);const h=12,w=h*g.drawingBufferWidth/g.drawingBufferHeight;c.top=h/2;c.bottom=-h/2;c.left=-w/2;c.right=w/2;c.zoom=1;c.near=.1;c.far=8000;c.updateProjectionMatrix();c.updateMatrixWorld(true);
   r.shadowMap.needsUpdate=false;r.render(scene,c);const png=r.domElement.toDataURL('image/png');const draws=r.info.render.calls,tris=r.info.render.triangles;
   let gpu=[],submit=[],disjoint=false;
   for(let i=0;i<8;i++){
    const q=e?g.createQuery():null;if(q)g.beginQuery(e.TIME_ELAPSED_EXT,q);
    const t=performance.now();r.render(scene,c);submit.push(performance.now()-t);
    if(q){g.endQuery(e.TIME_ELAPSED_EXT);g.flush();for(let j=0;j<100&&!g.getQueryParameter(q,g.QUERY_RESULT_AVAILABLE);j++)await new Promise(r=>setTimeout(r,5));if(g.getParameter(e.GPU_DISJOINT_EXT))disjoint=true;if(g.getQueryParameter(q,g.QUERY_RESULT_AVAILABLE))gpu.push(g.getQueryParameter(q,g.QUERY_RESULT)/1e6);g.deleteQuery(q)}
   }
   const median=a=>a.length?[...a].sort((a,b)=>a-b)[Math.floor(a.length/2)]:null;
   return {png,draws,tris,gpu,median:disjoint?null:median(gpu),submit:median(submit),disjoint};
  },{angle});
  fs.writeFileSync(path.join(dir,name+'.png'),Buffer.from(out.png.split(',')[1],'base64'));delete out.png;result.phases[name]=out;console.log(name,JSON.stringify(out));
 }
 await phase('before-day',13,0);await phase('before-night',22,0);await phase('before-oblique',22,1);
 result.candidate=await p.evaluate(()=>{const contrast=window.__cApplyShop(),stats=window.__cShop,scene=window.__mindCity.scene;
  const report={stats,contrast,patchedMeshes:0,missingAttribute:0,mixedTriangles:0,activeTriangles:0,unconnectedTriangles:0,invalidValues:0,profiles:{}};
  scene.traverse(o=>{if(!o.isMesh||Array.isArray(o.material)||!o.material.customProgramCacheKey?.().includes('connected-shop-room'))return;report.patchedMeshes++;
   const a=o.geometry.getAttribute('cityShopRoom'),room=o.geometry.getAttribute('cityRoom');if(!a){report.missingAttribute++;return}
   for(let i=0;i<a.count;i+=3){let valid=0;for(let j=0;j<3;j++){const v=a.getY(i+j),u=a.getX(i+j);if(v>=0){valid++;const pr=room.getW(i+j);report.profiles[pr]=(report.profiles[pr]||0)+1}if(!Number.isFinite(v)||!Number.isFinite(u)||u<0||u>1)report.invalidValues++}if(valid===3)report.activeTriangles++;else if(valid)report.mixedTriangles++;else report.unconnectedTriangles++}
  });return report;
 });
 console.log('candidate',JSON.stringify(result.candidate));
 await phase('after-day',13,0);await phase('after-night',22,0);await phase('after-oblique',22,1);
 fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify(result,null,2));console.log('done',JSON.stringify({info,errors,warnings,dir}));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
