// Indirektes Straßenlicht: die Straße „leuchtet" von unten auf die Häuserwände. Rein zusätzlich, keine neuen Meshes,
// keine echten Lichter – ein warmer Verlauf im Shader der vorhandenen Gebäudematerialien (Höhe über dem Gehweg, nur Wände).
// Nachts kräftig, tagsüber nur als Andeutung. Hausmassen mit Sockel hell, Dach dunkel → Reihenfolge der Häuser sofort lesbar.
const V='varying vec3 vSgWorld;\n';
const F='varying vec3 vSgWorld;uniform float uSgNight;uniform float uSgOn;\n';
const FRAG=`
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
 #include <opaque_fragment>`;
export function apply(city){
 const night={value:0},on={value:1},done=new Set();
 city.scene.traverse(o=>{
  if(!o.isMesh||!o.geometry)return;
  const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
  const wall=o.userData.contextMassing||o.userData.cityBuilding||/^Manhattan (tile|far batch) /.test(o.name)||(g.boundingBox.max.y-g.boundingBox.min.y>8&&g.boundingBox.min.y<3&&(o.name||o.parent?.name)&&!/tree|crown|foliage|leaf|props|car|people|nick/i.test(o.name+' '+(o.parent?.name||'')));
  if(!wall)return;
  for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(!m||!(m.isMeshStandardMaterial||m.isMeshBasicMaterial)||/leaf|foliage|bark|trunk|tree|glass/i.test(m.name||'')||done.has(m))continue;done.add(m);
   const compile=m.onBeforeCompile,key=m.customProgramCacheKey,render=m.onBeforeRender;
   m.onBeforeCompile=function(s,r){compile&&compile.call(this,s,r);s.uniforms.uSgNight=night;s.uniforms.uSgOn=on;
    s.vertexShader=V+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vSgWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=F+s.fragmentShader.replace('#include <opaque_fragment>',FRAG)};
   m.customProgramCacheKey=()=>(key?key.call(m):'')+'|streetglow-v3';
   m.onBeforeRender=function(...a){render&&render.apply(this,a);night.value=window.__cityTime?.night||0};m.needsUpdate=true;
  }
 });
 return {materials:done.size,set(v){on.value=v?1:0}};
}
const boot=()=>{if(!window.__mindCity?.scene){setTimeout(boot,400);return}try{window.__cityStreetGlow=apply(window.__mindCity)}catch(e){window.__cityStreetGlow={error:String(e)};console.warn('Street glow',e)}};
if(!new URLSearchParams(location.search).has('glowOff'))boot();
