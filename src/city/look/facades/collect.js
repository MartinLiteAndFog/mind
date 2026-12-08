// Liest die vorhandenen Kontext-Wandflächen aus der Szene (nur lesend) und zerlegt sie in Fensterblöcke.
// Grundlage ist das Attribut cityFacadeData des flachen Kontext-Shaders: x = Achsfeld, y = Geschoss, z = Seed, w = modern.
import * as THREE from 'three';
import {MAX_BLOCK,STYLES} from './geometry.js';
import {SHOP_D,ESCAPE} from './extras.js';
export function collectFaces(scene){
 const faces=[],v=new THREE.Vector3(),nrm=new THREE.Vector3(),m3=new THREE.Matrix3();
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
  if(!o.isMesh||!o.userData.contextMassing)return;
  const g=o.geometry,d=g.attributes.cityFacadeData,p=g.attributes.position,n=g.attributes.normal;
  if(!d||!p||!n)return;
  const ix=g.index,count=ix?ix.count:p.count,at=i=>ix?ix.getX(i):i,map=new Map();
  m3.getNormalMatrix(o.matrixWorld);
  for(let t=0;t+5<count;){
   const a=at(t);
   if(Math.abs(n.getY(a))>.6||Math.abs(n.getY(at(t+3)))>.6){t+=3;continue}
   let u0=Infinity,u1=-Infinity,y0=Infinity,y1=-Infinity,v1=0,pa=null,pb=null;
   for(let k=0;k<6;k++){
    const i=at(t+k),u=d.getX(i),y=p.getY(i);
    if(u<u0){u0=u;pa=i}if(u>u1){u1=u;pb=i}
    y0=Math.min(y0,y);y1=Math.max(y1,y);v1=Math.max(v1,d.getY(i));
   }
   t+=6;
   const floors=Math.round(v1);if(floors<2||u1-u0<1e-4)continue;
   const nx=n.getX(a),nz=n.getZ(a),dd=nx*p.getX(a)+nz*p.getZ(a),seed=d.getZ(a),modern=d.getW(a)>.5?1:0;
   const key=[Math.round(nx*100),Math.round(nz*100),Math.round(dd*100),Math.round(seed*1e5),modern,floors,Math.round(y1*10)].join(':');
   let f=map.get(key);
   if(!f){f={mesh:o,spans:[],len:0,floors,seed,modern,y0,y1,nx,nz};map.set(key,f)}
   const A=[p.getX(pa),p.getZ(pa)],B=[p.getX(pb),p.getZ(pb)],len=Math.hypot(B[0]-A[0],B[1]-A[1]);
   f.spans.push([u0,u1]);
   if(len>f.len){f.len=len;f.A=A;f.B=B;f.u0=u0;f.u1=u1}
  }
  for(const f of map.values()){
   const cellW=f.len/(f.u1-f.u0);if(!(cellW>.4))continue;
   const tx=(f.B[0]-f.A[0])/f.len,tz=(f.B[1]-f.A[1])/f.len;
   // Ursprung bei u=0 auf Sockelhöhe, in Weltkoordinaten
   const origin=v.set(f.A[0]-tx*cellW*f.u0,f.y0,f.A[1]-tz*cellW*f.u0).applyMatrix4(o.matrixWorld).clone();
   const t=new THREE.Vector3(tx,0,tz).transformDirection(o.matrixWorld);
   const normal=nrm.set(f.nx,0,f.nz).applyMatrix3(m3).normalize().clone();
   const sy=new THREE.Vector3().setFromMatrixColumn(o.matrixWorld,1).length(),sx=new THREE.Vector3(tx,0,tz).applyMatrix3(new THREE.Matrix3().setFromMatrix4(o.matrixWorld)).length();
   const spans=f.spans.sort((a,b)=>a[0]-b[0]),merged=[];
   for(const s of spans){const l=merged[merged.length-1];if(l&&s[0]<=l[1]+.002)l[1]=Math.max(l[1],s[1]);else merged.push([s[0],s[1]])}
   const covered=[];
   for(const [a,b] of merged)for(let i=Math.ceil(a-.02);i+1<=b+.02;i++)covered.push(i);
   if(!covered.length)continue;
   faces.push({origin,t,normal,cellW:cellW*sx,floorH:(f.y1-f.y0)/f.floors*sy,floors:f.floors,seed:f.seed,modern:f.modern,covered,mesh:o,bin:o.userData.buildingBin||null});
  }
 });
 return faces;
}
// Zerlegt jede Wandfläche in Cluster: Fensterblöcke (höchstens MAX_BLOCK × MAX_BLOCK), Ladenzone, Gesims, Gurtband, Feuertreppe.
// Jeder Cluster trägt seinen geometrischen Fehler (err = Tiefe, bar = feinstes Bauteil) für die Auswahl pro Bild.
// Welche Häuser Läden oder Feuertreppen bekommen, folgt nur aus dem Gebäude-Seed: illustrativ, nicht vermessen.
const frac=x=>x-Math.floor(x);
export function makeBlocks(faces){
 const blocks=[];
 faces.forEach((f,fi)=>{
  f.first=blocks.length;
  const d=STYLES[f.modern].d,h1=frac(f.seed*91.7),h2=frac(f.seed*37.3),shop=!f.modern&&h1>.35,awning=h2>.5?1:0;
  const add=(kind,o)=>{
   const w=o.sx*(o.wx??1),h=o.sy*(o.wy??1),cx=o.ox+w/2,cy=o.oy+h/2;
   blocks.push({face:fi,kind,...o,x:f.origin.x+f.t.x*cx,y:f.origin.y+cy,z:f.origin.z+f.t.z*cx,r:.5*Math.hypot(w,h)+.6});
  };
  const runs=[];let s=null,prev=null;
  for(const i of f.covered){if(s===null){s=i}else if(i!==prev+1){runs.push([s,prev]);s=i}prev=i}
  if(s!==null)runs.push([s,prev]);
  let minI=Infinity,maxI=-Infinity,longest=null;
  for(const [a,b] of runs){
   minI=Math.min(minI,a);maxI=Math.max(maxI,b+1);if(!longest||b-a>longest[1]-longest[0])longest=[a,b];
   for(let i0=a;i0<=b;i0+=MAX_BLOCK){
    const nb=Math.min(MAX_BLOCK,b-i0+1);
    if(shop)add('shop',{i0,j0:0,nb,nf:1,name0:`shop:${nb}:0:${awning}`,name1:`shop:${nb}:1:${awning}`,ox:i0*f.cellW,oy:0,sx:f.cellW,sy:f.floorH,wx:nb,wy:1,data:[f.seed,f.modern,i0,-1],err:SHOP_D+(awning?.8:0),bar:.02*f.cellW,cells:nb});
    for(let j0=shop?1:0;j0<f.floors;j0+=MAX_BLOCK){
     const nf=Math.min(MAX_BLOCK,f.floors-j0);
     add('win',{i0,j0,nb,nf,ox:i0*f.cellW,oy:j0*f.floorH,sx:f.cellW,sy:f.floorH,wx:nb,wy:nf,data:[f.seed,f.modern,i0,j0],err:d,bar:.03*f.cellW,cells:nb*nf});
    }
   }
   const len=(b-a+1)*f.cellW,top=f.floors*f.floorH;
   add('run',{name0:f.modern?'coping':'cornice',ox:a*f.cellW,oy:top,sx:len,sy:1,wy:-.9,data:[f.seed,f.modern,0,f.floors],err:f.modern?d+.05:d+.52,bar:0,cells:0});
   if(!f.modern&&f.floors>=3)add('run',{name0:'belt',ox:a*f.cellW,oy:f.floorH,sx:len,sy:1,wy:-.2,data:[f.seed,f.modern,0,1],err:d+.1,bar:0,cells:0});
  }
  if(!f.modern&&f.floors>=4&&f.floors<=9&&h2<.6&&longest&&longest[1]-longest[0]+1>=4){
   const i0=longest[0]+Math.floor((longest[1]-longest[0]+1-ESCAPE.bays)/2);
   for(let j=1;j<f.floors;j++)add('esc',{i0,j0:j,name0:'escape0',name1:'escape1',ox:i0*f.cellW,oy:j*f.floorH,sx:f.cellW,sy:f.floorH,wx:ESCAPE.bays,wy:1,data:[f.seed,f.modern,i0,j],err:ESCAPE.depth,bar:.03,cells:0});
  }
  f.count=blocks.length-f.first;f.err=0;for(let i=f.first;i<blocks.length;i++)f.err=Math.max(f.err,blocks[i].err);
  const mid=(minI+maxI)/2*f.cellW,h=f.floors*f.floorH;
  f.cx=f.origin.x+f.t.x*mid;f.cy=f.origin.y+h/2;f.cz=f.origin.z+f.t.z*mid;f.r=.5*Math.hypot((maxI-minI)*f.cellW,h)+1.2;
 });
 return blocks;
}
