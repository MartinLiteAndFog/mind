import * as THREE from 'three';
import {loadMassingCache} from './city-massing-cache.js';
import {tileGeometry,groupMassing} from './city-massing-geometry.js';
import {groupFarTiles} from './city-tile-batches.js';
// Single-scene Manhattan: immutable island tiles plus complementary local LOD layers.
const CORNER=new THREE.Vector3(-5.69,9,3.99);
const DEFAULT_DIR=new THREE.Vector3(-.64,.38,-.67).normalize();
const DEFAULT_TARGET=new THREE.Vector3(-31.5,20,-22.5);
const DEFAULT_SPAN=70;
const clamp=THREE.MathUtils.clamp;
const lerp=THREE.MathUtils.lerp;
function makeAudio(){
 // Original jazz recording, preloaded once and looped independently of the flight.
 const music=new Audio('/city/audio/madison-jazz.m4a');music.preload='auto';music.loop=true;music.volume=.38;music.load();
 let muted=false;
 async function enable(){try{await music.play();muted=false;return true}catch(e){console.warn('Jazz playback',e);return false}}
 function mute(){music.pause();muted=true}
 return {enable,mute,update(){},get enabled(){return !music.paused},get muted(){return muted}};
}
export function createManhattanFlight({scene,camera,controls,renderer,quality,getQuality,prepare,geoPoint,getNight,clearFocus}){
 const detail=new THREE.Group();detail.name='Madison detailed district';
 // All current detailed meshes, including instanced actors, retain identity/world transforms.
 for(const o of [...scene.children])if(!o.isLight)detail.add(o);
 scene.add(detail);
 const contextMeshes=[];detail.traverse(o=>{if(o.isMesh&&o.userData.contextMassing){o.geometry.computeBoundingSphere();contextMeshes.push({o,c:o.geometry.boundingSphere.center.clone().applyMatrix4(o.matrixWorld),r:o.geometry.boundingSphere.radius})}});
 const outer=new THREE.Group(),proxy=new THREE.Group();outer.name='Manhattan outside core';proxy.name='Manhattan core LOD0';proxy.visible=false;scene.add(outer,proxy);
 const blend={value:1},tileLODs=[];let farTiles=false,farTriangles=0,uploadedMeshes=0,farBatchCount=0,cacheUsed=false,geometryLoadMs=0;
 const farOuter=new THREE.Group(),farProxy=new THREE.Group();farOuter.name='Manhattan far outer batches';farProxy.name='Manhattan far core batches';farOuter.visible=farProxy.visible=false;outer.add(farOuter);proxy.add(farProxy);
 function showTileRepresentation(far){farOuter.visible=farProxy.visible=far;for(const t of tileLODs)t.mesh.visible=!far;}
 const clay=new THREE.MeshBasicMaterial({color:0xd0cdc4,vertexColors:true,fog:false});
 const proxyClay=clay.clone();const clayDay=new THREE.Color(0xd0cdc4),clayNight=new THREE.Color(0x454954),landDay=new THREE.Color(0xa6a39a),landNight=new THREE.Color(0x343b46),waterDay=new THREE.Color(0x81949d),waterNight=new THREE.Color(0x202c40);let landMat,waterMat,lastNight=-1;
 const audio=makeAudio(),marker=document.getElementById('madisonFlight'),back=document.getElementById('manhattanBack'),sound=document.getElementById('citySound'),labels=document.getElementById('labels'),panel=document.getElementById('panel');
 const p=new THREE.Vector3(),landColor=new THREE.Color(0xa6a39a);
 let bounds=[],wideSpan=18000,mode='street',flight=null,ready=false,full=false,triangles=0,tiles=0,buildings=0,nearMix=1,wideLoad=null,widePose=null,streetPose=null,desiredMode='street',historyReady=false,detailActive=true;
 let hiddenContext=0;let cameraDir=DEFAULT_DIR.clone(),lastSpan=295,warmed=false,warmVariants=[],loadedTextures=0;let maxFlightGap=0,flightFrames=0,lastCompletedFlight=null,flightTrace=[],lastFlightTrace=[],maxGapSpan=0;
 const originalDamping=controls.enableDamping;
 const nearPose=()=>({target:DEFAULT_TARGET.clone(),dir:DEFAULT_DIR.clone(),distance:safeDistance(DEFAULT_SPAN,DEFAULT_DIR),span:DEFAULT_SPAN});
 function snapshot(){const delta=camera.position.clone().sub(controls.target);return {target:controls.target.clone(),dir:delta.clone().normalize(),distance:delta.length(),span:(camera.top-camera.bottom)/camera.zoom}}
 function safeDistance(span,dir){return Math.max(140,span*Math.max(1.12,.62*Math.sqrt(Math.max(0,1-dir.y*dir.y))/Math.max(.09,dir.y)+.35))}
 function fit(dir=DEFAULT_DIR){
  const right=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),dir).normalize();
  const up=new THREE.Vector3().crossVectors(dir,right).normalize();
  const aspect=(camera.right-camera.left)/(camera.top-camera.bottom);let sx=0,sy=0;
  for(const a of bounds){p.set(a[0]-CORNER.x,-CORNER.y,a[1]-CORNER.z);sx=Math.max(sx,Math.abs(p.dot(right)));sy=Math.max(sy,Math.abs(p.dot(up)))}
  wideSpan=Math.max(1000,2.18*Math.max(sy,sx/Math.max(.4,aspect)));
  return {target:CORNER.clone(),dir:dir.clone(),distance:safeDistance(wideSpan,dir),span:wideSpan}
 }
 function apply(s){
  controls.target.copy(s.target);camera.position.copy(s.target).addScaledVector(s.dir,s.distance);
  camera.zoom=(camera.top-camera.bottom)/s.span;camera.updateProjectionMatrix();camera.lookAt(s.target);camera.updateMatrixWorld(true);lastSpan=s.span;
 }
 function layout(){
  const show=mode==='street';labels.style.display=show?'':'none';if(panel)panel.style.display=show?'':'none';
  marker.style.display=mode==='island'?'':'none';back.style.display='';back.textContent=desiredMode==='street'?'Manhattan':'Madison Avenue';
  back.title=desiredMode==='street'?'Zurück zur Insel (Esc)':'Zur Straßenecke fliegen';
 }
 function lod(span){
  // Hysteresis eliminates flicker and static screen-door patterns at intermediate zoom.
  // Both geometry representations are GPU-resident before this switch.
  const on=!ready?mode==='street':detailActive?span<1100:span<850;
  detail.visible=on;proxy.visible=ready&&!on;blend.value=on?1:0;
  const nextFar=farTiles?span>2100:span>2700;
  if(nextFar!==farTiles){farTiles=nextFar;showTileRepresentation(farTiles)}
  // Remove only foreground massing objects from the close architectural scene.
  const axis=camera.position.clone().sub(controls.target).normalize();
  hiddenContext=0;
  for(const c of contextMeshes){
   const depth=c.c.clone().sub(controls.target).dot(axis);
   const hide=on&&span<135&&depth>Math.max(-8,-c.r*.30);
   c.o.visible=!hide;if(hide)hiddenContext++;
  }
  // Far island geometry is not needed in a close view; keep its rear skyline
  // tiles, but never let a camera-side simplified tile cut across the foreground.
  for(const tile of tileLODs){
   if(tile.mesh.parent!==outer)continue;
   const sphere=tile.mesh.geometry.boundingSphere;
   const depth=sphere.center.clone().sub(controls.target).dot(axis);
   tile.mesh.visible=!farTiles&&!(on&&span<110&&depth>0&&sphere.center.distanceTo(controls.target)<sphere.radius+220);
  }

  // Same far geometry, grouped in 1600-unit tiles; near geometry stays fine-grained.

  nearMix=1-THREE.MathUtils.smoothstep(span,150,850);
  detailActive=on;
  if(!on){renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=false}
  return on;
 }
 async function load(){
  const geometryStart=performance.now();
  let cached=await loadMassingCache(geoPoint);let grouped;
  if(cached){cacheUsed=true;full=true;bounds=cached.bounds;buildings=cached.buildings;}
  else{
  const local=await fetch('/city/madison-footprints.geojson').then(r=>r.json());
  let data;
  try{const r=await fetch('/city/manhattan-massing.json');if(!r.ok)throw Error('island data unavailable');data=await r.json();full=data.rows.length>10000;}
  catch(e){data={rows:local.features.flatMap(f=>(f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).map(poly=>[Number(f.properties.BIN),(Number(f.properties.HEIGHTROOF)||22)*.3048*.85,poly[0].slice(0,-1).map(v=>geoPoint(...v)),poly.slice(1).map(q=>q.slice(0,-1).map(v=>geoPoint(...v)))])),shore:[]};}
  grouped=groupMassing(local,data,geoPoint);bounds=grouped.bounds;buildings=grouped.buildings;
  }
  waterMat=new THREE.MeshBasicMaterial({color:0x81949d,fog:false,side:THREE.DoubleSide});const sea=new THREE.Mesh(new THREE.PlaneGeometry(200000,200000),waterMat);sea.rotation.x=-Math.PI/2;sea.position.y=-1;sea.name='Manhattan water';outer.add(sea);
  const shape=new THREE.Shape(bounds.map(([x,z])=>new THREE.Vector2(x,-z)));const g=new THREE.ShapeGeometry(shape);g.rotateX(-Math.PI/2);
  landMat=new THREE.MeshBasicMaterial({color:landColor,fog:false});const land=new THREE.Mesh(g,landMat);land.position.y=-.12;land.name='Manhattan coastline';outer.add(land);
  // Build small chunks over successive animation frames; prioritize the district.
  if(cached){
   let slice=performance.now();
   for(const r of cached.records){
    const g=cached.geometry(r),core=r.key.startsWith('c:'),m=new THREE.Mesh(g,core?proxyClay:clay);
    if(r.far){m.name='Manhattan far batch '+r.key;(core?farProxy:farOuter).add(m);farBatchCount++;farTriangles+=g.index.count/3;}
    else{m.name='Manhattan tile '+r.key;(core?proxy:outer).add(m);tileLODs.push({key:r.key,mesh:m});triangles+=g.index.count/3;tiles++;}
    if(performance.now()-slice>=10){await new Promise(r=>requestAnimationFrame(r));slice=performance.now();}
   }
   cached=null; // release packed cache bytes before GPU warmup
  }else{
  const entries=grouped.entries;
  // Budget work by elapsed time, not one mandatory frame per six tiles.
  let sliceStart=performance.now(),sliceTiles=0;
  for(const [key,rows] of entries){
   const g=tileGeometry(rows),fg=tileGeometry(rows,true),m=new THREE.Mesh(g,key.startsWith('c:')?proxyClay:clay);tileLODs.push({key,mesh:m,far:fg});farTriangles+=fg.index.count/3;m.name='Manhattan tile '+key;m.frustumCulled=true;
   (key.startsWith('c:')?proxy:outer).add(m);triangles+=g.index.count/3;tiles++;
   if(++sliceTiles>=12||performance.now()-sliceStart>=10){await new Promise(r=>requestAnimationFrame(r));sliceStart=performance.now();sliceTiles=0;}
  }
  for(const {key,geometry} of groupFarTiles(tileLODs)){
   const core=key.startsWith('c:'),m=new THREE.Mesh(geometry,core?proxyClay:clay);m.name='Manhattan far batch '+key;(core?farProxy:farOuter).add(m);farBatchCount++;
  }
  const residentFar=new Set([...farOuter.children,...farProxy.children].map(m=>m.geometry));
  for(const t of tileLODs){if(!residentFar.has(t.far))t.far.dispose();delete t.far;}
  }
  geometryLoadMs=performance.now()-geometryStart;
  // Erst aufwaermen, wenn die Stadt im Endzustand steht; sonst werden alle Materialien fuer einen Zwischenstand uebersetzt
  while(window.__cityHold)await new Promise(r=>setTimeout(r,30));
  // Pre-upload all detail textures, compile and exercise both mesh LODs, including
  // hidden emissive/vehicle passes, before making the flight controls interactive.
  const warmCamera=camera.clone(),s=nearPose();warmCamera.position.copy(s.target).addScaledVector(s.dir,safeDistance(s.span,s.dir));warmCamera.lookAt(s.target);warmCamera.zoom=(warmCamera.top-warmCamera.bottom)/s.span;warmCamera.near=.1;warmCamera.far=8000;warmCamera.updateProjectionMatrix();warmCamera.updateMatrixWorld(true);
  marker.textContent='Preparing street…';
  const oldDetail=detail.visible,oldProxy=proxy.visible,oldBlend=blend.value;
  const textures=new Set();
  detail.traverse(o=>{if(!o.isMesh)return;for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(!m)continue;for(const k of Object.keys(m)){const v=m[k];if(v?.isTexture)textures.add(v)}
   if(m.uniforms)for(const u of Object.values(m.uniforms))if(u?.value?.isTexture)textures.add(u.value);
  }});
  let n=0;for(const tex of textures){try{renderer.initTexture(tex);loadedTextures++}catch{}if(++n%12===0)await new Promise(r=>requestAnimationFrame(r))}
  // The actual screen framebuffer has different shader variants from render targets.
  // Compile and upload both representations in the exact onscreen configuration,
  // with an opaque loading cover and culling temporarily disabled.
  const cover=document.getElementById('loading'),oldCover=cover.className,oldCoverText=cover.textContent;
  cover.classList.remove('hidden');cover.textContent='Manhattan · Grafik wird vorbereitet…';
  const oldAuto=renderer.shadowMap.autoUpdate,oldQuality=getQuality();
  const culling=[],temporary=[];
  scene.traverse(o=>{if(o.isMesh){culling.push([o,o.frustumCulled]);o.frustumCulled=false;uploadedMeshes++}});
  detail.traverse(o=>{if(o.isMesh&&!o.visible&&o.material?.transparent){temporary.push(o);o.visible=true}});
  try{
   for(const q of ['city','high']){
    quality(q);detail.visible=true;proxy.visible=true;prepare?.();
    showTileRepresentation(q==='high');
    // Do not yield with visible high-detail state: the ordinary animation loop
    // must not change quality or visibility between compile and upload.
    renderer.setRenderTarget(null);const sz=renderer.getSize(new THREE.Vector2());renderer.setViewport(0,0,sz.x,sz.y);renderer.setScissorTest(false);
    renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
    // Mit Look-Paket zeichnet die Stadt in ein Renderziel; die Bildschirm-Fassung der Shader wird dann nicht gebraucht
    if(!window.__cityLook)renderer.compile(scene,warmCamera);renderer.render(scene,warmCamera);renderer.getContext().finish();warmVariants.push(q);
    detail.visible=oldDetail;proxy.visible=oldProxy;
    await new Promise(r=>requestAnimationFrame(r));
   }
   warmed=warmVariants.length===2;
  }catch(e){console.warn('Street preload',e)}finally{
   for(const [o,c] of culling)o.frustumCulled=c;
   for(const o of temporary)o.visible=false;
   showTileRepresentation(farTiles);
   renderer.setRenderTarget(null);const sz=renderer.getSize(new THREE.Vector2());renderer.setViewport(0,0,sz.x,sz.y);renderer.setScissorTest(false);
   renderer.shadowMap.autoUpdate=oldAuto;detail.visible=oldDetail;proxy.visible=oldProxy;blend.value=oldBlend;quality(oldQuality);
   cover.className=oldCover;cover.textContent=oldCoverText;
  }
  lastNight=-1;ready=true;lod(lastSpan);if(mode==='island'&&!flight)controls.enabled=true;marker.textContent='Madison Ave × E 23rd St';marker.disabled=false;back.disabled=false;
  widePose=fit(cameraDir);if(mode==='island'&&!flight){apply(widePose);controls.update();lod(widePose.span)}
  if(flight?.dest==='island')flight.to=widePose;
  return true;
 }
 function ensure(){if(!wideLoad)wideLoad=load().catch(e=>{console.warn('Manhattan overview',e);marker.textContent='Madison Square';marker.disabled=false;back.disabled=false;controls.enabled=true;return false});return wideLoad}
 function writeHistory(dest,replace=false){const url=new URL(location.href);url.hash=dest==='street'?'madison':'manhattan';(replace?history.replaceState:history.pushState).call(history,{cityView:dest},'',url);historyReady=true}
 function startIsland(){
  mode=desiredMode='island';controls.minZoom=.002;controls.maxZoom=12;cameraDir.copy(DEFAULT_DIR);controls.enableDamping=false;
  const init={target:CORNER.clone(),dir:cameraDir.clone(),distance:safeDistance(wideSpan,cameraDir),span:wideSpan};
  apply(init);controls.update();controls.enableDamping=originalDamping;
  detail.visible=false;proxy.visible=false;nearMix=0;blend.value=0;layout();marker.disabled=true;back.disabled=true;controls.enabled=false;marker.textContent='Manhattan wird vorbereitet…';ensure();
  if(!historyReady)writeHistory('island',true);
 }
 function startDefault(){controls.minZoom=.002;controls.maxZoom=12;apply(nearPose());controls.update();startStreet()}
 function startStreet(){controls.minZoom=.002;controls.maxZoom=12;mode=desiredMode='street';streetPose=snapshot();cameraDir.copy(streetPose.dir);layout();ensure();if(!historyReady)writeHistory('street',true)}
 async function toggleSound(){if(audio.enabled){audio.mute();sound.textContent='Jazz off'}else if(await audio.enable()){sound.textContent='Jazz on'}}
 function fly(dest,push=true){
  if(dest===desiredMode&&flight)return;
  if(!flight&&mode===dest)return;
  clearFocus();const toStreet=dest==='street';
  if(mode==='island'&&!flight){widePose=snapshot();cameraDir.copy(widePose.dir)}
  if(mode==='street'&&!flight){streetPose=snapshot();cameraDir.copy(streetPose.dir)}
  if(!ready&&!toStreet){ensure().then(ok=>{if(ok)fly(dest,push)});return}
  if(!ready&&toStreet){ensure().then(ok=>{if(ok)fly(dest,push)});return}
  const from=snapshot();
  // Retain the current angle, including user orbit. Return to the exact saved island pose.
  const to=toStreet?nearPose():(widePose||fit(cameraDir));
  if(!toStreet){to.dir=from.dir.clone();to.target=CORNER.clone();const fitted=fit(to.dir);to.distance=fitted.distance;to.span=fitted.span;widePose=to}
  else {cameraDir.copy(to.dir)}
  if(push)writeHistory(dest);
  controls.enabled=false;controls.enableDamping=false;controls.minZoom=.002;controls.maxZoom=12;
  const logDistance=Math.abs(Math.log(to.span/from.span));
  const now=performance.now();flight={dest,start:now,previous:now,elapsed:0,duration:clamp(1900+logDistance*430,2000,4500),from,to};maxFlightGap=0;flightFrames=0;flightTrace=[];maxGapSpan=0;
  mode='flight';desiredMode=dest;layout();
 }
 function reverse(){fly(desiredMode==='street'?'island':'street')}
 marker.addEventListener('click',()=>{if(!audio.enabled&&!audio.muted)audio.enable().then(ok=>{if(ok)sound.textContent='Jazz on'}).catch(()=>{});fly('street')});
 back.addEventListener('click',()=>{if(desiredMode==='island'&&!audio.enabled&&!audio.muted)audio.enable().then(ok=>{if(ok)sound.textContent='Jazz on'}).catch(()=>{});reverse()});
 sound.addEventListener('click',()=>toggleSound().catch(()=>{}));
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&desiredMode==='street'&&!e.defaultPrevented){e.preventDefault();fly('island')}});
 window.addEventListener('popstate',e=>{const dest=e.state?.cityView||({madison:'street',manhattan:'island'}[location.hash.slice(1)]);if(dest)fly(dest,false)});
 function reset(){if(flight){flight=null;controls.enabled=true;controls.enableDamping=originalDamping}mode=desiredMode;const s=mode==='island'?fit(cameraDir):nearPose();apply(s);controls.update();layout();lod(s.span)}
 function update(now){
  if(flight){
   const f=flight,gap=Math.max(0,now-f.previous);f.previous=now;if(gap>maxFlightGap){maxFlightGap=gap;maxGapSpan=lastSpan}if(gap>45)flightTrace.push({ms:Math.round(gap),span:Math.round(lastSpan),detail:detail.visible,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,programs:renderer.info.programs?.length||0});flightFrames++;f.elapsed+=Math.min(gap,80);const t=clamp(f.elapsed/f.duration,0,1);
   // Quintic easing in logarithmic screen scale; angle stays fixed.
   const e=t*t*t*(t*(t*6-15)+10);
   const span=Math.exp(lerp(Math.log(f.from.span),Math.log(f.to.span),e));
   const target=f.from.target.clone().lerp(f.to.target,e);
   const distance=Math.exp(lerp(Math.log(f.from.distance),Math.log(f.to.distance),e));
   const dir=f.from.dir.clone().lerp(f.to.dir,e).normalize();apply({target,dir,distance,span});
   if(t>=1){lastFlightTrace=flightTrace.slice();lastCompletedFlight={frames:flightFrames,maxFrameGapMs:Math.round(maxFlightGap),maxGapSpan:Math.round(maxGapSpan),elapsedMs:Math.round(now-f.start)};mode=desiredMode=f.dest;flight=null;controls.enabled=true;controls.update();controls.enableDamping=originalDamping;layout();if(mode==='street'){controls.minZoom=.002;}else controls.minZoom=.002;}
  }else lastSpan=(camera.top-camera.bottom)/camera.zoom;
  const night=getNight?.()||0;if(Math.abs(lastNight-night)>.001||lastNight<0){lastNight=night;clay.color.copy(clayDay).lerp(clayNight,night);proxyClay.color.copy(clay.color);landMat?.color.copy(landDay).lerp(landNight,night);waterMat?.color.copy(waterDay).lerp(waterNight,night)}
  if(ready){lod(lastSpan);
   if(!flight){
    if(mode==='street'&&lastSpan>1100){mode=desiredMode='island';layout();writeHistory('island',true)}
    else if(mode==='island'&&lastSpan<360){mode=desiredMode='street';layout();writeHistory('street',true)}
   }
   labels.style.display=mode==='street'&&lastSpan<220?'':'none';
  }
  else if(mode==='street'){detail.visible=true;proxy.visible=false;blend.value=1;nearMix=1;}
  if(mode==='island'){
   p.set(CORNER.x,0,CORNER.z).project(camera);
   marker.style.left=clamp((p.x*.5+.5)*innerWidth,90,innerWidth-90)+'px';marker.style.top=clamp((-.5*p.y+.5)*innerHeight,80,innerHeight-100)+'px';
  }
  audio.update(nearMix,flight?Math.sin(Math.PI*clamp((now-flight.start)/flight.duration,0,1)):0);
 }
 function useOverview(){return !detail.visible}
 function render(){renderer.render(scene,camera)}
 return {startIsland,startStreet,startDefault,fly,update,render,ensure,reset,useOverview,safeDistance,get flying(){return !!flight},get trace(){return lastFlightTrace.slice()},get mode(){return mode},get far(){return Math.max(6000,camera.position.distanceTo(controls.target)+lastSpan*4+3000)},get stats(){return {mode,desiredMode,ready,full,buildings,tiles,triangles,nearMix,span:lastSpan,detailVisible:detail.visible,proxyVisible:proxy.visible,singleScene:true,hiddenContext,warmed,warmVariants,loadedTextures,uploadedMeshes,farTriangles,farTiles,farBatchCount,cacheUsed,geometryLoadMs,flightFrames,maxFlightGapMs:Math.round(maxFlightGap),lastCompletedFlight,angle:camera.position.clone().sub(controls.target).normalize().toArray(),target:controls.target.toArray(),sound:audio.enabled}}};
}

