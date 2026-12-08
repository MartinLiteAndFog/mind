// Analytic indirect lighting for the shared three-storefront ray-box rooms.
// No extra geometry, texture, uniform or render pass. Inactive on all other panes.
export function contrastRoomShader(fragment){
 const anchor='float blind=rear*(1.-isShop)';
 if(!fragment.includes('bool connectedShop=')||fragment.split(anchor).length!==2)return null;
 return fragment.replace(anchor,`
// Approximate localized ceiling sources in the room's normalized coordinates.
// Surface shading and a softer reflected fill make the floor, recesses and
// sidewalls read as depth rather than a single uniformly illuminated plane.
if(connectedShop){
 vec3 keyDelta=vec3((rp.x-.74)*1.7,(rp.y-.98)*.86,(rp.z-.54)*1.10);
 vec3 fillDelta=vec3((rp.x-.20)*1.7,(rp.y-.98)*.86,(rp.z-.40)*1.10);
 float keyLight=1./(1.+5.5*dot(keyDelta,keyDelta));
 float fillLight=1./(1.+6.5*dot(fillDelta,fillDelta));
 float surfaceShade=.80+.20*rear+.08*ceiling-.17*floorMask-.10*sideWall;
 float recess=smoothstep(.02,.23,min(rp.x,1.-rp.x));
 float wallBounce=.31+.72*keyLight+.40*fillLight;
 float illumination=clamp(wallBounce*surfaceShade*mix(.76,1.,recess),.18,1.02);
 // Keep daytime reflection and existing store-specific color/occupancy.
 room*=mix(1.,illumination,.38+.62*uRoomNight);
}
`+anchor);
}
export function applyConnectedRoomContrast(scene){
 const seen=new Set(),stats={materials:0,trianglesAdded:0,texturesAdded:0,drawCallsAdded:0};
 scene.traverse(o=>{
  if(!o.isMesh||Array.isArray(o.material))return;
  const m=o.material;
  if(seen.has(m)||m.userData.connectedRoomContrast||!m.customProgramCacheKey?.().includes('connected-shop-room'))return;
  seen.add(m);const before=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.onBeforeCompile=function(shader,renderer){
   before.call(this,shader,renderer);
   const patched=contrastRoomShader(shader.fragmentShader);
   if(patched)shader.fragmentShader=patched;
  };
  m.customProgramCacheKey=()=>key+'|connected-room-contrast-v1';
  m.userData.connectedRoomContrast=true;m.needsUpdate=true;stats.materials++;
 });
 return stats;
}
