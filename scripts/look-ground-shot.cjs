#!/usr/bin/env node
const {baseUrl}=require('./e2e/base-url.cjs');
// Look-Team ground: Nahaufnahmen des Bodens mit fester Kamera (überschreibt die Strassenkamera kurz vor dem Rendern).
// node scripts/look-ground-shot.cjs <out> [--off] [--dpr 1|2] [--shots a,b] [--probe datei.js] [--page ground|base]
// Gleiche Browsersperre wie look-shot.cjs; nur ein Browser zur Zeit, headless mit echter GPU, keine Lasttests.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
let pw;try{pw=require('playwright')}catch{const b=path.join(os.homedir(),'.npm','_npx');for(const d of fs.readdirSync(b)){try{pw=require(path.join(b,d,'node_modules','playwright'));break}catch{}}}
if(!pw)throw Error('Playwright fehlt');
const a=process.argv.slice(2),out=a[0];if(!out){console.error('usage: look-ground-shot.cjs <out> [--off] [--dpr n] [--shots ..] [--probe f.js]');process.exit(1)}
const opt=k=>{const i=a.indexOf(k);return i<0?null:a[i+1]},off=a.includes('--off'),dpr=Number(opt('--dpr')||1);
const pageName=opt('--page')||'ground';
const url=`${baseUrl()}/${pageName==='base'?'city.html':'city-look-'+pageName+'.html'}?layout=real&hour=12&quality=auto${off?'&look=off':''}`;
// Kamera-Posen in Welt-Einheiten (1 m = 0,85 Einheiten). 23rd St läuft entlang x bei z≈4, Madison entlang z bei x≈-5,7.
const SHOTS={
 walkDay:{h:12,pos:[0,2.4,14.3],look:[8,0.4,14.7]},
 walkDown:{h:12,pos:[3,1.7,14.6],look:[4.6,0.4,14.4]},
 curbDay:{h:12,pos:[4,1.6,15.6],look:[9,0.3,12.6]},
 roadDay:{h:12,pos:[2,2.6,12.0],look:[12,0.3,6]},
 crossDay:{h:12,pos:[7,3.4,14],look:[-5,0.3,5]},
 farDay:{h:12,pos:[-2,2.4,14.4],look:[40,0.6,14]},
 walkNight:{h:21.5,pos:[0,2.4,14.3],look:[8,0.4,14.7]},
 roadNight:{h:21.5,pos:[2,2.6,12.0],look:[12,0.3,6]},
};
const shots=(opt('--shots')||'walkDay,walkDown,curbDay,roadDay,crossDay,farDay,walkNight,roadNight').split(',');
const LOCK='/tmp/city-look-browser.lock';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 for(let i=0;;i++){try{fs.mkdirSync(LOCK);break}catch{try{if(Date.now()-fs.statSync(LOCK).mtimeMs>6*60e3)fs.rmdirSync(LOCK)}catch{};if(i>720)throw Error('Browsersperre nicht frei');await sleep(1000)}}
 const free=()=>{try{fs.rmdirSync(LOCK)}catch{}};process.on('exit',free);process.on('SIGINT',()=>process.exit(1));process.on('SIGTERM',()=>process.exit(1));
 fs.mkdirSync(out,{recursive:true});
 const browser=await pw.chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
 const res={url,dpr,at:new Date().toISOString(),errors:[],shots:{}};
 try{
  const page=await browser.newPage({viewport:{width:1460,height:820},deviceScaleFactor:dpr});
  page.on('pageerror',e=>res.errors.push(String(e).slice(0,400)));
  page.on('console',m=>{if(m.type()==='error'||/\[look/.test(m.text()))res.errors.push(m.type()+': '+m.text().slice(0,600))});
  await page.goto(url,{waitUntil:'load',timeout:120000});
  await page.waitForFunction(()=>window.__mindCity&&document.querySelector('#loading').classList.contains('hidden'),{},{timeout:120000,polling:150});
  if(pageName!=='base')await page.waitForFunction(n=>window.__look&&window.__look[n],pageName,{timeout:60000,polling:150});
  res.look=await page.evaluate(n=>{const l=window.__look&&window.__look[n];return l?JSON.parse(JSON.stringify({stats:l.stats,error:l.error,off:l.off})):null},pageName).catch(()=>null);
  await page.addStyleTag({content:'#loading{display:none!important} body>*:not(#stage):not(canvas){visibility:hidden!important} #stage,#stage *{visibility:visible!important}'});
  await page.evaluate(()=>{const r=window.__mindCity.renderer,orig=r.render.bind(r);
   r.render=function(scene,cam){const g=window.__gcam;if(g&&cam&&cam.isPerspectiveCamera){cam.position.set(...g.pos);cam.up.set(0,1,0);cam.lookAt(...g.look);if(g.fov&&cam.fov!==g.fov){cam.fov=g.fov;cam.updateProjectionMatrix()}cam.updateMatrixWorld(true)}return orig(scene,cam)}});
  if(shots.length&&shots[0]){
   await page.evaluate(()=>{const c=window.__mindCity.renderer.domElement.getBoundingClientRect();window.__cityNick.dropAt(c.left+c.width*.52,c.top+c.height*.5)});
   await page.waitForTimeout(1500);
   await page.evaluate(()=>window.__cityNick.setInput('w',true));await page.waitForTimeout(2500);await page.evaluate(()=>window.__cityNick.setInput('w',false));
   const probe=opt('--probe');
   if(probe){res.probe=await page.evaluate(fs.readFileSync(probe,'utf8')).catch(e=>'PROBE: '+e);}
   for(const s of shots){const S=SHOTS[s];if(!S){res.errors.push('unknown shot '+s);continue}
    await page.evaluate(([S])=>{window.__cityTime.set(S.h);window.__gcam={pos:S.pos,look:S.look,fov:S.fov||55}},[S]);
    await page.waitForTimeout(1600);
    await page.screenshot({path:path.join(out,s+'.png')});res.shots[s]=S;
   }
  }
 }catch(e){res.errors.push('RUN: '+String(e&&e.stack||e).slice(0,600))}
 finally{await browser.close();free()}
 fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(res,null,1));
 console.log(JSON.stringify({errors:res.errors,look:res.look,probe:res.probe},null,1).slice(0,20000));
})();
