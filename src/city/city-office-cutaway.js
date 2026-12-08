import * as THREE from 'three';
// Only context fragments inside a camera-aligned prism in front of the office
// are removed. Preserve lower floors, unrelated geometry and original materials.
export function officeCutPlanes(camera,root,width,depth,storey){
 camera.updateMatrixWorld(true);
 const right=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,0).normalize(),up=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,1).normalize(),toward=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,2).normalize();
 const points=[];let near=Infinity;
 for(const x of [-width/2,width/2])for(const y of [.12,Math.min(storey,2.25)])for(const z of [-depth/2,depth/2]){
  const p=new THREE.Vector3(x,y,z).add(root);
  points.push([right.dot(p),up.dot(p)]);near=Math.min(near,toward.dot(p));
 }
 // Convex hull of the projected office volume, rather than a screen rectangle.
 points.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
 const half=ps=>{const h=[];for(const p of ps){while(h.length>1&&cross(h[h.length-2],h[h.length-1],p)<=1e-8)h.pop();h.push(p)}h.pop();return h};
 const hull=half(points).concat(half([...points].reverse())),planes=[];
 for(let i=0;i<hull.length;i++){const a=hull[i],b=hull[(i+1)%hull.length],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);if(l<1e-8)continue;
  const nx=dy/l,ny=-dx/l,normal=right.clone().multiplyScalar(nx).addScaledVector(up,ny);
  planes.push(new THREE.Plane(normal,-nx*a[0]-ny*a[1]-.06));
 }
 // Box silhouette has at most six edges. Duplicate planes at exact axial
 // angles to keep the shader variant stable when orbiting.
 while(planes.length<6)planes.push(planes[0].clone());
 planes.push(new THREE.Plane(toward.clone().negate(),near-.06),new THREE.Plane(new THREE.Vector3(0,-1,0),root.y+.12));
 return planes;
}
export function createOfficeCutaway({scene,root,tower,renderer,width,depth,storey}){
 const candidates=[],active=new Map(),planes=[],direction=new THREE.Vector3();let last=0;
 const belongs=(o,a)=>{for(let p=o;p;p=p.parent)if(p===a)return true;return false};
 const visible=o=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true};
 function gather(){
  restore();scene.updateMatrixWorld(true);candidates.length=0;
  scene.traverse(o=>{
   if(!o.isMesh||o.isInstancedMesh||belongs(o,root)||belongs(o,tower)||!visible(o))return;
   const mats=Array.isArray(o.material)?o.material:[o.material];
   if(!mats.some(m=>m.visible!==false)||mats.some(m=>m.clippingPlanes?.length))return;
   if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
   const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
   if(b.max.y<root.position.y+.12||b.distanceToPoint(root.position)>70)return;
   candidates.push({o,b});
  });direction.set(0,0,0);last=0;
 }
 function restoreOne(o,v){o.material=v.original;for(const m of v.clones)m.dispose();active.delete(o);}
 function restore(){for(const [o,v] of active)restoreOne(o,v);if(planes.length)renderer.shadowMap.needsUpdate=true;planes.length=0;candidates.length=0;}
 function update(camera,force=false){
  if(!camera)return;
  const dir=camera.getWorldDirection(new THREE.Vector3()),now=performance.now();
  if(!force&&(now-last<150||dir.distanceToSquared(direction)<.00008))return;
  last=now;direction.copy(dir);
  const next=officeCutPlanes(camera,root.position,width,depth,storey);
  if(!planes.length)planes.push(...next);else next.forEach((p,i)=>planes[i].copy(p));
  // Conservative bounding-box/prism overlap; no clipping of anything outside the prism.
  const wanted=new Set(),v=new THREE.Vector3();
  for(const {o,b} of candidates){if(!visible(o))continue;
   if(planes.every(p=>p.distanceToPoint(v.set(p.normal.x>=0?b.min.x:b.max.x,p.normal.y>=0?b.min.y:b.max.y,p.normal.z>=0?b.min.z:b.max.z))<=0))wanted.add(o);
  }
  for(const [o,s] of active)if(!wanted.has(o))restoreOne(o,s);
  for(const o of wanted){if(active.has(o))continue;const original=o.material,ms=Array.isArray(original)?original:[original];
   const clones=ms.map(m=>{const c=m.clone();c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;c.clippingPlanes=planes;c.clipIntersection=true;c.clipShadows=true;c.needsUpdate=true;return c});
   o.material=Array.isArray(original)?clones:clones[0];active.set(o,{original,clones});
  }
  renderer.shadowMap.needsUpdate=true;
 }
 return {gather,update,restore,get count(){return active.size}};
}
