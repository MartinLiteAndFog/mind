import * as THREE from 'three';
// Sammelt alle Bausteine (Quader, gedrehte Quader, Zylinder) in EINE Geometrie:
// position, normal, color, aInt = (Frontebene z, Deckenhöhe y, Leuchtkraft, Flächenart).
// Flächenarten (Shader): 0 matt, 1 Boden, 2 Wand, 3 Leuchte, 4 Spiegel, 5 Leuchttafel, 6 Kühlregal, 7 Decke, 8 Metall glänzend
export const K={MATT:0,FLOOR:1,WALL:2,LAMP:3,MIRROR:4,BOARD:5,COOLER:6,CEIL:7,METAL:8};
export function createBuilder(){
 const P=[],N=[],C=[],I=[];let info=[0,0,0,0];const col=new THREE.Color();
 const ctx={front:0,ceil:3,glow:0};
 const push=(x,y,z,nx,ny,nz,c,kind,glow)=>{P.push(x,y,z);N.push(nx,ny,nz);C.push(c.r,c.g,c.b);I.push(ctx.front,ctx.ceil,glow,kind)};
 const quad=(a,b,c,d,n,cc,kind,glow)=>{for(const v of [a,b,c,a,c,d])push(v[0],v[1],v[2],n[0],n[1],n[2],cc,kind,glow)};
 // Quader in Weltkoordinaten; skip: Flächen weglassen ('px','nx','py','ny','pz','nz')
 function box(x0,y0,z0,x1,y1,z1,color,kind=0,glow=0,skip=''){
  if(x1<x0)[x0,x1]=[x1,x0];if(y1<y0)[y0,y1]=[y1,y0];if(z1<z0)[z0,z1]=[z1,z0];
  col.set(color);const c=col.clone();
  if(!skip.includes('px'))quad([x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1],[1,0,0],c,kind,glow);
  if(!skip.includes('nx'))quad([x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[x0,y0,z0],[-1,0,0],c,kind,glow);
  if(!skip.includes('py'))quad([x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[0,1,0],c,kind,glow);
  if(!skip.includes('ny'))quad([x0,y0,z1],[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[0,-1,0],c,kind,glow);
  if(!skip.includes('pz'))quad([x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[x0,y0,z1],[0,0,1],c,kind,glow);
  if(!skip.includes('nz'))quad([x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[x1,y0,z0],[0,0,-1],c,kind,glow);
 }
 // Quader um die Hochachse gedreht (Mitte cx,cz; Größe sx,sy,sz; Winkel a)
 function rbox(cx,y0,cz,sx,sy,sz,a,color,kind=0,glow=0){
  col.set(color);const c=col.clone(),cs=Math.cos(a),sn=Math.sin(a),hx=sx/2,hz=sz/2,y1=y0+sy;
  const T=(x,z)=>[cx+x*cs+z*sn,cz-x*sn+z*cs];
  const v=(x,y,z)=>{const t=T(x,z);return [t[0],y,t[1]]},n=(x,z)=>{const t=[x*cs+z*sn,-x*sn+z*cs];return [t[0],0,t[1]]};
  quad(v(hx,y0,-hz),v(hx,y1,-hz),v(hx,y1,hz),v(hx,y0,hz),n(1,0),c,kind,glow);
  quad(v(-hx,y0,hz),v(-hx,y1,hz),v(-hx,y1,-hz),v(-hx,y0,-hz),n(-1,0),c,kind,glow);
  quad(v(-hx,y1,-hz),v(-hx,y1,hz),v(hx,y1,hz),v(hx,y1,-hz),[0,1,0],c,kind,glow);
  quad(v(-hx,y0,hz),v(-hx,y0,-hz),v(hx,y0,-hz),v(hx,y0,hz),[0,-1,0],c,kind,glow);
  quad(v(hx,y0,hz),v(hx,y1,hz),v(-hx,y1,hz),v(-hx,y0,hz),n(0,1),c,kind,glow);
  quad(v(-hx,y0,-hz),v(-hx,y1,-hz),v(hx,y1,-hz),v(hx,y0,-hz),n(0,-1),c,kind,glow);
 }
 // stehender Zylinder (seg Seiten), mit Deckel oben/unten
 function cyl(cx,y0,cz,r,h,color,kind=0,glow=0,seg=10,r1=r){
  col.set(color);const c=col.clone(),y1=y0+h;
  for(let i=0;i<seg;i++){const a0=i/seg*Math.PI*2,a1=(i+1)/seg*Math.PI*2,am=(a0+a1)/2;
   const p=(a,rr,y)=>[cx+Math.cos(a)*rr,y,cz+Math.sin(a)*rr];
   quad(p(a0,r,y0),p(a0,r1,y1),p(a1,r1,y1),p(a1,r,y0),[Math.cos(am),0,Math.sin(am)],c,kind,glow);
   for(const v of [[cx,y1,cz],p(a1,r1,y1),p(a0,r1,y1)])push(v[0],v[1],v[2],0,1,0,c,kind,glow);
   for(const v of [[cx,y0,cz],p(a0,r,y0),p(a1,r,y0)])push(v[0],v[1],v[2],0,-1,0,c,kind,glow);
  }
 }
// Fertiges Netz (Meshy-Möbel, Vertexfarben in linearem RGB) platzieren: Mitte (cx,cz), Fuß auf y0,
 // Maße sx/sy/sz relativ zum Einheitsnetz, Drehung a um die Hochachse (gleiche Konvention wie rbox).
 function mesh(m,cx,y0,cz,sx,sy,sz,a,kind=0,glow=0){
  const cs=Math.cos(a),sn=Math.sin(a),p=m.p,n=m.n,c=m.c;
  if(m.ymin===undefined){let lo=1e9;for(let k=1;k<p.length;k+=3)lo=Math.min(lo,p[k]);m.ymin=lo}
  const cc={r:0,g:0,b:0};
  for(const k of m.i){
   const x=p[k*3]*sx,y=(p[k*3+1]-m.ymin)*sy,z=p[k*3+2]*sz,nx=n[k*3],ny=n[k*3+1],nz=n[k*3+2];
   cc.r=c[k*3];cc.g=c[k*3+1];cc.b=c[k*3+2];
   push(cx+x*cs+z*sn,y0+y,cz-x*sn+z*cs,nx*cs+nz*sn,ny,-nx*sn+nz*cs,cc,kind,glow);
  }
 }
 function build(){
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('aInt',new THREE.Float32BufferAttribute(I,4));
  g.computeBoundingBox();g.computeBoundingSphere();return g;
 }
 return {ctx,box,rbox,cyl,mesh,build,get triangles(){return P.length/9}};
}
