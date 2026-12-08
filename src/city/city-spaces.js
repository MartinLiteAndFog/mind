// Pure layout and identity contract; no renderer, API writes or actual tenancy claims.
export const SPACE_SCHEMA=1;
export const SPACE_TYPES=Object.freeze(['office','shop','loft','home','unassigned']);
export const PILOT_BIN='1016300';
const finite=v=>typeof v==='number'&&Number.isFinite(v);
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const cmp=(a,b)=>a<b?-1:a>b?1:0;
export const roomId=(bin,level,unit='a')=>`city:${bin}:L${level}:${unit}`;

// Four upper window bands and tall storefront from assets/blender/18_east_23rd.py.
// This is modeled geometry, not a survey of the actual interiors or real floor use.
export function pilotSpaces(building){
 if(String(building?.props?.BIN)!==PILOT_BIN||!Array.isArray(building.ring)||building.ring.length<3)return [];
 const h=Number(building.props.HEIGHTROOF)*.3048*.85;
 if(!finite(h)||h<=4.7||building.ring.some(p=>!Array.isArray(p)||!finite(p[0])||!finite(p[1])))return [];
 const x0=Math.min(...building.ring.map(p=>p[0])),x1=Math.max(...building.ring.map(p=>p[0]));
 const front=Math.min(...building.ring.map(p=>p[1])),back=Math.max(...building.ring.map(p=>p[1]));
 if(x1-x0<=1||back-front<=1)return [];
 const ground=4.05,cornice=.65,fh=(h-ground-cornice)/4;
 return Array.from({length:5},(_,level)=>{
  const bottom=level===0?.4:ground+(level-1)*fh,top=level===0?ground:ground+level*fh;
  const x=(x0+x1)/2,y=(bottom+top)/2;
  return {schema:SPACE_SCHEMA,id:roomId(PILOT_BIN,level),buildingBin:PILOT_BIN,level,unit:'a',label:level===0?'Ground floor':`Floor ${level}`,type:level===0?'shop':'office',typeIsSymbolic:true,
   geometrySource:'18-east-23rd.glb / 18_east_23rd.py; modeled floor bands',geometryConfidence:'modeled-approximation',
   envelope:{min:[x0,bottom,front],max:[x1,top,back]},
   facade:{normal:[0,0,-1],planeZ:front,band:[bottom,top],windowBand:level===0?[.30,2.76]:[bottom+.48,top-.57]},
   camera:{target:[x,y,front+Math.min(3,(back-front)*.25)],position:[x,y+.12,front-Math.max(4,(x1-x0)*.8)],fov:48},
   // Geometry provider will mark individual spaces openable after its validation.
   openable:false};
 });
}

// Only use real nodes already supplied by Mind. Previous assignments are retained
// when still eligible; no duplicate, fabricated or written-back node IDs.
export function assignSpaces(spaces,nodes,previous=new Map()){
 const available=new Map((nodes||[]).filter(n=>n&&typeof n.id==='string'&&n.id&&n.id!=='owner'&&typeof n.title==='string'&&n.type!=='Person').map(n=>[n.id,n]));
 const used=new Set(),out=new Map();
 const ordered=[...spaces].sort((a,b)=>cmp(a.id,b.id));
 for(const s of ordered){const id=previous.get(s.id)?.nodeId??previous.get(s.id);if(available.has(id)&&!used.has(id)){used.add(id);out.set(s.id,id)}}
 for(const s of ordered){if(out.has(s.id))continue;const n=[...available.values()].filter(n=>!used.has(n.id)).sort((a,b)=>hash(s.id+'|'+b.id)-hash(s.id+'|'+a.id)||cmp(a.id,b.id))[0];if(n){used.add(n.id);out.set(s.id,n.id)}}
 return spaces.map(s=>({...s,assignment:{nodeId:out.get(s.id)??null,kind:'symbolic',source:out.has(s.id)?'existing-building-node':'unassigned'}}));
}
export function validateSpaces(spaces){
 const ids=new Set(),nodes=new Set(),errors=[];
 for(const s of spaces){
  if(s.schema!==SPACE_SCHEMA||s.id!==roomId(s.buildingBin,s.level,s.unit)||ids.has(s.id)||!SPACE_TYPES.includes(s.type))errors.push('identity:'+s.id);ids.add(s.id);
  const a=s.envelope?.min,b=s.envelope?.max;
  if(!a||!b||a.length!==3||b.length!==3||a.some((x,i)=>!finite(x)||!finite(b[i])||x>=b[i]))errors.push('envelope:'+s.id);
  if(s.camera?.position?.length!==3||s.camera?.target?.length!==3||![...s.camera.position,...s.camera.target].every(finite))errors.push('camera:'+s.id);
  const n=s.assignment?.nodeId;if(n){if(nodes.has(n)||s.assignment.kind!=='symbolic')errors.push('assignment:'+s.id);nodes.add(n)}
 }
 return errors;
}
