// Motion is expressed as displacement along and across each contact's own orbit.
export type SwarmPoint = {
  id:string; contacts?:Set<string>; leader?:string;
  r:number; a:number; orbit:number; hue:number|null; shark:boolean; paceFactor:number;
  along:number; across:number; velocity:number; radialVelocity:number;
};

// Positive angles travel clockwise in SVG. Orange follows red, cyan follows blue.
function swimDirection(hue:number|null){
  if(hue===null)return -1;
  const degrees=hue*180/Math.PI;
  return degrees<172||degrees>=330?1:-1;
}

// Stable across reloads and redraws; Math.imul gives the same 32-bit hash on every client.
export function sharkPaceFactor(id:string){
  let hash=2166136261;
  for(const c of id)hash=Math.imul(hash^c.charCodeAt(0),16777619);
  return .94+.12*(hash>>>0)/0xffffffff;
}

export function stepSwarm(points:SwarmPoint[], phases:Map<number,number>, dt:number, strength:number){
  const reach=100;
  const grid=new Map<string,number[]>();
  const frame=points.map((p,index)=>{
    const angle=p.a+(phases.get(p.orbit)??0)+p.along/p.r;
    const cos=Math.cos(angle),sin=Math.sin(angle);
    const x=(p.r+p.across)*cos,y=(p.r+p.across)*sin;
    const col=Math.floor(x/reach),row=Math.floor(y/reach),key=col+','+row;
    const cell=grid.get(key);if(cell)cell.push(index);else grid.set(key,[index]);
    return {x,y,angle,radius:p.r+p.across,cos,sin,col,row,velocity:p.velocity};
  });
  const sharks=points.flatMap((p,j)=>p.shark?[j]:[]);
  const schools=new Map<number,{direct:number[];colour:number[]}>();
  const wakes=new Map<number,{leader:number;direct:boolean;trail:number;lane:number}>();
  points.forEach((p,i)=>{
    if(p.shark)return;
    let best=-1,bestScore=Infinity,isDirect=false;
    for(const j of sharks){
      const leader=points[j],direct=!!leader.contacts?.has(p.id);
      const affinity=p.hue===null||leader.hue===null?0:Math.cos(p.hue-leader.hue);
      const distance=Math.hypot(frame[i].x-frame[j].x,frame[i].y-frame[j].y);
      const staying=p.leader===leader.id;
      if(!direct&&(affinity<.86||distance>(staying?330:220)))continue;
      const score=distance*(staying?.72:1)/(direct?1:affinity);
      if(best>=0&&(isDirect&&!direct||(isDirect===direct&&score>=bestScore)))continue;
      best=j;bestScore=score;isDirect=direct;
    }
    p.leader=best<0?undefined:points[best].id;
    if(best<0)return;
    const school=schools.get(best)??{direct:[],colour:[]};
    school[isDirect?'direct':'colour'].push(i);schools.set(best,school);
  });
  for(const [leader,school] of schools){
    // Three narrow lanes keep large schools compact. Direct contacts get the front rows.
    for(const direct of [true,false]){
      const group=direct?school.direct:school.colour;
      const start=direct?48:78+Math.ceil(school.direct.length/3)*18;
      group.forEach((i,k)=>wakes.set(i,{leader,direct,trail:start+Math.floor(k/3)*18+(k%3===0?0:7),lane:[0,-18,18][k%3]}));
    }
  }
  points.forEach((p,i)=>{
    const f=frame[i];
    const wake=wakes.get(i);
    const direction=swimDirection(wake?points[wake.leader].hue:p.hue);
    const cruise=(p.shark?28*p.paceFactor:22)*Math.sqrt(strength);
    // Follow a handful of nearby fish, so distant crowds do not drown out a close encounter.
    const neighbours:{j:number;distance:number}[]=[];
    for(let col=f.col-1;col<=f.col+1;col++)for(let row=f.row-1;row<=f.row+1;row++){
      for(const j of grid.get(col+','+row)??[]){
        if(j===i)continue;
        const distance=Math.hypot(frame[j].x-f.x,frame[j].y-f.y);
        if(distance<reach)neighbours.push({j,distance});
      }
    }
    neighbours.sort((a,b)=>a.distance-b.distance);
    let tangential=0,radial=0,weight=0;
    for(const {j,distance} of neighbours.slice(0,6)){
      const g=frame[j],other=points[j],dx=g.x-f.x,dy=g.y-f.y;
      const ahead=-dx*f.sin+dy*f.cos, outward=dx*f.cos+dy*f.sin;
      const affinity=p.hue===null||other.hue===null?0:Math.cos(p.hue-other.hue);
      const otherWake=wakes.get(j);
      const sameHeading=direction===swimDirection(otherWake?points[otherWake.leader].hue:other.hue);
      const target=26-4*affinity;
      const w=(1-distance/reach)**2;
      const gap=distance-target;
      // Soft separation at close range, gentle cohesion with the local school.
      const pull=gap<0?3.4*gap:(sameHeading&&!other.shark ? .85*gap : 0);
      const length=Math.max(.01,distance);
      tangential+=w*pull*ahead/length;
      radial+=w*pull*(distance<.01?(i<j?-1:1):outward/length);
      if(sameHeading){
        tangential+=w*.6*(g.velocity-f.velocity);
      }else if(direction*ahead>=0){
        // Look ahead. Pass on the existing clear side, or keep right head-on.
        const side=Math.abs(outward)>2?-Math.sign(outward):direction;
        radial+=w*side*95*Math.max(0,1-Math.abs(outward)/24);
      }
      weight+=w;
    }
    // Large hubs displace the school ahead of them. In their wake the shorter
    // influence range releases the fish and ordinary cohesion closes the gap.
    let escape=0;
    for(const {j,distance} of neighbours){
      if(!points[j].shark)continue;
      const g=frame[j],dx=f.x-g.x,dy=f.y-g.y;
      const ahead=(-dx*g.sin+dy*g.cos)*swimDirection(points[j].hue);
      const clearance=ahead>=0?67:45;
      if(distance>=clearance)continue;
      const offset=dx*f.cos+dy*f.sin;
      const side=Math.abs(offset)>1?Math.sign(offset):(i%2?1:-1);
      const urgency=1-distance/clearance;
      const steer=side*210*urgency;
      if(Math.abs(steer)>Math.abs(escape))escape=steer;
    }
    const influence=1/Math.max(1,weight);
    const speed=Math.max(cruise*.18,Math.min(cruise*1.8,cruise+direction*tangential*influence));
    let desiredVelocity=direction*speed,homeOffset=0;
    if(wake){
      const leader=frame[wake.leader];
      const targetAngle=leader.angle-direction*wake.trail/leader.radius;
      const delta=targetAngle-f.angle;
      const error=Math.atan2(Math.sin(delta),Math.cos(delta))*f.radius;
      const gain=wake.direct?.95:.42;
      const pace=leader.velocity*f.radius/leader.radius;
      const correction=Math.max(-cruise*2,Math.min(cruise*2,error*gain));
      desiredVelocity=pace+correction+tangential*influence*.45;
      const capture=Math.min(1,Math.max(0,1-Math.abs(error)/300));
      homeOffset=capture*(leader.radius+wake.lane-p.r)*(wake.direct?.95:.68);
    }
    p.velocity+=(desiredVelocity-p.velocity)*(1-Math.exp(-2.4*dt));
    const radialForce=radial*influence+escape+.8*(homeOffset-p.across)-2.5*p.radialVelocity;
    p.radialVelocity+=Math.max(-80,Math.min(80,radialForce))*dt;
    p.along=(p.along+p.velocity*dt)%(2*Math.PI*p.r);
    p.across+=p.radialVelocity*dt;
  });
}
