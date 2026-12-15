const {baseUrl}=require('./e2e/base-url.cjs');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
const dir=process.argv[2];(async()=>{const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});try{
const p=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errors.push(m.text())});
await p.route('**/city.html*',r=>r.fulfill({body:fs.readFileSync(path.join(dir,'city.html'),'utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js'),contentType:'text/html'}));await p.route('**/city/prototype.js*',r=>r.fulfill({path:path.join(dir,'prototype.js'),contentType:'text/javascript'}));
await p.goto(baseUrl()+'/city.html?hour=15',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__quantOffice&&__cityFlight.stats.ready&&__mindCity.live.mode==='live',{},{timeout:120000});
await p.locator('#pause').click();const initial=await p.evaluate(()=>__quantOffice.stats);assert.equal(initial.nodeIds.length,4);assert.ok(initial.assigned>=5);assert.equal(initial.visible,false);
const pose=()=>p.evaluate(()=>{const c=__mindCity.camera;return [c.position.toArray(),c.quaternion.toArray(),c.zoom,c.near,c.far].flat()});
const snap=()=>p.evaluate(()=>__cityNick.stats);
assert.equal(await p.evaluate(()=>__cityNick.enter(-26,14.2)),true);await p.waitForTimeout(300);
const signs=await p.evaluate(()=>window.__citySignFaces);assert.equal(signs.street,8);assert.equal(signs.regulatory,1);
await p.locator('#nickMouse').click();await p.waitForTimeout(350);let nativeLock=await p.evaluate(()=>document.pointerLockElement===__mindCity.renderer.domElement);console.log('LOCK',nativeLock);
let mouseDelta=null,unlocked=false,stopped=null;
if(nativeLock){const before=await snap();await p.mouse.move(900,400,{steps:5});await p.waitForTimeout(250);const after=await snap();mouseDelta=after.yaw-before.yaw;console.log('YAW',mouseDelta);assert.ok(Math.abs(mouseDelta)>.01);
 await p.keyboard.down('w');await p.waitForTimeout(350);await p.keyboard.press('Tab');await p.waitForTimeout(250);unlocked=await p.evaluate(()=>!document.pointerLockElement);assert.ok(unlocked);stopped=await snap();assert.equal(stopped.speed,0);assert.equal(stopped.heldKeys.length,0);await p.keyboard.up('w');
}else{console.log('Native pointer lock unavailable in this browser; testing right-drag fallback');}
const before=await snap();await p.mouse.move(680,460);await p.mouse.down({button:'right'});await p.mouse.move(800,460,{steps:5});await p.mouse.up({button:'right'});await p.waitForTimeout(200);const delta=(await snap()).yaw-before.yaw;assert.ok(delta<-.3,'mouse drag yaw '+delta);
let contact=null;for(let i=0;i<12;i++){const labels=p.locator('.residentName').filter({visible:true});const candidates=await labels.evaluateAll(es=>es.filter(e=>e.style.visibility==='visible'&&e.textContent.trim()).map(e=>e.textContent));if(candidates.length){const el=labels.filter({hasText:candidates[0]}).first();try{await el.click({timeout:800});contact=await p.locator('#detailTitle').textContent();if(await p.locator('#detail').isVisible()&&contact===candidates[0])break}catch{}contact=null;}await p.mouse.move(680,460);await p.mouse.down({button:'right'});await p.mouse.move(770,460,{steps:3});await p.mouse.up({button:'right'});await p.waitForTimeout(160)}assert.ok(contact,'no selectable contact');assert.ok(await p.locator('#detailNodeLink').isVisible());await p.keyboard.press('Escape');assert.equal(await p.evaluate(()=>__cityNick.active),false);
console.log(JSON.stringify({nativeLock,mouseDelta,unlocked,stopped:stopped?.speed,dragDelta:delta,contactSelected:true,signs,errors}));assert.equal(errors.length,0);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});

