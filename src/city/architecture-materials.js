import * as THREE from 'three';

// Architectural finish only. No shader patches, geometry subdivision or lights.
// Existing photographic colour maps and other texture coordinates are preserved.
const roof=/^(?:roof|roof membrane|tower roof|ibm roof)$/i;
const wall=/^(?:blue painted masonry|brick side wall|party brick|buff stone|buff detail|cream plaster|grey stone|grey detail|concrete|tower limestone|tower lighter pier|tower balcony slab|ibm granite|ibm limestone|ibm limestone joint|pale limestone|cut stone trim|weathered limestone|weathered trim|limestone|sandstone|terracotta|brick2?)$/i;
export function architectureFinishKind(material){
 if(!material?.isMeshStandardMaterial||material.visible===false||material.transparent||material.map||material.vertexColors||material.emissiveIntensity>0&&material.emissive?.getHex()!==0)return null;
 return roof.test(material.name)?'roof':wall.test(material.name)?'wall':null;
}

// Periodic value noise: continuous across the wrap seam.
function hash(x,y,seed){let n=Math.imul(x+seed,374761393)^Math.imul(y+seed*3,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295}
function noise(u,v,nx,ny,seed){
 const x=u*nx,y=v*ny,i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;
 const t=a*a*(3-2*a),s=b*b*(3-2*b);
 const h=(dx,dy)=>hash((i+dx+nx)%nx,(j+dy+ny)%ny,seed);
 return THREE.MathUtils.lerp(THREE.MathUtils.lerp(h(0,0),h(1,0),t),THREE.MathUtils.lerp(h(0,1),h(1,1),t),s);
}
export function finishPixels(kind,size=512){
 const data=new Uint8ClampedArray(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=x/size,v=y/size;
  const low=noise(u,v,4,4,17),mid=noise(u,v,13,13,29),fine=noise(u,v,67,67,41);
  const grain=hash(x,y,83)-.5;
  let c;
  if(kind==='roof'){
   // Fine mineral granules, irregular repair patches and subtle membrane seams.
   const seam=Math.min((u*6)%1,1-(u*6)%1);
   c=244-22*low-13*mid-10*fine+grain*15-(seam<.012?10:0);
  }else{
   // Cool mineral mottling and faint elongated rain/soot streaks; retain
   // the original limestone, buff or blue painted masonry hue.
   const streak=noise(u,v,39,4,59);
   c=252-12*low-7*mid-5*fine-12*Math.pow(streak,4)+grain*9;
  }
  const i=(y*size+x)*4;
  data[i]=Math.round(c);data[i+1]=Math.round(c);data[i+2]=Math.round(c);data[i+3]=255;
 }
 return data;
}
function makeTexture(kind){
 const size=512,t=new THREE.DataTexture(finishPixels(kind,size),size,size,THREE.RGBAFormat);
 t.name='Architecture finish · '+kind;t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;
 t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=4;t.channel=1;t.needsUpdate=true;return t;
}
export function applyArchitectureFinishes(scene){
 const stats={meshes:0,materials:0,wallMeshes:0,roofMeshes:0,vertices:0,uvBytes:0,textureBytes:0,trianglesAdded:0,drawCallsAdded:0,skippedUV:0,skippedMultiMaterial:0};
 const textures=new Map(),materials=new Map();
 const world=new THREE.Vector3(),normal=new THREE.Vector3(),nm=new THREE.Matrix3();
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.userData.contextMassing||o.userData.massing||o.userData.roofEquipment)return;
  // Only the detailed architecture GLBs. The context massing, decorative objects,
  // actors, street furniture, windows and all transparent surfaces are excluded.
  let architectural=!!o.userData.buildingBin;
  for(let a=o;!architectural&&a;a=a.parent)architectural=/^23rd Street · Blender architectural detail$|^One Madison · cool curtain wall v4$|^One Madison · LOD1$/.test(a.name);
  if(!architectural)return;
  if(Array.isArray(o.material)){stats.skippedMultiMaterial++;return}
  const original=o.material,kind=architectureFinishKind(original);
  if(!kind||o.userData.architectureFinish)return;
  const g=o.geometry,position=g.getAttribute('position'),normals=g.getAttribute('normal');
  // Never repurpose UV1, or change the tangent basis of the existing normalmap.
  if(!position||!normals||g.hasAttribute('uv1')||Object.values(original).some(v=>v?.isTexture&&v.channel===1)){stats.skippedUV++;return}
  const uv=new Float32Array(position.count*2);nm.getNormalMatrix(o.matrixWorld);
  for(let i=0;i<position.count;i++){
   world.fromBufferAttribute(position,i).applyMatrix4(o.matrixWorld);
   normal.fromBufferAttribute(normals,i).applyMatrix3(nm).normalize();
   if(kind==='roof'||Math.abs(normal.y)>.75){uv[2*i]=world.x/6;uv[2*i+1]=world.z/6}
   else{uv[2*i]=(world.x+world.z)*Math.SQRT1_2/5;uv[2*i+1]=world.y/8}
  }
  // Share all original buffers; only the additional UV attribute is allocated.
  // GLB geometries are static, so never mutate the original buffer layout.
  const projected=new THREE.BufferGeometry();
  projected.index=g.index;for(const [key,value] of Object.entries(g.attributes))projected.setAttribute(key,value);
  projected.setAttribute('uv1',new THREE.BufferAttribute(uv,2));
  for(const entry of g.groups)projected.addGroup(entry.start,entry.count,entry.materialIndex);
  projected.setDrawRange(g.drawRange.start,g.drawRange.count);
  projected.boundingBox=g.boundingBox;projected.boundingSphere=g.boundingSphere;
  projected.name=g.name;projected.userData={...g.userData};
  let m=materials.get(original);
  if(!m){
   if(!textures.has(kind))textures.set(kind,makeTexture(kind));
   m=original.clone();m.map=textures.get(kind);m.needsUpdate=true;
   // Keep the material name for the existing roof-placement and lighting logic.
   materials.set(original,m);
  }
  o.geometry=projected;o.material=m;o.userData.architectureFinish=kind;
  stats.meshes++;stats[kind+'Meshes']++;stats.vertices+=position.count;stats.uvBytes+=uv.byteLength;
 });
 stats.materials=materials.size;stats.textureBytes=textures.size*512*512*4;
 return stats;
}
