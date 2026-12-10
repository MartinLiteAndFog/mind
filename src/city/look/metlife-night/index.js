// Nacht für Met Life Clock Tower und 11 Madison Avenue (Meshy-Modelle): beleuchtete Fenster, Zifferblätter,
// goldene Laterne, grünlich angestrahltes Kupferdach, angestrahlter Turmschaft. Reiner Shader-Zusatz auf den vorhandenen Materialien.
const FRAG=`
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
 #include <opaque_fragment>`;
const ALB=`
 #include <map_fragment>
 {
  vec3 fn=normalize(cross(dFdx(vMnW),dFdy(vMnW)));
  float up=smoothstep(.55,.85,fn.y);
  float roofish=smoothstep(.04,.2,diffuseColor.r-diffuseColor.b);
  if(uMnTower<.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.33,.17)*(.8+.4*fract(sin(dot(floor(vMnW.xz*.5),vec2(12.9,78.2)))*43758.5)),up*(.45+.35*roofish));
 }`;
export function apply(city){
 const night={value:0},done=[];
 city.scene.traverse(g=>{if(g.name&&/^Landmarks · Met Life/.test(g.name))g.visible=false});// prozedurale Vorläufer, ersetzt durch die Meshy-Modelle
 city.scene.traverse(g=>{
  if(!g.name||!/^(Metropolitan Life Clock Tower|11 Madison Avenue)/.test(g.name))return;
  const tower=/Metropolitan/.test(g.name),H=tower?181.4:114.5;
  g.traverse(o=>{
   if(!o.isMesh)return;
   for(const m of Array.isArray(o.material)?o.material:[o.material]){
    if(!m||!m.map||done.includes(m))continue;done.push(m);
    const compile=m.onBeforeCompile,key=m.customProgramCacheKey,render=m.onBeforeRender;
    m.onBeforeCompile=function(s,r){compile&&compile.call(this,s,r);s.uniforms.uMnNight=night;s.uniforms.uMnH={value:H};s.uniforms.uMnTower={value:tower?1:0};
     s.vertexShader='varying vec3 vMnW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vMnW=(modelMatrix*vec4(transformed,1.)).xyz;');
     s.fragmentShader='varying vec3 vMnW;uniform float uMnNight,uMnH,uMnTower;\n'+s.fragmentShader.replace('#include <map_fragment>',ALB).replace('#include <opaque_fragment>',FRAG)};
    m.customProgramCacheKey=()=>(key?key.call(m):'')+'|metlife-night-'+(tower?'t':'n');
    m.onBeforeRender=function(...a){render&&render.apply(this,a);night.value=window.__cityTime?.night||0};m.needsUpdate=true;
   }
  });
 });
 return {materials:done.length};
}
const boot=n=>{const c=window.__mindCity;if(!c?.scene||!window.__cityStreetGlow||!window.__cityHistorical?.['1088910']){if(n<200)setTimeout(()=>boot(n+1),500);return}try{window.__cityMetlifeNight=apply(c)}catch(e){window.__cityMetlifeNight={error:String(e)};console.warn('Met Life night',e)}};
boot(0);
