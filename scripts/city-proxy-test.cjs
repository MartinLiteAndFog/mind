const {baseUrl}=require('./e2e/base-url.cjs');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
const bundle=process.argv[2];if(!bundle)throw Error('Usage: node scripts/city-proxy-test.cjs <isolated bundle>');
(async()=>{const b=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});try{
const p=await b.newPage({viewport:{width:1250,height:800}});
let errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errs.push(m.text())});
await p.route('**/city/prototype.js*',r=>r.fulfill({path:bundle,contentType:'text/javascript'}));
// Deliberately slow massing fetch to cover the initially interactive district.
await p.route('**/city/manhattan-massing.json',async r=>{await new Promise(res=>setTimeout(res,1200));await r.continue()});
await p.addInitScript(()=>{window.__proxyTest=[];function tick(){const f=window.__cityFlight?.stats,l=document.getElementById('loading');if(f&&l){const x={ready:f.ready,detail:f.detailVisible,proxy:f.proxyVisible,cover:!l.classList.contains('hidden'),mode:f.mode,tiles:f.tiles};const a=window.__proxyTest;if(!a.length||JSON.stringify(a.at(-1))!==JSON.stringify(x))a.push(x)}requestAnimationFrame(tick)}requestAnimationFrame(tick)});
await p.goto(baseUrl()+'/city.html?layout=real&view=facades&hour=13&quality=city');
await p.waitForFunction(()=>window.__cityFlight?.stats.ready&&!window.__cityFlight.flying,{},{timeout:120000});
await p.waitForTimeout(500);
const startup=await p.evaluate(()=>window.__proxyTest);
const bad=startup.filter(x=>x.detail&&x.proxy&&!x.cover);
if(bad.length)throw Error('Uncovered proxy/detail overlap: '+JSON.stringify(bad));
const memory=await p.evaluate(()=>{let n=0,v=0;window.__mindCity.scene.traverse(o=>{if(o.isMesh&&o.name.startsWith('Manhattan tile ')){if(o.geometry.attributes.normal)n++;v+=o.geometry.attributes.position.count}});return {normalAttrs:n,activeVertices:v,normalBytesAvoided:v*12}});
if(memory.normalAttrs)throw Error('Unused tile normals present');
await p.screenshot({path:'/tmp/city-c-facades-fixed.png'});
await p.evaluate(()=>window.__cityFlight.fly('island'));
await p.waitForFunction(()=>!window.__cityFlight.flying&&window.__cityFlight.mode==='island',{},{timeout:60000});
const island=await p.evaluate(()=>window.__cityFlight.stats);
if(!island.proxyVisible||island.detailVisible)throw Error('Incorrect island visibility');
await p.evaluate(()=>window.__cityFlight.fly('street'));
await p.waitForFunction(()=>!window.__cityFlight.flying&&window.__cityFlight.mode==='street',{},{timeout:60000});
const street=await p.evaluate(()=>window.__cityFlight.stats);
if(street.proxyVisible||!street.detailVisible)throw Error('Incorrect return visibility');
const transitions=await p.evaluate(()=>window.__proxyTest);
if(transitions.some(x=>x.detail&&x.proxy&&!x.cover))throw Error('Overlap in transition');
if(errs.length)throw Error(errs.join('; '));
console.log(JSON.stringify({startup,transitionCount:transitions.length,memory,island:{proxy:island.proxyVisible,detail:island.detailVisible},street:{proxy:street.proxyVisible,detail:street.detailVisible},errors:errs},null,2));
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
