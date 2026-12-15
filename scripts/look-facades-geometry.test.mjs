import assert from 'node:assert';
import {buildBlock,buildLibrary,STYLES,PART} from '../src/city/look/facades/geometry.js';
const lib=buildLibrary();assert.equal(lib.list.length,85);
for(const e of lib.list.slice(0,64)){
 const g=e.geometry,p=g.attributes.position,n=g.attributes.normal,ix=g.index,S=STYLES[e.style];
 let bad=0;
 for(let t=0;t<ix.count;t+=3){
  const [a,b,c]=[0,1,2].map(k=>ix.getX(t+k));
  const ux=p.getX(b)-p.getX(a),uy=p.getY(b)-p.getY(a),uz=p.getZ(b)-p.getZ(a),vx=p.getX(c)-p.getX(a),vy=p.getY(c)-p.getY(a),vz=p.getZ(c)-p.getZ(a);
  const gx=uy*vz-uz*vy,gy=uz*vx-ux*vz,gz=ux*vy-uy*vx,dot=gx*n.getX(a)+gy*n.getY(a)+gz*n.getZ(a),area=Math.hypot(gx,gy,gz);
  assert(area>1e-9,'degenerate triangle');
  // gespiegelte Basis: lokale Reihenfolge muss gegen die Normale laufen
  if(dot>=0)bad++;
 }
 assert.equal(bad,0,'winding');
 const bb=g.boundingBox,reach=S.sash?.06:.07;/* Vorhangfassade: Deckleisten stehen .07 vor der Wand (geometry.js cz=d+.07), Masonry-Sturz und Sohlbank höchstens .06 */assert(bb.min.z>=-1e-6&&bb.max.z<=S.d+reach+1e-6&&bb.max.x<=e.nb+.031&&bb.max.y<=e.nf+1e-6);
 const cells=e.nb*e.nf;if(e.lod===1)assert.equal(e.triangles,cells*18+8);
}
const l0=buildBlock(0,4,4,0),l1=buildBlock(0,4,4,1);
console.log('ok',{geometries:lib.list.length,vertices:lib.vertices,indices:lib.indices,masonry4x4:{l0:l0.index.count/3,l1:l1.index.count/3},curtain4x4:{l0:buildBlock(1,4,4,0).index.count/3}});
