"use strict";(()=>{var d=`varying vec3 vSgWorld;
`,f=`varying vec3 vSgWorld;uniform float uSgNight;uniform float uSgOn;
`,p=`
 if(uSgOn>.001){
  vec3 sp=vSgWorld;
  vec3 sn=normalize(cross(dFdx(sp),dFdy(sp)));
  float swall=1.-smoothstep(.2,.6,abs(sn.y));
  float h=max(sp.y-.4,0.);
  float up=exp(-h/8.)*.9+exp(-h/30.)*.1;
  vec2 tg=vec2(-sn.z,sn.x);
  float pools=.82+.18*sin(dot(sp.xz,tg)*.55+sp.x*.07);
  float k=mix(.13,1.,uSgNight)*uSgOn;
  vec3 glow=vec3(1.,.60,.28)*up*pools*swall*k*.42;
  outgoingLight+=glow;
 }
 #include <opaque_fragment>`;function h(r){let i={value:0},l={value:1},o=new Set;return r.scene.traverse(e=>{if(!e.isMesh||!e.geometry)return;let a=e.geometry;if(a.boundingBox||a.computeBoundingBox(),!!(e.userData.contextMassing||e.userData.cityBuilding||/^Manhattan (tile|far batch) /.test(e.name)||a.boundingBox.max.y-a.boundingBox.min.y>8&&a.boundingBox.min.y<3&&(e.name||e.parent?.name)&&!/tree|crown|foliage|leaf|props|car|people|nick/i.test(e.name+" "+(e.parent?.name||""))))for(let n of Array.isArray(e.material)?e.material:[e.material]){if(!n||!(n.isMeshStandardMaterial||n.isMeshBasicMaterial)||/leaf|foliage|bark|trunk|tree|glass/i.test(n.name||"")||o.has(n))continue;o.add(n);let s=n.onBeforeCompile,c=n.customProgramCacheKey,g=n.onBeforeRender;n.onBeforeCompile=function(t,m){s&&s.call(this,t,m),t.uniforms.uSgNight=i,t.uniforms.uSgOn=l,t.vertexShader=d+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSgWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=f+t.fragmentShader.replace("#include <opaque_fragment>",p)},n.customProgramCacheKey=()=>(c?c.call(n):"")+"|streetglow-v3",n.onBeforeRender=function(...t){g&&g.apply(this,t),i.value=window.__cityTime?.night||0},n.needsUpdate=!0}}),{materials:o.size,set(e){l.value=e?1:0}}}var u=()=>{if(!window.__mindCity?.scene){setTimeout(u,400);return}try{window.__cityStreetGlow=h(window.__mindCity)}catch(r){window.__cityStreetGlow={error:String(r)},console.warn("Street glow",r)}};new URLSearchParams(location.search).has("glowOff")||u();})();
