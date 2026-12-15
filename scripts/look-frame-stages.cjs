#!/usr/bin/env node
const {baseUrl}=require('./e2e/base-url.cjs');
// Look-Team frame: Stufen einzeln messen – EINE Seite, Konfigurationen werden zur Laufzeit umgeschaltet und
// abwechselnd (Runden) gemessen, damit fremde GPU-Last und Taktschwankungen sich herausmitteln.
// node scripts/look-frame-stages.cjs <out> [--dpr 1|2] [--poses overviewDay,streetDay] [--rounds 2] [--configs off,shadows,+ao,...] [--query a=b]
// Gleiche Sperre wie look-shot.cjs (/tmp/city-look-browser.lock). Liest nur; baut nichts.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
let pw;try{pw=require('playwright')}catch{const b=path.join(os.homedir(),'.npm','_npx');for(const d of fs.readdirSync(b)){try{pw=require(path.join(b,d,'node_modules','playwright'));break}catch{}}}
const a=process.argv.slice(2),out=a[0];const opt=k=>{const i=a.indexOf(k);return i<0?null:a[i+1]};
const dpr=Number(opt('--dpr')||1),rounds=Number(opt('--rounds')||2),poses=(opt('--poses')||'overviewDay,streetDay').split(','),nightHour=21.5;
// Konfigurationen: Stufen kumulativ (jede misst den Zuschlag der vorigen dazu)
const ALL={off:null,
 shadows:{shadows:1,ao:0,sky:0,fog:0,bloom:0},
 post:{shadows:1,ao:0,sky:0,fog:0,bloom:0,forcePost:1},
 ao:{shadows:1,ao:1,sky:0,fog:0,bloom:0},
 sky:{shadows:1,ao:1,sky:1,fog:0,bloom:0},
 fog:{shadows:1,ao:1,sky:1,fog:1,bloom:0},
 all:{shadows:1,ao:1,sky:1,fog:1,bloom:1},
 shadowEvery:{shadows:1,ao:1,sky:1,fog:1,bloom:1,shadowEveryFrame:1},
 bloomDown:{shadows:1,ao:1,sky:1,fog:1,bloom:1,bloomDebug:1},
 bloomFlag:{shadows:1,ao:1,sky:1,fog:1,bloom:1,bloomDebug:2},
 csm:{shadows:1,ao:1,sky:1,fog:1,bloom:1,shadowMode:'csm'}};
const configs=(opt('--configs')||'off,shadows,post,ao,sky,fog,all').split(',');
const url=`${baseUrl()}/city-look-frame.html?layout=real&hour=12&quality=auto&frame.adaptive=0${opt('--query')?'&'+opt('--query'):''}`;
const LOCK='/tmp/city-look-browser.lock',sleep=ms=>new Promise(r=>setTimeout(r,ms));
const q=(v,p)=>{const s=[...v].sort((x,y)=>x-y);return s.length?+s[Math.min(s.length-1,Math.floor((s.length-1)*p))].toFixed(2):null};
(async()=>{
 for(let i=0;;i++){try{fs.mkdirSync(LOCK);break}catch{try{if(Date.now()-fs.statSync(LOCK).mtimeMs>6*60e3)fs.rmdirSync(LOCK)}catch{};if(i>720)throw Error('Browsersperre nicht frei');await sleep(1000)}}
 const free=()=>{try{fs.rmdirSync(LOCK)}catch{}};process.on('exit',free);process.on('SIGINT',()=>process.exit(1));process.on('SIGTERM',()=>process.exit(1));
 fs.mkdirSync(out,{recursive:true});
 const browser=await pw.chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
 const res={url,dpr,rounds,at:new Date().toISOString(),errors:[],poses:{}};
 try{
  const page=await browser.newPage({viewport:{width:1460,height:820},deviceScaleFactor:dpr});
  page.on('pageerror',e=>res.errors.push(String(e).slice(0,300)));
  await page.goto(url,{waitUntil:'load',timeout:120000});
  await page.waitForFunction(()=>window.__mindCity&&document.querySelector('#loading').classList.contains('hidden')&&window.__look&&window.__look.frame,{},{timeout:150000,polling:150});
  await page.addStyleTag({content:'#loading{display:none!important}'});
  await page.evaluate(()=>{const r=window.__mindCity.renderer,gl=r.getContext(),ext=gl.getExtension('EXT_disjoint_timer_query_webgl2'),orig=r.render.bind(r);
   const M=window.__lookMeasure={gpu:[],pending:[],depth:0,on:false,calls:0};let q=null,calls=0;
   r.render=function(...x){if(M.on&&!q&&!M.depth&&ext){q=gl.createQuery();gl.beginQuery(ext.TIME_ELAPSED_EXT,q)}M.depth++;try{return orig(...x)}finally{M.depth--;if(!M.depth)calls+=r.info.render.calls}};
   const tick=()=>{if(q){gl.endQuery(ext.TIME_ELAPSED_EXT);M.pending.push(q);q=null}if(M.on)M.calls=calls;calls=0;
    for(let i=M.pending.length-1;i>=0;i--){const p=M.pending[i];if(gl.getQueryParameter(p,gl.QUERY_RESULT_AVAILABLE)){if(!gl.getParameter(ext.GPU_DISJOINT_EXT))M.gpu.push(gl.getQueryParameter(p,gl.QUERY_RESULT)/1e6);gl.deleteQuery(p);M.pending.splice(i,1)}}
    requestAnimationFrame(tick)};requestAnimationFrame(tick)});
  const setCfg=async c=>page.evaluate(c=>{const L=window.__look.frame;if(!c){L.setEnabled(false);return}L.setEnabled(true);
   const base={shadows:true,ao:true,sky:true,fog:true,bloom:true,shadowEveryFrame:false,shadowMode:'single',forcePost:false,bloomDebug:0};
   for(const k in base){let v=k in c?c[k]:base[k];if(typeof base[k]==='boolean')v=!!v;L.set(k,v)}},c);
  const measure=async()=>{await page.waitForTimeout(900);await page.evaluate(()=>{const M=window.__lookMeasure;M.gpu.length=0;M.on=true});await page.waitForTimeout(1600);
   return page.evaluate(()=>{const M=window.__lookMeasure;M.on=false;const s=window.__look.frame.stats;return {gpu:[...M.gpu],calls:M.calls,post:s.postCalls,shadowRenders:s.shadow.renders}})};
  let inStreet=false;
  for(const p of poses){
   const wantStreet=p.startsWith('street'),night=p.endsWith('Night');
   await page.evaluate(h=>window.__cityTime.set(h),night?nightHour:12);
   if(wantStreet!==inStreet){if(wantStreet){await page.evaluate(()=>{const c=window.__mindCity.renderer.domElement.getBoundingClientRect();window.__cityNick.dropAt(c.left+c.width*.52,c.top+c.height*.5)});await page.waitForTimeout(1500);
     await page.evaluate(()=>window.__cityNick.setInput('w',true));await page.waitForTimeout(2500);await page.evaluate(()=>window.__cityNick.setInput('w',false))}
    else{await page.keyboard.press('Escape');await page.evaluate(()=>window.__cityNick.active&&window.__cityNick.leave&&window.__cityNick.leave())}inStreet=wantStreet}
   const acc={};
   for(let r=0;r<rounds;r++)for(const c of configs){await setCfg(ALL[c]);const m=await measure();(acc[c]=acc[c]||{gpu:[],calls:0,post:0}).gpu.push(...m.gpu);acc[c].calls=m.calls;acc[c].post=m.post;acc[c].shadowRenders=m.shadowRenders}
   await setCfg(ALL.all);
   res.poses[p]={};for(const c of configs){const v=acc[c];res.poses[p][c]={p50:q(v.gpu,.5),p95:q(v.gpu,.95),n:v.gpu.length,calls:v.calls,postCalls:c==='off'?0:v.post}}
   res.poses[p].stats=await page.evaluate(()=>JSON.parse(JSON.stringify(window.__look.frame.stats)));
  }
 }catch(e){res.errors.push('RUN: '+String(e&&e.stack||e).slice(0,600))}
 finally{await browser.close();free()}
 fs.writeFileSync(path.join(out,'stages.json'),JSON.stringify(res,null,1));
 for(const [p,v] of Object.entries(res.poses)){console.log(p);for(const [c,m] of Object.entries(v))if(c!=='stats')console.log('  ',c.padEnd(12),'p50',m.p50,'p95',m.p95,'calls',m.calls,'post',m.postCalls)}
 if(res.errors.length)console.log('errors',res.errors);
})();
