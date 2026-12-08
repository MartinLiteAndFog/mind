import {applyNickFace} from './nick-face.js';
import {applyNickHair} from './nick-hair.js';
import * as THREE from 'three';
import {gaitPose} from './pedestrian-motion.js';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const deltaAngle=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
const material=(color,roughness=.7,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const mbox=(parent,m,x,y,z,w,h,d)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);parent.add(o);return o};
const mcyl=(parent,m,x,y,z,r,h)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),m);o.position.set(x,y,z);parent.add(o);return o};

// A bespoke stylized musician, not a scan of Nick Cave. Guitar construction
// is three-dimensional: binding, spruce top, bridge, soundhole, six strings.
export function equipNickCave(p){
 const g=p.g;g.name='Nick Cave · playable character';g.userData.streetAvatar=true;
 const black=material(0x171719,.77),leather=material(0x201c1a,.85),brass=material(0xbab5a5,.34,.65);
 const white=material(0xe1ded7,.82),skin=material(0xd4a28a,.9),dark=material(0x23201e,.85);
 // Fitted suit, contrasting shirt, prominent lapels, cuffs and buttons.
 const shirtShape=new THREE.Shape();shirtShape.moveTo(-.064,.22);shirtShape.lineTo(.064,.22);shirtShape.lineTo(.022,-.13);shirtShape.lineTo(-.022,-.13);shirtShape.closePath();
 const inset=new THREE.Mesh(new THREE.ShapeGeometry(shirtShape),white);inset.position.set(0,1.204,.133);g.add(inset);
 for(const side of [-1,1]){
  const lapel=new THREE.Shape();lapel.moveTo(side*.08,.22);lapel.lineTo(side*.17,.14);lapel.lineTo(side*.12,.064);lapel.lineTo(side*.14,.028);lapel.lineTo(side*.025,-.18);lapel.closePath();
  const mesh=new THREE.Mesh(new THREE.ShapeGeometry(lapel),black);mesh.position.set(0,1.206,.143);g.add(mesh);
 }
 for(let i=0;i<3;i++){const o=mcyl(g,black,0,1.05-i*.083,.14,.012,.008);o.rotation.x=Math.PI/2}
 for(const elbow of p.elbows)mbox(elbow,white,0,-.239,0,.108,.028,.12);
 // Thin diagonal leather guitar strap hugs the jacket, with a buckle.
 const strap=new THREE.Mesh(new THREE.BoxGeometry(.046,.60,.014),leather);strap.position.set(.035,1.16,.155);strap.rotation.z=-.49;g.add(strap);
 const buckle=mbox(g,brass,.075,1.27,.166,.055,.033,.009);buckle.rotation.z=-.49;
 // Individual dark slicked-back hair, a long face and subtle brow lines.
 const head=p.headPivot;
 if(!new URLSearchParams(location.search).has('cOldHair'))applyNickHair(head);
 if(head){
  const sphere=new THREE.SphereGeometry(1,16,10);
  for(const side of [-1,1]){
   const brow=new THREE.Mesh(sphere,dark);brow.position.set(side*.038,.192,.117);brow.scale.set(.023,.0038,.0038);brow.rotation.z=side*.09;head.add(brow);
   const eye=new THREE.Mesh(sphere,material(0x8e8079,.87));eye.position.set(side*.038,.17,.119);eye.scale.set(.012,.004,.0035);head.add(eye);const iris=new THREE.Mesh(sphere,material(0x536a78,.75));iris.position.set(side*.038,.17,.124);iris.scale.set(.0045,.0035,.0018);head.add(iris);
   // Cheekbones are part of the continuous face sculpt, not floating ellipsoids.
  }

 }
 if(!new URLSearchParams(location.search).has('cOldHair'))applyNickFace(head);
 const guitar=new THREE.Group();guitar.name='Six-string acoustic guitar';guitar.position.set(-.018,1.00,-.221);guitar.rotation.set(.02,Math.PI,-.40);g.add(guitar);
 const shape=new THREE.Shape();
 shape.moveTo(0,-.385);shape.bezierCurveTo(-.21,-.388,-.255,-.235,-.215,-.112);
 shape.bezierCurveTo(-.19,-.040,-.115,-.04,-.125,.045);
 shape.bezierCurveTo(-.22,.19,-.13,.263,0,.23);
 shape.bezierCurveTo(.13,.263,.22,.19,.125,.045);
 shape.bezierCurveTo(.115,-.04,.19,-.04,.215,-.112);
 shape.bezierCurveTo(.255,-.235,.21,-.388,0,-.385);
 const wood=material(0x5c2d1b,.49),top=material(0xbf7836,.54),binding=material(0xc9a66e,.65),rosewood=material(0x33231b,.72),hole=material(0x17130f,.98);
 const body=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.087,bevelEnabled:true,bevelSize:.014,bevelThickness:.012,bevelSegments:2,steps:1,curveSegments:18}),wood);body.position.z=-.043;guitar.add(body);
 const rim=new THREE.Mesh(new THREE.ShapeGeometry(shape,22),binding);rim.position.z=.057;rim.scale.set(1.015,1.015,1);guitar.add(rim);
 // Vertex-colored spruce/sunburst gradient, no texture download.
 const faceGeo=new THREE.ShapeGeometry(shape,24),pos=faceGeo.attributes.position,colors=[];
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),rad=Math.hypot(x/.235,(y+.08)/.34);
  const c=new THREE.Color(0xbf7836).lerp(new THREE.Color(0x51251b),clamp((rad-.38)*.9,0,.88));colors.push(c.r,c.g,c.b)
 }
 faceGeo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));top.vertexColors=true;
 const face=new THREE.Mesh(faceGeo,top);face.scale.set(.965,.965,1);face.position.z=.059;guitar.add(face);
 const disk=(r,y,z,m)=>{const o=new THREE.Mesh(new THREE.CircleGeometry(r,32),m);o.position.set(0,y,z);guitar.add(o);return o};
 disk(.065,.032,.061,binding);disk(.054,.032,.063,hole);
 const pickguard=new THREE.Mesh(new THREE.SphereGeometry(1,16,8),material(0x3d2019,.65));pickguard.position.set(.071,-.056,.063);pickguard.scale.set(.058,.096,.003);pickguard.rotation.z=.38;guitar.add(pickguard);
 mbox(guitar,rosewood,0,-.211,.069,.153,.045,.014);mbox(guitar,binding,0,-.202,.078,.096,.007,.008);
 mbox(guitar,wood,0,.385,.01,.063,.425,.048);mbox(guitar,rosewood,0,.365,.047,.067,.43,.018);
 const headstock=mbox(guitar,wood,0,.65,.022,.092,.146,.039);headstock.rotation.x=.06;
 for(let i=0;i<12;i++){
  const y=.18+.386*(1-Math.pow(.5,i/12))/(1-.5);mbox(guitar,brass,0,y,.059,.067,.0028,.003);
  if([2,4,6,8,11].includes(i)){const dot=new THREE.Mesh(new THREE.CircleGeometry(.004,8),binding);dot.position.set(0,y-.012,.062);guitar.add(dot)}
 }
 for(let i=0;i<6;i++){
  const x=(i-2.5)*.0085;mbox(guitar,brass,x,.213,.071,.0014,.82,.0014);
  const pin=mcyl(guitar,binding,x,-.226,.075,.0038,.007);pin.rotation.x=Math.PI/2;
 }
 for(const side of [-1,1])for(let i=0;i<3;i++){mbox(guitar,brass,side*.052,.606+i*.042,.022,.035,.012,.018);mbox(guitar,binding,side*.071,.606+i*.042,.022,.016,.023,.012)}
 g.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true}});
 return {g,guitar};
}
// The player's collision circle against an oriented vehicle rectangle.
export function vehicleClearance(x,z,g){
 const [w,,l]=g.userData.dimensions||[2,2,4.7];
 const dx=x-g.position.x,dz=z-g.position.z,c=Math.cos(g.rotation.y),s=Math.sin(g.rotation.y);
 const a=Math.abs(dx*c-dz*s)-w*Math.abs(g.scale.x)*.5;
 const b=Math.abs(dx*s+dz*c)-l*Math.abs(g.scale.z)*.5;
 return Math.hypot(Math.max(0,a),Math.max(0,b))+Math.min(0,Math.max(a,b));
}
export function cameraClearance(anchor,end,blocked,padding=.28){
 const dx=end.x-anchor.x,dy=end.y-anchor.y,dz=end.z-anchor.z,len=Math.hypot(dx,dy,dz);
 const n=Math.max(1,Math.ceil(len/.14));
 let good=0;
 for(let i=1;i<=n;i++){
  const f=i/n,x=anchor.x+dx*f,y=anchor.y+dy*f,z=anchor.z+dz*f;
  if(blocked(x,z,y,true))return Math.max(0,good-padding/Math.max(.001,len));
  good=f;
 }
 return 1;
}
export function createStreetWorld({routes,buildings,roads,park,parkPaths,parkSystem,inside,distSeg,socialFigures,revenueQueue,memorial,vehicles=[],surfaceHeight=null}){
 const hulls=buildings.map(b=>({ring:b.ring,h:b.h,x0:Math.min(...b.ring.map(p=>p[0]))-.32,x1:Math.max(...b.ring.map(p=>p[0]))+.32,z0:Math.min(...b.ring.map(p=>p[1]))-.32,z1:Math.max(...b.ring.map(p=>p[1]))+.32}));
 const props=[...parkSystem.treePositions.map(p=>({...p,r:.47})),...parkSystem.benches.map(p=>({...p,r:.8})),...parkSystem.lampPoints.map(p=>({x:p.x??p[0],z:p.z??p[1],r:.28})),...socialFigures.map(p=>({x:p.g.position.x,z:p.g.position.z,r:.32}))];
 if(memorial)props.push({...memorial,r:.8});
 const inBounds=(x,z)=>x>-155&&x<145&&z>-155&&z<105;
 function blocked(x,z,y=0,camera=false){
  if(!inBounds(x,z))return true;
  const p=[x,z],pad=camera?.30:.23;
  for(const b of hulls){if(x<b.x0||x>b.x1||z<b.z0||z>b.z1||(camera&&y>b.h+.3))continue;if(inside(p,b.ring)||b.ring.some((a,i)=>distSeg(p,a,b.ring[(i+1)%b.ring.length])<pad))return true}
  if(!camera){
   if(props.some(q=>Math.hypot(x-q.x,z-q.z)<q.r+.20))return true;
   if(revenueQueue.some(q=>q.g.visible&&Math.hypot(x-q.g.position.x,z-q.g.position.z)<.43))return true;
  }
  return false;
 }
 function ground(x,z){
  const supplied=surfaceHeight?.(x,z);if(Number.isFinite(supplied))return supplied;
  const p=[x,z];
  if(inside(p,park)){
   if(parkPaths.some(q=>q.points.slice(1).some((b,i)=>distSeg(p,q.points[i],b)<q.width/2)))return .22;
   return .10;
  }
  let best=Infinity,height=.06;
  for(const [a,b,w] of roads){const d=distSeg(p,a,b);if(d> w/2+1.6||d>best)continue;best=d;height=d<=w/2?(w>=17?.345:.3125):(w>=13?.405:.2625)}
  return height;
 }
 function vehicleDistance(x,z){
  let d=Infinity;
  for(const entry of vehicles){const g=entry.g||entry;if(g.visible)d=Math.min(d,vehicleClearance(x,z,g))}
  return d;
 }
 function spawn(x,z){
  let nearest=null,best=Infinity;
  for(const r of routes){const q=clamp((x-r.a[0])*r.dx+(z-r.a[1])*r.dz,.25,r.len-.25);const px=r.a[0]+q*r.dx,pz=r.a[1]+q*r.dz,d=Math.hypot(px-x,pz-z);if(d<best&&!blocked(px,pz)&&vehicleDistance(px,pz)>.28){best=d;nearest={x:px,z:pz,ground:ground(px,pz),yaw:r.angle}}}
  if(nearest&&best<18)return nearest;
  return !blocked(x,z)&&vehicleDistance(x,z)>.28&&inBounds(x,z)?{x,z,ground:ground(x,z),yaw:0}:null;
 }
 return {blocked,ground,spawn,routes,vehicleDistance};
}
export function createStreetPlayer({avatar,characterRig=null,world,renderer,ortho,controls,canEnter,onEnter,onExit,onInteract,walkers}){
 const canvas=renderer.domElement,button=document.getElementById('nickPeg'),hud=document.getElementById('nickHud'),exitButton=document.getElementById('nickExit'),status=document.getElementById('nickStatus');
 const camera=new THREE.PerspectiveCamera(60,1,.045,850);
 const ray=new THREE.Raycaster(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),-.22),hit=new THREE.Vector3();
 const keys=new Set(),touchKeys=new Set(),p=avatar,root=p.g,look=new THREE.Vector3(),desiredCamera=new THREE.Vector3(),anchor=new THREE.Vector3(),smoothed=new THREE.Vector3();
 let active=false,placing=false,yaw=0,pitch=.29,facing=0,dist=3.45,ground=.22,distance=0,vel=0,drag=null,pegDown=null,dragGhost=null,blockedCount=0,cameraClamps=0,vehicleStops=0,moveX=0,moveZ=0,gaitBlend=0,jumpHeight=0,jumpVelocity=0,jumpRequested=false,savedControls=true;
 const guitar=root.getObjectByName('Six-string acoustic guitar');
 root.visible=false;
 const mouseButton=document.getElementById('nickMouse'),lookStatus=document.getElementById('nickLookStatus');
 const keyMap={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',ShiftLeft:'shift',ShiftRight:'shift',Space:'space'};
 const held=new Set();
 function clearInput(){held.clear();keys.clear();touchKeys.clear();moveX=moveZ=vel=0;drag=null;jumpRequested=false;for(const b of hud.querySelectorAll('.pressed'))b.classList.remove('pressed')}
 function locked(){return document.pointerLockElement===canvas}
 function mouseUI(){document.body.classList.toggle('nick-mouselook',active&&locked());if(mouseButton)mouseButton.textContent=locked()?'Maus freigeben · Tab':'Maussteuerung · Tab';if(lookStatus)lookStatus.textContent=locked()?'Maus: umsehen · E: Kontakt / Info':'Klick: Kontakt / Info · Tab: Maus · Rechts ziehen: Kamera'}
 function mouseUnavailable(){mouseUI();if(lookStatus)lookStatus.textContent='Mausbindung nicht verfügbar · rechte Maustaste ziehen';}
 function toggleMouse(){if(!active)return;clearInput();if(locked()){document.exitPointerLock();return}if(!canvas.requestPointerLock){mouseUnavailable();return}try{const r=canvas.requestPointerLock();r?.catch?.(mouseUnavailable)}catch{mouseUnavailable()}}
 document.addEventListener('pointerlockerror',()=>{if(active){clearInput();mouseUnavailable()}});
 mouseButton?.addEventListener('click',toggleMouse);
 document.addEventListener('pointerlockchange',()=>{clearInput();mouseUI()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInput()});
 function setPlacing(value){
  if(value&&!canEnter())return;
  placing=value;button.classList.toggle('armed',value);document.body.classList.toggle('nick-placing',value);
  button.setAttribute('aria-pressed',String(value||active));status.textContent=value?'Drop Nick on a street or path.':'';
 }
 function renderCamera(dt,instant=false){
  const pos=root.position,backX=Math.sin(yaw),backZ=Math.cos(yaw);
  anchor.set(pos.x,ground+jumpHeight+1.36,pos.z);
  // Center the avatar and orbit on a true spherical arm. Shorten it before
  // intersections; restore its length smoothly once the obstacle is gone.
  look.set(pos.x+backX*.34,ground+jumpHeight+1.18,pos.z+backZ*.34);
  const reach=dist*Math.cos(pitch);
  desiredCamera.set(pos.x-backX*reach,ground+jumpHeight+1.48+Math.sin(pitch)*dist,pos.z-backZ*reach);
  const clear=cameraClearance(anchor,desiredCamera,world.blocked);
  if(clear<1){desiredCamera.lerpVectors(anchor,desiredCamera,Math.max(.07,clear));cameraClamps++}
  smoothed.copy(camera.position).lerp(desiredCamera,instant?1:1-Math.exp(-dt*11));
  // Smoothing itself must not move through a wall when orbiting a corner.
  const swept=cameraClearance(anchor,smoothed,world.blocked);
  if(swept<1){smoothed.lerpVectors(anchor,smoothed,Math.max(.07,swept));cameraClamps++}
  camera.position.copy(smoothed);
  camera.aspect=Math.max(.1,canvas.clientWidth/Math.max(1,canvas.clientHeight));camera.updateProjectionMatrix();camera.lookAt(look);camera.updateMatrixWorld(true);
 }
 function enter(x,z){
  if(!canEnter()||!world)return false;const s=world.spawn(x,z);if(!s){setPlacing(true);status.textContent='Choose a clear street or path.';return false}
  setPlacing(false);active=true;ground=s.ground;yaw=facing=s.yaw;pitch=.28;dist=3.45;distance=0;vel=0;blockedCount=0;cameraClamps=0;vehicleStops=0;moveX=0;moveZ=0;gaitBlend=0;jumpHeight=jumpVelocity=0;jumpRequested=false;root.position.set(s.x,ground-.034,s.z);root.rotation.y=facing;root.visible=true;
  clearInput();savedControls=controls.enabled;controls.enabled=false;document.body.classList.add('nick-play');mouseUI();button.setAttribute('aria-pressed','true');hud.hidden=false;onEnter?.();
  if(characterRig){characterRig.setMotion('Idle');characterRig.update(.016)}renderCamera(0,true);return true;
 }
 function leave(){
  if(!active&&!placing)return false;active=false;setPlacing(false);root.visible=false;clearInput();if(locked())document.exitPointerLock();controls.enabled=savedControls;mouseUI();hud.hidden=true;document.body.classList.remove('nick-play');button.setAttribute('aria-pressed','false');drag=null;onExit?.();return true;
 }
 function dropAt(clientX,clientY){
  const r=canvas.getBoundingClientRect();if(clientX<r.left||clientY<r.top||clientX>r.right||clientY>r.bottom)return false;
  ortho.updateMatrixWorld(true);ray.setFromCamera(new THREE.Vector2((clientX-r.left)/r.width*2-1,-(clientY-r.top)/r.height*2+1),ortho);
  return ray.ray.intersectPlane(plane,hit)?enter(hit.x,hit.z):false;
 }
 button.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(active){leave();return}if(!canEnter())return;button.setPointerCapture(e.pointerId);pegDown={x:e.clientX,y:e.clientY,id:e.pointerId};setPlacing(true)});
 button.addEventListener('pointermove',e=>{if(!pegDown||Math.hypot(e.clientX-pegDown.x,e.clientY-pegDown.y)<6)return;if(!dragGhost){dragGhost=document.createElement('div');dragGhost.className='nickGhost';dragGhost.innerHTML=button.querySelector('svg').outerHTML;document.body.append(dragGhost)}dragGhost.style.left=e.clientX+'px';dragGhost.style.top=e.clientY+'px'});
 button.addEventListener('pointerup',e=>{if(!pegDown)return;const moved=Math.hypot(e.clientX-pegDown.x,e.clientY-pegDown.y)>7;pegDown=null;dragGhost?.remove();dragGhost=null;if(moved)dropAt(e.clientX,e.clientY)});
 button.addEventListener('pointercancel',()=>{pegDown=null;dragGhost?.remove();dragGhost=null;setPlacing(false)});
 button.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();active?leave():setPlacing(!placing)}});
 exitButton.onclick=leave;
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&(active||placing)){e.preventDefault();e.stopImmediatePropagation();if(locked()){clearInput();document.exitPointerLock()}else leave();return}
  if(!active||/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName||'')||e.target?.isContentEditable)return;
  if(e.code==='Tab'&&!e.shiftKey){e.preventDefault();if(!e.repeat)toggleMouse();return}
  if(e.code==='KeyE'){e.preventDefault();if(!e.repeat)onInteract?.(canvas.clientWidth/2,canvas.clientHeight/2,true);return}
  const k=keyMap[e.code];if(k){e.preventDefault();held.add(e.code);keys.add(k);if(k==='space'&&!e.repeat)jumpRequested=true}
 },true);
 window.addEventListener('keyup',e=>{const k=keyMap[e.code];held.delete(e.code);if(k&&![...held].some(c=>keyMap[c]===k))keys.delete(k)},true);
 window.addEventListener('blur',clearInput);
 window.addEventListener('pagehide',clearInput);
 document.addEventListener('focusin',e=>{if(active&&/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName||''))clearInput()});
 canvas.addEventListener('contextmenu',e=>{if(active)e.preventDefault()});
 canvas.addEventListener('pointerdown',e=>{
  if(placing){e.preventDefault();e.stopImmediatePropagation();dropAt(e.clientX,e.clientY);return}if(!active)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(locked()){if(e.button===0)onInteract?.(canvas.clientWidth/2,canvas.clientHeight/2,true);return}
  if(e.button===2||e.pointerType==='touch'){canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};return}
  if(e.button===0){onInteract?.(e.clientX,e.clientY,false)}
 },true);
 document.addEventListener('mousemove',e=>{if(active&&locked()){yaw-=e.movementX*.003;pitch=clamp(pitch+e.movementY*.003,-.18,.85)}},true);
 canvas.addEventListener('pointermove',e=>{if(!active||locked()||drag?.id!==e.pointerId)return;e.preventDefault();e.stopImmediatePropagation();yaw-=(e.clientX-drag.x)*.006;pitch=clamp(pitch+(e.clientY-drag.y)*.004,-.18,.85);drag.x=e.clientX;drag.y=e.clientY},true);
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(!active)return;drag=null;if(type!=='pointerup')clearInput();e.preventDefault();e.stopImmediatePropagation()},true);
 canvas.addEventListener('wheel',e=>{if(!active)return;e.preventDefault();e.stopImmediatePropagation();dist=clamp(dist+e.deltaY*.004,1.7,6)}, {capture:true,passive:false});
 for(const b of hud.querySelectorAll('[data-nick-key]')){
  const k=b.dataset.nickKey;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);touchKeys.add(k);if(k==='space')jumpRequested=true;b.classList.add('pressed')});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,()=>{touchKeys.delete(k);b.classList.remove('pressed')});
 }
 function update(dt){
  button.style.visibility=canEnter()||active?'visible':'hidden';
  if(!active)return;
  if(!canEnter()){leave();return}
  const has=(...k)=>k.some(v=>keys.has(v)||touchKeys.has(v));
  let f=Number(has('w','arrowup'))-Number(has('s','arrowdown')),s=Number(has('d','arrowright'))-Number(has('a','arrowleft'));
  const len=Math.hypot(f,s);if(len>1){f/=len;s/=len}
  const moving=len>0,target=moving?(has('shift')?3.7:1.65):0;
  // Camera-right is forward cross up, not its inverse. A/D strafe.
  const dx=Math.sin(yaw)*f-Math.cos(yaw)*s,dz=Math.cos(yaw)*f+Math.sin(yaw)*s;
  const accel=1-Math.exp(-dt*(moving?11:16));
  moveX+=(dx*target-moveX)*accel;moveZ+=(dz*target-moveZ)*accel;
  if(!moving&&Math.hypot(moveX,moveZ)<.035)moveX=moveZ=0;
  vel=Math.hypot(moveX,moveZ);
  const oldX=root.position.x,oldZ=root.position.z,oldClear=world.vehicleDistance(oldX,oldZ);
  let vehicleBlocked=false;
  const blocked=(x,z)=>{
   const clear=world.vehicleDistance(x,z);
   // A moving car may already overlap the player: allow movement away,
   // never deeper into it. No traffic AI or pedestrian injury simulation.
   if(clear<.28&&clear<oldClear-.00001){vehicleBlocked=true;return true}
   return world.blocked(x,z)||walkers.some(w=>w.g.visible&&Math.hypot(x-w.g.position.x,z-w.g.position.z)<.39&&Math.hypot(x-w.g.position.x,z-w.g.position.z)<Math.hypot(oldX-w.g.position.x,oldZ-w.g.position.z)-.00001);
  };
  if(vel>.003){
   const ratio=Math.min(dt,.14/vel),sx=moveX*ratio,sz=moveZ*ratio;
   if(!blocked(oldX+sx,oldZ+sz)){root.position.x+=sx;root.position.z+=sz}
   else{blockedCount++;if(!blocked(oldX+sx,oldZ))root.position.x+=sx;if(!blocked(root.position.x,oldZ+sz))root.position.z+=sz}
  }
  if(vehicleBlocked)vehicleStops++;
  const traveled=Math.hypot(root.position.x-oldX,root.position.z-oldZ);distance+=traveled;
  if(traveled>.0001){
   const targetYaw=yaw;
   facing+=deltaAngle(facing,targetYaw)*(1-Math.exp(-dt*14));
  }
  const actualSpeed=traveled/Math.max(.0001,dt);
  gaitBlend+=(clamp(actualSpeed/.45,0,1)-gaitBlend)*(1-Math.exp(-dt*14));
  if(jumpRequested&&jumpHeight<=.001){jumpVelocity=3.45;jumpHeight=.001}jumpRequested=false;
  if(jumpHeight>0||jumpVelocity>0){jumpVelocity-=9.81*dt;jumpHeight=Math.max(0,jumpHeight+jumpVelocity*dt);if(jumpHeight===0)jumpVelocity=0}
  const activity=gaitBlend,cycle=.66+.32*clamp((actualSpeed-1.65)/2.05,0,1),phase=distance/cycle;
  ground+=(world.ground(root.position.x,root.position.z)-ground)*(1-Math.exp(-dt*12));
  root.rotation.y=facing;
  for(let i=0;i<2;i++){
   const pose=gaitPose(phase+i*.5,cycle,root.scale.y,root.scale.z,activity);
   const lateral=Math.abs(s)>Math.abs(f),direction=f<0?-1:1;
   p.legs[i].rotation.x=jumpHeight>0?-.24:pose.hip*direction*(lateral?.35:1);p.legs[i].rotation.z=lateral?pose.hip*s*.55:0;p.knees[i].rotation.x=jumpHeight>0?.46:pose.knee;p.ankles[i].rotation.x=jumpHeight>0?-.15:pose.ankle;
   p.arms[i].rotation.x=-pose.hip*.62;p.elbows[i].rotation.x=-.17-Math.abs(pose.hip)*.24;
   root.position.y=ground+jumpHeight+.003+pose.rootOffset*root.scale.y;
  }
  if(characterRig){
   // Physics owns translation and the grounded visual origin. Clips are in-place.
   root.position.y=ground+jumpHeight+.003;
   const motion=jumpHeight>0?'Jump':actualSpeed<.07?'Idle':Math.abs(s)>Math.abs(f)?(s<0?'StrafeLeft':'StrafeRight'):has('shift')?'Run':'Walk';
   const rate=motion==='Run'?actualSpeed/3.7:motion==='Walk'||motion.startsWith('Strafe')?actualSpeed/1.65:1;
   characterRig.setMotion(motion,rate);characterRig.update(dt);characterRig.groundFeet();
  }
  root.userData.walkGround=ground+.006;
  if(p.headPivot)p.headPivot.rotation.y=clamp(deltaAngle(facing,yaw),-.42,.42);
  if(guitar){guitar.rotation.x=.02+Math.sin(phase*Math.PI*2)*.025*activity;guitar.rotation.z=-.40+Math.sin(phase*Math.PI*2+.6)*.014*activity}
  renderCamera(dt);
 }
 return {camera,update,enter,leave,dropAt,get active(){return active},get placing(){return placing},get stats(){return {active,placing,position:root.position.toArray(),camera:camera.position.toArray(),yaw,pitch,jumpHeight,speed:vel,heldKeys:[...keys],mouseLocked:locked(),blockedCount,cameraClamps,vehicleStops,distance,motion:characterRig?.motion||null,footError:characterRig?.footError??null,character:characterRig?'Blender rig pilot':'Nick Cave · stylized guitar avatar'}},setInput(k,value){if(value){keys.add(k);if(k==='space')jumpRequested=true}else keys.delete(k)}};
}

