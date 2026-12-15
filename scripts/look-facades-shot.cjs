#!/usr/bin/env node
const {baseUrl}=require('./e2e/base-url.cjs');
// Look facades: freie Kamera vor ausgewählten Kontextfassaden, Paket an/aus im selben Bundle. Nur lesend.
// node scripts/look-facades-shot.cjs <out> [--dpr 1]
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
let pw;try{pw=require('playwright')}catch{const b=path.join(os.homedir(),'.npm','_npx');for(const d of fs.readdirSync(b)){try{pw=require(path.join(b,d,'node_modules','playwright'));break}catch{}}}
const a=process.argv.slice(2),out=a[0];if(!out){console.error('usage');process.exit(1)}
const dpr=Number((a.indexOf('--dpr')>=0&&a[a.indexOf('--dpr')+1])||1);
const LOCK='/tmp/city-look-browser.lock',sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 for(let i=0;;i++){try{fs.mkdirSync(LOCK);break}catch{try{if(Date.now()-fs.statSync(LOCK).mtimeMs>6*60e3)fs.rmdirSync(LOCK)}catch{};if(i>720)throw Error('Sperre');await sleep(1000)}}
 const free=()=>{try{fs.rmdirSync(LOCK)}catch{}};process.on('exit',free);
 fs.mkdirSync(out,{recursive:true});
 const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
 const res={errors:[],shots:{}};
 try{
  const page=await browser.newPage({viewport:{width:1460,height:820},deviceScaleFactor:dpr});
  page.on('pageerror',e=>res.errors.push(String(e).slice(0,400)));page.on('console',m=>{if(m.type()==='error')res.errors.push(m.text().slice(0,300))});
  await page.goto(baseUrl()+'/city-look-all.html?layout=real&hour=12&quality=auto',{waitUntil:'load',timeout:120000});
  await page.waitForFunction(()=>window.__look&&window.__look.facades,{},{timeout:120000,polling:150});
  res.look=await page.evaluate(()=>window.__look.facades.error||window.__look.facades.stats);
  await page.waitForTimeout(1500);
  const poses=await page.evaluate(()=>{
   const L=window.__look.facades;if(!L.debug)return[];
   const fs=L.debug.faces.map((f,i)=>({i,f,area:f.covered.length*f.cellW*f.floors*f.floorH,dist:Math.hypot(f.cx,f.cz)}));
   const pick=(modern,near,far,skip=0)=>fs.filter(x=>x.f.modern===modern&&x.dist>near&&x.dist<far&&x.f.covered.length>=6&&x.f.floors>=5).sort((a,b)=>b.area-a.area)[skip];
   const out=[];
   for(const [name,x,dist,side,h] of [['masonryStreet',pick(0,40,170),26,.7,2.0],['masonryClose',pick(0,40,170),9,.9,1.9],['masonry2Street',pick(0,40,170,3),24,-.6,2.0],['curtainStreet',pick(1,40,200),30,.7,2.0],['curtainClose',pick(1,40,200),10,.8,1.9],['aerial',pick(0,40,170,1),70,.5,45]]){
    if(!x)continue;const f=x.f,w=f.covered.length*f.cellW;
    const base={x:f.cx,z:f.cz};
    out.push({name,face:x.i,eye:[base.x+f.normal.x*dist+f.t.x*dist*side,0.4+h,base.z+f.normal.z*dist+f.t.z*dist*side],target:[base.x,name==='aerial'?f.cy*.6:Math.min(f.cy,0.4+h+dist*.28),base.z],info:{modern:f.modern,bays:f.covered.length,floors:f.floors,cellW:+f.cellW.toFixed(2),floorH:+f.floorH.toFixed(2)}});
   }
   return out;
  });
  res.poses=poses;
  const shot=async(pose,on,night)=>{
   const r=await page.evaluate(async({pose,on,night})=>{
    const c=window.__mindCity,L=window.__look.facades,T=c.camera.constructor;
    window.__cityTime.set(night?21.5:12);await new Promise(r=>setTimeout(r,700));
    L.setEnabled(on);L.options.fadeSeconds=0; // Standbilder: ohne Überblenden, die Stadt rendert nebenher mit eigener Kamera
    const R=c.renderer,s=R.domElement,PC=Object.getPrototypeOf(window.__cityNick.camera).constructor;
    const cam=new PC(55,s.width/s.height,.2,4000);cam.position.set(...pose.eye);cam.lookAt(...pose.target);cam.updateMatrixWorld(true);
    const gl=R.getContext(),ext=gl.getExtension('EXT_disjoint_timer_query_webgl2');let q=null;
    for(let i=0;i<14;i++){R.render(c.scene,cam)}
    const samples=[];
    for(let i=0;i<12&&ext;i++){q=gl.createQuery();gl.beginQuery(ext.TIME_ELAPSED_EXT,q);R.render(c.scene,cam);gl.endQuery(ext.TIME_ELAPSED_EXT);
     await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
     for(let k=0;k<30&&!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE);k++)await new Promise(r=>setTimeout(r,8));
     if(gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE))samples.push(gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6);gl.deleteQuery(q)}
    R.render(c.scene,cam);const info={calls:R.info.render.calls,tris:R.info.render.triangles};
    const url=s.toDataURL('image/jpeg',.9);samples.sort((a,b)=>a-b);
    return {url,info,gpuP50:samples.length?+samples[samples.length>>1].toFixed(2):null,stats:{...L.stats}};
   },{pose,on,night});
   const name=`${pose.name}-${night?'night':'day'}-${on?'on':'off'}`;
   fs.writeFileSync(path.join(out,name+'.jpg'),Buffer.from(r.url.split(',')[1],'base64'));
   res.shots[name]={...r.info,gpuP50:r.gpuP50,facadeTris:r.stats.triangles,shown:r.stats.shown,detailed:r.stats.detailed,scale:r.stats.scale,selectMs:r.stats.selectMs};
  };
  const only=(a.indexOf('--only')>=0&&a[a.indexOf('--only')+1])||'';
  for(const p of poses){if(only&&!only.split(',').includes(p.name))continue;
   await shot(p,false,false);await shot(p,true,false);
   if(/Street|aerial/.test(p.name)){await shot(p,true,true);await shot(p,false,true)}}
 }catch(e){res.errors.push('RUN '+String(e&&e.stack||e).slice(0,500))}
 finally{await browser.close();free()}
 fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(res,null,1));
 console.log(JSON.stringify({errors:res.errors,look:res.look,poses:(res.poses||[]).map(p=>[p.name,p.info]),shots:res.shots},null,0));
})();
