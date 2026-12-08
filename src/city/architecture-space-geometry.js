import * as THREE from 'three';
import {PILOT_BIN,pilotSpaces} from './city-spaces.js';

// Local geometric subtraction. Interpolates original vertex attributes (including
// cityRoom/UV1), retains material and object identities, never alters source buffers.
function subtractBox(mesh,box){
 const g=mesh.geometry,attrs=Object.entries(g.attributes),p=g.attributes.position;
 if(!p||g.groups.length>1||g.morphAttributes.position?.length)return null;
 const n=g.index?.count??p.count;if(n%3)return null;
 const world=new THREE.Vector3(),out=Object.fromEntries(attrs.map(([k])=>[k,[]]));
 const planes=box.min.toArray().map((v,i)=>({i,sign:1,v})).concat(box.max.toArray().map((v,i)=>({i,sign:-1,v})));
 const vertex=i=>({w:world.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld).toArray(),a:attrs.map(([,a])=>Array.from({length:a.itemSize},(_,j)=>a.getComponent(i,j)))});
 const lerp=(a,b,t)=>({w:a.w.map((v,j)=>v+(b.w[j]-v)*t),a:a.a.map((row,k)=>row.map((v,j)=>v+(b.a[k][j]-v)*t))});
 const emit=poly=>{for(let i=1;i+1<poly.length;i++)for(const v of [poly[0],poly[i],poly[i+1]])for(let k=0;k<attrs.length;k++)out[attrs[k][0]].push(...v.a[k])};
 let cut=0;
 for(let i=0;i<n;i+=3){
  let poly=[0,1,2].map(j=>vertex(g.index?g.index.getX(i+j):i+j));
  if(planes.some(q=>poly.every(v=>q.sign*(v.w[q.i]-q.v)<0))){emit(poly);continue}
  const exterior=[];
  for(const q of planes){
   if(!poly.length)break;
   const yes=[],no=[];
   for(let j=0;j<poly.length;j++){
    const a=poly[j],b=poly[(j+1)%poly.length],da=q.sign*(a.w[q.i]-q.v),db=q.sign*(b.w[q.i]-q.v);
    if(da>=0)yes.push(a);else no.push(a);
    if((da>=0)!==(db>=0)){const v=lerp(a,b,da/(da-db));yes.push(v);no.push(v)}
   }
   if(no.length>=3)exterior.push(no);poly=yes;
  }
  if(poly.length>=3)cut++;
  for(const q of exterior)emit(q);
 }
 if(!cut)return null;
 const result=new THREE.BufferGeometry();
 for(const [k,a] of attrs)result.setAttribute(k,new THREE.Float32BufferAttribute(out[k],a.itemSize));
 result.computeBoundingBox();result.computeBoundingSphere();return result;
}

// Empty front room uses a shallow rectangular subset of the mapped footprint.
// It does not purport to represent the actual building's interior or tenancy.
export function createSpaceGeometry({scene,building,spaces=pilotSpaces(building)}){
 const root=scene.getObjectByName('18 East 23rd Street · reference facade');
 const supportedIds=[],cache=new Map(),original=new Map(),rooms=new Map(),materials=[];
 let active=null,disposed=false;
 const api={supportedIds,open,close,dispose,get activeId(){return active},get stats(){return {active,rooms:rooms.size,cachedGeometries:[...cache.values()].reduce((n,a)=>n+a.length,0)}}};
 if(!root||String(building?.props?.BIN)!==PILOT_BIN)return api;
 scene.updateMatrixWorld(true);
 root.traverse(o=>{if(o.isMesh&&o.geometry?.attributes.position&&!Array.isArray(o.material)&&o.material.visible!==false)original.set(o,o.geometry)});
 if(!original.size)return api;
 const floorMat=new THREE.MeshStandardMaterial({name:'Pilot · empty concrete floor',color:0xbcb7ae,roughness:.92});
 const wallMat=new THREE.MeshStandardMaterial({name:'Pilot · empty plaster walls',color:0xe1ded6,roughness:.91});
 const ceilMat=new THREE.MeshStandardMaterial({name:'Pilot · ceiling',color:0xc9c6bf,roughness:.95});
 materials.push(floorMat,wallMat,ceilMat);
 function slab(group,m,x,y,z,w,h,d){
  const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.receiveShadow=true;o.castShadow=true;group.add(o);
 }
 for(const s of spaces.filter(s=>s.buildingBin===PILOT_BIN&&[1,2].includes(s.level))){
  const [x0,y0,z0]=s.envelope.min,[x1,y1,z1]=s.envelope.max;
  const left=x0+.48,right=x1-.48,bottom=y0+.18,top=y1-.18,front=z0+.08,back=Math.min(z0+6.5,z1-.4);
  if(right-left<1||top-bottom<1||back-front<2)continue;
  const group=new THREE.Group();group.name='Empty modeled room '+s.id;group.visible=false;
  const cx=(left+right)/2,cy=(bottom+top)/2,cz=(front+back)/2,w=right-left,h=top-bottom,d=back-front;
  slab(group,floorMat,cx,bottom-.09,cz,w+.18,.18,d+.18);
  slab(group,ceilMat,cx,top+.09,cz,w+.18,.18,d+.18);
  slab(group,wallMat,left-.09,cy,cz,.18,h,d);
  slab(group,wallMat,right+.09,cy,cz,.18,h,d);
  slab(group,wallMat,cx,cy,back+.09,w,h,.18);
  scene.add(group);rooms.set(s.id,{group,aperture:new THREE.Box3(new THREE.Vector3(left,bottom,z0-.75),new THREE.Vector3(right,top,z0+1.05))});supportedIds.push(s.id);
 }
 function close(){
  if(!active)return false;
  for(const [o,g] of original)o.geometry=g;
  for(const {group} of rooms.values())group.visible=false;
  active=null;return true;
 }
 function open(id){
  if(disposed||!rooms.has(id))return false;
  if(active===id)return true;
  const r=rooms.get(id);
  if(!cache.has(id)){
   const changes=[];
   for(const [o,g] of original){
    if(!g.boundingBox)g.computeBoundingBox();
    if(!g.boundingBox.clone().applyMatrix4(o.matrixWorld).intersectsBox(r.aperture))continue;
    const current=o.geometry;o.geometry=g;let clipped;try{clipped=subtractBox(o,r.aperture)}finally{o.geometry=current}if(clipped)changes.push([o,clipped]);
   }
   cache.set(id,changes);
  }
  const changes=cache.get(id);if(!changes.length)return false;
  close();
  for(const [o,g] of changes)o.geometry=g;
  r.group.visible=true;active=id;return true;
 }
 function dispose(){
  if(disposed)return;close();disposed=true;
  for(const entries of cache.values())for(const [,g] of entries)g.dispose();cache.clear();
  for(const {group} of rooms.values()){group.traverse(o=>{if(o.isMesh)o.geometry.dispose()});group.removeFromParent()}rooms.clear();
  for(const m of materials)m.dispose();supportedIds.length=0;
 }
 return api;
}
