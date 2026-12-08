import {markRim,attachRimAttribute,enableRollingRims} from './city-wheel-roll.js';
import {cutWheelArches,wheelWellLiners} from './city-wheel-arches.js';
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// Vehicles built in meters, +Z forwards. The city uses 0.85 scene units/m.
const S=.85, mats=new Map(), templates=new Map();
function material(color,roughness=.45,metalness=.1){
 const key=[color,roughness,metalness].join(':');
 if(!mats.has(key))mats.set(key,new THREE.MeshStandardMaterial({color,roughness,metalness}));
 return mats.get(key);
}
const rubber=material(0x17191b,.96,0), wheelMetal=material(0xb9bec1,.32,.72), black=material(0x22262a,.6,.1), glass=material(0x20343f,.12,.43), glassBlue=material(0x344c5a,.14,.40), chrome=material(0xd0d5d4,.24,.8), headlight=material(0xe4e9e9,.22,.38), tail=material(0x9c2026,.25,.18), amber=material(0xe0a14b,.38,.1);
const white=material(0xe5e4dc,.6,.1), busBlue=material(0x174f9d,.49,.15), bumper=material(0x1d2b37,.68,.05);
const cube=new THREE.BoxGeometry(1,1,1), wheelGeom=new THREE.CylinderGeometry(1,1,1,16), rimGeom=new THREE.CylinderGeometry(1,1,1,12);
function piece(g,geom,mat,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){const m=new THREE.Mesh(geom,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(rx,ry,rz);g.add(m);return m}
function box(g,mat,x,y,z,w,h,d){return piece(g,cube,mat,x,y,z,w,h,d)}
// Rounded rectangle horizontal cross sections; shape the shoulder, bonnet and bumpers with different rings.
function roundRing(w,l,y,zc=0,r=.18,n=3){r=Math.min(r,w*.48,l*.48);const p=[];for(let i=0;i<4;i++){const a=i*Math.PI/2;const cx=(i===0||i===3?1:-1)*(w/2-r),cz=(i<2?1:-1)*(l/2-r)+zc;for(let j=0;j<=n;j++){const t=a+j*Math.PI/2/n;p.push([cx+r*Math.cos(t),y,cz+r*Math.sin(t)])}}return p}
function shell(g,mat,rings,wheelSpec=null){const v=[],idx=[];for(const ring of rings)for(const p of ring)v.push(...p);const N=rings[0].length;for(let k=0;k<rings.length-1;k++)for(let j=0;j<N;j++){const a=k*N+j,b=k*N+(j+1)%N;idx.push(a,a+N,b,b,a+N,b+N)}
 for(let j=1;j<N-1;j++){idx.push(0,j,j+1);const t=(rings.length-1)*N;idx.push(t,t+j+1,t+j)}
 const geom=new THREE.BufferGeometry();geom.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geom.setIndex(idx);geom.computeVertexNormals();if(wheelSpec){const cut=cutWheelArches(geom,wheelSpec);geom.dispose();piece(g,cut,mat,0,0,0)}else piece(g,geom,mat,0,0,0)}
function patch(g,mat,pts){const a=new THREE.BufferGeometry();a.setAttribute('position',new THREE.Float32BufferAttribute(pts.flat(),3));a.setIndex([0,1,2,0,2,3]);a.computeVertexNormals(); // two-sided via material
 const m=mat; m.side=THREE.DoubleSide;piece(g,a,m,0,0,0)}
function wheel(g,x,z,r=.33,t=.22){piece(g,wheelGeom,rubber,x,r,z,r,t,r,0,0,Math.PI/2);markRim(piece(g,rimGeom,wheelMetal,x+Math.sign(x)*(t/2+.009),r,z,r*.62,.025,r*.62,0,0,Math.PI/2),r);piece(g,rimGeom,black,x+Math.sign(x)*(t/2+.025),r,z,r*.19,.018,r*.19,0,0,Math.PI/2)}
function sign(g,text,opts){const c=document.createElement('canvas');c.width=opts.w||512;c.height=opts.h||128;const ctx=c.getContext('2d');ctx.fillStyle=opts.bg||'#10181c';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle=opts.fg||'#f2b24c';ctx.font='bold '+(opts.font||56)+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';if(Array.isArray(text)){ctx.fillText(text[0],c.width/2,c.height*.30);ctx.font='bold '+Math.round((opts.font||56)*.55)+'px Arial';ctx.fillText(text[1],c.width/2,c.height*.76)}else ctx.fillText(text,c.width/2,c.height/2);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide});piece(g,new THREE.PlaneGeometry(opts.width,opts.height),m,...opts.pos,1,1,1,0,opts.rot||0,0)}
function carBody(g,color,suv,taxi){
 const paint=material(color,.24,.36);const L=suv?4.60:4.89,W=suv?1.86:1.84,H=suv?1.69:1.46;
 const rings=[[W*.88,L*.94,.34,0,.26],[W,L,.49,0,.26],[W,L*.99,.70,0,.27],[W*.94,L*.95,suv?.92:.84,-.015,.29]].map(p=>roundRing(...p));
 const wheelSpec={width:W,length:L,radius:suv?.36:.335};
 shell(g,paint,rings,wheelSpec);piece(g,wheelWellLiners(wheelSpec),black,0,0,0);
 const lowY=suv?.89:.81, roofY=H-.055, lowFront=suv?.94:.92,lowRear=suv?-1.90:-1.43, topFront=suv?.48:.29,topRear=suv?-1.68:-.92, botW=W*.445,topW=W*.365;
 // The cabin is an actual glazed trapezoid, with pillars and a separate painted roof.
 patch(g,glassBlue,[[-botW,lowY,lowFront],[botW,lowY,lowFront],[topW,roofY,topFront],[-topW,roofY,topFront]]);
 patch(g,glass,[[-botW,lowY,lowRear],[botW,lowY,lowRear],[topW,roofY,topRear],[-topW,roofY,topRear]]);
 for(const s of [-1,1]){
  const segments=suv?[[lowRear,topRear,-.66,-.60],[-.66,-.60,.05,.03],[.05,.03,lowFront,topFront]]:[[lowRear,topRear,-.52,-.47],[-.52,-.47,lowFront,topFront]];
  // Opaque painted cabin backing, just inside the glazing. Fills the open
  // gaps between window panes with structural pillars instead of background.
  const pillar=[[s*(botW-.008),lowY,lowRear],[s*(botW-.008),lowY,lowFront],[s*(topW-.008),roofY,topFront],[s*(topW-.008),roofY,topRear]];
  patch(g,paint,s>0?pillar.reverse():pillar);

  for(const [a,b,c,d] of segments){patch(g,glass,[[s*botW,lowY,a+.045],[s*botW,lowY,c-.045],[s*topW,roofY,d-.045],[s*topW,roofY,b+.045]])}
  // thin door shut-lines and handles
  for(const z of [-.66,.25])box(g,black,s*W*.473,.80,z,.014,.025,.17);
  box(g,paint,s*(W*.49+.09),lowY+.035,.66,.23,.12,.24);
  box(g,black,s*(W*.49+.09),lowY+.035,.535,.18,.085,.025);
  for(const z of [L*.31,-L*.31])wheel(g,s*(W/2-.055),z,suv?.36:.335,.235);
 }
 shell(g,paint,[roundRing(topW*2+.10,topFront-topRear+.16,roofY-.018,(topFront+topRear)/2,.18),roundRing(topW*2,topFront-topRear, H,(topFront+topRear)/2,.18)]);
 for(const s of [-1,1]){
  const z=L/2-.057;box(g,headlight,s*W*.33,.70,z,.36,.115,.055);box(g,tail,s*W*.34,.68,-z,.34,.13,.06);
  box(g,black,s*W*.35,.43,z,.27,.12,.06);
 }
 box(g,black,0,.51,L/2-.027,W*.65,.22,.045);box(g,chrome,0,.65,L/2-.03,W*.42,.032,.05);
 box(g,amber,0,.48,-L/2+.015,.26,.12,.03);
 if(taxi){box(g,black,0,H+.035,-.15,.62,.06,.36);box(g,white,0,H+.13,-.15,.59,.14,.29);sign(g,'TAXI',{width:.53,height:.12,pos:[0,H+.13,.003],font:72,bg:'#ece6cc',fg:'#222'});for(const s of [-1,1])sign(g,'NYC  T',{width:.55,height:.21,pos:[s*(W/2+.006),.64,.15],rot:s*Math.PI/2,font:68,bg:'#eeb417',fg:'#15191a'})}
 g.userData.dimensions=[W,H+(taxi?.20:0),L];g.userData.kind=taxi?(suv?'taxi-suv':'taxi-sedan'):(suv?'suv':'sedan');
}
function coach(g){
 const L=13.84,W=2.59,H=3.48,steel=material(0xa6adae,.36,.52);
 shell(g,steel,[roundRing(W*.93,L*.992,.42,0,.25),roundRing(W,L,.69,0,.23),roundRing(W,L*.998,2.01,0,.23)]);
 shell(g,white,[roundRing(W,L*.998,2.96,0,.23),roundRing(W*.91,L*.965,H,0,.29)]);
 // dark glazing band on both sides, actual frames and three axles
 const zw=L/2-.25;
 for(const s of [-1,1]){
  box(g,bumper,s*(W/2-.012),2.52,0,.035,1.08,L-.47);
  for(let i=0;i<9;i++){
   const z=-5.45+i*1.25;
   box(g,i%3?glass:glassBlue,s*(W/2+.011),2.56,z,.026,.87,1.16);
  }
  box(g,busBlue,s*(W/2+.012),1.37,0,.025,.37,L-.48);
  for(let i=0;i<4;i++)box(g,black,s*(W/2+.014),.91,-2.8+i*1.62,.028,.012,1.45);
  for(const z of [4.23,-3.36,-4.75])wheel(g,s*(W/2-.13),z,.51,.30);
  box(g,black,s*(W/2+.09),2.57,5.88,.18,.10,.55);box(g,bumper,s*(W/2+.18),2.48,6.12,.18,.45,.22);
  sign(g,'MTA  New York City Bus',{width:2.55,height:.28,pos:[s*(W/2+.033),1.38,1.1],rot:s*Math.PI/2,font:34,bg:'#174f9d',fg:'#ffffff'});
 }
 box(g,bumper,0,2.56,zw,.0+W*.96,1.25,.13);
 // broad split windshield, slight rake, centre pillar, black rubber seals and wipers
 patch(g,glassBlue,[[-1.11,1.79,zw+.13],[1.11,1.79,zw+.13],[1.09,2.90,zw-.015],[-1.09,2.90,zw-.015]]);
 box(g,black,0,2.32,zw+.13,.055,1.06,.04);
 for(const s of [-1,1]){
  const w=box(g,black,s*.38,2.05,zw+.165,.045,.58,.025);w.rotation.z=s*.48;
  box(g,headlight,s*.86,.82,L/2-.035,.48,.19,.075);box(g,amber,s*1.13,.82,L/2-.02,.13,.18,.08);
  box(g,tail,s*.99,.87,-L/2+.025,.20,.42,.07);
  box(g,amber,s*.92,3.24,L/2-.12,.13,.09,.045);
 }
 box(g,bumper,0,.52,L/2-.04,W*.98,.43,.15);
 box(g,bumper,0,.55,-L/2+.05,W*.96,.36,.14);
 box(g,steel,0,1.30,L/2-.025,W*.93,.54,.055);
 sign(g,['BxM7    CO-OP CITY','DREISER LOOP'],{width:2.11,height:.30,pos:[0,3.10,zw+.10],font:52});
 sign(g,'3417',{width:.44,height:.15,pos:[-.84,1.43,L/2+.015],font:74,bg:'#a6adae',fg:'#20272a'});
 sign(g,'MTA',{width:.34,height:.24,pos:[0,1.17,L/2+.018],font:66,bg:'#174f9d',fg:'#fff'});
 box(g,amber,0,.86,L/2+.02,.25,.12,.028);
 box(g,black,0,2.54,-L/2+.06,2.10,.85,.07);
 for(let i=0;i<6;i++)box(g,black,0,1.04+i*.12,-L/2+.04,1.61,.043,.045);
 for(const z of [0,-3.2])box(g,white,0,H+.07,z,1.2,.14,.83);
 g.userData.dimensions=[W,H,L];g.userData.kind='MCI D4500CL #3417';
}
function fireTruck(g){const L=8.65,W=2.52,H=3.1,red=material(0xb32325,.35,.25);shell(g,red,[roundRing(W*.95,L,.55,0,.13),roundRing(W,L,.9,0,.15),roundRing(W,L,1.45,0,.15)]);box(g,red,0,2.0,2.85,W,2.2,2.6);box(g,glassBlue,0,2.38,4.17,W*.89,.79,.07);for(const s of [-1,1]){box(g,glass,s*W/2,2.34,2.86,.04,.74,1.45);box(g,chrome,s*W/2,1.70,-1.25,.05,1.15,3.8);for(let i=0;i<5;i++)box(g,black,s*(W/2+.035),1.22+i*.21,-1.25,.025,.015,3.65);for(const z of [2.78,-2.65])wheel(g,s*(W/2-.11),z,.48,.31)}box(g,chrome,0,2.08,-1.6,2.0,.37,4.4);box(g,tail,0,H+.07,3.15,1.95,.14,.3);g.userData.dimensions=[W,H,L];g.userData.kind='fire-engine'}
const vehicleMaterialBins={glass:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.13,metalness:.43,side:THREE.DoubleSide}),gloss:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.28,metalness:.38}),matte:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:.10})};
enableRollingRims(vehicleMaterialBins.gloss);
function makeTemplate(kind,color){
 const g=new THREE.Group();
 if(kind==='bus')coach(g);else if(kind==='fire')fireTruck(g);else carBody(g,color,kind.includes('suv'),kind.includes('taxi'));
 // material-wise merge once; copies share meshes & geometries and are instanced by city.
 const groups=new Map();g.updateMatrixWorld(true);
 const mergedMats=vehicleMaterialBins;
 g.traverse(o=>{if(!o.isMesh)return;const m=o.material;const category=m.map||m===headlight||m===tail||m===amber?'texture':m.roughness<.18?'glass':m.roughness<.4?'gloss':'matte';
 const key=category==='texture'?m:mergedMats[category];
 let arr=groups.get(key);if(!arr)groups.set(key,arr=[]);const b=o.geometry.clone().applyMatrix4(o.matrixWorld);
 const p=b.attributes.position;if(!b.attributes.normal)b.computeVertexNormals();
 for(const k of Object.keys(b.attributes))if(k!=='position'&&k!=='normal'&&k!=='uv')b.deleteAttribute(k);
 if(!b.attributes.uv)b.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(p.count*2),2));
 if(category!=='texture'){const rgb=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){rgb[i*3]=m.color.r;rgb[i*3+1]=m.color.g;rgb[i*3+2]=m.color.b}b.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3))}
 if(category==='gloss')attachRimAttribute(b,o.userData.rollingRim);
 arr.push(b.index?b.toNonIndexed():b);
 });
 const out=new THREE.Group();out.userData={...g.userData};
 for(const [m,arr] of groups){const geo=mergeGeometries(arr,false);if(!geo)throw Error('vehicle mesh merge');const o=new THREE.Mesh(geo,m);o.castShadow=o.receiveShadow=true;out.add(o);for(const x of arr)x.dispose()}
 return out;
}
export function createVehicle(kind,color=0xf2bc24){const key=kind+':'+color;if(!templates.has(key))templates.set(key,makeTemplate(kind,color));const g=templates.get(key).clone(true);g.scale.setScalar(S);g.name=g.userData.kind;return g}


export function updateVehicleLights(night){headlight.emissive.set(0xdce9ff);headlight.emissiveIntensity=.08+night*3.0;tail.emissive.set(0xff241a);tail.emissiveIntensity=.08+night*1.65;amber.emissive.set(0xffa73a);amber.emissiveIntensity=.05+night*.75;}
