const {baseUrl}=require('./e2e/base-url.cjs');
// Agent C: frozen-source bundle only, no write to served files.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {performance}=require('node:perf_hooks'),{createHash}=require('node:crypto');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
const dir=process.argv[2];if(!dir||!pw)throw Error('Usage: node scripts/city-material-warmup-test.cjs <snapshot-dir>');
const html=fs.readFileSync(path.join(dir,'city.html'),'utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js');
const median=a=>a.length?[...a].sort((a,b)=>a-b)[Math.floor(a.length/2)]:null;
const configs=process.env.CITY_C_VARIANTS?process.env.CITY_C_VARIANTS.split(','):['base','finish','glazing','both'];
(async()=>{
 const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
 const results={};
 try{for(const key of configs){
  const flags=({base:'',finish:'&cFinishes=1',glazing:'&cGlazing=1',both:'&cFinishes=1&cGlazing=1',candidate:'&cFinishes=1&cGlazing=1'})[key];
  if(flags===undefined)throw Error('Unknown variant '+key);
  const bundle=path.join(dir,key==='candidate'?'candidate.js':'profile.js');
  const page=await browser.newPage({viewport:{width:1250,height:800},deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errors.push(m.text().slice(0,200))});
  await page.route('**/city.html*',r=>r.fulfill({body:html,contentType:'text/html'}));
  await page.route('**/city/prototype.js*',r=>r.fulfill({path:bundle,contentType:'text/javascript'}));
  await page.addInitScript(()=>{window.__cLoadGaps=[];let last=0;function tick(now){if(window.__mindCity&&!window.__cityFlight?.stats.ready){if(last)window.__cLoadGaps.push(now-last);last=now}else last=0;requestAnimationFrame(tick)}requestAnimationFrame(tick)});
  const started=performance.now();
  await page.goto(baseUrl()+'/city.html?layout=real&view=facades&hour=13&quality=city'+flags);
  await page.waitForFunction(()=>window.__mindCity&&window.__cityFlight,{},{timeout:120000});
  const sceneMs=Math.round(performance.now()-started);
  await page.waitForFunction(()=>window.__cityFlight?.stats.ready&&!window.__cityFlight.flying&&document.querySelector('#loading').classList.contains('hidden'),{},{timeout:120000});
  const readyMs=Math.round(performance.now()-started);
  await page.locator('#pause').click();
  const result={sceneMs,readyMs,loadGaps:await page.evaluate(()=>window.__cLoadGaps),sha:createHash('sha256').update(fs.readFileSync(bundle)).digest('hex'),profile:await page.evaluate(()=>window.__cWarmProfile),materials:await page.evaluate(()=>({finishes:window.__cityArchitecture,glazing:window.__cityGlazing,lighting:window.__cityLighting?.rooms})),phases:{},errors};
  for(const [name,hour] of [['day',13],['night',22]]){
   await page.evaluate(h=>window.__cityTime.set(h),hour);await page.waitForTimeout(500);
   const v=await page.evaluate(async()=>{
    const {renderer:r,scene,camera:c}=window.__mindCity,g=r.getContext(),e=g.getExtension('EXT_disjoint_timer_query_webgl2');
    r.shadowMap.needsUpdate=false;r.render(scene,c);
    const draws=r.info.render.calls,tris=r.info.render.triangles;
    let gpu=[],submit=[],disjoint=false;
    for(let i=0;i<16;i++){
     if(e&&g.getParameter(e.GPU_DISJOINT_EXT))disjoint=true;
     const q=e?g.createQuery():null;if(q)g.beginQuery(e.TIME_ELAPSED_EXT,q);
     const t=performance.now();r.render(scene,c);submit.push(performance.now()-t);
     if(q){g.endQuery(e.TIME_ELAPSED_EXT);g.flush();for(let j=0;j<100&&!g.getQueryParameter(q,g.QUERY_RESULT_AVAILABLE);j++)await new Promise(r=>setTimeout(r,5));if(g.getQueryParameter(q,g.QUERY_RESULT_AVAILABLE))gpu.push(g.getQueryParameter(q,g.QUERY_RESULT)/1e6);g.deleteQuery(q)}else await new Promise(r=>requestAnimationFrame(r));
    }
    const debug=g.getExtension('WEBGL_debug_renderer_info');
    return {draws,tris,gpu,submit,disjoint,night:window.__cityTime.night,span:window.__cityFlight.stats.span,renderer:debug?g.getParameter(debug.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER),memory:{...r.info.memory},programs:r.info.programs?.length};
   });
   result.phases[name]={...v,gpuMedianMs:v.disjoint?null:median(v.gpu),submitMedianMs:median(v.submit)};
  }
  results[key]=result;
  fs.writeFileSync('/tmp/city-c-warmup-profile-'+configs.join('-')+'.json',JSON.stringify(results,null,2));
  console.log(key,JSON.stringify({sceneMs,readyMs,profile:result.profile,materials:result.materials,phases:Object.fromEntries(Object.entries(result.phases).map(([k,v])=>[k,{draws:v.draws,tris:v.tris,gpu:v.gpuMedianMs,submit:v.submitMedianMs,programs:v.programs,memory:v.memory}])),errors}));
  await page.close();
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
