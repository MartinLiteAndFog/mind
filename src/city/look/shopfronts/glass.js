import * as THREE from 'three';
// Schaufensterglas: PBR-Spiegelung (Umgebungskarte der Szene + Ersatz-Gegenüber für Straße und Häuserzeile),
// Fresnel, Verschmutzung, und dahinter ein Innenraum per Strahl-Box-Schnitt (Innenraum-Mapping).
// Innenräume sind angenähert und nach Ladentyp gestaltet, keine vermessenen Grundrisse.

const PARS=/* glsl */`
uniform float uSfNight,uSfDay,uSfInt,uSfLod;
varying vec4 vSfRoom; varying vec4 vSfShop; varying vec4 vSfPane; varying vec3 vSfW; varying vec3 vSfN; varying vec2 vSfUv;
float sfH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float sfN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sfH(i),sfH(i+vec2(1,0)),f.x),mix(sfH(i+vec2(0,1)),sfH(i+vec2(1,1)),f.x),f.y);}
// Ware im Regal: Reihen von Packungen/Artikeln mit Lücken; c = Grundfarbe der Ladenpalette
vec3 sfGoods(vec2 q,float seed,vec3 a,vec3 b,float cell){
 vec2 g=vec2(q.x/cell,q.y/.36);vec2 id=floor(g),f=fract(g);
 float r=sfH(id+seed*17.);
 float item=step(.10,f.x)*step(f.x,.90)*step(.08,f.y)*step(f.y,.18+.62*r)*step(.12,r);
 vec3 c=mix(a,b,sfH(id.yx+seed));c*=.55+.6*sfH(id+3.1);
 float board=step(f.y,.07);
 return mix(mix(vec3(.10),c,item),vec3(.55,.53,.5),board);
}
vec3 sfRoom(vec3 ro,vec3 rd,float W,float H,float D,float type,float seed,out vec3 glow){
 glow=vec3(0.);
 float tx=rd.x>0.?(W-ro.x)/rd.x:-ro.x/min(rd.x,-1e-4);
 float ty=rd.y>0.?(H-ro.y)/rd.y:-ro.y/min(rd.y,-1e-4);
 float tz=(D-ro.z)/rd.z;
 float t=min(tx,min(ty,tz));vec3 p=ro+rd*t;
 // Palette je Ladentyp: 0 Einzelhandel, 1 Imbiss/Restaurant, 2 Bäckerei, 3 Nagelstudio, 4 Barbier
 vec3 wallC=vec3(.62,.60,.56),floorC=vec3(.34,.33,.31),lightC=vec3(1.,.93,.82),ga=vec3(.7,.25,.2),gb=vec3(.2,.35,.6);
 if(type>.5&&type<1.5){wallC=vec3(.55,.42,.32);floorC=vec3(.28,.20,.16);lightC=vec3(1.,.88,.72);ga=vec3(.8,.55,.2);gb=vec3(.7,.2,.15);}
 if(type>1.5&&type<2.5){wallC=vec3(.70,.62,.50);floorC=vec3(.42,.30,.20);lightC=vec3(1.,.84,.62);ga=vec3(.72,.45,.18);gb=vec3(.55,.32,.14);}
 if(type>2.5&&type<3.5){wallC=vec3(.80,.74,.74);floorC=vec3(.70,.68,.66);lightC=vec3(.95,.97,1.);ga=vec3(.85,.3,.45);gb=vec3(.9,.75,.8);}
 if(type>3.5){wallC=vec3(.36,.33,.30);floorC=vec3(.20,.20,.21);lightC=vec3(1.,.92,.80);ga=vec3(.3,.3,.32);gb=vec3(.6,.55,.5);}
 wallC*=.85+.3*fract(seed*7.3);
 vec3 col;float face;
 if(t==tz){ // Rückwand
  col=wallC;face=0.;
  if(type>.5&&type<1.5){ // Theke hinten, Menütafeln darüber (beleuchtet)
   float board=step(1.95,p.y)*step(p.y,2.65)*step(.12*W,p.x)*step(p.x,.92*W);
   float panel=step(.03,fract(p.x/1.05))*step(fract(p.x/1.05),.97);
   vec3 menu=mix(vec3(.12,.10,.09),mix(vec3(.95,.85,.6),vec3(.8,.3,.15),step(.6,sfH(vec2(floor(p.x/1.05),seed)))),.55+.45*step(.5,fract(p.y*9.)));
   col=mix(col,menu,board*panel);glow+=menu*board*panel*1.4;
   float back=step(.9,p.y)*step(p.y,1.05);col=mix(col,vec3(.62,.63,.64),step(p.y,1.05)*.85);col=mix(col,vec3(.8,.8,.8),back);
  }else if(type>2.5&&type<3.5){ // Spiegel und Nagellackregal
   float mir=step(.9,p.y)*step(p.y,2.1)*step(.5,fract(p.x/1.4+.25));col=mix(col,vec3(.72,.76,.8),mir);
   float rack=step(1.0,p.y)*step(p.y,2.2)*(1.-step(.5,fract(p.x/1.4+.25)));col=mix(col,sfGoods(p.xy*vec2(1.,1.6),seed,ga,gb,.05),rack);
  }else{ // Regale mit Ware
   float shelf=step(.12,p.y)*step(p.y,2.15)*step(.04,fract(p.x/1.2))*step(fract(p.x/1.2),.96);
   col=mix(col,sfGoods(p.xy,seed,ga,gb,type>1.5&&type<2.5?.24:.16),shelf);
  }
 }else if(t==tx){ // Seitenwand: Regale über die Tiefe
  col=wallC*.9;face=1.;
  if(type<.5){float shelf=step(.12,p.y)*step(p.y,1.75)*step(1.2,p.z)*step(p.z,D-.4)*step(.12,fract(p.z/2.2));col=mix(col,sfGoods(vec2(p.z,p.y),seed+1.,ga,gb,.19),shelf);}
  if(type>.5&&type<3.5){float wain=step(p.y,1.05);col=mix(col,wallC*.55,wain);float pic=step(1.45,p.y)*step(p.y,2.05)*step(.55,fract(p.z/1.9))*step(fract(p.z/1.9),.9);col=mix(col,mix(ga,gb,sfH(vec2(floor(p.z/1.9),seed)))*.8,pic);}
  if(type>3.5){float mir=step(1.0,p.y)*step(p.y,2.0)*step(.35,fract(p.z/1.6));col=mix(col,vec3(.55,.6,.64),mir);}
  float base=step(p.y,.10);col=mix(col,wallC*.45,base);
 }else if(rd.y>0.){ // Decke mit Leuchten
  col=vec3(.62,.61,.58);face=2.;
  vec2 c=vec2(p.x/1.6,p.z/1.5);vec2 f=fract(c)-.5;
  float lamp;
  if(type>1.5&&type<2.5||type>3.5)lamp=1.-smoothstep(.10,.14,length(f*vec2(1.6,1.5)));     // Pendel/Spots
  else lamp=step(abs(f.x),.36)*step(abs(f.y),.06);                                         // LED-Lichtbänder
  col=mix(col,vec3(1.),lamp);glow+=lightC*lamp*3.2;
 }else{ // Boden: Fliesen/Dielen, Glanz unter den Leuchten
  face=3.;
  vec2 tl=p.xz/(type>1.5&&type<2.5?vec2(.18,1.2):vec2(.6));
  float v=sfH(floor(tl)+seed);col=floorC*(.85+.25*v);
  float joint=step(fract(tl.x),.03)+step(fract(tl.y),.03);col*=1.-.35*min(joint,1.);
  vec2 f=fract(vec2(p.x/1.6,p.z/1.5))-.5;col+=lightC*.18*(1.-smoothstep(.0,.45,length(f)));
 }
 // Einbauten: Theke/Vitrine (Tiefe cd), Tische am Fenster
 float cd=type>1.5&&type<2.5?.32*D:.50*D,ch=type>2.5&&type<3.5?.76:1.02;
 float c0=type>1.5&&type<2.5?.16*W:.42*W,c1=type>1.5&&type<2.5?.84*W:.96*W;
 if(type>2.5&&type<3.5){cd=.30*D;c0=.08*W;c1=.92*W;}
 if(type>.5&&type<3.5||type<.5&&fract(seed*3.7)>.5){
  float tc=(cd-ro.z)/rd.z;
  if(tc>0.&&tc<t){vec3 q=ro+rd*tc;if(q.y<ch&&q.x>c0&&q.x<c1){
   t=tc;p=q;face=4.;
   if(type>1.5&&type<2.5){ // Bäckerei-Vitrine: beleuchtete Etagen mit Gebäck
    float tier=step(.12,q.y)*step(q.y,.92);vec3 pastry=sfGoods(vec2(q.x,q.y*.9),seed+2.,vec3(.75,.48,.2),vec3(.55,.3,.12),.11);
    col=mix(vec3(.25,.18,.12),pastry*1.25,tier);glow+=pastry*tier*.5;
   }else if(type>2.5&&type<3.5){col=vec3(.86,.84,.82);float leg=step(.08,fract(q.x/1.3));col*=mix(.4,1.,leg*step(.62,q.y));}
   else{float k=step(q.y,.12);col=mix(type>.5?vec3(.42,.28,.18):vec3(.5,.5,.48),vec3(.08),k);col=mix(col,vec3(.75,.75,.72),step(ch-.06,q.y));}
  }}
  if(rd.y<0.){float tt=(ch-ro.y)/rd.y;if(tt>0.&&tt<t){vec3 q=ro+rd*tt;if(q.z>cd&&q.z<cd+.6&&q.x>c0&&q.x<c1){t=tt;p=q;face=5.;col=vec3(.66,.64,.6);
   float reg=step(.5,fract(q.x/1.7+seed));col=mix(col,vec3(.12),reg*step(cd+.2,q.z)*step(q.z,cd+.42)*step(.85,fract(q.x/.6)));}}}
 }
 if(type>.5&&type<1.5||type>3.5){ // Tische (Imbiss) bzw. Barbierstühle, nur Silhouette
  float tt=rd.y<0.?(.74-ro.y)/rd.y:1e5;
  if(tt>0.&&tt<t){vec3 q=ro+rd*tt;vec2 f=vec2(fract(q.x/1.55),q.z);
   if(q.z>.45&&q.z<1.15&&f.x>.15&&f.x<.62&&q.x<c0-.2){t=tt;p=q;face=6.;col=type>3.5?vec3(.14,.12,.12):vec3(.52,.36,.24);}}
 }
 // Lichtkegel der Downlights an den Wänden (Scallops)
 if(face<1.5){float along=face<.5?p.x:p.z;float sc=exp(-pow((fract(along/1.6)-.5)*4.2,2.))*smoothstep(H-1.9,H-.25,p.y)*(1.-smoothstep(H-.2,H,p.y));col*=1.+.9*sc;col*=mix(.75,1.,smoothstep(H-.6,H-1.6,p.y));}
 // Licht: Deckenfläche, Abfall zur Tiefe, Kantenverschattung
 float e=min(min(p.x,W-p.x),min(p.y,H-p.y));
 float ao=face<3.5?mix(.55,1.,smoothstep(0.,.5,e)):1.;
 float depthFade=mix(1.,.62,clamp(p.z/D,0.,1.));
 float vert=.62+.38*clamp(p.y/H,0.,1.);
 return col*lightC*ao*depthFade*vert;
}
`;

export function createGlassMaterial(){
 const u={uSfNight:{value:0},uSfDay:{value:1},uSfInt:{value:.6},uSfLod:{value:0}};
 const m=new THREE.MeshStandardMaterial({name:'Shopfront · glass with interior',color:0x000000,roughness:.04,metalness:0,envMapIntensity:1});
 m.onBeforeCompile=sh=>{
  Object.assign(sh.uniforms,u);
  sh.vertexShader=sh.vertexShader.replace('#include <common>',`#include <common>
attribute vec4 aSfRoom; attribute vec4 aSfShop; attribute vec4 aSfPane; attribute vec2 aSfUv;
varying vec4 vSfRoom; varying vec4 vSfShop; varying vec4 vSfPane; varying vec3 vSfW; varying vec3 vSfN; varying vec2 vSfUv;`)
  .replace('#include <worldpos_vertex>',`#include <worldpos_vertex>
vSfRoom=aSfRoom;vSfShop=aSfShop;vSfPane=aSfPane;vSfUv=aSfUv;vSfN=normalize(mat3(modelMatrix)*objectNormal);vSfW=(modelMatrix*vec4(transformed,1.)).xyz;`);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+PARS)
  .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 vec2 sfPm=vSfUv*vSfPane.xy;
 float sfEdge=min(min(sfPm.x,vSfPane.x-sfPm.x),min(sfPm.y,vSfPane.y-sfPm.y));
 float sfStreak=sfN(vec2(vSfRoom.x*2.3+vSfShop.y*9.,vSfW.y*.55))*.55+sfN(vec2(vSfRoom.x*13.,vSfW.y*2.7))*.45;
 float sfDirt=clamp(.10+.28*sfStreak*sfStreak+.55*(1.-smoothstep(0.,.42,sfPm.y))*sfStreak+.30*(1.-smoothstep(0.,.07,sfEdge)),0.,1.);
 sfDirt*=.75+.5*fract(vSfShop.y*5.3);
 roughnessFactor=mix(.02,.30,sfDirt*sfDirt);
 diffuseColor.rgb=vec3(.42,.40,.36)*.16*sfDirt;`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 {
  vec3 Vw=normalize(vSfW-cameraPosition);vec3 Nw=normalize(vSfN);vec3 IN=-Nw;vec3 Tw=normalize(cross(vec3(0.,1.,0.),IN));
  vec3 rd=vec3(dot(Vw,Tw),Vw.y,max(dot(Vw,IN),.04));rd=normalize(rd);
  vec3 ro=vec3(vSfRoom.x,vSfW.y-vSfShop.z,vSfRoom.w);
  vec3 glow;vec3 room=sfRoom(ro,rd,vSfRoom.y,vSfShop.w,vSfRoom.z,vSfShop.x,vSfShop.y,glow);
  float cosT=clamp(dot(-Vw,Nw),0.,1.);float F=.04+.96*pow(1.-cosT,5.);
  float open=.82+.36*fract(vSfShop.y*13.7);
  totalEmissiveRadiance+=(room+glow*mix(.35,1.,uSfNight))*uSfInt*open*(1.-mix(.72,.5,uSfNight)*F)*(1.-.55*sfDirt);
 }`)
  .replace('#include <lights_fragment_maps>',`#include <lights_fragment_maps>
 {
  // Gegenüber als Ersatzgeometrie: Gehweg/Fahrbahn unten, Häuserzeile in ~26 m, darüber Himmel aus der Umgebungskarte.
  vec3 Rw=normalize(inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix));
  vec3 Nw=normalize(vSfN);vec3 Tw=normalize(cross(vec3(0.,1.,0.),-Nw));
  float out_=dot(Rw,Nw);vec3 prox=vec3(0.);float m=0.;
  float tg=Rw.y<-.002?(vSfW.y-.40)/(-Rw.y):1e6;
  float tb=out_>.02?26./out_:1e6;
  if(tb<tg){vec3 b=vSfW+Rw*tb;float s=dot(b,Tw);float id=floor(s/17.);float hb=14.+46.*sfH(vec2(id,4.1));
   if(b.y<hb){m=1.;vec3 fc=mix(vec3(.42,.36,.30),vec3(.62,.60,.56),sfH(vec2(id,1.3)));
    vec2 cell=vec2(s/1.7,(b.y-.4)/3.6);vec2 f=fract(cell);float win=step(.18,f.x)*step(f.x,.82)*step(.28,f.y)*step(f.y,.86)*step(1.,cell.y);
    float shop=1.-step(1.,cell.y);
    float lit=step(.62,sfH(floor(cell)+id));
    vec3 day=mix(fc*1.25,vec3(.42,.50,.62),win);day=mix(day,vec3(.22,.20,.18),shop);
    vec3 night=mix(fc*.015,vec3(1.,.70,.42)*.55*lit,win)+shop*vec3(1.,.75,.5)*.35;
    prox=mix(day*(.35+.65*uSfDay),night,uSfNight);}
  }else if(tg<1e5){vec3 g=vSfW+Rw*tg;float d=dot(g-vSfW,Nw);m=1.;
   vec3 walk=vec3(.50,.49,.46)*(.9+.2*sfN(g.xz*.7));vec3 road=vec3(.17,.17,.18);
   vec3 gd=d<3.6?walk:d<3.8?vec3(.55,.55,.53):road;
   float pool=1.-smoothstep(.0,4.5,length(vec2(fract(dot(g,Tw)/18.)-.5,0.)*18.+vec2(0.,d-4.5)));
   prox=mix(gd*(.35+1.5*uSfDay),gd*.03+vec3(1.,.72,.45)*.22*pool,uSfNight);}
  radiance=mix(radiance,prox,m*(1.-uSfLod))*1.6; // Kontrastanhebung der Spiegelung gegenüber dem physikalischen F0 (fotografischer Eindruck)
 }`);
 };
 m.customProgramCacheKey=()=>'look-shopfront-glass-v1';
 return {material:m,uniforms:u};
}
