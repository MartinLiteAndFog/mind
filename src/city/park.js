import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// Procedural deciduous vegetation; no spherical crown meshes. Mapped paths remain independent.
export function buildPark(scene,{boundary,paths,areas=[],clearings=[],inside,distSeg,grass,walk}){
 let seed=602113;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};const rr=(a,b)=>a+(b-a)*random();
 const group=new THREE.Group();group.name='Madison Square Park · natural canopy';scene.add(group);
 const M=(color,roughness=.9,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
 const bark=M(0x514b3d),wood=M(0x584c39),iron=M(0x303b36,.64,.5),soil=M(0x655944),stone=M(0xa6a399),bronze=M(0x536d57,.58,.48);
 const staticBins=new Map();const cube=new THREE.BoxGeometry(1,1,1),cylinder=new THREE.CylinderGeometry(1,1,1,8);
 function add(geo,mat,position,scale,quaternion=null){const ob=new THREE.Object3D();ob.position.copy(position);ob.scale.copy(scale);if(quaternion)ob.quaternion.copy(quaternion);ob.updateMatrix();let arr=staticBins.get(mat);if(!arr)staticBins.set(mat,arr=[]);arr.push(geo.clone().applyMatrix4(ob.matrix))}
 const V=(x,y,z)=>new THREE.Vector3(x,y,z);
 function box(mat,x,y,z,w,h,d,angle=0){add(cube,mat,V(x,y,z),V(w,h,d),new THREE.Quaternion().setFromAxisAngle(V(0,1,0),angle))}
 function limb(a,b,r0,r1=r0,mat=bark){const v=b.clone().sub(a);if(v.length()<.02)return;const geom=r0===r1?cylinder:new THREE.CylinderGeometry(r1/r0,1,1,8);add(geom,mat,a.clone().add(b).multiplyScalar(.5),V(r0,v.length(),r0),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize()));if(geom!==cylinder)geom.dispose()}
 // Leaf atlas: painted translucent vein detail and individually shaped, non-overlapping leaf silhouettes.
 // Each textured quad represents a cluster; alpha cutouts provide a real irregular silhouette.
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const cx=canvas.getContext('2d');
 for(let i=0;i<880;i++){
  const theta=rr(0,Math.PI*2),rad=Math.sqrt(random())*219;
  const edge=1+.09*Math.sin(theta*5)+.07*Math.cos(theta*9);const x=256+Math.cos(theta)*rad*edge,y=256+Math.sin(theta)*rad*edge*.93;
  const w=rr(19,38),h=w*rr(.48,.78),a=rr(0,Math.PI*2);
  cx.save();cx.translate(x,y);cx.rotate(a);
  const c=Math.floor(rr(0,4));const colors=['#5b7936','#76954b','#3e632e','#8d9f52'];cx.fillStyle=colors[c];
  cx.beginPath();cx.moveTo(-w*.54,0);cx.bezierCurveTo(-w*.27,-h*.67,w*.17,-h*.61,w*.58,0);cx.bezierCurveTo(w*.16,h*.61,-w*.27,h*.67,-w*.54,0);cx.fill();
  cx.strokeStyle='rgba(190,205,126,.36)';cx.lineWidth=.85;cx.beginPath();cx.moveTo(-w*.45,0);cx.lineTo(w*.45,0);cx.stroke();cx.restore();
 }
 const leafTex=new THREE.CanvasTexture(canvas);leafTex.colorSpace=THREE.SRGBColorSpace;leafTex.anisotropy=4;leafTex.minFilter=THREE.LinearMipmapLinearFilter;
 const leafMat=new THREE.MeshStandardMaterial({map:leafTex,alphaTest:.19,side:THREE.DoubleSide,roughness:.92,vertexColors:true,alphaToCoverage:true});
 // Keep outward crown normals independent of card orientation; prevents alternating black and bright cards.
 leafMat.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',THREE.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;','// canopy uses outward vertex normals'))};leafMat.customProgramCacheKey=()=>'park-canopy-v3';
 // Spatial batches allow frustum culling; LOD swaps without rebuilding trees.
 const tiles=new Map(),trees=[],furniture=[],lampPoints=[];const cleared=(x,z,margin=0)=>clearings.some(c=>Math.hypot(x-c.x,z-c.z)<c.r+margin);
 function card(tile,pos,w,h,q,tint,normal,nearOnly=false){
  const vertices=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([x,y])=>V(x*w,y*h,0).applyQuaternion(q).add(pos));
  const emit=b=>{for(const i of [0,1,2,0,2,3]){const p=vertices[i];b.p.push(p.x,p.y,p.z);b.n.push(normal.x,normal.y,normal.z);b.c.push(tint.r,tint.g,tint.b);b.uv.push(i===1||i===2?1:0,i>=2?1:0)}};
  if(!nearOnly)emit(tile.low);emit(tile.high);
 }
 const buf=()=>({p:[],n:[],c:[],uv:[]});const tileAt=(x,z)=>{const k=Math.floor(x/36)+':'+Math.floor(z/36);if(!tiles.has(k))tiles.set(k,{low:buf(),high:buf()});return tiles.get(k)};
 function tree(x,z,size,species){
  const height=rr(9.8,14.4)*size, width=rr(3.4,5.1)*size, trunkR=rr(.20,.36)*size, root=V(x,.19,z);
  const bend=V(x+rr(-.43,.43)*size,height*.42,z+rr(-.43,.43)*size),top=V(x+rr(-.45,.45),height*.82,z+rr(-.45,.45));
  limb(root,bend,trunkR,trunkR*.62);limb(bend,top,trunkR*.62,trunkR*.17);
  for(let i=0;i<4;i++){const a=i*Math.PI/2+rr(-.3,.3);limb(V(x+Math.cos(a)*trunkR*1.9,.20,z+Math.sin(a)*trunkR*1.9),V(x,.75,z),trunkR*.30,trunkR*.16)}
  const center=V(x,height*.76,z),tile=tileAt(x,z);
  const palette=[0xd0dfa8,0xb3ce90,0xa7c496,0xc0d59a,0x9db97d];
  for(let j=0;j<14;j++){
   const a=j*2.39996+rr(-.32,.32),r=width*rr(.35,.91),y=height*(j<9?rr(.53,.82):rr(.78,.97));
   const end=V(x+Math.cos(a)*r,y,z+Math.sin(a)*r);const fork=V(x+Math.cos(a)*r*.52,height*rr(.44,.62),z+Math.sin(a)*r*.52);
   limb(j<9?bend:top,fork,trunkR*.34,trunkR*.14);limb(fork,end,trunkR*.14,.028*size);
   for(let k=0;k<7;k++){
    const p=end.clone().add(V(rr(-1.3,1.3)*size,rr(-.65,.85)*size,rr(-1.3,1.3)*size));
    const a2=rr(0,Math.PI*2),tilt=rr(.3,1.28);const quat=new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt,a2,rr(-.65,.65),'YXZ'));
    const n=p.clone().sub(center).normalize();n.y+=.82;n.normalize();if(n.lengthSq()<.01)n.set(0,1,0);
    const color=new THREE.Color(palette[(j+species)%palette.length]).multiplyScalar(rr(.86,1.10));
    card(tile,p,rr(2.3,4.0)*size,rr(2.0,3.5)*size,quat,color,n,k>=5);
   }
  }
  // dark irregular root bed, mostly concealed by grass.
  const geo=new THREE.CircleGeometry(trunkR*rr(2.4,3.7),10);geo.rotateX(-Math.PI/2);add(geo,soil,V(x,.152,z),V(1,1,1));geo.dispose();
  trees.push({x,z,height,width});
 }
 const minX=Math.min(...boundary.map(p=>p[0])),maxX=Math.max(...boundary.map(p=>p[0])),minZ=Math.min(...boundary.map(p=>p[1])),maxZ=Math.max(...boundary.map(p=>p[1]));
 const segments=paths.flatMap(p=>p.points.slice(1).map((b,i)=>[p.points[i],b,p.width]));
 const edgeDist=p=>Math.min(...boundary.map((a,i)=>distSeg(p,a,boundary[(i+1)%boundary.length])));
 const pathDist=p=>Math.min(...segments.map(([a,b,w])=>distSeg(p,a,b)-w/2));
 function acceptable(x,z){const p=[x,z];return inside(p,boundary)&&!cleared(x,z,3.8)&&!areas.some(a=>inside(p,a))&&edgeDist(p)>2.1&&pathDist(p)>1.65&&!trees.some(t=>Math.hypot(x-t.x,z-t.z)<6.6)}
 // Prefer perimeter and path-side canopy, leaving broad lawns. Tree positions are inferred, not a census.
 for(let i=0;i<2200&&trees.length<125;i++){
  const x=rr(minX,maxX),z=rr(minZ,maxZ);if(!acceptable(x,z))continue;
  const e=edgeDist([x,z]),d=pathDist([x,z]);if(e>15&&d>8&&random()<.86)continue;
  tree(x,z,rr(.72,1.05),Math.floor(rr(0,5)));
 }
 // Continuous mapped path ribbons with mitered joins and world-scale UVs.
 const pathMat=walk.clone();pathMat.color.set(0xb9b8b2);pathMat.roughness=.96;
 if(pathMat.map){pathMat.map=pathMat.map.clone();pathMat.map.repeat.set(1,1);pathMat.map.needsUpdate=true}
 if(pathMat.normalMap){pathMat.normalMap=pathMat.normalMap.clone();pathMat.normalMap.repeat.set(1,1);pathMat.normalMap.needsUpdate=true}
 function ribbon(points,width,material,y){
  const pos=[],uv=[],idx=[];
  for(let i=0;i<points.length;i++){
   const p=points[i],a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;
   for(const s of [-1,1]){const x=p[0]-dz/l*width*.5*s,z=p[1]+dx/l*width*.5*s;pos.push(x,y,z);uv.push(x/2.5,z/2.5)}
   if(i){const k=i*2;idx.push(k-2,k,k-1,k-1,k,k+1)}
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();const m=new THREE.Mesh(geo,material);m.receiveShadow=true;m.material.side=THREE.DoubleSide;group.add(m);return m
 }
 for(const p of paths)ribbon(p.points,p.width,pathMat,.22);
 // Low black iron park fence, entrance gaps determined from mapped path endpoints.
 const fenceCanvas=document.createElement('canvas');fenceCanvas.width=256;fenceCanvas.height=128;const fc=fenceCanvas.getContext('2d');fc.fillStyle='#28342d';fc.fillRect(0,12,256,7);fc.fillRect(0,101,256,6);
 for(let i=0;i<10;i++){let x=i*25.6+7;fc.fillRect(x,10,5,106);fc.beginPath();fc.moveTo(x-3,12);fc.lineTo(x+2.5,2);fc.lineTo(x+8,12);fc.fill()}
 const ft=new THREE.CanvasTexture(fenceCanvas);ft.colorSpace=THREE.SRGBColorSpace;const fm=new THREE.MeshStandardMaterial({map:ft,alphaTest:.4,roughness:.78,side:THREE.DoubleSide});
 let fencePanels=0;
 for(let i=0;i<boundary.length;i++){
  const a=boundary[i],b=boundary[(i+1)%boundary.length],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);const count=Math.ceil(l/2.5);
  for(let j=0;j<count;j++){
   const t=(j+.5)/count,x=a[0]+dx*t,z=a[1]+dz*t;if(pathDist([x,z])<.9)continue;
   const len=l/count;const angle=-Math.atan2(dz,dx);
   const p=new THREE.PlaneGeometry(len,.82);add(p,fm,V(x,.70,z),V(1,1,1),new THREE.Quaternion().setFromAxisAngle(V(0,1,0),angle));p.dispose();
   box(stone,x,.26,z,len,.23,.22,angle);
   const xx=a[0]+dx*j/count,zz=a[1]+dz*j/count;box(iron,xx,.73,zz,.07,1.08,.07);
   fencePanels++;
  }
 }
 function bench(x,z,angle){
  const c=Math.cos(angle),s=Math.sin(angle);const B=(m,xx,y,zz,w,h,d)=>box(m,x+xx*c+zz*s,y,z-xx*s+zz*c,w,h,d,angle);
  for(let i=0;i<5;i++)B(wood,0,.60,-.23+i*.109,1.88,.045,.095);
  for(let i=0;i<4;i++)B(wood,0,.82+i*.115,.30+i*.022,1.88,.095,.044);
  for(const a of [-.77,.77]){B(iron,a,.40,.03,.075,.46,.54);B(iron,a,.75,.32,.073,.79,.07);B(iron,a,.82,.02,.075,.065,.51)}
  furniture.push([x,z,angle]);
 }
 for(let i=0;i<180&&furniture.length<24;i++){
  const [a,b,w]=segments[Math.floor(random()*segments.length)];const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<3.2)continue;
  const side=random()<.5?-1:1,off=w/2+.63,t=rr(.2,.8),x=a[0]+dx*t-dz/l*off*side,z=a[1]+dz*t+dx/l*off*side;
  if(cleared(x,z)||!inside([x,z],boundary)||pathDist([x,z])<.35||edgeDist([x,z])<1.3||trees.some(q=>Math.hypot(x-q.x,z-q.z)<1.2)||furniture.some(q=>Math.hypot(x-q[0],z-q[1])<5))continue;
  bench(x,z,-Math.atan2(dz,dx)+(side>0?Math.PI:0));
 }
 // Traditional dark cast-iron park lanterns, spaced beside real footpaths.
 const lampGlass=M(0xffdfb1,.38);lampGlass.name='Park lamp';lampGlass.emissive=new THREE.Color(0xffcf94);
 function lamp(x,z){const y=.25;limb(V(x,y,z),V(x,y+.24,z),.17,.13,iron);limb(V(x,y+.24,z),V(x,y+.64,z),.10,.065,iron);limb(V(x,y+.64,z),V(x,y+3.1,z),.047,.031,iron);
  limb(V(x,y+3.07,z),V(x,y+3.18,z),.11,.16,iron);
  limb(V(x,y+3.19,z),V(x,y+3.57,z),.115,.20,lampGlass);
  for(const a of [-1,1])for(const b of [-1,1])limb(V(x+a*.083,y+3.16,z+b*.083),V(x+a*.14,y+3.57,z+b*.14),.014,.014,iron);
  limb(V(x,y+3.57,z),V(x,y+3.65,z),.225,.21,iron);limb(V(x,y+3.65,z),V(x,y+3.80,z),.21,.025,iron);
  lampPoints.push({x,y:y+3.42,z,angle:0,park:true});
 }
 // Two lamps frame the kiosk service plaza; the rest follow mapped footpaths.
 for(const c of clearings.slice(0,1))for(const [dx,dz] of [[-5.3,2.1],[4.3,-4.8]])if(inside([c.x+dx,c.z+dz],boundary))lamp(c.x+dx,c.z+dz);
 for(let i=0;i<320&&lampPoints.length<16;i++){
  const [a,b,w]=segments[Math.floor(random()*segments.length)];const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<2.8)continue;
  const t=rr(.15,.85),side=random()<.5?-1:1,off=w*.5+.52,x=a[0]+dx*t-dz/len*off*side,z=a[1]+dz*t+dx/len*off*side;
  if(!inside([x,z],boundary)||edgeDist([x,z])<1.6||pathDist([x,z])<.15||cleared(x,z)||trees.some(q=>Math.hypot(x-q.x,z-q.z)<1.9)||furniture.some(q=>Math.hypot(x-q[0],z-q[1])<1.4)||lampPoints.some(q=>Math.hypot(x-q.x,z-q.z)<9.2))continue;lamp(x,z);
 }
 // cylindrical park bins near selected benches; restrained geometry.
 for(let i=0;i<furniture.length;i+=4){const [x,z]=furniture[i];limb(V(x+1.24,.23,z),V(x+1.24,.96,z),.26,.24,iron);limb(V(x+1.24,.95,z),V(x+1.24,1.0,z),.29,.29,iron)}
 function foliageGeometry(b){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.uv,2));g.computeBoundingSphere();return g}
 const lod=[];for(const t of tiles.values()){const low=foliageGeometry(t.low),high=foliageGeometry(t.high);const o=new THREE.Mesh(low,leafMat);o.castShadow=o.receiveShadow=true;o.userData.parkAsset=true;group.add(o);lod.push({o,low,high})}
 for(const [m,gs] of staticBins){const a=gs.map(g=>g.index?g.toNonIndexed():g);const g=mergeGeometries(a,false);if(g){const ob=new THREE.Mesh(g,m);ob.castShadow=ob.receiveShadow=true;ob.userData.parkAsset=true;group.add(ob)}for(const v of a)v.dispose();for(const v of gs)if(!a.includes(v))v.dispose()}
 return {lampPoints,benches:furniture.map(([x,z,angle])=>({x,z,angle})),treePositions:trees.map(q=>({x:q.x,z:q.z})),setQuality(high){for(const p of lod)p.o.geometry=high?p.high:p.low},stats:{lamps:lampPoints.length,clearings:clearings.length,trees:trees.length,benches:furniture.length,fencePanels,paths:paths.length,foliageTriangles:lod.reduce((s,p)=>s+p.low.attributes.position.count/3,0),highFoliageTriangles:lod.reduce((s,p)=>s+p.high.attributes.position.count/3,0),foliageBatches:lod.length,placement:'inferred trees and furniture; mapped park polygon and paths'}};
}

