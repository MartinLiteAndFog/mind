const {baseUrl}=require('./e2e/base-url.cjs');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
const dir=process.argv[2];if(!dir||!pw)throw Error('snapshot dir required');
(async()=>{const browser=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
try{const p=await browser.newPage({viewport:{width:1250,height:800},deviceScaleFactor:1});
let errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.location().url.endsWith('favicon.ico'))errors.push(m.text().slice(0,2000))});
await p.route('**/city.html*',r=>r.fulfill({body:fs.readFileSync(path.join(dir,'city.html'),'utf8').replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, '/city/prototype.js'),contentType:'text/html'}));await p.route('**/city/prototype.js*',r=>r.fulfill({path:path.join(dir,'prototype.js'),contentType:'text/javascript'}));
await p.goto(baseUrl()+'/city.html?layout=real&quality=city&hour=13',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>window.__cSignApply&&window.__cityFlight?.stats.ready&&!window.__cityFlight.flying&&__mindCity.live.mode==='live',{},{timeout:120000});
await p.locator('#pause').click();
const result=await p.evaluate(()=>{
 const T=__cThree,{scene,renderer:r,version}=__mindCity,g=r.getContext();
 const group=scene.getObjectByName('NYC signals and curved street lamps');
 const signs=group.children.filter(o=>o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.material.map?.isCanvasTexture&&o.material.side===T.DoubleSide);
 const types=signs.map(o=>o.geometry.parameters.width/o.geometry.parameters.height>3?'street':'regulatory');
 const PNG={},shots=[],front=[],back=[];
 const capture=(s,c)=>{r.render(s,c);const a=new Uint8Array(g.drawingBufferWidth*g.drawingBufferHeight*4);g.readPixels(0,0,g.drawingBufferWidth,g.drawingBufferHeight,g.RGBA,g.UNSIGNED_BYTE,a);return {a,png:r.domElement.toDataURL('image/png'),calls:r.info.render.calls,tris:r.info.render.triangles}};
 const diff=(a,b)=>{let n=0,max=0;for(let i=0;i<a.length;i+=4){let d=0;for(let j=0;j<3;j++)d=Math.max(d,Math.abs(a[i+j]-b[i+j]));if(d)n++;max=Math.max(max,d)}return {pixels:n,max}};
 const isolated=new T.Scene();isolated.background=new T.Color(0x151515);isolated.add(new T.AmbientLight(0xffffff,2));
 function signRender(o,side){const m=new T.Mesh(o.geometry,o.material);isolated.add(m);const w=o.geometry.parameters.width,h=o.geometry.parameters.height,ww=w*1.1,hh=ww*800/1250;const c=new T.OrthographicCamera(-ww/2,ww/2,hh/2,-hh/2,.01,10);c.position.set(0,0,side*3);c.lookAt(0,0,0);c.updateMatrixWorld(true);const a=capture(isolated,c);isolated.remove(m);return a}
 function street(hour){__cityTime.set(hour);const c=__cityNick.camera.clone();c.position.set(-24,2.4,12.5);c.lookAt(8,1.4,13.4);c.fov=65;c.aspect=1250/800;c.updateProjectionMatrix();c.updateMatrixWorld(true);r.shadowMap.needsUpdate=true;r.render(scene,c);return capture(scene,c)}
 for(const i of [0,1,8]){front[i]=signRender(signs[i],1);back[i]=signRender(signs[i],-1);PNG['sign-'+i+'-front-before']=front[i].png;PNG['sign-'+i+'-back-before']=back[i].png;}
 const d=street(13),n=street(22);PNG['day-before']=d.png;PNG['night-before']=n.png;
 const stats=__cSignApply(),second=__cSignApply();__cityTime.set(13);
 for(const i of [0,1,8]){const a=signRender(signs[i],1),b=signRender(signs[i],-1);PNG['sign-'+i+'-front-after']=a.png;PNG['sign-'+i+'-back-after']=b.png;shots.push({i,kind:types[i],frontDiff:diff(front[i].a,a.a),oldBackDiff:diff(back[i].a,b.a),frontBackDiff:diff(a.a,b.a)});}
 for(const [hour,old] of [[13,d],[22,n]]){const next=street(hour);PNG[(hour===13?'day':'night')+'-after']=next.png;shots.push({hour,old:{calls:old.calls,tris:old.tris},next:{calls:next.calls,tris:next.tris},diff:diff(old.a,next.a)});}
 return {version,stats,second,types,shots,PNG};
});
for(const [k,v] of Object.entries(result.PNG))fs.writeFileSync(path.join(dir,k+'.png'),Buffer.from(v.split(',')[1],'base64'));delete result.PNG;result.errors=errors;
fs.writeFileSync(path.join(dir,'sign-report.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
assert.equal(result.stats.street,8);assert.equal(result.stats.regulatory,1);assert.equal(result.stats.materials,3);assert.equal(result.second.materials,0);
for(const s of result.shots.filter(x=>x.kind)){assert.equal(s.frontDiff.pixels,0);assert.ok(s.oldBackDiff.pixels>100);if(s.kind==='street')assert.ok(s.frontBackDiff.max<=2);}
for(const s of result.shots.filter(x=>x.hour)){assert.deepEqual(s.old,s.next);assert.ok(s.diff.pixels>0);}
assert.equal(errors.length,0);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
