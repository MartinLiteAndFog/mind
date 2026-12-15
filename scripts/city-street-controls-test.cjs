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
const enter=async()=>{assert.equal(await p.evaluate(()=>__cityNick.enter(-26,14.2)),true);await p.waitForTimeout(100);};
const key=async(k,ms=500)=>{await p.keyboard.down(k);await p.waitForTimeout(ms);await p.keyboard.up(k);await p.waitForTimeout(350);};
const move=async(k,ms)=>{await enter();const a=await snap();await key(k,ms);const b=await snap();const dx=b.position[0]-a.position[0],dz=b.position[2]-a.position[2],right=dx*(-Math.cos(a.yaw))+dz*Math.sin(a.yaw),forward=dx*Math.sin(a.yaw)+dz*Math.cos(a.yaw);await p.keyboard.press('Escape');return {right,forward,distance:b.distance,speed:b.speed,held:b.heldKeys}};
const left=await move('a',550),right=await move('d',550);assert.ok(left.right<-.08,'A wrong: '+JSON.stringify(left));assert.ok(right.right>.08,'D wrong: '+JSON.stringify(right));assert.ok(!left.held.length&&!right.held.length);console.log('STRAFE',left,right);
await enter();await p.keyboard.down('w');await p.waitForTimeout(400);await p.keyboard.up('w');await p.waitForTimeout(650);const stopped=await snap();await p.waitForTimeout(450);assert.ok((await snap()).distance-stopped.distance<.025,'movement continued');
await p.keyboard.down('Space');await p.waitForTimeout(220);const jump=await snap();await p.keyboard.up('Space');await p.waitForTimeout(900);assert.ok(jump.jumpHeight>.1,'jump '+jump.jumpHeight);assert.ok((await snap()).jumpHeight<.001);
await p.keyboard.down('Shift');await p.keyboard.down('w');await p.waitForTimeout(300);const sprint=await snap();await p.keyboard.up('w');await p.keyboard.up('Shift');assert.ok(sprint.speed>2,'sprint '+sprint.speed);
await p.keyboard.down('w');await p.waitForTimeout(200);await p.evaluate(()=>window.dispatchEvent(new Event('blur')));const blur=await snap();assert.equal(blur.heldKeys.length,0);assert.equal(blur.speed,0);await p.keyboard.up('w');
assert.ok(await p.locator('#panel').isVisible());assert.ok(await p.locator('#dock').isVisible());assert.ok(await p.locator('#labels').isVisible());await p.screenshot({path:path.join(dir,'street.png')});
// Aim toward a nearby real contact using the perspective camera; inspect labels on live view.
await p.keyboard.press('Escape');const sites=await p.evaluate(()=>__mindCity.sites.length);assert.ok(sites>0);await enter();
const labelCounts=[];for(let i=0;i<8;i++){await p.mouse.move(700,440);await p.mouse.down({button:'right'});await p.mouse.move(700+Math.round(1000/8),440,{steps:4});await p.mouse.up({button:'right'});await p.waitForTimeout(150);labelCounts.push(await p.locator('.residentName').evaluateAll(es=>es.filter(e=>e.style.visibility==='visible').length))}
const visible=await p.locator('.residentName').evaluateAll(es=>es.filter(e=>e.style.visibility==='visible').map(e=>e.textContent));assert.ok(Math.max(...labelCounts)>0,'no street labels '+labelCounts);await p.keyboard.press('Escape');assert.equal(await p.evaluate(()=>__cityNick.active),false);
const result={left,right,stopped:stopped.speed,jumpHeight:jump.jumpHeight,sprintSpeed:sprint.speed,blurClears:blur.speed===0,labels:labelCounts,hud:true,errors};console.log(JSON.stringify(result));fs.writeFileSync(path.join(dir,'street-report.json'),JSON.stringify(result,null,2));assert.equal(errors.length,0);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});

