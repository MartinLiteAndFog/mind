#!/usr/bin/env node
const {baseUrl}=require('./e2e/base-url.cjs');
// Look-Team interiors: Bilder aus frei gesetzten Kameras. Gleiche Browsersperre wie look-shot.cjs (immer nur ein Browser).
// node scripts/look-interiors-shot.cjs <out> <views.json> [--off] [--dpr n] [--eval datei.js]
// views.json: [{name, hour, nick:[x,z]?, cam:{pos:[x,y,z],target:[x,y,z],fov}?, quant:true?, quantView:'orig'|'look'?, wait:ms?, js:"ausdruck"?}]
//  cam setzt eine eigene Perspektivkamera (nur für das Bild, über einen Render-Hook im Testskript); ohne cam rendert die Stadt normal.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
let pw;try{pw=require('playwright')}catch{const b=path.join(os.homedir(),'.npm','_npx');for(const d of fs.readdirSync(b)){try{pw=require(path.join(b,d,'node_modules','playwright'));break}catch{}}}
const a=process.argv.slice(2),out=a[0],views=JSON.parse(fs.readFileSync(a[1],'utf8'));
const opt=k=>{const i=a.indexOf(k);return i<0?null:a[i+1]},off=a.includes('--off'),dpr=Number(opt('--dpr')||1);
const url=`${baseUrl()}/city-look-interiors.html?layout=real&hour=12&quality=auto${off?'&look=off':''}`;
const LOCK='/tmp/city-look-browser.lock',sleep=ms=>new Promise(r=>setTimeout(r,ms));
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
  await page.waitForFunction(()=>window.__look&&window.__look.interiors,{},{timeout:60000,polling:150});
  await page.addStyleTag({content:'#loading{display:none!important}'});
  res.look=await page.evaluate(()=>{const l=window.__look.interiors;return JSON.parse(JSON.stringify({stats:l.stats,error:l.error,off:l.off,rooms:l.rooms&&l.rooms.length}))});
  await page.evaluate(()=>{const C=window.__mindCity,r=C.renderer,orig=r.render.bind(r),T=C.camera.constructor;
   window.__shot={cam:null,set(c){if(!c){this.cam=null;return}const P=Object.getPrototypeOf(Object.getPrototypeOf(C.camera)).constructor;// Camera
     const pc=this.pc||(this.pc=new (window.__lookPerspective||P)());this.cam=pc;return pc}};
   r.render=function(s,c){if(window.__shot.cam&&c&&!c.isShadowCamera)c=window.__shot.cam;return orig(s,c)}});
  if(opt('--eval')){const src=fs.readFileSync(opt('--eval'),'utf8');res.eval=await page.evaluate(`(async()=>{${src}})()`).catch(e=>'EVAL: '+e);fs.writeFileSync(path.join(out,'eval.json'),JSON.stringify(res.eval,null,1))}
  for(const v of views){
   await page.evaluate(h=>window.__cityTime.set(h),v.hour??12);
   if(v.nick)await page.evaluate(([x,z])=>{const n=window.__cityNick;if(n.active)n.leave();return n.enter(x,z)},v.nick);
   if(v.quant){
    await page.evaluate(()=>{const n=window.__cityNick;if(n&&n.active)n.leave()});
    await page.waitForTimeout(400);
    res.views[v.name+'_open']=await page.waitForFunction(()=>window.__quantOffice&&window.__quantOffice.state==='idle'&&window.__quantOffice.open(),{},{timeout:60000,polling:300}).then(()=>true).catch(e=>'open: '+e);
    await page.waitForFunction(()=>window.__quantOffice.state==='inside',{},{timeout:15000}).catch(()=>{});
   }
   await page.waitForTimeout(v.wait??1200);
   if(v.js)res.views[v.name+'_js']=await page.evaluate(`(async()=>{${v.js}})()`).catch(e=>'JS: '+e);
   await page.evaluate(c=>{const C=window.__mindCity;if(!c){window.__shot.set(null);return}
    const P=window.__lookInteriorsTHREE&&window.__lookInteriorsTHREE.PerspectiveCamera;if(!P)throw Error('THREE fehlt');
    const cam=new P(c.fov||45,innerWidth/innerHeight,.05,2000);cam.position.fromArray(c.pos);cam.lookAt(...c.target);cam.updateMatrixWorld(true);window.__shot.cam=cam},v.cam||null);
   await page.waitForTimeout(v.cam?700:100);
   await page.screenshot({path:path.join(out,v.name+'.png')});
   res.views[v.name]=await page.evaluate(()=>({calls:window.__mindCity.renderer.info.render.calls,tris:window.__mindCity.renderer.info.render.triangles,quant:window.__quantOffice&&window.__quantOffice.stats,look:window.__look.interiors&&window.__look.interiors.stats}));
   await page.evaluate(()=>window.__shot.set(null));
   if(v.quant){await page.evaluate(()=>window.__quantOffice.close&&window.__quantOffice.close());await page.waitForTimeout(1800)}
  }
 }catch(e){res.errors.push('RUN: '+String(e&&e.stack||e).slice(0,800))}
 finally{await browser.close();free()}
 fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(res,null,1));
 console.log(JSON.stringify(res,null,1).slice(0,5000));
})();
