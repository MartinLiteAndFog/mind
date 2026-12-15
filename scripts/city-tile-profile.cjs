const {baseUrl}=require('./e2e/base-url.cjs');
// Isolated live-browser A/B. No dist, source entrypoint, or server mutation.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {execFileSync}=require('node:child_process');
let pw;try{pw=require('playwright')}catch{for(const d of fs.readdirSync(path.join(os.homedir(),'.npm','_npx'))){try{pw=require(path.join(os.homedir(),'.npm','_npx',d,'node_modules','playwright'));break}catch{}}}
if(!pw)throw Error('Playwright unavailable');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'city-c-profile-'));
const root=process.cwd();
execFileSync(path.join(root,'node_modules/.bin/esbuild'),[path.join(root,'src/city/city-tile-culling.js'),'--bundle','--format=iife','--global-name=CityTileTest','--outfile='+path.join(tmp,'probe.js')]);
(async()=>{
 const b=await pw.chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
 try{
 const p=await b.newPage({viewport:{width:1460,height:820},deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push({message:m.text().slice(0,200),url:m.location().url})});
 await p.goto(baseUrl()+'/city.html?layout=real&hour=12&quality=city',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.__cityFlight?.stats.ready&&!window.__cityFlight.flying&&document.querySelector('#loading').classList.contains('hidden'),{},{timeout:120000});
 await p.addScriptTag({path:path.join(tmp,'probe.js')});
 const report=await p.evaluate(async()=>{
  const {scene,renderer:r,camera:c,version}=window.__mindCity,f=window.__cityFlight,g=r.getContext();
  const tiles=[];scene.traverse(o=>{if(o.isMesh&&o.name.startsWith('Manhattan tile '))tiles.push(o)});
  const ext=g.getExtension('EXT_disjoint_timer_query_webgl2'),debug=g.getExtension('WEBGL_debug_renderer_info');
  const geometry=new Set(),arrays=new Set(),images=new Set(),textures=new Set();
  const groups={};scene.traverse(o=>{if(!o.isMesh)return;let top=o;while(top.parent&&top.parent!==scene)top=top.parent;const key=top.name||top.type;const item=groups[key]??={meshes:0,triangles:0};item.meshes++;item.triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);geometry.add(o.geometry);if(o.instanceMatrix)arrays.add(o.instanceMatrix.array.buffer);if(o.instanceColor)arrays.add(o.instanceColor.array.buffer);
  for(const m of Array.isArray(o.material)?o.material:[o.material])for(const v of Object.values(m||{}))if(v?.isTexture){textures.add(v);if(v.image)images.add(v.image)}});
  let meshBytes=0;for(const geo of geometry){for(const a of [...Object.values(geo.attributes),geo.index])if(a)arrays.add((a.array??a.data?.array).buffer)}for(const a of arrays)meshBytes+=a.byteLength;
  const assets=performance.getEntriesByType('resource').filter(x=>new URL(x.name).pathname.startsWith('/city/')&&x.transferSize>0).map(x=>({path:new URL(x.name).pathname,bytes:x.transferSize,ms:Math.round(x.duration)})).sort((a,b)=>b.bytes-a.bytes).slice(0,15);
  const culler=CityTileTest.createTileCuller();
  const capture=()=>{const a=new Uint8Array(g.drawingBufferWidth*g.drawingBufferHeight*4);g.readPixels(0,0,g.drawingBufferWidth,g.drawingBufferHeight,g.RGBA,g.UNSIGNED_BYTE,a);return a};
  function render(test,read=false){
   culler.prepare(c);const hidden=[];if(test)for(const m of tiles)if(m.visible&&!culler.visible(m)){hidden.push(m);m.visible=false}
   r.shadowMap.needsUpdate=false;
   r.render(scene,c);
   const stats={draws:r.info.render.calls,tris:r.info.render.triangles,hidden:hidden.length};
   const pixels=read?capture():null;for(const m of hidden)m.visible=true;
   return {stats,pixels}
  }
  async function measure(){
   // Paired renders within the same JS callback: identical camera and actor state.
   const a=render(false,true),b=render(true,true);
   let different=0,maxDelta=0;for(let i=0;i<a.pixels.length;i+=4){let d=0;for(let j=0;j<3;j++)d=Math.max(d,Math.abs(a.pixels[i+j]-b.pixels[i+j]));if(d>0)different++;maxDelta=Math.max(maxDelta,d)}
   const timings={base:[],box:[]};let disjoint=false;
   if(ext){
    // Interleave order to avoid systematic warmup bias. GPU query is scoped to one render.
    for(let i=0;i<6;i++)for(const test of i%2?[true,false]:[false,true]){
     const q=g.createQuery();g.beginQuery(ext.TIME_ELAPSED_EXT,q);render(test);g.endQuery(ext.TIME_ELAPSED_EXT);
     g.flush();for(let j=0;j<120&&!g.getQueryParameter(q,g.QUERY_RESULT_AVAILABLE);j++)await new Promise(r=>setTimeout(r,8));
     if(g.getParameter(ext.GPU_DISJOINT_EXT))disjoint=true;
     if(g.getQueryParameter(q,g.QUERY_RESULT_AVAILABLE))timings[test?'box':'base'].push(g.getQueryParameter(q,g.QUERY_RESULT)/1e6);
     g.deleteQuery(q);
    }
   }
   const median=a=>a.length?[...a].sort((a,b)=>a-b)[Math.floor(a.length/2)]:null;
   return {span:f.stats.span,base:a.stats,box:b.stats,pixelDifference:{different,maxDelta},gpuMedianMs:{base:median(timings.base),box:median(timings.box)},timings,disjoint}
  }
  const output={version,gpu:debug?g.getParameter(debug.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER),tileCount:tiles.length,meshBytes,geometryCount:geometry.size,textureCount:textures.size,uniqueImages:images.size,rendererMemory:{...r.info.memory},groups,assets,phases:{}};
  output.phases.street=await measure();c.zoom*=2;c.updateProjectionMatrix();await new Promise(r=>setTimeout(r,350));output.phases.near=await measure();
  f.reset();f.fly('island');while(f.flying||f.mode!=='island')await new Promise(r=>setTimeout(r,100));
  output.phases.island=await measure();c.zoom*=3;c.updateProjectionMatrix();await new Promise(r=>setTimeout(r,350));output.phases.mid=await measure();
  return output;
 });
 report.errors=errors;fs.writeFileSync('/tmp/city-tile-profile.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
 }finally{await b.close();fs.rmSync(tmp,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exit(1)});
