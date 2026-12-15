#!/usr/bin/env node
const {baseUrl}=require('./e2e/base-url.cjs');
// Agent C: read-only measurement of served City. Does not rebuild or publish.
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {performance}=require('node:perf_hooks');
const {createHash}=require('node:crypto');
let pw; try{pw=require('playwright')}catch{
 const base=path.join(os.homedir(),'.npm','_npx');
 for(const d of fs.readdirSync(base)){
  try{pw=require(path.join(base,d,'node_modules','playwright'));break}catch{}
 }
}
if(!pw)throw Error('Playwright not available; set up local dependency');
const url=process.env.CITY_URL||baseUrl()+'/city.html?layout=real&hour=12&quality=city';
const duration=Number(process.env.CITY_SAMPLE_MS||4000);
const software=process.env.CITY_SOFTWARE==='1';
const out=process.env.CITY_REPORT||'/tmp/city-perf-baseline.json';
const browserPath=process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const quant=(a,p)=>{const s=[...a].sort((a,b)=>a-b);return s.length?Math.round(s[Math.min(s.length-1,Math.floor((s.length-1)*p))]*100)/100:null};
const summarize=a=>({n:a.length,median:quant(a,.5),p95:quant(a,.95),max:quant(a,1)});
(async()=>{
 const browser=await pw.chromium.launch({executablePath:browserPath,headless:false,args:software?['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']:['--enable-webgl','--ignore-gpu-blocklist','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
 const result={url,headless:false,softwareRequested:software,viewport:{width:1460,height:820,dpr:1},sampleMs:duration,phases:{},errors:[],failedAssets:[]};
 try{
  const page=await browser.newPage({viewport:{width:1460,height:820},deviceScaleFactor:1});
  page.on('pageerror',e=>result.errors.push(e.message.slice(0,300)));
  page.on('console',m=>{if(m.type()==='error')result.errors.push(m.text().slice(0,300))});
  page.on('response',r=>{if(r.status()>=400)result.failedAssets.push({path:new URL(r.url()).pathname,status:r.status()})});
  const dir=process.argv[2];
  if(dir){await page.route('**/city.html*',r=>r.fulfill({body:fs.readFileSync(path.join(dir,'city.html'),'utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js'),contentType:'text/html'}));await page.route('**/city/prototype.js*',r=>r.fulfill({path:path.join(dir,'prototype.js'),contentType:'text/javascript'}));}
  const started=performance.now();
  await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
  result.domContentLoadedMs=Math.round(performance.now()-started);
  await page.waitForFunction(()=>window.__mindCity&&window.__cityFlight,{},{timeout:120000,polling:150});
  result.sceneAvailableMs=Math.round(performance.now()-started);
  await page.waitForFunction(()=>window.__cityFlight.stats.ready&&!window.__cityFlight.flying&&document.querySelector('#loading').classList.contains('hidden'),{},{timeout:120000,polling:150});
  result.readyMs=Math.round(performance.now()-started);
  result.environment=await page.evaluate(()=>{
   const c=window.__mindCity,r=c.renderer,g=r.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');
   const entries=performance.getEntriesByType('resource').filter(x=>!new URL(x.name).pathname.startsWith('/api/'));
   return {version:c.version,bundle:[...document.querySelectorAll('script[type=module][src]')].map(s=>new URL(s.src).pathname),gpu:e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER),timerQuery:!!g.getExtension('EXT_disjoint_timer_query_webgl2'),assets:entries.length,assetTransferBytes:entries.reduce((a,x)=>a+x.transferSize,0),assetDecodedBytes:entries.reduce((a,x)=>a+x.decodedBodySize,0),flight:window.__cityFlight.stats,drawBuffer:[g.drawingBufferWidth,g.drawingBufferHeight]};
  });
  // Renderer hook is local to this isolated browser session. Timer queries are asynchronous.
  await page.evaluate(()=>{
   const r=window.__mindCity.renderer,g=r.getContext(),ext=g.getExtension('EXT_disjoint_timer_query_webgl2'),original=r.render;
   let current=null,pending=[],active=false;
   const poll=()=>{const disjoint=ext&&g.getParameter(ext.GPU_DISJOINT_EXT);if(disjoint)for(const p of pending)p.phase.disjoint=true;
    pending=pending.filter(p=>{if(disjoint||g.getQueryParameter(p.q,g.QUERY_RESULT_AVAILABLE)){if(!disjoint)p.phase.gpu.push(g.getQueryParameter(p.q,g.QUERY_RESULT)/1e6);g.deleteQuery(p.q);return false}return true})};
   r.render=function(...args){
    if(active||!current)return original.apply(this,args);
    active=true;const phase=current;if(ext)poll();let q=null;
    if(ext&&!phase.disjoint&&pending.length<6){q=g.createQuery();g.beginQuery(ext.TIME_ELAPSED_EXT,q)}
    const t=performance.now();try{return original.apply(this,args)}finally{
     phase.submit.push(performance.now()-t);
     if(q){g.endQuery(ext.TIME_ELAPSED_EXT);pending.push({q,phase})}
     const i=r.info.render;phase.calls.push(i.calls);phase.triangles.push(i.triangles);active=false;
    }
   };
   window.__cityBench={start(){current={submit:[],gpu:[],calls:[],triangles:[],frames:[],disjoint:false};return current},stop(){const phase=current;current=null;return phase},poll,restore(){current=null;r.render=original;for(const p of pending)g.deleteQuery(p.q);pending=[]}};
  });
  const sample=async(name,action=null,dest=null)=>{
   const data=await page.evaluate(async({duration,action,dest})=>{
    const f=window.__cityFlight,c=window.__mindCity,b=window.__cityBench;
    const a=b.start();if(action==='fly')f.fly(dest);
    const begin=performance.now();let last=null;
    await new Promise(resolve=>{function tick(now){if(last!==null)a.frames.push(now-last);last=now;if(action==='fly'?(!f.flying&&f.mode===dest&&a.frames.length>1)||now-begin>35000:now-begin>=duration)resolve();else requestAnimationFrame(tick)}requestAnimationFrame(tick)});
    const elapsed=performance.now()-begin;b.stop();
    // Allow outstanding queries to resolve without a synchronous GPU wait.
    await new Promise(resolve=>{let n=0;function tick(){b.poll();if(++n<12)requestAnimationFrame(tick);else resolve()}requestAnimationFrame(tick)});
    return {...a,elapsed,span:f.stats.span,mode:f.mode,lod:c.perf.lod,quality:c.perf.quality,night:window.__cityTime?.night,overview:f.useOverview(),flight:action==='fly'?f.stats.lastCompletedFlight:null,trace:action==='fly'?f.trace.slice(0,15):[]};
   },{duration,action,dest});
   const {frames,submit,gpu,calls,triangles,...meta}=data;
   result.phases[name]={...meta,fps:frames.length?Math.round(1000*frames.length/frames.reduce((a,b)=>a+b,0)*10)/10:null,frameMs:summarize(frames),renderSubmitMs:summarize(submit),gpuMs:meta.disjoint?null:summarize(gpu),drawCalls:summarize(calls),triangles:summarize(triangles)};
   console.log(name,JSON.stringify(result.phases[name]));
   fs.writeFileSync(out,JSON.stringify(result,null,2));
  };
  const scripts=result.environment.bundle;result.bundleHashes={};for(const script of scripts){const response=await page.request.get(new URL(script,url).href);if(response.ok())result.bundleHashes[script]=createHash('sha256').update(await response.body()).digest('hex')}
  console.log('ready',JSON.stringify({sceneAvailableMs:result.sceneAvailableMs,readyMs:result.readyMs,environment:result.environment}));
  await sample('overviewDay');
  await page.evaluate(()=>__cityNick.enter(-26,14.2));await page.waitForTimeout(500);await sample('nickIdle');
  await page.keyboard.down('w');try{await sample('nickWalk')}finally{await page.keyboard.up('w')}
  await page.evaluate(()=>__cityTime.set(22));await page.waitForTimeout(500);await page.keyboard.down('w');try{await sample('nickNightWalk')}finally{await page.keyboard.up('w')}
  await page.evaluate(()=>__cityNick.leave());
  await page.evaluate(()=>window.__cityBench.restore());
 }catch(e){result.failure=String(e);process.exitCode=1;console.error(result.failure)}finally{await browser.close();fs.writeFileSync(out,JSON.stringify(result,null,2));console.log('report',out)}
})().catch(e=>{console.error(e);process.exitCode=1});
