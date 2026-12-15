const {baseUrl}=require('./e2e/base-url.cjs');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
let pw; try { pw=require('playwright') } catch { for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}} }
const lock='/tmp/city-look-browser.lock',out=fs.mkdtempSync('/tmp/odeon-rooftop-bar-');
(async()=>{let b,held=false;try{
 fs.mkdirSync(lock);held=true;b=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:process.env.VISIBLE!=='1',args:['--enable-webgl','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:1460,height:820},deviceScaleFactor:1.8});let errors=[];const pairs={};
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errors.push(m.text())});
 await p.goto(baseUrl()+'/city-look-rooftop-bar.html?rooftop=1&hour=22',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.__rooftopBarPreview?.triangles>0,{},{timeout:90000});await p.getByText('One Madison · Rooftop Bar',{exact:true}).waitFor();
 for(const view of ['Midtown','Downtown']){
  await p.getByRole('button',{name:view,exact:true}).click();
  const pic1=await p.screenshot({path:out+'/'+view+'-on.png'});
  const on=await p.evaluate(()=>({...__mindCity.perf.stats}));
  await p.getByRole('button',{name:'Bar ausblenden'}).click();
  const pic2=await p.screenshot({path:out+'/'+view+'-off.png'});
  const off=await p.evaluate(()=>({...__mindCity.perf.stats}));
  assert.notDeepEqual(pic1,pic2);
  assert(on.calls>off.calls,JSON.stringify({on,off}));assert(on.triangles>off.triangles);
  await p.getByRole('button',{name:'Bar einblenden'}).click();pairs[view]={calls:on.calls-off.calls,triangles:on.triangles-off.triangles};
 }
 await p.getByRole('button',{name:'Zur Bar',exact:true}).click();await p.screenshot({path:out+'/bar.png'});
 const measure=()=>p.evaluate(async()=>{const cam=__look.skyline.camera,dir=cam.position.clone();cam.getWorldDirection(dir);const yaw=Math.atan2(dir.x,dir.z);const ts=[];const t0=performance.now();await new Promise(r=>{const step=(t)=>{ts.push(t);__look.skyline.pointAt(yaw+Math.sin((t-t0)/200)*.1,-.08);if(t-t0<2800)requestAnimationFrame(step);else r();};requestAnimationFrame(step);});const ar=ts.slice(1).map((t,i)=>t-ts[i]).sort((a,b)=>a-b);return {fps:1000*ar.length/(ts.at(-1)-ts[0]),p95:ar[Math.floor(ar.length*.95)],frames:ar.length,dpr:devicePixelRatio};});
 await p.getByRole('button',{name:'Midtown',exact:true}).click();const on=await measure();await p.getByRole('button',{name:'Bar ausblenden'}).click();await p.getByRole('button',{name:'Midtown',exact:true}).click();const off=await measure();
 const report={out,headless:process.env.VISIBLE!=='1',pairs,perf:{on,off},errors};console.log(JSON.stringify(report));fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2));assert.deepEqual(errors,[]);
 await p.getByRole('button',{name:'Return to city'}).click();await p.waitForURL(/\/city\.html\?hour=22/);
 }finally{await b?.close();if(held)fs.rmdirSync(lock)}})().catch(e=>{console.error(e);process.exit(1)});
