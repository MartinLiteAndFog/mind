import * as THREE from 'three';
import {surveyShopfronts} from './survey.js';
import {buildKit} from './kit.js';
import {createGlassMaterial} from './glass.js';
import {createKitMaterial,createGroundMaterial} from './materials.js';
import {prepareSigns} from './signs.js';
// Look-Paket shopfronts: Ladenzone der E 23rd St. Alle Eingriffe rückbaubar (Originale gemerkt).
export function apply(city){
 const t0=performance.now(),{scene,renderer}=city;
 const sv=surveyShopfronts(scene);
 const kit=buildKit(sv.shops);
 const glassMat=createGlassMaterial(),u=glassMat.uniforms;
 const group=new THREE.Group();group.name='Look · shopfronts';
 const mk=(geo,mat,name,cast)=>{const o=new THREE.Mesh(geo,mat);o.name=name;o.castShadow=cast;o.receiveShadow=true;group.add(o);return o};
 const glass=mk(kit.glass,glassMat.material,'Shopfronts · glass + interiors',false);
 const coarse=mk(kit.coarse,createKitMaterial(u,'Shopfronts · frames, bulkheads, awnings'),'Shopfronts · coarse kit',true);
 const fine=mk(kit.fine,createKitMaterial(u,'Shopfronts · hardware'),'Shopfronts · fine kit',false);
 const ground=mk(kit.ground,createGroundMaterial(u),'Shopfronts · sidewalk light + grime',false);ground.receiveShadow=false;ground.renderOrder=5;
 // Original-Erdgeschossglas: nur die erfassten Dreiecke entfernen (Obergeschosse bleiben), Geometrie gemerkt.
 const geoSwaps=[];let removedTris=0;
 let removedFrame=0;
 for(const {o,tris} of [...sv.glass,...sv.strip]){
  const g=o.geometry,src=g.index?g.toNonIndexed():g,drop=new Set(tris),n=src.attributes.position.count/3,keep=[];
  for(let i=0;i<n;i++)if(!drop.has(i))keep.push(i);
  const ng=new THREE.BufferGeometry();
  for(const [k,a] of Object.entries(src.attributes)){const w=a.itemSize,src=a.array,dst=new src.constructor(keep.length*3*w);keep.forEach((t,j)=>dst.set(src.subarray(t*3*w,(t+1)*3*w),j*3*w));ng.setAttribute(k,new THREE.BufferAttribute(dst,w,a.normalized))}
  ng.computeBoundingSphere();ng.computeBoundingBox();
  if(src!==g)src.dispose();geoSwaps.push([o,g,o.visible]);o.geometry=ng;if(!keep.length)o.visible=false;if(sv.glass.some(e=>e.o===o))removedTris+=tris.length;else removedFrame+=tris.length;
 }
 const hidden=sv.hide.map(o=>[o,o.visible]);for(const [o] of hidden)o.visible=false;
 // Die alten runden Lichtflecken vor den Läden ersetzt der Lichtteppich je Fenster.
 let pools=null;scene.traverse(o=>{if(o.isInstancedMesh&&o.material?.color?.getHex?.()===0xffb878&&o.count<=64)pools={o,count:o.count}});
 if(pools)pools.o.count=0;
 const signs=prepareSigns(sv.shops);
 scene.add(group);
 // Tageszeit und Detailstufe einmal je Bild (am Glas, das immer sichtbar ist, solange die Ladenzone im Bild ist).
 let last=-1;
 glass.onBeforeRender=(r,s,cam)=>{
  const night=window.__cityTime?.night??0,day=THREE.MathUtils.clamp(((s.environmentIntensity??1)-.14)/.86,0,1);
  u.uSfNight.value=night;u.uSfDay.value=day;u.uSfInt.value=.15+1.0*night;
  const far=cam.position.y>45||Math.abs(cam.position.z-15)>140;
  fine.visible=!far&&enabled;u.uSfLod.value=far?1:0;
  if(Math.abs(night-last)>.002){signs.update(night);last=night}
 };
 let enabled=true;
 renderer.shadowMap.needsUpdate=true;
 const tri=g=>g.attributes.position.count/3;
 const stats={...kit.stats,shopNames:sv.shops.filter(s=>s.name).map(s=>s.name),types:sv.shops.reduce((a,s)=>(a[s.type]=(a[s.type]||0)+1,a),{}),
  triangles:{glass:tri(kit.glass),coarse:tri(kit.coarse),fine:tri(kit.fine),ground:tri(kit.ground)},originalGlassTrianglesRemoved:removedTris,originalMullionTrianglesRemoved:removedFrame,
  hiddenOriginals:hidden.length,signs:signs.count,drawCallsAdded:4,oldShopPoolsHidden:!!pools,buildMs:+(performance.now()-t0).toFixed(1)};
 function setEnabled(on){
  enabled=!!on;group.visible=enabled;
  for(const [o,g,v] of geoSwaps){o.userData.sfAlt=o.userData.sfAlt||o.geometry;o.geometry=enabled?o.userData.sfAlt:g;o.visible=enabled?(o.userData.sfAlt.attributes.position.count>0&&v):v}
  for(const [o,v] of hidden)o.visible=enabled?false:v;
  if(pools)pools.o.count=enabled?0:pools.count;
  if(enabled)last=-1;else signs.update(0);
  renderer.shadowMap.needsUpdate=true;
 }
 function dispose(){
  setEnabled(false);signs.restore();scene.remove(group);
  for(const [o] of geoSwaps){o.userData.sfAlt?.dispose?.();delete o.userData.sfAlt}
  group.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});
 }
 return {stats,setEnabled,dispose,shops:sv.shops};
}
