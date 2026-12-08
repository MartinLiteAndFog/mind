import * as THREE from 'three';
const ANCHOR='#include <map_fragment>';
// Keep street-name plaques legible on both faces. Regulatory signs carry
// only the printed front; their reverse is an illustrative unprinted metal plate.
export function signFragment(source,kind){
 if(!['street','regulatory'].includes(kind)||source.split(ANCHOR).length!==2)return null;
 const chunk=THREE.ShaderChunk.map_fragment;
 if(!chunk.includes('texture2D( map, vMapUv )'))return null;
 const sample=kind==='street'
  ?'texture2D( map, vec2(gl_FrontFacing?vMapUv.x:1.0-vMapUv.x,vMapUv.y) )'
  :'gl_FrontFacing?texture2D( map, vMapUv ):vec4(0.38,0.40,0.41,1.0)';
 return source.replace(ANCHOR,chunk.replace('texture2D( map, vMapUv )',sample));
}
export function applyCitySignFaces(scene){
 const group=scene.getObjectByName('NYC signals and curved street lamps');
 const stats={street:0,regulatory:0,materials:0};
 if(!group)return stats;
 const plaques=group.children.filter(o=>o.isMesh&&o.geometry.type==='PlaneGeometry'&&!Array.isArray(o.material)&&o.material.side===THREE.DoubleSide&&o.material.map?.isCanvasTexture);
 // Guard against accidental selection of unrelated future signage.
 if(plaques.length!==9)return stats;
 const kinds=plaques.map(o=>o.geometry.parameters.width/o.geometry.parameters.height>3?'street':'regulatory');
 if(kinds.filter(k=>k==='street').length!==8)return stats;
 const seen=new Map();
 for(let i=0;i<plaques.length;i++){
  const m=plaques[i].material,kind=kinds[i];
  if(seen.has(m)&&seen.get(m)!==kind)return stats;
  seen.set(m,kind);
 }
 for(let i=0;i<plaques.length;i++)stats[kinds[i]]++;
 for(const [m,kind] of seen){
  if(m.userData.citySignFaces)continue;
  const before=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.onBeforeCompile=function(shader,renderer){before.call(this,shader,renderer);const next=signFragment(shader.fragmentShader,kind);if(next)shader.fragmentShader=next;};
  m.customProgramCacheKey=()=>key+'|city-sign-faces-v1-'+kind;
  m.userData.citySignFaces=kind;m.needsUpdate=true;stats.materials++;
 }
 return stats;
}
