import * as THREE from 'three';
import {surveyShopfronts,FLOOR_Y} from '../shopfronts/survey.js';
import {createBuilder} from './builder.js';
import {createInteriorMaterial,createGlassMaterial} from './material.js';
import {furnishRoom} from './rooms.js';
import {createRoomCut} from './cut.js';
import {createQuantView} from './quant-view.js';
// Look-Paket interiors: echte, modellierte Laden-Innenräume an der E 23rd St hinter dem vorhandenen
// Schaufenster, plus freie Sicht beim Quant-Büro (quant-view.js). Alles rückbaubar über setEnabled(false).
const M=.85;
const SKIP_MAT=/room lighting/i;   // Gläser: deren Erdgeschoss-Dreiecke werden entfernt, nicht verworfen
const OLD_INTERIOR=/^shop interior$/i; // alte Rückwand-Ebenen 1 m hinter dem Glas: begrenzen die Tiefe nicht

export function apply(city){
 const t0=performance.now(),{scene,renderer}=city;
 const sv=surveyShopfronts(scene);
 const shops=sv.shops;
 // 1) Raumgrenzen in x: Scheibenbreite, bis zur Mitte der Lücke zum Nachbarn
 const plan=shops.map((s,i)=>{
  const prev=shops[i-1],next=shops[i+1];
  let L=s.x0-.12,R=s.x1+.12;
  if(prev&&prev.x1>L-.3)L=Math.max(L,(prev.x1+s.x0)/2+.06);
  if(next&&next.x0<R+.3)R=Math.min(R,(s.x1+next.x0)/2-.06);
  const paneTop=Math.max(...s.panes.map(p=>p.y1));
  const ceil=THREE.MathUtils.clamp(paneTop+.28,3.25,3.9);
  return {s,L,R,f:s.front,paneTop,ceil,foreign:Infinity};
 });
 // 2) Eine Abtastung aller Dreiecke in der Ladenzone: Tiefe bis zu fremder Geometrie (z. B. Glasturm dahinter)
 //    und welche Meshes Teile innerhalb der späteren Raumquader haben.
 scene.updateMatrixWorld(true);
 const zone=new THREE.Box3(new THREE.Vector3(Math.min(...plan.map(p=>p.L))-1,.3,Math.min(...plan.map(p=>p.f))-.2),new THREE.Vector3(Math.max(...plan.map(p=>p.R))+1,4.2,Math.max(...plan.map(p=>p.f))+8));
 const meshes=[];
 scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!o.visible)return;const ms=Array.isArray(o.material)?o.material:[o.material];if(ms.some(m=>SKIP_MAT.test(m.name||'')))return;
  for(let p=o;p;p=p.parent)if(!p.visible||/^Look · /.test(p.name||''))return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);if(b.intersectsBox(zone))meshes.push(o)});
 const hits=new Map(); // mesh -> [minZ je Raum]
 const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
 for(const o of meshes){
  const g=o.geometry,pos=g.attributes.position,idx=g.index,n=(idx?idx.count:pos.count)/3,old=OLD_INTERIOR.test((Array.isArray(o.material)?o.material[0]:o.material).name||'');
  const near=plan.map(()=>Infinity);let any=false;
  for(let t=0;t<n;t++){
   const I=k=>idx?idx.getX(t*3+k):t*3+k;
   a.fromBufferAttribute(pos,I(0)).applyMatrix4(o.matrixWorld);b.fromBufferAttribute(pos,I(1)).applyMatrix4(o.matrixWorld);c.fromBufferAttribute(pos,I(2)).applyMatrix4(o.matrixWorld);
   const x0=Math.min(a.x,b.x,c.x),x1=Math.max(a.x,b.x,c.x),y0=Math.min(a.y,b.y,c.y),y1=Math.max(a.y,b.y,c.y),z0=Math.min(a.z,b.z,c.z),z1=Math.max(a.z,b.z,c.z);
   if(y1<.42||y0>4||z1<zone.min.z)continue;
   for(let r=0;r<plan.length;r++){const p=plan[r];
    if(x1<=p.L||x0>=p.R||y0>=p.ceil+.05||z1<=p.f+.04||z0>p.f+8)continue;
    near[r]=Math.min(near[r],z0);any=true;
    // fremde Geometrie im Inneren (nicht an Wänden, nicht Boden/Decke) begrenzt die Tiefe
    if(!old&&x1>p.L+.25&&x0<p.R-.25&&y1>.7&&y0<p.ceil-.25&&z1>p.f+.6)p.foreign=Math.min(p.foreign,Math.max(z0,p.f+.6));
   }
  }
  if(any)hits.set(o,near);
 }
 const rooms=[],boxes=[];
 for(const p of plan){
  p.D=THREE.MathUtils.clamp(p.foreign-p.f-.15,2.2,6.4);
  p.Dm=p.D>4.0?p.D-1.15:p.D-.02; // ab 4 m Tiefe (Stadtmaß) bekommt der Laden einen Hinterraum hinter der offenen Tür
  // Schnitt in zwei Zonen: vorn (bis 45 cm hinter dem Glas) nur hinter den Scheiben selbst, damit Pfeiler,
  // Sockel und Brüstungen der Fassade stehen bleiben; dahinter der ganze Raum.
  const box=new THREE.Box3(new THREE.Vector3(p.L-.02,FLOOR_Y-.02,p.f+.04),new THREE.Vector3(p.R+.02,p.ceil+.02,p.f+p.D+.02));
  boxes.push(new THREE.Box3(new THREE.Vector3(p.L-.02,FLOOR_Y-.02,p.f+.45),box.max.clone()));
  {const W=p.R-p.L;let door=p.s.doorHint??(p.L+p.R)/2;p.door=THREE.MathUtils.clamp(door,p.L+.6,p.R-.6);p.backDoorU=(p.door-p.L)<W/2?W-.9:.9;
   const ew=.98*M/2+.06;boxes.push(new THREE.Box3(new THREE.Vector3(p.door-ew,FLOOR_Y-.02,p.f-.06),new THREE.Vector3(p.door+ew,FLOOR_Y+2.15*M+.05,p.f+.46)))}
  for(const q of p.s.panes)boxes.push(new THREE.Box3(new THREE.Vector3(Math.max(p.L,q.s0)-.01,Math.max(FLOOR_Y-.02,q.y0-.01),p.f+.04),new THREE.Vector3(Math.min(p.R,q.s1)+.01,Math.min(p.ceil,q.y1+.01),p.f+.46)));
  p.box=box;
 }
 // 3) Räume bauen: eine Geometrie für alle Räume, eine für alles Glas
 const B=createBuilder(),G=createBuilder();let lamps=0;
 for(const [i,p] of plan.entries()){
  const s=p.s,W=p.R-p.L;
  lamps+=furnishRoom(B,{L:p.L,R:p.R,f:p.f,D:p.D,Dm:p.Dm,ceil:p.ceil,paneTop:p.paneTop,type:s.type,seed:s.seed,door:p.door,backDoorU:p.backDoorU},G);
  // Türglas bis zum Boden, falls die Scheibe dort erst über einer Brüstung beginnt
  const dq=s.panes.find(q=>q.s0<p.door&&q.s1>p.door),ew=.98*M/2;
  if(dq&&dq.y0>FLOOR_Y+.05)G.box(p.door-ew,FLOOR_Y,p.f+.03,p.door+ew,dq.y0,p.f+.035,0xffffff,0,0,'pxnxpynypz');
  for(const q of s.panes)G.box(q.s0,q.y0,q.z+.004,q.s1,q.y1,q.z+.012,0xffffff,0,0,'pxnxpynypz');
  rooms.push({key:(s.building||'shop')+'#'+i,shop:{name:s.name,type:s.type,building:s.building,x0:s.x0,x1:s.x1,front:s.front},box:{min:p.box.min.toArray(),max:p.box.max.toArray()},depth:+(p.D/M).toFixed(2),backRoom:p.D>4.0});
 }
 const {material,uniforms:u}=createInteriorMaterial(),glassMat=createGlassMaterial(u);
 const group=new THREE.Group();group.name='Look · interiors';
 const room=new THREE.Mesh(B.build(),material);room.name='Interiors · rooms';room.castShadow=false;room.receiveShadow=false;group.add(room);
 const glass=new THREE.Mesh(G.build(),glassMat);glass.name='Interiors · storefront glass';glass.renderOrder=3;group.add(glass);
 // 4) Eingriffe in die Szene (gemerkt): Erdgeschossglas der Modelle, Türbeschläge, Massenkörper im Raum
 const geoSwaps=[];let removedTris=0;
 for(const {o,tris} of sv.glass){
  const g=o.geometry,drop=new Set(tris),n=g.attributes.position.count/3,keep=[];
  for(let i=0;i<n;i++)if(!drop.has(i))keep.push(i);
  const ng=new THREE.BufferGeometry();
  for(const [k,at] of Object.entries(g.attributes)){const w=at.itemSize,src=at.array,dst=new src.constructor(keep.length*3*w);keep.forEach((t,j)=>dst.set(src.subarray(t*3*w,(t+1)*3*w),j*3*w));ng.setAttribute(k,new THREE.BufferAttribute(dst,w,at.normalized))}
  ng.computeBoundingSphere();ng.computeBoundingBox();geoSwaps.push({o,orig:g,alt:ng,vis:o.visible});removedTris+=tris.length;
 }
 const hidden=sv.hide.map(o=>[o,o.visible]);
 const cut=createRoomCut(boxes);
 const cutMeshes=[...hits].filter(([o,near])=>near.some((z,r)=>z<plan[r].box.max.z)).map(([o])=>o);
 cut.apply(cutMeshes);
 scene.add(group);
 // Tageszeit einmal je Bild
 room.onBeforeRender=(r,s)=>{const night=window.__cityTime?.night??0;u.uIntNight.value=night;u.uIntDay.value=THREE.MathUtils.clamp(((s.environmentIntensity??1)-.14)/.86,0,1)};
 let enabled=false;
 const quant=createQuantView(city);
 function setEnabled(on){
  on=!!on;if(on===enabled)return;enabled=on;group.visible=on;
  for(const e of geoSwaps){e.o.geometry=on?e.alt:e.orig;e.o.visible=on?(e.alt.attributes.position.count>0&&e.vis):e.vis}
  for(const [o,v] of hidden)o.visible=on?false:v;
  cut.setEnabled(on);quant.setEnabled(on);
  renderer.shadowMap.needsUpdate=true;
 }
 setEnabled(true);
 const tri=g=>g.attributes.position.count/3;
 const stats={rooms:rooms.length,types:shops.reduce((m,s)=>(m[s.type]=(m[s.type]||0)+1,m),{}),backRooms:rooms.filter(r=>r.backRoom).length,lamps,
  triangles:{rooms:tri(room.geometry),glass:tri(glass.geometry)},drawCallsAdded:2,originalGlassTrianglesRemoved:removedTris,hiddenOriginals:hidden.length,
  cutMeshes:cut.meshes,cutBoxes:boxes.length,cutMaterials:cut.materials,depthsM:rooms.map(r=>r.depth),buildMs:+(performance.now()-t0).toFixed(1),get quant(){return quant.stats}};
 function dispose(){setEnabled(false);quant.dispose();cut.dispose();scene.remove(group);for(const e of geoSwaps)e.alt.dispose();room.geometry.dispose();glass.geometry.dispose();material.dispose();glassMat.dispose()}
 return {stats,setEnabled,dispose,rooms,quant};
}
