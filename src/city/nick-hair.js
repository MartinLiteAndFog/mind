import * as THREE from 'three';
// Original sculpt: high temples, swept-back crown and neck-length back.
// Coordinates follow the existing procedural head; no downloaded textures.
const profile=[[-1.16,.86,.61,-.28],[-1.02,.91,.72,-.22],[-.83,.91,.79,-.12],[-.60,.84,.83,-.06],[-.39,.86,.84,.025],[-.23,.92,.89,.01],[-.07,.95,.93,0],[.10,.96,.96,-.015],[.24,.98,.98,-.025],[.39,1,.98,-.04],[.55,.96,.91,-.045],[.69,.84,.80,-.045],[.83,.64,.65,-.04],[.95,.36,.38,-.035],[1.025,.008,.008,-.03]];
const edge=[[0,.63],[.35,.65],[.72,.77],[1.02,.48],[1.26,-.08],[1.48,.13],[1.68,.04],[1.9,-.62],[2.25,-.94],[Math.PI,-1.07]];
function sample(rows,t){
 for(let i=1;i<rows.length;i++)if(t<=rows[i][0]){
  const a=rows[i-1],b=rows[i],u=THREE.MathUtils.clamp((t-a[0])/(b[0]-a[0]),0,1);
  return a.slice(1).map((v,j)=>{
   const k=j+1,prev=rows[Math.max(0,i-2)],next=rows[Math.min(rows.length-1,i+1)];
   const d=b[k]-v,dx=b[0]-a[0];
   let m0=(b[k]-prev[k])/(b[0]-prev[0])*dx,m1=(next[k]-v)/(next[0]-a[0])*dx;
   if(d===0){m0=m1=0}else{m0=Math.sign(m0)===Math.sign(d)?Math.sign(d)*Math.min(Math.abs(m0),Math.abs(d)*2):0;m1=Math.sign(m1)===Math.sign(d)?Math.sign(d)*Math.min(Math.abs(m1),Math.abs(d)*2):0}
   return (2*u*u*u-3*u*u+1)*v+(u*u*u-2*u*u+u)*m0+(-2*u*u*u+3*u*u)*b[k]+(u*u*u-u*u)*m1;
  });
 }
 return rows.at(-1).slice(1);
}
export function sculptNickHair(segments=112,rows=36){
 const p=[],col=[],ix=[];
 const dark=new THREE.Color(0x171516),light=new THREE.Color(0x514b48);
 for(let j=0;j<=rows;j++)for(let i=0;i<segments;i++){
  const a=i/segments*Math.PI*2,aa=Math.acos(Math.cos(a)),u=j/rows;
  const [end]=sample(edge,aa),y=1.025+(end-1.025)*Math.pow(u,1.52);
  const [rx,rz,shift]=sample(profile,y);
  const front=Math.max(0,Math.cos(a));
  // Swept sculpted locks with the grooves flowing along the cap.
  const phase=a*31+2.6*Math.sin(u*2.7+a*2)+u*1.6*Math.sin(a*5);
  const ridge=Math.pow(.5+.5*Math.cos(phase),3),micro=.5+.5*Math.sin(a*49-u*1.6);
  const envelope=Math.sin(Math.PI*Math.min(1,u+.10));
  const puff=(.057+.044*front)*envelope+.007*ridge*envelope;
  const tuck=j===rows?-.018:0;
  const x=Math.sin(a)*(rx+.027+puff+tuck),z=Math.cos(a)*(rz+.035+puff+tuck)+shift;
  p.push(x,y+.038*(1-u)**2+.035*front*envelope,z-.055*(1-u));
  const tint=.10+.24*ridge+.07*micro+.09*Math.max(0,Math.sin(a*7+.7))*ridge;
  const c=dark.clone().lerp(light,tint);
  col.push(c.r,c.g,c.b);
 }
 for(let j=0;j<rows;j++)for(let i=0;i<segments;i++){
  const a=j*segments+i,b=j*segments+(i+1)%segments,c=b+segments,d=a+segments;
  ix.push(a,c,b,a,d,c);
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();return g;
}
export function applyNickHair(head){
 // The old head assembly has dedicated, identically centred face and hair.
 // Fail closed on an unfamiliar rig rather than editing another character.
 if(!head||head.userData.nickHair)return false;
 const face=head.children.find(o=>o.isMesh&&Math.abs(o.scale.y-.153)<1e-5&&Math.abs(o.scale.z-.112)<1e-5);
 const old=head.children.find(o=>o.isMesh&&Math.abs(o.scale.y-.156)<1e-5&&Math.abs(o.scale.z-.116)<1e-5);
 if(!face||!old)return false;
 const hair=new THREE.Mesh(sculptNickHair(),new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.61,metalness:0}));
 hair.name='Nick · sculpted swept-back hair';hair.position.copy(face.position);hair.scale.copy(face.scale);hair.receiveShadow=true;hair.castShadow=false;
 old.visible=false;head.add(hair);head.userData.nickHair=true;return true;
}
