import * as THREE from 'three';

// Shared procedural sculpts. All coordinates are normalized so the existing
// articulated skeleton, contact assignments and low-detail model remain intact.
function loft(rows,segments,shape){
 const positions=[],indices=[];
 for(const [j,row] of rows.entries()){
  const [y,rx,rz,shift=0]=row;
  for(let i=0;i<segments;i++){
   const a=i/segments*Math.PI*2;
   let x=Math.sin(a)*rx,z=Math.cos(a)*rz+shift;
   const p=shape?shape(x,y,z,a,j,row):[x,y,z];
   positions.push(...p);
  }
 }
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<segments;i++){
  const a=j*segments+i,b=j*segments+(i+1)%segments,c=b+segments,d=a+segments;
  indices.push(a,b,c,a,c,d);
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();return g;
}
const gauss=(x,y,cx,cy,sx,sy)=>Math.exp(-(((x-cx)/sx)**2+((y-cy)/sy)**2));
const headRows=[[-1,.015,.04,.10],[-.97,.34,.34,.14],[-.88,.53,.56,.11],[-.72,.69,.70,.08],[-.55,.79,.78,.04],[-.39,.86,.84,.025],[-.23,.92,.89,.01],[-.07,.95,.93,0],[.10,.96,.96,-.015],[.24,.98,.98,-.025],[.39,1,.98,-.04],[.55,.96,.91,-.045],[.69,.84,.80,-.045],[.83,.64,.65,-.04],[.95,.36,.38,-.035],[1.025,.015,.015,-.03]];
function sculptFace(segments,variant){
 return loft(headRows,segments,(x,y,z,a)=>{
  const front=Math.max(0,Math.cos(a));
  if(front>0){
   // Continuous forehead, brow ridge, eye sockets, cheekbones, nose and lips.
   const ax=Math.abs(x);
   z+=front**3*(.10*gauss(ax,y,.42,.23,.26,.12)-.10*gauss(ax,y,.39,.085,.23,.13)
    +.10*gauss(ax,y,.59,-.20,.27,.25)+.14*gauss(x,y,0,.03,.20,.31)
    +.24*gauss(x,y,0,-.20,.17,.14)+.085*gauss(x,y,0,-.47,.38,.15)
    -.048*gauss(x,y,0,-.59,.41,.075)+.055*gauss(x,y,0,-.79,.38,.16));
  }
  x*=1+variant*.045*Math.max(0,1-Math.abs(y+.56)*1.6);
  return [x,y,z];
 });
}
function sculptHair(longHair,segments,character=false,rows=14){
 // Fit the cap to the same scalp profile as the sculpted head; avoid gaps.
 const positions=[],indices=[];
 function profile(y){
  if(y>=1.025)return [.018,.018,-.03];
  for(let i=1;i<headRows.length;i++){const a=headRows[i-1],b=headRows[i];if(y<=b[0]){const k=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0])));return [a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k,a[3]+(b[3]-a[3])*k]}}
  return [.018,.018,-.03];
 }
 for(let j=0;j<=rows;j++)for(let i=0;i<segments;i++){
  const a=i/segments*Math.PI*2,front=Math.cos(a),end=front>0?(character?.52+.19*(1-front):.43-.23*(1-front)):.20-(longHair?.78:.51)*(-front);
  const u=j/rows,y=1.025+(end-1.025)*u;
  const [rx,rz,shift]=profile(y),wave=.009*Math.sin(a*9+u*5)+.004*Math.cos(a*17-u*6);
  const extra=(.065+wave+(character?.018*Math.cos(a*13+u*5):0))*Math.sin(Math.PI*Math.min(1,u+.11));
  const x=Math.sin(a)*(rx+.037+extra),z=Math.cos(a)*(rz+.048+extra)+shift;
  positions.push(x,y+.027*(1-u),z);
 }
 for(let j=0;j<rows;j++)for(let i=0;i<segments;i++){const a=j*segments+i,b=j*segments+(i+1)%segments,c=b+segments,d=a+segments;indices.push(a,c,b,a,d,c)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();return g;
}
function garment(rows,segments,fold){
 return loft(rows,segments,(x,y,z,a,j)=>{
  // Subtle cloth folds without a texture or per-person shader.
  const ripple=1+fold*Math.sin(a*5+y*19)*Math.sin(Math.PI*(j/(rows.length-1)))+.012*Math.cos(a*3-y*7);
  return [x*ripple,y,z*ripple];
 });
}
const shirtRows=[[0,.015,.015],[.002,.81,.83],[.09,.84,.84],[.24,.78,.72],[.40,.75,.70],[.55,.84,.83],[.70,.96,.91],[.82,1,.82],[.90,.90,.70],[.97,.52,.52],[1,.29,.34],[1.015,.01,.01]];
const coatRows=[[0,.015,.015],[.002,.94,.83],[.08,.96,.84],[.23,.91,.76],[.41,.84,.74],[.56,.84,.79],[.71,.97,.87],[.84,1,.80],[.92,.88,.67],[.98,.49,.50],[1,.30,.34],[1.01,.01,.01]];
const thighRows=[[-.50,.02,.02],[-.49,.385,.40],[-.39,.41,.43],[-.22,.44,.47],[0,.49,.49],[.23,.50,.51],[.39,.47,.49],[.49,.45,.46],[.50,.01,.01]];
const calfRows=[[-.50,.01,.01],[-.49,.33,.32],[-.40,.35,.34],[-.22,.39,.43],[0,.45,.49],[.20,.50,.50],[.39,.44,.46],[.49,.39,.40],[.50,.01,.01]];
const sleeveRows=[[-.50,.01,.01],[-.49,.36,.37],[-.35,.38,.38],[-.12,.41,.45],[.16,.46,.49],[.35,.50,.50],[.49,.46,.46],[.50,.01,.01]];
const foreRows=[[-.50,.01,.01],[-.49,.33,.34],[-.37,.35,.36],[-.12,.39,.42],[.12,.46,.48],[.35,.48,.49],[.49,.42,.42],[.50,.01,.01]];
function shoe(segments,sole=false){
 // Elliptical sections along the length: narrow heel, wider toe box,
 // instep, toe spring. Origin and sole height match the previous shoes.
 const sections=sole?[[-.5,.015,.015],[-.44,.34,.48],[-.26,.39,.50],[.04,.42,.50],[.29,.48,.49],[.43,.39,.43],[.50,.015,.015]]:
 [[-.50,.015,.02],[-.43,.30,.38],[-.27,.36,.48],[-.08,.39,.49],[.13,.46,.35],[.32,.47,.26],[.44,.32,.20],[.50,.015,.015]];
 const g=loft(sections,segments,(x,z,y,a)=>[x,y,z]);
 // axis swap reflects the surface; restore winding and normals.
 const ix=g.index.array;for(let i=0;i<ix.length;i+=3){const v=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=v}g.index.needsUpdate=true;g.computeVertexNormals();
 return g;
}
export function createFigureModels(){
 const faces=[sculptFace(24,-1),sculptFace(24,0),sculptFace(24,1)];
 const hair=[sculptHair(false,20),sculptHair(true,20),sculptHair(false,36,true,20)];
 const shirt=garment(shirtRows,18,.022),coat=garment(coatRows,18,.025);
 const pelvis=garment([[0,.01,.01],[.04,.82,.75],[.22,.96,.93],[.48,1,1],[.70,.94,.91],[.91,.73,.68],[1,.01,.01]],14,.009);
 const skirt=garment([[0,1,.96],[.06,1,.96],[.25,.95,.90],[.52,.88,.84],[.79,.82,.78],[1,.77,.71]],16,.032);
 const thigh=garment(thighRows,14,.025),calf=garment(calfRows,14,.032),sleeve=garment(sleeveRows,14,.022),forearm=garment(foreRows,14,.02);
 const shoeUpper=shoe(14),shoeSole=shoe(12,true);
 const faceLow=new THREE.SphereGeometry(1,6,4),hairLow=sculptHair(false,8,false,5);
 const limbLow=new THREE.CylinderGeometry(.50,.37,1,5,1);
 const shirtLow=garment([[0,.79,.71],[.04,.80,.72],[.42,.78,.74],[.80,1,.82],[.96,.52,.52],[1,.01,.01]],6,0);
 const coatLow=garment([[0,.94,.75],[.04,.94,.75],[.40,.86,.76],[.82,1,.82],[.96,.52,.52],[1,.01,.01]],6,0);
 const lod=new Map([...faces.map(g=>[g,faceLow]),...hair.map(g=>[g,hairLow]),[shirt,shirtLow],[coat,coatLow],[pelvis,garment([[0,.02,.02],[.12,.88,.82],[.50,1,1],[.83,.77,.76],[1,.02,.02]],6,0)],[skirt,garment([[0,1,.96],[.50,.88,.84],[1,.77,.71]],8,0)],[thigh,limbLow],[calf,limbLow],[sleeve,limbLow],[forearm,limbLow],[shoeUpper,shoe(6)],[shoeSole,shoe(6,true)]]);
 return {faces,hair,shirt,coat,pelvis,skirt,thigh,calf,sleeve,forearm,shoeUpper,shoeSole,lod};
}

