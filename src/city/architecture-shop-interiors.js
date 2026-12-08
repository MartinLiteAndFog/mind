import * as THREE from 'three';

// Architectural layout candidate for review by rendering owner (Agent C).
// Approximate interiors, not surveyed floor plans. One room per shop rather
// than one per pane. Only 24 East 23rd Street's existing three storefronts.
const x0=-8.81,x1=10.9,width=(x1-x0)/3;
export const shopLayouts=[
 {name:'Taco Bell',profile:4,seed:.78,min:x0,max:x0+width},
 {name:"Pop's Pizza",profile:3,seed:.86,min:x0+width,max:x0+2*width},
 {name:'Tous les Jours',profile:2,seed:.68,min:x0+2*width,max:x1}
];
export function shopRoomX(profile,x){
 const layout=shopLayouts.find(q=>q.profile===profile);
 return layout?THREE.MathUtils.clamp((x-layout.min)/width,0,1):null;
}

// Adapt existing room-shader strings for an isolated review. Strict anchor
// checks keep the original shader intact when the lighting owner changes it.
export function connectedShopShader(vertex,fragment){
 function patch(s,from,to){if(!s.includes(from))throw Error('Connected shop shader anchor missing: '+from.slice(0,55));return s.replace(from,to)}
 vertex=patch(vertex,'attribute vec4 cityRoom; varying vec4 vCityRoom;','attribute vec4 cityRoom; varying vec4 vCityRoom; attribute vec2 cityShopRoom; varying vec2 vCityShopRoom;');
 vertex=patch(vertex,'vCityRoom=cityRoom;','vCityRoom=cityRoom; vCityShopRoom=cityShopRoom;');
 fragment=patch(fragment,'varying vec4 vCityRoom; uniform','varying vec4 vCityRoom; varying vec2 vCityShopRoom; uniform');
 fragment=patch(fragment,'// Simulated schedules vary','bool connectedShop=vCityShopRoom.y>=0.0 && seed>=0.0; if(connectedShop)seed=vCityShopRoom.y;\n    // Simulated schedules vary');
 fragment=patch(fragment,'// Analytic ray-box interiors:', 'if(connectedShop)uv.x=clamp(vCityShopRoom.x,0.,1.);\n    // Analytic ray-box interiors:');
 fragment=patch(fragment,'float bay=fract(seed*7.31),display=step(.22,bay);','float bay=fract(seed*7.31),display=connectedShop?1.:step(.22,bay);\n     float counterZone=step(.55,counter.x)*step(counter.x,.94);\n     if(connectedShop)counterHit*=counterZone;');
 fragment=patch(fragment,'room=mix(room,vec3(.64,.57,.40),rear*.65);','room=mix(room,vec3(.64,.57,.40),rear*.65);\n      if(connectedShop)shelfMask*=step(.53,rp.x)*step(rp.x,.94);');
 fragment=patch(fragment,'fract(rp.x*7.)-.5','fract(rp.x*(connectedShop?21.:7.))-.5');
 fragment=patch(fragment,'rp.x*7.+floor(rp.y*6.)*.5','rp.x*(connectedShop?24.:7.)+floor(rp.y*6.)*.5');
 fragment=patch(fragment,'vec2 oven=vec2((rp.x-.52)*2.8,(rp.y-.43)*3.3);','vec2 oven=vec2((rp.x-(connectedShop?.76:.52))*(connectedShop?6.6:2.8),(rp.y-.43)*3.3);');
 fragment=patch(fragment,'float board=rear*step(.12,rp.x)*step(rp.x,.88)','float board=rear*step(connectedShop?.54:.12,rp.x)*step(rp.x,connectedShop?.92:.88)');
 // Entrance is bay j=1, normalized x .25-.50. Seating occupies the
 // opposite end from the serving counter; use depth-tested silhouettes.
 fragment=patch(fragment,'float fixture=ceiling*','if(connectedShop){\n     float tableT=.22/max(ray.z,.01);vec2 table=start.xy+ray.xy*tableT;\n     float seating=step(tableT,hit)*step(.045,table.x)*step(table.x,.235);\n     float top=step(.29,table.y)*step(table.y,.33);\n     float legs=step(.035,table.y)*step(table.y,.30)*(step(abs(table.x-.065),.012)+step(abs(table.x-.215),.012));\n     room=mix(room,vec3(.17,.14,.12),seating*clamp(top+legs,0.,1.)*.92*detail);\n    }\n    float fixture=ceiling*');
 return {vertex,fragment};
}

export function prepareConnectedShopInteriors(scene){
 const stats={shops:0,meshes:0,vertices:0,attributeBytes:0,trianglesAdded:0,texturesAdded:0,drawCallsAdded:0,skippedShared:0};
 const root=scene.getObjectByName('24 East 23rd · three storefronts');if(!root)return stats;
 scene.updateMatrixWorld(true);
 const selected=[],users=new Map(),shops=new Set();
 scene.traverse(o=>{if(!o.isMesh||Array.isArray(o.material))return;const m=o.material;users.set(m,(users.get(m)||0)+1)});
 root.traverse(o=>{
  if(!o.isMesh||Array.isArray(o.material)||!o.geometry?.getAttribute('cityRoom')||o.userData.connectedShopRoom)return;
  if(!/^(?:Retail glass [AB]|Window glass dark) · room lighting$/i.test(o.material.name))return;
  selected.push(o);
 });
 const counts=new Map();for(const o of selected)counts.set(o.material,(counts.get(o.material)||0)+1);
 const p=new THREE.Vector3(),pending=new Map();
 for(const o of selected){
  const m=o.material;
  if(users.get(m)!==counts.get(m)){stats.skippedShared++;continue}
  const a=o.geometry.getAttribute('cityRoom'),pos=o.geometry.getAttribute('position');
  if(!pos||a.count!==pos.count||o.geometry.index||pos.count%3)continue;
  const data=new Float32Array(pos.count*2);let n=0;
  for(let i=0;i<pos.count;i++)data[i*2+1]=-1;
  for(let i=0;i<pos.count;i+=3){
   const profile=Math.round(a.getW(i)),layout=shopLayouts.find(q=>q.profile===profile);
   if(!layout)continue;
   const xs=[];let valid=true;
   for(let j=0;j<3;j++){
    const k=i+j;
    p.fromBufferAttribute(pos,k).applyMatrix4(o.matrixWorld);
    if(Math.round(a.getW(k))!==profile||a.getZ(k)<0||p.y<.34||p.y>3.36||Math.abs(p.z-17.47)>.12||p.x<layout.min-.02||p.x>layout.max+.02){valid=false;break}
    xs.push(shopRoomX(profile,p.x));
   }
   if(!valid)continue;
   for(let j=0;j<3;j++){data[(i+j)*2]=xs[j];data[(i+j)*2+1]=layout.seed}
   n+=3;
  }
  if(!pending.has(m))pending.set(m,[]);
  pending.get(m).push({o,data,n});
 }
 // Patch a material only if every user can receive a complete attribute.
 // Even meshes without any connected panes get the negative sentinel.
 for(const [m,entries] of pending){
  if(entries.length!==users.get(m)||!entries.some(e=>e.n>0)){stats.skippedShared++;continue}
  for(const {o,data,n} of entries){
   o.geometry.setAttribute('cityShopRoom',new THREE.BufferAttribute(data,2));
   o.userData.connectedShopRoom=true;stats.meshes++;stats.vertices+=n;stats.attributeBytes+=data.byteLength;
   const a=o.geometry.getAttribute('cityRoom');
   for(let i=0;i<a.count;i+=3)if(data[i*2+1]>=0)shops.add(Math.round(a.getW(i)));
  }
  const old=m.onBeforeCompile,oldKey=m.customProgramCacheKey();
  m.onBeforeCompile=function(shader,renderer){
   old.call(this,shader,renderer);
   try{const p=connectedShopShader(shader.vertexShader,shader.fragmentShader);shader.vertexShader=p.vertex;shader.fragmentShader=p.fragment}
   catch(e){console.warn('Connected storefront fallback',e)}
  };
  m.customProgramCacheKey=()=>oldKey+'|connected-shop-room-v2';m.needsUpdate=true;
 }
 stats.shops=shops.size;return stats;
}
