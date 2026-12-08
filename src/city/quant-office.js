import {createOfficeCutaway} from './city-office-cutaway.js';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
// Modeled One Madison floor 4, based on the existing Blender tower's 3 podium
// storeys and 47 upper storeys. Interior is fictional; actual Mind IDs are not.
export const QUANT_OFFICE={id:'city:1087769:L4:quant',level:4,nodeId:'quant',bin:'1087769',floorY:12*.85,center:[1,30.4],width:15.25*.85,depth:16.15*.85,storey:((189.3-5.8-12)/47)*.85};
export const QUANT_DESKS=[{id:'strategien',name:'Strategies',x:-3.7,z:-3.5},{id:'allocation',name:'Allocation',x:3.7,z:-3.5},{id:'live-produkt',name:'Live & Product',x:-3.7,z:1.2},{id:'werkstatt-code-daten-ablage',name:'Research & Code',x:3.7,z:1.2}];
const smooth=t=>t*t*(3-2*t);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function createQuantOffice({scene,tower,renderer,camera,controls,canEnter=()=>true,onState=()=>{},onNode=()=>{}}){
 const q=QUANT_OFFICE,root=new THREE.Group(),w=q.width,d=q.depth,y=q.floorY;
 const cutaway=createOfficeCutaway({scene,root,tower,renderer,width:w,depth:d,storey:q.storey});
 root.name='Quant · One Madison · modeled floor 4';root.position.set(q.center[0],y,q.center[1]);root.visible=false;scene.add(root);
 const materials=new Map(),geo=new THREE.BoxGeometry(1,1,1),cylinder=new THREE.CylinderGeometry(1,1,1,16),sphere=new THREE.SphereGeometry(1,16,12);
 const mat=(color,rough=.8,metal=0)=>{const k=[color,rough,metal].join();if(!materials.has(k))materials.set(k,new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal}));return materials.get(k)};
 const timber=mat(0x9a7350),floor=mat(0xc0ad95),wall=mat(0xe4e1d7),metal=mat(0x3d4748,.48,.35),black=mat(0x22292c),chair=mat(0x56696b),glass=new THREE.MeshPhysicalMaterial({color:0xbad4db,transparent:true,opacity:.22,roughness:.18,metalness:.1,depthWrite:false,side:THREE.DoubleSide});
 const meshes=[],labels=[],targets=[],textures=[];
 const mesh=(g,m,x,Y,z,sx,sy,sz,parent=root)=>{const o=new THREE.Mesh(g,m);o.position.set(x,Y,z);o.scale.set(sx,sy,sz);o.receiveShadow=true;o.castShadow=true;parent.add(o);meshes.push(o);return o};
 const box=(m,x,Y,z,sx,sy,sz,p=root)=>mesh(geo,m,x,Y,z,sx,sy,sz,p);
 const cyl=(m,x,Y,z,r,h,p=root)=>mesh(cylinder,m,x,Y,z,r,h,r,p);
 const screen=(text,subtitle,accent= '#77e2c7')=>{
  const c=document.createElement('canvas');c.width=512;c.height=288;const ctx=c.getContext('2d');ctx.fillStyle='#13242c';ctx.fillRect(0,0,512,288);ctx.fillStyle=accent;ctx.fillRect(0,0,512,8);ctx.font='bold 34px Arial';ctx.fillStyle='#e8f4ef';ctx.fillText(text,24,57);ctx.font='22px Arial';ctx.fillStyle='#a5bcc7';ctx.fillText(subtitle,24,97);ctx.strokeStyle='#40545d';ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(24,128+i*34);ctx.lineTo(488,128+i*34);ctx.stroke()}ctx.font='20px Arial';ctx.fillStyle=accent;ctx.fillText('OPEN MIND NODE  →',24,268);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;textures.push(tx);return new THREE.MeshBasicMaterial({map:tx});
 };
 // Raised floor plate, parquet strips, perimeter glass and open cutaway.
 box(floor,0,.03,0,w,.22,d);
 for(let i=0;i<18;i++)box(mat(i%3===0?0xcbb89d:i%3===1?0xc3b196:0xb9a68c),-w/2+(i+.5)*w/18,.151,0,w/18-.014,.012,d-.08);
 box(wall,0,.32,d/2-.07,w,.34,.14);box(wall,w/2-.07,.32,0,.14,.34,d);
 for(const side of ['z','x']){
  const len=side==='z'?w:d,N=Math.round(len/1.2);
  for(let i=0;i<N;i++){const a=-len/2+(i+.5)*len/N;if(side==='z'){box(glass,a,1.49,d/2-.07,len/N-.035,2.0,.045);box(metal,a-len/N/2,1.48,d/2-.07,.045,2.6,.09)}else{box(glass,w/2-.07,1.49,a,.045,2,len/N-.035);box(metal,w/2-.07,1.48,a-len/N/2,.09,2.6,.045)}}
 }
 // Four real Quant work areas: paired monitors, task chairs, drawers, books.
 for(const desk of QUANT_DESKS){
  const g=new THREE.Group();g.position.set(desk.x,.16,desk.z);root.add(g);g.rotation.y=Math.PI;g.userData.nodeId=desk.id;
  box(mat(0x627578),0,.014,0,4,.028,3.8,g);
  box(timber,0,.77,0,2.75,.10,1.05,g);
  for(const x of [-1.23,1.23])for(const z of [-.42,.42])box(metal,x,.37,z,.065,.72,.065,g);
  box(wall,1.05,.34,0,.47,.63,.88,g);for(const h of [.20,.41,.62])box(metal,1.05,h,.455,.18,.025,.025,g);
  for(const [i,x] of [-.68,.64].entries()){box(black,x,1.12,-.33,1.15,.66,.085,g);box(screen(i? 'MIND / QUANT':desk.name,i?'Live node workspace':'Connected Mind node'),x,1.12,-.282,1.08,.60,.012,g);box(metal,x,.85,-.33,.06,.19,.06,g);box(metal,x,.834,-.30,.42,.035,.28,g)}
  box(black,-.23,.84,.23,.62,.028,.21,g);box(black,.37,.84,.23,.12,.028,.19,g);box(wall,-.85,.85,.27,.25,.033,.31,g);
  const c=new THREE.Group();c.position.set(0,0,1.02);g.add(c);box(chair,0,.48,0,.56,.11,.52,c);box(chair,0,.79,.24,.55,.57,.10,c);cyl(metal,0,.25,0,.055,.42,c);for(let i=0;i<5;i++){const a=i*Math.PI*2/5;const leg=box(metal,Math.sin(a)*.16,.09,Math.cos(a)*.16,.055,.045,.36,c);leg.rotation.y=a}
  const hit=box(new THREE.MeshBasicMaterial({visible:false}),0,.75,.35,3.4,1.65,2.5,g);hit.userData.nodeId=desk.id;targets.push(hit);
  labels.push({id:desk.id,position:new THREE.Vector3(desk.x,1.65,desk.z+.45)});
 }
 // Meeting table, wall display, library, lounge and planters.
 box(timber,0,.77,4.7,3.9,.12,1.55);for(const x of [-1.6,1.6])box(metal,x,.38,4.7,.11,.75,1.25);
 for(const x of [-1.2,0,1.2])for(const z of [3.6,5.8]){box(chair,x,.49,z,.55,.11,.55);box(chair,x,.78,z+(z>4.7?.23:-.23),.55,.50,.09);for(const a of [-.20,.20])for(const b of [-.20,.20])box(metal,x+a,.25,z+b,.04,.48,.04)}
 box(black,0,1.8,d/2-.31,4.2,1.4,.15);box(screen('QUANT','Strategies · Allocation · Live · Research'),0,1.8,d/2-.40,4.04,1.24,.014);
 // screen on inner side faces -Z; double-sided screen material not needed for a box.
 box(wall,-w/2+.12,1.04,4.2,.12,2.02,2.7);for(const z of [2.91,5.49])box(wall,-w/2+.58,1.04,z,1.02,2.02,.12);for(let i=0;i<5;i++){box(timber,-w/2+.58,.18+i*.46,4.2,1.02,.06,2.7);if(i<4)for(let j=0;j<7;j++)box(mat([0x405e65,0x806950,0xb4a991,0x667778][(i+j)%4]),-w/2+.62,.36+i*.46,3.2+j*.29,.44,.28,.19)}
 for(const [x,z] of [[-5.6,-5.7],[5.6,5.7]]){cyl(mat(0x5d5a50),x,.35,z,.29,.45);for(let j=0;j<7;j++){const a=j*2.4;const o=mesh(sphere,mat(0x47724d),x+Math.sin(a)*.20,.79+j*.035,z+Math.cos(a)*.20,.17,.35,.12);o.rotation.z=Math.sin(a)*.7}}
 // Dedicated room light shares the scene, but is off until the office is visible.
 const light=new THREE.HemisphereLight(0xfff7e7,0x7d8f9e,1.0);light.visible=false;root.add(light);
 const key=new THREE.DirectionalLight(0xfff0d7,1.3);key.position.set(-5,9,-7);key.visible=false;key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.1,far:40});key.shadow.camera.layers.set(4);key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.018;key.shadow.bias=-.0002;key.target.position.set(0,0,0);root.add(key.target);root.add(key);
 // Layer 4 is used only at the final room view, so exterior geometry cannot occlude
 // the desk. The same geometry is present in layer 0 throughout the flight.
 root.traverse(o=>o.layers.enable(4));light.layers.set(4);key.layers.set(4);
 const outline=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w+.22,q.storey+.04,d+.22)),new THREE.LineBasicMaterial({color:0x79f8cf,transparent:true,opacity:.95,depthTest:false}));
 outline.position.set(q.center[0],y+q.storey/2,q.center[1]);outline.renderOrder=999;outline.visible=false;scene.add(outline);
 const band=new THREE.Box3(new THREE.Vector3(q.center[0]-w/2,y,q.center[1]-d/2),new THREE.Vector3(q.center[0]+w/2+3.1,y+q.storey,q.center[1]+d/2));
 let state='idle',saved=null,elapsed=0,fadeMaterials=[],originals=[],lowerMeshes=[],lowerMaterials=[],fade=-1,roomControls=null,viewCamera=null,contextMeshes=[],occluders=new Map(),lastCull=0,lastCullDirection=new THREE.Vector3();
 const startPos=new THREE.Vector3(),startTarget=new THREE.Vector3(),endTarget=root.position.clone().add(new THREE.Vector3(0,.35,0));
 const endDir=new THREE.Vector3(-1,.68,-1).normalize();let startZoom=1,endZoom=1,returnDir=endDir.clone(),returnDistance=27,returnZoom=1;
 const notify=()=>onState(state);
 function startFade(){
  originals=[];fadeMaterials=[];lowerMeshes=[];lowerMaterials=[];const upperMap=new Map(),lowerMap=new Map();
  const upperPlane=new THREE.Plane(new THREE.Vector3(0,1,0),-y),lowerPlane=new THREE.Plane(new THREE.Vector3(0,-1,0),y);
  renderer.localClippingEnabled=true;
  const candidates=[];tower.traverse(o=>{if(o.isMesh&&o.material?.visible!==false)candidates.push(o)});
  for(const o of candidates){const ms=Array.isArray(o.material)?o.material:[o.material];
   const lower=ms.map(m=>{if(!lowerMap.has(m)){const c=m.clone();c.clippingPlanes=[lowerPlane];c.clipShadows=true;c.needsUpdate=true;lowerMap.set(m,c);lowerMaterials.push(c)}return lowerMap.get(m)});
   const upper=ms.map(m=>{if(!upperMap.has(m)){const c=m.clone();c.clippingPlanes=[upperPlane];c.clipShadows=true;c.transparent=true;c.depthWrite=false;c.opacity=1;if('transmission'in c)c.transmission=0;c.needsUpdate=true;upperMap.set(m,c);fadeMaterials.push(c)}return upperMap.get(m)});
   const base=o.clone(false);base.material=Array.isArray(o.material)?lower:lower[0];base.name='Quant retained lower tower';o.parent.add(base);lowerMeshes.push(base);
   originals.push({o,material:o.material,castShadow:o.castShadow,visible:o.visible});o.material=Array.isArray(o.material)?upper:upper[0];o.castShadow=false;
  }fade=-1;renderer.shadowMap.needsUpdate=true;
 }
 function setFade(value){value=clamp(value,0,1);if(Math.abs(value-fade)<.005)return;fade=value;for(const m of fadeMaterials)m.opacity=value;for(const v of originals)v.o.visible=value>.008&&v.visible}
 function restoreTower(){for(const v of originals){v.o.material=v.material;v.o.castShadow=v.castShadow;v.o.visible=v.visible}for(const m of [...fadeMaterials,...lowerMaterials])m.dispose();for(const o of lowerMeshes)o.removeFromParent();originals=[];fadeMaterials=[];lowerMeshes=[];lowerMaterials=[];tower.visible=saved?.towerVisible??true;renderer.localClippingEnabled=saved?.clipping??false;renderer.shadowMap.needsUpdate=true}
 function gatherContext(){cutaway.gather()}
 function restoreContext(){cutaway.restore()}
 function updateContext(force=false){cutaway.update(viewCamera,force)}
 function restore(){if(!saved)return;restoreContext();roomControls?.dispose();roomControls=null;restoreTower();root.visible=false;light.visible=key.visible=false;camera.position.copy(saved.position);camera.quaternion.copy(saved.quaternion);camera.zoom=saved.zoom;camera.near=saved.near;camera.far=saved.far;controls.target.copy(saved.target);controls.enabled=saved.enabled;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);saved=null;viewCamera=null;state='idle';notify()}
 function begin(){if(state!=='idle'||!canEnter())return false;
  saved={position:camera.position.clone(),quaternion:camera.quaternion.clone(),target:controls.target.clone(),zoom:camera.zoom,near:camera.near,far:camera.far,enabled:controls.enabled,towerVisible:tower.visible,clipping:renderer.localClippingEnabled};
  controls.enabled=false;outline.visible=false;startPos.copy(camera.position);startTarget.copy(controls.target);startZoom=camera.zoom;endZoom=(camera.top-camera.bottom)/20;elapsed=0;root.visible=true;startFade();setFade(1);state='approaching';notify();return true;
 }
 function update(dt){
  if(state==='inside'){roomControls?.update();updateContext();return}
  if(state!=='approaching'&&state!=='returning')return;
  elapsed+=dt;const fraction=Math.min(1,elapsed/1.5),k=smooth(fraction),u=state==='returning'?1-k:k;
  controls.target.lerpVectors(startTarget,endTarget,u);
  const startDir=startPos.clone().sub(startTarget),dist=startDir.length(),returning=state==='returning',dir=startDir.normalize().lerp(returning?returnDir:endDir,u).normalize();
  const distance=Math.exp(Math.log(Math.max(1,dist))*(1-u)+Math.log(returning?returnDistance:27)*u);
  camera.position.copy(controls.target).addScaledVector(dir,distance);camera.zoom=Math.exp(Math.log(startZoom)*(1-u)+Math.log(returning?returnZoom:endZoom)*u);
  camera.near=Math.max(.05,Math.min(saved.near,distance*.06));camera.far=Math.max(saved.far,6000);camera.lookAt(controls.target);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
  setFade(1-smooth(clamp(u/.8,0,1)));
  if(fraction<1)return;
  if(state==='returning'){restore();return}
  viewCamera=camera.clone();viewCamera.layers.enable(4);viewCamera.near=.03;viewCamera.far=300;viewCamera.updateProjectionMatrix();
  roomControls=new OrbitControls(viewCamera,renderer.domElement);roomControls.target.copy(endTarget);roomControls.minZoom=endZoom*.65;roomControls.maxZoom=endZoom*2.4;roomControls.minPolarAngle=.55;roomControls.maxPolarAngle=1.14;roomControls.enablePan=false;roomControls.enableDamping=true;roomControls.update();
  light.visible=key.visible=true;gatherContext();updateContext(true);renderer.shadowMap.needsUpdate=true;state='inside';notify();
 }
 function close(immediate=false){if(state==='idle')return false;if(immediate||state!=='inside'){restore();return true}returnDir.copy(viewCamera.position).sub(endTarget);returnDistance=returnDir.length();returnDir.normalize();returnZoom=viewCamera.zoom;roomControls?.dispose();roomControls=null;const oldCamera=viewCamera;viewCamera=null;elapsed=0;state='returning';onState(state,oldCamera);restoreContext();light.visible=key.visible=false;return true}
 const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),hitPoint=new THREE.Vector3();
 function rayAt(x,z,cam){const r=renderer.domElement.getBoundingClientRect();ndc.set((x-r.left)/r.width*2-1,-(z-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam);return ray}
 function hover(x,z){if(state!=='idle'||!canEnter()){outline.visible=false;return false}outline.visible=!!rayAt(x,z,camera).ray.intersectBox(band,hitPoint);return outline.visible}
 function pick(x,z){if(state!=='inside')return null;const r=rayAt(x,z,viewCamera);r.layers.enableAll();const hit=r.intersectObjects(targets,false)[0];if(hit){onNode(hit.object.userData.nodeId);return hit.object.userData.nodeId}return null}
 function resize(){if(viewCamera){viewCamera.left=camera.left;viewCamera.right=camera.right;viewCamera.top=camera.top;viewCamera.bottom=camera.bottom;viewCamera.updateProjectionMatrix()}}
 return {begin,update,close,hover,clearHover(){outline.visible=false},pick,resize,root,band,labels,get state(){return state},get active(){return state!=='idle'},get camera(){return viewCamera||camera},get stats(){return {state,visible:root.visible,towerVisible:tower.visible,retainedMeshes:lowerMeshes.length,occluders:cutaway.count,fade,desks:targets.length,floor:q.level,materialsRestored:!originals.length,triangles:meshes.reduce((n,o)=>n+(o.geometry.index?.count??o.geometry.attributes.position.count)/3,0)}}};
}

