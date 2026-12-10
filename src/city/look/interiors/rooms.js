import {K} from './builder.js';
import {LIGHT_STEP,LIGHT_ROW0} from './material.js';
import {FURN} from './furniture-data.js';
// Regelwerk für Laden-Innenräume. Ein Raum je Laden: Hülle (Boden, Wände, Decke, Sturz über dem Glas),
// Eingangstür, Rückwand mit Tür zum Hinterraum (offen, dahinter ein kleiner Lagerraum), Leuchten im Raster,
// dazu die Einrichtung je Ladentyp. Maße in Metern × 0,85 (Stadtmaßstab). Angenähert, keine vermessenen Grundrisse.
const M=.85,Y0=.40;
const ceilH=c=>c.ch;
const rng=seed=>{let s=Math.floor(seed*2147483646)+1;return()=>(s=s*16807%2147483647)/2147483647};
const PAL={
 retail:{floor:0xb9b4aa,wall:0xd9d4c8,ceil:0xcfcac0,accent:0x3c5a70,goods:[0xc8452f,0x2f5f9a,0xe0b33a,0x3f8a55,0xeeeeea,0x7a4a8c,0xd87a2a]},
 food:{floor:0x7a5a44,wall:0xcdb79a,ceil:0x6b5d50,accent:0xa8321e,goods:[0xd9a441,0xb8432a,0x6d8a3a,0xe8d9b0]},
 bakery:{floor:0xa88a68,wall:0xe6d8bf,ceil:0xd8ccb8,accent:0x2f5b45,goods:[0xc98d45,0xa0622b,0xe7c48a,0xd9b06a,0xf1e3c8,0x8a4a2a,0xe3a0a8]},
 salon:{floor:0xe4e0dc,wall:0xeee4e4,ceil:0xe8e4e2,accent:0xb0607a,goods:[0xd23a5a,0xe86d8a,0xa31f3c,0xf3b9c8,0x8a2a6a,0xe8c0a0,0x5a2a8a,0xf0f0f0,0xc0392b]},
 barber:{floor:0x1e1e1f,wall:0x8a8078,ceil:0x5a5550,accent:0x7a1f1f,goods:[0x2a5a8a,0x9a7a3a,0x3a6a3a,0xc0c0c0]},
};
export const FLOOR_KIND={barber:9};

export function furnishRoom(B,room,G){
 const {L,R,f,D,Dm,ceil,type,seed,door,backDoorU,paneTop}=room,W=R-L,P=PAL[type]||PAL.retail,r=rng(seed);
 B.ctx.front=f;B.ctx.ceil=ceil;
 const X=u=>L+u,Z=v=>f+v,H=y=>Y0+y;
 const bx=(u0,y0,v0,u1,y1,v1,c,k=K.MATT,g=0,skip='')=>B.box(X(u0),H(y0),Z(v0),X(u1),H(y1),Z(v1),c,k,g,skip);
 const zb=.035; // Raum beginnt 3,5 cm hinter der Glasebene
 // Hülle
 bx(0,-.06,zb,W,0,D,P.floor,FLOOR_KIND[type]??K.FLOOR,0,'nynz');
 bx(0,ceil-Y0,zb,W,ceil-Y0+.08,D,P.ceil,K.CEIL,0,'pynz');
 bx(-.10,0,zb,0,ceil-Y0,D,P.wall,K.WALL,0,'nxnz');
 bx(W,0,zb,W+.10,ceil-Y0,D,P.wall,K.WALL,0,'pxnz');
 bx(0,paneTop-Y0+.02,zb,W,ceil-Y0,zb+.30,P.wall,K.WALL,0,'nz'); // Sturz über den Scheiben
 // Rückwand mit Türöffnung zum Hinterraum
 const dw=.92*M,dh=2.08*M,du=Math.min(Math.max(backDoorU,.25+dw/2),W-.25-dw/2),bw=Dm;
 bx(0,0,bw,du-dw/2,ceil-Y0,bw+.12,P.wall,K.WALL);bx(du+dw/2,0,bw,W,ceil-Y0,bw+.12,P.wall,K.WALL);bx(du-dw/2,dh,bw,du+dw/2,ceil-Y0,bw+.12,P.wall,K.WALL);
 const trim=type==='barber'?0x1a1a1a:0x8a7d6c;
 bx(du-dw/2-.05,0,bw-.02,du-dw/2,dh+.05,bw+.14,trim);bx(du+dw/2,0,bw-.02,du+dw/2+.05,dh+.05,bw+.14,trim);bx(du-dw/2-.05,dh,bw-.02,du+dw/2+.05,dh+.05,bw+.14,trim);
 // Notausgang-Schild über der Tür
 bx(du-.16,dh+.12,bw-.03,du+.16,dh+.27,bw,0x2a8a3a,K.MATT,1.2);
 const back=D-bw-.12;
 if(back>.8){ // offene Tür (ca. 70° in den Hinterraum geschwenkt) und Lagerraum
  const a=-1.2,hx=du+dw/2-.03,len=dw-.04;
  B.rbox(X(hx-Math.cos(a)*len/2),H(0),Z(bw+.12+Math.sin(-a)*len/2),len,dh-.02,.045,a,0x6f6a62);
  B.rbox(X(hx-Math.cos(a)*len*.85),H(.88*M),Z(bw+.12+Math.sin(-a)*len*.85)-.04,.12,.03,.03,a,0xb8b8b4,K.METAL);
  const sv=bw+.12;
  for(const u0 of [.1,W-.55]){if(Math.abs(u0+.22-du)<dw/2+.3)continue;for(let k=0;k<4;k++){bx(u0,.25+k*.45,sv+.15,u0+.45,.27+k*.45,D-.1,0x8d8f90,K.METAL);for(let j=0;j<3;j++){const v=sv+.25+j*(back-.4)/3;bx(u0+.04,.27+k*.45,v,u0+.40,.27+k*.45+.18+.12*r(),v+.22,[0xb89c74,0xa88c64,0x8e8a80][j%3])}}}
  bx(du-.3,ceil-Y0-.03,sv+back/2-.15,du+.3,ceil-Y0,sv+back/2+.15,0xffffff,K.LAMP,.2);
 }else{ // flache Tür, geschlossen, mit Sichtfenster
  bx(du-dw/2+.02,0,bw-.05,du+dw/2-.02,dh,bw,0x6f6a62);bx(du-.10,1.2*M,bw-.055,du+.10,1.6*M,bw-.05,0x2a3a40,K.MIRROR);bx(du+dw/2-.16,.88*M,bw-.09,du+dw/2-.06,.92*M,bw-.05,0xb8b8b4,K.METAL);
 }
 // Eingangstür: Rahmen, Stoßgriff, Trittblech (Glas gehört zur Glasgeometrie)
 const eu=door-L,ew=.98*M,eh=2.15*M;
 const fr=type==='bakery'?0x4a3a2a:type==='barber'?0x161616:0x5d6266;
 bx(eu-ew/2-.05,0,.005,eu-ew/2,eh,.07,fr,K.METAL);bx(eu+ew/2,0,.005,eu+ew/2+.05,eh,.07,fr,K.METAL);bx(eu-ew/2-.05,eh,.005,eu+ew/2+.05,eh+.06,.07,fr,K.METAL);
 bx(eu-ew/2,0,.02,eu+ew/2,.22*M,.05,fr,K.METAL);bx(eu-ew/2,0,.01,eu+ew/2,.012,.06,0x9a9a96,K.METAL);
 bx(eu-ew/2+.08,1.0*M,-.03,eu+ew/2-.08,1.04*M,.0,0xc8c8c4,K.METAL);
 for(const s of [-1,1])bx(eu+s*(ew/2-.1)-.012,.99*M,-.03,eu+s*(ew/2-.1)+.012,1.05*M,.02,0xc8c8c4,K.METAL);
 // Leuchten an den Rasterpunkten des Lichtmodells
 const lamps=[];
 for(let x=(Math.floor(L/LIGHT_STEP)+.5)*LIGHT_STEP;x<R;x+=LIGHT_STEP){if(x<L+.3||x>R-.3)continue;for(let z=f+LIGHT_ROW0;z<f+bw-.3;z+=LIGHT_STEP)lamps.push([x-L,z-f])}
 const ch=ceil-Y0;
 for(const [u,v] of lamps){
  if((type==='food'||type==='bakery')&&v<Math.max(1.6,bw-1.9)-.7){ // Pendel über dem Sitzbereich
   const drop=type==='bakery'?.62:.5;bx(u-.005,ch-drop,v-.005,u+.005,ch,v+.005,0x222222);
   B.cyl(X(u),H(ch-drop-.14),Z(v),.14,.14,type==='bakery'?0x2f4a3a:0x2a2622,K.MATT,0,10,.05);
   B.cyl(X(u),H(ch-drop-.145),Z(v),.11,.008,0xffffff,K.LAMP,1,10);
  }else if(type==='food'||type==='bakery'||type==='barber'){ // Einbau-Downlight
   B.cyl(X(u),H(ch-.012),Z(v),.085,.008,0xffffff,K.LAMP,1,10);B.cyl(X(u),H(ch-.006),Z(v),.11,.006,0x8a8580,K.METAL,0,10);
  }else if(type==='retail'){ // LED-Lichtband
   bx(u-.48,ch-.05,v-.05,u+.48,ch-.005,v+.05,0xdddddd);bx(u-.46,ch-.055,v-.035,u+.46,ch-.05,v+.035,0xffffff,K.LAMP,1);
  }else{ // Einbau-Panels / Spots
   bx(u-.19,ch-.012,v-.19,u+.19,ch-.004,v+.19,0xffffff,K.LAMP,1);
  }
 }
 const gb=(u0,y0,v0,u1,y1,v1)=>G.box(X(u0),H(y0),Z(v0),X(u1),H(y1),Z(v1),0xffffff);
 const ctx={B,gb,bx,X,Z,H,W,Dm:bw,D,ch,r,P,du,dw,eu,ew,type,seed};
 (FURNISH[type]||FURNISH.retail)(ctx);
 return lamps.length;
}

// Ware: Reihe von Packungen auf einem Brett (u0..u1 entlang x oder v0..v1 entlang z)
function goodsRow(c,u0,u1,v0,v1,y,hmax,alongV){
 const {bx,r,P}=c,len=alongV?v1-v0:u1-u0;let t=.02;
 while(t<len-.05){const w=.05+.11*r(),h=hmax*(.45+.55*r()),col=P.goods[Math.floor(r()*P.goods.length)];if(r()<.12){t+=w;continue}
  const a=t,b=Math.min(len-.02,t+w);if(alongV)bx(u0,y,v0+a,u1,y+h,v0+b,col);else bx(u0+a,y,v0,u0+b,y+h,v1,col);t=b+.008+.02*r()}
}
function shelfWall(c,side,v0,v1,levels,depth=.42*M,height=1.95*M){
 const {bx,W,P}=c,u0=side<0?0:W-depth,u1=side<0?depth:W;
 bx(side<0?0:W-.03,0,v0,side<0?.03:W,height,v1,0x9a9690); // Rückplatte
 for(let v=v0;v<=v1+1e-3;v+=Math.max(.6,(v1-v0)/Math.max(1,Math.round((v1-v0)/.9)))){bx(u0,0,v-.015,u1,height,v+.015,0x6f7174,K.METAL)}
 bx(u0,0,v0,u1,.12,v1,0x56585a);
 for(let k=0;k<levels;k++){const y=.12+k*(height-.2)/levels;bx(u0,y,v0,u1,y+.02,v1,0xb7b9bb,K.METAL);goodsRow(c,u0+.04,u1-.04,v0,v1,y+.02,Math.min(.30,(height-.2)/levels-.05),true)}
}
// Möbel aus Meshy-Netzen (furniture-data.js). Einheitsnetze: Stuhl 0,48×0,95×0,60 (Lehne bei -z), Tisch 0,95×0,45×0,96.
function chair(c,u,v,a){
 const {B,X,Z,H}=c,s=.90*M/.95;
 B.mesh(FURN['bistro-chair'],X(u),H(0),Z(v),s,s,s,a+Math.PI);
}
function table(c,u,v,s,top,base,round){
 const {B,X,Z,H}=c;
 B.mesh(FURN['cafe-table'],X(u),H(0),Z(v),s/.95,.75*M/.45,s/.96,0);
}
const FURNISH={
 boutique(c){ // Bekleidung: Kleiderstangen an den Wänden, Tische mit Stapeln, Umkleide, Theke
  const {bx,B,X,Z,H,W,Dm,r,eu,du,dw}=c,cols=[0x2b3440,0x8a8478,0xd8d2c4,0x5a3a2a,0x384a3a,0xa83a32,0x1e1e22,0xc8b48a,0x6a7a8a];
  for(const side of [-1,1]){const w0=side<0?.0:W-.06,w1=side<0?.06:W,ru=side<0?.32*M:W-.32*M;
   bx(w0,0,.9,w1,ceilH(c),Dm-.2,0xe8e2d8,K.WALL);
   for(const y of [1.65*M,.95*M]){bx(ru-.01,y,1.0,ru+.01,y+.02,Dm-.4,0xb8b4ac,K.METAL);
    for(let v=1.05;v<Dm-.45;v+=.055+.03*r()){if(r()<.1){v+=.15;continue}const col=cols[Math.floor(r()*cols.length)],len=(y>1?.55:.6)*M*(.7+.4*r());B.rbox(X(ru),H(y-len),Z(v),.40*M,len,.03,0,col)}}
   if(Dm>3.2)for(let v=1.6;v<Dm-.8;v+=1.8)bx(side<0?.04:W-.08,1.95*M,v,side<0?.08:W-.04,2.35*M,v+.9,0xf0ece4,K.BOARD,.35);
  }
  for(let i=0;i<(W>4.5?2:1);i++){const u=W*(i+1)/((W>4.5?2:1)+1),v=Math.min(Dm-1.2,1.9+i*.6);
   bx(u-.55,0,v-.4,u+.55,.78*M,v+.4,0x6a5040);bx(u-.6,.78*M,v-.45,u+.6,.82*M,v+.45,0x8a6a50);
   for(let k=0;k<5;k++){const su=u-.45+k*.22,col=cols[Math.floor(r()*cols.length)];for(let j=0;j<2+Math.floor(r()*3);j++)bx(su-.08,.82*M+j*.035,v-.28+((k%2)*.3),su+.08,.82*M+j*.035+.03,v-.06+((k%2)*.3),col)}}
  // Umkleide mit Vorhang hinten neben der Hinterraumtür, Theke vorn
  const cu=du<W/2?Math.min(W-1.0,du+dw/2+.8):Math.max(.2,du-dw/2-1.6);
  if(Dm>2.8){bx(cu,0,Dm-1.0,cu+.06,2.1*M,Dm,0xe8e2d8);bx(cu+.8,0,Dm-1.0,cu+.86,2.1*M,Dm,0xe8e2d8);bx(cu,2.1*M,Dm-1.03,cu+.86,2.14*M,Dm-1.0,0xb8b4ac,K.METAL);
   for(let k=0;k<7;k++)bx(cu+.07+k*.11,.08,Dm-1.02+.03*(k%2),cu+.18+k*.11,2.08*M,Dm-1.0+.03*(k%2),0x6a2a30)}
  const tu=eu<W/2?Math.min(W-.9,eu+1.3):Math.max(.9,eu-1.3);
  bx(tu-.6,0,.8,tu+.6,.95*M,1.25,0xd8d2c4);bx(tu-.62,.95*M,.78,tu+.62,.98*M,1.27,0x2a2a2a);bx(tu+.1,.98*M,1.0,tu+.36,1.22*M,1.03,0x1a2228,K.BOARD,.5);
 },
 retail(c){
  if(c.seed%1>.45)return FURNISH.boutique(c);
  const {bx,W,Dm,r,eu,P}=c;
  shelfWall(c,-1,.9,Dm-.15,5);shelfWall(c,1,.9,Dm-.15,5);
  if(W>3.4){ // Mittelregal (Gondel) mit Kopfregal
   const n=W>6.2?2:1;for(let i=0;i<n;i++){const u=W*(i+1)/(n+1),hw=.45*M,v0=1.9,v1=Math.max(v0+1,Dm-1.1);
    bx(u-.02,0,v0,u+.02,1.45*M,v1,0x9a9690);bx(u-hw,0,v0,u+hw,.12,v1,0x56585a);
    for(let k=0;k<4;k++){const y=.12+k*.29;bx(u-hw,y,v0,u+hw,y+.02,v1,0xb7b9bb,K.METAL);goodsRow(c,u-hw+.03,u-.04,v0,v1,y+.02,.22,true);goodsRow(c,u+.04,u+hw-.03,v0,v1,y+.02,.22,true)}
    bx(u-hw,0,v0-.35,u+hw,1.1*M,v0,P.accent);bx(u-hw-.02,1.1*M,v0-.37,u+hw+.02,1.4*M,v0-.33,0xf4f1e8,K.BOARD,.4)}
  }
  // Kasse: Theke quer neben der Tür
  const cu=eu<W/2?Math.min(W-.9,eu+1.2):Math.max(.9,eu-1.2);
  bx(cu-.65,0,.75,cu+.65,.95*M,1.3,P.accent);bx(cu-.7,.95*M,.72,cu+.7,.99*M,1.34,0xd8d4cc);
  bx(cu-.1,.99*M,1.0,cu+.18,1.1*M,1.25,0x2a2a2c);bx(cu-.08,1.1*M,1.13,cu+.16,1.32*M,1.16,0x1a2228,K.BOARD,.6);
  bx(cu-.6,.99*M,.8,cu-.3,1.25*M,1.0,P.goods[1]);
 },
 food(c){
  const {bx,B,X,Z,H,W,Dm,du,dw,r,P,eu}=c;
  const cv=Math.max(1.6,Dm-1.85),gap0=du-dw/2-.25,gap1=du+dw/2+.25; // Theke quer, Durchgang vor der Hinterraumtür
  const segs=[[.08,gap0],[gap1,W-.08]].filter(s=>s[1]-s[0]>.4);
  for(const [a,b] of segs){bx(a,0,cv,b,1.0*M,cv+.62*M,P.accent);bx(a,.08,cv-.01,b,.95*M,cv,0x3a1a10);bx(a-.02,1.0*M,cv-.03,b+.02,1.05*M,cv+.66*M,0xc9c6c0,K.METAL);
   for(let u=a+.5;u<b-.3;u+=1.6){bx(u-.16,1.05*M,cv+.1,u+.16,1.17*M,cv+.36,0x222426);bx(u-.15,1.17*M,cv+.28,u+.15,1.40*M,cv+.31,0x1a2a30,K.BOARD,.7)}}
  // Küchenzeile an der Rückwand, Haube darüber, Menütafeln
  bx(.1,0,Dm-.62*M,W-.1,.92*M,Dm,0xa6a8aa,K.METAL,0,'pz');
  for(let u=.3;u<W-.6;u+=.9){if(Math.abs(u+.3-du)<dw/2+.15)continue;bx(u,.92*M,Dm-.55*M,u+.6,.96*M,Dm-.05,0x303234,K.METAL)}
  bx(.1,1.9*M,Dm-.8*M,W-.1,2.15*M,Dm,0xb0b2b4,K.METAL);
  const nb=Math.max(2,Math.floor((W-.6)/1.2));for(let i=0;i<nb;i++){const u=.3+(i+.5)*(W-.6)/nb;if(Math.abs(u-du)<dw/2+.5)continue;bx(u-.54,2.21*M,Dm-.07,u+.54,2.89*M,Dm-.01,0x161412);bx(u-.5,2.25*M,Dm-.085,u+.5,2.85*M,Dm-.07,P.goods[i%P.goods.length],K.BOARD,.9)}
  // Getränkekühlschrank an der Seitenwand nahe der Theke
  const side=eu<W/2?1:-1,cu0=side>0?W-.62*M:0,cu1=side>0?W:.62*M;
  bx(cu0,0,cv-1.6,cu1,2.0*M,cv-.4,0x2a2c2e);bx(side>0?cu0-.005:cu1,.1,cv-1.55,side>0?cu0:cu1+.005,1.9*M,cv-.45,0xe8e2d0,K.COOLER);
  // Sitzbank an der anderen Wand und Tische
  const bu0=side>0?0:W-.55*M,bu1=side>0?.55*M:W,tv0=.8,tv1=cv-.9;
  if(tv1-tv0>1){bx(bu0,0,tv0,bu1,.45*M,tv1,0x5a2a22);bx(side>0?0:W-.12,.45*M,tv0,side>0?.12:W,1.0*M,tv1,0x5a2a22);
   for(let v=tv0+.45;v<tv1-.3;v+=1.25){const tu=side>0?.55*M+.38:W-.55*M-.38;table(c,tu,v,.62*M,0xd9cdb8);chair(c,tu+side*.55,v,side>0?Math.PI/2:-Math.PI/2,0x3a2a22)}
   if(W>4.2)for(let v=tv0+.6;v<tv1-.3;v+=1.5){const tu=W/2+side*.4;table(c,tu,v,.62*M,0xd9cdb8,0x2a2a2a,true);chair(c,tu,v-.5,0,0x3a2a22);chair(c,tu,v+.5,Math.PI,0x3a2a22)}}
 },
 bakery(c){
  const {bx,W,Dm,du,dw,r,P,eu}=c;
  const cv=Math.max(1.7,Dm-2.0),a=.15,b=Math.max(a+1,du-dw/2-.35);
  // Vitrine: Holzsockel, beleuchtete Ablagen mit Gebäck (Glas in der Glasgeometrie)
  bx(a,0,cv,b,.85*M,cv+.75*M,0x6a4a30);bx(a,.85*M,cv,b,.88*M,cv+.75*M,0xe9e2d4);
  for(const [y,depth] of [[.88*M,.05],[1.12*M,.15]])for(let u=a+.06;u<b-.12;u+=.13+.06*r()){const col=P.goods[Math.floor(r()*P.goods.length)];c.B.cyl(c.X(u+.05),c.H(y+.01),c.Z(cv+.18+depth+.2*r()),.045+.02*r(),.035+.03*r(),col,K.MATT,.15,8)}
  c.gb(a,.88*M,cv-.01,b,1.40*M,cv,);c.gb(a-.005,.88*M,cv,a,1.40*M,cv+.75*M);c.gb(b,.88*M,cv,b+.005,1.40*M,cv+.75*M);
  bx(a,1.10*M,cv+.05,b,1.12*M,cv+.7*M,0xf0ece2,K.MATT,.25);bx(a,1.36*M,cv+.1,b,1.38*M,cv+.7*M,0xffffff,K.LAMP,.6);
  if(b<W-1.5){bx(du+dw/2+.3,0,cv,W-.15,.95*M,cv+.6*M,0x6a4a30);bx(du+dw/2+.28,.95*M,cv-.02,W-.13,1.0*M,cv+.62*M,0x3a2a1c);bx(W-.8,1.0*M,cv+.1,W-.5,1.25*M,cv+.35,0x222222)}
  // Brotregal an der Rückwand: Holzböden, Körbe, Laibe
  for(const [u0,u1] of [[.12,du-dw/2-.2],[du+dw/2+.2,W-.12]]){if(u1-u0<.5)continue;
   bx(u0,0,Dm-.45*M,u1,2.0*M,Dm-.42*M,0x7a5a3a);
   for(let k=0;k<4;k++){const y=.5*M+k*.38*M;bx(u0,y,Dm-.45*M,u1,y+.025,Dm,0x8a6a48);
    for(let u=u0+.05;u<u1-.2;u+=.17+.05*r()){if(r()<.15)continue;c.B.rbox(c.X(u+.08),c.H(y+.025),c.Z(Dm-.2*M),.15+.05*r(),.07+.04*r(),.25*M,.2*(r()-.5),P.goods[Math.floor(r()*3)])}}}
  // Kuchenregal an einer Seitenwand, zwei Bistrotische am Fenster
  const side=eu<W/2?1:-1;shelfWall(c,side,.9,cv-.3,4,.38*M,1.7*M);
  for(let i=0;i<(W>4?2:1);i++){const tu=side>0?.7+i*1.3:W-.7-i*1.3,tv=1.1;table(c,tu,tv,.6*M,0xe8e2d6,0x1a1a1a,true);chair(c,tu-.45,tv,-Math.PI/2,0x2f4a3a);chair(c,tu+.45,tv,Math.PI/2,0x2f4a3a)}
 },
 salon(c){
  const {bx,B,X,Z,H,W,Dm,r,P,eu}=c;
  const side=eu<W/2?1:-1; // Manikürtische an der türfernen Wand
  const mu=side>0?W-.95*M:.0,mv0=1.3,mv1=Dm-1.6;
  for(let v=mv0;v<mv1;v+=1.25){const t0=side>0?W-1.05*M:.15*M,t1=t0+.9*M;
   bx(t0,.73*M,v,t1,.76*M,v+.5*M,0xf4f2f0);bx(t0,0,v,t0+.04,.73*M,v+.5*M,0xd8d4d0);bx(t1-.04,0,v,t1,.73*M,v+.5*M,0xd8d4d0);
   bx(t0+.08,.76*M,v+.08,t0+.3,.86*M,v+.28,0xd8d0e8,K.MATT,.5); // UV-Lampe
   bx(t0+.4,.76*M,v+.15,t0+.55,.80*M,v+.3,0xffffff);
   for(let i=0;i<5;i++)B.cyl(X(t0+.62+i*.04),H(.76*M),Z(v+.1),.012,.06,P.goods[i%P.goods.length],K.MATT,0,6);
   chair(c,(t0+t1)/2-side*.62,v+.22,side>0?Math.PI/2:-Math.PI/2,0xd8c8c0,0xaaaaaa);B.cyl(X((t0+t1)/2+side*.55),H(0),Z(v+.22),.17,.5*M,0x3a3a3a,K.MATT,0,10);
  }
  // Lackregal mit vielen Fläschchen an der anderen Wand, darüber Spiegel
  const ru0=side>0?0:W-.16,ru1=side>0?.16:W;
  bx(ru0,.9*M,1.1,ru1,2.1*M,Dm-1.7,0xf2eeee);
  for(let k=0;k<9;k++){const y=.95*M+k*.12*M;bx(side>0?.16:W-.2,y,1.15,side>0?.2:W-.16,y+.01,Dm-1.75,0xffffff);
   for(let v=1.17;v<Dm-1.8;v+=.045)if(r()<.88)bx(side>0?.165:W-.195,y+.01,v,side>0?.195:W-.165,y+.07,v+.03,P.goods[Math.floor(r()*P.goods.length)])}
  bx(side>0?.0:W-.03,2.25*M,1.1,side>0?.03:W,2.9*M,Dm-1.7,0xc8ccd0,K.MIRROR);
  // Empfang vorn, Orchidee
  const eu2=side>0?Math.min(W-.8,eu+1.1):Math.max(.8,eu-1.1);bx(eu2-.55,0,.85,eu2+.55,1.05*M,1.3,0xf4f2f0);bx(eu2-.58,1.05*M,.82,eu2+.58,1.09*M,1.33,P.accent);
  B.cyl(X(eu2+.35),H(1.09*M),Z(1.05),.06,.1,0xffffff);for(let i=0;i<4;i++)B.cyl(X(eu2+.33+.03*i),H(1.2*M+.07*i),Z(1.05),.035,.03,0xe8a0c8,K.MATT,.1,6);
  // Pediküre-Podest an der Rückwand
  if(Dm>3.2){const pv=Dm-1.3;bx(.2,0,pv,W-.2,.35*M,Dm-.05,0xd8d0c8);
   for(let u=.7;u<W-.5;u+=1.1){bx(u-.3,.35*M,pv+.35,u+.3,.75*M,pv+.95,0x5a3a4a);bx(u-.3,.75*M,pv+.85,u+.3,1.35*M,pv+1.0,0x5a3a4a);for(const s of [-1,1])bx(u+s*.3-.05*(s>0?0:1),.75*M,pv+.35,u+s*.3+.05*(s>0?1:0),.95*M,pv+.95,0x4a2a3a);bx(u-.22,0,pv-.25,u+.22,.3*M,pv+.15,0xe8e8ec,K.METAL)}}
 },
 barber(c){
  const {bx,B,X,Z,H,W,Dm,r,P,eu}=c;
  const side=eu<W/2?1:-1,wall=side>0?W:0,inn=side>0?-1:1; // Plätze an der türfernen Wand
  const n=Math.max(1,Math.floor((Dm-1.6)/1.25));
  for(let i=0;i<n;i++){const v=1.2+i*1.25+.6;
   const m0=side>0?W-.04:0,m1=side>0?W:.04;bx(m0,1.0*M,v-.45,m1,2.2*M,v+.45,0xb0b8bc,K.MIRROR);
   bx(side>0?W-.08:0,1.0*M-.04,v-.5,side>0?W:.08,2.25*M,v-.45,0x1a1a1a);bx(side>0?W-.08:0,1.0*M-.04,v+.45,side>0?W:.08,2.25*M,v+.5,0x1a1a1a);
   const s0=side>0?W-.42*M:0,s1=side>0?W:.42*M;bx(s0,.82*M,v-.55,s1,.86*M,v+.55,0x2a2622);bx(s0,0,v-.55,s1,.82*M,v+.55,0x3a3430);
   for(let k=0;k<4;k++)B.cyl(X(wall+inn*(.12+.05*(k%2))),H(.86*M),Z(v-.35+k*.18),.025,.12+.06*r(),P.goods[k%P.goods.length],K.MATT,0,6);
   // Barbierstuhl, Blick zum Spiegel
   const cu=wall+inn*1.05,a=side>0?-Math.PI/2:Math.PI/2;
   B.cyl(X(cu),H(0),Z(v),.24,.06,0xbcbcbc,K.METAL,0,12);B.cyl(X(cu),H(.06),Z(v),.06,.32,0xc8c8c8,K.METAL,0,8);
   B.rbox(X(cu),H(.40),Z(v),.52*M,.12,.55*M,a,0x6b1a1a);B.rbox(X(cu-inn*.25),H(.48),Z(v),.12,.62*M,.52*M,a,0x6b1a1a);B.rbox(X(cu-inn*.25),H(.48+.62*M),Z(v),.08,.18,.26,a,0x1a1a1a);
   for(const s of [-1,1])B.rbox(X(cu),H(.58),Z(v+s*.24*M),.45*M,.05,.07,a,0xc8c8c8,K.METAL);
   B.rbox(X(cu+inn*.42),H(.12),Z(v),.22,.03,.36,a,0xc8c8c8,K.METAL);
  }
  // Wartebank und Garderobe an der Türwand-Seite
  const bu0=side>0?0:W-.5*M,bu1=side>0?.5*M:W;bx(bu0,0,1.1,bu1,.44*M,Dm-1.6,0x3a2a1e);bx(side>0?0:W-.1,.44*M,1.1,side>0?.1:W,.95*M,Dm-1.6,0x2a1a12);
  for(let v=1.4;v<Dm-1.7;v+=.45)bx(side>0?.0:W-.12,1.7*M,v,side>0?.12:W,1.74*M,v+.03,0xc8c8c8,K.METAL);
  bx(side>0?.0:W-.02,1.15*M,1.6,side>0?.02:W,1.9*M,2.6,0xe8e0c8,K.BOARD,.3);
  // Waschbecken-Platz an der Rückwand
  if(Dm>3)bx(W/2-.5,0,Dm-.5*M,W/2+.5,.9*M,Dm,0x2a2a2a),bx(W/2-.3,.9*M,Dm-.42*M,W/2+.3,.98*M,Dm-.1,0xe8e8e8,K.METAL);
 },
};
