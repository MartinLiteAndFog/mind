const {baseUrl}=require('./e2e/base-url.cjs');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
const dir=process.argv[2];(async()=>{const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});try{
const p=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errors.push(m.text())});
await p.route('**/city.html*',r=>r.fulfill({body:fs.readFileSync(path.join(dir,'city.html'),'utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js'),contentType:'text/html'}));await p.route('**/city/prototype.js*',r=>r.fulfill({path:path.join(dir,'prototype.js'),contentType:'text/javascript'}));
await p.goto(baseUrl()+'/city.html?hour=15',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__quantOffice&&__cityFlight.stats.ready&&__mindCity.live.mode==='live',{},{timeout:120000});
await p.locator('#pause').click();const initial=await p.evaluate(()=>__quantOffice.stats);assert.equal(initial.nodeIds.length,4);assert.ok(initial.assigned>=5);assert.equal(initial.visible,false);
const pose=()=>p.evaluate(()=>{const c=__mindCity.camera;return [c.position.toArray(),c.quaternion.toArray(),c.zoom,c.near,c.far].flat()});
const original=await pose();
const point=await p.evaluate(()=>{const c=__mindCity.camera,box=__quantOffice.band,pt=box.getCenter(c.position.clone()).project(c);return {x:(pt.x*.5+.5)*innerWidth,y:(-.5*pt.y+.5)*innerHeight}});
await p.mouse.move(point.x,point.y);await p.waitForTimeout(100);
const hover=await p.locator('#personHover').textContent();console.log('hover',point,hover,await p.locator('#personHover').isVisible());assert.match(hover,/Quant.*Floor 4/);
await p.screenshot({path:path.join(dir,'hover.png')});
await p.mouse.click(point.x,point.y);await p.waitForFunction(()=>__quantOffice.state==='approaching');
await p.waitForTimeout(500);await p.screenshot({path:path.join(dir,'approach.png')});
await p.waitForFunction(()=>__quantOffice.state==='inside',{},{timeout:15000});
assert.equal(await p.evaluate(()=>__quantOffice.stats.towerVisible),true);assert.ok(await p.evaluate(()=>__quantOffice.stats.retainedMeshes>0));
assert.equal(await p.evaluate(()=>__quantOffice.camera.isOrthographicCamera),true);
assert.equal(await p.evaluate(()=>__cityNick.enter(-26,14.2)),false);
await p.waitForTimeout(650);await p.screenshot({path:path.join(dir,'office.png')});
const office=await p.evaluate(()=>({...__quantOffice.stats,render:__mindCity.perf.stats}));
assert.equal(await p.locator('.quantDeskLabel').count(),4);await p.locator('.quantDeskLabel').first().click();assert.ok(await p.locator('#quantNode').isVisible());
const nodeTitle=await p.locator('#quantNodeTitle').textContent();assert.ok(nodeTitle);assert.ok(await p.locator('#quantChildren button').count()>0);await p.locator('#quantChildren button').first().click();assert.notEqual(await p.locator('#quantNodeTitle').textContent(),nodeTitle);
await p.locator('#quantNodeClose').click();await p.mouse.move(650,450);await p.mouse.wheel(0,-200);await p.waitForTimeout(200);
await p.keyboard.press('Escape');await p.waitForFunction(()=>__quantOffice.state==='idle',{},{timeout:15000});
const restored=await pose();const delta=Math.max(...original.map((v,i)=>Math.abs(v-restored[i])));assert.ok(delta<.001,'camera restore '+delta);assert.ok(await p.evaluate(()=>__quantOffice.stats.materialsRestored&&__quantOffice.stats.towerVisible));
await p.locator('#quantPilot').click();await p.waitForFunction(()=>__quantOffice.state==='approaching');await p.keyboard.press('Escape');await p.waitForFunction(()=>__quantOffice.state==='idle');assert.ok(await p.evaluate(()=>__quantOffice.stats.materialsRestored));
const result={initial,office,hover:true,deskSelected:true,cameraRestore:delta,cancelled:true,contacts:await p.evaluate(()=>__cityContactMeetings.stats),errors};console.log(JSON.stringify(result));fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify(result,null,2));assert.equal(errors.length,0);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});

