const {baseUrl}=require('./e2e/base-url.cjs');
// Isolated comparison of frozen source bundles; does not modify or publish City.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {performance}=require('node:perf_hooks'),{createHash}=require('node:crypto');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
const dir=process.argv[2];if(!dir||!pw)throw Error('Usage: node scripts/city-batch-test.cjs <dir containing base.js, batched.js, batched-preload.js>');
const html=fs.readFileSync('city.html','utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js');
const digest=a=>createHash('sha256').update(a).digest('hex');
const median=a=>a.length?[...a].sort((a,b)=>a-b)[Math.floor(a.length/2)]:null;
(async()=>{
 const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
 const results={},basePixels={};
 try{
 for(const variant of ['base','batched','batched-preload']){
  const page=await browser.newPage({viewport:{width:1460,height:820},deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errors.push(m.text().slice(0,200))});
  await page.route('**/city.html*',r=>r.fulfill({body:html,contentType:'text/html'}));
  await page.route('**/city/prototype.js*',r=>r.fulfill({path:path.join(dir,variant+'.js'),contentType:'text/javascript'}));
  await page.addInitScript(()=>{window.__loadTrace={gaps:[],last:0};function tick(t){const a=window.__loadTrace;if(window.__mindCity&&!window.__cityFlight?.stats.ready){if(a.last)a.gaps.push(t-a.last);a.last=t}else a.last=0;requestAnimationFrame(tick)}requestAnimationFrame(tick)});
  const t=performance.now();
  await page.goto(baseUrl()+'/city.html?layout=real&hour=12&quality=city');
  await page.waitForFunction(()=>window.__mindCity&&window.__cityFlight,{},{timeout:120000});
  const sceneMs=Math.round(performance.now()-t);
  await page.waitForFunction(()=>window.__cityFlight?.stats.ready&&!window.__cityFlight.flying&&document.querySelector('#loading').classList.contains('hidden'),{},{timeout:120000});
  const readyMs=Math.round(performance.now()-t);
  const info=await page.evaluate(()=>{const r=window.__mindCity.renderer,g=r.getContext(),e=g.getExtension('WEBGL_debug_renderer_info'),a=window.__loadTrace.gaps;return {version:window.__mindCity.version,gpu:e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER),stats:window.__cityFlight.stats,gaps:a,buffer:[g.drawingBufferWidth,g.drawingBufferHeight]}});
  const result={sha:digest(fs.readFileSync(path.join(dir,variant+'.js'))),sceneMs,readyMs,afterSceneMs:readyMs-sceneMs,loadGapMax:Math.max(0,...info.gaps),loadGapMedian:median(info.gaps),info:{...info,gaps:undefined},phases:{},errors};
  async function measure(name,pixels=false){
   const data=await page.evaluate(async({pixels})=>{
    const f=window.__cityFlight,{renderer:r,scene,camera:c}=window.__mindCity,g=r.getContext(),e=g.getExtension('EXT_disjoint_timer_query_webgl2');
    r.shadowMap.needsUpdate=false;r.render(scene,c);
    const draws=r.info.render.calls,tris=r.info.render.triangles;
    let raw=null;if(pixels){const a=new Uint8Array(g.drawingBufferWidth*g.drawingBufferHeight*4);g.readPixels(0,0,g.drawingBufferWidth,g.drawingBufferHeight,g.RGBA,g.UNSIGNED_BYTE,a);let s='';for(let i=0;i<a.length;i+=16384)s+=String.fromCharCode(...a.subarray(i,i+16384));raw=btoa(s)}
    let gpu=[],submit=[],disjoint=false;
    for(let i=0;i<8;i++){
     if(e&&g.getParameter(e.GPU_DISJOINT_EXT))disjoint=true;
     const q=e?g.createQuery():null;if(q)g.beginQuery(e.TIME_ELAPSED_EXT,q);
     const t=performance.now();r.render(scene,c);submit.push(performance.now()-t);if(q){g.endQuery(e.TIME_ELAPSED_EXT);g.flush();for(let j=0;j<100&&!g.getQueryParameter(q,g.QUERY_RESULT_AVAILABLE);j++)await new Promise(r=>setTimeout(r,5));if(g.getQueryParameter(q,g.QUERY_RESULT_AVAILABLE))gpu.push(g.getQueryParameter(q,g.QUERY_RESULT)/1e6);g.deleteQuery(q)}else await new Promise(r=>requestAnimationFrame(r));
    }
    return {draws,tris,span:f.stats.span,far:f.stats.farTiles,proxy:f.stats.proxyVisible,detail:f.stats.detailVisible,gpu,submit,disjoint,raw};
   },{pixels});
   if(data.raw){const buf=Buffer.from(data.raw,'base64');delete data.raw;if(variant==='base')basePixels[name]=buf;else{let diff=0,max=0;const old=basePixels[name];if(old.length!==buf.length)throw Error('pixel buffer length');for(let i=0;i<buf.length;i+=4){let d=0;for(let j=0;j<3;j++)d=Math.max(d,Math.abs(buf[i+j]-old[i+j]));if(d)diff++;max=Math.max(max,d)}data.pixelDifference={pixels:diff,maxDelta:max}}}
   data.gpuMedianMs=data.disjoint?null:median(data.gpu);data.submitMedianMs=median(data.submit);result.phases[name]=data;
  }
  await measure('street');await page.evaluate(()=>window.__cityFlight.fly('island'));
  await page.waitForFunction(()=>!window.__cityFlight.flying&&window.__cityFlight.mode==='island',{},{timeout:60000});
  result.flightOut=await page.evaluate(()=>window.__cityFlight.stats.lastCompletedFlight);
  await measure('island',true);
  await page.evaluate(()=>{const c=window.__mindCity.camera;c.zoom*=3;c.updateProjectionMatrix()});await page.waitForTimeout(300);
  await measure('mid',true);
  await page.evaluate(()=>window.__cityFlight.fly('street'));
  await page.waitForFunction(()=>!window.__cityFlight.flying&&window.__cityFlight.mode==='street',{},{timeout:60000});
  result.flightIn=await page.evaluate(()=>window.__cityFlight.stats.lastCompletedFlight);
  await measure('return');
  if(errors.length)throw Error(errors.join('; '));
  results[variant]=result;fs.writeFileSync('/tmp/city-c-batch-test.json',JSON.stringify(results,null,2));
  console.log(variant,JSON.stringify({sceneMs,readyMs,afterSceneMs:result.afterSceneMs,loadGapMax:result.loadGapMax,stats:info.stats,phases:Object.fromEntries(Object.entries(result.phases).map(([k,v])=>[k,{draws:v.draws,tris:v.tris,gpu:v.gpuMedianMs,submit:v.submitMedianMs,pixelDifference:v.pixelDifference}]))}));
  await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
