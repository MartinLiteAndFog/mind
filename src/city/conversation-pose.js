// Illustrative body language only: no claim about real conversations.
// Deterministic, continuous speaker transitions and gaze directed at the current partner.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const smooth=x=>x*x*(3-2*x);
export function conversationPose(p,t){
 const group=p.meeting,slots=group?.slots||[p],n=slots.length,index=Math.max(0,slots.indexOf(p));
 const phase=(t+(group?group.x*.17+100:100))/4.6;
 const tick=Math.floor(phase),u=phase-tick,mod=k=>((k%n)+n)%n;
 const a=mod(tick),b=mod(tick-1),blend=smooth(clamp(u/.24,0,1));
 const speaking=(a===index?blend:0)+(b===index?1-blend:0);
 const partner=(speaker)=>speaker===index?slots[(index+1)%n]:slots[speaker];
 const gaze=q=>q===p?0:wrap(Math.atan2(q.g.position.x-p.g.position.x,q.g.position.z-p.g.position.z)-p.angle);
 const old=gaze(partner(b)),now=gaze(partner(a)),target=old+wrap(now-old)*blend;
 const f=t*.87+p.phase,bodyTurn=clamp(target*.37,-.35,.35)+Math.sin(f*.39)*.026;
 const headYaw=clamp(target-bodyTurn,-.70,.70)+Math.sin(f*.57)*.022;
 const gesture=speaking*(.16+.84*Math.pow(Math.max(0,Math.sin(f*.96)),1.6));
 const hand=Math.floor(p.phase/2.399+.5)%2;
 const arms=[0,1].map(j=>{
  const side=j?1:-1,active=j===hand?gesture:gesture*.28;
  return {x:-.055-active*.66+Math.sin(f*.49+j)*.024,z:side*(.09+.13*active),y:side*active*.12,elbow:-.16-active*.82};
 });
 return {bodyTurn,headYaw,headPitch:.028+(1-speaking)*(.047*Math.sin(t*1.35+p.phase)+.018*Math.sin(f*.51)),headRoll:.025*Math.sin(f*.42),arms,speaking};
}
export function applyConversationPose(p,t){
 const q=conversationPose(p,t);
 p.g.rotation.y=p.angle+q.bodyTurn;
 if(p.headPivot){p.headPivot.rotation.y=q.headYaw;p.headPivot.rotation.x=q.headPitch;p.headPivot.rotation.z=q.headRoll}
 for(let j=0;j<2;j++){const a=q.arms[j];p.arms[j].rotation.set(a.x,a.y,a.z);p.elbows[j].rotation.x=a.elbow}
 return q;
}

