import * as THREE from 'three';
// Continuous, narrow face with surface-following eyes, brows and lips.
// Original sculpt in the existing head coordinate system; not a scan.
const rows=[[-1,.012,.035,.10],[-.97,.34,.34,.14],[-.88,.53,.56,.11],[-.72,.69,.70,.08],[-.55,.79,.78,.04],[-.39,.86,.84,.025],[-.23,.92,.89,.01],[-.07,.95,.93,0],[.10,.96,.96,-.015],[.24,.98,.98,-.025],[.39,1,.98,-.04],[.55,.96,.91,-.045],[.69,.84,.80,-.045],[.83,.64,.65,-.04],[.95,.36,.38,-.035],[1.025,.008,.008,-.03]];
const gauss=(x,y,cx,cy,sx,sy)=>Math.exp(-(((x-cx)/sx)**2+((y-cy)/sy)**2));
function profile(y){
 for(let i=1;i<rows.length;i++)if(y<=rows[i][0]){
  const a=rows[i-1],b=rows[i],u=THREE.MathUtils.clamp((y-a[0])/(b[0]-a[0]),0,1);
  return a.slice(1).map((v,j)=>{const k=j+1,pr=rows[Math.max(0,i-2)],nx=rows[Math.min(rows.length-1,i+1)],d=b[k]-v,dx=b[0]-a[0];let m0=(b[k]-pr[k])/(b[0]-pr[0])*dx,m1=(nx[k]-v)/(nx[0]-a[0])*dx;if(d===0)m0=m1=0;else{m0=Math.sign(m0)===Math.sign(d)?Math.sign(d)*Math.min(Math.abs(m0),2*Math.abs(d)):0;m1=Math.sign(m1)===Math.sign(d)?Math.sign(d)*Math.min(Math.abs(m1),2*Math.abs(d)):0}return (2*u*u*u-3*u*u+1)*v+(u*u*u-2*u*u+u)*m0+(-2*u*u*u+3*u*u)*b[k]+(u*u*u-u*u)*m1;});
 }
 return rows.at(-1).slice(1);
}
function surface(x,y,front){
 const [rx,rz,shift]=profile(y),ax=Math.abs(x);
 const z=rz*front+shift;
 if(front<=0)return z;
 const relief=.125*gauss(ax,y,.42,.26,.25,.11)-.145*gauss(ax,y,.43,.105,.22,.11)
 +.12*gauss(ax,y,.58,-.16,.22,.19)-.095*gauss(ax,y,.58,-.46,.22,.23)
 +.25*gauss(x,y,0,-.015,.16,.29)+.35*gauss(x,y,0,-.235,.19,.12)
 +.10*gauss(ax,y,.145,-.245,.085,.075)+.075*gauss(x,y,0,-.48,.30,.12)
 -.045*gauss(x,y,0,-.58,.34,.06)+.07*gauss(x,y,0,-.76,.36,.14);
 return z+front**3*relief;
}
const skin=new THREE.Color(0xd4a28a),shadow=new THREE.Color(0x9b665b);
export function sculptNickFace(){
 const p=[],co=[],ix=[],N=96,M=80;
 for(let j=0;j<=M;j++)for(let i=0;i<N;i++){
  const y=-1+2.025*j/M,a=i/N*Math.PI*2,[rx]=profile(y),x=rx*Math.sin(a),front=Math.cos(a);
  p.push(x,y,surface(x,y,front));
  const ax=Math.abs(x),t=Math.max(0,front)*(.14*gauss(ax,y,.43,.06,.24,.13)+.10*gauss(ax,y,.62,-.43,.30,.22)+.08*gauss(x,y,0,-.60,.55,.21));
  const c=skin.clone().lerp(shadow,t);co.push(c.r,c.g,c.b);
 }
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N,c=b+N,d=a+N;ix.push(a,b,c,a,c,d)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(co,3));g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();return g;
}
function frontZ(x,y){const [rx]=profile(y);return surface(x,y,Math.sqrt(Math.max(0,1-(x/rx)**2)))}
function patch(cx,cy,w,h,bump,color,kind){
 const p=[],co=[],ix=[],N=48,M=10;
 for(let j=0;j<=M;j++)for(let i=0;i<N;i++){
  const r=j/M,a=i/N*Math.PI*2,dx=r*Math.cos(a),dy=r*Math.sin(a);
  const x=cx+w*dx,y=cy+h*dy*(1-.18*Math.abs(dx));
  p.push(x,y,frontZ(x,y)+.006+bump*(1-r*r));
  const c=color(dx,dy,r);co.push(c.r,c.g,c.b);
 }
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N,c=b+N,d=a+N;ix.push(a,d,c,a,c,b)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(co,3));g.setIndex(ix);g.computeVertexNormals();
 const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:kind==='eye'?.43:.88,side:THREE.DoubleSide}));m.name='Nick · '+kind;return m;
}
export function applyNickFace(head){
 if(!head||head.userData.nickFace)return false;
 const face=head.children.find(o=>o.isMesh&&Math.abs(o.scale.y-.153)<1e-5&&Math.abs(o.scale.z-.112)<1e-5);
 if(!face)return false;
 // Keep hair and ears; suppress the old floating eye/mouth/brow primitives.
 for(const o of head.children){
  if(!o.isMesh||o===face||o.name.includes('swept-back hair')||Math.abs(o.scale.y-.156)<1e-5)continue;
  if(Math.abs(o.scale.y-.033)<1e-5){o.scale.x*=.8;o.scale.z*=.8;continue;}
  o.visible=false;
 }
 face.geometry=sculptNickFace();face.material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82});face.name='Nick · continuous face sculpt';
 const add=o=>{o.position.copy(face.position);o.scale.copy(face.scale);o.castShadow=false;o.receiveShadow=true;head.add(o)};
 const sclera=new THREE.Color(0xc9b9ab),iris=new THREE.Color(0x5b8590),pupil=new THREE.Color(0x151517),rim=new THREE.Color(0x825c52),brow=new THREE.Color(0x211c1b),lip=new THREE.Color(0xaa746c),lipLine=new THREE.Color(0x70413b);
 for(const side of [-1,1]){
  add(patch(side*.42,.105,.151,.040,.035,(x,y,r)=>{
   const d=Math.hypot(x/.36,y/.92);
   if(r>.91)return sclera.clone().lerp(rim,(r-.91)/.09*.75);
   return d<.43?pupil:d<.95?iris:sclera;
  },'eye'));
  add(patch(side*.43,.25,.195,.024,.004,(x,y,r)=>brow.clone().lerp(skin,Math.max(0,(r-.85)/.15)*.35),'brow'));
  add(patch(side*.115,-.296,.057,.020,.001,(x,y,r)=>shadow.clone().lerp(lipLine,(1-r)*.45),'nostril'));
 }
 add(patch(0,-.52,.265,.042,.006,(x,y,r)=>lip.clone().lerp(lipLine,Math.exp(-Math.pow(y/.20,2))*.75).lerp(skin,Math.max(0,(r-.82)/.18)*.9),'mouth'));
 head.userData.nickFace=true;return true;
}
