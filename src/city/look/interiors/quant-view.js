import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
// Freie Sicht ins Quant-Büro (One Madison, Etage 4), ohne quant-office.js / city-office-cutaway.js zu ändern.
// Befund: quant-office blendet beim Öffnen den GANZEN Turm oberhalb der Etage aus (Büro wirkt wie ein Dach)
// und blickt steil (25–58° von oben) von Südwest. Die Ausschnitt-Logik (city-office-cutaway.js) schneidet
// Nachbarhäuser nur oberhalb des Bürobodens und nur, was den Bürokörper aus Kamerasicht verdeckt.
// Hier: (1) die Geschosse ÜBER dem Büro bleiben stehen (eigene Kopien, nur oberhalb der Bürodecke),
// mit Decken- und Bodenplatte als Schnittkante, (2) der Blick wird leicht schräg von vorn und fast waagerecht
// (Polarwinkel 80–88°, ±42° um die Front zur 23rd St), (3) der vorhandene Ausschnitt-Prisma folgt dieser Kamera.
// Was zwischen Kamera und Büro liegt, schneidet die vorhandene Prisma-Logik weg; was hinter/über dem Büro liegt, bleibt.
const VIEW={polarMin:1.36,polarMax:1.535,polar:1.455,azimuthHalf:.74,azimuth:.42,zoomK:1.6,lift:.95,ease:1.1};
export function createQuantView(city){
 const {scene,renderer}=city;
 let enabled=false,captured=null,inside=false,kept=[],slabs=null,anim=null,raf=0,lastState='idle';
 const origUpdate=OrbitControls.prototype.update;
 // Die Raum-Kamera des Büros wird von einer OrbitControls-Instanz in quant-office.js geführt; sie ist von außen
 // nicht erreichbar. Wir erkennen sie am Kameraobjekt und passen nur ihre Grenzen an (Rückbau: dispose()).
 OrbitControls.prototype.update=function(...x){
  const q=window.__quantOffice;
  if(enabled&&q&&q.state==='inside'&&this.object===q.camera&&captured!==this){captured=this;configure(this)}
  return origUpdate.apply(this,x);
 };
 const slabMat=new THREE.MeshStandardMaterial({color:0x8e8b85,roughness:.9});slabMat.name='Look interiors · quant cut slab';
 const ceilMat=new THREE.MeshStandardMaterial({color:0xd8d4cc,roughness:.85,emissive:0xfff3dc,emissiveIntensity:.05});ceilMat.name='Look interiors · quant ceiling';
 function configure(c){
  const q=window.__quantOffice,F=q.floor,target=new THREE.Vector3(F.center[0],F.floorY+VIEW.lift,F.center[1]);
  c.minPolarAngle=0;c.maxPolarAngle=Math.PI; // Grenzen erst nach dem Schwenk setzen (sonst springt die Kamera)
  const cam=q.camera,from=cam.position.clone().sub(c.target),dist=from.length(),fromT=c.target.clone();
  const az=Math.PI+VIEW.azimuth,dir=new THREE.Vector3(Math.sin(VIEW.polar)*Math.sin(az),Math.cos(VIEW.polar),Math.sin(VIEW.polar)*Math.cos(az));
  anim={t:0,from:from.normalize(),fromT,to:dir,toT:target,dist,z0:cam.zoom,z1:cam.zoom*VIEW.zoomK};
  c.minZoom=Math.min(c.minZoom,anim.z1*.6);c.maxZoom=Math.max(c.maxZoom,anim.z1*2.4);
 }
 function enter(){
  const q=window.__quantOffice,F=q.floor,top=F.floorY+F.storey;
  const lower=[];scene.traverse(o=>{if(o.isMesh&&o.name==='Quant retained lower tower')lower.push(o)});
  const plane=new THREE.Plane(new THREE.Vector3(0,1,0),-(top-.02)),mats=new Map(),foot=new THREE.Box3();
  for(const lo of lower){
   const list=Array.isArray(lo.material)?lo.material:[lo.material];
   const next=list.map(m=>{if(!mats.has(m)){const c=m.clone();c.clippingPlanes=[plane];c.clipShadows=true;c.needsUpdate=true;mats.set(m,c)}return mats.get(m)});
   const o=new THREE.Mesh(lo.geometry,Array.isArray(lo.material)?next:next[0]);o.name='Look · quant upper tower kept';
   o.position.copy(lo.position);o.quaternion.copy(lo.quaternion);o.scale.copy(lo.scale);o.castShadow=false;o.receiveShadow=true;o.renderOrder=lo.renderOrder;
   lo.parent.add(o);kept.push(o);
   if(!lo.geometry.boundingBox)lo.geometry.computeBoundingBox();const b=lo.geometry.boundingBox.clone().applyMatrix4(lo.matrixWorld);
   if(b.min.y<F.floorY-1&&b.max.y>top+3&&b.max.x-b.min.x<60&&b.max.z-b.min.z<60)foot.union(b);
  }
  kept.mats=[...mats.values()];
  // Schnittkanten: Deckenplatte über dem Büro, Bodenplatte darunter (Turmgrundriss)
  // Schnittplatten nur im Bürobereich (nicht über Nachbarhäuser hinaus)
  const ob=new THREE.Box3(new THREE.Vector3(F.center[0]-F.width/2-.3,0,F.center[1]-F.depth/2-.3),new THREE.Vector3(F.center[0]+F.width/2+.3,1,F.center[1]+F.depth/2+.3));
  if(!foot.isEmpty()){foot.min.x=Math.max(foot.min.x,ob.min.x);foot.max.x=Math.min(foot.max.x,ob.max.x);foot.min.z=Math.max(foot.min.z,ob.min.z);foot.max.z=Math.min(foot.max.z,ob.max.z)}
  if(!foot.isEmpty()&&foot.max.x>foot.min.x+1&&foot.max.z>foot.min.z+1){
   const w=foot.max.x-foot.min.x-.1,d=foot.max.z-foot.min.z-.1,cx=(foot.min.x+foot.max.x)/2,cz=(foot.min.z+foot.max.z)/2;
   slabs=new THREE.Group();slabs.name='Look · quant cut slabs';
   const g=new THREE.BoxGeometry(w,.32,d),c1=new THREE.Mesh(g,slabMat);c1.position.set(cx,top+.14,cz);
   const ce=new THREE.Mesh(new THREE.BoxGeometry(w-.05,.02,d-.05),ceilMat);ce.position.set(cx,top-.03,cz);
   const c2=new THREE.Mesh(g,slabMat);c2.position.set(cx,F.floorY-.25,cz);
   for(const o of [c1,ce,c2]){o.receiveShadow=true;slabs.add(o)}scene.add(slabs);
  }
  renderer.shadowMap.needsUpdate=true;inside=true;
 }
 function leave(){
  for(const o of kept)o.removeFromParent();for(const m of kept.mats||[])m.dispose();kept=[];
  if(slabs){scene.remove(slabs);slabs.traverse(o=>o.isMesh&&o.geometry.dispose());slabs=null}
  captured=null;anim=null;inside=false;renderer.shadowMap.needsUpdate=true;
 }
 let last=performance.now();
 function tick(now){
  raf=requestAnimationFrame(tick);const dt=Math.min(.1,(now-last)/1000);last=now;
  const q=window.__quantOffice;if(!q)return;const st=q.state;
  if(enabled&&st==='inside'&&!inside)enter();
  if(inside&&(st!=='inside'||!enabled))leave();
  lastState=st;
  if(anim&&captured&&inside){ // sanfter Schwenk in die Frontansicht
   anim.t=Math.min(1,anim.t+dt/VIEW.ease);const k=anim.t*anim.t*(3-2*anim.t),cam=q.camera;
   captured.target.lerpVectors(anim.fromT,anim.toT,k);
   const dir=anim.from.clone().lerp(anim.to,k).normalize();cam.position.copy(captured.target).addScaledVector(dir,anim.dist);
   cam.zoom=anim.z0+(anim.z1-anim.z0)*k;cam.updateProjectionMatrix();cam.lookAt(captured.target);
   if(anim.t>=1){anim=null;captured.minPolarAngle=VIEW.polarMin;captured.maxPolarAngle=VIEW.polarMax;
    // Front des Büros zeigt nach −z (E 23rd St): Azimut π; Bereich über ±π hinweg (min>max = Umlauf).
    captured.minAzimuthAngle=Math.PI-VIEW.azimuthHalf;captured.maxAzimuthAngle=-Math.PI+VIEW.azimuthHalf}
  }
 }
 raf=requestAnimationFrame(tick);
 return {
  setEnabled(on){enabled=!!on;if(!enabled&&inside)leave()},
  dispose(){enabled=false;if(inside)leave();cancelAnimationFrame(raf);OrbitControls.prototype.update=origUpdate;slabMat.dispose();ceilMat.dispose()},
  get stats(){return {enabled,inside,keptMeshes:kept.length,slabs:!!slabs,controlsCaptured:!!captured,animating:!!anim,polar:captured?+captured.getPolarAngle().toFixed(3):null,azimuth:captured?+captured.getAzimuthalAngle().toFixed(3):null,target:captured?captured.target.toArray().map(v=>+v.toFixed(2)):null,view:VIEW}},
 };
}
