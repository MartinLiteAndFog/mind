import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone as cloneSkeleton} from 'three/addons/utils/SkeletonUtils.js';

// A's runtime adapter. D supplies approved, separately versioned GLB assets.
// A rig does not change player collision, contacts, camera or world position.
export const REQUIRED_CHARACTER_CLIPS=['Idle','Walk','Run','StrafeLeft','StrafeRight','Jump'];
const normalize=name=>String(name).toLowerCase().replace(/[^a-z0-9]/g,'');
const aliases={Idle:['idle'],Walk:['walk','walking'],Run:['run','running','sprint'],StrafeLeft:['strafeleft','leftstrafe'],StrafeRight:['straferight','rightstrafe'],Jump:['jump','jumping']};
export function inspectCharacter(gltf,{maxTriangles=35000,minBones=16}={}){
 const errors=[],clips={},skeletons=new Set();let triangles=0,skinCount=0;
 if(!gltf?.scene?.isObject3D)return {ok:false,errors:['Missing scene'],clips,triangles,skinCount,bones:0};
 gltf.scene.traverse(o=>{if(!o.isMesh)return;triangles+=(o.geometry.index?.count??o.geometry.attributes.position?.count??0)/3;
  if(o.isSkinnedMesh){skinCount++;skeletons.add(o.skeleton);const i=o.geometry.attributes.skinIndex,w=o.geometry.attributes.skinWeight;if(!i||!w||i.count!==w.count||i.itemSize!==4||w.itemSize!==4)errors.push('Invalid skin attributes: '+o.name);else for(let j=0;j<w.count;j++){const v=[w.getX(j),w.getY(j),w.getZ(j),w.getW(j)],b=[i.getX(j),i.getY(j),i.getZ(j),i.getW(j)];if(v.some(x=>!Number.isFinite(x)||x<0)||Math.abs(v.reduce((a,x)=>a+x,0)-1)>.02||b.some((x,k)=>v[k]>0&&(!Number.isInteger(x)||x<0||x>=o.skeleton.bones.length))){errors.push('Invalid skin weights or bone index: '+o.name);break}}}
 });
 const bones=new Set([...skeletons].flatMap(s=>s.bones)).size;
 if(!skinCount||bones<minBones)errors.push('Missing sufficiently articulated skeleton');if(triangles>maxTriangles)errors.push('Triangle budget exceeded');
 for(const name of REQUIRED_CHARACTER_CLIPS){const matches=(gltf.animations||[]).filter(c=>aliases[name].includes(normalize(c.name)));if(matches.length!==1||!Number.isFinite(matches[0]?.duration)||matches[0].duration<=0||!matches[0].tracks.length){errors.push('Missing or ambiguous animation: '+name);continue}clips[name]=matches[0];}
 return {ok:!errors.length,errors,clips,triangles,skinCount,bones};
}
export function createRiggedCharacter(gltf,options={}){
 const result=inspectCharacter(gltf,options);if(!result.ok)throw Error(result.errors.join('; '));
 const root=cloneSkeleton(gltf.scene);root.name='Rigged character visual';root.updateMatrixWorld(true);
 const bounds=new THREE.Box3().setFromObject(root),size=bounds.getSize(new THREE.Vector3());
 if(!Number.isFinite(size.y)||size.y<.3||size.y>3.5)throw Error('GLB must use metre units, upright Y and ground origin');
 const visual=new THREE.Group();visual.add(root);root.position.y-=bounds.min.y;const mixer=new THREE.AnimationMixer(root),actions={};
 for(const name of REQUIRED_CHARACTER_CLIPS){const action=mixer.clipAction(result.clips[name]);if(name==='Jump'){action.setLoop(THREE.LoopOnce,1);action.clampWhenFinished=true}else action.setLoop(THREE.LoopRepeat,Infinity);actions[name]=action;}
 let current=null;
 // Optional support for authored sole meshes. Only the visual is corrected;
 // collision and vertical jump remain controlled by the street player.
 const soles=[];root.traverse(o=>{if(o.isSkinnedMesh&&/outsole|shoe/i.test(o.name))soles.push(o)});
 const vertex=new THREE.Vector3(),origin=new THREE.Vector3(),scale=new THREE.Vector3();let footError=null;
 function groundFeet(){
  if(!soles.length||!visual.parent)return null;
  visual.parent.updateWorldMatrix(true,true);visual.parent.getWorldPosition(origin);visual.parent.getWorldScale(scale);
  let min=Infinity;
  for(const o of soles){const n=o.geometry.attributes.position.count;for(let i=0;i<n;i++){o.getVertexPosition(i,vertex);o.localToWorld(vertex);min=Math.min(min,vertex.y)}}
  if(Number.isFinite(min)&&Math.abs(scale.y)>.001){visual.position.y+=THREE.MathUtils.clamp((origin.y-min)/scale.y,-.35,.35);footError=min-origin.y;return footError}
  return null;
 }
 function setMotion(name,rate=1,fade=.14){const next=actions[name];if(!next)throw Error('Unknown motion: '+name);next.setEffectiveTimeScale(THREE.MathUtils.clamp(rate,.5,2));if(name===current)return;next.reset().setEffectiveWeight(1).play();if(current)actions[current].crossFadeTo(next,fade,false);current=name;}
 setMotion('Idle');
 return {visual,stats:{triangles:result.triangles,bones:result.bones,skinCount:result.skinCount,clips:REQUIRED_CHARACTER_CLIPS.slice()},setMotion,groundFeet,get footError(){return footError},update(dt){if(Number.isFinite(dt)&&dt>=0)mixer.update(Math.min(dt,.1))},get motion(){return current},dispose(){mixer.stopAllAction();mixer.uncacheRoot(root);visual.removeFromParent()}};
}
export async function loadRiggedCharacter(url,options={}){if(typeof url!=='string'||!/^\/city\/models\/characters\/[a-zA-Z0-9._/-]+\.glb$/.test(url)||url.includes('..'))throw Error('Expected approved local character GLB path');return createRiggedCharacter(await new GLTFLoader().loadAsync(url),options)}
