import * as THREE from 'three';
// Regelwerk: findet die Erdgeschoss-Schaufenster aller vorhandenen Ladenfassaden in der Szene.
// Quelle sind ausschließlich die bereits geladenen GLB-Gläser, Schriftzüge, Markisen und Türbeschläge.
// Nichts wird erfunden: Ladennamen stammen aus den Schriftzug-Meshes der Modelle.

export const FLOOR_Y=.40; // Gehwegoberkante entlang der E 23rd St (Nick steht bei y≈0,400)
const GLASS=/^(?:shop glass|warm shop glass|retail glass(?: [ab])?|window glass (?:dark|blue)|glass1|warm interior) · room lighting$/i;
const AWNING=/^(?:awning|.*canvas)$/i;
const HARDWARE=/satin (?:steel|stainless)/i;
const MULLION=/^(?:retail steel|retail black|black window metal|grey window metal)$/i;
const TYPES=[['bakery',/tous.?les.?jours|bakery|boulang/i],['salon',/nail|spa\b|diva/i],['barber',/barber|made.?man/i],['food',/taco|pizza|mcdonald|popeyes|louisiana|\bdig\b|piadin|salt|pepper|kitchen|cafe|deli|burger/i]];
export const TYPE_ID={retail:0,food:1,bakery:2,salon:3,barber:4};
const up=new THREE.Vector3(0,1,0);

function topRoot(o,scene){let a=o;while(a.parent&&a.parent!==scene&&a.parent.name!=='Madison detailed district')a=a.parent;return a}
function worldBox(o){const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();return g.boundingBox.clone().applyMatrix4(o.matrixWorld)}
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return ((h>>>0)%10007)/10007};

export function surveyShopfronts(scene){
 scene.updateMatrixWorld(true);
 const roots=new Map();// root -> {root,out,T,IN,tris:[],labels:[],awnings:[],doors:[],fascias:[],glassMeshes:new Map()}
 const getR=r=>{if(!roots.has(r))roots.set(r,{root:r,name:r.name,panesRaw:[],labels:[],awnings:[],doorHints:[],fascias:[],glass:new Map(),hide:[],mullions:[]});return roots.get(r)};
 const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),n=new THREE.Vector3(),e1=new THREE.Vector3(),e2=new THREE.Vector3();
 const meshes=[];scene.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&o.visible)meshes.push(o)});
 for(const o of meshes){
  const name=o.material.name||'',bb=worldBox(o);
  if(bb.min.y>7.5||bb.max.z<15.0||bb.min.z>18.0||bb.max.x<-42||bb.min.x>118)continue; // Ladenzone E 23rd St (Nordseite der Szene)
  const R=getR(topRoot(o,scene));
  if(GLASS.test(name)){
   const p=o.geometry.attributes.position;if(o.geometry.index||!p||p.count%3)continue;
   const keep=[];
   for(let i=0;i<p.count;i+=3){
    a.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);b.fromBufferAttribute(p,i+1).applyMatrix4(o.matrixWorld);c.fromBufferAttribute(p,i+2).applyMatrix4(o.matrixWorld);
    const lo=Math.min(a.y,b.y,c.y),hi=Math.max(a.y,b.y,c.y);
    n.crossVectors(e1.subVectors(b,a),e2.subVectors(c,a)).normalize();
    const zmin=Math.min(a.z,b.z,c.z),zmax=Math.max(a.z,b.z,c.z);
    if(lo<.25||hi>3.62||Math.abs(n.z)<.9||zmin<16.3||zmax>17.8)continue;
    keep.push(i/3);R.panesRaw.push({v:[a.clone(),b.clone(),c.clone()],nz:n.z});
   }
   if(keep.length)R.glass.set(o,keep);
  }else if(MULLION.test(name)){
   // Erdgeschoss-Pfosten des Modells: werden durch eigene Profile ersetzt (nur schmale Stücke im Schaufensterband).
   const p=o.geometry.attributes.position,idx=o.geometry.index,cnt=idx?idx.count/3:p.count/3,list=[];
   for(let k=0;k<cnt;k++){
    const I=j=>idx?idx.getX(k*3+j):k*3+j;
    a.fromBufferAttribute(p,I(0)).applyMatrix4(o.matrixWorld);b.fromBufferAttribute(p,I(1)).applyMatrix4(o.matrixWorld);c.fromBufferAttribute(p,I(2)).applyMatrix4(o.matrixWorld);
    const lo=Math.min(a.y,b.y,c.y),hi=Math.max(a.y,b.y,c.y),x0=Math.min(a.x,b.x,c.x),x1=Math.max(a.x,b.x,c.x),z0=Math.min(a.z,b.z,c.z),z1=Math.max(a.z,b.z,c.z);
    if(lo<.2||hi>3.45||z0<16.9||z1>17.75)continue;
    if(x1-x0<.3||hi<.75)list.push({k,x:(x0+x1)/2});
   }
   if(list.length)R.mullions.push({o,list});
  }else if(AWNING.test(name)&&bb.min.y>2.2&&bb.max.y<4.2){R.awnings.push({o,bb,color:o.material.color.clone()})}
  else if(HARDWARE.test(name)&&bb.max.y<3){R.doorHints.push({o,bb});const g=o.parent;if(g&&g!==R.root&&/entry|entrance/i.test(g.name))R.hide.push(g)}
  else{
   const short=(o.name||'').replace(/^(?:retail24_|\d{7}_)/,'').replace(/_/g,' ').trim(),mat=name.trim();
   const thin=bb.max.z-bb.min.z<.15,h=bb.max.y-bb.min.y,w=bb.max.x-bb.min.x;
   if(thin&&short&&short.toLowerCase()!==mat.toLowerCase()&&!/\d{3,}$/.test(short)&&h<.7&&bb.min.y>2.4&&bb.max.y<7.2&&bb.min.z>16.3)R.labels.push({o,bb,text:short,x:(bb.min.x+bb.max.x)/2});
   else if(/retail yellow/i.test(mat)&&bb.min.y>2.4)R.labels.push({o,bb,text:'',x:(bb.min.x+bb.max.x)/2,logo:true});
   else if(h>.3&&h<1.1&&w>1.6&&bb.min.y>2.6&&bb.max.y<4.3&&bb.min.z>16.9&&!/white|steel|black|silver|stone|brick|glass|trim|plaster/i.test(mat))R.fascias.push({o,bb});
  }
 }
 const shops=[],hiddenAwnings=new Set();
 for(const R of roots.values()){
  if(!R.panesRaw.length)continue;
  const panes=clusterPanes(R.panesRaw).sort((p,q)=>p.s0-q.s0);
  if(!panes.length)continue;
  // Schriftzüge zu Läden bündeln (mehrere Zeilen eines Ladens liegen < 2,5 m auseinander).
  const words=R.labels.filter(l=>!l.logo).sort((p,q)=>p.x-q.x),groups=[];
  for(const l of words){const g=groups[groups.length-1];if(g&&l.x-g.x1<2.5){g.items.push(l);g.x1=l.x}else groups.push({items:[l],x0:l.x,x1:l.x})}
  const named=groups.filter(g=>g.items.some(l=>/[a-z]{2}/i.test(l.text)));
  const x0=Math.min(...panes.map(p=>p.s0)),x1=Math.max(...panes.map(p=>p.s1));
  let cuts=[];
  if(named.length>1)for(let i=1;i<named.length;i++)cuts.push((named[i-1].x1+named[i].x0)/2);
  else{ // ohne Schriftzüge: Lücken > 0,45 m oder höchstens 8 m Breite je Laden
   let start=panes[0].s0;for(let i=1;i<panes.length;i++){if(panes[i].s0-panes[i-1].s1>.45||panes[i].s1-start>8.2){cuts.push((panes[i].s0+panes[i-1].s1)/2);start=panes[i].s0}}
  }
  const bounds=[x0,...cuts,x1];
  for(let k=0;k<bounds.length-1;k++){
   const lo=bounds[k],hi=bounds[k+1];
   const own=[];for(const p of panes){const s0=Math.max(p.s0,lo),s1=Math.min(p.s1,hi);if(s1-s0>.2)own.push({...p,s0,s1})}
   if(!own.length)continue;
   const label=named.length>1?named[k]:named[0]&&named[0].x0>=lo-1&&named[0].x1<=hi+1?named[0]:null;
   const text=label?label.items.map(l=>l.text).join(' · '):'';
   let type='retail';for(const [t,re] of TYPES)if(re.test(text)||(!text&&re.test(R.name)&&named.length<2)){type=t;break}
   const sx0=Math.min(...own.map(p=>p.s0)),sx1=Math.max(...own.map(p=>p.s1));
   const hints=R.doorHints.map(h=>(h.bb.min.x+h.bb.max.x)/2);
   const doorHint=hintCenters(R.doorHints).find(x=>x>sx0&&x<sx1);
   const signs=R.labels.filter(l=>l.x>lo-.3&&l.x<hi+.3);
   const fascias=R.fascias.filter(f=>{const m=(f.bb.min.x+f.bb.max.x)/2;return m>lo&&m<hi});
   const aw=R.awnings.filter(w=>w.bb.max.x>sx0+.3&&w.bb.min.x<sx1-.3);for(const w of aw)hiddenAwnings.add(w);
   shops.push({root:R.root,building:R.name,name:text,type,typeId:TYPE_ID[type],seed:hash(R.name+k),x0:sx0,x1:sx1,panes:own.sort((p,q)=>p.s0-q.s0),doorHint,signs,fascias,awnings:aw,front:Math.min(...own.map(p=>p.z))});
  }
 }
 const glass=[],hide=[];
 const strip=[];
 for(const R of roots.values()){for(const [o,tris] of R.glass)glass.push({o,tris});hide.push(...R.hide)
  const own=shops.filter(s=>s.root===R.root);
  for(const {o,list} of R.mullions){const tris=list.filter(t=>own.some(s=>t.x>s.x0-.06&&t.x<s.x1+.06)).map(t=>t.k);if(tris.length)strip.push({o,tris})}}
 for(const w of hiddenAwnings)hide.push(w.o);
 return {shops:shops.sort((p,q)=>p.x0-q.x0),glass,strip,hide:[...new Set(hide)]};
}

function hintCenters(h){
 const xs=[];for(const d of h){const p=d.o.geometry.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i+=4){v.fromBufferAttribute(p,i).applyMatrix4(d.o.matrixWorld);xs.push(v.x)}}
 xs.sort((p,q)=>p-q);const out=[];let s=xs[0],l=xs[0];
 for(let i=1;i<=xs.length;i++){if(i===xs.length||xs[i]-l>.6){out.push((s+l)/2);s=xs[i]}l=xs[i]}
 return out;
}

// Dreiecke der Frontebene über gemeinsame Kanten zu Scheiben-Rechtecken verbinden.
function clusterPanes(raw){
 const key=v=>Math.round(v.x*200)+','+Math.round(v.y*200)+','+Math.round(v.z*200);
 const parent=raw.map((_,i)=>i),find=i=>{while(parent[i]!==i)i=parent[i]=parent[parent[i]];return i};
 const seen=new Map();
 raw.forEach((t,i)=>{for(const v of t.v){const k=key(v);if(seen.has(k))parent[find(i)]=find(seen.get(k));else seen.set(k,i)}});
 const groups=new Map();raw.forEach((t,i)=>{const r=find(i);if(!groups.has(r))groups.set(r,[]);groups.get(r).push(t)});
 let rects=[];
 for(const g of groups.values()){
  let s0=1e9,s1=-1e9,y0=1e9,y1=-1e9,z=1e9;
  for(const t of g)for(const v of t.v){s0=Math.min(s0,v.x);s1=Math.max(s1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y);z=Math.min(z,v.z)}
  if(s1-s0<.25||y1-y0<.5)continue;
  rects.push({s0,s1,y0,y1,z});
 }
 // Vorder- und Rückseite derselben Scheibe zusammenlegen.
 rects.sort((p,q)=>p.z-q.z);const out=[];
 for(const r of rects){
  const dup=out.find(q=>{const ox=Math.min(q.s1,r.s1)-Math.max(q.s0,r.s0),oy=Math.min(q.y1,r.y1)-Math.max(q.y0,r.y0);return ox>0&&oy>0&&ox*oy>.5*Math.min((q.s1-q.s0)*(q.y1-q.y0),(r.s1-r.s0)*(r.y1-r.y0))});
  if(dup){dup.s0=Math.min(dup.s0,r.s0);dup.s1=Math.max(dup.s1,r.s1);dup.y0=Math.min(dup.y0,r.y0);dup.y1=Math.max(dup.y1,r.y1);continue}
  out.push({...r});
 }
 return out;
}
