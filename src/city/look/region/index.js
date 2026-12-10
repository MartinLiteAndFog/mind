// Look-Paket region: abstraktes Umland für die Manhattan-Übersicht – New Jersey, Brooklyn/Queens, Bronx, Staten Island
// und die Inseln als flache Tonflächen mit angedeutetem Straßenraster, dazu Wasser mit Wellen und Sonnenglanz.
// Am Rand löst sich die Scheibe in Dunst auf; dahinter zeichnet das Paket frame den Himmel.
// Additiv: ersetzt nur die einfarbige Meeresfläche der Stadt (wird versteckt, bei dispose wieder gezeigt).
import * as THREE from 'three';
// gleiche Abbildung wie geoPoint in prototype.js
const C={lat:40.7408889,lon:-73.9878889},METRIC=.85,GRID=Math.PI*29/180;
const geo=(lat,lon)=>{const e=(lon-C.lon)*111320*Math.cos(C.lat*Math.PI/180),n=(lat-C.lat)*111320;return [METRIC*(e*Math.cos(GRID)-n*Math.sin(GRID)),METRIC*(-e*Math.sin(GRID)-n*Math.cos(GRID))]};
// Grobe Uferlinien (Breite, Länge) – bewusst abstrakt, nur die Manhattan zugewandten Ufer sind genauer
const LAND={
 jersey:[[40.655,-74.085],[40.668,-74.070],[40.690,-74.060],[40.705,-74.040],[40.715,-74.033],[40.730,-74.027],[40.745,-74.023],[40.760,-74.017],[40.780,-74.003],[40.800,-73.990],[40.830,-73.972],[40.850,-73.962],[40.900,-73.932],[40.950,-73.912],[41.02,-73.90],[41.02,-74.34],[40.655,-74.34]],
 staten:[[40.645,-74.075],[40.615,-74.058],[40.59,-74.06],[40.555,-74.10],[40.50,-74.25],[40.545,-74.25],[40.60,-74.20],[40.64,-74.19],[40.645,-74.12]],
 island:[[40.572,-74.01],[40.605,-74.037],[40.64,-74.037],[40.665,-74.014],[40.676,-74.02],[40.692,-74.003],[40.703,-73.996],[40.705,-73.975],[40.715,-73.968],[40.73,-73.962],[40.742,-73.959],[40.757,-73.950],[40.772,-73.936],[40.778,-73.921],[40.785,-73.908],[40.782,-73.89],[40.775,-73.87],[40.79,-73.85],[40.80,-73.82],[40.83,-73.70],[40.87,-73.62],[40.56,-73.62],[40.585,-73.80],[40.565,-73.92]],
 bronx:[[40.882,-73.923],[40.875,-73.911],[40.862,-73.914],[40.845,-73.929],[40.828,-73.933],[40.815,-73.932],[40.806,-73.924],[40.802,-73.908],[40.806,-73.88],[40.812,-73.85],[40.825,-73.81],[40.86,-73.785],[40.90,-73.77],[41.02,-73.72],[41.02,-73.895],[40.95,-73.905],[40.91,-73.915]],
 roosevelt:[[40.7495,-73.9615],[40.772,-73.9425],[40.7732,-73.9395],[40.7505,-73.958]],
 governors:[[40.6935,-74.016],[40.691,-74.011],[40.686,-74.0145],[40.684,-74.023],[40.6875,-74.027],[40.692,-74.021]],
 liberty:[[40.6905,-74.0465],[40.6905,-74.0435],[40.6885,-74.0435],[40.6885,-74.0465]],
 ellis:[[40.7005,-74.042],[40.7005,-74.038],[40.698,-74.038],[40.698,-74.042]],
 randalls:[[40.784,-73.931],[40.80,-73.929],[40.802,-73.919],[40.791,-73.918]],
};
const COMMON=`uniform float uNight,uR;uniform vec3 uSun,uCenter;varying vec3 vW;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void edge(){float r=length(vW.xz-uCenter.xz);if(smoothstep(uR*.72,uR,r)>ign(gl_FragCoord.xy))discard;}
vec3 haze(vec3 c){float r=length(vW.xz-uCenter.xz);vec3 hz=mix(vec3(.74,.82,.92),vec3(.045,.05,.065),uNight);return mix(c,hz,smoothstep(uR*.55,uR,r)*.6);}`;
const VS=`varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const WATER_FS=`${COMMON}uniform float uTime;
void main(){edge();
 vec2 p=vW.xz;
 // zwei Wellenzüge; Normale aus dem Höhenfeld
 float e=6.;vec2 q=p*.006+vec2(uTime*.02,uTime*.013);
 float h=fbm(q),hx=fbm(q+vec2(e*.006,0.)),hz=fbm(q+vec2(0.,e*.006));
 vec3 n=normalize(vec3((h-hx)*2.2,1.,(h-hz)*2.2));
 vec3 V=normalize(cameraPosition-vW);if(isOrthographic)V=normalize((inverse(viewMatrix)*vec4(0.,0.,1.,0.)).xyz);
 float fr=.03+.97*pow(1.-max(dot(n,V),0.),5.);
 vec3 deep=mix(vec3(.050,.105,.150),vec3(.012,.020,.034),uNight);
 vec3 sky=mix(vec3(.50,.64,.80),vec3(.03,.04,.06),uNight);
 vec3 c=mix(deep,sky,clamp(fr*1.4+.18,0.,1.));
 // große, ruhige Helligkeitsfelder (Wind, Strömung) und Sonnenglanz
 c*=.88+.26*fbm(p*.0011+3.);
 vec3 R=reflect(-uSun,n);float g=pow(max(dot(R,V),0.),90.);
 c+=vec3(1.,.93,.80)*g*1.6*(1.-uNight)*step(0.,uSun.y);
 gl_FragColor=vec4(haze(c),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
const LAND_FS=`${COMMON}uniform vec2 uGrid;
void main(){edge();
 // Stadt als Andeutung: gedrehtes Straßenraster, Blöcke leicht unterschiedlich hell, große Flecken für Parks und Industrie
 vec2 p=vec2(vW.x*uGrid.x-vW.z*uGrid.y,vW.x*uGrid.y+vW.z*uGrid.x);
 float warp=fbm(p*.0006);p+=(warp-.5)*260.;
 vec2 bs=vec2(210.,70.);vec2 b=p/bs,bi=floor(b),bf=fract(b);
 float px=fwidth(b.x)+fwidth(b.y);
 float street=1.-smoothstep(.04,.04+px,min(bf.x,1.-bf.x))*smoothstep(.10,.10+px,min(bf.y,1.-bf.y));
 float fade=1.-smoothstep(.15,.6,px);
 float tone=h21(bi);
 vec3 clay=mix(vec3(.46,.45,.42),vec3(.37,.37,.36),tone*fade);
 float park=smoothstep(.62,.70,fbm(p*.0009+9.));
 clay=mix(clay,vec3(.36,.45,.33),park*.75);
 clay=mix(clay,vec3(.42,.43,.44),street*fade*.55*(1.-park));
 clay*=.90+.2*fbm(p*.0023);
 // Uferabstand lässt sich hier nicht messen; stattdessen leichte Abdunklung zum Wasser hin über die Flächenfarbe
 vec3 c=mix(clay,clay*vec3(.20,.23,.30),uNight);
 // Nachtlichter: verstreute warme Punkte entlang der Blöcke
 float lamp=step(.82,h21(bi*1.7+3.))*smoothstep(.5,.2,length(bf-.5))*fade;
 c+=vec3(1.,.72,.38)*lamp*.55*uNight;
 gl_FragColor=vec4(haze(c),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
export async function apply(city){
 const scene=city.scene,group=new THREE.Group();group.name='Look · Umland';group.visible=false;
 const center=new THREE.Vector3(...((p)=>[p[0],0,p[1]])(geo(40.765,-73.975))),R=30000*METRIC;
 const U={uNight:{value:0},uR:{value:R},uSun:{value:new THREE.Vector3(0,1,0)},uCenter:{value:center},uTime:{value:0},uGrid:{value:new THREE.Vector2(Math.cos(GRID),Math.sin(GRID))}};
 const mat=fs=>new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:fs,fog:false});
 const waterMat=mat(WATER_FS),landMat=mat(LAND_FS);
 const disc=new THREE.CircleGeometry(R,96);disc.rotateX(-Math.PI/2);
 const water=new THREE.Mesh(disc,waterMat);water.position.set(center.x,-1,center.z);water.name='Look · Wasser';water.frustumCulled=false;group.add(water);
 for(const [name,ring] of Object.entries(LAND)){
  const pts=ring.map(([la,lo])=>geo(la,lo)),shape=new THREE.Shape(pts.map(([x,z])=>new THREE.Vector2(x,-z)));
  const g=new THREE.ShapeGeometry(shape);g.rotateX(-Math.PI/2);
  const m=new THREE.Mesh(g,landMat);m.position.y=-.4;m.name='Look · Land '+name;m.frustumCulled=false;group.add(m);
 }
 scene.add(group);
 let sea=null,sun=null,disposed=false;const tmp=new THREE.Vector3();
 water.onBeforeRender=()=>{
  U.uNight.value=window.__cityTime?.night??0;U.uTime.value=performance.now()*.001%10000;
  sun=sun||scene.children.find(o=>o.isDirectionalLight&&o.castShadow);
  if(sun)U.uSun.value.copy(sun.position).sub(tmp.copy(sun.target.position)).normalize();
 };
 // Die Stadt lädt ihre Übersicht erst beim ersten Flug; solange warten, dann deren Meeresfläche ablösen und ihrer Sichtbarkeit folgen
 const timer=setInterval(()=>{
  if(disposed)return;
  if(!sea){sea=scene.getObjectByName('Manhattan water');if(sea)sea.material.visible=false}
  let on=!!sea;for(let o=sea;o&&on;o=o.parent)if(!o.visible)on=false;
  group.visible=on;
 },300);
 return {stats:{polygons:Object.keys(LAND).length,radius:R},group,
  setEnabled(v){if(sea)sea.material.visible=!v;group.visible=!!v&&!!sea;if(!v)clearInterval(timer)},
  dispose(){disposed=true;clearInterval(timer);if(sea)sea.material.visible=true;scene.remove(group);disc.dispose();waterMat.dispose();landMat.dispose();for(const m of group.children)if(m!==water)m.geometry.dispose()}};
}
