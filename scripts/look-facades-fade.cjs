#!/usr/bin/env node
const {baseUrl}=require('./e2e/base-url.cjs');
// Look facades: Probe für das Überblenden (Bild mitten im Wechsel) und für den Schattenwurf der Fassadenteile. Nur lesend.
// node scripts/look-facades-fade.cjs <out>
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
let pw;try{pw=require('playwright')}catch{const b=path.join(os.homedir(),'.npm','_npx');for(const d of fs.readdirSync(b)){try{pw=require(path.join(b,d,'node_modules','playwright'));break}catch{}}}
const out=process.argv[2];if(!out){console.error('usage');process.exit(1)}
const LOCK='/tmp/city-look-browser.lock',sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 for(let i=0;;i++){try{fs.mkdirSync(LOCK);break}catch{try{if(Date.now()-fs.statSync(LOCK).mtimeMs>6*60e3)fs.rmdirSync(LOCK)}catch{};if(i>720)throw Error('Sperre');await sleep(1000)}}
 process.on('exit',()=>{try{fs.rmdirSync(LOCK)}catch{}});
 fs.mkdirSync(out,{recursive:true});
 const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
 const res={errors:[],shots:{}};
 try{
  for(const mode of ['fade','shadow']){
   const page=await browser.newPage({viewport:{width:1460,height:820},deviceScaleFactor:1});
   page.on('pageerror',e=>res.errors.push(String(e).slice(0,400)));
   await page.goto(baseUrl()+'/city-look-facades.html?layout=real&hour=15&quality=auto'+(mode==='shadow'?'&facadeShadows=1':''),{waitUntil:'load',timeout:120000});
   await page.waitForFunction(()=>window.__look&&window.__look.facades&&window.__look.facades.debug,{},{timeout:120000,polling:150});
   await page.waitForTimeout(1500);
   const r=await page.evaluate(async mode=>{
    const c=window.__mindCity,L=window.__look.facades,R=c.renderer,s=R.domElement,PC=Object.getPrototypeOf(window.__cityNick.camera).constructor;
    const fs=L.debug.faces.map(f=>({f,area:f.covered.length*f.cellW*f.floors*f.floorH,dist:Math.hypot(f.cx,f.cz)}));
    let f=fs.filter(x=>x.f.modern===0&&x.dist>40&&x.dist<170&&x.f.covered.length>=6&&x.f.floors>=5).sort((a,b)=>b.area-a.area)[0].f;
    const cam=new PC(55,s.width/s.height,.2,4000);
    const pose=(d,side,h)=>{cam.position.set(f.cx+f.normal.x*d+f.t.x*d*side,.4+h,f.cz+f.normal.z*d+f.t.z*d*side);cam.lookAt(f.cx,Math.min(f.cy,.4+h+d*.28),f.cz);cam.updateMatrixWorld(true)};
    const wait=ms=>new Promise(r=>setTimeout(r,ms)),snap=()=>{R.render(c.scene,cam);return s.toDataURL('image/jpeg',.9)};
    const o={};window.requestAnimationFrame=()=>0; // Bildschleife der Stadt anhalten: sonst wählen zwei Kameras abwechselnd aus
    await wait(120);
    if(mode==='fade'){
     pose(26,.7,2);L.setEnabled(false);for(let i=0;i<4;i++)R.render(c.scene,cam);
     L.setEnabled(true);R.render(c.scene,cam);o.t0=snap();o.f0=L.stats.fading;
     await wait(90);R.render(c.scene,cam);await wait(90);o.mid=snap();o.fMid=L.stats.fading;
     for(let i=0;i<8;i++){await wait(90);R.render(c.scene,cam)}o.end=snap();o.fEnd=L.stats.fading;
     // Stufenwechsel durch Annähern: 26 → 9 Einheiten
     pose(9,.9,1.9);R.render(c.scene,cam);await wait(90);R.render(c.scene,cam);await wait(60);o.nearMid=snap();o.fNear=L.stats.fading;
     for(let i=0;i<8;i++){await wait(90);R.render(c.scene,cam)}o.nearEnd=snap();
    }else{
     // besonnte Fassade innerhalb des Schattenbereichs der Sonne suchen, sonst gibt es nichts zu sehen
     const sun=c.scene.children.find(x=>x.isDirectionalLight&&x.castShadow);let best=null;
     for(const hr of [8.5,10,11.5,13,14.5,16,17.5]){window.__cityTime.set(hr);await wait(250);
      const sd=sun.position.clone().sub(sun.target.position).normalize();
      for(const x of fs){const g=x.f;if(g.modern||g.covered.length<4||g.floors<4||Math.hypot(g.cx-sun.target.position.x,g.cz-sun.target.position.z)>85)continue;
       const d=g.normal.x*sd.x+g.normal.z*sd.z,score=Math.abs(d-.45)+Math.abs(sd.y-.5)*.3;if(!best||score<best.score)best={f:g,d,hr,score,sunY:sd.y}}}
     window.__cityTime.set(best.hr);await wait(700);o.lit=+best.d.toFixed(2);o.hour=best.hr;o.sunY=+best.sunY.toFixed(2);f=best.f;
     pose(7,.8,1.9);const inv=()=>{R.shadowMap.needsUpdate=true;c.perf&&c.perf.invalidateShadows&&c.perf.invalidateShadows()};
     o.cast=L.mesh.castShadow;o.map=[...c.scene.children].filter(x=>x.isDirectionalLight&&x.castShadow).map(l=>({size:l.shadow.mapSize.x,w:l.shadow.camera.right-l.shadow.camera.left}));
     inv();for(let i=0;i<6;i++){R.render(c.scene,cam);await wait(60)}o.on=snap();
     L.mesh.castShadow=false;inv();for(let i=0;i<6;i++){R.render(c.scene,cam);await wait(60)}o.off=snap();
    }
    return o},mode);
   for(const[k,v]of Object.entries(r)){if(typeof v==='string'&&v.startsWith('data:')){fs.writeFileSync(path.join(out,`${mode}-${k}.jpg`),Buffer.from(v.split(',')[1],'base64'))}else res.shots[mode+'.'+k]=v}
   await page.close();
  }
 }finally{await browser.close();fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(res,null,1));console.log(JSON.stringify(res))}
})();
