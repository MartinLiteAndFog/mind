// GLSL für das Bodenpaket. Alles in Weltkoordinaten (Einheiten; 1 m = 0,85 Einheiten).
// Detail wird über die Weltgrösse eines Pixels (fwidth) gefiltert: Linien und Punkte box-gefiltert,
// Relief und Kleinteiliges mit der Entfernung ausgeblendet. Keine zusätzlichen Draw Calls.

export const vertexPars=`
varying vec3 vGroundW;
varying vec3 vGroundN;
varying vec2 vGroundUv;
`;
export const vertexMain=`
 vGroundW=(modelMatrix*vec4(transformed,1.)).xyz;
 vGroundN=normalize(mat3(modelMatrix)*normal);
 vGroundUv=uv;
`;

export const fragmentPars=`
uniform sampler2D tGroundNoise;
uniform vec4 uGroundStreet;
uniform float uGroundNight;
uniform float uGroundLabel;
varying vec3 vGroundW;
varying vec3 vGroundN;
varying vec2 vGroundUv;
float gH1(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
vec2 gH2(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.xx+p3.yz)*p3.zy);}
vec4 gN(vec2 p){return texture2D(tGroundNoise,p);}
// 1D-Boxfilter einer Linie der Breite w im Abstand d (Weltmass), Pixelgrösse px
float gLine(float d,float w,float px){float h=.5*w;return clamp(min(d+.5*px,h)-max(d-.5*px,-h),0.,px)/px;}
float gDisc(float d,float r,float px){return clamp((r-d)/px+.5,0.,1.);}
float gFade(float s,float px){return 1.-smoothstep(s*.25,s*.7,px);}
float gLum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
// Fahrspuren der modellierten Strassen: 23rd St entlang x bei z=bz (je Richtung Fahr- und Busspur),
// Madison Ave entlang z bei x=bx (Spuren à 2,8 Einheiten). tr = Radspur, lc = Spurmitte.
void gLanes(vec2 p,out float tr,out float lc){
 vec4 S=uGroundStreet;tr=0.;lc=0.;float dz=p.y-S.y,dx=p.x-S.x;
 if(abs(p.x)<145.&&abs(dz)<S.z){float a=abs(dz),d1=abs(a-3.345),d2=abs(a-7.36);float bus=step(d2,d1);float dl=min(d1,d2),off=mix(.68,.9,bus);
  tr=1.-smoothstep(.1,.42,abs(dl-off));lc=1.-smoothstep(.12,.5,dl);}
 if(abs(dx)<S.w&&p.y<S.y-2.&&p.y>-146.){float dl=abs(fract(dx/2.8+.5)-.5)*2.8;
  tr=max(tr,1.-smoothstep(.1,.42,abs(dl-.68)));lc=max(lc,1.-smoothstep(.12,.5,dl));}
}
// Abstand zur Bordsteinkante auf der Fahrbahnseite (Rinnstein); 99 = unbekannt
float gGutter(vec2 p){vec4 S=uGroundStreet;float g=99.;float dz=p.y-S.y,dx=p.x-S.x;
 if(abs(p.x)<145.&&abs(dz)<S.z+.01&&(dz>0.||abs(dx)>S.w))g=S.z-abs(dz);
 if(abs(dx)<S.w+.01&&p.y<S.y-S.z&&p.y>-146.)g=min(g,S.w-abs(dx));
 return max(g,0.);}
// Abstand zur Bordsteinkante auf der Gehwegseite; 99 = unbekannt
float gCurbSide(vec2 p){vec4 S=uGroundStreet;float g=99.;float dz=p.y-S.y,dx=p.x-S.x;
 float a=abs(dz)-S.z-.18;if(abs(p.x)<146.&&a>-.01&&(dz>0.||abs(dx)>S.w+.18))g=max(a,0.);
 float b=abs(dx)-S.w-.18;if(b>-.01&&p.y<S.y-S.z)g=min(g,max(b,0.));
 return g;}
// Schachtdeckel (Con-Ed-Muster, ca. 76 cm) – nur im Shader, gestreut in Weltzellen
void gManhole(vec2 p,float px,inout vec3 alb,inout float rough,inout float metal,inout float hgt){
 const float C=10.3;vec2 id=floor(p/C);vec2 h=gH2(id+91.);if(h.x>.26)return;
 vec2 c=(id+.18+.64*gH2(id+7.))*C;vec2 l=p-c;float d=length(l);const float R=.325;
 if(d>R+.14)return;
 float fd=gFade(.025,px);
 float collar=gDisc(d,R+.11,px)*(1.-gDisc(d,R+.012,px));
 alb*=1.-.22*collar;rough=mix(rough,.86,collar);
 float cov=gDisc(d,R,px);
 float gap=gLine(abs(d-R-.005),.011,px);
 float a=h.y*6.2832;mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));vec2 u=m*l*10.;
 vec2 g=abs(fract(u)-.5);float raised=smoothstep(.31,.24,max(g.x,g.y));
 float rim=smoothstep(R-.055,R-.04,d);float hub=1.-smoothstep(.06,.075,d);
 float pr=mix(max(raised,max(rim,hub)),.62,1.-fd);
 vec4 n=gN(p*.9+.37);
 vec3 iron=mix(vec3(.035,.033,.031),vec3(.15,.14,.128),pr*(.75+.5*n.b));
 iron=mix(iron,vec3(.17,.085,.04),smoothstep(.55,.85,n.g)*(1.-pr)*.85);
 alb=mix(alb,iron,cov);alb*=1.-.85*gap;
 rough=mix(rough,mix(.8,.36,pr),cov);metal=mix(metal,.5*pr,cov);
 hgt+=cov*fd*(.0045*raised+.003*rim)-gap*.007*fd;
}
`;

// Wird nach <color_fragment> eingesetzt. Setzt gRough/gMetal/gHgt/gGrad für die späteren Stufen.
export const fragmentColor=`
 vec3 gW=vGroundW;vec2 gP=gW.xz;float gPx=max(length(fwidth(gP)),1e-4);
 float gUp=step(.5,vGroundN.y);
 float gRough=-1.,gMetal=0.,gHgt=0.;vec2 gGrad=vec2(0.);
 vec4 S=uGroundStreet;
#if defined(GROUND_WALK)||defined(GROUND_WALKCITY)||defined(GROUND_PLAZA)
 {
 vec2 P=gP;vec3 alb;float rough,metal=0.,hgt=0.;
 float dC=99.;
 #ifdef GROUND_WALK
  dC=gCurbSide(P);
 #endif
 vec4 nL=gN(P*.041+vec2(.31,.67)),nM=gN(P*.17+vec2(.53,.11)),nF=gN(P*.83);
 float fJ=gFade(.05,gPx),fF=gFade(.015,gPx);
 float age=.5,stainK=1.;
 alb=vec3(.285,.277,.258);
 #ifndef GROUND_PLAZA
  // Betonplatten ~1,55 m (NYC-Raster), Fugen an der Bordsteinlinie der 23rd St / Madison ausgerichtet
  const float SL=1.3164;
  float madison=step(abs(P.x-S.x)-S.w,abs(P.y-S.y)-S.z);
  vec2 q=(P-S.xy-vec2(S.w+.18,S.z+.18))/SL;
  vec2 id=floor(q),f=fract(q)-.5;
  vec2 hs=gH2(id+17.);float hb=gH1(id+3.1),hc=gH1(id+41.7);
  float fS=gFade(SL*.6,gPx);
  age=hs.x;
  float isNew=step(age,.09),isOld=step(.88,age);
  float tone=1.+(hb-.5)*.2*fS;
  tone*=mix(1.,1.12,isNew*fS)*mix(1.,.86,isOld*fS);
  alb*=tone;
  alb*=mix(vec3(1.),vec3(1.035,1.,.95),(hc-.5)*fS);
  stainK=1.-.7*isNew;
  // Besenstrich quer zur Gehrichtung
  vec2 bq=mix(P,P.yx,madison);
  float br=gN(vec2(bq.x*5.3,bq.y*.29)+hs).g;
  alb*=1.+(br-.5)*.08*fF;hgt+=(br-.5)*.0011*fF;
  // Fugen: eingeschnitten, schmutzgefüllt, gefaste Kanten
  vec2 dj=(.5-abs(f))*SL;float dJ=min(dj.x,dj.y);
  float jl=gLine(dJ,.017,gPx);
  alb*=1.-.6*jl;
  alb*=1.-.13*(1.-smoothstep(0.,.07,dJ))*fJ*(.4+nM.r);
  hgt-=.005*pow(max(1.-dJ/.032,0.),2.)*fJ;
  // Plattenneigung (Wurzeln, Frost): pro Platte leicht gekippt
  gGrad+=(gH2(id+63.)-.5)*.034*fS;
  // Risse in einzelnen Platten, Eckabbrüche
  if(hc<.2){float ang=hb*3.1416;vec2 nn=vec2(cos(ang),sin(ang));float o=(hs.y-.5)*.55*SL;
   float dd=abs(dot(f*SL,nn)-o+(nF.r-.5)*.1);float ck=gLine(dd,.0075,gPx)*step(max(abs(f.x),abs(f.y)),.49);
   alb*=1.-.62*ck;hgt-=.0025*ck*fF;}
  if(hb>.84){vec2 cr=sign(f)*.5-f;float cd=(abs(cr.x)+abs(cr.y))*SL;float chip=gDisc(cd,.07+.05*hc+(nF.g-.5)*.03,gPx)*fJ;
   alb=mix(alb,alb*.5,chip);hgt-=.0015*chip;}
 #endif
 // Flecken: grosse Schmutzwolken, dunkle Wasserränder
 float stain=smoothstep(.56,.86,nL.r*.62+nM.g*.38);
 alb*=1.-.22*stain*stainK;
 float water=smoothstep(.83,.9,nM.b)*(1.-smoothstep(.9,.97,nM.b));
 alb*=1.-.12*water*stainK;
 // Zuschlag / Korn
 alb*=.92+.16*nF.b;
 alb*=.96+.08*gN(P*3.7+.5).a*fF;
 // Kaugummiflecken: dunkle flache Punkte, gefiltert zum Mittelwert in der Ferne
 {float dens=.55*stainK;
 #ifdef GROUND_WALK
  dens*=.55+.9*(1.-smoothstep(.8,3.5,dC));
 #endif
  const float GC=.19;vec2 gi=floor(P/GC);vec2 gh=gH2(gi+5.3);float r=.0045+.011*gh.y*gh.y;
  vec2 gc=(gi+.22+.56*gH2(gi+2.9))*GC;vec2 gl=P-gc;float ga=gh.x*6.2832;gl=mat2(cos(ga),-sin(ga),sin(ga),cos(ga))*gl*vec2(1.,1.25+.5*gh.y);
  float dg=length(gl)*(1.+(gN(P*6.9+gh).a-.5)*.9);
  float on=step(gH1(gi+8.8),dens);
  float cov=mix(dens*.00014/(GC*GC),on*gDisc(dg,r,gPx),gFade(r*2.,gPx));
  float gk=gH1(gi+1.7);
  alb=mix(alb,mix(vec3(.07,.068,.066),vec3(.2,.195,.185),gk),cov*mix(.95,.55,gk));
 }
 #ifdef GROUND_WALK
  // Schmutzband am Bordstein, Ablagerung zur Fassade hin
  float nearC=1.-smoothstep(0.,.55,dC);
  alb*=1.-.17*nearC*(.6+.4*nM.a);
  alb*=1.-.13*smoothstep(3.,4.8,dC)*(.5+.5*nM.b);
 #endif
 rough=.9-.07*stain+.05*(nF.g-.5);
 diffuseColor.rgb=alb;gRough=rough;gMetal=metal;gHgt=hgt;
 }
#endif

#ifdef GROUND_CURB
 {
 vec2 P=gP;vec4 nF=gN(P*.83),nM=gN(P*.17),nG=gN(P*3.7+.21);
 vec3 alb=vec3(.205,.205,.2)*(.88+.24*nM.r);
 float sp=nG.b;float fG=gFade(.012,gPx);
 alb*=mix(1.,.8+.4*sp,fG);
 alb=mix(alb,vec3(.06),smoothstep(.8,.87,sp)*fG*.7);
 alb=mix(alb,vec3(.4,.39,.37),smoothstep(.9,.96,nG.g)*fG*.5);
 float steel=1.-smoothstep(13.,16.,abs(P.x-S.x));
 float e=min(abs(abs(P.y-S.y)-S.z),abs(abs(P.x-S.x)-S.w));
 float hgt=0.,rough=.84;
 if(gUp>.5){
  float chip=(1.-smoothstep(0.,.035,e+(nF.r-.5)*.04))*gFade(.02,gPx)*(1.-steel);
  alb*=1.-.35*chip;hgt-=.004*chip;
  alb*=1.-.18*(1.-smoothstep(0.,.07,e));
  steel*=1.-smoothstep(.009,.016,e);
  alb*=1.-.1*smoothstep(.6,.85,nM.g);
 }else{
  float y=clamp((gW.y-.345)/.072,0.,1.);
  alb*=.5+.5*smoothstep(0.,.85,y);
  alb*=1.-.3*smoothstep(.62,.82,nM.g)*(1.-y);
  steel*=smoothstep(.72,.8,y);
 }
 vec3 st=mix(vec3(.075,.068,.06),vec3(.20,.10,.045),smoothstep(.5,.9,nF.g)*.7);
 st=mix(st,vec3(.32,.31,.30),smoothstep(.7,.95,nM.b)*.6);
 alb=mix(alb,st,steel);rough=mix(rough,.42,steel);
 diffuseColor.rgb=alb;gRough=rough;gMetal=.65*steel;gHgt=hgt;
 }
#endif

#ifdef GROUND_DRAIN
 {
 vec4 nF=gN(gP*.9+.4),nM=gN(gP*.2);
 vec3 alb=diffuseColor.rgb*vec3(.55,.52,.5)*(.8+.4*nF.r);
 alb=mix(alb,vec3(.16,.08,.035),smoothstep(.6,.85,nF.g)*.7);
 alb*=1.-.3*smoothstep(.5,.8,nM.b);
 diffuseColor.rgb=alb;gRough=.55+.3*nF.b;gMetal=.35;
 }
#endif

#if defined(GROUND_ASPHALT)||defined(GROUND_BUS)
 {
 vec2 P=gP;vec4 nL=gN(P*.037+vec2(.71,.23)),nM=gN(P*.16+vec2(.4,.9)),nF=gN(P*.9);
 float tr,lc;gLanes(P,tr,lc);
 float gut=gGutter(P);
 vec3 alb=diffuseColor.rgb;float rough=roughness,metal=0.,hgt=0.;
 #ifdef USE_MAP
  // zweite, gedrehte Lesung der Fototextur gegen erkennbare Wiederholung
  vec4 t2=texture2D(map,mat2(.8,-.6,.6,.8)*vMapUv*.731+vec2(.37,.11));
  float bl=smoothstep(.3,.7,nL.g);
  alb*=mix(vec3(1.),clamp(t2.rgb/max(sampledDiffuseColor.rgb,vec3(.03)),.5,2.),bl);
 #endif
 vec3 asph=alb;
 #ifdef GROUND_BUS
  // rote Busspur: eingefärbte Beschichtung, in Radspuren und an der Spurkante abgerieben
  vec3 base=alb/max(diffuse,vec3(.02));
  asph=base*vec3(.29,.295,.30);
  float streak=gN(vec2(P.x*.043,P.y*.55)+.19).r;
  float wear=smoothstep(.6,.86,tr*.5+streak*.45+nF.b*.2+nM.r*.15-.08);
  float edgeD=abs(abs(P.y-S.y)-5.84);
  wear=max(wear,(1.-smoothstep(0.,.14,edgeD+(nF.r-.5)*.2))*smoothstep(.55,.7,nF.g));
  float seg=mix(.3,.7,gH1(vec2(floor(P.x/6.3),floor(P.y/20.))+.5));
  vec3 red=vec3(gLum(base))*vec3(.62,.15,.11)*1.25*mix(.82,1.1,seg);
  red=mix(red,vec3(gLum(red))*vec3(1.5,1.05,.95),.28*nL.b);
  red*=.94+.12*nF.a;
  alb=mix(red,asph,wear*.92);
  rough=mix(.8,.92,wear);
 #endif
 // Zuschlagkorn
 alb*=.92+.16*gN(P*3.1+.7).b;
 // Radspuren: Gummiabrieb und polierter Zuschlag (Glanz)
 alb*=1.-.1*tr;rough=mix(rough,.68,tr*(.55+.45*nM.b));
 // Ölflecken in Spurmitte, mehr vor der Kreuzung und an Haltestellen
 float appr=1.-smoothstep(9.,26.,abs(P.x-S.x));
 float oil=lc*smoothstep(.74-.08*appr,.9-.08*appr,nM.r*.55+nF.g*.45);
 #ifdef GROUND_BUS
 oil*=.4;
#endif
 alb=mix(alb,alb*.5+vec3(.003,.003,.005),oil*.75);rough=mix(rough,.5,oil*.75);
 // Aufbrüche (Leitungsgräben) mit Teerfuge
 {vec2 C=vec2(8.7,5.9);vec2 id=floor(P/C);vec2 h=gH2(id+13.);
  if(h.x<.2){vec2 hs=vec2(.6,.45)+vec2(1.0,.7)*gH2(id+4.4);vec2 c=(id+.5)*C+(gH2(id+9.)-.5)*(C-2.*hs-.4);
   vec2 l=abs(P-c)-hs;float sd=max(l.x,l.y)+(nF.a-.5)*.03;
   float inside=clamp(-sd/gPx+.5,0.,1.);float seam=gLine(abs(sd),.05,gPx);
   alb=mix(alb,asph*.72*(.9+.2*nF.a),inside);rough=mix(rough,.9,inside);
   alb=mix(alb,vec3(.022),seam*.85);rough=mix(rough,.33,seam);hgt+=.002*seam*gFade(.05,gPx);}}
 // Teerfugen (Rissverguss) als mäandernde Linien
 {float n=gN(vec2(P.x*.035,P.y*.12)+vec2(.2,.6)).a;float g=max(length(vec2(dFdx(n),dFdy(n)))/gPx,1e-3);float d=abs(n-.5)/g;
  float on=smoothstep(.74,.84,gN(P*.031+.3).b);
  float ts=on*gLine(d,.03,gPx);alb=mix(alb,vec3(.025),ts*.85);rough=mix(rough,.55,ts);hgt+=.0012*ts*gFade(.035,gPx);}
 // Rinnstein: dunkel, feucht, Sand und Splitt
 float gg=1.-smoothstep(0.,.42,gut+(nM.a-.5)*.16);
 alb*=1.-.38*gg;rough=mix(rough,.74,gg*.7);
 float grit=smoothstep(.74,.8,gN(P*2.3).r)*gg*gFade(.03,gPx);alb=mix(alb,vec3(.16,.155,.145),grit*.5);
 // grosse Tonwerte
 alb*=.9+.2*nL.g;
 gManhole(P,gPx,alb,rough,metal,hgt);
 diffuseColor.rgb=alb;gRough=rough;gMetal=metal;gHgt=hgt;
 }
#endif

#if defined(GROUND_PAINT)||defined(GROUND_LABEL)
 {
 vec2 P=gP;vec4 nM=gN(P*.16+vec2(.9,.3)),nF=gN(P*.9),nG=gN(P*3.3+.6);
 float tr,lc;gLanes(P,tr,lc);
 #ifdef GROUND_LABEL
  vec3 alb=diffuseColor.rgb;
 #else
  vec3 alb=diffuse*.64;
 #endif
 alb*=.86+.14*nM.g;
 alb=mix(alb,alb*vec3(.86,.83,.77),smoothstep(.5,.8,nM.b));
 float worn=clamp(tr*.75+nM.r*.45+nF.g*.25-.2,0.,1.);
 vec2 uvw=fwidth(vGroundUv)/gPx;vec2 ed=min(vGroundUv,1.-vGroundUv)/max(uvw,vec2(1e-4));float eW=min(ed.x,ed.y);
 float chip=(1.-smoothstep(0.,.03,eW-.05*nF.r))*smoothstep(.55,.7,nM.g)*smoothstep(.35,.6,nF.a);
 float through=smoothstep(.6,.68,worn+(nF.b-.5)*.45+(nG.b-.5)*.3);
 through=max(through,chip);
 vec3 asph=vec3(.05,.05,.052)*(.75+.5*nF.b);
 alb*=1.-.15*worn;
 #ifdef GROUND_LABEL
  alb*=uGroundLabel;diffuseColor.a*=1.-.85*through;
 #else
  alb=mix(alb,asph,through*(.82+.18*nG.a));
  gRough=mix(.62,.86,max(worn,through));
 #endif
 diffuseColor.rgb=alb;
 }
#endif
`;

export const fragmentRoughness=`
 if(gRough>=0.)roughnessFactor=gRough;
`;
export const fragmentMetalness=`
 metalnessFactor=max(metalnessFactor,gMetal);
`;
// Nach <normal_fragment_maps>: Plattenneigung analytisch, feines Relief per Höhenableitung (wie Bump-Mapping).
export const fragmentNormal=`
 {
 vec3 tw=(viewMatrix*vec4(-gGrad.x,0.,-gGrad.y,0.)).xyz;normal=normalize(normal+tw*gUp);
 vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1)*faceDirection;
 vec2 dh=vec2(dFdx(gHgt),dFdy(gHgt));vec3 gv=sign(det)*(dh.x*r1+dh.y*r2);normal=normalize(abs(det)*normal-gv);
 }
`;
