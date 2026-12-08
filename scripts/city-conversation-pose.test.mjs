import assert from 'node:assert/strict';
import {conversationPose} from '../src/city/conversation-pose.js';
for(const size of [2,3,4]){
 const group={x:-43,slots:[]};
 for(let i=0;i<size;i++){const a=i/size*Math.PI*2;group.slots.push({meeting:group,angle:Math.atan2(-Math.cos(a),-Math.sin(a)),phase:i*2.399,g:{position:{x:Math.cos(a),z:Math.sin(a)}}})}
 let maxJump=0;
 for(let t=0;t<40;t+=.01){
  const poses=group.slots.map(p=>conversationPose(p,t));
  assert.ok(Math.abs(poses.reduce((a,p)=>a+p.speaking,0)-1)<1e-10);
  for(const [i,p] of poses.entries()){
   assert.ok(Number.isFinite(p.headYaw)&&Math.abs(p.headYaw)<.73);
   assert.ok(p.arms.every(a=>a.elbow>=-1.1&&a.x>-.8));
   const previous=conversationPose(group.slots[i],t-.01);
   maxJump=Math.max(maxJump,Math.abs(p.headYaw-previous.headYaw));
  }
 }
 assert.ok(maxJump<.04,`Discontinuous gaze: ${maxJump}`);
 console.log(JSON.stringify({size,maxGazeStep:maxJump,oneSpeakerEquivalent:true}));
}

