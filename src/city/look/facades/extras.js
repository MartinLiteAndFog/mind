// Zusatzteile der Fassaden-Cluster: Dachgesims, Attika-Abdeckung, Gurtband, Ladenzone, Feuertreppe.
// Lauf-Teile (Gesims, Gurtband): x = 0…1 über die Wandlänge, y und z in Szeneneinheiten.
// Zell-Teile (Laden, Feuertreppe): x in Achsfeldern, y in Geschossen, z in Szeneneinheiten.
import {makeBuilder,PART,STYLES,MAX_BLOCK} from './geometry.js';
// Profil als Punkte (z, y) von unten nach oben; y relativ zur Oberkante
function run(profile,part){
 const B=makeBuilder();
 for(let i=0;i+1<profile.length;i++){
  const [z0,y0]=profile[i],[z1,y1]=profile[i+1],dz=z1-z0,dy=y1-y0,l=Math.hypot(dz,dy)||1;
  B.quad([0,y0,z0],[1,y0,z0],[1,y1,z1],[0,y1,z1],[0,-dz/l,dy/l],part);
 }
 const [zt,yt]=profile[profile.length-1];
 B.quad([0,yt,0],[1,yt,0],[1,yt,zt],[0,yt,zt],[0,1,0],part);
 // Stirnseiten als Fächer
 for(const x of [0,1])for(let i=0;i+1<profile.length;i++){
  const [z0,y0]=profile[i],[z1,y1]=profile[i+1];
  B.tri([x,yt,0],[x,y0,z0],[x,y1,z1],[x?1:-1,0,0],part);
 }
 return B.finish();
}
export const SHOP_D=.22;
function shop(nb,lod,awning){
 const B=makeBuilder(),d=SHOP_D,zg=.012,zf=.06,F=[0,0,1];
 for(let ci=0;ci<nb;ci++){
  const X0=ci,X1=ci+1,x0=ci+.08,x1=ci+.92,y0=.12,y1=.76,s0=.76,s1=.94,zs=d+.07;
  B.quad([X0,0,d],[x0,0,d],[x0,1,d],[X0,1,d],F,PART.WALL);B.quad([x1,0,d],[X1,0,d],[X1,1,d],[x1,1,d],F,PART.WALL);
  B.quad([x0,s1,d],[x1,s1,d],[x1,1,d],[x0,1,d],F,PART.WALL);
  B.quad([x0,0,d],[x1,0,d],[x1,y0,d],[x0,y0,d],F,PART.STONE);
  // Blende mit Schild über dem Schaufenster
  B.quad([x0,s0,zs],[x1,s0,zs],[x1,s1,zs],[x0,s1,zs],F,PART.SIGN);
  B.quad([x0,s0,d],[x1,s0,d],[x1,s0,zs],[x0,s0,zs],[0,-1,0],PART.SIGN);B.quad([x0,s1,d],[x1,s1,d],[x1,s1,zs],[x0,s1,zs],[0,1,0],PART.SIGN);
  B.quad([x0,y0,0],[x0,y0,d],[x0,y1,d],[x0,y1,0],[1,0,0],PART.REVEAL);B.quad([x1,y0,0],[x1,y0,d],[x1,y1,d],[x1,y1,0],[-1,0,0],PART.REVEAL);
  B.quad([x0,y0,0],[x1,y0,0],[x1,y0,d],[x0,y0,d],[0,1,0],PART.STONE);B.quad([x0,y1,0],[x1,y1,0],[x1,y1,d],[x0,y1,d],[0,-1,0],PART.REVEAL);
  B.quad([x0,y0,zg],[x1,y0,zg],[x1,y1,zg],[x0,y1,zg],F,PART.GLASS);
  if(lod>0)continue;
  // Rahmen, Türpfosten, Kämpfer
  for(const [a,b] of [[x0,x0+.02],[x1-.02,x1],[ci+.36,ci+.375],[ci+.625,ci+.64]])B.box(a,y0,zg,b,y1,zf,PART.FRAME);
  B.box(x0,y1-.022,zg,x1,y1,zf,PART.FRAME);B.box(x0,y0,zg,x1,y0+.018,zf,PART.FRAME);B.box(ci+.375,.585,zg,ci+.625,.6,zf,PART.FRAME);
  if(awning){
   const a0=ci+.06,a1=ci+.94,ya=.75,yb=.60,za=zs,zb=d+1.05,l=Math.hypot(zb-za,(ya-yb)*2.9),n=[0,(zb-za)/l,(ya-yb)*2.9/l];
   B.both([a0,ya,za],[a1,ya,za],[a1,yb,zb],[a0,yb,zb],n,PART.AWNING);
   B.both([a0,yb,zb],[a1,yb,zb],[a1,yb-.05,zb],[a0,yb-.05,zb],F,PART.AWNING);
   for(const x of [a0,a1]){B.tri([x,ya,za],[x,yb,zb],[x,yb,za],[1,0,0],PART.AWNING);B.tri([x,ya,za],[x,yb,zb],[x,yb,za],[-1,0,0],PART.AWNING)}
  }
 }
 B.quad([0,0,0],[0,0,d],[0,1,d],[0,1,0],[-1,0,0],PART.WALL);B.quad([nb,0,0],[nb,0,d],[nb,1,d],[nb,1,0],[1,0,0],PART.WALL);
 B.quad([0,1,0],[nb,1,0],[nb,1,d],[0,1,d],[0,1,0],PART.WALL);
 return B.finish();
}
export const ESCAPE={bays:2,depth:.95};
function escape(lod){
 // Ein Geschossmodul: Podest, Geländer, Treppenlauf zum nächsten Podest. Stabdicken in lokalen Achsen (x≈2,4, y≈2,9, z=1 Einheiten).
 const B=makeBuilder(),P=PART.IRON,W=ESCAPE.depth,py=.05,ry=.39,tx=.012,ty=.01,tz=.028;
 B.box(.08,py-.012,0,1.92,py,W,P);
 // Handlauf vorn und seitlich
 B.box(.08,ry-ty,W-tz,1.92,ry,W,P);B.box(.08,ry-ty,0,.08+tx,ry,W,P);B.box(1.92-tx,ry-ty,0,1.92,ry,W,P);
 // Treppenlauf: zwei Wangen als schräge Flächen
 const sx0=.42,sx1=1.5,sy0=py,sy1=1+py;
 for(const z of [W*.42,W*.86])B.both([sx0,sy0,z],[sx1,sy1,z],[sx1,sy1+.035,z],[sx0,sy0+.035,z],[0,0,1],P);
 if(lod>0)return B.finish();
 B.box(.08,(py+ry)/2-ty*.5,W-tz,1.92,(py+ry)/2+ty*.5,W,P);
 // Geländerstäbe
 for(let i=0;i<=16;i++){const x=.08+i*(1.84-tx)/16;B.box(x,py,W-tz,x+tx*.6,ry-ty,W-tz*.3,P)}
 for(const x of [.08,1.92-tx])for(let i=1;i<=3;i++){const z=W*i/4;B.box(x,py,z,x+tx*.6,ry-ty,z+tz*.7,P)}
 // Konsolen unter dem Podest
 for(const x of [.18,1.0,1.82])B.both([x,py-.012,0],[x,py-.012,W*.9],[x,py-.11,0],[x,py-.11,0],[1,0,0],P);
 // Stufen
 for(let i=1;i<=9;i++){const k=i/10,x=sx0+(sx1-sx0)*k,y=sy0+(sy1-sy0)*k;B.both([x-.035,y,W*.42],[x+.035,y,W*.42],[x+.035,y,W*.86],[x-.035,y,W*.86],[0,1,0],P)}
 return B.finish();
}
export function buildExtras(){
 const m=STYLES[0].d,c=STYLES[1].d,out={
  cornice:run([[m,-.86],[m+.10,-.86],[m+.10,-.70],[m+.20,-.58],[m+.20,-.44],[m+.34,-.30],[m+.46,-.22],[m+.46,-.06],[m+.52,0],[m+.52,.10]],PART.STONE),
  coping:run([[c,-.30],[c+.05,-.30],[c+.05,.06]],PART.FRAME),
  belt:run([[m,-.16],[m+.07,-.16],[m+.10,-.04],[m+.10,0]],PART.STONE),
  escape0:escape(0),escape1:escape(1),
 };
 for(let nb=1;nb<=MAX_BLOCK;nb++)for(let lod=0;lod<2;lod++)for(let aw=0;aw<2;aw++)out[`shop:${nb}:${lod}:${aw}`]=shop(nb,lod,aw);
 return out;
}
