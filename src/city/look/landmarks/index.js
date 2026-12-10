// Landmarks: Met Life Tower (Uhrturm, 1 Madison Ave) und Met Life North Building (11 Madison Ave).
// Ersetzen nur die zwei Standard-Quader aus den Gebäudeumrissen; Lage und Grundriss bleiben die städtischen Daten.
// Aufbau, Fensterraster und Dachformen sind nach Fotos geschätzt, nicht nach Bauplänen vermessen.
import * as THREE from 'three';

const DATA_CENTER={lat:40.7408889,lon:-73.9878889},METRIC=.85,GRID=Math.PI*29/180;
const geoPoint=(lon,lat)=>{const e=(lon-DATA_CENTER.lon)*111320*Math.cos(DATA_CENTER.lat*Math.PI/180),n=(lat-DATA_CENTER.lat)*111320;return [METRIC*(e*Math.cos(GRID)-n*Math.sin(GRID)),METRIC*(-e*Math.sin(GRID)-n*Math.cos(GRID))]};
const closeRing=p=>p.length>1&&Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<.001?p.slice(0,-1):p;
const TOWER_BIN='1016741',NORTH_BIN='1088910';

function wallTexture({cellW,cellH,wall,glass,frame,winW=.46,winH=.62,noise=10,pier=null,spandrel=null}){
 const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
 g.fillStyle=wall;g.fillRect(0,0,128,128);
 for(let i=0;i<500;i++){g.fillStyle=`rgba(${Math.random()<.5?'255,250,235':'60,52,40'},${Math.random()*noise/100})`;g.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*3,1+Math.random()*3)}
 const w=128*winW,h=128*winH,x=(128-w)/2,y=(128-h)/2;
 // Pfeiler an den Zellkanten (helle Streifen) und dunkle Brüstung unter dem Fenster: Fassade bekommt Relief statt Fläche
 if(pier){g.fillStyle=pier;g.fillRect(0,0,10,128);g.fillRect(118,0,10,128);g.fillStyle='rgba(40,32,22,.18)';g.fillRect(10,0,3,128);g.fillRect(115,0,3,128)}
 if(spandrel){g.fillStyle=spandrel;g.fillRect(14,y+h+3,100,128-(y+h+3)-6)}
 g.fillStyle=frame;g.fillRect(x-3,y-3,w+6,h+6);
 const grd=g.createLinearGradient(0,y,0,y+h);grd.addColorStop(0,glass[0]);grd.addColorStop(1,glass[1]);g.fillStyle=grd;g.fillRect(x,y,w,h);
 g.fillStyle=frame;g.fillRect(x+w/2-1,y,2,h);g.fillRect(x,y+h*.42,w,2);
 // Gesims-Schatten unter jeder Reihe
 g.fillStyle='rgba(40,32,22,.16)';g.fillRect(0,124,128,4);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;t.repeat.set(1/cellW,1/cellH);return t;
}
const mat=(map,rough=.86)=>new THREE.MeshStandardMaterial({map,roughness:rough,metalness:0});
const solid=(color,rough=.8,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});

function shapeFor(points){const sh=new THREE.Shape();points.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));sh.closePath();return sh}
// Prisma über Grundriss von y0 bis y1; Seitenwände mit Fensterraster in Weltmetern, Deckel getrennt
function prism(points,y0,y1,wallMat,capMat,parent){
 if(Math.abs(y1-y0)<.01)return null;
 const geo=new THREE.ExtrudeGeometry(shapeFor(points),{depth:y1-y0,bevelEnabled:false});geo.rotateX(-Math.PI/2);geo.translate(0,y0,0);
 const m=new THREE.Mesh(geo,[capMat,wallMat]);m.castShadow=m.receiveShadow=true;parent.add(m);return m;
}
const scaleAbout=(pts,c,s)=>pts.map(([x,z])=>[c[0]+(x-c[0])*s,c[1]+(z-c[1])*s]);
function orientedRect(local){
 let best=0,bl=0;for(let i=0;i<local.length;i++){const a=local[i],b=local[(i+1)%local.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>bl){bl=l;best=Math.atan2(b[1]-a[1],b[0]-a[0])}}
 const c=Math.cos(best),s=Math.sin(best);let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
 for(const [x,z] of local){const u=x*c+z*s,v=-x*s+z*c;x0=Math.min(x0,u);x1=Math.max(x1,u);z0=Math.min(z0,v);z1=Math.max(z1,v)}
 const cu=(x0+x1)/2,cv=(z0+z1)/2;
 return {angle:best,w:x1-x0,d:z1-z0,center:[cu*c-cv*s,cu*s+cv*c]};
}
const rectPoints=(r,sw,sd)=>{const c=Math.cos(r.angle),s=Math.sin(r.angle);return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const u=a*sw/2,v=b*sd/2;return [r.center[0]+u*c-v*s,r.center[1]+u*s+v*c]})};

function clockFace(){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
 g.fillStyle='#d8d0bb';g.fillRect(0,0,256,256);
 g.fillStyle='#3a3d3c';g.beginPath();g.arc(128,128,122,0,7);g.fill();
 g.fillStyle='#efeadb';g.beginPath();g.arc(128,128,112,0,7);g.fill();
 g.strokeStyle='#2c2e2d';g.lineWidth=7;for(let i=0;i<12;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(128+Math.sin(a)*92,128-Math.cos(a)*92);g.lineTo(128+Math.sin(a)*106,128-Math.cos(a)*106);g.stroke()}
 g.lineCap='round';g.lineWidth=9;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(-.35)*62,128-Math.cos(-.35)*62);g.stroke();
 g.lineWidth=6;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(2.1)*88,128-Math.cos(2.1)*88);g.stroke();
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}

function arcadeTexture(cellW,cellH,stone){
 const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
 g.fillStyle=stone;g.fillRect(0,0,128,128);
 for(let y=0;y<128;y+=16){g.fillStyle='rgba(60,50,38,.22)';g.fillRect(0,y,128,1.5)}
 g.fillStyle='#262a2c';g.beginPath();g.moveTo(24,128);g.lineTo(24,52);g.arc(64,52,40,Math.PI,0);g.lineTo(104,128);g.closePath();g.fill();
 g.fillStyle='#3d4a50';g.fillRect(34,60,60,68);
 g.fillStyle='#bdb59f';g.fillRect(62,60,4,68);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;t.repeat.set(1/cellW,1/cellH);return t;
}
// Gesims: leicht vorspringendes Band entlang des Grundrisses
function cornice(points,c,y,h,color,parent,s=1.012){return prism(scaleAbout(points,c,s),y,y+h,solid(color,.8),solid(color,.8),parent)}
function buildTower(local,rawH,group){
 const r=orientedRect(local),H=rawH,y0=.4;
 const cell=[3.1,4.1],stone='#d9d1bd',glass=['#4d5a62','#2d373d'];
 const wMat=(l)=>mat(wallTexture({cellW:cell[0],cellH:cell[1],wall:stone,glass,frame:'#bfb7a1',pier:'#e7dfcb',spandrel:'#c9c0a9'}));
 const lc=[local.reduce((a,p)=>a+p[0],0)/local.length,local.reduce((a,p)=>a+p[1],0)/local.length];
 const cap=solid(0x9d9786,.9),roofMat=solid(0xd6d0bf,.78);
 const baseTop=y0+H*.42,shaftTop=y0+H*.80,arcTop=y0+H*.855,pyrTop=y0+H*.965;
 // Sockel: ganzer Grundriss
 prism(local,y0+H*.05,baseTop,wMat(),cap,group);
 // Erdgeschoss: dunkle Bogenreihe in kräftigem Stein, mit Gesims darüber
 const ground=mat(arcadeTexture(4.4,H*.05,'#c9c0aa'));prism(scaleAbout(local,lc,1.006),y0,y0+H*.05,ground,cap,group);
 cornice(local,lc,y0+H*.05,.9,0xcbc3ae,group,1.016);
 cornice(local,lc,y0+H*.21,.8,0xcbc3ae,group,1.012);
 cornice(local,lc,baseTop-1.2,1.4,0xd2cab5,group,1.02);
 // Eckpilaster am Sockel
 for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const cs=Math.cos(r.angle),sn=Math.sin(r.angle),u=a*r.w/2,v=b*r.d/2;const pil2=new THREE.Mesh(new THREE.BoxGeometry(2.2,baseTop-y0-H*.05,2.2),solid(0xdad2bd,.8));pil2.position.set(r.center[0]+u*cs-v*sn,(baseTop+y0+H*.05)/2,r.center[1]+u*sn+v*cs);pil2.rotation.y=-r.angle;pil2.castShadow=true;group.add(pil2)}
 // zwei Rücksprünge am Sockel, Gesims-Bänder
 const sw=Math.min(r.w,r.d)*.46;
 const mid=rectPoints(r,Math.min(r.w,r.d)*.72,Math.min(r.w,r.d)*.72);
 prism(mid,baseTop,baseTop+H*.07,wMat(),cap,group);
 // Schaft
 const shaft=rectPoints(r,sw,sw);
 prism(shaft,baseTop+H*.07,shaftTop,wMat(),cap,group);
 // Uhrschaft-Gesimse
 for(const f of [.55,.74]){const b=new THREE.Mesh(new THREE.BoxGeometry(sw+1.2,.7,sw+1.2),solid(0xc4bca6,.8));b.position.set(r.center[0],y0+H*f,r.center[1]);b.rotation.y=-r.angle;b.castShadow=true;group.add(b)}
 // Uhren: vier Zifferblätter
 const ct=clockFace(),cm=new THREE.MeshStandardMaterial({map:ct,roughness:.5});const cd=Math.min(sw*.62,H*.085);
 for(let k=0;k<4;k++){const a=r.angle+k*Math.PI/2,dx=Math.cos(a),dz=Math.sin(a);
  const m=new THREE.Mesh(new THREE.CircleGeometry(cd/2,40),cm);const off=sw/2+.06;
  m.position.set(r.center[0]+dx*off,y0+H*.645,r.center[1]+dz*off);m.rotation.y=-a+Math.PI/2;m.castShadow=false;group.add(m)}
 // Aussichtsgang: dunkler Kern, helle Pfeiler, vier Bögen je Seite
 const core=new THREE.Mesh(new THREE.BoxGeometry(sw*.86,arcTop-shaftTop,sw*.86),solid(0x3b3a36,.9));core.position.set(r.center[0],(shaftTop+arcTop)/2,r.center[1]);core.rotation.y=-r.angle;group.add(core);
 const pil=solid(0xd9d1bd,.8);
 for(let k=0;k<4;k++){const a=r.angle+k*Math.PI/2,dx=Math.cos(a),dz=Math.sin(a),px=-dz,pz=dx;
  for(let i=0;i<5;i++){const t=(i-2)*(sw*.88/4);const p=new THREE.Mesh(new THREE.BoxGeometry(.9,arcTop-shaftTop,.9),pil);p.position.set(r.center[0]+dx*sw*.47+px*t,(shaftTop+arcTop)/2,r.center[1]+dz*sw*.47+pz*t);p.castShadow=true;group.add(p)}}
 const slab=new THREE.Mesh(new THREE.BoxGeometry(sw+1.6,.9,sw+1.6),solid(0xd0c8b2,.8));slab.position.set(r.center[0],shaftTop,r.center[1]);slab.rotation.y=-r.angle;group.add(slab);
 const slab2=slab.clone();slab2.position.y=arcTop+.2;group.add(slab2);
 // Pyramide
 const pg=new THREE.ConeGeometry(sw*.5*Math.SQRT2*1.04,pyrTop-arcTop,4,1);pg.rotateY(Math.PI/4);
 const py=new THREE.Mesh(pg,roofMat);py.position.set(r.center[0],(arcTop+pyrTop)/2+.2,r.center[1]);py.rotation.y=-r.angle;py.castShadow=true;group.add(py);
 // Laterne, golden
 const gold=new THREE.MeshStandardMaterial({color:0xd7b45a,roughness:.35,metalness:.55,emissive:0x9a7425,emissiveIntensity:.35});
 const l1=new THREE.Mesh(new THREE.CylinderGeometry(sw*.07,sw*.09,H*.018,10),gold);l1.position.set(r.center[0],pyrTop+H*.009,r.center[1]);group.add(l1);
 const l2=new THREE.Mesh(new THREE.ConeGeometry(sw*.075,H*.03,10),gold);l2.position.set(r.center[0],pyrTop+H*.033,r.center[1]);group.add(l2);
 return {height:H};
}

function buildNorth(local,rawH,group){
 const H=rawH,y0=.4,c=[local.reduce((a,p)=>a+p[0],0)/local.length,local.reduce((a,p)=>a+p[1],0)/local.length];
 const mk=()=>mat(wallTexture({cellW:2.9,cellH:3.9,wall:'#d4ccb6',glass:['#58656b','#333e44'],frame:'#c3bba4',winW:.36,winH:.7,pier:'#e4dcc7',spandrel:'#bdb49d'}));
 const cap=solid(0xa59f8e,.9);
 // Art-déco-Abtreppung: Sockel, drei Rücksprünge nach oben
 const steps=[[0,.36,1],[.36,.58,.82],[.58,.78,.62],[.78,.93,.42]];
 const ground=mat(arcadeTexture(4.6,H*.05,'#c9c0aa'));
 let top=y0;for(const [a,b,s] of steps){const lo=a===0?y0+H*.05:y0+H*a;prism(scaleAbout(local,c,s),lo,y0+H*b,mk(),cap,group);top=y0+H*b;
  cornice(local,c,y0+H*b-.9,1.2,0xd3cbb5,group,s*1.012)}
 prism(scaleAbout(local,c,1.006),y0,y0+H*.05,ground,cap,group);
 cornice(local,c,y0+H*.05,.8,0xcbc3ae,group,1.014);
 // Terrassen mit Grün auf den Rücksprüngen
 const green=solid(0x56703b,.95);
 for(const [a,s,s2] of [[.36,1,.82],[.58,.82,.62],[.78,.62,.42]]){const ring=scaleAbout(local,c,(s+s2)/2);const sh=shapeFor(ring);const g=new THREE.ShapeGeometry(sh);g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,green);m.position.y=y0+H*a+.12;m.receiveShadow=true;group.add(m)}
 // oberer Abschluss: Terrasse und kleiner Aufbau
 const crown=new THREE.Mesh(new THREE.BoxGeometry(5,H*.035,5),solid(0xcdc5ae,.8));crown.position.set(c[0],top+H*.0175,c[1]);crown.castShadow=true;group.add(crown);
 return {height:H};
}

export async function apply(city){
 const {scene}=city,stats={built:[],skipped:[]};
 let data;try{const r=await fetch('/city/madison-footprints.geojson');data=await r.json()}catch(e){console.warn('Landmarks: Umrisse nicht lesbar',e);return stats}
 const root=new THREE.Group();root.name='Landmarks · Met Life Tower und North Building';scene.add(root);
 const make=(bin,builder,heightFactor)=>{
  const f=data.features.find(q=>String(q.properties.BIN)===bin);if(!f){stats.skipped.push(bin);return}
  const poly=f.geometry.type==='Polygon'?f.geometry.coordinates:f.geometry.coordinates[0];
  const ring=closeRing(poly[0].map(p=>geoPoint(p[0],p[1])));
  const x=ring.reduce((a,p)=>a+p[0],0)/ring.length,z=ring.reduce((a,p)=>a+p[1],0)/ring.length;
  const local=ring.map(p=>[p[0]-x,p[1]-z]);
  const raw=(Number(f.properties.HEIGHTROOF)||22)*.3048*METRIC,compressed=raw>45?45+Math.sqrt(raw-45)*4.3:raw;
  // Standard-Gebäude an gleicher Stelle ausblenden (gleiche Mittelpunktberechnung wie beim Aufbau der Stadt)
  let hidden=0;scene.traverse(o=>{if(o.isGroup&&o!==root&&o.parent!==root&&Math.abs(o.position.x-x)<.05&&Math.abs(o.position.z-z)<.05&&o.position.y===0){o.visible=false;hidden++}});
  const g=new THREE.Group();g.name='Landmark BIN '+bin;g.position.set(x,0,z);root.add(g);
  const H=Math.min(raw,compressed*heightFactor);
  builder(local,H,g);stats.built.push({bin,x:+x.toFixed(1),z:+z.toFixed(1),height:+H.toFixed(1),hiddenGroups:hidden});
 };
 make(TOWER_BIN,buildTower,1.5);make(NORTH_BIN,buildNorth,1.15);
 return {root,stats,setVisible(v){root.visible=v}};
}
