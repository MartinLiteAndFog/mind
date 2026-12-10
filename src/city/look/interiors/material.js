import * as THREE from 'three';
// Innenraum-Material: MeshStandardMaterial (Nebel, Tonwert, Umgebung der Stadt bleiben gleich),
// aber das Licht kommt aus dem Laden selbst: ein Raster aus Deckenleuchten (dieselben Positionen wie die
// modellierten Leuchten), Tageslicht durch das Schaufenster, Grundhelligkeit aus Rückstreuung.
// Keine echten Lichtquellen (sonst kostet jedes Licht in jedem Material der Stadt).
export const LIGHT_STEP=1.5*.85; // Leuchtenraster 1,5 m
export const LIGHT_ROW0=1.25*.85; // erste Leuchtenreihe 1,25 m hinter dem Glas

export function createInteriorMaterial(){
 const u={uIntNight:{value:0},uIntDay:{value:1},uIntOn:{value:1}};
 const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:0,envMapIntensity:.35});
 m.name='Look interiors · rooms';
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aInt;varying vec4 vInt;varying vec3 vIW;varying vec3 vIN;')
   .replace('#include <project_vertex>','#include <project_vertex>\nvInt=aInt;vIW=(modelMatrix*vec4(transformed,1.)).xyz;vIN=normalize(mat3(modelMatrix)*objectNormal);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform float uIntNight,uIntDay,uIntOn;varying vec4 vInt;varying vec3 vIW;varying vec3 vIN;
float iH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float iN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(iH(i),iH(i+vec2(1,0)),f.x),mix(iH(i+vec2(0,1)),iH(i+vec2(1,1)),f.x),f.y);}
`)
  .replace('#include <opaque_fragment>',`{
 float front=vInt.x,ceil=vInt.y,glowK=vInt.z,kind=floor(vInt.w+.5);
 vec3 p=vIW,n=normalize(vIN);if(!gl_FrontFacing)n=-n;
 vec3 alb=diffuseColor.rgb;
 float S=${LIGHT_STEP.toFixed(4)},R0=${LIGHT_ROW0.toFixed(4)};
 // Flächenmuster
 if(kind==1.){ // Boden: Platten 60 cm mit Fugen, leichte Wolken, Laufspur zur Tür
  vec2 q=p.xz/(.6*.85);vec2 f=abs(fract(q)-.5);float grout=smoothstep(.47,.495,max(f.x,f.y));
  alb*=.86+.22*iH(floor(q))+.10*iN(p.xz*1.7);alb=mix(alb,alb*.55,grout*.8);
 }else if(kind==2.){ // Wand: Putz, Sockelleiste, Abrieb unten
  alb*=.93+.10*iN(p.xy*vec2(2.,3.)+p.z);float base=1.-smoothstep(.10,.13,p.y-.40);alb=mix(alb,alb*.42,base);
 }else if(kind==9.){ // Schachbrett 30 cm (Barbier)
  vec2 q=floor(p.xz/(.3*.85));float ch=mod(q.x+q.y,2.);alb=mix(vec3(.05,.05,.055),vec3(.78,.77,.74),ch)*(.9+.15*iN(p.xz*2.));
 }else if(kind==7.){ // Decke: Rasterdecke 60 cm
  vec2 f=abs(fract(p.xz/(.6*.85))-.5);alb*=1.-.35*smoothstep(.47,.49,max(f.x,f.y));
 }
 // Deckenleuchten: 3x3 nächste Rasterpunkte
 vec3 Ln=vec3(0.);float lx0=(floor(p.x/S)+.5)*S,lz0=front+R0+floor((p.z-front-R0)/S+.5)*S;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec3 L=vec3(lx0+float(i)*S,ceil-.06,lz0+float(j)*S);if(L.z<front+R0-.1)continue;
  vec3 d=L-p;float dd=dot(d,d);vec3 l=d*inversesqrt(dd);
  float cone=mix(.12,1.,smoothstep(.30,.92,l.y));
  Ln+=max(dot(n,l),0.)*cone/(1.+dd*.75);
 }
 float depth=max(p.z-front,0.);
 vec3 warm=mix(vec3(1.,.93,.82),vec3(1.,.82,.60),uIntNight);
 float I=mix(.40,1.0,uIntNight)*uIntOn;
 vec3 light=warm*I*(Ln*1.55+.08+.07*max(n.y,0.)+.04*(1.-abs(n.y)));
 // Tageslicht durch das Schaufenster (kühl, fällt nach hinten ab)
 float win=exp(-depth/2.4)*uIntDay*(1.-uIntNight);
 light+=vec3(.80,.86,.95)*win*(.55*max(-n.z,0.)+.35*max(n.y,0.)+.12);
 // Kanten- und Bodennähe-Verschattung (Ecken dunkler)
 float ao=mix(.72,1.,smoothstep(0.,.35,p.y-.40))*mix(.82,1.,smoothstep(0.,.25,ceil-p.y));
 vec3 col=alb*light*ao;
 if(kind==3.){col=warm*(1.0+1.8*uIntNight)*uIntOn*(.75+.25*glowK);}
 else if(kind==4.){ // Spiegel: Gegenlicht des Raums, Verlauf und Schlieren
  float g=.30+.25*smoothstep(.4,2.6,p.y)+.10*iN(vec2(p.x+p.z,p.y)*3.);col=mix(alb,warm*I*.9,.55)*g+vec3(.02);
 }else if(kind==5.){ // Leuchttafel / Menü: Zeilen, Bilder
  vec2 q=vec2(p.x+p.z,p.y);float rows=step(.35,fract(q.y*7.))*step(.08,fract(q.x*1.6));float pic=step(.55,iH(floor(q*vec2(1.6,2.))));
  col=alb*(.45+.55*rows)*(.6+.4*pic)*(.75+.65*uIntNight)*(.55+.45*uIntOn);
 }else if(kind==6.){ // Kühlregal: Flaschenreihen im Licht
  vec2 q=vec2((p.x+p.z)*11.,p.y*3.2);float bottle=step(.25,fract(q.x))*step(fract(q.y),.72);
  col=mix(vec3(.55,.62,.68),alb,bottle)*(.55+.6*uIntNight)*uIntOn+vec3(.03);
 }else if(kind==8.){col=alb*light*ao*.8+alb*.10*warm*I;}
 col+=alb*glowK*(kind==3.?0.:1.)*(.4+.8*uIntNight)*uIntOn;
 outgoingLight=col+outgoingLight*.08;
}
#include <opaque_fragment>`);
 };
 m.customProgramCacheKey=()=>'look-interiors-room-v1';
 return {material:m,uniforms:u};
}

// Schaufensterglas: sehr wenig Eigenfarbe, Spiegelung der Stadt-Umgebung, Fresnel macht schräge Blicke spiegelnder.
export function createGlassMaterial(u){
 const m=new THREE.MeshStandardMaterial({color:0x1d2a2c,roughness:.05,metalness:0,transparent:true,opacity:.10,depthWrite:false,envMapIntensity:1.4,side:THREE.DoubleSide});
 m.name='Look interiors · storefront glass';
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vGlW;').replace('#include <project_vertex>','#include <project_vertex>\nvGlW=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uIntNight;varying vec3 vGlW;')
   .replace('#include <opaque_fragment>',`{float fr=pow(1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),3.);
 vec2 gq=vGlW.xy*vec2(9.,1.3)+vGlW.z;float dirt=fract(sin(dot(floor(gq),vec2(12.9898,78.233)))*43758.5453);
 float low=1.-smoothstep(.4,1.3,vGlW.y);
 diffuseColor.a=clamp(opacity+fr*mix(.6,.3,uIntNight)+.05*dirt*(.4+low),0.,.85);
 outgoingLight+=vec3(.5,.52,.5)*(.025*dirt+.04*low)*mix(1.,.3,uIntNight);}
#include <opaque_fragment>`);
 };
 m.customProgramCacheKey=()=>'look-interiors-glass-v1';
 return m;
}
