// Look-Paket frame: Licht, Himmel, Nachbearbeitung. Vorschau-only; rückbaubar über setEnabled(false)/dispose().
// Stufen (einzeln schaltbar, auch per URL ?frame.<stufe>=0): shadows, ao, sky, fog, bloom, adaptive.
// Fängt nur den Hauptaufruf renderer.render(cityScene, camera) mit Ziel null ab; alle anderen Aufrufe laufen unverändert.
import * as THREE from 'three';
import {createSun,solar} from './sun.js';
import {createPost} from './post.js';
import {createScaler,STEPS} from './scaler.js';

const DEFAULTS={
 shadows:true,ao:true,sky:true,fog:true,bloom:true,adaptive:true,
 sun:'city',            // 'city' = Sonnenrichtung der Stadt, 'real' = echter Sonnenstand (Datum, 40,74° N)
 shadowMode:'single',   // 'single' = Stadtsonne nachgeführt (Standard), 'csm' = SunLight mit 2 Kaskaden (teurer)
 depthBiasMeters:.05,shadowMapSize:4096,shadowRadius:2,shadowFar:200,receiverTop:160,orthoShadowDepth:1600,
 splitLambda:.8,orthoSplit:.5,cascadeFade:.12,lastFade:.18,shadowPad:1.25,shadowMargin:3,shrinkRatio:.45,ceiling:420,normalBiasTexels:1.0,shadowEveryFrame:false,
 msaa:0,fxaa:true,hdr:'rg11b10',depthResolve:true,sunShadow:true,
 aoRadius:.9,aoRadiusOverview:1.6,aoIntensity:1.7,aoBias:.12,aoStrength:.85,aoMaxPx:46,
 fogBeta:.00045,fogBetaNight:.0006,fogH:180,fogMax:.85,
 bloomStrengthDay:.04,bloomStrengthNight:.32,bloomThresholdDay:2.2,bloomThresholdNight:.55,
 expDay:1,expNight:1.08,
 scale:1,minScale:.6,budgetHi:18.5,budgetLo:13,
};
const STAGES=['shadows','ao','sky','fog','bloom','adaptive'];

function urlOpts(){const o={},p=new URLSearchParams(location.search);for(const [k,v] of p){if(!k.startsWith('frame.'))continue;const key=k.slice(6);if(!(key in DEFAULTS))continue;const d=DEFAULTS[key];o[key]=typeof d==='boolean'?!(v==='0'||v==='false'||v==='off'):typeof d==='number'?Number(v):v}return o}

const lerp=(a,b,t)=>a+(b-a)*t,sstep=(x,a,b)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};

export async function apply(city){
 const r=city.renderer,scene=city.scene;
 const opts={...DEFAULTS,...urlOpts()};
 if(opts.adaptive===false&&!urlOpts().scale)opts.scale=1;
 const citySun=scene.children.find(o=>o.isDirectionalLight&&o.castShadow&&o.visible);
 if(!citySun)throw Error('frame: Stadtsonne nicht gefunden');
 const orig=r.render;
 const render=(s,c)=>orig.call(r,s,c);
 const sun=createSun({scene,citySun,opts});
 const post=createPost({renderer:r,render,opts});
 const scaler=createScaler(opts);
 const shadowStats={renders:0,lastCalls:0,lastCpuMs:0,lastAt:0};
 const origShadowRender=r.shadowMap.render;
 r.shadowMap.render=function(lights,s,c){const c0=r.info.render.calls,t=performance.now();origShadowRender.call(this,lights,s,c);const n=r.info.render.calls-c0;if(n>0){shadowStats.renders++;shadowStats.lastCalls=n;shadowStats.lastCpuMs=+(performance.now()-t).toFixed(2);shadowStats.lastAt=Math.round(performance.now())}};
 let enabled=true,inPipe=false,disposed=false,lastHour=-99;
 const stats={version:'frame-1',enabled:true,stages:{},opts,sun:sun.stats,shadow:shadowStats,post:post.stats,scaler:scaler.stats,frames:0,cpuMs:0,sceneCalls:0,postCalls:0,night:0,elevationDeg:0};
 const syncStages=()=>{for(const k of STAGES)stats.stages[k]=!!opts[k];stats.enabled=enabled};
 const atm={zen:new THREE.Color(),hor:new THREE.Color(),below:new THREE.Color(),sunset:0,day:1,night:0};
 const tmpBg=new THREE.Color(),clear=new THREE.Color(),vSize=new THREE.Vector2();

 function atmosphere(hour,night){
  const {elDeg}=solar(hour),day=sstep(elDeg,-5,12),sunset=sstep(elDeg,-5,1)*(1-sstep(elDeg,4,16));
  atm.day=day;atm.night=night;atm.sunset=sunset;stats.elevationDeg=+elDeg.toFixed(1);
  const U=post.uniforms;
  // lineare Strahldichten, auf ACES (exposure/0.6) abgestimmt
  atm.zen.setRGB(lerp(.0035,.20,day)+.04*sunset,lerp(.0055,.38,day)+.03*sunset,lerp(.013,.78,day)+.05*sunset);
  atm.hor.setRGB(lerp(.050,.74,day)+.10*sunset,lerp(.040,.82,day)+.03*sunset,lerp(.046,.92,day)-.04*sunset);
  atm.below.copy(atm.hor).multiplyScalar(lerp(.7,.62,day));
  U.zenith.value.copy(atm.zen);U.horizon.value.copy(atm.hor);U.below.value.copy(atm.below);
  U.sunsetCol.value.setRGB(.95,.36,.12).multiplyScalar(.9);U.sunset.value=sunset;U.dayF.value=day;U.nightF.value=night;
  U.fogTint.value.setRGB(lerp(1.05,.92,day),lerp(.95,.95,day),lerp(.9,1.0,day));
 }

 function pipeline(camera){
  const t0=performance.now();stats.frames++;
  const night=window.__cityTime?.night??0,hour=window.__cityTime?.hour??12;
  if(Math.abs(hour-lastHour)>.01){lastHour=hour;atmosphere(hour,night)}
  const scale=opts.adaptive?scaler.tick(t0):(scaler.tick(t0),opts.scale);
  r.info.autoReset=false;r.info.reset();
  if(opts.shadows){
   const cityWants=r.shadowMap.needsUpdate;
   const flying=!!window.__cityFlight?.flying;
   const need=sun.update(camera,{hour,force:cityWants,hold:flying})||opts.shadowEveryFrame;
   if(need){sun.light.shadow.needsUpdate=true;r.shadowMap.needsUpdate=true}
  }
  const postOn=opts.ao||opts.sky||opts.fog||opts.bloom||scale<1;
  if(!postOn){render(scene,camera);stats.sceneCalls=r.info.render.calls;stats.postCalls=0;r.info.autoReset=true;stats.cpuMs=+(performance.now()-t0).toFixed(2);return}
  r.getDrawingBufferSize(vSize);
  post.ensure(Math.max(1,Math.round(vSize.x*scale)),Math.max(1,Math.round(vSize.y*scale)));
  const bg=scene.background;if(bg&&bg.isColor)tmpBg.copy(bg);
  const U=post.uniforms;U.bgColor.value.copy(tmpBg);
  r.getClearColor(clear);const ca=r.getClearAlpha();
  scene.background=null;r.setClearColor(0x000000,1);
  r.setRenderTarget(post.main);
  try{render(scene,camera)}finally{scene.background=bg;r.setClearColor(clear,ca)}
  stats.sceneCalls=r.info.render.calls;
  // Abschlusswerte
  const day=atm.day;
  U.sunDir.value.copy(sun.sunVec);
  U.sunCol.value.copy(citySun.color).multiplyScalar(Math.max(citySun.intensity,0)*.55);
  U.exposure.value=r.toneMappingExposure*lerp(opts.expDay,opts.expNight,night);
  U.fogBeta.value=lerp(opts.fogBeta,opts.fogBetaNight,night);U.fogH.value=opts.fogH;U.fogMax.value=opts.fogMax;U.aoStrength.value=opts.aoStrength;
  U.inscatterSun.value=.5;
  if(camera.isOrthographicCamera){const span=(camera.top-camera.bottom)/camera.zoom;U.orthoEye.value=span*1.2;U.orthoRef.value=opts.shadows?sun.stats.range[0]:Math.max(camera.near,camera.position.distanceTo(new THREE.Vector3())-span*2)}
  const bs=lerp(opts.bloomStrengthDay,opts.bloomStrengthNight,night);
  U.bloomStrength.value=bs;
  U.fxaaOn.value=opts.fxaa&&!opts.msaa?1:0;
  const F={ao:opts.ao,sky:opts.sky,fog:opts.fog,bloom:opts.bloom&&bs>.005,bloomThreshold:lerp(opts.bloomThresholdDay,opts.bloomThresholdNight,night)};
  post.run(camera,F);
  stats.postCalls=post.stats.calls;stats.night=+night.toFixed(2);
  r.info.autoReset=true;
  stats.cpuMs=+(performance.now()-t0).toFixed(2);
 }

 const wrapper=function(s,c){
  if(!enabled||disposed||inPipe||s!==scene||r.getRenderTarget()!==null||r.xr?.isPresenting)return orig.apply(r,arguments);
  inPipe=true;try{pipeline(c)}finally{inPipe=false;r.info.autoReset=true}
 };
 r.render=wrapper;
 sun.attach(opts.shadows&&enabled);
 syncStages();
 try{await r.compileAsync(scene,window.__cityNick?.active?window.__cityNick.camera:city.camera)}catch(e){console.warn('[look:frame] compileAsync',e)}

 function setEnabled(on){enabled=!!on;sun.attach(enabled&&opts.shadows);if(!enabled)r.shadowMap.needsUpdate=true;syncStages()}
 function set(k,v){
  if(!(k in DEFAULTS))throw Error('frame.set: unbekannte Option '+k);
  opts[k]=v;
  if(k==='shadows'||k==='shadowMode'){sun.attach(false);sun.attach(enabled&&opts.shadows);r.shadowMap.needsUpdate=true}
  if(k==='sun'||k==='shadowMapSize'||k==='shadowRadius')r.shadowMap.needsUpdate=true;
  if(k==='adaptive'&&!v)scaler.reset();
  if(k==='scale'&&!STEPS.includes(v))opts.scale=STEPS.reduce((a,b)=>Math.abs(b-v)<Math.abs(a-v)?b:a);
  syncStages();return opts[k];
 }
 function dispose(){if(disposed)return;disposed=true;if(r.render===wrapper)r.render=orig;r.shadowMap.render=origShadowRender;sun.dispose();post.dispose();r.shadowMap.needsUpdate=true;stats.enabled=false}
 return {stats,setEnabled,dispose,set,get options(){return {...opts}}};
}
