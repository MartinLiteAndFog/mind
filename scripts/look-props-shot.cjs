#!/usr/bin/env node
const {baseUrl}=require('./e2e/base-url.cjs');
// Look-Paket props: Nahaufnahmen (Bus, Taxi, Ampel, Laterne, Möbel) mit eigener Kamera. Gleiche Browsersperre wie look-shot.cjs.
// node scripts/look-props-shot.cjs <out> [--off] [--dpr 1|2] [--views a,b] [--night] [--eval "js"]
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
let pw;try{pw=require('playwright')}catch{const b=path.join(os.homedir(),'.npm','_npx');for(const d of fs.readdirSync(b)){try{pw=require(path.join(b,d,'node_modules','playwright'));break}catch{}}}
const a=process.argv.slice(2),out=a[0];const opt=k=>{const i=a.indexOf(k);return i<0?null:a[i+1]};
const off=a.includes('--off'),dpr=Number(opt('--dpr')||1),night=a.includes('--night');
const url=`${baseUrl()}/city-look-props.html?layout=real&hour=12&quality=auto${off?'&look=off':''}`;
const LOCK='/tmp/city-look-browser.lock',sleep=ms=>new Promise(r=>setTimeout(r,ms));
// Ansichten: follow = Index in __mindCity.cars (oder 'bus'), off = Kamera-Versatz im Fahrzeugrahmen; sonst feste Weltkoordinaten
const VIEWS={
 bus:{follow:'bus',eye:[-4.2,2.0,7.6],at:[0,1.3,0],fov:40},
 busSide:{follow:'bus',eye:[-4.6,1.6,-.5],at:[0,1.3,-.5],fov:62},
 busRear:{follow:'bus',eye:[3.2,1.8,-9.5],at:[0,1.2,-2],fov:40},
 taxi:{follow:'taxi',eye:[-3.4,1.5,4.2],at:[0,.6,0],fov:40},
 car:{follow:'sedan',eye:[3.6,1.4,-4.0],at:[0,.6,0],fov:40},
 corner:{eye:[-1.2,1.8,5.6],at:[2.46,3.4,13.84],fov:55},
 cornerNear:{eye:[4.6,1.6,11.6],at:[2.46,2.2,13.84],fov:55},
 lamp:{eye:[22.5,1.7,9.0],at:[27,1.6,13.7],fov:55},
 lampHead:{eye:[16,4.5,6.0],at:[18,7.6,12.0],fov:50},
 kerb:{eye:[25.5,1.6,-1.0],at:[30,.6,-6.6],fov:55},
 news:{eye:[8.5,1.6,-1.6],at:[5.4,.7,-6.7],fov:55},
};
(async()=>{
 for(let i=0;;i++){try{fs.mkdirSync(LOCK);break}catch{try{if(Date.now()-fs.statSync(LOCK).mtimeMs>6*60e3)fs.rmdirSync(LOCK)}catch{};if(i>720)throw Error('Browsersperre nicht frei');await sleep(1000)}}
 const free=()=>{try{fs.rmdirSync(LOCK)}catch{}};process.on('exit',free);process.on('SIGINT',()=>process.exit(1));
 fs.mkdirSync(out,{recursive:true});
 const browser=await pw.chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
 const res={url,errors:[],views:{}};
 try{
  const page=await browser.newPage({viewport:{width:1460,height:820},deviceScaleFactor:dpr});
  page.on('pageerror',e=>res.errors.push(String(e).slice(0,400)));
  page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')res.errors.push(m.type()+': '+m.text().slice(0,300))});
  page.on('response',r=>{if(r.status()>=400)res.errors.push('HTTP '+r.status()+' '+r.url())});
  await page.goto(url,{waitUntil:'load',timeout:120000});
  await page.waitForFunction(()=>window.__mindCity&&document.querySelector('#loading').classList.contains('hidden'),{},{timeout:120000,polling:150});
  await page.waitForFunction(()=>window.__look&&window.__look.props,{},{timeout:60000,polling:150});
  await page.addStyleTag({content:'#loading{display:none!important} body *:not(canvas):not(#stage){visibility:hidden!important} #stage,#stage *{visibility:visible!important}'});
  if(night)await page.evaluate(()=>window.__cityTime.set(21.5));
  if(opt('--eval'))res.eval=await page.evaluate(opt('--eval')).catch(e=>String(e));
  await page.evaluate(()=>{
   const C=window.__mindCity,r=C.renderer,orig=r.render.bind(r);window.__propsOrigRender=orig;
   window.__propsShot={cam:null,update:null};
   r.render=function(s,c){const P=window.__propsShot;if(P.cam){if(P.update)P.update();return orig(s,P.cam)}return orig(s,c)};
  });
  if(opt('--bench')){
   // A/B im selben Seitenaufruf: je Konfiguration GPU-Zeit (Timer-Query je Bild), Übersicht oder Straße
   if(a.includes('--street')){await page.evaluate(()=>{const c=window.__mindCity.renderer.domElement.getBoundingClientRect();window.__cityNick.dropAt(c.left+c.width*.52,c.top+c.height*.5)});await page.waitForTimeout(1500);await page.evaluate(()=>window.__cityNick.setInput('w',true));await page.waitForTimeout(2500);await page.evaluate(()=>window.__cityNick.setInput('w',false))}
   await page.evaluate(()=>{const r=window.__mindCity.renderer,gl=r.getContext(),ext=gl.getExtension('EXT_disjoint_timer_query_webgl2'),orig=window.__propsOrigRender||r.render.bind(r);
    const M=window.__benchM={gpu:[],pending:[],on:false,depth:0};let q=null;
    r.render=function(...x){if(M.on&&!q&&!M.depth){q=gl.createQuery();gl.beginQuery(ext.TIME_ELAPSED_EXT,q)}M.depth++;try{return orig(...x)}finally{M.depth--}};
    const tick=()=>{if(q){gl.endQuery(ext.TIME_ELAPSED_EXT);M.pending.push(q);q=null}for(let i=M.pending.length-1;i>=0;i--){const p=M.pending[i];if(gl.getQueryParameter(p,gl.QUERY_RESULT_AVAILABLE)){if(!gl.getParameter(ext.GPU_DISJOINT_EXT))M.gpu.push(gl.getQueryParameter(p,gl.QUERY_RESULT)/1e6);gl.deleteQuery(p);M.pending.splice(i,1)}}requestAnimationFrame(tick)};requestAnimationFrame(tick)});
   const cfgs=JSON.parse(opt('--bench'));res.bench=[];
   for(let rep=0;rep<2;rep++)for(const [label,js] of cfgs){
    await page.evaluate(js);await page.waitForTimeout(900);
    await page.evaluate(()=>{window.__benchM.gpu.length=0;window.__benchM.on=true});await page.waitForTimeout(2200);
    const g=await page.evaluate(()=>{const M=window.__benchM;M.on=false;const s=[...M.gpu].sort((x,y)=>x-y);return {n:s.length,p50:s[Math.floor(s.length/2)],calls:window.__mindCity.renderer.info.render.calls}});
    res.bench.push([label,g]);
   }
   if(opt('--shot'))await page.screenshot({path:path.join(out,'bench.png')});
  }
  for(const name of (opt('--views')||(opt('--bench')?'':Object.keys(VIEWS).join(','))).split(',').filter(Boolean)){
   const v=VIEWS[name];
   const ok=await page.evaluate(v=>{
    const C=window.__mindCity,P=window.__propsShot,scene=C.scene;
    // PerspectiveCamera über eine vorhandene Instanz holen
    const cam=P.cam||new window.__lookTHREE.PerspectiveCamera(v.fov,1460/820,.05,900);
    if(!cam.isPerspectiveCamera)return 'no perspective camera class';
    cam.fov=v.fov;cam.aspect=1460/820;cam.updateProjectionMatrix();
    let target=null;
    if(v.follow){const kinds={bus:/MCI/,taxi:/taxi/,sedan:/^sedan/};target=C.cars.find(c=>kinds[v.follow].test(c.g.userData.kind||c.g.name))?.g;if(!target)return 'no target '+v.follow}
    const V3=window.__lookTHREE.Vector3;
    P.update=()=>{if(target){const m=target.matrixWorld;const e=new V3(...v.eye).divideScalar(.85).applyMatrix4(m),t=new V3(...v.at).divideScalar(.85).applyMatrix4(m);cam.position.copy(e);cam.lookAt(t)}else{cam.position.set(...v.eye);cam.lookAt(new V3(...v.at))}cam.updateMatrixWorld()};
    P.update();P.cam=cam;return true;
   },v);
   if(ok!==true){res.views[name]={error:ok};continue}
   await page.waitForTimeout(1500);
   await page.screenshot({path:path.join(out,name+(night?'-night':'')+'.png')});
   res.views[name]={ok:true};
  }
 }catch(e){res.errors.push('RUN: '+String(e&&e.stack||e).slice(0,600))}
 finally{await browser.close();free()}
 fs.writeFileSync(path.join(out,'shots.json'),JSON.stringify(res,null,1));
 console.log(JSON.stringify(res,null,1));
})();
