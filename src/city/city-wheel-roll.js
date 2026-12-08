import * as THREE from 'three';
// Rim coordinates remain in model metres after static batching.
// The rendered spoke pattern rolls by distance, not time; no extra meshes.
export function markRim(mesh,radius){
 mesh.userData.rollingRim={y:mesh.position.y,z:mesh.position.z,radius};
 return mesh;
}
export function attachRimAttribute(geometry,rim){
 const p=geometry.attributes.position,n=geometry.attributes.normal,v=new Float32Array(p.count*3);
 if(rim)for(let i=0;i<p.count;i++){
  if(Math.abs(n.getX(i))<.8)continue;
  v[i*3]=(p.getY(i)-rim.y)/(rim.radius*.62);
  v[i*3+1]=(p.getZ(i)-rim.z)/(rim.radius*.62);
  v[i*3+2]=rim.radius;
 }
 geometry.setAttribute('cityRim',new THREE.BufferAttribute(v,3));
}
export function patchRollingRim(vertex,fragment){
 const begin='#include <common>',main='#include <begin_vertex>',color='#include <color_fragment>';
 if(vertex.split(begin).length!==2||vertex.split(main).length!==2||fragment.split(begin).length!==2||fragment.split(color).length!==2)return null;
 return {
 vertex:vertex.replace(begin,begin+`
 attribute vec3 cityRim;
 varying vec3 vCityRim;
 `).replace(main,main+`
 vCityRim=vec3(0.);
 if(cityRim.z>0.){
  mat4 vehicleWorld=modelMatrix;
  #ifdef USE_INSTANCING
   vehicleWorld=modelMatrix*instanceMatrix;
  #endif
  vec3 forward=vehicleWorld[2].xyz;
  float scale=max(length(forward),.00001);
  float phase=dot(vehicleWorld[3].xyz,forward)/(scale*scale*cityRim.z);
  float s=sin(phase),c=cos(phase);
  vCityRim=vec3(mat2(c,-s,s,c)*cityRim.xy,1.);
 }
 `),
 fragment:fragment.replace(begin,begin+'\nvarying vec3 vCityRim;\n').replace(color,color+`
 if(vCityRim.z>.999){
  vec2 q=vCityRim.xy;
  float r=length(q);
  float angle=atan(q.y,q.x);
  float aa=clamp(5.*(fwidth(q.x)+fwidth(q.y))/max(r,.1),.04,.8);
  float spoke=smoothstep(-aa,aa,cos(angle*5.));
  float ring=smoothstep(.78,.91,r);
  float hub=1.-smoothstep(.29,.40,r);
  float steel=mix(.25,1.05,max(max(spoke,ring),hub));
  // Fade fine structure below pixel resolution to avoid shimmering.
  float detail=1.-smoothstep(.30,1.,fwidth(q.x)+fwidth(q.y));
  diffuseColor.rgb*=mix(.72,steel,detail);
 }
 `)
 };
}
export function enableRollingRims(material){
 if(material.userData.rollingRims)return;
 const before=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){
  before.call(this,shader,renderer);
  const next=patchRollingRim(shader.vertexShader,shader.fragmentShader);
  if(next){shader.vertexShader=next.vertex;shader.fragmentShader=next.fragment;}
 };
 material.customProgramCacheKey=()=>key+'|city-rolling-rims-v1';
 material.userData.rollingRims=true;material.needsUpdate=true;
}
