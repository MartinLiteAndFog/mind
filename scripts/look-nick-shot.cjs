#!/usr/bin/env node
const {baseUrl}=require('./e2e/base-url.cjs');
// Look-Paket nick: Nahbilder der Strassenfigur in Bewegung (Stand, Gehen, Laufen, Seitschritt, Sprung) + Messwerte.
// node scripts/look-nick-shot.cjs <ausgabeordner> [--off] [--orbit px] [--quality auto]
// Gleiche Browsersperre wie look-shot.cjs (/tmp/city-look-browser.lock), ein Browser, kurze Laufzeit.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
let pw;try{pw=require('playwright')}catch{const b=path.join(os.homedir(),'.npm','_npx');for(const d of fs.readdirSync(b)){try{pw=require(path.join(b,d,'node_modules','playwright'));break}catch{}}}
if(!pw)throw Error('Playwright fehlt');
const a=process.argv.slice(2),out=a[0];if(!out){console.error('usage: look-nick-shot.cjs <out> [--off] [--orbit px]');process.exit(1)}
const opt=k=>{const i=a.indexOf(k);return i<0?null:a[i+1]},off=a.includes('--off'),orbit=Number(opt('--orbit')||0);
const url=`${baseUrl()}/city-look-nick.html?layout=real&hour=12&quality=${opt('--quality')||'auto'}${off?'&look=off':''}${opt('--extra')?'&'+opt('--extra'):''}`;
const LOCK='/tmp/city-look-browser.lock';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 for(let i=0;;i++){try{fs.mkdirSync(LOCK);break}catch{try{if(Date.now()-fs.statSync(LOCK).mtimeMs>6*60e3)fs.rmdirSync(LOCK)}catch{};if(i>720)throw Error('Browsersperre nicht frei');await sleep(1000)}}
 const free=()=>{try{fs.rmdirSync(LOCK)}catch{}};process.on('exit',free);process.on('SIGINT',()=>process.exit(1));process.on('SIGTERM',()=>process.exit(1));
 fs.mkdirSync(out,{recursive:true});
 const browser=await pw.chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
 const res={url,at:new Date().toISOString(),errors:[],shots:{}};
 try{
  const page=await browser.newPage({viewport:{width:1200,height:800},deviceScaleFactor:1});
  page.on('pageerror',e=>res.errors.push(String(e).slice(0,400)));
  page.on('console',m=>{if(m.type()==='error'||m.text().includes('[look'))res.errors.push(m.text().slice(0,400))});
  await page.goto(url,{waitUntil:'load',timeout:120000});
  await page.waitForFunction(()=>window.__mindCity&&document.querySelector('#loading').classList.contains('hidden'),{},{timeout:120000,polling:150});
  await page.waitForFunction(()=>window.__look&&window.__look.nick,{},{timeout:60000,polling:150});
  await page.addStyleTag({content:'#loading{display:none!important}'});
  const state=()=>page.evaluate(()=>{const l=window.__look.nick||{};const s=window.__cityNick.stats;return {look:l.stats||l,player:{position:s.position,speed:s.speed,jumpHeight:s.jumpHeight,motion:s.motion,active:s.active},calls:window.__mindCity.renderer.info.render.calls}});
  await page.evaluate(()=>{const c=window.__mindCity.renderer.domElement.getBoundingClientRect();window.__cityNick.dropAt(c.left+c.width*.52,c.top+c.height*.5)});
  await sleep(1800);
  if(orbit){const c=await page.evaluate(()=>{const r=window.__mindCity.renderer.domElement.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});
   await page.mouse.move(c.x,c.y);await page.mouse.down({button:'right'});for(let i=1;i<=12;i++){await page.mouse.move(c.x+orbit*i/12,c.y);await sleep(30)}await page.mouse.up({button:'right'});await sleep(600)}
  // Nahaufnahme mit eigener Kamera (gleiche Szene, gleicher Renderer), Winkel relativ zur Blickrichtung der Figur
  const close=async(name,az,dist,h,look,fov)=>{const url=await page.evaluate(([az,dist,h,look,fov])=>{const c=window.__mindCity,r=c.renderer,root=c.scene.getObjectByName('Nick Cave · playable character');
    const T=window.__mindCity.scene.children[0].constructor;const THREE_PC=window.__cityNick.camera.constructor;const cam=new THREE_PC(fov||32,r.domElement.width/r.domElement.height,.03,200);
    const f=root.rotation.y+az,p=root.position,g=(root.userData.walkGround??p.y)-.006;cam.position.set(p.x+Math.sin(f)*dist,g+h,p.z+Math.cos(f)*dist);cam.lookAt(p.x,g+look,p.z);
    r.render(c.scene,cam);return r.domElement.toDataURL('image/png')},[az,dist,h,look,fov]);
   fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(url.split(',')[1],'base64'))};
  const studio=async(tag)=>{await close(tag+'_front',0,3.1,1.0,.78);await close(tag+'_34',.75,3.1,1.05,.78);await close(tag+'_side',Math.PI/2,3.1,1.0,.78);await close(tag+'_back',Math.PI,3.1,1.05,.78);await close(tag+'_portrait',.35,.85,1.42,1.36,30)};
  const shot=async(name,extra)=>{await page.screenshot({path:path.join(out,name+'.png')});res.shots[name]={...(await state()),...(extra||{})}};
  const key=(k,v)=>page.evaluate(([k,v])=>window.__cityNick.setInput(k,v),[k,v]);
  await shot('idle');
  await studio('idle');
  await key('w',true);await sleep(1400);await shot('walk_a');await close('walk_34',.9,3.0,1.0,.78);await close('walk_side',Math.PI/2,3.0,1.0,.78);await sleep(230);await shot('walk_b');await key('w',false);
  await sleep(900);
  await key('w',true);await key('shift',true);await sleep(1400);await shot('run_a');await close('run_side',Math.PI/2,3.2,1.0,.78);await sleep(170);await shot('run_b');await key('shift',false);await key('w',false);
  await sleep(900);
  await key('a',true);await sleep(1300);await shot('strafe_left');await key('a',false);
  await key('d',true);await sleep(1300);await shot('strafe_right');await key('d',false);
  await sleep(900);
  await key('space',true);await sleep(60);await key('space',false);await sleep(250);await shot('jump_air');await close('jump_side',Math.PI/2,3.4,1.2,.95);await sleep(520);await shot('jump_land');
  await sleep(1200);await shot('idle_after');
 }catch(e){res.errors.push('RUN: '+String(e&&e.stack||e).slice(0,600))}
 finally{await browser.close();free()}
 fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(res,null,1));
 console.log(JSON.stringify({errors:res.errors,idle:res.shots.idle,walk:res.shots.walk_a?.look?.weights,run:res.shots.run_a?.look?.weights},null,1));
})();
