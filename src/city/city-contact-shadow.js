// Correct buried contact shadows using the existing street-height provider.
// Cache only exact stationary coordinates, so moving objects never reuse stale ground.
const heights=new WeakMap();
export function contactShadowHeight(root,vehicle,ground){
 const walk=root.userData.walkGround;
 const old=vehicle?.33:(Number.isFinite(walk)?walk+.009:Math.max(.34,root.position.y-.035));
 if(typeof ground!=='function')return old;
 // The pedestrian motion system has already queried the same height provider.
 if(!vehicle&&Number.isFinite(walk))return walk+.012;
 const {x,z}=root.position,entry=heights.get(root);
 let surface;
 if(entry&&entry.x===x&&entry.z===z&&entry.ground===ground)surface=entry.surface;
 else{surface=ground(x,z);heights.set(root,{x,z,ground,surface})}
 if(!Number.isFinite(surface)||surface<-.1||surface>.6)return old;
 // Only fix under-surface shadows; leave lower/unknown terrain and old poses alone.
 return Math.max(old,surface+.012);
}
