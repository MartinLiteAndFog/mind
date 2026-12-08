// Look-Paket ground: Strasse, Gehweg, Bordstein, Markierungen. Nur Shader-Einschub in die vorhandenen
// Bodenmaterialien (verkettet hinter street-material-realism.js), eine geteilte 256²-Rauschtextur,
// keine neuen Meshes und keine zusätzlichen Draw Calls. Vollständig rückbaubar über setEnabled(false)/dispose().
import * as THREE from 'three';
import {makeGroundNoise} from './noise.js';
import {vertexPars,vertexMain,fragmentPars,fragmentColor,fragmentRoughness,fragmentMetalness,fragmentNormal} from './glsl.js';

const VERSION='look-ground-v1';
// Achsen der modellierten Strassen aus prototype.js/paving.js: 23rd St bei z=bz (halbe Breite 9 + Bordstein 0,035),
// Madison Ave bei x=bx (halbe Breite 7 + 0,035).
const STREET=[-5.69,3.99,9.035,7.035];

function classify(m,parentName){
 const k=m.userData&&m.userData.streetFinish;if(!k)return null;
 if(k==='asphalt')return 'ASPHALT';
 if(k==='bus')return 'BUS';
 if(k==='curb')return 'CURB';
 if(k==='drain')return 'DRAIN';
 if(k==='paint')return m.isMeshBasicMaterial?'LABEL':m.isMeshStandardMaterial?'PAINT':null;
 if(k==='concrete'){
  if(parentName==='Concrete sidewalks, granite curbs and drainage')return 'WALK';
  if(m.color&&m.color.getHex()!==0xffffff)return 'PLAZA';
  return 'WALKCITY';
 }
 return null;
}

function patch(shader,variant,uniforms){
 let v=shader.vertexShader,f=shader.fragmentShader;
 const lit=variant!=='LABEL';
 const need=[[v,'#include <begin_vertex>'],[f,'#include <color_fragment>'],[f,'#include <common>']];
 if(lit)need.push([f,'#include <roughnessmap_fragment>'],[f,'#include <metalnessmap_fragment>'],[f,'#include <normal_fragment_maps>']);
 for(const [s,a] of need)if(!s.includes(a)){console.warn('[look:ground] Anker fehlt',variant,a);return false}
 v=vertexPars+v.replace('#include <begin_vertex>','#include <begin_vertex>\n'+vertexMain);
 f='#define GROUND_'+variant+'\n'+f.replace('#include <common>','#include <common>\n'+fragmentPars)
  .replace('#include <color_fragment>','#include <color_fragment>\n'+fragmentColor);
 if(lit)f=f.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+fragmentRoughness)
  .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n'+fragmentMetalness)
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+fragmentNormal);
 shader.vertexShader=v;shader.fragmentShader=f;Object.assign(shader.uniforms,uniforms);
 return true;
}

export function apply(city){
 const scene=city.scene;
 const noise=makeGroundNoise(256);
 const uniforms={tGroundNoise:{value:noise},uGroundStreet:{value:new THREE.Vector4(...STREET)},uGroundNight:{value:0},uGroundLabel:{value:1}};
 const recs=[],stats={version:VERSION,materials:0,meshes:0,byVariant:{},drawCallsAdded:0,trianglesAdded:0,textures:1,textureBytes:256*256*4*4/3|0,failed:[]};
 const seen=new Map();
 scene.traverse(o=>{
  if(!o.isMesh||Array.isArray(o.material))return;const m=o.material;
  if(seen.has(m)){if(seen.get(m))stats.meshes++;return}
  const variant=classify(m,o.parent&&o.parent.name);seen.set(m,variant);if(!variant)return;
  stats.meshes++;stats.materials++;stats.byVariant[variant]=(stats.byVariant[variant]||0)+1;
  recs.push({m,variant,prior:m.onBeforeCompile,priorKey:m.customProgramCacheKey,bumpMap:m.bumpMap,normalMap:m.normalMap,patched:null});
 });
 function on(r){
  const {m,variant,prior,priorKey}=r,key=priorKey.call(m);
  m.onBeforeCompile=function(shader,renderer){prior.call(this,shader,renderer);if(!patch(shader,variant,uniforms))stats.failed.includes(variant)||stats.failed.push(variant)};
  m.customProgramCacheKey=()=>key+'|'+VERSION+'-'+variant;
  // Die Canvas-/Foto-Reliefs der Platten passen nicht zum neuen Raster: Relief kommt aus dem Shader.
  if(variant==='WALK'||variant==='CURB')m.bumpMap=null;
  if(variant==='WALKCITY')m.normalMap=null;
  m.needsUpdate=true;
 }
 function off(r){
  const {m}=r;m.onBeforeCompile=r.prior;m.customProgramCacheKey=r.priorKey;m.bumpMap=r.bumpMap;m.normalMap=r.normalMap;m.needsUpdate=true;
 }
 let enabled=false;
 function setEnabled(v){v=!!v;if(v===enabled)return enabled;enabled=v;for(const r of recs)(v?on:off)(r);return enabled}
 // Tageszeit: Beschriftungen (MeshBasic, unbeleuchtet) bei Tag ans beleuchtete Weiss angleichen, nachts dimmen.
 const tick=()=>{const n=Math.min(1,Math.max(0,Number(window.__cityTime&&window.__cityTime.night)||0));uniforms.uGroundNight.value=n;uniforms.uGroundLabel.value=.78*(1-n)+.1*n};
 tick();const timer=setInterval(tick,250);
 setEnabled(true);
 return {stats,setEnabled,get enabled(){return enabled},uniforms,
  dispose(){clearInterval(timer);setEnabled(false);noise.dispose();recs.length=0}};
}
