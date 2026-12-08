import * as THREE from 'three';
// Independent camera controller. Does not mutate building data or own geometry.
// Host must suspend orbit/flight/Nick and ordinary scene picking while active.
export function createSpaceNavigation({ortho,controls,canEnter=()=>true,onState=()=>{},duration=.85}){
 const interior=new THREE.PerspectiveCamera(48,1,.05,1600);
 let state='idle',space=null,adapter=null,saved=null,elapsed=0,opened=false,attempted=false,lastError=null;
 const startPos=new THREE.Vector3(),startTarget=new THREE.Vector3(),endPos=new THREE.Vector3(),endTarget=new THREE.Vector3();
 let startZoom=1,endZoom=1;
 const notify=()=>onState(state,space);
 const smooth=t=>t*t*(3-2*t);
 function restore(){
  if(!saved)return;
  ortho.position.copy(saved.position);ortho.quaternion.copy(saved.quaternion);ortho.zoom=saved.zoom;
  ortho.near=saved.near;ortho.far=saved.far;controls.target.copy(saved.target);controls.enabled=saved.enabled;
  ortho.updateProjectionMatrix();ortho.updateMatrixWorld(true);
  saved=null;
 }
 function close(){
  if(state==='idle')return false;
  try{if(attempted)adapter.close()}catch(e){lastError=String(e)}
  finally{restore();space=null;adapter=null;opened=false;attempted=false;state='idle';notify()}
  return true;
 }
 function begin(room,geometry){
  if(state!=='idle'||!canEnter()||!room?.openable||!geometry||!Array.from(geometry.supportedIds||[]).includes(room.id)||typeof geometry.open!=='function'||typeof geometry.close!=='function')return false;
  if(!room.camera||!room.envelope||!room.facade)return false;
  const vectors=[room.camera.position,room.camera.target,room.envelope.min,room.envelope.max];
  if(vectors.some(v=>!Array.isArray(v)||v.length!==3||!v.every(Number.isFinite)))return false;
  const fov=room.camera.fov??48;if(!Number.isFinite(fov)||fov<=5||fov>=100)return false;
  if(room.envelope.min.some((v,i)=>v>=room.envelope.max[i]))return false;
  saved={position:ortho.position.clone(),quaternion:ortho.quaternion.clone(),target:controls.target.clone(),zoom:ortho.zoom,near:ortho.near,far:ortho.far,enabled:controls.enabled};
  controls.enabled=false;space=room;adapter=geometry;elapsed=0;lastError=null;opened=false;attempted=false;
  startPos.copy(ortho.position);startTarget.copy(controls.target);startZoom=ortho.zoom;
  const target=new THREE.Vector3().fromArray(room.camera.target),eye=new THREE.Vector3().fromArray(room.camera.position),dir=eye.clone().sub(target);
  const distance=dir.length();if(distance<.1){restore();space=null;adapter=null;return false}
  // Orthographic approach keeps the existing exterior scene; near arrival match
  // the perspective camera's central vertical framing before changing projection.
  const span=2*distance*Math.tan(THREE.MathUtils.degToRad(fov/2));
  endTarget.copy(target);endPos.copy(eye);
  endZoom=(ortho.top-ortho.bottom)/Math.max(span,.1);
  interior.fov=fov;interior.position.copy(eye);interior.lookAt(target);interior.updateProjectionMatrix();interior.updateMatrixWorld(true);
  state='approaching';notify();return true;
 }
 function update(dt){
  if(state!=='approaching'||!Number.isFinite(dt)||dt<0)return;
  elapsed+=dt;const fraction=Math.min(1,elapsed/Math.max(.05,duration)),k=smooth(fraction);
  ortho.position.lerpVectors(startPos,endPos,k);controls.target.lerpVectors(startTarget,endTarget,k);
  ortho.zoom=Math.exp(Math.log(startZoom)*(1-k)+Math.log(endZoom)*k);ortho.lookAt(controls.target);
  // Large existing near plane might cut through the building during the approach.
  const d=ortho.position.distanceTo(controls.target);
  ortho.near=Math.max(.03,Math.min(saved.near,d*.05));ortho.far=Math.max(saved.far,d+1000);
  ortho.updateProjectionMatrix();ortho.updateMatrixWorld(true);
  if(fraction<1)return;
  attempted=true;
  try{
   if(adapter.open(space.id)===false)throw Error('space adapter refused opening');
   opened=true;state='inside';notify();
  }catch(e){lastError=String(e);close()}
 }
 function resize(width,height){if(width>0&&height>0){interior.aspect=width/height;interior.updateProjectionMatrix()}}
 return {begin,update,close,resize,get state(){return state},get active(){return state!=='idle'},get camera(){return state==='inside'?interior:ortho},get room(){return space},get opened(){return opened},get error(){return lastError}};
}

