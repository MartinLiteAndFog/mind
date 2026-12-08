import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Close-up fittings on the existing mapped 24 E 23rd Street podium.
// Door locations and fittings are illustrative, not surveyed entrance positions.
// No glass replacement or edits to the existing analytical room lighting.
export function buildStorefrontDetails(scene){
 const stats={stores:0,entrances:0,transoms:0,triangles:0,drawCalls:0};
 const root=scene.getObjectByName('24 East 23rd · three storefronts');
 if(!root||root.getObjectByName('24 E 23rd · entrance fittings'))return stats;
 let glazing;
 root.traverse(o=>{if(o.isMesh&&o.material?.name==='Window glass dark')glazing=o});
 if(!glazing)return stats;
 scene.updateMatrixWorld(true);
 const bounds=new THREE.Box3().setFromObject(glazing);
 if(bounds.isEmpty()||Math.abs(bounds.min.z-17.454)>.2)return stats;
 // Dimensions from east_23rd_expansion.py. Four bays per storefront.
 const x0=-8.81,x1=10.9,storeWidth=(x1-x0)/3-.055;
 const front=bounds.min.z;
 const inverse=root.matrixWorld.clone().invert();
 const group=new THREE.Group();group.name='24 E 23rd · entrance fittings';
 const frame=new THREE.MeshStandardMaterial({name:'Storefront · dark anodised frame',color:0x40464a,roughness:.65,metalness:.25});
 const satin=new THREE.MeshStandardMaterial({name:'Storefront · satin stainless hardware',color:0x9ca5a7,roughness:.46,metalness:.48});
 const buckets=new Map([[frame,[]],[satin,[]]]);
 const box=(m,x,y,z,w,h,d)=>{
  const g=new THREE.BoxGeometry(w,h,d);g.translate(x,y,z);g.applyMatrix4(inverse);buckets.get(m).push(g);
 };
 for(let i=0;i<3;i++){
  const cx=x0+(i+.5)*(x1-x0)/3,cw=storeWidth/4;
  // Transom subdivides the four tall glass panes at the door-head height.
  for(let j=0;j<4;j++){
   const x=cx+(j-1.5)*cw;
   box(frame,x,2.44,front-.032,cw-.095,.042,.062);
   stats.transoms++;
  }
  // One plausible double-leaf entry in the central bay of each shop.
  const x=cx-.5*cw,w=cw-.12,bottom=.52,top=2.44,h=top-bottom;
  for(const off of [-w/2,0,w/2])box(frame,x+off,bottom+h/2,front-.044,.038,h,.075);
  box(frame,x,bottom+.025,front-.047,w,.05,.075);
  for(const d of [-1,1]){
   const hx=x+d*.115;
   // Vertical pull with two short standoffs; metal depth is real.
   box(satin,hx,1.24,front-.118,.026,.29,.032);
   for(const y of [1.12,1.36])box(satin,hx,y,front-.076,.026,.028,.075);
  }
  box(satin,x,.49,front-.055,w+.06,.028,.15);
  stats.entrances++;stats.stores++;
 }
 for(const [m,gs] of buckets){
  const g=mergeGeometries(gs,false);for(const q of gs)q.dispose();
  if(!g)continue;
  const mesh=new THREE.Mesh(g,m);mesh.receiveShadow=true;mesh.castShadow=false;group.add(mesh);
  stats.triangles+=g.index.count/3;stats.drawCalls++;
 }
 root.add(group);
 return stats;
}
