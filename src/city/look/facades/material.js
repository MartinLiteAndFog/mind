// Fassadenmaterial: gleiche Grundfarben wie der flache Kontext-Shader (nahtloser Stufenwechsel),
// dazu Mauerwerk im Nahbereich, Glas mit vorgetäuschtem Raum dahinter (Innenraum-Mapping) und Nachtlicht.
import * as THREE from 'three';
export const facadeNight={value:0};
const pars=`
varying float vFPart;varying vec2 vFUv;varying vec4 vFData;varying vec3 vFT;varying vec3 vFB;varying vec3 vFN;varying vec2 vFCell;
`;
const fragPars=pars+`
uniform float uFacadeNight;
float fHash(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float fNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fHash(i),fHash(i+vec2(1.,0.)),f.x),mix(fHash(i+vec2(0.,1.)),fHash(i+vec2(1.)),f.x),f.y);}
float fRough=.9;float fMetal=0.;vec3 fEmit=vec3(0.);
`;
const fragMain=`
{
 // vFData.y trägt Bautyp (0 oder 4) plus Einblendung 0…1; Einblenden über ein Punktraster statt hartem Wechsel
 float modern=step(2.,vFData.y);float fade=vFData.y-4.*modern;
 if(fade<.995){float dn=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(dn>fade)discard;}
 vec2 fq=vFUv+vFData.zw;vec2 fcell=floor(fq-vec2(0.,1e-4));vec2 fp=fq-fcell;float fs=vFData.x;
 float variation=fHash(fcell+fs*127.);
 vec3 masonry=mix(vec3(.33,.27,.21),vec3(.69,.66,.59),smoothstep(.05,.95,fs));
 vec3 curtain=mix(vec3(.29,.34,.36),vec3(.48,.49,.48),fs);
 vec3 wallCol=mix(masonry,curtain,modern);wallCol*=.91+.14*fHash(vec2(fcell.y,fs*77.));
 vec3 base=mix(diffuseColor.rgb,wallCol,.94);
 int part=int(vFPart+.5);
 // Laibungsschatten, gerechnet statt aus der Schattenkarte (deren Raster ist gröber als die Laibung tief):
 // Sonne im Fassadenraum; Glas und Rahmen liegen hinter der Wandebene, Sturz und Gewände verschatten sie schräg.
 float fShade=0.;
 #if NUM_DIR_LIGHTS>0
 if((part==2||part==3)&&fcell.y>-.5){
  vec3 sl=directionalLights[0].direction;vec3 ss=vec3(dot(sl,normalize(vFT)),dot(sl,normalize(vFB)),dot(sl,normalize(vFN)));
  if(ss.z>.03){
   vec2 om=mix(vec2(.22,.19),vec2(.075,.09),modern);float od=mix(.32,.11,modern)-(part==3?.05:0.);
   vec2 oq=fp+od*ss.xy/ss.z/vFCell;vec2 oe=min(oq-om,1.-om-oq)*vFCell;
   fShade=(1.-smoothstep(-.012,.012,min(oe.x,oe.y)))*(1.-uFacadeNight);
  }
 }
 #endif
 vec2 metric=fq*vFCell;
 float px=max(fwidth(metric.x),fwidth(metric.y));
 if(part==0||part==1){
  vec3 c=base;
  if(modern<.5){
   // Ziegel (dunkle Gebäude) oder Werkstein (helle): Fugen und Steinstreuung, mit der Entfernung ausgeblendet
   float brick=1.-smoothstep(.42,.62,fs);
   vec2 bs=mix(vec2(.62,.31),vec2(.19,.062),brick);
   vec2 bq=metric/bs;bq.x+=.5*mod(floor(bq.y),2.);
   vec2 bc=floor(bq),bf=fract(bq);
   float fade=1.-smoothstep(.25,.9,px/bs.y);
   vec2 jw=vec2(.035,.09)*mix(.6,1.,brick)+px/bs*.5;
   float joint=1.-smoothstep(jw.x,jw.x*1.8,min(bf.x,1.-bf.x))*smoothstep(jw.y,jw.y*1.8,min(bf.y,1.-bf.y));
   float tone=fHash(bc+fs*13.);
   c*=mix(1.,.86+.26*tone,fade*mix(.45,1.,brick));
   c=mix(c,c*mix(.78,1.12,step(.5,fs)),joint*fade*.8);
  }else{
   // Vorhangfassade: Brüstungsband und feine Paneelfugen
   float band=smoothstep(.0,.02,fp.y)*(1.-smoothstep(.07,.09,fp.y));
   c=mix(c,c*.82,band*.6);fRough=.55;fMetal=.35;
  }
  // Schmutzfahnen unter den Fensterbänken und großflächige Verwitterung
  float streak=fNoise(vec2(metric.x*2.3,metric.y*.22+fs*40.));
  float under=smoothstep(.22,.0,fp.y)*smoothstep(.2,.3,fp.x)*smoothstep(.8,.7,fp.x)*(1.-modern);
  c*=1.-.16*under*streak;
  c*=.93+.12*fNoise(metric*.11+fs*9.);
  // Sockelzone im Erdgeschoss: dunklerer Stein, stärker verschmutzt
  float ground=1.-step(.5,fcell.y);
  c=mix(c,mix(vec3(.36,.345,.32),c*.7,.45),ground*(1.-modern)*.8);
  c*=1.-.22*ground*smoothstep(.35,0.,fp.y)*(.5+.5*streak);
  if(part==1){c*=.72;}
  diffuseColor.rgb=c;
 }else if(part==4){
  diffuseColor.rgb=mix(base,vec3(.60,.58,.53),.65)*(.92+.14*fNoise(metric*3.));fRough=.78;
 }else if(part==5){
  diffuseColor.rgb=vec3(.032,.033,.037)*(.8+.5*fNoise(metric*5.));fRough=.58;fMetal=.55;
 }else if(part==6||part==7){
  // Schildblende und Markise: Farbe je Laden, ohne Beschriftung
  float sh=fHash(vec2(floor(fq.x/2.)+fs*53.,7.));
  vec3 sc=sh<.2?vec3(.05,.16,.10):sh<.4?vec3(.30,.05,.05):sh<.6?vec3(.04,.07,.16):sh<.8?vec3(.045,.045,.05):vec3(.55,.52,.46);
  if(part==7){float stripe=step(.5,fract(fq.x*7.))*step(.6,sh);sc=mix(sc,vec3(.62,.60,.55),stripe*.8);sc*=.85+.2*fNoise(metric*2.);fRough=.85;}
  else{vec2 e=min(fp,1.-fp);float inset=smoothstep(.0,.012,e.x-.09)*smoothstep(.0,.012,fp.y-.775)*smoothstep(.0,.012,.925-fp.y);sc=mix(sc*.55,sc,inset);fRough=.45;fEmit=sc*step(.45,sh)*uFacadeNight*.9*inset;}
  diffuseColor.rgb=sc;
 }else if(part==3){
  float painted=step(.3,fHash(vec2(fs*91.,3.)))*(1.-modern);
  diffuseColor.rgb=mix(vec3(.085,.09,.095),vec3(.66,.64,.60),painted);fRough=mix(.38,.6,painted);fMetal=mix(.7,0.,painted);
  diffuseColor.rgb*=1.-.6*fShade;
 }else{
  // Glas: Blick in einen Raum hinter jeder Scheibe
  vec3 V=isOrthographic?vec3(0.,0.,-1.):normalize(-vViewPosition);
  vec3 r=vec3(dot(V,normalize(vFT))/vFCell.x,dot(V,normalize(vFB))/vFCell.y,-dot(V,normalize(vFN))/(vFCell.x*1.6));
  r.z=max(r.z,1e-4);
  vec3 p0=vec3(fp,0.);
  vec3 rs=sign(r)*max(abs(r),vec3(1e-5));
  vec3 tm=(step(vec3(0.),rs)-p0)/rs;
  float t=min(tm.x,min(tm.y,tm.z));
  vec3 hit=p0+rs*t;
  float room=fHash(fcell*1.7+fs*31.);
  vec3 tone=mix(vec3(.78,.70,.58),vec3(.56,.62,.68),step(.55,room));
  tone=mix(tone,vec3(.74,.72,.69),modern*.6);
  vec3 ic;
  if(tm.z<=t+1e-4){
   // Rückwand mit Möbelschatten und Türöffnung
   float shelf=step(hit.y,.18+.34*fHash(vec2(floor(hit.x*3.)+room*17.,fcell.x)));
   float door=step(.72,hit.x)*step(hit.y,.74)*step(.6,fHash(fcell+3.7));
   ic=tone*(.62-.26*shelf-.30*door);
  }else if(tm.y<=t+1e-4){
   if(rs.y>0.){float lamp=smoothstep(.34,.08,length(vec2(hit.x-.5,hit.z-.45)*vec2(1.,1.4)));ic=tone*.80+vec3(1.,.92,.78)*lamp*.9;}
   else ic=tone*mix(vec3(.30,.26,.22),vec3(.42,.42,.44),modern);
  }else ic=tone*.55*(.85+.3*fHash(vec2(room,step(0.,rs.x))));
  ic*=mix(1.,.42,clamp(hit.z,0.,1.));
  // Rollo oder Vorhang, je Fenster unterschiedlich weit geschlossen
  float bh=fHash(fcell*2.3+fs*5.);float blind=step(.55,bh)*step(1.-(bh-.55)*1.6,fp.y)*(1.-modern*.7)*(1.-step(fcell.y,-.5));
  vec3 blindCol=mix(vec3(.72,.69,.62),vec3(.55,.57,.60),step(.8,bh));
  float shop=step(fcell.y,-.5);
  float lit=max(step(.79,variation),shop*step(.22,variation));
  ic=mix(ic,ic*1.25+.05,shop);
  float dayAmb=mix(.30,.48,shop)*(1.-uFacadeNight);
  vec3 interior=ic*(dayAmb+lit*uFacadeNight*mix(vec3(1.55,1.12,.66),vec3(1.7,1.55,1.3),shop)+(1.-lit)*uFacadeNight*.012);
  vec3 blindLight=blindCol*(dayAmb*1.5+lit*uFacadeNight*vec3(1.0,.74,.42)*.8);
  fEmit=mix(interior,blindLight,blind)*mix(1.,mix(1.22,.62,fShade),(1.-uFacadeNight)*step(.5,float(NUM_DIR_LIGHTS)));
  // Himmelsspiegelung: flach gesehene Scheiben (von der Straße nach oben) spiegeln den hellen Himmel, steil gesehene zeigen den Raum
  {vec3 Vr=isOrthographic?vec3(0.,0.,1.):V;vec3 Nn=normalize(vFN);if(dot(Nn,Vr)<0.)Nn=-Nn;
   vec3 vUp=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 R=reflect(-Vr,Nn);float up=dot(R,vUp);
   float fr=.07+.93*pow(1.-clamp(dot(Nn,Vr),0.,1.),4.);
   vec3 sky=mix(vec3(.74,.82,.92),vec3(.22,.40,.78),pow(clamp(up,0.,1.),.5));
   float cl=fNoise(vec2(dot(R,normalize(vFT))*2.2+fs*3.,up*3.1));sky=mix(sky,vec3(.96,.96,.94),smoothstep(.52,.78,cl)*.65);
   vec3 env=mix(vec3(.09,.09,.10),sky,smoothstep(-.08,.18,up));
   float pane=.92+.16*fHash(fcell*3.1+fs*11.); // jede Scheibe steht minimal anders
   fEmit=fEmit*(1.-fr*.7)+env*fr*pane*.6*(1.-uFacadeNight);}
  vec3 glassCol=mix(vec3(.074,.10,.118),vec3(.24,.33,.40),clamp(fp.y*.76+variation*.35,0.,1.));
  diffuseColor.rgb=mix(glassCol*.30,blindCol*.5,blind*.5)*(1.-.75*uFacadeNight);
  fRough=.11;fMetal=0.;
 }
}
`;
export function createFacadeMaterial(clayColor){
 const m=new THREE.MeshStandardMaterial({name:'Look · Fassaden-Cluster',color:clayColor,roughness:.9,metalness:0,envMapIntensity:1});
 m.onBeforeCompile=shader=>{
  shader.uniforms.uFacadeNight=facadeNight;
  shader.vertexShader='attribute float fpart;\n'+pars+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vFPart=fpart;vFUv=uv;
 #ifdef USE_BATCHING_COLOR
 vFData=getBatchingColor(getIndirectIndex(gl_DrawID));
 #else
 vFData=vec4(.5,0.,0.,0.);
 #endif
 #ifdef USE_BATCHING
 mat3 fbm=mat3(batchingMatrix);
 #else
 mat3 fbm=mat3(1.);
 #endif
 vFCell=vec2(length(fbm[0]),length(fbm[1]));
 mat3 fmv=mat3(modelViewMatrix);
 vFT=fmv*(fbm[0]/vFCell.x);vFB=fmv*(fbm[1]/vFCell.y);vFN=fmv*normalize(fbm[2]);`);
  shader.fragmentShader=fragPars+shader.fragmentShader
   .replace('#include <color_fragment>','')
   .replace('#include <map_fragment>','#include <map_fragment>\n'+fragMain)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=fRough;')
   .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n metalnessFactor=fMetal;')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=fEmit;');
 };
 m.customProgramCacheKey=()=>'look-facade-cluster-v6';
 return m;
}
