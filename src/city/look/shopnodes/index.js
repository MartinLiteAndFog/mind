// Läden und Etagen als Orte für Mind-Nodes. Rein zusätzlich: liest Szene und /api/state, schreibt nichts an Mind zurück,
// ändert keine Stadtdatei.
//  · Überfahren: Ladenfront oder Etage wird umrandet, Hinweis am Mauszeiger.
//  · Klick: Detailkarte; von dort heranzoomen (leicht schräg von vorn, alles davor wird weggeschnitten), in Mind öffnen,
//    einen Node einziehen lassen oder den Ort räumen.
//  · Jeder Laden hat von sich aus einen echten Node (symbolische Zuordnung); Etagen sind leer, bis ein Node einzieht.
//    Die Belegung liegt im Browser (localStorage), nicht in Mind.
import {surveyShopfronts} from '../shopfronts/survey.js';
import {collectFaces} from '../facades/collect.js';
import {applyHud} from '../hud/index.js';
import {Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial,Group} from 'three';
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const KEY='mind-city-places-v3',Y0=.4,Y1=4.3,NEAR=42,GOLD='#e9c46a';
const $=id=>document.getElementById(id);
const el=(tag,css,text)=>{const e=document.createElement(tag);if(css)e.style.cssText=css;if(text!=null)e.textContent=text;return e};

export async function start(city){
 try{applyHud()}catch(e){console.warn('hud',e)}
 const V3=city.scene.position.constructor,up=new V3(0,1,0);
 // ---- Orte ----
 const shops=surveyShopfronts(city.scene).shops.map(s=>({kind:'shop',key:`${s.building}|${Math.round((s.x0+s.x1)*.5)}`,label:s.name||'Shop',named:!!s.name,
  o:new V3(s.x0,Y0,s.front),t:new V3(1,0,0),n:new V3(0,0,-1),w:s.x1-s.x0,h:Y1-Y0,point:new V3((s.x0+s.x1)*.5,3.05,s.front-.05)}));
 const faces=collectFaces(city.scene).map(f=>{const i0=Math.min(...f.covered),i1=Math.max(...f.covered);
  return {mesh:f.mesh,o:f.origin.clone().addScaledVector(f.t,i0*f.cellW),t:f.t,n:f.normal,w:(i1-i0+1)*f.cellW,floorH:f.floorH,floors:f.floors,
   base:`f${Math.round(f.origin.x*2)}_${Math.round(f.origin.z*2)}_${Math.round(f.normal.x*9)}_${Math.round(f.normal.z*9)}`}});
 const floorCache=new Map();
 const floorOf=(f,j)=>{const key=f.base+':L'+j;let p=floorCache.get(key);
  if(!p){p={kind:'floor',key,label:j===0?'Ground floor':'Floor '+j,o:f.o.clone().addScaledVector(up,j*f.floorH),t:f.t,n:f.n,w:f.w,h:f.floorH,face:f};floorCache.set(key,p)}return p};
 // ---- Ausmodellierte Häuser (One Madison, Flatiron, die Häuser an der 23rd St …): Etagen aus der Geometrie lesen ----
 // Geschosshöhe = der Abstand, in dem sich waagerechte Kanten am häufigsten wiederholen; je Etage der Umriss der Bauteile
 // in dieser Höhe (folgt Rücksprüngen). Die Häuser verdecken außerdem alles, was hinter ihnen liegt.
 const heroes=[];
 {
  let district=null;city.scene.traverse(o=>{if(o.name==='Madison detailed district')district=o});
  const skip=/^(Mesh|Manhattan model tile|Madison Square Park|Core district rooftop|NYC signals|23rd Street · Blender)/,v=[new V3(),new V3(),new V3()];
  for(const root of district?district.children:[]){
   if(skip.test(root.name||'Group'))continue;
   const meshes=[];root.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh&&!m.isSkinnedMesh&&!m.userData.contextMassing&&m.geometry?.attributes?.position)meshes.push(m)});
   if(!meshes.length||(root.name==='Group'||!root.name)&&meshes.length<5)continue;
   let y0=1e9,y1=-1e9;const tris=[];
   for(const m of meshes){const g=m.geometry,P=g.attributes.position,ix=g.index,n=ix?ix.count:P.count;if(n>900000)continue;
    for(let i=0;i+2<n;i+=3){let a0=1e9,a1=-1e9,x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
     for(let k=0;k<3;k++){const w=v[k].fromBufferAttribute(P,ix?ix.getX(i+k):i+k).applyMatrix4(m.matrixWorld);a0=Math.min(a0,w.y);a1=Math.max(a1,w.y);x0=Math.min(x0,w.x);x1=Math.max(x1,w.x);z0=Math.min(z0,w.z);z1=Math.max(z1,w.z)}
     tris.push(a0,a1,x0,x1,z0,z1);y0=Math.min(y0,a0);y1=Math.max(y1,a1)}}
   if(y1-y0<7||!tris.length)continue;
   // Geschosshöhe: Häufung waagerechter Kanten (Dreiecke fast ohne Höhe) im Raster von 5 cm
   const bins=new Float32Array(Math.ceil((y1-y0)/.05)+2);
   for(let i=0;i<tris.length;i+=6)if(tris[i+1]-tris[i]<.02)bins[Math.round((tris[i]-y0)/.05)]+=1;
   let storey=2.9,bestS=0;
   for(let lag=44;lag<=92;lag++){let sum=0;for(let i=0;i+lag<bins.length;i++)sum+=Math.min(bins[i],bins[i+lag]);sum/=Math.sqrt(bins.length-lag);if(sum>bestS){bestS=sum;storey=lag*.05}}
   let phase=0,bestP=-1;const lagN=Math.round(storey/.05);
   for(let ph=0;ph<lagN;ph++){let sum=0;for(let i=ph;i<bins.length;i+=lagN)sum+=bins[i];if(sum>bestP){bestP=sum;phase=ph}}
   let first=y0+phase*.05;while(first<Y0+2.6)first+=storey;while(first-storey>=Y0+2.6)first-=storey;
   const edges=[Math.max(y0,Y0)];for(let y=first;y<y1-storey*.5;y+=storey)edges.push(y);edges.push(y1);
   const bands=[];
   for(let j=0;j+1<edges.length;j++){const b0=edges[j],b1=edges[j+1],lo=b0+(b1-b0)*.15,hi=b1-(b1-b0)*.15;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
    for(let i=0;i<tris.length;i+=6){if(tris[i+1]<lo||tris[i]>hi)continue;x0=Math.min(x0,tris[i+2]);x1=Math.max(x1,tris[i+3]);z0=Math.min(z0,tris[i+4]);z1=Math.max(z1,tris[i+5])}
    if(x1-x0>1&&z1-z0>1)bands.push({j,y0:b0,y1:b1,x0,x1,z0,z1,sides:{}})}
   if(bands.length<2)continue;
   const own=root.name&&root.name!=='Group'?root.name:(root.children.find(c=>c.name)?.name||'Tower'),name=own.split(' · ')[0];
   heroes.push({root,name,id:'h'+Math.round((bands[0].x0+bands[0].x1))+'_'+Math.round(bands[0].z0+bands[0].z1),bands,storey,
    x0:Math.min(...bands.map(b=>b.x0)),x1:Math.max(...bands.map(b=>b.x1)),z0:Math.min(...bands.map(b=>b.z0)),z1:Math.max(...bands.map(b=>b.z1)),y0:bands[0].y0,y1});
  }
 }
 const SIDES={xmin:b=>({o:new V3(b.x0,b.y0,b.z0),t:new V3(0,0,1),n:new V3(-1,0,0),w:b.z1-b.z0}),xmax:b=>({o:new V3(b.x1,b.y0,b.z0),t:new V3(0,0,1),n:new V3(1,0,0),w:b.z1-b.z0}),
  zmin:b=>({o:new V3(b.x0,b.y0,b.z0),t:new V3(1,0,0),n:new V3(0,0,-1),w:b.x1-b.x0}),zmax:b=>({o:new V3(b.x0,b.y0,b.z1),t:new V3(1,0,0),n:new V3(0,0,1),w:b.x1-b.x0})};
 const heroPlace=(h,b,side)=>b.sides[side]||(b.sides[side]={kind:'floor',key:h.id+':L'+b.j,hero:h,j:b.j,get label(){return houseTitle(h)+' · '+(b.j===0?'Ground floor':'Floor '+b.j)},h:b.y1-b.y0,...SIDES[side](b)});
 for(const h of heroes)h.place={kind:'house',key:'house:'+h.id,hero:h,get label(){return h.name},h:h.y1-h.y0,...SIDES.zmin({x0:h.x0,x1:h.x1,y0:h.y0,z0:h.z0,z1:h.z1}),
  roof:new V3((h.x0+h.x1)*.5,h.y1+2,(h.z0+h.z1)*.5)};
 // Strahl gegen Quader: Eintrittsweite und getroffene Seite (null = kein Treffer)
 function slab(A,D,x0,x1,y0,y1,z0,z1){let t0=-Infinity,t1=Infinity,side='';
  for(const [o,d,lo,hi,sLo,sHi] of [[A.x,D.x,x0,x1,'xmin','xmax'],[A.y,D.y,y0,y1,'ymin','ymax'],[A.z,D.z,z0,z1,'zmin','zmax']]){
   if(Math.abs(d)<1e-9){if(o<lo||o>hi)return null;continue}
   let ta=(lo-o)/d,tb=(hi-o)/d,s=sLo;if(ta>tb){const k=ta;ta=tb;tb=k;s=sHi}
   if(ta>t0){t0=ta;side=s}if(tb<t1)t1=tb;if(t0>t1)return null}
  return t0>0?{t:t0,side}:null}

 // ---- Belegung ----
 let nodeById=new Map(),topics=[],store={};
 try{store=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch{}};
 // Häuser tragen die Hauptäste von Mind (Quant, Art, Network …); die Etagen darüber füllen sich von selbst mit den
 // Unterknoten des Asts. Was der Nutzer selbst belegt oder räumt, steht in store und geht vor.
 let houseNode=new Map(),kidsOf=new Map(),placed=new Set(),houseFloor=new Map();
 const fallback=p=>{if(p.kind==='house')return houseNode.get(p.hero.id)||null;if(p.hero&&p.j>=1)return houseFloor.get(p.key)||null;return null};
 const nodeOf=p=>p.key in store?nodeById.get(store[p.key])||null:nodeById.get(fallback(p))||null;
 const houseTitle=h=>nodeById.get(houseNode.get(h.id))?.title||h.name;
 async function load(){
  const r=await fetch('/api/state',{cache:'no-store'});if(!r.ok)throw Error('Mind '+r.status);
  const state=await r.json(),nodes=(state.nodes||[]).filter(n=>n&&n.id&&typeof n.title==='string');
  nodeById=new Map(nodes.map(n=>[n.id,n]));
  const parents=new Map((state.edges||[]).filter(e=>e.primary).map(e=>[e.to,e.from]));
  const depth=id=>{let d=0,seen=new Set();while(parents.has(id)&&!seen.has(id)){seen.add(id);id=parents.get(id);d++}return d};
  const taken=new Set(['owner','quant',...((window.__citySpaces?.rooms||[]).map(r=>r.assignment?.nodeId).filter(Boolean))]);
  topics=nodes.filter(n=>n.type!=='Person'&&!taken.has(n.id));
  const kids=new Map();for(const [to,from] of parents)if(nodeById.get(to)?.type!=='Person'){if(!kids.has(from))kids.set(from,[]);kids.get(from).push(to)}
  const size=id=>1+(kids.get(id)||[]).reduce((n,c)=>n+size(c),0);
  for(const list of kids.values())list.sort((x,y)=>size(y)-size(x)||(x<y?-1:1));
  kidsOf=kids;
  // Hauptäste auf Häuser: Quant sitzt im One Madison, die übrigen nach Größe auf die höchsten Häuser
  const tops=(kids.get('owner')||[]).slice(),hs=heroes.slice().sort((x,y)=>y.bands.length-x.bands.length);houseNode=new Map();
  const om=heroes.find(h=>h.name==='One Madison');if(om&&nodeById.has('quant')){houseNode.set(om.id,'quant')}
  for(const id of tops){if(id==='quant'&&om)continue;const h=hs.find(h=>!houseNode.has(h.id));if(h)houseNode.set(h.id,id)}
  const main=new Set(tops);
  // Läden ohne Node bekommen einen: Hauptäste zuerst, dann Bots, fest gemischt. Ein bewusst geräumter Laden ('') bleibt leer.
  for(const k of Object.keys(store))if(store[k]&&!nodeById.has(store[k]))delete store[k]; // Node gibt es nicht mehr: Ort wird frei
  const used=new Set(Object.values(store).filter(Boolean));
  const pool=topics.map(n=>({n,d:depth(n.id)})).filter(x=>x.d>1&&!main.has(x.n.id)).sort((a,b)=>a.d-b.d||(b.n.isBot?1:0)-(a.n.isBot?1:0)||hash(a.n.id)-hash(b.n.id)).map(x=>x.n);
  for(const s of shops){if(s.key in store&&(store[s.key]===''||nodeById.has(store[s.key])))continue;const n=pool.find(n=>!used.has(n.id));if(n){store[s.key]=n.id;used.add(n.id)}}
  // Etagen aller ausmodellierten Häuser füllen: etwa 60 % der Geschosse tragen einen Node (fest nach Hash, stabil zwischen Aufrufen),
  // der Rest bleibt leer. Zuerst die Unterknoten des Hausasts, dann übrige Nodes; jeder Node nur einmal.
  houseFloor=new Map();{
   const taken2=new Set(Object.values(store).filter(Boolean)),topicIds=new Set(topics.map(n=>n.id));
   const desc=id=>{const out=[],seen=new Set([id]),st=[...(kidsOf.get(id)||[])].reverse();while(st.length){const c=st.pop();if(seen.has(c))continue;seen.add(c);out.push(c);for(const k of [...(kidsOf.get(c)||[])].reverse())st.push(k)}return out};
   // Jeder Ast wohnt nur in seinem eigenen Haus (Quant-Bots im Quant-Haus, Art im Art-Haus …); Kontakte (Personen) bekommen keine Etage.
   for(const h of heroes){const root=houseNode.get(h.id);if(!root)continue;
    const mine=desc(root).filter(id=>topicIds.has(id)&&!taken2.has(id));let i=0;
    for(const bd of h.bands){if(bd.j<1||i>=mine.length)continue;if(hash(h.id+':'+bd.j)%100>=70)continue;
     const id=mine[i++];taken2.add(id);houseFloor.set(h.id+':L'+bd.j,id)}}
  }
  placed=new Set([...Object.values(store).filter(Boolean),...houseFloor.values()]);save();refreshChips();
 }
 function assign(p,id){if(id&&!nodeById.has(id))return false;for(const k of Object.keys(store))if(id&&store[k]===id)store[k]=shops.some(s=>s.key===k)?'':undefined;
  store[p.key]=id||(p.kind==='shop'||fallback(p)?'':undefined);for(const k of Object.keys(store))if(store[k]===undefined)delete store[k];placed=new Set(Object.values(store).filter(Boolean));save();refreshChips()}

 // ---- Kamera, Strahl, Treffer ----
 const main=city.camera,canvas=city.renderer.domElement;
 const camera=()=>window.__cityNick?.active&&window.__cityNick.camera?window.__cityNick.camera:main;
 const blocked=()=>document.body.classList.contains('space-visit')||!!window.__quantOffice?.active;
 const shown=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
 const a=new V3(),b=new V3(),q=new V3();
 function pick(cx,cy){
  if(blocked())return null;
  const r=canvas.getBoundingClientRect(),x=(cx-r.left)/r.width*2-1,y=-((cy-r.top)/r.height*2-1),cam=camera();
  cam.updateMatrixWorld();a.set(x,y,-1).unproject(cam);b.set(x,y,1).unproject(cam).sub(a);
  let best=null,bt=Infinity;
  const hit=(p,H)=>{const den=b.dot(p.n);if(den>-1e-7)return -1;const tt=q.copy(p.o).sub(a).dot(p.n)/den;if(tt<=0||tt>=bt)return -1;
   q.copy(a).addScaledVector(b,tt);const v=q.y-p.o.y;if(v<0||v>H)return -1;const u=q.sub(p.o).dot(p.t);if(u<0||u>p.w)return -1;bt=tt;return v};
  for(const f of faces){if(!shown(f.mesh))continue;const v=hit(f,f.floors*f.floorH);if(v>=0)best=floorOf(f,Math.min(f.floors-1,Math.floor(v/f.floorH)))}
  // Ausmodellierte Häuser: nächste getroffene Etage; ein Treffer aufs Dach verdeckt nur
  for(const h of heroes){if(!shown(h.root)||!slab(a,b,h.x0,h.x1,h.y0,h.y1,h.z0,h.z1))continue;
   for(const bd of h.bands){const r=slab(a,b,bd.x0,bd.x1,bd.y0,bd.y1,bd.z0,bd.z1);if(r&&r.t<bt){bt=r.t;best=r.side[0]==='y'?null:heroPlace(h,bd,r.side)}}}
  bt+=1.5; // Läden sitzen in der Hauswand: sie gewinnen gegen die Etage, in der sie liegen
  for(const s of shops)if(hit(s,s.h)>=0)best=s;
  if(best&&best.kind==='floor'){const c=corners(best,cam);if(Math.abs(c[0][1]-c[3][1])<5)return null} // Etage auf dem Schirm zu flach: nichts wählen
  return best;
 }
 const pv=new V3();
 function corners(p,cam){const out=[];for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){pv.copy(p.o).addScaledVector(p.t,u*p.w).addScaledVector(up,v*p.h).addScaledVector(p.n,.06).project(cam);out.push([(pv.x*.5+.5)*innerWidth,(-pv.y*.5+.5)*innerHeight,pv.z])}return out}

 // ---- Umrandung (SVG über dem Bild) ----
 const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.id='placeOutline';
 svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4';
 const mk=(stroke,w,fill,dash)=>{const g=document.createElementNS(NS,'polygon');g.setAttribute('fill',fill);g.setAttribute('stroke',stroke);g.setAttribute('stroke-width',w);g.setAttribute('stroke-linejoin','round');if(dash)g.setAttribute('stroke-dasharray',dash);g.style.display='none';svg.append(g);return g};
 const selLine=mk('#69e3cb',2,'none'),hovLine=mk(GOLD,2.5,'#e9c46a22');document.body.append(svg);
 const draw=(line,p,cam)=>{if(!p||blocked()){line.style.display='none';return}const c=corners(p,cam);if(c.some(k=>k[2]>1)){line.style.display='none';return}line.setAttribute('points',c.map(k=>k[0].toFixed(1)+','+k[1].toFixed(1)).join(' '));line.style.display=''};

 // ---- Heranzoomen: schräg von vorn, alles davor weggeschnitten ----
 // OrbitControls ruft in jedem Bild camera.lookAt(controls.target) auf – so kommt das Modul an den Zielpunkt, ohne die Stadt zu ändern.
 let target=null;const look0=main.lookAt;main.lookAt=function(x,y,z){if(x&&x.isVector3)target=x;return look0.call(this,x,y,z)};
 let zoom=null; // {place,from:{pos,target,zoom,frustum,clip},to:{...},t,dir}
 const frustum=()=>[main.left,main.right,main.top,main.bottom];
 const canZoom=()=>!!target&&main.isOrthographicCamera&&!window.__cityNick?.active&&!blocked();
 function zoomTo(p){
  if(!canZoom())return false;
  if(p.kind==='floor'&&p.hero&&nodeOf(p))return zoomFloor(p);
  const from=zoom?zoom.home:{pos:main.position.clone(),target:target.clone(),zoom:main.zoom,frustum:frustum(),clip:city.renderer.clippingPlanes};
  const c=p.o.clone().addScaledVector(p.t,p.w*.5).addScaledVector(up,p.h*.5),dist=main.position.distanceTo(target);
  // Seite so wählen, dass die Kamera möglichst wenig schwenken muss
  const side=Math.sign(q.copy(main.position).sub(target).dot(p.t))||1,az=.44*side,elv=.32;
  const dir=p.n.clone().multiplyScalar(Math.cos(az)*Math.cos(elv)).addScaledVector(p.t,Math.sin(az)*Math.cos(elv)).addScaledVector(up,Math.sin(elv)).normalize();
  // Wie groß ist der Ort jetzt auf dem Schirm? Daraus folgt, um wie viel vergrößert werden muss (Breite ≈ 45 %, Höhe ≈ 40 % des Bildes).
  const cs=corners(p,main),pw=Math.max(8,Math.hypot(cs[1][0]-cs[0][0],cs[1][1]-cs[0][1])),ph=Math.max(8,Math.hypot(cs[3][0]-cs[0][0],cs[3][1]-cs[0][1]));
  const now=main.zoom*(zoom?zoom.k:1),want=Math.max(from.zoom,now*Math.min(innerWidth*.45/pw,innerHeight*.4/ph)),z=Math.max(from.zoom,Math.min(3.4,want)),k=Math.max(1,want/z);
  zoom={place:p,home:from,start:{pos:main.position.clone(),target:target.clone(),zoom:main.zoom,k:zoom?zoom.k:1},to:{pos:c.clone().addScaledVector(dir,dist),target:c,zoom:z,k},k:zoom?zoom.k:1,t:0,back:false};
  // Schnittebene 5 Einheiten vor der Front: Gegenüber, Bäume und Verkehr verschwinden, Dahinter und Darüber bleiben
  city.renderer.clippingPlanes=[...(from.clip||[]),{normal:p.n.clone().negate(),constant:c.dot(p.n)+5}];
  return true;
 }

 // ---- Etagenansicht: jede belegte Etage wie One Madison Etage 4 – hineinfliegen, alles außerhalb der Etage wegblenden,
 // Arbeitsplätze für den Node der Etage und seine Unterknoten einrichten (schlichte Möblierung, Namensschilder klickbar).
 let floorView=null;const fvHost=$('labels')||document.body;
 const boxGeo=(w,h,d)=>{const x=w/2,y=h/2,z=d/2,P=[],N=[],I=[];
  const face=(n,a,b,c,e)=>{const i=P.length/3;for(const v of [a,b,c,e])P.push(...v);for(let k=0;k<4;k++)N.push(...n);I.push(i,i+1,i+2,i,i+2,i+3)};
  face([0,1,0],[-x,y,-z],[-x,y,z],[x,y,z],[x,y,-z]);face([0,-1,0],[-x,-y,z],[-x,-y,-z],[x,-y,-z],[x,-y,z]);
  face([1,0,0],[x,-y,-z],[x,y,-z],[x,y,z],[x,-y,z]);face([-1,0,0],[-x,-y,z],[-x,y,z],[-x,y,-z],[-x,-y,-z]);
  face([0,0,1],[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]);face([0,0,-1],[x,-y,-z],[-x,-y,-z],[-x,y,-z],[x,y,-z]);
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(P,3));g.setAttribute('normal',new Float32BufferAttribute(N,3));g.setIndex(I);return g};
 const fmat=(c,e)=>{const m=new MeshStandardMaterial({color:c,roughness:.8,metalness:.05});if(e){m.emissive.setHex(e);m.emissiveIntensity=1.2}return m};
 function clearFloor(){if(!floorView)return;floorView.group.removeFromParent();for(const o of floorView.group.children){o.geometry.dispose();o.material.dispose()}for(const c of floorView.chips)c.el.remove();floorView.bar.remove();floorView=null}
 const y1l=bd=>bd.y1;
 function buildFloor(p,bd){
  const g=new Group(),w=bd.x1-bd.x0,d=bd.z1-bd.z0,cx=(bd.x0+bd.x1)/2,cz=(bd.z0+bd.z1)/2,y0=bd.y0,n=nodeOf(p);
  const add=(geo,m,x,y,z)=>{const o=new Mesh(geo,m);o.position.set(x,y,z);o.receiveShadow=true;g.add(o);return o};
  add(boxGeo(w-.5,.12,d-.5),fmat(0xc9b79b,0x2a2318),cx,y0+.08,cz);
  const items=[n,...(kidsOf.get(n.id)||[]).map(id=>nodeById.get(id)).filter(Boolean)].slice(0,9);
  const cols=Math.max(1,Math.min(items.length,Math.floor((w-1.5)/2.8))),rows=Math.ceil(items.length/cols);
  const tm=fmat(0x9a7350),dk=fmat(0x2a3234),sc=fmat(0x1c2a30,0x3fa58f),ch=fmat(0x56696b),chips=[];
  const topG=boxGeo(2,.1,.9),legG=boxGeo(.08,.7,.08),monG=boxGeo(.95,.58,.06),chG=boxGeo(.55,.1,.55),bkG=boxGeo(.55,.55,.08);
  items.forEach((it,i)=>{const c=i%cols,r=Math.floor(i/cols),x=cx+(c-(cols-1)/2)*Math.min(3,(w-1.5)/cols),z=cz+(r-(rows-1)/2)*Math.min(3,(d-1.5)/rows);
   add(topG,tm,x,y0+.86,z);for(const a of [-.9,.9])for(const b of [-.38,.38])add(legG,dk,x+a,y0+.5,z+b);
   add(monG,sc,x,y0+1.25,z-.3);add(chG,ch,x,y0+.55,z+.85);add(bkG,ch,x,y0+.88,z+1.1);
   const el=document.createElement('button');el.className='residentName shopNode';el.textContent=it.title;el.style.cssText='display:none;border-color:#e9c46a99;pointer-events:auto';
   el.onclick=()=>{location.href=nodeLink(it)};fvHost.append(el);chips.push({el,pt:new V3(x,y0+1.9,z)})});
  // Besprechungstisch mit Stühlen, Regalwand, Pflanzen und warme Leuchtstreifen (die Etage hat kein eigenes Licht, nachts bliebe sie sonst dunkel)
  const lit=fmat(0xfff1d0,0xffe2a8),sh=fmat(0x8a6a48),bk=[fmat(0x405e65),fmat(0x806950),fmat(0xb4a991),fmat(0x667778)],pl=fmat(0x47724d),pot=fmat(0x5d5a50);
  const mz=cz+d/2-1.9,tbl=boxGeo(3.2,.1,1.3),sg=boxGeo(.5,.1,.5),sb=boxGeo(.5,.5,.08);
  add(tbl,tm,cx,y0+.86,mz);for(const a of [-1.4,1.4])add(legG,dk,cx+a,y0+.5,mz);
  for(const a of [-1,0,1])for(const sd of [-1,1]){add(sg,ch,cx+a*1.1,y0+.55,mz+sd*1.05);add(sb,ch,cx+a*1.1,y0+.85,mz+sd*1.28)}
  const shelfG=boxGeo(Math.min(5,w*.4),2.1,.45);add(shelfG,sh,cx-w/2+Math.min(5,w*.4)/2+.4,y0+1.1,cz-d/2+.5);
  for(let i=0;i<8;i++)add(boxGeo(.3,.42,.3),bk[i%4],cx-w/2+.7+i*.55,y0+1.6+(i%3)*.15,cz-d/2+.5);
  for(const [x,z] of [[cx-w/2+.9,cz+d/2-.9],[cx+w/2-.9,cz-d/2+.9]]){add(boxGeo(.5,.45,.5),pot,x,y0+.35,z);add(boxGeo(.7,.8,.7),pl,x,y0+.95,z)}
  add(boxGeo(w-1,.06,.18),lit,cx,y1l(bd)-.15,cz-d/2+.3);add(boxGeo(w-1,.06,.18),lit,cx,y1l(bd)-.15,cz+d/2-.3);
  city.scene.add(g);
  const bar=document.createElement('div');bar.style.cssText='position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:12;display:flex;gap:10px;align-items:center;padding:8px 8px 8px 18px;border-radius:999px;background:rgba(8,10,24,.78);border:1px solid #e9c46a66;color:#e9eeff;font:13px system-ui;backdrop-filter:blur(12px)';
  const t=document.createElement('span');t.textContent=houseTitle(p.hero)+' · '+(p.j===0?'Ground floor':'Floor '+p.j)+' · '+n.title;
  const b=document.createElement('button');b.textContent='Back to city';b.style.cssText='padding:6px 14px;border-radius:999px;border:1px solid #ffffff33;background:#ffffff14;color:inherit;font:inherit;cursor:pointer';b.onclick=()=>{zoomOut();renderCard()};
  bar.append(t,b);document.body.append(bar);
  floorView={group:g,chips,bar}
 }
 function zoomFloor(p){
  const bd=p.hero.bands.find(b=>b.j===p.j);if(!bd)return false;
  clearFloor();
  const from=zoom?zoom.home:{pos:main.position.clone(),target:target.clone(),zoom:main.zoom,frustum:frustum(),clip:city.renderer.clippingPlanes};
  const c=new V3((bd.x0+bd.x1)/2,(bd.y0+bd.y1)/2+.2,(bd.z0+bd.z1)/2),dist=main.position.distanceTo(target);
  const dir=new V3(Math.sign(main.position.x-c.x)||-1,.82,Math.sign(main.position.z-c.z)||-1).normalize();
  const now=main.zoom*(zoom?zoom.k:1),span=(main.right-main.left)/now,need=Math.max(bd.x1-bd.x0,bd.z1-bd.z0)*1.55;
  const want=Math.max(from.zoom,now*span/need),z=Math.max(from.zoom,Math.min(3.4,want)),k=Math.max(1,want/z);
  zoom={place:p,home:from,start:{pos:main.position.clone(),target:target.clone(),zoom:main.zoom,k:zoom?zoom.k:1},to:{pos:c.clone().addScaledVector(dir,dist),target:c,zoom:z,k},k:zoom?zoom.k:1,t:0,back:false};
  const e=.4,N=(x,y,z)=>new V3(x,y,z);
  city.renderer.clippingPlanes=[...(from.clip||[]),{normal:N(0,1,0),constant:-(bd.y0-.05)},{normal:N(0,-1,0),constant:bd.y1},
   {normal:N(1,0,0),constant:-(bd.x0-e)},{normal:N(-1,0,0),constant:bd.x1+e},{normal:N(0,0,1),constant:-(bd.z0-e)},{normal:N(0,0,-1),constant:bd.z1+e}];
  buildFloor(p,bd);return true;
 }
 function zoomOut(now=false){
  if(!zoom)return;clearFloor();city.renderer.clippingPlanes=zoom.home.clip||[];
  if(now||!target){const F=zoom.home.frustum;[main.left,main.right,main.top,main.bottom]=F;main.updateProjectionMatrix();zoom=null;return}
  zoom={...zoom,start:{pos:main.position.clone(),target:target.clone(),zoom:main.zoom,k:zoom.k},to:{pos:zoom.home.pos,target:zoom.home.target,zoom:zoom.home.zoom,k:1},t:0,back:true};
 }
 function stepZoom(dt){
  if(!zoom||zoom.t>=1||!target)return;
  zoom.t=Math.min(1,zoom.t+dt/.9);const e=zoom.t<.5?2*zoom.t*zoom.t:1-Math.pow(-2*zoom.t+2,2)/2,S=zoom.start,T=zoom.to,F=zoom.home.frustum;
  target.lerpVectors(S.target,T.target,e);main.position.lerpVectors(S.pos,T.pos,e);main.zoom=S.zoom+(T.zoom-S.zoom)*e;
  zoom.k=S.k+(T.k-S.k)*e;main.left=F[0]/zoom.k;main.right=F[1]/zoom.k;main.top=F[2]/zoom.k;main.bottom=F[3]/zoom.k;main.updateProjectionMatrix();
  if(zoom.t>=1&&zoom.back){zoom=null;clearFloor()}
 }
 addEventListener('keydown',e=>{if(e.key==='Escape'&&zoom&&!zoom.back){zoomOut();renderCard()}});
 $('reset')?.addEventListener('click',()=>zoomOut(true),true);

 // ---- Detailkarte (die vorhandene Karte der Stadt, eigene Knöpfe in #buildingList) ----
 let selected=null,cardTitle='';
 const btn=(text,fn,css='')=>{const b=el('button','display:block;width:100%;margin-top:8px;'+css,text);b.onclick=fn;return b};
 function renderCard(){
  const p=selected;if(!p)return;const n=nodeOf(p);
  $('detail')?.classList.remove('hidden');
  $('detailKind').textContent=p.kind==='house'?'HOUSE · '+p.label.toUpperCase():p.kind==='shop'?(n?(n.isBot?'SHOP · BOT':'SHOP · MIND NODE'):'SHOP · EMPTY'):(n?'FLOOR · MIND NODE':'FLOOR · EMPTY');
  cardTitle=n?n.title:(p.kind==='shop'&&p.named||p.kind==='house'?p.label:p.label+' · empty');$('detailTitle').textContent=cardTitle;
  $('detailText').textContent=(p.kind==='shop'&&p.named&&n?p.label+' · ':'')+(n?'Actual Mind node · symbolic '+(p.kind==='shop'?'shop':'floor')+' assignment.'+(n.summary?' '+String(n.summary).slice(0,200):''):'Nobody has moved in yet. Pick a Mind node to move in.');
  $('detailAction').classList.add('hidden');$('detailNodeLink').classList.add('hidden');
  const list=$('buildingList');list.replaceChildren();
  const zoomed=zoom&&!zoom.back&&zoom.place===p;
  if(zoomed)list.append(btn('← Back to city',()=>{zoomOut();renderCard()},'background:#ffffff14'));
  else if(canZoom())list.append(btn('Zoom in',()=>{zoomTo(p);renderCard()},'background:#ffffff14'));
  if(n)list.append(btn('Open in Mind',()=>{location.href='/universe.html?renderer=webgl&welt=weltall#zu='+encodeURIComponent(n.id)}));
  const input=el('input','display:block;width:100%;margin-top:8px;padding:7px 8px;border-radius:8px;border:1px solid #ffffff30;background:#ffffff10;color:inherit;font:inherit');
  input.placeholder=n?'Move another node in…':'Move a node in…';input.setAttribute('list','placeNodes');
  input.onchange=()=>{const v=input.value.trim().toLowerCase(),m=topics.find(t=>t.title.toLowerCase()===v)||topics.find(t=>t.title.toLowerCase().startsWith(v)&&v.length>=3);if(m){assign(p,m.id);renderCard()}};
  list.append(input);
  if(n)list.append(btn('Move out',()=>{assign(p,null);renderCard()},'opacity:.75'));
  else{
   // Neuer Node: wird in Mind angelegt (wie „Unterknoten anlegen") und zieht hier ein
   const css='display:block;width:100%;margin-top:6px;padding:7px 8px;border-radius:8px;border:1px solid #ffffff30;background:#ffffff10;color:inherit;font:inherit';
   const head=el('div','margin-top:14px;font-size:11px;letter-spacing:.08em;opacity:.7','+ NEW NODE'),title=el('input',css),parent=el('input',css),msg=el('div','margin-top:6px;font-size:11px;opacity:.8');
   title.id='placeNewTitle';title.placeholder='Title of the new node';parent.placeholder='Under which node?';parent.setAttribute('list','placeNodes');parent.value=nodeById.get(lastParent)?.title||rootTitle();
   const go=btn('Create in Mind',async()=>{msg.textContent='…';try{const id=await createNode(title.value,parent.value);assign(p,id);renderCard()}catch(e){msg.textContent=String(e.message||e)}},'background:#e9c46a30');
   title.onkeydown=e=>{if(e.key==='Enter')go.click()};
   list.append(head,title,parent,go,msg);
  }
 }
 // ---- Neuen Node in Mind anlegen: gleiche Form wie addChild in src/core/graph.ts, geschrieben mit Revisionsprüfung ----
 let lastParent='';
 const rootTitle=()=>nodeById.get('owner')?.title||'';
 const slug=t=>t.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFKD').replace(/[^\w]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'knoten';
 async function createNode(title,parentTitle){
  title=String(title||'').trim();if(title.length<2)throw Error('Please enter a title.');
  const r=await fetch('/api/state',{cache:'no-store'});if(!r.ok)throw Error('Mind not reachable ('+r.status+')');const st=await r.json();
  const want=String(parentTitle||'').trim().toLowerCase(),par=st.nodes.find(n=>n.type!=='Person'&&String(n.title).toLowerCase()===want)||(!want&&st.nodes.find(n=>n.id==='owner'));
  if(!par)throw Error('Parent node not found.');
  let id=slug(title),i=2;const base=id;while(st.nodes.some(n=>n.id===id))id=base+'-'+i++;
  const at=new Date().toISOString();
  st.nodes.push({id,title,type:'Thema',summary:'',openPoints:[],sourceIds:[],lastWorkedAt:at,createdAt:at});
  st.edges.push({id:par.id+'>'+id,from:par.id,to:id,type:'UNTERTHEMA',sourceIds:[],primary:true});
  (st.log=st.log||[]).push({at,nodeId:id,kind:'knoten',text:`Zweig „${title}“ unter ${par.title} angelegt (Mind City).`});
  const w=await fetch('/api/state',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify(st)});
  if(w.status===409)throw Error('Mind changed meanwhile – please try again.');if(!w.ok)throw Error('Mind did not save ('+w.status+')');
  lastParent=par.id;await load();return id;
 }
 const dl=el('datalist');dl.id='placeNodes';document.body.append(dl);
 const fillList=()=>dl.replaceChildren(...topics.slice().sort((x,y)=>x.title.localeCompare(y.title)).map(t=>{const o=el('option');o.value=t.title;return o}));
 function open(p){if(!p)return false;selected=p;renderCard();return true}
 // Wählt die Stadt selbst etwas anderes aus oder schließt die Karte, gibt das Modul seine Auswahl ab
 new MutationObserver(()=>{if(selected&&$('detailTitle').textContent!==cardTitle){selected=null;if(zoom&&!zoom.back)zoomOut()}}).observe($('detailTitle'),{childList:true,characterData:true,subtree:true});
 $('close')?.addEventListener('click',()=>{selected=null;if(zoom&&!zoom.back)zoomOut()});

 // ---- Maus ----
 const tip=el('div','position:absolute;pointer-events:none;transform:translate(-50%,-140%);background:#182422e8;color:#fff;border:1px solid '+GOLD+';border-radius:8px;padding:6px 9px;font-size:12px;z-index:5;white-space:nowrap;display:none');
 tip.id='shopNodeHover';document.body.append(tip);
 // Personen gehen vor: zeigt die Stadt gerade einen Namen unter dem Zeiger, bleibt der Ort dahinter still (kein Rahmen, kein Abfangen des Klicks)
 const person=()=>{const h=$('personHover');return !!h&&!h.classList.contains('hidden')};
 let hover=null,raf=0,last=null;
 canvas.addEventListener('pointermove',e=>{last=e;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;
  const p=last.buttons||person()?null:pick(last.clientX,last.clientY);hover=p;canvas.style.cursor=p?'pointer':'';
  tip.style.display=p?'':'none';if(p){const n=nodeOf(p);tip.textContent=(p.kind==='shop'&&!p.named?'Shop':p.label)+(n?' → '+n.title:' · empty');tip.style.left=last.clientX+'px';tip.style.top=last.clientY+'px'}})});
 canvas.addEventListener('pointerleave',e=>{if(e.relatedTarget===plus)return;hover=null;tip.style.display='none'});
 // Plus auf leeren Orten: neuen Node anlegen oder einen einziehen lassen
 const plus=el('button','position:absolute;z-index:6;display:none;width:22px;height:22px;margin:-11px 0 0 -11px;padding:0;border-radius:50%;border:1.5px solid '+GOLD+';background:#182422f0;color:'+GOLD+';font:600 16px/18px system-ui;cursor:pointer','+');
 plus.title='New node here';plus.id='placePlus';document.body.append(plus);let plusPlace=null;
 plus.onclick=()=>{const p=plusPlace;if(!p)return;open(p);setTimeout(()=>document.getElementById('placeNewTitle')?.focus(),30)};
 plus.addEventListener('pointerleave',()=>{hover=null});
 // Klick vor der Stadt abfangen (Erfassungsphase), damit nicht zusätzlich das Gebäude dahinter gewählt wird
 let down=null,relay=false,lastClick={p:null,t:0};
 document.addEventListener('pointerdown',e=>{down=e.target===canvas?[e.clientX,e.clientY]:null},true);
 document.addEventListener('pointerup',e=>{
  if(!down||e.target!==canvas||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;
  if(relay||person())return;
  const p=pick(e.clientX,e.clientY);if(!p||!open(p))return;
  tip.style.display='none';
  // Doppelklick: gleich heranfliegen
  const t=performance.now();if(lastClick.p===p&&t-lastClick.t<450&&canZoom()){zoomTo(p);renderCard()}lastClick={p,t};
  // Die Stadt soll den Klick nicht auch noch auswerten – die Kamerasteuerung muss das Loslassen aber erfahren,
  // sonst hält sie die Maustaste für gedrückt und dreht die Ansicht mit jeder Mausbewegung.
  e.stopImmediatePropagation();relay=true;
  try{document.dispatchEvent(new PointerEvent('pointerup',{pointerId:e.pointerId,pointerType:e.pointerType,isPrimary:e.isPrimary,clientX:e.clientX,clientY:e.clientY,button:e.button,buttons:e.buttons}))}finally{relay=false}
 },true);
 document.addEventListener('dblclick',e=>{if(e.target===canvas&&!person()&&pick(e.clientX,e.clientY)){e.stopImmediatePropagation();e.preventDefault()}},true);

 // ---- Schildchen über den Ladentüren, nur in Straßennähe ----
 const host=$('labels')||document.body,pp=new V3(),cc=new V3();
 for(const s of shops){const c=el('button','display:none;border-color:#e9c46a99');c.className='residentName shopNode';c.onclick=()=>open(s);host.append(c);s.chip=c}
 function refreshChips(){for(const s of shops)if(s.chip){const n=nodeOf(s);s.chip.textContent=n?n.title:'';s.chip.title=s.label}
  for(const h of heroes)if(h.tag){const n=nodeOf(h.place);h.tag.textContent=n?n.title:'';h.tag.title=h.name}fillList()}
 // Denkmal (Büste auf Sockel) in die Mitte des runden Rasens, Blick zum Sandplatz; vorher stand es klein am Wegrand.
 // Nur die Figur wird versetzt – Standort-Logik der Stadt (memorial.js) bleibt, siehe LOG.
 {const m=city.scene.getObjectByName('Park sculpture');if(m){m.position.set(-64.6,m.position.y,-55.8);m.rotation.y=Math.atan2(-21.2,10);m.scale.setScalar(1.6);m.updateMatrixWorld(true);if(city.renderer.shadowMap)city.renderer.shadowMap.needsUpdate=true}}
 // Hausschilder mit den echten Namen; die alten Sammelschilder der Stadt (Human blockers, Mind nodes, Grok / Bots …) entfallen
 const hideOld=el('style',null,'#labels .label,#labels .districtLabel{display:none!important}');document.head.append(hideOld);
 // Dieselben Sammelbegriffe in der linken Leiste: Zeilen ausblenden (die Stadt baut #metrics immer wieder neu)
 const mt=$('metrics'),dropRows=()=>{for(const b of mt.querySelectorAll('.metric')){const t=b.querySelector('span')?.firstChild?.textContent?.trim();if(/^(Grok-Bots|Mind nodes|Blockers)$/.test(t||''))b.style.display='none'}};
 if(mt){dropRows();new MutationObserver(dropRows).observe(mt,{childList:true,subtree:true})}
 for(const h of heroes){const c=el('button','position:absolute;display:none;transform:translate(-50%,-100%);pointer-events:auto;background:#182422ee;color:#f2f5ee;border:1px solid #9fe8d8aa;border-radius:10px;padding:5px 11px;font:600 12.5px system-ui,-apple-system,sans-serif;white-space:nowrap;cursor:pointer;box-shadow:0 3px 10px #0004');
  c.className='houseLabel';for(const t of ['pointerdown','pointerup','click','dblclick'])c.addEventListener(t,e=>{e.stopPropagation();if(t==='click')open(h.place);if(t==='dblclick'&&canZoom()){zoomTo(h.place);renderCard()}});host.append(c);h.tag=c}
 // ---- Belegung aus der Ferne: besetzte Etagen der ausmodellierten Häuser schimmern dezent gelb, leere bleiben dunkles Glas.
 // Folgt dem Schalter „Labels"; Sichtbarkeit gegen andere Häuser per Strahltest, rein zusätzlich (SVG, keine Stadtdatei geändert).
 const occSvg=document.createElementNS(NS,'g');occSvg.id='placeOccupancy';svg.append(occSvg);const occPool=[];
 const dirV=new V3(),ocA=new V3(),ocD=new V3(),ocC=new V3(),SIDE4=['xmin','xmax','zmin','zmax'];
 function drawOccupancy(cam){
  let k=0;
  if(!blocked()&&showLabels()&&!(zoom&&!zoom.back)){
   cam.getWorldDirection(dirV);if(cam.isPerspectiveCamera)cam.getWorldPosition(ocA);
   for(const h of heroes){if(!shown(h.root))continue;
    for(const bd of h.bands)for(const side of SIDE4){
     if(k>=300)break;const p=heroPlace(h,bd,side);if(p.n.dot(dirV)>-.15||!nodeOf(p))continue;
     ocC.copy(p.o).addScaledVector(p.t,p.w*.5).addScaledVector(up,p.h*.5).addScaledVector(p.n,.05);
     let tt;if(cam.isPerspectiveCamera){ocD.copy(ocC).sub(ocA);tt=ocD.length();ocD.multiplyScalar(1/tt)}else{ocD.copy(dirV);ocA.copy(ocC).addScaledVector(dirV,-400);tt=400}
     let hidden=false;for(const g of heroes){if(g===h||!shown(g.root))continue;const r=slab(ocA,ocD,g.x0,g.x1,g.y0,g.y1,g.z0,g.z1);if(r&&r.t<tt-1.5){hidden=true;break}}
     if(hidden)continue;
     const c=corners(p,cam);if(c.some(q=>q[2]>1))continue;
     let el=occPool[k];if(!el){el=occPool[k]=document.createElementNS(NS,'polygon');el.setAttribute('fill','#e9c46a');el.setAttribute('fill-opacity','.15');occSvg.append(el)}
     el.setAttribute('points',c.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' '));el.style.display='';k++}}}
  for(let i=k;i<occPool.length;i++)occPool[i].style.display='none';
 }
 let prev=performance.now();const showLabels=()=>{const l=$('labels');return !l||getComputedStyle(l).display!=='none'};
 (function frame(now){requestAnimationFrame(frame);const dt=Math.min(.1,(now-prev)/1000||0);prev=now;
  if(zoom&&(window.__cityNick?.active||blocked()))zoomOut(true);
  stepZoom(dt);
  const cam=camera();draw(hovLine,hover&&hover!==selected?hover:null,cam);draw(selLine,selected,cam);drawOccupancy(cam);
  plusPlace=!blocked()&&hover&&!nodeOf(hover)?hover:(selected&&!nodeOf(selected)?selected:null);
  if(plusPlace){const k=corners(plusPlace,cam);if(k.some(c=>c[2]>1))plus.style.display='none';else{plus.style.left=((k[0][0]+k[2][0])*.5)+'px';plus.style.top=((k[0][1]+k[2][1])*.5)+'px';plus.style.display=''}}else plus.style.display='none';
  const hide=blocked()||!cam.isPerspectiveCamera;if(!hide)cam.getWorldPosition(cc);
  for(const s of shops){let show=!hide&&!!nodeOf(s)&&cc.z<s.o.z&&cc.distanceTo(s.point)<NEAR;
   if(show){pp.copy(s.point).project(cam);show=pp.z<1&&Math.abs(pp.x)<1.05&&Math.abs(pp.y)<1.05;if(show){s.chip.style.left=((pp.x*.5+.5)*innerWidth)+'px';s.chip.style.top=((-pp.y*.5+.5)*innerHeight)+'px'}}
   s.chip.style.display=show?'':'none'}
  if(floorView){for(const c of floorView.chips){pp.copy(c.pt).project(cam);const ok=pp.z<1&&Math.abs(pp.x)<1.05&&Math.abs(pp.y)<1.05&&!!zoom&&zoom.t>=.9;c.el.style.display=ok?'':'none';if(ok){c.el.style.left=((pp.x*.5+.5)*innerWidth)+'px';c.el.style.top=((-pp.y*.5+.5)*innerHeight)+'px'}}}
  const off=blocked()||!showLabels();
  for(const h of heroes){let show=!off&&!!h.tag.textContent&&shown(h.root);
   if(show){pp.copy(h.place.roof).project(cam);const x=pp.x,y=pp.y,z=pp.z;pp.y=h.y0;pp.x=h.place.roof.x;pp.z=h.place.roof.z;pp.project(cam);
    // Dach über dem Bildrand: Schild bleibt oben am Haus hängen, solange das Haus selbst im Bild ist
    show=z<1&&Math.abs(x)<.96&&y>-1&&pp.y<.7;if(show){const px=(x*.5+.5)*innerWidth;h.tag.style.left=px+'px';h.tag.style.top=Math.max(px<230?152:92,(-y*.5+.5)*innerHeight)+'px'}}
   h.tag.style.display=show?'':'none'}
 })(prev);
 await load();setInterval(()=>{load().catch(()=>{})},120000);
 return {get houses(){return heroes.map(h=>({house:h.name,node:nodeOf(h.place)?.title||null}))},heroes:heroes.map(h=>({name:h.name,floors:h.bands.length,storey:+h.storey.toFixed(2)})),get shops(){return shops.map(s=>({shop:s.label,nodeId:nodeOf(s)?.id||null,title:nodeOf(s)?.title||null}))},faces:faces.length,
  get places(){return Object.entries(store).map(([key,id])=>({key,title:nodeById.get(id)?.title||null}))},
  open:i=>open(shops[i]),pick,zoomTo,zoomOut,assign,get zoomed(){return !!zoom&&!zoom.back},get selected(){return selected?.key||null},refresh:load};
}
if(window.__mindCity)start(window.__mindCity).then(r=>{window.__cityShopNodes=r},e=>{window.__cityShopNodes={error:String(e)};console.warn('Shop nodes',e)});
