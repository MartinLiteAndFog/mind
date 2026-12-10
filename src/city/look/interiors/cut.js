import * as THREE from 'three';
// Platz schaffen: Alles Vorhandene, was in einem Ladenraum liegt (Massenkörper der Häuser, alte
// "Shop interior"-Rückwände 1 m hinter dem Glas, Rückseiten von Profilen), wird nur innerhalb der
// Raumquader verworfen (Fragment-Discard über Materialkopien). Außerhalb bleibt alles unverändert.
// Schatten und Originalmaterialien bleiben erhalten; restore() stellt alles wieder her.
export const MAX_BOXES=128;
export function createRoomCut(boxes){
 if(boxes.length>MAX_BOXES)console.warn('[look:interiors] zu viele Schnittquader',boxes.length);
 const mins=[],maxs=[];for(let i=0;i<MAX_BOXES;i++){const b=boxes[i];mins.push(b?b.min.clone():new THREE.Vector3(1e9,1e9,1e9));maxs.push(b?b.max.clone():new THREE.Vector3(-1e9,-1e9,-1e9))}
 const all=new THREE.Box3();for(const b of boxes)all.union(b);
 const u={uCutMin:{value:mins},uCutMax:{value:maxs},uCutAllMin:{value:all.min.clone()},uCutAllMax:{value:all.max.clone()},uCutOn:{value:1}};
 const swaps=[];
 const VS='varying vec3 vCutW;',FS=`varying vec3 vCutW;uniform vec3 uCutMin[${MAX_BOXES}],uCutMax[${MAX_BOXES}],uCutAllMin,uCutAllMax;uniform float uCutOn;`;
 const FCODE=`if(uCutOn>.5&&all(greaterThan(vCutW,uCutAllMin))&&all(lessThan(vCutW,uCutAllMax))){for(int i=0;i<${MAX_BOXES};i++){if(all(greaterThan(vCutW,uCutMin[i]))&&all(lessThan(vCutW,uCutMax[i])))discard;}}`;
 function patchMaterial(m){
  const c=m.clone();if(m.isShaderMaterial)c.uniforms=m.uniforms; // geteilte Uniforms (Tageszeit) behalten
  const prev=m.onBeforeCompile,key=m.customProgramCacheKey?m.customProgramCacheKey():'';
  c.onBeforeCompile=function(s,r){
   if(prev)prev.call(this,s,r);
   if(!s.vertexShader.includes('#include <project_vertex>')||!s.fragmentShader.includes('#include <clipping_planes_fragment>'))return;
   Object.assign(s.uniforms,u);
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VS).replace('#include <project_vertex>',`#include <project_vertex>
{vec4 cw=vec4(transformed,1.);
#ifdef USE_BATCHING
cw=batchingMatrix*cw;
#endif
#ifdef USE_INSTANCING
cw=instanceMatrix*cw;
#endif
vCutW=(modelMatrix*cw).xyz;}`);
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+FS).replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n'+FCODE);
  };
  c.customProgramCacheKey=()=>key+'|look-interiors-cut';c.needsUpdate=true;return c;
 }
 const cache=new Map();
 function apply(meshes){
  for(const o of meshes){
   const orig=o.material,list=Array.isArray(orig)?orig:[orig];
   const next=list.map(m=>{if(!cache.has(m))cache.set(m,patchMaterial(m));return cache.get(m)});
   const patched=Array.isArray(orig)?next:next[0];swaps.push([o,orig,patched]);o.material=patched;
  }
 }
 function setEnabled(on){for(const [o,orig,patched] of swaps)o.material=on?patched:orig}
 function dispose(){setEnabled(false);for(const m of cache.values())m.dispose();cache.clear();swaps.length=0}
 return {apply,setEnabled,dispose,uniforms:u,get meshes(){return swaps.length},get materials(){return cache.size}};
}
