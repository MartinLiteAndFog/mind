const {baseUrl}=require('./e2e/base-url.cjs');
// Agent C: compare frozen v61 source bundles, intercept only isolated browser.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {performance}=require('node:perf_hooks'),{createHash}=require('node:crypto');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
const dir=process.argv[2];if(!dir||!pw)throw Error('snapshot dir required');
const html=fs.readFileSync(path.join(dir,'city.html'),'utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js');
(async()=>{const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});const results=[],pixels={};
try{for(const mode of ['base','cached','cached','base','fallback','island']){
const page=await browser.newPage({viewport:{width:1250,height:800},deviceScaleFactor:1});
let errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico')&&!m.location().url.includes('manhattan-cache-v2-'))errors.push(m.text().slice(0,200))});
await page.route('**/city.html*',r=>r.fulfill({body:html,contentType:'text/html'}));
await page.route('**/city/prototype.js*',r=>r.fulfill({path:path.join(dir,mode==='base'?'base.js':'cached.js'),contentType:'text/javascript'}));
await page.route('**/city/manhattan-cache-v2-*',r=>mode==='fallback'?r.fulfill({status:200,body:'invalid gzip'}):r.fulfill({path:path.join(dir,'assets',fs.readdirSync(path.join(dir,'assets')).find(n=>n.startsWith('manhattan-cache-v2-'))),contentType:'application/octet-stream'}));
const t=performance.now();
await page.goto(baseUrl()+'/city.html?layout=real&hour=12&quality=city'+(mode==='island'?'#manhattan':'#madison'),{waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>window.__mindCity&&window.__cityFlight,{},{timeout:120000,polling:100});
const sceneMs=Math.round(performance.now()-t);
await page.waitForFunction(()=>window.__cityFlight?.stats.ready&&!window.__cityFlight.flying&&document.querySelector('#loading').classList.contains('hidden'),{},{timeout:120000,polling:100});
const readyMs=Math.round(performance.now()-t);
const stats=await page.evaluate(()=>window.__cityFlight.stats);
if(stats.buildings!==44539||stats.tiles!==289||stats.farBatchCount!==36||stats.triangles!==919335||stats.farTriangles!==646759)throw Error('geometry mismatch '+JSON.stringify(stats));
if((mode==='cached'||mode==='island')&&!stats.cacheUsed)throw Error('cache not used');
if(mode==='fallback'&&stats.cacheUsed)throw Error('fallback failed');
if(mode==='island'&&(!stats.proxyVisible||stats.detailVisible))throw Error('direct island wrong visibility');
if(mode!=='island'){await page.evaluate(()=>window.__cityFlight.fly('island'));await page.waitForFunction(()=>!window.__cityFlight.flying&&window.__cityFlight.mode==='island',{},{timeout:60000})}
const frame=await page.evaluate(()=>{const {renderer:r,scene,camera}=window.__mindCity,g=r.getContext();r.shadowMap.needsUpdate=false;r.render(scene,camera);const a=new Uint8Array(g.drawingBufferWidth*g.drawingBufferHeight*4);g.readPixels(0,0,g.drawingBufferWidth,g.drawingBufferHeight,g.RGBA,g.UNSIGNED_BYTE,a);let s='';for(let i=0;i<a.length;i+=16384)s+=String.fromCharCode(...a.subarray(i,i+16384));return {raw:btoa(s),draws:r.info.render.calls,tris:r.info.render.triangles}});
const buf=Buffer.from(frame.raw,'base64');delete frame.raw;
let diff=null;if(mode==='base'&&!pixels.base)pixels.base=buf;else if(mode!=='island'&&pixels.base){let n=0,max=0;for(let i=0;i<buf.length;i+=4){let d=0;for(let j=0;j<3;j++)d=Math.max(d,Math.abs(buf[i+j]-pixels.base[i+j]));if(d)n++;max=Math.max(max,d)}diff={pixels:n,maxDelta:max}}
await page.evaluate(()=>window.__cityTime.set(22));await page.waitForTimeout(300);
await page.evaluate(()=>window.__cityFlight.fly('street'));await page.waitForFunction(()=>!window.__cityFlight.flying&&window.__cityFlight.mode==='street',{},{timeout:60000});
const back=await page.evaluate(()=>window.__cityFlight.stats);if(back.proxyVisible||!back.detailVisible)throw Error('return visibility');
const result={mode,sceneMs,readyMs,afterSceneMs:readyMs-sceneMs,geometryLoadMs:stats.geometryLoadMs??null,cacheUsed:stats.cacheUsed??false,frame,diff,errors,version:await page.evaluate(()=>window.__mindCity.version)};
if(errors.length)throw Error(errors.join('; '));
results.push(result);fs.writeFileSync('/tmp/city-c-cache-test.json',JSON.stringify(results,null,2));console.log(JSON.stringify(result));await page.close();
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
