import{t as l,O as z0,g as no,h as xi,a as Bi,j as yi,o as ki,D as Ei,k as Qi,m as Ci,l as Mi,u as Di}from"./playlist-CHgy2rN3.js";import{l as Jo,v as Ke,m as Un,s as ka,t as Ii,a as Fi}from"./universe-Bu0Yc96b.js";import{c as Si,D as Ui,i as Ri,y as Ti,E as zi,z as Is,v as Ni,I as Vi,e as Li}from"./io-Ba77_fjv.js";import{b as Gi,B as Yi,h as Pi,H as Hi,D as Oi,a as Ji,c as N0,d as V0,e as Jn,f as Wn,L as Wi,g as Ki,O as Zi,i as qi,j as ji,k as Xi}from"./shaders-COucBNfa.js";import{M as Uo,V as Ge,a9 as $i,a8 as _i,P as er,ag as Yn,f as C0,B as Bn,_ as tr,p as Ht,d as Mo,j as or,bl as nr,at as ar,am as sr,ax as L0,aw as ir,av as rr,bm as lr,ay as cr,D as dr,aP as rn,a as hr,an as c0,l as Ar,ak as ur,x as pr,ao as fr,a0 as gr,ah as mr}from"./three.module-CM1T1ecy.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-BlTxHScW.js";function wr(e){const o=e.connectionContact,t=[...new Set([o?.email,...o?.emails??[]].filter(s=>typeof s=="string"&&/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(s)))];if(!t.length)return null;const n=document.createElement("div");n.className="mind-email-card",n.style.cssText="display:flex;flex-direction:column;gap:4px;padding:8px 0;font-size:12px;overflow-wrap:anywhere";const a=document.createElement("b");a.textContent=l("E-Mail-Adressen","Email addresses"),n.append(a);for(const s of t){const r=document.createElement("a");r.textContent=s,r.href="mailto:"+s,r.style.color="var(--accent)",n.append(r)}return n}let Kn;const Zn=e=>e==="http_403"?l("Gmail-Berechtigung fehlt. Die E-Mail ist weiterhin ungelesen.","Gmail permission missing. The email remains unread."):e==="no_unread"?l("Keine ungelesene E-Mail mehr vorhanden.","No unread email remains."):e==="no_text_preview"?l("Keine sichere Textvorschau verfügbar.","No safe text preview available."):l("Gmail-Verbindung prüfen. Lesestatus nicht bestätigt.","Check Gmail connection. Reading status not confirmed.");async function vr(e,o){if(Kn?.open)return;const t=document.createElement("dialog");Kn=t,t.style.cssText="width:min(480px,calc(100vw - 28px));max-height:76dvh;padding:18px;border:1px solid #53637e;border-radius:14px;background:#111827;color:#edf2fa;font:14px/1.5 system-ui;box-shadow:0 12px 60px #000b;overflow:auto;box-sizing:border-box",t.setAttribute("aria-label",l("E-Mail von ","Email from ")+o);const n=document.createElement("div");n.style.cssText="display:flex;justify-content:space-between;align-items:center;gap:12px";const a=document.createElement("b");a.textContent=l("E-Mail von ","Email from ")+o;const s=document.createElement("button");s.type="button",s.textContent="×",s.setAttribute("aria-label",l("Schließen","Close")),s.style.cssText="background:none;border:0;color:inherit;font:25px system-ui;cursor:pointer",s.onclick=()=>t.close(),n.append(a,s);const r=document.createElement("h3");r.style.cssText="font-size:16px;margin:12px 0 4px;overflow-wrap:anywhere";const i=document.createElement("div");i.style.cssText="font-size:11px;opacity:.65;overflow-wrap:anywhere";const c=document.createElement("div");c.style.cssText="white-space:pre-wrap;overflow-wrap:anywhere;margin:16px 0;max-height:45dvh;overflow:auto;user-select:text";const d=document.createElement("div");d.style.cssText="font-size:11px;opacity:.78",d.setAttribute("aria-live","polite");const h=document.createElement("button");h.type="button",h.hidden=!0,h.textContent=l("Gelesen-Markierung erneut versuchen","Retry marking as read"),h.style.cssText="margin-top:8px;padding:7px 10px;border:1px solid #53637e;border-radius:7px;background:transparent;color:inherit;cursor:pointer";const w=document.createElement("button");w.type="button",w.hidden=!0,w.textContent=l("Weitere ungelesene E-Mail","Next unread email"),w.style.cssText=h.style.cssText,t.append(n,r,i,c,d,h,w),document.body.append(t),t.addEventListener("close",()=>{t.remove(),Kn===t&&(Kn=void 0)}),t.addEventListener("click",p=>{p.target===t&&t.close()}),t.addEventListener("keydown",p=>p.stopPropagation()),t.showModal();const x=async(p,y)=>{const T=await fetch("/api/email/preview",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({action:p,id:e,ticket:y})});if(!T.ok)throw Error();return T.json()};async function g(p){h.hidden=!0,d.textContent=l("Wird als gelesen markiert …","Marking as read …");try{const y=await x("mark",p);if(!t.open)return;y.ok?(d.textContent=l("Als gelesen markiert.","Marked as read."),w.hidden=!1):(d.textContent=Zn(y.error),h.hidden=!1,h.onclick=()=>void g(p))}catch{d.textContent=Zn(),h.hidden=!1,h.onclick=()=>void g(p)}}async function u(){h.hidden=!0,w.hidden=!0,d.textContent="",r.textContent="",i.textContent="",c.textContent=l("E-Mail wird geladen …","Loading email …");try{const p=await x("open");if(!t.open)return;if(!p.ok||!p.ticket){c.textContent=Zn(p.error);return}r.textContent=p.subject||l("(Kein Betreff)","(No subject)"),i.textContent=[p.from,p.date].filter(Boolean).join(" · "),c.textContent=(p.text??"")+(p.truncated?`

`+l("[Vorschau gekürzt]","[Preview shortened]"):""),c.scrollTop=0;const y=p.ticket;requestAnimationFrame(()=>requestAnimationFrame(()=>{t.open&&document.visibilityState==="visible"?g(y):t.open&&(h.hidden=!1,h.onclick=()=>void g(y))}))}catch{c.textContent=Zn()}}w.onclick=()=>void u(),u()}const br=["whatsapp","email","telegram","linkedin"],Fs=new Map;function Ea(e,o){const t=new Map;if(o&&typeof o=="object"&&!Array.isArray(o))for(const[n,a]of Object.entries(o))typeof a=="number"&&Number.isInteger(a)&&a>0&&a<=9999&&t.set(n,a);Fs.set(e,t)}function Ss(e){return br.flatMap(o=>{const t=Fs.get(o)?.get(e)??0;return t>0?[{channel:o,count:t}]:[]})}const qn=e=>Ss(e).reduce((o,t)=>o+t.count,0);let Ja;function xr(){Ja||typeof EventSource>"u"||(Ja=new EventSource("/api/messages/events"),Ja.onmessage=e=>{try{const o=JSON.parse(e.data);for(const t of["whatsapp","email"]){const n=o[t];Ea(t,n?.connected?n.unread:{})}}catch{}})}let G0=!1;function Br(){if(G0)return;G0=!0,xr();const e=async()=>{try{const o=await fetch("/api/email/unread",{cache:"no-store"});if(!o.ok)throw Error();const t=await o.json();Ea("email",t.connected?t.unread:{})}catch{Ea("email",{})}};e(),setInterval(()=>void e(),8e3)}const jn=e=>'<svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">'+e+"</svg>",yr={whatsapp:{name:"WhatsApp",bg:"#16884c",edge:"#9de8ad",icon:jn('<path d="M10 3a7 7 0 0 0-6 10.5L3 17l3.5-.9A7 7 0 1 0 10 3z"/><path d="M7 6.8c-2 2 3.8 7.8 6 5.8l-1.6-1.5-1.1.6-2-2 .6-1.2z"/>')},email:{name:"E-Mail",bg:"#53637e",edge:"#c5d6ef",icon:jn('<rect x="2.5" y="4.5" width="15" height="11" rx="1.5"/><path d="m3 5.5 7 5.2 7-5.2"/>')},telegram:{name:"Telegram",bg:"#247ea7",edge:"#a1dfff",icon:jn('<path fill="currentColor" stroke="none" d="M2 9.5 17 3.8 14.1 16l-4.3-3.5-2.5 2 .3-4.2 7.1-4.5-8.8 3.5z"/>')},linkedin:{name:"LinkedIn",bg:"#0a66c2",edge:"#a5ceff",icon:jn('<path stroke-width="2.1" d="M5 8v7m4-7v7m0-4.5c0-3.4 6-3.7 6 0V15"/><circle fill="currentColor" stroke="none" cx="5" cy="5" r="1.2"/>')}};function kr(e,o){const t=document.createElement("div");t.className="mind-message-markers",t.style.cssText="position:absolute;inset:0;pointer-events:none",e.append(t);const n=new Map;return a=>{const s=new Set;for(const r of a){const i=Ss(r.id);for(const[c,{channel:d,count:h}]of i.entries()){const w=r.id+"|"+d,x=yr[d];s.add(w);let g=n.get(w);if(!g){const p=document.createElement("button");p.type="button",p.className="mind-message-planet",p.dataset.channel=d,p.style.cssText="position:absolute;left:0;top:0;width:16px;height:16px;padding:0;display:grid;place-items:center;border-radius:50%;border:1px solid "+x.edge+";color:white;background:"+x.bg+";pointer-events:auto;cursor:pointer;box-shadow:0 1px 5px #000a",p.addEventListener("pointerdown",y=>y.stopPropagation()),p.addEventListener("click",y=>{y.stopPropagation(),d==="email"?vr(r.id,r.name):o(r.id)}),t.append(p),g={el:p,sig:""},n.set(w,g)}const u=r.name+"|"+h;if(g.sig!==u){g.sig=u,g.el.innerHTML=x.icon;const p=x.name+" · "+r.name+" · "+h+l(" ungelesen"," unread");g.el.title=p,g.el.setAttribute("aria-label",p);const y=document.createElement("span");y.textContent=String(h),y.style.cssText="position:absolute;left:11px;top:-6px;background:"+x.bg+";border:1px solid "+x.edge+";border-radius:8px;min-width:12px;padding:0 2px;font:600 9px/12px system-ui",g.el.append(y)}g.el.style.display=r.visible?"grid":"none",r.visible&&(g.el.style.transform="translate("+Math.round(r.x-8+(c-(i.length-1)/2)*27)+"px,"+Math.round(r.y-Math.max(5,r.radius)-19)+"px)")}}for(const[r,i]of n)s.has(r)||(i.el.remove(),n.delete(r))}}const Er=`
// Front radius, age, residual impulse, Vox type. Uniform is zero at rest.
uniform vec4 uHoleImpulse;
vec3 ggAcceleration(vec3 x,float l2){
  float rr=max(dot(x,x),0.025);
  return -0.735*l2*x/(rr*rr*sqrt(rr));
}
// Finite-lived, differentially advected patches. Short angular
// correlations and warped radial coordinates prevent full annuli.
// Four noise evaluations per epoch instead of seven. Filter the
// compressed far-side image at its source, retaining coarse bright knots.
vec3 ggField(float r,vec2 orbital,float v,float age,float id,float blur){
  float omega=1.2332376*inversesqrt(max(r,1.15))/max(r,1.15);
  float a=-omega*(age+0.65)+0.4*log(max(r,0.9));
  float cs=cos(a),sn=sin(a);
  vec2 dir=mat2(cs,sn,-sn,cs)*orbital;
  vec3 q=vec3(dir*(6.9+r*0.5),r*1.50)+vec3(id*2.17,3.8,8.2);
  float warp=noise3(q*0.53);
  q.z+=(warp-0.5)*2.65;
  q.xy+=vec2(warp-0.5,0.5-warp)*0.8;
  float n=noise3(q*mix(1.0,0.72,blur)+vec3(v*0.14,0.0,v*0.24));
  float f=noise3(q*mix(2.15,1.10,blur)+vec3(2.4,8.3,1.2+v*0.7));
  float c=noise3(vec3(dir*mix(12.0,7.5,blur),r*mix(7.0,3.8,blur))+vec3(id*1.73,3.1,5.2));
  return vec3(n,f,c);
}
vec4 ggMaterial(vec3 x,float t,float blur){
  float r=length(x.xz);
  float torn=0.0;
  // Backtrace material into the disk before the pressure impulse. Thus
  // the lensed image and the direct image show the SAME moving gas.
  if(uHoleImpulse.z>0.001&&r>1.10){
    float age=uHoleImpulse.y;
    float passed=smoothstep(r-0.8,r+0.20,uHoleImpulse.x);
    float a=atan(x.z,x.x)-0.58*age/max(r,1.15);
    float lobes=0.5+0.5*sin(a*7.0+1.6*sin(a*3.0+age*0.9)+r*2.7);
    float fingers=0.5+0.5*sin(a*13.0-r*3.0+age);
    float strand=pow(lobes,3.0)*(0.35+0.65*fingers);
    float shove=uHoleImpulse.z*passed*smoothstep(1.18,2.65,r);
    float drift=min(age*2.3,1.55);
    float displaced=shove*drift*(0.15+1.55*strand);
    x.xz*=max(0.85,r-displaced)/r;
    x.y-=shove*0.045*sin(a*7.0+r*2.0)*strand;
    torn=shove*strand;
    r=length(x.xz);
  }
  if(r<1.04||r>3.45||abs(x.y)>0.22)return vec4(0.0);
  float thickness=0.027+0.010*r;
  float v=x.y/thickness;
  if(abs(v)>3.0)return vec4(0.0);
  vec2 orbital=x.xz/r;
  float age=mod(t,1.8), phase=floor(t/1.8);
  vec3 field=mix(ggField(r,orbital,v,age+1.8,mod(phase-1.0,64.0),blur),ggField(r,orbital,v,age,mod(phase,64.0),blur),smoothstep(0.0,1.8,age));
  float n=mix(field.x,0.52,blur*0.35);
  float f=mix(field.y,0.53,blur*0.48);
  float c=mix(field.z,0.48,blur*0.30);
  float hot=smoothstep(0.31,0.73,n*0.55+f*0.45);
  float clump=smoothstep(0.56,0.82,c);
  float height=0.50+clump*0.55;
  float surface=exp(-v*v);
  float vv=(abs(v)-height)/0.42;
  float raised=exp(-vv*vv);
  float edge=smoothstep(1.04,1.27,r)*(1.0-smoothstep(2.85,3.45,r));
  float heat=1.0-smoothstep(1.35,3.45,r);
  // Dense continuous inner disk; irregular local contrast rather than gaps
  // that project into full concentric dark bands.
  float sheet=edge*surface*(0.43+0.85*n*n)*(1.0+1.25*heat);
  float body=edge*raised*clump*1.25;
  float density=sheet+body;
  vec3 cold=mix(vec3(0.44,0.33,0.25),vec3(0.85,0.83,0.79),heat);
  vec3 amber=vec3(1.0,0.84,0.69);
  vec3 white=vec3(1.0,0.99,0.965);
  vec3 color=mix(mix(cold,amber,smoothstep(0.12,0.65,n)),white,clamp(0.72*heat+0.35*hot,0.0,1.0));
  float rim=4.0*clump*(1.0-clump);
  vec3 emiss=sheet*color*(0.70+0.55*hot+1.25*heat);
  emiss+=body*mix(vec3(0.48,0.32,0.23),vec3(0.79,0.76,0.70),heat)*(0.65+heat*0.45);
  emiss+=edge*raised*rim*white*hot*(0.48+1.85*heat);
  // A faint warm filament carried by the existing turbulent field.
  // Preserve the ivory-white disk and its luminosity, without a dark ring.
  float rribbon=r-2.67+(n-0.5)*0.46+(f-0.5)*0.18;
  float width=0.075+0.07*n;
  float redRibbon=exp(-rribbon*rribbon/(width*width));
  float warmth=redRibbon*(0.15+0.32*smoothstep(0.15,0.82,f));
  emiss*=mix(vec3(1.0),vec3(1.0,0.77,0.64),warmth);
  emiss+=density*redRibbon*vec3(1.0,0.91,0.82)*0.06;
  if(torn>0.001){
    // Expanding filaments thin out, with momentary hot leading edges.
    float stretch=1.0-0.52*torn;
    vec3 flash=uHoleImpulse.w>1.5?vec3(1.0,0.80,0.57):vec3(0.78,0.90,1.0);
    emiss=(emiss+density*flash*torn*0.48)*stretch;
    density*=stretch;
  }
  return vec4(density,emiss/max(density,0.0001));
}
vec4 gargantuaExperiment(vec2 p,float d){
  vec3 plane=vPal1*p.x+vPal2*p.y;
  vec3 vel=normalize(plane-vL);
  float eyeR=length(vL);
  float b=length(cross(vL,vel));
  if(b>4.5+2.0*uHoleImpulse.z&&eyeR>7.5)return vec4(0.0);
  // Start at the outer integration sphere; rays outside it carry no disk light.
  float proj=dot(vL,vel), disc=proj*proj-dot(vL,vL)+56.25;
  if(eyeR>7.5&&disc<=0.0)return vec4(0.0);
  // Advance cheaply across empty space; keep the ray curvature integral.
  float start=eyeR>7.5?max(0.0,-proj-sqrt(max(0.0,disc))):0.0;
  vec3 x=vL+vel*start;
  float l2=dot(cross(x,vel),cross(x,vel));
  float t=uTime*0.58;
  vec3 col=vec3(0.0);float tr=1.0;float captured=0.0;
  float travelledAngle=0.0;
  float l=sqrt(l2);
  for(int j=0;j<240;j++){
    float rr=length(x);
    if(rr<0.50){captured=1.0;break;}
    if(rr>7.55&&dot(x,vel)>0.0)break;
    float stepLen=clamp(rr*0.12,0.022,0.32);
    if(abs(x.y)<0.28+0.20*abs(vel.y)&&rr<3.75+2.0*uHoleImpulse.z)stepLen=min(stepLen,0.090);
    vec3 accel=ggAcceleration(x,l2);
    vec3 nx=x+vel*stepLen+0.5*accel*stepLen*stepLen;
    vec3 nv=vel+0.5*(accel+ggAcceleration(nx,l2))*stepLen;
    // Two-point Gaussian quadrature, with continuously weighted samples.
    // Avoid snapping the sample to the midplane on crossings (banding).
    travelledAngle+=l*stepLen/max(dot(x,x),0.025);
    float yy=0.5*(x.y+nx.y);
    if(abs(yy)<0.23+0.5*abs(nx.y-x.y)&&min(length(x.xz),length(nx.xz))<3.65+2.0*uHoleImpulse.z){
      // The far-side image is compressed by bending. Filter progressively
      // along the ray; direct foreground remains textured.
      float blur=smoothstep(1.05,2.75,travelledAngle)*0.85;
      int samples=abs(nx.y-x.y)>0.055?2:1;
      for(int g=0;g<2;g++){
        if(g>=samples)break;
        float f=samples==1?0.5:(g==0?0.211324865:0.788675135);
        vec4 gas=ggMaterial(mix(x,nx,f),t,blur);
        if(gas.x>0.0001){
          float op=1.0-exp(-gas.x*stepLen*4.8/float(samples));
          col+=tr*op*gas.yzw;
          tr*=1.0-op;
        }
      }
    }
    x=nx;vel=nv;
    if(tr<0.008)break;
  }
  // Camera-like soft highlight rolloff. No painted lens arc.
  float peak=max(col.r,max(col.g,col.b));
  float mapped=1.0-exp(-peak*1.52);
  col*=mapped/max(peak,0.0001);
  return vec4(col,max(1.0-tr,captured));
}
`,Qr=`
vec3 ggAcceleration(vec3 x,float l2){
  float rr=max(dot(x,x),0.025);
  return -0.645*l2*x/(rr*rr*sqrt(rr));
}
// Finite-lived, differentially advected patches. Short angular
// correlations and warped radial coordinates prevent full annuli.
vec3 ggField(float r,float angle,float v,float age,float id){
  float omega=pow(1.15/max(r,1.15),1.5);
  float a=angle-omega*(age+0.65)+0.4*log(max(r,0.9));
  vec2 dir=vec2(cos(a),sin(a));
  vec3 q=vec3(dir*(5.8+r*0.4),r*2.15)+vec3(id*2.17,3.8,8.2);
  float warp=noise3(q*0.53);
  q.z+=(warp-0.5)*2.0+0.38*(noise3(q*1.35+7.1)-0.5);
  q.xy+=vec2(noise3(q*0.72+3.1),noise3(q*0.74+9.3))*0.85;
  float n=noise3(q+vec3(v*0.14,0.0,v*0.24));
  float f=noise3(q*2.15+vec3(2.4,8.3,1.2+v*0.7));
  float c=noise3(vec3(dir*12.0,r*7.0)+vec3(id*1.73,3.1,5.2));
  return vec3(n,f,c);
}
vec4 ggMaterial(vec3 x,float t,float blur){
  float r=length(x.xz);
  if(r<0.92||r>4.5||abs(x.y)>0.26)return vec4(0.0);
  float thickness=0.025+0.013*r;
  float a=atan(x.z,x.x);
  float v=x.y/thickness;
  float age=mod(t,1.8), phase=floor(t/1.8);
  vec3 field=mix(ggField(r,a,v,age+1.8,mod(phase-1.0,64.0)),ggField(r,a,v,age,mod(phase,64.0)),smoothstep(0.0,1.8,age));
  // Filter high-frequency density where the curved image compresses it
  // below a pixel. Same plasma, different effective ray footprint.
  float n=mix(field.x,0.52,blur*0.68);
  float f=mix(field.y,0.53,blur*0.88);
  float c=mix(field.z,0.48,blur*0.72);
  float hot=smoothstep(0.31,0.73,n*0.55+f*0.45);
  float clump=smoothstep(0.56,0.82,c);
  float height=0.50+clump*0.55;
  float surface=exp(-v*v);
  float raised=exp(-pow((abs(v)-height)/0.42,2.0));
  float edge=smoothstep(0.92,1.13,r)*(1.0-smoothstep(3.55,4.5,r));
  float heat=exp(-max(0.0,r-1.0)*0.82);
  float sheet=edge*surface*(0.15+1.35*n*n)*(1.0+0.85*heat);
  float body=edge*raised*clump*1.25;
  float density=sheet+body;
  vec3 cold=mix(vec3(0.39,0.23,0.15),vec3(0.76,0.61,0.48),heat);
  vec3 amber=vec3(1.0,0.84,0.69);
  vec3 white=vec3(1.0,0.99,0.965);
  vec3 color=mix(mix(cold,amber,smoothstep(0.12,0.65,n)),white,smoothstep(0.20,0.79,hot+heat*0.48));
  float rim=4.0*clump*(1.0-clump);
  vec3 emiss=sheet*color*(0.76+0.90*hot+0.85*heat);
  emiss+=body*vec3(0.48,0.32,0.23)*(0.55+heat*0.45);
  emiss+=edge*raised*rim*white*hot*(0.48+1.85*heat);
  return vec4(density,emiss/max(density,0.0001));
}
vec4 gargantuaExperiment(vec2 p,float d){
  vec3 plane=vPal1*p.x+vPal2*p.y;
  vec3 vel=normalize(plane-vL);
  float eyeR=length(vL);
  float b=length(cross(vL,vel));
  if(b>6.8&&eyeR>7.5)return vec4(0.0);
  // Start at the outer integration sphere; rays outside it carry no disk light.
  float proj=dot(vL,vel), disc=proj*proj-dot(vL,vL)+56.25;
  if(eyeR>7.5&&disc<=0.0)return vec4(0.0);
  // Advance cheaply across empty space; keep the ray curvature integral.
  float start=eyeR>7.5?max(0.0,-proj-sqrt(max(0.0,disc))):0.0;
  vec3 x=vL+vel*start;
  float l2=dot(cross(x,vel),cross(x,vel));
  float t=uTime*0.58;
  vec3 col=vec3(0.0);float tr=1.0;float captured=0.0;
  float travelledAngle=0.0;
  for(int j=0;j<240;j++){
    float rr=length(x);
    if(rr<0.44){captured=1.0;break;}
    if(rr>7.55&&dot(x,vel)>0.0)break;
    float stepLen=clamp(rr*0.12,0.022,0.32);
    if(abs(x.y)<0.34+0.20*abs(vel.y)&&rr<4.8)stepLen=min(stepLen,0.090);
    vec3 accel=ggAcceleration(x,l2);
    vec3 nx=x+vel*stepLen+0.5*accel*stepLen*stepLen;
    vec3 nv=vel+0.5*(accel+ggAcceleration(nx,l2))*stepLen;
    // Two-point Gaussian quadrature, with continuously weighted samples.
    // Avoid snapping the sample to the midplane on crossings (banding).
    travelledAngle+=length(cross(x,vel))*stepLen/max(dot(x,x),0.025);
    float yy=0.5*(x.y+nx.y);
    if(abs(yy)<0.27+0.5*abs(nx.y-x.y)){
      // The far-side image is compressed by bending. Filter progressively
      // along the ray; direct foreground remains textured.
      float blur=smoothstep(1.05,2.75,travelledAngle)*0.95;
      int samples=abs(nx.y-x.y)>0.035?2:1;
      for(int g=0;g<2;g++){
        if(g>=samples)break;
        float f=samples==1?0.5:(g==0?0.211324865:0.788675135);
        vec4 gas=ggMaterial(mix(x,nx,f),t,blur);
        if(gas.x>0.0001){
          float op=1.0-exp(-gas.x*stepLen*4.8/float(samples));
          col+=tr*op*gas.yzw;
          tr*=1.0-op;
        }
      }
    }
    x=nx;vel=nv;
    if(tr<0.008)break;
  }
  // Camera-like soft highlight rolloff. No painted lens arc.
  float peak=max(col.r,max(col.g,col.b));
  float mapped=1.0-exp(-peak*1.52);
  col*=mapped/max(peak,0.0001);
  return vec4(col,max(1.0-tr,captured));
}
`,Wo="planer",Us=["Kanzler","Planer","Optio","Adjutant"],Rs=Us.join("|"),Cr=new RegExp("^(?:(?:hey|hallo|ok(?:ay)?|lieber|herr)[,\\s]+|(?:sag(?:e)?|frag(?:e)?|ruf)\\s+(?:bitte\\s+)?(?:dem|den)\\s+)?(?:"+Rs+")(?=$|[\\s,.:;!?–—-])","iu"),Mr=new RegExp("\\b(?:sag(?:e)?|frag(?:e)?|ruf)\\s+(?:bitte\\s+)?(?:dem|den)\\s+(?:"+Rs+")\\b","iu");function Ts(e){return Cr.test(e.trim())||Mr.test(e)}const Fe=(e,o,t)=>{const n=document.createElement(e);return n.className=o,t!==void 0&&(n.textContent=t),n},fn=e=>{if(!e)return"";const o=new Date(e);return Number.isNaN(+o)?"":o.toLocaleDateString(Jo(),{day:"numeric",month:"long",year:"numeric"})},ua=(e,o=0)=>e===void 0?"–":e.toLocaleString(Jo(),{maximumFractionDigits:o});let Y0="",co="";function Dr(e,o){const t=o.node.best;if(t?.top)return{e:t.top,runners:t.runners??[],from:o.node};let n=o.children.slice();for(let a=0;a<4&&n.length;a++){const s=[];for(const r of n){const i=e.bodies[r];if(i){if(i.node.best?.top)return{e:i.node.best.top,runners:i.node.best.runners??[],from:i.node};s.push(...i.children)}}n=s}for(let a=o.path.length-2;a>=0;a--){const s=e.bodies[e.byId.get(o.path[a].id)??-1];if(s?.node.best?.top)return{e:s.node.best.top,runners:s.node.best.runners??[],from:s.node}}return null}function Ir(e){const o=e.e,t=Fe("div","nc-best");return t.append(Fe("span","nc-best-label",l("Beste Strategie","Best strategy")),Fe("span","nc-best-name",o.name)),o.profitEur!==void 0&&t.append(Fe("b",o.profitEur>=0?"up":"down",(o.profitEur>=0?"+":"")+ua(o.profitEur)+" "+(o.unit??"€"))),t}const Wa=(e,o)=>{const t=Fe("ul","nc-list");for(const n of e){const[a,s]=n.split("→").map(i=>i.trim()),r=Fe("li","");r.append(Fe("span","nc-sign",o),Fe("span","nc-finding",a)),s&&r.append(Fe("span","nc-todo",s)),t.append(r)}return t};function Fr({u:e,b:o,kind:t,running:n,path:a,blockers:s,runs:r,link:i,close:c,go:d,openCard:h,ok:w,files:x,shown:g}){const u=o.node,p=u.blocker;Y0!==o.id&&(Y0=o.id,co="");const y=[c,Fe("div","nc-kind"+(n?" running":""),t.split(" · ").filter((B,R,H)=>H.findIndex(O=>O.toLowerCase()===B.toLowerCase())===R).join(" · ")),Fe("h2","nc-title",u.title)];if(a&&(a.classList.add("nc-path"),y.push(a)),g){const B=Fe("div","nc-shown"),R=Fe("div","nc-shown-head"),H=Fe("button","nc-shown-name",g.path);H.type="button",H.title=l("Ansehen","View"),H.onclick=()=>g.view();const O=Fe("button","nc-shown-hide",l("Ausblenden","Dismiss"));if(O.type="button",O.onclick=()=>{O.disabled=!0,g.hide()},R.append(Fe("span","nc-say-label",l("Zeigt dir","Shows you")),H,O),B.append(R),g.note&&B.append(Fe("div","nc-shown-note",g.note)),/\.(png|jpe?g|gif|webp|svg)$/i.test(g.path)){const ee=document.createElement("img");ee.className="nc-shown-prev",ee.src=g.raw,ee.alt=g.path,ee.onclick=()=>g.view(),B.append(ee)}else if(/\.pdf$/i.test(g.path)){const ee=document.createElement("iframe");ee.className="nc-shown-prev",ee.src=g.raw+"#view=FitH",ee.title=g.path,B.append(ee)}y.push(B)}const T=Fe("div","nc-say");let D="";if(p){const B=(p.question?.trim()||p.text).replace(/^Anfrage:\s*/i,""),R=B.search(/\s(Empfehlung|Recommendation):\s/i);T.classList.add("ask"),T.append(Fe("span","nc-say-label",l("Anliegen","Matter")),document.createTextNode(R>0?B.slice(0,R):B));const H=p.recommendation?.trim()||(R>0?B.slice(R).replace(/^\s(Empfehlung|Recommendation):\s*/i,""):"");H&&T.append(Fe("span","nc-rec",H)),D=[fn(p.at)&&l("seit ","since ")+fn(p.at),p.by&&l("gemeldet von ","reported by ")+p.by].filter(Boolean).join(" · ")}else if(u.okNext?.text&&!/^(nichts|nothing|-|–|keine?)\.?$/i.test(u.okNext.text.trim()))T.append(Fe("span","nc-say-label",l("Nächster Schritt","Next step")),document.createTextNode(u.okNext.text)),D=[fn(u.okNext.at)&&l("seit ","since ")+fn(u.okNext.at),u.okNext.by&&l("von ","by ")+u.okNext.by].filter(Boolean).join(" · ");else if(u.summary){const B=u.summary.trim(),R=B.search(/(?<=[.!?])\s/);T.append(document.createTextNode(R>40&&R<240?B.slice(0,R):B.length>240?B.slice(0,240).trimEnd()+" …":B)),D=fn(u.lastWorkedAt)?l("zuletzt bearbeitet ","last worked on ")+fn(u.lastWorkedAt):""}T.childNodes.length&&y.push(T),y.push(...r);const M=Dr(e,o);M&&y.push(Ir(M)),D&&y.push(Fe("div","nc-meta",D));const S=s.filter(B=>!(B instanceof HTMLElement&&B.classList.contains("blocker")&&!B.classList.contains("soft"))),I=[],k=u.todos?.pos??[],U=u.todos?.neg??[],Y=u.openPoints??[];k.length&&I.push({id:"plus",label:l("Plus","Plus"),count:k.length,tone:"up",body:()=>Wa(k,"+")}),U.length&&I.push({id:"minus",label:l("Minus","Minus"),count:U.length,tone:"down",body:()=>Wa(U,"−")}),Y.length&&I.push({id:"open",label:l("Offen","Open"),count:Y.length,body:()=>Wa(Y,"·")}),S.length&&I.push({id:"orbit",label:l("Anliegen im Orbit","Matters in orbit"),count:S.length,tone:"down",body:()=>{const B=Fe("div","nc-orbit");return B.append(...S),B}}),M&&I.push({id:"strategy",label:l("Strategie","Strategy"),count:1+M.runners.length,body:()=>{const B=Fe("div","nc-runners"),R=M.e,H=O=>O.profitEur===void 0?"–":(O.profitEur>=0?"+":"")+ua(O.profitEur)+" "+(O.unit??"€");if([R,...M.runners].forEach((O,ee)=>{const ge=Fe("div","nc-runner");ge.append(Fe("span","nc-rank",String(ee+1)),Fe("span","nc-runner-name",O.name),Fe("b",O.profitEur!==void 0&&O.profitEur<0?"down":"up",H(O))),B.append(ge)}),B.append(Fe("p","nc-basis",[`Sharpe ${ua(R.sharpe,2)}`,l("Rückgang ","Drawdown ")+(R.maxDdPct===void 0?"–":ua(Math.abs(R.maxDdPct),1)+" %"),l("Vorwärtstest ","Forward test ")+(R.forward==="ja"?l("bestätigt","confirmed"):R.forward==="nein"?l("nein","no"):l("offen","open"))].join(" · "))),M.from.id!==o.id){const O=Fe("button","nc-best-src",l("Wertung von ","Ranking from ")+M.from.title);O.type="button",O.onclick=()=>d(M.from.id),B.append(O)}return R.basis&&B.append(Fe("p","nc-basis",l("Grundlage Platz 1: ","Basis of place 1: ")+R.basis)),B}}),u.summary&&(p||u.okNext?.text||u.summary.length>240)&&I.push({id:"about",label:l("Überblick","Overview"),body:()=>Fe("p","nc-about",u.summary)}),o.children.length&&I.push({id:"kids",label:l("Orbit","Orbit"),count:o.children.length,body:()=>{const B=Fe("div","nc-kids");for(const R of o.children.slice(0,40)){const H=e.bodies[R];if(!H)continue;const O=Fe("button","nc-kid"+(H.blockIn?" ask":""),H.node.title);O.type="button",O.onclick=()=>d(H.id),B.append(O)}return B.append(Fe("div","nc-meta",l(`${o.desc} insgesamt`,`${o.desc} in total`))),B}});const f=Fe("div","nc-foot"),b=Fe("div","nc-acts");if(w){const B=Fe("button","nc-ok",l("OK","OK"));B.type="button",B.title=l("OK geben: ","Give OK: ")+(u.okNext?.text??""),B.onclick=()=>{B.disabled=!0,B.textContent=l("OK gegeben","OK given"),w()},b.append(B)}if(x){const B=Fe("button","nc-open nc-files",l("Dateien","Files")+" · "+x.count);B.type="button",B.title=l("Dateien im Ordner dieses Knotens ansehen","View the files in this node’s folder"),B.onclick=()=>x.open(),b.append(B)}if(h){const B=Fe("button","nc-open",l("Öffnen","Open"));B.type="button",B.title=l("Volle Karte: OK, Nachricht an den Bot, Details","Full card: OK, message the bot, details"),B.onclick=()=>h(),b.append(B)}if(I.length){const B=Fe("button","nc-more","");B.type="button";const R=Fe("div","nc-panel"),H=Fe("div","nc-tabs"),O=Fe("div","nc-pane");H.setAttribute("role","tablist"),R.append(H,O);const ee=()=>{const ge=!!co&&I.some(E=>E.id===co);B.setAttribute("aria-expanded",String(ge)),B.classList.toggle("on",ge),B.replaceChildren(Fe("span","",l("Details","Details")),Fe("span","nc-caret","")),R.hidden=!ge,ge&&(H.replaceChildren(...I.map(E=>{const v=Fe("button","nc-tab"+(E.id===co?" on":"")+(E.tone?" "+E.tone:""));return v.type="button",v.setAttribute("role","tab"),v.setAttribute("aria-selected",String(E.id===co)),v.append(document.createTextNode(E.label)),E.count!==void 0&&v.append(Fe("i","",String(E.count))),v.onclick=()=>{co=E.id,ee()},v})),O.replaceChildren(I.find(E=>E.id===co).body()))};B.onclick=()=>{co=co?"":I[0].id,ee(),co&&requestAnimationFrame(()=>R.scrollIntoView({block:"nearest",behavior:"smooth"}))},ee(),b.append(B),f.append(b,i),y.push(f,R)}else f.append(b,i),y.push(f);return y}const zs=(e,o)=>e.left<o.right&&e.right>o.left&&e.top<o.bottom&&e.bottom>o.top,Ns=(e,o,t,n=20)=>({left:e-t/2,top:o,right:e+t/2,bottom:o+n});function Sr(e,o,t,n,a,s,r,i,c,d){const h=n/2,w=Math.min(64,Math.max(3,t)),x=10;if(n>a-2*x)return null;const g=e<i?-1:1,u=o<c?-1:1;let p=null,y=-1;for(const T of[22,44,72,108,155,220,310,430])for(const[D,M]of[[g,0],[-g,0],[g,u],[-g,u],[0,u],[g,-u],[-g,-u],[0,-u]]){y++;const S=e+D*(w+h+T),I=o-10+M*(w+T),k=Math.max(h+x,Math.min(a-h-x,S)),U=Math.max(x,Math.min(s-x-20,I)),Y=Ns(k,U,n);if(r.some(ee=>zs(Y,ee)))continue;const f=Math.max(Y.left,Math.min(Y.right,e)),b=Math.max(Y.top,Math.min(Y.bottom,o)),B=f-e,R=b-o,H=Math.hypot(B,R);if(H<w+7)continue;const O=H+(y===d?-18:0)+Math.abs(k-S)*.12+Math.abs(U-I)*.12;(!p||O<p.score)&&(p={x:k,y:U,rect:Y,choice:y,score:O,leader:{x:e+B/H*w,y:o+R/H*w,endX:f,endY:b}})}return p}function Ur(e){const o=e.connectionProfile;if(!o?.headline&&!o?.bio)return null;const t=document.createElement("div");if(t.className="person-bio",t.style.cssText="font-size:13px;line-height:1.55;margin:10px 0",o.headline){const n=document.createElement("strong");n.textContent=o.headline,t.append(n)}if(o.bio){const n=document.createElement("p");n.textContent=o.bio,n.style.cssText="margin:5px 0;opacity:.85",t.append(n)}return t}function Rr(e,o,t){if(!e)return null;const n=new Set(e.edges.filter(i=>!i.primary&&i.type==="FRIEND"&&(i.from===o||i.to===o)).map(i=>i.from===o?i.to:i.from)),a=e.nodes.filter(i=>n.has(i.id)&&(i.type==="Person"||i.id==="owner")).sort((i,c)=>i.title.localeCompare(c.title,l("de","en"))).slice(0,3),s=document.createElement("div");s.className="kids person-friends",s.style.cssText="margin:10px 0;opacity:1;font-size:12px;line-height:1.6";const r=document.createElement("strong");if(r.textContent=l("Freunde · Nähe noch offen","Friends · closeness still open"),s.append(r),!a.length){const i=document.createElement("div");i.textContent=l("Engste Freunde noch nicht bestätigt.","Closest friends not confirmed yet."),i.style.opacity=".65",s.append(i)}for(const i of a){const c=document.createElement("button");c.type="button",c.textContent=i.title,c.style.cssText="display:block;background:none;border:0;color:var(--accent);padding:3px 0;cursor:pointer;text-align:left;font:inherit",c.onclick=()=>t(i.id),s.append(c)}return s}let pa={},fa=!1;const Tr=e=>pa[e]??0,zr=()=>fa;function Nr(e){const o=Tr(e);if(!o)return null;const t=document.createElement("span");return t.className="mind-wa-badge",t.title=o+l(" ungelesene WhatsApp-Nachrichten (sichtbare Chatliste)"," unread WhatsApp messages (visible chat list)"),t.style.cssText="display:inline-flex;align-items:center;gap:3px;margin-left:5px;color:#fff;background:#16884c;border-radius:9px;padding:1px 5px;font:600 10px/14px system-ui;vertical-align:middle",t.innerHTML='<svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 3a7 7 0 0 0-6 10.5L3 17l3.5-.9A7 7 0 1 0 10 3z"/><path d="M7 6.8c-2 2 3.8 7.8 6 5.8l-1.6-1.5-1.1.6-2-2 .6-1.2z"/></svg>',t.append(String(o)),t}let P0=!1;function Vr(){if(P0)return;P0=!0;async function e(){try{const o=await fetch("/api/whatsapp/unread",{cache:"no-store"});if(!o.ok)throw Error();const t=await o.json();fa=!!t.connected,pa=fa?t.unread??{}:{}}catch{fa=!1,pa={}}finally{Ea("whatsapp",pa)}}e(),setInterval(()=>void e(),8e3)}function Lr(e){const o=e.replace(/\D/g,"").replace(/^00/,"");return/^[1-9]\d{6,14}$/.test(o)?"https://web.whatsapp.com/send?phone="+o:null}let _o=null;function H0(){_o=null}function Gr(e,o,t){if(!e)return _o=null,null;if(_o?.id===o&&_o.phone===e)return _o.box;const n=Lr(e);if(!n)return null;const a=document.createElement("div");a.className="mind-wa-chat-card",a.style.cssText="display:flex;flex-direction:column;gap:7px;margin:12px 0;padding:10px 0;border-top:1px solid rgba(127,160,175,.22)";const s=document.createElement("div");s.textContent="WhatsApp",s.style.cssText="font-size:12px;font-weight:600;color:#81dba4";const r=document.createElement("span");r.textContent=e,r.style.cssText="font-size:12px;opacity:.85",s.append(" · ",r);const i=document.createElement("a");i.textContent=l("Chat und Bilder öffnen","Open chat and pictures"),i.href=n,i.target="_blank",i.rel="noopener noreferrer",i.style.cssText="display:block;text-align:center;padding:9px 10px;border:1px solid rgba(79,192,132,.5);border-radius:8px;color:#a6eac0;text-decoration:none;background:rgba(22,136,76,.10);font-size:12px",i.addEventListener("click",x=>{if(x.metaKey||x.ctrlKey||x.shiftKey||x.altKey)return;x.preventDefault();const g=Math.min(560,Math.max(320,screen.availWidth*.42)),u=Math.max(480,screen.availHeight-80);window.open(n,"_blank","popup,noopener,noreferrer,width="+Math.round(g)+",height="+u+",left="+Math.max(0,Math.round(screen.availWidth-g))+",top=32")});const c=document.createElement("div");c.textContent=(zr()?l("Lokale Brücke verbunden. ","Local bridge connected. "):l("Lokale Brücke nicht verbunden. WhatsApp Web in Chrome öffnen. ","Local bridge disconnected. Open WhatsApp Web in Chrome. "))+l("Vorschau nur auf Abruf. Keine dauerhafte Speicherung.","Preview only on request. Nothing is stored permanently."),c.style.cssText="font-size:11px;opacity:.66;line-height:1.4";const d=Nr(o);d&&s.append(d);const h=document.createElement("button");h.type="button",h.textContent=l("Chat hier anzeigen","Show the chat here"),h.dataset.mindWaPreview="1",h.dataset.phone=n.split("phone=")[1],h.dataset.name=t,h.style.cssText="width:100%;padding:8px;border:1px solid rgba(79,192,132,.35);border-radius:8px;color:#a6eac0;background:transparent;cursor:pointer;font-size:12px";const w=document.createElement("div");return w.className="mind-wa-preview-content",w.hidden=!0,w.style.cssText="display:flex;flex-direction:column;gap:7px;max-height:48vh;overflow:auto;overscroll-behavior:contain;color:var(--text);font-size:12px;line-height:1.4",w.style.setProperty("display","none"),h.addEventListener("click",async()=>{w.hidden=!1,w.style.display="flex",h.disabled=!0,w.textContent=l("WhatsApp-Vorschau wird angefragt …","Requesting WhatsApp preview …");const x=async(g,u)=>{const p=await fetch("/api/whatsapp/preview/"+g,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u),cache:"no-store"});if(!p.ok)throw Error(l("Anfrage fehlgeschlagen","Request failed"));return p.json()};try{const{ticket:g}=await x("request",{id:o});for(let u=0;u<22;u++){if(await new Promise(T=>setTimeout(T,2e3)),_o?.id!==o)return;const p=await x("poll",{ticket:g});if(p.state==="pending")continue;if(p.state!=="done"||!p.result?.ok){w.textContent=p.result?.reason??l("Keine Antwort der Erweiterung. WhatsApp Web öffnen und Erweiterung neu laden.","No answer from the extension. Open WhatsApp Web and reload the extension.");return}w.replaceChildren();const y=document.createElement("small");y.textContent=l("Sichtbarer Chat · lokale Momentaufnahme","Visible chat · local snapshot"),w.append(y);for(const T of p.result.messages??[]){const D=document.createElement("div");D.style.cssText="max-width:90%;padding:8px 10px;border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere;align-self:"+(T.out?"flex-end;background:#164734":"flex-start;background:rgba(140,160,180,.14)"),D.append(document.createTextNode(T.text??""));for(const M of T.images??[]){if(typeof M!="string"||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(M))continue;const S=document.createElement("img");S.src=M,S.alt=l("WhatsApp-Bildvorschau","WhatsApp picture preview"),S.style.cssText="display:block;max-width:100%;border-radius:8px;margin-top:5px",D.append(S)}w.append(D)}return}w.textContent=l("Keine Antwort. Bitte die Chrome-Erweiterung aktualisieren und den Chat in WhatsApp Web öffnen.","No answer. Please update the Chrome extension and open the chat in WhatsApp Web.")}catch{w.textContent=l("Vorschau nicht erreichbar. Mind-Server oder Chrome-Erweiterung prüfen.","Preview not reachable. Check the Mind server or the Chrome extension.")}finally{h.disabled=!1}}),a.append(s,i,h,w,c),_o={id:o,phone:e,box:a},a}const O0={sun:0,star:1,planet:2,moon:3,dust:4,person:5,station:6};function Yr(e,o){const t=[],n=new Set;let a=o;for(;a&&!n.has(a);){n.add(a);const s=e.byId.get(a),r=s===void 0?void 0:e.bodies[s];if(!r)break;t.unshift({id:r.id,title:r.node.title}),a=r.node.connectionVia}return t}const Vs=["",l("Innerster Kreis","Inner circle"),l("Freunde","Friends"),l("Weiterer Freundeskreis","Wider circle of friends"),l("Freunde von Freunden","Friends of friends"),l("Alle anderen","Everyone else")];function _t(e,o=0){let t=2166136261^o;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t^=t>>>13,t=Math.imul(t,1540483477),t^=t>>>15,(t>>>0)/4294967296}function wt(e){return e.toLowerCase().replace(/ß/g,"ss").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u").replace(/[^a-z0-9]+/g," ").replace(/(.)\1+/g,"$1").trim()}function J0(e,o){if(e===o)return 0;if(!e.length||!o.length)return Math.max(e.length,o.length);let t=Array.from({length:o.length+1},(n,a)=>a);for(let n=1;n<=e.length;n++){const a=[n];for(let s=1;s<=o.length;s++)a[s]=Math.min(t[s]+1,a[s-1]+1,t[s-1]+(e[n-1]===o[s-1]?0:1));t=a}return t[o.length]}function d0(e,o){if(!e||!o)return 0;if(e===o)return 1;if(o.startsWith(e+" "))return .92;if((" "+o+" ").includes(" "+e+" "))return .88;if(o.startsWith(e))return .84;if(o.includes(e))return .78;const t=e.split(" "),n=o.split(" "),a=r=>n.some(i=>r===i||r.length>=4&&J0(r,i)<=(r.length>=8?2:1)||r.length>=3&&i.startsWith(r));if(t.every(a))return .72-.02*Math.abs(n.length-t.length);const s=1-J0(e,o)/Math.max(e.length,o.length);return s>=.72?s*.8:0}function Pn(e,o,t=!1){const n=wt(o);if(!n)return-1;if(Us.some(i=>i.toLowerCase()===n)&&e.byId.has(Wo))return e.byId.get(Wo);const a=e.byId.get(o.trim());if(a!==void 0)return a;let s=-1,r=.5;for(const i of e.bodies){let c=Math.max(d0(n,i.norm),d0(n,wt(i.id))*.95);c&&(c+=(i.children.length?t?.06:.015:0)+(i.node.isBot?.01:0)+(i.kind==="star"?.01:0)+(i.tier?(6-i.tier)*.002:0)-i.path.length*5e-4,c>r&&(r=c,s=i.i))}return s}function W0(e,o){const t=wt(o);if(!t)return null;for(const r of e.regions)if(r.names.some(i=>wt(i)===t))return r;const n=Pn(e,o,!0);if(n>=0)return{key:"body:"+e.bodies[n].id,label:e.bodies[n].node.title,names:[],body:n,radius:e.bodies[n].ext,orbit:-1};let a=null,s=.7;for(const r of e.regions)for(const i of r.names){const c=d0(t,wt(i));c>s&&(s=c,a=r)}return a}function Pr(e,o){const t=[Math.cos(o),0,Math.sin(o)],n=Math.cos(e),a=Math.sin(e),s=r=>{const i=t[0]*r[0]+t[1]*r[1]+t[2]*r[2],c=[t[1]*r[2]-t[2]*r[1],t[2]*r[0]-t[0]*r[2],t[0]*r[1]-t[1]*r[0]];return[r[0]*n+c[0]*a+t[0]*i*(1-n),r[1]*n+c[1]*a+t[1]*i*(1-n),r[2]*n+c[2]*a+t[2]*i*(1-n)]};return{ax:s([1,0,0]),ay:s([0,1,0]),az:s([0,0,1])}}const K0=e=>.35/Math.pow(e+1,.8),Qo=Math.PI*2,Ka=(e,o)=>2*Math.asin(Math.min(1,e/o));function Ls(e){const o=new Map(e.nodes.map(v=>[v.id,v])),t=new Map;for(const v of e.edges)v.primary&&v.from!==v.to&&o.has(v.from)&&o.has(v.to)&&!t.has(v.to)&&t.set(v.to,v.from);const n=o.has(z0)?z0:e.nodes.find(v=>!t.has(v.id))?.id,a={bodies:[],orbits:[],byId:new Map,regions:[],radius:100,coreRadius:50,hazes:[]};if(!n)return a;t.delete(n);const s=new Map;for(const[v,Q]of t)s.has(Q)||s.set(Q,[]),s.get(Q).push(v);const r=new Map,i=new Map,c=[n];r.set(n,[{id:n,title:o.get(n).title}]);for(let v=0;v<c.length;v++)for(const Q of s.get(c[v])??[])r.has(Q)||(r.set(Q,[...r.get(c[v]),{id:Q,title:o.get(Q).title}]),i.set(Q,c[v]===n?Q:i.get(c[v])),c.push(Q));const d=s.get(n)??[],h=v=>{const Q=o.get(v);return v==="netzwerken"||Q.plane===2?"net":Q.plane===1?"life":"work"},w=new Set(Si(e).map(v=>v.id).filter(v=>v!==n&&o.has(v))),x=new Set(d.filter(v=>!w.has(v))),g=v=>{if(v===n||x.has(v)||w.has(v))return null;const Q=t.get(v);if(!Q||!r.has(v))return n;if(!o.get(v).isBot)return Q;let F=Q;for(let N=0;N<64&&F!==n&&!x.has(F)&&!w.has(F)&&!o.get(F).isBot;N++)F=t.get(F)??n;return F},u=new Map;for(const v of e.nodes){const Q=g(v.id);Q&&(u.has(Q)||u.set(Q,[]),u.get(Q).push(v.id))}const p=Ui(e,n),y=v=>{const Q=p.get(v),F=zi(e,v),N=o.get(v);return Q!==void 0&&Q>=2&&(N.connectionVia||F>=4)||N.remote?.network&&N.remote.origId!=="netzwerken"?4:F<=3?F:5},T=d.filter(v=>x.has(v)&&h(v)==="work"),D=d.filter(v=>x.has(v)&&h(v)==="life"),M=d.filter(v=>x.has(v)&&h(v)==="net"),S=[n,...T,...D,...M,...w],I=new Set;for(let v=0;v<S.length;v++){const Q=S[v];if(I.has(Q))continue;I.add(Q);const F=o.get(Q),N=g(Q),J=N?a.bodies[a.byId.get(N)]:null,L=i.get(Q),$=Q===n||!L?"core":h(L),he=w.has(Q)?y(Q):0,ye=Q===n?"sun":x.has(Q)?$==="net"?"station":"star":w.has(Q)?"person":F.isBot?J&&(J.kind==="star"||J.kind==="sun"||J.kind==="station")?"planet":"moon":"dust",se=ye==="person"?Math.max(0,Ri.indexOf(Ti(F).sector)):$==="work"?T.indexOf(L):$==="life"?D.indexOf(L):0,xe={i:a.bodies.length,id:Q,node:F,kind:ye,zone:$,radius:1,ext:1,parent:J?J.i:-1,children:[],orbit:-1,phase:0,dy:0,dr:0,region:Math.max(0,se),tier:he,seed:_t(Q),path:r.get(Q)??[{id:Q,title:F.title}],blockIn:0,desc:0,norm:wt(F.title)};a.bodies.push(xe),a.byId.set(Q,xe.i),J&&J.children.push(xe.i);for(const Z of u.get(Q)??[])S.push(Z)}for(const v of e.nodes)if(!I.has(v.id)){const Q={i:a.bodies.length,id:v.id,node:v,kind:"dust",zone:"core",radius:1,ext:1,parent:0,children:[],orbit:-1,phase:0,dy:0,dr:0,region:0,tier:0,seed:_t(v.id),path:[{id:v.id,title:v.title}],blockIn:0,desc:0,norm:wt(v.title)};a.bodies.push(Q),a.byId.set(v.id,Q.i),a.bodies[0].children.push(Q.i)}for(let v=a.bodies.length-1;v>=0;v--){const Q=a.bodies[v];Q.blockIn+=Q.node.blocker?1:0,Q.parent>=0&&(a.bodies[Q.parent].blockIn+=Q.blockIn,a.bodies[Q.parent].desc+=Q.desc+1)}for(const v of a.bodies){const Q=Math.log2(1+v.desc);v.radius=v.kind==="sun"?7:v.kind==="star"?(v.zone==="life"?2.2:2.4)+.35*Q:v.kind==="station"?2.4:v.kind==="planet"?1.05+.16*Q:v.kind==="moon"?.62+.1*Q:v.kind==="person"?[.4,.8,.66,.54,.42,.34][v.tier]:.42+(v.children.length?.18:0)}const k=(v,Q,F,N,J=!0,L=K0(Q))=>a.orbits.push({parent:v,radius:Q,...Pr(F,N),omega:L,draw:J})-1,U=(v,Q,F,N,J)=>{const L=v.map(ye=>Ka(ye.ext+N,F)),$=Math.max(0,Qo-L.reduce((ye,se)=>ye+se,0))/v.length;let he=J;v.forEach((ye,se)=>{ye.orbit=Q,ye.phase=he+L[se]/2,he+=L[se]+$})},Y=(v,Q,F)=>v.length===1||v.reduce((N,J)=>N+Ka(J.ext+F,Q),0)<=Qo*.97;for(let v=a.bodies.length-1;v>=0;v--){const Q=a.bodies[v];if(Q.ext=Q.radius*1.7,!Q.children.length)continue;const F=Q.children.map(ye=>a.bodies[ye]).sort((ye,se)=>+!!se.node.isBot-+!!ye.node.isBot||se.ext-ye.ext||ye.seed-se.seed),N=.3+Q.radius*.08;let J=Q.radius*1.9+N,L=[],$=0;const he=()=>{const ye=J+Math.max(...L.map(xe=>xe.ext)),se=k(Q.i,ye,(_t(Q.id,$+1)-.5)*(Q.kind==="sun"?.1:.5),_t(Q.id,$+77)*Qo);U(L,se,ye,N,_t(Q.id,$+5)*Qo),J=ye+Math.max(...L.map(xe=>xe.ext))+N,Q.ext=J,L=[],$++};for(const ye of F)L.length&&!Y([...L,ye],J+Math.max(ye.ext,...L.map(se=>se.ext)),N)&&he(),L.push(ye);he()}const f=a.bodies[0];let b=f.ext+6;const B=(v,Q,F,N)=>{if(!v.length)return-1;let J=b+Math.max(...v.map($=>$.ext));for(let $=0;$<400&&!Y(v,J,Q);$++)J*=1.04;const L=k(-1,J,F,_t(N)*Qo);return U(v,L,J,Q,_t(N,3)*Qo),b=J+Math.max(...v.map($=>$.ext))+Q,L},R=v=>v.map(Q=>a.bodies[a.byId.get(Q)]),H=B(R(T),5,0,"work"),O=b;b+=6;const ee=B(R(D),8,.06,"life");a.coreRadius=b,b+=8;const ge=B(R(M),8,-.05,"net");for(const v of a.bodies)(v.kind==="star"||v.kind==="station")&&a.hazes.push({body:v.i,radius:v.ext*1.25});a.hazes.push({body:0,radius:f.radius*5});const E=[];for(let v=1;v<=5;v++){const Q=a.bodies.filter(ke=>ke.tier===v).sort((ke,Qe)=>ke.region-Qe.region||ke.seed-Qe.seed);if(!Q.length)continue;b+=v===1?10:14;const F=v>=4,N=Math.max(...Q.map(ke=>ke.ext)),J=2*(N+(F?.5:.9)),L=b+N,$=K0(L)*(v%2?1:-1),he=(v%2?1:-1)*.02*v,ye=_t("tier",v)*Qo,se=ke=>Math.max(1,Math.floor(Qo*(L+ke*J)*.97/J));let xe=1;for(let ke=se(0);ke<Q.length;xe++)ke+=se(xe);F&&(xe=Math.max(xe,Math.min(9,Math.ceil(Q.length/45))));const Z=Array.from({length:xe},(ke,Qe)=>k(-1,L+Qe*J,he,ye,!F||Qe===0||Qe===xe-1,$)),ve=Array.from({length:xe},(ke,Qe)=>se(Qe)).reduce((ke,Qe)=>ke+Qe,0);let ae=0;for(let ke=0;ke<xe;ke++){const Qe=ke===xe-1?Q.length-ae:Math.min(Q.length-ae,Math.round(Q.length*se(ke)/ve));for(let Ye=0;Ye<Qe;Ye++){const et=Q[ae+Ye],nt=Qo/Math.max(1,Qe);et.orbit=Z[ke],et.phase=Ye*nt+ke*.37+(F?(_t(et.id,9)-.5)*Math.max(0,nt-Ka(et.ext+.3,L+ke*J))*.8:0),et.dr=F?(_t(et.id,11)-.5)*J*.3:0,et.dy=F?(_t(et.id,13)-.5)*Math.min(14,xe*2.5):0}ae+=Qe}b=L+(xe-1)*J+N+(F?8:0),E.push({key:"tier"+v,label:Vs[v],names:[[],["Innerster Kreis","Familie","Engste"],["Freunde","Freundeskreis"],["Weiterer Freundeskreis","Weitere Freunde","Bekannte"],["Freunde von Freunden","Indirekte Kontakte"],["Alle anderen","Gürtel","Kontaktgürtel","Geschäftskontakte","Bekanntschaften"]][v].concat([[],["Inner circle","Family","Closest"],["Friends","Circle of friends"],["Wider circle of friends","Acquaintances"],["Friends of friends","Indirect contacts"],["Everyone else","Belt","Business contacts"]][v]),body:-1,radius:b,orbit:Z[0]})}return a.radius=b,a.regions.push({key:"work",label:"Work",names:["Work","Arbeit","Arbeitswelt","Hauptäste"],body:-1,radius:O,orbit:H}),ee>=0&&a.regions.push({key:"life",label:"Life",names:["Life","Leben","Privat"],body:-1,radius:a.coreRadius,orbit:ee}),a.regions.push(...E),a.regions.push({key:"net",label:l("Netzwerk","Network"),names:["Netzwerk","Kontakte","Network","Connections","Kontaktnetz","Alle Kontakte","Menschen","Heringe","Schwarm"],body:-1,radius:a.radius,orbit:ge}),a.regions.push({key:"all",label:l("Universum","Universe"),names:["Universum","Alles","Gesamtansicht","Welt","Universe","Everything","Overview","World"],body:-1,radius:a.radius,orbit:-1}),a}function Qa(e,o,t){for(const n of e.bodies){const a=n.i*3;if(n.orbit<0){t[a]=t[a+1]=t[a+2]=0;continue}const s=e.orbits[n.orbit],r=n.phase+s.omega*o,i=Math.cos(r)*(s.radius+n.dr),c=Math.sin(r)*(s.radius+n.dr),d=s.parent*3;t[a]=(s.parent<0?0:t[d])+s.ax[0]*i+s.az[0]*c+s.ay[0]*n.dy,t[a+1]=(s.parent<0?0:t[d+1])+s.ax[1]*i+s.az[1]*c+s.ay[1]*n.dy,t[a+2]=(s.parent<0?0:t[d+2])+s.ax[2]*i+s.az[2]*c+s.ay[2]*n.dy}}function Hr(e,o,t,n,a){const s=e.orbits[o],r=t+s.omega*n,i=Math.cos(r)*s.radius,c=Math.sin(r)*s.radius,d=s.parent*3;return[(s.parent<0?0:a[d])+s.ax[0]*i+s.az[0]*c,(s.parent<0?0:a[d+1])+s.ax[1]*i+s.az[1]*c,(s.parent<0?0:a[d+2])+s.ax[2]*i+s.az[2]*c]}function M0(e){return{size:Float32Array.from(e.bodies,o=>o.radius),radius:e.radius,home:e.coreRadius*2.5,step(o,t,n,a){Qa(e,t+1,a),Qa(e,t,n);for(let s=0;s<a.length;s++)a[s]-=n[s]},frame:(o,t)=>{const n=e.bodies[o];return t?n.ext*1.15:n.children.length?n.ext:n.radius*5.5}}}const Ca=[.504,.493],Or=[[-.364,.038],[-.219,.379],[-.302,.301],[.026,.509],[.341,.017],[.199,-.307],[-.316,-.23],[.131,-.406],[-.02,.377],[.4,.204],[.491,.077],[.334,-.302],[-.425,.343],[-.409,-.157],[.349,-.481],[.166,.326],[-.486,0],[-.57,-.122],[-.433,-.314],[.662,.069],[.643,-.173],[.107,-.682]],Jr=192,Wr="AQEBAQECAQEBAgICAwQEBQQHBQMFBQQEBQYHBwUFBwcHCAcHCwoJCwsKCwwLCQkICAkICQsLCgoKCgsLDAoJCgoICAgHCAkJCgsMCgoJCQoKCQgJCAgICAgHBwYGBQYFBQUFBQUFBQUMCwUFBQUEBQYDAwMBAgQCAQEBAQAAAQEBAQALBAABAQEBAgIDAwQDAwIDAwMDAwICAgICAgECAgUDAQECAwMDAgICAwMDAgMCAwQDBAMCAgICAgIBAQABAAEBAgICAgIDAwMDAwMDBAQEBAQEBQUFBQcIBwYHBwYIBwgHCggHBwkJCAoIBwgHCAoKCAkLCgoJCgwKCg0MCgoICQgIBwgJCA0LCgkKCgkJCwwICQkICQgICAkGBwYFBQYFBQUGBQUFBAQFBQYFBQYFBAQDBAMCAQICAQEBAQEBAQAAAQEAAQICAgECAgMDAgMDAwQEAgICAwICAgIDAwUEAgICAgMCAgYFAwQDAwMDBAQFBQMDAwICAQEBAQEBAQABBQQCAwMEAwIDBAQDBAMDBAMDBQQEBQcGBgYGBQYKBggIBwcHBwkHBwkIBgcHBwoKBwkKCgoJCgsLChEMCgoKCwsKCQgJCgoKCAgJCAgIDQ4ICwkJCggNCgYGBgYGBgUFBgYGBgcEGA8EBwYGBwYGBQYFBgQEBQMCAgIBAQEBAQEBAQEBAQMCAwUDAgMDAwMEAwQEBQQDBQQDAwQEBQICAwECAgICAwQEAwMDAwMEBAMGBgMFBAICAgEBAgEBAQECAQICAwQDBAQDAwUEBAUEAwMCBAUEBQYFBQUFBgYHCAgICAkHBwgHBwYHCAcHBgcJCQgHCQ0LCwsLCwsNDAsLCwoJCAcICggJCQgHBgYHBwgJCgkICQkJCAcGBQUGBgYGBwYGBgcHDQsGCAcGBwYGBwgGBgYGBQYFAwQDAgMCAQEBAQECAwMDBAQEAwQFBAQDBAUFBQUEBAQEAwQFBQQFBAICAwMDAwQDBAMDAgMDAwQEBAUGBAICAwIBAgMBAQICAgIDBAMEBAMDBAQEBQUDBAQEBAUEBAUFBwQFBwYFCQYHCBcFBAQEBQYFBwUGBgcIBQgGDBUMCwwMDA0ODA0MDA4MCQgICAgIBwcGBQYGBwgHCAkICAkKCAgICAcHBwcHBgYGBgYIBQcICAgICAkJCQoJCQkIBgcGBQUEAwQDAgICAgIEAwMDAwQGBgUEBQUFBQUFBgUFBQMDAwQEBQUFBAMCAgIDAwUDBAMDAgMDAwQCAwQEAwICAwIBAgIBAgMCAwUFBAUFBAQFBgQEBAQFBQQFBgYGBgkGBAUGBAUFAQMFBQcEAwQFBAUGBQYEBQYFBAYGBwoLDgwKDA4MDA0LDQoJCQgIBwcFBQcHBwcHBwgIBwkJCAsKCgkJCQgICAkICAoJCAgHCAgICAkJCQoMCwoKDAwMCgkJBgYGBgQDBAMBAgMEAwMDBAUGBQYFBQUGBQUFBgUFBQUEBQUEBQYEBAMDAgIBAQEDAwICAgMDAwMCAwMDAwICAwMCAQECAwIEBQYGBwUFBQUEBQQEAwMFBAMEBgUFBwgHBAUEAgMEAwIDAwQFAwUHCQUGBAQDBAQEBgcIDAsLDAoICgsKCQkJCAwHBgUFBQQEBQUFBwcHCAgICQoMCwwNDAoLDAsKCgwMCgsLCgoJCQkIBwgJCQkKCwsKCwwLDAsLCQcHBwUEBAICAQMDAwQDBAUFBQUFBAQEBQUEBQQFBgcFBQYFBQYGBQQDAgMCAgECAwICAwMDAwMDAwMDAwQEAwMCAgEBBAQEBQUFBgYGBgYEBAQEAwQEBAQEBgUFBgUFBQUGBAMDAgMFBAQEBAMFCwUFBQQEBAYFBgYHBgYJDAsJBwgIBgYJBBMGAwICAwICBAQGBgUEBgcJDQkLCw0ODg0MDBAMDgwMCw8NCgoKCgkJCQkJCQkKCgsLCgwNDAwMDAwKCAoIBgUEAwMDAwQDBAUFBgUEBQQDBAQFBQUFBgYEBAQFBgUFBAQDAgICAgICAgICAwMCAwQDAwMDAwQDBQQEAwIBBAUFBQUGBwcIBgYGBAUGBAQEBQUFBQYFBQQEBQMEAwQDAgMDAwYDBAUDBAYGBwYFBQQEAgIBAwQGBwcIBAMEAwUMAQMDAgEBAgQEBAQGBgUHBwYSFwgLDA4ODxAPDhAREA4NDBANCgsMCgoJCQsKCwsLCwwLCwsNDQ0NDAwLCwsJBgcGBwUCAwMEBQUEBgUEBAQEBQUEBQUFBQUFBAQFBwcFBQQCBAQCAgICAQUHBgMCAgIDAgMDBQgDBAMDAgIDBQUFBgYGBggHBwcGBgUEBAQEBQUEBQQDAwMEAwICAwQEAgEBAQIBAwMEBQQFBQUDAwUCAgICAgQFBAQGBAYGAwMCAgEBAgIBAQIDBAUFBQYJCg0LCw0NDQ0OEA8QEhAQEBAODQsMDAkKCgsMDAwLCw0MDQ8ODg4ODQ4ODQwLDAsJCAcHBwYFBQQEBAQEBQQDBQQEBQQFBQUEBgYGBQQEBQYEBQQEAwMEAgICAgMDAwQDAgIDAgMEBQcFAwMDAwMDBgUGCAcGBwcIBwUFBgMEAwMEBAMEBQQDAgQFAwQEBAICAAAAAgEBAQEBAgECAwEAAwICAwQDAwMFBQMDBAUDAwIBAQEAAQECAwMDBAUHBggJCwoKCgsODQ0MEBAQEQ8PEBAQDg4MCwkLDAsLCwwLDQsMDg0NEBAODg0ODg0MDAsLCggHCAcFBAQGBgUFAgIDBAQDBQUEBQUEBQYFBgUEBQYFBAQFBAQEBAQBAgMCAwMCAgIDAgICAQIDAwMDAwMDBgYGCgcICQkHBwUEAwIDAwMEAwIDBAQDBAUEAwIDAgIAAQICAAABAAABAgEBAgEBAQECBQkFBAIDAQIEBAQDAwMCAQMCAAECAwIDAwYGBQYHCQ4OCQgODg0NDQ8QDw4ODg4ODg4LCQwNDAoKCgoKCgsNDQ0QDQ4ODw4ODw4ODQwMDAsJBwYFBAQGBgYEAwMDBAQEBAQEBgYGBQQEBQYGBgYFBAMEBAQEBAQCAQICAgECAwICAgICAwMCAwMDBAMDCAgHBwkJCAgHBQQCAwICAgMDAgIEBQQEBQQCBw0CAwAAAAEEAQYBAQICAgUFAQIBBAMDBAMCAwICAgIFBAQEBA4IAwQDAgICAgMCBQUFBQUGBRkVCgsJCgwLCgwNDxAQDw0NCw4MCwkLCwkJCgkKCwwNCw0OCw0NDxAPDw8PDQwMDQ0MCwoHBQUGBgYFBQQEAwQEBAQECAcHBQMDBAYGBQMDBQQEAwMDAwMEAQECAgEBAgQDAgMDAwMDAwMDAwICCAkJCQoJBwUFBAEDAwAAAQECAwMBAgMFAwMCBQkCAgEBAAEDAwUDBAMFBgUFBAQDBAUDAQICAgEDAwIDAwMCBAgHBwYHBAMDAQUEBQoIBgYLCgcMDg0MCwwJCAoODhEPDw8NCwgLCwkICAcHCAwKCw4NDA0NDg0PDw4ODw8PDg0MDAwMDRQLBwUHBwUFBAQFAwMEAwQDBAQEBQMCAwUFBAMEBQMDBAQDAwMDAgEBAQIBAAIDAgECAwMEBAQEAgMBDAoKCwkJBgUIBQECAQAAAAEBAAEDAwECAgMDAQABAQECBAQBAgICAwQHBwUFBgYIBwcJAQEDBQMGBgUFBQMCAwUGBwYHBAMJAwIICQoKCAkMDAoLDQ0ODQwQEAsNDA0SDw4NDgsLDAwJBwcICAsKCgsLDQ4PDw4QDw4ODg8NDQ0NDAsLDA8MCwcGBQUDAwMEBAQDAgIDBQMDBAQDAwQFBQUFBAQFAwQCAwMDAgMCAQQCAQIBAQECAgMDAwQEAwIBCwsKCgkIBgUEAgABAAAAAAABAAMCAwEBAQQFAgICAQMDCAIAAgIDBAQGBwYHBwgICAgbBwYGBwQFBggICAUDBAQDBQoIBwYGBQMJEgoJCw4NDQwMDhAQDxAREQwKEhANDQwMDw8MDg8LCQkJCAcJCQkLDQ4PDg8PDg4ODg0MCwwMDQ0LCgoLCgkIBwUFAwQEBAQEBAQDAwMDBAQEAwQFBAUEAwMDAwMDBAUDAwMCAgMCAgICAgICAgICAwQEAwIBCgwLCwoGBAIBAAEAAAAAAAAAAAABAQICAgECBAMEAwIBBAAAAQMFBQQEBQYJCQoJCQYFCQoGCQYDBQcHCggGBAUGBwgHCAgGBwcJFBALDxQPEBASEhQUEA0QDw0NExYSDg0MDAwLDAwNCwkICAcICQgKDA0ODQ4PDw4NDQ0NDAwMDg4MCgoMCgkJCAgHBgQEBAMDBQYEAwQEBAQEBAQEBAQDAwMEAwQEBAQEBAQDAwQCAQEBAgIBAgECAwQEBQIBDQwLCAYEAgEAAAAAAAAAAAAAAAAAAgMBAgIBAwICAgACAAACBAUFBQQEBQYKCwsJDAsICAcHBQYGBwgHBwoHCQgIDQsJDAsKCwoKDhMTEhETExISExQVFxYSEhAQEhcUEBARERENDAwODgwMCgkICQoKCw0ODg0NDw8NDQ0NDQ4ODQ0OCwoKCgkJDQsJCQcGBgMEBQUFBQUDAwQEAwMEBQUDBAMDAwUEBAQDAwMEBAMCAQEDAgEBAgICAwUEBAMBDg0JBggGAgEAAAAAAAAAAAABAQABAgICAgEBAAIBAAECAAIEBQYFBAQDAwUJCwsKCwoJCgoJCAoLCQkJCwsIDQ8NEQ0OFBoXEREUExQSDxQWFRQWFhYYGyUZFhUREhMUEhMREhIRDw0ODg8ODg0KCgoKDA0PDg4ODxAPDg0ODg0MDAwTDAwLCgoLCwoJCQoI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BQUEAQMDAwQEAgUGBwYGCAkJCgwKCAYEAwINCAMDAgIDAQECAgEBAgMDBAUDAgEBAQEBAAEBAQEAAAAAAQEAAAAAAAEAAAABAQIBAQEBAAEBAQAAAAAAAAAAAAABBAUBAQMEAwYEBQYKDA0MDQ4OEA8RFBQVFxgYGhoYFxcXFxkXFRMSExMTEhMTFRYZGhwcGBUXGRkXFhYXGBoaGRgXFRgYFhUWFhQWFRIVGhQWFA8ODgwLDAwJCAkIBwcMDgkGBQMCAQIBAgQGBQUFBQQEBwcMCwcIBgQDAgMCAgQCAwMBAQICAQABAwMDBAUDAgAAAAAAAQAAAQIAAAEAAAAAAAAAAAAAAAABAQIBAgEBAAABAAABAAAAAAAAAAABAQQDAwIBAwQSDAYHCQsNCwsNDw8QEBETFBcZGRkYGBkZGRcWFRQUFBMRExISEhITFBYVFBMVFhcUFBQVFhUWFhYVExUXFRMVFhQXFRQTEA8SFBUUERANDAsLCwoMCwgIBwgFBAEBAAABAwUHBgYFBQQDBAYHBgUGBQUEAgEDAwICAgIAAgIBAAABAwMDBQQDAgAAAQAAAAAAAwUBAAAAAAABAQAAAQAAAQEBAQEBAQIBAQEAAAAAAAACAAAAAQAAAQECAgICAQIOCgUHBwkLCwsNDQ0NDg8SEBQVFRcYGBgXGBUVFRUVEhEQGBQQEBESEhISExQVFhQTFBQUFRUXFxUVFBYVFBISFBMTExISDQwSFBkUERALDA0LCAkNDAwKBwYEAgIBAAEFBQUGBQQDAwQDBAUEBQQEAwMDAgECAgICAQEBAgEBAAADBQMEBgUDAQEBAQAAAAABAgYAAAABAAAAAAMBAQEAAQEBAQEBAQEBAQECAwEBAQEAAQEBAQABAQECAQIDAgIBAwQGCAcMCgkMDg8NDA4NDRQSERQXFRYVFRYUFBMSEhAQEA8PDxAQEBITFhMUFRUUExUWFRYWFxgWFhYUEhAQEBARDg4SDw4OFR0REAwICAkHBwYHCgsIBgoFAwECBAQLCwcGAwMDCAcDBQUFBAUEAgICAgQCAgICAgIBAAEAAAEEBQQEBQYEAgMBAAAAAAEBAgABAAABAAACAQICAAABAQEBAQEBAQEBAgAFCQACAQABAQEAAQEBAQECAgICAwMCAwMFBQcICAgKDQwMDgwMDBAPDw8QEhISERISEhIREQ4NDg4ODg4ODg8QEhASEhUTEhQVFRUWFhcXFhUUDw0MDA4QDAwMCg4MFSkVCwoHBQYICAgKCwkFBgsHBAIECgsJBwYGBAUFBgQEBAUEBAQCAgICAgIBAgIBAQMBAQEAAQMEBQUEBAUEAwIBAAABAAABAgIBAAAAAAABAQAAAQEBAAABAQEAAQIBAQECAQEBAQAAAAEBAAEBAQECAgICAwMDAgEEBQUFBgcICQsNEQ0KCwkMDA0NDg4ODQ0PDw4PDgwMDAwMCwwMDAsMDA0PDxEREhMTEhISEhIWExMPDAsMCgkLDAkHCAkKChEQDAgIBwUFBggKCwgFBwkGBQQFCAkJBwYHBQUFBQQEAwQCAwMCAgMCAgEBAgIBAgMBAQAAAgQFBQYFBQUEAwIBAgABAAACAQEAAAAAAQAAAAAAAAEAAQEAAQEBAQEAAAEBAQEBAQAFAgABAQAAAQICAgIBAQECAgECAwQEBAUFBwoLCw0KCgkICQoLCwsNCwoMCwoMDAwNDQsJCgoKCgoLCwsMDQ8QEhISERAQDw8RDw8NCwkJCwsHBwYGBgYGBwkLBwcIBwUFBQYHBwUHBQUHBwUGCAgJCggHBwUGBAQDAgECAgMCAgECAgIBAgICAwIBAQEAAgMEBgcHBQUEBAMCBAEAAAAAAAAAAAAAAQABAgEAAAAAAAEAAAAAAQEDBAABAQEAAQECAgEBAQEBAQEBAQIBAQECAgEBAQICAwMDAwUFBwoICQkJCAkKCQkKCgoJCQkKCQkJCQcICAkKCQkKCgsLDA0MDhAPEBAPDQ4PDQwMCwkICAYFBAMEBQUEBQYEBQQEBgQDAwQEBAMFAwUHCAwJCQoKCggHBgUFAwIDAQEBAQEBAQECAgMCAgIDAwICAQEBAwQFBgcIBwcEAgIBAAAAAAAAAAAAAAAAAAAAAgABAAAAAAAAAAABAQABAgABAQEBAQEBAQICAgMBAQEBAQECAgECAQEBAgEBAQEDBQQGBQUGBQUGCAcHCAkHCAgHBwcHBgYFBgcHBwcHBgYGBggICQsLDA4NDA0MDA0LCQkJCAcFBQMEBAMEBAQCAwMCAwQDBAQEAwQDBgkEBAcGCAsICQkJCQgGBQUEBAMBAQEBAAIBAAEBAgIBAgICAgEBAQECBAUGBgcHBwYFAwIBAgEBAAAAAAEAAAAAAAAAAAABAAEAAAEAAAAAAAAAAAEBAQEBAQEBAgECAwIBAQIBAQEBAgEBAQEBAQEBAQABBAQEBQQEAwICAgIDBAUEBQUFBQUFBQQFBQYGBgYGBgYFBgYHBwgKCwsLCgsMDAsKCAcIBgUGBgQFBAMDAQIDAgMEAgIEBQQEBQMCBwoECgYHBgYHCAYGBQUFBgQDAgAAAAAAAAAAAAEBAQICAgICAgEBAgIEBAQGBwgHBgYFBAMCAQEGAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAQEBAQAAAQEBAQEBAgEBAQIBAgEDAQIBAQEBAAEBAAEBAgUGBAUFBAIBAAABAQIDAwMFBQUGBgUFBQUFBQYFBQYGBwYGBwgICAgICAkKCgkICAgHBgQFBAMDAgEBAQIDAQIDAgIEBQQFBQQEBQUFBwYEBAQEBAQFBAMDBAICAQABAQAAAAEBAQEAAgEBAgICAgIBAwMEBAUGBwgIBwYFAwMCAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAABAQEBAQEBAQEBAQEBBAQCAQEBAQEBAAAAAQEBAgIODQUEAwMCAQACAQECAAABAwQGBgYGBgUEBQUEBQUGBwYGBwcIBwcHCQkICAgHBgYGBQQDAwIBAgIBAQEAAAABAQIDAgMCBQQFBwUFBgQFBAMDAwQEAwIDBAMCAgEAAAAAAAEBAQAAAQEBAQECAQECAwMEBAUGCAcHBwUFBAICAAECAQEAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQEAAAAAAAEAAQEBAQQBAQIBAQEBAQEAAQEAAQEBAQEJDQkDAgICAgEAAAAAAQAAAAICAwMEBAUFBQYEBAQFBgUGBgcJCAgICQkKCAcHCAcGBQQFBQQDAgICAgAAAQEBAQMDBAQFBgYGCAYFBQMGAwICAgIDAgICBAMCAQEBAQAAAAIBAAAAAQEAAQEBAQECAwMEBQUHCAgIBwYFBAECAAEBAAABAgABAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAEAAQABAAEAAAEBAQUEAQEBAQEBAAAAAAAAAAEAAQICBwcGBQIBAQABAQEAAAABAAEKBAECAwMEBQcGBAQFBgYHBgcHBwkJCAkJCAgIBwUGBQQFBAMDAwICAgEBAQEBAQIDBgUGBwgJCAUFBQQCAgEBAAEDAgICAwMCAQMCAQAAAAEBAQAAAQEAAAEBAgEBAwQEBQUGBwcHBwcGBAEBAAAAAAAAAAAAAwUAAAAAAAAAAAAAAAAAAAAAAAEAAAEBAQAAAAEBAQACAgABAAIGAgICAgIBAQEBAQAAAAABAQICAwQGBgMBAwUAAQEBAQECAQAJBAECAwMDAwQFBQQEBgcHBwkHCQkKCQgIBwcHBAYGBAUFBAQEBAMDAgIDBAMDBAUGBwcHBwgJCAUEAwMBAQAAAAEBAQEBAgICAQMDAgEAAQEAAAAAAAAAAAAAAQIBAgMDBAUGBgYGBgYGAwICAAEAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAEBAQAAAAAAAAEBAAABAQEBAgEBAAEAAQICAgIBAQECAQABAQEBAgIDBwUEBQMCAwIAAQEAAAEBAQEBAgECAwMDAwMDAwMDBAYGBgcIBwYHBwgHCAcHBgYFBwUFBQUEBAMDAwQGBgYGBgcHBwcICAcGBgYEAgEBAQEAAAABAQEAAQICAQECAQAAAAEBAAAAAAAAAAEBAAECAwIDBAQEBQQFBQUFBAQCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAEAAAEAAQMBAQECAQICAQEBAQEBAQEAAQICAgIDAwMFAwABAQEAAAAAAAECAQEBAwUEAwMDAwMEAwUFBAUEAwYEBQYGBgYHBwYEEQsDBQUGBgYFBQYHBgcIBggICAgIBwYFBwUEAwEBAAAAAAABAAAAAAABAAEBAQAAAAEBAAAAAAAAAAAAAQEBAgQDAwMDBAQEBAUEAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAABAgEBAgMCAQICAgEBAQEBAQEBAQECAgIDAwYEAgEBAQEAAQEBAQEBAQECBAYEAwkGAwMDAwQGBAQEBAQEBQUHBgcICAgFEA4FBgUHBgcHBwgGBwcHCAkKCgkIBwYFBQQDAQEAAQEAAAABAAAAAAAAAQABAAAAAAAAAAAAAAAAAAEAAAAAAgMCAgICAwMDAwMEAwMDAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAABAQMIAgECAQgGAQEBAQQCAQEBAQEBAQICAwIBBQoEBgUBAQEBAAABAgIDAwQDAwICAQMEBAMCAgQEAwMEBAUGBQQGCAcHBwcGBwkHCAcHBwcHBgcHBwkICAgKCgkJCQcGBAMCAAABAQAAAAABAAAAAAEAAAEBAAAAAAAAAAAAAAAAAAEBAAABAgICAgECAwEDAwMDBAMCAAAAAAAAAAAAAQAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAQEAAQEBAgMGAwEBAgICAgEBAgMBAQEAAQEBAQICAgMCAggGDw0BAgEBAQEBAgICAgMCAQEDAgICAQIDAQICAwMCAwQEBAYGBgcHBQYIBwcGCQgICAgICgcICQcHBgYHCAcICAcHBgMDAQADAgAAAAAAAAAAAAAAAAEAAAAAAQAAAAAAAAAAAAAAAAABAgECAgECAgICAwMDAgIDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAQEAAAEBAQEDAQABAQEBAQEBAQEBAQEBAAEBAQEBAQICAwQHBAUCAgIBAAECAgEBAQICAwQCAQEDAwECAQECAQECAwMEBAkHBQYFCxcGCAYGBgcGBwcGCgcGBgUGBgYHBgYGCAYGBgUDAQABAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAECAgICAQICAgICAwMDAwMDAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAABBAEAAAAAAAAAAAABAQEBAgEBAQEBAQEBAQEBAQEBAQICAQECAgIDAwMFBgUEBAQEBQMBAQEBBAIBAgMBAQEAAQEBAQEBAQECAgMCAwQDBAQDDRQEBQUFBQYGBQYFBAUFBAQEBQUJBgUGBgUFBAUDAQEAAQAAAAAAAAAAAAAAAAAAAQEBAQEAAAABAQAAAAAAAAIDAgMEAwMDAwIEAwMEBAMCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQAAAAEAAAAAAAAAAAABAAEAAQEBAAEBAQEDAwIBAgICBAMAAQEAAQEBAAEBAAAAAAEAAAEAAQEBAQEBAQEBAQECAwABAgIBAQMCAgIBAQICAgIBAgIDAwICAgIDAgMCAQEBAgAAAAAAAAAAAAAAAAEAAQEBAQEBAAEBAAAAAAAAAAACAQECAQEBAgEBAgICAgIB",Kr="/universe/milkyway.jpg",Z0=.01,Zr=(e,o,t=[1,1])=>{const n=(e-.5)*Math.PI*2*t[0],a=(.5-o)/1.03*Math.PI*t[1];return[Math.cos(n)*Math.cos(a),Math.sin(a),Math.sin(n)*Math.cos(a)]},qr=e=>new Set(e.toLowerCase().split(/[^a-z0-9äöüß]+/).filter(o=>o.length>2)),q0=(e,o)=>{let t=0;for(const n of e)o.has(n)&&t++;return t/Math.max(1,Math.min(e.size,o.size))};let Xn=null;function ga(e,o){if(!Xn){const s=atob(Wr);Xn=new Uint8Array(s.length);for(let r=0;r<s.length;r++)Xn[r]=s.charCodeAt(r)}const t=Jr,n=Math.floor((e/2+Ca[0])*t),a=Math.floor((o/2+Ca[1])*t);return n<0||a<0||n>=t||a>=t?0:Xn[a*t+n]/255}function Xo(e,o){let t=2166136261^o;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t^=t>>>13,t=Math.imul(t,1540483477),t^=t>>>15,(t>>>0)/4294967296}let $n;function Gs(e,o){if($n?.half===e&&$n.count===o)return $n.data;const t=new Float32Array(o*4);let n=984321;const a=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=256,r=64,i=new Float64Array(r),c=new Uint32Array(r),d=[];for(let x=0;x<s;x++)for(let g=0;g<s;g++){const u=(g+.5)*2/s-1,p=(x+.5)*2/s-1,y=Math.hypot(u,p);if(y>=1)continue;const T=ga(u,p),D=Math.min(r-1,Math.floor(y*r));i[D]+=T,c[D]++,d.push({x:u,z:p,r:y,v:T})}const h=new Float64Array(d.length);let w=0;d.forEach(({r:x,v:g},u)=>{const p=Math.min(r-1,Math.floor(x*r)),y=i[p]/Math.max(1,c[p]),T=g/Math.max(.025,y),D=Math.min(3.2,Math.max(0,T-.42)),M=Math.pow(D,1.8)*Math.pow(g,1.2),S=.025*Math.exp(-x*x/.018)*Math.min(1,g*3);w+=M+S,h[u]=w});for(let x=0;x<o;x++){const g=a()*w;let u=0,p=h.length-1;for(;u<p;){const I=u+p>>>1;h[I]<g?u=I+1:p=I}const y=d[u],T=y.x+(a()-.5)*2/s,D=y.z+(a()-.5)*2/s,M=(.026+.095*Math.exp(-y.r/.22))*e,S=(a()+a()+a()-1.5)*M;t.set([T*e,S,D*e,a()],x*4)}return $n={half:e,count:o,data:t},t}let _n;function jr(e,o){if(_n?.half===e&&_n.count===o)return _n.sectors;const t=Gs(e,o),n=10,a=new Uint32Array(n*n),s=(d,h)=>Math.min(n-1,Math.max(0,Math.floor((h/e+1)*n/2)))*n+Math.min(n-1,Math.max(0,Math.floor((d/e+1)*n/2)));for(let d=0;d<t.length;d+=4)a[s(t[d],t[d+2])]++;const r=Array.from(a,d=>({data:new Float32Array(d*4),ranks:new Float32Array(d),min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]})),i=new Uint32Array(n*n);for(let d=0;d<t.length;d+=4){const h=s(t[d],t[d+2]),w=r[h],x=i[h];for(let g=0;g<4;g++){const u=t[d+g];w.data[x+g]=u,g<3&&(w.min[g]=Math.min(w.min[g],u),w.max[g]=Math.max(w.max[g],u))}w.ranks[x/4]=(d/4+.5)/o,i[h]+=4}const c=r.filter(d=>d.data.length>0);return _n={half:e,count:o,sectors:c},c}function Xr(e,o=[]){const t=e.bodies.map(f=>({...f})),n=e.orbits.map(f=>({...f,draw:f.draw&&f.parent>=0})),a={...e,bodies:t,orbits:n},s=t.filter(f=>f.kind==="star"||f.kind==="station").sort((f,b)=>b.ext-f.ext),r=Math.max(30,...s.map(f=>f.ext)),i=Math.max(900,r*11),c=(f,b,B,R)=>{f.orbit=n.push({parent:-1,radius:Math.hypot(b,R),ax:[1,0,0],ay:[0,1,0],az:[0,0,1],omega:Z0,draw:!1})-1,f.phase=Math.atan2(R,b),f.dr=0,f.dy=B},d=[{x:0,z:0,r:(t[0]?.ext??10)+40}],h=(f,b,B,R)=>d.every(H=>Math.hypot(H.x-f,H.z-b)>H.r+B+R);for(const f of s){let b=Or.map(([B,R])=>[B*i,R*i]).find(([B,R])=>h(B,R,f.ext,12));for(let B=0;!b&&B<400;B++){const R=Xo(f.id,B)*Math.PI*2,H=(.3+.5*Xo(f.id,B+999))*i,O=Math.cos(R)*H,ee=Math.sin(R)*H;ga(O/i,ee/i)>.2&&h(O,ee,f.ext,12)&&(b=[O,ee])}b??=[Math.cos(f.seed*6.283)*i*.8,Math.sin(f.seed*6.283)*i*.8],c(f,b[0],(f.seed-.5)*8,b[1]),d.push({x:b[0],z:b[1],r:f.ext})}const w=[[0,0],[.13,.22],[.2,.3],[.28,.4],[.36,.62],[.5,.86]],x=6,g=new Map,u=(f,b)=>Math.floor(f/x)*100003+Math.floor(b/x);for(const f of t){if(f.kind!=="person")continue;const[b,B]=w[f.tier]??w[5];let R=null;for(let O=0;O<60;O++){const ee=Xo(f.id,O*3)*Math.PI*2,ge=Math.sqrt(b*b+(B*B-b*b)*Xo(f.id,O*3+1)),E=Math.cos(ee)*ge,v=Math.sin(ee)*ge;if(Math.pow(ga(E,v),1.6)*3.2<Xo(f.id,O*3+2)&&O<50)continue;const Q=E*i,F=v*i;if(!h(Q,F,f.ext,3))continue;let N=!0;for(let J=-1;J<=1&&N;J++)for(let L=-1;L<=1&&N;L++)for(const $ of g.get(u(Q+J*x,F+L*x))??[])if(Math.hypot(t[$].dr-Q,t[$].phase-F)<f.ext+t[$].ext+1.2){N=!1;break}if(N){R=[Q,F];break}}R??=[Math.cos(f.seed*6.283)*B*i,Math.sin(f.seed*6.283)*B*i];const H=u(R[0],R[1]);g.has(H)||g.set(H,[]),g.get(H).push(f.i),f.dr=R[0],f.phase=R[1]}for(const f of t)if(f.kind==="person"){const b=f.dr,B=f.phase;c(f,b,(Xo(f.id,7)-.5)*(10+30*Math.exp(-Math.hypot(b,B)/(i*.25))),B)}const p=26e3,y=new Float32Array(p*4);let T=12345;const D=()=>(T=Math.imul(T,1664525)+1013904223>>>0)/4294967296;for(let f=0;f<p;){const b=D()*2-1,B=D()*2-1,R=ga(b,B);if(Math.pow(R,1.5)*1.6<D())continue;const H=Math.hypot(b,B),O=(.012+.06*Math.exp(-H/.14))*i;y.set([b*i+(D()-.5)*i*.011,(D()+D()+D()-1.5)*O,B*i+(D()-.5)*i*.011,D()],f*4),f++}const M=Float32Array.from(t,f=>f.radius),S=s.map(f=>({a:0,b:f.i,region:!1})),I=new Map,k=new Map,U=new Set;for(const f of o){const b=e.byId.get(f.node);if(b===void 0)continue;const B=f.apart?f.apart.map(F=>F*i*1.7):void 0,R=t.filter(F=>F.kind!=="person"&&F.path.some(N=>N.id===f.node)),H=new Map;for(const F of R){const N=e.byId.get(F.path[F.path.length-2]?.id??"");F.i!==b&&N!==void 0&&(H.has(N)||H.set(N,[]),H.get(N).push(F),f.apart&&N===b||S.push({a:N,b:F.i,region:!0}))}const O=f.stars.map(([F,N,J])=>({d:Zr(F,N,f.span),br:J,used:!1,off:Math.hypot(F-f.window[0],(N-f.window[1])*.5)})),ee=(F,N)=>Math.acos(Math.max(-1,Math.min(1,F[0]*N[0]+F[1]*N[1]+F[2]*N[2])))*57.2958,ge=Math.max(B?0:t[b].ext*.85,f.reach??0);!B&&n[t[b].orbit].parent>=0&&(n[t[b].orbit]={...n[t[b].orbit],omega:0});const E=(F,N)=>{N.used=!0,I.set(F.i,{hub:b,at:B,dir:N.d,r:F.i===b||!f.depth?ge:ge*(f.depth[0]+(f.depth[1]-f.depth[0])*Xo(F.id,77))}),M[F.i]=F.i===b?.3:H.has(F.i)?.2:.13},v=O.filter(F=>F.off<.035).sort((F,N)=>N.br-F.br)[0]??O[0];if(!v)continue;B?(v.used=!0,k.set(f.node,{centre:B,look:v.d,r:ge,width:i*.5}),U.add(b)):E(t[b],v);const Q=[b];for(let F=0;F<Q.length;F++){const N=Q[F],J=N===b&&U.has(b)?v.d:I.get(N).dir;let L=(H.get(N)??[]).sort((Z,ve)=>+!!ve.node.isBot-+!!Z.node.isBot||ve.desc-Z.desc||Z.seed-ve.seed);if(!L.length)continue;const $=[L[0]],he=L.slice(1),ye=new Map(L.map(Z=>[Z.i,qr(Z.node.title)]));for(;he.length;){const Z=ye.get($[$.length-1].i);he.sort((ve,ae)=>q0(ye.get(ae.i),Z)-q0(ye.get(ve.i),Z)),$.push(he.shift())}const se=[];for(const Z of $){const ve=H.has(Z.i)?11:N===b?7:3.5,ae=O.filter(Qe=>!Qe.used&&!se.includes(Qe)&&ee(Qe.d,J)>ve&&[...I.values()].every(Ye=>ee(Ye.dir,Qe.d)>3.2)&&se.every(Ye=>ee(Ye.d,Qe.d)>3.2));if(!ae.length)break;const ke=Math.min(...ae.map(Qe=>ee(Qe.d,J)));se.push(ae.filter(Qe=>ee(Qe.d,J)<ke+3).sort((Qe,Ye)=>Ye.br-Qe.br)[0])}const xe=Z=>Math.atan2(Z.d[1]-J[1],Math.atan2(Z.d[2],Z.d[0])-Math.atan2(J[2],J[0]));se.sort((Z,ve)=>xe(Z)-xe(ve)),$.slice(0,se.length).forEach((Z,ve)=>{E(Z,se[ve]),Q.push(Z.i)});for(const Z of $.slice(se.length)){const ve=O.find(ae=>!ae.used);ve&&(E(Z,ve),Q.push(Z.i))}}}for(let f=0;f<n.length;f++)(I.has(n[f].parent)||U.has(n[f].parent))&&(n[f]={...n[f],draw:!1});const Y=(f,b)=>{for(const[B,R]of I){if(B===R.hub)continue;const H=R.hub*3,O=t[B].seed*40,ee=R.at??[b[H],b[H+1],b[H+2]];b[B*3]=ee[0]+R.dir[0]*R.r+Math.sin(f*.21+O)*.12,b[B*3+1]=ee[1]+R.dir[1]*R.r+Math.sin(f*.17+O*1.7)*.15,b[B*3+2]=ee[2]+R.dir[2]*R.r+Math.cos(f*.19+O)*.12}for(const[B,R]of I)B===R.hub&&(b[B*3]+=R.dir[0]*R.r,b[B*3+1]+=R.dir[1]*R.r,b[B*3+2]+=R.dir[2]*R.r)};return{size:M,radius:i*.9,home:i*2.3,orbits:n,hazes:!0,links:S,disc:{image:Kr,half:i,centre:[Ca[0],Ca[1]],stars:y,spin:Z0},step(f,b,B,R){Qa(a,b+1,R),Y(b+1,R),Qa(a,b,B),Y(b,B);for(let H=0;H<R.length;H++)R[H]-=B[H]},place:f=>k.get(f)??null,view:f=>{const b=I.get(f);return b?{yaw:Math.atan2(-b.dir[0],-b.dir[2]),pitch:Math.asin(-b.dir[1]),dist:f===b.hub?b.r:b.r*.42}:null},frame:(f,b)=>{const B=t[f],R=I.get(f);return R?f===R.hub?R.r*2.2:R.r*.3:f===0&&b?i*.9:b?B.ext*1.15:B.children.length?B.ext:B.radius*5.5},region:f=>f.startsWith("tier")?{follow:0,radius:(w[Number(f.slice(4))]??w[5])[1]*i}:f==="work"||f==="life"?{follow:0,radius:i*.6}:{follow:0,radius:i*.9}}}const $r=`
float bhBand(float x,float w){float q=x/max(w,0.001);return exp(-q*q);}
vec3 bhHeat(float h){
  return mix(vec3(0.92,0.12,0.012),vec3(1.0,0.88,0.62),clamp(h,0.0,1.0));
}
// Differential orbital advection. Finite-lived overlapping turbulent
// fields renew gradually instead of winding into permanent concentric bands.
float bhOmega(float r){return pow(1.15/max(r,1.15),1.5);}
float bhFlowEpoch(float r,float angle,float v,float age,float epoch,float speed,float seed,float frequency){
  float a=angle-bhOmega(r)*speed*(age+1.6)+0.48*log(max(r,1.0));
  vec2 dir=vec2(cos(a),sin(a));
  float id=seed+mod(epoch,64.0)*3.71;
  float warp=noise3(vec3(dir*3.1,r*0.90)+vec3(id*0.7,2.1,5.3))-0.5;
  float breaks=noise3(vec3(dir*6.2,r*1.35)+vec3(id*0.23,9.3,1.8))-0.5;
  vec3 q=vec3(dir*(4.4+0.24*r),(r+warp*0.95+breaks*0.32)*1.95*frequency)+vec3(id,id*0.43,id*0.81);
  float large=noise3(q*0.57);
  float eddy=noise3(q*0.91+vec3(5.2,1.9,v*0.31));
  float eddy2=noise3(q*0.83+vec3(1.8,9.3,-v*0.24));
  // Local curl is limited radially: large eddies are stretched tangentially.
  q.xy+=vec2(eddy-0.5,eddy2-0.5)*0.63;
  q.z+=(eddy-0.5)*0.84+(eddy2-0.5)*0.42;
  float fold=noise3(q+vec3(v*0.13,v*0.16,v*0.78));
  float thread=noise3(q*1.72+vec3(v*0.21,v*0.31,v*1.65));
  float filament=pow(max(0.0,1.0-abs(thread-0.54)*2.1),4.0);
  return smoothstep(0.25,0.75,large*0.24+fold*0.43+thread*0.22+filament*0.11);
}
float bhFlow(float r,float angle,float v,float t,float speed,float seed,float frequency){
  float cycle=t/3.6+seed*0.037;
  float epoch=floor(cycle), f=fract(cycle);
  float w=smoothstep(0.0,1.0,f);
  return mix(bhFlowEpoch(r,angle,v,(f+1.0)*3.6,epoch-1.0,speed,seed,frequency),
             bhFlowEpoch(r,angle,v,f*3.6,epoch,speed,seed,frequency),w);
}
vec4 bhGas(vec3 p,float t,float detail){
  float physicalR=length(p.xz);
  float r=1.02+(physicalR-1.145)*1.13;
  if(r<=1.02||r>=4.25)return vec4(0.0);
  // Tidal compression confines the turbulent material to a thin sheet.
  // Slight outward flaring, rather than a puffy central envelope.
  float h0=0.075+0.040*exp(-max(0.0,r-1.0)*1.1)+0.009*r;
  if(abs(p.y)>0.0375+2.6*h0)return vec4(0.0);
  float a=atan(p.z,p.x+0.00001);
  float inlet=smoothstep(1.02,1.36,r);
  float warp=noise3(vec3(p.x*0.45,0.0,p.z*0.45)+7.1)-0.5;
  float outlet=1.0-smoothstep(3.12+warp*0.30,4.10+warp*0.30,r);
  float radial=inlet*outlet*pow(max(1.0,r/1.35),-0.48);
  float h=h0*(0.9+0.2*warp);
  float y=p.y-0.022*warp;
  float v=y/h;
  float envelope=exp(-0.88*v*v);
  if(radial*envelope<0.003)return vec4(0.0);
  float fieldPhase=a-bhOmega(r)*t;
  float field=noise3(vec3(cos(fieldPhase)*2.2,sin(fieldPhase)*2.2,r*0.78+t*0.045)+vec3(3.1,9.7,1.6));
  float fieldBend=(field-0.5)*0.12;
  float warm=bhFlow(r+fieldBend,a+fieldBend*0.16,v,t,1.0,7.3,1.15);
  float bright=bhFlow(r+fieldBend,a+fieldBend*0.16,v,t,1.06,19.1,1.25);
  float dark=bhFlow(r+fieldBend,a+fieldBend*0.16,v,t,0.94,33.6,0.85);
  // Not three hard disks: their soft vertical profiles interpenetrate.
  float coreHeat=exp(-max(0.0,r-1.18)*1.02);
  float base=radial*envelope*(0.055+1.70*warm*warm)*(1.0+1.7*coreHeat)*mix(0.60,1.40,field);
  float hot=radial*exp(-1.65*pow(v-0.14,2.0))*(0.018+1.48*pow(bright,3.0))*detail;
  float dust=radial*exp(-0.77*pow(v+0.22,2.0))*(0.04+0.83*dark*dark)*detail;
  float rho=base+hot+dust;
  // Temperature varies WITH the advected material, not just with radius.
  // Cool copper/brown troughs, gold fronts and small white-hot shocks.
  float whiteHeat=1.0-smoothstep(1.7,4.15,r);
  float heatContrast=clamp(0.52*bright+0.38*warm-0.30*dark+0.12*field,0.0,1.0);
  float shock=smoothstep(0.40,0.76,heatContrast);
  float hotness=clamp(0.12+0.42*whiteHeat+0.64*shock,0.0,1.0);
  vec3 copper=vec3(0.92,0.43,0.17);
  vec3 amber=vec3(1.0,0.69,0.33);
  vec3 ivory=vec3(1.0,0.985,0.95);
  vec3 warmCol=mix(mix(copper,amber,smoothstep(0.05,0.48,hotness)),ivory,smoothstep(0.40,0.88,hotness));
  vec3 hotCol=mix(vec3(1.0,0.62,0.27),ivory,clamp(0.24+0.36*whiteHeat+0.52*shock,0.0,1.0));
  vec3 dustCol=mix(vec3(0.35,0.105,0.045),vec3(0.66,0.37,0.18),whiteHeat);
  vec3 emiss=base*warmCol*(0.62+0.65*warm+0.42*coreHeat+0.38*shock)
           +hot*hotCol*(0.95+0.85*coreHeat+0.62*shock)
           +dust*dustCol*(0.28+0.24*dark);
  // White emission follows the compression fronts, not a uniform fog.
  float luminous=radial*exp(-1.5*v*v)*(0.65*coreHeat+0.35*whiteHeat)
       *(0.045+0.32*warm*warm+1.25*shock*shock);
  emiss+=luminous*ivory*1.25;
  // Compact overdensities and hot sheared wakes embedded in the disk,
  // with vertical extent: not opaque rocks or screen-space particles.
  if(detail>0.15){
    float epoch=floor(t/3.6), ef=fract(t/3.6);
    float ca=a-bhOmega(r)*ef*3.6;
    vec3 grain=vec3(cos(ca)*7.5,sin(ca)*7.5,r*6.8);
    float oldA=ca-bhOmega(r)*3.6;
    vec3 oldGrain=vec3(cos(oldA)*7.5,sin(oldA)*7.5,r*6.8);
    float c0=noise3(oldGrain+vec3(mod(epoch-1.0,64.0)*2.13,5.1,9.3));
    float c1=noise3(grain+vec3(mod(epoch,64.0)*2.13,5.1,9.3));
    float clump=mix(smoothstep(0.57,0.79,c0),smoothstep(0.57,0.79,c1),smoothstep(0.0,1.0,ef));
    float raised=exp(-pow((abs(v)-0.74)/0.52,2.0));
    float body=clump*raised*radial*detail;
    float wake=noise3(grain+vec3(-sin(ca),cos(ca),0.0)*0.68+vec3(1.3,4.8,2.1));
    float rim=4.0*clump*(1.0-clump);
    float glow=pow(smoothstep(0.38,0.72,wake),1.6)*raised*radial*detail*rim;
    rho+=body*2.7;
    emiss+=body*vec3(0.48,0.22,0.085)*(0.24+0.34*whiteHeat);
    emiss+=glow*mix(vec3(1.0,0.67,0.31),vec3(1.0,0.985,0.95),clamp(0.45+coreHeat,0.0,1.0))*(0.78+1.45*coreHeat);
  }
  // Preserve the luminous column as the vertical profile is compressed.
  float compression=1.45+1.25*coreHeat;
  return vec4(rho*compression,emiss/max(rho,0.0001));
}
vec4 blackHole(vec2 p,float d){
  // Sample the fixed galactic XZ plane, not a camera-facing disk. The ray
  // starts at the real eye; gas patterns retain their world-space azimuth.
  vec3 plane=vPal1*p.x+vPal2*p.y;
  vec3 ray=normalize(vL-plane);
  vec3 closest=plane-ray*dot(plane,ray);
  d=length(closest);
  float aa=clamp(0.85/max(vPx,1.0),0.002,0.28);
  float shadow=1.0-smoothstep(1.105-aa,1.12+aa,d);
  if(d>6.15)return vec4(0.0);
  float inc=abs(ray.y),side=length(ray.xz);
  vec3 rightAxis=side>0.0001?vec3(ray.z,0.0,-ray.x)/side:normalize(vec3(vPal1.x,0.0,vPal1.z));
  vec3 upAxis=cross(ray,rightAxis);
  vec3 horizontalNear=vec3(-rightAxis.z,0.0,rightAxis.x);
  vec2 q=vec2(dot(closest,rightAxis),dot(closest,upAxis));
  float angle=atan(q.y,q.x+0.00001);
  // Slow, monumental motion: a tenth of the previous animation speed.
  float t=uTime*0.32;
  float detail=smoothstep(7.0,30.0,vPx);
  float ring=bhBand(d-1.146,max(0.012,aa*0.55));
  vec3 c=vec3(1.0,0.97,0.90)*ring*0.70;
  if(detail<0.001){
    float r=length(vec2(q.x,q.y/max(inc,0.13)));
    float a=smoothstep(1.18,1.52,r)*(1.0-smoothstep(2.0,4.3,r))*0.6;
    return vec4(c+bhHeat(0.6)*a,max(shadow,a*0.5));
  }
  // Integrate front to back inside the bounding sphere and the thick disk slab.
  // Stop at the opaque shadow: nothing behind the black hole shines through.
  float zmax=sqrt(max(0.0,6.0*6.0-d*d));
  float nearZ=min(zmax,dot(vL-closest,ray)),farZ=-zmax;
  if(inc>0.00001){
    float aZ=(-0.40-closest.y)/ray.y,bZ=(0.40-closest.y)/ray.y;
    nearZ=min(nearZ,max(aZ,bZ));farZ=max(farZ,min(aZ,bZ));
  }else if(abs(closest.y)>0.40){nearZ=farZ;}
  // Integrate foreground and background separately. Changing the entire
  // ray interval at the shadow edge caused a visible sampling seam.
  // The disk's inner cavity is larger than the opaque shadow sphere.
  vec3 cloud=vec3(0.0);float transmission=1.0;
  float jitter=0.25+0.50*noise2(q*vec2(2.1,0.72)+vec2(13.1,6.2));
  for(int pass=0;pass<2;pass++){
    float hi=pass==0?nearZ:min(nearZ,0.0);
    float lo=pass==0?max(farZ,0.0):farZ;
    if(hi<=lo){if(pass==0)transmission*=1.0-shadow;continue;}
    float ds=(hi-lo)/28.0;
    for(int i=0;i<28;i++){
      float z=hi-(float(i)+jitter)*ds;
      vec3 gp=closest+z*ray;
      vec4 gas=bhGas(gp,t,detail);
      float opacity=1.0-exp(-gas.x*ds*1.95);
      float boost=0.82+0.18*dot(gp,rightAxis)/max(1.0,length(gp.xz))*side;
      cloud+=transmission*opacity*gas.yzw*boost;
      transmission*=1.0-opacity;
      if(transmission<0.015)break;
    }
    // Apply the antialiased shadow only behind the foreground. This
    // preserves foreground sampling and luminosity across the limb.
    if(pass==0)transmission*=1.0-shadow;
    if(transmission<0.015)break;
  }
  // Lensed image of the far disk: an arch with a continuously flaring
  // foot, not an annulus around the silhouette. The outer envelope meets
  // the equatorial sheet at a shallow tangent.
  float xLens=abs(q.x),yLens=abs(q.y);
  float tiltFade=1.0-smoothstep(0.43,0.94,inc);
  float innerArg=1.15*1.15-xLens*xLens;
  float innerY=sqrt(0.5*(innerArg+sqrt(innerArg*innerArg+0.0025)));
  float outerY=(1.74-0.18*inc)*exp(-pow(xLens/1.47,2.55));
  float ar=(yLens-innerY)/max(outerY-innerY,0.085);
  float edgeFade=1.0-smoothstep(1.85,2.65,xLens);
  float seam=smoothstep(0.025,0.13,yLens);
  float profile=smoothstep(1.135-aa,1.19+aa,d)
      *smoothstep(-0.15,0.035,ar)*(1.0-smoothstep(0.67,1.03,ar))*edgeFade*seam;
  float bend=tiltFade;
  vec3 folded=vec3(0.0);float tr=1.0;
  if(profile>0.001&&bend>0.001){
    vec3 foldedDir=rightAxis*cos(angle)-horizontalNear*abs(sin(angle));
    float worldAngle=atan(foldedDir.z,foldedDir.x+0.00001);
    float r=1.36+max(0.0,ar)*2.25+0.38*smoothstep(0.9,2.4,xLens);
    r+=0.075*noise2(foldedDir.xz*6.0+vec2(ar*3.0,t*0.08));
    for(int j=0;j<5;j++){
      float z=(float(j)-2.0)*0.044;
      vec4 gas=bhGas(foldedDir*r+vec3(0.0,z,0.0),t,detail);
      float a=1.0-exp(-gas.x*0.32);
      folded+=tr*a*gas.yzw;
      tr*=1.0-a;
    }
    // Contrast comes from the same gas, not a second uniformly glowing ring.
    // Local density and temperature structure reveal gaps and bright fronts.
    float structure=noise3(vec3(cos(worldAngle-t*0.38)*3.1,sin(worldAngle-t*0.38)*3.1,ar*4.8+t*0.048));
    float lanes=mix(0.60,1.25,smoothstep(0.24,0.76,structure));
    float hemisphere=1.0-0.12*inc*smoothstep(-0.15,0.15,-q.y);
    folded*=profile*bend*hemisphere*0.92*lanes;
  }
  // The sphere clips the rays behind it; never darken the actual foreground gas.
  c=cloud+transmission*(c+folded);
  // Leave the central silhouette genuinely black; foreground gas may cross it.
  float alpha=max(shadow,1.0-transmission);
  alpha=max(alpha,(1.0-tr)*profile*bend*0.54);
  float fade=1.0-smoothstep(5.65,6.08,d);
  float peak=max(c.r,max(c.g,c.b));
  float mapped=peak<=0.72?peak:0.72+0.275*(1.0-exp(-(peak-0.72)/0.275));
  c*=mapped/max(peak,0.00001);
  return vec4(min(c,vec3(0.995,0.99,0.97))*fade,alpha);
}
`,_r=[.66687,.69178],el=[[.59241,.72656,.459],[.60693,.71623,.455],[.6897,.63911,.439],[.71045,.75958,.431],[.70227,.63911,.424],[.70251,.77772,.412],[.66162,.77067,.408],[.62,.63936,.404],[.70813,.60761,.404],[.59399,.65625,.404],[.68774,.66406,.396],[.69031,.7374,.388],[.70605,.7006,.384],[.59888,.59073,.384],[.7467,.74546,.369],[.69202,.77823,.369],[.72742,.69103,.369],[.70972,.62349,.369],[.71082,.58896,.365],[.6012,.67591,.361],[.71497,.78528,.353],[.70264,.59602,.353],[.70264,.61442,.349],[.71802,.63407,.345],[.69885,.6066,.341],[.68591,.60081,.341],[.68506,.70615,.341],[.69556,.74471,.337],[.67908,.72656,.333],[.69312,.61139,.333],[.59619,.73639,.329],[.6604,.65121,.329],[.6748,.61215,.325],[.74207,.73488,.318],[.61304,.60988,.318],[.69995,.70943,.31],[.65259,.61265,.306],[.62061,.60408,.306],[.69458,.62626,.294],[.67273,.78881,.294],[.65051,.75328,.294],[.62512,.61568,.29],[.59717,.71547,.286],[.7334,.67692,.278],[.68848,.79158,.278],[.67639,.59728,.278],[.64612,.63886,.278],[.70129,.62878,.275],[.66956,.64113,.275],[.70532,.76764,.259],[.59229,.70111,.259],[.67651,.62651,.255],[.67981,.65701,.251],[.66711,.62324,.251],[.6532,.67868,.251],[.60486,.59955,.251],[.7124,.72681,.247],[.61011,.77419,.239],[.67822,.78805,.239],[.71704,.76436,.231],[.71118,.77848,.224],[.63562,.59123,.224],[.73315,.7689,.224],[.72729,.77873,.22],[.62524,.63407,.22],[.68201,.6938,.22],[.58789,.64541,.212],[.74451,.78175,.212],[.64197,.70867,.212],[.71912,.70136,.208],[.61536,.64945,.208],[.73804,.7815,.204],[.64343,.61064,.2],[.63916,.64995,.188],[.72278,.76815,.184],[.71851,.79284,.184],[.69202,.6003,.184],[.61487,.73765,.169],[.70374,.7437,.169],[.71484,.70943,.161]],tl={node:"strategien",credit:l("Carina-Nebel: NASA, ESA, N. Smith (UC Berkeley), Hubble Heritage Team (STScI/AURA); CTIO: N. Smith, NOAO/AURA/NSF","Carina Nebula: NASA, ESA, N. Smith (UC Berkeley), Hubble Heritage Team (STScI/AURA); CTIO: N. Smith, NOAO/AURA/NSF"),images:[{width:2048,url:"/universe/carina-2048.webp"},{width:4096,url:"/universe/carina-4096.webp"},{width:8192,url:"/universe/carina-8192.webp"}],stars:el,window:_r},Yt=128,Fo=[8,4],ea=Fo[0]*Fo[1];function ol(e){const o=new Uint8Array(512);let t=e>>>0;for(let n=0;n<256;n++)o[n]=n;for(let n=255;n>0;n--){t=Math.imul(t,1664525)+1013904223>>>0;const a=t%(n+1);[o[n],o[a]]=[o[a],o[n]]}for(let n=0;n<256;n++)o[n+256]=o[n];return o}const Za=ol(7),qa=e=>e*e*(3-2*e);function ja(e,o,t){const n=Math.floor(e),a=Math.floor(o),s=Math.floor(t),r=qa(e-n),i=qa(o-a),c=qa(t-s),d=(w,x,g)=>Za[Za[Za[n+w&255]+a+x&255]+s+g&255]/255,h=(w,x,g)=>w+(x-w)*g;return h(h(h(d(0,0,0),d(1,0,0),r),h(d(0,1,0),d(1,1,0),r),i),h(h(d(0,0,1),d(1,0,1),r),h(d(0,1,1),d(1,1,1),r),i),c)}const Xa=(e,o,t)=>ja(e,o,t)*.55+ja(e*2.1,o*2.1,t*2.1)*.3+ja(e*4.3,o*4.3,t*4.3)*.15;function j0(e,o,t){const n=new Float32Array(e.length);for(let a=0;a<2;a++){for(let s=0;s<o;s++)for(let r=0;r<o;r++){let i=0,c=0;for(let d=-t;d<=t;d++){const h=r+d;h>=0&&h<o&&(i+=e[s*o+h],c++)}n[s*o+r]=i/c}for(let s=0;s<o;s++)for(let r=0;r<o;r++){let i=0,c=0;for(let d=-t;d<=t;d++){const h=s+d;h>=0&&h<o&&(i+=n[h*o+r],c++)}e[s*o+r]=i/c}}}async function nl(e,o=[.5,1.7]){const t=Yt*2,n=document.createElement("canvas");n.width=n.height=t;const a=n.getContext("2d",{willReadFrequently:!0});a.drawImage(e,0,0,t,t);const s=a.getImageData(0,0,t,t).data,i=[0,1,2].map(I=>{const k=new Float32Array(t*t);for(let U=0;U<t*t;U++)k[U]=s[U*4+I]/255;return k}).map(I=>{const k=new Float32Array(I.length),U=[];for(let Y=0;Y<t;Y++)for(let f=0;f<t;f++){U.length=0;for(let b=-1;b<=1;b++)for(let B=-1;B<=1;B++)U.push(I[Math.min(t-1,Math.max(0,Y+b))*t+Math.min(t-1,Math.max(0,f+B))]);U.sort((b,B)=>b-B),k[Y*t+f]=U[4]}return k}),c=I=>i[0][I]*.3+i[1][I]*.55+i[2][I]*.15,d=Float32Array.from({length:t*t},(I,k)=>c(k)),h=new Float32Array(t*t),w=14;for(let I=0;I<t;I++)for(let k=0;k<t;k++){let U=0;for(let Y=-w;Y<=w;Y+=2)for(let f=-w;f<=w;f+=2){const b=I+Y,B=k+f;b>=0&&B>=0&&b<t&&B<t&&f*f+Y*Y<=w*w&&(U=Math.max(U,d[b*t+B]))}h[I*t+k]=U}j0(h,t,6);const x=i.map(I=>{const k=Float32Array.from(I);return j0(k,t,8),k}),g=(I,k,U)=>I[Math.min(t-1,Math.floor(U*t))*t+Math.min(t-1,Math.floor(k*t))],u=document.createElement("canvas");u.width=Yt*Fo[0],u.height=Yt*(Fo[1]*2+1);const p=u.getContext("2d").createImageData(u.width,u.height),y=.06,T=140,D=7;for(let I=0;I<Yt;I++)for(let k=0;k<Yt;k++){const U=(k+.5)/Yt,Y=(I+.5)/Yt,f=Math.max(1e-4,g(h,U,Y)),b=g(d,U,Y),B=Math.min(1,Math.max(.015,b/f)),R=-Math.log(B),H=x.map(L=>g(L,U,Y)),O=Math.max(1e-4,H[0]*.3+H[1]*.55+H[2]*.15),ee=H.map(L=>L/O*f),ge=.8+.06*(Xa(U*3,Y*3,1.7)-.5)*2,E=Math.min(1,R/4),v=.34+.08*(Xa(U*2.2+5,Y*2.2,3.1)-.5)*2,Q=Math.min(.08+.14*Math.sqrt(E),ge-3*y-v);let F=1;const N=[0,0,0];for(let L=0;L<ea;L++){const $=(L+.5)/ea,he=Math.exp(-.5*(($-ge)/y)**2)/(y*Math.sqrt(2*Math.PI)),ye=.35+1.3*Xa(U*9,Y*9,$*6),se=Math.max(0,1-Math.abs($-v)/Q),xe=R*(se*se*(3-2*se))/(Q*1)*ye,Z=((Math.floor(L/Fo[0])*Yt+I)*u.width+L%Fo[0]*Yt+k)*4,ve=Z+Yt*Fo[1]*u.width*4,ae=Qe=>Math.min(255,Math.round(255*Math.min(1,Qe*he/D)));p.data[Z]=ae(ee[0]),p.data[Z+1]=ae(ee[1]),p.data[Z+2]=ae(ee[2]),p.data[Z+3]=255;const ke=Math.min(255,Math.round(255*Math.sqrt(Math.min(1,xe/T))));p.data[ve]=p.data[ve+1]=p.data[ve+2]=ke,p.data[ve+3]=255;for(let Qe=0;Qe<3;Qe++)N[Qe]+=F*(p.data[Z+Qe]/255)*D/ea;F*=Math.exp(-((ke/255)**2)*T/ea)}const J=((Yt*Fo[1]*2+I)*u.width+k)*4;for(let L=0;L<3;L++)p.data[J+L]=Math.min(255,Math.round(255*N[L]));p.data[J+3]=255}u.getContext("2d").putImageData(p,0,0);const M=await new Promise((I,k)=>u.toBlob(U=>U?I(U):k(new Error("toBlob")),"image/png")),S=new Image;return S.src=URL.createObjectURL(M),await S.decode(),{image:S,tiles:Fo,res:Yt,dust:T,glow:D,shell:o}}const al={node:"kunst",credit:l("Pferdekopfnebel: ESO","Horsehead Nebula: ESO"),images:[{width:2048,url:"/universe/horsehead-2048.webp"},{width:4096,url:"/universe/horsehead-4096.webp"}],volume:e=>nl(e),depth:[.75,1.45],span:[.2699,.5721],window:[.35,.525],stars:[[.79434,.0725,1],[.26131,.4082,.997],[.22412,.58984,1],[.68141,.50098,.996],[.80302,.40039,.994],[.86632,.08,.968],[.38894,.35156,.454],[.81407,.8418,.992],[.84121,.8291,.992],[.45427,.31836,.313],[.96784,.48047,1],[.5196,.64844,.343],[.65025,.66211,.485],[.58492,.91211,.855],[.49648,.32129,.799],[.42312,.41504,.882],[.34673,.46094,.806],[.47839,.19336,.688],[.41809,.64258,1],[.44473,.465,.659],[.68442,.05566,.999],[.83417,.82943,.999],[.72663,.71875,.505],[.21809,.40527,.96],[.42111,.62109,.905],[.70251,.67676,.778],[.64422,.61426,.381],[.20503,.57227,.996],[.88744,.37207,.998],[.74472,.51953,.756],[.61139,.3571,.989],[.95477,.06152,.97],[.54975,.96615,.992],[.4124,.18717,.999],[.36784,.66309,.786],[.03417,.69727,.876],[.96784,.68066,.997],[.18258,.74316,.995],[.80838,.9834,.995],[.03719,.66699,.907],[.74171,.50977,.841],[.78693,.01562,.999],[.94975,.07031,.882],[.52362,.91992,.95],[.79095,.15332,1],[.56281,.98047,.969],[.04824,.78678,.994],[.92764,.79688,.988],[.26164,.08268,1],[.7464,.62695,.947],[.97152,.17839,.998],[.77655,.78646,.892],[.51658,.22331,.651],[.75176,.15039,.987],[.77956,.9222,.866],[.78526,.875,.859],[.27739,.44043,.721],[.9206,.9082,.514],[.96415,.05078,.997],[.97722,.06348,.991],[.66533,.00846,.999],[.45293,.22721,.575],[.1665,.7347,.917],[.81575,.72656,.86],[.29079,.4681,.968],[.73032,.67773,.739],[.93601,.45801,.996],[.87839,.85547,.496],[.96281,.94141,.429],[.38191,.21029,.988],[.41039,.66732,.737],[.20905,.54232,.995],[.73132,.53092,.748],[.69447,.03516,.93],[.53635,.0651,.998],[.05528,.62891,.893],[.85729,.17578,.902],[.82111,.21777,.99],[.92261,.90234,.718],[.98057,.39909,.993],[.98157,.36589,.981],[.60603,.03581,.993],[.57822,.88086,.447],[.89581,.38216,.995],[.13501,.0127,.991],[.0593,.65951,.909],[.22379,.93392,.503],[.22412,.01855,.98],[.94271,.00944,.953],[.12395,.08594,.992],[.86935,.06315,.973],[.8861,.01888,.906],[.95812,.84635,.548],[.82345,.03288,.955],[.82546,.16699,.975],[.45025,.69303,.469],[.11055,.70182,.754],[.43451,.6748,.518],[.09179,.00814,.958],[.8201,.78809,.672],[.41273,.34212,.412],[.5742,.67676,.397],[.82479,.81478,.69],[.95678,.97135,.494],[.50017,.86328,.294],[.67102,.83659,.394],[.1397,.97396,.46],[.5665,.4541,.347],[.42881,.83789,.302],[.61876,.63053,.388],[.87504,.90592,.482],[.62077,.41699,.311],[.93869,.91178,.458],[.73233,.56966,.652],[.43551,.72461,.433],[.71089,.44076,.496],[.53836,.7347,.287],[.53166,.65332,.335],[.21742,.82227,.524],[.90084,.94759,.442],[.39765,.67188,.62],[.51022,.72298,.274],[.47069,.28711,.355],[.72027,.93327,.45],[.71558,.93066,.43],[.59095,.8125,.263],[.19564,.8265,.508],[.71893,.71224,.534],[.44858,.61947,.465],[.68107,.8265,.332],[.62278,.80013,.307],[.45092,.72135,.377],[.65561,.81673,.333],[.66533,.51855,.511],[.31625,.35905,.388],[.66131,.83236,.319]]},sl={node:"startups",credit:l("Säulen der Schöpfung: NASA, ESA/Hubble and the Hubble Heritage Team","Pillars of Creation: NASA, ESA/Hubble and the Hubble Heritage Team"),images:[{width:2048,url:"/universe/pillars-2048.webp"},{width:4096,url:"/universe/pillars-4096.webp"}],span:[.2663,.5721],window:[.45,.65],stars:[[.10417,.265,.996],[.93686,.87305,.989],[.61979,.75,.565],[.52138,.94238,.995],[.15885,.2875,.768],[.43381,.72656,.865],[.1875,.9175,.742],[.65885,.12,.756],[.61711,.8584,.787],[.63951,.05078,.491],[.0723,.16309,.958],[.40835,.31445,.99],[.69654,.07812,.967],[.23727,.04297,.971],[.26375,.09375,.975],[.11813,.34961,.951],[.19145,.27344,.963],[.87882,.74023,.986],[.28106,.87012,.958],[.29633,.96875,.939],[.78646,.63,.606],[.53157,.04199,.473],[.4349,.27,.688],[.30729,.7325,.603],[.52342,.58984,.413],[.56771,.525,.516],[.20052,.63,.568],[.96334,.82715,.905],[.48676,.77637,.519],[.30729,.5675,.485],[.33096,.20312,.552],[.5611,.59863,.83],[.34375,.76,.607],[.96979,.68066,.999],[.14664,.60645,.841],[.18432,.60352,.855],[.0611,.42969,.856],[.3391,.96777,.906],[.13849,.53516,.838],[.14766,.66211,.804],[.73177,.4,.694],[.91955,.71094,.875],[.25866,.24316,.921],[.98846,.90658,.994],[.56517,.50781,.513],[.611,.12402,.834],[.35031,.6084,.674],[.89308,.96777,.734],[.53385,.1375,.528],[.44603,.28418,.894],[.22396,.7625,.46],[.53225,.45866,.993],[.17821,.26302,.991],[.52138,.7168,.426],[.14562,.03646,.993],[.4131,.08626,.995],[.08079,.14779,.982],[.5628,.73307,.987],[.98506,.96387,.987],[.23999,.08659,.984],[.22471,.5791,.985],[.35608,.04004,.991],[.77359,.79362,.989],[.66497,.54948,.651],[.02172,.08464,.974],[.52172,.63444,.346],[.96232,.13379,.562],[.85336,.1084,.587],[.37475,.5752,.605],[.49389,.61914,.568],[.93381,.12012,.569],[.35336,.87109,.484],[.88018,.05566,.941],[.86015,.01497,.931],[.3537,.56543,.954],[.04107,.23991,.951],[.54379,.87793,.678],[.64325,.31706,.99],[.75967,.25,.667],[.2556,.06641,.658],[.95316,.92448,.976],[.62322,.67969,.699],[.74745,.0319,.894],[.05499,.69922,.646],[.65682,.74121,.669],[.65411,.05404,.946],[.18024,.58691,.965],[.53462,.07812,.65],[.82485,.45508,.664],[.06721,.54036,.946],[.36796,.10905,.703],[.5594,.35905,.964],[.52478,.91081,.976],[.55804,.86068,.96],[.55126,.1084,.969],[.7573,.04297,.397],[.89002,.93555,.958],[.47794,.03939,.984],[.68873,.47233,.985],[.10794,.62598,.554],[.42532,.9069,.95],[.2186,.44303,.985],[.85031,.61914,.977],[.89375,.58919,.965],[.73625,.02441,.471],[.54888,.95312,.742],[.41853,.64941,.505],[.24134,.49772,.954],[.16701,.80566,.582],[.04073,.05078,.395],[.10285,.89746,.603],[.43143,.111,.988],[.86864,.1543,.462],[.63136,.16406,.649],[.02546,.33887,.448],[.60625,.79395,.578],[.889,.26758,.5],[.10794,.90918,.578],[.40631,.65625,.475],[.111,.30371,.483],[.03768,.19434,.428],[.19756,.17969,.521],[.72675,.08626,.921],[.94196,.77246,.496],[.78106,.44238,.617],[.71012,.04199,.846],[.14766,.50293,.916],[.85234,.09473,.395],[.97828,.52116,.933],[.92566,.95898,.482],[.67176,.01042,.854],[.14766,.71777,.497],[.19654,.43945,.564],[.82179,.32227,.553],[.34827,.67773,.479],[.39715,.8776,.879],[.58248,.70898,.496],[.259,.70833,.853],[.0998,.5153,.885],[.45927,.71745,.844],[.20774,.1543,.493],[.66191,.28223,.631],[.40699,.55241,.881],[.10081,.41895,.517],[.90122,.94238,.516],[.31806,.27832,.941],[.73014,.12793,.472],[.2427,.66211,.827],[.15071,.22852,.828],[.58181,.38737,.888],[.78479,.67741,.933],[.93992,.58789,.616],[.76918,.39421,.94],[.67176,.02832,.781],[.84521,.83952,.87],[.56178,.01921,.812],[.43381,.47559,.603],[.16225,.42155,.864],[.47726,.01367,.89],[.65275,.09766,.531],[.69756,.09863,.483],[.42702,.05599,.918],[.06415,.10352,.336],[.77699,.0293,.354],[.22437,.47461,.921],[.71283,.88021,.906],[.45146,.97884,.913],[.54277,.16211,.868],[.72098,.90495,.885],[.49796,.03158,.822],[.87882,.72559,.839],[.11914,.72852,.472],[.43449,.90397,.837],[.16293,.92708,.826],[.23693,.92936,.839],[.86965,.1416,.381],[.5017,.80436,.864],[.88086,.08984,.352],[.26714,.17741,.849],[.16395,.11816,.4],[.66599,.23014,.825],[.65784,.1377,.866],[.72335,.2972,.862],[.61202,.82454,.805],[.6799,.64388,.854],[.51426,.53418,.385],[.39952,.4056,.964],[.73625,.56999,.842],[.26477,.18424,.804],[.22912,.55632,.774],[.43041,.2474,.915],[.41378,.9873,.852],[.48337,.42904,.889],[.58554,.3304,.522],[.48201,.43522,.8],[.01018,.04329,.721],[.58758,.84342,.665],[.23456,.76497,.481],[.66802,.03027,.797],[.89138,.09928,.746],[.05193,.07943,.7],[.31602,.56185,.745],[.49457,.44987,.696],[.01663,.19694,.705],[.93415,.34831,.748],[.0241,.08952,.668],[.68907,.03451,.741],[.26239,.5472,.815],[.21249,.03581,.744],[.97284,.04329,.664],[.56517,.37663,.807],[.91785,.40397,.73],[.78004,.1875,.732],[.11745,.60742,.745],[.19145,.56413,.775],[.60726,.05599,.752],[.55227,.02376,.742],[.26477,.6849,.716],[.84657,.10579,.663],[.9647,.21159,.639],[.39749,.5446,.755],[.01358,.21094,.643],[.85642,.98665,.755],[.11914,.67741,.732],[.08147,.97135,.809],[.58893,.85645,.821],[.93686,.81706,.696],[.32926,.02865,.775],[.53971,.91178,.793],[.03836,.44368,.742],[.11643,.32845,.711],[.74134,.21777,.736],[.10183,.13151,.643],[.51324,.111,.793],[.04243,.30794,.655],[.14392,.16081,.702],[.31874,.37598,.755],[.26375,.6735,.687],[.8554,.21875,.642],[.2909,.91829,.573],[.33333,.67904,.707],[.10896,.41504,.747],[.17719,.84245,.76],[.11677,.42188,.741],[.05329,.31022,.64],[.63951,.11947,.831],[.02308,.35417,.651],[.21724,.01855,.658],[.60896,.08398,.726],[.10523,.35384,.693],[.79124,.81315,.784],[.17346,.88607,.752],[.19484,.22201,.703],[.04107,.78906,.744],[.88697,.66764,.839],[.12288,.33952,.695],[.50238,.05697,.755],[.52206,.05176,.723],[.50102,.06348,.762],[.62356,.21549,.805]]},il={node:"apps",credit:l("Krebsnebel: NASA, ESA and Allison Loll/Jeff Hester (Arizona State University). Acknowledgement: Davide De Martin (ESA/Hubble)","Crab Nebula: NASA, ESA and Allison Loll/Jeff Hester (Arizona State University). Acknowledgement: Davide De Martin (ESA/Hubble)"),images:[{width:2048,url:"/universe/crab-2048.webp"},{width:3864,url:"/universe/crab-3864.webp"}],span:[.2778,.5721],window:[.775,.8],stars:[[.86,.89,.764],[.6875,.8725,.723],[.9125,.71,.707],[.53,.0975,.765],[.4325,.1125,.395],[.815,.2575,.754],[.50879,.1123,.988],[.88184,.26562,.984],[.04297,.08691,.984],[.05664,.91406,.964],[.08984,.54004,.585],[.12109,.92188,.935],[.33398,.11426,.937],[.87988,.78711,.939],[.0918,.43848,.939],[.325,.8575,.588],[.18359,.83105,.56],[.16309,.88477,.999],[.27637,.06152,1],[.08073,.15007,.999],[.70508,.98698,1],[.02995,.62728,.999],[.24512,.44531,.83],[.74,.93,.332],[.65723,.84277,.998],[.74121,.74023,.632],[.0925,.1775,.316],[.59766,.03516,.863],[.51953,.96777,.86],[.8725,.8275,.298],[.0127,.92188,.999],[.21875,.96973,.775],[.2002,.88867,.779],[.33887,.06152,.745],[.05469,.89062,.746],[.1123,.23828,.739],[.69922,.6875,.821],[.07031,.46387,.764],[.43359,.92383,.728],[.31836,.63965,.938],[.16699,.22852,.703],[.96094,.96387,.723],[.55371,.03223,.673],[.10547,.68945,.655],[.85156,.9248,.674],[.47168,.91797,.691],[.55664,.09961,.735],[.96484,.41406,.643],[.08301,.75488,.842],[.95801,.38477,.644],[.11914,.83301,.664],[.7825,.9175,.207],[.39258,.11621,.396],[.73047,.27539,.971],[.31803,.91471,.535],[.64128,.80078,.701],[.3584,.78613,.855],[.78385,.55729,.893],[.865,.0775,.176],[.24577,.0459,.988],[.2347,.9834,.987],[.03255,.89746,.976],[.97331,.7321,.988],[.91406,.19434,.316],[.2207,.40723,.78],[.32715,.5599,.909],[.93848,.26758,.991],[.04688,.67188,.302],[.27767,.86686,.985],[.7725,.89,.144],[.74512,.2168,.922],[.38802,.13867,.391],[.3737,.91178,.538],[.2181,.69792,.998],[.73893,.78613,.981],[.90658,.31641,.538],[.2975,.1175,.121],[.87402,.12988,.476],[.0825,.1225,.119],[.75977,.76725,.989],[.6125,.075,.129],[.67773,.08398,.388],[.1575,.065,.112],[.81055,.3457,.894],[.34928,.0472,.975],[.03939,.47526,.974],[.22266,.36426,.576],[.05013,.22461,.929],[.0791,.82422,.969],[.92448,.11947,.899],[.7373,.07129,.991],[.99154,.66048,.901],[.90007,.67806,.952],[.22363,.8125,.711],[.49349,.14323,.552],[.86849,.90658,.859],[.59798,.95378,.842],[.98079,.77734,.851],[.43164,.1377,.981],[.4834,.66406,.961],[.25879,.2627,.975],[.49284,.07878,.492],[.69987,.88346,.827],[.90853,.41276,.962],[.89941,.12402,.143],[.03125,.71973,.333],[.01562,.61198,.744],[.20898,.80469,.647],[.87826,.23633,.715],[.12891,.46354,.984],[.65137,.19629,.755],[.16113,.23242,.445],[.89844,.5957,.314],[.25521,.56315,.986],[.28776,.27474,.668],[.08887,.36035,.428],[.1709,.96387,.411],[.37109,.8252,.777],[.88932,.22038,.634],[.30697,.30827,.98],[.8929,.41276,.667],[.62305,.87891,.41],[.84115,.79264,.865],[.69401,.73372,.993],[.88607,.66797,.898],[.80339,.2985,.854],[.91341,.60449,.428],[.09538,.84798,.811],[.5013,.22493,.835],[.06641,.49935,.44],[.05924,.56608,.515],[.40983,.88672,.642],[.13965,.05469,.349],[.90951,.28223,.515],[.78288,.6377,.731],[.49805,.0918,.3],[.39128,.95703,.763],[.34147,.38053,.889],[.07129,.22754,.34],[.37012,.9847,.332],[.15788,.95052,.722],[.89355,.14518,.764],[.93555,.88672,.341],[.55013,.07292,.726],[.97363,.3916,.341],[.03516,.74837,.563],[.15853,.75033,.924],[.50163,.13542,.957],[.16309,.03906,.14],[.72363,.11035,.345],[.85026,.60384,.632],[.64616,.80143,.954],[.90853,.29199,.551],[.39876,.6123,.981],[.1429,.19141,.645],[.67904,.13184,.883],[.14779,.64355,.793],[.03353,.61719,.665],[.06934,.85059,.152],[.9502,.94629,.637],[.15983,.83171,.565],[.05241,.30827,.614],[.28613,.20703,.328],[.31706,.42839,.986],[.40137,.65723,.812],[.8291,.87663,.621],[.10254,.67285,.57],[.19141,.20117,.13],[.05078,.38379,.275],[.98763,.23177,.585],[.86979,.07617,.598],[.5293,.21322,.976],[.35254,.05273,.27],[.74251,.85384,.6],[.65365,.10319,.383],[.37565,.83464,.793],[.1224,.5293,.956],[.21191,.88574,.179],[.07617,.41602,.263],[.51172,.20801,.646],[.7946,.87565,.552],[.93424,.2002,.56],[.31445,.93262,.277],[.78971,.94792,.537],[.63802,.17904,.963],[.56152,.38281,.969],[.05957,.75326,.544],[.63021,.03223,.509],[.93978,.03288,.504],[.25098,.5957,.691],[.09473,.78939,.492],[.93262,.52637,.288],[.2972,.7181,.899],[.45117,.15625,.44],[.91602,.03971,.488],[.77734,.18034,.964],[.5931,.13086,.53],[.40625,.94987,.502],[.83236,.16374,.587],[.88737,.1569,.414],[.8291,.8584,.242],[.76465,.95898,.233],[.34798,.57715,.96],[.44727,.96908,.482],[.84733,.47038,.722],[.9349,.76628,.484],[.30566,.8903,.474],[.23926,.40007,.781],[.23893,.87044,.467],[.89128,.55273,.487],[.5332,.20703,.563],[.22819,.55762,.757],[.59863,.34082,.998],[.22233,.49349,.987],[.69434,.65299,.734],[.80469,.4043,.793],[.81445,.09668,.286],[.01595,.98047,.414],[.03906,.70898,.289],[.93457,.6875,.216],[.27376,.5651,.663],[.53581,.70182,.969],[.50749,.97884,.412],[.06868,.36621,.409],[.93945,.65527,.212],[.64551,.11035,.323],[.77051,.89388,.394],[.54199,.19596,.73],[.02799,.35319,.384],[.25879,.60449,.653],[.08398,.88184,.179],[.2998,.16992,.188],[.68978,.65462,.831],[.92676,.71224,.685],[.47559,.94922,.184],[.46777,.49056,.995],[.16992,.46484,.607],[.86165,.60059,.836],[.28027,.05111,.359],[.26335,.98275,.364],[.2666,.56738,.548],[.86556,.7168,.772],[.57422,.11882,.771],[.04069,.93164,.345],[.6084,.8877,.183],[.65234,.8125,.851],[.04102,.80339,.661],[.29915,.26953,.569],[.80371,.96354,.352],[.01562,.79329,.363],[.71191,.16406,.514],[.13607,.79264,.751],[.66764,.55762,.959],[.03971,.73828,.697],[.73112,.32194,.965],[.66764,.93262,.334],[.69792,.12598,.458],[.20312,.03125,.319],[.75651,.87695,.335],[.40234,.30176,.825]]},rl={node:"management",credit:l("Ringnebel: ESA/Webb, NASA, CSA, M. Barlow, N. Cox, R. Wesson","Ring Nebula: ESA/Webb, NASA, CSA, M. Barlow, N. Cox, R. Wesson"),images:[{width:2048,url:"/universe/ring-2048.webp"},{width:4096,url:"/universe/ring-4096.webp"}],span:[.2738,.5721],window:[.65,.775],stars:[[.88071,.195,.954],[.15482,.115,.835],[.76908,.97168,.957],[.18274,.7325,.764],[.23858,.4925,.943],[.84772,.09,.583],[.70051,.73,.576],[.34688,.28223,.919],[.96531,.92871,.777],[.07037,.04297,.805],[.54822,.8625,.457],[.65482,.7975,.472],[.34264,.4575,.825],[.11298,.13281,.874],[.18632,.65625,.52],[.08424,.3877,.837],[.48662,.55176,.936],[.91972,.33887,.874],[.86224,.76562,.774],[.84836,.61621,.762],[.78934,.9075,.391],[.50842,.75684,.842],[.76313,.53027,.928],[.8198,.8175,.37],[.84518,.8775,.354],[.0736,.89,.356],[.73604,.86,.349],[.84242,.62988,.62],[.92386,.105,.318],[.17867,.00977,.786],[.94914,.57845,.983],[.04361,.08301,.774],[.67005,.095,.34],[.86323,.57227,.618],[.06541,.96387,.666],[.36075,.85449,.727],[.5,.8875,.337],[.40355,.135,.375],[.48761,.94727,.717],[.91774,.61035,.722],[.11675,.91,.262],[.79187,.91309,.662],[.94549,.34766,.751],[.88702,.69629,.702],[.84264,.93,.325],[.1328,.55762,.73],[.25074,.03613,.595],[.56591,.85156,.711],[.47968,.27148,.902],[.24579,.14551,.642],[.55996,.83203,.715],[.77015,.35872,.984],[.91873,.53418,.471],[.26065,.18555,.659],[.37817,.8475,.27],[.50254,.7925,.403],[.20317,.74805,.6],[.59564,.17676,.668],[.9108,.42871,.7],[.95045,.81055,.616],[.89693,.33789,.711],[.76412,.64746,.524],[.3731,.4725,.734],[.19722,.37793,.816],[.7335,.805,.269],[.33756,.9275,.227],[.48985,.6175,.722],[.15059,.58691,.723],[.56091,.9175,.259],[.10208,.18652,.521],[.04658,.43652,.265],[.70305,.8825,.192],[.17259,.265,.242],[.89564,.36003,.71],[.93459,.06934,.429],[.41427,.09375,.471],[.18274,.8175,.202],[.11675,.6275,.22],[.2132,.2675,.305],[.80317,.97624,.867],[.68528,.9275,.168],[.63826,.43652,.852],[.51651,.13249,.863],[.45178,.1075,.25],[.9138,.94661,.962],[.08686,.9541,.961],[.2002,.71777,.403],[.07532,.49512,.34],[.82332,.11165,.95],[.49604,.55241,.955],[.30746,.97721,.974],[.13078,.19564,.967],[.464,.98893,.971],[.98283,.82161,.915],[.98646,.33203,.958],[.17867,.72168,.935],[.68065,.38607,.993],[.88243,.15072,.429],[.50297,.84082,.973],[.32805,.54883,.814],[.51536,.40234,.753],[.6115,.39453,.808],[.84974,.74056,.921],[.37384,.98047,.898],[.70367,.78906,.306],[.98316,.72721,.68],[.23984,.45801,.813],[.93824,.611,.879],[.43791,.2207,.824],[.07929,.8252,.27],[.11893,.52832,.351],[.76115,.13379,.314],[.1998,.62988,.736],[.04757,.35254,.201],[.3352,.96842,.803],[.86422,.15625,.248],[.02874,.25781,.52],[.93461,.99023,.709],[.48662,.84863,.252],[.47094,.17676,.708],[.67393,.07617,.53],[.30823,.91113,.496],[.46085,.38672,.738],[.04955,.03516,.478],[.85431,.91895,.224],[.87979,.47135,.685],[.83251,.86621,.431],[.06473,.76009,.954],[.83719,.03353,.889],[.71004,.01823,.88],[.10535,.97331,.889],[.93692,.47526,.413],[.09577,.03809,.877],[.75264,.94076,.9],[.4072,.11458,.674],[.14866,.24902,.254],[.98778,.88379,.857],[.65312,.74023,.616],[.69089,.17025,.905],[.95905,.42285,.877],[.04559,.79395,.395],[.09676,.60742,.867],[.47754,.45215,.972],[.86918,.68848,.296],[.51816,.47917,.983],[.23712,.63346,.859],[.12587,.68848,.414],[.98943,.56217,.841],[.73976,.06901,.808],[.90287,.28711,.581],[.59478,.94076,.612],[.89531,.82845,.838],[.68296,.67155,.973],[.47754,.82096,.641],[.60469,.83203,.867],[.29039,.88965,.368],[.1397,.59017,.633],[.83454,.72396,.866],[.66513,.77148,.936],[.3646,.57747,.97],[.95639,.68555,.428],[.90423,.24772,.89],[.6146,.90918,.538],[.23613,.43294,.759],[.1998,.37109,.716],[.53435,.53971,.973],[.24934,.70964,.869],[.61051,.63574,.9],[.7249,.53385,.864],[.72721,.58984,.982],[.94846,.0498,.377],[.35481,.2168,.426],[.30185,.30143,.954],[.90588,.54688,.384],[.75528,.61849,.968],[.98382,.37826,.783],[.21004,.59635,.857],[.74835,.66699,.888],[.76717,.42253,.957],[.27741,.33333,.797],[.84841,.8597,.324],[.63429,.82129,.41],[.11199,.74023,.373],[.09613,.6377,.346],[.87413,.32422,.6],[.20218,.91895,.285],[.74538,.63346,.726],[.63033,.94238,.336],[.92305,.51042,.566],[.14371,.8457,.289],[.61427,.2054,.462],[.93263,.20117,.241],[.82458,.64062,.297],[.55515,.72331,.928],[.58672,.1875,.332],[.58672,.58984,.735],[.70608,.39225,.816],[.9227,.15723,.328],[.65808,.11816,.346],[.24306,.34115,.729],[.19425,.70215,.359],[.69221,.33984,.871],[.98415,.10514,.58],[.72349,.77734,.269],[.51933,.95996,.353],[.09379,.50195,.422],[.37463,.44238,.832],[.91576,.68457,.34],[.19881,.65918,.471],[.95244,.54525,.282],[.26264,.0791,.28],[.18758,.4235,.943],[.83851,.34473,.95],[.33785,.88444,.378],[.46731,.59993,.854],[.80152,.92253,.41],[.21705,.02441,.258],[.17801,.57585,.715],[.88474,.56641,.431],[.73976,.53711,.783],[.70466,.83008,.311],[.83647,.09863,.271],[.29789,.19727,.427],[.70046,.74251,.5],[.60357,.92285,.304],[.74108,.33854,.824],[.09911,.79883,.27],[.35007,.41406,.789],[.46565,.56055,.927],[.77543,.43848,.954],[.74529,.42871,.752],[.19848,.68229,.279],[.46565,.21777,.843],[.90684,.59082,.313],[.22993,.30469,.412],[.01189,.72038,.77],[.09613,.04785,.219],[.98745,.09733,.746],[.59465,.20312,.442],[.66898,.16699,.292],[.35481,.48926,.75],[.85007,.7041,.808],[.21433,.60514,.933],[.86918,.53809,.437],[.74967,.07585,.711],[.9072,.80469,.764],[.90059,.30729,.504],[.87512,.69141,.301],[.4181,.24544,.783],[.31473,.14811,.812],[.01552,.40137,.674],[.50297,.1696,.602],[.01486,.31738,.657],[.4105,.39616,.812],[.05218,.62793,.685],[.07827,.22168,.692],[.58771,.49805,.755],[.71664,.50228,.747],[.79954,.46257,.764],[.5218,.92969,.719]]},ll={node:"live-produkt",credit:l("Orionnebel: NASA, ESA, M. Robberto (STScI/ESA) and the Hubble Space Telescope Orion Treasury Project Team","Orion Nebula: NASA, ESA, M. Robberto (STScI/ESA) and the Hubble Space Telescope Orion Treasury Project Team"),images:[{width:2048,url:"/universe/orion-2048.webp"},{width:4096,url:"/universe/orion-4096.webp"},{width:8192,url:"/universe/orion-8192.webp"}],span:[.2778,.5721],window:[.5,.65],stars:[[.6875,.8125,.919],[.13,.9275,.658],[.52832,.08008,.968],[.09375,.42285,.97],[.55371,.26758,.653],[.16113,.62402,.913],[.825,.585,.554],[.31934,.5127,.966],[.30371,.14258,.843],[.2825,.0825,.54],[.61426,.57812,.584],[.95996,.90137,.864],[.95215,.06543,.831],[.715,.2875,.586],[.4025,.0775,.449],[.91113,.96973,.708],[.94043,.89648,.714],[.535,.165,.474],[.29264,.14876,.983],[.6175,.6825,.601],[.21289,.18945,.423],[.36133,.50488,.981],[.32031,.77637,.851],[.22266,.13086,.773],[.64453,.77637,.834],[.8623,.33594,.437],[.74642,.00879,.998],[.64355,.50488,.508],[.74805,.48535,.883],[.555,.6725,.499],[.98568,.43522,.998],[.5791,.51367,.823],[.91634,.57812,.998],[.73828,.42773,.802],[.31,.71,.501],[.3325,.7675,.445],[.41309,.55957,.769],[.09831,.10254,.982],[.18359,.02246,.987],[.60677,.05664,.981],[.23242,.61133,.773],[.3623,.5918,.791],[.8252,.65039,.482],[.95768,.61393,.991],[.47233,.99089,.988],[.44792,.97982,.982],[.70703,.79492,.529],[.22168,.3457,.798],[.32487,.41667,.738],[.40527,.7168,.619],[.1862,.2373,.983],[.35645,.11296,.99],[.84798,.73568,.99],[.1901,.27018,.996],[.78646,.74414,.983],[.54688,.63965,.561],[.74707,.56152,.976],[.37077,.19141,.915],[.35742,.04199,.567],[.38281,.69792,.955],[.06706,.25911,.967],[.61361,.44564,.987],[.22201,.88704,.981],[.36947,.0319,.962],[.7959,.61816,.738],[.42773,.72656,.542],[.38574,.03385,.946],[.14258,.10482,.926],[.69368,.97591,.943],[.81673,.08822,.93],[.72624,.08203,.962],[.22526,.06901,.941],[.45866,.97754,.952],[.49316,.95117,.524],[.66309,.2959,.816],[.49284,.32259,.763],[.76693,.83366,.951],[.14876,.63151,.947],[.83691,.58822,.859],[.43066,.21191,.65],[.35156,.84863,.573],[.77246,.38835,.666],[.5166,.9043,.855],[.70312,.50684,.694],[.4834,.23633,.646],[.56055,.19824,.93],[.40039,.83105,.899],[.50521,.67122,.924],[.4668,.70312,.627],[.60938,.72493,.939],[.42676,.22559,.625],[.18555,.08203,.404],[.65918,.04395,.371],[.24674,.25456,.958],[.4873,.89941,.469],[.27539,.92773,.392],[.84538,.59798,.756],[.52669,.79102,.903],[.83496,.16016,.42],[.20312,.3584,.49],[.48177,.73568,.903],[.08496,.66309,.349],[.36751,.68294,.916],[.9847,.7526,.291],[.67676,.91699,.439],[.18652,.11523,.387],[.15625,.17676,.373],[.59896,.46712,.931],[.37598,.07031,.427],[.5166,.88184,.452],[.22266,.25488,.482],[.92383,.80469,.324],[.2334,.27669,.523],[.92773,.78906,.336],[.77441,.88086,.382],[.34668,.0127,.884],[.69141,.02734,.276],[.91504,.68164,.417],[.7959,.83301,.397],[.40723,.19824,.57],[.1696,.85319,.874],[.72168,.34212,.936],[.9707,.63151,.862],[.96777,.80078,.328],[.46615,.97721,.9],[.82715,.06445,.321],[.15885,.22135,.894],[.23958,.88477,.903],[.44727,.1709,.45],[.70312,.03158,.79],[.12402,.11393,.801],[.23698,.10449,.892],[.81348,.84863,.356],[.79915,.44401,.963],[.0778,.4554,.878],[.19629,.27637,.515],[.25781,.09505,.876],[.50684,.73145,.551],[.42285,.92546,.831],[.10938,.51953,.403],[.63965,.60156,.602],[.47754,.89355,.391],[.22005,.33529,.478],[.10124,.44401,.843],[.85319,.75423,.833],[.93262,.7373,.76],[.33984,.8418,.434],[.1123,.22298,.731],[.12565,.03613,.699],[.42904,.10905,.813],[.27214,.02148,.744],[.43522,.9873,.77],[.32715,.82617,.432],[.12012,.13639,.686],[.64844,.98503,.748],[.21029,.74772,.887],[.83691,.14648,.312],[.44238,.76465,.506],[.69336,.48926,.522],[.27799,.8112,.844],[.39551,.35449,.914],[.51204,.90755,.778],[.70996,.74805,.458],[.61328,.71191,.522],[.51367,.7627,.532],[.88021,.19401,.697],[.6888,.84277,.827],[.39258,.14453,.424],[.58105,.89355,.372],[.32064,.30273,.909],[.68066,.69727,.526],[.08008,.81836,.234],[.28743,.38672,.919],[.41862,.90039,.75],[.44922,.77832,.486],[.76172,.59375,.506],[.64062,.66309,.53],[.79883,.1582,.7],[.44596,.01953,.583],[.40039,.83691,.425],[.30762,.68262,.55],[.4235,.21257,.848],[.47363,.18457,.416],[.41406,.80078,.455],[.38607,.2998,.892],[.81836,.63542,.821],[.41211,.69336,.51],[.47461,.2334,.485],[.39551,.85254,.397],[.85579,.62272,.838],[.16634,.28906,.714],[.29264,.82617,.743],[.57324,.94238,.315],[.51758,.0459,.227],[.98079,.80241,.61],[.29004,.64551,.588],[.65039,.51204,.86],[.81348,.55859,.863],[.55078,.65267,.813],[.67285,.44824,.845],[.1849,.31315,.703],[.38965,.75391,.483],[.61361,.65299,.856],[.69922,.64941,.496],[.53613,.82064,.765],[.64518,.42253,.895],[.45996,.78125,.47],[.72363,.62565,.807],[.65723,.57227,.547],[.8151,.61979,.783],[.18066,.736,.692],[.55957,.77734,.476],[.57943,.43945,.91],[.23828,.09863,.31],[.42383,.16374,.694],[.56152,.64355,.491],[.71777,.6748,.505],[.6416,.47363,.801],[.20378,.61133,.87],[.53451,.60059,.798],[.32389,.28158,.855],[.84635,.55762,.875],[.66699,.63997,.769],[.56283,.19238,.687],[.43359,.73958,.746],[.39128,.72559,.754],[.7819,.66699,.745],[.35449,.68522,.767],[.73958,.5599,.787],[.38314,.29362,.775],[.31185,.27604,.861],[.60156,.69499,.747],[.27018,.56152,.873],[.60384,.78809,.68],[.90527,.45443,.704],[.22786,.58984,.836],[.24414,.57259,.828],[.8125,.59538,.713],[.69173,.45247,.715],[.65625,.65234,.728],[.65918,.45801,.713],[.20833,.49056,.713],[.65951,.34961,.828],[.54199,.95931,.502],[.33887,.64388,.773],[.62793,.39128,.786],[.26465,.61719,.806],[.36165,.52734,.904],[.42122,.0651,.343],[.31055,.63965,.768],[.20736,.18294,.548],[.4349,.26042,.647],[.40267,.56283,.883],[.32552,.27572,.768],[.89909,.0127,.635],[.43001,.61882,.723],[.35156,.62207,.745],[.63477,.02051,.66],[.23763,.59961,.772],[.65495,.26953,.714]]},D0=[],Ys=e=>[Math.cos(e.bearing)*Math.cos(e.height),Math.sin(e.height),Math.sin(e.bearing)*Math.cos(e.height)],X0=[tl,sl,al,il,rl,ll,...D0.map(e=>({...e.picture,node:e.anchor,reach:14,apart:Ys(e)}))],cl=D0.map(e=>{const[o,t]=e.picture.span??[1,1];return{name:e.name,anchor:e.anchor,image:e.picture.images[0].url,credit:e.picture.credit,size:e.size,aspect:o*360/(t*174.8),dir:Ys(e)}});function dl(e){const o=[...e.nodes],t=[...e.edges],n=new Set(o.map(i=>i.id)),a=new Map;for(const i of e.edges)i.primary&&a.set(i.from,[...a.get(i.from)??[],i.to]);const s=new Map(o.map(i=>[i.id,i])),r=(i,c=new Set)=>(a.get(i)??[]).some(d=>!c.has(d)&&(c.add(d),!!s.get(d)?.remote||r(d,c)));for(const i of D0){if(!n.has(i.anchor)||r(i.anchor))continue;const c=o.findIndex(h=>h.id===i.anchor);o[c]={...o[c],type:"Person"};const d=(h,w,x)=>{o.push({id:h,title:w,type:"Thema",summary:l(`Demo – steht hier, bis ${i.name} über den Hub teilt; dann ersetzt durch das, was ${i.name} wirklich teilt.`,`Demo – stands here until ${i.name} shares over the hub; then replaced by what ${i.name} really shares.`),remote:{share:"demo",origin:i.name,origId:h,bot:!1,online:!1,at:""}}),t.push({id:`${x}>${h}`,from:x,to:h,type:"UNTERTHEMA",sourceIds:[],primary:!0})};i.demo.forEach(([h,w],x)=>{const g=`demo-${i.anchor}-${x}`;d(g,h,i.anchor),w.forEach((u,p)=>d(`${g}-${p}`,u,g))})}return{...e,nodes:o,edges:t}}const hl={id:"tech",name:"Tech-Planet",description:"Maschinenwelt wie eine Platine: Metallplatten, Leiterbahnen mit Lötpunkten, nachts cyanfarben leuchtend, Orbitalringe mit Stationen – für Produktion, CAD, Prototypen, Code.",nameEn:"Tech planet",descriptionEn:"Machine world like a circuit board: metal plates, traces with solder points glowing cyan at night, orbital rings with stations – for production, CAD, prototypes, code.",colors:["#7a8698","#3fe0ff"],params:[{name:"lichter",hint:"Leuchten der Leiterbahnen und Werklichter auf der Nachtseite, 0 dunkel … 1 hell und dicht",default:.6},{name:"raster",hint:"Anteil der Fläche mit Leiterbahn-Raster, 0 kaum … 1 überall",default:.5},{name:"ringe",hint:"Orbitalringe und Stationen, 0 keine … 0.5 ein Ring … 1 zwei dichte Ringe",default:.5}],glsl:`
    const vec3 tech_AMBER = vec3(1.0, 0.62, 0.28);

    // cube-sphere chart: equal-angle coordinates 0..1 on one of six faces (the faces are the machine plates)
    vec3 tech_chart(vec3 q) {
      vec3 a = abs(q); vec2 uv; float f;
      if (a.x >= a.y && a.x >= a.z) { uv = q.zy / a.x; f = q.x > 0.0 ? 0.0 : 1.0; }
      else if (a.y >= a.z) { uv = q.xz / a.y; f = q.y > 0.0 ? 2.0 : 3.0; }
      else { uv = q.xy / a.z; f = q.z > 0.0 ? 4.0 : 5.0; }
      uv = atan(uv) * 1.2732395;
      return vec3(uv * 0.5 + 0.5, f);
    }
    float tech_hexd(vec2 p) { p = abs(p); return max(dot(p, vec2(0.5, 0.8660254)), p.x); }
    // line of half width w at edge distance e; fades to its mean coverage when the level is not resolvable (k)
    float tech_line(float e, float w, float px, float k, float mean) {
      return mix(mean, 1.0 - smoothstep(w - px * 0.5, w + px * 0.5, e), k);
    }
    // one Manhattan trace run with pads at both ends; coordinate along the run a, across b (cell units)
    vec2 tech_run(float a, float b, float lane, float sd, float pxc) {
      float ox = hash21(vec2(lane, sd)) * 6.0;
      float s = floor((a + ox) / 5.0);
      float h = hash21(vec2(s, lane + sd * 3.1));
      if (h > 0.42) return vec2(0.0);
      float x0 = s * 5.0 - ox + 0.5, x1 = x0 + 2.0 + floor(fract(h * 13.7) * 2.99);
      float dx = max(max(x0 - a, a - x1), 0.0);
      float line = 1.0 - smoothstep(0.11 - pxc * 0.5, 0.11 + pxc * 0.5, length(vec2(dx, b)));
      float pd = min(length(vec2(a - x0, b)), length(vec2(a - x1, b)));
      float pad = (1.0 - smoothstep(0.30 - pxc * 0.5, 0.30 + pxc * 0.5, pd)) * mix(1.0, 0.35, 1.0 - smoothstep(0.1 - pxc * 0.5, 0.1 + pxc * 0.5, pd));
      return vec2(line, pad);
    }
    // ring plane hit (orthographic along view z): world normal Nw → point P in view space on the plane
    vec3 tech_ringP(vec2 p, vec3 N) {
      float nz = (N.z < 0.0 ? -1.0 : 1.0) * max(abs(N.z), 0.002);
      return vec3(p, -(N.x * p.x + N.y * p.y) / nz);
    }
    float tech_ringShadow(vec3 n, vec3 N, float R, float W) {
      float den = dot(N, vL);
      den = (den < 0.0 ? -1.0 : 1.0) * max(abs(den), 0.002);
      float t = -dot(N, n) / den;
      float s = length(n + t * vL) - R;
      return t > 0.0 ? 1.0 - smoothstep(W * 0.7, W * 1.3, abs(s)) : 0.0;
    }
    // orbital ring with station lights: rgb premultiplied, a = band coverage (both already hidden behind the disc)
    vec4 tech_ring(vec2 p, float cover, vec3 Nw, float R, float W, float rot, float dens, float seed) {
      vec3 N = normalize(mat3(viewMatrix) * Nw);
      vec3 P = tech_ringP(p, N);
      float r = length(P), s = r - R, aa = max(fwidth(r), 1e-4);
      float band = clamp((min(s + aa * 0.5, W) - max(s - aa * 0.5, -W)) / aa, 0.0, 1.0);
      float tone = mix(0.8, 0.62 + 0.38 * smoothstep(-0.3, 0.3, cos(s / W * 7.0 + seed * 9.0)), clamp(W * vPx / 5.0, 0.0, 1.0));
      float vis = mix(1.0 - cover, 1.0, step(0.0, P.z));
      float sl = dot(P, vL);
      float sh = sl < 0.0 ? smoothstep(0.95, 1.05, length(P - sl * vL)) : 1.0;
      vec3 alb = mix(vec3(0.55, 0.6, 0.68), vPal1, 0.4);
      // lit by the sun on its faces plus light scattered along the thin structure (never fully black on the day side)
      float sunK = (0.25 + 0.75 * abs(dot(N, vL))) * sh;
      vec3 col = alb * (0.04 + 0.95 * sunK) * tone * band;
      vec3 Pw = P * mat3(viewMatrix);
      vec3 e1 = normalize(cross(Nw, vec3(1.0, 0.0, 0.0))), e2 = cross(Nw, e1);
      float ang = atan(dot(Pw, e2), dot(Pw, e1)) - rot;
      float M = 28.0, sec = floor(ang / 6.2831853 * M);
      float hs = hash21(vec2(sec, seed * 71.0));
      float th = (sec + 0.5) / M * 6.2831853 + rot;
      vec3 S = R * (cos(th) * e1 + sin(th) * e2), dv = Pw - S;
      float rs = max(0.016, 1.3 / max(vPx, 1.0));
      float st = exp(-dot(dv, dv) / (rs * rs)) * step(hs, dens) * (0.55 + 0.45 * fract(hs * 5.3));
      vec3 lc = mix(tech_AMBER, mix(vPal2, vec3(1.0), 0.5), step(0.4, fract(hs * 7.3)));
      col += lc * st * 1.5 * mix(0.5, 1.0, smoothstep(6.0, 30.0, vPx));
      return vec4(col, band) * vis;
    }

    vec4 planet_tech(vec2 p, float d, vec3 n, float cover) {
      float lichter = vLook.y, raster = vLook.z, ringe = vLook.w;
      float l = dot(n, vL);
      vec3 q = planetFrame(n, 0.02);
      float px = max(length(fwidth(q)) * 0.64, 1e-5);          // one screen pixel in chart units

      // rings: world normals near the planet's equator plane (axis = body y, see planetFrame)
      float tilt = (vSeed - 0.5) * 0.8;
      vec3 axis = vec3(0.0, cos(tilt), -sin(tilt));
      vec3 hr = hash33(vec3(vSeed * 113.0, 5.0, 9.0));
      vec3 Nw1 = normalize(axis + vec3(0.3 * (hr.x - 0.5), 0.0, 0.3 * (hr.y - 0.5)));
      vec3 Nw2 = normalize(axis + vec3(0.9 * (hr.y - 0.5), 0.0, 0.9 * (0.5 - hr.z)));
      float R1 = 1.55 + 0.15 * hr.z, R2 = 2.0 + 0.2 * hr.x;
      float k1r = smoothstep(0.02, 0.25, ringe), k2r = smoothstep(0.5, 0.8, ringe);

      vec4 c = vec4(0.0);
      if (cover > 0.0) {
        vec3 ch = tech_chart(q);
        vec2 t = ch.xy;
        float sd = ch.z * 7.13 + vSeed * 91.7;

        float popR = pfbm(q * 2.3 + vSeed * 13.0, min(planetOctaves(2.3), 4.0));
        float built = smoothstep(0.38, 0.6, popR), core = smoothstep(0.55, 0.75, popR);

        // districts
        float N1 = 3.0 + floor(vSeed * 2.99), c1 = 1.0 / N1;
        vec2 g1 = t * N1, i1 = floor(g1), f1 = fract(g1), m1 = min(f1, 1.0 - f1);
        vec3 h1 = hash33(vec3(i1, sd));
        float hx = hash31(vec3(i1, sd + 4.1));
        float k1 = smoothstep(1.5, 5.0, c1 / px), w1 = c1 * 0.028;
        float s1 = tech_line(min(m1.x, m1.y) * c1, w1, px, k1, 1.0 - pow(1.0 - 2.0 * w1 / c1, 2.0));

        // blocks: rectangular or hexagonal machine halls
        bool hexD = hx < 0.25;
        vec2 i2, f2, cc;
        float e2, c2, hd = 0.0;
        if (hexD) {
          float hn = 3.0 + floor(h1.x * 2.99);
          vec2 u = f1 * hn;
          const vec2 hs = vec2(1.0, 1.7320508);
          vec4 hc = floor(vec4(u, u - vec2(0.5, 0.8660254)) / hs.xyxy) + 0.5;
          vec2 ha = u - hc.xy * hs, hb = u - (hc.zw + 0.5) * hs;
          bool A = dot(ha, ha) < dot(hb, hb);
          vec2 hl = A ? ha : hb;
          i2 = A ? hc.xy : hc.zw + 9.43;
          hd = tech_hexd(hl);
          c2 = c1 / hn; cc = vec2(c2); e2 = (0.5 - hd) * c2; f2 = hl + 0.5;
        } else {
          vec2 n2 = 2.0 + floor(h1.xy * 3.99), g2 = f1 * n2;
          i2 = floor(g2); f2 = fract(g2); cc = c1 / n2;
          vec2 m2 = min(f2, 1.0 - f2) * cc;
          e2 = min(m2.x, m2.y); c2 = min(cc.x, cc.y);
        }
        vec3 h2 = hash33(vec3(i2 + i1 * 17.0, sd + 1.3));
        float k2 = smoothstep(1.5, 5.0, c2 / px), w2 = c2 * 0.06;
        float s2 = tech_line(e2, w2, px, k2, min(4.0 * w2 / c2, 1.0));

        // lots (in hex halls: a courtyard ring instead)
        vec3 h3; float c3, s3;
        if (hexD) {
          h3 = h2; c3 = c2;
          float w3 = c2 * 0.03;
          s3 = tech_line(abs(hd - 0.27) * c2, w3, px, k2, 0.2);
        } else {
          vec2 n3 = 1.0 + floor(h2.xy * 2.99), g3 = f2 * n3, i3 = floor(g3), f3 = fract(g3);
          vec2 cc3 = cc / n3, m3 = min(f3, 1.0 - f3) * cc3;
          c3 = min(cc3.x, cc3.y);
          h3 = hash33(vec3(i3 + i2 * 5.0 + i1 * 37.0, sd + 2.7));
          float k3a = smoothstep(1.5, 5.0, c3 / px), w3 = c3 * 0.07;
          s3 = tech_line(min(m3.x, m3.y), w3, px, k3a, min(4.0 * w3 / c3, 1.0)) * built;
        }
        float k3 = smoothstep(1.5, 5.0, c3 / px);
        float hq = hash31(h3 * 91.0 + 3.3), hg = fract(hq * 17.3), hw = fract(hq * 41.7);

        // circuit traces in some lots (Manhattan runs + solder pads), resolvable only from close up
        float circ = mix(raster * 0.75, step(hq, raster * 0.75), k3);
        float T = 150.0, kT = smoothstep(2.0, 5.0, (1.0 / T) / px);
        float tr = 0.0, pad = 0.0;
        if (kT > 0.0 && circ > 0.0) {
          vec2 gT = t * T, fT = fract(gT) - 0.5;
          float pxc = px * T;
          vec2 rh = tech_run(gT.x, fT.y, floor(gT.y), sd, pxc);
          vec2 rv = tech_run(gT.y, fT.x, floor(gT.x) + 517.0, sd + 2.0, pxc);
          tr = max(rh.x, rv.x); pad = max(rh.y, rv.y);
        }
        float trace = circ * mix(0.11, max(tr, pad), kT);
        float padG = circ * mix(0.03, pad, kT);

        // day albedo: metal plates and concrete halls, weathered
        float tone = mix(0.7, 0.55 + 0.3 * h1.z, k1) * mix(1.0, 0.8 + 0.4 * h2.z, k2) * mix(1.0, 0.86 + 0.28 * h3.z, k3);
        vec3 alb = vPal1 * tone;
        alb = mix(alb, alb * vec3(1.1, 0.98, 0.86), 0.45 * k2 * step(0.75, h2.y));
        alb = mix(alb, alb * (0.75 + 0.5 * vPal2), 0.3 * k2 * step(h2.y, 0.18));
        float wth = pfbm(q * 22.0 + vSeed * 31.0, min(planetOctaves(22.0), 5.0));
        alb *= (0.75 + 0.5 * wth) * mix(0.82, 1.0, built);
        alb *= (1.0 - 0.6 * s1) * (1.0 - 0.45 * max(s2, s3));
        alb = mix(alb, vPal1 * 1.45 + 0.05, trace * 0.55);

        float rsh = 1.0 - 0.75 * (tech_ringShadow(n, normalize(mat3(viewMatrix) * Nw1), R1, 0.05) * k1r
                                + tech_ringShadow(n, normalize(mat3(viewMatrix) * Nw2), R2, 0.03) * k2r);
        rsh = max(rsh, 0.2);
        float gloss = mix(0.16, step(0.84, hg), k3);
        vec3 col = planetShade(alb, n, 0.12) * rsh;
        vec3 spec = vec3(0.85, 0.92, 1.0) * (planetSpec(n, 80.0) * 0.9 * gloss + planetSpec(n, 10.0) * 0.05) * rsh;

        // night: cyan plate seams and traces, dim cyan streets, a few amber work lights (not a city)
        float vis = 1.0 - smoothstep(-0.12, 0.28, l);
        float work = mix(0.12 * built * (0.3 + core), step(hw, 0.12 * built * (0.3 + core)), k3);
        vec3 cy = vPal2;
        float cyan = s1 * 0.8 + s2 * built * 0.22 + s3 * 0.1 + trace * 1.1 + padG * 0.8;
        vec3 em = cy * cyan * (0.35 + 0.65 * raster) + tech_AMBER * work * 0.45 * (0.6 + 0.8 * h3.y);
        em *= lichter * 1.6 * vis * (0.6 + 0.6 * popR);

        // thin haze clouds, drifting a little faster than the ground, shading it slightly
        vec3 qc = planetFrame(n, 0.032);
        float oc = min(planetOctaves(3.1), 5.0);
        float cl = smoothstep(0.56, 0.8, pfbm(qc * 3.1 + vSeed * 7.0, oc)) * 0.5;
        vec3 Lb = planetFrame(vL, 0.032);
        float cs = smoothstep(0.56, 0.8, pfbm((qc + Lb * 0.02) * 3.1 + vSeed * 7.0, min(oc, 3.0))) * 0.5;
        vec3 cloudC = planetShade(mix(vec3(0.78, 0.82, 0.88), vPal2, 0.08), n, 0.15) * rsh;
        col = (col + spec) * (1.0 - 0.45 * cs) + em * (1.0 - 0.6 * cl);
        col = mix(col, cloudC + em * 0.15, cl);

        c = planetFinish(col, mix(vec3(0.55, 0.72, 0.98), vPal2, 0.25), 0.32, p, d, n, cover);
      } else {
        c = planetFinish(vec3(0.0), mix(vec3(0.55, 0.72, 0.98), vPal2, 0.25), 0.32, p, d, n, cover);
      }

      // orbital rings over everything (the hidden back half is removed inside tech_ring)
      if (k1r > 0.0) {
        vec4 r1 = tech_ring(p, cover, Nw1, R1, 0.05, uTime * 0.02, 0.25 + 0.55 * ringe, vSeed);
        float a = r1.a * 0.85 * k1r;
        c = vec4(c.rgb * (1.0 - a) + r1.rgb * k1r, max(c.a, a));
      }
      if (k2r > 0.0) {
        vec4 r2 = tech_ring(p, cover, Nw2, R2, 0.03, -uTime * 0.014, 0.2 + 0.6 * ringe, vSeed + 0.37);
        float a = r2.a * 0.8 * k2r;
        c = vec4(c.rgb * (1.0 - a) + r2.rgb * k2r, max(c.a, a));
      }
      return c;
    }`},Al={id:"venus",name:"Venus",description:"Geschlossene, blassgoldene Wolkendecke ohne Blick auf den Boden, zarte Bänder, Y-förmige Strukturen und Polarwirbel unter dichtem Dunst – für Kunst, Ästhetik, Wärme.",nameEn:"Venus",descriptionEn:"Closed, pale golden cloud deck with no view of the ground, delicate bands, Y-shaped features and polar vortices under dense haze – for art, aesthetics, warmth.",colors:["#ecd9a8","#b8873f"],params:[{name:"baender",hint:"Kontrast der Wolkenbänder und Fäden, 0 glatt … 1 stark gebändert",default:.45},{name:"wirbel",hint:"Y-/C-Strukturen, Scherung und Polarwirbel, 0 ruhig … 1 stürmisch",default:.45},{name:"dunst",hint:"Dicke des Dunsts am Rand und Weichheit des Bilds, 0 dünn … 1 dicht",default:.65}],glsl:`
    // rotate q around the body axis (y) by angle a
    vec3 venus_rotY(vec3 q, float a) {
      float c = cos(a), s = sin(a);
      return vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s);
    }
    vec4 planet_venus(vec2 p, float d, vec3 n, float cover) {
      // Outside the anti-aliased surface, only the original atmosphere contributes.
      if (cover <= 0.0) return planetFinish(vec3(0.0), mix(vPal1, vec3(1.0, 0.92, 0.75), 0.5), 0.45 + 0.5 * vLook.w, p, d, n, cover);
      float bands = vLook.y, swirl = vLook.z, haze = vLook.w;
      vec3 sd = vec3(vSeed * 31.7, vSeed * 17.3, vSeed * 7.9);
      vec3 q = planetFrame(n, 0.03);            // lower cloud deck
      vec3 u = planetFrame(n, 0.045);           // upper haze, super-rotating a little faster
      float lat = q.y, alat = abs(lat);
      float near = smoothstep(6.0, 40.0, vPx);  // analytic bands fade in only when the disc is big enough

      // large-scale warp (domain distortion of everything below)
      float wo = min(planetOctaves(1.6), 3.0);
      float w1 = pfbm(q * 1.6 + sd, wo) - 0.5;
      float w2 = pfbm(q * 1.6 + sd + 5.3, min(wo, 2.0)) - 0.5;

      // Y / C feature: dark equatorial stem on one side, arms opening poleward on the other
      float phi = vSeed * 6.2832;
      vec2 dir = vec2(cos(phi), sin(phi));
      float cl = dot(q.xz, dir) / max(length(q.xz), 1e-3);       // cos(longitude - phi)
      float arm = 0.42 * smoothstep(0.6, -0.8, cl);              // latitude of the arms
      float yy = exp(-pow((alat - arm + w1 * 0.18) / (0.09 + 0.05 * (1.0 - swirl)), 2.0));
      yy *= 1.0 - smoothstep(0.55, 0.75, alat);

      // bands parallel to the equator, bent by the warp
      float bf = 8.0 + vSeed * 5.0;
      float bnd = sin(asin(clamp(lat, -1.0, 1.0)) * bf + w1 * (2.0 + 4.0 * swirl) + w2 * 2.0);
      bnd = (bnd * 0.5 + 0.25 * sin(lat * bf * 2.3 + w2 * 3.0)) * near;

      // sheared filaments: differential rotation by latitude, then noise stretched along longitude
      vec3 qs = venus_rotY(q, (lat * lat * 2.5 + w2 * 0.8) * (0.4 + swirl));
      float fo = min(planetOctaves(12.0), 5.0);
      float fil = pfbm(vec3(qs.x * 3.5, qs.y * 16.0, qs.z * 3.5) + sd + vec3(w1, 0.0, w2) * 2.0, fo) - 0.5;
      fil *= 1.0 - smoothstep(0.7, 0.9, alat);

      // fine mottling of the deck (convective cells)
      float mo = pfbm(q * 7.0 + sd + vec3(w2, w1, 0.0), min(planetOctaves(7.0), 4.0)) - 0.5;

      // polar vortex: spiral by rotating with distance to the pole
      float pm = smoothstep(0.72, 0.93, alat);
      float vort = 0.0;
      if (pm > 0.0) {
        float r = length(q.xz);
        vec3 qv = venus_rotY(q, r * (8.0 + 6.0 * swirl) * sign(lat) - uTime * 0.01);
        vort = (pfbm(vec3(qv.x * 6.0, qv.y * 2.0, qv.z * 2.5) + sd, min(planetOctaves(6.0), 3.0)) - 0.5) * pm;
        vort += (0.12 - 0.35 * smoothstep(0.0, 0.18, r) * (1.0 - smoothstep(0.18, 0.4, r))) * pm * swirl; // collar
      }

      // upper haze strands, moving faster; they shade the deck below a little
      float hz = pfbm(vec3(u.x * 3.0, u.y * 11.0, u.z * 3.0) + sd + 9.1, min(planetOctaves(8.0), 4.0));

      // albedo: pale cream with low contrast (visible light shows Venus only softly)
      float t = 0.62
        + bnd * (0.05 + 0.13 * bands)
        + fil * (0.10 + 0.30 * bands)
        - yy * (0.06 + 0.16 * swirl) * near
        + mo * 0.12
        + vort * (0.25 + 0.35 * swirl);
      t -= smoothstep(0.55, 0.8, hz) * 0.05;                     // shadow of the upper strands
      vec3 light = mix(vPal1, vec3(1.0, 0.97, 0.88), 0.35);
      vec3 alb = mix(vPal2, light, clamp(t, 0.0, 1.0));
      alb = mix(alb, light, smoothstep(0.45, 0.75, hz) * 0.22);  // bright haze strands on top

      // haze: towards the limb the deck washes out into bright haze (limb brightening, hardly any darkening)
      float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.0);
      vec3 hazeCol = mix(light, vec3(1.0, 0.93, 0.78), 0.4);
      alb = mix(alb, hazeCol, rim * (0.35 + 0.45 * haze));

      // light: very soft terminator of the thick air, warm twilight band, night almost dark
      float soft = 0.22 + 0.16 * haze;
      vec3 col = planetShade(alb, n, soft);
      float l = dot(n, vL);
      float twi = exp(-pow((l - 0.02) / (0.12 + 0.08 * haze), 2.0));
      col *= mix(vec3(1.0), vec3(1.15, 0.85, 0.55), twi * 0.45);
      float day = planetDay(n, soft);
      col += hazeCol * rim * day * haze * 0.18 * smoothstep(-0.1, 0.5, l);

      vec3 air = mix(vPal1, vec3(1.0, 0.92, 0.75), 0.5);
      return planetFinish(col, air, 0.45 + 0.5 * haze, p, d, n, cover);
    }`},ul={id:"poesie",name:"Story-Planet",description:"Verträumte Marmorpapier-Welt: fließende Pastellbänder, Tintenmeere, die nachts leuchten, Strömungen wie Handschrift und ein Hauch Blattgold – für Texte, Stories, Künstler:innen.",nameEn:"Story planet",descriptionEn:"Dreamy marbled-paper world: flowing pastel bands, ink seas that glow at night, currents like handwriting and a touch of gold leaf – for texts, stories, artists.",colors:["#f3b8d8","#2b2366"],params:[{name:"baender",hint:"Pastellbänder, 0 sanfte einheitliche Lasur … 1 kräftige, gekämmte Marmorbänder",default:.6},{name:"tinte",hint:"Tintenmeere und ihr Leuchten auf der Nachtseite, 0 kaum … 1 große, hell leuchtende Buchten",default:.6},{name:"traum",hint:"Verträumtheit: Schrift, Goldschimmer, Wolkenschleier, Saum, 0 nüchtern … 1 sehr",default:.5}],glsl:`
    // four-colour cyclic watercolour palette, x in any range
    vec3 poesie_pal(float x, vec3 a, vec3 b, vec3 c, vec3 e) {
      float f = fract(x) * 4.0, i = floor(f), t = smoothstep(0.15, 0.85, fract(f));
      vec3 c0 = i < 0.5 ? a : (i < 1.5 ? b : (i < 2.5 ? c : e));
      vec3 c1 = i < 0.5 ? b : (i < 1.5 ? c : (i < 2.5 ? e : a));
      return mix(c0, c1, t);
    }
    // antialiased iso-lines of v (lines where fract(v) = 0.5); fades out when they get denser than the screen can show
    float poesie_lines(float v, float width) {
      float w = fwidth(v), dl = abs(fract(v) - 0.5);
      float l = 1.0 - smoothstep(width, width + max(w * 1.3, 0.01), dl);
      return l * (1.0 - smoothstep(0.12, 0.35, w));
    }

    vec4 planet_poesie(vec2 p, float d, vec3 n, float cover) {
      // Outside the anti-aliased surface, only the original atmosphere contributes.
      if (cover <= 0.0) return planetFinish(vec3(0.0), mix(vec3(1.0, 0.66, 0.82), vPal1, 0.3), 0.45 + 0.25 * vLook.w, p, d, n, cover);
      float kBand = vLook.y, kInk = vLook.z, kDream = vLook.w;
      vec3 q = planetFrame(n, 0.018);
      vec3 sd = vec3(vSeed * 37.0, vSeed * 11.0, vSeed * 23.0);

      // --- marbling: two warp fields push the latitude bands around like paint on water (≤ 3 noise3)
      float ow = min(planetOctaves(1.25), 2.0);
      float wx = pfbm(q * 1.25 + sd, ow) - 0.5;
      float wy = pfbm(q * 1.25 + sd + vec3(5.2, 1.3, 8.4), min(ow, 1.0)) - 0.5;   // one octave is enough for the cross warp
      vec3 qw = q + vec3(wx, wy, -wx) * 1.1;
      float lon = atan(qw.z, qw.x);
      float t = qw.y * (2.0 + kBand * 2.5) + wx * (1.2 + kBand * 1.4) + 0.22 * sin(lon * 2.0 + wy * 6.0) + vSeed * 4.0;
      // Ebru comb: fine teeth drawn through the paint, only where the screen can show them
      float comb = smoothstep(40.0, 120.0, vPx) * (0.3 + 0.7 * kBand);
      t += comb * 0.07 * sin(lon * 22.0 + qw.y * 6.0 + wy * 10.0) * smoothstep(-0.1, 0.25, wy);

      // pastel set, tinted by the bot's main colour (vPal1) and a little by the seed
      vec3 rose = mix(vec3(0.95, 0.60, 0.77), vPal1, 0.45);
      vec3 lav  = mix(vec3(0.68, 0.58, 0.95), vPal1, 0.15);
      vec3 peach= mix(vec3(1.00, 0.70, 0.50), vPal1, 0.15);
      vec3 mint = mix(vec3(0.52, 0.90, 0.78), vPal1, 0.1);
      vec3 band = poesie_pal(t * 0.5, rose, lav, peach, mint);
      vec3 wash = (rose + lav + peach + mint) * 0.25;
      band = mix(wash, band, 0.35 + 0.65 * kBand);
      float lum = dot(band, vec3(0.3, 0.55, 0.15));
      band = clamp(mix(vec3(lum), band, 1.35), 0.0, 1.0) * 0.88;            // keep the pastels clearly coloured
      // watercolour pigment pooling at the edge of each wash, and paper grain from the warp
      float fe = fract(t * 2.0);
      band *= 1.0 - (0.05 + 0.07 * kBand) * smoothstep(0.82, 0.98, fe);
      band *= 0.94 + 0.12 * (wy + 0.5);

      // --- ink seas (≤ 3 noise3), threshold set by the 'tinte' knob
      float inkN = pfbm(q * 1.8 + vec3(wy, wx, wy) * 0.9 + sd.zxy, min(planetOctaves(1.8), 3.0));
      inkN = inkN * 0.75 + 0.25 * (0.5 + 0.5 * cos(t * 3.14159 + 1.0));   // seas follow the currents
      float th = 0.665 - kInk * 0.1;
      float aw = 0.012 + 0.02 * (1.0 - smoothstep(30.0, 200.0, vPx));
      float ink = smoothstep(th - aw, th + aw, inkN);
      float shore = exp(-abs(inkN - th) * 38.0);                     // bright rim like breaking glowing waves
      vec3 inkCol = vPal2 * (0.75 + 0.5 * (inkN - th));

      // --- currents written like handwriting: iso-lines of a stream field (≤ 3 + 2 noise3; total ≤ 15 per pixel)
      float s = pfbm(q * 2.6 + vec3(wx, wy, wx) * 1.6 + sd.yzx, min(planetOctaves(2.6), 2.5));
      float press = 0.5 + 0.5 * sin(lon * 3.0 + s * 18.0 + vSeed * 9.0);          // pen pressure along the stroke
      float script = poesie_lines(s * 16.0, 0.03 + 0.07 * press * press) * smoothstep(0.35, 0.75, press + wx);
      float of = min(planetOctaves(9.0), 2.0);
      float fine = of > 0.0 ? pfbm(q * 9.0 + sd, of) : 0.5;
      float feather = poesie_lines(s * 48.0 + fine * 3.0, 0.04) * smoothstep(0.3, 0.9, press) * smoothstep(0.2, 1.0, of);
      float writing = clamp(script + feather * 0.6, 0.0, 1.0) * (0.35 + 0.65 * kDream);

      // surface albedo: bands, ink seas, ink strokes on the paper / light strokes in the ink
      vec3 alb = mix(band, inkCol, ink);
      vec3 strokeOnPaper = mix(vPal2, band, 0.45);
      vec3 strokeOnInk = mix(inkCol, vec3(0.75, 0.72, 1.0), 0.35);
      alb = mix(alb, mix(strokeOnPaper, strokeOnInk, ink), writing * 0.55);
      alb *= mix(1.0, 0.8 + 0.45 * s, ink);                                       // swirls of thinner ink

      // --- gold leaf: a few flakes, only seen where the sun glints (1 noise3)
      float lit = dot(n, vL);
      float gN = planetOctaves(5.0) > 0.3 && lit > -0.2 ? noise3(q * 5.0 + sd * 1.7 + vec3(wx) * 2.0) : 0.0;
      float gold = smoothstep(0.83 - kDream * 0.05, 0.87 - kDream * 0.05, gN) * (1.0 - ink) * (0.25 + 0.75 * kDream);
      vec3 goldCol = vec3(1.0, 0.80, 0.42);
      gold *= 0.55 + 0.9 * smoothstep(0.35, 0.65, fine);                         // leaf texture: cracked, uneven flakes
      alb = mix(alb, goldCol * 0.72, clamp(gold, 0.0, 1.0) * 0.7);

      // --- clouds: thin veils drifting a little faster than the ground (≤ 3 noise3, skipped deep in the night)
      vec3 qc = planetFrame(n, 0.03);
      float cN = lit < -0.4 ? 0.5 : pfbm(qc * vec3(2.0, 4.5, 2.0) + vec3(wx, 0.0, wy) * 0.6 + sd.zyx, min(planetOctaves(2.2), 2.5));
      float cloud = smoothstep(0.55, 0.82, cN) * (0.25 + 0.45 * kDream);
      alb *= 1.0 - cloud * 0.22;                                       // soft shadow of the veils

      // --- light: sun only, soft dreamy terminator
      float soft = 0.16 + 0.06 * kDream;
      vec3 col = planetShade(alb, n, soft);
      float day = planetDay(n, soft);
      col += vec3(1.0, 0.88, 0.95) * planetSpec(n, 70.0) * ink * 0.35;            // glossy ink
      col += goldCol * planetSpec(n, 24.0) * gold * 0.4;                          // gold glint
      // glitter: tiny static flakes, only from very close (no time term → no flicker)
      float near = smoothstep(260.0, 520.0, vPx);
      if (near > 0.0) {
        vec3 gq = q * 70.0, gi = floor(gq), gf = fract(gq) - 0.5;
        vec3 h = hash33(gi + 7.0);
        float flake = (1.0 - smoothstep(0.0, 0.12, length(gf - (h - 0.5) * 0.6))) * step(0.93 - gold * 0.3, h.x);
        col += goldCol * flake * planetSpec(n, 6.0) * near * (0.4 + 0.6 * kDream) * (0.3 + gold) * (1.0 - ink);
      }
      col = mix(col, planetShade(vec3(1.0, 0.9, 0.95), n, soft), cloud);

      // --- bioluminescent bays: ink glows on the night side, brightest along the shores and the written currents
      vec3 bio = mix(vec3(0.35, 1.0, 0.86), normalize(vPal2 + 0.05) * 1.1, 0.35);
      float night = 1.0 - day;
      float bay = exp(-max(inkN - th, 0.0) * 14.0);                               // shallow bays glow, deep ink stays dark
      float glow = ink * (0.12 + 0.4 * bay + 0.9 * script + 0.5 * feather) + shore * (0.45 + 0.25 * ink);
      col += bio * glow * night * kInk * 0.75 * (1.0 - cloud * 0.6);

      vec3 air = mix(vec3(1.0, 0.66, 0.82), vPal1, 0.3);
      return planetFinish(col, air, 0.45 + 0.25 * kDream, p, d, n, cover);
    }`},pl={id:"gasriese",name:"Gasriese",description:"Gasriese mit Wolkenbändern, turbulenten Bandgrenzen, großen Sturmovalen und Saturnringen – für große, bündelnde Bots (management, finance).",nameEn:"Gas giant",descriptionEn:"Gas giant with cloud bands, turbulent band edges, large storm ovals and Saturn rings – for large bots that bring things together (management, finance).",colors:["#e2c59a","#9a5a36"],params:[{name:"baender",hint:"Zahl und Kontrast der Bänder, 0 wenige und sanft … 1 viele und kräftig",default:.5},{name:"stuerme",hint:"Sturmovale und Wirbel, 0 keine … 1 viele",default:.5},{name:"ringe",hint:"Ringsystem, 0 keins … 1 breit und hell",default:.6}],glsl:`
    float gasriese_n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash11(i), hash11(i + 1.0), f); }
    // own axis tilt (stronger than planetFrame's, so the rings open up): about z by tB, then about x by tA
    float gasriese_tA() { return (0.32 + 0.3 * hash11(vSeed * 91.7 + 3.1)) * (hash11(vSeed * 13.3 + 0.7) > 0.5 ? 1.0 : -1.0); }
    float gasriese_tB() { return (hash11(vSeed * 57.1 + 1.3) - 0.5) * 1.4; }
    vec3 gasriese_frame(vec3 n, float speed) {
      vec3 w = n * mat3(viewMatrix);
      float t = gasriese_tA(), ct = cos(t), st = sin(t), u = gasriese_tB(), cu = cos(u), su = sin(u);
      w = vec3(w.x * cu - w.y * su, w.x * su + w.y * cu, w.z);
      w = vec3(w.x, w.y * ct - w.z * st, w.y * st + w.z * ct);
      float a = uTime * speed + vSeed * 40.0, c = cos(a), s = sin(a);
      return vec3(w.x * c + w.z * s, w.y, w.z * c - w.x * s);
    }
    // spin axis in view space (= normal of the ring plane)
    vec3 gasriese_axis() {
      float t = gasriese_tA(), u = gasriese_tB();
      return normalize(mat3(viewMatrix) * vec3(cos(t) * sin(u), cos(t) * cos(u), -sin(t)));
    }
    float gasriese_band(float a, float b, float x, float h) { return smoothstep(a - h, a + h, x) - smoothstep(b - h, b + h, x); }
    // ring opacity at radius r (planet radii); fw = pixel footprint in r; rc = ring colour
    float gasriese_ring(float r, float fw, out vec3 rc) {
      float k = vLook.w;
      float s = mix(0.6, 1.05, k) * (0.92 + 0.16 * hash11(vSeed * 33.0 + 2.0));
      float x = (r - 1.22) / s, fx = fw / s, h = 0.003 + fx;
      float C = gasriese_band(0.02, 0.30, x, h + 0.015) * 0.16;
      float B = gasriese_band(0.30, 0.73, x, h) * mix(0.55, 0.95, smoothstep(0.30, 0.62, x));
      float A = gasriese_band(0.80, 1.05, x, h) * 0.62 * (1.0 - 0.9 * gasriese_band(0.985, 0.996, x, h * 0.5));
      float F = gasriese_band(1.105, 1.113, x, h) * 0.45;
      float r1 = gasriese_n1(x * 60.0 + vSeed * 50.0), r2 = gasriese_n1(x * 230.0 + 17.0), r3 = gasriese_n1(x * 900.0 + 5.0);
      float g = 1.0 + 0.6 * (r1 - 0.5) * clamp(1.0 - fx * 90.0, 0.0, 1.0)
                    + 0.55 * (r2 - 0.5) * clamp(1.0 - fx * 345.0, 0.0, 1.0)
                    + 0.45 * (r3 - 0.5) * clamp(1.0 - fx * 1350.0, 0.0, 1.0);
      vec3 cream = mix(vPal1, vec3(0.93, 0.87, 0.76), 0.6);
      rc = mix(vec3(0.5, 0.48, 0.45), cream, smoothstep(0.22, 0.42, x)) * mix(1.0, 0.88, smoothstep(0.78, 0.85, x)) * (0.92 + 0.16 * r1);
      return clamp((C + B + A + F) * g, 0.0, 0.97) * smoothstep(0.0, 0.12, k);
    }
    float gasriese_bands(float z) { return mix(0.5 + 0.5 * sin(z * 1.7 + vSeed * 9.0), gasriese_n1(z + vSeed * 31.0), 0.55); }
    vec3 gasriese_surface(vec3 n) {
      float kb = vLook.y, ks = vLook.z;
      vec3 qs = gasriese_frame(n, 0.035);
      // storms: rotate the sample point around each vortex centre, so the bands curl around the oval
      float grsM = 0.0, grsR = 1.0, whiteM = 0.0, collar = 0.0;
      for (int i = 0; i < 5; i++) {
        float fi = float(i), on = clamp(ks * 6.0 - fi * 1.1, 0.0, 1.0);
        if (on <= 0.0) break;
        float h1 = hash11(vSeed * 71.3 + fi * 7.1), h2 = hash11(vSeed * 19.9 + fi * 3.3);
        float sl = i == 0 ? -0.36 + 0.1 * (h1 - 0.5) : (h1 > 0.5 ? 1.0 : -1.0) * (0.28 + 0.4 * h2);
        vec2 sz = i == 0 ? vec2(0.21, 0.12) * mix(0.8, 1.1, ks) : vec2(0.075, 0.05) * (0.7 + 0.6 * h2);
        float lo = h1 * 37.0 + fi * 2.1, rxz = sqrt(1.0 - sl * sl);
        vec3 c = vec3(rxz * cos(lo), sl, rxz * sin(lo));
        vec3 e = normalize(vec3(-c.z, 0.0, c.x)), nn = cross(e, c);
        float u = dot(qs, e) / sz.x, v = dot(qs, nn) / sz.y, cd = dot(qs, c);
        float rr = u * u + v * v, front = step(0.0, cd);
        float th = on * front * exp(-rr * 1.3) * (2.3 + 0.3 * sin(uTime * 0.03 + fi)) * (sl < 0.0 ? 1.0 : -1.0);
        float ct = cos(th), st = sin(th), u2 = u * ct - v * st, v2 = u * st + v * ct;
        qs = c * cd + e * (u2 * sz.x) + nn * (v2 * sz.y);
        float rad = sqrt(rr), m = on * front * (1.0 - smoothstep(0.72, 1.0, rad));
        collar = max(collar, on * front * exp(-pow((rad - 1.08) / 0.14, 2.0)));
        if (i == 0) { grsM = m; grsR = rad; } else whiteM = max(whiteM, m);
      }
      float lat = qs.y;
      float bandN = mix(7.0, 17.0, kb) + floor(vSeed * 4.0);
      float z0 = lat * bandN;
      // neighbouring bands drift slightly against each other (slow oscillation, so nothing winds up)
      float flow = (gasriese_n1(z0 + vSeed * 31.0) - 0.5) * 0.16 * sin(uTime * 0.013 + vSeed * 6.0);
      float cf = cos(flow), sf = sin(flow);
      qs = vec3(qs.x * cf + qs.z * sf, qs.y, qs.z * cf - qs.x * sf);
      float e0 = 1.0 - abs(gasriese_bands(z0) - 0.5) * 2.0;
      // two-stage domain warp, strongest at band borders: shear curls and festoons
      float wA = pfbm(vec3(qs.x * 3.0, qs.y * 9.0, qs.z * 3.0) + vSeed * 17.0, min(planetOctaves(9.0), 5.0));
      float z1 = z0 + (wA - 0.5) * (0.35 + 1.6 * e0);
      float e1 = 1.0 - abs(gasriese_bands(z1) - 0.5) * 2.0;
      float wB = pfbm(vec3(qs.x * 6.0, qs.y * 6.0 + z1 * 0.35, qs.z * 6.0) + 5.3, min(planetOctaves(8.0), 7.0));
      float z2 = z1 + (wB - 0.5) * (0.25 + 1.4 * e1);
      float s = gasriese_bands(z2), e2 = 1.0 - abs(s - 0.5) * 2.0;
      float zone = smoothstep(0.38, 0.62, s);
      float D = pfbm(vec3(qs.x * 10.0, qs.y * 34.0 + z2 * 0.5, qs.z * 10.0) + 9.1, min(planetOctaves(22.0), 7.0));
      // colours: light zones (beige … white), dark belts (ochre … rust brown)
      float tone = gasriese_n1(z2 * 0.5 + 7.0 + vSeed * 13.0);
      vec3 zoneC = mix(vPal1, vec3(0.97, 0.94, 0.88), 0.3 + 0.45 * tone);
      vec3 beltC = mix(vPal2, vPal2 * vec3(1.2, 0.85, 0.68), tone);
      vec3 ochre = mix(vPal1, vPal2, 0.5) * vec3(1.08, 1.0, 0.82);
      vec3 alb = mix(beltC, zoneC, zone);
      alb = mix(mix(zoneC, beltC, 0.45), alb, 0.5 + 0.5 * kb);
      alb = mix(alb, ochre, e2 * 0.4 * wB);
      alb = mix(alb, vec3(0.95, 0.93, 0.9), smoothstep(0.58, 0.8, wB) * e2 * 0.45);
      alb *= 0.74 + 0.52 * D;
      alb *= 1.0 + 0.08 * (hash33(vec3(vSeed * 7.0, 1.0, 3.0)) - 0.5);
      // storm ovals
      vec3 red = mix(vPal2, vec3(0.8, 0.36, 0.2), 0.6);
      vec3 grsC = mix(red * 1.12, red * 0.78, smoothstep(0.0, 0.75, grsR)) * (0.85 + 0.3 * wB) * (0.9 + 0.2 * D);
      alb = mix(alb, zoneC * 1.05, collar * 0.5);
      alb = mix(alb, grsC, grsM);
      alb = mix(alb, vec3(0.96, 0.95, 0.92) * (0.9 + 0.15 * D), whiteM);
      // bluish, mottled poles with fading bands
      float pol = smoothstep(0.62, 0.9, abs(lat));
      float lum = mix(dot(alb, vec3(0.3, 0.5, 0.2)), dot(mix(zoneC, beltC, 0.5), vec3(0.3, 0.5, 0.2)) * (0.8 + 0.4 * D), 0.6);
      alb = mix(alb, vec3(0.62, 0.68, 0.8) * lum * (0.75 + 0.5 * wA) * (0.85 + 0.3 * D), pol * 0.75);
      alb *= 0.55 + 0.45 * pow(max(n.z, 0.0), 0.4);           // limb darkening
      return planetShade(alb, n, 0.12);
    }
    vec4 planet_gasriese(vec2 p, float d, vec3 n, float cover) {
      float kr = vLook.w;
      vec3 A = gasriese_axis();
      float az = abs(A.z) < 0.015 ? (A.z < 0.0 ? -0.015 : 0.015) : A.z;
      vec3 air = mix(vec3(0.75, 0.82, 0.95), vPal1, 0.3);
      vec3 col = vec3(0.0);
      if (cover > 0.0) {
        col = gasriese_surface(n);
        // ring shadow on the cloud tops: from the surface point towards the sun, through the ring plane
        float la = dot(vL, A);
        if (kr > 0.01 && abs(la) > 0.01) {
          float t = -dot(n, A) / la;
          if (t > 0.0) {
            vec3 R = n + t * vL; vec3 tmp;
            col *= 1.0 - 0.85 * gasriese_ring(length(R), 2.0 / max(vPx, 1.0), tmp);
          }
        }
      }
      vec4 o = planetFinish(col, air, 0.3, p, d, n, cover);
      if (kr <= 0.01) return o;
      // ring: point of the ring plane on this pixel's line of sight
      vec3 X = vec3(p, -(p.x * A.x + p.y * A.y) / az);
      float r = length(X);
      if (r < 1.15 || r > 2.6) return o;
      float fw = length(p - X.z * A.xy / az) / max(r, 1e-3) / max(vPx, 1.0);
      vec3 rc; float ro = gasriese_ring(r, fw, rc);
      float la = dot(A, vL);
      float ss = smoothstep(-0.04, 0.04, la * sign(az));         // camera sees the lit side
      float lit = (0.3 + 0.7 * smoothstep(0.0, 0.3, abs(la))) * (1.0 + 0.6 * kr);
      float tl = dot(X, vL);
      float sh = tl < 0.0 ? smoothstep(0.96, 1.04, length(X - tl * vL)) : 1.0;   // planet's shadow on the rings
      vec3 ring = rc * lit * sh * ro * mix(0.35 * (1.0 - ro), 1.0, ss);
      if (X.z > 0.0) o.rgb = ring + o.rgb * (1.0 - ro);
      else o.rgb += ring * (1.0 - cover);
      return o;
    }`},fl={id:"ozean",name:"Ozeanplanet",description:"Fast nur Wasser: tiefe Ozeane mit Sonnenglanz, wenige Inseln und Atolle, Wolkenwirbel, Polkappen – für fließende, verbindende Bots.",nameEn:"Ocean planet",descriptionEn:"Almost only water: deep oceans with sun glint, few islands and atolls, cloud swirls, polar caps – for flowing, connecting bots.",colors:["#1f5fa8","#f2f5f7"],params:[{name:"wolken",hint:"Wolkenbedeckung, 0 klar … 1 dicht",default:.5},{name:"inseln",hint:"Anteil Land, 0 nur Wasser … 1 viele Inseln",default:.25},{name:"eis",hint:"Größe der Polkappen, 0 keine … 1 groß",default:.4}],glsl:`
    const float ozean_GROUND = 0.02;   // rad/s, surface
    const float ozean_SKY = 0.012;     // rad/s, cloud deck (slower than the ground)

    // rotate q about the unit axis c by angle a (Rodrigues)
    vec3 ozean_rot(vec3 q, vec3 c, float a) {
      float co = cos(a), si = sin(a);
      return q * co + cross(c, q) * si + c * dot(c, q) * (1.0 - co);
    }
    // centre of cyclone i in the cloud frame (stable per bot), latitude 0.3..0.6 either hemisphere
    vec3 ozean_eye(float i) {
      float h1 = hash11(vSeed * 91.7 + i * 13.3), h2 = hash11(vSeed * 37.1 + i * 7.9);
      float lat = (0.3 + 0.3 * h2) * (h1 > 0.5 ? 1.0 : -1.0);
      float lon = h1 * 6.2832 + i * 2.1;
      float r = sqrt(1.0 - lat * lat);
      return vec3(cos(lon) * r, lat, sin(lon) * r);
    }
    // cloud density 0..1 at cloud-frame point cq; spiral twist + bands + coverage. eye ring returned in boost.
    float ozean_cloud(vec3 cq, float oct, float cumOn) {
      vec3 t = cq; float boost = 0.0;
      for (int i = 0; i < 3; i++) {
        vec3 c = ozean_eye(float(i));
        float r = acos(clamp(dot(normalize(t), c), -1.0, 1.0));
        float rad = 0.16 + 0.06 * hash11(vSeed * 5.3 + float(i));
        float k = exp(-r / rad);
        t = ozean_rot(t, c, 7.0 * k * sign(c.y));      // Coriolis: spin sense by hemisphere
        boost += 0.32 * k * smoothstep(0.012, 0.05, r); // dense spiral, clear eye
      }
      float lat = abs(cq.y);
      float mid = smoothstep(0.35, 0.55, lat) * (1.0 - smoothstep(0.8, 0.95, lat));
      vec3 s = t * vec3(3.2, 3.2 * (1.0 + 1.6 * mid), 3.2) + vSeed * 23.0;  // fronts: stretched east-west
      float w = noise3(t * 1.4 + vSeed * 11.0);
      s += (w - 0.5) * 1.6;
      float f = pfbm(s, oct);
      float trop = 1.0 - smoothstep(0.15, 0.42, lat);
      float itcz = exp(-lat * lat / 0.004) * 0.08;
      f += boost + itcz + mid * 0.06 - trop * 0.07;
      float thr = mix(0.74, 0.40, vLook.y);
      // soft body, but with a crisp brighter core so systems read as white swirls, not grey blobs
      float c = smoothstep(thr, thr + 0.22, f);
      c = c * c * (3.0 - 2.0 * c);
      // trade-wind cumulus fields: small broken cells over the tropics
      if (cumOn > 0.0) {
        vec3 tc = t * 24.0 + vec3(f * 4.0) + vSeed * 3.0;
        float cu = noise3(tc) * noise3(tc * 2.1 + 5.0);
        c = max(c, smoothstep(0.30, 0.55, cu) * trop * smoothstep(thr - 0.22, thr, f) * cumOn * 0.7);
      }
      return clamp(c, 0.0, 1.0);
    }

    vec4 planet_ozean(vec2 p, float d, vec3 n, float cover) {
      // Outside the anti-aliased surface, only the original atmosphere contributes.
      if (cover <= 0.0) return planetFinish(vec3(0.0), vec3(0.42, 0.66, 1.0), 0.32, p, d, n, cover);
      vec3 q = planetFrame(n, ozean_GROUND);
      float l = dot(n, vL);
      float tint = hash11(vSeed * 71.3) - 0.5;
      vec3 sea = vPal1 * vec3(1.0 - tint * 0.12, 1.0, 1.0 + tint * 0.12);

      // ---- sea floor / islands
      float oL = min(planetOctaves(2.2), 6.0);
      float h = pfbm(q * 2.2 + vSeed * 17.0, oL);
      float thr = mix(0.80, 0.60, vLook.z);
      float land = smoothstep(thr, thr + 0.006 + 0.02 / max(vPx, 1.0) * 30.0, h);
      float shelf = smoothstep(thr - 0.09, thr, h);
      // atolls: thin reef rings where the field just misses the surface
      float oR = clamp(planetOctaves(18.0), 0.0, 1.0);
      float reefN = 0.5;
      if (oR > 0.0 && abs(h - (thr - 0.025)) < 0.015) reefN = mix(0.5, noise3(q * 18.0 + vSeed * 5.0), oR);
      float reef = (1.0 - smoothstep(0.0, 0.012, abs(h - (thr - 0.025)))) * smoothstep(0.45, 0.7, reefN) * oR;
      float deep = 1.0 - smoothstep(0.30, 0.52, h);

      vec3 col = mix(sea * 0.85, sea * 0.38, deep);
      vec3 turq = mix(sea, vec3(0.22, 0.82, 0.80), 0.65) * 1.25;
      col = mix(col, turq, shelf * shelf * 0.9);
      col = mix(col, vec3(0.55, 0.92, 0.85), reef * 0.8);
      vec3 sand = vec3(0.78, 0.72, 0.55), green = vec3(0.16, 0.34, 0.14);
      vec3 ground = mix(sand, green, smoothstep(thr + 0.01, thr + 0.06, h));
      col = mix(col, ground, land);

      // ---- ice caps
      float lat = abs(q.y);
      float iceBase = mix(1.02, 0.72, vLook.w), iceN = 0.5;
      if (lat > iceBase - 0.08) iceN = mix(0.5, noise3(q * 7.0 + vSeed * 9.0), clamp(planetOctaves(7.0), 0.0, 1.0));
      float iceLim = iceBase + (iceN - 0.5) * 0.12;
      float ice = smoothstep(iceLim, iceLim + 0.025, lat);
      col = mix(col, vec3(0.92, 0.95, 0.98), ice);

      // ---- clouds (own, slower frame) and their shadow
      vec3 cq = planetFrame(n, ozean_SKY);
      float oC = min(planetOctaves(3.2), 6.0);
      float cumOn = smoothstep(60.0, 160.0, vPx);
      float cl = ozean_cloud(cq, oC, cumOn);
      vec3 ls = planetFrame(vL, ozean_SKY);
      vec3 sq = normalize(cq + (ls - cq * dot(ls, cq)) * 0.018);
      float shK = smoothstep(20.0, 60.0, vPx) * (1.0 - cl) * step(0.0, l);
      float sh = shK > 0.01 ? ozean_cloud(sq, min(oC, 3.0), 0.0) * shK : 0.0;

      float water = (1.0 - land) * (1.0 - ice);
      vec3 surf = planetShade(col, n, 0.12) * (1.0 - 0.45 * sh);

      // ---- sun glint on the water, roughened by waves, hidden by clouds
      float oW = clamp(planetOctaves(40.0), 0.0, 1.0);
      vec2 wv = vec2(0.0);
      if (oW > 0.0 && water * (1.0 - cl) > 0.02 && planetSpec(n, 14.0) > 0.02)
        wv = vec2(noise3(q * 40.0 + 3.1), noise3(q * 40.0 + 17.7)) - 0.5;
      vec3 nw = normalize(n + vec3(wv * 0.08 * oW, 0.0));
      float glint = planetSpec(nw, 110.0) * 0.9 + planetSpec(n, 14.0) * 0.10;
      surf += vec3(1.0, 0.96, 0.86) * glint * water * (1.0 - sh * 0.7);

      vec3 cloudCol = planetShade(mix(vPal2, vec3(1.0), 0.3), n, 0.16);
      col = mix(surf, cloudCol, cl);

      // ---- dusk reddening near the terminator
      float dusk = smoothstep(-0.12, 0.05, l) * (1.0 - smoothstep(0.05, 0.3, l));
      col *= mix(vec3(1.0), vec3(1.25, 0.72, 0.5), dusk * 0.6);

      return planetFinish(col, vec3(0.42, 0.66, 1.0), 0.32, p, d, n, cover);
    }`},gl={id:"wueste",name:"Wüstenplanet",description:"Rostroter Wüsten-/Marsplanet mit dunklen Ebenen, Kratern, Canyon, Dünen und Polkappen – für Werkstatt, Handwerk, Grundlagenarbeit.",nameEn:"Desert planet",descriptionEn:"Rust-red desert/Mars planet with dark plains, craters, a canyon, dunes and polar caps – for workshop, craft, groundwork.",colors:["#b8613a","#f2ece4"],params:[{name:"krater",hint:"Kraterdichte, 0 glatt … 1 übersät",default:.5},{name:"polkappen",hint:"Größe der Polkappen, 0 keine … 1 groß",default:.4},{name:"staub",hint:"Staubschleier in der Luft, 0 klar … 1 Staubsturm",default:.3}],glsl:`
    const float wueste_SPIN = 0.025;

    // point on the unit sphere for cube face (axis 0/1/2, sign) and face coordinates uv
    vec3 wueste_face(vec2 uv, float axis, float sgn) {
      if (axis < 0.5) return normalize(vec3(sgn, uv.x, uv.y));
      if (axis < 1.5) return normalize(vec3(uv.x, sgn, uv.y));
      return normalize(vec3(uv.x, uv.y, sgn));
    }

    // trough profile: 1 on the floor, 0 outside |s| > w; dg = d g / d s
    float wueste_trough(float s, float w, out float dg) {
      float t = clamp((w - abs(s)) / (0.55 * w), 0.0, 1.0);
      dg = 6.0 * t * (1.0 - t) * (-sign(s)) / (0.55 * w);
      return t * t * (3.0 - 2.0 * t);
    }

    // craters on five scales: adds the height gradient (body frame) and albedo terms (rim brightness, floor)
    void wueste_craters(vec3 q, float dens, inout vec3 grad, inout float rimB, inout float floorD) {
      vec3 a = abs(q);
      float axis, sgn; vec2 uv;
      if (a.x >= a.y && a.x >= a.z) { axis = 0.0; sgn = sign(q.x); uv = q.yz / a.x; }
      else if (a.y >= a.z)          { axis = 1.0; sgn = sign(q.y); uv = q.xz / a.y; }
      else                          { axis = 2.0; sgn = sign(q.z); uv = q.xy / a.z; }
      float F = 3.0;
      for (int i = 0; i < 5; i++) {
        float vis = smoothstep(2.5, 7.0, vPx * 0.2 / F);
        if (vis <= 0.0) break;
        vec2 cell = floor(uv * F);
        vec3 h = hash33(vec3(cell, axis * 7.0 + sgn * 3.0 + float(i) * 31.0) + vSeed * 41.0);
        float live = step(fract(h.x * 13.7 + h.y * 7.3), dens * (0.3 + 0.1 * float(i)));
        vec2 cuv = (cell + 0.25 + 0.5 * h.xy) / F;
        float R = (0.05 + 0.15 * h.z * h.z) / F;
        float m = R * (1.0 + dot(cuv, cuv)) * F * 1.15;           // uv margin so the crater stays in its cell
        vec2 fr = cuv * F - cell;
        live *= step(m, min(min(fr.x, fr.y), min(1.0 - fr.x, 1.0 - fr.y)));
        if (live > 0.0) {
          vec3 c = wueste_face(cuv, axis, sgn);
          vec3 dv = q - c;
          float dist = length(dv), r = dist / R;
          if (r < 1.8) {
            float fade = vis * (1.0 - smoothstep(1.4, 1.8, r));
            float dep = 0.38, rimH = 0.09;
            float x = r - 1.0, ex = exp(-x * x / 0.07);
            float dh = (r < 1.0 ? 2.0 * dep * r : 0.0) + rimH * ex * (-2.0 * x / 0.07);
            grad += dh * dv / max(dist, 1e-6) * fade;
            rimB += ex * fade * (0.6 + 0.4 * h.y);
            floorD += (1.0 - smoothstep(0.35, 0.95, r)) * fade;
          }
        }
        F *= 2.2;
      }
    }

    vec4 planet_wueste(vec2 p, float d, vec3 n, float cover) {
      float kr = vLook.y, pk = vLook.z, st = vLook.w;
      vec3 haze = mix(vec3(0.88, 0.66, 0.47), vPal1, 0.25);           // butterscotch / pink dust
      vec3 col = vec3(0.0);
      if (cover > 0.0) {
        vec3 q = planetFrame(n, wueste_SPIN);
        vec3 Lb = planetFrame(vL, wueste_SPIN);                       // the sun in the body frame
        vec3 s = q + vec3(vSeed * 17.0, vSeed * 5.0, -vSeed * 11.0);

        // albedo: big dark regions, bright dust plains, fine mottling
        float A = pfbm(s * 1.8, min(planetOctaves(1.8), 5.0));
        float D = pfbm(s * 7.0 + A * 1.5, min(planetOctaves(7.0), 8.0));
        float dark = smoothstep(0.52, 0.4, A + (D - 0.5) * 0.45);
        float bright = smoothstep(0.55, 0.64, A - (D - 0.5) * 0.15);
        vec3 dust = mix(vPal1, vec3(0.97, 0.78, 0.58), 0.38) * 1.12;
        vec3 darkC = mix(vPal1 * vec3(0.42, 0.36, 0.33), vec3(0.17, 0.13, 0.11), 0.35);
        vec3 alb = mix(vPal1, dust, bright);
        alb = mix(alb, darkC, dark);
        alb *= 0.84 + 0.32 * D;

        vec3 grad = vec3(0.0);

        // canyon (Valles-Marineris-like) along a band south of the equator, with a parallel chasma
        float lon = atan(q.z, q.x);
        float dl = mod(lon - vSeed * 6.2832 + 3.14159, 6.28318) - 3.14159;
        float along = dl / 0.85;
        float span = 1.0 - smoothstep(0.7, 1.0, abs(along));
        float cw = noise3(s * 4.0);
        float y0 = -0.13 + 0.05 * sin(dl * 2.3 + vSeed * 9.0) + (cw - 0.5) * 0.06;
        float sy = q.y - y0;
        float w = 0.03 * (0.55 + 0.45 * span) * (0.8 + 0.4 * D);
        float dg1, dg2;
        float g1 = wueste_trough(sy, w, dg1);
        float span2 = 1.0 - smoothstep(0.35, 0.65, abs(along + 0.15));
        float g2 = wueste_trough(sy - 0.06, w * 0.6, dg2);
        float gc = (g1 + 0.7 * g2 * span2) * span;
        float cvis = smoothstep(30.0, 110.0, vPx);
        grad += -0.012 * (dg1 + 0.7 * dg2 * span2) * span * cvis * (vec3(0.0, 1.0, 0.0) - q * q.y);
        alb = mix(alb, alb * vec3(0.66, 0.6, 0.58), gc * 0.85);

        // craters
        float rimB = 0.0, floorD = 0.0;
        wueste_craters(q, kr * (1.0 - 0.4 * st), grad, rimB, floorD);
        alb *= 1.0 + 0.09 * clamp(rimB, 0.0, 1.5) - 0.06 * clamp(floorD, 0.0, 1.0);

        // dune fields (only close up), mostly in dark lowlands, crater floors and the canyon
        float dv = smoothstep(380.0, 1100.0, vPx);
        if (dv > 0.0) {
          float dn = noise3(s * 26.0);
          vec3 dir = normalize(vec3(cos(vSeed * 6.3), 0.35, sin(vSeed * 6.3)));
          float ph = dot(q, dir) * 430.0 + dn * 14.0;
          float dm = dv * smoothstep(0.35, 0.65, dn) * clamp(dark + floorD * 0.6 + gc * 0.6, 0.0, 1.0);
          float dh = cos(ph) + 0.6 * cos(2.0 * ph);
          grad += 0.0007 * 430.0 * dh * dm * (dir - q * dot(q, dir));
          alb *= 1.0 - 0.12 * dm * (0.5 + 0.5 * sin(ph));
        }

        // polar caps with frayed edges (south a little smaller)
        float edge = mix(1.06, 0.6, pk) + (q.y < 0.0 ? 0.05 : 0.0);
        float lat = abs(q.y) + (D - 0.5) * 0.18 + (A - 0.5) * 0.12;
        float cap = smoothstep(edge - 0.012, edge + 0.012, lat) * step(0.01, pk);
        float frost = smoothstep(edge - 0.07, edge, lat) * (1.0 - cap) * step(0.01, pk);
        alb = mix(alb, mix(alb, vPal2, 0.35), frost * 0.6);
        alb = mix(alb, vPal2 * (0.92 + 0.12 * D), cap);
        grad *= 1.0 - 0.6 * cap;

        // a little hue variation per bot
        alb *= 1.0 + (hash11(vSeed * 91.7) - 0.5) * vec3(0.08, 0.0, -0.08);

        // lighting with the perturbed normal, thin air → narrow terminator
        vec3 nb = normalize(q - grad);
        float l0 = dot(q, Lb), l = dot(nb, Lb);
        float soft = 0.06 + 0.12 * st;
        float wr = clamp((l + soft) / (1.0 + soft), 0.0, 1.0);
        float lit = wr * wr * (3.0 - 2.0 * wr) * smoothstep(-0.14, 0.0, l0);
        col = alb * (0.03 + lit * 1.05);

        // dust veil: softens contrast, stronger towards the limb
        float wm = clamp((l0 + soft * 2.0) / (1.0 + soft * 2.0), 0.0, 1.0);
        float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.0);
        float veil = st * (0.25 + 0.55 * rim) * 0.6 + 0.08 * rim;
        col = mix(col, haze * (0.03 + wm * wm * (3.0 - 2.0 * wm)), clamp(veil, 0.0, 0.8));
      }
      return planetFinish(col, haze * 1.1, 0.2 + 0.45 * st, p, d, n, cover);
    }`},ml={id:"eis",name:"Eisplanet",description:"Glatte Eiswelt mit rotbraunen Rissen, Chaos-Schollen und Sonnenglanz – für Ordnung, Archiv, kühle Prüfung.",nameEn:"Ice planet",descriptionEn:"Smooth ice world with red-brown cracks, chaos floes and sun glint – for order, archives, cool review.",colors:["#ebe6d9","#7fb0d8"],params:[{name:"risse",hint:"Netz der Risse und Chaos-Schollen, 0 fast glatt … 1 dicht zerfurcht",default:.6},{name:"glanz",hint:"Glanz des Eises, 0 matt … 1 spiegelnd (Sonnenreflex, Randschimmer)",default:.5},{name:"dunst",hint:"kalter Dunst am Rand, 0 klar … 1 dünner Schleier",default:.25}],glsl:`
    // antialiased band |x| < w, aa = size of one pixel in x units; thin lines fade instead of flickering
    float eis_band(float x, float w, float aa) {
      return clamp((w - abs(x)) / aa + 0.5, 0.0, 1.0) * min(1.0, w * 2.0 / aa);
    }
    // double ridge: diffuse brown margins, dark band, pale central ridge
    vec3 eis_ridge(vec3 col, float x, float w, float aa, vec3 lc, float amt, inout float rough) {
      float halo = eis_band(x, w * 2.8, aa), dark = eis_band(x, w, aa), core = eis_band(x, w * 0.28, aa);
      col = mix(col, col * mix(vec3(1.0), lc * 1.6, 0.5), halo * 0.45 * amt);
      col = mix(col, lc, dark * 0.82 * amt);
      col = mix(col, mix(col, vec3(0.9, 0.88, 0.84), 0.55), core * amt * 0.75);
      rough = max(rough, dark * amt);
      return col;
    }
    // 3D voronoi: (F1, F2) and the id of the nearest cell
    vec2 eis_vor(vec3 x, out vec3 cid) {
      vec3 i = floor(x), f = fract(x);
      float f1 = 8.0, f2 = 8.0; cid = i;
      for (int k = 0; k < 27; k++) {
        vec3 o = vec3(float(k % 3), float((k / 3) % 3), float(k / 9)) - 1.0;
        vec3 r = o + hash33(i + o) * 0.8 + 0.1 - f;
        float dd = dot(r, r);
        if (dd < f1) { f2 = f1; f1 = dd; cid = i + o; } else if (dd < f2) { f2 = dd; }
      }
      return sqrt(vec2(f1, f2));
    }

    vec4 planet_eis(vec2 p, float d, vec3 n, float cover) {
      // Outside the anti-aliased surface, only the original atmosphere contributes.
      if (cover <= 0.0) return planetFinish(vec3(0.0), vec3(0.62, 0.78, 1.0), vLook.w * 0.22, p, d, n, cover);
      float rs = vLook.y, gl = vLook.z, du = vLook.w;
      vec3 q = planetFrame(n, 0.02);
      vec3 sd = vec3(vSeed * 17.0, vSeed * 31.0 + 3.0, vSeed * 7.0 + 11.0);
      float px = 1.0 / (max(vPx, 1.0) * max(n.z, 0.2));          // one pixel in planet radii (foreshortened)

      // ice crust: mottled albedo, brownish regions (like Europa's trailing side), bluish patches
      float base = pfbm(q * 2.2 + sd, min(planetOctaves(2.2), 5.0));                  // ≤ 5 noise
      float reg = noise3(q * 1.1 + sd * 0.7);                                          // 1
      vec3 ice = mix(vPal1, vPal1 * vec3(0.9, 0.8, 0.68), smoothstep(0.4, 0.75, reg) * 0.85);
      ice *= 0.86 + 0.28 * base;
      ice = mix(ice, mix(vPal1, vPal2, 0.45), smoothstep(0.52, 0.75, base) * 0.3);
      vec3 brown = vec3(0.5, 0.29, 0.16) * (0.85 + 0.3 * vSeed);
      vec3 fresh = mix(brown, vPal2 * 0.55, 0.75);
      vec3 col = ice;
      float rough = 0.0;

      // gentle warp so no line is perfectly regular
      vec3 wv = vec3(noise3(q * 2.7 + sd.yzx), noise3(q * 2.7 + sd.zxy + 4.1), noise3(q * 2.7 + sd + 8.3)) - 0.5; // 3
      vec3 qw = normalize(q + wv * 0.1);

      // chaos terrain: voronoi plates, shifted against each other, in a lumpy brown matrix
      float cn = noise3(q * 2.3 + sd * 1.3 + 21.0) * 0.75 + base * 0.5;               // 1
      float thr = 0.81 - 0.08 * rs;
      float cm = smoothstep(thr, thr + 0.06, cn) * step(0.02, rs);
      vec3 qL = qw;
      if (cm > 0.001) {
        vec3 cid; vec2 f = eis_vor(qw * 13.0 + sd, cid);
        vec3 h = hash33(cid);
        float e = f.y - f.x, vis = smoothstep(25.0, 80.0, vPx);
        float lump = (noise3(qw * 40.0 + sd.yxz) - 0.5) * smoothstep(120.0, 300.0, vPx);                                    // 1: ragged plate edges
        float plate = smoothstep(0.0, px * 13.0 * 2.5 + 0.03, e - 0.3 * cm + lump * 0.14) * step(0.35, h.y);
        qL += (h - 0.5) * 0.05 * cm * vis;                                              // shifted plates
        vec3 matrixC = mix(brown, ice, 0.3 + 0.3 * lump) * (0.8 + 0.35 * base);
        vec3 plateC = mix(ice, ice * vec3(0.93, 0.85, 0.76), 0.5 * h.z) * (0.88 + 0.22 * h.x);
        vec3 chaosC = mix(matrixC, plateC, mix(0.55, plate, vis));
        col = mix(col, chaosC, cm);
        rough = max(rough, cm * mix(0.6, 1.0 - plate * 0.6, vis));
      }

      // great-circle lineae (the big arcs across the whole planet) and cycloid chains
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        vec3 ax = normalize(hash33(vec3(fi * 7.1, vSeed * 97.0, 3.1)) - 0.5);
        vec3 bx = normalize(cross(ax, normalize(hash33(vec3(fi, 5.0, vSeed * 13.0)) - 0.5)));
        float seg = smoothstep(-0.35, 0.25, dot(qL, bx));                                // arcs, not full circles
        float w = 0.0065 * (0.7 + 0.6 * hash11(fi + vSeed * 9.0));
        float amt = seg * smoothstep(0.1, 0.4, rs + 0.15 * fi / 5.0) * (1.0 - cm * 0.6);
        col = eis_ridge(col, dot(qL, ax), w, px, i == 3 ? fresh : brown, amt, rough);
      }
      for (int i = 0; i < 2; i++) {
        float fi = float(i) + 10.0;
        vec3 ax = normalize(hash33(vec3(fi * 3.3, vSeed * 51.0, 8.7)) - 0.5);
        vec3 t1 = normalize(cross(ax, vec3(0.31, 0.83, 0.46))), t2 = cross(ax, t1);
        float phi = atan(dot(qL, t2), dot(qL, t1));
        float c0 = 0.25 + 0.5 * hash11(fi + vSeed), k = 9.0 + floor(hash11(fi * 2.0 + vSeed) * 6.0);
        float x = dot(qL, ax) - c0 - 0.035 * (1.0 - abs(sin(phi * k * 0.5)));         // chain of cusped arcs
        float seg = smoothstep(0.2, 0.6, sin(phi + hash11(fi) * 6.28) * 0.5 + 0.5);
        col = eis_ridge(col, x, 0.0035, px, brown, seg * smoothstep(0.25, 0.55, rs), rough);
      }

      // crack network on several scales: stretched noise contours, finer ones fade in as the camera nears
      vec3 r = qL;
      for (int j = 0; j < 5; j++) {
        float fj = float(j), s = 4.0 * pow(2.55, fj);
        r = ROT3 * r;
        float vis = smoothstep(5.0, 14.0, vPx / s) * smoothstep(0.05 * fj, 0.2 + 0.15 * fj, rs);
        if (vis > 0.0) {
          float v = noise3(r * vec3(s * 0.08, s * 0.35, s) + sd + fj * 7.3);            // ≤ 5
          float seg = smoothstep(0.38, 0.58, noise3(r * s * 0.35 + sd.zxy + fj * 3.1)); // ≤ 5: lines end somewhere
          bool young = hash11(fj * 3.7 + vSeed * 5.0) > 0.55 || j >= 3;
          col = eis_ridge(col, v - 0.5, 0.016, px * s * 0.6, young ? fresh : brown, vis * seg * (0.9 - 0.08 * fj), rough);
        }
      }
      // finest cracks (voronoi edges, slightly warped by the base noise), only up close
      float fv = smoothstep(4.0, 10.0, vPx / 90.0) * rs;
      if (fv > 0.0) {
        vec3 cid; vec2 f = eis_vor(qL * 90.0 + base * 1.5 + sd, cid);
        float c = eis_band(f.y - f.x, 0.06, px * 90.0 * 1.5) * fv * (0.4 + 0.6 * hash11(cid.x + cid.y * 7.0 + cid.z * 13.0));
        col = mix(col, fresh * 0.9, c * 0.7);
        rough = max(rough, c);
      }

      // light: almost no atmosphere → sharp terminator; glint and Fresnel sheen on the smooth ice
      vec3 lit = planetShade(col, n, 0.03);
      float smooth1 = 1.0 - clamp(rough, 0.0, 1.0);
      float glint = planetSpec(n, mix(60.0, 700.0, gl)) * gl * (0.2 + 0.8 * smooth1) * smoothstep(0.3, 0.75, base + 0.15 * gl);
      float fres = pow(1.0 - clamp(n.z, 0.0, 1.0), 4.0) * gl * 0.3 * planetDay(n, 0.05) * smooth1;
      lit += vec3(1.0, 0.97, 0.92) * glint * 1.2 + mix(vPal2, vec3(1.0), 0.55) * fres;
      return planetFinish(lit, vec3(0.62, 0.78, 1.0), du * 0.22, p, d, n, cover);
    }`},wl={id:"lava",name:"Lavaplanet",description:"Schwarze Basaltkruste in Schollen, dazwischen glühende Risse, Lavaseen und Vulkane mit Ringablagerungen unter rauchigen Ascheschleiern – für Live-Betrieb, Hitze, Druck.",nameEn:"Lava planet",descriptionEn:"Black basalt crust in floes, glowing cracks between them, lava lakes and volcanoes with ring deposits under smoky veils of ash – for live operation, heat, pressure.",colors:["#2a201c","#ff6a1a"],params:[{name:"glut",hint:"Helligkeit und Temperatur der Glut, 0 dunkelrot glimmend … 1 weißglühend",default:.6},{name:"risse",hint:"Breite und Menge der Lavarisse und -seen, 0 wenige feine … 1 breit und überall",default:.5},{name:"asche",hint:"Ascheschleier über der Kruste, 0 klar … 1 dicht",default:.3}],glsl:`
    // 3D Voronoi: x = F1, y = F2 - F1 (0 on a plate border), z = random id of the nearest plate
    vec3 lava_vor(vec3 x) {
      vec3 i = floor(x), f = fract(x);
      float f1 = 8.0, f2 = 8.0, id = 0.0;
      for (int a = -1; a <= 1; a++)
      for (int b = -1; b <= 1; b++)
      for (int c = -1; c <= 1; c++) {
        vec3 g = vec3(float(a), float(b), float(c));
        vec3 o = hash33(i + g);
        vec3 r = g + 0.05 + 0.9 * o - f;
        float dd = dot(r, r);
        if (dd < f1) { f2 = f1; f1 = dd; id = o.z; } else if (dd < f2) { f2 = dd; }
      }
      f1 = sqrt(f1); f2 = sqrt(f2);
      return vec3(f1, f2 - f1, id);
    }
    // black-body-like ramp tinted by the accent colour: dark red → accent (orange) → yellow-white
    vec3 lava_glow(float t) {
      vec3 deep = vPal2 * vPal2 * vPal2 * 0.55 + vec3(0.04, 0.0, 0.0);
      vec3 hot = mix(vPal2, vec3(1.0, 0.94, 0.78), 0.8);
      vec3 c = mix(deep, vPal2, smoothstep(0.0, 0.55, t));
      c = mix(c, hot, smoothstep(0.6, 1.0, t));
      return c * (0.2 + 0.8 * smoothstep(0.0, 0.5, t));
    }
    // volcanic hotspots on the unit sphere: x = vent glow, y = ring deposit, z = dark fresh flows around the vent
    vec3 lava_spots(vec3 q) {
      vec3 g = q * 2.3, i = floor(g);
      float core = 0.0, ring = 0.0, halo = 0.0;
      for (int a = -1; a <= 1; a++)
      for (int b = -1; b <= 1; b++)
      for (int c = -1; c <= 1; c++) {
        vec3 cc = i + vec3(float(a), float(b), float(c));
        vec3 h = hash33(cc + 71.3 + vSeed * 13.0);
        if (h.x > 0.16 || abs(length(cc + 0.5) - 2.3) > 0.5) continue;   // few vents, one per surface cell
        vec3 pt = normalize(cc + 0.2 + 0.6 * hash33(cc + 5.1));
        float r = length(q - pt);
        float R = 0.06 + 0.1 * h.y;
        core = max(core, exp(-r * r / (0.00025 + 0.0006 * h.z)));
        halo = max(halo, (1.0 - smoothstep(R * 0.15, R * 0.6, r)) * (0.6 + 0.4 * h.z));
        float rr = (r - R) / (R * (0.22 + 0.6 * h.x));
        ring = max(ring, exp(-rr * rr) * (0.5 + 0.5 * h.y) + (1.0 - smoothstep(0.0, R, r)) * 0.25);
      }
      return vec3(core, ring, halo);
    }
    vec4 planet_lava(vec2 p, float d, vec3 n, float cover) {
      // Outside the anti-aliased surface, only the original atmosphere contributes.
      if (cover <= 0.0) return planetFinish(vec3(0.0), mix(vec3(0.42, 0.13, 0.06), vPal2 * 0.45, 0.35), 0.32, p, d, n, cover);
      float glut = vLook.y, risse = vLook.z, asche = vLook.w;
      vec3 sd = vec3(vSeed * 31.7, vSeed * 17.3, vSeed * 7.9);
      vec3 q = planetFrame(n, 0.018);
      float px = max(vPx, 1.0);

      // large-scale warp: plate borders meander, crack width varies along the crack            (6 noise3)
      float wo = min(planetOctaves(3.0), 2.0);
      vec3 w = vec3(pfbm(q * 3.0 + sd, wo), pfbm(q * 3.0 + sd + 19.1, wo), pfbm(q * 3.0 + sd + 37.7, wo)) - 0.5;

      // crust plates and their glowing borders
      float sc = mix(3.4, 5.2, vSeed);
      vec3 v = lava_vor(q * sc + w * 1.3 + sd);
      float aa = sc / px * 1.6;                                   // one pixel in Voronoi units
      float act = smoothstep(-0.16, 0.16, w.x + (risse - 0.5) * 0.25);   // some borders are dead, cooled shut
      float cw = mix(0.02, 0.11, risse) * act * (0.4 + 1.2 * smoothstep(0.0, 0.3, w.x + w.z * 0.5));
      float ce = max(cw, aa) + 1e-4;
      float crack = (1.0 - smoothstep(0.0, ce, v.y)) * (cw / ce);  // keeps the mean glow when far away
      float tc = clamp(1.0 - v.y / ce, 0.0, 1.0);
      tc = tc * (0.55 + 0.45 * smoothstep(0.05, 0.14, cw));          // only wide cracks get a white-hot middle
      float warm = (1.0 - smoothstep(0.0, ce * 2.5 + 0.04, v.y)) * (1.0 - crack) * act;   // heat bleeding into the crust

      // crust texture (also the skin pattern on the lakes)                                       (≤ 6 noise3)
      float ct = pfbm(q * sc * 3.0 + w * 2.0 + sd, min(planetOctaves(sc * 3.0), 6.0));

      // lava lakes                                                                                 (3 + 1 noise3)
      float L = pfbm(q * 1.7 + sd * 0.7 + w * 0.7, min(planetOctaves(1.7), 3.0));
      float lt = 0.645 - risse * 0.07;
      float lake = smoothstep(lt - 0.012, lt + 0.012, L);
      float drift = noise3(q * sc * 2.0 + sd + vec3(uTime * 0.012, 0.0, uTime * 0.008));
      float molten = 1.0 - smoothstep(0.38, 0.55, ct + (drift - 0.5) * 0.35);
      float shore = smoothstep(lt - 0.03, lt, L) * (1.0 - smoothstep(lt + 0.005, lt + 0.035, L));

      // fine secondary cracks, only from close up (pure hashes, no noise3)
      float fine = 0.0;
      float kf = smoothstep(110.0, 380.0, px);
      if (kf > 0.0) {
        float s2 = sc * 4.0;
        vec3 v2 = lava_vor(q * s2 + w * 3.0 + sd * 1.7 + (ct - 0.5) * 0.6);
        float a2 = s2 / px * 1.6, c2 = mix(0.03, 0.08, risse), e2 = max(c2, a2);
        fine = (1.0 - smoothstep(0.0, e2, v2.y)) * (c2 / e2) * kf * smoothstep(0.42, 0.6, ct + w.z);
      }

      // volcanoes
      vec3 sp = lava_spots(q);

      // slow breathing of the glow (no flicker)                                                     (1 noise3)
      float pul = 0.86 + 0.14 * sin(uTime * 0.3 + noise3(q * 2.2 + sd) * 6.2832);

      // ---- day side: dry, dusty basalt with a sulphur tinge
      float plateK = 0.82 + 0.36 * fract(v.z * 13.7);
      vec3 alb = vPal1 * (0.5 + 0.65 * ct) * plateK;
      float dust = smoothstep(0.45, 0.75, ct + w.y * 0.8) * 0.5;
      vec3 sulphur = mix(vPal1 * 1.6, vec3(0.46, 0.41, 0.24), 0.6);
      alb = mix(alb, sulphur, dust);
      alb *= 0.55 + 0.45 * smoothstep(0.0, 0.25, v.y);              // fresh, dark crust next to the cracks
      alb = mix(alb, vPal1 * 0.45, lake);                             // cooled lake skin is very dark
      alb *= 1.0 - sp.z * 0.6;                                        // dark fresh flows around vents
      alb = mix(alb, mix(vec3(0.62, 0.30, 0.12), vec3(0.80, 0.72, 0.42), fract(v.z * 5.1)), sp.y * 0.4);
      vec3 col = planetShade(alb, n, 0.06);

      // ---- own glow, the same on the day and night side
      float tg = (glut - 0.5) * 0.35;
      vec3 em = lava_glow(clamp(0.3 + 0.7 * tc + tg, 0.0, 1.0)) * crack;
      em += lava_glow(clamp(0.12 + tg, 0.0, 1.0)) * warm * 0.2;
      em += lava_glow(clamp(0.25 + tg, 0.0, 1.0)) * fine * 0.8 * (1.0 - lake);
      vec3 lk = lava_glow(clamp(0.45 + 0.45 * molten + tg, 0.0, 1.0)) * (0.25 + 0.75 * molten);
      em = mix(em, lk, lake) + lava_glow(clamp(0.7 + tg, 0.0, 1.0)) * shore * 0.8;
      em += lava_glow(clamp(0.55 + 0.45 * sp.x + tg, 0.0, 1.0)) * sp.x * 1.2;
      em *= pul * (0.45 + 1.1 * glut);

      // ---- ash veils on their own, slightly faster frame                                          (≤ 5 noise3)
      if (asche > 0.001) {
        vec3 qa = planetFrame(n, 0.03);
        float af = pfbm(qa * 4.0 + sd + 3.3 + w * 0.6, min(planetOctaves(4.0), 5.0));
        float ash = smoothstep(0.44, 0.74, af + (asche - 0.5) * 0.4 + sp.z * 0.15) * smoothstep(0.0, 0.2, asche) * (0.35 + 0.6 * asche);
        vec3 ashLit = planetShade(mix(vec3(0.27, 0.25, 0.23), vPal1 * 1.5, 0.3), n, 0.15);
        vec3 under = em * 0.18 + lava_glow(clamp(0.3 + tg, 0.0, 1.0)) * (lake * 0.22 + 0.05) * (0.45 + 1.1 * glut);
        col = mix(col, ashLit, ash * 0.75);
        em = em * (1.0 - ash * 0.75) + under * ash * 0.8;            // glow seen through and lighting the smoke
      }
      col += em;

      // faint red glow at the night limb, from the light of the lava in the air
      float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0);
      col += lava_glow(0.3) * rim * (1.0 - planetDay(n, 0.3)) * 0.12 * (0.45 + 1.1 * glut);
      vec3 air = mix(vec3(0.42, 0.13, 0.06), vPal2 * 0.45, 0.35);
      return planetFinish(col, air, 0.32, p, d, n, cover);
    }`},vl={id:"dschungel",name:"Dschungelplanet",description:"Erdähnlich: Kontinente mit dichtem Regenwald, Savannen, Gebirgen und Flüssen, blaue Meere, Wolken mit Gewittertürmen und Zyklonen, spärliche Lichter an Küsten bei Nacht – für Leben, lokale Geschäfte, Menschen.",nameEn:"Jungle planet",descriptionEn:"Earth-like: continents with dense rainforest, savannas, mountains and rivers, blue seas, clouds with thunderheads and cyclones, sparse lights along the coasts at night – for life, local businesses, people.",colors:["#2a6e30","#1d4f8f"],params:[{name:"wald",hint:"Anteil Wald gegenüber Savanne/Wüste, 0 karg … 1 üppiger Regenwald",default:.65},{name:"wasser",hint:"Anteil Meer, 0 viel Land … 1 fast nur Inseln",default:.55},{name:"wolken",hint:"Wolkenbedeckung, 0 klar … 1 dicht",default:.5}],glsl:`
    // ridged fbm (mountain chains), fractional octaves like pfbm, at most 3 noise3
    float dschungel_ridge(vec3 q, float oct) {
      float a = 0.5, s = 0.0;
      for (int i = 0; i < 3; i++) {
        float w = clamp(oct - float(i), 0.0, 1.0);
        if (w <= 0.0) { s += a * 0.66; break; }
        float r = 1.0 - abs(2.0 * noise3(q) - 1.0);
        s += a * mix(0.33, r * r, w);
        q = ROT3 * q * 2.07 + vec3(5.3, 1.7, 9.1); a *= 0.5;
      }
      return s;
    }
    // rotate c around the axis ax, strongly near the axis (spiral of a cyclone)
    vec3 dschungel_swirl(vec3 c, vec3 ax, float amt, float sharp) {
      float k = dot(c, ax), t = amt * exp(-(1.0 - k) * sharp), ct = cos(t), st = sin(t);
      return c * ct + cross(ax, c) * st + ax * k * (1.0 - ct);
    }
    vec3 dschungel_cyc(float i) {
      float a = vSeed * 37.0 + i * 2.7;
      float y = (i < 0.5 ? 1.0 : -1.0) * (0.24 + 0.14 * hash11(vSeed * 91.0 + i * 7.0));
      return normalize(vec3(cos(a), y, sin(a)));
    }
    // spiral rain bands and the clear eye of a cyclone around the axis ax (dir = turning sense), extra cover
    float dschungel_spiral(vec3 c, vec3 ax, float dir) {
      vec3 t1 = normalize(cross(ax, vec3(0.0, 1.0, 0.0))), t2 = cross(ax, t1);
      vec2 l = vec2(dot(c, t1), dot(c, t2));
      float r = length(l) + 1e-4;
      float arms = 0.5 + 0.5 * sin(2.0 * atan(l.y, l.x) + dir * log(r) * 6.0);
      float env = exp(-r / 0.11) * smoothstep(0.004, 0.03, r) * step(0.0, dot(c, ax));
      float wall = smoothstep(0.008, 0.02, r) * exp(-r / 0.03);
      return (arms * arms * 1.1 - 0.25) * env * 0.5 + wall * 0.25;
    }
    // cloud cover 0..1 at the point c of the cloud frame
    float dschungel_cloud(vec3 c, float oct, float thr) {
      float on2 = step(0.45, hash11(vSeed * 53.0));          // second cyclone only on some planets
      vec3 a1 = dschungel_cyc(0.0), a2 = dschungel_cyc(1.0);
      float k1 = 1.0 - dot(c, a1), k2 = 1.0 - dot(c, a2);
      float cy = dschungel_spiral(c, a1, 1.0) + dschungel_spiral(c, a2, -1.0) * on2;
      c = dschungel_swirl(c, a1, 2.4, 110.0);                 // north: counter-clockwise
      c = dschungel_swirl(c, a2, -2.4 * on2, 110.0);          // south: clockwise
      float lat = abs(c.y);
      vec3 cw = c * vec3(2.4, 3.8, 2.4) + vSeed * 23.0;       // stretched east-west
      cw += (noise3(c * 1.7 + 4.0) - 0.5) * vec3(0.9, 0.3, 0.9);
      float f = pfbm(cw, oct);
      // wet equator, dry subtropics, stormy mid latitudes
      float belt = 0.07 * (1.0 - smoothstep(0.04, 0.2, lat))
                 - 0.07 * smoothstep(0.24, 0.36, lat) * (1.0 - smoothstep(0.46, 0.58, lat))
                 + 0.05 * smoothstep(0.55, 0.75, lat);
      float eye = (1.0 - exp(-k1 * 12000.0)) * (1.0 - exp(-k2 * 12000.0 * on2));
      float v = smoothstep(thr, thr + 0.26, f + belt + cy);
      return v * v * (3.0 - 2.0 * v) * eye;
    }
    vec4 planet_dschungel(vec2 p, float d, vec3 n, float cover) {
      // Outside the anti-aliased surface, only the original atmosphere contributes.
      if (cover <= 0.0) return planetFinish(vec3(0.0), vec3(0.30, 0.55, 1.0), 0.6, p, d, n, cover);
      float wald = vLook.y, wasser = vLook.z, wolken = vLook.w;
      vec3 sd = vec3(17.0, 29.0, 11.0) * vSeed;
      vec3 tint = vec3(1.0 + (vSeed - 0.5) * 0.16, 1.0, 1.0 - (vSeed - 0.5) * 0.16);   // a little hue per bot
      float l = dot(n, vL);

      // ---- continents ----
      vec3 q = planetFrame(n, 0.02);
      float lat = abs(q.y);
      vec3 qw = q + (noise3(q * 1.1 + sd + 3.0) - 0.5) * vec3(0.55, -0.4, 0.45);
      float h = pfbm(qw * 1.4 + sd, min(planetOctaves(1.4), 6.0));
      float sea = mix(0.38, 0.56, wasser);
      float coast = h - sea;                                    // > 0 land
      float aa = max(0.003, 0.6 / max(vPx, 1.0));
      float land = smoothstep(-aa, aa, coast);

      // ---- ocean ----
      float depth = -coast;
      vec3 deep = vPal2 * 0.26, mid = vPal2 * 0.62;
      vec3 shelf = mix(vPal2, vec3(0.12, 0.66, 0.66), 0.62) * 0.95;
      vec3 water = mix(mid, deep, smoothstep(0.0, 0.11, depth));
      water = mix(water, shelf, 1.0 - smoothstep(0.0, 0.03, depth));

      // ---- land ----
      vec3 ground = vec3(0.0);
      float forest = 0.0, mtn = 0.0, tropic = 1.0 - smoothstep(0.16, 0.42, lat), river = 0.0, rNear = 0.0;
      if (coast > -aa) {
        float m = pfbm(qw * 2.6 + sd * 1.3 + 5.0, min(planetOctaves(2.6), 3.0));
        float rg = dschungel_ridge(qw * 3.6 + sd + 9.0, min(planetOctaves(3.6), 3.0));
        mtn = smoothstep(0.36, 0.56, rg + (m - 0.5) * 0.15) * smoothstep(0.02, 0.12, coast);
        float dry = smoothstep(0.28, 0.40, lat) * (1.0 - smoothstep(0.5, 0.64, lat));
        float wet = m + tropic * 0.16 - dry * 0.18 + (wald - 0.5) * 0.45 - mtn * 0.15 + (1.0 - smoothstep(0.0, 0.06, coast)) * 0.05;
        forest = smoothstep(0.47, 0.57, wet);
        float sav = smoothstep(0.30, 0.44, wet);
        vec3 jungle = vPal1 * tint * mix(0.42, 0.68, m);
        vec3 temperate = mix(vPal1 * tint, vec3(0.30, 0.36, 0.20), 0.45) * 0.78;
        vec3 grass = vec3(0.50, 0.46, 0.25), desert = vec3(0.76, 0.63, 0.44), rock = vec3(0.38, 0.30, 0.23);
        ground = mix(desert, grass, sav);
        ground = mix(ground, mix(temperate, jungle, tropic), forest);
        ground = mix(ground, rock * (0.75 + 0.5 * rg), mtn);
        float snow = smoothstep(0.66, 0.74, rg + lat * 0.35) * smoothstep(0.3, 0.7, mtn);
        ground = mix(ground, vec3(0.92, 0.93, 0.95), snow);
        // rivers: contour lines of a two-octave noise, wider towards the coast, only from close up and where wet
        float rk = smoothstep(110.0, 380.0, vPx) * smoothstep(0.36, 0.5, wet) * (1.0 - mtn) * smoothstep(0.004, 0.02, coast);
        if (rk > 0.0) {
          float rv = noise3(qw * 7.0 + sd * 2.0) * 0.7 + noise3(qw * 17.0 + sd + 1.7) * 0.3;
          float rw = mix(0.006, 0.015, 1.0 - smoothstep(0.0, 0.12, coast));
          float dv = abs(rv - 0.5);
          river = (1.0 - smoothstep(rw * 0.45, rw, dv)) * rk;
          rNear = (1.0 - smoothstep(rw, rw * 5.0, dv)) * rk;
          ground = mix(ground, jungle * 0.85, rNear * 0.45);   // dark gallery forest along the banks
          ground = mix(ground, mid * 1.1, river);
        }
      }
      float polar = smoothstep(0.84, 0.9, lat + (h - 0.5) * 0.25);
      vec3 alb = mix(water, ground, land);
      alb = mix(alb, mix(vec3(0.80, 0.85, 0.90), vec3(0.95), land), polar);
      float wm = ((1.0 - land) + river * land * 0.7) * (1.0 - polar);

      // ---- clouds (own, slightly faster frame), thunderstorm towers over the jungle, shadows ----
      float thr = mix(0.60, 0.36, wolken);
      float oC = min(planetOctaves(2.6), 5.0);
      float cl = dschungel_cloud(planetFrame(n, 0.028), oC, thr);
      float tw = 0.0;
      float twK = land * tropic * forest * smoothstep(0.0, 0.5, wolken + 0.15);
      if (twK > 0.02) tw = smoothstep(0.74, 0.88, noise3(q * 11.0 + sd * 3.0)) * twK;
      cl = max(cl, tw);
      float sh = 0.0;                                          // cloud shadows, only where the sun shines
      if (l > -0.12) sh = dschungel_cloud(planetFrame(normalize(n + vL * 0.022), 0.028), min(oC, 2.0), thr);

      // ---- light ----
      vec3 gcol = planetShade(alb, n, 0.1) * (1.0 - sh * 0.5 * (1.0 - cl));
      gcol += vec3(1.0, 0.95, 0.85) * (planetSpec(n, 140.0) * 0.45 + planetSpec(n, 14.0) * 0.035) * wm * (1.0 - cl);
      gcol += vec3(0.10, 0.17, 0.32) * 0.18 * smoothstep(-0.1, 0.4, l);            // blue haze of the air
      vec3 ccol = planetShade(vec3(0.93, 0.95, 0.98) * (0.86 + 0.14 * cl) + tw * 0.1, n, 0.16);
      vec3 col = mix(gcol, ccol, cl);
      float dusk = exp(-pow((l - 0.03) / 0.1, 2.0));
      col *= mix(vec3(1.0), vec3(1.3, 0.82, 0.55), dusk * 0.6);
      col += vec3(1.0, 0.45, 0.18) * dusk * 0.035 * (0.5 + cl);

      // ---- sparse warm city lights on the night side, only on coasts and along rivers ----
      float night = smoothstep(0.04, -0.14, l);
      if (night > 0.01 && land > 0.0 && vPx > 20.0) {
        float near = max(1.0 - smoothstep(0.0, 0.03, coast), rNear);
        float sites = smoothstep(0.5, 0.78, noise3(q * 9.0 + sd * 4.0));
        float spark = smoothstep(0.6, 0.9, noise3(q * 46.0 + sd + 8.0));
        float lt = sites * mix(0.25, spark * 1.3 + 0.08, smoothstep(80.0, 260.0, vPx)) * near * land * (1.0 - mtn) * (1.0 - polar);
        col += vec3(1.0, 0.68, 0.32) * lt * night * (1.0 - cl * 0.85) * smoothstep(20.0, 70.0, vPx) * 1.3;
      }
      return planetFinish(col, vec3(0.30, 0.55, 1.0), 0.6, p, d, n, cover);
    }`},bl={id:"kristall",name:"Kristallplanet",description:"Facettierte Kristallwelt wie eine Amethyst-Druse: einzelne Flächen blitzen im Sonnenlicht auf, Kanten und Risse leuchten von innen – für Ideen, Mind, Netzwerke.",nameEn:"Crystal planet",descriptionEn:"Faceted crystal world like an amethyst geode: single faces flash in the sunlight, edges and cracks glow from within – for ideas, Mind, networks.",colors:["#9b7bff","#7ff5ff"],params:[{name:"facetten",hint:"Größe der Facetten, 0 fein (viele kleine Kristalle) … 1 groß (wenige mächtige Flächen)",default:.5},{name:"leuchten",hint:"inneres Leuchten an Kanten und Rissen (auch nachts), 0 aus … 1 hell",default:.5},{name:"ringe",hint:"Ring aus Kristallsplittern, 0 keiner … 1 dicht",default:.3}],glsl:`
    const float kristall_SPEED = 0.02;
    // inverse of planetFrame: body-fixed direction → view space (same tilt and turn as planetFrame(n, kristall_SPEED))
    vec3 kristall_unframe(vec3 b) {
      float tilt = (vSeed - 0.5) * 0.8, ct = cos(tilt), st = sin(tilt);
      float a = uTime * kristall_SPEED + vSeed * 40.0, c = cos(a), s = sin(a);
      vec3 w1 = vec3(b.x * c - b.z * s, b.y, b.x * s + b.z * c);
      vec3 w = vec3(w1.x, w1.y * ct + w1.z * st, -w1.y * st + w1.z * ct);
      return mat3(viewMatrix) * w;
    }
    // 3D Voronoi: nearest feature point (cell id + centre) and F2 - F1 as distance to the facet edge
    void kristall_vor(vec3 x, out vec3 id, out vec3 ctr, out float edge, out float f1) {
      vec3 i = floor(x), f = fract(x);
      float d1 = 8.0, d2 = 8.0;
      id = i; ctr = x;
      for (int k = 0; k < 27; k++) {
        vec3 g = vec3(float(k - (k / 3) * 3), float((k / 3) - (k / 9) * 3), float(k / 9)) - 1.0;
        vec3 o = g + 0.1 + 0.8 * hash33(i + g);
        float dd = dot(o - f, o - f);
        if (dd < d1) { d2 = d1; d1 = dd; id = i + g; ctr = i + o; }
        else if (dd < d2) { d2 = dd; }
      }
      f1 = sqrt(d1);
      edge = (sqrt(d2) - f1) * 0.5;
    }
    vec3 kristall_rainbow(float t) { return 0.5 + 0.5 * cos(6.2832 * (t + vec3(0.0, 0.33, 0.67))); }

    vec4 planet_kristall(vec2 p, float d, vec3 n, float cover) {
      float kSize = vLook.y, kGlow = vLook.z, kRing = vLook.w;
      vec3 q = planetFrame(n, kristall_SPEED);
      vec3 sd = vec3(vSeed * 37.0, vSeed * 11.0, vSeed * 23.0);
      vec3 view = vec3(0.0, 0.0, 1.0);
      vec3 hv = normalize(vL + view);
      float day = planetDay(n, 0.05);

      // ---- facets: big crystals (S cells across the sphere), only where the screen can show them
      float S = mix(9.0, 3.2, kSize);
      float px1 = vPx / S;                                   // pixels per big facet
      float k1 = smoothstep(2.5, 7.0, px1);
      vec3 nf = n;                                           // facet normal in view space
      vec3 fb = q;                                           // facet normal in body space
      float e1 = 1.0, f1c = 0.5, e2 = 1.0;
      vec3 h1 = vec3(0.5), h2 = vec3(0.5);
      float k2 = 0.0;
      if (k1 > 0.0) {
        vec3 id1, c1; float ed1, ff1;
        kristall_vor(q * S + sd, id1, c1, ed1, ff1);
        h1 = hash33(id1 + 3.7);
        vec3 cdir = normalize(c1 - sd);
        fb = normalize(cdir + (h1 - 0.5) * 0.8);
        e1 = ed1; f1c = ff1;
        // ---- druse: smaller crystals inside the big ones when close
        float S2 = S * 3.4;
        k2 = smoothstep(5.0, 12.0, vPx / S2);
        if (k2 > 0.0) {
          vec3 id2, c2; float ed2, ff2;
          kristall_vor(q * S2 + sd.zxy + id1 * 0.37, id2, c2, ed2, ff2);
          h2 = hash33(id2 + 9.1);
          fb = normalize(fb + (h2 - 0.5) * 0.32 * k2);
          e2 = ed2;
        }
        nf = normalize(mix(n, kristall_unframe(fb), k1));
        if (dot(nf, view) < 0.05) nf = normalize(nf + view * (0.05 - dot(nf, view)));
      }

      // ---- edge lines, antialiased in screen space (fwidth), fading with the facet detail
      float w1 = max(fwidth(e1) * 1.2, 0.012);
      float edge1 = (1.0 - smoothstep(0.0, w1 + 0.018, e1)) * k1;
      float halo1 = exp(-e1 * 10.0) * k1;
      float w2 = max(fwidth(e2) * 1.2, 0.01);
      float edge2 = (1.0 - smoothstep(0.0, w2 + 0.012, e2)) * k2;

      // ---- inclusions seen through the facet: sampled with a per-facet offset → they jump at the edges like refraction
      vec3 off = (fb - q) * 0.9;
      float inner = pfbm(q * 3.5 + off + sd.yzx, min(planetOctaves(3.5), 4.0));
      // ---- cracks: thin ridges of a second noise field, glowing cyan from inside
      float cr = pfbm(q * 2.2 + sd.zxy + vec3(inner * 0.4), min(planetOctaves(2.2), 4.0));
      float ridge = abs(cr - 0.5);
      float cw = max(fwidth(ridge) * 1.3, 0.004);
      float crack = (1.0 - smoothstep(0.006, 0.006 + cw, ridge)) * smoothstep(4.0, 20.0, vPx);
      float crackHalo = exp(-ridge * 55.0);

      // ---- albedo: amethyst, deeper in the middle of a facet, a little hue shift per facet and per bot
      vec3 deep = vPal1 * vec3(0.45, 0.32, 0.75);
      vec3 pale = mix(vPal1, vec3(1.0), 0.25);
      float tone = clamp(0.35 + 0.5 * h1.y + 0.25 * (h2.x - 0.5) + 0.4 * (inner - 0.5), 0.0, 1.0);
      vec3 alb = mix(deep, pale, tone * tone);
      alb = mix(alb, alb * vec3(1.08, 0.9, 1.1), smoothstep(0.4, 0.9, h1.z));
      alb *= 0.75 + 0.45 * smoothstep(0.0, 0.6, f1c);        // facets darker towards the centre: depth of the stone
      alb = mix(alb, mix(alb, vPal2, 0.5), smoothstep(0.62, 0.85, inner) * 0.35);   // cyan cores inside

      // ---- light: diffuse on the flat facet normal, masked by the true terminator (thin air → sharp)
      float lf = max(dot(nf, vL), 0.0);
      vec3 col = alb * (0.025 + 1.05 * lf * day);
      // sharp mirror glint: a whole facet flashes when its normal points between sun and eye (slowly wandering)
      float glint = pow(max(dot(nf, hv), 0.0), 420.0) * smoothstep(0.0, 0.08, lf) * day;
      float sheen = pow(max(dot(nf, hv), 0.0), 30.0) * day * 0.08;
      vec3 sunC = vec3(1.0, 0.97, 0.92);
      col += sunC * (glint * 2.2 * k1 + sheen);
      // fresnel: grazing facets reflect more (pale sky-less sheen near the limb on the day side)
      float fres = pow(1.0 - max(dot(nf, view), 0.0), 4.0);
      col += mix(vPal1, sunC, 0.5) * fres * day * 0.18;

      // ---- bright edges catch the light and split it into colours (dispersion)
      float bev = pow(max(dot(n, hv), 0.0), 6.0) * day;
      vec3 fringe = kristall_rainbow(e1 * 9.0 + h1.x);
      col += mix(sunC, fringe, 0.7) * edge1 * (0.05 + 1.6 * glint + 0.5 * bev) * 0.5;
      col += kristall_rainbow(e1 * 14.0 + 0.3) * halo1 * glint * 0.9 * k1;
      col += sunC * edge2 * bev * 0.25;

      // ---- inner glow (cyan) along edges and from cracks; stays faintly visible on the night side
      vec3 glowC = mix(vPal2, vec3(1.0), 0.15);
      float g = edge1 * 0.25 + halo1 * 0.22 + edge2 * 0.1 + crack * 0.7 + crackHalo * 0.2
              + smoothstep(0.62, 0.85, inner) * 0.1;
      float nightK = 0.4 + 0.4 * (1.0 - day);
      col += glowC * g * kGlow * nightK * 0.7;
      // far away: facets vanish, keep a calm average shimmer instead
      col += glowC * (1.0 - k1) * kGlow * 0.05 * (1.0 - day * 0.5);

      // ---- almost no air: only a fine shimmer on the rim
      vec3 air = mix(vPal2, mix(vPal1, vec3(1.0), 0.5), 0.5);
      vec4 c = planetFinish(col, air, 0.1, p, d, n, cover);

      // ---- ring of crystal splinters (p-space ellipse = projected circle in a tilted plane)
      if (kRing > 0.01) {
        float ra = vSeed * 6.2832 + 0.4, rc = cos(ra), rs = sin(ra);
        vec2 u = vec2(p.x * rc + p.y * rs, -p.x * rs + p.y * rc);
        float ci = 0.2 + 0.18 * hash11(vSeed * 91.0), si = sqrt(1.0 - ci * ci);
        float uy = u.y / ci;
        float r = length(vec2(u.x, uy));
        float band = smoothstep(1.45, 1.55, r) * (1.0 - smoothstep(2.0, 2.15, r));
        if (band > 0.0) {
          float z = -uy * si;                                 // depth towards the camera: front half z > 0
          vec3 P = vec3(p, z);
          float sp = dot(P, vL), perp = length(P - sp * vL);
          float lit = 1.0 - (1.0 - smoothstep(0.92, 1.04, perp)) * step(sp, 0.0);
          float vis = 1.0 - cover * step(z, 0.0);              // behind the planet: hidden
          float front = cover * step(0.0, z);
          float gap = 1.0 - 0.75 * exp(-pow((r - 1.78) * 40.0, 2.0));
          float rad = mix(0.55, 1.0, noise2(vec2(r * 26.0, vSeed * 50.0)));
          float dust = band * gap * rad * kRing * 0.32;
          // splinters: one possible shard per cell in (angle, radius); only from close up, glint pulses slowly
          float th = atan(uy, u.x) + uTime * 0.03;
          vec2 gq = vec2(th / 6.2832 * 240.0, (r - 1.45) * 40.0);
          vec2 gi = floor(gq), gf = fract(gq) - 0.5;
          vec3 hh = hash33(vec3(gi, vSeed * 77.0));
          float shard = (1.0 - smoothstep(0.0, 0.16 * (0.5 + hh.y), length((gf - (hh.yz - 0.5) * 0.6) * vec2(1.0, 0.6))))
                      * step(1.0 - kRing * 0.6, hh.x) * band * smoothstep(50.0, 140.0, vPx);
          float pulse = pow(0.5 + 0.5 * sin(uTime * 0.25 + hh.z * 60.0), 10.0);
          vec3 dustC = mix(vPal1, vec3(1.0), 0.35);
          vec3 shardC = mix(vPal2, vec3(1.0), 0.55);
          vec3 rcol = (dustC * dust * (0.25 + 0.75 * lit) + shardC * shard * (0.35 + 1.6 * pulse) * (0.2 + 0.8 * lit)) * vis;
          float ringA = clamp(dust * 1.3 + shard * 0.6, 0.0, 0.85);
          c.rgb = c.rgb * (1.0 - ringA * front) + rcol * (1.0 - smoothstep(3.2, 3.9, d));
        }
      }
      return c;
    }`},xl={id:"stadt",name:"Stadtplanet",description:"Eine Stadt über den ganzen Planeten: metallgraue Bezirke und Blöcke bei Tag, warmes Lichternetz aus Ringstraßen und strahlenförmigen Achsen bei Nacht, Verkehrsbänder in der Umlaufbahn – für Regierung, Verwaltung, Zentren.",nameEn:"City planet",descriptionEn:"One city over the whole planet: metal-grey districts and blocks by day, a warm web of lights from ring roads and radial axes by night, traffic bands in orbit – for government, administration, centres.",colors:["#8c9098","#ffbe6e"],params:[{name:"lichter",hint:"Lichter der Stadt auf der Nachtseite, 0 dunkel … 1 dicht und hell",default:.6},{name:"achsen",hint:"Ringstraßen und strahlenförmige Achsen um die Zentren, 0 kaum … 1 deutlich",default:.55},{name:"verkehr",hint:"Verkehrsbänder in der Umlaufbahn, 0 keine … 1 vier dichte Bänder",default:.5}],glsl:`
    const float stadt_PI2 = 6.2831853;

    // antialiased line: dist to the line, half width hw, pixel size px, spacing between parallel lines; when the
    // lines are closer than a few pixels it turns into their mean coverage (no moire, same brightness)
    float stadt_line(float dist, float hw, float px, float spacing) {
      float w = max(hw, px);
      float m = (1.0 - smoothstep(w - px * 0.5, w + px * 0.5, dist)) * (hw / w);
      float avg = clamp(2.0 * hw / max(spacing, 1e-5), 0.0, 1.0);
      return mix(avg, m, smoothstep(2.0, 5.0, spacing / px));
    }

    // street grid at frequency f (cells per uv unit); segments are dropped at random (keep) → irregular blocks
    float stadt_grid(vec2 uv, float f, float hw, float keep, float px, float sd, out vec2 cell, out vec2 loc) {
      vec2 g = uv * f;
      cell = floor(g); loc = fract(g);
      vec2 ix = floor(g + 0.5);
      vec2 dd = abs(g - ix) / f;
      float sp = 1.0 / f, res = smoothstep(2.0, 5.0, sp / px);
      float kx = mix(keep, step(1.0 - keep, hash21(vec2(ix.x, cell.y) + sd)), res);
      float ky = mix(keep, step(1.0 - keep, hash21(vec2(cell.x, ix.y) + sd + 71.3)), res);
      float mx = stadt_line(dd.x, hw, px, sp) * kx;
      float my = stadt_line(dd.y, hw, px, sp) * ky;
      return 1.0 - (1.0 - mx) * (1.0 - my);
    }

    // footprint of one building in its cell (loc 0..1), margin m, edge softness s
    float stadt_foot(vec2 loc, float m, float s) {
      vec2 a = smoothstep(vec2(m - s), vec2(m), loc) * (1.0 - smoothstep(vec2(1.0 - m), vec2(1.0 - m + s), loc));
      return a.x * a.y;
    }

    // traffic bands: circles in world space around the planet, projected to ellipses; tiny moving lights
    vec3 stadt_bands(vec2 p, float d, float kV, float sd) {
      vec3 acc = vec3(0.0);
      float px = 1.0 / max(vPx, 1.0);
      for (int i = 0; i < 4; i++) {
        float fi = float(i);
        float on = smoothstep(fi * 0.22, fi * 0.22 + 0.14, kV);
        if (on <= 0.0) continue;
        vec3 h = hash33(vec3(fi * 3.7 + 1.0, sd, 5.0));
        vec3 nw = normalize(vec3((h.x - 0.5) * 1.1, 1.0, (h.y - 0.5) * 1.1));
        vec3 nv = mat3(viewMatrix) * nw;
        float R = 1.2 + fi * 0.19 + h.z * 0.1;
        vec2 u = length(nv.xy) > 1e-3 ? normalize(vec2(-nv.y, nv.x)) : vec2(1.0, 0.0);
        vec2 v2 = vec2(-u.y, u.x);
        vec3 V3 = cross(nv, vec3(u, 0.0));
        float B = R * dot(V3.xy, v2);
        B = B < 0.0 ? min(B, -0.015) : max(B, 0.015);
        vec2 pr = vec2(dot(p, u), dot(p, v2));
        vec2 e2 = pr / vec2(R, B);
        float e = length(e2);
        vec2 gr = vec2(pr.x / (R * R), pr.y / (B * B)) / max(e, 1e-4);
        float dist = abs(e - 1.0) / max(length(gr), 1e-4);
        if (dist > 0.05) continue;
        float behind = step(e2.y * V3.z, 0.0) * (1.0 - smoothstep(0.985, 1.005, d));
        float t = atan(e2.y, e2.x);
        float N = floor(110.0 + 80.0 * h.x);
        float dir = h.y > 0.5 ? 1.0 : -1.0;
        float k = t / stadt_PI2 * N - uTime * (0.35 + 0.4 * h.z) * dir;
        float sp = stadt_PI2 * length(vec2(R * sin(t), B * cos(t))) / N;
        float kc = floor(k + 0.5);
        float res = smoothstep(2.0, 5.0, sp / px);
        float pres = mix(0.6, step(0.4, hash21(vec2(kc, fi * 17.0 + sd))), res);
        float lights = stadt_line(abs(k - kc) * sp, 0.0035, px, sp) * pres;
        float stream = stadt_line(dist, 0.0015, px, 1.0);
        float core = stadt_line(dist, 0.0035, px, 1.0);
        vec3 lc = mix(vec3(1.0, 0.96, 0.88), vPal2, 0.35 + 0.5 * h.x);
        acc += lc * (0.22 * stream + 1.3 * core * lights) * (1.0 - behind) * on;
      }
      return acc * (1.0 - smoothstep(uGlow * 0.6, uGlow, d));
    }

    vec4 planet_stadt(vec2 p, float d, vec3 n, float cover) {
      float sd = vSeed * 91.7;
      float kL = vLook.y, kA = vLook.z, kV = vLook.w;
      vec3 air = mix(vec3(0.8, 0.72, 0.62), vPal2, 0.2);
      vec3 col = vec3(0.0);
      if (cover > 0.0) {
        float spd = 0.02;
        vec3 q = planetFrame(n, spd);
        vec3 sb = planetFrame(vL, spd);                      // sun in the body frame
        float l = dot(n, vL);
        float pxs = 1.0 / (max(vPx, 1.0) * max(n.z, 0.2));   // one pixel on the surface, in planet radii

        // --- centres: ring roads and radial axes in geodesic polar coordinates
        float cen = 0.0, axes = 0.0, core = 0.0;
        for (int i = 0; i < 7; i++) {
          float fi = float(i);
          vec3 h = hash33(vec3(fi * 7.3 + 0.5, sd, fi + 3.1));
          vec3 c = normalize(h * 2.0 - 1.0 + 1e-3);
          float big = (0.45 + 0.55 * fract(h.x * 7.1 + h.y)) * (i < 4 ? 1.0 : 0.55);
          float g = acos(clamp(dot(q, c), -1.0, 1.0));
          float R = 0.4 + 0.4 * big;
          cen += exp(-g * g / (R * R * 0.3)) * big;
          core += exp(-g * g / (0.003 + 0.008 * big)) * big;
          if (g < R * 1.6) {
            vec3 t1 = normalize(cross(c, abs(c.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
            vec3 t2 = cross(c, t1);
            float nr = 4.0 + 3.0 * h.y;                        // ring roads, spacing grows outwards
            float u = sqrt(g / R) * nr;
            float dudg = nr / (2.0 * sqrt(max(g, 1e-3) * R));
            float ring = stadt_line(abs(u - floor(u + 0.5)) / dudg, 0.0052, pxs, 1.0 / dudg) * smoothstep(R, R * 0.7, g);
            float m = floor(6.0 + 7.0 * h.z);                  // radial axes, slightly curved
            float az = atan(dot(q, t2), dot(q, t1)) + 0.16 * sin(g * 9.0 + fi * 2.0);
            float spR = max(sin(g), 1e-4) * stadt_PI2 / m;
            float daz = abs(fract(az * m / stadt_PI2 + 0.5) - 0.5) * spR;
            float rad = stadt_line(daz, 0.0035, pxs, spR) * smoothstep(R * 1.6, R * 0.8, g);
            axes = max(axes, max(ring, rad) * (0.55 + 0.45 * big));
          }
        }
        cen = clamp(cen, 0.0, 1.5);

        // --- cube-face coordinates for the street grid
        vec3 a = abs(q);
        vec3 stv = sb - q * dot(sb, q);                        // sun direction along the ground
        vec2 uv; vec2 su; float fc;
        if (a.x >= a.y && a.x >= a.z) { uv = q.yz / a.x; su = stv.yz; fc = 1.0 + sign(q.x); }
        else if (a.y >= a.z) { uv = q.xz / a.y; su = stv.xz; fc = 4.0 + sign(q.y); }
        else { uv = q.xy / a.z; su = stv.xy; fc = 7.0 + sign(q.z); }
        float adom = max(a.x, max(a.y, a.z));
        float pxu = pxs / (adom * adom);
        float fsd = sd + fc * 13.7;
        float nD = pfbm(q * 3.0 + sd, min(planetOctaves(3.0), 5.0));
        float nU = pfbm(q * 7.0 + sd + 40.0, min(planetOctaves(7.0), 4.0));
        uv += (vec2(nD, nU) - 0.5) * 0.07;                                          // streets bend a little

        float f1 = 2.5;
        vec2 c1, l1, c2, l2, c3, l3;
        float st1 = stadt_grid(uv, f1, 0.009, 0.8, pxu, fsd, c1, l1);               // main roads between districts
        float hr = hash21(c1 + fsd + 3.0);
        float ang = (hr - 0.5) * 1.5 * step(0.4, hr);                               // some districts turned
        float ca = cos(ang), sa = sin(ang);
        mat2 R2 = mat2(ca, sa, -sa, ca);
        vec2 dc = (c1 + 0.5) / f1;
        vec2 uvr = R2 * (uv - dc) + dc;
        vec2 sur = R2 * su;
        float st2 = stadt_grid(uvr, f1 * 4.0, 0.0038, 0.85, pxu, fsd + 5.0, c2, l2); // quarters
        float st3 = stadt_grid(uvr, f1 * 16.0, 0.0014, 0.75, pxu, fsd + 9.0, c3, l3); // blocks
        float fade1 = smoothstep(1.5, 4.0, (1.0 / f1) / pxu);
        float fade2 = smoothstep(1.5, 4.0, (0.25 / f1) / pxu);
        float fade3 = smoothstep(2.0, 6.0, (0.0625 / f1) / pxu);

        // buildings inside a block
        float hb = hash21(c3 + fsd + 1.0);
        hb = pow(hb, mix(3.0, 0.8, clamp(cen, 0.0, 1.0)));                          // towers near the centres
        float kb = floor(2.0 + 3.0 * hash21(c3 + fsd + 2.0));
        vec2 lbp = l3 * kb, cb = floor(lbp), lb = fract(lbp);
        float hbld = hash21(cb + c3 * 7.0 + fsd + 4.0) * (0.3 + 0.7 * hb);
        float mg = 0.08 + 0.12 * hash21(cb + c3 * 3.0 + fsd + 6.0);
        float cellB = 0.0625 / (f1 * kb);
        float fadeB = smoothstep(3.0, 7.0, cellB / pxu);
        float soft = clamp(pxu / cellB, 0.03, 0.5);
        float foot = stadt_foot(lb, mg, soft);
        float lc = max(l, 0.0);
        float slope = clamp(sqrt(max(1.0 - lc * lc, 0.0)) / max(lc, 0.06), 0.0, 4.0);
        float slen = hbld * 0.4 * slope;
        vec2 sdir = sur / max(length(sur), 1e-5);
        float shd = max(stadt_foot(lb + sdir * slen * 0.5, mg, soft), stadt_foot(lb + sdir * slen, mg, soft)) * (1.0 - foot);

        // --- day side: metallic grey
        vec3 tint = 1.0 + (hash33(vec3(sd, 1.0, 2.0)) - 0.5) * 0.12;
        vec3 base = vPal1 * tint * (0.5 + 0.95 * nD) * (0.9 + 0.2 * min(cen, 1.0));
        base *= mix(1.0, 0.92 + 0.16 * hash21(c1 + fsd + 8.0), fade1);
        base *= mix(1.0, 0.93 + 0.14 * hash21(c2 + fsd + 12.0), fade2);
        vec3 roof = base * mix(1.0, 0.8 + 0.4 * hb, fade3) * mix(1.0, 0.72 + 0.55 * hbld, fadeB);
        vec3 ground = base * 0.6;
        vec3 asph = base * 0.62;
        float street = 1.0 - (1.0 - st1 * 0.8) * (1.0 - st2 * 0.7) * (1.0 - st3 * 0.8);
        vec3 alb = mix(roof, ground, (1.0 - foot) * fadeB);
        alb = mix(alb, asph, street);
        alb = mix(alb, asph * 1.15, axes * kA * 0.8);
        alb *= 1.0 - 0.6 * shd * fadeB;
        alb *= mix(1.0 - 0.1 * clamp(slope * 0.5, 0.0, 1.0) * hb, 1.0, fadeB);     // unresolved towers: mean shadow
        float roofK = (1.0 - street) * mix(1.0, foot * (0.4 + hbld * 1.4), fadeB);
        col = planetShade(alb, n, 0.12);
        col += (vPal1 * 0.5 + 0.5) * (planetSpec(n, 40.0) * 0.3 * roofK + planetSpec(n, 6.0) * 0.05);

        // --- smog layer, drifts a little faster than the ground
        vec3 q2 = planetFrame(n, spd * 1.7);
        float sm = pfbm(q2 * 4.0 + sd + 20.0, min(planetOctaves(4.0), 4.0));
        float smog = smoothstep(0.48, 0.78, sm) * 0.4;
        vec3 smogCol = mix(vPal1, vec3(0.78, 0.7, 0.6), 0.6);
        col = mix(col * (1.0 - smog * 0.3), planetShade(smogCol, n, 0.15), smog);

        // --- night side: warm light network
        float dens = (0.12 + cen) * mix(0.3, 1.0, smoothstep(0.3, 0.62, nU + cen * 0.2));
        dens *= mix(1.0, 0.45 + 1.1 * hash21(c2 + fsd + 11.0), fade2);
        float lit = step(0.45, hash21(cb + c3 * 5.0 + fsd + 9.0));
        float Lnet = st1 * 0.9 + st2 * 0.65 + st3 * 0.45 + axes * kA * 1.8;
        float Lwin = 0.3 * mix(0.3, lit * foot, fadeB);
        float L = dens * (0.14 + Lnet * 0.8 + Lwin * 1.5) + core * 1.4 + cen * cen * 0.22;
        float nk = smoothstep(0.12, -0.25, l);
        vec3 lightCol = mix(vPal2, vec3(1.0, 0.96, 0.88), clamp(core + cen * 0.25, 0.0, 1.0) * 0.6);
        col += lightCol * L * nk * kL * 1.5 * (1.0 - smog * 0.45);
        col += lightCol * smog * (0.06 + cen * 0.12) * nk * kL;                    // smog lit from below
      }
      vec4 r = planetFinish(col, air, 0.35, p, d, n, cover);
      r.rgb += stadt_bands(p, d, kV, sd);
      return r;
    }`},Bl={id:"saturn",name:"Saturn",description:"Saturn nach Messwerten: abgeplatteter, blassgoldener Gasriese mit feinen Bändern, Sechseck am Nordpol und dem Ringsystem mit Cassini-Teilung, Schatten in beide Richtungen.",nameEn:"Saturn",descriptionEn:"Saturn by the measurements: a flattened, pale golden gas giant with fine bands, a hexagon at the north pole and the ring system with the Cassini Division, shadows in both directions.",colors:["#e7d3a8","#a9875c"],params:[{name:"baender",hint:"Kontrast der Wolkenbänder, 0 fast glatt … 1 kräftig (0.5 wie in echt)",default:.5},{name:"ringe",hint:"Dichte der Ringe, 0 keine … 0.6 wie in echt … 1 dichter",default:.6},{name:"sturm",hint:"weiße Sturmflecken in der Sturmallee, 0 ruhig … 1 viele",default:.25}],glsl:`
    const float saturn_F = 0.902;                                   // polar / equatorial radius
    float saturn_g(float x, float c, float w) { float t = (x - c) / w; return exp(-t * t); }
    float saturn_n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash11(i), hash11(i + 1.0), f); }
    float saturn_band(float a, float b, float x, float e) { return smoothstep(a - e, a + e, x) - smoothstep(b - e, b + e, x); }
    // a narrow gap or ringlet of width w at c: when it is thinner than a pixel it fades to its mean instead of shimmering
    float saturn_gap(float c, float w, float x, float e) { return saturn_band(c - w * 0.5, c + w * 0.5, x, e) * min(1.0, w / max(2.0 * e, w)); }

    // optical depth of the rings at radius r (equatorial radii); fw = pixel footprint in r; col = particle colour
    float saturn_tau(float r, float fw, out vec3 col) {
      float e = max(fw * 0.7, 0.0015);
      float D = saturn_band(1.11, 1.236, r, e) * 0.012;
      // C ring: faint, with the bright plateaus of its outer half, the Colombo and Maxwell gaps and their ringlets
      float plat = saturn_gap(1.352, 0.008, r, e) + saturn_gap(1.387, 0.010, r, e) + saturn_gap(1.411, 0.006, r, e)
                 + saturn_gap(1.473, 0.012, r, e) + saturn_gap(1.491, 0.009, r, e) + saturn_gap(1.508, 0.008, r, e);
      float C = saturn_band(1.239, 1.527, r, e) * (0.07 + 0.09 * smoothstep(1.43, 1.5, r) + 0.3 * plat)
              * (1.0 - saturn_gap(1.2915, 0.0025, r, e) - saturn_gap(1.4505, 0.0045, r, e))
              + saturn_gap(1.2903, 0.0006, r, e) * 2.0 + saturn_gap(1.4507, 0.0010, r, e) * 1.5;
      float B = saturn_band(1.527, 1.951, r, e) * mix(1.1, 2.8, smoothstep(1.53, 1.74, r)) * (1.0 - 0.25 * smoothstep(1.85, 1.95, r));
      // B ring: the opaque core B2/B3 and the irregular density bands of the whole ring
      B *= 1.0 + 0.7 * saturn_band(1.65, 1.76, r, e) + 0.25 * sin(r * 310.0) * (1.0 - smoothstep(0.15, 0.45, fw * 50.0));
      // Cassini Division: Huygens gap with its ringlet at the inner edge, a few faint ringlets and plateaus
      float CD = saturn_band(1.951, 2.025, r, e) * (0.09 + 0.06 * saturn_g(r, 1.99, 0.008) + 0.12 * (saturn_gap(1.999, 0.006, r, e) + saturn_gap(2.012, 0.005, r, e)))
               * (1.0 - saturn_gap(1.9555, 0.0050, r, e)) + saturn_gap(1.9540, 0.0010, r, e) * 1.2;
      float A = saturn_band(2.025, 2.270, r, e) * mix(0.62, 0.45, smoothstep(2.05, 2.25, r));
      // density waves of moon resonances in the outer A ring: trains of fine ripples, only drawn while a pixel resolves them
      float wv = 0.0;
      for (int i = 0; i < 4; i++) {
        float c0 = 2.105 + 0.042 * float(i) + 0.006 * hash11(float(i) + 3.0), x = r - c0;
        wv += step(0.0, x) * exp(-x * 90.0) * sin(x * x * 2.6e5 + x * 900.0) * (1.0 - smoothstep(0.1, 0.4, fw * (900.0 + x * 5.2e5) / 6.2832));
      }
      A *= max(0.3, 1.0 + 0.35 * wv);
      float gaps = 1.0 - saturn_band(2.2115, 2.2165, r, e) * min(1.0, 0.005 / max(2.0 * e, 0.005))
                       - saturn_band(2.2640, 2.2650, r, e) * min(1.0, 0.001 / max(2.0 * e, 0.001));
      float Fr = saturn_g(r, 2.326, max(0.0025, e)) * 0.35 * 0.0025 / max(0.0025, e);
      // ringlets: three scales, each faded out before it is finer than a pixel (no shimmer)
      float rl = 0.0;
      rl += (saturn_n1(r * 70.0 + 3.7) - 0.5) * (1.0 - smoothstep(0.15, 0.45, fw * 70.0));
      rl += (saturn_n1(r * 260.0 + 11.0) - 0.5) * 0.8 * (1.0 - smoothstep(0.15, 0.45, fw * 260.0));
      rl += (saturn_n1(r * 1100.0 + 5.0) - 0.5) * 0.6 * (1.0 - smoothstep(0.15, 0.45, fw * 1100.0));
      rl += (saturn_n1(r * 4200.0 + 9.0) - 0.5) * 0.45 * (1.0 - smoothstep(0.15, 0.45, fw * 4200.0));
      float tau = D + C * max(0.1, 1.0 + rl * 1.1) + B * max(0.15, 1.0 + rl * 0.9) + CD * max(0.1, 1.0 + rl * 0.8) + A * gaps * max(0.2, 1.0 + rl * 0.5) + Fr;
      col = mix(vec3(0.56, 0.51, 0.46), vec3(0.86, 0.78, 0.64), smoothstep(1.50, 1.60, r));     // C ring grey-brown → B ring cream
      col = mix(col, vec3(0.60, 0.57, 0.53), saturn_band(1.951, 2.025, r, e));                  // Cassini Division greyer
      col = mix(col, vec3(0.70, 0.67, 0.62), smoothstep(2.0, 2.06, r));
      col *= 0.92 + 0.16 * clamp(rl + 0.5, 0.0, 1.0);                                            // opaque ringlets still differ in brightness                          // A ring cooler
      return max(tau, 0.0) * vLook.z / 0.6;
    }

    vec4 planet_saturn(vec2 p, float d, vec3 n0, float cover0) {
      mat3 V = mat3(viewMatrix);
      // spin axis in world space: 26.7° from the galaxy's up, leaning towards the sun, so the north and the top face of
      // the rings are lit (the sun lies in the galaxy plane, so without the lean the rings would be lit edge-on)
      // light: from the sun's side, but never more than 55° away from the camera – the view (usually from above, often
      // with the sun behind the planet) then always shows the day side with a crescent of night, like the best photos
      vec3 L = vL;
      if (L.z < 0.574) { vec3 t = L - vec3(0.0, 0.0, L.z); t = dot(t, t) > 1e-6 ? normalize(t) : vec3(0.0, 1.0, 0.0); L = vec3(0.0, 0.0, 0.574) + t * 0.819; }
      vec3 Lw = L * V, hz = vec3(Lw.x, 0.0, Lw.z);
      hz = dot(hz, hz) > 1e-6 ? normalize(hz) : vec3(1.0, 0.0, 0.0);
      vec3 AXW = vec3(0.0, 0.8934, 0.0) + hz * 0.4493, BW = vec3(-hz.z, 0.0, hz.x), CW = cross(AXW, BW);
      vec3 A = normalize(V * AXW), Bv = V * BW, Cv = V * CW;
      // ---- the oblate body: outline as an ellipse on screen, front surface by ray against the spheroid ----
      float axy = length(A.xy);
      vec2 u = axy > 1e-4 ? A.xy / axy : vec2(0.0, 1.0);
      float bmin = sqrt(1.0 - (1.0 - saturn_F * saturn_F) * axy * axy);
      float el = length(vec2(dot(p, u) / bmin, dot(p, vec2(-u.y, u.x))));
      float aa = clamp(1.5 / max(vPx, 0.5), 0.002, 0.9);
      float coverP = 1.0 - smoothstep(1.0 - aa, 1.0 + aa * 0.2, el);
      float k = 1.0 / (saturn_F * saturn_F) - 1.0, s0 = dot(p, A.xy);
      float qa = 1.0 + k * A.z * A.z, qb = 2.0 * k * s0 * A.z, qc = dot(p, p) + k * s0 * s0 - 1.0;
      float zP = (-qb + sqrt(max(qb * qb - 4.0 * qa * qc, 0.0))) / (2.0 * qa);
      vec3 q = vec3(p, zP);
      vec3 nrm = normalize(q + k * dot(q, A) * A);

      // ---- rings: where the view ray crosses the ring plane ----
      float fwr = 0.0, aR = 0.0, zR = -1e4; vec3 ringC = vec3(0.0);
      if (abs(A.z) > 1e-3 && vLook.z > 0.001) {
        zR = -s0 / A.z;
        vec3 R = vec3(p, zR);
        float r = length(R);
        fwr = max(fwidth(r), 1e-4);
        if (r > 1.08 && r < 2.36) {
          vec3 rc; float tau = saturn_tau(r, fwr, rc);
          float mu = max(abs(A.z), 0.02), mu0 = max(abs(dot(L, A)), 0.02);
          aR = 1.0 - exp(-tau / mu);
          // single scattering in a slab: lit face reflects, the face away from the sun glows by transmitted light
          float I;
          if (sign(dot(L, A)) == sign(A.z)) I = mu0 / (mu0 + mu) * (1.0 - exp(-tau * (1.0 / mu + 1.0 / mu0)));
          else I = abs(mu0 - mu) < 0.01 ? tau / mu * exp(-tau / mu) : mu0 / (mu0 - mu) * (exp(-tau / mu0) - exp(-tau / mu));
          // the planet's shadow on the rings (the sun on the far side of the planet)
          float along = dot(R, L), miss = sqrt(max(dot(R, R) - along * along, 0.0));
          float shadow = along < 0.0 ? smoothstep(0.9, 0.97, miss) : 1.0;
          ringC = rc * I * 1.8 * shadow + rc * aR * 0.012;           // a little light from the planet on every ring
        }
      }

      // ---- clouds ----
      vec3 surf = vec3(0.0);
      if (coverP > 0.0) {
        float sl = clamp(dot(nrm, A), -1.0, 1.0), lat = degrees(asin(sl)), cl = sqrt(1.0 - sl * sl);
        float lon = atan(dot(nrm, Cv), dot(nrm, Bv)) - uTime * 0.015 - vSeed * 30.0;
        vec3 sp = vec3(cl * cos(lon), sl, cl * sin(lon));
        float pxDeg = 57.3 / max(vPx, 1.0);                          // degrees of latitude per pixel (centre)
        float oct = planetOctaves(6.0);
        // band edges wander a little (turbulence), more where belts meet zones
        float wob = (pfbm(vec3(sp.x * 4.0, sp.y * 14.0, sp.z * 4.0) + vSeed * 7.0, oct) - 0.5) * 3.0;
        float la = lat + wob, ab = abs(la), south = step(la, 0.0);
        float c1 = mix(1.0, 1.03, south);
        float belt = 0.9 * saturn_g(ab, 21.0 * c1, 4.5) + 0.45 * saturn_g(ab, 29.5 * c1, 2.2) + 0.55 * saturn_g(ab, 36.0 * c1, 2.5)
                   + 0.4 * saturn_g(ab, 43.5 * c1, 2.0) + 0.5 * saturn_g(ab, 50.5 * c1, 2.3) + 0.35 * saturn_g(ab, 57.0 * c1, 2.0)
                   + 0.45 * saturn_g(ab, 63.5 * c1, 2.4) + 0.3 * saturn_g(ab, 70.0 * c1, 1.8) + 0.22 * saturn_g(ab, 3.0, 2.0);
        // finer bands that only appear when they are wider than a pixel
        float fine = (saturn_n1(la * 1.7 + vSeed * 50.0) - 0.5) * smoothstep(0.5, 1.0, 1.0 / (pxDeg * 1.7 * 2.0))
                   + (saturn_n1(la * 4.3 + 17.0) - 0.5) * 0.7 * smoothstep(0.5, 1.0, 1.0 / (pxDeg * 4.3 * 2.0))
                   + (saturn_n1(la * 11.0 + 41.0) - 0.5) * 0.5 * smoothstep(0.5, 1.0, 1.0 / (pxDeg * 11.0 * 2.0));
        float contrast = vLook.y * 2.0 * mix(1.0, 0.7, south);       // the south is hazier
        vec3 alb = mix(vPal1, vPal2, clamp(belt * contrast * 0.75 + fine * 0.22 * contrast + 0.04, 0.0, 1.0));
        alb = mix(alb, vPal1 * vec3(1.05, 1.03, 0.96), saturn_g(lat, 0.0, 9.0) * 0.45);   // bright, yellowish equatorial zone
        // zonal streaks along the flow
        float st = pfbm(vec3(sp.x * 5.0, sp.y * 45.0, sp.z * 5.0) + vSeed * 3.0, planetOctaves(22.0));
        alb *= 0.93 + 0.14 * st;
        // north pole: hexagon with blue-grey inside, a dark jet at its edge, and the polar vortex
        if (lat > 60.0) {
          float co = 90.0 - lat, ph = lon * 1.0 + 0.3;
          float hx = co * cos(mod(ph, 1.0472) - 0.5236) / (13.5 * 0.8660);
          float inside = 1.0 - smoothstep(0.85, 1.12, hx);
          alb = mix(alb, alb * vec3(0.86, 0.92, 0.98), inside * 0.4);   // hexagon: only a cooler tint, bands go on inside
          alb *= 1.0 - 0.10 * saturn_g(hx, 1.0, 0.07);
          alb *= 1.0 - 0.18 * saturn_g(co, 0.0, 1.3) + 0.08 * saturn_g(co, 2.6, 0.9);
        }
        alb = mix(alb, vec3(0.62, 0.64, 0.66), smoothstep(-66.0, -82.0, lat) * 0.4);     // south polar haze
        // white storm spots in the storm alley near 40° N
        float cw = 6.2832 / 14.0, ci = floor(lon / cw), h = hash11(ci * 7.3 + vSeed * 91.0), h2 = hash11(ci * 3.1 + 5.0);
        float sx = (fract(lon / cw) - 0.5 - (h - 0.5) * 0.5) * cw * cl * 57.3, sy = lat - (39.0 + (h2 - 0.5) * 4.0);
        float spot = exp(-dot(vec2(sx / 2.6, sy / 1.2), vec2(sx / 2.6, sy / 1.2))) * step(1.0 - vLook.w, h);
        alb = mix(alb, vec3(0.97, 0.94, 0.86), spot * 0.8);
        // light: soft terminator, limb darkening, haze at the limb, the rings' shadow on the clouds
        float mu = max(nrm.z, 0.0);
        float wl = clamp((dot(nrm, L) + 0.08) / 1.08, 0.0, 1.0);
        surf = alb * (0.035 + wl * wl * (3.0 - 2.0 * wl) * 1.05);     // planetShade with the light above
        surf *= mix(0.68, 1.0, pow(mu, 0.35));
        float dl = dot(nrm, L), lA = dot(L, A);
        if (abs(lA) > 1e-3 && vLook.z > 0.001) {
          float t = -dot(q, A) / lA;
          if (t > 0.0) { vec3 rc; float rr = length(q + t * L); float ts = saturn_tau(rr, 0.004, rc); surf *= mix(1.0, exp(-ts / max(abs(lA), 0.03)), smoothstep(-0.05, 0.1, dl)); }
        }
        surf += vec3(0.88, 0.88, 0.84) * pow(1.0 - mu, 5.0) * 0.1 * smoothstep(-0.1, 0.3, dl);
        surf += vPal1 * 0.018 * (1.0 - smoothstep(-0.2, 0.1, dl));                       // ringshine on the night side
      }

      // ---- put together: rings behind the planet are hidden, rings in front cover it ----
      vec3 colP = surf * coverP;
      if (zR > zP && coverP > 0.0) return vec4(ringC + colP * (1.0 - aR), aR + coverP * (1.0 - aR));
      return vec4(colP + ringC * (1.0 - coverP), coverP + aR * (1.0 - coverP));
    }`},Vo=[hl,Al,ul,pl,fl,gl,ml,wl,vl,bl,xl,Bl],yl=`
// body-fixed point on the unit sphere: view space → world space, tilted axis (per bot), turning at speed rad/s
vec3 planetFrame(vec3 n, float speed) {
  vec3 w = n * mat3(viewMatrix);                       // view → world (transpose of the camera rotation)
  float tilt = (vSeed - 0.5) * 0.8, ct = cos(tilt), st = sin(tilt);
  w = vec3(w.x, w.y * ct - w.z * st, w.y * st + w.z * ct);
  float a = uTime * speed + vSeed * 40.0, c = cos(a), s = sin(a);
  return vec3(w.x * c + w.z * s, w.y, w.z * c - w.x * s);
}
// octaves that the screen can still show at base frequency freq (no flicker far away, detail when close)
float planetOctaves(float freq) { return clamp(log2(max(vPx, 1.0) / (2.0 * freq)), 0.0, 9.0); }
// fbm with a fractional number of octaves; missing octaves count with their mean, so brightness stays the same
float pfbm(vec3 q, float oct) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 9; i++) {
    float w = clamp(oct - float(i), 0.0, 1.0);
    if (w <= 0.0) { s += a; break; }
    s += a * mix(0.5, noise3(q), w);
    q = ROT3 * q * 2.02 + vec3(13.1, 7.7, 3.3); a *= 0.5;
  }
  return s;
}
float planetDay(vec3 n, float soft) { return smoothstep(-soft, soft, dot(n, vL)); }
vec3 planetShade(vec3 albedo, vec3 n, float soft) {
  float l = dot(n, vL), wrap = clamp((l + soft) / (1.0 + soft), 0.0, 1.0);
  return albedo * (0.035 + wrap * wrap * (3.0 - 2.0 * wrap) * 1.05);
}
float planetSpec(vec3 n, float power) {
  vec3 h = normalize(vL + vec3(0.0, 0.0, 1.0));
  return pow(max(dot(n, h), 0.0), power) * smoothstep(0.0, 0.1, dot(n, vL));
}
vec4 planetFinish(vec3 col, vec3 air, float thick, vec2 p, float d, vec3 n, float cover) {
  float l = dot(n, vL);
  float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0), lit = smoothstep(-0.3, 0.4, l);
  vec3 c = (col + air * rim * lit * thick * 1.3) * cover;
  float out1 = max(d - 1.0, 0.0), edge = 1.0 - smoothstep(uGlow * 0.5, uGlow, d);
  vec2 dir = p / max(d, 1e-4);
  float side = smoothstep(-0.5, 0.7, dot(dir, vL.xy) + vL.z * 0.35);
  float halo = exp(-out1 / (0.012 + 0.05 * thick)) * thick;
  float far = (1.0 - smoothstep(3.0, 24.0, vPx)) * exp(-out1 * 9.0) * 0.35;   // far planets keep a faint glow
  c += (air * halo * side * 0.9 + mix(vPal1, air, 0.5) * far) * (1.0 - cover) * edge;
  return vec4(c, cover);
}
`,h0=[{type:"saturn",ids:[]},{type:"stadt",ids:[],words:["regierung","verwaltung","government","stadt","city"]},{type:"tech",ids:[],words:["cad","prototyp","produktion","production","engine","technik","maschine","roboter","modell"]},{type:"tech",ids:[],params:{ringe:.9,lichter:.8},colors:["#8a8378","#ffb347"]},{type:"poesie",ids:[],words:["story","stories","gedicht","poesie","poetry","artist","kunstler","roman","schreiben","text","content"]},{type:"venus",ids:[],words:["kunst","art","print","malerei","bild"]},{type:"kristall",ids:[],words:["mind","idee","ideen","netzwerk","ki","ai","research"]},{type:"gasriese",ids:[],words:["management","kapital","finanz","quant"]},{type:"lava",ids:[],words:["live","betrieb","trading","go live"]},{type:"ozean",ids:[],words:["ozean","meer","insel","japan","app"]},{type:"dschungel",ids:[],words:["cafe","restaurant","laden","europa","europe","germany","geschaft","leben","startup","startups"]},{type:"wueste",ids:[],words:["werkstatt","daten","handwerk","code"]},{type:"eis",ids:[],words:["burokratie","archiv","ablage","validierung","ordnung","business"]}],ta=e=>/^#?[0-9a-f]{6}$/i.test(e)?[parseInt(e.replace("#","").slice(0,2),16)/255,parseInt(e.replace("#","").slice(2,4),16)/255,parseInt(e.replace("#","").slice(4,6),16)/255]:null,ma=e=>{const o=(e??"").trim().toLowerCase(),t=wt(o);return o?Vo.find(n=>n.id===o)??Vo.find(n=>wt(n.id)===t||wt(n.name)===t)??Vo.find(n=>wt(n.name).startsWith(t)):void 0},kl=(e,o)=>{const t=" "+wt(e)+" ";return o.some(n=>t.includes(" "+wt(n)+" "))};function El(e){const o=h0.find(n=>n.ids?.includes(e.id));if(o)return o;const t=e.path.slice(1).map(n=>n.title).reverse();for(const n of t){const a=h0.find(s=>s.words&&kl(n,s.words));if(a)return a}return null}function kn(e,o,t){const n=e.params.map(r=>{const i=o?.[r.name];return typeof i=="number"&&i>=0&&i<=1?i:r.default}),a=ta(t?.[0]??"")??ta(e.colors[0]),s=ta(t?.[1]??"")??ta(e.colors[1]);return{type:Vo.indexOf(e),knobs:[n[0]??.5,n[1]??.5,n[2]??.5],colors:[a,s]}}function Ql(e,o=[]){const t=e.kind==="star";if(e.kind!=="planet"&&e.kind!=="moon"&&!t||e.path.some(i=>o.includes(i.id)))return null;const n=e.node.look,a=ma(n?.type);if(n&&a)return kn(a,n.params,n.colors);if(t){const i=h0.find(d=>d.ids?.includes(e.id)),c=ma(i?.type);return i&&c?kn(c,i.params,i.colors):null}if(No)return kn(No.type,No.params,No.colors);const s=El(e),r=ma(s?.type);return s&&r?kn(r,s.params,s.colors):kn(Vo[Math.min(Vo.length-1,Math.floor(e.seed*Vo.length))])}function Ps(){if(typeof location>"u")return null;let e=location.hash;try{e=decodeURIComponent(e)}catch{}const o=/schau=([^&]+)/.exec(e),t=o?ma(o[1]):void 0;if(!t)return null;const n=/[&#]p=([^&]+)/.exec(e)?.[1].split(",").map(Number)??[],a=Object.fromEntries(t.params.map((r,i)=>[r.name,n[i]]).filter(([,r])=>Number.isFinite(r))),s=/[&#]c=([^&]+)/.exec(e)?.[1].split(",").map(r=>"#"+r.replace("#",""));return{type:t,params:a,colors:s,key:e.replace(/[&#]?zu=[^&]*/,"")}}const No=Ps();typeof window<"u"&&window.addEventListener("hashchange",()=>{(Ps()?.key??null)!==(No?.key??null)&&location.reload()});function Cl(e=[]){if(!No)return null;const o=No.type;return{title:l(`Schaukasten: ${o.name} – ${o.description}`,`Show case: ${o.nameEn??o.name} – ${o.descriptionEn??o.description}`),target:t=>t.bodies.filter(n=>n.kind==="planet"&&!n.path.some(a=>e.includes(a.id))).sort((n,a)=>a.radius-n.radius)[0]?.i??-1}}const $0=No?[No.type]:Vo,Ml=yl+$0.map(e=>e.glsl).join(`
`)+`
    vec4 planetSurface(vec2 p, float d, vec3 n, float cover) {
      ${$0.map(e=>`if (abs(vLook.x - ${Vo.indexOf(e)}.0) < 0.5) return planet_${e.id}(p, d, n, cover);`).join(`
      `)}
      return vec4(-1.0);
    }`,Dl=["#ffb45e","#ffd75e","#ff8fa3","#8fb8ff","#9be37a","#5ee6c8","#ffe9a8","#c9a2ff","#7fd4ff","#ff9d6e","#c3c9d6"],A0={id:"weltall",name:l("Weltall","Space"),aliases:no()==="en"?["Weltall","Weltraum","All","Space","Universe","Cosmos","Stars"]:["Weltraum","All","Space","Kosmos","Sterne"],kinds:{sun:l("Schwarzes Loch","Black hole"),star:l("Stern","Star"),planet:"Planet",moon:l("Mond","Moon"),dust:l("Staub","Dust"),person:l("Lichtpunkt","Point of light"),station:"Station"},palette:{bg:["#03040b","#4a2390","#11688f"],sun:"#ffd27a",regions:["#ff9a4d","#6ec3ff","#c58bff","#7dffb0","#ff6fa8","#ffe36e","#5ee6e0","#b0b8ff"],life:["#ffb3d1","#b6ffa1","#ffe0a3"],sectors:Dl,dust:"#8d8f99",station:"#cfd8e6",blocker:"#ff3b30",active:"#3dff7a",select:"#ffffff"},motion:e=>Xr(e,X0),credit:l("Milchstraße: NASA/JPL-Caltech (künstlerische Darstellung)","Milky Way: NASA/JPL-Caltech (artist's concept)"),look:e=>Ql(e,A0.backdrops?.map(o=>o.node)),shows:()=>Cl(A0.backdrops?.map(e=>e.node)),backdrops:X0,far:cl,background:`
    float starLayer(vec3 rd, float scale, float density) {
      float b = hash31(floor(ROT3 * rd * scale + scale * 0.37) + 3.0);
      return specks(rd, scale, density) * (0.3 + b * b * 1.5) * (0.75 + 0.25 * sin(uTime * (1.0 + b * 3.0) + b * 40.0));
    }
    vec3 galaxyAir(vec3 rd) {
      // Intersect a thick, colored disk in galaxy space. Broad, blurred color only; no duplicate sharp photograph.
      float h=max(1.0,uArtHalf), a=uArtAngle, cs=cos(a), sn=sin(a);
      vec3 ro=uCam/h; ro.xz=mat2(cs,-sn,sn,cs)*ro.xz;
      vec3 ray=rd;ray.xz=mat2(cs,-sn,sn,cs)*ray.xz;
      float t0=0.0,t1=2.2;
      if(abs(ray.y)>0.0001){float lo=(-0.11-ro.y)/ray.y,hi=(0.11-ro.y)/ray.y;t0=max(0.0,min(lo,hi));t1=min(2.2,max(lo,hi));}
      else if(abs(ro.y)>0.11)return vec3(0.0);
      if(t1<=t0)return vec3(0.0);
      vec3 light=vec3(0.0);
      for(int i=0;i<4;i++){
        vec3 p=ro+ray*mix(t0,t1,(float(i)+0.5)/4.0);
        vec2 st=vec2(p.x*0.5+uArtCentre.x,1.0-(p.z*0.5+uArtCentre.y));
        if(length(p.xz)<0.98 && min(min(st.x,st.y),min(1.0-st.x,1.0-st.y))>0.0){
          vec3 c=max(textureLod(uArtMap,st,5.0).rgb-0.075,vec3(0.0));
          float gold=1.0-smoothstep(0.07,0.32,length(p.xz));
          c=mix(c*vec3(0.66,0.57,0.90),c.r*vec3(1.0,0.51,0.15),gold*0.70);
          light+=c*max(0.0,1.0-abs(p.y)/0.11);
        }
      }
      return light*min(0.12,(t1-t0)*0.20);
    }
    vec3 worldBackground(vec3 rd, vec2 uv, float warp) {
      vec3 col = uBgA;
      float n = fbm3(rd * 1.7 + vec3(0.0, uTime * 0.004, 0.0)), n2 = fbm3(rd * 3.1 + 11.0);
      float band = exp(-pow(dot(rd, normalize(vec3(0.25, 1.0, 0.15))) * 2.6, 2.0));
      // the galaxy itself lies in the scene (galaxy.ts), so the sky around it stays dark: only a hint of far glow
      col += uBgB * pow(n, 2.6) * 0.35 * (0.5 + 0.3 * band);
      col += uBgC * pow(n2, 3.0) * 0.25 * (0.4 + 0.3 * band);
      float st = starLayer(rd, 70.0, 0.22) + starLayer(rd, 140.0, 0.2) * 0.7 + starLayer(rd, 260.0, 0.25) * 0.45 ;
      vec3 tint = mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.88, 0.72), hash31(floor(rd * 70.0)));
      col += st * tint * (1.0 - warp * mix(0.75, 0.25, uStarStyle));
      if (warp > 0.001) {
        float a = atan(uv.y, uv.x) / 6.28318 + 0.5, r = length(uv), N = 240.0;
        float ai = floor(a * N), h = hash11(ai + 3.0), h2 = hash11(ai * 1.7 + 9.0);
        float ang = abs(fract(a * N) - 0.5) * 2.0;
        float seg = fract(log(r + 0.02) * (0.8 + h2) - uTime * (1.4 + h * 1.6) + h * 9.0);
        float len = mix(0.04, 0.6, warp);
        float streak = smoothstep(0.0, 0.02, seg) * (1.0 - smoothstep(0.0, len, seg)) * (1.0 - smoothstep(0.2, 1.0, ang)) * step(0.45, h2 + warp * 0.3);
        col += streak * warp * smoothstep(0.03, 0.4, r) * mix(vec3(0.6, 0.75, 1.0), vec3(1.0), h) * mix(1.7, 0.28, uStarStyle);
        col += uBgC * warp * 0.3 * exp(-r * 2.5);
      }
      if(uArtGrade>0.5&&uArtGas>0.001)col+=galaxyAir(rd)*uArtGas;
      return col;
    }`,body:Ml+$r+`
    vec3 spin(vec3 n, float a) { float c = cos(a), s = sin(a); return vec3(n.x * c + n.z * s, n.y, n.z * c - n.x * s); }
    vec4 photographicStar(vec2 p, float d) {
      float t = 0.90 + 0.10 * sin(uTime * (1.3 + vSeed * 2.0) + vSeed * 93.0);
      vec3 tint = mix(vColor, vec3(1.0), 0.38);
      float core = exp(-d*d*3.3), halo = exp(-d*d*0.7)*0.10;
      vec2 ap = abs(p);
      float spokes = (exp(-ap.x*12.0-ap.y*0.9)+exp(-ap.y*12.0-ap.x*0.9))*0.56;
      float edge = 1.0 - smoothstep(uGlow*0.68,uGlow,d);
      float glow = (core+halo+spokes)*edge;
      if (vStarTrail > 0.001) {
        vec2 q = p / uGlow;
        float head = vStarTrail;
        float f = smoothstep(-1.0,-0.75,q.x)*(1.0-smoothstep(head,1.0,q.x));
        float streak = exp(-q.y*q.y*48.0)*f*mix(0.12,1.0,smoothstep(-1.0,head,q.x));
        float h = exp(-pow((q.x-head)/max(1.0-vStarTrail,0.06),2.0)*42.0-q.y*q.y*42.0);
        glow = mix(glow,max(h,streak),smoothstep(0.0,0.45,vStarTrail));
        core = 0.0;
      }
      return vec4(tint * glow * t, core * 0.85);
    }
    vec4 worldBody(vec2 p, float d, vec3 n, float cover) {
      if(vKind < 0.5 && vLook.x < -1.5) {
        float nearView=smoothstep(4.0,12.0,vLook.z);
        // From far away only a tiny, restrained nucleus is visible.
        float core=1.0-smoothstep(0.48,1.15,d);
        vec4 compact=vec4(vec3(0.78,0.66,0.48)*core*0.52,core*0.82);
        if(nearView<=0.001)return compact;
        vec4 fullHole=blackHole(p,d);
        return mix(compact,fullHole,nearView);
      }
      float out1 = max(d - 1.0, 0.0), edge = 1.0 - smoothstep(uGlow * 0.6, uGlow, d);
      vec3 col; float a = cover;
      if (vKind > 0.5 && vKind < 3.5 && vLook.x > -0.5) { vec4 pl = planetSurface(p, d, n, cover); if (pl.a > -0.5) return pl; }   // body with a planet type (planets/)
      if (uStarStyle > 0.5 && ((vKind > 4.5 && vKind < 5.5) || (vKind < 1.5 && vLook.x < -0.5 && vPx < 14.0))) return photographicStar(p,d);
      if (vKind < 1.5) {                                   // centre and main branches: burning stars
        float t = uTime * 0.12;
        float g = fbm3(n * 3.0 + vec3(vSeed * 30.0, t, -t));
        vec3 hot = mix(vColor, vec3(1.0, 0.97, 0.9), 0.55);
        col = (mix(vColor * 0.75, hot, g) * (0.55 + 0.75 * pow(max(n.z, 0.0), 0.45)) + hot * pow(g, 4.0) * 0.6) * cover;
        float rays = 0.8 + 0.2 * noise2(normalize(p + 1e-4) * 3.0 + vec2(vSeed * 9.0, uTime * 0.25));
        col += vColor * (exp(-out1 * 3.2) * 0.75 + exp(-out1 * 1.1) * 0.22) * rays * (1.0 - cover) * edge;
      } else if (vKind > 4.5 && vKind < 5.5) {             // contacts: small lights
        col = mix(vColor, vec3(1.0), 0.4) * (0.55 + 0.45 * n.z) * cover;
        col += vColor * exp(-out1 * 3.6) * 0.5 * (1.0 - cover) * edge;
      } else {                                             // bots, folders, network: lit by the centre
        vec3 q = spin(n, uTime * 0.08 + vSeed * 6.0);
        float lit = 0.07 + 0.93 * pow(max(dot(n, vL), 0.0), 0.8);
        if (vKind > 3.5 && vKind < 4.5) {                  // folder: irregular rock
          float rr = 1.0 - 0.25 * noise2(normalize(p + 1e-4) * 1.6 + vSeed * 40.0);
          a = cover * (1.0 - smoothstep(rr - 0.12, rr, d));
          col = mix(vec3(0.62, 0.6, 0.58), vColor, 0.45) * (0.6 + 0.7 * noise3(q * 4.0 + vSeed * 9.0)) * (0.12 + 0.88 * lit) * a;
        } else {
          float bands = fbm3(vec3(q.x * 1.5, (q.y + 0.2 * fbm3(q * 2.0 + vSeed * 17.0)) * (vKind > 5.5 ? 2.0 : 5.0), q.z * 1.5) + vSeed * 23.0);
          vec3 surf = mix(vColor * 0.5, vColor * 1.15 + 0.08, bands);
          if (vKind > 2.5 && vKind < 3.5) surf = mix(surf, vec3(dot(surf, vec3(0.33))), 0.45);
          col = (surf * lit + vColor * pow(1.0 - n.z, 3.0) * lit * 0.7) * cover;
          float side = 0.5 + 0.5 * dot(normalize(p + 1e-4), normalize(vL.xy + 1e-4));
          col += vColor * exp(-out1 * 9.0) * 0.4 * side * (1.0 - cover) * edge;
          if (vKind > 5.5) {                               // network station: a ring around it
            float e = length(p * vec2(1.0 / 2.2, 1.0 / 0.55));
            float ringL = (1.0 - smoothstep(0.0, 0.07, abs(e - 1.0))) * (p.y < 0.0 || d > 1.0 ? 1.0 : 0.0);
            col += vColor * ringL * 0.8; a = max(a, ringL * 0.6);
          }
        }
      }
      return vec4(col, a);
    }`,haze:`
    vec4 worldHaze(vec2 p, float d) {
      if (d >= 1.0) return vec4(0.0); // Outside the cloud the old formula was exactly zero.
      float m = pow(max(0.0, 1.0 - d), 1.5);
      float n = fbm2(p * 2.5 + vSeed * 50.0 + uTime * 0.01), n2 = fbm2(p * 5.0 - vSeed * 20.0);
      vec3 col = vColor * m * (pow(n, 1.6) * 1.2 + 0.06) + mix(vColor, vec3(1.0), 0.6) * m * pow(n2, 3.0) * 0.35;
      return vec4(col * 0.42, 0.0);
    }`,orbit:{color:"#9fb4ff",alpha:.3,dash:0,width:1.1},labels:{font:'"Avenir Next", "Helvetica Neue", system-ui, sans-serif',color:"#e9eeff",shadow:"0 0 6px #000, 0 0 2px #000",transform:"uppercase",spacing:"0.12em"},ui:{accent:"#9fc0ff",panel:"rgba(8, 10, 24, 0.72)",text:"#e9eeff",page:"#03040b"}},mo=[A0],Il=["openai","elevenlabs","system"],_0=["niedrig","normal","hoch"];function En(e){try{return localStorage.getItem(e)}catch{return null}}function oa(e,o){try{localStorage.setItem(e,o)}catch{}}function Fl(e,o,t){const n=document.createElement("section");n.className="tsettings",n.id="talk-settings",e.setAttribute("aria-controls",n.id),o.append(n);function a(S,I){const k=document.createElement("label");k.append(S,I),n.append(k)}const s=document.createElement("input");s.type="checkbox",s.checked=En("mind-universe-speak")!=="0",s.onchange=()=>{oa("mind-universe-speak",s.checked?"1":"0"),s.checked||t()},a(l("Sprachausgabe","Voice output"),s);const r=document.createElement("select");r.add(new Option("ChatGPT (OpenAI)","openai")),r.add(new Option("ElevenLabs","elevenlabs")),r.add(new Option("Mac (Anna)","system"));const i=En("mind-universe-tts-provider");r.value=Il.includes(i)?i:"openai",a(l("Anbieter","Provider"),r);const c=document.createElement("select");a(l("Stimme","Voice"),c);const d=document.createElement("select"),h=no()==="de"?{niedrig:"Niedrig",normal:"Normal",hoch:"Hoch"}:{niedrig:"Low",normal:"Normal",hoch:"High"};for(const S of _0)d.add(new Option(h[S],S));a(l("Empfindlichkeit beim Reinreden","Sensitivity to interruptions"),d);const w=document.createElement("div");w.setAttribute("role","status"),n.append(w);let x=null,g=0,u;const p=()=>r.value,y=()=>"mind-interruption-"+(x??"mind"),T=()=>"mind-universe-voice-"+p()+"-"+(x??"mind");function D(){++g,n.hidden=!0,e.setAttribute("aria-expanded","false")}function M(){const S=p(),I=S==="elevenlabs"?u?.elevenVoices??[]:S==="openai"?(u?.openaiVoices??[]).map(U=>[U,U]):[],k=(S==="elevenlabs"&&x?u?.botVoices?.[x]:void 0)??(u?.provider===S?u.voice:"");c.replaceChildren(new Option(S==="system"?"Anna":k?l("Vorgabe · ","Preset · ")+(I.find(([U])=>U===k)?.[1]??l("hinterlegte Stimme","stored voice")):l("Standardstimme","Default voice"),""));for(const[U,Y]of I)c.add(new Option(Y,U));c.value=En(T())??"",c.selectedIndex<0&&(c.value=""),c.disabled=!I.length,w.textContent=""}return e.onclick=async()=>{if(!n.hidden){D();return}n.hidden=!1,e.setAttribute("aria-expanded","true"),M();const S=++g;u||(w.textContent=l("Stimmen werden geladen …","Loading voices …"));try{const I=await fetch("/api/tts/settings");if(!I.ok)throw new Error;const k=await I.json();S===g&&(u=k,M())}catch{S===g&&(w.textContent=l("Stimmenliste konnte nicht geladen werden.","Could not load the list of voices."))}},r.onchange=()=>{oa("mind-universe-tts-provider",r.value),M()},c.onchange=()=>{oa(T(),c.value)},d.onchange=()=>{oa(y(),d.value)},D(),{close:D,addField(S,I){a(S,I),n.append(w)},openChannel(S){x=S;const I=En(y());d.value=_0.includes(I)?I:"normal"},sensitivity:()=>d.value,enabled:()=>s.checked,output:()=>({provider:p(),voice:En(T())||void 0})}}const Sl="data:text/javascript;base64,Ly8gQmF0Y2ggbW9ubyBzYW1wbGVzIHNvIHZvaWNlIGFjdGl2aXR5IGNhbiBrZWVwIHRoZSBvbnNldCBvZiBhIG5ldyB1dHRlcmFuY2UuCmNsYXNzIFZvaWNlSW5wdXQgZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3IgewogIGJ1ZmZlciA9IG5ldyBGbG9hdDMyQXJyYXkoMTAyNCk7CiAgdXNlZCA9IDA7CiAgcHJvY2VzcyhpbnB1dHMpIHsKICAgIGZvciAoY29uc3Qgc2FtcGxlIG9mIGlucHV0c1swXT8uWzBdID8/IFtdKSB7CiAgICAgIHRoaXMuYnVmZmVyW3RoaXMudXNlZCsrXSA9IHNhbXBsZTsKICAgICAgaWYgKHRoaXMudXNlZCA9PT0gdGhpcy5idWZmZXIubGVuZ3RoKSB7CiAgICAgICAgdGhpcy5wb3J0LnBvc3RNZXNzYWdlKHRoaXMuYnVmZmVyLCBbdGhpcy5idWZmZXIuYnVmZmVyXSk7CiAgICAgICAgdGhpcy5idWZmZXIgPSBuZXcgRmxvYXQzMkFycmF5KDEwMjQpOwogICAgICAgIHRoaXMudXNlZCA9IDA7CiAgICAgIH0KICAgIH0KICAgIHJldHVybiB0cnVlOwogIH0KfQpyZWdpc3RlclByb2Nlc3NvcignbWluZC1pbnB1dCcsIFZvaWNlSW5wdXQpOwo=";function Ul(e,o){const t=e.reduce((i,c)=>i+c.length,0),n=new ArrayBuffer(44+t*2),a=new DataView(n),s=(i,c)=>[...c].forEach((d,h)=>a.setUint8(i+h,d.charCodeAt(0)));s(0,"RIFF"),a.setUint32(4,n.byteLength-8,!0),s(8,"WAVE"),s(12,"fmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,1,!0),a.setUint32(24,o,!0),a.setUint32(28,o*2,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),s(36,"data"),a.setUint32(40,t*2,!0);let r=44;for(const i of e)for(const c of i)a.setInt16(r,Math.round(Math.max(-1,Math.min(1,c))*32767),!0),r+=2;return new Blob([n],{type:"audio/wav"})}async function Hs(e,o){const t=new AudioContext,n=xi();let a;const s=()=>{n(!1),a?.getTracks().forEach(r=>r.stop()),t.state!=="closed"&&t.close()};e.addEventListener("abort",s,{once:!0});try{let r=function(){n(!1),h=[],w=[],x=g=u=0};await t.resume(),a=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}}),e.throwIfAborted(),await t.audioWorklet.addModule(Sl),e.throwIfAborted();const i=new AudioWorkletNode(t,"mind-input",{numberOfOutputs:1,outputChannelCount:[1]}),c=t.createGain();c.gain.value=0,i.connect(c).connect(t.destination),t.createMediaStreamSource(a).connect(i);let d=.002,h=[],w=[],x=0,g=0,u=0;return i.port.onmessage=({data:p})=>{const y=o.mode(),T=o.preferences?.()??{pause:1.3};if(e.aborted||y==="muted"){r();return}let D=0;for(const Y of p)D+=Y*Y;const M=Math.sqrt(D/p.length),S=p.length/t.sampleRate;o.level(Math.min(1,M*7));const I=o.sensitivity(),k=y==="barge"?{niedrig:.018,normal:.007,hoch:.0035}[I]:.009,U=Math.max(k,d*(I==="hoch"?2:3));if(!w.length&&M<U&&(d+=(M-d)*.025),w.length)w.push(p);else{if(h.push(p),h.length>Math.ceil(.4/S)&&h.shift(),x=M>U?x+S:Math.max(0,x-S*.55),n(x>=.02),x<(y==="barge"&&I==="niedrig"?.13:.055))return;n(!0),y==="barge"&&o.interrupt(),w=h,h=[],n(!0)}if(u+=S,g=M>Math.max(.0035,d*2)?0:g+S,g>=T.pause||u>=90){const Y=Ul(w,t.sampleRate);r(),o.utterance(Y)}},r}catch(r){throw e.removeEventListener("abort",s),s(),r}}const es="mind-claude-chat-clean-v1",it=(e,o="",t)=>{const n=document.createElement(e);return o&&(n.className=o),t!==void 0&&(n.textContent=t),n},gn=e=>({method:"POST",body:JSON.stringify(e)});function Rl(e){const o=document.getElementById("talk"),t=document.getElementById("talkbtns"),n=it("div","thead"),a=it("div","ttitle"),s=it("div","tsub"),r=it("button","tclose","×"),i=it("div","tphase");i.setAttribute("role","status");const c=it("div","tlog"),d=it("div","trow"),h=it("textarea"),w=it("button","tmic"),x=it("button","tsend","↑");for(const G of[r,w,x])G.type="button";w.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-3 0h6"/></svg>',h.rows=1,h.spellcheck=!1,r.title=l("Schließen","Close"),w.title=l("Sprechen","Speak"),x.title=l("Senden (Enter)","Send (Enter)");const g=it("button","tvoice tspeaker");g.type="button",g.setAttribute("aria-label",l("Sprachausgabe","Voice output")),g.title=l("Sprachausgabe","Voice output"),g.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zM15 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"/></svg>';const u=it("div","tnames");u.append(a,s);const p=it("div","tvoice-menu");p.append(g),n.append(u,p,r),d.append(h,x,w),o.append(n);const y=Fl(g,p,()=>{Ye(),Ne()});o.append(c,i,d);const T=it("button","tb mind adaptive-action"),D=it("button","tb body adaptive-action");for(const G of[T,D]){G.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8 9 9 0 0 1-3.5-.7L4 20l1.2-4.1A8 8 0 1 1 20 11.5Z"/><path d="M8 11.5h8M10 14.5h4"/></svg>';const ce=it("span","adaptive-tooltip");ce.setAttribute("aria-hidden","true"),G.append(ce)}const M=(G,ce)=>{G.setAttribute("aria-label",ce),G.querySelector(".adaptive-tooltip").textContent=ce};M(T,l("Mit Mind sprechen","Talk to Mind")),T.type=D.type="button",D.hidden=!0,t.append(T);let S=null,I=null,k=null,U=[];try{U=JSON.parse(localStorage.getItem(es)??"[]")}catch{U=[]}const Y=new Map,f=[];let b=null,B,R=null,H=!1,O=!1,ee=0;const ge={pause:1.3,speed:1,length:"kurz",style:l("natürlich","natural"),effort:"medium"};let E={...ge};try{E={...ge,...JSON.parse(localStorage.getItem("mind-voice-pref")||"{}")}}catch{}for(const[G,ce,le]of[["length",l("Antwortlänge","Answer length"),["Gespräch","kurz","normal","ausführlich"]],["effort",l("Denken","Thinking"),["low","medium","high"]]]){const Ae=it("select"),Ie=no()==="de"?{}:{Gespräch:"Conversation",kurz:"short",ausführlich:"detailed"};for(const Se of le)Ae.add(new Option(Ie[Se]??Se,Se));Ae.value=E[G],Ae.onchange=()=>{E[G]=Ae.value,Q()},y.addField(ce,Ae)}for(const[G,ce,le,Ae,Ie]of[["pause",l("Sprechpause (Sek.)","Speech pause (sec.)"),.5,4,.1],["speed",l("Sprechtempo","Speech rate"),.75,1.5,.05]]){const Se=it("input");Se.type="number",Se.min=String(le),Se.max=String(Ae),Se.step=String(Ie),Se.value=String(E[G]),Se.onchange=()=>{Number.isFinite(Se.valueAsNumber)&&(E[G]=Math.max(le,Math.min(Ae,Se.valueAsNumber))),Se.value=String(E[G]),Q()},y.addField(ce,Se)}const v=it("input");v.maxLength=160,v.value=E.style,v.onchange=()=>{E.style=v.value,Q()},y.addField(l("Gesprächsstil","Conversation style"),v);function Q(){try{localStorage.setItem("mind-voice-pref",JSON.stringify(E))}catch{}}let F=null,N=!1,J="",L=null,$=null;const he=fetch("/api/claude/settings").then(G=>G.json()).catch(()=>null);let ye=new AbortController;const se=matchMedia("(prefers-reduced-motion: reduce)");let xe=0,Z=[],ve=!1,ae=null;const ke=(G,ce)=>{if(G=G.replace(/[*_#`>]+/g,"").trim(),!y.enabled()||!G)return;const le=ye.signal;Z.push(fetch("/api/tts",{...gn({text:G,fast:!0,nodeId:ce,...y.output()}),signal:le}).then(async Ae=>{if(Ae.status===200)return Ae.blob();if(!Ae.ok)throw new Error((await Ae.json()).error||Ae.statusText);return null}).catch(Ae=>(le.aborted||Bt(l("Sprachausgabe: ","Voice output: ")+Ae.message),null))),ve||Qe()};async function Qe(){ve=!0;const G=xe;for(Ne();Z.length&&G===xe;){const ce=await Z.shift();if(G!==xe||!ce)continue;const le=new Audio(URL.createObjectURL(ce));ae=le,le.playbackRate=E.speed,await new Promise(Ae=>{const Ie=le;Ie.onended=Ie.onerror=Ie.onpause=()=>Ae(),Ie.play().catch(()=>Ae())}),URL.revokeObjectURL(le.src),ae===le&&(ae=null)}G===xe&&(ve=!1,Ne())}const Ye=()=>{xe++,ye.abort(),ye=new AbortController,Z=[];const G=ae;ae=null,G?.pause(),ve=!1},et=(G,ce,le)=>{for(;;){const Ae=G.match(/^([\s\S]*?[.!?…:;])(\s+)/)??G.match(/^([\s\S]*?)\n+/);if(!Ae)break;ke(Ae[1],le),G=G.slice(Ae[0].length)}return ce&&G.trim()&&(ke(G,le),G=""),G},nt=G=>{let ce=Y.get(G.id);if(!ce){const le=G.botId?e.thread(G.botId,G.botId===G.id?null:G.id):{threadId:null,msgs:[]};ce={threadId:le.threadId,lines:le.msgs.map(Ae=>({who:Ae.role==="user"?"me":"them",text:Ae.content}))},Y.set(G.id,ce)}return ce};function Ne(){o.hidden=!S,o.dataset.channel=S??"",document.body.classList.toggle("talking",!!S),T.classList.toggle("on",S==="mind"),D.classList.toggle("on",S==="body"),D.hidden=!I?.botId,I?.id===Wo&&(I={...I,title:I.botTitle}),I&&M(D,l(`Mit ${I.title} direkt reden`,`Talk directly to ${I.title}`));const G=ve?"speaking":N||O?"thinking":B&&H?"listening":"idle";if(d.dataset.mode=H?"voice":"text",d.dataset.phase=G,w.setAttribute("aria-pressed",String(H)),w.setAttribute("aria-label",H?l("Zur Texteingabe wechseln","Switch to typing"):l("Zur Spracheingabe wechseln","Switch to speaking")),w.title=w.getAttribute("aria-label"),h.inert=x.inert=H,o.dataset.mic=B&&H?"on":"off",i.textContent={speaking:l("Spricht","Speaking"),thinking:J||l("Denkt nach","Thinking"),listening:l("Hört zu","Listening"),idle:H?l("Mikrofon startet …","Microphone starting …"):""}[G],x.textContent=N||ve?"■":"↑",x.title=N||ve?l("Stopp","Stop"):l("Senden (Enter)","Send (Enter)"),!S)return;const ce=k;a.textContent=S==="mind"?"Mind":ce?.title??"",s.textContent=S==="mind"?l("weiß über alles Bescheid","knows about everything"):ce?.botId?ce.botId===ce.id?l("antwortet persönlich","answers in person"):l(`es antwortet ${ce.botTitle}`,`${ce.botTitle} answers`):l("kein Bot zuständig","no bot in charge"),h.placeholder=S==="mind"?l("Mind etwas fragen oder auftragen …","Ask Mind something or give it a task …"):l(`${ce?.title??""} etwas sagen …`,`Say something to ${ce?.title??""} …`);const le=S==="mind"?[...U.slice(-14).map(Ie=>({who:Ie.role==="user"?"me":"them",text:Ie.content})),...f.slice(-3)]:ce?nt(ce).lines.slice(-14):[],Ae=le.map(Ie=>it("div","tm "+Ie.who,Ie.text));le.length||Ae.push(it("div","tm info",S==="mind"?l("Frag Mind nach allem, was hier zu sehen ist – es kann dich auch hinfliegen.","Ask Mind about anything you see here – it can also fly you there."):l("Noch kein Gespräch. Schreib oder sprich.","No conversation yet. Type or speak."))),c.replaceChildren(...Ae),c.scrollTop=c.scrollHeight}const io=G=>{if(!(G==="body"&&!I)){if(S===G&&(G==="mind"||k?.id===I?.id)){St();return}y.close(),jt(),S=G,G==="body"&&(k=I),y.openChannel(G==="body"?k?.botId??null:null),Ne(),h.focus({preventScroll:!0})}};function ro(G){const ce=Se=>fetch("/api/claude/ui-result",gn({id:G.id,...Se})).catch(()=>{});if(G.kind==="bildschirm_ansehen"){const Se=e.shot();return void ce(Se?{result:l("Bildschirmfoto der Universum-Ansicht.","Screenshot of the universe view."),image:Se}:{result:l("Bildschirmfoto ging nicht.","The screenshot did not work.")})}if(G.kind!=="ui_anzeigen")return void ce({result:l("Das geht in der Universum-Ansicht nicht (nur in der 2D-Karte). Hier gibt es: Körper anfliegen, herauszoomen, Karte mit Text zeigen. Sag dem Nutzer das kurz.",`That does not work in the universe view (only in the 2D map). Here you can: fly to bodies, zoom out, show a card with text. Tell ${Bi()} briefly.`)});const le=G.action??{},Ae=[],Ie=[le.camera?.fly_to,le.camera?.follow,le.node,le.highlight?.[0]].find(Se=>typeof Se=="string"&&!!Se);Ie?Ae.push(e.fly(Ie)?l(`zu ${Ie} geflogen`,`flew to ${Ie}`):l(`Knoten ${Ie} nicht gefunden`,`node ${Ie} not found`)):(le.camera?.reset||le.zoom==="fit"||le.zoom==="out")&&(e.overview(),Ae.push(l("herausgezoomt","zoomed out"))),(typeof le.title=="string"||typeof le.text=="string")&&(f.push({who:"info",text:[le.title,le.text,typeof le.link=="string"&&/^https:\/\//.test(le.link)?le.link:""].filter(Boolean).join(`
`)}),Ae.push(l("Karte gezeigt","card shown"))),ce({result:l(`${Ae.join(" · ")||"In der Universum-Ansicht gibt es nur Anfliegen, Herauszoomen und Textkarten"}. Bildschirm jetzt: ${e.screen()}`,`${Ae.join(" · ")||"The universe view only has flying to bodies, zooming out and text cards"}. Screen now: ${e.screen()}`)})}function ot(){const G=[];let ce=Date.now();for(let le=U.length-1;le>=0&&G.length<16;le--){const Ae=U[le],Ie=Ae.at??0;if(ce-Ie>20*6e4)break;G.unshift(Ae),ce=Ie}for(;G[0]?.role==="assistant";)G.shift();return G}async function Qt(G,ce){const le=await he;if(ce!==ee)return;if(!le?.hasKey){f.push({who:"err",text:l("Der Claude-API-Schlüssel fehlt. Bitte einmal in der Karte über den Mind-Knopf hinterlegen.","The Claude API key is missing. Please add it once in the map via the Mind button.")});return}U.push({role:"user",content:G,at:Date.now()});const Ae={role:"assistant",content:"",at:Date.now()};let Ie="",Se="",tt=!1;L=new AbortController;try{const Mt=await fetch("/api/claude/chat",{...gn({messages:ot(),cleanSession:!0,model:le.model,screen:e.screen(),voicePreferences:{length:E.length,style:E.style,effort:E.effort}}),signal:L.signal});if(!Mt.ok)throw new Error("HTTP "+Mt.status);const ze=Mt.body.getReader(),ht=new TextDecoder;let Ze="";for(;;){const{value:Xe,done:Eo}=await ze.read();if(Eo)break;Ze+=ht.decode(Xe,{stream:!0});let Xt;for(;(Xt=Ze.indexOf(`

`))>=0;){const rt=Ze.slice(0,Xt);if(Ze=Ze.slice(Xt+2),!rt.startsWith("data: "))continue;const at=JSON.parse(rt.slice(6));ce===ee&&(at.t==="delta"?(Ae.content+=at.d,tt||(U.push(Ae),F=Ae,tt=!0),Ie=et(Ie+at.d,!1),Ne()):at.t==="ui"?ro(at):at.t==="changed"?e.changed():at.t==="error"&&(Se=at.error))}}}catch(Mt){Mt.name!=="AbortError"&&(Se=l(`Verbindung: ${Mt.message}`,`Connection: ${Mt.message}`))}if(ce===ee){L=null,F=null,et(Ie,!0),Ae.content=Ae.content.trim(),Ae.at=Date.now(),Se&&f.push({who:"err",text:Se});try{localStorage.setItem(es,JSON.stringify(U.filter(Mt=>Mt.content).slice(-60)))}catch{}}}async function lo(G,ce,le,Ae){const Ie=nt(G);if(Ie.lines.push({who:"me",text:ce}),!G.botId){Ie.lines.push({who:"err",text:l("Für diesen Körper ist kein Bot zuständig.","No bot is in charge of this body.")});return}try{const Se=await fetch("/api/bot/run",gn({nodeId:G.botId,text:ce+(no()!=="de"?E.length==="Gespräch"?`
[Gesprächsmodus: Answer in English, as a turn in a conversation. Yes or no if that is enough, otherwise one sentence. No report, no list. Go into detail only when I say "explain".]`:`
[Gesprächsstil: `+E.style+"; answer length: "+({kurz:"short",ausführlich:"detailed"}[E.length]??E.length)+"; answer in English]":E.length==="Gespräch"?`
[Gesprächsmodus: Antworte als Zug im Gespräch. Ja oder Nein, wenn das genügt, sonst ein Satz. Kein Bericht, keine Aufzählung. Ausführlich nur, wenn ich „erklär mir“ sage.]`:`
[Gesprächsstil: `+E.style+"; Antwortlänge: "+E.length+"]"),threadId:Ie.threadId,via:le?"stimme":"text",about:G.botId===G.id?null:G.id}));if(!Se.ok)throw new Error(await Se.text());let tt=await Se.json();if(Ae!==ee){fetch("/api/bot/cancel",gn({runId:tt.id}));return}for($=tt.id,Ie.threadId=tt.threadId,e.changed();Ae===ee&&tt.status==="läuft"&&$===tt.id;){if(J=Is(tt.steps?.at(-1)?.text,no()),Ne(),await new Promise(ze=>setTimeout(ze,1500)),Ae!==ee)return;tt=(await(await fetch("/api/bot/runs")).json()).find(ze=>ze.id===tt.id)??tt}if(Ae!==ee||$!==tt.id)return;tt.status==="fertig"&&tt.reply?(Ie.lines.push({who:"them",text:tt.reply.trim()}),et(tt.reply,!0,G.botId)):Ie.lines.push({who:"err",text:tt.error||l("Der Lauf ist ohne Antwort zu Ende gegangen.","The run ended without an answer.")})}catch(Se){if(Ae!==ee)return;Ie.lines.push({who:"err",text:l(`Nicht gesendet: ${Se.message}`,`Not sent: ${Se.message}`)})}Ae===ee&&($=null),e.changed()}async function xt(G,ce=!1){if(G=G.trim(),!G||!S)return;if((N||ve)&&qt(),Ts(G)&&(S!=="body"||k?.id!==Wo)){const Ae=e.chancellor();Ae&&(S="body",k=Ae,y.openChannel(Ae.botId))}R?.abort(),R=null,O=!1,B?.();const le=++ee;Ye(),N=!0,J="",Ne(),S==="mind"?await Qt(G,le):k&&await lo(k,G,ce,le),le===ee&&(N=!1,J="",Ne())}function qt(){F&&(U=U.filter(G=>G!==F),F=null),++ee,Ye(),L?.abort(),L=null,$&&(fetch("/api/bot/cancel",gn({runId:$})),$=null),N=!1,J=""}function yo(){qt(),Ne()}function ct(){H=!1,b?.abort(),b=null,B=void 0,R?.abort(),R=null,O=!1,w.style.removeProperty("--voice-level")}function ko(){H&&(ct(),Ne()),h.focus({preventScroll:!0})}function jt(){ct(),qt()}function St(){y.close(),jt(),S=null,Ne()}function Bt(G){const ce={who:"err",text:G};S==="body"&&k?nt(k).lines.push(ce):f.push(ce),Ne()}async function Ut(){const G=new AbortController;b=G;try{const ce=await Hs(G.signal,{mode:()=>O?"muted":N||ve?"barge":"waiting",preferences:()=>E,sensitivity:y.sensitivity,level:le=>w.style.setProperty("--voice-level",String(le)),interrupt:()=>{qt(),Ne()},utterance:le=>void Ct(le)});G.signal.aborted||(B=ce,Ne())}catch(ce){if(G.signal.aborted)return;H=!1,Bt(l("Mikrofon: ","Microphone: ")+ce.message)}}async function Ct(G){const ce=new AbortController;R=ce,O=!0,Ne();try{const le=await fetch("/api/stt",{method:"POST",headers:{"Content-Type":G.type},body:G,signal:ce.signal}),Ae=await le.json();if(ce.signal.aborted)return;if(!le.ok||Ae.error)throw new Error(Ae.error||le.statusText);Ae.text?.trim()&&xt(Ae.text,!0)}catch(le){ce.signal.aborted||Bt(l("Spracherkennung: ","Speech recognition: ")+le.message)}finally{R===ce&&(R=null,O=!1,Ne())}}return T.onclick=()=>io("mind"),D.onclick=()=>io("body"),r.onclick=St,w.onclick=()=>{if(H){ko();return}H=!0,Ne(),Ut()},x.onclick=()=>{if(h.value.trim()){const G=h.value;h.value="",h.style.height="",xt(G)}else(N||ve)&&yo()},h.addEventListener("input",()=>{h.style.height="auto",h.style.height=`${Math.min(120,h.scrollHeight)}px`}),h.addEventListener("keydown",G=>{if(G.stopPropagation(),G.key==="Enter"&&!G.shiftKey&&!G.isComposing){G.preventDefault();const ce=h.value;h.value="",h.style.height="",xt(ce)}G.key==="Escape"&&(N||ve?yo():h.blur())}),Ne(),{directButton:D,focusText:ko,get voiceRim(){return S!=="body"||k?.id!==I?.id?0:!ve||!ae||ae.paused||ae.ended||ae.currentTime<=0?.18:se.matches?.85:.78+.22*Math.sin(ae.currentTime*5.2)},setBody(G){G?.id!==I?.id&&(S==="body"&&k?.id!==G?.id&&St(),I=G,Ne())},refreshed(){for(const G of[...Y.keys()])!(N&&k?.id===G)&&!(S==="body"&&k?.id===G)&&Y.delete(G)}}}const Oe=(e,o="",t="")=>{const n=document.createElement(e);return n.className=o,n.textContent=t,n},na=(e,o)=>{const t=document.createElement("button");return t.type="button",t.textContent=e,t.onclick=o,t};function Tl(e){const o=Oe("style");o.textContent=`
.census-open{position:fixed;left:50%;top:94px;transform:translateX(-50%);padding:7px 15px!important;border-radius:20px;z-index:5;font-size:12px!important}.census-open[hidden]{display:none}
.census-dialog{width:min(1020px,calc(100vw - 32px));max-height:calc(100dvh - 40px);padding:clamp(16px,3vw,34px);border:1px solid #49536a;border-radius:22px;background:#0d1320;color:#e8edf7;box-shadow:0 28px 100px #000b;font:14px/1.5 system-ui,sans-serif;overflow:auto;overscroll-behavior:contain}.census-dialog::backdrop{background:#030611ba;backdrop-filter:blur(7px)}
.census-dialog button{font:inherit;color:inherit;background:#182438;border:1px solid #41516e;border-radius:999px;padding:8px 14px;cursor:pointer}.census-dialog button:hover,.census-dialog button:focus-visible{border-color:#b8d6ff}.census-dialog button:disabled{opacity:.5;cursor:default}.census-top{display:flex;align-items:flex-start;justify-content:space-between;gap:14px}.census-eyebrow{letter-spacing:.16em;text-transform:uppercase;font-size:10px;color:#a8bcd5}.census-dialog h1{font-size:clamp(24px,4vw,36px);line-height:1.13;margin:6px 0 4px;letter-spacing:-.03em}.census-sub{color:#a8b6c9;font-size:13px;margin:0 0 15px}.census-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:17px 0 9px}.census-stat{padding:10px 12px;border:1px solid #334056;border-radius:10px}.census-stat strong{font-size:24px;display:block;font-variant-numeric:tabular-nums;line-height:1.1}.census-stat span{font-size:11px;color:#a8b6c9}.census-bar{display:flex;height:7px;overflow:hidden;border-radius:5px;background:#26344a;margin:0 0 8px}.census-bar i{display:block;transform-origin:left;animation:census-grow .65s ease both}.census-bar i:nth-child(1){background:#81c9ae}.census-bar i:nth-child(2){background:#dc9789}.census-bar i:nth-child(3){background:#6b7b95}.census-note{color:#a8b6c9;font-size:12px}.census-lead{margin:19px 0;padding:17px 19px;border-left:3px solid #b5cbe6;background:#141e2e;border-radius:0 12px 12px 0}.census-lead p{margin:5px 0 0;font-size:17px}.census-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:15px 0}.census-actions .census-voice{background:#dce7f8;color:#142034;border-color:#dce7f8;font-weight:600}.census-voice-status{font-size:12px;color:#a8b6c9}.census-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;margin:13px 0 20px}.census-goal{border:1px solid #334056;background:#111b2a;padding:15px;border-radius:12px;animation:census-in .35s ease both;min-width:0}.census-goal:first-child{grid-column:1/-1}.census-goal h3{margin:5px 0 8px;font-size:16px;line-height:1.35}.census-goal .census-status{color:#b8c5d6;text-transform:uppercase;font-size:10px;letter-spacing:.1em}.census-progress{font-size:17px;font-weight:600;margin:8px 0 11px;color:#e2ebfb}.census-goal p{margin:6px 0;overflow-wrap:anywhere}.census-goal b{color:#b6c9e0;font-size:11px;display:block}.census-dialog details{border-top:1px solid #334056;margin-top:12px;padding-top:10px}.census-dialog summary{cursor:pointer;color:#c3d6ed;font-size:13px}.census-dialog h2{font-size:17px;margin:20px 0 8px}.census-decisions{padding-left:23px;margin:8px 0 16px}.census-decisions li{padding:4px 0}.census-report{white-space:pre-wrap;overflow-wrap:anywhere;color:#cbd6e6;font-size:13px;line-height:1.55}.census-footer{margin-top:19px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}@keyframes census-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}@keyframes census-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}@media(max-width:620px){.census-grid{grid-template-columns:1fr}.census-stats{gap:5px}.census-stat{padding:7px}.census-stat strong{font-size:20px}}@media(prefers-reduced-motion:reduce){.census-goal,.census-bar i{animation:none}}
`,document.head.append(o);const t=document.createElement("dialog");t.className="census-dialog",t.setAttribute("aria-label",Ke("Census · Jahreszielübersicht","Think · Overview of the year goals")),document.body.append(t);const n=na(Ke("Census · Lage ansehen","Think · View the situation"),()=>{t.open||(S(),t.showModal())});n.className="census-open",n.hidden=!0,e.append(n);let a=null,s=null,r="",i="",c=0,d=!1,h=new Set,w=null,x=null,g="",u=!1,p=null,y=null;function T(){x?.abort(),x=null,w?.pause(),w=null,g&&URL.revokeObjectURL(g),g="",u=!1,p&&(p.textContent=l("Vortrag anhören","Listen to the report"))}t.addEventListener("close",T),t.addEventListener("cancel",T);function D(k){return k.split("**Lage auf einen Blick**")[0].replace(/^\*\*Mein Vortrag[^\n]*\n/m,"").replace(/\*\*/g,"").replace(/`/g,"").trim()}async function M(){if(u){T(),y&&(y.textContent=l("Angehalten","Paused"));return}if(!r)return;u=!0;const k=new AbortController;x=k,p&&(p.textContent=l("Vortrag stoppen","Stop the report"));const U=[];for(const Y of D(r).split(/\n\s*\n/)){if(!Y.trim())continue;const f=U.at(-1);f&&f.length+Y.length<1100?U[U.length-1]+=`

`+Y:U.push(Y)}try{for(let Y=0;Y<U.length&&!k.signal.aborted;Y++){y&&(y.textContent=l(`Vortrag · ${Y+1}/${U.length}`,`Report · ${Y+1}/${U.length}`));const f=await fetch("/api/tts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:U[Y],fast:!0,nodeId:"regierung"}),signal:k.signal});if(f.status!==200)throw Error(l("Sprachausgabe nicht verfügbar. Der Originalvortrag ist unten lesbar.","Voice output not available. The original report can be read below."));const b=await f.blob();if(k.signal.aborted)break;g=URL.createObjectURL(b);const B=w=new Audio(g);await new Promise((R,H)=>{B.onended=()=>R(),B.onpause=()=>R(),B.onerror=()=>H(Error(l("Audio konnte nicht abgespielt werden.","The audio could not be played."))),B.play().catch(H)}),w===B&&(w=null,URL.revokeObjectURL(g),g="")}!k.signal.aborted&&y&&(y.textContent=l("Vortrag beendet","Report finished"))}catch(Y){!k.signal.aborted&&y&&(y.textContent=String(Y.message))}finally{x===k&&T()}}function S(){if(!a)return;const k=Object.values(a.done??{}),U=k.filter(ge=>ge==="ok"||ge==="unverändert").length,Y=k.filter(ge=>ge==="fehler").length,f=k.filter(ge=>ge==="übersprungen").length,b=k.length,B=Oe("div","census-top"),R=Oe("div");R.append(Oe("div","census-eyebrow",Ke("Census / Jahresplan","Think / Year plan")),Oe("h1","",l("Die Lage der Galaxie","The state of the galaxy")),Oe("p","census-sub",s?l(`Regierungspräsident · Stand ${s.stand}`,`President of the government · as of ${s.stand}`):l("Ergebnisse der letzten Denkrunde","Results of the last thinking round"))),B.append(R,na(l("Schließen","Close"),()=>t.close()));const H=Oe("div","census-stats");for(const[ge,E]of[[l("Befragt","Asked"),b],[l("Berichte","Reports"),U],[l("Fehler","Errors"),Y],[l("Übersprungen","Skipped"),f]]){const v=Oe("div","census-stat");v.append(Oe("strong","",String(E)),Oe("span","",ge)),H.append(v)}const O=Oe("div","census-bar");for(const ge of[U,Y,f]){const E=Oe("i");E.style.width=(b?ge/b*100:0)+"%",O.append(E)}if(t.replaceChildren(B,H,O,Oe("div","census-note",Y?l(`${Y} Berichte fehlen. Die Lage ist deshalb nicht vollständig.`,`${Y} reports are missing. The picture is therefore not complete.`):Ke("Status der gespeicherten Census-Läufe.","Status of the saved Think runs."))),r){const ge=Oe("div","census-lead");ge.append(Oe("div","census-eyebrow",l("persönlicher Befund","personal findings")),Oe("p","",D(r).split(/\n\s*\n/)[0])),t.append(ge);const E=Oe("div","census-actions");p=na(l("Vortrag anhören","Listen to the report"),()=>void M()),p.className="census-voice",y=Oe("span","census-voice-status",l("Originalvortrag · Stimme des Präsidenten","Original report · voice of the president")),E.append(p,y),t.append(E)}if(s?.ziele?.length){t.append(Oe("h2","",l("Jahresziele · Ergebnis statt Beschäftigung","Year goals · results, not busyness")));const ge=Oe("div","census-grid");for(const[E,v]of s.ziele.entries()){const Q=Oe("article","census-goal");Q.style.animationDelay=Math.min(E*65,300)+"ms",Q.append(Oe("div","census-status",v.status),Oe("h3","",v.ziel),Oe("div","census-progress",v.fortschritt??l("Fortschritt nicht messbar","Progress not measurable")));const F=(J,L,$)=>{const he=Oe("p");he.append(Oe("b","",L),document.createTextNode($||l("Nicht belegt","No evidence"))),J.append(he)};F(Q,l("Nachweis","Evidence"),v.ergebnisbeleg),F(Q,l("Arbeit / Verantwortung","Work / responsibility"),v.aktivitaet),F(Q,l("Nächste Entscheidung","Next decision"),v.naechste_entscheidung);const N=document.createElement("details");N.append(Oe("summary","",l("Meilenstein, Blocker & Kurskorrektur","Milestone, blocker & course correction"))),F(N,l("Meilenstein","Milestone"),v.meilenstein),F(N,"Blocker",v.blocker),F(N,l("Empfohlene Kurskorrektur","Recommended course correction"),v.kurskorrektur),Q.append(N),ge.append(Q)}t.append(ge)}else t.append(Oe("p","census-note",i||Ke("Für diesen Census liegt noch keine verknüpfte präsidiale Jahreszielauswertung vor.","For this Think round there is no linked presidential review of the year goals yet.")));if(r){const ge=r.match(/\*\*Deine Entscheidungen[^\n]*\*\*\s*([\s\S]*?)(?=\n\s*\*\*|$)/)?.[1];if(ge){const v=Oe("ol","census-decisions");for(const Q of ge.split(`
`).filter(F=>/^\d+\.\s/.test(F.trim())))v.append(Oe("li","",Q.replace(/^\s*\d+\.\s*/,"")));t.append(Oe("h2","",l("Entscheidungen nach Priorität","Decisions by priority")),v)}const E=document.createElement("details");E.append(Oe("summary","",l("Vollständiger Originalvortrag","Full original report")),Oe("div","census-report",r)),t.append(E)}const ee=Oe("div","census-footer");ee.append(Oe("div","census-note",l("Diese Ansicht startet keine Bots und erteilt keine Freigaben.","This view starts no bots and gives no approvals.")),na(l("Zurück zur Galaxie","Back to the galaxy"),()=>t.close())),t.append(ee)}async function I(k){const U=k?.phase==="lage"&&(!k.kind||k.kind==="ping");if(n.hidden=!U,!U||!k||(a?.id!==k.id?(T(),a=k,s=null,r="",i="",c=0):a=k,d||s||Date.now()-c<15e3))return;d=!0,c=Date.now();const Y=k.id;try{const f=await fetch("/api/state");if(!f.ok)throw Error(Ke("Census-Zustand nicht erreichbar","Think state not reachable"));const b=await f.json(),B=b.ping?.id===Y?b.ping?.briefing:void 0;if(!B)return;const R=(b.botMessages??[]).find(ee=>ee.runId===B.runId&&ee.kind==="antwort"&&ee.from===B.nodeId),H=await fetch("/api/node-file?id="+encodeURIComponent(B.nodeId)+"&path="+encodeURIComponent(B.path));if(!H.ok)throw Error(l("Jahresziel-Datei nicht verfügbar","Year goals file not available"));const O=JSON.parse(await H.text());if(!Array.isArray(O.ziele))throw Error(l("Jahresziel-Datei ungültig","Year goals file invalid"));if(a?.id!==Y)return;if(s=O,r=R?.text??"",i="",!h.has(Y)){h.add(Y);let ee=!1;try{ee=sessionStorage.getItem("mind-census-seen:"+Y)==="1",sessionStorage.setItem("mind-census-seen:"+Y,"1")}catch{}!ee&&!t.open?(S(),t.showModal()):t.open&&S()}}catch(f){i=f.message,t.open&&S()}finally{d=!1}}return{update:I}}const eo=e=>440*Math.pow(2,(e-69)/12),ts=(e,o,t)=>{const n=Math.max(0,Math.min(1,(t-e)/(o-e)));return n*n*(3-2*n)},gt=1.05,zl=4*gt,$a=[[{bass:37,arp:[56,61,64]},{bass:37,arp:[56,61,64]}],[{bass:35,arp:[56,61,64]},{bass:35,arp:[56,61,64]}],[{bass:33,arp:[57,61,64]},{bass:30,arp:[57,62,66]}],[{bass:32,arp:[56,60,66]},{bass:32,arp:[56,60,63]}],[{bass:37,arp:[56,61,64]},{bass:37,arp:[56,61,64]}],[{bass:36,arp:[56,60,66]},{bass:36,arp:[56,60,66]}],[{bass:37,arp:[56,61,64]},{bass:33,arp:[57,61,66]}],[{bass:32,arp:[56,61,63]},{bass:32,arp:[56,60,63]}]],aa=[[[0,.75,68],[.75,.25,68],[1,3,68]],[[0,.75,68],[.75,.25,68],[1,1,68],[2,2,69]],[[0,1.5,69],[1.5,.5,68],[2,2,66]],[[0,2,68],[2,1,66],[3,1,63]],[[0,.75,64],[.75,.25,64],[1,3,64]],[[0,.75,66],[.75,.25,66],[1,3,66]],[[0,2,64],[2,2,69]],[[0,2,68],[2,2,63]]],Nl=[1,3,4,6,8,9,12].map(e=>e%12),os=e=>Nl.includes((e%12+12)%12),_a={pedal:[0,.14],arp:[.08,.3],strings:[.22,.45],melody:[.38,.6],counter:[.52,.74],organ:[.66,.88],pulse:[.82,1]};class Vl{constructor(o,t){this.ctx=o;const n=o;this.master=n.createGain(),this.master.gain.value=0;const a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=5200,a.Q.value=.3,this.master.connect(a),a.connect(t);for(const i of Object.keys(_a)){const c=n.createGain();c.gain.value=0,c.connect(this.master),this.layer[i]=c,this.level[i]=0}this.vib=n.createOscillator(),this.vib.frequency.value=4.6,this.vibDepth=n.createGain(),this.vibDepth.gain.value=3.5,this.vib.connect(this.vibDepth),this.vib.start();const s=Math.floor(n.sampleRate*.25);this.noise=n.createBuffer(1,s,n.sampleRate);const r=this.noise.getChannelData(0);for(let i=0;i<s;i++)r[i]=(Math.random()*2-1)*Math.pow(1-i/s,6)}master;layer={};level={};near=0;nextBeat=0;beat=0;running=!1;counterNote=61;vib;vibDepth;noise;update(o,t){const n=this.ctx,a=n.currentTime;this.near+=(Math.max(0,Math.min(1,o))-this.near)*.04;const s=t&&this.near>.01;this.master.gain.setTargetAtTime(s?.9*ts(0,.06,this.near):0,a,s?1.2:.8);for(const r of Object.keys(_a)){const[i,c]=_a[r],d=s?ts(i,c,this.near):0;Math.abs(d-this.level[r])>.004&&(this.layer[r].gain.setTargetAtTime(d,a,1.6),this.level[r]=d)}if(!(!s&&(this.running&&this.master.gain.value<.002&&(this.running=!1),!this.running)))for(this.running||(this.running=!0,this.nextBeat=a+.15);this.nextBeat<a+.6;)this.scheduleBeat(this.nextBeat,this.beat++),this.nextBeat+=gt}on(o){return this.level[o]>.01}scheduleBeat(o,t){const n=Math.floor(t/4)%$a.length,a=t%4,s=$a[n][a<2?0:1],r=Math.floor(t/(4*$a.length));if(this.on("pedal")&&a%2===0&&this.organ(eo(s.bass),o,gt*2.05,this.layer.pedal,[[.5,.5],[1,.38],[2,.12],[3,.05]],.11,.35),this.on("arp")&&s.arp.forEach((i,c)=>this.keys(eo(i),o+c*gt/3,gt*1.6,(c===0?.05:.042)*(a===0&&c===0?1.15:1),[-.25,0,.25][c])),this.on("strings")&&a%2===0&&[s.bass+12,...s.arp.map(c=>c+(r%2?12:0))].forEach((c,d)=>this.strings(eo(c),o,gt*2.2,.018/(1+d*.15),[-.5,-.2,.15,.45][d]??0)),this.on("melody")&&a===0){const i=r%3===2?12:0;for(const[c,d,h]of aa[n])this.lead(eo(h+i),o+c*gt,d*gt,.05,i?.15:-.1)}if(this.on("counter")){const i=s.arp.map(x=>x-12).concat(s.arp),c=(aa[n][0]?.[2]??68)>=(aa[(n+7)%8][0]?.[2]??68),d=i.reduce((x,g)=>Math.abs(g-this.counterNote)<Math.abs(x-this.counterNote)&&(c?g<=this.counterNote:g>=this.counterNote)?g:x,i[0]),h=d>this.counterNote?1:d<this.counterNote?-1:0;let w=this.counterNote+h;for(;h&&!os(w);)w+=h;if(this.lead(eo(this.counterNote),o,gt*.5,.028,.35,"counter"),this.lead(eo(h?w:d),o+gt*.5,gt*.5,.024,.35,"counter"),this.counterNote=h?Math.abs(d-w)<=2?d:w+h:d,os(this.counterNote)||(this.counterNote=d),(this.counterNote<49||this.counterNote>68)&&(this.counterNote=s.arp[1]-(this.counterNote>68?12:0)),r%2===1&&a===2)for(const[x,g,u]of aa[n])x<2&&this.lead(eo(u-7),o+x*gt,Math.min(g,2)*gt,.026,-.4,"counter")}if(this.on("organ")&&a%2===0&&[s.bass+12,s.arp[0],s.arp[1],s.arp[2]].forEach((c,d)=>this.organ(eo(c),o,gt*2.1,this.layer.organ,[[.5,.3],[1,.45],[2,.3],[3,.12],[4,.1],[6,.05],[8,.035]],.035,.9,[-.3,-.1,.1,.3][d])),this.on("pulse")){const i=s.arp[2]+12;this.organ(eo(i),o,gt*.8,this.layer.pulse,[[1,.5],[2,.25],[4,.08]],a===0?.03:.022,.03,.2),this.organ(eo(s.arp[0]+12),o,gt*.8,this.layer.pulse,[[1,.5],[2,.25]],.02,.03,-.2),this.tick(o,a===0?.05:.03),a===0&&this.organ(eo(s.bass),o,zl,this.layer.pulse,[[.5,.6],[1,.3]],.05,1.8)}}organ(o,t,n,a,s,r,i=.08,c=0){const d=this.ctx,h=d.createGain(),w=d.createStereoPanner();w.pan.value=c,h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(r,t+i),h.gain.setValueAtTime(r,t+Math.max(i,n-.3)),h.gain.linearRampToValueAtTime(0,t+n+.35);for(const[x,g]of s){const u=d.createOscillator(),p=d.createGain();u.frequency.value=o*x,u.detune.value=x*37%5-2,p.gain.value=g,u.connect(p),p.connect(h),u.start(t),u.stop(t+n+.4)}h.connect(w),w.connect(a)}keys(o,t,n,a,s){const r=this.ctx,i=r.createGain(),c=r.createBiquadFilter(),d=r.createStereoPanner();d.pan.value=s,c.type="lowpass",c.frequency.setValueAtTime(o*6,t),c.frequency.exponentialRampToValueAtTime(o*1.6,t+n),i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(a,t+.008),i.gain.exponentialRampToValueAtTime(a*.35,t+.5),i.gain.exponentialRampToValueAtTime(1e-4,t+n);for(const[h,w,x]of[["triangle",1,1],["sine",2,.25],["sine",3.01,.06]]){const g=r.createOscillator(),u=r.createGain();g.type=h,g.frequency.value=o*w,u.gain.value=x,g.connect(u),u.connect(c),g.start(t),g.stop(t+n+.05)}c.connect(i),i.connect(d),d.connect(this.layer.arp)}strings(o,t,n,a,s){const r=this.ctx,i=r.createGain(),c=r.createBiquadFilter(),d=r.createStereoPanner();d.pan.value=s,c.type="lowpass",c.frequency.value=Math.min(2600,o*4),c.Q.value=.5,i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(a,t+1.3),i.gain.setValueAtTime(a,t+n-.2),i.gain.linearRampToValueAtTime(0,t+n+1.4);for(const h of[-7,0,6]){const w=r.createOscillator();w.type="sawtooth",w.frequency.value=o,w.detune.value=h,this.vibDepth.connect(w.detune),w.connect(c),w.start(t),w.stop(t+n+1.5)}c.connect(i),i.connect(d),d.connect(this.layer.strings)}lead(o,t,n,a,s,r="melody"){const i=this.ctx,c=i.createGain(),d=i.createStereoPanner();d.pan.value=s;const h=Math.min(.12,n*.3);c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(a,t+h),c.gain.setValueAtTime(a*.9,t+Math.max(h,n-.08)),c.gain.linearRampToValueAtTime(0,t+n+.25);for(const[w,x]of[[1,1],[2,.28],[3,.08]]){const g=i.createOscillator(),u=i.createGain();g.frequency.value=o*w,this.vibDepth.connect(g.detune),u.gain.value=x,g.connect(u),u.connect(c),g.start(t),g.stop(t+n+.3)}c.connect(d),d.connect(this.layer[r])}tick(o,t){const n=this.ctx,a=n.createBufferSource(),s=n.createBiquadFilter(),r=n.createGain();a.buffer=this.noise,s.type="bandpass",s.frequency.value=2400,s.Q.value=6,r.gain.value=t,a.connect(s),s.connect(r),r.connect(this.layer.pulse),a.start(o)}}const ns="/universe/horizon/",as=(e,o,t)=>{const n=Math.max(0,Math.min(1,(t-e)/(o-e)));return n*n*(3-2*n)},Os=new Float32Array(32).map((e,o)=>Math.sin(o/31*Math.PI/2)),Ll=Os.slice().reverse();class Gl{constructor(o){this.ctx=o}ready=!1;set={};async load(){const o=await(await fetch(ns+"manifest.json")).json();await Promise.all(Object.values(o).flat().map(async t=>{const n=await fetch(ns+t.file);t.buf=await this.ctx.decodeAudioData(await n.arrayBuffer())})),this.set=o,this.ready=!0}play(o,t,n,a,s,r,i={}){const c=this.set[o];if(!c?.length)return;let d=c[0];for(const k of c)Math.abs(k.midi-t)<Math.abs(d.midi-t)&&(d=k);const h=this.ctx,w=d.buf,x=Math.pow(2,(t-d.midi)/12),g=i.attack??.03,u=i.release??.8,p=n+a+u,y=h.createGain();if(y.gain.setValueAtTime(0,n),y.gain.linearRampToValueAtTime(s,n+g),y.gain.setValueAtTime(s,Math.max(n+g,n+a)),y.gain.linearRampToValueAtTime(0,p),i.pan){const k=h.createStereoPanner();k.pan.value=i.pan,y.connect(k),k.connect(r)}else y.connect(r);const T=d.loop[0],D=w.duration-.05,M=.5;let S=n,I=0;for(let k=0;k<12&&S<p;k++){const U=h.createBufferSource(),Y=h.createGain(),f=(D-I)/x,b=S+f-M;U.buffer=w,U.playbackRate.value=x,k>0&&Y.gain.setValueCurveAtTime(Os,S,M);const B=f>2*M+.05&&b<p;if(B&&Y.gain.setValueCurveAtTime(Ll,b,M),U.connect(Y),Y.connect(y),U.start(S,I),U.stop(Math.min(p,S+f)+.02),!B)break;S=b,I=T}}}const to=1.5,We=4*to,Yl=[{bass:37,chord:[49,56,61,64]},{bass:35,chord:[47,56,61,64]},{bass:33,chord:[45,57,61,64]},{bass:32,chord:[44,56,61,64]},{bass:37,chord:[49,56,61,64]},{bass:33,chord:[45,57,61,66]},{bass:38,chord:[50,57,62,66]},{bass:32,chord:[44,56,60,63]}],ss=[[[0,1.5,68],[1.5,.5,68],[2,2,68]],[[0,1.5,68],[1.5,.5,68],[2,2,69]],[[0,2,68],[2,2,66]],[[0,3,64],[3,1,63]],[[0,1.5,64],[1.5,.5,64],[2,2,64]],[[0,1.5,66],[1.5,.5,66],[2,2,68]],[[0,2,69],[2,1,68],[3,1,66]],[[0,4,68]]],Pl=[[[1,1,61],[2,1,63],[3,1,64]],[[0,2,64],[2,1,61],[3,1,59]],[[0,2,61],[2,2,64]],[[0,2,61],[2,2,56]],[[1,1,56],[2,1,59],[3,1,61]],[[0,2,61],[2,2,57]],[[0,2,62],[2,2,57]],[[0,2,63],[2,2,60]]],Hl=[1,2,3,2,1,2,3,2],Ln=[{name:"organ",bars:8,clock:!0},{name:"oboe",bars:8,clock:!0},{name:"high",bars:8,clock:!1},{name:"duet",bars:8,clock:!0},{name:"presto",bars:8,clock:!1},{name:"tutti",bars:8,clock:!1},{name:"fade",bars:8,clock:!0},{name:"deep",bars:4,clock:!0},{name:"oboe2",bars:8,clock:!0},{name:"tutti2",bars:4,clock:!1},{name:"still",bars:4,clock:!0}],is=Ln.map((e,o)=>Ln.slice(0,o).reduce((t,n)=>t+n.bars,0)),Ol=Ln.reduce((e,o)=>e+o.bars,0),e0={core:[0,.15],clock:[.12,.35],more:[.3,.6],tutti:[.6,.9]},Jl=(e,o)=>{let t=e-12;for(const n of o)for(let a=-24;a<=24;a+=12){const s=n+a;s<=e-3&&s>t&&(t=s)}return t};class Wl{constructor(o,t){this.ctx=o;const n=o;this.master=n.createGain(),this.master.gain.value=0,this.master.connect(t);for(const r of Object.keys(e0)){const i=n.createGain();i.gain.value=0,i.connect(this.master),this.layer[r]=i,this.level[r]=0}const a=Math.floor(n.sampleRate*1.2);this.noise=n.createBuffer(1,a,n.sampleRate);const s=this.noise.getChannelData(0);for(let r=0;r<a;r++)s[r]=Math.random()*2-1;this.sampler=new Gl(n),this.loaded=this.sampler.load().catch(r=>console.warn("event horizon: samples not loaded",r))}master;layer={};level={};near=0;nextBeat=0;beat=0;running=!1;noise;sampler;loaded;update(o,t){const n=this.ctx,a=n.currentTime;this.near+=(Math.max(0,Math.min(1,o))-this.near)*.04;const s=t&&this.near>.01&&this.sampler.ready;this.master.gain.setTargetAtTime(s?.95*as(0,.06,this.near):0,a,s?1.5:.9);for(const r of Object.keys(e0)){const[i,c]=e0[r],d=s?as(i,c,this.near):0;Math.abs(d-this.level[r])>.004&&(this.layer[r].gain.setTargetAtTime(d,a,2),this.level[r]=d)}if(!(!s&&(this.running&&this.master.gain.value<.002&&(this.running=!1),!this.running)))for(this.running||(this.running=!0,this.nextBeat=a+.15);this.nextBeat<a+.8;)this.scheduleBeat(this.nextBeat,this.beat++),this.nextBeat+=to}on(o){return this.level[o]>.01}p(o,t,n,a,s,r,i){this.on(r)&&this.sampler.play(o,t,n,a,s,this.layer[r],i)}melody(o,t,n,a,s,r,i=-.1){for(const[c,d,h]of ss[n])this.p(o,h+t,a+c*to,(n===7?4.4:d*.97)*to,s,r,{attack:.08,release:n===7?1.6:.6,pan:i})}counter(o,t,n,a){for(const[s,r,i]of Pl[o])this.p("viola",i,t+s*to,r*to*1.02,n,a,{attack:.18,release:.9,pan:.35})}figure(o,t,n,a,s){for(let r=0;r<2;r++){const i=Hl[n*2+r];this.p("organ",o.chord[i]+12,t+r*to/2,to/2*.9,a,s,{attack:.03,release:.35,pan:i===3?.3:i===1?-.3:0})}}chord(o,t,n,a,s=0,r=We){o.chord.forEach((i,c)=>this.p("organ",i+s,t,r,n/(1+c*.12),a,{attack:.6,release:1.2,pan:[-.35,-.1,.1,.35][c]}))}scheduleBeat(o,t){const n=Math.floor(t/4)%Ol,a=t%4,s=a===0;let r=0;for(;n>=is[r]+Ln[r].bars;)r++;const i=Ln[r],c=n-is[r],d=i.bars===4?c+4:c,h=Yl[d];switch(i.clock&&!(i.name==="organ"&&c<4)&&this.tick(o,s?.06:.04),i.name){case"organ":s&&this.p("pedal",h.bass,o,We,.26,"core",{attack:1.5,release:1.5}),this.figure(h,o,a,.07*Math.min(1,.5+c/8),"core"),s&&c>=4&&this.chord(h,o,.05,"more");break;case"oboe":s&&(this.melody("oboe",0,d,o,.42,"core"),this.chord(h,o,.06,"core"),this.p("pedal",h.bass,o,We,.18,"more",{attack:1.5,release:1.5})),s&&c%2===0&&this.p("cello",h.bass+12,o,We*2,.05,"more",{attack:3,release:2.5,pan:-.3});break;case"high":{if(!s||c%2)break;const w={attack:We*.95,release:We*.9};this.p("violin",h.chord[3]+12,o,We*1.1,.085,"core",{...w,pan:.3}),this.p("violin",h.chord[2]+12,o+.3,We*1.1,.06,"more",{...w,pan:-.15}),this.p("viola",h.chord[1],o,We*1.1,.06,"more",{...w,pan:-.35}),this.p("pedal",h.bass,o,We*2,.12,"core",{attack:3,release:2.5});break}case"duet":s&&(this.melody(c<4?"clarinet":"flute",c<4?0:12,d,o,c<4?.38:.34,"core",c<4?-.15:.15),this.p("pedal",h.bass,o,We,.16,"core",{attack:1.5,release:1.5})),this.figure(h,o,a,.05,"more"),s&&c%2===0&&this.p("viola",h.chord[1],o,We*2,.04,"more",{attack:3,release:2,pan:.35});break;case"presto":{const w=new Set(h.chord.map(M=>M%12)),x=[];for(let M=h.bass+12;x.length<24;M++)w.has(M%12)&&x.push(M);const g=.55+c/14,u=to/4,p=M=>{const S=Math.sin(t*12.9898+M*78.233)*43758.5453;return S-Math.floor(S)},y=M=>M<55?"cello":M<67?"viola":"violin",T=(M,S,I,k,U)=>{this.p(y(M),M,S,I,k,"core",{attack:.025,release:.55,pan:U}),this.p(`${y(M)}S`,M,S,.2,k*.3,"core",{attack:.005,release:.2,pan:U})},D=(M,S,I=0)=>M.forEach(([k,U,Y],f)=>T(x[Y],o+k*u+(p(f)-.5)*.024+(f===0?I:0),U*u*1.2,S*(.9+p(f+7)*.2),(k-1.5)*.15));if(c<6){const M=c+a;c%2===1&&a===3?D([[0,1,M],[1,3.8,M+2]],.11*g):D([[0,1,M],[1,1,M+1],[2,1,M+2],[3,1,M+3]],.11*g,a===0&&c>0&&c%2===0?.12:0)}else if(c===6)a<2?D([[0,1,6+a],[1,1,7+a],[2,1,8+a],[3,1,9+a]],.13):D([[0,2,9+(a-2)*2],[2,a===3?3:2,10+(a-2)*2]],.14);else if(s){const M={attack:1.2,release:2.5};this.p("violin",h.chord[3]+12,o,We*1.05,.13,"core",{...M,pan:.3}),this.p("violin",h.chord[1]+12,o,We*1.05,.1,"core",{...M,pan:-.1}),this.p("viola",h.chord[2],o,We*1.05,.1,"core",{...M,pan:-.35}),this.p("cello",h.bass+12,o,We*1.05,.12,"core",{...M,pan:-.2}),this.p("pedal",h.bass,o,We,.25,"tutti",{attack:1.5,release:2}),this.chord(h,o,.06,"tutti");for(const[S,I]of[[h.chord[0],-.25],[h.chord[1],.25]])this.p("horn",S,o+.4,We*.95,.12,"tutti",{attack:1.5,release:1.5,pan:I})}s&&c<7&&(this.p("pedal",h.bass,o,We,.14*g,"more",{attack:1,release:1}),c>=4&&this.chord(h,o,.05,"more"));break}case"tutti":if(!s)break;this.melody("cello",-12,d,o,.42,"core",-.2),this.chord(h,o,.07,"core"),this.melody("horn",-12,d,o,.34,"tutti",.2),this.melody("violin",12,d,o,.16,"tutti",.1),this.counter(d,o,.15,"more"),this.p("pedal",h.bass,o,We,.28,"more",{attack:.8,release:1.5}),this.chord(h,o,.07,"tutti",-12),this.p("violin",h.chord[2]+12,o,We,.05,"tutti",{attack:1,release:1.5,pan:.4});for(const[w,x]of[[h.chord[0],-.25],[h.chord[1],.25]])this.p("horn",w,o+.2,We*.95,.12,"tutti",{attack:1,release:1,pan:x});c%2===0&&this.p("bass",h.bass,o,We*2,.09,"tutti",{attack:1.5,release:2});break;case"fade":if(!s)break;this.melody(c<4?"horn":"cello",-12,d,o,c<4?.36:.4,"core",c<4?.15:-.15),this.p("pedal",h.bass,o,We,.2*(1-c/12),"core",{attack:1.5,release:1.5}),this.chord(h,o,.045*(1-c/10),"more");break;case"deep":if(!s||c%2)break;this.p("cello",h.bass+12,o,We*1.7,.07,"core",{attack:We*.7,release:3,pan:-.25}),this.p("cello",h.chord[1],o+.5,We*1.7,.05,"core",{attack:We*.8,release:3,pan:.25}),this.p("bass",h.bass,o,We*1.7,.06,"more",{attack:We*.8,release:3});break;case"oboe2":if(!s)break;if(this.melody("oboe",0,d,o,.4,"core",-.15),c>=2)for(const[w,x,g]of ss[d])this.p("clarinet",Jl(g,h.chord),o+w*to,(d===7?4.4:x*.97)*to,.24,"more",{attack:.12,release:.8,pan:.3});this.chord(h,o,.05,"core"),this.p("pedal",h.bass,o,We,.15,"core",{attack:1.5,release:1.5});break;case"tutti2":if(!s)break;this.melody("violin",12,d,o,.2,"core",.1),this.melody("flute",12,d,o,.22,"more",-.2),this.counter(d,o,.14,"more"),this.chord(h,o,.07,"core"),this.chord(h,o,.06,"tutti",-12),this.p("pedal",h.bass,o,We,.28,"tutti",{attack:.8,release:1.5});for(const[w,x]of[[h.chord[0],-.25],[h.chord[1],.25]])this.p("horn",w,o+.2,We*.95,.13,"tutti",{attack:1,release:1,pan:x});break;case"still":if(!s)break;this.p("pedal",h.bass,o,We,.16*(1-c/6),"core",{attack:1.5,release:2}),c<2&&this.chord(h,o,.04,"core");break}}tick(o,t){if(!this.on("clock"))return;const n=this.ctx,a=n.createBufferSource(),s=n.createBiquadFilter(),r=n.createGain();a.buffer=this.noise,s.type="bandpass",s.frequency.value=2600,s.Q.value=7,r.gain.setValueAtTime(t,o),r.gain.exponentialRampToValueAtTime(1e-4,o+.045),a.connect(s),s.connect(r),r.connect(this.layer.clock),a.start(o,Math.random()*.5),a.stop(o+.06)}}const ut=(e,o="",t="")=>{const n=document.createElement(e);return n.className=o,n.textContent=t,n};function Kl(e){const o=ut("style");o.textContent=`
.legatio-result{position:fixed;left:16px;top:125px;max-width:min(360px,calc(100vw - 32px));z-index:4;font:12px/1.45 system-ui;color:var(--text);}.legatio-result[hidden]{display:none}.legatio-result>button{padding:7px 12px!important;border-radius:20px;letter-spacing:.03em}.legatio-list{margin-top:7px;max-height:58vh;overflow:auto;background:var(--panel);border:1px solid color-mix(in srgb,var(--accent) 35%,transparent);border-radius:13px;padding:12px;backdrop-filter:blur(16px)}.legatio-list[hidden]{display:none}.legatio-list h3{margin:0 0 8px;font-size:13px;font-weight:600}.legatio-list details{border-top:1px solid #7e9bc42b;padding:8px 0}.legatio-list summary{cursor:pointer;line-height:1.55}.legatio-list p{margin:5px 0;opacity:.85;overflow-wrap:anywhere}.legatio-contact{padding:7px 0;border-bottom:1px solid #7e9bc422}.legatio-contact b{display:block;font-weight:600}.legatio-contact small{opacity:.72}.legatio-contact a{color:inherit;text-decoration:underline;opacity:.8}.legatio-levelup{position:fixed;transform:translate(-50%,-100%);pointer-events:none;text-align:center;z-index:6;max-width:min(500px,80vw);text-shadow:0 2px 9px #000,0 0 18px #000;background:transparent;color:var(--text)}.legatio-levelup[hidden]{display:none}.legatio-levelup strong{font-size:clamp(23px,3vw,38px);font-weight:550;letter-spacing:-.03em}.legatio-levelup span{display:block;font-size:13px;letter-spacing:.06em;opacity:.85}.legatio-levelup-name{margin:12px 0 0;font-size:18px;animation:legatio-float 2.4s ease both}.legatio-levelup-name small{display:block;font-size:12px;opacity:.8}@keyframes legatio-float{0%{opacity:0;transform:translateY(12px)}15%,70%{opacity:1}100%{opacity:0;transform:translateY(-13px)}}@media(prefers-reduced-motion:reduce){.legatio-levelup-name{animation:none}}`,document.head.append(o);const t=ut("div","legatio-result");t.hidden=!0;const n=document.createElement("button");n.type="button",n.setAttribute("aria-expanded","false");const a=ut("section","legatio-list");a.hidden=!0,t.append(n,a),e.append(t),n.onclick=()=>{a.hidden=!a.hidden,n.setAttribute("aria-expanded",String(!a.hidden))};const s=ut("div","legatio-levelup");s.hidden=!0,e.append(s);let r="",i=0,c=!1,d=!1,h=0;function w(p){if(!p.length)return;t.hidden=!1;const y=p[0];n.textContent=y.failed&&y.success===0?Ke("Legatio · abgebrochen","Find · cancelled"):Ke(`Legatio ${y.success}/${y.contacts.length}`,`Find ${y.success}/${y.contacts.length}`),n.title=l(`${y.success} Legaten fertig · ${y.researched} Kontakte geprüft · ${y.contacts.length} neue Vorschläge`,`${y.success} envoys done · ${y.researched} contacts checked · ${y.contacts.length} new suggestions`),a.replaceChildren(ut("h3","",Ke("Letzte Legatio-Ergebnisse","Latest Find results")));for(const[T,D]of p.entries()){const M=document.createElement("details");M.open=T===0;const S=new Date(D.to).toLocaleString(Jo(),{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});if(M.append(ut("summary","",l(`${S} · +${D.contacts.length} Vorschläge · ${D.researched} geprüft`,`${S} · +${D.contacts.length} suggestions · ${D.researched} checked`)),ut("p","",l(`${D.success}/${D.planned} Legaten fertig · ${D.failed} Fehler${D.outcome==="abgebrochen"?" · Abgebrochen":""}`,`${D.success}/${D.planned} envoys done · ${D.failed} errors${D.outcome==="abgebrochen"?" · Cancelled":""}`))),D.costs){const I=D.costs,k=U=>"$"+U.low.toFixed(2)+(Math.abs(U.high-U.low)>.005?"–"+U.high.toFixed(2):"");M.append(ut("p","",I.records?l(`Abo-Gegenwert ${k(I.abo)} · ${I.tokens.toLocaleString("de-DE")} Token · ${I.apiRecords?"API-Schätzung "+k(I.api):"keine API-Nutzung erfasst"}${I.unknown?" · teilweise unbekannt":""}`,`Subscription value ${k(I.abo)} · ${I.tokens.toLocaleString("en-US")} tokens · ${I.apiRecords?"API estimate "+k(I.api):"no API use recorded"}${I.unknown?" · partly unknown":""}`):l("Verbrauch nicht erfasst","Usage not recorded")))}D.errors?.length&&M.append(ut("p","",D.errors.join(" · "))),D.contacts.length||M.append(ut("p","",l("Keine neuen Kontakte in diesem Lauf.","No new contacts in this run.")));for(const I of D.contacts){const k=ut("div","legatio-contact");if(k.append(ut("b","",I.name),ut("small","",[I.skill,I.via?l("über ","via ")+I.via:""].filter(Boolean).join(" · ")||l("Skill noch offen","Skill still open"))),/^https?:\/\//i.test(I.source)){const U=document.createElement("a");U.href=I.source,U.target="_blank",U.rel="noopener noreferrer",U.textContent=l("Quelle","Source"),k.append(document.createElement("br"),U)}M.append(k)}a.append(M)}}function x(p){const y=++h;s.hidden=!1;const T=ut("strong","",p.failed&&p.success===0?Ke("Legatio abgebrochen","Find cancelled"):l(`+${p.contacts.length} Kontakte`,`+${p.contacts.length} contacts`)),D=ut("span","",p.failed&&p.success===0?l(`${p.failed} Legaten fehlgeschlagen`,`${p.failed} envoys failed`):l(`${p.researched} geprüft · ${p.contacts.length} neue Vorschläge`,`${p.researched} checked · ${p.contacts.length} new suggestions`));s.replaceChildren(T,D);const M=p.contacts.slice(0,5),S=I=>{if(y!==h)return;if(I>=M.length){window.setTimeout(()=>{y===h&&(s.hidden=!0)},3e3);return}const k=M[I],U=ut("div","legatio-levelup-name",k.name);U.append(ut("small","",k.skill||l("Neuer Kontaktvorschlag","New contact suggestion"))),s.querySelector(".legatio-levelup-name")?.remove(),s.append(U),window.setTimeout(()=>S(I+1),2400)};S(0)}async function g(p=!1){if(!(c||!p&&Date.now()-i<8e3)){c=!0,i=Date.now();try{const y=await fetch("/api/legatio/results");if(!y.ok)return;const T=await y.json();if(!Array.isArray(T)||!T.length)return;T[0].id!==r&&(r=T[0].id,w(T),(d||Date.now()-Date.parse(T[0].to)<3e4)&&x(T[0])),d=!0}catch{}finally{c=!1}}}function u(p,y,T,D,M){s.hidden||(s.style.left=`${T?Math.max(120,Math.min(D-120,p)):D/2}px`,s.style.top=`${T?Math.max(120,Math.min(M-50,y-35)):M*.45}px`)}return{poll:g,frame:u}}const mn=Math.PI*2,sa={hin:[176,214,255],zurück:[255,216,168]},Qn=[255,228,188],Cn=[198,232,208],t0={ok:[196,240,214],unverändert:[170,186,210],fehler:[226,132,118],übersprungen:null},ho=(e,o)=>`rgba(${e[0]},${e[1]},${e[2]},${Math.max(0,Math.min(1,o)).toFixed(3)})`,Zl={census:{root:46.25,weight:.85,thud:220,drive:2.6,open:1400,body:.85,steel:1},edictum:{root:41.2,weight:1.1,thud:170,drive:4.6,open:2300,body:1.05,steel:.7},legatio:{root:46.25,weight:.6,thud:300,drive:1.7,open:1e3,body:.6,steel:1.5}},Mn=[369.99,440,493.88,554.37,659.26,739.99,880,987.77,1108.73,1318.51,1479.98],rs=[[185,277.18,415.3,440,554.37],[146.83,220,369.99,554.37,659.26],[220,329.63,493.88,554.37,739.99],[164.81,246.94,369.99,415.3,493.88]];class ql{on=localStorage.getItem("mind-universe-ping-sound")!=="aus";ctx=null;out=null;lastBell=0;lastClink=0;unlock(){if(this.on){if(!this.ctx){try{this.ctx=new AudioContext}catch{return}const o=this.ctx,t=o.createGain(),n=o.createDynamicsCompressor(),a=o.createConvolver(),s=o.createGain(),r=Math.floor(o.sampleRate*6),i=o.createBuffer(2,r,o.sampleRate);for(let d=0;d<2;d++){const h=i.getChannelData(d);let w=0;for(let x=0;x<r;x++){const g=x/r;w+=(Math.random()*2-1-w)*(.5*Math.pow(1-g,2)+.03),h[x]=w*Math.pow(1-g,2.6)}}a.buffer=i,s.gain.value=.55,t.gain.value=.8,n.threshold.value=-16,n.ratio.value=5,n.attack.value=.004,n.release.value=.4;const c=o.createGain();c.gain.value=yi(),t.connect(n),t.connect(a),a.connect(s),s.connect(n),n.connect(c),c.connect(o.destination),ki(d=>{const h=o.currentTime,w=c.gain;if(typeof w.cancelAndHoldAtTime=="function")w.cancelAndHoldAtTime(h);else{const x=w.value;w.cancelScheduledValues(h),w.setValueAtTime(x,h)}w.setTargetAtTime(d,h,d<1?Ei:Qi)}),this.out=t}this.ctx.resume()}}toggle(){this.on=!this.on,localStorage.setItem("mind-universe-ping-sound",this.on?"an":"aus"),this.on?this.unlock():this.ctx?.suspend()}ready(){const o=this.ctx;return o&&this.out&&this.on&&o.state==="running"?o:null}tone(o,t,n,a,s=0,r="sine",i=0,c=.012,d){const h=this.ready();if(!h)return;const w=h.currentTime+i,x=h.createOscillator(),g=h.createGain(),u=h.createStereoPanner();x.type=r,x.frequency.setValueAtTime(o,w),t!==o&&x.frequency.exponentialRampToValueAtTime(t,w+a),g.gain.setValueAtTime(0,w),g.gain.linearRampToValueAtTime(n,w+c),g.gain.exponentialRampToValueAtTime(1e-4,w+a),u.pan.value=Math.max(-1,Math.min(1,s)),x.connect(g),g.connect(u),u.connect(d??this.out),x.start(w),x.stop(w+a+.05)}wave(o,t,n=1,a=[0],s=o?"edictum":"census"){const r=this.ready();if(!r)return;const i=Zl[s];s==="edictum"&&a.length===1&&(a=[0,.42]);const c=r.currentTime,d=i.root*n,h=t*.95;this.tone(d*2.2,d*.72,.9*i.weight,h,0,"sine",0,.02);const w=r.createBufferSource(),x=r.createBuffer(1,Math.floor(r.sampleRate*.6),r.sampleRate),g=x.getChannelData(0),u=r.createBiquadFilter(),p=r.createGain();for(let k=0;k<g.length;k++)g[k]=(Math.random()*2-1)*Math.pow(1-k/g.length,3);u.type="lowpass",u.frequency.value=i.thud,p.gain.value=1.1*i.weight,x.getChannelData(0),u.connect(p),p.connect(this.out);for(const k of a){const U=k?r.createBufferSource():w;U.buffer=x,U.connect(u),U.start(c+k),k&&this.tone(d*2,d*.8,.5,4,0,"sine",k,.02)}const y=r.createWaveShaper(),T=new Float32Array(1024),D=r.createBiquadFilter(),M=r.createGain(),S=r.createOscillator(),I=r.createGain();for(let k=0;k<1024;k++){const U=k/511.5-1;T[k]=Math.tanh(U*i.drive)}y.curve=T,D.type="lowpass",D.Q.value=2.2,D.frequency.setValueAtTime(i.open,c),D.frequency.exponentialRampToValueAtTime(i.open*.28,c+1.2),D.frequency.exponentialRampToValueAtTime(110,c+h),M.gain.setValueAtTime(0,c),M.gain.linearRampToValueAtTime(.42*i.body,c+.05),M.gain.setValueAtTime(.42*i.body,c+1.4),M.gain.exponentialRampToValueAtTime(1e-4,c+h),S.frequency.value=.9,I.gain.value=.06,S.connect(I),I.connect(M.gain),S.start(c),S.stop(c+h);for(const[k,U,Y]of[[1,-9,.5],[1,8,.5],[2,-5,.34],[2,6,.34],[3,3,.2],[4,-4,.12]]){const f=r.createOscillator(),b=r.createGain();f.type="sawtooth",f.frequency.setValueAtTime(d*k*1.06,c),f.frequency.exponentialRampToValueAtTime(d*k,c+.5),f.frequency.exponentialRampToValueAtTime(d*k*.94,c+h),f.detune.value=U,b.gain.value=Y*.5,f.connect(b),b.connect(y),f.start(c),f.stop(c+h+.1)}y.connect(D),D.connect(M),M.connect(this.out);for(const[k,U,Y]of[[2.76,.07,6],[5.4,.045,4.5],[8.93,.022,3],[11.34,.012,2.2]])this.tone(d*2*k,d*2*k*.985,U*i.steel,Y,0,"sine",0,.006);if(s==="edictum")for(const[k,U,Y]of[[82.41,.16,.5],[123.47,.12,.7],[164.81,.08,.9]])this.tone(k,k*.995,U,h*.7,-.2,"sawtooth",Y,.9),this.tone(k*1.004,k,U*.8,h*.7,.2,"sawtooth",Y,1.1);if(s==="legatio")for(const[k,U,Y]of[[1.1,.075,-.25],[5.2,.04,.35]])this.tone(277.18,369.99,U,3.4,Y,"triangle",k,1.1),this.tone(415.3,369.99,U*.8,3.6,Y,"sine",k+2.6,.9),this.tone(554.37,554.37,U*.3,5,-Y,"sine",k+.8,1.6)}horizon=null;horizonNear=0;horizonBus=null;blackHole(o){this.horizonNear=o;const t=this.ready();if(!t){this.horizon?.update(0,!1);return}!this.horizon&&o>.005&&(this.horizonBus=t.createGain(),this.horizonBus.gain.value=0,this.horizonBus.connect(this.out),this.horizon=localStorage.getItem("mind-horizon-song")==="1"?new Vl(t,this.horizonBus):new Wl(t,this.horizonBus)),this.horizonBus?.gain.setTargetAtTime(o>.005?1:0,t.currentTime,.1),this.horizon?.update(o,o>.005)}get musicState(){return{ambient:this.mus?.gain.value??0,horizon:this.horizonBus?.gain.value??0,near:this.horizonNear,context:this.ctx?.state??"none"}}mus=null;nextNote=0;nextChord=0;step=0;walk=4;lastBead=0;pad(o,t,n,a){const s=this.ready();if(!s||!this.mus)return;const r=s.currentTime+n,i=s.createGain(),c=s.createStereoPanner();c.pan.value=a,i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(t,r+5.5),i.gain.linearRampToValueAtTime(t*.7,r+12),i.gain.linearRampToValueAtTime(0,r+21);for(const[d,h,w]of[[.9985,"sine",1],[1.0015,"sine",1],[2.001,"triangle",.12]]){const x=s.createOscillator(),g=s.createGain();x.type=h,x.frequency.value=o*d,g.gain.value=w,x.connect(g),g.connect(i),x.start(r),x.stop(r+21.2)}i.connect(c),c.connect(this.mus)}music(o,t){const n=this.ready();if(!n)return;if(!this.mus){const r=n.createGain(),i=n.createBiquadFilter();r.gain.value=0,i.type="lowpass",i.frequency.value=1700,r.connect(i),i.connect(this.out),this.mus=r,this.nextChord=o+1500}if(this.mus.gain.setTargetAtTime(t?1:0,n.currentTime,1.5),!t||(o>=this.nextChord&&(this.nextChord=o+13e3+Math.random()*3e3,rs[this.step++%rs.length].forEach((r,i)=>this.pad(r,(i?.011:.006)/(1+i*.18),i*.8,[0,-.5,.5,-.2,.3][i]??0))),o<this.nextNote))return;this.nextNote=o+4500+Math.random()*7500,this.walk=Math.max(0,Math.min(Mn.length-1,this.walk+(Math.random()<.5?-1:1)*(1+Math.floor(Math.random()*2))));const a=Mn[this.walk],s=(Math.random()-.5)*.9;this.tone(a,a,.011,5,s,"sine",0,.06,this.mus),Math.random()<.4&&this.tone(a*.6674,a*.6674,.008,5,-s,"sine",.7,.08,this.mus)}bead(o,t,n,a,s){if(n-this.lastBead<130)return;this.lastBead=n;const r=Math.floor(o*97)%Mn.length,i=Mn[(r+[0,2,4][Math.floor(Math.random()*3)])%Mn.length],c=.03/(1+s*.07);this.tone(i,i,c,1.6,t,"sine",0,.002),this.tone(i*2.76,i*2.76,c*.2,.5,t,"sine",0,.002),a&&(this.tone(i*1.5,i*1.5,c*.8,1.4,-t,"sine",.24,.002),this.tone(i*1.5*2.76,i*1.5*2.76,c*.16,.45,-t,"sine",.24,.002))}bell(o,t,n){if(n-this.lastBell<160)return;this.lastBell=n;const a=[92.5,110,138.6,164.8,185,207.65],s=a[Math.floor(o*97)%a.length];this.tone(s,s*.98,.05,2.2,t,"sine",0,.03),this.tone(s*2.76,s*2.76,.012,1.2,t)}clink(o,t,n){if(n-this.lastClink<18)return;this.lastClink=n;const a=[1568,1760,2093,2349,2637,3136,3520,4186],s=a[Math.floor(o*211)%a.length]*(1+(o*13%1-.5)*.02);this.tone(s,s,.03,.9,t,"sine",0,.003),this.tone(s*2.4,s*2.4,.008,.35,t,"sine",0,.002)}answer(o,t,n){const a=(n?92.5:123.5)*Math.pow(1.122,Math.min(6,o)*2);this.tone(a,a*.97,.11,1.8,t,"triangle",0,.02),this.tone(a*2.76,a*2.74,.022,1.1,t)}chord(o){o.forEach((t,n)=>this.tone(t,t,.1,6,0,"triangle",n*.18,.4))}}const jl=`#version 300 es
precision highp float;
uniform sampler2D uSky; uniform vec3 uCam, uRight, uUp, uFwd; uniform float uTan, uAspect, uTime, uMax; uniform mat4 uView; uniform vec4 uFront[4]; uniform vec3 uTone;
in vec2 vUv; out vec4 o;
vec2 toScreen(vec3 w) { vec4 v = uView * vec4(w, 1.0); return vec2(v.x / (-v.z * uTan * uAspect), v.y / (-v.z * uTan)) * 0.5 + 0.5; }
void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 rd = normalize(uFwd + uRight * ndc.x * uTan * uAspect + uUp * ndc.y * uTan);
  float tt = abs(rd.y) > 1e-5 ? -uCam.y / rd.y : -1.0;
  if (tt <= 0.0) { o = vec4(0.0); return; }
  vec3 p = uCam + rd * tt; float rho = length(p.xz), ang = atan(p.z, p.x); vec2 dir = p.xz / max(rho, 1e-4);
  float disp = 0.0, press = 0.0, seen = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 F = uFront[i]; if (F.y <= 0.0) continue;
    float wob = 1.0 + 0.011 * sin(ang * 7.0 + uTime * 0.9 + float(i)) + 0.007 * sin(ang * 13.0 - uTime * 1.4) + 0.004 * sin(ang * 31.0 + uTime * 2.2);
    float x = (rho - F.x * wob) / F.z, e = exp(-x * x), tail = x < 0.0 ? exp(x * 0.2) * 0.3 : 0.0;
    disp += F.y * (x * e * 1.6 + tail * sin(x * 1.7));
    press += F.y / F.z * ((1.0 - 2.0 * x * x) * e * 1.6 + tail * 1.7 * cos(x * 1.7));
    seen += abs(x) * e * 1.6 + e + tail;
  }
  float mask = smoothstep(0.015, 0.12, seen) * (1.0 - smoothstep(uMax, uMax * 1.4, rho)) * smoothstep(0.0, 0.06, abs(rd.y));
  if (mask <= 0.001) { o = vec4(0.0); return; }
  vec3 w = vec3(p.x, 0.0, p.z);
  // the colours part a little where the push is strongest, like light through moving glass
  vec3 col = vec3(texture(uSky, toScreen(w - vec3(dir.x, 0.0, dir.y) * disp * 1.07)).r, texture(uSky, toScreen(w - vec3(dir.x, 0.0, dir.y) * disp)).g, texture(uSky, toScreen(w - vec3(dir.x, 0.0, dir.y) * disp * 0.93)).b);
  float k = clamp(press, -0.7, 1.6);
  col *= 1.0 + k * 0.42; col += uTone * max(k, 0.0) * max(k, 0.0) * 0.05;
  o = vec4(col * mask, mask);
}`;function Xl(e){const o=document.createElement("canvas"),t=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;o.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none";const n=(x,g)=>{const u=t.createShader(x);if(t.shaderSource(u,g),t.compileShader(u),!t.getShaderParameter(u,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(u)??"shader");return u},a=t.createProgram();try{if(t.attachShader(a,n(t.VERTEX_SHADER,`#version 300 es
in vec2 aP; out vec2 vUv; void main() { vUv = aP * 0.5 + 0.5; gl_Position = vec4(aP, 0.0, 1.0); }`)),t.attachShader(a,n(t.FRAGMENT_SHADER,jl)),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(a)??"link")}catch(x){return console.warn("Ping-Linse:",x),null}t.useProgram(a);const s=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,s),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);const r=t.getAttribLocation(a,"aP");t.enableVertexAttribArray(r),t.vertexAttribPointer(r,2,t.FLOAT,!1,0,0);const i=t.createTexture();t.bindTexture(t.TEXTURE_2D,i),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0);const c=x=>t.getUniformLocation(a,x),d={cam:c("uCam"),right:c("uRight"),up:c("uUp"),fwd:c("uFwd"),tan:c("uTan"),aspect:c("uAspect"),time:c("uTime"),max:c("uMax"),view:c("uView"),front:c("uFront"),tone:c("uTone")};let h=!1,w=!1;return{canvas:o,get ok(){return!w},draw(x,g,u,p,y){if(!w)try{(o.width!==e.width||o.height!==e.height)&&(o.width=e.width,o.height=e.height),t.viewport(0,0,o.width,o.height),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e);const T=x.matrixWorld.elements;t.uniform3f(d.cam,x.position.x,x.position.y,x.position.z),t.uniform3f(d.right,T[0],T[1],T[2]),t.uniform3f(d.up,T[4],T[5],T[6]),t.uniform3f(d.fwd,-T[8],-T[9],-T[10]),t.uniform1f(d.tan,Math.tan(x.fov*Math.PI/360)),t.uniform1f(d.aspect,x.aspect),t.uniform1f(d.time,p),t.uniform1f(d.max,u),t.uniformMatrix4fv(d.view,!1,x.matrixWorldInverse.elements),t.uniform4fv(d.front,g),t.uniform3f(d.tone,y[0]/255,y[1]/255,y[2]/255),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLES,0,3),h||(h=!0,o.style.display="block")}catch(T){w=!0,console.warn("Ping-Linse:",T),this.hide()}},hide(){h&&(h=!1,o.style.display="none")}}}const o0=(e,o)=>o?[Un("edictum"),l("Chefs entscheiden und Bots arbeiten","Chiefs decide and bots work")]:e==="ultra"?[Un("legatio"),l("Bots recherchieren und finden Kontakte","Bots research and find contacts")]:e==="deep"?[l("Mandatum","Mandate"),l("jeder Bot schickt seine Bots an die Arbeit","every bot sends its bots to work")]:[Un("census"),l("Bots prüfen Fortschritt und nächste Schritte","Bots check progress and next steps")],$l=e=>Ke(Fn[e].name,{ping:"Vox",ultra:"Find",deep:"Mandate"}[e]),Fn={ping:{name:"Vox",dur:13,fronts:[[0,1.2]],reach:1},ultra:{name:"Legatio",dur:12,fronts:[[0,1.15]],reach:1.25},deep:{name:"Mandatum",dur:16,fronts:[[0,1.25],[2.6,.8],[5.2,.55]],reach:1,later:!0}};function _l(){const e=document.getElementById("sky"),o=document.createElement("canvas"),t=o.getContext("2d");o.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none";const n=Xl(e);e.after(o),n&&e.after(n.canvas);const a=document.createElement("style");a.textContent=`
.vox-ui[hidden] { display:none; }
.vox-ui button { font:inherit; color:var(--text); background:var(--panel); border:1px solid color-mix(in srgb,var(--accent) 35%,transparent); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px); cursor:pointer; padding:0; }
.vox-btn { position:fixed; left:50%; top:10px; transform:translateX(-50%); width:46px; height:46px; border-radius:50%; display:grid; place-items:center; font-size:11px !important; font-weight:600 !important; letter-spacing:.14em; text-indent:.14em; transition:border-color .18s, background .18s; }
.vox-btn:hover, .vox-btn.on { border-color:var(--accent); }
.vox-ui .vox-btn.play { border-style:dashed; }
.vox-ui .vox-btn.real { border:1.5px solid #e2b27a; box-shadow:0 0 14px rgba(226,178,122,.35); }
.vox-ui .vox-mode { position:fixed; left:calc(50% + 32px); top:20px; height:26px; padding:0 11px 0 9px; border-radius:13px; display:flex; align-items:center; gap:7px; font-size:11px !important; letter-spacing:.06em; white-space:nowrap; border-style:dashed; opacity:.85; transition:border-color .18s, background .18s, opacity .18s; }
.vox-mode:hover { opacity:1; }
/* the row beside Vox: to the left what the owner does (Audienz, room for more), to the right the showings */
.vox-side { position:fixed; top:20px; display:flex; gap:8px; align-items:center; }
.vox-side.r { left:calc(50% + 32px); } .vox-side.l { right:calc(50% + 32px); flex-direction:row-reverse; }
.vox-ui .vox-side .vox-mode { position:static; }
.vox-ui .vox-pill { height:26px; padding:0 12px; border-radius:13px; font-size:11px !important; letter-spacing:.08em; white-space:nowrap; transition:border-color .18s, background .18s, opacity .18s; }
.vox-ui .vox-pill[hidden] { display:none; }
.vox-ui .vox-pill:hover { border-color:var(--accent); }
.vox-ui .vox-pill.show { border-style:dashed; opacity:.85; } .vox-ui .vox-pill.show:hover { opacity:1; }
.vox-ui .vox-pill.on { border-color:var(--accent); background:color-mix(in srgb,var(--accent) 30%,var(--panel)); opacity:1; }
.vox-mode i { width:7px; height:7px; border-radius:50%; border:1px solid currentColor; opacity:.7; }
.vox-ui .vox-mode.real { border:1.5px solid #e2b27a; color:#f3d6ae; background:color-mix(in srgb,#e2b27a 16%,var(--panel)); opacity:1; }
.vox-mode.real i { background:#e2b27a; border-color:#e2b27a; opacity:1; }
.vox-ui .vox-menu.real .vox-opt:not(:disabled) { border-color:color-mix(in srgb,#e2b27a 70%,transparent); }
.vox-ui .vox-menu .vox-opt.arm { border:1.5px solid #e2b27a; background:color-mix(in srgb,#e2b27a 34%,var(--panel)); z-index:2; }
.vox-opt.arm .vox-tip { opacity:1; transform:translateX(-50%) scaleX(1); border-color:#e2b27a; color:#f3d6ae; }
.vox-btn.on { background:color-mix(in srgb,var(--accent) 30%,var(--panel)); }
.vox-menu { position:fixed; left:50%; top:33px; width:0; height:0; }
.vox-opt { position:absolute; left:-31px; top:-31px; width:62px; height:62px; border-radius:50%; display:grid; place-items:center; font-size:10.5px !important; letter-spacing:.04em; opacity:0; transform:translate(0,0) scale(.4); pointer-events:none; transition:transform .24s cubic-bezier(.2,.9,.3,1.25) var(--d,0s), opacity .18s var(--d,0s), border-color .18s; }
.vox-menu.open .vox-opt { opacity:1; transform:translate(var(--x),var(--y)) scale(1); pointer-events:auto; }
.vox-menu.open .vox-opt:disabled { opacity:.4; cursor:default; }
.vox-opt:not(:disabled):hover { border-color:var(--accent); }
.vox-tip { position:absolute; left:50%; top:calc(100% + 8px); transform:translateX(-50%) scaleX(.85); opacity:0; pointer-events:none; width:max-content; max-width:min(240px,70vw); white-space:normal; text-align:center; padding:8px 13px; border-radius:16px; background:var(--panel); border:1px solid var(--accent); font-size:12.5px; letter-spacing:0; transition:opacity .18s, transform .18s; }
.vox-opt:hover .vox-tip, .vox-opt:focus-visible .vox-tip { opacity:1; transform:translateX(-50%) scaleX(1); }
.vox-line { position:fixed; left:50%; top:64px; transform:translateX(-50%); padding:5px 13px; font-size:12.5px; color:var(--text); background:var(--panel); border:1px solid color-mix(in srgb,var(--accent) 25%,transparent); border-radius:999px; backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px); white-space:nowrap; pointer-events:none; transition:opacity .18s; }
.vox-sound { position:fixed; top:12px; right:14px; width:32px; height:32px; border-radius:50%; display:grid; place-items:center; opacity:.8; transition:right .2s, opacity .18s, border-color .18s; }
.vox-sound:hover { opacity:1; border-color:var(--accent); }
.vox-sound svg { width:17px; height:17px; }
@media(prefers-reduced-motion:reduce) { .vox-opt, .vox-tip { transition:none; } }`,document.head.append(a);const s=document.createElement("div"),r=document.createElement("button"),i=document.createElement("div"),c=document.createElement("div"),d=document.createElement("button");s.className="vox-ui",s.hidden=!0,r.className="vox-btn play",r.type="button",r.textContent="VOX",r.title=Ke("Vox – die Stimme: Census, Edictum oder Legatio aussenden","Vox – the voice: send out Think, Act or Find"),i.className="vox-menu",c.className="vox-line",c.style.display="none",d.className="vox-sound",d.type="button";const h={};[["census",-80,50],["edictum",0,88],["legatio",80,50]].forEach(([m,q,ne],ue)=>{const ie=document.createElement("button"),Be=document.createElement("span");ie.type="button",ie.className="vox-opt",ie.textContent=Un(m),ie.style.setProperty("--x",q+"px"),ie.style.setProperty("--y",ne+"px"),ie.style.setProperty("--d",ue*.04+"s"),Be.className="vox-tip",ie.append(Be),ie.onclick=()=>void Mt(m),i.append(ie),h[m]={b:ie,tip:Be}});const w=document.createElement("div"),x=document.createElement("div");w.className="vox-side l",x.className="vox-side r",s.append(r,i,c,d,w,x),document.body.append(s);const g=Tl(s),u=Kl(s),p=new ql,y='<path d="M4 9.5h3l4-3.5v12l-4-3.5H4z"/>',T=()=>{d.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${y}${p.on?'<path d="M15 9.5a3.5 3.5 0 0 1 0 5M17.6 7a7 7 0 0 1 0 10"/>':'<path d="M4 4l16 16"/>'}</svg>`,d.title=p.on?l("Ton ist an – ausschalten","Sound is on – turn off"):l("Ton ist aus – einschalten","Sound is off – turn on"),d.setAttribute("aria-label",d.title)};d.onclick=()=>{p.toggle(),T()},T(),p.unlock(),document.addEventListener("visibilitychange",()=>{document.hidden||p.unlock()}),window.addEventListener("focus",()=>p.unlock());const D=document.createElement("button"),M=document.createElement("button"),S=document.createElement("div");D.type=M.type="button",D.className=M.className="vox-sound",S.hidden=!0,S.style.cssText="position:fixed;top:52px;max-width:min(420px,85vw);max-height:65vh;overflow:auto;padding:14px;border:1px solid var(--accent);border-radius:12px;background:var(--panel);color:var(--text);font-size:12px;white-space:pre-wrap;z-index:30",s.append(D,M,S);const I=m=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+m+"</svg>";let k=null;const U=()=>{D.innerHTML=I(k==="night"?'<path d="M20 15A8 8 0 0 1 9 4a8 8 0 1 0 11 11Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>'),D.title=k===null?Ke("Legatio-Lesemodus nicht verfügbar","Find reading mode not available"):k==="day"?Ke("Legatio: Haiku API – auf Qwen wechseln","Find: Haiku API – switch to Qwen"):Ke("Legatio: Qwen – auf Haiku API wechseln","Find: Qwen – switch to Haiku API"),D.setAttribute("aria-label",D.title),D.disabled=k===null},Y=async()=>{try{const m=await fetch("/api/legatio/reader-mode");if(!m.ok)throw Error();k=(await m.json()).mode==="night"?"night":"day"}catch{k=null}U()};U(),Y(),D.onclick=async()=>{if(k){D.disabled=!0;try{if(!(await fetch("/api/legatio/reader-mode",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:k==="day"?"night":"day"})})).ok)throw Error();await Y()}catch{D.title=l("Umschaltung fehlgeschlagen","Switching failed"),D.disabled=!1}}},M.innerHTML=I('<path d="M4 19h16M6 15v-4m6 4V5m6 10V9"/>'),M.title=l("KI-Verbrauch der letzten 24 Stunden","AI usage of the last 24 hours"),M.setAttribute("aria-label",M.title),M.onclick=async()=>{if(S.hidden=!S.hidden,S.hidden)return;S.textContent=l("Lade Verbrauch …","Loading usage …");const m=ue=>Math.abs(ue.high-ue.low)<.005?"$"+ue.low.toFixed(2):"$"+ue.low.toFixed(2)+"–"+ue.high.toFixed(2),q=ue=>Math.round(ue/1e3).toLocaleString(l("de-DE","en-US"))+"k",ne=ue=>ue.tok.in+ue.tok.cacheRead+ue.tok.cw5m+ue.tok.cw1h+ue.tok.cwUnknown;try{const ue=await fetch("/api/usage/24h");if(!ue.ok)throw Error();const ie=await ue.json(),Be=ie.byModel,Pe=new Date(Date.now()-864e5).toISOString().slice(0,10);let me=null;try{const A=await fetch("/api/usage/reconcile?day="+Pe);A.ok&&(me=await A.json())}catch{}const qe=[l("KI-Verbrauch · letzte 24 Stunden","AI usage · last 24 hours"),"",l("Abo (nicht extra bezahlt): ","Subscription (not paid extra): ")+q(ne(Be.abo))+l(" Token rein, "," tokens in, ")+q(Be.abo.tok.out)+l(" raus"," out"),l("  API-Gegenwert: ","  API equivalent: ")+m(Be.abo.aboValue)+l(" (theoretisch)"," (theoretical)"),l("API-Schlüssel (wird abgerechnet): ","API key (billed): ")+q(ne(Be.api))+l(" rein, "," in, ")+q(Be.api.tok.out)+l(" raus"," out"),l("  Listenpreis: ","  List price: ")+m(Be.api.apiCost),l("Abgerechnet laut Anthropic (","Billed according to Anthropic (")+Pe+" UTC): "+(me&&me.billed!==null?"$"+me.billed.toFixed(2)+" → "+me.status:l("nicht abgeglichen","not reconciled")+(me?" – "+me.note:"")),...Be.total.unpriced||Be.total.incomplete?[l("Unbekannt (nicht 0): ","Unknown (not 0): ")+Be.total.unpriced+l(" ohne Preis, "," without price, ")+Be.total.incomplete+l(" ohne vollständige Daten"," without complete data")]:[],...Be.total.legacy?[Be.total.legacy+l(" Alteinträge: Cache-Laufzeit unbekannt → Spanne"," old entries: cache lifetime unknown → range")]:[],...Be.cliUsdCumulativeIgnored?[l("Ignoriert: CLI-Kostenangabe $","Ignored: CLI cost figure $")+Be.cliUsdCumulativeIgnored.toFixed(2)+l(" (je Sitzung kumuliert)"," (cumulative per session)")]:[],"",l("Nach Runde:","By round:"),...ie.byRound.map(A=>"  "+A.key+" · "+A.runs+l(" Läufe · Abo "," runs · subscription ")+m(A.aboValue)+" · API "+m(A.apiCost)),"",l("Nach Bot (Top 10):","By bot (top 10):"),...ie.byBot.slice(0,10).map(A=>"  "+A.key+" · "+A.runs+l(" Läufe · Abo "," runs · subscription ")+m(A.aboValue)+" · API "+m(A.apiCost)+(A.unpriced?" · "+A.unpriced+l(" ohne Preis"," without price"):"")),"",l("Nach Modell und Weg:","By model and route:"),...Be.groups.map(A=>"  "+A.key+" · "+A.runs+l(" Läufe · "," runs · ")+q(ne(A)+A.tok.out)+l(" Token · "," tokens · ")+(A.key.startsWith("abo")?l("Gegenwert ","Equivalent ")+m(A.aboValue):A.key.startsWith("api")?l("Kosten ","Cost ")+m(A.apiCost):l("Preis unbekannt","Price unknown")))];S.textContent=qe.join(`
`)}catch{S.textContent=l("Verbrauch nicht verfügbar.","Usage not available.")}};const f=()=>p.unlock();window.addEventListener("pointerdown",f),window.addEventListener("keydown",f);const b=document.createElement("canvas");b.width=b.height=64;{const m=b.getContext("2d"),q=m.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,"rgba(255,255,255,1)"),q.addColorStop(.18,"rgba(255,255,255,0.55)"),q.addColorStop(.5,"rgba(255,255,255,0.12)"),q.addColorStop(1,"rgba(255,255,255,0)"),m.fillStyle=q,m.fillRect(0,0,64,64)}const B=new Map,R=m=>{const q=m.join();let ne=B.get(q);if(!ne){ne=document.createElement("canvas"),ne.width=ne.height=64;const ue=ne.getContext("2d");ue.drawImage(b,0,0),ue.globalCompositeOperation="source-in",ue.fillStyle=ho(m,1),ue.fillRect(0,0,64,64),B.set(q,ne)}return ne},H=(m,q,ne,ue,ie)=>{ie<=.01||ne<=0||(t.globalAlpha=Math.min(1,ie),t.drawImage(R(ue),m-ne,q-ne,ne*2,ne*2))};let O=!0,ee=!1,ge=!1,E=null,v="",Q=!0,F=0,N=new Set,J=new Set,L=[];const $=[],he=[],ye=[],se=new Set;let xe=null,Z=null,ve=null;const ae=new Float32Array(16);let ke=!1,Qe=1,Ye=sa.hin;const et=(m,q)=>{const ne=m.bodies[q];for(let ue=ne.path.length-2;ue>=0;ue--){const ie=m.byId.get(ne.path[ue].id);if(ie!==void 0&&(m.bodies[ie].node.isBot||ie===0))return ie}return 0},nt=m=>(xe?xe.screen[m*4]/Math.max(1,xe.w)*2-1:0)*.8,Ne=m=>m?.kind&&Fn[m.kind]?m.kind:"ping";function io(m,q){const ne=m?.phase?m.id+":"+m.phase:"",ue=ne!==v,ie=xe?.u,Be=Ne(m),Pe=Fn[Be];if(ue){const C=Q&&!ee;if(v=ne,N=new Set(C&&m?Object.keys(m.done):[]),J=new Set(C&&m?m.running:[]),m&&!C&&(m.phase==="hin"||m.phase==="zurück")){const V=m.phase==="zurück";L=Pe.fronts.map(([P,W],K)=>({t0:q+P*1e3,dur:Pe.dur,back:V,amp:W,reach:Pe.reach,rings:Be==="ultra"&&!V&&K===0})),se.clear(),ve={word:o0(Be,V)[0],t0:q},p.wave(V,Pe.dur,Be==="deep"?.75:1,Pe.fronts.map(P=>P[0]),Be==="ultra"?"legatio":V?"edictum":"census")}m&&!C&&m.phase==="lage"&&p.chord([46.25,69.3,92.5,138.6]),m&&!C&&m.phase==="fertig"&&p.chord([46.25,92.5,116.54,138.6,185]),F=m&&(m.phase==="fertig"||m.phase==="abgebrochen")?C?0:q+9e3:1/0}if(Q=!1,E=m?.phase?m:null,!E||!ie)return;const me=E.phase==="zurück",qe=L.length?Math.max(0,L[0].t0+L[0].dur*1e3-q):0;for(const C of E.running)if(!J.has(C)){const V=ie.byId.get(C);if(V===void 0||!(me||Be==="deep")||!ie.bodies[V].node.isBot)continue;$.push({t0:q+qe,dur:1300,from:et(ie,V),to:V,col:sa.zurück})}J=new Set(E.running);let A=0;for(const[C,V]of Object.entries(E.done))if(!N.has(C)){N.add(C);const P=ie.byId.get(C),W=t0[V];if(P===void 0||!W)continue;const K=!ie.bodies[P].node.isBot,we=q+qe+(K?A++%40*22:A++%6*90),re=(oe,Me)=>{he.push({t0:Me,body:oe,col:[226,240,255]});const j=(xe?.reach??700)*.05;for(let _=0;_<5;_++){const pe=_/5*mn+oe*1.7,de=j*(.6+.5*(Math.sin(oe*12.9+_*78.2)*43758.5%1+1)%1);ye.push({t0:Me+250+_*130,body:oe,off:[Math.cos(pe)*de,Math.sin(pe*2.3+oe)*de*.25,Math.sin(pe)*de]})}};if(K&&Be==="ultra"){re(P,we);continue}if(Be==="ultra"){he.push({t0:we,body:P,col:W}),$.push({t0:we,dur:2e3,from:P,to:0,col:W});continue}he.push({t0:we,body:P,col:K?[226,240,255]:W,small:K}),$.push({t0:we,dur:2e3,from:P,to:K?0:et(ie,P),col:K?[214,232,255]:W,thin:K})}}async function ro(){if(!(ee||Z||document.hidden))try{const m=await fetch("/api/ping"),q=m.ok?await m.json():null;if(ee||Z)return;ge=!!q?.legatio,io(q,performance.now()),g.update(q),u.poll()}catch{}}ro(),setInterval(()=>void ro(),2500);const ot=new Map,Qt=new Map;let lo=!0;async function xt(){if(!document.hidden)try{const m=await fetch("/api/bot/runs");if(!m.ok)return;const q=await m.json(),ne=performance.now(),ue=xe?.u,ie=new Map(Qt),Be=new Map;for(const me of q)me.status==="läuft"&&ie.set(me.nodeId,me.from),Be.set(me.nodeId,me.status);const Pe=E&&(E.phase==="hin"||E.phase==="zurück");if(ue&&!lo&&!Pe){for(const[me,qe]of ie)if(!ot.has(me)){const A=ue.byId.get(me);if(A===void 0)continue;const C=qe&&qe!=="owner"?ue.byId.get(qe)??et(ue,A):0;C!==A&&$.push({t0:ne,dur:1400,from:C,to:A,col:Cn})}for(const me of ot.keys())if(!ie.has(me)){const qe=ue.byId.get(me),A=ot.get(me),C=A&&A!=="owner"?ue.byId.get(A):void 0;if(qe===void 0)continue;const V=Be.get(me)==="fehlgeschlagen"?t0.fehler:t0.ok;C!==void 0&&C!==qe?($.push({t0:ne,dur:1600,from:qe,to:C,col:V}),he.push({t0:ne+1600,body:C,col:V})):he.push({t0:ne,body:qe,col:V})}}ot.clear();for(const[me,qe]of ie)ot.set(me,qe);lo=!1}catch{}}xt(),setInterval(()=>void xt(),4e3);function qt(m,q,ne=20){Qt.set(m,q),xt(),window.setTimeout(()=>{Qt.delete(m),xt()},ne*1e3)}function yo(m="ping",q="hin"){const ne=xe?.u;if(!ne||!Fn[m])return;Z&&clearInterval(Z.timer),ee=!0;const ue=ne.bodies.filter(we=>we.node.isBot),ie={},Be=Fn[m];for(const we of ue)ie[we.id]=we.path.slice(0,-1).filter(re=>{const oe=ne.byId.get(re.id);return oe!==void 0&&ne.bodies[oe].node.isBot}).length;const Pe=Math.max(0,...Object.values(ie)),me=Array.from({length:Pe+1},(we,re)=>ue.filter(oe=>ie[oe.id]===re).map(oe=>oe.id)).filter(we=>we.length);if(m==="ultra"){const we=ne.bodies.filter(oe=>oe.kind==="person"&&!oe.node.isBot),re=we.filter((oe,Me)=>Me%Math.max(1,Math.floor(we.length/20))===0).slice(0,20);me.length=0;for(const oe of Object.keys(ie))delete ie[oe];for(const oe of re)ie[oe.id]=0;re.length&&me.push(re.map(oe=>oe.id))}const qe="demo-"+Date.now(),A=m==="deep"?5200:3400,C=performance.now(),V=Be.dur*1e3*.75,P=(we,re,oe)=>{const Me=Math.max(0,oe-V),j=Math.min(re.length-1,Math.floor(Me/A)),_={},pe=[];return re.forEach((de,Ce)=>de.forEach((Te,He)=>{const Je=Math.abs(Math.sin(He*12.9898+Ce*78.233)*43758.5453)%1,Ee=Ce*A+A*(.35+.6*Je);Me>=Ee?_[Te]=Je<.55?"ok":Je<.93?"unverändert":"fehler":oe>0&&Ce===j&&pe.push(Te)})),{id:qe,kind:m,phase:we,levels:re,level:j,depth:ie,running:pe,done:_}},W=q==="hin"?[...me].reverse():me,K=V+me.length*A+600;Z={t0:C,timer:window.setInterval(()=>{const we=performance.now()-C,re=performance.now();if(we<K){io(P(q,W,we),re);return}io({id:qe,kind:m,phase:q==="hin"&&m!=="ultra"?"lage":"fertig",levels:W,level:W.length-1,depth:ie,running:[],done:{}},re),clearInterval(Z.timer),Z=null},120)}}const ct=document.createElement("button");ct.type="button",x.appendChild(ct);function ko(){Z&&(clearInterval(Z.timer),Z=null),ee=!1,E=null,v="",Q=!0,ro()}function jt(m){O=m,ee&&ko(),ct.className="vox-mode"+(O?"":" real"),ct.innerHTML=`<i></i>${O?l("Vorführung","Demo"):l("Echt","Live")}`,ct.title=O?l("Vorführung: VOX spielt den Ablauf nur vor, es wird kein Bot gestartet. Klick schaltet auf echt.","Demo: VOX only plays the course, no bot is started. A click switches to live."):l("Echt: VOX startet wirklich Bot-Läufe. Klick schaltet zurück auf Vorführung.","Live: VOX really starts bot runs. A click switches back to demo."),r.classList.toggle("play",O),r.classList.toggle("real",!O),i.classList.toggle("real",!O),i.classList.contains("open")&&Ie(!0)}ct.onclick=()=>{jt(!O),Bt(O?Ke("Vorführung: es wird kein Bot gestartet.","Demo: no bot is started."):Ke("Echt: Census, Edictum und Legatio starten jetzt wirklich Bot-Läufe.","Live: Think, Act and Find now really start bot runs."))};let St=null;const Bt=m=>{St={text:m,until:performance.now()+7e3}},Ut=document.createElement("button");Ut.type="button",Ut.className="vox-pill show",Ut.textContent=l("Arbeit","Work"),Ut.title=l("Vorführung: zeigt, wie es aussieht und klingt, wenn Bots arbeiten und miteinander reden – mit viel Betrieb im Quant. Es wird kein Bot gestartet.","Demo: shows what it looks and sounds like when bots work and talk to each other – with a lot going on in Quant. No bot is started."),x.appendChild(Ut);let Ct=[];function G(){for(const m of Ct)clearTimeout(m);Ct=[],Qt.clear(),xt(),Ut.classList.remove("on")}function ce(){if(Ct.length)return G(),Bt(Ke("Vorführung Arbeit beendet.","Work demo ended.")),!1;const m=xe?.u;if(!m)return!1;const q=P=>!!P.node.isBot,ne=m.bodies.filter(q),ue=m.byId.get("quant")??m.bodies.findIndex(P=>/quant/i.test(P.node.title)),ie=ue>=0?m.bodies[ue]:null,Be=ie?ne.filter(P=>P.path.some(W=>W.id===ie.id)):[],Pe=(Be.length>=3?Be:ne).slice(0,14),me=ne.filter(P=>!Pe.includes(P));if(Pe.length<2)return Bt(Ke("Vorführung Arbeit: hier gibt es zu wenige Bots.","Work demo: there are too few bots here.")),!1;const qe=(P,W)=>{Ct.push(window.setTimeout(W,P))},A=(P,W,K,we)=>{qe(P,()=>{Qt.set(W,K),xt()}),qe(P+we*1e3,()=>{Qt.delete(W),xt()})},C=P=>P[Math.floor(Math.random()*P.length)];Ut.classList.add("on"),Bt(Ke(`Vorführung · Arbeit: erst einzelne Bots, dann viel Hin und Her im ${ie&&Be.length>=3?ie.node.title:"Baum"}. Es wird nichts gestartet.`,`Demo · Work: first single bots, then a lot of back and forth in ${ie&&Be.length>=3?ie.node.title:"the tree"}. Nothing is started.`));const V=me.length?me:Pe;A(400,C(V).id,void 0,9),A(2200,C(V).id,void 0,8),A(5e3,Pe[0].id,void 0,6);for(let P=1;P<Math.min(5,Pe.length);P++)A(6500+P*500,Pe[P].id,Pe[0].id,5+Math.random()*3);for(let P=1e4;P<31e3;P+=(P>14e3&&P<26e3?650:1300)*(.7+Math.random()*.6)){const W=C(Pe);let K=C(Pe);K===W&&(K=Pe[(Pe.indexOf(W)+1)%Pe.length]),A(P,W.id,K.id,3.5+Math.random()*4)}return me.length&&A(17e3,Pe[0].id,C(me).id,6),qe(37e3,()=>{G(),Bt(Ke("Vorführung Arbeit: zu Ende.","Work demo: finished."))}),!0}Ut.onclick=()=>{p.unlock(),ce()};const le=()=>E?.phase==="hin"||E?.phase==="zurück",Ae=()=>E?.phase==="lage"||!!E&&Ne(E)==="ultra"&&!le();function Ie(m){if(tt(),m){const q=O?l(" (Vorführung, es wird kein Bot gestartet)"," (demo, no bot is started)"):"",ne=(ue,ie,Be)=>{h[ue].b.disabled=!ie,h[ue].tip.textContent=Be};ne("census",!le(),le()?Ke("Es läuft gerade ein Durchgang.","A round is running right now."):Ke("Census · Denken: Ziele, Ergebnisse und nächste Schritte prüfen, von unten nach oben"+(O?q:" – startet einen Lauf je Bot"),"Think: check goals, results and next steps, from the bottom up"+(O?q:" – starts one run per bot"))),ne("edictum",O?!le():Ae(),!O&&!Ae()?Ke("Edictum: erst nach einem Census, wenn die Lage bei dir liegt.","Act: only after a Think round, once the picture is with you."):Ke("Edictum · Handeln: Chefs entscheiden, Bots führen Aufträge aus – auch ohne neue Vorgaben"+q,"Act: chiefs decide, bots carry out tasks – even without new instructions"+q)),ne("legatio",(O||ge)&&!le(),le()?Ke("Es läuft gerade ein Durchgang.","A round is running right now."):O?Ke("Legatio · Finden: Kontakt-Bots recherchieren und erweitern dein Netzwerk"+q,"Find: contact bots research and grow your network"+q):ge?Ke("Legatio · Finden: Kontakt-Bots recherchieren und erweitern dein Netzwerk – startet die Legaten","Find: contact bots research and grow your network – starts the envoys"):Ke("Legatio: der Server kann sie noch nicht. In der Vorführung ist sie frei.","Find: the server cannot do it yet. In the demo it is available."))}i.classList.toggle("open",m),r.classList.toggle("on",m)}r.onclick=()=>{p.unlock(),Ie(!i.classList.contains("open"))},jt(!0),window.addEventListener("pointerdown",m=>{i.classList.contains("open")&&!s.contains(m.target)&&Ie(!1)}),window.addEventListener("keydown",m=>{m.key==="Escape"&&Ie(!1)});let Se=null;const tt=()=>{Se&&(clearTimeout(Se.timer),h[Se.what].b.classList.remove("arm"),Se=null)};async function Mt(m){if(p.unlock(),O){Ie(!1),yo(m==="legatio"?"ultra":"ping",m==="edictum"?"zurück":"hin");return}if(!(m==="legatio"&&!ge)){if(!Se||Se.what!==m||performance.now()>Se.until){tt(),Se={what:m,until:performance.now()+6e3},h[m].b.classList.add("arm");const q=xe?.u.bodies.filter(ne=>ne.node.isBot).length??0;h[m].tip.textContent=m==="census"?l(`Echt starten? Noch ein Klick, und ${q||"alle"} Bots laufen los.`,`Start for real? One more click and ${q||"all"} bots set off.`):m==="edictum"?Un("edictum")+l(" starten? Noch ein Klick, und die Chefs führen die Arbeitsrunde an."," – start? One more click and the chiefs lead the work round."):l("Echt starten? Noch ein Klick, und fünf Legaten suchen im Netz (Haiku-Läufe mit Websuche).","Start for real? One more click and five envoys search the web (Haiku runs with web search)."),Se.timer=window.setTimeout(()=>{i.classList.contains("open")?Ie(!0):tt()},6e3);return}tt(),Ie(!1);try{const q=await fetch("/api/ping",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(m==="legatio"?{action:"start",kind:"ultra"}:{action:m==="census"?"start":"back"})}),ne=await q.json();ne.text?Bt(Ke(ne.text,ne.text)):q.ok||Bt(Ke("Das ging nicht.","That did not work.")),Q=!1,ro()}catch{Bt(Ke("Keine Verbindung zum Mind-Server.","No connection to the Mind server."))}}}window.addEventListener("hashchange",()=>{/ping-demo/.test(location.hash)&&!O&&jt(!0)}),window.universePing={play:yo,openMenu:Ie,work:qt,showWork:ce,mode:m=>jt(m),get state(){return{kind:Ne(E),demo:O,phase:E?.phase??null,level:E?.level??0,running:E?.running.length??0,done:E?Object.keys(E.done).length:0,waves:L.length,sparks:$.length,bursts:he.length,born:ye.length,sound:p.on,music:p.musicState,lens:n?n.ok:!1}}};const ze=new Ge,ht=new Ge,Ze=getComputedStyle(document.documentElement).getPropertyValue("--label-font").trim()||"system-ui, sans-serif";let Xe=!1,Eo="";function Xt(m,q,ne,ue,ie,Be=0){if(ie<=.004||q<=0)return;const Pe=144,me=m.camera.position;t.beginPath();let qe=!1;for(let A=0;A<=Pe;A++){const C=A/Pe*mn,V=Be?1+.011*Math.sin(C*7+Be*.9)+.007*Math.sin(C*13-Be*1.4)+.004*Math.sin(C*31+Be*2.2):1,P=Math.cos(C)*q*V,W=Math.sin(C)*q*V;if((P-me.x)*ht.x+(0-me.y)*ht.y+(W-me.z)*ht.z<m.camera.near){qe=!1;continue}ze.set(P,0,W).project(m.camera);const K=(ze.x*.5+.5)*m.w,we=(.5-ze.y*.5)*m.h;qe?t.lineTo(K,we):(t.moveTo(K,we),qe=!0)}t.globalAlpha=1,t.strokeStyle=ho(ue,ie),t.lineWidth=ne,t.stroke()}const rt=(m,q)=>m.screen[q*4+2]>0?[m.screen[q*4],m.screen[q*4+1],m.screen[q*4+3]]:null,at=(m,q,ne)=>q*m.reach*1.3*(1-Math.pow(1-ne/1.25,1.7)),qo=(m,q,ne)=>{const ue=Math.min(1,Math.max(0,ne/(q*m.reach*1.3)));return 1.25*m.dur*(1-Math.pow(1-ue,1/1.7))};let An=0;function un(m){xe=m,ke=!1;const q=m.now,ne=q/1e3;u.frame(m.screen[0],m.screen[1]-Math.max(0,m.screen[3]),m.screen[2]>0,m.w,m.h);const ue=Ci(),ie=Mi();let Be=0;if(m.on&&ue.visiting&&ue.enabled&&!ie&&m.centreSize){const j=Math.hypot(m.camera.position.x-m.P[0],m.camera.position.y-m.P[1],m.camera.position.z-m.P[2])/m.centreSize;Be=1-Math.max(0,Math.min(1,Math.log(Math.max(j,4)/4)/Math.log(32/4)))}p.blackHole(Be),p.music(q,m.on&&ue.enabled&&!ie&&!ue.visiting);{const j=Math.min(.1,Math.max(0,(q-An)/1e3));An=q;const _=E&&(E.phase==="hin"||E.phase==="zurück")?2:0,pe=ot.size+_;if(m.on&&pe>0){const de=.42/(1+pe*.05);for(const[Ce,Te]of ot)if(Math.random()<de*j*(Te&&Te!=="owner"?1.5:1)){const He=m.u.byId.get(Ce);let Je=0;for(let Ee=0;Ee<Ce.length;Ee++)Je=(Je*31+Ce.charCodeAt(Ee))%9973;p.bead(Je/9973,He===void 0?0:nt(He),q,!!Te&&Te!=="owner",pe)}_&&Math.random()<de*_*j&&p.bead(Math.random(),Math.random()*1.4-.7,q,!1,pe)}}E&&q>F&&(E=null,ee&&ko());const Pe=m.on&&(!!E||!!ve||ot.size>0||ye.length>0||L.length>0||$.length>0||he.length>0);s.hidden===m.on&&(s.hidden=!m.on),St&&q>St.until&&(St=null);const me=E,qe=i.classList.contains("open");let A=St?.text??"";if(!A&&me){const j=$l(Ne(me)),_=me.levels.reduce((de,Ce)=>de+Ce.length,0),pe=Object.keys(me.done).length;A=(ee?l("Vorführung · ","Demo · "):"")+(me.phase==="lage"?"":me.phase==="fertig"?l(`${j} · fertig`,`${j} · done`):me.phase==="abgebrochen"?l(`${j} · abgebrochen`,`${j} · cancelled`):l(`${[...new Set([j,...o0(Ne(me),me.phase==="zurück")])].join(" · ")} · Ebene ${Math.min(me.level+1,me.levels.length)}/${me.levels.length} · ${pe}/${_}`,`${[...new Set([j,...o0(Ne(me),me.phase==="zurück")])].join(" · ")} · level ${Math.min(me.level+1,me.levels.length)}/${me.levels.length} · ${pe}/${_}`))}if((!A||!St&&me?.phase==="lage")&&ot.size){const j=A?A+" · ":"",_=[...ot].map(([pe,de])=>{const Ce=m.u.byId.get(pe),Te=de&&de!=="owner"?m.u.byId.get(de):void 0;return Ce===void 0?"":(Te!==void 0&&Te!==Ce?m.u.bodies[Te].node.title+" ↔ ":"")+m.u.bodies[Ce].node.title}).filter(Boolean);A=_.length>3?l(`${j}${_.length} Bots arbeiten`,`${j}${_.length} bots working`):_.length?`${j}${_.join(", ")} ${_.length>1?l("arbeiten","are working"):l("arbeitet","is working")}`:A}A!==Eo&&(Eo=A,c.textContent=A);const C=!!A&&!qe;C!==(c.style.display!=="none")&&(c.style.display=C?"":"none");const V=document.getElementById("card"),P=V&&!V.hidden?V.offsetWidth+24:14;if(d.dataset.r!==String(P)&&(d.dataset.r=String(P),d.style.right=P+"px",D.style.right=P+40+"px",M.style.right=P+80+"px",S.style.right=P+"px"),Pe!==Xe&&(Xe=Pe,o.style.display=Pe?"block":"none"),!Pe)return;const W=Math.min(window.devicePixelRatio||1,2),K=Math.round(m.w*W),we=Math.round(m.h*W);(o.width!==K||o.height!==we)&&(o.width=K,o.height=we),t.setTransform(W,0,0,W,0,0),t.clearRect(0,0,m.w,m.h),t.globalCompositeOperation="lighter",t.lineCap="round",t.lineJoin="round";const re=m.u.bodies.length,oe=rt(m,0);if(m.camera.getWorldDirection(ht),ae.fill(0),L=L.filter(j=>q-j.t0<j.dur*1250),L.forEach((j,_)=>{const pe=(q-j.t0)/1e3/j.dur;if(pe<0)return;const de=sa[j.back?"zurück":"hin"],Ce=at(j,m.reach,pe),Te=Math.min(1,pe*10)*Math.pow(Math.max(0,1-pe/1.25),.7)*j.amp,He=!!n?.ok;_<4&&(ae.set([Ce,m.reach*.03*Te,m.reach*(.034+.03*pe),0],_*4),ke=!0,Qe=m.reach*j.reach*1.4,Ye=de),Xt(m,Ce,1,[255,255,255],(He?.2:.7)*Te,ne+_),Xt(m,Ce,He?9:16,de,(He?.035:.12)*Te,ne+_);for(let Ee=0;Ee<90;Ee++){const je=Math.abs(Math.sin(Ee*127.1+_*17+Math.floor(ne*7+Ee*.37)*311.7)*43758.5453)%1,st=je*7919%1,Lt=Ee/90*mn+je*.6,At=Ce*(1.004-st*.07);ze.set(Math.cos(Lt)*At,(je-.5)*m.reach*.02,Math.sin(Lt)*At),!((ze.x-m.camera.position.x)*ht.x+(ze.y-m.camera.position.y)*ht.y+(ze.z-m.camera.position.z)*ht.z<m.camera.near)&&(ze.project(m.camera),H((ze.x*.5+.5)*m.w,(.5-ze.y*.5)*m.h,1.6+st*3.2,je>.5?[255,255,255]:de,Te*(1-st)*.75))}!m.blackHole&&oe&&pe<.25&&H(oe[0],oe[1],Math.max(70,oe[2]*11)*(1+pe*5),de,Math.pow(1-pe/.25,2)*.7*j.amp);const Je=pe*j.dur;for(let Ee=1;Ee<re;Ee++){if(m.screen[Ee*4+2]<=0)continue;const je=Math.hypot(m.P[Ee*3],m.P[Ee*3+2]);if(je>m.reach*j.reach*1.3)continue;const st=Je-qo(j,m.reach,je);if(st<0||st>2.6)continue;const Lt=Math.exp(-st*2)*Math.min(1,j.amp),At=m.u.bodies[Ee],jo=m.screen[Ee*4+3];H(m.screen[Ee*4],m.screen[Ee*4+1],Math.max(At.node.isBot?8:4,jo*2.4)*(1+Lt),de,Lt*(At.node.isBot?.9:.5)),_===0&&At.node.isBot&&!se.has(Ee)&&(se.add(Ee),p.bell(At.seed,nt(Ee),q)),j.rings&&At.kind==="person"&&!At.node.isBot&&!se.has(Ee)&&(se.add(Ee),he.push({t0:q,body:Ee,col:[226,240,255],small:!0}))}}),ve){const j=(q-ve.t0)/4200;if(j>=1)ve=null;else{const _=Math.min(1,j/.05),pe=_*(j<.6?1:Math.pow(1-(j-.6)/.4,2)),de=1+.5*Math.pow(1-_,2)+.06*j,Ce=oe?oe[0]:m.w/2,Te=oe?oe[1]-Math.max(30,oe[2]*2.2)-16:m.h*.3,He=Math.max(13,Math.min(22,m.w/60))*de;t.globalAlpha=pe,t.font=`600 ${He.toFixed(1)}px ${Ze}`,t.textAlign="center",t.textBaseline="alphabetic",t.letterSpacing=`${(He*(.42+.25*j)).toFixed(1)}px`,t.shadowColor="rgba(190,215,255,0.9)",t.shadowBlur=18*(1.4-j),t.fillStyle="#fff",t.fillText(ve.word.toUpperCase(),Ce+He*.2,Te),t.shadowBlur=0,t.letterSpacing="0px"}}if(!m.blackHole&&E?.phase==="lage"&&oe&&H(oe[0],oe[1],Math.max(46,oe[2]*7)*(1+.08*Math.sin(ne*1.3)),[255,232,196],.34+.12*Math.sin(ne*1.3)),E&&(E.phase==="hin"||E.phase==="zurück")){const j=sa[E.phase];if(!(L.length>0&&q-L[0].t0<L[0].dur*900))for(const pe of E.running){const de=m.u.byId.get(pe),Ce=de===void 0?null:rt(m,de);if(!Ce||de===void 0)continue;const Te=.5+.5*Math.sin(ne*3.4+m.u.bodies[de].seed*40);if(!m.u.bodies[de].node.isBot){H(Ce[0],Ce[1],Math.max(5,Ce[2]*2.4)*(1+.3*Te),[226,240,255],.25+.3*Te);continue}H(Ce[0],Ce[1],Math.max(11,Ce[2]*3.2)*(1.1+.25*Te),j,.4+.3*Te),t.globalAlpha=1,t.strokeStyle=ho(j,.25+.3*Te),t.lineWidth=1.2,t.beginPath(),t.arc(Ce[0],Ce[1],Math.max(8,Ce[2]*1.5)+3+2*Te,0,mn),t.stroke()}}const Me=E&&(E.phase==="hin"||E.phase==="zurück")?E.running:null;for(const[j,_]of ot){if(Me?.includes(j))continue;const pe=m.u.byId.get(j),de=pe===void 0?null:rt(m,pe);if(!de||pe===void 0)continue;const Ce=ne*1.6+m.u.bodies[pe].seed*40,Te=.5+.5*Math.sin(Ce),He=Math.max(13,de[2]*1.7)+5;H(de[0],de[1],Math.max(30,de[2]*3.8)*(1.05+.25*Te),Cn,.5+.3*Te);const Je=_&&_!=="owner"?m.u.byId.get(_):void 0,Ee=Je===void 0||Je===pe?null:rt(m,Je);if(Ee){const je=de[0]-Ee[0],st=de[1]-Ee[1],Lt=Math.hypot(je,st)||1,At=(de[0]+Ee[0])/2-st*.18,jo=(de[1]+Ee[1])/2+je*.18-Lt*.06,Ha=$t=>{const Gt=1-$t;return[Gt*Gt*Ee[0]+2*Gt*$t*At+$t*$t*de[0],Gt*Gt*Ee[1]+2*Gt*$t*jo+$t*$t*de[1]]};t.globalAlpha=1,t.lineWidth=1.8,t.strokeStyle=ho(Qn,.6+.2*Te),t.beginPath(),t.moveTo(Ee[0],Ee[1]),t.quadraticCurveTo(At,jo,de[0],de[1]),t.stroke(),t.lineWidth=7,t.strokeStyle=ho(Qn,.13),t.stroke(),t.lineWidth=16,t.strokeStyle=ho(Qn,.05),t.stroke();const Oa=Math.min(.5,110/Lt);for(let $t=0;$t<3;$t++){const Gt=(ne*Oa+$t/3+m.u.bodies[pe].seed)%2,vi=Gt<1?Gt:2-Gt;for(let pn=0;pn<5;pn++){const bi=Math.min(1,Math.max(0,vi-(Gt<1?1:-1)*pn*11/Lt)),[R0,T0]=Ha(bi);H(R0,T0,13-pn*2,Gt<1?Qn:Cn,1-pn*.17),pn||H(R0,T0,4,[255,255,255],1)}}const U0=.5+.5*Math.sin(Ce+2.1);H(Ee[0],Ee[1],Math.max(30,Ee[2]*3.8)*(1.05+.25*U0),Qn,.5+.3*U0)}t.globalAlpha=1,t.strokeStyle=ho(Cn,.16+.14*Te),t.lineWidth=1,t.beginPath(),t.arc(de[0],de[1],He,0,mn),t.stroke();for(let je=0;je<6;je++){const st=ne*2.2+m.u.bodies[pe].seed*9-je*.16;H(de[0]+Math.cos(st)*He,de[1]+Math.sin(st)*He*.92,4.6-je*.5,Cn,.9-je*.14)}}for(let j=he.length-1;j>=0;j--){const _=he[j],pe=(q-_.t0)/(_.small?700:900);if(pe>=1){he.splice(j,1);continue}const de=rt(m,_.body);if(pe<0||(_.rang||(_.rang=!0,_.small?p.clink(m.u.bodies[_.body].seed,nt(_.body),q):p.answer(E?.depth[m.u.bodies[_.body].id]??0,nt(_.body),E?.phase==="zurück")),!de))continue;const Ce=Math.max(_.small?4:8,de[2]*1.4)+pe*(_.small?16:46);t.globalAlpha=1,t.strokeStyle=ho(_.col,(1-pe)*(_.small?.6:.8)),t.lineWidth=(_.small?1.2:2.2)*(1-pe)+.4,t.beginPath(),t.arc(de[0],de[1],Ce,0,mn),t.stroke(),H(de[0],de[1],Math.max(_.small?7:12,de[2]*3)*(1.3-pe*.5),_.col,(1-pe)*.8)}for(let j=ye.length-1;j>=0;j--){const _=ye[j],pe=(q-_.t0)/1e3;if(pe>=14){ye.splice(j,1);continue}if(pe<0||_.body>=re)continue;_.rang||(_.rang=!0,p.clink((m.u.bodies[_.body].seed+j*.137)%1,nt(_.body),q-100));const de=1-Math.pow(1-Math.min(1,pe/.9),3),Ce=_.body*3;if(ze.set(m.P[Ce]+_.off[0]*de,m.P[Ce+1]+_.off[1]*de,m.P[Ce+2]+_.off[2]*de),(ze.x-m.camera.position.x)*ht.x+(ze.y-m.camera.position.y)*ht.y+(ze.z-m.camera.position.z)*ht.z<m.camera.near)continue;ze.project(m.camera);const Te=.75+.25*Math.sin(ne*5+j),He=(pe<.9?1:Math.pow(Math.max(0,1-(pe-.9)/13.1),.9))*Te,Je=(ze.x*.5+.5)*m.w,Ee=(.5-ze.y*.5)*m.h,je=pe<.9?1:1+1.6*Math.exp(-(pe-.9)*3.5);H(Je,Ee,11*je,[214,230,255],He*.75),H(Je,Ee,3.4,[255,255,255],He);const st=9*je*He;t.strokeStyle=`rgba(240,246,255,${(He*.7).toFixed(3)})`,t.lineWidth=.8,t.beginPath(),t.moveTo(Je-st,Ee),t.lineTo(Je+st,Ee),t.moveTo(Je,Ee-st),t.lineTo(Je,Ee+st),t.stroke()}for(let j=$.length-1;j>=0;j--){const _=$[j],pe=(q-_.t0)/_.dur;if(pe>=1){$.splice(j,1);continue}if(pe<0||_.from>=re||_.to>=re||_.from===_.to)continue;const de=_.from*4,Ce=_.to*4;if(m.screen[de+2]<=0||m.screen[Ce+2]<=0)continue;const Te=m.screen[de],He=m.screen[de+1],Je=m.screen[Ce],Ee=m.screen[Ce+1],je=Math.min(1,pe*8)*Math.min(1,(1-pe)*4),st=Je-Te,Lt=Ee-He,At=Math.hypot(st,Lt);if(At<2)continue;const jo=Math.min(28,At*.08),Ha=(Te+Je)/2-Lt/At*jo,Oa=(He+Ee)/2+st/At*jo;t.beginPath(),t.moveTo(Te,He),t.quadraticCurveTo(Ha,Oa,Je,Ee),t.strokeStyle=ho(_.col,je*.16),t.lineWidth=_.thin?3:6,t.stroke(),t.strokeStyle=ho(_.col,je*.78),t.lineWidth=_.thin?.7:1.4,t.stroke()}t.globalAlpha=1,t.globalCompositeOperation="source-over"}function Go(){n&&(ke&&xe?.on?n.draw(xe.camera,ae,Qe,xe.now/1e3,Ye):n.hide())}function Yo(m,q,ne,ue){if(ue.set(0,0,0,0),!(ne<=0))for(const ie of L){const Be=(m-ie.t0)/1e3;if(Be<0||Be>4.5)continue;const Pe=at(ie,q,Be/ie.dur)/ne,me=(ie.back?1:ie.rings?.66:.83)*Math.min(1,Be/.18)*Math.exp(-Be*.85)*(1-Uo.smoothstep(Be,3.2,4.5));me>ue.z&&ue.set(Pe,Be,me,ie.back?2:ie.rings?1:0)}}return{frame:un,after:Go,holeImpulse:Yo}}const ec=`
.aud { position: fixed; inset: 0; z-index: 6; pointer-events: none; font: inherit; color: #f1f4fa; }
.aud[hidden] { display: none; }
#labels { transition: opacity .6s ease; } body.aud-on #labels { opacity: 0; }   /* the names of the galaxy step back, they would lie across the planet */
.aud-veil { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(4,6,12,.15) 0%, rgba(4,6,12,.35) 45%, rgba(4,6,12,.82) 100%); opacity: 0; transition: opacity .8s ease; }
.aud.on .aud-veil { opacity: 1; }
.aud-text { position: absolute; right: clamp(16px, 5vw, 72px); top: 50%; width: min(440px, 42vw); transform: translateY(-46%); opacity: 0; transition: opacity .5s ease, transform .5s ease; }
.aud-text.show { opacity: 1; transform: translateY(-50%); }
.aud-count { font-size: 12px; letter-spacing: .22em; text-transform: uppercase; opacity: .7; }
.aud-title { margin: 6px 0 10px; font-size: clamp(26px, 3.4vw, 44px); line-height: 1.08; font-weight: 600; letter-spacing: .01em; overflow-wrap: anywhere; text-shadow: 0 2px 18px rgba(0,0,0,.7); }
.aud-path { font-size: 12px; opacity: .65; margin-bottom: 12px; }
.aud-body { font-size: clamp(16px, 1.55vw, 20px); line-height: 1.45; max-height: 44vh; overflow: auto; pointer-events: auto; padding: 14px 16px; border-radius: 14px; background: rgba(10,13,22,.55); border: 1px solid rgba(214,226,255,.16); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); white-space: pre-wrap; overflow-wrap: anywhere; }
.aud-body .aud-rec { display: block; margin-top: 8px; font-size: .88em; opacity: .85; }
.aud-body .aud-res { display: block; margin-top: 6px; font-size: .78em; opacity: .65; }
.aud-files { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; pointer-events: auto; }
.aud-file { height: 26px; padding: 0 10px; border-radius: 13px; border: 1px solid rgba(214,226,255,.25); background: rgba(24,30,44,.6); color: inherit; font: inherit; font-size: 12px; cursor: pointer; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aud-file:hover, .aud-file.on { background: rgba(60,72,100,.8); }
.aud-meta { margin-top: 9px; font-size: 12px; opacity: .65; }
.aud-title { margin: 8px 0 12px; font-size: 15px; font-weight: 600; letter-spacing: .01em; opacity: .92; }
.aud-body { font-size: clamp(20px, 2.1vw, 28px); line-height: 1.24; font-weight: 600; letter-spacing: -.01em; padding: 0; border: 0; border-radius: 0; background: none; backdrop-filter: none; -webkit-backdrop-filter: none; text-shadow: 0 2px 18px rgba(0,0,0,.75); }
.aud-body .aud-rec, .aud-body .aud-res { font-size: 15px; line-height: 1.45; font-weight: 400; letter-spacing: 0; margin-top: 12px; }
.aud-act { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 18px; margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(214,226,255,.2); pointer-events: auto; }
.aud-act:empty { display: none; }
.aud-ans, .aud-more { border: 0; background: none; color: inherit; font: inherit; font-size: 15px; cursor: pointer; padding: 8px 0; opacity: .78; }
.aud-ans:hover, .aud-more:hover { opacity: 1; }
.aud-ans.main { height: 40px; padding: 0 22px; border-radius: 20px; background: #f1f4fa; color: #0b0e16; font-weight: 600; opacity: 1; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aud-ans.main:hover { background: #fff; }
.aud-ans:disabled { opacity: .4; cursor: default; }
.aud-more { margin-left: auto; font-size: 13px; opacity: .6; }
.aud-text:not(.more) .aud-back, .aud-text:not(.more) .aud-path { display: none; }
.aud-why .aud-rec, .aud-why .aud-res { display: block; margin-top: 10px; font-size: 14px; line-height: 1.45; opacity: .85; }
.aud-ans:focus-visible, .aud-more:focus-visible { outline: 2px solid #9fc0ff; outline-offset: 3px; }
.aud-nav { position: absolute; left: 50%; bottom: 84px; transform: translateX(-50%); display: flex; gap: 10px; align-items: center; pointer-events: auto; }
.aud-btn { width: 46px; height: 46px; border-radius: 50%; border: 1px solid rgba(214,226,255,.28); background: rgba(12,15,24,.6); color: inherit; font-size: 18px; cursor: pointer; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); transition: background .2s, transform .2s; }
.aud-btn:hover { background: rgba(40,48,70,.75); transform: scale(1.06); }
.aud-btn:disabled { opacity: .35; cursor: default; transform: none; }
.aud-btn.end { width: auto; padding: 0 16px; border-radius: 23px; font-size: 13px; letter-spacing: .08em; }
.aud-head { position: absolute; left: clamp(16px, 4vw, 56px); top: 78px; font-size: 12px; letter-spacing: .3em; text-transform: uppercase; opacity: .75; white-space: nowrap; }
.aud-reply { margin-top: 10px; font-size: clamp(15px, 1.4vw, 18px); line-height: 1.45; padding: 12px 16px; border-radius: 14px; background: rgba(24,30,44,.5); border: 1px solid rgba(214,226,255,.12); white-space: pre-wrap; overflow-wrap: anywhere; max-height: 26vh; overflow: auto; pointer-events: auto; }
.aud-reply:empty { display: none; }
/* whose turn it is stands at the lower left, always: who speaks, who thinks, when the microphone is open */
.aud-lead { position: absolute; z-index: 2; left: clamp(16px, 4vw, 56px); bottom: 150px; max-width: min(460px, 44vw); display: none; pointer-events: auto; padding: 10px 14px; border-radius: 14px; background: rgba(8,10,18,.72); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
.aud.real .aud-lead { display: block; }
.aud-state { display: flex; align-items: center; gap: 10px; font-size: 13px; letter-spacing: .16em; text-transform: uppercase; }
.aud-dot { flex: none; width: 14px; height: 14px; border-radius: 50%; background: #d8c9a3; box-shadow: 0 0 14px rgba(216,201,163,.7); transform: scale(calc(.75 + var(--lvl, 0) * 1.6)); transition: transform .08s linear, background .3s; }
.aud-lead.hoert .aud-dot { background: #7fd6a4; box-shadow: 0 0 16px rgba(127,214,164,.8); }
.aud-lead.denkt .aud-dot { background: #a9b6dd; animation: aud-think 1.4s ease-in-out infinite; }
.aud-lead.spricht .aud-dot { background: #e8c98a; }
@keyframes aud-think { 50% { opacity: .3; } }
.aud-mic { flex: none; font-size: 10px; letter-spacing: .14em; padding: 3px 8px; border-radius: 10px; border: 1px solid rgba(214,226,255,.25); opacity: .8; }
.aud-lead.hoert .aud-mic { border-color: rgba(127,214,164,.8); color: #a9f0c6; opacity: 1; }
.aud-hint { margin-top: 6px; font-size: 12px; opacity: .6; }
.aud-int { margin-top: 8px; height: 30px; padding: 0 14px; border-radius: 15px; border: 1px solid rgba(255,214,170,.4); background: rgba(40,28,16,.55); color: inherit; font: inherit; font-size: 12px; letter-spacing: .08em; cursor: pointer; }
.aud-int[hidden] { display: none; }
.aud-heard { margin-top: 8px; font-size: 14px; line-height: 1.4; opacity: .75; font-style: italic; overflow-wrap: anywhere; }
/* the window in which a bot shows a file */
.aud-show { position: absolute; left: clamp(16px, 3vw, 48px); top: 104px; bottom: 250px; width: min(780px, 50vw); display: flex; flex-direction: column; border-radius: 14px; background: rgba(12,15,24,.92); border: 1px solid rgba(214,226,255,.22); box-shadow: 0 12px 40px rgba(0,0,0,.5); pointer-events: auto; overflow: hidden; }
.aud-show[hidden] { display: none; }
.aud-show-bar { display: flex; align-items: center; gap: 6px; padding: 8px 10px; border-bottom: 1px solid rgba(214,226,255,.12); overflow-x: auto; }
.aud-show-bar .aud-file { flex: none; }
.aud-show-x { margin-left: auto; flex: none; width: 28px; height: 28px; border-radius: 50%; border: 0; background: rgba(255,255,255,.08); color: inherit; font-size: 16px; cursor: pointer; }
.aud-show-in { flex: 1; min-height: 0; overflow: auto; background: #f7f7f4; color: #1d1f24; }
.aud-show-in iframe { width: 100%; height: 100%; border: 0; display: block; background: #fff; }
.aud-show-in img { display: block; max-width: 100%; margin: 0 auto; }
.aud-show-in .md { padding: 18px 24px; font-size: 15px; line-height: 1.55; overflow-wrap: anywhere; }
.aud-show-in .md pre { white-space: pre-wrap; }
.aud-show-in .msg { padding: 18px 24px; font-size: 14px; }
.aud-open { position: fixed; left: 16px; bottom: 84px; z-index: 5; height: 34px; padding: 0 14px; border-radius: 17px; border: 1px solid rgba(214,226,255,.24); background: rgba(12,15,24,.55); color: #f1f4fa; font: inherit; font-size: 12px; letter-spacing: .14em; text-transform: uppercase; cursor: pointer; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.aud-open:hover { background: rgba(40,48,70,.75); } .aud-open[hidden] { display: none; }
@media (max-width: 760px) { .aud-text { left: 16px; right: 16px; width: auto; top: auto; bottom: 150px; transform: none; } .aud-text.show { transform: none; } .aud-text { top: 168px; bottom: auto; } .aud-body { max-height: 30vh; font-size: 20px; } .aud-lead { left: 16px; right: 16px; max-width: none; bottom: 138px; padding: 8px 12px; } .aud-hint { display: none; } .aud-show { left: 8px; right: 8px; width: auto; top: 70px; bottom: 50vh; } }
`,tc={x:-.52,y:.02,r:.4},oc=e=>({x:-.02+.2*e-.012*e*e,y:.6+.045*e,r:.085/(1+.22*e)}),nc=5,ac=e=>e*e*(3-2*e),ia=Wo,sc=()=>no()==="de"?`
[Gesprächsmodus: Antworte als Zug im Gespräch. Ja oder Nein, wenn das genügt, sonst ein Satz. Kein Bericht, keine Aufzählung. Ausführlich nur, wenn ich „erklär mir“ sage.]
[Audienz: Sprich so, dass ich es beim ersten Hören ohne Vorwissen verstehe – keine Knoten-IDs, keine unerklärten Abkürzungen. Willst du mir eine Datei aus deinem Knotenordner zeigen (Entwurf, PDF, Bild), schreib eine eigene Zeile „[zeige: <pfad im Knotenordner>]“ – ich sehe sie sofort hier.]`:`
[Gesprächsmodus: Answer in English, as a turn in a conversation. Yes or no if that is enough, otherwise one sentence. No report, no list. Go into detail only when I say "explain".]
[Audienz: Speak so that I understand it the first time I hear it, without background knowledge – no node ids, no unexplained abbreviations. If you want to show me a file from your node folder (draft, PDF, picture), write a line of its own "[zeige: <path in the node folder>]" – I see it here at once.]`,Dn=e=>new Promise(o=>window.setTimeout(o,e)),Js=e=>e.replace(/\[zeige:[^\]]*\]/gi,"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/[*_#`>]+/g,"").replace(/\s+/g," ").trim(),ra=e=>{const o=Js(e),t=o.match(/^.{12,}?[.!?…](?=\s|$)/),n=t?t[0]:o;return n.length>240?n.slice(0,237).replace(/\s+\S*$/,"")+" …":n};function ls(e){if(!e)return{q:"",rec:""};const o=(e.text??"").replace(/\s*\[(geprüft|checked)[^\]]*\]|\s*\[(ungeprüft|unchecked)\]/g,"").trim(),t=o.match(/^([\s\S]*?)[;.]?\s*(?:Empfehlung|Recommendation):\s*([\s\S]+)$/),n=(e.question??(t?t[1]:o)).replace(/^(Anfrage|Request)\s*:\s*/i,"").replace(/^(Owner|Besitzer|Imperator)\s*[:–-]\s*/i,"").trim(),a=(e.recommendation??(t?t[2]:"")).trim();return{q:n,rec:a}}const ic=()=>no()==="de"?{geld:"Geld und Konten",privat:"Privates",aussen:"geht nach außen",loeschen:"Löschen",bots:"Bots anlegen oder stilllegen",zugang:"persönlicher Zugang",technik:"technisch nur du"}:{geld:"money and accounts",privat:"private matters",aussen:"goes outside",loeschen:"deleting",bots:"creating or retiring bots",zugang:"personal access",technik:"technically only you"},rc=new Set(["und","dann","also","ok","okay","gut","danke","bitte","jetzt","so","na","ja","alles","klar","der","die","das","den","zum","zur","mal","schön","prima","super","kommen","wir","gehen","machen","sehr","vielen","dank","erstmal","erst","einmal","für","heute"]),lc=new Set(["and","then","so","ok","okay","good","thanks","thank","you","please","now","yes","all","right","the","one","very","much","great","fine","lets","let","us","go","for","today","alright"]);function cc(e){const o=e.split(" ").filter(Boolean);if(!o.length||o.length>7)return null;if(/^(that s it|thats it|that is it|that s all|end (the )?audience)( thanks| thank you)?$/.test(e))return"end";if(/^(again|once more|one more time|repeat|pardon|sorry)( please)?$/.test(e))return"again";const t=o.filter(n=>!lc.has(n));return t.length?t.every(n=>/^(next|continue|on)$/.test(n))?"next":t.every(n=>/^(back|previous)$/.test(n))?"prev":t.every(n=>/^(end|stop|finish|done|enough)$/.test(n))?"end":null:null}function dc(e){if(no()!=="de")return cc(e);const o=e.split(" ").filter(Boolean);if(!o.length||o.length>7)return null;if(/^(das war s|das wars|das war es|audienz (ende|beenden))( danke)?$/.test(e))return"end";if(/^(noch ?mal|noch einmal|wiederhol(e|en)?|wie bitte)( bitte)?$/.test(e))return"again";const t=o.filter(n=>!rc.has(n));return t.length?t.every(n=>/^(weiter|nächste[rsn]?|next)$/.test(n))?"next":t.every(n=>/^(zurück|vorherige[rsn]?)$/.test(n))?"prev":t.every(n=>/^(ende|beenden|schluss|genug|feierabend)$/.test(n))?"end":null:null}function hc(e,o){const t=[];for(const n of e.matchAll(/\[zeige:\s*([^\]]+)\]/gi))for(const a of n[1].split(","))a.trim()&&t.push({node:o,path:a.trim().replace(/^\.?\//,"")});for(const n of e.matchAll(/\/nodes\/([\w-]+)\/([^\s)\]"'<>]+)/g)){let a=n[2].replace(/[.,;:]+$/,"");try{a=decodeURIComponent(a)}catch{}t.push({node:n[1],path:a})}return t.filter((n,a)=>!/(^|\/)\.\.?(\/|$)/.test(n.path)&&t.findIndex(s=>s.node===n.node&&s.path===n.path)===a).slice(0,6)}const wa=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function Ac(e){const o=s=>wa(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/(^|[^*])\*([^*]+)\*/g,"$1<i>$2</i>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\[([^\]]+)\]\([^)]*\)/g,"<u>$1</u>");let t="",n=!1,a=!1;for(const s of e.split(`
`)){if(/^```/.test(s)){n&&(t+="</ul>",n=!1),t+=a?"</pre>":"<pre>",a=!a;continue}if(a){t+=wa(s)+`
`;continue}const r=s.match(/^(#{1,6})\s+(.*)$/),i=s.match(/^\s*(?:[-*]|\d+\.)\s+(.*)$/);!i&&n&&(t+="</ul>",n=!1),r?t+=`<h${Math.min(4,r[1].length+1)}>${o(r[2])}</h${Math.min(4,r[1].length+1)}>`:i?(n||(t+="<ul>",n=!0),t+=`<li>${o(i[1])}</li>`):/^\s*(-{3,}|\*{3,})\s*$/.test(s)?t+="<hr>":/^\s*\|/.test(s)?t+=`<pre>${wa(s)}</pre>`:s.trim()&&(t+=`<p>${o(s)}</p>`)}return t+(n?"</ul>":"")+(a?"</pre>":"")}function uc(){const e=document.createElement("style");e.textContent=ec,document.head.appendChild(e);const o=document.createElement("div");o.className="aud",o.hidden=!0,o.innerHTML=`<div class="aud-veil"></div><div class="aud-head">${l("Audienz","Audience")}</div>
    <div class="aud-text"><div class="aud-count"></div><div class="aud-title"></div><div class="aud-path"></div><div class="aud-body"></div><div class="aud-act"></div><div class="aud-files"></div><div class="aud-back"><div class="aud-why"></div><div class="aud-meta"></div></div><div class="aud-reply"></div></div>
    <div class="aud-show" hidden><div class="aud-show-bar"><button class="aud-show-x" title="${l("Schließen (Esc)","Close (Esc)")}" aria-label="${l("Schließen","Close")}">×</button></div><div class="aud-show-in"></div></div>
    <div class="aud-lead" role="status" aria-live="polite"><div class="aud-state"><span class="aud-dot"></span><span class="aud-who"></span><span class="aud-mic"></span></div><div class="aud-hint"></div><button class="aud-int" type="button" hidden>${l("Unterbrechen (Leertaste)","Interrupt (space bar)")}</button><div class="aud-heard"></div></div>
    <div class="aud-nav"><button class="aud-btn prev" title="${l("Zurück (←)","Back (←)")}" aria-label="${l("Zurück","Back")}">←</button><button class="aud-btn next" title="${l("Weiter (→)","Next (→)")}" aria-label="${l("Weiter","Next")}">→</button><button class="aud-btn end" title="${l("Audienz beenden (Esc)","End the audience (Esc)")}">${l("Beenden","End")}</button></div>`,document.body.appendChild(o);const t=A=>o.querySelector(A),n=t(".aud-text"),a=t(".aud-count"),s=t(".aud-title"),r=t(".aud-path"),i=t(".aud-body"),c=t(".aud-meta"),d=t(".aud-files"),h=t(".aud-act"),w=t(".aud-why"),x=t(".aud-btn.prev"),g=t(".aud-btn.next"),u=t(".aud-btn.end"),p=t(".aud-reply"),y=t(".aud-lead"),T=t(".aud-who"),D=t(".aud-mic"),M=t(".aud-hint"),S=t(".aud-int"),I=t(".aud-heard"),k=t(".aud-show"),U=t(".aud-show-bar"),Y=t(".aud-show-in"),f=t(".aud-show-x"),b=document.createElement("button");b.type="button",b.className="aud-open",b.hidden=!0,b.title=l("Audienz: die Planeten mit einem Anliegen kommen zu dir, der Kanzler führt durch das Gespräch","Audience: the planets with a matter come to you, the Chancellor leads through the conversation");{const A=document.querySelector(".vox-side.l");A?(b.className="vox-pill",A.appendChild(b)):document.body.appendChild(b)}let B=[],R=-1;const H=A=>`/api/node-raw?id=${encodeURIComponent(A.node)}&path=${encodeURIComponent(A.path)}`,O=A=>A.path.split("/").pop()||A.path;function ee(){U.replaceChildren(...B.map((A,C)=>{const V=document.createElement("button");return V.type="button",V.className="aud-file"+(C===R?" on":""),V.textContent=O(A),V.title=`${A.node}/${A.path}`,V.onclick=()=>void ge(C),V}),f),d.replaceChildren(...B.map((A,C)=>{const V=document.createElement("button");return V.type="button",V.className="aud-file"+(C===R?" on":""),V.textContent="▸ "+O(A),V.title=l("Zeigen","Show"),V.onclick=()=>void ge(C),V}))}async function ge(A){const C=B[A];if(!C)return;R=A,k.hidden=!1,ee();const V=(C.path.split(".").pop()??"").toLowerCase(),P=H(C),W=oe=>{const Me=document.createElement("iframe");return oe&&Me.setAttribute("sandbox",""),Me.src=P,Me.title=O(C),Me},K=oe=>{const Me=document.createElement("div");return Me.className="msg",Me.textContent=oe,Me};if(/^(png|jpe?g|gif|webp|svg)$/.test(V)){const oe=new Image;oe.src=P,oe.alt=O(C),oe.onerror=()=>Y.replaceChildren(K(l(`${O(C)} ist im Ordner von ${C.node} nicht zu finden.`,`${O(C)} cannot be found in the folder of ${C.node}.`))),Y.replaceChildren(oe);return}if(V==="pdf"){Y.replaceChildren(W(!1));return}if(/^html?$/.test(V)){Y.replaceChildren(W(!0));return}if(/^(md|markdown|txt|csv|json|log|yaml|yml|py|ts|js)$/.test(V)){try{const oe=await fetch(`/api/node-file?id=${encodeURIComponent(C.node)}&path=${encodeURIComponent(C.path)}`),Me=await oe.text();if(R!==A)return;if(!oe.ok)throw new Error((()=>{try{return JSON.parse(Me).error??Me}catch{return Me}})());const j=document.createElement("div");j.className="md",j.innerHTML=/^(md|markdown)$/.test(V)?Ac(Me):`<pre>${wa(Me)}</pre>`,Y.replaceChildren(j)}catch(oe){R===A&&Y.replaceChildren(K(l(`Nicht lesbar: ${oe.message}`,`Not readable: ${oe.message}`)))}return}const we=document.createElement("a");we.href=P+"&dl=1",we.textContent=l(`${O(C)} herunterladen`,`Download ${O(C)}`);const re=K(l("Diese Art Datei kann das Fenster nicht zeigen. ","The window cannot show this kind of file. "));re.append(we),Y.replaceChildren(re)}function E(){k.hidden=!0,Y.replaceChildren(),R=-1,ee()}function v(A,C){B=A,R=-1,Y.replaceChildren(),k.hidden=!0,ee(),C&&A.length&&ge(0)}function Q(A){const C=A.filter(V=>!B.some(P=>P.node===V.node&&P.path===V.path));A.length&&(B=[...B,...C],ge(B.findIndex(V=>V.node===A[0].node&&V.path===A[0].path)))}f.onclick=E;let F=!1,N=!1,J=!1,L=/audienz(?!-demo)/.test(location.hash),$=0,he="ruht",ye="",se=!1,xe=0,Z=null,ve=null,ae=null,ke=null,Qe=null,Ye=!1;const et=new Map,nt=A=>({method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(A)}),Ne=A=>{const C=rt?.u,V=C?.byId.get(A);if(V===void 0||!C)return A;const P=C.bodies[V].node;return A===Wo&&P.agentProfile?.name||P.title};function io(A){const C=rt?.u,V=C?.byId.get(A);if(!C||V===void 0)return null;const P=C.bodies[V],W=K=>{const we=C.byId.get(K);return we!==void 0&&!!C.bodies[we].node.isBot};return P.kind==="person"&&W("netzwerken")?"netzwerken":W(A)?A:[...P.path].reverse().map(K=>K.id).find(W)??null}let ro=0;function ot(A,C=ye){he=A,ye=C,window.clearInterval(ro),y.className="aud-lead "+{ruht:"",spricht:"spricht",hört:"hoert",versteht:"denkt",denkt:"denkt"}[A];const V=()=>A==="spricht"?l(`${C} spricht`,`${C} is speaking`):A==="hört"?l("Du bist dran","Your turn"):A==="versteht"?l("Verstehe …","Understanding …"):A==="denkt"?l(`${C} überlegt … ${Math.round((Date.now()-xe)/1e3)} s`,`${C} is thinking … ${Math.round((Date.now()-xe)/1e3)} s`):C?l(`${C} tritt vor`,`${C} steps forward`):"";T.textContent=V(),A==="denkt"&&(ro=window.setInterval(()=>{he==="denkt"&&(T.textContent=V())},1e3)),D.textContent=A==="hört"?Ye?l("Mikro offen","Mic open"):l("Mikro aus","Mic off"):l("Mikro zu","Mic closed"),M.textContent=A==="hört"?Ye?l("Sprich jetzt. „Weiter“ / „der Nächste“ · „zurück“ · „Ende“ – oder → ← Esc.",'Speak now. "Next" / "next please" · "back" · "end" – or → ← Esc.'):l("Ohne Mikrofon: → ← Esc führen weiter.","Without a microphone: → ← Esc lead on."):A==="spricht"?l("Leertaste unterbricht – dann bist du dran.","The space bar interrupts – then it is your turn."):A==="denkt"?l("Leertaste unterbricht und bricht die Antwort ab.","The space bar interrupts and cancels the answer."):A==="versteht"?l("Was du gesagt hast, wird erkannt.","What you said is being recognised."):"",S.hidden=!(A==="spricht"||A==="denkt"),A!=="hört"?y.style.setProperty("--lvl","0"):Qe?.()}const Qt=()=>{ve?.abort(),ve=null;const A=Z;Z=null,A?.pause()},lo=()=>{ke&&!se&&fetch("/api/bot/cancel",nt({runId:ke})).catch(()=>{}),ke=null};function xt(){!ze||!F||!(he==="spricht"||he==="denkt")||($++,Qt(),lo(),qt($))}async function qt(A){ot("ruht",""),D.textContent=l("Mikro zu","Mic closed"),await Dn(450),A===$&&ze&&ot("hört")}async function yo(A,C,V){if(A=Js(A),V!==$||!A)return;ot("spricht",Ne(C));const P=new AbortController;ve=P;try{const W=await fetch("/api/tts",{...nt({text:A,fast:!0,nodeId:C}),signal:P.signal});if(V!==$||P.signal.aborted)return;if(W.status===200){const K=new Audio(URL.createObjectURL(await W.blob()));Z=K,await new Promise(we=>{K.onended=K.onerror=K.onpause=()=>we(),K.play().catch(()=>we())}),URL.revokeObjectURL(K.src),Z===K&&(Z=null)}else W.status!==204&&(I.textContent=l("Sprachausgabe: ","Voice output: ")+(await W.json().catch(()=>({}))).error),await Dn(Math.min(7e3,1200+A.length*45))}catch{}}let ct=null,ko=!0;function jt(A){const C=ct;if(ct=null,!C||se)return;const V=ko;ko=!1,fetch("/api/audienz",{...nt({segment:{...C,how:A},first:V}),keepalive:!0}).catch(()=>{})}function St(A,C,V=""){ct&&ct.nodeId===A||(ct={nodeId:A,bot:C,matter:V,since:new Date().toISOString()})}function Bt(A,C=""){const V=rt?.u,P=A&&V?V.byId.get(A):void 0,W=P===void 0||!V?null:V.bodies[P],K=A&&V?qo(V,A):null;if(Eo=A??"",Xt=(rt?.now??0)+(A?900:0),n.classList.remove("show"),p.textContent="",a.textContent=A?l(`Anliegen ${Xe+1} von ${Ze.length}`,`Matter ${Xe+1} of ${Ze.length}`):l("Kanzler","Chancellor"),s.textContent=A?W?.node.title??A:Ne(ia),r.textContent=W&&A?W.path.slice(0,-1).map(oe=>oe.title).join(" › "):"",A){const{q:oe,rec:Me}=ls(K);i.replaceChildren(document.createTextNode(oe||l("Kein Text zum Anliegen hinterlegt.","No text stored for this matter.")));const j=Ni(K,oe,Me,!!io(A),l("Ja","Yes"),l("Nein","No")),_=!j.decision||j.plain,pe=(Te,He)=>{const Je=document.createElement("span");return Je.className=Te,Je.textContent=He,Je},de=(Te,He,Je,Ee="")=>{const je=document.createElement("button");return je.type="button",je.className=Te,je.textContent=He,Ee&&(je.title=Ee),je.disabled=!F,je.addEventListener("click",()=>Ie(Je)),je},Ce=document.createElement("button");Ce.type="button",Ce.className="aud-more",Ce.textContent=l("Mehr","More"),Ce.addEventListener("click",()=>n.classList.toggle("more")),n.classList.remove("more"),w.replaceChildren(),Me&&(_?i:w).append(pe("aud-rec",l("Empfehlung: ","Recommendation: ")+Me)),K?.kind==="handarbeit"&&K.answer&&i.append(pe("aud-res",K.answer)),K?.reserve&&w.append(pe("aud-res",l("Dir vorbehalten: ","Reserved for you: ")+(ic()[K.reserve]??K.reserve))),h.replaceChildren(...j.decision?[de("aud-ans main",j.short,l(`${j.short} – wie du es empfiehlst.`,`${j.short} – as you recommend.`),Me),de("aud-ans",j.other,l(`${j.other} – entgegen deiner Empfehlung.`,`${j.other} – against your recommendation.`))]:[de("aud-ans main",l("Erledigt","Done"),l("Das ist erledigt.","That is done."))],Ce)}else i.textContent=C,h.replaceChildren(),w.replaceChildren(),n.classList.remove("more");const we=K?.at?new Date(K.at):null,re=An(K);c.textContent=A?[we&&!isNaN(+we)?l("seit ","since ")+we.toLocaleDateString(Jo(),{day:"numeric",month:"long",year:"numeric"}):"",K?.by?l("gemeldet von ","reported by ")+K.by:"",re?l(`schon gehört am ${new Date(K.heardAt).toLocaleDateString("de-DE")} – wartet auf den Bot`,`already heard on ${new Date(K.heardAt).toLocaleDateString("en-US")} – waiting for the bot`):""].filter(Boolean).join(" · "):"",x.disabled=!J&&(N||Xe===0),g.disabled=J,v(A&&K?.show?.length?K.show.map(oe=>({node:A,path:oe})):[],!!A)}async function Ut(A,C){const V=++$;Qt(),lo(),N=!0,Bt(null,A),(!ct||ct.nodeId!==null)&&St(null,ia),await yo(A,ia,V),V===$&&(C?C():qt(V))}async function Ct(){const A=++$;Qt(),lo(),N=!1,J=!1;const C=Ze[Xe];Bt(C),ot("ruht",Ne(C));const V=rt?qo(rt.u,C):null,{q:P,rec:W}=ls(V),K=io(C)??C;if(St(C,K,[P,W?l(`Empfehlung: ${W}`,`Recommendation: ${W}`):""].filter(Boolean).join(" – ")),await Dn(1500),A!==$)return;const we=rt?.u,re=we?.byId.get(C),oe=we&&re!==void 0?we.bodies[re].path.slice(0,-1).at(-1)?.title:void 0,Me=oe?l(`Hier ist ${Ne(C)}, aus dem Bereich ${oe}.`,`This is ${Ne(C)}, from ${oe}.`):l(`Hier ist ${Ne(C)}.`,`This is ${Ne(C)}.`),j=P?l(`Ich brauche von dir: ${ra(P)}${W?` Ich empfehle: ${ra(W)}`:""}`,`I need from you: ${ra(P)}${W?` I recommend: ${ra(W)}`:""}`):l("Ich habe ein Anliegen, aber es steht kein Text dabei.","I have a matter, but there is no text with it.");await yo(`${Me} ${j}`,K,A),A===$&&qt(A)}const G=()=>{const A=Ze.length;J=!1,Ut(A===0?l("Blocker gibt es keine. Frag mich, was du wissen willst – oder sag Ende.","There are no blockers. Ask me what you want to know – or say end."):A===1?l("Ein Anliegen wartet auf dich.","One matter is waiting for you."):l(`${A} Anliegen warten auf dich.`,`${A} matters are waiting for you.`),A?()=>void Ct():void 0)},ce=()=>{const A=Ze.length;J=!0,Ut(l(`Das ${A===1?"war das eine Anliegen":`waren alle ${A} Anliegen`}. Frag mich noch etwas – oder sag Ende.`,`${A===1?"That was the one matter":`Those were all ${A} matters`}. Ask me something else – or say end.`))};function le(A){if(!(!ze||!F)){if(A>0){if(J)return;if(jt("weiter"),N){Ze.length&&Ct();return}return Xe>=Ze.length-1?ce():(Xe++,void Ct())}if(jt("zurück"),J||N||Xe===0)return void Ct();Xe--,Ct()}}async function Ae(A,C,V){const P=++$;Qt(),lo(),p.textContent="",xe=Date.now(),ot("denkt",Ne(A));try{let W;if(se)await Dn(900),W={id:"probe",threadId:"probe",status:"fertig",reply:l(`(Probe, kein Lauf) ${Ne(A)} hat gehört: ${C}`,`(Trial, no run) ${Ne(A)} heard: ${C}`)+(/zeig/i.test(C)||no()!=="de"&&/show/i.test(C)?`
[zeige: CLAUDE.md]`:"")};else{const K=await fetch("/api/bot/run",nt({nodeId:A,text:C+sc(),threadId:et.get(A)??null,via:"stimme",about:V&&V!==A?V:null}));if(!K.ok)throw new Error(await K.text());if(W=await K.json(),P!==$){fetch("/api/bot/cancel",nt({runId:W.id})).catch(()=>{});return}for(ke=W.id,W.threadId&&et.set(A,W.threadId);P===$&&W.status==="läuft";){if(await Dn(1500),P!==$)return;W=(await(await fetch("/api/bot/runs")).json()).find(re=>re.id===W.id)??W}}if(P!==$)return;if(ke=null,W.status==="fertig"&&W.reply){const K=W.reply.replace(/\n?\s*\[zeige:[^\]]*\]\s*/gi,`
`).trim(),we=hc(W.reply,A);p.textContent=`${Ne(A)}: ${K}`,n.classList.add("show"),we.length&&Q(we),await yo(K.replace(/\n*\s*(Bei OK werde ich|On OK I will)[^\n]*$/i,""),A,P)}else p.textContent=W.error||l("Der Lauf ist ohne Antwort zu Ende gegangen.","The run ended without an answer.")}catch(W){if(P!==$)return;ke=null,p.textContent=l(`Nicht gesendet: ${W.message}`,`Not sent: ${W.message}`)}P===$&&qt(P)}function Ie(A){const C=A.trim();if(!ze||!F||!C)return;const V=C.toLowerCase().replace(/[^a-zäöüß ]/g," ").replace(/\s+/g," ").trim(),P=dc(V);if(P)return I.textContent=l(`„${C}“ – ${P==="next"?"weiter":P==="prev"?"zurück":P==="end"?"Ende":"noch einmal"}`,`"${C}" – ${P==="next"?"next":P==="prev"?"back":P==="end"?"end":"once more"}`),P==="next"?le(1):P==="prev"?le(-1):P==="end"?Go():N?void(J?ce():G()):void Ct();if(!V)return;const W=N?null:Ze[Xe],K=W&&!Ts(C)?io(W):ia;if(!K){p.textContent=l("Für diesen Körper ist kein Bot zuständig.","No bot is in charge of this body.");return}I.textContent=l(`„${C}“ → an ${Ne(K)}`,`"${C}" → to ${Ne(K)}`),Ae(K,C,W)}async function Se(A){if(!ze||!F||he!=="hört")return;const C=$;ot("versteht");try{const V=await fetch("/api/stt",{method:"POST",headers:{"Content-Type":A.type},body:A}),P=await V.json();if(!ze||!F||C!==$)return;if(!V.ok||P.error)throw new Error(P.error||V.statusText);P.text?.trim()&&Ie(P.text)}catch(V){I.textContent=l("Spracherkennung: ","Speech recognition: ")+V.message}C===$&&ze&&he==="versteht"&&ot("hört")}const tt=()=>{try{return Math.max(1.8,Number(JSON.parse(localStorage.getItem("mind-voice-pref")||"{}").pause)||0)}catch{return 1.8}};async function Mt(){const A=new AbortController;ae=A;try{Qe=await Hs(A.signal,{mode:()=>he==="hört"?"waiting":"muted",preferences:()=>({pause:tt()}),sensitivity:()=>"normal",level:C=>{he==="hört"&&y.style.setProperty("--lvl",String(Math.min(1,C)))},interrupt:()=>{},utterance:C=>void Se(C)}),Ye=!A.signal.aborted,he==="hört"&&ot("hört")}catch(C){Ye=!1,A.signal.aborted||(I.textContent=l("Mikrofon: ","Microphone: ")+C.message+l(" – die Pfeiltasten führen weiter."," – the arrow keys lead on."),he==="hört"&&ot("hört"))}}let ze=!1,ht=/audienz/.test(location.hash),Ze=[],Xe=0,Eo="",Xt=0,rt=null;const at=new Map,qo=(A,C)=>{const V=A.byId.get(C);return V===void 0?null:A.bodies[V].node.blocker??null},An=A=>!!A?.heardAt&&A.heardAt>(A.changedAt??A.at??"");function un(A=!1){const C=rt;return!C||!C.on?(ht=!0,L=A,!1):(ze&&Go(),Ze=C.u.bodies.filter(V=>V.node.blocker).map(V=>V.id).sort((V,P)=>{const W=qo(C.u,V),K=qo(C.u,P);return+An(W)-+An(K)||(W?.at??"").localeCompare(K?.at??"")}),ht=!1,!Ze.length&&!A?(m(l("Niemand wartet: kein Planet hat ein Anliegen.","Nobody is waiting: no planet has a matter.")),!1):(F=A,o.classList.toggle("real",F),I.textContent="",p.textContent="",ot("ruht",""),ze=!0,Xe=0,Eo="",o.hidden=!1,document.body.classList.add("aud-on"),requestAnimationFrame(()=>o.classList.add("on")),window.universe?.command("Übersicht"),F&&(et.clear(),ct=null,ko=!0,Ye=!1,Mt(),G()),!0))}function Go(){F&&jt("ende"),$++,Qt(),lo(),ae?.abort(),ae=null,Qe=null,Ye=!1,window.clearInterval(ro),E(),B=[],F=!1,N=!1,J=!1,ze=!1,document.body.classList.remove("aud-on"),o.classList.remove("on"),n.classList.remove("show"),window.setTimeout(()=>{ze||(o.hidden=!0)},900),/audienz/.test(location.hash)&&history.replaceState(null,"",location.pathname+location.search)}function Yo(A){if(!ze)return;if(F)return le(A);const C=Math.max(0,Math.min(Ze.length-1,Xe+A));C!==Xe&&(Xe=C,n.classList.remove("show"))}function m(A){s.textContent="",a.textContent="",r.textContent="",c.textContent="",i.textContent=A,o.hidden=!1,o.classList.add("on"),n.classList.add("show"),window.setTimeout(()=>{ze||(n.classList.remove("show"),o.classList.remove("on"),o.hidden=!0)},4e3)}x.onclick=()=>Yo(-1),g.onclick=()=>Yo(1),u.onclick=Go,b.onclick=()=>{un(!0)},S.onclick=xt,window.addEventListener("keydown",A=>{if(!ze||A.metaKey||A.ctrlKey||A.altKey||A.target instanceof HTMLInputElement||A.target instanceof HTMLTextAreaElement)return;const C=A.key==="ArrowRight"?1:A.key==="ArrowLeft"?-1:0;if(C)Yo(C);else if(A.key===" ")F?xt():Yo(1);else if(A.key==="Escape")k.hidden?Go():E();else return;A.preventDefault(),A.stopImmediatePropagation()},!0),window.addEventListener("hashchange",()=>{if(/audienz/.test(location.hash)&&!ze){const A=/audienz(?!-demo)/.test(location.hash);un(A)||(ht=!0,L=A)}});function q(A,C){if(F){C>Xt&&n.classList.add("show");return}const V=Ze[Xe];if(V===Eo){C>Xt&&n.classList.add("show");return}Eo=V,Xt=C+900;const P=A.byId.get(V),W=P===void 0?null:A.bodies[P],K=qo(A,V);a.textContent=l(`Anliegen ${Xe+1} von ${Ze.length}`,`Matter ${Xe+1} of ${Ze.length}`),s.textContent=W?.node.title??V,r.textContent=W?W.path.slice(0,-1).map(re=>re.title).join(" › "):"",i.textContent=K?.text?.trim()||l("Kein Text zum Anliegen hinterlegt.","No text stored for this matter.");const we=K?.at?new Date(K.at):null;c.textContent=[we&&!isNaN(+we)?l("seit ","since ")+we.toLocaleDateString(Jo(),{day:"numeric",month:"long",year:"numeric"}):"",K?.by?l("gemeldet von ","reported by ")+K.by:""].filter(Boolean).join(" · "),x.disabled=Xe===0,g.disabled=Xe===Ze.length-1}const ne=new Ge,ue=new Ge,ie=new Ge,Be=new Ge;function Pe(A){rt=A,ht&&A.on&&A.u.bodies.length>1&&un(L);{const re=A.on&&!ze?A.u.bodies.reduce((Me,j)=>Me+(j.node.blocker?1:0),0):-1,oe=re<0?"":re?l(`Audienz · ${re}`,`Audience · ${re}`):l("Audienz","Audience");b.hidden!==re<0&&(b.hidden=re<0),oe&&b.textContent!==oe&&(b.textContent=oe)}if(ze&&!A.on&&Go(),!ze&&!at.size)return;const C=new Map;if(ze){const re=!(F&&N)&&Ze.length>0,oe=re?Xe+1:J?Ze.length:Xe;re&&C.set(Ze[Xe],tc);for(let Me=0;Me<nc&&oe+Me<Ze.length;Me++)C.set(Ze[oe+Me],oc(Me));q(A.u,A.now)}for(const[re,oe]of C){const Me=at.get(re);Me?(Me.to=oe,Me.in=!0):at.set(re,{id:re,w:0,spot:{...oe,x:oe.x+.5,y:oe.y+.15},to:oe,in:!0})}for(const re of at.values())C.has(re.id)||(re.in=!1);const V=A.camera.matrixWorld.elements,P=Math.tan(A.camera.fov*Math.PI/360),W=1-Math.exp(-A.dt*3.2);ue.set(V[0],V[1],V[2]),ie.set(V[4],V[5],V[6]),Be.set(-V[8],-V[9],-V[10]);const K=A.camera.position;let we=A.camera.near;for(const re of[...at.values()]){const oe=A.u.byId.get(re.id);if(re.w=Math.max(0,Math.min(1,re.w+(re.in?1:-1)*A.dt/(re.in?1.6:2.2))),oe===void 0||!re.in&&re.w<=0){at.delete(re.id);continue}re.spot.x+=(re.to.x-re.spot.x)*W,re.spot.y+=(re.to.y-re.spot.y)*W,re.spot.r+=(re.to.r-re.spot.r)*W;const Me=oe*3;ne.set(A.P[Me]-K.x,A.P[Me+1]-K.y,A.P[Me+2]-K.z);let j=ne.dot(Be);const _=j<A.camera.near*4;_&&(j=Math.max(ne.length(),A.camera.near*4));const pe=_?0:ne.dot(ue)/(j*P),de=_?0:ne.dot(ie)/(j*P),Ce=A.size[oe]/(re.spot.r*P),Te=ac(re.w),He=Math.exp(Math.log(j)*(1-Te)+Math.log(Ce)*Te),Je=(pe+(re.spot.x-pe)*Te)*He*P,Ee=(de+(re.spot.y-de)*Te)*He*P;A.P[Me]=K.x+Be.x*He+ue.x*Je+ie.x*Ee,A.P[Me+1]=K.y+Be.y*He+ue.y*Je+ie.y*Ee,A.P[Me+2]=K.z+Be.z*He+ue.z*Je+ie.z*Ee,we=Math.min(we,Math.max(.01,(He-A.size[oe]*2.5)*.5))}we<A.camera.near&&(A.camera.near=we,A.camera.updateProjectionMatrix())}const me=new Map;function qe(A){const C=rt;if(!at.size||!C)return-1;const V=C.u.bodies[A],P=V&&at.get(V.id);if(!P||P.w<.02)return-1;if(C.looks[A*10]>=0)return A;let W=me.get(A);if(W===void 0||C.looks[W*10]<0){const K=[];for(let we=0;we<C.u.bodies.length;we++)C.looks[we*10]>=0&&K.push(we);W=K.length?K[Math.floor(V.seed*K.length)%K.length]:A,me.set(A,W)}return W}return window.universeAudienz={start:un,stop:Go,next:()=>Yo(1),prev:()=>Yo(-1),hear:Ie,set dry(A){se=A},get dry(){return se},interrupt:xt,showFile:(A,C)=>Q([{node:A,path:C}]),get state(){return{active:ze,real:F,optio:N,over:J,stage:he,speaker:ye,at:Xe,total:Ze.length,now:Ze[Xe]??null,guests:[...at.values()].map(A=>({id:A.id,w:+A.w.toFixed(2),in:A.in})),mic:Ye,label:T.textContent,shown:B.map(A=>`${A.node}/${A.path}`),showing:R}}},{place:Pe,guest:qe}}function pc(e,o){const t=document.createElement("button");t.type="button",t.id="owner-cockpit-entry",t.hidden=!0,t.textContent=l("Cockpit","Cockpit"),t.setAttribute("aria-haspopup","dialog"),document.getElementById("offline").before(t);const n=document.createElement("dialog");n.id="owner-cockpit";const a=document.createElement("button");a.type="button",a.className="owner-cockpit-close",a.textContent=l("Schließen","Close"),a.autofocus=!0;const s=document.createElement("div");s.className="owner-cockpit-status";const r=document.createElement("p");r.setAttribute("role","status");const i=document.createElement("button");i.type="button",i.textContent=l("Erneut versuchen","Try again"),s.append(r,i);const c=document.createElement("iframe");c.hidden=!0,n.append(c,s,a),document.body.append(n);let d=!1;const h="/?cockpit=universe";let w=h,x=0;function g(){window.clearTimeout(x),d=!1,c.hidden=!0,s.hidden=!1,r.textContent=l("Das Cockpit konnte nicht geladen werden.","The cockpit could not load."),i.hidden=!1}function u(){window.clearTimeout(x),s.hidden=!1,i.hidden=!0,r.textContent=l("Cockpit wird geladen …","Loading the cockpit …"),c.src=w,x=window.setTimeout(g,12e3)}function p(){n.open||(w!==h&&(w=h,d=!1),n.showModal(),d||u())}function y(D,M,S){n.open&&n.close(),w=h+"&node="+encodeURIComponent(D)+(S?.file?"&file="+encodeURIComponent(S.file):S?.files?"&files=1":""),d=!1,M&&(n.setAttribute("aria-label",M),c.title=M),n.showModal(),u()}t.onclick=p,a.onclick=()=>n.close(),i.onclick=u;let T=!1;return n.addEventListener("pointerdown",D=>{T=D.target===n}),n.addEventListener("click",D=>{T&&D.target===n&&n.close(),T=!1}),n.addEventListener("close",()=>{window.clearTimeout(x),t.focus({preventScroll:!0}),o()}),window.addEventListener("keydown",D=>{!n.open||D.key!=="Escape"||(D.preventDefault(),D.stopImmediatePropagation(),n.close())},!0),window.addEventListener("message",D=>{if(D.origin!==location.origin||D.source!==c.contentWindow)return;const M=D.data;M?.source==="mind-owner-cockpit"&&(M.action==="ready"?(window.clearTimeout(x),d=!0,c.hidden=!1,s.hidden=!0):M.action==="error"?g():n.open&&M.action==="close"?n.close():n.open&&M.action==="fly"&&typeof M.id=="string"&&(n.close(),e(M.id)))}),{show:p,showNode:y,get open(){return n.open},setOwner(D){t.hidden=!D;const M=D?`${D} · Cockpit`:"Cockpit";t.title=M,n.setAttribute("aria-label",M),c.title=M}}}const fc=420;function gc(e,o=fc){const t=Math.floor(e.length/4),n=Math.min(o,t),a=new Float32Array(n*4);for(let s=0;s<n;s++){const r=Math.floor((s+.5)*t/n)*4;a.set(e.subarray(r,r+4),s*4)}return a}const mc=`
attribute vec4 iStar;
uniform sampler2D uMap; uniform vec2 uCentre; uniform float uHalf, uGlow;
varying vec2 vP; varying vec3 vCol;
void main() {
  vP = position.xy;
  if (uGlow <= 0.0) { vCol = vec3(0.0); gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec3 c = max(texture2D(uMap, vec2(iStar.x / (2.0 * uHalf) + uCentre.x, 1.0 - (iStar.z / (2.0 * uHalf) + uCentre.y))).rgb - 0.03, 0.0);
  float m = max(c.r, max(c.g, c.b));
  vec3 hue = c / max(0.10, m);                                  // the colour of the picture at this place, without its brightness
  float r = length(iStar.xz) / uHalf;
  vCol = hue * (0.35 + 0.65 * m) * (0.045 + 0.028 * (1.0 - smoothstep(0.0, 0.35, r))) * uGlow;   // the middle glows more
  vec4 mv = viewMatrix * modelMatrix * vec4(iStar.xyz, 1.0);
  mv.xy += position.xy * uHalf * (0.045 + 0.075 * iStar.w);     // always facing the eye
  gl_Position = projectionMatrix * mv;
}`,wc=`
varying vec2 vP; varying vec3 vCol;
void main() {
  float a = exp(-dot(vP, vP) * 3.4) - 0.034;                    // soft to the rim, nothing at the corners
  if (a <= 0.0) discard;
  gl_FragColor = vec4(vCol * a, 0.0);
}`,vc=`
.mark-box { display:flex; flex-direction:column; align-items:center; gap:7px; }
.mark-row { display:flex; gap:7px; justify-content:center; }
.mark-sep { width:1px; margin:6px 2px; background:color-mix(in srgb,var(--accent) 35%,transparent); }
.mark-b.none { opacity:.42; border-style:dashed; }
.mark-b[hidden], .mark-sep[hidden], .mark-about[hidden] { display:none; }
.mark-b.mark-about { color:#f3e2c4; background:color-mix(in srgb,#caa46a 18%,var(--panel)); border-color:#caa46a; }
.mark-b.mark-about:hover { border-color:#f3d9aa; background:color-mix(in srgb,#caa46a 35%,var(--panel)); }
.mark-b { width:34px; height:34px; border-radius:50%; display:grid; place-items:center; padding:0; cursor:pointer; color:var(--text); background:var(--panel); border:1px solid color-mix(in srgb,var(--accent) 35%,transparent); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px); transition:border-color .18s, background .18s, transform .18s; position:relative; }
.mark-b:hover, .mark-b:focus-visible { z-index:21; border-color:var(--accent); transform:scale(1.07); }
.mark-b.on { background:color-mix(in srgb,var(--accent) 30%,var(--panel)); border-color:var(--accent); }
.mark-b svg { width:17px; height:17px; fill:none; stroke:currentColor; stroke-width:1.6; stroke-linecap:round; stroke-linejoin:round; }
.mark-b span { position:absolute; left:50%; top:calc(100% + 9px); z-index:20; transform:translateX(-50%) scaleX(.85); opacity:0; pointer-events:none; white-space:nowrap; font-size:11.5px; padding:4px 9px; border-radius:999px; background:var(--panel); border:1px solid color-mix(in srgb,var(--accent) 25%,transparent); transition:opacity .16s, transform .16s; }
.mark-b:hover span, .mark-b:focus-visible span { opacity:1; transform:translateX(-50%) scaleX(1); }
`,$o={way:'<svg viewBox="0 0 20 20"><circle cx="4" cy="15.5" r="1.8"/><circle cx="16" cy="4.5" r="1.8"/><path d="M5.6 14.4C9 12 7 8.5 10.2 7.6c1.8-.5 3 .2 4.4-2"/></svg>',open:'<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="2"/><path d="M10 8V3.2M10 12v4.8M8 10H3.2M12 10h4.8"/><circle cx="10" cy="2.6" r=".9"/><circle cx="10" cy="17.4" r=".9"/><circle cx="2.6" cy="10" r=".9"/><circle cx="17.4" cy="10" r=".9"/></svg>',mail:'<svg viewBox="0 0 20 20"><rect x="2.8" y="4.8" width="14.4" height="10.4" rx="1.8"/><path d="m3.4 6 6.6 5 6.6-5"/></svg>',wa:'<svg viewBox="0 0 20 20"><path d="M10 2.8a7.2 7.2 0 0 0-6.2 10.9L3 17l3.4-.8A7.2 7.2 0 1 0 10 2.8z"/><path d="M7.4 7.2c-.3 1.200.6 2.800 1.800 3.900 1.100 1 2.400 1.600 3.400 1.400l.5-1.300-1.500-.8-.7.7c-.8-.3-1.700-1.200-2-2l.7-.7-.8-1.500z"/></svg>',li:'<svg viewBox="0 0 20 20"><rect x="2.8" y="2.8" width="14.4" height="14.4" rx="2.4"/><path d="M6.4 8.6v5M6.4 6.1v.1M9.6 13.600v-5M9.600 10.800c0-1.400 1-2.200 2.100-2.200s1.900.8 1.900 2.200v2.800"/></svg>',about:'<svg viewBox="0 0 20 20"><circle cx="7" cy="7.4" r="2.600"/><path d="M2.600 15.600c.4-2.400 2.200-3.800 4.400-3.800 1.200 0 2.300.4 3.100 1.200"/><path d="M12 9.400h5.400v4.400h-2.600l-1.600 1.600v-1.600H12z"/></svg>',fly:'<svg viewBox="0 0 20 20"><path d="M3.5 10.5 16.5 4l-4.6 12.6-2.3-5.2z"/><path d="M9.6 11.4 16.5 4"/></svg>'},Ao="255,234,200";function bc(e){const o=document.createElement("style");o.textContent=vc,document.head.appendChild(o);const t=document.getElementById("sky"),n=document.createElement("canvas"),a=n.getContext("2d");n.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none",t.after(n);let s=!0,r=!1,i="",c=!1,d=null,h=0,w=!1;const x=new Map;async function g(E){if(!w){w=!0;try{const v=await(await fetch("/api/state")).json(),Q=new Map,F=J=>{const L=E.byId.get(J);return L!==void 0&&(L===0||E.bodies[L].kind==="person")},N=(J,L)=>{J===L||!F(J)||!F(L)||((Q.get(J)??Q.set(J,new Set).get(J)).add(L),(Q.get(L)??Q.set(L,new Set).get(L)).add(J))};for(const J of v.edges??[])J.primary||N(J.from,J.to);d=Q,x.clear()}catch{}finally{w=!1,h=performance.now()}}}const u=(E,v)=>{const Q=E.byId.get(v),F=Q===void 0?null:E.bodies[Q].node.connectionVia??null,N=F?E.byId.get(F):void 0;return F&&N!==void 0&&N!==Q&&E.bodies[N].kind==="person"?F:null};function p(E,v){if(!d)return null;const Q=x.get(v.id);if(Q)return Q;const F=E.bodies[0].id,N=[v.id],J=new Set(N);let L=!0;const $=()=>{for(let se=u(E,N[N.length-1]);se&&!J.has(se);se=u(E,se))N.push(se),J.add(se)};if($(),N.length===1&&!d.get(v.id)?.has(F)){const se=new Map([[v.id,""]]),xe=[v.id];let Z="";for(;xe.length&&!Z;){const ve=xe.shift();for(const ae of d.get(ve)??[])if(!se.has(ae)){if(se.set(ae,ve),ae===F||u(E,ae)||d.get(ae)?.has(F)){Z=ae;break}xe.push(ae)}}if(Z){const ve=[];for(let ae=Z;ae&&ae!==v.id;ae=se.get(ae))ve.unshift(ae);for(const ae of ve)ae!==F&&(N.push(ae),J.add(ae));$()}else L=!1}const he=[0,...N.reverse().map(se=>E.byId.get(se)).filter(se=>se!==void 0&&se!==0)],ye={ids:he,known:L};return x.set(v.id,ye),ye}const y=document.createElement("div");y.className="mark-box";const T=document.createElement("div");T.className="mark-row",y.append(T);const D=(E,v,Q)=>{const F=document.createElement("button");return F.type="button",F.className="mark-b",F.innerHTML=E+`<span>${v}</span>`,F.setAttribute("aria-label",v),F.onclick=N=>{N.stopPropagation(),Q(),U()},T.append(F),F};let M=-1,S=null;const I=D($o.way,l("Weg von dir hierher","The way from you to here"),()=>{s=!s}),k=D($o.open,l("Aufklappen: was hier kreist","Unfold: what orbits here"),()=>{r=!r});D($o.fly,l("Hinfliegen (Doppelklick)","Fly there (double-click)"),()=>{M>=0&&e.fly(M)});const U=()=>{I.classList.toggle("on",s),k.classList.toggle("on",r)},Y=document.createElement("div");Y.className="mark-sep",T.append(Y);const f={mail:D($o.mail,l("E-Mail","Email"),()=>void O("mail")),whatsapp:D($o.wa,"WhatsApp",()=>void O("whatsapp")),linkedin:D($o.li,"LinkedIn",()=>void O("linkedin"))},b=D($o.about,l("Über diese Person sprechen","Talk about this person"),()=>{M>=0&&e.about(M)});b.classList.add("mark-about"),T.insertBefore(b,Y);const B=E=>E.node.connectionContact??{},R=()=>{const E=S?B(S):{},v={mail:E.email??E.emails?.[0],whatsapp:E.phone,linkedin:E.linkedin},Q=S?.node.title??"";Object.keys(f).forEach(F=>{const N=f[F];N.hidden=!S,N.classList.toggle("none",!v[F]);const J=F==="mail"?l("E-Mail","Email"):F==="whatsapp"?"WhatsApp":"LinkedIn";N.querySelector("span").textContent=v[F]?l(`${J} an ${Q}`,`${J} to ${Q}`):l(`${J}: noch nicht hinterlegt – Klick trägt es ein`,`${J}: not stored yet – a click adds it`)}),Y.hidden=!S,b.hidden=!S,S&&(b.querySelector("span").textContent=l(`Über ${Q} sprechen`,`Talk about ${Q}`),b.setAttribute("aria-label",l(`Über ${Q} sprechen`,`Talk about ${Q}`)))};async function H(E,v){try{const Q=await(await fetch("/api/state")).json(),F=Q.nodes.find(L=>L.id===E);if(!F)return!1;const N={...F.connectionContact??{},...v};return Object.keys(N).forEach(L=>{N[L]||delete N[L]}),F.connectionContact=N,(await fetch("/api/state",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(Q)})).ok}catch{return!1}}async function O(E){const v=S;if(!v)return;const Q=B(v),F=v.node.title,N=[...new Set([Q.email,...Q.emails??[]].filter(L=>!!L))];let J=E==="mail"?N[0]:E==="whatsapp"?Q.phone:Q.linkedin;if(E==="mail"&&N.length>1){const L=prompt(l("E-Mail-Adresse auswählen (Nummer):","Choose email address (number):")+`
`+N.map(($,he)=>he+1+". "+$).join(`
`));if(!L||(J=N[Number(L)-1],!J))return}if(!J){let L=prompt(E==="mail"?l(`E-Mail-Adresse von ${F}:`,`Email address of ${F}:`):E==="whatsapp"?l(`Mobilnummer von ${F} (mit Ländervorwahl, z. B. +49 …):`,`Mobile number of ${F} (with country code, e.g. +1 …):`):l(`LinkedIn-Profil von ${F} (Adresse):`,`LinkedIn profile of ${F} (address):`),"")?.trim();if(!L)return;if(E==="linkedin"&&!/^https?:\/\//.test(L)&&(L="https://"+L),!(E==="mail"?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(L):E==="whatsapp"?L.replace(/\D/g,"").length>=6:/^https:\/\/([a-z]+\.)?linkedin\.com\//.test(L))){e.note(E==="mail"?l("Das ist keine E-Mail-Adresse.","That is not an email address."):E==="whatsapp"?l("Das ist keine Telefonnummer.","That is not a phone number."):l("Das ist keine LinkedIn-Adresse.","That is not a LinkedIn address."));return}const he=E==="mail"?{email:L}:E==="whatsapp"?{phone:L}:{linkedin:L};if(!await H(v.id,he)){e.note(l("Nicht gespeichert – der Stand hat sich gerade geändert. Bitte noch einmal.","Not saved – the state has just changed. Please try again."));return}v.node.connectionContact={...Q,...he},R(),e.note(l(`Bei ${F} hinterlegt.`,`Stored for ${F}.`)),J=L}E==="mail"?location.href="mailto:"+J:E==="whatsapp"?window.open("https://wa.me/"+J.replace(/[^\d+]/g,"").replace(/^\+/,"").replace(/^00/,""),"_blank","noopener"):window.open(J,"_blank","noopener")}U(),R();function ee(E,v){return E.id!==i&&(i=E.id,s=!0,r=!1,U()),T.querySelector(".mark-wormhole")?.remove(),v&&T.append(v),M=E.i,k.hidden=!E.children.length,S=E.kind==="person"?E:null,R(),y}function ge(E){const v=E.selected>=0?E.u.bodies[E.selected]:null,Q=E.on&&!!v&&(s||r);if(Q!==c&&(c=Q,n.style.display=Q?"block":"none"),!Q||!v)return;const F=Math.min(window.devicePixelRatio||1,2),N=Math.round(E.w*F),J=Math.round(E.h*F);(n.width!==N||n.height!==J)&&(n.width=N,n.height=J),a.setTransform(F,0,0,F,0,0),a.clearRect(0,0,E.w,E.h),a.globalCompositeOperation="lighter",a.lineCap="round",a.lineJoin="round";const L=he=>E.screen[he*4+2]>0?[E.screen[he*4],E.screen[he*4+1],E.screen[he*4+3]]:null,$=E.now/1e3;if(s){const he=v.kind==="person";he&&!w&&(!d||E.now-h>12e4)&&g(E.u);const ye=he?p(E.u,v):null,se=he?ye?.ids??[]:v.path.map(ae=>E.u.byId.get(ae.id)).filter(ae=>ae!==void 0);!he&&se[0]!==0&&se.unshift(0);const xe=se.filter(ae=>!!L(ae)),Z=xe.map(L).filter(ae=>!!ae);if(ye&&!ye.known&&Z.length>1){a.setLineDash([7,9]),a.beginPath(),a.moveTo(Z[0][0],Z[0][1]),a.lineTo(Z[Z.length-1][0],Z[Z.length-1][1]),a.lineWidth=5,a.strokeStyle=`rgba(${Ao},.12)`,a.stroke(),a.lineWidth=1.8,a.strokeStyle=`rgba(${Ao},.85)`,a.stroke(),a.setLineDash([]);const ae=(Z[0][0]+Z[Z.length-1][0])/2,ke=(Z[0][1]+Z[Z.length-1][1])/2;a.globalCompositeOperation="source-over",a.font="11px system-ui, sans-serif",a.textAlign="center",a.lineWidth=3,a.strokeStyle="rgba(6,8,14,.75)",a.strokeText(l("Weg unbekannt","Way unknown"),ae,ke-7),a.fillStyle=`rgba(${Ao},.9)`,a.fillText(l("Weg unbekannt","Way unknown"),ae,ke-7),a.globalCompositeOperation="lighter"}else if(Z.length>1){const ae=()=>{a.beginPath();let ke=Z[0][0],Qe=Z[0][1];if(E.blackHole&&xe[0]===0){const Ye=Z[1][0]-ke,et=Z[1][1]-Qe,nt=Math.hypot(Ye,et),Ne=Math.min(nt,Z[0][2]*1.07);nt>0&&(ke+=Ye/nt*Ne,Qe+=et/nt*Ne)}a.moveTo(ke,Qe);for(let Ye=1;Ye<Z.length;Ye++)a.lineTo(Z[Ye][0],Z[Ye][1])};a.setLineDash([]),ae(),a.lineWidth=9,a.strokeStyle=`rgba(${Ao},.07)`,a.stroke(),a.lineWidth=3.5,a.strokeStyle=`rgba(${Ao},.16)`,a.stroke(),a.lineWidth=1.3,a.strokeStyle=`rgba(${Ao},.7)`,a.stroke(),a.setLineDash([2,16]),a.lineDashOffset=-$*26,a.lineWidth=2.6,a.strokeStyle="rgba(255,250,240,.85)",ae(),a.stroke(),a.setLineDash([]),Z.forEach((ke,Qe)=>{Qe===Z.length-1||E.blackHole&&xe[Qe]===0||(a.beginPath(),a.arc(ke[0],ke[1],3,0,Math.PI*2),a.fillStyle=`rgba(${Ao},.85)`,a.fill())}),ye&&(a.globalCompositeOperation="source-over",a.font="11px system-ui, sans-serif",a.textAlign="left",xe.forEach((ke,Qe)=>{if(Qe===0||Qe===xe.length-1)return;const Ye=Z[Qe],et=E.u.bodies[ke].node.title;a.lineWidth=3,a.strokeStyle="rgba(6,8,14,.75)",a.strokeText(et,Ye[0]+8,Ye[1]-6),a.fillStyle=`rgba(${Ao},.92)`,a.fillText(et,Ye[0]+8,Ye[1]-6)}),a.globalCompositeOperation="lighter")}const ve=L(v.i);if(ve&&E.blackHole&&v.id==="owner"){const ae=Math.max(12,ve[2]*1.5)+5;a.globalCompositeOperation="source-over",a.beginPath(),a.arc(ve[0],ve[1],ae,0,Math.PI*2),a.lineWidth=1,a.strokeStyle="rgba(195,215,240,.42)",a.stroke(),a.globalCompositeOperation="lighter"}else if(ve){const ae=Math.max(12,ve[2]*1.5)+5+Math.sin($*2.2);a.beginPath(),a.arc(ve[0],ve[1],ae,0,Math.PI*2),a.lineWidth=1.4,a.strokeStyle=`rgba(${Ao},.8)`,a.stroke(),a.lineWidth=6,a.strokeStyle=`rgba(${Ao},.1)`,a.stroke()}}if(r){const he=L(v.i);if(he){v.children.forEach(ye=>{const se=L(ye);if(!se)return;a.beginPath();let xe=he[0],Z=he[1];if(E.blackHole&&v.id==="owner"){const ve=se[0]-xe,ae=se[1]-Z,ke=Math.hypot(ve,ae);if(ke<=he[2]*1.07)return;xe+=ve/ke*he[2]*1.07,Z+=ae/ke*he[2]*1.07}a.moveTo(xe,Z),a.lineTo(se[0],se[1]),a.lineWidth=1,a.strokeStyle="rgba(214,230,255,.38)",a.stroke(),a.beginPath(),a.arc(se[0],se[1],2.6,0,Math.PI*2),a.fillStyle="rgba(226,238,255,.9)",a.fill()}),a.globalCompositeOperation="source-over",a.lineWidth=.85,a.strokeStyle="rgba(195,215,245,.75)";for(const ye of E.leaders??[])a.beginPath(),a.moveTo(ye.x,ye.y),a.lineTo(ye.endX,ye.endY),a.stroke()}}}return{buttons:ee,frame:ge,get state(){return{way:s,open:r,forId:i}}}}const cs=e=>e.replace(/^[?#]/,"").split("&").includes("fps=1");if(cs(location.search)||cs(location.hash)){const e=document.createElement("div");e.style.cssText="position:fixed;top:8px;right:8px;z-index:9999;padding:4px 8px;border-radius:6px;background:rgba(0,0,0,.55);color:#cfe;font:12px/1.3 ui-monospace,Menlo,monospace;pointer-events:none;white-space:pre",e.textContent=l("… Bilder/s","… fps"),document.body.appendChild(e);const o=[];let t=performance.now(),n=t;const a=s=>{o.push(s-t),t=s;let r=o.reduce((i,c)=>i+c,0);for(;r>1e3&&o.length>1;)r-=o.shift();if(s-n>250){n=s;const i=o.length*1e3/r,c=Math.max(...o);e.textContent=l(`${i.toFixed(0)} Bilder/s
längste Pause ${c.toFixed(0)} ms`,`${i.toFixed(0)} fps
longest gap ${c.toFixed(0)} ms`),e.style.color=i>=55?"#cfe":i>=30?"#fd8":"#f99"}requestAnimationFrame(a)};requestAnimationFrame(a)}const bt=e=>document.getElementById(e),ao=bt("sky"),I0=bt("labels"),Do=bt("card"),n0=bt("say"),wo=bt("q"),nn=bt("mic"),Ws=bt("worlds");function xc(){document.title=l("Mind · Universum","Mind · Universe");const e=bt("to-map");e.textContent=l("← Karte","← Map"),e.title=l("Zurück zur 2D-Karte – der gewählte Körper bleibt ausgewählt","Back to the 2D map – the chosen body stays selected"),Ws.title=l("Welt wechseln","Change world"),bt("offline").textContent=l("keine Verbindung","no connection"),bt("talk").setAttribute("aria-label",l("Gespräch","Conversation")),wo.placeholder=l("Bring mich zu … · Zeig mir meine … · Enterprise · Bring mich zurück · Welt Unterwasser","Take me to … · Show me my … · Enterprise · Take me back · World Underwater"),wo.setAttribute("aria-label",l("Befehl","Command")),nn.title=l("Befehl sprechen","Speak a command"),nn.setAttribute("aria-label",nn.title);const o=document.querySelector("#cmd .hint");o&&(o.textContent=l("Ziehen dreht · Rad zoomt · W A S D bewegt · Klick fliegt an · / schreibt · ⌫ zurück","Drag rotates · wheel zooms · W A S D moves · click flies there · / types · ⌫ back"))}xc();const Wt=e=>[parseInt(e.slice(1,3),16)/255,parseInt(e.slice(3,5),16)/255,parseInt(e.slice(5,7),16)/255],a0=(e,o,t)=>[e[0]+(o[0]-e[0])*t,e[1]+(o[1]-e[1])*t,e[2]+(o[2]-e[2])*t],ft=e=>new Ge(e[0],e[1],e[2]),Bc=4,F0=50,vo=ka??new $i({canvas:ao,antialias:!0,alpha:!1,powerPreference:"high-performance"}),Ks=matchMedia("(max-width: 700px) and (pointer: coarse)").matches;vo.setPixelRatio(Math.min(window.devicePixelRatio||1,Ks?1.25:2));const mt=new _i,fe=new er(F0,1,.05,1e6),dn=new URLSearchParams(location.search),Ga=dn.get("centre")!=="sun",bo=!["aus","off","0"].includes(dn.get("stars")??""),hn=bo&&dn.get("grade")!=="classic",ds=Number(dn.get("density")??(Ks?"80000":"500000")),Gn=bo?Math.min(5e5,Math.max(0,Number.isFinite(ds)?Math.floor(ds):5e5)):0,u0=Math.floor(Gn*.1),va=Gn-u0,p0=new Yn,s0=new Yn,pt={uTime:{value:0},uRes:{value:new Ht(1,1)},uWarp:{value:0},uStarStyle:{value:bo?1:0},uArtGrade:{value:hn?1:0},uStarNear:{value:0},uPrevVP:{value:p0},uMotionScale:{value:1}};let f0=!1;const xo=()=>{const e=new nr;return e.setAttribute("position",new Bn(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e.instanceCount=0,e},yt=(e,o,t,n)=>{const a=new rn(new Float32Array(Math.max(1,t)*n),n);return a.setUsage(c0),e.setAttribute(o,a),a},Nt=(e,o,t,n)=>new sr({vertexShader:e,fragmentShader:o,uniforms:{...pt,...t},depthTest:!1,depthWrite:!1,transparent:n!=="none",blending:n==="none"?lr:cr,blendEquation:rr,blendSrc:L0,blendDst:n==="add"?L0:ir}),Ya=(e,o)=>{const t=new Mo(e,new or);return t.frustumCulled=!1,t.renderOrder=o,mt.add(t),t},Zs=new C0;Zs.setAttribute("position",new Bn(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const hs=Ya(Zs,0);let Po=xo(),Io=xo(),Rt=xo();const Rn=Ya(Po,1),Ma=Ya(Io,2),g0=Ya(Rt,3),Zt=new tr(new Uint8Array([0,0,0,255]),1,1);Zt.needsUpdate=!0;const be={uCentreHole:{value:new Ht(1,0)},uArtMap:{value:Zt},uArtCentre:{value:new Ht(.5,.5)},uArtHalf:{value:1},uArtAngle:{value:0},uArtGas:{value:0},uNeb:{value:Zt},uNebK:{value:0},uNebOff:{value:new Ht},uNebSpan:{value:new Ht(1,1)},uFar:{value:Zt},uFarK:{value:0},uFarDir:{value:new Ge(1,0,0)},uFarSize:{value:new Ht(.1,.1)},uFar2:{value:Zt},uFarK2:{value:0},uFarDir2:{value:new Ge(1,0,0)},uFarSize2:{value:new Ht(.1,.1)},uHoleTex:{value:Zt},uHoleSize:{value:new Ht(1,1)},uVol:{value:Zt},uVolK:{value:0},uVolC:{value:new Ge},uVolR:{value:new Ht(1,2)},uVolS:{value:new Ht},uVolP:{value:new Ge(1,1,1)},uHole:{value:new Ge},uHoleAxis:{value:new Ge(0,-1,0)},uHoleR:{value:new Ht},uCam:{value:new Ge},uTan:{value:1},uRight:{value:new Ge},uUp:{value:new Ge},uFwd:{value:new Ge},uBgA:{value:new Ge},uBgB:{value:new Ge},uBgC:{value:new Ge}},Ro={uHoleImpulse:{value:new ar},uVoiceRim:{value:0},uNear:{value:0},uGlow:{value:Bc},uMinPx:{value:1.3},uBlocker:{value:new Ge},uActive:{value:new Ge},uSelect:{value:new Ge},uBgA:be.uBgA,uBgB:be.uBgB,uBgC:be.uBgC},Sn={uColor:{value:new Ge},uDash:{value:0},uWidth:{value:1}};let z=Ls({nodes:[],edges:[]}),Da=-1,te=M0(z),Ve=new Float32Array(3),en=new Float32Array(3),ba=new Float32Array(1),m0=[],Tn=new Float32Array(3),Ft=new Float32Array(10),lt=new Float32Array(4),Le={};const As=new URLSearchParams(location.search).get("welt")??localStorage.getItem("mind-universe-world")??"";let Re=mo.find(e=>e.id===As)??mo.find(e=>e.aliases.some(o=>o.toLowerCase()===As))??mo[0],Bo=new Set,w0=[],Ia=null;const qs=()=>{const e=document.activeElement;return e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement};let De=-1,so=-1,$e=0,Oo=!0,xa=0;const Lo=()=>!!te.yRange,X={target:new Ge,dist:400,yaw:.6,pitch:.55};let _e=null,zn=-1;const yn=[],ln=new Set,Fa=new URLSearchParams(location.search).get("vergleich")==="1",js=Fa?1e3:Date.now()/1e3%1e5,us=performance.now();function ps(e){const o=Re.palette,t=[1,1,1],n=(s,r)=>Wt(s[r%s.length]);if(e.kind==="sun")return Wt(o.sun);if(e.kind==="person"){const s=n(o.sectors,e.region),r=[1,1,.94,.86,.74,.62][e.tier]??.6;return[s[0]*r,s[1]*r,s[2]*r]}const a=e.zone==="work"?n(o.regions,e.region):e.zone==="life"?n(o.life,e.region):e.zone==="net"?Wt(o.station):Wt(o.dust);return e.kind==="planet"?a0(a,t,.12):e.kind==="moon"?a0(a,t,.3):e.kind==="dust"?a0(a,Wt(o.dust),.55):a}function Sa(e,o=!0){const t=new URLSearchParams(location.search),n=[...t.keys()].every(c=>["welt","renderer","vergleich","stars","density","cull","grade","gas","cloud","utm_source"].includes(c));if(e.id!=="weltall"&&(ka||o&&n&&t.get("renderer")!=="webgl"&&!location.hash.includes("schau="))){location.href="/universe.html?welt="+e.id+location.hash;return}if(Re=e,be.uCentreHole.value.y=0,pt.uArtGrade.value=hn&&e.id==="weltall"?1:0,pt.uStarStyle.value=bo&&e.id==="weltall"?1:0,f0=!1,!e.embed)try{localStorage.setItem("mind-universe-world",e.id)}catch{}const a=e.palette;be.uBgA.value.copy(ft(Wt(a.bg[0]))),be.uBgB.value.copy(ft(Wt(a.bg[1]))),be.uBgC.value.copy(ft(Wt(a.bg[2]))),Ro.uBlocker.value.copy(ft(Wt(a.blocker))),Ro.uActive.value.copy(ft(Wt(a.active))),Ro.uSelect.value.copy(ft(Wt(a.select))),Sn.uColor.value.copy(ft(Wt(e.orbit.color))),Sn.uDash.value=e.orbit.dash,Sn.uWidth.value=e.orbit.width;for(const c of[hs,Rn,Ma,g0])c.material.dispose();hs.material=Nt(Yi,Gi(e.background),be,"none"),Rn.material=Nt(Hi,Pi(e.haze),{},"add"),Ma.material=Nt(qi,Zi,Sn,"add");const r=e.id==="weltall"&&!ka&&["gargantua","gargantua-v3"].includes(t.get("hole")??"gargantua")?e.body.replace("vec4 worldBody(",(t.get("hole")==="gargantua-v3"?Qr:Er)+`
vec4 worldBody(`).replace("vec4 fullHole=blackHole(p,d);","vec4 fullHole=gargantuaExperiment(p,d);"):e.body;g0.material=Nt(Xi,ji(r),Ro,"over"),di(),te=(e.motion??M0)(z),Rn.visible=te.hazes??!e.motion,$s(),oi(),ai(),si(),ni(),Ro.uNear.value=e.markers==="near"?1:0,z.bodies.length&&(_e=null,X.dist=$e>=0&&z.bodies[$e]&&De>=0?Zo(te.frame($e,!1)):te.home,te.homeView&&(X.yaw=te.homeView.yaw,X.pitch=te.homeView.pitch)),yc(e.embed);const i=document.documentElement.style;document.documentElement.dataset.world=e.id,i.setProperty("--accent",e.ui.accent),i.setProperty("--panel",e.ui.panel),i.setProperty("--text",e.ui.text),i.setProperty("--page",e.ui.page),i.setProperty("--label-font",e.labels.font),i.setProperty("--label-color",e.labels.color),i.setProperty("--label-shadow",e.labels.shadow),i.setProperty("--label-transform",e.labels.transform),i.setProperty("--label-spacing",e.labels.spacing),i.setProperty("--blocker",a.blocker),i.setProperty("--active",a.active),Ws.replaceChildren(...mo.map(c=>{const d=document.createElement("button");return d.type="button",d.textContent=c.name,d.className=c.id===e.id?"on":"",d.onclick=()=>{Sa(c),dt(l(`Welt: ${c.name}`,`World: ${c.name}`))},d})),o&&(xa=1),Et()}let Co=null;function yc(e){if(document.body.classList.toggle("embedded",!!e),!e){Co?.remove(),Co=null;return}Co?.getAttribute("src")!==e&&(Co?.remove(),Co=document.createElement("iframe"),Co.id="embed",Co.src=e,Co.title=Re.name,document.body.append(Co))}const kc=()=>te.orbits??(Re.motion?[]:z.orbits);let Xs=[];function $s(){const e=Xs=kc().map((o,t)=>({orbit:o,originalIndex:t})).filter(({orbit:o})=>o.draw);Io.dispose(),Io=xo(),Le.oC=yt(Io,"iC",e.length,3),Le.oAx=yt(Io,"iAx",e.length,3),Le.oAz=yt(Io,"iAz",e.length,3),Le.oRA=yt(Io,"iRA",e.length,2),e.forEach(({orbit:o},t)=>{Le.oAx.array.set(o.ax,t*3),Le.oAz.array.set(o.az,t*3)}),Io.instanceCount=e.length,Ma.geometry=Io,Ma.visible=e.length>0}const Ua=new Map,Ra=(e,o)=>{let t=Ua.get(e);return t?t.image&&o?.(t):(t=new ur().load(e,n=>{n.anisotropy=Math.min(8,vo.capabilities.getMaxAnisotropy()),n.needsUpdate=!0,o?.(n)}),t.wrapS=pr,Ua.set(e,t)),t},Ec=hn&&dn.get("gas")!=="0",Ta={value:0},Dt={uCentreHole:be.uCentreHole,uNucleus:{value:0},uSoftGas:{value:0},uCloudOrganic:{value:dn.get("cloud")==="round"?0:1},uMap:{value:Zt},uFade:{value:1},uCentre:{value:new Ht(.5,.5)},uHalf:{value:1}};let po=null,tn=null,oo=null,Tt=null;const v0={value:0};let an=[],Vt=null,wn=0,vn=0;const b0={value:1},Nn={value:1};let Kt=null;const _s={value:0},x0={value:1};let kt=null,Pt=-1,S0=0,Jt=0;const ei={value:0},B0={value:1},fs=new Ge;function Qc(e){const o=new Float32Array(e);for(let t=0;t<e;t++)o[t]=(t+.5)/Math.max(1,e);return new rn(o,1)}function la(e,o){const t=xo(),n=e.length/4;return t.setAttribute("iStar",new rn(e,4)),t.setAttribute("iRank",o?new rn(o,1):Qc(n)),t.instanceCount=n,t}function za(e,o){const t=e.getAttribute("iRank").array;let n=0,a=t.length;for(;n<a;){const s=n+a>>>1;t[s]<o?n=s+1:a=s}return n}function Cc(e){const o=new Float32Array(e*4);let t=77321;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e;a++){const s=n()*Math.PI*2,r=n()*2-1,i=Math.sqrt(1-r*r),c=.16+.84*Math.cbrt(n()),d=.65+.35*n();o.set([Math.cos(s)*i*c,r*c*d,Math.sin(s)*i*c,n()],a*4)}return o}function Mc(e){if(!kt)return;const o=De>0?De:$e>0?$e:-1,t=o>0&&X.dist<230;if(Pt!==o&&Jt>.005)Jt=Math.max(0,Jt-e*3);else{if(Pt!==o&&(Pt=o),Pt>0&&z.bodies[Pt]){Ko(Pt,fs),kt.position.copy(fs);const r=Math.max(35,Math.min(160,(te.size[Pt]??1)*18));kt.scale.setScalar(r),kt.rotation.y=z.bodies[Pt].seed*Math.PI*2}const a=Pt>0?fe.position.distanceTo(kt.position):1/0,s=t&&Pt===o?1-Uo.smoothstep(a,28,155):0;Jt+=(s-Jt)*Math.min(1,e*4)}ei.value=(hn?.28:.36)*Jt,B0.value=Math.max(.01,Math.min(1,Jt*1.35));const n=kt.geometry;n.instanceCount=za(n,B0.value),kt.visible=Jt>.005&&Pt>0,S0=kt.visible?n.instanceCount:0}const gs=new mr,ms=new Yn,ws=new Yn,ca=new Yn,ti=dn.get("cull")!=="0";function Dc(e,o){if(!Vt)return;Vt.rotation.y=e;const t=X.dist/Math.max(1,te.disc?.half??1),n=1-Uo.smoothstep(t,.1,1);Nn.value=.018+.982*n,b0.value=hn?.1+.3*n:.18+.62*n;const a=o>.001?80:4;ca.copy(fe.projectionMatrix),ca.elements[0]/=1+2*a/Math.max(1,pt.uRes.value.x),ca.elements[5]/=1+2*a/Math.max(1,pt.uRes.value.y),ws.makeRotationY(e),ms.multiplyMatrices(ca,fe.matrixWorldInverse).multiply(ws),gs.setFromProjectionMatrix(ms),wn=0,vn=0;let s=0;for(const{mesh:i,bounds:c}of an){i.rotation.y=e,i.visible=gs.intersectsBox(c);const d=i.geometry,h=d.getAttribute("iStar").count;d.instanceCount=za(d,Nn.value),i.visible&&(s+=h,wn+=d.instanceCount,vn++)}Vt.visible=!ti||t>.65||s>va*.78;const r=Vt.geometry;if(r.instanceCount=za(r,Nn.value),Vt.visible){for(const{mesh:i}of an)i.visible=!1;wn=r.instanceCount,vn=1}}function Ic(e){const o=new Float32Array(e*4);let t=918273;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e;a++){const s=n()*Math.PI*2,r=n()*2-1,i=Math.sqrt(1-r*r),c=7+100*Math.pow(n(),2.3);o.set([Math.cos(s)*i*c,r*c*.78,Math.sin(s)*i*c,n()],a*4)}return o}function oi(){Tt&&(mt.remove(Tt),Tt.geometry.dispose(),Tt.material.dispose(),Tt=null);for(const c of[po,tn,oo,Vt,kt,Kt,...an.map(d=>d.mesh)])c&&(mt.remove(c),c.geometry.dispose(),c.material.dispose());po=tn=oo=Vt=kt=Kt=null,Jt=0,Pt=-1,S0=0,an=[],wn=0,vn=0;const e=te.disc;if(!e)return;Dt.uMap.value=Ra(e.image),Dt.uCentre.value.set(e.centre[0],e.centre[1]),Dt.uHalf.value=e.half,be.uArtMap.value=Dt.uMap.value,be.uArtCentre.value.copy(Dt.uCentre.value),be.uArtHalf.value=e.half;const o=-e.centre[0]*2*e.half,t=(1-e.centre[0])*2*e.half,n=-e.centre[1]*2*e.half,a=(1-e.centre[1])*2*e.half,s=new C0;s.setAttribute("position",new Bn(new Float32Array([o,0,n,t,0,n,t,0,a,o,0,a]),3)),s.setAttribute("uv",new Bn(new Float32Array([0,1,1,1,1,0,0,0]),2)),s.setIndex([0,1,2,0,2,3]),po=new Mo(s,Nt(Ji,Oi,Dt,"add")),po.material.side=dr;const r=xo(),i=new rn(e.stars,4);r.setAttribute("iStar",i),r.instanceCount=e.stars.length/4,tn=new Mo(r,Nt(V0,N0,Dt,"add")),po.renderOrder=.4,tn.renderOrder=.6;for(const c of[po,tn])c.frustumCulled=!1,mt.add(c);if(bo&&Re.id==="weltall"){const c=gc(e.stars),d=xo();d.setAttribute("iStar",new rn(c,4)),d.instanceCount=c.length/4,Tt=new Mo(d,Nt(mc,wc,{...Dt,uGlow:v0},"add")),Tt.frustumCulled=!1,Tt.renderOrder=.45,Tt.visible=!1,mt.add(Tt)}if(Ec&&Re.id==="weltall"){const c=Math.min(1600,Math.floor(e.stars.length/4/12)),d=new Float32Array(c*4);for(let w=0;w<c;w++){const x=Math.floor(w*e.stars.length/4/c)*4;d.set(e.stars.subarray(x,x+4),w*4)}const h=xo();h.setAttribute("iStar",new rn(d,4)),h.instanceCount=c,oo=new Mo(h,Nt(V0,N0,{...Dt,uSoftGas:Ta},"add")),oo.frustumCulled=!1,oo.renderOrder=.48,oo.visible=!1,mt.add(oo)}if(Ga&&Re.id==="weltall"&&bo&&(Kt=new Mo(la(Ic(Math.min(22e3,Math.max(4500,Math.floor(Gn*.045))))),Nt(Wn,Jn,{...Dt,uDenseLight:_s,uDenseCutoff:x0,uDenseLocal:{value:1},uNucleus:{value:1}},"add")),Kt.frustumCulled=!1,Kt.visible=!1,Kt.renderOrder=.58,mt.add(Kt)),Gn>0&&Re.id==="weltall"){const c=la(Gs(e.half,va));Vt=new Mo(c,Nt(Wn,Jn,{...Dt,uDenseLight:b0,uDenseCutoff:Nn,uDenseLocal:{value:0}},"add")),Vt.frustumCulled=!1,Vt.renderOrder=.55,mt.add(Vt);const d=ti?jr(e.half,va):[];for(const h of d){const w=la(h.data,h.ranks),x=new Mo(w,Nt(Wn,Jn,{...Dt,uDenseLight:b0,uDenseCutoff:Nn,uDenseLocal:{value:0}},"add"));x.frustumCulled=!1,x.renderOrder=.55,mt.add(x),an.push({mesh:x,bounds:new hr(new Ge(...h.min),new Ge(...h.max))})}wn=va,vn=an.length,u0>0&&(kt=new Mo(la(Cc(u0)),Nt(Wn,Jn,{...Dt,uDenseLight:ei,uDenseCutoff:B0,uDenseLocal:{value:1}},"add")),kt.frustumCulled=!1,kt.visible=!1,kt.renderOrder=.57,mt.add(kt))}}let fo=null;function ni(){fo&&(mt.remove(fo.object),fo.dispose(),fo=null),!(!Re.scene||!z.bodies.length)&&(fo=Re.scene({u:z,size:te.size,uniforms:{uTime:pt.uTime,uCam:be.uCam,uBgA:be.uBgA,uBgB:be.uBgB,uBgC:be.uBgC},state:e=>Bo.has(z.bodies[e].id)?2:z.bodies[e].node.blocker?1:0}),mt.add(fo.object))}let Ot=null;function ai(){Ot&&(mt.remove(Ot),Ot.geometry.dispose(),Ot.material.dispose(),Ot=null);const e=te.links;if(!e?.length)return;const o=new C0;o.setAttribute("position",new Bn(new Float32Array(e.length*6),3).setUsage(c0)),o.setAttribute("aAlpha",new Bn(new Float32Array(e.length*2),1).setUsage(c0)),Ot=new Ar(o,Nt(Ki,Wi,Sn,"add")),Ot.frustumCulled=!1,Ot.renderOrder=2.5,mt.add(Ot)}function Fc(){const e=te.links;if(!Ot||!e)return;const o=Ot.geometry.getAttribute("position"),t=Ot.geometry.getAttribute("aAlpha"),n=be.uNebK.value;e.forEach((a,s)=>{o.array.set([Ve[a.a*3],Ve[a.a*3+1],Ve[a.a*3+2],Ve[a.b*3],Ve[a.b*3+1],Ve[a.b*3+2]],s*6);const r=De===a.a||De===a.b?1.8:1,i=(a.region?.5*n:.22*(1-n))*r;t.array[s*2]=i,t.array[s*2+1]=i}),o.needsUpdate=t.needsUpdate=!0}let y0=new Set,So=0,zt=null;const vs=new Set;function si(){y0=new Set;for(const e of Re.backdrops??[])for(const o of z.bodies)o.kind!=="person"&&o.path.some(t=>t.id===e.node)&&!(o.id===e.node&&te.place?.(e.node))&&y0.add(o.i)}function ii(e){if(vs.has(e))return;vs.add(e);const o=e.images.filter(n=>n.width<=vo.capabilities.maxTextureSize).sort((n,a)=>n.width-a.width),t=n=>{(zt===e||!zt)&&(be.uNeb.value=n,zt=e)};o.length&&Ra(o[0].url,n=>{t(n),o.length>1&&Ra(o[o.length-1].url,t),e.volume&&e.volume(n.image).then(a=>{const s=new fr(a.image);s.generateMipmaps=!1,s.minFilter=s.magFilter=gr,s.needsUpdate=!0,ri.set(e,{tex:s,g:a})}).catch(a=>console.warn("Gaswolke:",a))})}const ri=new Map;function Sc(e){if(It&&!_e){const u=It;It=null,Tc(u)}else It&&_e&&It.anchor>=0&&_e.toTarget.copy(Vn(It.far,It.anchor).pos);const o=_e?_e.toFollow:$e,t=z.bodies[o],n=Uc();Ba=n,n&&$e<0&&!_e&&(Oo=!1);const a=n?.bd??(t?[...t.path].reverse().map(u=>Re.backdrops?.find(p=>p.node===u.id&&!(u.id===t.id&&te.place?.(p.node)))).find(u=>!!u)??null:null);let s=0;if(a){ii(a);const u=z.byId.get(a.node)??o,p=te.frame(u,!0),y=te.place?.(a.node);if(zt!==a&&So<.02){zt=a;const T=a.images.map(D=>Ua.get(D.url)).filter(D=>D?.image).pop();T&&(be.uNeb.value=T)}zt===a&&be.uNeb.value!==Zt&&(s=y?1-Math.min(1,Math.max(0,(fe.position.distanceTo(ft(y.centre))-y.r*2.5)/(y.r*2.5))):1-Math.min(1,Math.max(0,(X.dist-p*1.3)/(p*3)))),y||te.view?.(u)?be.uNebOff.value.set(0,0):be.uNebOff.value.set((fe.position.x-Ve[u*3]+fe.position.z-Ve[u*3+2])/p*.0035,(fe.position.y-Ve[u*3+1])/p*.0035)}So+=(s-So)*Math.min(1,e*1.6),be.uNebSpan.value.set(zt?.span?.[0]??1,zt?.span?.[1]??1),be.uNebK.value=So*So*(3-2*So);const r=zt?ri.get(zt):void 0,i=zt?z.byId.get(zt.node):void 0,c=i!==void 0?te.view?.(i):null;if(r&&i!==void 0&&c){const u=Math.cos(c.pitch);be.uVol.value=r.tex,be.uVolK.value=be.uNebK.value,be.uVolC.value.set(Ve[i*3]+c.dist*u*Math.sin(c.yaw),Ve[i*3+1]+c.dist*Math.sin(c.pitch),Ve[i*3+2]+c.dist*u*Math.cos(c.yaw)),be.uVolR.value.set(r.g.shell[0]*c.dist,r.g.shell[1]*c.dist),be.uVolS.value.set(r.g.dust,r.g.glow),be.uVolP.value.set(r.g.tiles[0],r.g.tiles[1],r.g.res)}else be.uVolK.value=0;te.disc&&(Dt.uFade.value=(1-.9*be.uNebK.value)*(.3+.7*Math.min(1,Math.max(0,(X.dist/te.disc.half-.04)/.55))));let d=1/0,h=null;if(Ue=null,It)Ue=It.anchor>=0?Vn(It.far,It.anchor):It;else if(n)Ue=n.back;else if(De>=0){const u=Re.far?.find(p=>p.anchor===z.bodies[De]?.id);u&&(h=u,Ue=Vn(u,De),d=fe.position.distanceTo(Ue.pos))}const w=[];if([[be.uFar,be.uFarK,be.uFarDir,be.uFarSize],[be.uFar2,be.uFarK2,be.uFarDir2,be.uFarSize2]].forEach(([u,p,y,T],D)=>{const M=Re.far?.[D];if(!M){p.value=0;return}u.value=xs(M.image);const S=M.anchor?te.place?.(M.anchor):null,I=S?fe.position.distanceTo(ft(S.centre)):0,k=S?Math.min(3,S.width/Math.max(I,.001)):Math.tan(M.size*Math.PI/360)*2;S?y.value.copy(ft(S.centre)).sub(fe.position).normalize():y.value.set(...M.dir).normalize(),T.value.set(k,k/M.aspect),p.value=u.value===Zt||n?.far===M?0:1,p.value>0&&be.uFwd.value.dot(y.value)>Math.cos(fe.fov*.9*Math.PI/180)&&w.push(M)}),Ue){const u=Ue.home?te.disc?.image??Ue.far.image:Ue.far.image;be.uHoleTex.value=xs(u),be.uHoleSize.value.set(1,Ue.home?1:1/Ue.far.aspect)}if(Ue&&be.uHoleTex.value!==Zt){be.uHole.value.copy(Ue.pos),be.uHoleR.value.set(Ue.r,1);const u=Ue.far.anchor?te.place?.(Ue.far.anchor):null,p=Ue.far.anchor?z.byId.get(Ue.far.anchor):void 0,y=Ue.home?p!==void 0?Ko(p):new Ge:u?ft(u.centre):null;y&&y.distanceToSquared(Ue.pos)>1e-6&&be.uHoleAxis.value.copy(y).sub(Ue.pos).normalize(),h&&d<Ue.r*40&&!w.includes(h)&&w.push(h)}else be.uHoleR.value.y=0;const g=[Re.credit,a&&So>.3?a.credit:"",...w.map(u=>u.credit)].filter(Boolean).join(" · ");bs.textContent!==g&&(bs.textContent=g)}const bs=bt("credit"),xs=e=>{const o=Ra(e);return o.image?o:Zt};let Ue=null,It=null,k0=!1,Ba=null;const Vn=(e,o)=>({pos:Ko(o),r:(z.bodies[o]?.radius??1)*3+1.2,far:e,home:!1,anchor:o});function Uc(){for(const e of Re.far??[]){const o=e.anchor?te.place?.(e.anchor):null,t=o&&Re.backdrops?.find(s=>s.node===e.anchor);if(!o||!t||fe.position.distanceTo(ft(o.centre))>o.r*5)continue;const n=ft(o.look),a=new Ge().crossVectors(new Ge(0,1,0),n).normalize();return{bd:t,far:e,back:{pos:ft(o.centre).addScaledVector(n,o.r*.62).addScaledVector(a,o.r*.1).add(new Ge(0,-o.r*.1,0)),r:o.r*.06,far:e,home:!0,anchor:-1}}}return null}const Rc=e=>({follow:-1,target:e.pos.clone(),dist:e.r*.7,yaw:X.yaw,pitch:X.pitch});function li(e){if(yn.push(Pa()),De=-1,so=-1,Et(),!e.home){const o=Re.backdrops?.find(t=>t.node===e.far.anchor);o&&ii(o)}go({...Rc(e),warp:1}),It=e,dt(e.home?l("Durchs Wurmloch zurück in die Milchstraße.","Through the wormhole back to the Milky Way."):l(`Durchs Wurmloch zu ${e.far.name}s Mind.`,`Through the wormhole to ${e.far.name}'s Mind.`))}function Tc(e){const o=e.far.anchor?z.byId.get(e.far.anchor):void 0;if(o===void 0)return;if(e.home){const d=Vn(e.far,o);$e=-1,X.target.copy(d.pos),X.dist=d.r*.7,So=0,be.uNebK.value=0,vt(o,!1,!1);return}const t=te.place?.(e.far.anchor),n=Re.backdrops?.find(d=>d.node===e.far.anchor);if(!t||!n)return;const a=ft(t.look),s=Math.atan2(-a.x,-a.z),r=Math.asin(-a.y);$e=-1,Oo=!1,X.target.copy(ft(t.centre)).addScaledVector(a,t.r),X.dist=t.r*2.4,X.yaw=s,X.pitch=r;const i=n.images.map(d=>Ua.get(d.url)).filter(d=>d?.image).pop();i&&(zt=n,be.uNeb.value=i,So=1),go({follow:-1,target:X.target.clone(),dist:t.r,yaw:s,pitch:r,warp:.35});const c=z.bodies.filter(d=>d.id!==e.far.anchor&&d.path.some(h=>h.id===e.far.anchor)).length;dt(c?l(`${e.far.name}s Mind: ${c} geteilte Knoten.`,`${e.far.name}'s Mind: ${c} shared nodes.`):l(`${e.far.name}s Galaxie – noch hat ${e.far.name} nichts mit dir geteilt.`,`${e.far.name}'s galaxy – ${e.far.name} has not shared anything with you yet.`))}function zc(e){if(e.home||De===e.anchor&&$e===e.anchor&&!_e){li(e);return}vt(e.anchor),dt(l(`Kurs auf ${z.bodies[e.anchor].node.title} – noch ein Klick, und es geht durchs Wurmloch.`,`Heading for ${z.bodies[e.anchor].node.title} – one more click and you go through the wormhole.`))}function ci(e,o){if(!Ue||be.uHoleR.value.y<=0)return!1;const t=Ue.pos.clone(),n=Ue.pos.clone().addScaledVector(new Ge(0,1,0).applyQuaternion(fe.quaternion),Ue.r);if(t.clone().sub(fe.position).dot(on)<=fe.near)return!1;t.project(fe),n.project(fe);const a=d=>[(d.x*.5+.5)*sn,(.5-d.y*.5)*zo],[s,r]=a(t),[i,c]=a(n);return Math.hypot(e-s,o-r)<Math.max(14,Math.hypot(i-s,c-r)*1.1)}function di(){Tn=new Float32Array(Math.max(1,z.bodies.length)*3);for(const e of z.bodies)Tn.set(ps(e),e.i*3);Ft=new Float32Array(Math.max(1,z.bodies.length)*10);for(const e of z.bodies){const o=Re.look?.(e);o?Ft.set([o.type,...o.knobs,...o.colors[0],...o.colors[1]],e.i*10):Ft[e.i*10]=-1}Le.hColor&&(z.hazes.forEach((e,o)=>Le.hColor.array.set(ps(z.bodies[e.body]),o*3)),Le.hColor.needsUpdate=!0)}function Nc(e){const o={sel:z.bodies[De]?.id,fol:z.bodies[$e]?.id},t=Da<0,n=new Map(z.bodies.map(i=>[i.id,i.i])),a=Ve,s=en;z=Ls(Re.far?dl(e):e),Da=e.revision,Ia=e,cn.refreshed(),bn.setOwner(z.bodies[0]?.node.title),te=(Re.motion??M0)(z),te.adopt?.(i=>{const c=n.get(i);return c===void 0?null:[a[c*3],a[c*3+1],a[c*3+2],s[c*3],s[c*3+1],s[c*3+2]]});const r=z.bodies.length;Ve=new Float32Array(Math.max(1,r)*3),en=new Float32Array(Math.max(1,r)*3),ba=new Float32Array(Math.max(1,r)),lt=new Float32Array(Math.max(1,r)*4),m0=z.bodies.map(i=>i.i);for(const i of[Po,Rt])i.dispose();if(Rt=xo(),Po=xo(),Le={pos:yt(Rt,"iPos",r,3),vel:yt(Rt,"iVel",r,3),a:yt(Rt,"iA",r,4),color:yt(Rt,"iColor",r,3),state:yt(Rt,"iState",r,4),look:yt(Rt,"iLook",r,4),pal1:yt(Rt,"iPal1",r,3),pal2:yt(Rt,"iPal2",r,3),hPos:yt(Po,"iPos",z.hazes.length,3),hRS:yt(Po,"iRS",z.hazes.length,2),hColor:yt(Po,"iColor",z.hazes.length,3)},Rt.instanceCount=r,Po.instanceCount=z.hazes.length,g0.geometry=Rt,Rn.geometry=Po,$s(),oi(),ai(),si(),ni(),z.hazes.forEach((i,c)=>{Le.hRS.array[c*2]=i.radius,Le.hRS.array[c*2+1]=z.bodies[i.body].seed}),di(),De=o.sel?z.byId.get(o.sel)??-1:-1,$e=o.fol?z.byId.get(o.fol)??0:0,t){X.dist=te.home,te.homeView&&(X.yaw=te.homeView.yaw),X.pitch=te.homeView?te.homeView.pitch:Lo()?.42:te.disc?.8:X.pitch;const i=mi(),c=Re.shows?.();i?vt(z.byId.get(i)??Pn(z,i),!1,!1):c&&(zn=c.target(z),vt(zn,!1,!1)),c&&dt(c.title)}if(t&&fo?.view){const i=fo.view;_e=null,$e=-1,Oo=!1,De=-1,X.target.set(i[0],i[1],i[2]),X.dist=i[3],X.yaw=Math.PI+.25,X.pitch=.3}Et()}async function Hn(){try{let o=Ii();if(!o){const n=await fetch("/api/state");if(!n.ok)throw new Error(String(n.status));o=await n.json()}Fi(o);const t=Li(o);(t.revision!==Da||!z.bodies.length)&&Nc(t),document.body.classList.remove("offline")}catch{document.body.classList.add("offline"),Da<0&&dt(l("Keine Verbindung zum Mind-Server.","No connection to the Mind server."))}}async function On(){try{const e=await(await fetch("/api/bot/runs")).json(),o=e.filter(s=>s.status==="läuft"),t=JSON.stringify(o)!==JSON.stringify(w0);w0=o;const n=new Set(e.filter(s=>s.status==="läuft").map(s=>s.nodeId)),a=n.size!==Bo.size||[...n].some(s=>!Bo.has(s));Bo=n,(a||t)&&Et()}catch{}}const Ko=(e,o=new Ge)=>o.set(Ve[e*3],Ve[e*3+1],Ve[e*3+2]),Pa=()=>({follow:z.bodies[$e]?.id??null,selected:z.bodies[De]?.id??null,target:[X.target.x,X.target.y,X.target.z],dist:X.dist,yaw:X.yaw,pitch:X.pitch}),Zo=e=>e/Math.sin(F0*Math.PI/360)*1.08,Vc=(e,o)=>Zo(te.frame(e.i,o));function go(e){It=null;const o=e.follow>=0?Ko(e.follow):e.target.clone(),t=o.distanceTo(X.target),n=Math.max(X.dist,e.dist),a=Math.max(X.dist/e.dist,e.dist/X.dist),s=e.warp??(t>40&&t>n*1.2?1:a>6?.6:t>n*.5||a>2.5?.25:0);_e={t0:performance.now(),dur:s>=1?2600:s>.4?2e3:1300,fTarget:X.target.clone(),fDist:X.dist,fYaw:X.yaw,fPitch:X.pitch,toFollow:e.follow,toTarget:o,toDist:e.dist,toYaw:e.yaw??X.yaw+(s>=1?.5:.15),toPitch:e.pitch??X.pitch,warp:s}}function vt(e,o=!1,t=!0){if(e<0||!z.bodies[e])return!1;t&&yn.push(Pa()),De=e,so=-1;const n=z.bodies[e],a=te.view?.(e);a?go({follow:e,dist:a.dist,yaw:a.yaw,pitch:a.pitch}):Re.id==="weltall"&&Ga&&n.id==="owner"&&!o?go({follow:e,dist:Zo(te.size[e]*5.05),pitch:.23}):Re.far?.some(r=>r.anchor===n.id)?go({follow:e,dist:Zo(n.radius*9),pitch:.32}):go({follow:e,dist:Vc(n,o),pitch:Lo()?.2:n.children.length||o?.5:.22});const s=/schau=/.test(location.hash)?location.hash.slice(1).split("&").filter(r=>r&&!r.startsWith("zu=")).join("&"):"";try{window.history.replaceState(null,"","#"+(s?s+"&":"")+"zu="+encodeURIComponent(n.id))}catch{}return Et(),!0}function Bs(e){if(e.body>=0){vt(e.body,!0);return}yn.push(Pa()),De=-1,Et();const o=te.region?.(e.key);go(o?{follow:o.follow,dist:Zo(o.radius),pitch:Lo()?.2:.95}:{follow:0,dist:Zo(Re.motion?te.radius:e.radius),pitch:Lo()?.25:.95})}function hi(){yn.push(Pa()),De=-1,Et();const e=$e>=0?$e:0;go({follow:e,dist:Zo(Lo()?te.radius:Ko(e).length()+te.radius),pitch:Lo()?.42:.9,warp:.6})}function Ai(){const e=yn.pop();if(!e)return!1;const o=e.follow?z.byId.get(e.follow)??-1:-1;return De=e.selected?z.byId.get(e.selected)??-1:-1,go({follow:o,target:ft(e.target),dist:e.dist,yaw:e.yaw,pitch:e.pitch}),Et(),!0}function Lc(e,o){let t=0;if(_e){const a=_e,s=Math.min(1,(e-a.t0)/a.dur),r=s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,i=a.toFollow>=0?Ko(a.toFollow):a.toTarget;X.target.lerpVectors(a.fTarget,i,r),X.dist=Math.exp(Math.log(a.fDist)+(Math.log(a.toDist)-Math.log(a.fDist))*r);let c=(a.toYaw-a.fYaw)%(Math.PI*2);c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2),X.yaw=a.fYaw+c*r,X.pitch=a.fPitch+(a.toPitch-a.fPitch)*r,t=a.warp*Math.pow(Math.sin(Math.PI*s),.9),s>=1&&($e=a.toFollow,_e=null,Oo=!te.view?.($e),Et())}else{if($e>=0&&z.bodies[$e]&&Ko($e,X.target),ln.size&&!qs()){const a=new Ge(-Math.sin(X.yaw),0,-Math.cos(X.yaw)),s=new Ge(Math.cos(X.yaw),0,-Math.sin(X.yaw)),r=new Ge,i=(...c)=>c.some(d=>ln.has(d));i("w","arrowup")&&r.add(a),i("s","arrowdown")&&r.sub(a),i("d","arrowright")&&r.add(s),i("a","arrowleft")&&r.sub(s),i("e"," ")&&(r.y+=1),i("q","c")&&(r.y-=1),r.lengthSq()&&($e=-1,Oo=!1,X.target.addScaledVector(r.normalize(),X.dist*.9*o))}Oo&&!Fa&&(X.yaw+=o*.035)}X.pitch=Math.max(-1.5,Math.min(1.5,X.pitch));const n=Math.cos(X.pitch);return fe.position.set(X.target.x+X.dist*n*Math.sin(X.yaw),X.target.y+X.dist*Math.sin(X.pitch),X.target.z+X.dist*n*Math.cos(X.yaw)),fe.fov=F0+26*t,te.yRange&&(fe.position.y=Math.max(te.yRange[0],Math.min(te.yRange[1],fe.position.y))),te.floorAt&&(fe.position.y=Math.max(fe.position.y,te.floorAt(fe.position.x,fe.position.z)+4)),fe.near=Math.max(.02,X.dist*.01),fe.far=X.dist+te.radius*4+1e3,fe.lookAt(X.target),fe.updateProjectionMatrix(),fe.updateMatrixWorld(),t}const da=new Map;Vr();Br();const Gc=kr(I0,e=>{const o=z.byId.get(e);o!==void 0&&vt(o)}),i0={focus:0,hover:1,star:2,child:3,region:4};let In=null,Na=[],E0=[];const r0=new Map;let ys="";function Yc(e,o,t){In=null,Na=[],E0=[],Gc(z.bodies.filter(g=>g.node.type==="Person"&&qn(g.id)).map(g=>{const u=g.i*4,p=lt[u],y=lt[u+1],T=lt[u+3];return{id:g.id,name:g.node.title,x:p,y,radius:T,visible:lt[u+2]>fe.near&&p>=0&&p<=e&&y>=0&&y<=o}}));const n=De>=0&&!_e&&Va.state.open&&Va.state.forId===z.bodies[De]?.id,a=new Set(n?z.bodies[De].children:[]),s=n?z.bodies[De].id:"";s!==ys&&(ys=s,r0.clear());const r=[];if(n){for(const g of[Do,bt("dock"),bt("top"),document.querySelector(".vox-ui .vox-side.r"),document.querySelector(".vox-ui .vox-side.l")]){if(!g||g.hidden)continue;const u=g.getBoundingClientRect();u.width&&u.height&&r.push({left:u.left-8,top:u.top-8,right:u.right+8,bottom:u.bottom+8})}r.push({left:e/2-165,top:0,right:e/2+165,bottom:112})}const i=new Map,c=(g,u)=>{const p=z.bodies[g];if(!p)return;const y=i.get(p.id);if(y&&i0[y.cls]<=i0[u])return;const T=(p.node.blocker?" blocked":"")+(Bo.has(p.id)?" running":"");i.set(p.id,{cls:u,body:g,text:p.node.title+(u==="star"&&p.blockIn?`  ● ${p.blockIn}`:""),extra:T+(u==="star"&&p.blockIn?" has-block":"")})};if(!Re.motion)for(const g of z.regions)g.key.startsWith("tier")&&g.orbit>=0&&i.set("region:"+g.key,{cls:"region",body:-1,pos:Hr(z,g.orbit,.9,Ho,Ve),text:g.label,extra:""});for(const g of z.bodies)(g.kind==="sun"||g.kind==="star"||g.kind==="station")&&c(g.i,"star");if(De>=0&&z.bodies[De]){const g=z.bodies[De].children.map(u=>z.bodies[u]).sort((u,p)=>+!!p.node.isBot-+!!u.node.isBot||p.ext-u.ext).slice(0,28);for(const u of g)c(u.i,"child");c(De,"focus")}for(const g of z.bodies)g.kind==="person"&&qn(g.id)&&c(g.i,"child");if(so>=0&&!i.has(z.bodies[so]?.id)&&c(so,"hover"),Ba)for(const g of z.bodies)g.id!==Ba.bd.node&&g.path.some(u=>u.id===Ba.bd.node)&&c(g.i,g.children.length?"star":"child");Ue?.home&&k0&&be.uHoleR.value.y>0&&i.set("hole",{cls:"hover",body:-1,pos:[Ue.pos.x,Ue.pos.y-Ue.r*1.1,Ue.pos.z],text:Ue.home?l("Wurmloch · zurück zur Milchstraße","Wormhole · back to the Milky Way"):l(`Wurmloch · ${Ue.far.name}s Mind`,`Wormhole · ${Ue.far.name}'s Mind`),extra:" hole"});for(const[g,u]of da)i.has(g)||(u.el.remove(),da.delete(g));const d=[],h=new Ge,w=g=>g.cls==="focus"?0:n&&a.has(g.body)?.5:i0[g.cls];for(const[g,u]of[...i].sort((p,y)=>w(p[1])-w(y[1]))){const p=n&&a.has(u.body);let y=da.get(g);y||(y={el:document.createElement("div"),text:""},I0.append(y.el),da.set(g,y));const T=u.text+"|unread:"+qn(g);if(y.text!==T){const[b,B]=u.text.split("  ● ");if(y.el.textContent=b,y.text=T,B){const R=document.createElement("span");R.className="badge",R.textContent=" ● "+B,y.el.append(R)}}y.el.className=`lbl ${u.cls}${u.extra}${p?" orbit-callout":""}`,u.pos?h.set(u.pos[0],u.pos[1],u.pos[2]):Ko(u.body,h);const D=h.clone().sub(fe.position).dot(on);h.project(fe);const M=(h.x*.5+.5)*e,S=(.5-h.y*.5)*o,I=u.body>=0?Math.max(3,(Ue&&Ue.anchor===u.body?Ue.r*1.05:te.size[u.body])*t(D)):0,k=u.text.length*(u.cls==="focus"?9:p?7.8:7)+14+(qn(g)?35:0);let U=S+Math.min(I,o)+6,Y=M,f=D>fe.near&&M>-40&&M<e+40&&U>0&&U<o+10;if(p){if(f=D>fe.near&&M>=0&&M<=e&&S>=0&&S<=o,f){const b=Sr(M,S,I,k,e,o,r,lt[De*4],lt[De*4+1],r0.get(g));b?(Y=b.x,U=b.y,r.push({...b.rect,left:b.rect.left-4,right:b.rect.right+4,top:b.rect.top-3,bottom:b.rect.bottom+3}),E0.push(b.leader),r0.set(g,b.choice)):f=!1}}else f&&u.cls!=="focus"&&u.cls!=="hover"&&(u.cls==="child"&&I<3.2&&De>=0&&X.dist>te.frame(De,!0)*6?f=!1:f=!d.some(b=>Math.abs(b[0]-M)<(b[2]+k)/2&&Math.abs(b[1]-U)<17)&&(!n||!r.some(b=>zs(Ns(M,U,k),b))));if(y.el.style.display=f?"":"none",f&&(y.el.style.transform=`translate(${Y.toFixed(1)}px, ${U.toFixed(1)}px) translateX(-50%)`,d.push([Y,U,k,0])),f&&u.body>=0&&(u.cls!=="hover"||["sun","star","station"].includes(z.bodies[u.body].kind)||De>=0&&z.bodies[De]?.children.includes(u.body))&&Na.push({body:u.body,x:M,y:S,lx:Y,by:U,width:k,radius:I}),u.cls==="focus"&&(In=f?[M,U+26]:null,n)){const b=Math.max(200,To.offsetWidth+28,k+20),B=Math.max(110,To.offsetHeight+38);r.push({left:M-b/2,top:U-8,right:M+b/2,bottom:U+26+B});const R=Math.min(90,I+12);r.push({left:M-R,top:S-R,right:M+R,bottom:S+R})}}const x=!!In&&!_e&&[...To.children].some(g=>!g.hidden);To.style.display=x?"flex":"none",x&&(To.style.transform=`translate(${In[0].toFixed(1)}px, ${In[1].toFixed(1)}px) translateX(-50%)`)}function ui(e){const o=e.kind==="person"?z.bodies[z.byId.get("netzwerken")??-1]:void 0,t=o?.node.isBot?o:e.node.isBot?e:[...e.path].reverse().map(n=>z.bodies[z.byId.get(n.id)??-1]).find(n=>n&&n.node.isBot);return{id:e.id,title:e.node.title,botId:t?.id??null,botTitle:(t?.id===Wo?t.node.agentProfile?.name:void 0)||t?.node.title||""}}function Pc(){const e=z.bodies[De],o=e?e.children.slice(0,12).map(t=>`${z.bodies[t].node.title} [${z.bodies[t].id}]`).join(", "):"";return no()!=="de"?`View "Universe" (3D picture of the same Mind data, world ${Re.name}; instead of the 2D map). `+(e?`Selected and in view: ${Re.kinds[e.kind]} "${e.node.title}" [${e.id}], path ${e.path.map(t=>t.title).join(" › ")}${e.node.blocker?", has a blocker":""}${o?`. In orbit: ${o}`:""}. `:"Nothing selected, looking at the centre. ")+`Camera distance ${X.dist.toFixed(0)} of ${te.radius.toFixed(0)} (radius of the whole). Controllable here: fly to nodes (ui_anzeigen node or camera.fly_to), zoom out (zoom fit).`:`Ansicht „Universum“ (3D-Darstellung derselben Mind-Daten, Welt ${Re.name}; statt der 2D-Karte). `+(e?`Ausgewählt und im Blick: ${Re.kinds[e.kind]} „${e.node.title}“ [${e.id}], Pfad ${e.path.map(t=>t.title).join(" › ")}${e.node.blocker?", hat einen Blocker":""}${o?`. Im Orbit: ${o}`:""}. `:"Nichts ausgewählt, Blick auf das Zentrum. ")+`Kamera-Abstand ${X.dist.toFixed(0)} von ${te.radius.toFixed(0)} (Radius des Ganzen). Steuerbar hier: Knoten anfliegen (ui_anzeigen node oder camera.fly_to), herauszoomen (zoom fit).`}const cn=Rl({chancellor:()=>{const e=z.byId.get(Wo),o=e===void 0?void 0:z.bodies[e]?.node;return o?.isBot?{id:o.id,title:o.agentProfile?.name||o.title,botId:o.id,botTitle:o.agentProfile?.name||o.title}:null},screen:Pc,fly:e=>vt(z.byId.get(e)??Pn(z,e)),overview:hi,shot:()=>{try{return vo.render(mt,fe),ao.toDataURL("image/jpeg",.7).split(",")[1]??null}catch{return null}},changed:()=>{On(),Hn()},thread:(e,o)=>{const t=z.bodies[0]?.id,n=(Ia?.botMessages??[]).filter(a=>(a.from===t&&a.to===e||a.from===e&&a.to===t)&&(!o||a.about===o)&&(a.kind==="frage"||a.kind==="antwort"));return{threadId:n.length?n[n.length-1].threadId:null,msgs:n.slice(-8).map(a=>({role:a.from===t?"user":"assistant",content:a.text}))}}}),bn=pc(e=>vt(z.byId.get(e)??-1),()=>{ln.clear(),Hn(),On()});function Et(){const e=z.bodies[De],o=e!==void 0&&e===z.bodies[0];if(Do.hidden=!e||o,bt("to-map").href=e?"/?focus="+encodeURIComponent(e.id):"/",cn.setBody(e&&!o&&!_e?ui(e):null),!e||o){H0(),To.replaceChildren();return}const t=(u,p,y)=>{const T=document.createElement(u);return T.className=p,y!==void 0&&(T.textContent=y),T},n=[Re.id==="weltall"&&e.kind==="sun"&&!Ga?l("Zentralgestirn","Central star"):Re.kinds[e.kind],e.node.type,e.node.isBot?"Bot":"",e.tier?Vs[e.tier]:"",Bo.has(e.id)?l("läuft gerade","running now"):""].filter(Boolean).join(" · "),a=e.kind==="person"||e.node.type==="Person";a||H0();const s=a?Yr(z,e.id):e.path.slice(0,-1),r=t("div",a?"path contact-route":"path");s.forEach((u,p)=>{if(a&&s.length<2)return;if(p&&r.append(" › "),a&&u.id===e.id){r.append(t("span","route-current",u.title));return}const y=t("button","",u.title);y.type="button",y.onclick=()=>vt(z.byId.get(u.id)??-1),r.append(y)});const i=t("a","tomap","2D");i.href="/?focus="+encodeURIComponent(e.id);const c=t("button","close","×");c.type="button",c.title=l("Auswahl aufheben","Clear selection"),c.onclick=()=>{De=-1,Et()};const d=[],h=[e],w=new Set;for(let u=h.shift();u;u=h.shift()){if(w.has(u.id))continue;w.add(u.id);const p=u.node.blocker;if(p){const y=p.question?.trim()||p.text;if(u.id===e.id)d.push(t("div","blocker",y));else{const T=t("button","blocker soft blocker-jump",y);T.type="button",T.title=l("Zum Blocker: ","To the blocker: ")+u.node.title;const D=u.id;T.onclick=()=>vt(z.byId.get(D)??-1),d.push(T)}}for(const y of u.children){const T=z.bodies[y];T&&T.blockIn&&h.push(T)}}const x=[c,t("h2","",e.node.title),a?s.length>1?r:null:t("div","kind"+(Bo.has(e.id)?" running":""),n),!a&&e.path.length>1?r:null,...d,a?wr(e.node):null,a?Gr(e.node.connectionContact?.phone,e.id,e.node.title):null,a?Ur(e.node):e.node.summary?t("p","sum",e.node.summary.length>220?e.node.summary.slice(0,220).trimEnd()+" …":e.node.summary):null,a?Rr(Ia,e.id,u=>vt(z.byId.get(u)??-1)):e.children.length?t("div","kids",l(`${e.children.length} im Orbit · ${e.desc} insgesamt`,`${e.children.length} in orbit · ${e.desc} in total`)):null,i],g=w0.filter(u=>u.nodeId===e.id);for(const u of g){const p=(Ia?.botMessages??[]).find(D=>D.runId===u.id&&D.kind==="frage"),y=t("div","run-detail"),T=z.bodies[z.byId.get(u.from)??-1]?.node.title??u.from;y.append(t("strong","",l("Aktueller Auftrag","Current task")),t("div","run-task",Vi(p?.text)||l("Auftrag noch nicht verfügbar","Task not available yet")),t("div","run-meta",l("Von ","From ")+T+l(" · seit "," · since ")+new Date(u.startedAt).toLocaleTimeString(Jo(),{hour:"2-digit",minute:"2-digit"})),t("div","run-step",Is(u.steps.at(-1)?.text,no())),t("div","run-meta",l("Letzte Aktivität: ","Last activity: ")+(u.steps.at(-1)?new Date(u.steps.at(-1).at).toLocaleTimeString(Jo()):l("nicht bestätigt","not confirmed")))),x.splice(4,0,y)}if(a)Do.classList.remove("nc"),Do.replaceChildren(...x.filter(u=>!!u));else{const u=x.filter(p=>p instanceof HTMLElement&&p.classList.contains("run-detail"));Do.classList.add("nc"),Do.dataset.for!==e.id&&(Do.dataset.for=e.id,Do.scrollTop=0),Do.replaceChildren(...Fr({u:z,b:e,kind:n,running:Bo.has(e.id),path:e.path.length>1?r:null,blockers:d,runs:u,link:i,close:c,go:p=>vt(z.byId.get(p)??-1),openCard:()=>bn.showNode(e.id,e.node.title),files:Qs(e.id)?{count:Qs(e.id),open:()=>bn.showNode(e.id,e.node.title,{files:!0})}:null,shown:e.node.shownFile&&!e.node.remote?{path:e.node.shownFile.path,note:e.node.shownFile.note,raw:`/api/node-raw?id=${encodeURIComponent(e.id)}&path=${encodeURIComponent(e.node.shownFile.path)}`,view:()=>bn.showNode(e.id,e.node.title,{file:e.node.shownFile.path}),hide:()=>void Oc(e.id)}:null,ok:e.node.isBot&&e.node.okNext?.text&&!/^(nichts|nothing|-|–|keine?)\.?$/i.test(e.node.okNext.text.trim())?()=>void Jc(e.id):null}))}To.replaceChildren(...[Va.buttons(e,Hc(e)),e.kind==="person"?null:cn.directButton].filter(u=>!!u))}const l0=_l(),ks=uc(),Va=bc({fly:e=>{vt(e),dt(l(`Kurs auf ${z.bodies[e].node.title}.`,`Heading for ${z.bodies[e].node.title}.`))},about:e=>{De!==e&&(De=e,Et()),cn.setBody(ui(z.bodies[e])),cn.directButton?.click()},note:dt});let ha={i:-1,t:0};const To=document.createElement("div");To.style.cssText="position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:auto;will-change:transform";I0.append(To);function Hc(e){const o=Re.far?.find(a=>a.anchor===e.id);if(!o)return null;const t=document.createElement("button");t.type="button",t.className="mark-b mark-wormhole",t.innerHTML='<svg viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="8" ry="4" transform="rotate(-35 10 10)"/><ellipse cx="10" cy="10" rx="4" ry="2" transform="rotate(-35 10 10)"/></svg>';const n=document.createElement("span");return n.textContent=l(`Durchs Wurmloch zu ${o.name}s Mind`,`Through the wormhole to ${o.name}'s Mind`),t.append(n),t.setAttribute("aria-label",n.textContent),t.onclick=a=>{a.stopPropagation(),li(Vn(o,e.i))},t}let Es=0;const Aa=new Map;function Qs(e){return Aa.has(e)||(Aa.set(e,0),fetch(`/api/node-files?id=${encodeURIComponent(e)}`).then(o=>o.ok?o.json():[]).then(o=>{const t=o.filter(n=>!/^(CLAUDE|AGENTS)\.md$/.test(n.path)).length;t&&(Aa.set(e,t),Et())}).catch(()=>{})),Aa.get(e)??0}async function Oc(e){try{await fetch("/api/dg",{method:"POST",body:JSON.stringify({cmd:"hide-file",args:[],node:e,actor:"owner",as:"owner",mandate:"owner",thread:"",depth:0})})}catch{}Hn()}async function Jc(e){const o=z.bodies[z.byId.get(e)??-1]?.node.title??e;try{const t=await fetch("/api/ok",{method:"POST",body:JSON.stringify({nodeId:e,scope:"self"})}),n=t.ok?await t.json():null;dt(n?.started?.length?l(`${o}: OK gegeben – arbeitet.`,`${o}: OK given – working.`):l(`${o}: kein Lauf gestartet.`,`${o}: no run started.`)),On()}catch{dt(l("OK konnte nicht gesendet werden.","Could not send the OK."))}}function dt(e){n0.textContent=e,n0.classList.add("show"),clearTimeout(Es),Es=window.setTimeout(()=>n0.classList.remove("show"),5e3)}function Cs(e){const o=wt(e);return mo.find(t=>[t.id,t.name,...t.aliases].some(n=>wt(n)===o))??mo.find(t=>[t.name,...t.aliases].some(n=>wt(n).startsWith(o)&&o.length>=3))}function La(e){const o=e.trim().replace(/[.!?…]+$/,"").trim(),t=o.toLowerCase();if(!o)return"";let n;if(n=t.match(/^(?:welt|world|wechsle? (?:zur|in die) welt)\s+(.+)$/)){const c=Cs(n[1]);return c?(Sa(c),l(`Welt: ${c.name}.`,`World: ${c.name}.`)):l(`Die Welt „${n[1]}“ ist noch nicht freigeschaltet. Verfügbar: ${mo.map(d=>d.name).join(", ")}.`,`The world "${n[1]}" is not unlocked yet. Available: ${mo.map(d=>d.name).join(", ")}.`)}if(/zur(?:ü|ue)ck\b|^back$|go back/.test(t))return Ai()?l("Zurück zur vorherigen Ansicht.","Back to the previous view."):l("Es gibt keine frühere Ansicht.","There is no earlier view.");if(/\benterprise\b|ins (?:welt)?all\b|herauszoomen|rauszoomen|(?:ü|ue)bersicht|gesamtansicht|zoom out|auftauchen/.test(t))return hi(),z.bodies[De]?l(`Weit hinaus – Fokus bleibt auf ${z.bodies[De].node.title}.`,`Far out – focus stays on ${z.bodies[De].node.title}.`):l("Weit hinaus.","Far out.");if(n=o.match(/^(?:zeige?(?: mir)?|show(?: me)?)\s+(?:(?:meine[nr]?|mein|die|den|das|der|my|the)\s+)?(.+)$/i)){const c=W0(z,n[1]);return c?(Bs(c),l(`Kurs auf ${c.label}.`,`Heading for ${c.label}.`)):l(`Keine Region „${n[1]}“ gefunden.`,`No region "${n[1]}" found.`)}const a=(o.match(/^(?:bringe? mich (?:zu[rm]?|nach)|warp (?:zu[rm]?|nach|to)|fliege? (?:zu[rm]?|nach)|gehe? zu[rm]?|take me to|go to|warp|zu[rm]?)\s+(.+)$/i)?.[1]??o).trim(),s=Pn(z,a);if(s>=0)return vt(s),l(`Kurs auf ${z.bodies[s].node.title}.`,`Heading for ${z.bodies[s].node.title}.`);const r=Cs(a);if(r)return Sa(r),l(`Welt: ${r.name}.`,`World: ${r.name}.`);const i=W0(z,a);return i?(Bs(i),l(`Kurs auf ${i.label}.`,`Heading for ${i.label}.`)):l(`Kein Ziel gefunden für „${a}“.`,`No destination found for "${a}".`)}bt("cmd").addEventListener("submit",e=>{e.preventDefault();const o=wo.value;o.trim()&&(dt(La(o)),wo.value="",wo.blur())});const Ms=window.SpeechRecognition??window.webkitSpeechRecognition;if(Ms){const e=new Ms;let o=!1;e.lang=Jo(),e.interimResults=!1,e.onresult=t=>{const n=t.results[0][0].transcript;wo.value=n,dt(l(`„${n}“ – ${La(n)}`,`"${n}" – ${La(n)}`)),wo.value=""},e.onend=()=>{o=!1,nn.classList.remove("on")},e.onerror=t=>dt(t.error==="not-allowed"?l("Mikrofon ist nicht freigegeben.","The microphone is not allowed."):l("Nichts verstanden.","Did not catch that.")),nn.onclick=()=>{if(o){e.stop();return}try{e.start(),o=!0,nn.classList.add("on"),dt(l("Ich höre …","Listening …"))}catch{}}}else nn.hidden=!0;function pi(e,o){let t=-1,n=1/0;for(const r of Na){const i=Math.abs(e-r.lx),c=Math.abs(o-r.by-7);if(i<=r.width/2+5&&c<=13){const d=c+i/Math.max(1,r.width);d<n&&(n=d,t=r.body)}}if(t>=0)return t;for(const r of Na){const i=Math.max(26,Math.min(64,r.radius+18)),c=Math.hypot(e-r.x,o-r.y);if(c<=i){const d=c/i;d<n&&(n=d,t=r.body)}}if(t>=0)return t;let a=-1,s=1e9;for(const r of z.bodies){const i=r.i*4;if(lt[i+2]<=0)continue;const c=Math.max(lt[i+3],12),d=Math.hypot(lt[i]-e,lt[i+1]-o);if(d>c)continue;const h=d/c+lt[i+2]*1e-6;h<s&&(s=h,a=r.i)}return a}const xn=new Map;let uo=null,ya=0;ao.addEventListener("pointerdown",e=>{try{ao.setPointerCapture(e.pointerId)}catch{}xn.set(e.pointerId,{x:e.clientX,y:e.clientY}),uo={x:e.clientX,y:e.clientY,moved:!1},ya=0,wo.blur()});ao.addEventListener("pointermove",e=>{const o=xn.get(e.pointerId);if(!o){const a=pi(e.clientX,e.clientY);k0=a<0&&ci(e.clientX,e.clientY),a!==so&&(so=a),ao.style.cursor=a>=0||k0?"pointer":"grab";return}const t=e.clientX-o.x,n=e.clientY-o.y;if(o.x=e.clientX,o.y=e.clientY,xn.size===2){const[a,s]=[...xn.values()],r=Math.hypot(a.x-s.x,a.y-s.y);ya&&!_e&&(X.dist=Math.max(gi(),Math.min(te.radius*8,X.dist*(ya/r)))),ya=r,uo&&(uo.moved=!0);return}if(uo&&Math.hypot(e.clientX-uo.x,e.clientY-uo.y)>5&&(uo.moved=!0),uo?.moved&&!_e)if(Oo=!1,e.shiftKey){$e=-1;const a=2*X.dist*Math.tan(fe.fov*Math.PI/360)/Math.max(1,zo),s=fe.matrixWorld.elements;X.target.x+=a*(-t*s[0]+n*s[4]),X.target.y+=a*(-t*s[1]+n*s[5]),X.target.z+=a*(-t*s[2]+n*s[6]),ao.style.cursor="grabbing"}else X.yaw-=t*.005,X.pitch+=n*.005});const fi=e=>{const o=uo;if(xn.delete(e.pointerId),xn.size||(uo=null),o&&!o.moved&&e.type==="pointerup"){const t=pi(e.clientX,e.clientY),n=Ue&&(!Ue.home&&t===Ue.anchor||t<0&&ci(e.clientX,e.clientY))?Ue:null;if(n)zc(n);else if(t>=0){if(z.bodies[t]===z.bodies[0]){De=t,so=-1,ha={i:-1,t:0},ln.clear(),Et(),bn.show();return}const a=performance.now(),s=t===ha.i&&a-ha.t<420;ha={i:t,t:a},s?(vt(t),dt(l(`Kurs auf ${z.bodies[t].node.title}.`,`Heading for ${z.bodies[t].node.title}.`))):(De=t,so=-1,Et(),dt(l(`${z.bodies[t].node.title} markiert – Doppelklick fliegt hin.`,`${z.bodies[t].node.title} marked – double-click flies there.`)))}}};ao.addEventListener("pointerup",fi);ao.addEventListener("pointercancel",fi);ao.addEventListener("pointerleave",()=>{so=-1});const gi=()=>$e>=0&&z.bodies[$e]?te.size[$e]*2.4:.5;ao.addEventListener("wheel",e=>{e.preventDefault(),!_e&&(X.dist=Math.max(gi(),Math.min(te.radius*8,X.dist*Math.exp(e.deltaY*(e.ctrlKey?.01:.0014)))))},{passive:!1});window.addEventListener("keydown",e=>{if(!bn.open){if(qs()){e.key==="Escape"&&document.activeElement===wo&&wo.blur();return}if(!(e.metaKey||e.ctrlKey||e.altKey||e.key==="Enter"&&e.target instanceof HTMLButtonElement)){if(e.key==="/"||e.key==="Enter"){e.preventDefault(),bt("talk").hidden?document.querySelector(".tb.mind")?.click():cn.focusText();return}if(e.key==="Escape"){De=-1,Et();return}if(e.key==="Backspace"){dt(Ai()?l("Zurück zur vorherigen Ansicht.","Back to the previous view."):l("Es gibt keine frühere Ansicht.","There is no earlier view."));return}ln.add(e.key.toLowerCase()),(e.key.startsWith("Arrow")||e.key===" ")&&e.preventDefault()}}});window.addEventListener("keyup",e=>ln.delete(e.key.toLowerCase()));window.addEventListener("blur",()=>ln.clear());const mi=()=>{const e=location.hash.match(/zu=([^&]+)/);try{return e?decodeURIComponent(e[1]):""}catch{return""}};window.addEventListener("hashchange",()=>{const e=mi(),o=e?z.byId.get(e)??Pn(z,e):-1;o>=0&&o!==De&&vt(o)});const on=new Ge;let Ds=performance.now(),Ho=js,sn=0,zo=0,Q0=0;function Wc(){const e=window.innerWidth,o=window.innerHeight;e===sn&&o===zo||(sn=e,zo=o,vo.setSize(e,o,!1),fe.aspect=e/Math.max(1,o),vo.getDrawingBufferSize(pt.uRes.value),Ro.uMinPx.value=1.3*vo.getPixelRatio())}function wi(e){requestAnimationFrame(wi);const o=Math.min(.1,(e-Ds)/1e3);if(Ds=e,Re.embed)return;if(Wc(),Ho=js+(Fa?0:(e-us)/1e3),pt.uTime.value=Fa?1:(e-us)/1e3,Ro.uVoiceRim.value=Re.id==="weltall"?cn.voiceRim:0,te.step(o,Ho,Ve,en),zn>=0&&_e){const u=zn;zn=-1,_e.toYaw=Math.atan2(-Ve[u*3],-Ve[u*3+2])+.65,_e.toPitch=.2,_e.toDist=Zo(te.size[u]*1.45)}xa=Math.max(0,xa-o*1.6);const t=Math.max(Lc(e,o),Math.sin(xa*Math.PI)*.45);pt.uWarp.value=t,ks.place({now:e,dt:o,u:z,P:Ve,size:te.size,camera:fe,on:!Lo(),looks:Ft}),s0.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),f0||(p0.copy(s0),f0=!0),pt.uMotionScale.value=Math.min(2,1/Math.max(.5,o*60));const n=X.dist/Math.max(1,te.disc?.half??1),a=Uo.smoothstep(n,.12,.55),s=Uo.smoothstep(Math.max(Math.abs(fe.matrixWorld.elements[9]),Math.abs(fe.position.y)/Math.max(1e-6,fe.position.length())),.1,.42);pt.uStarNear.value=bo&&Re.id==="weltall"?1-a*s:0,Tt&&te.disc&&(v0.value=a*(1-s)*(1-.6*t)*(.3+.7*Uo.smoothstep(Math.abs(fe.matrixWorld.elements[9]),.02,.22)),Tt.visible=v0.value>.004,Tt.rotation.y=-te.disc.spin*Ho),be.uArtGas.value=hn&&Re.id==="weltall"&&te.disc?pt.uStarNear.value*(1-.65*Jt):0,be.uArtAngle.value=te.disc?te.disc.spin*Ho:0,Sc(o),Fc(),po&&(po.visible=!bo||pt.uStarNear.value<.999),Re.id==="weltall"&&bo&&(Rn.visible=pt.uStarNear.value<.999&&(te.hazes??!Re.motion)),po&&tn&&te.disc&&(po.rotation.y=tn.rotation.y=-te.disc.spin*Ho),oo&&te.disc&&(Ta.value=Uo.smoothstep(pt.uStarNear.value,.12,.7)*(1-.55*Jt)*(1-.55*t),oo.visible=Ta.value>.005,oo.rotation.y=-te.disc.spin*Ho),Vt&&te.disc&&(Dc(-te.disc.spin*Ho,t),Mc(o));const r=fe.matrixWorld.elements,i=Re.id==="weltall"&&Ga&&z.bodies[0]?.id==="owner",c=i?te.size[0]:1,d=Math.max(c,.001),h=Ve[0]??0,w=Ve[1]??0,x=Ve[2]??0;if(Di(i&&(!_e||_e.toFollow===0),Math.hypot(fe.position.x-h,fe.position.y-w,fe.position.z-x)/d,Math.hypot(X.target.x-h,X.target.y-w,X.target.z-x)/d,localStorage.getItem("mind-universe-ping-sound")!=="aus"),be.uCentreHole.value.set(c,i?1-Uo.smoothstep(fe.position.length()/Math.max(c,.001),45,80):0),Kt){const u=fe.position.length()/Math.max(c,.001),p=i?1-Uo.smoothstep(u,28,65):0;_s.value=.67*p,x0.value=Math.max(.01,p),Kt.visible=p>.008,Kt.scale.setScalar(c*.8),Kt.geometry.instanceCount=za(Kt.geometry,x0.value)}be.uRight.value.set(r[0],r[1],r[2]),be.uUp.value.set(r[4],r[5],r[6]),on.set(-r[8],-r[9],-r[10]),be.uFwd.value.copy(on),be.uTan.value=Math.tan(fe.fov*Math.PI/360),be.uCam.value.copy(fe.position);const g=z.bodies.length;if(g&&Le.pos){const u=fe.position.x,p=fe.position.y,y=fe.position.z,T=zo/2/be.uTan.value,D=new Ge;for(let f=0;f<g;f++){const b=Ve[f*3],B=Ve[f*3+1],R=Ve[f*3+2],H=(b-u)*on.x+(B-p)*on.y+(R-y)*on.z;ba[f]=H,H>fe.near?(D.set(b,B,R).project(fe),lt[f*4]=(D.x*.5+.5)*sn,lt[f*4+1]=(.5-D.y*.5)*zo,lt[f*4+2]=H,lt[f*4+3]=te.size[f]*T/H):lt[f*4+2]=-1}m0.sort((f,b)=>ba[b]-ba[f]);const M=Le.pos.array,S=Le.vel.array,I=Le.a.array,k=Le.color.array,U=Le.state.array;for(let f=0;f<g;f++){const b=m0[f],B=z.bodies[b];M[f*3]=Ve[b*3],M[f*3+1]=Ve[b*3+1],M[f*3+2]=Ve[b*3+2];const R=ks.guest(b);S[f*3]=en[b*3],S[f*3+1]=en[b*3+1],S[f*3+2]=en[b*3+2],I[f*4]=Ue&&!Ue.home&&Ue.anchor===b?.001:te.size[b],I[f*4+1]=R>=0?O0.planet:y0.has(b)?1:O0[B.kind],I[f*4+2]=B.seed,I[f*4+3]=B.tier,k[f*3]=Tn[b*3],k[f*3+1]=Tn[b*3+1],k[f*3+2]=Tn[b*3+2];const H=Le.look.array,O=Le.pal1.array,ee=Le.pal2.array,ge=(R>=0?R:b)*10;H[f*4]=Ft[ge],H[f*4+1]=Ft[ge+1],H[f*4+2]=Ft[ge+2],H[f*4+3]=Ft[ge+3],i&&B.id==="owner"&&R<0&&(H[f*4]=-2,H[f*4+1]=Math.abs(fe.position.y-Ve[b*3+1])/Math.max(.001,Math.hypot(fe.position.x-Ve[b*3],fe.position.y-Ve[b*3+1],fe.position.z-Ve[b*3+2]))),O[f*3]=Ft[ge+4],O[f*3+1]=Ft[ge+5],O[f*3+2]=Ft[ge+6],ee[f*3]=Ft[ge+7],ee[f*3+1]=Ft[ge+8],ee[f*3+2]=Ft[ge+9],U[f*4]=B.node.blocker&&R<0?1:0,U[f*4+1]=Bo.has(B.id)?1:0,U[f*4+2]=b===De?1:0,U[f*4+3]=b===so&&b!==De?1:0}Le.pos.needsUpdate=Le.vel.needsUpdate=Le.a.needsUpdate=Le.color.needsUpdate=Le.state.needsUpdate=Le.look.needsUpdate=Le.pal1.needsUpdate=Le.pal2.needsUpdate=!0;const Y=z.bodies[De];Xs.forEach(({orbit:f,originalIndex:b},B)=>{const R=f.parent*3;Le.oC.array[B*3]=f.parent<0?0:Ve[R],Le.oC.array[B*3+1]=f.parent<0?0:Ve[R+1],Le.oC.array[B*3+2]=f.parent<0?0:Ve[R+2],Le.oRA.array[B*2]=f.radius,Le.oRA.array[B*2+1]=f.draw?Re.orbit.alpha*(Y&&(Y.orbit===b||f.parent===De)?2.6:f.parent<0?1:.7):0}),Le.oC.needsUpdate=Le.oRA.needsUpdate=!0,z.hazes.forEach((f,b)=>{Le.hPos.array[b*3]=Ve[f.body*3],Le.hPos.array[b*3+1]=Ve[f.body*3+1],Le.hPos.array[b*3+2]=Ve[f.body*3+2]}),Le.hPos.needsUpdate=!0,fo?.update(Ve,en,o,fe),Yc(sn,zo,f=>T/Math.max(f,.001)),Va.frame({now:e,u:z,screen:lt,w:sn,h:zo,selected:De,on:!Lo(),leaders:E0,blackHole:i}),l0.frame({now:e,dt:o,u:z,P:Ve,screen:lt,camera:fe,w:sn,h:zo,reach:te.disc?te.disc.half*.8:te.radius,on:!Lo(),blackHole:i,centreSize:te.size[0]}),i?l0.holeImpulse(e,te.disc?te.disc.half*.8:te.radius,te.size[0],Ro.uHoleImpulse.value):Ro.uHoleImpulse.value.set(0,0,0,0)}vo.render(mt,fe),l0.after(),p0.copy(s0),Q0+=(performance.now()-e-Q0)*.05}/schau=/.test(location.hash)&&(Re=mo.find(e=>e.shows?.())??mo.find(e=>e.scene)??Re);Sa(Re,!1);requestAnimationFrame(wi);Hn();On();setInterval(()=>{document.hidden||On()},4e3);setInterval(()=>{document.hidden||Hn()},12e4);window.universe={look:(e,o,t,n=60,a=Math.PI,s=.1)=>{_e=null,$e=-1,Oo=!1,X.target.set(e,o,t),X.dist=n,X.yaw=a,X.pitch=s},command:e=>{const o=La(e);return dt(o),o},get state(){return{renderer:ka?"webgpu":"webgl",bodies:z.bodies.length,selected:z.bodies[De]?.id??null,follow:z.bodies[$e]?.id??null,dist:X.dist,yaw:X.yaw,pitch:X.pitch,world:Re.id,flying:!!_e,history:yn.length,running:[...Bo],cpuMs:Math.round(Q0*100)/100,starStyle:bo?"photo":"classic",artGrade:hn,softGas:oo?.visible?Ta.value:0,denseStars:Vt?Gn:0,denseVisible:wn,localVisible:S0,localFade:Math.round(Jt*100)/100,denseVisibleSectors:vn,denseSectors:an.length,warp:pt.uWarp.value,starNear:pt.uStarNear.value,wormhole:be.uHoleR.value.y>0?Ue?.home?"home":Ue?.far.anchor??null:null,triangles:vo.info.render.triangles,calls:vo.info.render.calls,scene:fo?.stats?.()??null}}};
