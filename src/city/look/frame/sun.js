// frame · Sonne und Schatten.
// Standard ('single'): die vorhandene Stadtsonne (DirectionalLight) behält Licht und Shader; nur ihre Schattenkamera
// wird an die aktuelle Kamera angepasst (Übersicht orthografisch und Straße perspektivisch), mit Reserve gehalten und
// nur neu gerendert, wenn der benötigte Bereich die Box verlässt, die Auflösung stark verschenkt wird, die Sonne
// wandert oder die Stadt selbst Schatten ungültig macht. Keine Shader-Neukompilierung, gleiche Kosten pro Pixel.
// Option ('csm'): three SunLight mit 2 Kaskaden – gemessen +3,8 ms GPU in der Übersicht, daher nicht Standard.
import * as THREE from 'three';
import {SunLight} from 'three/addons/lights/SunLight.js';
import {SunLightShadow} from 'three/addons/lights/SunLightShadow.js';

const LAT=40.7409*Math.PI/180, GRID=Math.PI*29/180;
// Szenenachsen aus geoPoint() in prototype.js: x=M*(e cosG - n sinG), z=M*(-e sinG - n cosG)
const EAST=new THREE.Vector3(Math.cos(GRID),0,-Math.sin(GRID)), NORTH=new THREE.Vector3(-Math.sin(GRID),0,-Math.cos(GRID));

export function solar(hour,date=new Date()){
 const start=new Date(date.getFullYear(),0,1),doy=(date-start)/864e5+1;
 const dec=23.44*Math.PI/180*Math.sin(2*Math.PI*(284+doy)/365.25),ha=(hour-12)*Math.PI/12;
 const el=Math.asin(Math.sin(LAT)*Math.sin(dec)+Math.cos(LAT)*Math.cos(dec)*Math.cos(ha));
 const az=Math.atan2(-Math.sin(ha),Math.tan(dec)*Math.cos(LAT)-Math.sin(LAT)*Math.cos(ha));
 return {el,az,elDeg:el*180/Math.PI};
}
export function realSunVector(hour,out=new THREE.Vector3()){
 const {el,az}=solar(hour),e=Math.max(el,3*Math.PI/180);
 return out.copy(EAST).multiplyScalar(Math.sin(az)).addScaledVector(NORTH,Math.cos(az)).multiplyScalar(Math.cos(e)).setY(Math.sin(e)).normalize();
}

class HeldSunShadow extends SunLightShadow{updateMatrices(){}}

const _v=new THREE.Vector3(),_a=new THREE.Vector3(),_b=new THREE.Vector3();
const CORNER=[[-1,-1],[1,-1],[1,1],[-1,1]];
const EDGES=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];

export function createSun({scene,citySun,opts}){
 const sunVec=new THREE.Vector3(0,1,0),lastVec=new THREE.Vector3(),cityDir=new THREE.Vector3();
 const orient=new THREE.Matrix4(),orientT=new THREE.Matrix4();
 const corners=Array.from({length:8},()=>new THREE.Vector3()),pts=[];
 const stats={mode:'',refits:0,reason:'',texel:[],size:[],range:[0,0,0],holdFrames:0,elevationDeg:0,dir:opts.sun};
 // Originalzustand der Stadtsonne (für Rückbau)
 const orig={pos:citySun.position.clone(),target:citySun.target.position.clone(),cam:{...pick(citySun.shadow.camera)},mapSize:citySun.shadow.mapSize.clone(),normalBias:citySun.shadow.normalBias,bias:citySun.shadow.bias,radius:citySun.shadow.radius,autoUpdate:citySun.shadow.autoUpdate};
 const written=new THREE.Vector3().copy(citySun.position);
 cityDir.copy(citySun.position).sub(citySun.target.position).normalize();
 let held=[],attached=false,mode='',csm=null,lastMapSize=0;

 function pick(c){return {left:c.left,right:c.right,top:c.top,bottom:c.bottom,near:c.near,far:c.far}}
 function restoreCity(){
  citySun.position.copy(orig.pos);citySun.target.position.copy(orig.target);citySun.target.updateMatrixWorld();
  Object.assign(citySun.shadow.camera,orig.cam);citySun.shadow.camera.updateProjectionMatrix();
  citySun.shadow.bias=orig.bias;citySun.shadow.normalBias=orig.normalBias;citySun.shadow.radius=orig.radius;citySun.shadow.autoUpdate=orig.autoUpdate;
  if(!citySun.shadow.mapSize.equals(orig.mapSize)){citySun.shadow.mapSize.copy(orig.mapSize);citySun.shadow.map?.dispose();citySun.shadow.map=null}
  citySun.visible=true;
 }
 function attach(on){
  const want=on?opts.shadowMode:'';
  if(want===mode&&attached===!!on)return;
  // abbauen
  if(mode==='csm'&&csm){scene.remove(csm);citySun.visible=true}
  if(mode==='single'){orig.pos.copy(cityPos());restoreCity()}
  mode='';attached=false;held=[];lastMapSize=0;
  if(!on)return;
  mode=want;attached=true;stats.mode=mode;
  if(mode==='csm'){
   if(!csm){csm=new SunLight(0xffffff,1);csm.name='look-frame-sun';csm.castShadow=true;csm.shadow=new HeldSunShadow();csm.shadow.autoUpdate=false;csm.shadow.bias=-.00004}
   scene.add(csm);citySun.visible=false;
  }else{
   orig.pos.copy(citySun.position);written.copy(citySun.position);
   citySun.shadow.autoUpdate=false;
  }
 }
 function cityPos(){return citySun.position.equals(written)?orig.pos:citySun.position}
 // Konvexes Polytop: Kamerascheibe [d0,d1] geschnitten mit der Schicht y∈[yLo,yHi]; Ergebnis in Weltkoordinaten nach pts
 function slicePoints(camera,d0,d1,yLo,yHi){
  const inv=camera.projectionMatrixInverse,w=camera.matrixWorld;
  for(let i=0;i<4;i++){
   const n=_a.set(CORNER[i][0],CORNER[i][1],-1).applyMatrix4(inv),f=_b.set(CORNER[i][0],CORNER[i][1],1).applyMatrix4(inv);
   const nz=-n.z,fz=-f.z;
   corners[i].lerpVectors(n,f,(d0-nz)/(fz-nz)).applyMatrix4(w);
   corners[i+4].lerpVectors(n,f,(d1-nz)/(fz-nz)).applyMatrix4(w);
  }
  pts.length=0;
  for(const c of corners)if(c.y>=yLo&&c.y<=yHi)pts.push(c.clone());
  for(const [i,j] of EDGES){const p=corners[i],q=corners[j];for(const y of [yLo,yHi]){const t=(y-p.y)/(q.y-p.y);if(t>0&&t<1&&isFinite(t))pts.push(new THREE.Vector3().lerpVectors(p,q,t))}}
  return pts;
 }
 function viewDepthRange(camera){
  const ortho=camera.isOrthographicCamera,near=camera.near,lim=ortho?opts.orthoShadowDepth:opts.shadowFar,far=ortho?camera.far:Math.min(camera.far,lim);
  const p=slicePoints(camera,near,far,-3,opts.receiverTop);
  if(!p.length)return [near,Math.min(far,near+lim)];
  const vi=camera.matrixWorldInverse;let lo=Infinity,hi=-Infinity;
  for(const q of p){const z=-_v.copy(q).applyMatrix4(vi).z;lo=Math.min(lo,z);hi=Math.max(hi,z)}
  lo=Math.max(near,lo);hi=Math.min(far,hi,lo+lim);
  return [lo,Math.max(hi,lo+1)];
 }
 function desired(camera,d0,d1){
  if(!slicePoints(camera,d0,d1,-3,opts.receiverTop).length)slicePoints(camera,d0,d1,-1e5,1e5);
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity,z0=Infinity,z1=-Infinity;
  for(const q of pts){_v.copy(q).applyMatrix4(orientT);x0=Math.min(x0,_v.x);x1=Math.max(x1,_v.x);y0=Math.min(y0,_v.y);y1=Math.max(y1,_v.y);z0=Math.min(z0,_v.z);z1=Math.max(z1,_v.z)}
  return {cx:(x0+x1)/2,cy:(y0+y1)/2,hx:(x1-x0)/2,hy:(y1-y0)/2,z0,z1};
 }
 function fits(h,d){
  if(!h)return false;
  return Math.abs(d.cx-h.cx)+d.hx<=h.h&&Math.abs(d.cy-h.cy)+d.hy<=h.h&&Math.max(d.hx,d.hy)>=h.h*opts.shrinkRatio&&d.z1<=h.ceil-opts.ceiling*.5&&d.z0>=h.floor;
 }
 function box(d,res){
  let h=Math.max(d.hx,d.hy)*opts.shadowPad+opts.shadowMargin;const texel=2*h/res;
  return {cx:Math.round(d.cx/texel)*texel,cy:Math.round(d.cy/texel)*texel,h:h+texel,ceil:d.z1+opts.ceiling,floor:d.z0-20,texel};
 }
 function placeCam(cam,b){
  cam.left=-b.h;cam.right=b.h;cam.top=b.h;cam.bottom=-b.h;cam.near=.5;cam.far=b.ceil-b.floor+.5;cam.updateProjectionMatrix();
 }

 // pro Bild; gibt true zurück, wenn die Schattenkarte neu gerendert werden muss
 function update(camera,{hour,force=false,hold=false}){
  if(!attached)return false;
  // Hat die Stadt die Sonne selbst neu gesetzt (updateCityTime)? Dann Richtung übernehmen.
  if(mode==='single'&&!citySun.position.equals(written)){orig.pos.copy(citySun.position);cityDir.copy(citySun.position).sub(orig.target).normalize()}
  if(mode==='csm')cityDir.copy(citySun.position).sub(citySun.target.position).normalize();
  if(opts.sun==='real')realSunVector(hour,sunVec);else sunVec.copy(cityDir);
  stats.elevationDeg=+(Math.asin(sunVec.y)*180/Math.PI).toFixed(1);stats.dir=opts.sun;
  const light=mode==='csm'?csm:citySun,shadow=light.shadow;
  if(lastMapSize!==opts.shadowMapSize){shadow.mapSize.set(opts.shadowMapSize,opts.shadowMapSize);if(shadow.map){shadow.map.dispose();shadow.map=null}lastMapSize=opts.shadowMapSize;force=true}
  shadow.radius=opts.shadowRadius;
  if(mode==='csm'){csm.color.copy(citySun.color);csm.intensity=citySun.intensity;csm.position.copy(sunVec).multiplyScalar(100);csm.updateMatrixWorld()}
  if(lastVec.dot(sunVec)<.99995){lastVec.copy(sunVec);force=true;stats.reason='sun'}
  _v.set(0,1,0);if(Math.abs(_v.dot(sunVec))>.99)_v.set(0,0,1);
  orient.lookAt(_a.set(0,0,0),_b.copy(sunVec).negate(),_v);orientT.copy(orient).transpose();
  camera.updateMatrixWorld();
  const [d0,d1]=viewDepthRange(camera);
  let need=force;
  if(mode==='single'){
   const want=desired(camera,d0,d1);stats.range=[+d0.toFixed(1),0,+d1.toFixed(1)];
   if(!need&&!fits(held[0],want)&&!(hold&&held[0]))need=true;
   if(need){
    const b=box(want,opts.shadowMapSize);held=[b];
    const pos=_a.set(b.cx,b.cy,b.ceil).applyMatrix4(orient),tgt=_b.set(b.cx,b.cy,b.ceil-10).applyMatrix4(orient);
    citySun.position.copy(pos);written.copy(pos);citySun.target.position.copy(tgt);citySun.target.updateMatrixWorld();citySun.updateMatrixWorld();
    placeCam(shadow.camera,b);
    shadow.normalBias=Math.min(.3,Math.max(.03,b.texel*opts.normalBiasTexels));
    shadow.bias=-opts.depthBiasMeters/(b.ceil-b.floor);
   }
  }else{
   const lam=camera.isOrthographicCamera?0:opts.splitLambda,n=Math.max(d0,1),uni=d0+(d1-d0)*.5,log=n*Math.sqrt(d1/n);
   const s1=camera.isOrthographicCamera?d0+(d1-d0)*opts.orthoSplit:Math.max(d0+2,(1-lam)*uni+lam*log),f0=s1-opts.cascadeFade*(s1-d0);
   const cd=shadow._cascadeData;cd[0].set(-1e10,s1,f0,0);cd[1].set(f0,d1,d1-opts.lastFade*(d1-s1),0);
   stats.range=[+d0.toFixed(1),+s1.toFixed(1),+d1.toFixed(1)];
   const want=[desired(camera,d0,s1),desired(camera,f0,d1)];
   if(!need&&!(fits(held[0],want[0])&&fits(held[1],want[1]))&&!(hold&&held[0]))need=true;
   if(need){
    const inset=Math.min(.25,(Math.ceil(shadow.radius)+1)/opts.shadowMapSize),res=opts.shadowMapSize*(1-2*inset);
    held=want.map(w=>box(w,res));
    held.forEach((b,i)=>{shadow._viewports[i].set(i+inset,inset,1-2*inset,1-2*inset);const cam=shadow.getCamera(i);
     cam.position.set(b.cx,b.cy,b.ceil).applyMatrix4(orient);cam.quaternion.setFromRotationMatrix(orient);placeCam(cam,b);cam.updateMatrixWorld(true);
     shadow._updateMatrix(cam,shadow.getMatrix(i),shadow.getFrustum(i),shadow._viewports[i])});
    shadow.normalBias=Math.min(.25,Math.max(.02,held[0].texel*opts.normalBiasTexels));
   }
  }
  if(need){stats.refits++;if(!force)stats.reason='camera';else if(stats.reason!=='sun')stats.reason='forced';stats.holdFrames=0;stats.texel=held.map(h=>+h.texel.toFixed(3));stats.size=held.map(h=>+(2*h.h).toFixed(1));shadow.needsUpdate=true}
  else stats.holdFrames++;
  if(!force&&need)stats.reason='camera';
  return need;
 }
 return {update,attach,stats,sunVec,get light(){return mode==='csm'?csm:citySun},dispose(){attach(false);csm?.dispose()}};
}
