const {baseUrl}=require('./e2e/base-url.cjs');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
const dir=process.argv[2];(async()=>{const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});try{
const p=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errors.push(m.text())});
await p.route('**/city.html*',r=>r.fulfill({body:fs.readFileSync(path.join(dir,'city.html'),'utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js'),contentType:'text/html'}));await p.route('**/city/prototype.js*',r=>r.fulfill({path:path.join(dir,'prototype.js'),contentType:'text/javascript'}));
await p.goto(baseUrl()+'/city.html?hour=15&character=rig',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__quantOffice&&__cityFlight.stats.ready&&__mindCity.live.mode==='live',{},{timeout:120000});
await p.locator('#pause').click();const initial=await p.evaluate(()=>__quantOffice.stats);assert.equal(initial.nodeIds.length,4);assert.ok(initial.assigned>=5);assert.equal(initial.visible,false);
const pose=()=>p.evaluate(()=>{const c=__mindCity.camera;return [c.position.toArray(),c.quaternion.toArray(),c.zoom,c.near,c.far].flat()});
const stats=()=>p.evaluate(()=>__cityNick.stats);
const model=await p.evaluate(()=>__cityCharacter);assert.equal(model.mode,'rig-pilot');assert.equal(model.bones,21);assert.equal(model.clips.length,6);assert.ok(model.triangles<=35000);
const poses=[];async function enter(){assert.ok(await p.evaluate(()=>__cityNick.enter(-26,14.2)));await p.waitForTimeout(300)}
await enter();assert.equal((await stats()).motion,'Idle');await p.screenshot({path:path.join(dir,'rig-idle.png')});
for(const [key,expected] of [['w','Walk'],['a','StrafeLeft'],['d','StrafeRight'],['Shift+w','Run'],['Space','Jump']]){
 await p.keyboard.press('Escape');await enter();const keys=key.split('+');for(const k of keys)await p.keyboard.down(k);let state=null;for(let i=0;i<20;i++){await p.waitForTimeout(50);state=await stats();if(state.motion===expected)break}assert.equal(state.motion,expected,JSON.stringify(state));await p.waitForTimeout(expected==='Jump'?100:360);state=await stats();assert.ok(Number.isFinite(state.footError));await p.screenshot({path:path.join(dir,'rig-'+expected+'.png')});for(const k of keys.reverse())await p.keyboard.up(k);await p.waitForTimeout(1200);const rest=await stats();assert.equal(rest.motion,'Idle');assert.ok(rest.speed<.05);poses.push({clip:state.motion,distance:state.distance,jump:state.jumpHeight,footError:state.footError,stopped:rest.speed});
}
const names=await p.locator('.residentName').evaluateAll(es=>es.filter(e=>e.style.visibility==='visible').length);assert.ok(await p.locator('#panel').isVisible());await p.keyboard.press('Escape');assert.equal(await p.evaluate(()=>__cityNick.active),false);const contacts=await p.evaluate(()=>__cityContactMeetings.stats);assert.equal(contacts.duplicates,0);
const result={model,poses,names,contacts,errors};console.log(JSON.stringify(result));fs.writeFileSync(path.join(dir,'rig-report.json'),JSON.stringify(result,null,2));assert.equal(errors.length,0);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});

