import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// Straßenmobiliar rund um den Madison Square Park: Laternen, Ampeln, Straßenschilder, Hydranten, Papierkörbe,
// Zeitungsboxen, Hotdog-Wagen, Bushaltestelle, Citi-Bike-Station, U-Bahn-Eingang. Alles in Stadtkoordinaten (1 m = 0,85).
// Positionen sind erzeugt, nicht vermessen: Ort aus OSM-Straßenachsen, Gehweg-Streifen = Straßenbreite/2 + 1,6.
// Eigenes Modul; wird aus park.js angestoßen (dynamischer Import), prototype.js bleibt unberührt.
const DATA_CENTER={lat:40.7408889,lon:-73.9878889},METRIC=.85,GRID=Math.PI*29/180,S=.85;
const gp=(lon,lat)=>{const e=(lon-DATA_CENTER.lon)*111320*Math.cos(DATA_CENTER.lat*Math.PI/180),n=(lat-DATA_CENTER.lat)*111320;return [METRIC*(e*Math.cos(GRID)-n*Math.sin(GRID)),METRIC*(-e*Math.sin(GRID)-n*Math.cos(GRID))]};
const distSeg=(p,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/l2));return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dz*t)};
const inside=(p,poly)=>{let v=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])v=!v}return v};
const shortName=n=>n.replace(/^East /,'E ').replace(/^West /,'W ').replace(/(\d+)(st|nd|rd|th) Street/,'$1 St').replace(/Madison Avenue/,'Madison Av').replace(/Fifth Avenue/,'5 Av').replace(/ Avenue/,' Av').replace(/ Street/,' St').split(' / ')[0];

export async function buildStreetFurniture(scene,{boundary=[],bx=-5.69,bz=3.99}={}){
 const [osm,fpj]=await Promise.all(['/city/madison-osm.json','/city/madison-footprints.geojson'].map(u=>fetch(u).then(r=>r.json())));
 const closeRing=p=>p.length>1&&Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<.001?p.slice(0,-1):p;
 // ── Daten: Straßen (gleiche Breiten wie prototype.js), Gebäudegrundrisse
 const roads=[];
 for(const w of osm.elements){const t=w.tags||{},hw=t.highway;if(!hw||!w.geometry||w.geometry.length<2)continue;
  if(['footway','path','pedestrian','steps','cycleway'].includes(hw))continue;
  if(!['primary','secondary','tertiary','residential','service','living_street','secondary_link','primary_link'].includes(hw))continue;
  const pts=w.geometry.map(p=>gp(p.lon,p.lat));if(!pts.some(p=>Math.abs(p[0])<250&&Math.abs(p[1])<250))continue;
  const width=t.name==='East 23rd Street'?18:t.name==='Madison Avenue'?14:hw==='primary'?9:hw==='secondary'?11:hw==='residential'?9:hw==='service'?4:6;
  roads.push({id:w.id,name:t.name||'',width,pts})}
 const segs=roads.flatMap(r=>r.pts.slice(1).map((b,i)=>({r,a:r.pts[i],b,len:Math.hypot(b[0]-r.pts[i][0],b[1]-r.pts[i][1])})));
 const prints=[];for(const f of fpj.features){const g=f.geometry;if(!g)continue;for(const poly of g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[]){const ring=closeRing(poly[0].map(p=>gp(p[0],p[1])));let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const p of ring){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])}prints.push({ring,x0,x1,z0,z1})}}
 const inBuilding=(x,z,m=.5)=>prints.some(q=>x>q.x0-m&&x<q.x1+m&&z>q.z0-m&&z<q.z1+m&&(inside([x,z],q.ring)||q.ring.some((a,i)=>distSeg([x,z],a,q.ring[(i+1)%q.ring.length])<m)));
 const edgeDist=p=>boundary.length?Math.min(...boundary.map((a,i)=>distSeg(p,a,boundary[(i+1)%boundary.length]))):99;
 const inPark=(x,z,m=1.3)=>boundary.length>2&&(inside([x,z],boundary)||edgeDist([x,z])<m);
 const base=(x,z)=>window.__cityPaving?.heightAt?.(x,z)??.4;
 // Bereits vorhandene Objekte von streetscape.js (Kreuzung Madison/23rd): freihalten
 const existing=[];for(const sx of [-1,1])for(const sz of [-1,1])existing.push([bx+sx*8.15,bz+sz*9.85]);
 for(const x of [-116,-89,-64,-39,18,42,66,100,124])for(const sz of [-1,1])existing.push([x,bz+sz*10.1]);
 for(const z of [-18,-42,-67,-93,-118])for(const sx of [-1,1])existing.push([bx+sx*8.2,z]);
 for(const [x,side] of [[-54,-1],[27,1],[-28,1],[57,-1],[-62,1],[-31,-1],[20,-1],[44,1]])existing.push([x,bz+side*9.8]);
 for(const [z,side] of [[-30,-1],[-55,1]])existing.push([bx+side*7.85,z]);
 // ── Baukasten: Geometrie je Material verschmolzen
 const buckets=new Map(),M=(c,r=.7,m=.15)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
 const metal=M(0x747e83,.64,.48),dark=M(0x252d31,.65,.25),yellow=M(0xc89135,.56,.14),steel=M(0xb9bec0,.45,.7),green=M(0x1d4a3a,.6,.3),black=M(0x1b1e1f,.7,.3);
 const blue=M(0x2a5ca8,.55,.2),red=M(0xc23b2c,.6,.2),umbY=M(0xf0c232,.7,0),umbB=M(0x2b58a6,.7,0),glass=M(0xbfd8d8,.15,.1),lampMat=M(0xffe6bf,.42,0);lampMat.emissive.set(0xffe6bf);lampMat.emissiveIntensity=.03;
 glass.transparent=true;glass.opacity=.28;glass.side=THREE.DoubleSide;
 const globeG=M(0x24b560,.4,0);globeG.emissive.set(0x24b560);globeG.emissiveIntensity=.5;
 const lenses={x:[0xc5251c,0xe4ad1b,0x11af65].map(c=>{const m=M(c,.42,0);m.emissive.set(c);m.emissiveIntensity=0;return m}),z:[0xc5251c,0xe4ad1b,0x11af65].map(c=>{const m=M(c,.42,0);m.emissive.set(c);m.emissiveIntensity=0;return m})};
 const boxG=new THREE.BoxGeometry(1,1,1),cylG=new THREE.CylinderGeometry(1,1,1,10),coneG=new THREE.CylinderGeometry(0,1,1,10),sphG=new THREE.SphereGeometry(1,10,8),faceG=new THREE.CircleGeometry(.107*S,12),ringG=new THREE.TorusGeometry(1,.1,6,16);
 const Yv=new THREE.Vector3(0,1,0);
 const part=(geo,mat,x,y,z,sx,sy,sz,q=null)=>{const o=new THREE.Object3D();o.position.set(x,y,z);o.scale.set(sx,sy,sz);if(q)o.quaternion.copy(q);o.updateMatrix();let a=buckets.get(mat);if(!a)buckets.set(mat,a=[]);a.push(geo.clone().applyMatrix4(o.matrix))};
 const box=(mat,x,y,z,w,h,d,ang=0)=>part(boxG,mat,x,y,z,w,h,d,new THREE.Quaternion().setFromAxisAngle(Yv,ang));
 const tube=(mat,a,b,r1,r2=r1)=>{const p=new THREE.Vector3(...a),q=new THREE.Vector3(...b),v=q.clone().sub(p),mid=p.clone().add(q).multiplyScalar(.5);const ge=r1===r2?cylG:new THREE.CylinderGeometry(r2/r1,1,1,10);part(ge,mat,mid.x,mid.y,mid.z,r1,v.length(),r1,new THREE.Quaternion().setFromUnitVectors(Yv,v.normalize()));if(ge!==cylG)ge.dispose()};
 const arc=(mat,pts,r)=>{const curve=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));const g=new THREE.TubeGeometry(curve,Math.max(6,pts.length*3),r,6,false);part(g,mat,0,0,0,1,1,1);g.dispose()};
 const signs=[],g=new THREE.Group();g.name='Straßenmobiliar Madison Square';scene.add(g);
 const texCache=new Map();
 const plaque=(text,color,fg)=>{const k=text+color+fg;if(texCache.has(k))return texCache.get(k);const c=document.createElement('canvas');c.width=512;c.height=112;const x=c.getContext('2d');x.fillStyle=color;x.fillRect(0,0,512,112);x.strokeStyle=fg;x.lineWidth=5;x.strokeRect(4,4,504,104);x.fillStyle=fg;x.font='bold 58px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(text,256,58,480);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshStandardMaterial({map:t,roughness:.7,side:THREE.DoubleSide});texCache.set(k,m);return m};
 const planeG=new THREE.PlaneGeometry(1,1);const sign=(text,x,y,z,ang,w=1.7*S,h=.37*S,color='#1f6b52',fg='#ffffff')=>{part(planeG,plaque(text,color,fg),x,y,z,w,h,1,new THREE.Quaternion().setFromAxisAngle(Yv,ang));signs.push(1)};
 // ── Einzelobjekte
 const placed=[];const counts={lamps:0,signals:0,hydrants:0,baskets:0,newsboxes:0,carts:0,signs:0,mailboxes:0,shelters:0,bikes:0,subway:0,meters:0};
 function lamp(x,z,nx,nz){const y=base(x,z);tube(metal,[x,y,z],[x,y+.3*S,z],.2*S,.15*S);tube(metal,[x,y+.3*S,z],[x,y+7.25*S,z],.104*S,.063*S);
  arc(metal,[[x,y+6.9*S,z],[x+nx*.5*S,y+8.05*S,z+nz*.5*S],[x+nx*1.7*S,y+8.76*S,z+nz*1.7*S],[x+nx*2.9*S,y+8.78*S,z+nz*2.9*S]],.046*S);
  const xx=x+nx*3.05*S,zz=z+nz*3.05*S,a=Math.atan2(nx,nz);box(metal,xx,y+8.72*S,zz,.29*S,.15*S,.67*S,a);box(lampMat,xx,y+8.64*S,zz,.24*S,.045*S,.52*S,a);counts.lamps++}
 function hydrant(x,z){const y=base(x,z);tube(dark,[x,y,z],[x,y+.61*S,z],.135*S,.12*S);tube(red,[x,y+.4*S,z],[x,y+.72*S,z],.15*S,.10*S);for(const d of [-1,1])tube(red,[x,y+.32*S,z],[x+d*.25*S,y+.32*S,z],.075*S);counts.hydrants++}
 function basket(x,z){const y=base(x,z),r=.265*S,h=.88*S;tube(dark,[x,y,z],[x,y+h,z],r*.8,r*.9);part(ringG,dark,x,y+h,z,r,r,r,new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),Math.PI/2));counts.baskets++}
 function newsbox(x,z,ang){const y=base(x,z);for(const [i,m] of [[0,blue],[1,red],[2,green]].slice(0,2+Math.floor((x*7+z*3)%2))){const ox=Math.cos(ang)*(i-1)*.62*S,oz=-Math.sin(ang)*(i-1)*.62*S;box(m,x+ox,y+.5*S,z+oz,.5*S,.95*S,.5*S,ang);box(glass,x+ox,y+.78*S,z+oz,.4*S,.35*S,.52*S,ang)}counts.newsboxes++}
 function mailbox(x,z,ang){const y=base(x,z);box(blue,x,y+.6*S,z,.5*S,1.1*S,.55*S,ang);box(blue,x,y+1.2*S,z,.5*S,.2*S,.6*S,ang);counts.mailboxes++}
 function cart(x,z,ang,variant){ // Hotdog-/Imbisswagen mit Schirm
  const y=base(x,z),c=Math.cos(ang),s=Math.sin(ang),L=(lx,lz)=>[x+lx*c+lz*s,z-lx*s+lz*c],um=variant%2?umbB:umbY;
  box(steel,x,y+.55*S,z,1.7*S,.7*S,.8*S,ang);box(dark,x,y+.92*S,z,1.74*S,.08*S,.84*S,ang);{const [qx,qz]=L(-.4,0);box(steel,qx,y+.97*S,qz,.7*S,.1*S,.55*S,ang)}
  for(const sx of [-.7,.7]){const [wx,wz]=L(sx,.43);part(cylG,black,wx,y+.18*S,wz,.18*S,.06*S,.18*S,new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),Math.PI/2).premultiply(new THREE.Quaternion().setFromAxisAngle(Yv,ang)))}
  const [px,pz]=L(.35,0);tube(metal,[px,y+.9*S,pz],[px,y+2.45*S,pz],.03*S);part(coneG,um,px,y+2.62*S,pz,1.2*S,.42*S,1.2*S);part(coneG,variant%2?umbY:umbB,px,y+2.64*S,pz,.5*S,.5*S,.5*S);
  const [ax,az]=L(-.95,0);tube(metal,[ax,y+.7*S,az],[ax+c*-.4*S,y+.4*S,az-s*-.4*S],.04*S);counts.carts++}
 function bikeDock(x,z,ang,n=8){const y=base(x,z),c=Math.cos(ang),s=Math.sin(ang);box(steel,x,y+.04,z,n*.7*S,.08,.5*S,ang);
  for(let i=0;i<n;i++){const o=(i-(n-1)/2)*.7*S,px=x+o*c,pz=z-o*s;box(blue,px,y+.55*S,pz,.14*S,.9*S,.2*S,ang);
   if(i%3!==2){const q=new THREE.Quaternion().setFromAxisAngle(Yv,ang+Math.PI/2);for(const d of [-.55,.55])part(ringG,black,px+Math.sin(ang)*0,y+.34*S,pz,.34*S,.34*S,.34*S,q.clone());box(blue,px,y+.62*S,pz,.05*S,.05*S,1.1*S,ang+Math.PI/2);box(black,px,y+.9*S,pz,.2*S,.05*S,.28*S,ang+Math.PI/2)}}
  counts.bikes++}
 function shelter(x,z,ang){const y=base(x,z),c=Math.cos(ang),s=Math.sin(ang);const L=(lx,lz)=>[x+lx*c+lz*s,z-lx*s+lz*c];
  box(metal,x,y+2.5*S,z,3.6*S,.1*S,1.5*S,ang);for(const sx of [-1.7,1.7])for(const sz of [-.7,.7]){const [px,pz]=L(sx,sz);tube(metal,[px,y,pz],[px,y+2.5*S,pz],.05*S)}
  const [bx2,bz2]=L(0,-.72);box(glass,bx2,y+1.25*S,bz2,3.4*S,2.3*S,.03*S,ang);for(const sx of [-1.7,1.7]){const [px,pz]=L(sx,0);box(glass,px,y+1.25*S,pz,.03*S,2.3*S,1.4*S,ang)}
  const [sx2,sz2]=L(0,-.3);box(dark,sx2,y+.5*S,sz2,2.2*S,.06*S,.4*S,ang);counts.shelters++}
 function subway(x,z,ang){const y=base(x,z),c=Math.cos(ang),s=Math.sin(ang),L=(lx,lz)=>[x+lx*c+lz*s,z-lx*s+lz*c];
  box(black,x,y+.02,z,2.0*S,.04,3.6*S,ang);for(const sx of [-1.1,1.1]){const [px,pz]=L(sx,0);box(green,px,y+.55*S,pz,.09*S,1.1*S,3.6*S,ang);const [gx,gz]=L(sx,-1.8);tube(green,[gx,y,gz],[gx,y+2.4*S,gz],.06*S);part(sphG,globeG,gx,y+2.6*S,gz,.26*S,.26*S,.26*S)}counts.subway++}
 function head(x,y,z,fx,fz,axis){const a=Math.atan2(fx,fz),q=new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2,a,0,'YXZ')),vis=new THREE.CylinderGeometry(.132*S,.132*S,.24*S,12,1,true);
  box(yellow,x,y,z,.30*S,.97*S,.24*S,a);for(let i=0;i<3;i++){const h=y+(.32-i*.32)*S;part(vis,yellow,x+fx*.17*S,h,z+fz*.17*S,1,1,1,q);part(faceG,lenses[axis][i],x+fx*.13*S,h,z+fz*.13*S,1,1,1,new THREE.Quaternion().setFromAxisAngle(Yv,a))}vis.dispose()}
 // ── Straßenfolge: Position entlang der Achse, seitlich versetzt
 const clearOf=(x,z,own,m=1)=>{if(inBuilding(x,z,.4)||inPark(x,z,1.4))return false;
  for(const q of segs){if(q.r===own)continue;if(distSeg([x,z],q.a,q.b)<q.r.width/2+2.6)return false}
  for(const e of existing)if(Math.hypot(x-e[0],z-e[1])<2.5)return false;
  return !placed.some(p=>Math.hypot(x-p[0],z-p[1])<m)};
 const near=(x,z)=>Math.hypot(x+70,z+100)<200;
 const pick=(arr,i)=>arr[i%arr.length];
 for(const r of roads){if(r.width<9)continue;
  for(const side of [-1,1]){
   let cum=0;const next={lamp:side>0?14:0,basket:22+side*8,hydrant:55+side*20,sign:30+side*12,news:70+side*35,meter:0};
   r.pts.slice(1).forEach((b,i)=>{const a=r.pts[i],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<.1)return;const ux=dx/len,uz=dz/len,nx=-uz*side,nz=ux*side,off=r.width/2+.85;
    const at=t=>[a[0]+ux*t+nx*off,a[1]+uz*t+nz*off];
    const place=(key,gap,fn,m=1.6)=>{while(next[key]<cum+len){const t=next[key]-cum;next[key]+=gap;const [x,z]=at(t);if(!near(x,z)||!clearOf(x,z,r,m))continue;fn(x,z,t);placed.push([x,z])}};
    place('lamp',32,(x,z)=>lamp(x,z,-nx,-nz),3);
    place('basket',46,(x,z)=>basket(x,z),2);
    place('hydrant',92,(x,z)=>hydrant(x,z),2);
    place('news',96,(x,z)=>newsbox(x,z,Math.atan2(nx,nz)),2.5);
    place('sign',38,(x,z,t)=>{const y=base(x,z),k=Math.floor(t+x)%3;tube(metal,[x,y,z],[x,y+3.1*S,z],.04*S);const ang=Math.atan2(ux,uz);
     if(k===0){box(green,x,y+2.8*S,z,.55*S,.65*S,.03*S,ang+Math.PI/2*0);sign('NO PARKING',x,y+2.8*S,z,ang,.9*S,.3*S,'#ffffff','#b2281f')}
     else if(k===1)sign('BUS STOP',x,y+2.8*S,z,ang,.9*S,.34*S,'#1c4f8f','#ffffff');
     else sign('NO STANDING',x,y+2.8*S,z,ang,1.1*S,.3*S,'#ffffff','#1f6b52');counts.signs++},1.8);
    cum+=len})}}
 // ── Kreuzungen: Ampeln mit Straßenschildern (die Kreuzung Madison/23rd bringt streetscape.js selbst mit)
 const inter=[];
 for(let i=0;i<segs.length;i++)for(let j=i+1;j<segs.length;j++){const p=segs[i],q=segs[j];if(p.r===q.r||p.r.width<9||q.r.width<9)continue;
  const d1=[p.b[0]-p.a[0],p.b[1]-p.a[1]],d2=[q.b[0]-q.a[0],q.b[1]-q.a[1]],den=d1[0]*d2[1]-d1[1]*d2[0];if(Math.abs(den)<1e-6)continue;
  const t=((q.a[0]-p.a[0])*d2[1]-(q.a[1]-p.a[1])*d2[0])/den,u=((q.a[0]-p.a[0])*d1[1]-(q.a[1]-p.a[1])*d1[0])/den;if(t<-.02||t>1.02||u<-.02||u>1.02)continue;
  const c=[p.a[0]+d1[0]*t,p.a[1]+d1[1]*t];if(!near(...c)||Math.hypot(c[0]-bx,c[1]-bz)<14||inter.some(k=>Math.hypot(k.c[0]-c[0],k.c[1]-c[1])<14))continue;
  inter.push({c,A:{u:[d1[0]/p.len,d1[1]/p.len],w:p.r.width,name:p.r.name},B:{u:[d2[0]/q.len,d2[1]/q.len],w:q.r.width,name:q.r.name}})}
 const axisOf=u=>Math.abs(u[0])>Math.abs(u[1])?'x':'z';
 for(const k of inter){for(const s of [1,-1]){
  const [ax,az]=[k.A.u[0]*s,k.A.u[1]*s],[Bx,Bz]=[k.B.u[0]*s,k.B.u[1]*s];
  const px=k.c[0]+ax*(k.B.w/2+1.1)+Bx*(k.A.w/2+1.1),pz=k.c[1]+az*(k.B.w/2+1.1)+Bz*(k.A.w/2+1.1);
  if(inBuilding(px,pz,.4)||inPark(px,pz,1.2)||existing.some(e=>Math.hypot(px-e[0],pz-e[1])<2.5))continue;
  const y=base(px,pz);tube(metal,[px,y,pz],[px,y+5.9*S,pz],.095*S,.07*S);
  for(const [R,O,nameSide] of [[k.A,k.B,0],[k.B,k.A,1]]){ // Ampel für Straße R; Ausleger über die Fahrbahn von R
   const rs=R===k.A?s:s,dirx=R.u[0]*rs,dirz=R.u[1]*rs,ox=O.u[0]*rs,oz=O.u[1]*rs;
   const mx=px-ox*Math.min(R.w*.42,6.5),mz=pz-oz*Math.min(R.w*.42,6.5);
   arc(metal,[[px,y+5.5*S,pz],[px-ox*1.2,y+6.1*S,pz-oz*1.2],[mx,y+6.3*S,mz]],.055*S);
   head(mx,y+5.2*S,mz,-dirx,-dirz,axisOf(R.u));
   if(R.name)sign(shortName(R.name),px-ox*.35,y+(5.85-nameSide*.45)*S,pz-oz*.35,Math.atan2(dirx,dirz)+Math.PI/2*(nameSide?1:1),1.5*S,.33*S)}
  counts.signals++;placed.push([px,pz])}}
 // ── Hotdog-Wagen, Bikes, Bushaltestelle, U-Bahn: an den Parkecken auf dem Gehweg gegenüber vom Zaun
 const curbPoint=(x,z,extra=1.4)=>{let best=null;for(const q of segs){if(q.r.width<9)continue;const d=distSeg([x,z],q.a,q.b);if(!best||d<best.d)best={d,q}}if(!best)return null;const {q}=best,dx=q.b[0]-q.a[0],dz=q.b[1]-q.a[1],t=Math.max(0,Math.min(1,((x-q.a[0])*dx+(z-q.a[1])*dz)/(q.len*q.len))),cx=q.a[0]+dx*t,cz=q.a[1]+dz*t,l=Math.hypot(x-cx,z-cz)||1,off=q.r.width/2+extra;return {x:cx+(x-cx)/l*off,z:cz+(z-cz)/l*off,ang:Math.atan2(dx,dz),q}};
 const tryPlace=(x,z,fn,m=2.2,extra=1.4)=>{for(let k=0;k<30;k++){const jx=(k%5-2)*2.2,jz=(Math.floor(k/5)-3)*2.2,c=curbPoint(x+jx,z+jz,extra);if(!c)continue;if(!clearOf(c.x,c.z,c.q.r,m))continue;fn(c);placed.push([c.x,c.z]);return true}return false};
 // Parkecken (Stadtkoordinaten aus dem Parkumriss): SO, SW, NO, NW
 const corners=[[-12,-8],[-97,-8],[-12,-193],[-128,-194]],oppo=(c,sx,sz)=>[c[0]+sx,c[1]+sz];
 // Hotdog-Wagen an der Straßenseite gegenüber der Parkecke (dort ist Gehweg frei) und an Ecken mit Verkehr
 const cartSpots=[[2,-14],[2,-36],[-14,10],[-99,12],[-112,-62],[-8,-186],[-132,-185],[-120,-70]];
 cartSpots.forEach(([x,z],i)=>tryPlace(x,z,c=>cart(c.x,c.z,c.ang+(i%2?0:Math.PI),i),3.5,.9));
 tryPlace(5,-60,c=>bikeDock(c.x,c.z,c.ang,9),6,1.2);
 tryPlace(60,10,c=>bikeDock(c.x,c.z,c.ang,7),6,1.2);
 tryPlace(-30,11,c=>shelter(c.x,c.z,c.ang+Math.PI),6,1.2);
 tryPlace(25,-12,c=>shelter(c.x,c.z,c.ang),6,1.2);
 tryPlace(-92,12,c=>subway(c.x,c.z,c.ang),5,2.3);
 tryPlace(-14,-22,c=>mailbox(c.x,c.z,c.ang),2,1.1);
 tryPlace(4,3,c=>mailbox(c.x,c.z,c.ang),2,1.1);
 // ── in die Szene
 for(const [mat,geos] of buckets){const arr=geos.map(a=>a.index?a.toNonIndexed():a);const geo=mergeGeometries(arr,false);if(!geo)continue;const o=new THREE.Mesh(geo,mat);o.castShadow=mat!==lampMat;o.receiveShadow=true;o.userData.streetFurniture=true;g.add(o);for(const q of arr)q.dispose();for(const q of geos)if(!arr.includes(q))q.dispose()}
 // Takt und Nacht: an den vorhandenen Ampelzyklus anhängen (streetscape.js bleibt unverändert)
 const cs=window.__cityStreets;
 if(cs?.update){const prev=cs.update.bind(cs);cs.update=(t,night)=>{prev(t,night);const p=cs.phase?cs.phase(t):'xGreen';
  for(const axis of ['x','z']){const st=p===axis+'Green'?2:p===axis+'Amber'?1:0;lenses[axis].forEach((m,i)=>{m.emissiveIntensity=i===st?1.8:0;m.color.setHex(i===st?[0xc5251c,0xe4ad1b,0x11af65][i]:[0x291913,0x2d2717,0x10251c][i])})}
  lampMat.emissiveIntensity=night*2.5+.03}}
 const out={counts,intersections:inter.length,signs:signs.length,meshes:g.children.length,triangles:g.children.reduce((s,o)=>s+(o.geometry?.index?o.geometry.index.count:(o.geometry?.attributes.position.count||0))/3,0)};
 window.__cityStreetFurniture=out;return out;
}
