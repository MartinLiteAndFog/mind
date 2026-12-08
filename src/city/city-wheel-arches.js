import * as THREE from 'three';
// Subtract shallow convex wheel wells from the painted shell only. Coordinates
// are in vehicle-local metres, +Z forwards. The wheels and chassis stay put.
export function cutWheelArches(geometry,{width,length,radius}){
 const p=geometry.attributes.position,n=geometry.attributes.normal,index=geometry.index;
 const planes=[];
 const R=radius+.055,inner=width/2-.21;
 for(const side of [-1,1])for(const z of [-length*.31,length*.31]){
  const prism=[v=>side*v[0]-inner,v=>v[1]+.05,v=>v[2]-(z-R),v=>z+R-v[2]];
  // A semicircular upper contour; the lower edge remains open at the sill.
  const N=10;
  for(let i=0;i<N;i++){
   const a=(i+.5)*Math.PI/N,ny=Math.sin(a),nz=Math.cos(a),d=R*Math.cos(Math.PI/(2*N));
   prism.push(v=>d-ny*(v[1]-radius)-nz*(v[2]-z));
  }
  planes.push(prism);
 }
 const interpolate=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 function split(poly,plane){
  const inside=[],outside=[];
  for(let i=0;i<poly.length;i++){
   const a=poly[i],b=poly[(i+1)%poly.length],da=plane(a),db=plane(b);
   if(da>=-1e-8)inside.push(a);else outside.push(a);
   if((da>=-1e-8)!==(db>=-1e-8)){const v=interpolate(a,b,da/(da-db));inside.push(v);outside.push(v)}
  }
  return [inside,outside];
 }
 function subtract(poly,prism){
  let inside=poly;const outside=[];
  for(const plane of prism){
   const [a,b]=split(inside,plane);if(b.length>=3)outside.push(b);inside=a;
   if(inside.length<3)return [poly]; // disjoint: retain original polygon exactly
  }
  return outside;
 }
 const pos=[],norm=[];
 function vertex(i){return [p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i)]}
 function emit(a,b,c){
  const ab=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),ac=new THREE.Vector3(c[0]-a[0],c[1]-a[1],c[2]-a[2]);
  if(ab.cross(ac).lengthSq()<1e-14)return;
  for(const v of [a,b,c]){pos.push(...v.slice(0,3));const l=Math.hypot(...v.slice(3))||1;norm.push(v[3]/l,v[4]/l,v[5]/l)}
 }
 for(let i=0;i<(index?.count??p.count);i+=3){
  let polys=[[0,1,2].map(j=>vertex(index?index.getX(i+j):i+j))];
  for(const prism of planes)polys=polys.flatMap(a=>subtract(a,prism));
  for(const a of polys)for(let j=1;j<a.length-1;j++)emit(a[0],a[j],a[j+1]);
 }
 const out=new THREE.BufferGeometry();out.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));out.setAttribute('normal',new THREE.Float32BufferAttribute(norm,3));out.computeBoundingSphere();return out;
}

// Dark interior backing and curved liner. No new material or draw pass:
// the caller merges this into the existing matte batch.
export function wheelWellLiners({width,length,radius}){
 const pos=[],R=radius+.055,inner=width/2-.211,base=.341;
 for(const side of [-1,1])for(const z of [-length*.31,length*.31]){
  const profile=[[base,z+R]];
  for(let i=0;i<=10;i++){const a=i*Math.PI/10;profile.push([Math.max(base,radius+R*Math.sin(a)),z+R*Math.cos(a)])}
  profile.push([base,z-R]);
  const point=([y,z],outer)=>[side*(outer?Math.min(width*.47,width*.44+Math.max(0,y-base)*.35):inner),y,z];
  const tri=(a,b,c)=>{if(side>0)pos.push(...a,...c,...b);else pos.push(...a,...b,...c)};
  const center=[side*inner,base+.12,z];
  for(let i=0;i<profile.length;i++)tri(center,point(profile[i],false),point(profile[(i+1)%profile.length],false));
  for(let i=0;i<profile.length-1;i++){const a=point(profile[i],false),b=point(profile[i],true),c=point(profile[i+1],true),d=point(profile[i+1],false);tri(a,b,c);tri(a,c,d)}
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.computeVertexNormals();return g;
}
