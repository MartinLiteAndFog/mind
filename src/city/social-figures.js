// Ambient figures plus reserved symbolic contact meeting slots. No live location or conversation inference.
export function makeSocialFigures({person,parkSystem,park,parkPaths,buildings,roads,inside,distSeg,kiosk,memorial,box,mesh,cylGeo,mat,colors}){
 const figures=[],spots=[],meetings=[],groups={talk:0,waiting:0,coffee:0,phone:0,seated:0};
 const near=(a,b,x,z,r)=>Math.hypot(a-x,b-z)<r;
 function clear(x,z,parkOnly=false){
  if(parkOnly&&!inside([x,z],park))return false;
  if(spots.some(q=>near(q.x,q.z,x,z,.64)))return false;
  if(buildings.some(b=>inside([x,z],b.ring)||b.ring.some((a,i)=>distSeg([x,z],a,b.ring[(i+1)%b.ring.length])<.43)))return false;
  if(roads.some(([a,b,w])=>distSeg([x,z],a,b)<w/2+.38))return false;
  if(parkSystem.treePositions.some(q=>near(q.x,q.z,x,z,.65)))return false;
  if(parkSystem.lampPoints.some(q=>near(q.x,q.z,x,z,.64)))return false;
  if(kiosk&&near(kiosk.center[0],kiosk.center[1],x,z,9.3))return false;
  if(memorial&&near(memorial.x,memorial.z,x,z,2))return false;
  return true;
 }
 function add(x,z,angle,pose,y=.35){
  const n=figures.length,p=person(x,z,colors[(n*3+2)%colors.length]);
  p.g.position.set(x,y,z);p.g.rotation.y=angle;p.g.userData.ambientPerson=true;
  const phase=n*2.399;
  p.arms[0].rotation.x=-.10;p.arms[1].rotation.x=.075;
  p.elbows[0].rotation.x=-.12;p.elbows[1].rotation.x=-.14;
  p.legs[0].rotation.x=.035;p.legs[1].rotation.x=-.04;
  if(pose==='seated'){
   p.g.position.y=.615-.88*p.g.scale.y;
   for(let j=0;j<2;j++){p.legs[j].rotation.x=-1.52;p.knees[j].rotation.x=1.48;p.arms[j].rotation.x=-.53;p.elbows[j].rotation.x=-.36}
  }else if(pose==='phone'){
   p.arms[1].rotation.x=-.62;p.elbows[1].rotation.x=-1.12;
   box(0,-.31,.048,.067,.117,.022,0x303338,p.elbows[1]);
  }else if(pose==='coffee'){
   p.arms[0].rotation.x=-.40;p.elbows[0].rotation.x=-1.02;
   mesh(cylGeo,mat(0xe5ded0),0,-.31,.07,.049,.10,.049,p.elbows[0]);
   mesh(cylGeo,mat(0x444543),0,-.255,.07,.054,.018,.054,p.elbows[0]);
  }else if(pose==='waiting'){
   p.arms[0].rotation.x=-.13;p.elbows[0].rotation.x=-.40;
   p.arms[1].rotation.x=-.17;p.elbows[1].rotation.x=-.40;
  }else{
   p.arms[0].rotation.x=-.19;p.elbows[0].rotation.x=-.35;
  }
  const slot={...p,pose,phase,angle};figures.push(slot);spots.push({x,z});groups[pose]++;return slot;
 }
 // Seats use the actual bench position, height and orientation, rather than a random chair.
 for(const [i,b] of parkSystem.benches.entries()){
  if(i%3===2||groups.seated>=12)continue;
  const c=Math.cos(b.angle),s=Math.sin(b.angle);
  const two=i%4===0;
  for(const off of two?[-.43,.43]:[.12]){
   const x=b.x+off*c,z=b.z-off*s;
   if(!clear(x,z,true))continue;
   add(x,z,b.angle+Math.PI,'seated');
  }
 }
 function meeting(x,z,a,parkOnly){
  // Park meetings can be triples or quartets if their footprint fits; narrow sidewalks stay pairs.
  const preferred=parkOnly?(meetings.length%4===0?4:meetings.length%2===0?3:2):2;
  for(let size=preferred;size>=2;size--){
   const radius=size===2?.55:size===3?.67:.82;
   const pts=Array.from({length:size},(_,i)=>{const angle=a+i*Math.PI*2/size;return [x+Math.cos(angle)*radius,z+Math.sin(angle)*radius]});
   if(!pts.every(p=>clear(...p,parkOnly)))continue;
   const group={id:'meeting-'+(meetings.length+1),x,z,slots:[],park:parkOnly};
   for(const p of pts){const slot=add(p[0],p[1],Math.atan2(x-p[0],z-p[1]),'talk');slot.meeting=group;slot.g.userData.ambientPerson=false;slot.g.userData.contactMeeting=true;group.slots.push(slot)}
   meetings.push(group);return true;
  }
  return false;
 }
 // At park path edges, keep the pedestrian centerline and nearby benches clear.
 for(let i=0;i<parkPaths.length&&groups.talk<10;i++){
  const path=parkPaths[i];
  for(let j=1;j<path.points.length&&groups.talk<10;j++){
   const a=path.points[j-1],b=path.points[j],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<5)continue;
   const side=(i+j)%2?1:-1,off=path.width/2+.5;
   const x=(a[0]+b[0])/2-dz/len*off*side,z=(a[1]+b[1])/2+dx/len*off*side;
   if(parkSystem.benches.some(q=>near(q.x,q.z,x,z,1.5)))continue;
   meeting(x,z,Math.atan2(dz,dx),true);
  }
 }
 // The real retail façades have a sidewalk strip between the building front and road.
 for(const [i,b] of buildings.filter(b=>['1087769','1016300','1016301','1016302','1016303','1016296','1016295','1016294'].includes(String(b.props.BIN))).entries()){
  const x=b.x,z=Math.min(...b.ring.map(p=>p[1]))-1.1;
  if(i%3===0){meeting(x,z,0,false);continue}
  if(clear(x,z))add(x,z,i%2?Math.PI*.48:Math.PI*.96,i%3===1?'phone':'coffee');
  if(clear(x+1.25,z))add(x+1.25,z,Math.PI*.05,'waiting');
 }
 return {figures,groups,meetings,stats:{total:figures.length,...groups,meetings:meetings.length,ambient:figures.length-groups.talk,source:'symbolic contact meetings and illustrative ambient people'}};
}
export function animateSocialFigures(figures,t){
 for(const p of figures){
  const f=t*.87+p.phase;
  p.g.rotation.y=p.angle+Math.sin(f*.62)*(p.pose==='talk'?.09:.028);
  if(p.headPivot){p.headPivot.rotation.y=Math.sin(f*.57)*(p.pose==='talk'?.14:.06);p.headPivot.rotation.x=p.pose==='phone'?.12:Math.sin(f*.38)*.045}
  if(p.pose==='talk'){
   // Speakers alternate; listeners nod rather than moving all arms in unison.
   const meeting=p.meeting,member=meeting?.slots.indexOf(p)??0;
   const tick=Math.floor((t+(meeting?meeting.x*.17+100:0))/4.6);
   const speaking=!meeting||((tick%meeting.slots.length)+meeting.slots.length)%meeting.slots.length===member;
   const gest=speaking?Math.max(0,Math.sin(f*.91)):.08;
   if(p.headPivot&&!speaking)p.headPivot.rotation.x=.025+Math.sin(t*1.1+p.phase)*.055;
   p.arms[0].rotation.x=-.18-gest*.36;p.elbows[0].rotation.x=-.32-gest*.62;
   p.arms[1].rotation.x=.08+Math.sin(f)*.06;
  }else if(p.pose==='seated'){
   p.elbows[0].rotation.x=-.36-Math.max(0,Math.sin(f*.43))*.17;
  }else if(p.pose==='coffee'){
   const sip=Math.pow(Math.max(0,Math.sin(f*.23)),8);
   p.arms[0].rotation.x=-.40-sip*.30;p.elbows[0].rotation.x=-1.02-sip*.30;
  }else if(p.pose==='phone'){
   p.elbows[1].rotation.x=-1.12+Math.sin(f*.71)*.05;
  }else{
   p.legs[0].rotation.x=.035+Math.sin(f*.34)*.035;
  }
 }
}

