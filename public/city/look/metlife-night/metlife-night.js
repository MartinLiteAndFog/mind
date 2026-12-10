"use strict";(()=>{var p=`
 if(uMnNight>.01){
  vec3 p=vMnW;
  float lum=dot(diffuseColor.rgb,vec3(.3,.59,.11));
  float f=p.y/uMnH;
  vec3 add=vec3(0.);
  float dark=1.-smoothstep(.1,.22,lum);
  float cell=floor(p.y/2.55)*7.31+floor((p.x*.7071+p.z*.7071)/3.8)*3.17+floor((p.x*.7071-p.z*.7071)/3.8)*1.93;
  float r=fract(sin(cell*12.9898)*43758.5453);
  if(uMnTower>.5){
   float shaft=step(.1,f)*step(f,.78);
   float lit=step(.42,r);
   add+=vec3(1.,.74,.38)*dark*lit*shaft*.4;
   float clk=smoothstep(.52,.54,f)*(1.-smoothstep(.64,.66,f));
   add+=vec3(1.,.9,.62)*dark*clk*.8;
   float lan=smoothstep(.77,.79,f)*(1.-smoothstep(.835,.86,f));
   add+=vec3(1.,.78,.3)*lan*(.2+dark*.4);
   float roof=smoothstep(.84,.87,f);
   add+=vec3(.2,.7,.55)*roof*(.04+dark*.07)*(1.-smoothstep(.97,1.,f)*.6);
   add+=vec3(1.,.72,.4)*(1.-dark)*smoothstep(.08,.3,f)*(1.-smoothstep(.7,.78,f))*.12;
  }else{
   float lit=step(.5,r);
   add+=vec3(1.,.86,.62)*dark*lit*.3*step(.08,f);
   add+=vec3(1.,.74,.45)*(1.-dark)*(1.-smoothstep(.0,.9,f))*.09;
  }
  outgoingLight+=add*uMnNight;
 }
 #include <opaque_fragment>`,h=`
 #include <map_fragment>
 {
  vec3 fn=normalize(cross(dFdx(vMnW),dFdy(vMnW)));
  float up=smoothstep(.55,.85,fn.y);
  float roofish=smoothstep(.04,.2,diffuseColor.r-diffuseColor.b);
  if(uMnTower<.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.33,.17)*(.8+.4*fract(sin(dot(floor(vMnW.xz*.5),vec2(12.9,78.2)))*43758.5)),up*(.45+.35*roofish));
 }`;function v(n){let a={value:0},r=[];return n.scene.traverse(o=>{o.name&&/^Landmarks · Met Life/.test(o.name)&&(o.visible=!1)}),n.scene.traverse(o=>{if(!o.name||!/^(Metropolitan Life Clock Tower|11 Madison Avenue)/.test(o.name))return;let f=/Metropolitan/.test(o.name),m=f?181.4:114.5;o.traverse(i=>{if(i.isMesh)for(let e of Array.isArray(i.material)?i.material:[i.material]){if(!e||!e.map||r.includes(e))continue;r.push(e);let l=e.onBeforeCompile,s=e.customProgramCacheKey,c=e.onBeforeRender;e.onBeforeCompile=function(t,u){l&&l.call(this,t,u),t.uniforms.uMnNight=a,t.uniforms.uMnH={value:m},t.uniforms.uMnTower={value:f?1:0},t.vertexShader=`varying vec3 vMnW;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMnW=(modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=`varying vec3 vMnW;uniform float uMnNight,uMnH,uMnTower;
`+t.fragmentShader.replace("#include <map_fragment>",h).replace("#include <opaque_fragment>",p)},e.customProgramCacheKey=()=>(s?s.call(e):"")+"|metlife-night-"+(f?"t":"n"),e.onBeforeRender=function(...t){c&&c.apply(this,t),a.value=window.__cityTime?.night||0},e.needsUpdate=!0}})}),{materials:r.length}}var d=n=>{let a=window.__mindCity;if(!a?.scene||!window.__cityStreetGlow||!window.__cityHistorical?.["1088910"]){n<200&&setTimeout(()=>d(n+1),500);return}try{window.__cityMetlifeNight=v(a)}catch(r){window.__cityMetlifeNight={error:String(r)},console.warn("Met Life night",r)}};d(0);})();
