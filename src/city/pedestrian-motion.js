// Symbolic pedestrians use locally mapped paths; no live GPS or real-world movement claims.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const wrap=x=>((x%1)+1)%1;
const angleDelta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
const ease=x=>x*x*(3-2*x);
export function createPedestrianRoutes({park,parkPaths,buildings,roads,parkSystem,socialFigures,revenueQueue,memorial,inside,distSeg,bx,bz,streetSpans}){
 const obstacles=[...socialFigures,...revenueQueue].map(p=>({x:p.g.position.x,z:p.g.position.z,r:.61}));
 for(const b of parkSystem.benches)obstacles.push({...b,r:1.04});
 for(const b of parkSystem.treePositions)obstacles.push({...b,r:.55});
 for(const b of parkSystem.lampPoints){const x=b.x??b[0],z=b.z??b[1];if(Number.isFinite(x)&&Number.isFinite(z))obstacles.push({x,z,r:.55})}
 if(memorial)obstacles.push({x:memorial.x,z:memorial.z,r:1.5});
 const hulls=buildings.map(b=>({ring:b.ring,minX:Math.min(...b.ring.map(p=>p[0]))-.35,maxX:Math.max(...b.ring.map(p=>p[0]))+.35,minZ:Math.min(...b.ring.map(p=>p[1]))-.35,maxZ:Math.max(...b.ring.map(p=>p[1]))+.35}));
 const valid=(x,z,isPark)=>{
  const p=[x,z];
  if(isPark&&!inside(p,park))return false;
  if(obstacles.some(o=>Math.hypot(x-o.x,z-o.z)<o.r))return false;
  for(const b of hulls){if(x<b.minX||x>b.maxX||z<b.minZ||z>b.maxZ)continue;if(inside(p,b.ring)||b.ring.some((a,i)=>distSeg(p,a,b.ring[(i+1)%b.ring.length])<.31))return false}
  if(roads.some(([a,b,w])=>distSeg(p,a,b)<w/2+.25))return false;
  return true;
 };
 const routes=[];
 function add(a,b,offset,ground,isPark){
  const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<3.6)return;
  const ux=dx/len,uz=dz/len,ax=a[0]-uz*offset,az=a[1]+ux*offset;
  let start=null;
  const count=Math.ceil(len/.45);
  for(let i=0;i<=count;i++){
   const q=len*i/count;
   if(valid(ax+ux*q,az+uz*q,isPark)){
    if(start===null)start=q;
   }else if(start!==null){
    const end=q-len/count;
    if(end-start>=3.5)routes.push({a:[ax+ux*(start+.2),az+uz*(start+.2)],b:[ax+ux*(end-.2),az+uz*(end-.2)],ground,park:isPark,uses:0});
    start=null;
   }
  }
  if(start!==null&&len-start>=3.5)routes.push({a:[ax+ux*(start+.2),az+uz*(start+.2)],b:[ax+ux*(len-.2),az+uz*(len-.2)],ground,park:isPark,uses:0});
 }
 for(const p of parkPaths)for(let i=1;i<p.points.length;i++)for(const o of [-.32,.32])add(p.points[i-1],p.points[i],o,.22,true);
 // Paved runs match architecture-paving elevations.
 for(const [a,b] of streetSpans)for(const side of [-1,1])for(const offset of [9.58,10.22])add([a,bz],[b,bz],side*offset,.405,false);
 for(const [a,b] of [[-60,-12],[-126,-76]])for(const side of [-1,1])for(const offset of [7.58,8.22])add([bx,a],[bx,b],side*offset,.405,false);
 for(const [a,b,w] of roads){if(distSeg([bx,bz],a,b)>155)continue;for(const sign of [-1,1])add(a,b,sign*(w/2+1.05),.2625,false)}
 for(const r of routes){r.len=Math.hypot(r.b[0]-r.a[0],r.b[1]-r.a[1]);r.dx=(r.b[0]-r.a[0])/r.len;r.dz=(r.b[1]-r.a[1])/r.len;r.angle=Math.atan2(r.dx,r.dz)}
 return {routes,valid};
}
export function attachPedestrianRoutes(movers,network){
 const walkers=movers.filter(p=>p.type==='walk');
 let assigned=0;
 for(const [i,p] of walkers.entries()){
  const candidates=network.routes.filter(r=>r.park===!!p.park);
  if(!candidates.length)continue;
  const score=r=>Math.hypot((r.a[0]+r.b[0])/2-p.x,(r.a[1]+r.b[1])/2-p.z)+r.uses*18-Math.min(r.len,18)*.4;
  candidates.sort((a,b)=>score(a)-score(b));
  const r=candidates[0];r.uses++;p.route=r;p.walk={q:r.len*wrap((i+1)*.61803398875),dir:i%2?1:-1,speed:0,distance:i*.137,turn:0,turnFrom:0,angle:r.angle+(i%2?0:Math.PI),baseSpeed:clamp(p.s,.4,1.05)};
  assigned++;
 }
 return {assigned,walkers:walkers.length,routes:network.routes.length,parkRoutes:network.routes.filter(r=>r.park).length,streetRoutes:network.routes.filter(r=>!r.park).length};
}
// Analytic 2-link leg IK. Positive knee angle bends the lower leg backwards.
export function solveLeg(z,down,L1=.428,L2=.382){
 const r=clamp(Math.hypot(z,down),.035,L1+L2-.0001);
 const b=Math.acos(clamp((r*r-L1*L1-L2*L2)/(2*L1*L2),-1,1));
 const a=Math.atan2(-z,down)-Math.atan2(L2*Math.sin(b),L1+L2*Math.cos(b));
 return [a,b];
}
export function gaitPose(phase,cycle,scaleY,scaleZ,activity=1){
 const duty=.62,phase01=wrap(phase),travel=cycle*duty/scaleZ;
 let z,lift;
 if(phase01<duty){z=travel*(.5-phase01/duty);lift=0}
 else{const u=(phase01-duty)/(1-duty);z=travel*(-.5+ease(u));lift=.102*Math.sin(Math.PI*u)**1.3}
 // Neutral standing blends smoothly in during stops.
 z*=activity;lift*=activity;
 const reach=travel*.5*activity;
 const downLimit=Math.sqrt(Math.max(.35,.806*.806-reach*reach));
 const bob=.009*(1+Math.cos(4*Math.PI*phase01))*activity;
 const rootOffset=downLimit-.88+.0655-bob;
 const down=.88+rootOffset-.0655-lift;
 const [hip,knee]=solveLeg(z,down);
 const actualZ=-.428*Math.sin(hip)-.382*Math.sin(hip+knee);
 const actualDown=.428*Math.cos(hip)+.382*Math.cos(hip+knee);
 const footError=Math.hypot(actualZ-z,actualDown-down)*scaleY;
 return {hip,knee,ankle:-hip-knee,z,lift,rootOffset,footError,stance:phase01<duty};
}
export function advancePedestrians(movers,t,dt,stats,heightAt=null){
 let active=0,turning=0,maxError=0,minGap=Infinity,paved=0,maxGroundError=0;
 const walkers=movers.filter(p=>p.type==='walk'&&p.g.visible);
 for(const p of walkers){
  const w=p.walk,r=p.route;
  if(!w||!r)continue;
  active++;
  let target=w.baseSpeed;
  // Slow behind someone moving in the same lane. Opposite directions use the
  // separately sampled parallel routes; this is not a full crowd solver.
  for(const other of walkers){
   if(other===p||other.route!==r||!other.walk)continue;
   const d=(other.walk.q-w.q)*w.dir;
   if(d>0&&other.walk.dir===w.dir){minGap=Math.min(minGap,d);target=Math.min(target,Math.max(0,(d-.48)*1.5))}
  }
  if(w.turn>0){
   w.turn=Math.max(0,w.turn-dt);w.angle=w.turnFrom+Math.PI*ease(1-w.turn/.52);
   target=0;turning++;
  }else{
   const remaining=w.dir>0?r.len-w.q:w.q;
   target=Math.min(target,Math.max(.18,Math.sqrt(Math.max(0,remaining)*2.1)));
   const desired=r.angle+(w.dir<0?Math.PI:0);
   w.angle+=angleDelta(w.angle,desired)*Math.min(1,dt*11);
  }
  w.speed+=(target-w.speed)*Math.min(1,dt*7);
  const step=Math.min(w.speed*dt,w.dir>0?r.len-w.q:w.q);
  if(!w.turn&&step>0){w.q+=w.dir*step;w.distance+=step}
  if(w.turn===0&&((w.dir<0&&w.q<=.0001)||(w.dir>0&&w.q>=r.len-.0001))){
   w.q=clamp(w.q,0,r.len);w.dir*=-1;w.turn=.52;w.turnFrom=w.angle;w.speed=0;
  }
  p.g.position.x=r.a[0]+r.dx*w.q;p.g.position.z=r.a[1]+r.dz*w.q;p.g.rotation.y=w.angle;const surface=heightAt?.(p.g.position.x,p.g.position.z),ground=Number.isFinite(surface)?surface:r.ground;if(Number.isFinite(surface)){paved++;maxGroundError=Math.max(maxGroundError,Math.abs(ground-surface))}p.g.userData.walkGround=ground+.006;
  const activity=clamp(w.speed/.32,0,1),cycle=clamp(.48+w.baseSpeed*.22,.54,.75);
  const phase=wrap(w.distance/cycle);
  for(let j=0;j<2;j++){
   const pose=gaitPose(phase+j*.5,cycle,p.g.scale.y,p.g.scale.z,activity);
   p.legs[j].rotation.x=pose.hip;p.knees[j].rotation.x=pose.knee;
   if(p.ankles?.[j])p.ankles[j].rotation.x=pose.ankle;
   p.arms[j].rotation.x=-pose.hip*.75;p.elbows[j].rotation.x=-.19-Math.max(0,Math.sin((phase+j*.5)*Math.PI*2))*.22*activity;
   p.g.position.y=ground+.002+pose.rootOffset*p.g.scale.y;
   maxError=Math.max(maxError,pose.footError);
  }
  if(p.headPivot){p.headPivot.rotation.y=Math.sin(t*.47+p.phase)*.08;p.headPivot.rotation.z=Math.sin(phase*Math.PI*2)*.012*activity}
 }
 Object.assign(stats,{active,turning,paved,maxGroundError,maxFootTargetError:maxError,minFollowingGap:Number.isFinite(minGap)?minGap:null});
}

