import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Close-up curb treatment: repeat at metric scale rather than stretching textures
// over entire blocks. Locations are illustrative, aligned with the modeled streets.
export function buildPaving(scene,{bx,bz,streetSpans,footprints=[],roads=[],park=[]}){
 const group=new THREE.Group();group.name='Concrete sidewalks, granite curbs and drainage';scene.add(group);
 let seed=7621;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 function texture(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;
 }
 const concrete=texture(512,512,(g,w,h)=>{
  g.fillStyle='#b8b8b2';g.fillRect(0,0,w,h);
  for(let i=0;i<18000;i++){g.fillStyle=rand()<.52?'rgba(26,30,29,.065)':'rgba(250,248,239,.12)';g.fillRect(rand()*w,rand()*h,1+rand()*3,1+rand()*2)}
  for(let i=0;i<35;i++){const x=rand()*w,y=rand()*h,r=12+rand()*45,p=g.createRadialGradient(x,y,0,x,y,r);p.addColorStop(0,'rgba(87,87,81,.08)');p.addColorStop(1,'rgba(87,87,81,0)');g.fillStyle=p;g.fillRect(x-r,y-r,2*r,2*r)}
  g.fillStyle='#777b78';g.fillRect(0,0,2,h);g.fillRect(0,0,w,2);
  g.fillStyle='#dbdcd6';g.fillRect(2,2,2,h-2);g.fillRect(2,2,w-2,2);
 });
 const granite=texture(256,128,(g,w,h)=>{
  g.fillStyle='#a5a9a7';g.fillRect(0,0,w,h);
  for(let i=0;i<7500;i++){g.fillStyle=rand()<.5?'rgba(45,50,53,.13)':'rgba(241,241,233,.17)';g.fillRect(rand()*w,rand()*h,1+rand()*2,1+rand()*2)}
  g.fillStyle='#606566';g.fillRect(0,0,2,h);g.fillStyle='#c1c4bf';g.fillRect(2,0,2,h);
 });
 const grate=texture(256,128,(g,w,h)=>{
  g.fillStyle='#343a3b';g.fillRect(0,0,w,h);
  g.strokeStyle='#777d78';g.lineWidth=7;g.strokeRect(4,4,w-8,h-8);
  for(let x=14;x<w-10;x+=17){g.fillStyle='#171d1e';g.fillRect(x,14,9,h-28);g.fillStyle='#8c8e83';g.fillRect(x+9,15,2,h-30)}
  g.fillStyle='#666c65';g.fillRect(8,h/2-3,w-16,6);
 });
 const sidewalkMat=new THREE.MeshStandardMaterial({map:concrete,roughness:.96,bumpMap:concrete,bumpScale:.012});
 const curbMat=new THREE.MeshStandardMaterial({map:granite,roughness:.91,bumpMap:granite,bumpScale:.008});
 const grateMat=new THREE.MeshStandardMaterial({map:grate,roughness:.83,metalness:.32,bumpMap:grate,bumpScale:.025});
 const buckets=new Map(),surfaces=[],stats={sidewalkRuns:0,curbRuns:0,drains:0,extensionRuns:0,extensionArea:0,triangles:0,drawCalls:0};
 // Shared coordinate contract: query the actual rendered top rectangles.
 function heightAt(x,z){
  let y=null;
  for(const s of surfaces){const t=s.axis==='x'?x:z,d=s.side*((s.axis==='x'?z:x)-s.center);if(t>=s.a-1e-6&&t<=s.b+1e-6&&d>=s.d0-1e-6&&d<=s.d1+1e-6)y=y===null?s.y:Math.max(y,s.y)}
  return y;
 }
 const edges=footprints.filter(r=>Array.isArray(r)&&r.length>=3).flatMap(r=>r.map((a,i)=>[a,r[(i+1)%r.length]]));
 function nearestFacade(t,side,center,outer,limit){
  let best=Infinity;
  for(const [a,b] of edges){if((a[0]>t)===(b[0]>t))continue;const d=side*(a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0])-center);if(d>=0&&d<=limit)best=Math.min(best,d)}
  return best;
 }
 function inPark(x,z){let v=false;for(let i=0,j=park.length-1;i<park.length;j=i++){const a=park[i],b=park[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])v=!v}return v}
 function clear(x,z,margin){
  if(inPark(x,z))return false;
  return !roads.some(([a,b,w])=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)<w/2+margin});
 }
 function add(mat,geo){if(!buckets.has(mat))buckets.set(mat,[]);buckets.get(mat).push(geo)}
 function quad(mat,p0,p1,p2,p3,u,v,uv=null){
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...p0,...p1,...p2,...p3],3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv||[0,0,u,0,u,v,0,v],2));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();add(mat,g);
 }
 function run(a,b,axis,side,center,half){
  const len=b-a;if(len<3)return;
  // Streets use the existing bus-lane geometry at .343; sidewalks meet the
  // building base at .40. Leave the crosswalks and side streets untouched.
  const y=.405,roadY=.345,edge=half+.035,outer=half+1.6;
  function p(t,d,h){return axis==='x'?[t,h,center+side*d]:[center+side*d,h,t]}
  const top=(mat,d0,d1,height,repeatU,repeatV,start=a,end=b)=>{
   let q=[p(start,d0,height),p(end,d0,height),p(end,d1,height),p(start,d1,height)];
   if((axis==='x'&&side>0)||(axis==='z'&&side<0))q.reverse();
   // Global metric UVs keep joints aligned through adjacent panels and winding reversals.
   const uv=mat===sidewalkMat?q.flatMap(p=>[p[0]/1.48,p[2]/1.48]):null;
   quad(mat,...q,repeatU,repeatV,uv);
   surfaces.push({axis,side,center,a:start,b:end,d0,d1,y:height});
  };
  top(sidewalkMat,edge+.18,outer,y,len/1.48,(outer-edge-.18)/1.48);
  if(axis==='x'&&edges.length){
   // Conservative half-unit strips: near a mapped facade only. Do not pave
   // across a side road, park or open plaza. Leave a small facade clearance.
   const n=Math.ceil(len/.5);
   for(let i=0;i<n;i++){
    const start=a+len*i/n,end=a+len*(i+1)/n,mid=(start+end)/2;
    const ds=[start+1e-5,mid,end-1e-5].map(t=>nearestFacade(t,side,center,outer,half+8));
    let far=Math.min(...ds)-.025;
    if(!ds.every(Number.isFinite)||far<=outer+.05)continue;
    let allowed=outer;
    for(let d=outer+.1;d<=far+.00001;d=Math.min(far,d+.1)){
     const step=Math.min(d,far);
     if(!clear(mid,center+side*step,(end-start)/2+.06))break;
     allowed=step;
     if(step===far)break;
    }
    if(allowed<=outer+.05)continue;
    top(sidewalkMat,outer,allowed,y,(end-start)/1.48,(allowed-outer)/1.48,start,end);
    stats.extensionRuns++;stats.extensionArea+=(end-start)*(allowed-outer);
   }
  }
  top(curbMat,edge,edge+.18,y+.012,len/1.08,1);
  let face=[p(a,edge,roadY),p(b,edge,roadY),p(b,edge,y+.012),p(a,edge,y+.012)];
  if((axis==='x'&&side>0)||(axis==='z'&&side<0))face.reverse();
  // Face normal points toward the carriageway.
  quad(curbMat,...face,len/1.08,.32);
  stats.sidewalkRuns++;stats.curbRuns++;
  for(let t=a+3.1;t<b-2;t+=29){
   top(grateMat,half-.39,half-.065,roadY+.009,1,1,t,t+.77);
   stats.drains++;
  }
 }
 for(const [a,b] of streetSpans)for(const side of [-1,1])run(a,b,'x',side,bz,9);
 // Madison ends at 23rd in the mapped OSM geometry. The south-side frontage
 // is continuous behind the crosswalk. Add its missing connecting sidewalk.
 if(edges.length&&roads.length){
  const a=bx-9,b=bx+9;
  if([a,(a+b)/2,b].every(t=>nearestFacade(t,1,bz,10.6,17)>10.6&&Number.isFinite(nearestFacade(t,1,bz,10.6,17))&&clear(t,bz+9.3,.12)))run(a,b,'x',1,bz,9);
 }
 // Madison Avenue: skip the junctions with other streets.
 for(const [a,b] of [[-60,-12],[-126,-76]])for(const side of [-1,1])run(a,b,'z',side,bx,7);
 for(const [mat,geos] of buckets){const geo=mergeGeometries(geos,false);const mesh=new THREE.Mesh(geo,mat);mesh.receiveShadow=true;mesh.castShadow=false;group.add(mesh);stats.triangles+=geo.index.count/3;stats.drawCalls++;for(const g of geos)g.dispose()}
 return {...stats,heightAt,placement:'mapped facade limits; approximate curb and drain locations'};
}
