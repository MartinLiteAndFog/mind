// Fassaden-Cluster: parametrische Fensterblöcke in drei Detailstufen.
// Lokales System: x = Achsfelder, y = Geschosse (je Zelle 1), z = Tiefe in Szeneneinheiten nach außen.
// Die Rückwand (z=0) ist die vorhandene flache Wand; die Blöcke setzen Pfeiler, Laibung, Rahmen und Glas davor.
// Die Instanzbasis ist gespiegelt (t, oben, n), daher wird die Dreiecksreihenfolge hier umgekehrt ausgegeben.
import * as THREE from 'three';
import {buildExtras} from './extras.js';
export const PART={WALL:0,REVEAL:1,GLASS:2,FRAME:3,STONE:4,IRON:5,SIGN:6,AWNING:7};
// wx/wy entsprechen exakt den Fensterrändern des flachen Kontext-Shaders (context-facade.js), damit die Stufen deckungsgleich sind.
export const STYLES=[
 {name:'masonry',wx:.22,wy:.19,d:.32,sill:true,sash:true},
 {name:'curtain',wx:.075,wy:.09,d:.11,sill:false,sash:false},
];
export const MAX_BLOCK=4;
export function makeBuilder(){
 const pos=[],nor=[],uv=[],part=[],idx=[];
 const push=(q,n,p)=>{for(const v of q){pos.push(v[0],v[1],v[2]);nor.push(n[0],n[1],n[2]);uv.push(v[0],v[1]);part.push(p)}};
 const facing=(a,b,c,n)=>{const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
  return (uy*vz-uz*vy)*n[0]+(uz*vx-ux*vz)*n[1]+(ux*vy-uy*vx)*n[2]>=0};
 // Orientierung prüfen, dann für die gespiegelte Instanzbasis umkehren
 const quad=(a,b,c,d,n,p)=>{const q=facing(a,b,c,n)?[a,b,c,d]:[a,d,c,b],k=pos.length/3;push(q,n,p);idx.push(k,k+2,k+1,k,k+3,k+2)};
 const tri=(a,b,c,n,p)=>{const q=facing(a,b,c,n)?[a,b,c]:[a,c,b],k=pos.length/3;push(q,n,p);idx.push(k,k+2,k+1)};
 const both=(a,b,c,d,n,p)=>{quad(a,b,c,d,n,p);quad(a,b,c,d,[-n[0],-n[1],-n[2]],p)};
 // Quader zwischen zwei Ecken, alle sechs Seiten
 const box=(x0,y0,z0,x1,y1,z1,p)=>{
  quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],p);quad([x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[0,0,-1],p);
  quad([x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],[0,1,0],p);quad([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],p);
  quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],p);quad([x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0],[1,0,0],p);
 };
 const finish=()=>{
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setAttribute('fpart',new THREE.Float32BufferAttribute(part,1));
  g.setIndex(idx);g.computeBoundingBox();g.computeBoundingSphere();return g;
 };
 return {quad,tri,both,box,finish};
}
export function buildBlock(style,nb,nf,lod){
 const S=STYLES[style],{quad,box,finish}=makeBuilder();
 const {wx,wy,d}=S,zg=.012,zf=Math.min(.05,d*.45);
 for(let cj=0;cj<nf;cj++)for(let ci=0;ci<nb;ci++){
  const X0=ci,X1=ci+1,Y0=cj,Y1=cj+1,x0=ci+wx,x1=ci+1-wx,y0=cj+wy,y1=cj+1-wy;
  const F=[0,0,1];
  quad([X0,Y0,d],[X1,Y0,d],[X1,y0,d],[X0,y0,d],F,PART.WALL);
  quad([X0,y1,d],[X1,y1,d],[X1,Y1,d],[X0,Y1,d],F,PART.WALL);
  quad([X0,y0,d],[x0,y0,d],[x0,y1,d],[X0,y1,d],F,PART.WALL);
  quad([x1,y0,d],[X1,y0,d],[X1,y1,d],[x1,y1,d],F,PART.WALL);
  quad([x0,y0,0],[x0,y0,d],[x0,y1,d],[x0,y1,0],[1,0,0],PART.REVEAL);
  quad([x1,y0,0],[x1,y0,d],[x1,y1,d],[x1,y1,0],[-1,0,0],PART.REVEAL);
  quad([x0,y0,0],[x1,y0,0],[x1,y0,d],[x0,y0,d],[0,1,0],PART.REVEAL);
  quad([x0,y1,0],[x1,y1,0],[x1,y1,d],[x0,y1,d],[0,-1,0],PART.REVEAL);
  // Schiebefenster nach New Yorker Vorbild: der obere Flügel sitzt eine Rahmenstärke weiter vorn als der untere
  const sashY=cj+.47,zu=S.sash&&lod===0?zg+.028:zg;
  if(S.sash&&lod===0){quad([x0,y0,zg],[x1,y0,zg],[x1,sashY,zg],[x0,sashY,zg],F,PART.GLASS);quad([x0,sashY,zu],[x1,sashY,zu],[x1,y1,zu],[x0,y1,zu],F,PART.GLASS)}
  else quad([x0,y0,zg],[x1,y0,zg],[x1,y1,zg],[x0,y1,zg],F,PART.GLASS);
  if(lod>0)continue;
  const bx=.03,by=.025;
  // Rahmen: Vorderflächen und innere Leibungen
  for(const [a,b,c,e,n] of [
   [x0,y0,x0+bx,y1,[1,0,0]],[x1-bx,y0,x1,y1,[-1,0,0]],
  ]){quad([a,b,zf],[c,b,zf],[c,e,zf],[a,e,zf],F,PART.FRAME);const xi=n[0]>0?c:a;quad([xi,b,zg],[xi,b,zf],[xi,e,zf],[xi,e,zg],n,PART.FRAME)}
  for(const [a,b,c,e,n] of [
   [x0+bx,y0,x1-bx,y0+by,[0,1,0]],[x0+bx,y1-by,x1-bx,y1,[0,-1,0]],
  ]){quad([a,b,zf],[c,b,zf],[c,e,zf],[a,e,zf],F,PART.FRAME);const yi=n[1]>0?e:b;quad([a,yi,zg],[c,yi,zg],[c,yi,zf],[a,yi,zf],n,PART.FRAME)}
  if(!S.sash){
   // Vorhangfassade: Mittelpfosten, Kämpfer über der Brüstungsscheibe und vorstehende Deckleisten auf den Pfosten
   const mx=ci+.5,mw=.012;
   quad([mx-mw,y0+by,zf],[mx+mw,y0+by,zf],[mx+mw,y1-by,zf],[mx-mw,y1-by,zf],F,PART.FRAME);
   quad([mx-mw,y0+by,zg],[mx-mw,y0+by,zf],[mx-mw,y1-by,zf],[mx-mw,y1-by,zg],[-1,0,0],PART.FRAME);
   quad([mx+mw,y0+by,zg],[mx+mw,y0+by,zf],[mx+mw,y1-by,zf],[mx+mw,y1-by,zg],[1,0,0],PART.FRAME);
   const ty=cj+.34,tw=.011;
   quad([x0+bx,ty-tw,zf],[x1-bx,ty-tw,zf],[x1-bx,ty+tw,zf],[x0+bx,ty+tw,zf],F,PART.FRAME);
   quad([x0+bx,ty+tw,zg],[x1-bx,ty+tw,zg],[x1-bx,ty+tw,zf],[x0+bx,ty+tw,zf],[0,1,0],PART.FRAME);
   quad([x0+bx,ty-tw,zg],[x1-bx,ty-tw,zg],[x1-bx,ty-tw,zf],[x0+bx,ty-tw,zf],[0,-1,0],PART.FRAME);
   const cw=.016,cz=d+.07;
   for(const cx of ci===0?[X0+cw,X1]:[X1]){const a=Math.max(0,cx-cw),b=Math.min(nb,cx+cw);
    quad([a,Y0,cz],[b,Y0,cz],[b,Y1,cz],[a,Y1,cz],F,PART.FRAME);
    quad([a,Y0,d],[a,Y0,cz],[a,Y1,cz],[a,Y1,d],[-1,0,0],PART.FRAME);quad([b,Y0,d],[b,Y0,cz],[b,Y1,cz],[b,Y1,d],[1,0,0],PART.FRAME)}
  }
  if(S.sash){
   // Wetterschenkel: kräftiger, weil hier beide Flügel übereinandergreifen; oberer Flügelrahmen vor dem unteren
   const sy=sashY,sw=.02;
   quad([x0+bx,sy,zu],[x1-bx,sy,zu],[x1-bx,sy,zf+.028],[x0+bx,sy,zf+.028],[0,-1,0],PART.FRAME);
   // Sturz aus Werkstein über der Öffnung, leicht vor der Wand
   box(x0-.045,y1,d,x1+.045,y1+.075,d+.03,PART.STONE);
   quad([x0+bx,sy-sw,zf],[x1-bx,sy-sw,zf],[x1-bx,sy+sw,zf],[x0+bx,sy+sw,zf],F,PART.FRAME);
   quad([x0+bx,sy+sw,zg],[x1-bx,sy+sw,zg],[x1-bx,sy+sw,zf],[x0+bx,sy+sw,zf],[0,1,0],PART.FRAME);
   quad([x0+bx,sy-sw,zg],[x1-bx,sy-sw,zg],[x1-bx,sy-sw,zf],[x0+bx,sy-sw,zf],[0,-1,0],PART.FRAME);
  }
  if(S.sill){
   const sx0=x0-.03,sx1=x1+.03,st=y0+.004,sb=y0-.045,sz=d+.05;
   quad([sx0,st,0],[sx1,st,0],[sx1,st,sz],[sx0,st,sz],[0,1,0],PART.STONE);
   quad([sx0,sb,sz],[sx1,sb,sz],[sx1,st,sz],[sx0,st,sz],F,PART.STONE);
   quad([sx0,sb,d],[sx1,sb,d],[sx1,sb,sz],[sx0,sb,sz],[0,-1,0],PART.STONE);
   quad([sx0,sb,d],[sx0,sb,sz],[sx0,st,sz],[sx0,st,d],[-1,0,0],PART.STONE);
   quad([sx1,sb,d],[sx1,sb,sz],[sx1,st,sz],[sx1,st,d],[1,0,0],PART.STONE);
  }
 }
 // Randschürze: schließt den Block gegen flache Nachbarn
 quad([0,0,0],[0,0,d],[0,nf,d],[0,nf,0],[-1,0,0],PART.WALL);
 quad([nb,0,0],[nb,0,d],[nb,nf,d],[nb,nf,0],[1,0,0],PART.WALL);
 quad([0,0,0],[nb,0,0],[nb,0,d],[0,0,d],[0,-1,0],PART.WALL);
 quad([0,nf,0],[nb,nf,0],[nb,nf,d],[0,nf,d],[0,1,0],PART.WALL);
 return finish();
}
export const blockKey=(style,nb,nf,lod)=>((style*MAX_BLOCK+(nb-1))*MAX_BLOCK+(nf-1))*2+lod;
export function buildLibrary(){
 const list=[];let vertices=0,indices=0;
 for(let style=0;style<STYLES.length;style++)for(let nb=1;nb<=MAX_BLOCK;nb++)for(let nf=1;nf<=MAX_BLOCK;nf++)for(let lod=0;lod<2;lod++){
  const g=buildBlock(style,nb,nf,lod);list[blockKey(style,nb,nf,lod)]={geometry:g,triangles:g.index.count/3,style,nb,nf,lod};
  vertices+=g.attributes.position.count;indices+=g.index.count;
 }
 const extra={};
 for(const [name,g] of Object.entries(buildExtras())){extra[name]=list.length;list.push({geometry:g,triangles:g.index.count/3,name});vertices+=g.attributes.position.count;indices+=g.index.count}
 return {list,vertices,indices,extra};
}
