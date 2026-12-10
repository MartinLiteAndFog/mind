// Look-Paket facades: echte Fassadentiefe für die Kontextgebäude als Cluster mit Bildfehler-Schranke.
// Additiv: die vorhandenen flachen Wände bleiben unverändert und sind zugleich die gröbste Stufe.
// Stufen je Block: 0 = aus (flache Wand mit Fenster-Shader), 1 = Pfeiler und Laibung, 2 = dazu Rahmen, Glas, Fensterbank.
import * as THREE from 'three';
import {buildLibrary,blockKey,STYLES} from './geometry.js';
import {collectFaces,makeBlocks} from './collect.js';
import {createFacadeMaterial,facadeNight} from './material.js';
export function apply(city,options={}){
 const {scene,renderer}=city,q=new URLSearchParams(location.search);
 const opt={budget:Number(q.get('facadeBudget'))||options.budget||450000,tauDepth:Number(q.get('facadeTau'))||options.tauDepth||1.0,tauDetail:options.tauDetail||1.2,maxDistance:options.maxDistance||420,fadeSeconds:q.has('facadeFade')?Number(q.get('facadeFade')):options.fadeSeconds??.35,shadows:q.get('facadeShadows')==='1'||!!options.shadows};
 const faces=collectFaces(scene),blocks=makeBlocks(faces);
 const stats={faces:faces.length,blocks:blocks.length,cells:blocks.reduce((s,b)=>s+b.cells,0),kinds:blocks.reduce((m,b)=>(m[b.kind]=(m[b.kind]||0)+1,m),{}),budget:opt.budget,triangles:0,shown:0,detailed:0,scale:1,selectMs:0,enabled:true,fading:0};
 if(!blocks.length)return {stats,setEnabled(){},dispose(){}};
 let clay=new THREE.Color(0xc2bfba);
 scene.traverse(o=>{if(o.isMesh&&o.userData.contextMassing&&o.material?.color)clay=o.material.color});
 const lib=buildLibrary(),material=createFacadeMaterial(clay);
 const mesh=new THREE.BatchedMesh(blocks.length,lib.vertices,lib.indices,material);
 mesh.name='Look · Fassaden-Cluster';mesh.perObjectFrustumCulled=false;mesh.sortObjects=false;mesh.frustumCulled=false;
 mesh.castShadow=opt.shadows;mesh.receiveShadow=true;mesh.userData.look='facades';
 const ids=[],tris=[];for(let k=0;k<lib.list.length;k++){ids[k]=mesh.addGeometry(lib.list[k].geometry);tris[k]=lib.list[k].triangles}
 const M=new THREE.Matrix4(),data=new THREE.Vector4(),up=new THREE.Vector3(0,1,0),X=new THREE.Vector3(),Y=new THREE.Vector3(),P=new THREE.Vector3();
 const level=new Uint8Array(blocks.length),want=new Uint8Array(blocks.length);
 // Einblendung je Cluster (0…1) und die Menge der gerade wechselnden Cluster
 const fade=new Float32Array(blocks.length),fading=new Set();let lastTick=0;
 const writeFade=i=>{const b=blocks[i];mesh.setColorAt(i,data.set(b.data[0],b.data[1]*4+fade[i],b.data[2],b.data[3]))};
 function tick(){
  const now=performance.now(),dt=Math.min(.1,(now-lastTick)/1000);lastTick=now;if(!fading.size||dt<=0)return;
  const step=dt/opt.fadeSeconds;
  for(const i of fading){
   if(want[i]>0){fade[i]=Math.min(1,fade[i]+step);if(fade[i]>=1)fading.delete(i)}
   else{fade[i]=Math.max(0,fade[i]-step);if(fade[i]<=0){fading.delete(i);mesh.setVisibleAt(i,false);level[i]=0}}
   writeFade(i);
  }
  stats.fading=fading.size;
 }
 blocks.forEach((b,i)=>{
  const f=faces[b.face];
  if(b.kind==='win'){b.k1=blockKey(f.modern,b.nb,b.nf,1);b.k0=blockKey(f.modern,b.nb,b.nf,0)}
  else{b.k0=lib.extra[b.name0];b.k1=lib.extra[b.name1||b.name0];if(b.k0===undefined||b.k1===undefined)throw Error('Bauteil fehlt: '+b.name0)}
  const id=mesh.addInstance(ids[b.k1]);if(id!==i)throw Error('Instanzreihenfolge');
  X.copy(f.t).multiplyScalar(b.sx);Y.copy(up).multiplyScalar(b.sy);
  P.copy(f.origin).addScaledVector(f.t,b.ox).addScaledVector(up,b.oy);
  M.makeBasis(X,Y,f.normal).setPosition(P);mesh.setMatrixAt(i,M);
  mesh.setColorAt(i,data.set(b.data[0],b.data[1]*4,b.data[2],b.data[3]));mesh.setVisibleAt(i,false);
 });
 for(const f of faces)f.d=f.err;
 scene.add(mesh);
 const frustum=new THREE.Frustum(),pm=new THREE.Matrix4(),sphere=new THREE.Sphere(),eye=new THREE.Vector3(),dir=new THREE.Vector3(),size=new THREE.Vector2();
 let scale=1,lastKey='',first=true;
 // Blendet die Stadt eine Kachel oder ein Gebäude aus, verschwinden auch dessen Cluster
 const shownDeep=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
 let visKey=0;
 function select(camera){
  const t0=performance.now();
  renderer.getDrawingBufferSize(size);
  const e=camera.matrixWorld.elements,key=e.join(',')+camera.projectionMatrix.elements[0]+'|'+camera.projectionMatrix.elements[5]+'|'+size.y+'|'+scale;
  let vk=0;for(let i=0;i<faces.length;i+=7)vk=(vk*31+(shownDeep(faces[i].mesh)?1:2))|0;
  if(key===lastKey&&vk===visKey)return;lastKey=key;visKey=vk;
  pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);frustum.setFromProjectionMatrix(pm);
  eye.setFromMatrixPosition(camera.matrixWorld);camera.getWorldDirection(dir);
  const ortho=camera.isOrthographicCamera,pe=camera.projectionMatrix.elements;
  // Pixel je Szeneneinheit: orthografisch konstant, perspektivisch geteilt durch die Entfernung
  const k=ortho?size.y*pe[5]/2:size.y*pe[5]/2;
  const tD=opt.tauDepth*scale,tF=opt.tauDetail*scale;
  let total=0,shown=0,detailed=0;
  for(let fi=0;fi<faces.length;fi++){
   const f=faces[fi];let hide=!shownDeep(f.mesh),ppu=k;
   if(!hide)
   // abgewandte Wände und Wände außerhalb des Bildes überspringen
   if(ortho){if(f.normal.x*dir.x+f.normal.z*dir.z+f.normal.y*dir.y>-.02)hide=true}
   else{const vx=f.cx-eye.x,vy=f.cy-eye.y,vz=f.cz-eye.z;
    if((f.origin.x-eye.x)*f.normal.x+(f.origin.y-eye.y)*f.normal.y+(f.origin.z-eye.z)*f.normal.z>-.05)hide=true;
    else{const dist=Math.max(.5,Math.hypot(vx,vy,vz)-f.r);if(dist>opt.maxDistance||f.d*k/dist<tD)hide=true}}
   if(!hide){sphere.center.set(f.cx,f.cy,f.cz);sphere.radius=f.r;if(!frustum.intersectsSphere(sphere))hide=true}
   if(!hide&&ortho&&f.d*k<tD)hide=true;
   const end=f.first+f.count;
   if(hide){for(let i=f.first;i<end;i++)want[i]=0;continue}
   for(let i=f.first;i<end;i++){
    const b=blocks[i];sphere.center.set(b.x,b.y,b.z);sphere.radius=b.r;
    if(!frustum.intersectsSphere(sphere)){want[i]=0;continue}
    if(!ortho){const dist=Math.max(.5,Math.hypot(b.x-eye.x,b.y-eye.y,b.z-eye.z)-b.r*.5);ppu=k/dist}
    if(b.err*ppu<tD){want[i]=0;continue}
    if(b.bar*ppu>=tF){want[i]=2;total+=tris[b.k0];detailed++}else{want[i]=1;total+=tris[b.k1]}
    shown++;
   }
  }
  for(let i=0;i<blocks.length;i++){
   const w=want[i],l=level[i];if(w===l)continue;
   if(w===0){if(opt.fadeSeconds>0){fading.add(i);continue}mesh.setVisibleAt(i,false)}
   else{if(l===0){mesh.setVisibleAt(i,true);if(opt.fadeSeconds>0&&!first){fade[i]=Math.min(fade[i],.02);fading.add(i)}else fade[i]=1;writeFade(i)}else if(fade[i]<1)fading.add(i);
    mesh.setGeometryIdAt(i,ids[w===2?blocks[i].k0:blocks[i].k1])}
   level[i]=w;
  }
  // Budgetregler: Bildfehler-Schranke anheben, wenn zu viele Dreiecke sichtbar wären, und wieder absenken
  if(total>opt.budget)scale=Math.min(8,scale*Math.max(1.08,Math.sqrt(total/opt.budget)));
  else if(scale>1&&total<opt.budget*.7)scale=Math.max(1,scale*.94);
  first=false;
  stats.triangles=total;stats.shown=shown;stats.detailed=detailed;stats.scale=+scale.toFixed(2);stats.selectMs=+(performance.now()-t0).toFixed(2);
 }
 const base=mesh.onBeforeRender;
 mesh.onBeforeRender=function(r,s,camera,...rest){
  facadeNight.value=window.__cityTime?window.__cityTime.night:0;
  // Im Schattendurchlauf (Tiefenmaterial, Kamera der Sonne) nichts auswählen: es gilt die Auswahl der Bildkamera
  const mat=rest[1];if(!(mat&&(mat.isMeshDepthMaterial||mat.isMeshDistanceMaterial))){select(camera);tick()}
  return base.call(this,r,s,camera,...rest);
 };
 return {stats,mesh,options:opt,debug:{faces,blocks,level},
  setEnabled(on){mesh.visible=!!on;stats.enabled=!!on},
  set(name,value){if(name in opt){opt[name]=value;lastKey=''}},
  dispose(){mesh.removeFromParent();mesh.dispose();material.dispose();for(const e of lib.list)e.geometry.dispose()}};
}
