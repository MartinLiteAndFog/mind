import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Roof equipment is architectural interpretation, not surveyed rooftop inventory.
// Never place props on the monochrome context or landmark crowns.
const configs={
 '1016300':{type:'historic',units:3,tank:true,deck:false},
 '1016301':{type:'historic',units:3,tank:true,deck:false},
 '1016302':{type:'historic',units:3,tank:false,deck:false},
 '1016303':{type:'historic',units:5,tank:true,deck:false},
 '1016304':{type:'modern',units:5,tank:false,deck:false},
 '1016296':{type:'low',units:2,tank:false,deck:false},
 '1016295':{type:'low',units:1,tank:false,deck:false},
 '1016294':{type:'historic',units:3,tank:true,deck:false},
 '1016280':{type:'historic',units:3,tank:true,deck:true},
 '1016283':{type:'historic',units:3,tank:false,deck:true},
 '1088910':{type:'modern',units:6,tank:false,deck:false},
 '1088749':{type:'modern',units:5,tank:false,deck:true}
};
export function buildRoofscape(scene,buildings,clickable,inside,distSeg){
 const group=new THREE.Group();group.name='Core district rooftop equipment';
 const materials={};
 function mat(name,color,roughness=.85,metalness=0){
  const m=new THREE.MeshStandardMaterial({name:'Roof equipment · '+name,color,roughness,metalness});materials[name]=m;return m
 }
 const metal=mat('galvanized',0x969b98,.72,.28),dark=mat('grille',0x343b3c,.88,.15),steel=mat('structural steel',0x596062,.76,.35),wood=mat('weathered cedar',0x7e6952,.94),woodLight=mat('cedar staves',0x93806a,.92),stone=mat('coping',0x777873,.92),deck=mat('terrace boards',0x857663,.92),leaf=mat('plantings',0x4b6245,.94),vent=mat('flashing',0xb1b1aa,.82,.16);
 const bins=new Map(),tmp=new THREE.Object3D();
 const stats={buildings:0,units:0,tanks:0,vents:0,terraces:0,triangles:0,drawCalls:0,perBuilding:{}};
 const ray=new THREE.Raycaster(),down=new THREE.Vector3(0,-1,0),origin=new THREE.Vector3(),normal=new THREE.Vector3();
 function add(g,m,x,y,z,sx=1,sy=1,sz=1,ry=0){
  tmp.position.set(x,y,z);tmp.rotation.set(0,ry,0);tmp.scale.set(sx,sy,sz);tmp.updateMatrix();g.applyMatrix4(tmp.matrix);
  if(!bins.has(m))bins.set(m,[]);bins.get(m).push(g);
 }
 function box(m,x,y,z,w,h,d,ry=0){add(new THREE.BoxGeometry(1,1,1),m,x,y,z,w,h,d,ry)}
 function cyl(m,x,y,z,r,h,rTop=r,n=12){add(new THREE.CylinderGeometry(rTop,r,h,n),m,x,y,z)}
 function sphere(m,x,y,z,w,h,d){add(new THREE.IcosahedronGeometry(1,1),m,x,y,z,w,h,d)}
 function ac(x,y,z,w,d){
  box(steel,x,y+.09,z,w*.94,.18,d*.91);box(metal,x,y+.51,z,w,.73,d);
  box(metal,x,y+.91,z,w+.07,.08,d+.07);
  // Large circular fan with radial blades and separate protective bars.
  const fans=w>1.8?2:1,rr=Math.min(d*.34,w/fans*.35);
  for(let i=0;i<fans;i++){
   const fx=x+(i-(fans-1)/2)*w/fans;
   cyl(dark,fx,y+.967,z,rr,.033,rr,12);
   for(let j=0;j<5;j++){const a=j*Math.PI*2/5;box(steel,fx+Math.cos(a)*rr*.37,y+.993,z-Math.sin(a)*rr*.37,rr*.63,.027,rr*.14,a+.42)}
   for(let j=-2;j<=2;j++){const zz=j*rr*.30,hw=Math.sqrt(rr*rr-zz*zz)*2;box(metal,fx,y+1.018,z+zz,hw,.019,.018)}
  }
  for(const s of [-1,1]){
   box(dark,x,y+.52,z+s*(d/2+.011),w*.84,.40,.025);
   for(let j=0;j<7;j++)box(metal,x,y+.35+j*.055,z+s*(d/2+.029),w*.82,.025,.025);
  }
  stats.units++;
 }
 function tank(x,y,z,r){
  const h=r*1.72,base=y+.78;
  for(const dx of [-.67,.67])for(const dz of [-.67,.67])box(steel,x+dx*r,y+.42,z+dz*r,.10,.84,.10);
  box(steel,x,y+.80,z,r*1.82,.12,r*1.82);
  cyl(wood,x,base+h/2,z,r,h,r,16);
  for(let i=0;i<16;i++){const a=i*Math.PI/8;box(woodLight,x+Math.cos(a)*r,base+h/2,z+Math.sin(a)*r,.035,h*.98,.045,-a)}
  for(const h0 of [.16,.5,.84])cyl(dark,x,base+h*h0,z,r+.035,.046,r+.035,16);
  cyl(steel,x,base+h+.18,z,r+.09,.38,.16,16);
  cyl(vent,x+r*.6,y+.37,z-r*.45,.055,.74);
  stats.tanks++;
 }
 function chimney(x,y,z){
  box(stone,x,y+.31,z,.47,.62,.49);box(vent,x,y+.66,z,.61,.09,.63);
  cyl(dark,x,y+.86,z,.18,.35);cyl(vent,x,y+1.06,z,.27,.11,.21);
  stats.vents++;
 }
 function terrace(x,y,z,w,d){
  box(deck,x,y+.055,z,w,.11,d);
  for(let j=1;j<Math.floor(d/.29);j++)box(wood,x,y+.117,z-d/2+j*.29,w-.08,.018,.023);
  for(const side of [-1,1]){
   const zz=z+side*(d/2-.23);
   for(const xx of [x-w*.31,x+w*.31]){
    box(stone,xx,y+.28,zz,.78,.45,.43);
    for(let i=0;i<3;i++)sphere(leaf,xx+(i-1)*.19,y+.61,zz,.19,.23,.17);
   }
  }
  for(const dx of [-.65,.65]){
   box(steel,x+dx,y+.43,z,.065,.75,.065);
   box(woodLight,x+dx,y+.83,z,.66,.085,.68);
   box(wood,x+dx,y+.38,z+.64,.39,.07,.35);
   for(const a of [-1,1])box(steel,x+dx+a*.15,y+.20,z+.64,.045,.36,.25);
  }
  stats.terraces++;
 }
 scene.updateMatrixWorld(true);
 for(const b of buildings){
  const id=String(b.props.BIN),cfg=configs[id];if(!cfg||b.massing)continue;
  const objects=clickable.filter(o=>o.userData.buildingBin===id&&o.isMesh&&o.material?.visible!==false);
  const roofs=objects.filter(o=>!Array.isArray(o.material)&&/^(Roof|Roof membrane|Tower roof|IBM roof)$/i.test(o.material.name));
  if(!roofs.length)continue;
  const roofSides=roofs.map(o=>[o.material,o.material.side]);for(const [m] of roofSides)m.side=THREE.DoubleSide;
  const bounds=new THREE.Box3();for(const o of roofs)bounds.expandByObject(o);
  if(bounds.isEmpty())continue;
  const minX=Math.max(bounds.min.x,Math.min(...b.ring.map(p=>p[0]))),maxX=Math.min(bounds.max.x,Math.max(...b.ring.map(p=>p[0])));
  const minZ=Math.max(bounds.min.z,Math.min(...b.ring.map(p=>p[1]))),maxZ=Math.min(bounds.max.z,Math.max(...b.ring.map(p=>p[1])));
  // Exact flat surfaces in the model, including stepped roof levels. A prop must
  // fit entirely on one level, with a clear 0.6m edge buffer.
  const candidates=[],used=[];
  function surface(x,z){
   origin.set(x,bounds.max.y+5,z);ray.set(origin,down);
   const hit=ray.intersectObjects(roofs,false)[0];if(!hit?.face)return null;
   normal.copy(hit.face.normal).transformDirection(hit.object.matrixWorld);
   if(Math.abs(normal.y)<.98)return null;
   return hit.point.y;
  }
  function fit(x,z,w,d){
   const h=surface(x,z);if(h===null)return null;
   if(used.some(q=>Math.abs(q.x-x)<(q.w+w)/2+.44&&Math.abs(q.z-z)<(q.d+d)/2+.44))return null;
   for(const a of [-1,1])for(const c of [-1,1]){
    const xx=x+a*(w/2+.32),zz=z+c*(d/2+.32);
    if(!inside([xx,zz],b.ring))return null;
    const hy=surface(xx,zz);if(hy===null||Math.abs(h-hy)>.045)return null;
   }
   // Existing parapets and technical boxes may occupy part of the footprint.
   for(const [xx,zz] of [[x,z],[x-w*.38,z-d*.38],[x+w*.38,z+d*.38],[x-w*.38,z+d*.38],[x+w*.38,z-d*.38]]){
    origin.set(xx,bounds.max.y+6,zz);ray.set(origin,down);
    const top=ray.intersectObjects(objects,false)[0];if(top&&top.point.y>h+.12)return null;
   }
   return h+.022;
  }
  for(let x=minX+1.4;x<maxX-1.0;x+=1.55)for(let z=minZ+1.4;z<maxZ-1.0;z+=1.55){
   const h=surface(x,z);if(h===null)continue;
   if(b.ring.some((a,i)=>distSeg([x,z],a,b.ring[(i+1)%b.ring.length])<1.1))continue;
   // Deterministic varied placement: prefer rear half, without clustering in one spot.
   const k=Math.sin(x*17.73+z*4.29+Number(id))*.5+.5;
   candidates.push({x,z,h,rank:k+(cfg.type==='modern'?h*.002:(z-minZ)/Math.max(1,maxZ-minZ)*.25)});
  }
  candidates.sort((a,b)=>b.rank-a.rank);
  const start=[stats.units,stats.tanks,stats.vents,stats.terraces];
  function place(w,d,fn,prefer=()=>true){
   for(const c of candidates){if(!prefer(c))continue;const y=fit(c.x,c.z,w,d);if(y===null)continue;used.push({...c,w,d});fn(c.x,y,c.z,w,d);return true}
   return false;
  }
  if(cfg.deck)place(3.9,3.8,terrace,c=>c.h<bounds.max.y-2||id==='1016280'||id==='1016283');
  if(cfg.tank)place(2.5,2.5,(x,y,z)=>tank(x,y,z,.99));
  for(let i=0;i<cfg.units;i++){
   const w=cfg.type==='modern'?2.8:1.55+(i%2)*.55,d=cfg.type==='modern'?1.65:1.25;
   if(!place(w,d,ac))break;
  }
  for(let i=0;i<Math.min(4,cfg.units);i++)if(!place(.72,.72,chimney))break;
  for(const [m,side] of roofSides)m.side=side;
  const count=[stats.units-start[0],stats.tanks-start[1],stats.vents-start[2],stats.terraces-start[3]];
  if(count.some(n=>n>0)){stats.buildings++;stats.perBuilding[id]={units:count[0],tanks:count[1],vents:count[2],terraces:count[3]}}
 }
 for(const [m,gs] of bins){
  const g=mergeGeometries(gs,false);for(const q of gs)q.dispose();if(!g)continue;
  const mesh=new THREE.Mesh(g,m);mesh.castShadow=mesh.receiveShadow=true;mesh.userData.roofEquipment=true;group.add(mesh);
  stats.triangles+=(g.index?.count??g.attributes.position.count)/3;stats.drawCalls++;
 }
 scene.add(group);return {group,stats};
}

