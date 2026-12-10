// Distant Manhattan night lighting on existing city massing. No new meshes,
// textures or real lights. Window occupancy and facade grid are illustrative.
const V=`varying vec3 vSkylineWorld;\n`;
const F=`varying vec3 vSkylineWorld;uniform float uSkylineNight;
float skyHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
`;
export function apply(city){
 const {scene}=city,night={value:0},originals=new Map();let enabled=true;
 const stats={meshes:0,materials:0,trianglesAdded:0,drawCallsAdded:0,enabled:true,source:'existing NYC footprint/height massing; illustrative window occupancy'};
 scene.traverse(o=>{
  if(!o.isMesh||!/^Manhattan (tile|far batch) /.test(o.name))return;
  stats.meshes++;for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(!m||originals.has(m))continue;const compile=m.onBeforeCompile,key=m.customProgramCacheKey,render=m.onBeforeRender;
   originals.set(m,{compile,key,render});
   m.onBeforeCompile=function(s,r){compile.call(this,s,r);s.uniforms.uSkylineNight=night;
    s.vertexShader=V+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vSkylineWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=F+s.fragmentShader.replace('#include <opaque_fragment>',`
 if(uSkylineNight>.001){
  vec3 p=vSkylineWorld;
  vec3 n=normalize(cross(dFdx(p),dFdy(p)));
  float wall=1.-smoothstep(.15,.55,abs(n.y));
  vec2 tang=normalize(vec2(-n.z,n.x)+vec2(.000001));
  if(tang.x<-.001||(abs(tang.x)<.001&&tang.y<0.))tang=-tang;
  float axis=dot(p.xz,tang),plane=dot(p.xz,vec2(-tang.y,tang.x));
  // Distant lights represent small window clusters at kilometre scale.
  float coarse=1.+2.5*smoothstep(500.,3600.,length(p.xz));
  vec2 cell=vec2(axis/2.5,p.y/2.85)/coarse;
  vec2 uv=fract(cell),id=floor(cell),fw=max(fwidth(cell),vec2(.002));
  float faceSeed=skyHash(vec3(floor(plane*4.),floor(tang.x*17.),floor(tang.y*17.)));
  float occ=skyHash(vec3(id,faceSeed*311.));
  float zone=skyHash(vec3(floor(p.xz/34.),floor(p.y/18.)));
  float occupancy=mix(.16,.42,zone);
  float lit=step(1.-occupancy,occ);
  vec2 edge=min(uv,1.-uv);
  float pane=smoothstep(.19-fw.x,.19+fw.x,edge.x)*smoothstep(.24-fw.y,.24+fw.y,edge.y);
  float detail=1.-smoothstep(.24,.85,max(fw.x,fw.y));
  float tint=skyHash(vec3(id+17.,faceSeed*173.));
  vec3 warm=mix(vec3(1.,.51,.19),vec3(.95,.83,.62),smoothstep(.12,.65,tint));
  vec3 lamp=mix(warm,vec3(.50,.73,1.),smoothstep(.72,.93,tint));
  float distanceToEye=length(cameraPosition-p);
  float haze=1.-exp(-distanceToEye*.00019);
  vec3 base=mix(vec3(.010,.015,.029),vec3(.028,.039,.060),zone)*mix(.7,1.,wall);
  vec3 illumination=mix(lamp*lit*pane*(.9+1.25*tint),vec3(.95,.66,.40)*occupancy*.10,1.-detail)*wall;
  // Coarse distant average is low energy, preventing subpixel flicker and a solid glowing wall.
  vec3 col=mix(base+illumination*(1.-haze*.63),vec3(.017,.024,.043),haze*.57);
  outgoingLight=mix(outgoingLight,col,uSkylineNight);
 }
 #include <opaque_fragment>`);
   };
   m.customProgramCacheKey=()=>key.call(m)+'|skyline-night-v2';
   m.onBeforeRender=function(...a){render?.apply(this,a);night.value=enabled?(window.__cityTime?.night||0):0};m.needsUpdate=true;
  }
 });stats.materials=originals.size;
 return {stats,setEnabled(on){enabled=!!on;stats.enabled=enabled;night.value=enabled?(window.__cityTime?.night||0):0},dispose(){for(const [m,o] of originals){m.onBeforeCompile=o.compile;m.customProgramCacheKey=o.key;m.onBeforeRender=o.render;m.needsUpdate=true}originals.clear()}};
}
