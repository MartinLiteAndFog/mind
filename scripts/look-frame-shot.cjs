#!/usr/bin/env node
const {baseUrl}=require('./e2e/base-url.cjs');
// Look-Team frame: wie look-shot.cjs, zusaetzlich --query 'a=1&b=2' (an die URL), --eval datei.js (Ausdruck wird je Ansicht ausgewertet, Ergebnis in report.poses[x].probe)
// und --hour-day 12. Nutzt dieselbe Sperre /tmp/city-look-browser.lock. Liest nur; baut und veroeffentlicht nichts.
// Ansichten: overviewDay, streetDay, streetNight, overviewNight. Ein Browser zur Zeit (Sperre), headless mit echter GPU.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
let pw;try{pw=require('playwright')}catch{const b=path.join(os.homedir(),'.npm','_npx');for(const d of fs.readdirSync(b)){try{pw=require(path.join(b,d,'node_modules','playwright'));break}catch{}}}
if(!pw)throw Error('Playwright fehlt');
const a=process.argv.slice(2),pkg=a[0],out=a[1];if(!pkg||!out){console.error('usage: look-shot.cjs <paket|base> <out> [--off] [--dpr n] [--poses ..]');process.exit(1)}
const opt=k=>{const i=a.indexOf(k);return i<0?null:a[i+1]},off=a.includes('--off'),dpr=Number(opt('--dpr')||1),nightHour=Number(opt('--hour-night')||21.5);
const poses=(opt('--poses')||'overviewDay,streetDay,streetNight,overviewNight').split(',');
const page0=pkg==='base'?'city.html':'city-look-'+pkg+'.html';
const dayHour=Number(opt('--hour-day')||12),extra=opt('--query')?'&'+opt('--query'):'',probeSrc=opt('--eval')?fs.readFileSync(opt('--eval'),'utf8'):null;
const url=`${baseUrl()}/${page0}?layout=real&hour=${dayHour}&quality=${opt('--quality')||'auto'}${off?'&look=off':''}${extra}`;
const LOCK='/tmp/city-look-browser.lock';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const q=(v,p)=>{const s=[...v].sort((x,y)=>x-y);return s.length?+s[Math.min(s.length-1,Math.floor((s.length-1)*p))].toFixed(2):null};
(async()=>{
 for(let i=0;;i++){try{fs.mkdirSync(LOCK);break}catch{try{if(Date.now()-fs.statSync(LOCK).mtimeMs>6*60e3)fs.rmdirSync(LOCK)}catch{};if(i>720)throw Error('Browsersperre nicht frei');await sleep(1000)}}
 const free=()=>{try{fs.rmdirSync(LOCK)}catch{}};process.on('exit',free);process.on('SIGINT',()=>process.exit(1));process.on('SIGTERM',()=>process.exit(1));
 fs.mkdirSync(out,{recursive:true});
 const browser=await pw.chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
 const res={url,dpr,at:new Date().toISOString(),errors:[],poses:{}};
 try{
  const page=await browser.newPage({viewport:{width:1460,height:820},deviceScaleFactor:dpr});
  page.on('pageerror',e=>res.errors.push(String(e).slice(0,400)));
  page.on('console',m=>{if(m.type()==='error')res.errors.push(m.text().slice(0,400))});
  await page.goto(url,{waitUntil:'load',timeout:120000});
  await page.waitForFunction(()=>window.__mindCity&&document.querySelector('#loading').classList.contains('hidden'),{},{timeout:120000,polling:150});
  if(pkg!=='base')await page.waitForFunction(n=>window.__look&&window.__look[n],pkg,{timeout:60000,polling:150});
  res.look=await page.evaluate(n=>{const l=window.__look&&window.__look[n];if(!l)return null;const o={};for(const k in l){const v=l[k];if(typeof v!=='function'&&(typeof v!=='object'||k==='stats'||k==='error'))o[k]=v}return JSON.parse(JSON.stringify(o))},pkg).catch(()=>null);
  await page.addStyleTag({content:'#loading{display:none!important}'});
  await page.evaluate(()=>{const r=window.__mindCity.renderer,gl=r.getContext(),ext=gl.getExtension('EXT_disjoint_timer_query_webgl2'),orig=r.render.bind(r);
   const M=window.__lookMeasure={gpu:[],cpu:[],frame:[],pending:[],depth:0,on:false,calls:0,tris:0};let lastF=0,fc=0,ft=0,q=null,t0=0,calls=0,tris=0;
   // ein GPU-Query pro Bild: vom ersten render()-Aufruf bis zum Bildende, damit auch Nachbearbeitung mitzählt
   r.render=function(...x){if(M.on&&!q&&!M.depth&&ext){q=gl.createQuery();gl.beginQuery(ext.TIME_ELAPSED_EXT,q)}
    const t=performance.now();M.depth++;try{return orig(...x)}finally{M.depth--;if(!M.depth){ft+=performance.now()-t;calls+=r.info.render.calls;tris+=r.info.render.triangles}}};
   const tick=now=>{if(q){gl.endQuery(ext.TIME_ELAPSED_EXT);M.pending.push(q);q=null}
    if(M.on){if(lastF)M.frame.push(now-lastF);M.cpu.push(ft);M.calls=calls;M.tris=tris}lastF=now;ft=0;calls=0;tris=0;
    for(let i=M.pending.length-1;i>=0;i--){const p=M.pending[i];if(gl.getQueryParameter(p,gl.QUERY_RESULT_AVAILABLE)){if(!gl.getParameter(ext.GPU_DISJOINT_EXT))M.gpu.push(gl.getQueryParameter(p,gl.QUERY_RESULT)/1e6);gl.deleteQuery(p);M.pending.splice(i,1)}}
    requestAnimationFrame(tick)};requestAnimationFrame(tick)});
  const measure=async name=>{
   await page.waitForTimeout(1200);
   await page.evaluate(()=>{const M=window.__lookMeasure;M.gpu.length=M.cpu.length=M.frame.length=0;M.on=true});
   await page.waitForTimeout(2200);
   const m=await page.evaluate(()=>{const M=window.__lookMeasure;M.on=false;const r=window.__mindCity.renderer;return{gpu:[...M.gpu],cpu:[...M.cpu],frame:[...M.frame],calls:M.calls,tris:M.tris,lod:window.__mindCity.perf&&window.__mindCity.perf.lod,pr:r.getPixelRatio(),programs:r.info.programs&&r.info.programs.length,textures:r.info.memory.textures,geometries:r.info.memory.geometries}});
   await page.screenshot({path:path.join(out,name+'.png')});
   const probe=probeSrc?await page.evaluate(probeSrc).catch(e=>'ERR '+e):undefined;
   const fl=await page.evaluate(()=>{const l=window.__look&&window.__look.frame;return l&&l.stats?JSON.parse(JSON.stringify(l.stats)):null}).catch(()=>null);
   res.poses[name]={probe,frame:fl,gpuMs:{n:m.gpu.length,p50:q(m.gpu,.5),p95:q(m.gpu,.95)},renderCpuMs:{p50:q(m.cpu,.5),p95:q(m.cpu,.95)},frameMs:{p50:q(m.frame,.5),p95:q(m.frame,.95),note:'headless rAF, keine FPS-Abnahme'},calls:m.calls,triangles:m.tris,lod:m.lod,pixelRatio:m.pr,programs:m.programs,textures:m.textures,geometries:m.geometries};
  };
  const street=async on=>{if(on){await page.evaluate(()=>{const c=window.__mindCity.renderer.domElement.getBoundingClientRect();window.__cityNick.dropAt(c.left+c.width*.52,c.top+c.height*.5)});await page.waitForTimeout(1500);
    await page.evaluate(()=>window.__cityNick.setInput('w',true));await page.waitForTimeout(2500);await page.evaluate(()=>window.__cityNick.setInput('w',false))}
   else{await page.keyboard.press('Escape');await page.evaluate(()=>window.__cityNick.active&&window.__cityNick.leave&&window.__cityNick.leave())}};
  let inStreet=false;
  for(const p of poses){
   const wantStreet=p.startsWith('street'),night=p.endsWith('Night');
   await page.evaluate(h=>window.__cityTime.set(h),night?nightHour:dayHour);
   if(wantStreet!==inStreet){await street(wantStreet);inStreet=wantStreet}
   await measure(p);
  }
 }catch(e){res.errors.push('RUN: '+String(e&&e.stack||e).slice(0,600))}
 finally{await browser.close();free()}
 fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(res,null,1));
 console.log(JSON.stringify(res,null,1));
})();
