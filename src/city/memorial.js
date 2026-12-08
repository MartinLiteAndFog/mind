import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// A deliberately small fictional memorial in Mind City, not an actual NYC monument.
export function memorialLocation(paths,boundary,areas,inside,distSeg,clearings){
 const segs=paths.flatMap(p=>p.points.slice(1).map((b,i)=>[p.points[i],b,p.width]));
 let best=null,score=Infinity;
 for(const [a,b,w] of segs){
  const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<2.8)continue;
  for(const t of [.25,.5,.75])for(const side of [-1,1]){
   const off=w/2+1.25,x=a[0]+dx*t-dz/l*off*side,z=a[1]+dz*t+dx/l*off*side;
   if(!inside([x,z],boundary)||areas.some(q=>inside([x,z],q))||clearings.some(q=>Math.hypot(x-q.x,z-q.z)<q.r+6))continue;
   if(boundary.some((p,i)=>distSeg([x,z],p,boundary[(i+1)%boundary.length])<2.5))continue;
   if(segs.some(([p,q,width])=>distSeg([x,z],p,q)<width/2+.8))continue;
   const d=Math.hypot(x+83,z+42);
   if(d<score){score=d;best={x,z,r:1.55,angle:Math.atan2(dz*side,-dx*side)}}
  }
 }
 return best;
}
export function buildMemorial(scene,loc){
 const group=new THREE.Group();group.name='Park sculpture';group.position.set(loc.x,.23,loc.z);group.rotation.y=loc.angle;
 const stone=new THREE.MeshStandardMaterial({color:0x85817a,roughness:.93});
 const bronze=new THREE.MeshStandardMaterial({color:0x62584a,metalness:.65,roughness:.58});
 const patina=new THREE.MeshStandardMaterial({color:0x514f43,metalness:.55,roughness:.72});
 const plate=new THREE.MeshStandardMaterial({color:0x78623f,metalness:.7,roughness:.5});
 const bins=new Map();
 function add(g,m,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){
  const o=new THREE.Object3D();o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,ry,rz);o.updateMatrix();g.applyMatrix4(o.matrix);
  if(!bins.has(m))bins.set(m,[]);bins.get(m).push(g);
 }
 const cube=(m,x,y,z,w,h,d)=>add(new THREE.BoxGeometry(1,1,1),m,x,y,z,w,h,d);
 const oval=(m,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>add(new THREE.SphereGeometry(1,16,12),m,x,y,z,w,h,d,rx,ry,rz);
 cube(stone,0,.065,0,.94,.13,.81);cube(stone,0,.175,0,.80,.09,.69);
 cube(stone,0,.57,0,.61,.70,.54);cube(stone,0,.96,0,.76,.10,.65);
 cube(plate,0,.64,.278,.39,.245,.016);
 // The plaque is deliberately blank at world scale. Its inscription is only revealed on click.
 // Hand-sculpted stylized bust: jacket, collar, neck, jaw, features and swept hair.
 oval(bronze,0,1.10,0,.305,.125,.179);
 oval(bronze,0,1.26,-.012,.259,.23,.145,0,0,.04);
 oval(patina,-.171,1.26,.012,.14,.155,.132,0,0,-.45);
 oval(patina,.17,1.26,.012,.14,.155,.132,0,0,.45);
 oval(bronze,0,1.445,-.006,.095,.152,.091,0,0,.035);
 oval(bronze,.012,1.655,.007,.123,.175,.119,.06,-.07,.04);
 oval(bronze,.012,1.566,.035,.092,.084,.093,.1,0,.02);
 oval(bronze,.015,1.65,.103,.024,.044,.035,-.20);
 oval(bronze,.014,1.604,.117,.037,.011,.013);
 for(const side of [-1,1]){
  oval(bronze,.012+side*.122,1.64,.001,.025,.048,.025,0,0,side*.1);
  oval(patina,.012+side*.046,1.684,.106,.030,.009,.012,0,0,-side*.08);
  oval(bronze,.012+side*.046,1.694,.112,.032,.011,.012,0,0,-side*.1);
  // Raised jacket lapels.
  oval(patina,side*.09,1.30,.125,.043,.115,.021,.0,.0,side*.35);
 }
 oval(patina,.012,1.756,-.012,.13,.10,.125,.06,0,.06);
 for(let i=0;i<6;i++)oval(patina,-.072+i*.029,1.779-i*.004,.045+i*.006,.035,.075,.055,.7,-.3,-.48);
 const targets=[];
 for(const [m,gs] of bins){
  const g=mergeGeometries(gs,false);for(const q of gs)q.dispose();
  if(!g)continue;
  const mesh=new THREE.Mesh(g,m);mesh.castShadow=mesh.receiveShadow=true;mesh.userData.memorial=true;group.add(mesh);targets.push(mesh);
 }
 scene.add(group);
 return {group,targets};
}

