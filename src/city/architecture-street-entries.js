import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Close-up fittings aligned to the existing GLB panes. Illustrative entry
// details, not verified positions of real doors. Preserve glass/room shader.
const specs=[
 {name:'DIG · historic limestone facade',glass:'Shop glass',trim:0x9c9b93,bottom:.52,top:2.52,bay:1},
 {name:'Popeyes · historic buff facade',glass:'Shop glass',trim:0x463c37,bottom:.43,top:2.38,bay:1},
 {name:'18 East 23rd Street · reference facade',glass:'Retail glass',trim:0x443c3a,bottom:.86,top:2.67,bay:2}
];
export function buildStreetEntryDetails(scene){
 const stats={shops:0,entrances:0,triangles:0,drawCalls:0};
 scene.updateMatrixWorld(true);
 const hardware=new THREE.MeshStandardMaterial({name:'Historic retail · satin steel',color:0x9fa4a5,metalness:.5,roughness:.43});
 for(const s of specs){
  const root=scene.getObjectByName(s.name);if(!root||root.getObjectByName('Historic retail entry details'))continue;
  let glass;root.traverse(o=>{if(o.isMesh&&o.material?.name===s.glass)glass=o});
  if(!glass)continue;
  const b=new THREE.Box3().setFromObject(glass);
  if(b.isEmpty()||b.min.z<17.15||b.min.z>17.75||b.max.y>3.1)continue;
  const width=b.max.x-b.min.x,cw=(width+.1)/4,x=b.min.x-.05+(s.bay+.5)*cw,z=b.min.z-.04,h=s.top-s.bottom,w=cw-.17;
  if(w<.65||h<1.6)continue;
  const group=new THREE.Group();group.name='Historic retail entry details';
  const frame=new THREE.MeshStandardMaterial({name:'Historic retail · entry frame',color:s.trim,roughness:.63,metalness:.23});
  const buckets=new Map([[frame,[]],[hardware,[]]]),inv=root.matrixWorld.clone().invert();
  function box(m,x,y,z,w,h,d){
   const g=new THREE.BoxGeometry(w,h,d);g.translate(x,y,z);g.applyMatrix4(inv);buckets.get(m).push(g);
  }
  for(const off of [-w/2,0,w/2])box(frame,x+off,s.bottom+h/2,z,.046,h,.07);
  for(const y of [s.bottom+.025,s.top-.025])box(frame,x,y,z,w,.05,.075);
  for(const dx of [-.105,.105]){
   box(hardware,x+dx,1.30,z-.09,.028,.31,.033);
   for(const y of [1.17,1.43])box(hardware,x+dx,y,z-.045,.029,.028,.09);
  }
  // Existing window surround is retained; no geometry extends into the path.
  box(hardware,x,s.bottom+.07,z-.02,w-.08,.09,.04);
  for(const [m,gs] of buckets){const g=mergeGeometries(gs,false);for(const q of gs)q.dispose();if(!g)continue;const mesh=new THREE.Mesh(g,m);mesh.receiveShadow=true;group.add(mesh);stats.triangles+=g.index.count/3;stats.drawCalls++}
  root.add(group);stats.shops++;stats.entrances++;
 }
 return stats;
}
