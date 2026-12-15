const {baseUrl}=require('./e2e/base-url.cjs');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
const dir=process.argv[2];if(!dir||!pw)throw Error('snapshot dir required');
(async()=>{const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
try{const p=await browser.newPage({viewport:{width:1250,height:800},deviceScaleFactor:1});
let errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errors.push(m.text().slice(0,1000))});
const html=fs.readFileSync(path.join(dir,'city.html'),'utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js');
await p.route('**/city.html*',r=>r.fulfill({body:html,contentType:'text/html'}));await p.route('**/city/prototype.js*',r=>r.fulfill({path:path.join(dir,'prototype.js'),contentType:'text/javascript'}));
await p.goto(baseUrl()+'/city.html?layout=real&quality=city&hour=13',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>window.__citySpaces?.rooms.length===2&&window.__cityFlight?.stats.ready&&window.__mindCity.live.mode==='live',{},{timeout:120000});
await p.locator('#pause').click();
const result={version:await p.evaluate(()=>__mindCity.version),cases:[]};
const initial=await p.evaluate(()=>({rooms:__citySpaces.rooms.map(r=>({id:r.id,assigned:!!r.assignment?.nodeId,named:!!r.title,openable:r.openable})),live:__mindCity.live.visible}));
assert.equal(initial.rooms.length,2);assert.ok(initial.rooms.every(r=>r.assigned&&r.named&&r.openable));
assert.equal(await p.evaluate(()=>new Set(__citySpaces.rooms.map(r=>r.assignment.nodeId)).size),2);
result.initial=initial;
const snap=()=>p.evaluate(()=>{const c=__mindCity.camera;return {pos:c.position.toArray(),quaternion:c.quaternion.toArray(),zoom:c.zoom,near:c.near,far:c.far}});
const restore=async(before)=>{await p.waitForFunction(()=>__citySpaces.state==='idle'&&__citySpaces.activeId===null);const after=await snap();return Math.max(...before.pos.map((v,i)=>Math.abs(v-after.pos[i])),...before.quaternion.map((v,i)=>Math.abs(v-after.quaternion[i])),Math.abs(before.zoom-after.zoom),Math.abs(before.near-after.near),Math.abs(before.far-after.far))};
for(const hour of [13,22]){
 await p.evaluate(h=>__cityTime.set(h),hour);
 for(const room of initial.rooms){
  const before=await snap();
  await p.locator('#spacePilot').click();
  await p.locator('[data-room-id="'+room.id+'"]').click();
  await p.locator('#detailAction').click();
  await p.waitForFunction(id=>__citySpaces.state==='inside'&&__citySpaces.activeId===id,room.id,{timeout:15000});
  await p.waitForTimeout(300);
  assert.ok(await p.locator('#spaceMind').isVisible());
  assert.equal(await p.evaluate(()=>__cityNick.enter(0,0)),false);
  await p.screenshot({path:path.join(dir,'hour'+hour+'-'+room.id.replaceAll(':','-')+'.png')});
  const render=await p.evaluate(()=>({...__mindCity.perf.stats}));
  await p.keyboard.press('Escape');
  const error=await restore(before);assert.ok(error<.0001,'camera delta '+error);
  assert.equal(await p.evaluate(()=>__cityFlight.mode),'street');
  result.cases.push({hour,room:room.id,render,restoreError:error});
 }
}
// Cancellation while approaching and no unintended flight.
const before=await snap();await p.evaluate(id=>__citySpaces.open(id),initial.rooms[0].id);await p.keyboard.press('Escape');assert.ok(await restore(before)<.0001);
assert.equal(await p.evaluate(()=>__citySpaces.open('invalid')),false);
await p.evaluate(()=>__cityFlight.fly('island'));
await p.waitForFunction(()=>__cityFlight.mode==='island'&&!__cityFlight.flying,{},{timeout:30000});
result.island=await p.evaluate(()=>({...__mindCity.perf.stats,cache:__cityFlight.stats.cacheUsed}));
assert.equal(await p.evaluate(id=>__citySpaces.open(id),initial.rooms[0].id),false);
await p.evaluate(()=>__cityFlight.fly('street'));
await p.waitForFunction(()=>__cityFlight.mode==='street'&&!__cityFlight.flying,{},{timeout:30000});
result.returned=await p.evaluate(()=>__mindCity.live.visible);
await p.locator('#pause').click();
assert.ok(await p.evaluate(()=>__cityNick.enter(-26,14.2)));
const beforeWalk=await p.evaluate(()=>__cityNick.stats.distance);
assert.equal(await p.evaluate(id=>__citySpaces.open(id),initial.rooms[0].id),false);
await p.keyboard.down('w');await p.waitForTimeout(1400);await p.keyboard.up('w');
result.nickDistance=(await p.evaluate(()=>__cityNick.stats.distance))-beforeWalk;assert.ok(result.nickDistance>.1);
await p.keyboard.press('Escape');await p.waitForFunction(()=>!__cityNick.active);assert.equal(await p.evaluate(()=>__cityFlight.mode),'street');
// Direct API flight during an open room must close the adapter before snapshots.
await p.evaluate(id=>__citySpaces.open(id),initial.rooms[0].id);await p.waitForFunction(()=>__citySpaces.state==='inside');
await p.evaluate(()=>__cityFlight.fly('island'));assert.equal(await p.evaluate(()=>__citySpaces.state),'idle');assert.equal(await p.evaluate(()=>__citySpaces.activeId),null);
await p.waitForFunction(()=>__cityFlight.mode==='island'&&!__cityFlight.flying,{},{timeout:30000});
result.flightFromRoomClosed=true;
result.errors=errors;fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));assert.equal(errors.length,0);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});

