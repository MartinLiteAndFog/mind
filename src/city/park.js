import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {buildLeafCrowns,bakeLamps,lampShader} from './park-leaves.js';
// Procedural deciduous vegetation; no spherical crown meshes. Mapped paths remain independent.
export function buildPark(scene,{boundary,paths,areas=[],clearings=[],inside,distSeg,grass,walk}){
 let seed=602113;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};const rr=(a,b)=>a+(b-a)*random();
 const group=new THREE.Group();group.name='Madison Square Park · natural canopy';scene.add(group);
 const M=(color,roughness=.9,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
 const bark=M(0x514b3d),wood=M(0x584c39),iron=M(0x303b36,.64,.5),soil=M(0x655944),stone=M(0xa6a399),bronze=M(0x536d57,.58,.48);
 const staticBins=new Map();const cube=new THREE.BoxGeometry(1,1,1),cylinder=new THREE.CylinderGeometry(1,1,1,8);
 let muted=false,fixtures=null;const sink=new Proxy({},{get:(_,k)=>k==='push'?()=>0:sink});function add(geo,mat,position,scale,quaternion=null){if(muted)return;const ob=new THREE.Object3D();ob.position.copy(position);ob.scale.copy(scale);if(quaternion)ob.quaternion.copy(quaternion);ob.updateMatrix();let arr=staticBins.get(mat);if(!arr)staticBins.set(mat,arr=[]);arr.push(geo.clone().applyMatrix4(ob.matrix))}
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
 const buf=()=>({p:[],n:[],c:[],uv:[]});const tileAt=(x,z)=>{if(muted)return sink;const k=Math.floor(x/36)+':'+Math.floor(z/36);if(!tiles.has(k))tiles.set(k,{low:buf(),high:buf()});return tiles.get(k)};
 // Kugelkronen als Hülle (seit 17.12.2026 nur Ortsangabe für die Blätter, sichtbar mit ?crown=blob); ?crown=cards in der Adresse schaltet auf die alten Laubkarten zurück.
 const BLOB=!(typeof location!=='undefined'&&/[?&]crown=cards/.test(location.search));
 // Standard seit 17.12.2026: einzelne Blätter (park-leaves.js), die Kugeln dienen nur als Ortsangabe. ?crown=twigs = Büschelkarten, ?crown=blob = Kugeln.
 const LEAFMODE=typeof location==='undefined'||/[?&]crown=(blob|cards)/.test(location.search)?null:/[?&]crown=twigs/.test(location.search)?'twigs':'leaves';
 const blobTiles=new Map();const blobTile=(x,z)=>{if(muted)return sink;const k=Math.floor(x/36)+':'+Math.floor(z/36);if(!blobTiles.has(k))blobTiles.set(k,{c:{p:[],n:[],c:[]},lobes:[]});return blobTiles.get(k)};
 const blobGeo=[new THREE.IcosahedronGeometry(1,0),new THREE.IcosahedronGeometry(1,1),new THREE.IcosahedronGeometry(1,2),new THREE.IcosahedronGeometry(1,3)];
 const lobeLight=new THREE.Color(0xb9d66c),lobeDark=new THREE.Color(0x2c5224),rimColor=new THREE.Color(0x1f3a1c),tmpC=new THREE.Color();
 function lobe(tile,c,R,detail,tint,yMin,yMax,cc,Rc,level=2){
  if(LEAFMODE){tile.lobes.push({c,R,level,yMin,yMax,cc,Rc});return}
  const g=blobGeo[detail],pos=g.attributes.position;
  for(let i=0;i<pos.count;i++){
   const dx=pos.getX(i),dy=pos.getY(i),dz=pos.getZ(i),l=Math.hypot(dx,dy,dz)||1,nx=dx/l,ny=dy/l,nz=dz/l;
   const wx=c.x+dx*R,wy=c.y+dy*R*.92,wz=c.z+dz*R;
   const t=Math.min(1,Math.max(0,(wy-yMin)/(yMax-yMin)));tmpC.copy(lobeDark).lerp(lobeLight,t*t*(3-2*t)).multiply(tint);
   // innen dunkler, außen heller: Tiefe in der Krone
   const dep=Math.min(1,Math.hypot(wx-cc.x,(wy-cc.y)*.8,wz-cc.z)/(Rc*1.05)),sh=.5+.5*dep*dep;
   tile.c.p.push(wx,wy,wz);tile.c.n.push(nx,ny,nz);tile.c.c.push(tmpC.r*sh,tmpC.g*sh,tmpC.b*sh);
  }
 }
 const fib=(i,n)=>{const y=1-2*(i+.5)/n,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.399963;return [Math.cos(a)*r,y,Math.sin(a)*r]};
 function blobCrown(x,z,height,width,size,species){
  const tile=blobTile(x,z),R=width*.92,yMin=height*.36,yMax=height*1.04,cc=V(x,height*.7,z);
  const base=new THREE.Color(rr(.86,1.12),rr(.9,1.1),rr(.82,1.1)).multiplyScalar(1+(species%3)*.02);
  const jit=()=>base.clone().multiplyScalar(rr(.92,1.08));
  // Drei Kugelgrößen: groß (Kronenmasse), mittel (Laubballen auf der Außenhaut der großen), klein (Büschel auf den mittleren).
  // Nach innen zeigende Kugeln entfallen; Abstände, Größen und Richtungen sind zufällig, damit der Umriss aufbricht.
  const bigs=[[V(x,height*.68,z),rr(.52,.62)]];
  for(let i=0;i<5;i++){const a=i*1.2566+rr(-.4,.4),d=R*rr(.55,.78);bigs.push([V(x+Math.cos(a)*d,height*rr(.54,.64),z+Math.sin(a)*d),rr(.42,.56)])}
  for(let i=0;i<3;i++){const a=i*2.0944+rr(0,1.5),d=R*rr(.3,.5);bigs.push([V(x+Math.cos(a)*d,height*rr(.8,.9),z+Math.sin(a)*d),rr(.34,.46)])}
  for(const [c0,k0] of bigs){
   const r0=R*k0,out0=c0.clone().sub(cc);out0.y*=.8;out0.normalize();if(out0.lengthSq()<.5)out0.set(0,1,0);
   lobe(tile,c0,r0,1,jit(),yMin,yMax,cc,R,0);
   for(let i=0;i<14;i++){
    const d=fib(i,14);const dot=d[0]*out0.x+d[1]*out0.y+d[2]*out0.z;if(dot<-.3||d[1]<-.55)continue;
    const j=.08;const dd=[d[0]+rr(-j,j),d[1]+rr(-j,j),d[2]+rr(-j,j)],r1=r0*rr(.36,.5),dist=r0*rr(.78,.92);
    const c1=V(c0.x+dd[0]*dist,c0.y+dd[1]*dist,c0.z+dd[2]*dist);
    lobe(tile,c1,r1,1,jit(),yMin,yMax,cc,R,1);
    const out1=c1.clone().sub(cc);out1.y*=.8;out1.normalize();
    for(let k=0;k<8;k++){
     const e=fib(k,8);const dot2=e[0]*out1.x+e[1]*out1.y+e[2]*out1.z;if(dot2<-.15||e[1]<-.5)continue;
     const r2=r1*rr(.34,.5),dist2=r1*rr(.8,.95);
     lobe(tile,V(c1.x+(e[0]+rr(-.1,.1))*dist2,c1.y+(e[1]+rr(-.1,.1))*dist2,c1.z+(e[2]+rr(-.1,.1))*dist2),r2,0,jit(),yMin,yMax,cc,R);
    }
   }
  }
 }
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
   for(let k=0;k<(BLOB?0:7);k++){
    const p=end.clone().add(V(rr(-1.3,1.3)*size,rr(-.65,.85)*size,rr(-1.3,1.3)*size));
    const a2=rr(0,Math.PI*2),tilt=rr(.3,1.28);const quat=new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt,a2,rr(-.65,.65),'YXZ'));
    const n=p.clone().sub(center).normalize();n.y+=.82;n.normalize();if(n.lengthSq()<.01)n.set(0,1,0);
    const color=new THREE.Color(palette[(j+species)%palette.length]).multiplyScalar(rr(.86,1.10));
    card(tile,p,rr(2.3,4.0)*size,rr(2.0,3.5)*size,quat,color,n,k>=5);
   }
  }
  if(BLOB)blobCrown(x,z,height,width,size,species);
  // dark irregular root bed, mostly concealed by grass.
  const geo=new THREE.CircleGeometry(trunkR*rr(2.4,3.7),10);geo.rotateX(-Math.PI/2);add(geo,soil,V(x,.152,z),V(1,1,1));geo.dispose();
  trees.push({x,z,height,width,muted});
 }
 const minX=Math.min(...boundary.map(p=>p[0])),maxX=Math.max(...boundary.map(p=>p[0])),minZ=Math.min(...boundary.map(p=>p[1])),maxZ=Math.max(...boundary.map(p=>p[1]));
 const segments=paths.flatMap(p=>p.points.slice(1).map((b,i)=>[p.points[i],b,p.width]));
 const edgeDist=p=>Math.min(...boundary.map((a,i)=>distSeg(p,a,boundary[(i+1)%boundary.length])));
 const pathDist=p=>Math.min(...segments.map(([a,b,w])=>distSeg(p,a,b)-w/2));
 // ── Anlagen-Standorte: Brunnen = südlichste kreisrunde Pflasterschleife der OSM-Wege; Spielplatz (NO) und Hundeauslauf (NW) sind geschätzt.
 // Bäume in diesen Zonen werden stummgeschaltet (Zufallsfolge bleibt gleich, alle übrigen Kronen unverändert).
 const ringInfo=paths.map(p=>{const q=p.points;if(q.length<12||Math.hypot(q[0][0]-q.at(-1)[0],q[0][1]-q.at(-1)[1])>.6)return null;const n=q.length-1,cx=q.slice(0,n).reduce((s,a)=>s+a[0],0)/n,cz=q.slice(0,n).reduce((s,a)=>s+a[1],0)/n,rs=q.slice(0,n).map(a=>Math.hypot(a[0]-cx,a[1]-cz)),mr=rs.reduce((s,a)=>s+a,0)/n;return mr>5&&mr<13&&Math.max(...rs)-Math.min(...rs)<2.2?{x:cx,z:cz,r:mr}:null}).filter(Boolean).sort((a,b)=>b.z-a.z);
 const fountain=ringInfo[0]||{x:-63.5,z:-55.5,r:8.5};
 const findSite=(w,d,xr,zr,ref)=>{let best=null,bs=1e9;const fr=[-1,-.5,0,.5,1];for(let x=xr[0];x<=xr[1];x+=3)for(let z=zr[0];z<=zr[1];z+=3){let ok=true;for(const fx of fr){for(const fz of fr){const p=[x+fx*(w/2+.6),z+fz*(d/2+.6)];if(!inside(p,boundary)||edgeDist(p)<.8||pathDist(p)<.7||areas.some(a=>inside(p,a))||Math.hypot(p[0]-fountain.x,p[1]-fountain.z)<fountain.r+2){ok=false;break}}if(!ok)break}if(!ok)continue;const s=Math.hypot(x-ref[0],z-ref[1]);if(s<bs){bs=s;best={x,z,w,d}}}return best};
 const playground=findSite(14,10,[-62,-16],[-194,-100],[-12,-195]),dogRun=findSite(18,12,[-126,-88],[-194,-60],[-128,-195]);
 const zones=[{x:fountain.x,z:fountain.z,r:fountain.r+4.6},playground,dogRun].filter(Boolean);
 const inZone=(x,z)=>zones.some(q=>q.r?Math.hypot(x-q.x,z-q.z)<q.r:Math.abs(x-q.x)<q.w/2+4&&Math.abs(z-q.z)<q.d/2+4);
 function acceptable(x,z){const p=[x,z];return inside(p,boundary)&&!cleared(x,z,3.8)&&!areas.some(a=>inside(p,a))&&edgeDist(p)>2.1&&pathDist(p)>1.65&&!trees.some(t=>Math.hypot(x-t.x,z-t.z)<6.6)}
 // Prefer perimeter and path-side canopy, leaving broad lawns. Tree positions are inferred, not a census.
 for(let i=0;i<2200&&trees.length<125;i++){
  const x=rr(minX,maxX),z=rr(minZ,maxZ);if(!acceptable(x,z))continue;
  const e=edgeDist([x,z]),d=pathDist([x,z]);if(e>15&&d>8&&random()<.86)continue;
  muted=inZone(x,z);tree(x,z,rr(.72,1.05),Math.floor(rr(0,5)));muted=false;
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
 for(let i=0;i<520&&furniture.length<42;i++){
  const [a,b,w]=segments[Math.floor(random()*segments.length)];const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<3.2)continue;
  const side=random()<.5?-1:1,off=w/2+.63,t=rr(.2,.8),x=a[0]+dx*t-dz/l*off*side,z=a[1]+dz*t+dx/l*off*side;
  if(cleared(x,z)||!inside([x,z],boundary)||pathDist([x,z])<.35||edgeDist([x,z])<1.3||trees.some(q=>!q.muted&&Math.hypot(x-q.x,z-q.z)<1.2)||furniture.some(q=>Math.hypot(x-q[0],z-q[1])<5))continue;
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
 for(let i=0;i<600&&lampPoints.length<18;i++){
  const [a,b,w]=segments[Math.floor(random()*segments.length)];const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<2.8)continue;
  const t=rr(.15,.85),side=random()<.5?-1:1,off=w*.5+.52,x=a[0]+dx*t-dz/len*off*side,z=a[1]+dz*t+dx/len*off*side;
  if(!inside([x,z],boundary)||edgeDist([x,z])<1.6||pathDist([x,z])<.15||cleared(x,z)||trees.some(q=>!q.muted&&Math.hypot(x-q.x,z-q.z)<1.9)||furniture.some(q=>Math.hypot(x-q[0],z-q[1])<1.4)||lampPoints.some(q=>Math.hypot(x-q.x,z-q.z)<8.2))continue;lamp(x,z);
 }
 // cylindrical park bins near selected benches; restrained geometry.
 for(let i=0;i<furniture.length;i+=3){const [x,z]=furniture[i];limb(V(x+1.24,.23,z),V(x+1.24,.96,z),.26,.24,iron);limb(V(x+1.24,.95,z),V(x+1.24,1.0,z),.29,.29,iron)}
 // ── Madison Square Fountain (Jackson-Brunnen), Spielplatz, Hundeauslauf, Bistro, Beete, Hecken. Maße geschätzt (Fotos), Standort Brunnen aus OSM-Pflasterschleife.
 {
 const SD=THREE.DoubleSide,MS=(c,r=.9,m=0)=>{const x=M(c,r,m);x.side=SD;return x};
 const mPave=MS(0xa8a59c,.95),mPaveD=MS(0x7b786f,.95),mGran=MS(0x77746d,.9),mWater=MS(0x394a41,.2,.15),mWaterL=MS(0x8aa39d,.2,.1),ironD=MS(0x1f2522,.5,.55);
 const mFY=M(0xe6c23a,.85),mFR=M(0xc63a2c,.85),mFP=M(0xcf6f9c,.85),mFW=M(0xeeeadf,.85),mLeaf=M(0x3f6e33,.9),mLeafD=M(0x2a5629,.9),mHedge=M(0x2e5a2b,.97),mChair=M(0x2f6e58,.65,.25),mRubber=M(0x8d4b3c,.95),mGravel=M(0xb7aa8f,.98);
 const cyl48=new THREE.CylinderGeometry(1,1,1,48),cyl14=new THREE.CylinderGeometry(1,1,1,14),ico0=new THREE.IcosahedronGeometry(1,0),ico1=new THREE.IcosahedronGeometry(1,1),torus=new THREE.TorusGeometry(1,.1,6,14);
 const lathe=(pts,seg=40)=>new THREE.LatheGeometry(pts.map(([r,y])=>new THREE.Vector2(r,y)),seg);
 const put=(g,m,x,y,z,s=1)=>{add(g,m,V(x,y,z),V(s,s,s));g.dispose()};
 const Y=new THREE.Vector3(0,1,0),loc=(px,pz,th,lx,lz)=>[px+lx*Math.cos(th)+lz*Math.sin(th),pz-lx*Math.sin(th)+lz*Math.cos(th)];
 const F=fountain,Y0=.2,R=F.r-1.45;
 // Pflasterscheibe mit Ringen
 add(cyl48,mPave,V(F.x,.235,F.z),V(R,.05,R));put(lathe([[R-.4,.262],[R,.262]],48),mPaveD,F.x,0,F.z);put(lathe([[R*.62,.262],[R*.62+.28,.262]],48),mPaveD,F.x,0,F.z);
 // Steinbecken (Stufe, Randstein, Wasser)
 put(lathe([[0,0],[4.95,0],[4.95,.22],[4.62,.22],[4.62,.46],[4.12,.46],[4.12,.28],[0,.28]],48),mGran,F.x,Y0,F.z);
 add(cyl48,mWater,V(F.x,Y0+.40,F.z),V(4.12,.02,4.12));
 // Mittelfigur: mehrstufiger dunkler Brunnen
 put(lathe([[0,0],[1.55,0],[1.55,.2],[1.25,.32],[1.2,.55],[.6,.78],[.42,1.1],[.95,1.4],[1.32,1.62],[1.38,1.78],[1.2,1.8],[.95,1.66],[.3,1.52],[.22,1.6],[.2,2.2],[.34,2.3],[.2,2.42],[.16,2.7],[.72,2.95],[.8,3.12],[.68,3.14],[.5,3.02],[.14,2.95],[.12,3.4],[.34,3.55],[.4,3.7],[.3,3.72],[.1,3.64],[.1,4.0],[0,4.25]],32),ironD,F.x,Y0+.28,F.z,.85);
 for(const [r,h] of [[1.0,1.72],[.55,3.06],[.3,3.67]])add(cyl48,mWaterL,V(F.x,Y0+.28+h*.85,F.z),V(r*.85,.02,r*.85));
 add(cyl14,mWaterL,V(F.x,Y0+.28+4.1*.85,F.z),V(.04,.8,.04));
 // Geländer mit Spiralen, vier Lücken für die Urnen
 const FR=4.36,FY=Y0+.46,N=44,gapAt=a=>[1,3,5,7].some(k=>Math.abs((((a-k*Math.PI/4+Math.PI)%(2*Math.PI))+2*Math.PI)%(2*Math.PI)-Math.PI)<.21);
 const fp=i=>{const a=i*2*Math.PI/N;return [F.x+Math.cos(a)*FR,F.z+Math.sin(a)*FR,a]};
 for(let i=0;i<N;i++){const [x,z,a]=fp(i),[x2,z2,a2]=fp(i+1),am=(a+a2)/2;
  if(!gapAt(a)){limb(V(x,FY,z),V(x,FY+1.02,z),.034,.034,iron);limb(V(x,FY+1.02,z),V(x,FY+1.12,z),.055,.012,iron)}
  if(gapAt(am))continue;
  const dx=x2-x,dz=z2-z,l=Math.hypot(dx,dz),ang=-Math.atan2(dz,dx),mx=(x+x2)/2,mz=(z+z2)/2;
  box(iron,mx,FY+.16,mz,l,.04,.04,ang);box(iron,mx,FY+.96,mz,l,.045,.045,ang);box(iron,mx,FY+.62,mz,l,.025,.025,ang);
  const q=new THREE.Quaternion().setFromAxisAngle(Y,Math.PI/2-am);
  for(const s of [-1,1])add(torus,iron,V(mx+Math.cos(am+Math.PI/2)*s*l*.25,FY+.56,mz+Math.sin(am+Math.PI/2)*s*l*.25),V(.155,.155,.155),q);
 }
 // Vier Pflanzurnen auf dem Beckenrand
 const q0=new THREE.Quaternion(),eu=new THREE.Euler();
 const leaf=(x,y,z,len,yaw,tilt,m=mLeaf)=>{eu.set(0,yaw,tilt,'YZX');q0.setFromEuler(eu);const c=Math.cos(tilt)*len/2;add(cube,m,V(x+Math.cos(yaw)*c,y+Math.sin(tilt)*len/2,z-Math.sin(yaw)*c),V(len,.02,len*.42),q0.clone())};
 for(let k=0;k<4;k++){const a=Math.PI/4+k*Math.PI/2,ux=F.x+Math.cos(a)*4.4,uz=F.z+Math.sin(a)*4.4;
  put(lathe([[0,0],[.62,0],[.62,.28],[.5,.3],[.34,.5],[.3,.7],[.45,.82],[.75,1.05],[.8,1.25],[.72,1.28],[.66,1.2],[0,1.2]],20),ironD,ux,FY,uz);
  add(cyl14,soil,V(ux,FY+1.2,uz),V(.66,.04,.66));
  for(let j=0;j<6;j++){const yaw=j*1.05+rr(-.3,.3);leaf(ux,FY+1.25,uz,rr(.9,1.25),yaw,rr(.45,.95),j%2?mLeaf:mLeafD)}
  for(let j=0;j<10;j++){const t=j*.63+rr(-.2,.2),r=rr(.2,.58);const m=j%5===0?mFR:j%3===0?mFP:mFY;put(ico0,m,ux+Math.cos(t)*r,FY+1.42+rr(0,.2),uz+Math.sin(t)*r,.15)}
  for(let j=0;j<5;j++){const t=j*1.3,r=rr(.35,.62);put(ico1,mLeafD,ux+Math.cos(t)*r,FY+1.3,uz+Math.sin(t)*r,.28)}
 }
 // Bistro-Tische im Sandplatz (grüne Klappstühle)
 const tableSpots=[];
 function table(x,z){
  add(cyl14,mChair,V(x,.77,z),V(.4,.03,.4));add(cyl14,iron,V(x,.5,z),V(.03,.5,.03));add(cyl14,iron,V(x,.26,z),V(.2,.025,.2));
  const a0=rr(0,6.28),n=random()<.35?2:3;
  for(let k=0;k<n;k++){const a=a0+k*Math.PI*2/n,px=x+Math.cos(a)*.66,pz=z+Math.sin(a)*.66,th=Math.atan2(Math.cos(a),Math.sin(a));
   box(mChair,px,.47,pz,.4,.035,.4,th);const [bx,bz]=loc(px,pz,th,0,.19);box(mChair,bx,.74,bz,.4,.3,.03,th);
   for(const [lx,lz] of [[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]]){const [qx,qz]=loc(px,pz,th,lx,lz);box(iron,qx,.235,qz,.03,.47,.03,th)}}
  tableSpots.push([x,z]);
 }
 for(const ring of areas){let bx0=1e9,bx1=-1e9,bz0=1e9,bz1=-1e9;for(const p of ring){bx0=Math.min(bx0,p[0]);bx1=Math.max(bx1,p[0]);bz0=Math.min(bz0,p[1]);bz1=Math.max(bz1,p[1])}
  for(let x=bx0;x<=bx1;x+=3.5)for(let z=bz0;z<=bz1&&tableSpots.length<18;z+=3.5){const p=[x+rr(-.5,.5),z+rr(-.5,.5)];if(!inside(p,ring)||Math.min(...ring.map((a,i)=>distSeg(p,a,ring[(i+1)%ring.length])))<1.3||tableSpots.some(t=>Math.hypot(t[0]-p[0],t[1]-p[1])<3.1))continue;table(p[0],p[1])}}
 // Gemeinsame Prüfung für Beete, Hecken, Bänke am Brunnen
 const spots=[];
 const free=(x,z,rs=2.2,pd=.3)=>inside([x,z],boundary)&&!cleared(x,z)&&edgeDist([x,z])>1.4&&pathDist([x,z])>pd&&Math.hypot(x-F.x,z-F.z)>F.r+1.2&&!areas.some(a=>inside([x,z],a))&&!trees.some(q=>!q.muted&&Math.hypot(x-q.x,z-q.z)<1.9)&&!furniture.some(q=>Math.hypot(x-q[0],z-q[1])<rs)&&!lampPoints.some(q=>Math.hypot(x-q.x,z-q.z)<1.3)&&!spots.some(q=>Math.hypot(x-q[0],z-q[1])<rs)&&!zones.some(q=>q.w&&Math.abs(x-q.x)<q.w/2+2&&Math.abs(z-q.z)<q.d/2+2);
 // Bänke, Laternen, Papierkörbe rund um den Brunnenplatz
 const BR=F.r+1.95;
 for(let k=0;k<10;k++){const a=k*Math.PI/5+.3,x=F.x+Math.cos(a)*BR,z=F.z+Math.sin(a)*BR;if(!free(x,z,3.2,.35))continue;bench(x,z,Math.atan2(Math.cos(a),Math.sin(a)))}
 const lampsBefore=lampPoints.length;
 for(let k=0;k<4;k++){const a=Math.PI/4+k*Math.PI/2+.45,x=F.x+Math.cos(a)*(BR+.4),z=F.z+Math.sin(a)*(BR+.4);if(lampPoints.length-lampsBefore<3&&free(x,z,1.6,.3)&&!lampPoints.some(q=>Math.hypot(x-q.x,z-q.z)<4))lamp(x,z)}
 for(const a of [.9,3.1,5.0]){const x=F.x+Math.cos(a)*(BR+.2),z=F.z+Math.sin(a)*(BR+.2);if(free(x,z,1.5,.3)){limb(V(x,.23,z),V(x,.96,z),.26,.24,iron);limb(V(x,.95,z),V(x,1.0,z),.29,.29,iron);spots.push([x,z])}}
 // Blumenbeete (Canna, Gelb, Rot, Rosa) und niedrige Hecken
 function bed(x,z,th){const base=[mFY,mFR,mFP,mFW][Math.floor(rr(0,4))];
  add(cyl14,soil,V(x,.27,z),V(1.4,.12,.85),new THREE.Quaternion().setFromAxisAngle(Y,th));
  for(let j=0;j<11;j++){const [wx,wz]=loc(x,z,th,rr(-1.1,1.1),rr(-.6,.6));put(ico0,j%4===0?mFY:base,wx,.5+rr(0,.12),wz,.15)}
  for(let j=0;j<6;j++){const [wx,wz]=loc(x,z,th,rr(-1,1),rr(-.5,.5));put(ico1,j%2?mLeaf:mLeafD,wx,.46,wz,.24)}
  leaf(x,.5,z,1.0,rr(0,6.28),.9);spots.push([x,z]);
 }
 let beds=0,hedges=0;
 for(let k=0;k<8;k++){const a=k*Math.PI/4+.2,x=F.x+Math.cos(a)*(F.r+3.2),z=F.z+Math.sin(a)*(F.r+3.2);if(beds<6&&free(x,z,2.6,.9)){bed(x,z,-a+Math.PI/2);beds++}}
 for(let i=0;i<900&&(beds<18||hedges<22);i++){
  const [a,b,w]=segments[Math.floor(random()*segments.length)];const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<3)continue;
  const side=random()<.5?-1:1,t=rr(.15,.85),isBed=beds<18&&(hedges>=22||random()<.45),off=w/2+(isBed?1.35:.75);
  const x=a[0]+dx*t-dz/l*off*side,z=a[1]+dz*t+dx/l*off*side;
  if(!free(x,z,isBed?3:2.8,isBed?.9:.35))continue;
  if(isBed){bed(x,z,-Math.atan2(dz,dx));beds++}else{box(mHedge,x,.52,z,2.6,.7,.55,-Math.atan2(dz,dx));spots.push([x,z]);hedges++}
 }
 // Hundeauslauf (NW, geschätzt): Kies, hoher Eisenzaun, zwei Bänke
 const fenceRect=(S,hScale,mat)=>{const sides=[[S.x-S.w/2,S.z-S.d/2,S.x+S.w/2,S.z-S.d/2],[S.x+S.w/2,S.z-S.d/2,S.x+S.w/2,S.z+S.d/2],[S.x+S.w/2,S.z+S.d/2,S.x-S.w/2,S.z+S.d/2],[S.x-S.w/2,S.z+S.d/2,S.x-S.w/2,S.z-S.d/2]];
  for(const [x0,z0,x1,z1] of sides){const dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz),ang=-Math.atan2(dz,dx),n=Math.ceil(l/2.4);
   for(let j=0;j<n;j++){const t=(j+.5)/n,mx=x0+dx*t,mz=z0+dz*t,p=new THREE.PlaneGeometry(l/n,.82);add(p,fm,V(mx,.22+.41*hScale,mz),V(1,hScale,1),new THREE.Quaternion().setFromAxisAngle(Y,ang));p.dispose();box(iron,x0+dx*j/n,.22+.45*hScale,z0+dz*j/n,.07,.9*hScale,.07)}}};
 if(dogRun){const S=dogRun;box(mGravel,S.x,.235,S.z,S.w,.04,S.d);fenceRect(S,2.0);bench(S.x-S.w*.28,S.z+S.d/2-1.2,0);bench(S.x+S.w*.2,S.z-S.d/2+1.2,Math.PI);limb(V(S.x+S.w/2+.9,.23,S.z),V(S.x+S.w/2+.9,.96,S.z),.26,.24,iron)}
 // Spielplatz (NO, geschätzt): Gummiboden, niedriger Zaun, Schaukel, Röhrenrutsche, Sandkasten, Bänke
 if(playground){const S=playground;box(mRubber,S.x,.235,S.z,S.w,.04,S.d);fenceRect(S,1.1);
  const sx=S.x-S.w*.22,sz=S.z-S.d*.2;for(const e of [-1.9,1.9])for(const s of [-.8,.8])limb(V(sx+e,.24,sz+s),V(sx+e,2.4,sz),.055,.055,iron);limb(V(sx-1.9,2.4,sz),V(sx+1.9,2.4,sz),.065,.065,iron);
  for(const o of [-.7,.7]){for(const c of [-.09,.09])limb(V(sx+o+c,2.4,sz),V(sx+o+c,.75,sz),.01,.01,iron);box(mChair,sx+o,.7,sz,.4,.04,.2)}
  const tx=S.x+S.w*.2,tz=S.z-S.d*.25;box(mFY,tx,1.2,tz,1.1,.08,1.1);for(const a of [-.5,.5])for(const b of [-.5,.5])limb(V(tx+a,.24,tz+b),V(tx+a,1.2,tz+b),.045,.045,iron);
  limb(V(tx,1.15,tz+.6),V(tx,.35,tz+3.2),.3,.3,mFR);box(mHedge,tx,1.85,tz,1.2,.08,1.2);
  const bx=S.x-S.w*.18,bz=S.z+S.d*.25;box(mGravel,bx,.3,bz,2.8,.1,2.4);for(const [ox,oz,w,d] of [[0,-1.2,2.9,.12],[0,1.2,2.9,.12],[-1.4,0,.12,2.5],[1.4,0,.12,2.5]])box(wood,bx+ox,.36,bz+oz,w,.2,d);
  bench(S.x+S.w*.1,S.z+S.d/2-1,0);bench(S.x+S.w*.1,S.z-S.d/2+.9,Math.PI);limb(V(S.x+S.w/2+.9,.23,S.z),V(S.x+S.w/2+.9,.96,S.z),.26,.24,iron)}
 import('./street-furniture.js').then(m=>m.buildStreetFurniture(scene,{boundary})).then(r=>console.info('street furniture',JSON.stringify(r.counts))).catch(e=>console.warn('street furniture failed',e));
 fixtures={fountain:{x:F.x,z:F.z,basinR:4.95,plazaR:R},tables:tableSpots.length,beds,hedges,playground:playground||null,dogRun:dogRun||null,mutedTrees:trees.filter(q=>q.muted).length};
 }
 function foliageGeometry(b){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.uv,2));g.computeBoundingSphere();return g}
 const lampLit=[];
 if(BLOB&&LEAFMODE){
  const wind={value:0},night={value:0},built=buildLeafCrowns(blobTiles,{mode:LEAFMODE==='twigs'?'cards':'leaves',wind,night});
  for(const m of built.meshes){m.onBeforeRender=()=>{wind.value=performance.now()/1000;night.value=window.__cityTime?.night||0};m.userData.parkAsset=true;group.add(m);lampLit.push(m)}
  bark.name='Park bark';bark.onBeforeCompile=sh=>lampShader(sh,night);bark.customProgramCacheKey=()=>'park-bark-lamp-v1';
  bakeLamps(built.meshes,[]);
  if(typeof window!=='undefined')window.__cityLeaves=built.stats;
 }else if(BLOB){
  const mk=b=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));g.computeBoundingSphere();return g};
  const crownMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95});
  // Wind im Vertex-Shader, dunkler Rand je Kugel im Fragment-Shader; Zeit kommt aus onBeforeRender, kein Eingriff in prototype.js
  const windTime={value:0};
  crownMat.onBeforeCompile=sh=>{
   sh.uniforms.uWind=windTime;
   sh.vertexShader='uniform float uWind;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat wh=clamp((position.y-3.0)/9.0,0.0,1.0);float ph=uWind*1.25+position.x*.13+position.z*.09;transformed.x+=(sin(ph)*.20+sin(ph*2.7+position.y)*.05)*wh;transformed.z+=(cos(ph*.9)*.14+sin(ph*3.1+position.x)*.04)*wh;transformed.y+=sin(ph*1.7)*.04*wh;');
   sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   float rimDark=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),3.);
   diffuseColor.rgb*=1.-.45*rimDark;`);
  };
  crownMat.customProgramCacheKey=()=>'park-blob-3level-v1';
  const tick=()=>{windTime.value=performance.now()/1000};
  for(const t of blobTiles.values()){const a=new THREE.Mesh(mk(t.c),crownMat);a.onBeforeRender=tick;a.castShadow=a.receiveShadow=true;a.userData.parkAsset=true;group.add(a)}
 }
 const lod=[];for(const t of tiles.values()){const low=foliageGeometry(t.low),high=foliageGeometry(t.high);const o=new THREE.Mesh(low,leafMat);o.castShadow=o.receiveShadow=true;o.userData.parkAsset=true;group.add(o);lod.push({o,low,high})}
 for(const [m,gs] of staticBins){const a=gs.map(g=>g.index?g.toNonIndexed():g);const g=mergeGeometries(a,false);if(g){const ob=new THREE.Mesh(g,m);ob.castShadow=ob.receiveShadow=true;ob.userData.parkAsset=true;group.add(ob);if(LEAFMODE&&m===bark){bakeLamps([ob],[]);lampLit.push(ob)}}for(const v of a)v.dispose();for(const v of gs)if(!a.includes(v))v.dispose()}
 return {lampPoints,bakeLamps:lamps=>bakeLamps(lampLit,lamps),benches:furniture.map(([x,z,angle])=>({x,z,angle})),treePositions:trees.filter(q=>!q.muted).map(q=>({x:q.x,z:q.z})),setQuality(high){for(const p of lod)p.o.geometry=high?p.high:p.low},stats:{lamps:lampPoints.length,clearings:clearings.length,trees:trees.filter(q=>!q.muted).length,benches:furniture.length,fixtures,fencePanels,paths:paths.length,foliageTriangles:lod.reduce((s,p)=>s+p.low.attributes.position.count/3,0),highFoliageTriangles:lod.reduce((s,p)=>s+p.high.attributes.position.count/3,0),foliageBatches:lod.length,placement:'inferred trees and furniture; mapped park polygon and paths'}};
}

