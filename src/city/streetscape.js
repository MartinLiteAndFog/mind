import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// All dimensions in actual meters, then scaled to city coordinates.
export function buildNYCStreets(scene,layout){
 const S=.85,base=.40,buckets=new Map(),lampMats=[],signalMats=[];
 const M=(color,rough=.72,metal=.12)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
 const metal=M(0x747e83,.64,.48),dark=M(0x252d31,.65,.25),yellow=M(0xc89135,.56,.14),concrete=M(0x96948b,.94,0),white=M(0xe4e9e3,.6,0);
 const boxGeo=new THREE.BoxGeometry(1,1,1),cylGeo=new THREE.CylinderGeometry(1,1,1,10);
 const poles=[], signs=[],lampPoints=[];
 const g=new THREE.Group();g.name='NYC signals and curved street lamps';scene.add(g);
 function mesh(geo,mat,x,y,z,sx,sy,sz,quat=null){
  const ob=new THREE.Mesh(geo,mat);ob.position.set(x,y,z);ob.scale.set(sx,sy,sz);if(quat)ob.quaternion.copy(quat);
  ob.updateMatrix();let a=buckets.get(mat);if(!a)buckets.set(mat,a=[]);a.push(geo.clone().applyMatrix4(ob.matrix));
 }
 function box(mat,x,y,z,w,h,d,angle=0){mesh(boxGeo,mat,x,y,z,w,h,d,new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),angle))}
 function tube(mat,a,b,r1=.07,r2=r1){
  const p=new THREE.Vector3(...a),q=new THREE.Vector3(...b),v=q.clone().sub(p),mid=p.clone().add(q).multiplyScalar(.5);
  const ge=r1===r2?cylGeo:new THREE.CylinderGeometry(r2/r1,1,1,10);
  mesh(ge,mat,mid.x,mid.y,mid.z,r1,v.length(),r1,new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize()));
 }
 function line(mat,pts,r=.045){
  const curve=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));
  const geo=new THREE.TubeGeometry(curve,Math.max(6,pts.length*3),r,6,false);
  mesh(geo,mat,0,0,0,1,1,1);
 }
 const led=(color)=>{const m=M(color,.42,.0);m.emissive.set(color);m.emissiveIntensity=.0;return m};
 const lamp=led(0xffe6bf);lampMats.push(lamp);
 const lenses={x:[led(0xc5251c),led(0xe4ad1b),led(0x11af65)],z:[led(0xc5251c),led(0xe4ad1b),led(0x11af65)]};
 const visors=new THREE.CylinderGeometry(.132*S,.132*S,.24*S,12,1,true,0,Math.PI*2);
 const faceGeo=new THREE.CircleGeometry(.107*S,12);
 function head(x,y,z,angle,axis){
  // three yellow housings with real tubular visors, lamps recessed into them.
  const forward=new THREE.Vector3(Math.sin(angle),0,Math.cos(angle));const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2,angle,0,'YXZ'));
  box(yellow,x,y,z,.30*S,.97*S,.24*S,angle);
  for(let i=0;i<3;i++){
   const h=y+(.32-i*.32)*S;
   mesh(visors,yellow,x+forward.x*.17*S,h,z+forward.z*.17*S,1,1,1,q);
   const disk=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),angle);
   mesh(faceGeo,lenses[axis][i],x+forward.x*.13*S,h,z+forward.z*.13*S,1,1,1,disk);
  }
 }
 const texCache=new Map();
 function plaque(text,w,h,color,fg){
  const key=[text,w,h,color,fg].join('|');if(texCache.has(key))return texCache.get(key);
  const c=document.createElement('canvas');c.width=512;c.height=Math.max(96,Math.round(512*h/w));const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,c.width,c.height);ctx.strokeStyle=fg;ctx.lineWidth=5;ctx.strokeRect(4,4,c.width-8,c.height-8);ctx.fillStyle=fg;ctx.font='bold '+Math.floor(c.height*.52)+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,c.width/2,c.height/2,c.width-24);
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const mat=new THREE.MeshStandardMaterial({map:tex,roughness:.7,side:THREE.DoubleSide});texCache.set(key,mat);return mat;
 }
 function sign(text,x,y,z,angle,w=2.15*S,h=.43*S,color='#246b57',fg='#ffffff'){
  const ob=new THREE.Mesh(new THREE.PlaneGeometry(w,h),plaque(text,w,h,color,fg));ob.position.set(x,y,z);ob.rotation.y=angle;g.add(ob);signs.push(ob);
 }
 const pedMats={};
 for(const axis of ['x','z'])for(const kind of ['stop','walk']){
  const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#121518';ctx.fillRect(0,0,128,128);
  ctx.strokeStyle=ctx.fillStyle=kind==='stop'?'#ff6a31':'#f4f4e3';ctx.lineCap='round';ctx.lineWidth=11;
  if(kind==='stop'){ctx.fillRect(43,54,42,45);for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(48+i*11,66);ctx.lineTo(48+i*11,25+(i===0?10:0));ctx.stroke()}ctx.beginPath();ctx.moveTo(47,76);ctx.lineTo(29,55);ctx.stroke()}
  else{ctx.beginPath();ctx.arc(67,23,10,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(65,40);ctx.lineTo(59,73);ctx.lineTo(39,111);ctx.moveTo(59,73);ctx.lineTo(81,108);ctx.moveTo(64,46);ctx.lineTo(37,66);ctx.moveTo(64,46);ctx.lineTo(92,59);ctx.stroke()}
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;pedMats[axis+kind]=tx;
 }
 const pedMaterials={x:new THREE.MeshBasicMaterial({map:pedMats.xstop}),z:new THREE.MeshBasicMaterial({map:pedMats.zstop})};
 function pedestrian(x,y,z,angle,axis){
  box(yellow,x,y,z,.45*S,.45*S,.18*S,angle);
  const q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),angle);
  mesh(new THREE.PlaneGeometry(.365*S,.365*S),pedMaterials[axis],x+Math.sin(angle)*.095*S,y,z+Math.cos(angle)*.095*S,1,1,1,q);
 }
 function streetlamp(x,z,nx,nz,dual=false){
  tube(concrete,[x,base,z],[x,base+.30*S,z],.20*S,.15*S);tube(metal,[x,base+.3*S,z],[x,base+7.25*S,z],.104*S,.063*S);
  for(const d of dual?[1,-1]:[1]){
   const X=nx*d,Z=nz*d;
   line(metal,[[x,base+6.9*S,z],[x+X*.5*S,base+8.05*S,z+Z*.5*S],[x+X*1.7*S,base+8.76*S,z+Z*1.7*S],[x+X*2.9*S,base+8.78*S,z+Z*2.9*S]],.046*S);
   const xx=x+X*3.05*S,zz=z+Z*3.05*S,angle=Math.atan2(X,Z);
   box(metal,xx,base+8.72*S,zz,.29*S,.15*S,.67*S,angle);
   box(lamp,xx,base+8.64*S,zz,.24*S,.045*S,.52*S,angle);lampPoints.push({x:xx,y:base+8.64*S,z:zz,angle});
  }
  poles.push([x,z]);
 }
 function signalPole(x,z,sx,sz){
  tube(concrete,[x,base,z],[x,base+.22*S,z],.18*S,.14*S);
  tube(metal,[x,base+.22*S,z],[x,base+5.9*S,z],.095*S,.07*S);
  const ax=x-sx*4.8*S,az=z-sz*3.8*S;
  line(metal,[[x,base+5.5*S,z],[x-sx*1.3*S,base+6.15*S,z-sz*.9*S],[ax,base+6.45*S,az]],.058*S);
  tube(yellow,[ax,base+6.45*S,az],[ax,base+5.8*S,az],.041*S);
  head(ax,base+5.42*S,az,sx>0?Math.PI/2:-Math.PI/2,'x');
  head(x,base+4.65*S,z,sz>0?0:Math.PI,'z');
  pedestrian(x+sx*.22*S,base+2.6*S,z,sz>0?0:Math.PI,'z');
  pedestrian(x,base+2.6*S,z+sz*.22*S,sx>0?Math.PI/2:-Math.PI/2,'x');
  sign('Madison Av',x-sx*.70*S,base+5.85*S,z-sz*.45*S,sx>0?Math.PI/2:-Math.PI/2,2.1*S,.36*S);
  sign('E 23 St',x-sx*.4*S,base+5.45*S,z-sz*.65*S,sz>0?0:Math.PI,1.58*S,.34*S);
  box(yellow,x,base+1.15*S,z,.12*S,.23*S,.13*S);
 }
 // Small, intentionally illustrative curb furniture. Shared materials and indexed
 // geometry retain close-up silhouettes without additional calls per object.
 const hydrantBody=M(0x303738,.74,.36),cap=M(0xa6a7a3,.67,.40),basket=M(0x394642,.87,.13);
 const furniture={hydrants:0,baskets:0};
 const ringGeo=new THREE.TorusGeometry(1,.085,6,16);
 const ry=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),Math.PI/2);
 function hydrant(x,z){
  const y=.25;
  tube(hydrantBody,[x,y,z],[x,y+.065,z],.20*S);
  tube(hydrantBody,[x,y+.065,z],[x,y+.61*S,z],.135*S,.12*S);
  tube(cap,[x,y+.61*S,z],[x,y+.72*S,z],.15*S,.10*S);
  tube(cap,[x,y+.72*S,z],[x,y+.77*S,z],.042*S);
  for(const d of [-1,1]){
   tube(hydrantBody,[x,y+.32*S,z],[x+d*.21*S,y+.32*S,z],.072*S);
   tube(cap,[x+d*.21*S,y+.32*S,z],[x+d*.25*S,y+.32*S,z],.083*S);
  }
  furniture.hydrants++;
 }
 function litterBasket(x,z){
  const y=.25,r=.265*S,h=.88*S;
  tube(basket,[x,y,z],[x,y+.045,z],r*.78);
  // Open upper rim, subtle recessed dark liner and tapered wire frame.
  tube(dark,[x,y+.045,z],[x,y+h-.07*S,z],r*.78,r*.88);
  mesh(ringGeo,basket,x,y+h,z,r,r,r,ry);
  mesh(ringGeo,basket,x,y+.10*S,z,r*.81,r*.81,r*.81,ry);
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6,dx=Math.cos(a),dz=Math.sin(a);
   tube(basket,[x+r*.81*dx,y+.10*S,z+r*.81*dz],[x+r*dx,y+h,z+r*dz],.012*S);
  }
  furniture.baskets++;
 }
 const {bx,bz}=layout;
 // Stay between the traffic lane edge and sidewalk boundary; leave the crossings clear.
 for(const [x,side] of [[-54,-1],[27,1],[-28,1],[57,-1]])hydrant(x,bz+side*9.72);
 for(const [x,side] of [[-62,1],[-31,-1],[20,-1],[44,1]])litterBasket(x,bz+side*9.86);
 for(const [z,side] of [[-30,-1],[-55,1]])litterBasket(bx+side*7.85,z);

 for(const sx of [-1,1])for(const sz of [-1,1])signalPole(bx+sx*8.15,bz+sz*9.85,sx,sz);
 // lamps along both curbs, not on road. Mapped centerlines approximated along straight segments.
 for(const x of [-116,-89,-64,-39,18,42,66,100,124])for(const sz of [-1,1])streetlamp(x,bz+sz*10.1,0,-sz,x===-39&&sz===-1);
 for(const z of [-18,-42,-67,-93,-118])for(const sx of [-1,1])streetlamp(bx+sx*8.2,z,-sx,0);
 sign('DELAYED GREEN',bx-10.0,base+5.13*S,bz+10.1,Math.PI/2,1.02*S,.64*S,'#e3e3da','#303332');
 // same material merged for all geometry, irrespective of individual pole.
 for(const [mat,geos] of buckets){const arr=geos.every(a=>a.index)?geos:geos.map(a=>a.index?a.toNonIndexed():a);const geo=mergeGeometries(arr,false);if(!geo)continue;const ob=new THREE.Mesh(geo,mat);ob.castShadow=mat!==lamp&&!Object.values(lenses).flat().includes(mat);ob.receiveShadow=true;g.add(ob);for(const q of arr)q.dispose();for(const q of geos)if(!arr.includes(q))q.dispose()}
 function phase(t){const v=((t%48)+48)%48;return v<21?'xGreen':v<24?'xAmber':v<45?'zGreen':'zAmber'}
 function update(t,night){
  const p=phase(t);
  for(const axis of ['x','z']){
   const state=p===axis+'Green'?2:p===axis+'Amber'?1:0;
   lenses[axis].forEach((m,i)=>{m.emissiveIntensity=i===state?1.8:0;m.color.setHex(i===state?[0xc5251c,0xe4ad1b,0x11af65][i]:[0x291913,0x2d2717,0x10251c][i])});
   pedMaterials[axis].map=pedMats[axis+(state===2?'walk':'stop')];
  }
  lamp.emissiveIntensity=night*2.5+.025;
 }
 return {update,phase,lampPoints,get stats(){return {poles:poles.length,signals:4,signs:signs.length,furniture:{...furniture},vertices:g.children.reduce((sum,o)=>sum+o.geometry.attributes.position.count,0),meshes:g.children.length,triangles:g.children.reduce((sum,o)=>sum+(o.geometry.index?.count??o.geometry.attributes.position.count)/3,0)}}};
}

