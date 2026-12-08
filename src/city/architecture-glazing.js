import * as THREE from 'three';

// Approximate architectural glazing, NOT surveyed glass specifications.
// Opaque reflective panes retain the existing analytical room lighting;
// no transmission pass, shader changes, geometry or additional textures.
const upper=/^(?:window glass (?:blue(?: 2)?|bright|muted|dark)|window (?:cool|dark))$/i;
const shop=/^(?:shop glass|warm shop glass|retail glass(?: [AB])?)$/i;
const blinds=/^(?:window blind|interior blind)$/i;
const historicBins=new Set(['1016300','1016301','1016302','1016303','1016280','1016283','1016294','1016295','1016296','1016278','1016741','1088910','1087769']);
export function applyArchitectureGlazing(scene){
 const stats={upper:0,shop:0,blind:0,meshes:0,trianglesAdded:0,texturesAdded:0,drawCallsAdded:0};
 const visited=new Set(),neutral=new THREE.Color();
 scene.traverse(o=>{
  if(!o.isMesh||o.userData.contextMassing||o.userData.massing||o.isInstancedMesh||!historicBins.has(String(o.userData.buildingBin)))return;
  for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(!m?.isMeshStandardMaterial||m.transparent||m.map||m.transmission>0||m.userData.architectureGlazing||visited.has(m))continue;
   const name=m.name;
   const kind=upper.test(name)?'upper':shop.test(name)?'shop':blinds.test(name)?'blind':null;
   if(!kind)continue;
   // Work in linear light. Lower the diffuse blue-gray base so interior
   // illumination isn't masked by bright diffuse reflection. Retain the
   // relative variation between original dark and bright panes.
   const l=m.color.r*.2126+m.color.g*.7152+m.color.b*.0722;
   if(kind==='blind'){
    neutral.setRGB(l*.96,l*.92,l*.85);
    m.color.lerp(neutral,.48);
    m.roughness=Math.max(m.roughness,.78);
   }else{
    const v=l*(kind==='shop'?.40:.53);
    neutral.setRGB(v*.89,v*.98,v*1.10);
    m.color.copy(neutral);
    m.metalness=.09;
    m.roughness=THREE.MathUtils.clamp(m.roughness+(kind==='shop'?.015:.045),.105,.22);
   }
   m.userData.architectureGlazing=kind;
   visited.add(m);stats[kind]++;
  }
  if((Array.isArray(o.material)?o.material:[o.material]).some(m=>m?.userData.architectureGlazing))stats.meshes++;
 });
 return stats;
}
