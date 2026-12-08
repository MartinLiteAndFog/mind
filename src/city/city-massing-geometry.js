import * as THREE from 'three';
function simplifyRing(r,tolerance){
 if(r.length<=4)return r;
 const q=r.slice();let changed=true;
 while(changed&&q.length>4){changed=false;for(let i=0;i<q.length;i++){
  const a=q[(i+q.length-1)%q.length],b=q[i],c=q[(i+1)%q.length],dx=c[0]-a[0],dz=c[1]-a[1],l=Math.hypot(dx,dz);
  if(l>.001&&Math.abs(dx*(b[1]-a[1])-dz*(b[0]-a[0]))/l<tolerance&&(b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1])>=0){q.splice(i,1);changed=true;break}
 }}
 return q;
}
export function tileGeometry(rows,far=false){
 const pos=[],color=[],index=[];
 const key=new THREE.Vector3(-.5,.85,-.35).normalize();
 const push=(x,y,z,nx,ny,nz)=>{pos.push(x,y,z);const a=.70+.30*Math.max(0,nx*key.x+ny*key.y+nz*key.z);color.push(a,a,a)};
 const signed=r=>r.reduce((s,a,i)=>{const b=r[(i+1)%r.length];return s+a[0]*b[1]-b[0]*a[1]},0);
 function building(r,holes,h,y=0){
  if(r.length<3||h<=y)return;
  r=signed(r)>0?r:r.slice().reverse();
  holes=holes.filter(q=>q.length>=3).map(q=>signed(q)<0?q:q.slice().reverse());
  const v=r.map(p=>new THREE.Vector2(...p)),hh=holes.map(r=>r.map(p=>new THREE.Vector2(...p)));
  const faces=THREE.ShapeUtils.triangulateShape(v,hh),flat=[...v,...hh.flat()];
  const i=pos.length/3;for(const p of flat)push(p.x,h,p.y,0,1,0);
  for(const f of faces){
   const a=flat[f[0]],b=flat[f[1]],c=flat[f[2]],sign=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
   if(sign>0)index.push(i+f[0],i+f[2],i+f[1]);else index.push(i+f[0],i+f[1],i+f[2]);
  }
  for(const ring of [r,...holes])for(let j=0;j<ring.length;j++){
   const a=ring[j],b=ring[(j+1)%ring.length],dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz);if(d<.05)continue;
   const k=pos.length/3,nx=dz/d,nz=-dx/d;
   push(a[0],y,a[1],nx,0,nz);push(b[0],y,b[1],nx,0,nz);push(b[0],h,b[1],nx,0,nz);push(a[0],h,a[1],nx,0,nz);
   index.push(k,k+2,k+1,k,k+3,k+2);
  }
 }
 for(const [bin,h,r,holes=[]] of rows){
  if(bin===1015862){
   const cx=r.reduce((a,p)=>a+p[0],0)/r.length,cz=r.reduce((a,p)=>a+p[1],0)/r.length;
   let y=0;for(const [top,k] of [[26,1],[69,.74],[98,.60],[261,.45],[281,.34],[297,.22],[324,.12],[376.7,.035]]){
    const ring=r.map(p=>[cx+(p[0]-cx)*k,cz+(p[1]-cz)*k]);building(ring,[],top,y);y=top;
   }
  }else building(far?simplifyRing(r,2.4):r,far?holes.filter(q=>q.length>3).map(q=>simplifyRing(q,2.4)):holes,h);
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(color,3));g.setIndex(index);g.computeBoundingSphere();return g;
}

export function groupMassing(local,data,geoPoint){
  const coreBins=new Map();
  for(const f of local.features){const id=Number(f.properties.BIN),r=f.geometry.type==='Polygon'?f.geometry.coordinates[0]:f.geometry.coordinates[0][0];const q=r.slice(0,-1).map(a=>geoPoint(...a));if(!q.length)continue;
   const x=q.reduce((s,p)=>s+p[0],0)/q.length,z=q.reduce((s,p)=>s+p[1],0)/q.length;
   if(!coreBins.has(id))coreBins.set(id,[]);coreBins.get(id).push([x,z]);}
  let buildings=0;
  const bucket=new Map();let minX=Infinity,minZ=Infinity,maxX=-Infinity,maxZ=-Infinity;
  for(const row of data.rows){
   const r=row[2];if(r.length<3)continue;
   const x=r.reduce((s,p)=>s+p[0],0)/r.length,z=r.reduce((s,p)=>s+p[1],0)/r.length;
   for(const [a,b] of r){minX=Math.min(minX,a);minZ=Math.min(minZ,b);maxX=Math.max(maxX,a);maxZ=Math.max(maxZ,b)}
   const isCore=coreBins.get(row[0])?.some(p=>Math.hypot(p[0]-x,p[1]-z)<35);
   const k=(isCore?'c:':'o:')+Math.floor(x/400)+':'+Math.floor(z/400);
   if(!bucket.has(k))bucket.set(k,[]);bucket.get(k).push(row);buildings++;
  }
  const bounds=data.shore?.length>2?data.shore:[[minX,minZ],[maxX,minZ],[maxX,maxZ],[minX,maxZ]];
  return {bounds,buildings,entries:[...bucket].sort(([a],[b])=>Number(b.startsWith('c:'))-Number(a.startsWith('c:')))};
}
