import * as THREE from 'three';
import {FLOOR_Y} from './survey.js';
// Geometrie-Regelwerk der Ladenzone. Alle Teile werden in Weltkoordinaten in wenige Puffer geschrieben:
//  coarse: Rahmenprofile, Sockel, Laibungen, Markisen, Blenden (aus der Übersicht sichtbar, wirft Schatten)
//  fine:   Türgriffe, Schwellen, Scharniere, Downlights, Fußmatten (nur in Straßennähe)
//  glass:  Schaufenster- und Türscheiben mit Innenraum-Attributen
//  ground: Lichtteppich vor jedem Fenster (nachts) und Schmutzkante am Fassadenfuß
// Maße angenähert an New Yorker Ladenfronten (Sockel 35–45 cm, Profile 5–7 cm, Eingangsnische 70–80 cm).

const C=(h)=>new THREE.Color(h); // sRGB -> linear
// Oberflächen: Farbe, Rauheit, Metall, Emission
const FIN={
 alu:[C(0x8e9396),.38,.9,0], bronze:[C(0x3d3026),.38,.85,0], black:[C(0x1c1e20),.48,.35,0], steelPaint:[C(0x2b3136),.5,.4,0],
 granite:[C(0x1e1d1f),.22,0,0], graniteRed:[C(0x3a2622),.26,0,0], marble:[C(0xc9c3b8),.28,0,0], terrazzo:[C(0x8d877c),.42,0,0],
 stainless:[C(0x9aa0a4),.28,.95,0], satin:[C(0xb9bdbf),.30,1,0], brass:[C(0x9c7a3c),.30,1,0], soffit:[C(0x2a2826),.8,0,0],
 mat:[C(0x232120),.95,0,0], rubber:[C(0x141414),.9,0,0], downlight:[C(0xfff0d8),.4,0,6], greenPaint:[C(0x2f5a43),.55,.1,0],
};
const AWNINGS=[0x2e4a36,0x5a2229,0x1f2b44,0x1d1d1f,0x6b4a33,0x40503c];
const STYLE={ // Rahmen, Sockel, Laibung je Ladentyp
 food:{frame:'alu',base:'granite',reveal:'stainless'},
 bakery:{frame:'bronze',base:'greenPaint',reveal:'bronze'},
 salon:{frame:'black',base:'marble',reveal:'black'},
 barber:{frame:'black',base:'graniteRed',reveal:'black'},
 retail:{frame:'bronze',base:'granite',reveal:'bronze'}
};

class Buf{
 constructor(){this.p=[];this.n=[];this.c=[];this.m=[]}
 tri(a,b,c,nx,ny,nz,f){for(const v of [a,b,c]){this.p.push(v.x,v.y,v.z);this.n.push(nx,ny,nz);this.c.push(f[0].r*(f.s??1),f[0].g*(f.s??1),f[0].b*(f.s??1));this.m.push(f[1],f[2],f[3])}}
 quad(a,b,c,d,f){const n=new THREE.Vector3().subVectors(d,a).cross(new THREE.Vector3().subVectors(b,a)).normalize();this.tri(a,c,b,n.x,n.y,n.z,f);this.tri(a,d,c,n.x,n.y,n.z,f)}
 quadR(a,b,c,d,f){this.quad(a,d,c,b,f)}
 // achsparallele Box im Fassadenrahmen: s entlang Fassade, y hoch, d nach innen (negativ = zur Straße)
 box(F,s0,s1,y0,y1,d0,d1,f,skip=''){
  const P=(s,y,d)=>new THREE.Vector3().copy(F.o).addScaledVector(F.T,s).addScaledVector(F.U,y).addScaledVector(F.IN,d);
  const v=[P(s0,y0,d0),P(s1,y0,d0),P(s1,y1,d0),P(s0,y1,d0),P(s0,y0,d1),P(s1,y0,d1),P(s1,y1,d1),P(s0,y1,d1)];
  if(!skip.includes('f'))this.quad(v[0],v[1],v[2],v[3],f);         // Straßenseite
  if(!skip.includes('k'))this.quad(v[5],v[4],v[7],v[6],f);         // Rückseite
  if(!skip.includes('t'))this.quad(v[3],v[2],v[6],v[7],f);
  if(!skip.includes('b'))this.quad(v[4],v[5],v[1],v[0],f);
  if(!skip.includes('l'))this.quad(v[4],v[0],v[3],v[7],f);
  if(!skip.includes('r'))this.quad(v[1],v[5],v[6],v[2],f);
 }
 geometry(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('aSfPbr',new THREE.Float32BufferAttribute(this.m,3));g.computeBoundingSphere();return g}
}
class GlassBuf{
 constructor(){this.p=[];this.n=[];this.uv=[];this.room=[];this.shop=[];this.pn=[];}
 // Scheibe in der Ebene d, s0..s1 × y0..y1. room: Ursprung des Raums entlang s, Breite, Tiefe
 pane(F,s0,s1,y0,y1,d,shop,room){
  const P=(s,y)=>new THREE.Vector3().copy(F.o).addScaledVector(F.T,s).addScaledVector(F.U,y).addScaledVector(F.IN,d);
  const q=[[s0,y0,0,0],[s1,y1,1,1],[s1,y0,1,0],[s0,y0,0,0],[s0,y1,0,1],[s1,y1,1,1]]; // Vorderseite zur Straße (-IN)
  for(const [s,y,u,v] of q){const p=P(s,y);this.p.push(p.x,p.y,p.z);this.n.push(-F.IN.x,0,-F.IN.z);this.uv.push(u,v);
   this.room.push(s-room.s0,room.w,room.depth,d-room.d0);this.shop.push(shop.typeId,shop.seed,FLOOR_Y,room.h);this.pn.push(s1-s0,y1-y0,0,0)}
 }
 geometry(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('aSfUv',new THREE.Float32BufferAttribute(this.uv,2));g.setAttribute('aSfRoom',new THREE.Float32BufferAttribute(this.room,4));g.setAttribute('aSfShop',new THREE.Float32BufferAttribute(this.shop,4));g.setAttribute('aSfPane',new THREE.Float32BufferAttribute(this.pn,4));g.computeBoundingSphere();return g}
}
class GroundBuf{
 constructor(){this.p=[];this.uv=[];this.k=[]}
 quad(a,b,c,d,k){for(const [v,u] of [[a,[0,0]],[b,[1,0]],[c,[1,1]],[a,[0,0]],[c,[1,1]],[d,[0,1]]]){this.p.push(v.x,v.y,v.z);this.uv.push(...u);this.k.push(...k)}}
 geometry(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('aSfUv',new THREE.Float32BufferAttribute(this.uv,2));g.setAttribute('aSfK',new THREE.Float32BufferAttribute(this.k,4));g.computeBoundingSphere();return g}
}

export function buildKit(shops){
 const coarse=new Buf(),fine=new Buf(),glass=new GlassBuf(),ground=new GroundBuf();
 const stats={shops:0,panes:0,doors:0,awnings:0,bulkheads:0,transoms:0};
 const fin=(k,s)=>{const f=FIN[k];return s?Object.assign([...f],{s}):f};
 for(const shop of shops){
  // Fassadenrahmen: Fassaden dieser Straße zeigen nach -z (Straße), innen ist +z.
  const F={o:new THREE.Vector3(0,FLOOR_Y,0),T:new THREE.Vector3(1,0,0),U:new THREE.Vector3(0,1,0),IN:new THREE.Vector3(0,0,1)};
  const st=STYLE[shop.type]||STYLE.retail;
  const frame=shop.type==='retail'?['bronze','alu','black'][Math.floor(shop.seed*3)]:st.frame;
  const base=shop.type==='retail'?['granite','stainless','graniteRed'][Math.floor(shop.seed*7)%3]:st.base;
  const top=Math.max(...shop.panes.map(p=>p.y1))-FLOOR_Y;
  const H=Math.max(2.7,top+.25),depth=shop.type==='food'?6.5:5.5;
  // Glas sitzt 6 cm hinter der Profilvorderkante.
  const zf=Math.min(...shop.panes.map(p=>p.z));
  const dG=zf+.06,dF=zf-.05; // Glasebene / Profilvorderkante (Weltkoordinate z)
  const room={s0:shop.x0,w:shop.x1-shop.x0,depth,h:H,d0:dG};
  const transomY=top>2.75?2.32:null;
  // Tür: Beschlagshinweis des Modells, sonst Scheibe nächst der Ladenmitte.
  const mid=(shop.x0+shop.x1)/2,target=shop.doorHint??(shop.type==='retail'&&shop.x1-shop.x0>5?shop.x0+1.3:mid);
  let di=0,best=1e9;shop.panes.forEach((p,i)=>{const c=(p.s0+p.s1)/2,dd=Math.abs(c-target);if(dd<best){best=dd;di=i}});
  const dp=shop.panes[di],dpw=dp.s1-dp.s0;
  const dw=dpw<1.75?dpw:(dpw>2.2&&shop.type!=='retail'?1.8:1.05);
  const dc=THREE.MathUtils.clamp(target,dp.s0+dw/2,dp.s1-dw/2);
  const door={s0:dc-dw/2,s1:dc+dw/2,head:Math.min(top-.02,2.24),depth:.74};
  const sw=.055,hb=.40; // Profilbreite, Sockelhöhe über Gehweg
  // Scheibenliste inkl. Restflächen neben der Tür
  const panes=[];
  for(const p of shop.panes){
   if(p===dp){if(door.s0-p.s0>.25)panes.push({s0:p.s0,s1:door.s0-.035,y0:p.y0,y1:p.y1});if(p.s1-door.s1>.25)panes.push({s0:door.s1+.035,s1:p.s1,y0:p.y0,y1:p.y1});}
   else panes.push(p);
  }
    panes.sort((p,q)=>p.s0-q.s0);
  panes.forEach((p,i)=>{p.l=i>0&&p.s0-panes[i-1].s1<.3?(p.s0+panes[i-1].s1)/2:p.s0-sw/2;p.r=i<panes.length-1&&panes[i+1].s0-p.s1<.3?(p.s1+panes[i+1].s0)/2:p.s1+sw/2;
   if(p.s0-door.s1>-.01&&p.s0-door.s1<.3)p.l=door.s1+.06;if(door.s0-p.s1>-.01&&door.s0-p.s1<.3)p.r=door.s0-.06;});
  for(const p of panes){
   const s0=p.s0,s1=p.s1,y1=p.y1-FLOOR_Y;
   const y0=Math.max(hb,p.y0-FLOOR_Y);
   // Sockel (Stein/Metall), leicht vorstehend, bis unter Gehwegniveau (kein Spalt)
   coarse.box({...F,o:new THREE.Vector3(0,FLOOR_Y,dF)},s0-.02,s1+.02,-.03,y0,-.035,.11,fin(base),'k');
   coarse.box({...F,o:new THREE.Vector3(0,FLOOR_Y,dF)},s0-.03,s1+.03,y0-.015,y0+.025,-.06,.10,fin(frame),'k'); // Sohlbank-Profil
   stats.bulkheads++;
   // Glas
   if(transomY&&y1>transomY+.3){
    glass.pane({...F,o:new THREE.Vector3(0,FLOOR_Y,0)},s0,s1,y0,transomY-.03,dG,shop,room);
    glass.pane({...F,o:new THREE.Vector3(0,FLOOR_Y,0)},s0,s1,transomY+.03,y1,dG,shop,room);
    coarse.box({...F,o:new THREE.Vector3(0,FLOOR_Y,dF)},s0,s1,transomY-.035,transomY+.035,0,.12,fin(frame),'k');stats.transoms++;
   }else glass.pane({...F,o:new THREE.Vector3(0,FLOOR_Y,0)},s0,s1,y0,y1,dG,shop,room);
   // Rahmenprofile: Pfosten links/rechts, Kopf; Glasleiste innen
   const o={...F,o:new THREE.Vector3(0,FLOOR_Y,dF)};
   coarse.box(o,Math.min(p.l,s0-sw/2),s0+sw/2,-.03,y1+.03,0,.13,fin(frame),'k');
   coarse.box(o,s1-sw/2,Math.max(p.r,s1+sw/2),-.03,y1+.03,0,.13,fin(frame),'k');
   coarse.box(o,s0,s1,y1-.02,y1+.05,0,.13,fin(frame),'k');
   coarse.box(o,s0+sw/2,s1-sw/2,y0+.02,y0+.045,.06,.10,fin(frame,.8),'k');
   stats.panes++;
   // Lichtteppich: trapezförmig, 3,4 m auf den Gehweg
   const g0=new THREE.Vector3(s0+.05,FLOOR_Y+.012,zf-.02),g1=new THREE.Vector3(s1-.05,FLOOR_Y+.012,zf-.02);
   const spread=.55,len=3.4;
   ground.quad(g0,g1,new THREE.Vector3(s1+spread,FLOOR_Y+.012,zf-len),new THREE.Vector3(s0-spread,FLOOR_Y+.012,zf-len),[0,1,(s1-s0)/(s1-s0+2*spread),shop.seed]);
  }
  // Schmutzkante entlang der ganzen Front
  ground.quad(new THREE.Vector3(shop.x0-.1,FLOOR_Y+.011,zf-.04),new THREE.Vector3(shop.x1+.1,FLOOR_Y+.011,zf-.04),new THREE.Vector3(shop.x1+.1,FLOOR_Y+.011,zf-.46),new THREE.Vector3(shop.x0-.1,FLOOR_Y+.011,zf-.46),[1,1,0,shop.seed]);
  // Eingangsnische
  {
   const o={...F,o:new THREE.Vector3(0,FLOOR_Y,dF)},rd=door.depth,{s0,s1,head}=door,rv=st.reveal;
   const dz=dF+rd; // Türebene (Welt-z)
   // Laibungen links/rechts mit Sockel
   coarse.box(o,s0-.06,s0,0,head,0,rd,fin(rv),'');
   coarse.box(o,s1,s1+.06,0,head,0,rd,fin(rv),'');
   coarse.box(o,s0,s0+.012,-.02,.40,.02,rd,fin(base),'l');
   coarse.box(o,s1-.012,s1,-.02,.40,.02,rd,fin(base),'r');
   // Sturz/Decke der Nische mit Downlight
   coarse.box(o,s0-.06,s1+.06,head,head+.07,0,rd,fin(frame),'');
   fine.box(o,(s0+s1)/2-.07,(s0+s1)/2+.07,head-.006,head,rd*.45-.07,rd*.45+.07,fin('downlight'),'t');
   // Boden: Terrazzo, Messingkante, Fußmatte, Schwelle
   fine.box(o,s0,s1,-.01,.006,0,rd,fin('terrazzo'),'');
   fine.box(o,s0,s1,.006,.012,-.015,.02,fin('brass'),'');
   fine.box(o,s0+.12,s1-.12,.006,.018,rd-.62,rd-.1,fin('mat'),'');
   fine.box(o,s0,s1,.006,.022,rd-.04,rd+.03,fin('stainless'),'');
   // Oberlicht über der Tür, falls Platz
   const topY=dp.y1-FLOOR_Y;
   if(topY>head+.25){glass.pane({...F,o:new THREE.Vector3(0,FLOOR_Y,0)},s0,s1,head+.07,topY,dG,shop,room);coarse.box(o,s0-sw/2,s0+sw/2,head,topY+.03,0,.13,fin(frame),'k');coarse.box(o,s1-sw/2,s1+sw/2,head,topY+.03,0,.13,fin(frame),'k');coarse.box(o,s0,s1,topY-.02,topY+.05,0,.13,fin(frame),'k')}
   // Türflügel: ein- oder zweiflügelig, Glas mit Rahmen und Trittblech
   const leaves=s1-s0>1.45?2:1,lw=(s1-s0-.02)/leaves;
   for(let i=0;i<leaves;i++){
    const a=s0+.01+i*lw,b=a+lw,st_=.10,bot=.26;
    const od={...F,o:new THREE.Vector3(0,FLOOR_Y,dz)};
    coarse.box(od,a,a+st_,.012,head,-.045,0,fin(frame),'');
    coarse.box(od,b-st_,b,.012,head,-.045,0,fin(frame),'');
    coarse.box(od,a+st_,b-st_,head-.10,head,-.045,0,fin(frame),'');
    coarse.box(od,a+st_,b-st_,.012,bot,-.045,0,fin(frame),'');
    fine.box(od,a+st_,b-st_,.03,bot-.03,-.050,-.045,fin('stainless'),'k'); // Trittblech
    glass.pane({...F,o:new THREE.Vector3(0,FLOOR_Y,0)},a+st_,b-st_,bot,head-.10,dz-.02,shop,room);
    // Griff: senkrechte Stoßgriffstange mit zwei Haltern, an der Schließkante
    const hx=leaves===2?(i===0?b-st_/2-.02:a+st_/2+.02):(dc>mid?a+st_/2:b-st_/2);
    fine.box(od,hx-.014,hx+.014,.85,1.45,-.135,-.105,fin('satin'),'');
    for(const y of [.92,1.38])fine.box(od,hx-.01,hx+.01,y-.012,y+.012,-.105,-.045,fin('satin'),'');
    // Bänder
    const hinge=leaves===2?(i===0?a+.02:b-.02):(dc>mid?b-.02:a+.02);
    for(const y of [.35,head-.3])fine.box(od,hinge-.012,hinge+.012,y-.05,y+.05,-.055,-.04,fin('stainless'),'');
   }
   // Lichtteppich der Tür
   ground.quad(new THREE.Vector3(s0,FLOOR_Y+.013,dF+rd),new THREE.Vector3(s1,FLOOR_Y+.013,dF+rd),new THREE.Vector3(s1+.45,FLOOR_Y+.013,zf-2.6),new THREE.Vector3(s0-.45,FLOOR_Y+.013,zf-2.6),[0,.8,(s1-s0)/(s1-s0+.9),shop.seed]);
   stats.doors++;
  }
  // Blendenkanten: Metallabdeckung oben/unten am Schildband
  for(const f of shop.fascias){const b=f.bb;const o={...F,o:new THREE.Vector3(0,0,b.min.z)};
   coarse.box(o,b.min.x-.02,b.max.x+.02,b.max.y,b.max.y+.045,-.05,.02,fin('steelPaint'),'k');
   coarse.box(o,b.min.x-.02,b.max.x+.02,b.min.y-.04,b.min.y,-.04,.02,fin('steelPaint'),'k');}
  // Markisen anstelle der Klotz-Markisen des Modells
  for(const a of shop.awnings){
   const b=a.bb,x0=Math.max(b.min.x,shop.x0-.15),x1=Math.min(b.max.x,shop.x1+.15);if(x1-x0<.8)continue;
   const col=shop.awnings.length&&/canvas/i.test(a.o.material.name)?a.color:C(AWNINGS[Math.floor(shop.seed*AWNINGS.length)]);
   awning(coarse,F,x0,x1,b.max.y,Math.min(b.max.y-.55,b.min.y),zf-.02,Math.min(1.25,Math.max(.9,b.max.z-b.min.z)),col,shop.seed);stats.awnings++;
  }
  stats.shops++;
 }
 return {coarse:coarse.geometry(),fine:fine.geometry(),glass:glass.geometry(),ground:ground.geometry(),stats};
}

// Markise: gespannter Stoff auf Rohrrahmen, Schräge mit leichter Durchbiegung zwischen den Spriegeln, Volant vorn, Seitenwangen.
function awning(buf,F,x0,x1,yTop,yLow,z0,proj,col,seed){
 const ribs=Math.max(2,Math.round((x1-x0)/1.1)),seg=Math.max(8,Math.round((x1-x0)/.18));
 const fab=[col,.92,0,0],under=[col.clone().multiplyScalar(.55),.95,0,0],rod=FIN.black;
 const P=(x,y,z)=>new THREE.Vector3(x,y,z);
 const sag=(x)=>{const t=(x-x0)/(x1-x0)*ribs;const f=t-Math.floor(t);return .035*Math.sin(Math.PI*f)};
 const rows=6;
 for(let i=0;i<seg;i++){
  const xa=x0+(x1-x0)*i/seg,xb=x0+(x1-x0)*(i+1)/seg;
  for(let j=0;j<rows;j++){
   const ta=j/rows,tb=(j+1)/rows;
   const ya=t=>yTop+(yLow-yTop)*t,za=t=>z0-proj*t;
   const sa=sag(xa)*Math.sin(Math.PI*ta),sb=sag(xb)*Math.sin(Math.PI*ta),sa2=sag(xa)*Math.sin(Math.PI*tb),sb2=sag(xb)*Math.sin(Math.PI*tb);
   const shade=1-.5*sag((xa+xb)/2)/.035*(.5)-.08*ta;
   const f=[col.clone().multiplyScalar(shade),.92,0,0];
   const a=P(xa,ya(ta)-sa,za(ta)),b=P(xb,ya(ta)-sb,za(ta)),c=P(xb,ya(tb)-sb2,za(tb)),d=P(xa,ya(tb)-sa2,za(tb));
   buf.quadR(a,b,c,d,f);buf.quad(a,b,c,d,under);
  }
  // Volant
  const zf=z0-proj,vy=yLow-.24;
  buf.quadR(P(xa,yLow,zf-.003),P(xb,yLow,zf-.003),P(xb,vy,zf-.003),P(xa,vy,zf-.003),[col.clone().multiplyScalar(.92),.9,0,0]);
  buf.quadR(P(xb,yLow,zf+.003),P(xa,yLow,zf+.003),P(xa,vy,zf+.003),P(xb,vy,zf+.003),under);
 }
 // Seitenwangen
 for(const [x,s] of [[x0,-1],[x1,1]]){
  const a=P(x,yTop,z0),b=P(x,yLow,z0-proj),c=P(x,yLow-.24,z0-proj),d=P(x,yLow-.24,z0-.08);
  buf.quad(a,d,c,b,fab);buf.quad(a,b,c,d,fab);
 }
 // Rohrrahmen: Vorderrohr, Wandschiene, Spriegel
 const o={o:new THREE.Vector3(0,0,0),T:new THREE.Vector3(1,0,0),U:new THREE.Vector3(0,1,0),IN:new THREE.Vector3(0,0,1)};
 buf.box(o,x0,x1,yLow-.03,yLow+.005,z0-proj-.02,z0-proj+.02,rod);
 buf.box(o,x0,x1,yTop-.02,yTop+.04,z0-.04,z0,rod);
 for(let r=0;r<=ribs;r++){const x=x0+(x1-x0)*r/ribs;const steps=4;for(let k=0;k<steps;k++){const ta=k/steps,tb=(k+1)/steps;buf.box(o,x-.012,x+.012,yTop+(yLow-yTop)*tb-.035,yTop+(yLow-yTop)*ta-.01,z0-proj*tb,z0-proj*ta,rod)}}
}
