// Look-Paket frame: Licht, Himmel, Nachbearbeitung. Vorschau-only; rückbaubar über setEnabled(false)/dispose().
// Stufen (einzeln schaltbar, auch per URL ?frame.<stufe>=0): shadows, ao, sky, fog, bloom, adaptive.
// Fängt nur den Hauptaufruf renderer.render(cityScene, camera) mit Ziel null ab; alle anderen Aufrufe laufen unverändert.
import * as THREE from 'three';
import {createSun,solar} from './sun.js';
import {createPost,SKY_FN} from './post.js';
import {createScaler,STEPS} from './scaler.js';

const DEFAULTS={
 skylight:true,skyFill:.55,bounce:.38,balance:true,shadows:true,ao:true,sky:true,fog:true,bloom:true,adaptive:true,
 sun:'city',            // 'city' = Sonnenrichtung der Stadt, 'real' = echter Sonnenstand (Datum, 40,74° N)
 shadowMode:'single',   // 'single' = Stadtsonne nachgeführt (Standard), 'csm' = SunLight mit 2 Kaskaden (teurer)
 sunGainDay:1.6,ambientDay:.5,envDay:.5,
 depthBiasMeters:.05,shadowMapSize:4096,shadowRadius:2,shadowFar:200,receiverTop:160,orthoShadowDepth:1600,
 splitLambda:.8,orthoSplit:.5,cascadeFade:.12,lastFade:.18,shadowPad:1.25,shadowMargin:3,shrinkRatio:.45,ceiling:420,normalBiasTexels:1.0,shadowEveryFrame:false,
 msaa:0,fxaa:true,hdr:'rg11b10',depthResolve:true,forcePost:false,debugAO:false,bloomDebug:0,
 aoRadius:.9,aoRadiusOverview:1.8,aoIntensity:3.0,aoBias:.05,aoStrength:.85,aoMaxPx:46,
 fogBeta:.00022,orthoEye:.8,fogBetaNight:.0006,fogH:180,fogMax:.85,
 bloomStrengthDay:.04,bloomStrengthNight:.32,bloomThresholdDay:2.2,bloomThresholdNight:.55,
 expDay:1,expNight:1.08,
 scale:1,minScale:.6,budgetHi:18.5,budgetLo:17.4,
};
const STAGES=['balance','shadows','ao','sky','fog','bloom','adaptive'];

function urlOpts(){const o={},p=new URLSearchParams(location.search);for(const [k,v] of p){if(!k.startsWith('frame.'))continue;const key=k.slice(6);if(!(key in DEFAULTS))continue;const d=DEFAULTS[key];o[key]=typeof d==='boolean'?!(v==='0'||v==='false'||v==='off'):typeof d==='number'?Number(v):v}return o}

const lerp=(a,b,t)=>a+(b-a)*t,sstep=(x,a,b)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};

export async function apply(city){
 const r=city.renderer,scene=city.scene;
 if(new URLSearchParams(location.search).has('frame.debug'))window.__lookFrameTHREE=THREE;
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
 let lastF=null,lastCam=null,enabled=true,inPipe=false,disposed=false,lastHour=-99;
 const stats={version:'frame-1',enabled:true,stages:{},opts,sun:sun.stats,shadow:shadowStats,post:post.stats,scaler:scaler.stats,frames:0,cpuMs:0,sceneCalls:0,postCalls:0,night:0,elevationDeg:0};
 // Lichtbalance: Sonne kräftiger, Himmels-/Umgebungslicht schwächer (Schatten werden sichtbar). Die Stadt schreibt
 // diese Werte in updateCityTime; ihre zuletzt geschriebenen Werte werden erkannt und bei Rückbau wiederhergestellt.
 const hemi=scene.children.find(o=>o.isHemisphereLight&&o.visible);
 const bal={sun:{w:NaN,c:citySun.intensity},hemi:{w:NaN,c:hemi?hemi.intensity:0},env:{w:NaN,c:scene.environmentIntensity}};
 function balance(on,day){
  const track=(b,cur)=>{if(cur!==b.w)b.c=cur;return b.c};
  const cs=track(bal.sun,citySun.intensity),ch=hemi?track(bal.hemi,hemi.intensity):0,ce=track(bal.env,scene.environmentIntensity);
  const ks=on?lerp(1,opts.sunGainDay,day):1,kh=on?lerp(1,opts.ambientDay,day):1,ke=on?lerp(1,opts.envDay,day):1;
  citySun.intensity=bal.sun.w=cs*ks;if(hemi)hemi.intensity=bal.hemi.w=ch*kh;scene.environmentIntensity=bal.env.w=ce*ke;
 }
 function unbalance(){balance(false,0);fill(false,0)}
 // Spiegelumgebung: derselbe Himmel wie im Bild, vorgefiltert. Glas, Lack und Metall spiegeln damit Himmel und Wolken
 // statt einer neutralen Studio-Umgebung; nachts wird die Umgebung dunkel. Erneuert, wenn die Tageszeit merklich weiterläuft.
 const env0={map:scene.environment,rot:scene.environmentRotation?.clone?.()};
 const pmrem=new THREE.PMREMGenerator(r);let envRT=null,envHour=-99;
 const PU=post.uniforms,envU={sunDir:PU.sunDir,sunCol:PU.sunCol,zenith:PU.zenith,horizon:PU.horizon,below:PU.below,sunsetCol:PU.sunsetCol,sunset:PU.sunset,dayF:PU.dayF,nightF:PU.nightF,skyTime:PU.skyTime,cloudsOn:PU.cloudsOn,isOrtho:{value:1}};
 const envScene=new THREE.Scene();
 envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50,48,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:envU,
  vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 vD;uniform vec3 sunDir,sunCol,zenith,horizon,below,sunsetCol;uniform float sunset,dayF,nightF,skyTime,cloudsOn,isOrtho;
${SKY_FN}
void main(){vec3 rd=normalize(vD);vec3 c=skyCol(rd);
 // nach unten spiegelt sich die Straße: dunkler, leicht warm, zur Sonne hin etwas heller
 vec3 street=below*vec3(.34,.32,.30)*(1.+.5*max(0.,dot(normalize(rd.xz+1e-5),normalize(sunDir.xz+1e-5))));
 c=mix(c,street,smoothstep(.02,-.18,rd.y));
 // Häuserband am Horizont: die Stadt selbst verdeckt den hellen Dunst knapp über der Straße
 float skyline=smoothstep(.22,.0,rd.y)*smoothstep(-.06,.02,rd.y)*(.45+.4*vn(vec2(atan(rd.z,rd.x)*9.,1.)));
 c=mix(c,below*vec3(.46,.44,.43),skyline*.8);
 gl_FragColor=vec4(c,1.);}`})));
 // Glatte Flächen (Glas, Lack, poliertes Metall) nehmen die Himmelsumgebung kräftiger auf; matte bleiben, wie sie sind.
 const glossed=new Map();
 function gloss(){
  if(opts.gloss===false)return;
  scene.traverse(o=>{if(!o.isMesh)return;for(const m of [].concat(o.material)){
   if(!m||!m.isMeshStandardMaterial||glossed.has(m)||/^Look ·/.test(m.name||''))continue;
   const smooth=m.roughness<.3,semi=m.roughness<.5&&m.metalness>.3;
   if(!smooth&&!semi)continue;
   glossed.set(m,{e:m.envMapIntensity,r:m.roughness});
   m.envMapIntensity=(m.envMapIntensity??1)*(smooth?2.4:1.7);if(semi&&!smooth)m.roughness=Math.max(.22,m.roughness-.2);
  }});
 }
 function ungloss(){for(const [m,v] of glossed){m.envMapIntensity=v.e;m.roughness=v.r}glossed.clear()}
 gloss();const glossTimer=setInterval(gloss,4000);
 function updateEnv(hour){
  if(opts.skyEnv===false){if(scene.environment===envRT?.texture)scene.environment=env0.map;return}
  if(Math.abs(hour-envHour)<.2&&scene.environment===envRT?.texture)return;
  envHour=hour;const old=envRT;
  envRT=pmrem.fromScene(envScene,0,.1,200);scene.environment=envRT.texture;old?.dispose();
 }
 // Himmelslicht für Schattenseiten: ohne das bekommen verschattete Fassaden nur gleichmäßiges Grundlicht und wirken flach.
 // Zwei schattenlose Lichter aus der Gegenrichtung der Sonne – kühles Himmelslicht von oben, warme Rückstrahlung von
 // besonnter Straße und Gegenfassade von unten. Wände je nach Ausrichtung verschieden hell, Laibungen und Gesimse bekommen Form.
 const skyFill=new THREE.DirectionalLight(0xffffff,0),bounce=new THREE.DirectionalLight(0xffffff,0);
 skyFill.name='look-frame-skyfill';bounce.name='look-frame-bounce';skyFill.castShadow=bounce.castShadow=false;
 scene.add(skyFill,skyFill.target,bounce,bounce.target);
 const hemi0=hemi?{c:hemi.color.clone(),g:hemi.groundColor.clone()}:null;
 function fill(on,day){
  on=on&&opts.skylight!==false;
  skyFill.intensity=on?opts.skyFill*day:0;bounce.intensity=on?opts.bounce*day:0;
  if(!on){if(hemi&&hemi0){hemi.color.copy(hemi0.c);hemi.groundColor.copy(hemi0.g)}return}
  const d=sun.sunVec,h=Math.hypot(d.x,d.z)||1,ax=-d.x/h,az=-d.z/h; // waagrecht von der Sonne weg
  skyFill.target.position.set(0,0,0);skyFill.position.set(ax*60,75,az*60);
  bounce.target.position.set(0,0,0);bounce.position.set(ax*80,-34,az*80);
  skyFill.color.setRGB(.62,.78,1.).lerp(atm.hor,.25);
  bounce.color.setRGB(1.,.86,.68);
  if(hemi){hemi.color.copy(hemi0.c).lerp(atm.zen,.35*day).multiplyScalar(1+.25*day);hemi.groundColor.copy(hemi0.g).lerp(bounce.color,.4*day)}
 }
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
  balance(opts.balance,atm.day);fill(true,atm.day);
  PU.sunDir.value.copy(sun.sunVec);PU.sunCol.value.copy(citySun.color).multiplyScalar(Math.max(citySun.intensity,0)*.35);updateEnv(hour);
  const scale=opts.adaptive?scaler.tick(t0):(scaler.tick(t0),opts.scale);
  r.info.autoReset=false;r.info.reset();
  if(opts.shadows){
   const cityWants=r.shadowMap.needsUpdate;
   const flying=!!window.__cityFlight?.flying;
   const need=sun.update(camera,{hour,force:cityWants,hold:flying})||opts.shadowEveryFrame;
   if(need){sun.light.shadow.needsUpdate=true;r.shadowMap.needsUpdate=true}
  }
  const postOn=opts.ao||opts.sky||opts.fog||opts.bloom||opts.forcePost||scale<1;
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
  U.sunCol.value.copy(citySun.color).multiplyScalar(Math.max(citySun.intensity,0)*.35);
  U.exposure.value=r.toneMappingExposure*lerp(opts.expDay,opts.expNight,night);
  U.fogBeta.value=lerp(opts.fogBeta,opts.fogBetaNight,night);U.fogH.value=opts.fogH;U.fogMax.value=opts.fogMax;U.aoStrength.value=opts.aoStrength;
  U.inscatterSun.value=.5;
  if(camera.isOrthographicCamera){const span=(camera.top-camera.bottom)/camera.zoom,e=camera.matrixWorld.elements,fy=-e[9];U.orthoEye.value=span*opts.orthoEye;U.orthoRef.value=fy>.05?camera.position.y/fy:camera.near}
  const bs=lerp(opts.bloomStrengthDay,opts.bloomStrengthNight,night);
  U.bloomStrength.value=bs;
  U.debugAO.value=opts.debugAO?1:0;U.fxaaOn.value=opts.fxaa&&!opts.msaa?1:0;
  const F={ao:opts.ao,sky:opts.sky,fog:opts.fog,bloom:opts.bloom&&bs>.005,bloomThreshold:lerp(opts.bloomThresholdDay,opts.bloomThresholdNight,night)};
  const tp=performance.now();post.run(camera,F);stats.postCpuMs=+(performance.now()-tp).toFixed(3);lastF=F;lastCam=camera;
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
 if(!window.__cityHold)try{await r.compileAsync(scene,window.__cityNick?.active?window.__cityNick.camera:city.camera)}catch(e){console.warn('[look:frame] compileAsync',e)}

 function setEnabled(on){enabled=!!on;if(!enabled)unbalance();sun.attach(enabled&&opts.shadows);if(!enabled)r.shadowMap.needsUpdate=true;syncStages()}
 function set(k,v){
  if(!(k in DEFAULTS))throw Error('frame.set: unbekannte Option '+k);
  opts[k]=v;
  if(k==='shadows'||k==='shadowMode'){sun.attach(false);sun.attach(enabled&&opts.shadows);r.shadowMap.needsUpdate=true}
  if(k==='sun'||k==='shadowMapSize'||k==='shadowRadius')r.shadowMap.needsUpdate=true;
  if(k==='adaptive'&&!v)scaler.reset();
  if(k==='scale'&&!STEPS.includes(v))opts.scale=STEPS.reduce((a,b)=>Math.abs(b-v)<Math.abs(a-v)?b:a);
  syncStages();return opts[k];
 }
 function dispose(){if(disposed)return;disposed=true;unbalance();scene.environment=env0.map;envRT?.dispose();pmrem.dispose();clearInterval(glossTimer);ungloss();scene.remove(skyFill,skyFill.target,bounce,bounce.target);if(r.render===wrapper)r.render=orig;r.shadowMap.render=origShadowRender;sun.dispose();post.dispose();r.shadowMap.needsUpdate=true;stats.enabled=false}
 // Analyse: GPU-Zeit je Stufe per Zeitabfrage (nur aufrufen, wenn keine andere Abfrage läuft), z. B. await bench('bloom')
 async function bench(kind,n=10){
  const gl=r.getContext(),ext=gl.getExtension('EXT_disjoint_timer_query_webgl2');if(!ext||!lastF)return null;
  const cam=lastCam;let fn;
  if(kind==='scene'||kind==='shadow')fn=()=>{if(kind==='shadow'){sun.light.shadow.needsUpdate=true;r.shadowMap.needsUpdate=true}r.setRenderTarget(post.main);render(scene,cam);r.setRenderTarget(null)};
  else if(kind==='sceneCanvas')fn=()=>{r.setRenderTarget(null);orig.call(r,scene,cam)};
  else fn=post.stageFn(kind,cam,lastF);
  const wasIn=inPipe;inPipe=true;fn();
  const q=gl.createQuery();gl.beginQuery(ext.TIME_ELAPSED_EXT,q);for(let i=0;i<n;i++)fn();gl.endQuery(ext.TIME_ELAPSED_EXT);inPipe=wasIn;
  for(let k=0;k<200;k++){await new Promise(res=>setTimeout(res,16));if(gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE)){const ns=gl.getQueryParameter(q,gl.QUERY_RESULT);gl.deleteQuery(q);return gl.getParameter(ext.GPU_DISJOINT_EXT)?null:ns/1e6/n}}
  return null;
 }
 return {stats,setEnabled,dispose,set,bench,get options(){return {...opts}}};
}
