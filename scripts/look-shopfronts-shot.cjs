#!/usr/bin/env node
const {baseUrl}=require('./e2e/base-url.cjs');
// Look-Team shopfronts: zusätzliche Blickwinkel und Szenen-Abfragen. Gleiche Sperre wie look-shot.cjs.
// node scripts/look-shopfronts-shot.cjs <out> [--off] [--dpr n] [--eval datei.js] [--views name:hour:x:z:dragX:dragY:walkMs:key,...]
//  views: Nick wird bei (x,z) abgesetzt, Kamera per Rechtsziehen gedreht (dragX px -> yaw), optional gelaufen (walkMs mit key w/a/s/d).
//  --eval: Datei mit einem JS-Ausdruck (async erlaubt), Ergebnis landet in out/eval.json.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
let pw;try{pw=require('playwright')}catch{const b=path.join(os.homedir(),'.npm','_npx');for(const d of fs.readdirSync(b)){try{pw=require(path.join(b,d,'node_modules','playwright'));break}catch{}}}
const a=process.argv.slice(2),out=a[0];
const opt=k=>{const i=a.indexOf(k);return i<0?null:a[i+1]},off=a.includes('--off'),dpr=Number(opt('--dpr')||1);
const url=`${baseUrl()}/city-look-shopfronts.html?layout=real&hour=12&quality=auto${off?'&look=off':''}`;
const LOCK='/tmp/city-look-browser.lock',sleep=ms=>new Promise(r=>setTimeout(r,ms));
const views=(opt('--views')||'').split(',').filter(Boolean).map(s=>{const [name,hour,x,z,dx,dy,walk,key]=s.split(':');return{name,hour:+hour,x:+x,z:+z,dx:+dx||0,dy:+dy||0,walk:+walk||0,key:key||'w'}});
(async()=>{
 for(let i=0;;i++){try{fs.mkdirSync(LOCK);break}catch{try{if(Date.now()-fs.statSync(LOCK).mtimeMs>6*60e3)fs.rmdirSync(LOCK)}catch{};if(i>720)throw Error('Sperre');await sleep(1000)}}
 const free=()=>{try{fs.rmdirSync(LOCK)}catch{}};process.on('exit',free);process.on('SIGINT',()=>process.exit(1));
 fs.mkdirSync(out,{recursive:true});
 const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
 const res={url,errors:[],views:{}};
 try{
  const page=await browser.newPage({viewport:{width:1460,height:820},deviceScaleFactor:dpr});
  page.on('pageerror',e=>res.errors.push(String(e).slice(0,600)));
  page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')res.errors.push(m.type()+': '+m.text().slice(0,400))});
  await page.goto(url,{waitUntil:'load',timeout:120000});
  await page.waitForFunction(()=>window.__mindCity&&document.querySelector('#loading').classList.contains('hidden'),{},{timeout:120000,polling:150});
  await page.waitForFunction(()=>window.__look&&window.__look.shopfronts,{},{timeout:60000,polling:150});
  await page.addStyleTag({content:'#loading{display:none!important}'});
  res.look=await page.evaluate(()=>{const l=window.__look.shopfronts;return JSON.parse(JSON.stringify({stats:l.stats,error:l.error,off:l.off}))});
  const runEval=async()=>{if(opt('--eval')){const src=fs.readFileSync(opt('--eval'),'utf8');res.eval=await page.evaluate(`(async()=>{${src}})()`).catch(e=>'EVAL: '+e);fs.writeFileSync(path.join(out,'eval.json'),JSON.stringify(res.eval,null,1))}};
  if(!a.includes('--eval-last'))await runEval();
  for(const v of views){
   await page.evaluate(h=>window.__cityTime.set(h),v.hour);
   await page.evaluate(({x,z})=>{const n=window.__cityNick;if(n.active)n.leave();return n.enter(x,z)},v);
   await page.waitForTimeout(900);
   if(v.dx||v.dy){await page.mouse.move(730,410);await page.mouse.down({button:'right'});const steps=12;for(let i=1;i<=steps;i++)await page.mouse.move(730+v.dx*i/steps,410+v.dy*i/steps);await page.mouse.up({button:'right'})}
   if(v.walk){await page.evaluate(k=>window.__cityNick.setInput(k,true),v.key);await page.waitForTimeout(v.walk);await page.evaluate(k=>window.__cityNick.setInput(k,false),v.key)}
   await page.waitForTimeout(1400);
   await page.screenshot({path:path.join(out,v.name+'.png')});
   res.views[v.name]=await page.evaluate(()=>window.__cityNick.stats);
  }
  if(a.includes('--eval-last'))await runEval();
 }catch(e){res.errors.push('RUN: '+String(e&&e.stack||e).slice(0,800))}
 finally{await browser.close();free()}
 fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(res,null,1));
 console.log(JSON.stringify(res,null,1).slice(0,6000));
})();
