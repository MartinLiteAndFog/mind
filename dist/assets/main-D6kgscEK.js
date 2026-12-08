import{t as c,O as D0,g as oo,h as Ai,a as ui,j as fi,o as pi,D as gi,k as mi,m as wi,l as vi,u as bi}from"./playlist-bEuC3gKx.js";import{v as Ke,l as Aa,m as ka,s as An,t as xi,a as Bi}from"./universe-DYZVvECe.js";import{p as yi,B as ki,h as Ei,x as Qi,C as Ci,y as xs,G as Mi,b as Di}from"./io-D9ZMPEx6.js";import{b as Ii,B as Fi,h as Si,H as Ui,D as Ri,a as Ti,c as I0,d as F0,e as Ta,f as za,L as zi,g as Vi,O as Gi,i as Ni,j as Li,k as Yi}from"./shaders-COucBNfa.js";import{Y as Do,h as Ne,aO as Pi,aN as Hi,X as Ji,g as Ua,a as w0,B as ua,aG as Wi,V as Wt,G as Eo,z as Oi,b0 as Ki,b1 as Zi,aY as qi,b2 as S0,b3 as ji,b4 as Xi,b5 as $i,b6 as _i,y as er,i as ta,aa as tr,aZ as _n,H as or,j as ar,R as nr,a3 as sr,q as ir,aV as rr}from"./three.module-bpjIkn_-.js";import"./modulepreload-polyfill-B5Qt9EMX.js";function lr(e){const o=e.connectionContact,t=[...new Set([o?.email,...o?.emails??[]].filter(s=>typeof s=="string"&&/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(s)))];if(!t.length)return null;const a=document.createElement("div");a.className="mind-email-card",a.style.cssText="display:flex;flex-direction:column;gap:4px;padding:8px 0;font-size:12px;overflow-wrap:anywhere";const n=document.createElement("b");n.textContent=c("E-Mail-Adressen","Email addresses"),a.append(n);for(const s of t){const r=document.createElement("a");r.textContent=s,r.href="mailto:"+s,r.style.color="var(--accent)",a.append(r)}return a}let Va;const Ga=e=>e==="http_403"?c("Gmail-Berechtigung fehlt. Die E-Mail ist weiterhin ungelesen.","Gmail permission missing. The email remains unread."):e==="no_unread"?c("Keine ungelesene E-Mail mehr vorhanden.","No unread email remains."):e==="no_text_preview"?c("Keine sichere Textvorschau verfügbar.","No safe text preview available."):c("Gmail-Verbindung prüfen. Lesestatus nicht bestätigt.","Check Gmail connection. Reading status not confirmed.");async function cr(e,o){if(Va?.open)return;const t=document.createElement("dialog");Va=t,t.style.cssText="width:min(480px,calc(100vw - 28px));max-height:76dvh;padding:18px;border:1px solid #53637e;border-radius:14px;background:#111827;color:#edf2fa;font:14px/1.5 system-ui;box-shadow:0 12px 60px #000b;overflow:auto;box-sizing:border-box",t.setAttribute("aria-label",c("E-Mail von ","Email from ")+o);const a=document.createElement("div");a.style.cssText="display:flex;justify-content:space-between;align-items:center;gap:12px";const n=document.createElement("b");n.textContent=c("E-Mail von ","Email from ")+o;const s=document.createElement("button");s.type="button",s.textContent="×",s.setAttribute("aria-label",c("Schließen","Close")),s.style.cssText="background:none;border:0;color:inherit;font:25px system-ui;cursor:pointer",s.onclick=()=>t.close(),a.append(n,s);const r=document.createElement("h3");r.style.cssText="font-size:16px;margin:12px 0 4px;overflow-wrap:anywhere";const i=document.createElement("div");i.style.cssText="font-size:11px;opacity:.65;overflow-wrap:anywhere";const l=document.createElement("div");l.style.cssText="white-space:pre-wrap;overflow-wrap:anywhere;margin:16px 0;max-height:45dvh;overflow:auto;user-select:text";const d=document.createElement("div");d.style.cssText="font-size:11px;opacity:.78",d.setAttribute("aria-live","polite");const h=document.createElement("button");h.type="button",h.hidden=!0,h.textContent=c("Gelesen-Markierung erneut versuchen","Retry marking as read"),h.style.cssText="margin-top:8px;padding:7px 10px;border:1px solid #53637e;border-radius:7px;background:transparent;color:inherit;cursor:pointer";const v=document.createElement("button");v.type="button",v.hidden=!0,v.textContent=c("Weitere ungelesene E-Mail","Next unread email"),v.style.cssText=h.style.cssText,t.append(a,r,i,l,d,h,v),document.body.append(t),t.addEventListener("close",()=>{t.remove(),Va===t&&(Va=void 0)}),t.addEventListener("click",p=>{p.target===t&&t.close()}),t.addEventListener("keydown",p=>p.stopPropagation()),t.showModal();const x=async(p,k)=>{const Y=await fetch("/api/email/preview",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({action:p,id:e,ticket:k})});if(!Y.ok)throw Error();return Y.json()};async function u(p){h.hidden=!0,d.textContent=c("Wird als gelesen markiert …","Marking as read …");try{const k=await x("mark",p);if(!t.open)return;k.ok?(d.textContent=c("Als gelesen markiert.","Marked as read."),v.hidden=!1):(d.textContent=Ga(k.error),h.hidden=!1,h.onclick=()=>void u(p))}catch{d.textContent=Ga(),h.hidden=!1,h.onclick=()=>void u(p)}}async function m(){h.hidden=!0,v.hidden=!0,d.textContent="",r.textContent="",i.textContent="",l.textContent=c("E-Mail wird geladen …","Loading email …");try{const p=await x("open");if(!t.open)return;if(!p.ok||!p.ticket){l.textContent=Ga(p.error);return}r.textContent=p.subject||c("(Kein Betreff)","(No subject)"),i.textContent=[p.from,p.date].filter(Boolean).join(" · "),l.textContent=(p.text??"")+(p.truncated?`

`+c("[Vorschau gekürzt]","[Preview shortened]"):""),l.scrollTop=0;const k=p.ticket;requestAnimationFrame(()=>requestAnimationFrame(()=>{t.open&&document.visibilityState==="visible"?u(k):t.open&&(h.hidden=!1,h.onclick=()=>void u(k))}))}catch{l.textContent=Ga()}}v.onclick=()=>void m(),m()}const dr=["whatsapp","email","telegram","linkedin"],Bs=new Map;function un(e,o){const t=new Map;if(o&&typeof o=="object"&&!Array.isArray(o))for(const[a,n]of Object.entries(o))typeof n=="number"&&Number.isInteger(n)&&n>0&&n<=9999&&t.set(a,n);Bs.set(e,t)}function ys(e){return dr.flatMap(o=>{const t=Bs.get(o)?.get(e)??0;return t>0?[{channel:o,count:t}]:[]})}const Na=e=>ys(e).reduce((o,t)=>o+t.count,0);let Tn;function hr(){Tn||typeof EventSource>"u"||(Tn=new EventSource("/api/messages/events"),Tn.onmessage=e=>{try{const o=JSON.parse(e.data);for(const t of["whatsapp","email"]){const a=o[t];un(t,a?.connected?a.unread:{})}}catch{}})}let U0=!1;function Ar(){if(U0)return;U0=!0,hr();const e=async()=>{try{const o=await fetch("/api/email/unread",{cache:"no-store"});if(!o.ok)throw Error();const t=await o.json();un("email",t.connected?t.unread:{})}catch{un("email",{})}};e(),setInterval(()=>void e(),8e3)}const La=e=>'<svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">'+e+"</svg>",ur={whatsapp:{name:"WhatsApp",bg:"#16884c",edge:"#9de8ad",icon:La('<path d="M10 3a7 7 0 0 0-6 10.5L3 17l3.5-.9A7 7 0 1 0 10 3z"/><path d="M7 6.8c-2 2 3.8 7.8 6 5.8l-1.6-1.5-1.1.6-2-2 .6-1.2z"/>')},email:{name:"E-Mail",bg:"#53637e",edge:"#c5d6ef",icon:La('<rect x="2.5" y="4.5" width="15" height="11" rx="1.5"/><path d="m3 5.5 7 5.2 7-5.2"/>')},telegram:{name:"Telegram",bg:"#247ea7",edge:"#a1dfff",icon:La('<path fill="currentColor" stroke="none" d="M2 9.5 17 3.8 14.1 16l-4.3-3.5-2.5 2 .3-4.2 7.1-4.5-8.8 3.5z"/>')},linkedin:{name:"LinkedIn",bg:"#0a66c2",edge:"#a5ceff",icon:La('<path stroke-width="2.1" d="M5 8v7m4-7v7m0-4.5c0-3.4 6-3.7 6 0V15"/><circle fill="currentColor" stroke="none" cx="5" cy="5" r="1.2"/>')}};function fr(e,o){const t=document.createElement("div");t.className="mind-message-markers",t.style.cssText="position:absolute;inset:0;pointer-events:none",e.append(t);const a=new Map;return n=>{const s=new Set;for(const r of n){const i=ys(r.id);for(const[l,{channel:d,count:h}]of i.entries()){const v=r.id+"|"+d,x=ur[d];s.add(v);let u=a.get(v);if(!u){const p=document.createElement("button");p.type="button",p.className="mind-message-planet",p.dataset.channel=d,p.style.cssText="position:absolute;left:0;top:0;width:16px;height:16px;padding:0;display:grid;place-items:center;border-radius:50%;border:1px solid "+x.edge+";color:white;background:"+x.bg+";pointer-events:auto;cursor:pointer;box-shadow:0 1px 5px #000a",p.addEventListener("pointerdown",k=>k.stopPropagation()),p.addEventListener("click",k=>{k.stopPropagation(),d==="email"?cr(r.id,r.name):o(r.id)}),t.append(p),u={el:p,sig:""},a.set(v,u)}const m=r.name+"|"+h;if(u.sig!==m){u.sig=m,u.el.innerHTML=x.icon;const p=x.name+" · "+r.name+" · "+h+c(" ungelesen"," unread");u.el.title=p,u.el.setAttribute("aria-label",p);const k=document.createElement("span");k.textContent=String(h),k.style.cssText="position:absolute;left:11px;top:-6px;background:"+x.bg+";border:1px solid "+x.edge+";border-radius:8px;min-width:12px;padding:0 2px;font:600 9px/12px system-ui",u.el.append(k)}u.el.style.display=r.visible?"grid":"none",r.visible&&(u.el.style.transform="translate("+Math.round(r.x-8+(l-(i.length-1)/2)*27)+"px,"+Math.round(r.y-Math.max(5,r.radius)-19)+"px)")}}for(const[r,i]of a)s.has(r)||(i.el.remove(),a.delete(r))}}const pr=`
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
`,gr=`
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
`,Po="planer",ks=["Kanzler","Planer","Optio","Adjutant"],Es=ks.join("|"),mr=new RegExp("^(?:(?:hey|hallo|ok(?:ay)?|lieber|herr)[,\\s]+|(?:sag(?:e)?|frag(?:e)?|ruf)\\s+(?:bitte\\s+)?(?:dem|den)\\s+)?(?:"+Es+")(?=$|[\\s,.:;!?–—-])","iu"),wr=new RegExp("\\b(?:sag(?:e)?|frag(?:e)?|ruf)\\s+(?:bitte\\s+)?(?:dem|den)\\s+(?:"+Es+")\\b","iu");function Qs(e){return mr.test(e.trim())||wr.test(e)}const Cs=(e,o)=>e.left<o.right&&e.right>o.left&&e.top<o.bottom&&e.bottom>o.top,Ms=(e,o,t,a=20)=>({left:e-t/2,top:o,right:e+t/2,bottom:o+a});function vr(e,o,t,a,n,s,r,i,l,d){const h=a/2,v=Math.min(64,Math.max(3,t)),x=10;if(a>n-2*x)return null;const u=e<i?-1:1,m=o<l?-1:1;let p=null,k=-1;for(const Y of[22,44,72,108,155,220,310,430])for(const[U,I]of[[u,0],[-u,0],[u,m],[-u,m],[0,m],[u,-m],[-u,-m],[0,-m]]){k++;const D=e+U*(v+h+Y),S=o-10+I*(v+Y),B=Math.max(h+x,Math.min(n-h-x,D)),F=Math.max(x,Math.min(s-x-20,S)),P=Ms(B,F,a);if(r.some(ce=>Cs(P,ce)))continue;const f=Math.max(P.left,Math.min(P.right,e)),b=Math.max(P.top,Math.min(P.bottom,o)),T=f-e,H=b-o,O=Math.hypot(T,H);if(O<v+7)continue;const _=O+(k===d?-18:0)+Math.abs(B-D)*.12+Math.abs(F-S)*.12;(!p||_<p.score)&&(p={x:B,y:F,rect:P,choice:k,score:_,leader:{x:e+T/O*v,y:o+H/O*v,endX:f,endY:b}})}return p}function br(e){const o=e.connectionProfile;if(!o?.headline&&!o?.bio)return null;const t=document.createElement("div");if(t.className="person-bio",t.style.cssText="font-size:13px;line-height:1.55;margin:10px 0",o.headline){const a=document.createElement("strong");a.textContent=o.headline,t.append(a)}if(o.bio){const a=document.createElement("p");a.textContent=o.bio,a.style.cssText="margin:5px 0;opacity:.85",t.append(a)}return t}function xr(e,o,t){if(!e)return null;const a=new Set(e.edges.filter(i=>!i.primary&&i.type==="FRIEND"&&(i.from===o||i.to===o)).map(i=>i.from===o?i.to:i.from)),n=e.nodes.filter(i=>a.has(i.id)&&(i.type==="Person"||i.id==="owner")).sort((i,l)=>i.title.localeCompare(l.title,c("de","en"))).slice(0,3),s=document.createElement("div");s.className="kids person-friends",s.style.cssText="margin:10px 0;opacity:1;font-size:12px;line-height:1.6";const r=document.createElement("strong");if(r.textContent=c("Freunde · Nähe noch offen","Friends · closeness still open"),s.append(r),!n.length){const i=document.createElement("div");i.textContent=c("Engste Freunde noch nicht bestätigt.","Closest friends not confirmed yet."),i.style.opacity=".65",s.append(i)}for(const i of n){const l=document.createElement("button");l.type="button",l.textContent=i.title,l.style.cssText="display:block;background:none;border:0;color:var(--accent);padding:3px 0;cursor:pointer;text-align:left;font:inherit",l.onclick=()=>t(i.id),s.append(l)}return s}let tn={},on=!1;const Br=e=>tn[e]??0,yr=()=>on;function kr(e){const o=Br(e);if(!o)return null;const t=document.createElement("span");return t.className="mind-wa-badge",t.title=o+c(" ungelesene WhatsApp-Nachrichten (sichtbare Chatliste)"," unread WhatsApp messages (visible chat list)"),t.style.cssText="display:inline-flex;align-items:center;gap:3px;margin-left:5px;color:#fff;background:#16884c;border-radius:9px;padding:1px 5px;font:600 10px/14px system-ui;vertical-align:middle",t.innerHTML='<svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 3a7 7 0 0 0-6 10.5L3 17l3.5-.9A7 7 0 1 0 10 3z"/><path d="M7 6.8c-2 2 3.8 7.8 6 5.8l-1.6-1.5-1.1.6-2-2 .6-1.2z"/></svg>',t.append(String(o)),t}let R0=!1;function Er(){if(R0)return;R0=!0;async function e(){try{const o=await fetch("/api/whatsapp/unread",{cache:"no-store"});if(!o.ok)throw Error();const t=await o.json();on=!!t.connected,tn=on?t.unread??{}:{}}catch{on=!1,tn={}}finally{un("whatsapp",tn)}}e(),setInterval(()=>void e(),8e3)}function Qr(e){const o=e.replace(/\D/g,"").replace(/^00/,"");return/^[1-9]\d{6,14}$/.test(o)?"https://web.whatsapp.com/send?phone="+o:null}let Zo=null;function T0(){Zo=null}function Cr(e,o,t){if(!e)return Zo=null,null;if(Zo?.id===o&&Zo.phone===e)return Zo.box;const a=Qr(e);if(!a)return null;const n=document.createElement("div");n.className="mind-wa-chat-card",n.style.cssText="display:flex;flex-direction:column;gap:7px;margin:12px 0;padding:10px 0;border-top:1px solid rgba(127,160,175,.22)";const s=document.createElement("div");s.textContent="WhatsApp",s.style.cssText="font-size:12px;font-weight:600;color:#81dba4";const r=document.createElement("span");r.textContent=e,r.style.cssText="font-size:12px;opacity:.85",s.append(" · ",r);const i=document.createElement("a");i.textContent=c("Chat und Bilder öffnen","Open chat and pictures"),i.href=a,i.target="_blank",i.rel="noopener noreferrer",i.style.cssText="display:block;text-align:center;padding:9px 10px;border:1px solid rgba(79,192,132,.5);border-radius:8px;color:#a6eac0;text-decoration:none;background:rgba(22,136,76,.10);font-size:12px",i.addEventListener("click",x=>{if(x.metaKey||x.ctrlKey||x.shiftKey||x.altKey)return;x.preventDefault();const u=Math.min(560,Math.max(320,screen.availWidth*.42)),m=Math.max(480,screen.availHeight-80);window.open(a,"_blank","popup,noopener,noreferrer,width="+Math.round(u)+",height="+m+",left="+Math.max(0,Math.round(screen.availWidth-u))+",top=32")});const l=document.createElement("div");l.textContent=(yr()?c("Lokale Brücke verbunden. ","Local bridge connected. "):c("Lokale Brücke nicht verbunden. WhatsApp Web in Chrome öffnen. ","Local bridge disconnected. Open WhatsApp Web in Chrome. "))+c("Vorschau nur auf Abruf. Keine dauerhafte Speicherung.","Preview only on request. Nothing is stored permanently."),l.style.cssText="font-size:11px;opacity:.66;line-height:1.4";const d=kr(o);d&&s.append(d);const h=document.createElement("button");h.type="button",h.textContent=c("Chat hier anzeigen","Show the chat here"),h.dataset.mindWaPreview="1",h.dataset.phone=a.split("phone=")[1],h.dataset.name=t,h.style.cssText="width:100%;padding:8px;border:1px solid rgba(79,192,132,.35);border-radius:8px;color:#a6eac0;background:transparent;cursor:pointer;font-size:12px";const v=document.createElement("div");return v.className="mind-wa-preview-content",v.hidden=!0,v.style.cssText="display:flex;flex-direction:column;gap:7px;max-height:48vh;overflow:auto;overscroll-behavior:contain;color:var(--text);font-size:12px;line-height:1.4",v.style.setProperty("display","none"),h.addEventListener("click",async()=>{v.hidden=!1,v.style.display="flex",h.disabled=!0,v.textContent=c("WhatsApp-Vorschau wird angefragt …","Requesting WhatsApp preview …");const x=async(u,m)=>{const p=await fetch("/api/whatsapp/preview/"+u,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m),cache:"no-store"});if(!p.ok)throw Error(c("Anfrage fehlgeschlagen","Request failed"));return p.json()};try{const{ticket:u}=await x("request",{id:o});for(let m=0;m<22;m++){if(await new Promise(Y=>setTimeout(Y,2e3)),Zo?.id!==o)return;const p=await x("poll",{ticket:u});if(p.state==="pending")continue;if(p.state!=="done"||!p.result?.ok){v.textContent=p.result?.reason??c("Keine Antwort der Erweiterung. WhatsApp Web öffnen und Erweiterung neu laden.","No answer from the extension. Open WhatsApp Web and reload the extension.");return}v.replaceChildren();const k=document.createElement("small");k.textContent=c("Sichtbarer Chat · lokale Momentaufnahme","Visible chat · local snapshot"),v.append(k);for(const Y of p.result.messages??[]){const U=document.createElement("div");U.style.cssText="max-width:90%;padding:8px 10px;border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere;align-self:"+(Y.out?"flex-end;background:#164734":"flex-start;background:rgba(140,160,180,.14)"),U.append(document.createTextNode(Y.text??""));for(const I of Y.images??[]){if(typeof I!="string"||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(I))continue;const D=document.createElement("img");D.src=I,D.alt=c("WhatsApp-Bildvorschau","WhatsApp picture preview"),D.style.cssText="display:block;max-width:100%;border-radius:8px;margin-top:5px",U.append(D)}v.append(U)}return}v.textContent=c("Keine Antwort. Bitte die Chrome-Erweiterung aktualisieren und den Chat in WhatsApp Web öffnen.","No answer. Please update the Chrome extension and open the chat in WhatsApp Web.")}catch{v.textContent=c("Vorschau nicht erreichbar. Mind-Server oder Chrome-Erweiterung prüfen.","Preview not reachable. Check the Mind server or the Chrome extension.")}finally{h.disabled=!1}}),n.append(s,i,h,v,l),Zo={id:o,phone:e,box:n},n}const z0={sun:0,star:1,planet:2,moon:3,dust:4,person:5,station:6};function Mr(e,o){const t=[],a=new Set;let n=o;for(;n&&!a.has(n);){a.add(n);const s=e.byId.get(n),r=s===void 0?void 0:e.bodies[s];if(!r)break;t.unshift({id:r.id,title:r.node.title}),n=r.node.connectionVia}return t}const Ds=["",c("Innerster Kreis","Inner circle"),c("Freunde","Friends"),c("Weiterer Freundeskreis","Wider circle of friends"),c("Freunde von Freunden","Friends of friends"),c("Alle anderen","Everyone else")];function $t(e,o=0){let t=2166136261^o;for(let a=0;a<e.length;a++)t^=e.charCodeAt(a),t=Math.imul(t,16777619);return t^=t>>>13,t=Math.imul(t,1540483477),t^=t>>>15,(t>>>0)/4294967296}function ft(e){return e.toLowerCase().replace(/ß/g,"ss").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u").replace(/[^a-z0-9]+/g," ").replace(/(.)\1+/g,"$1").trim()}function V0(e,o){if(e===o)return 0;if(!e.length||!o.length)return Math.max(e.length,o.length);let t=Array.from({length:o.length+1},(a,n)=>n);for(let a=1;a<=e.length;a++){const n=[a];for(let s=1;s<=o.length;s++)n[s]=Math.min(t[s]+1,n[s-1]+1,t[s-1]+(e[a-1]===o[s-1]?0:1));t=n}return t[o.length]}function e0(e,o){if(!e||!o)return 0;if(e===o)return 1;if(o.startsWith(e+" "))return .92;if((" "+o+" ").includes(" "+e+" "))return .88;if(o.startsWith(e))return .84;if(o.includes(e))return .78;const t=e.split(" "),a=o.split(" "),n=r=>a.some(i=>r===i||r.length>=4&&V0(r,i)<=(r.length>=8?2:1)||r.length>=3&&i.startsWith(r));if(t.every(n))return .72-.02*Math.abs(a.length-t.length);const s=1-V0(e,o)/Math.max(e.length,o.length);return s>=.72?s*.8:0}function Ra(e,o,t=!1){const a=ft(o);if(!a)return-1;if(ks.some(i=>i.toLowerCase()===a)&&e.byId.has(Po))return e.byId.get(Po);const n=e.byId.get(o.trim());if(n!==void 0)return n;let s=-1,r=.5;for(const i of e.bodies){let l=Math.max(e0(a,i.norm),e0(a,ft(i.id))*.95);l&&(l+=(i.children.length?t?.06:.015:0)+(i.node.isBot?.01:0)+(i.kind==="star"?.01:0)+(i.tier?(6-i.tier)*.002:0)-i.path.length*5e-4,l>r&&(r=l,s=i.i))}return s}function G0(e,o){const t=ft(o);if(!t)return null;for(const r of e.regions)if(r.names.some(i=>ft(i)===t))return r;const a=Ra(e,o,!0);if(a>=0)return{key:"body:"+e.bodies[a].id,label:e.bodies[a].node.title,names:[],body:a,radius:e.bodies[a].ext,orbit:-1};let n=null,s=.7;for(const r of e.regions)for(const i of r.names){const l=e0(t,ft(i));l>s&&(s=l,n=r)}return n}function Dr(e,o){const t=[Math.cos(o),0,Math.sin(o)],a=Math.cos(e),n=Math.sin(e),s=r=>{const i=t[0]*r[0]+t[1]*r[1]+t[2]*r[2],l=[t[1]*r[2]-t[2]*r[1],t[2]*r[0]-t[0]*r[2],t[0]*r[1]-t[1]*r[0]];return[r[0]*a+l[0]*n+t[0]*i*(1-a),r[1]*a+l[1]*n+t[1]*i*(1-a),r[2]*a+l[2]*n+t[2]*i*(1-a)]};return{ax:s([1,0,0]),ay:s([0,1,0]),az:s([0,0,1])}}const N0=e=>.35/Math.pow(e+1,.8),yo=Math.PI*2,zn=(e,o)=>2*Math.asin(Math.min(1,e/o));function Is(e){const o=new Map(e.nodes.map(w=>[w.id,w])),t=new Map;for(const w of e.edges)w.primary&&w.from!==w.to&&o.has(w.from)&&o.has(w.to)&&!t.has(w.to)&&t.set(w.to,w.from);const a=o.has(D0)?D0:e.nodes.find(w=>!t.has(w.id))?.id,n={bodies:[],orbits:[],byId:new Map,regions:[],radius:100,coreRadius:50,hazes:[]};if(!a)return n;t.delete(a);const s=new Map;for(const[w,y]of t)s.has(y)||s.set(y,[]),s.get(y).push(w);const r=new Map,i=new Map,l=[a];r.set(a,[{id:a,title:o.get(a).title}]);for(let w=0;w<l.length;w++)for(const y of s.get(l[w])??[])r.has(y)||(r.set(y,[...r.get(l[w]),{id:y,title:o.get(y).title}]),i.set(y,l[w]===a?y:i.get(l[w])),l.push(y));const d=s.get(a)??[],h=w=>{const y=o.get(w);return w==="netzwerken"||y.plane===2?"net":y.plane===1?"life":"work"},v=new Set(yi(e).map(w=>w.id).filter(w=>w!==a&&o.has(w))),x=new Set(d.filter(w=>!v.has(w))),u=w=>{if(w===a||x.has(w)||v.has(w))return null;const y=t.get(w);if(!y||!r.has(w))return a;if(!o.get(w).isBot)return y;let M=y;for(let V=0;V<64&&M!==a&&!x.has(M)&&!v.has(M)&&!o.get(M).isBot;V++)M=t.get(M)??a;return M},m=new Map;for(const w of e.nodes){const y=u(w.id);y&&(m.has(y)||m.set(y,[]),m.get(y).push(w.id))}const p=ki(e,a),k=w=>{const y=p.get(w),M=Ci(e,w),V=o.get(w);return y!==void 0&&y>=2&&(V.connectionVia||M>=4)||V.remote?.network&&V.remote.origId!=="netzwerken"?4:M<=3?M:5},Y=d.filter(w=>x.has(w)&&h(w)==="work"),U=d.filter(w=>x.has(w)&&h(w)==="life"),I=d.filter(w=>x.has(w)&&h(w)==="net"),D=[a,...Y,...U,...I,...v],S=new Set;for(let w=0;w<D.length;w++){const y=D[w];if(S.has(y))continue;S.add(y);const M=o.get(y),V=u(y),L=V?n.bodies[n.byId.get(V)]:null,R=i.get(y),ie=y===a||!R?"core":h(R),me=v.has(y)?k(y):0,ve=y===a?"sun":x.has(y)?ie==="net"?"station":"star":v.has(y)?"person":M.isBot?L&&(L.kind==="star"||L.kind==="sun"||L.kind==="station")?"planet":"moon":"dust",oe=ve==="person"?Math.max(0,Ei.indexOf(Qi(M).sector)):ie==="work"?Y.indexOf(R):ie==="life"?U.indexOf(R):0,we={i:n.bodies.length,id:y,node:M,kind:ve,zone:ie,radius:1,ext:1,parent:L?L.i:-1,children:[],orbit:-1,phase:0,dy:0,dr:0,region:Math.max(0,oe),tier:me,seed:$t(y),path:r.get(y)??[{id:y,title:M.title}],blockIn:0,desc:0,norm:ft(M.title)};n.bodies.push(we),n.byId.set(y,we.i),L&&L.children.push(we.i);for(const q of m.get(y)??[])D.push(q)}for(const w of e.nodes)if(!S.has(w.id)){const y={i:n.bodies.length,id:w.id,node:w,kind:"dust",zone:"core",radius:1,ext:1,parent:0,children:[],orbit:-1,phase:0,dy:0,dr:0,region:0,tier:0,seed:$t(w.id),path:[{id:w.id,title:w.title}],blockIn:0,desc:0,norm:ft(w.title)};n.bodies.push(y),n.byId.set(w.id,y.i),n.bodies[0].children.push(y.i)}for(let w=n.bodies.length-1;w>=0;w--){const y=n.bodies[w];y.blockIn+=y.node.blocker?1:0,y.parent>=0&&(n.bodies[y.parent].blockIn+=y.blockIn,n.bodies[y.parent].desc+=y.desc+1)}for(const w of n.bodies){const y=Math.log2(1+w.desc);w.radius=w.kind==="sun"?7:w.kind==="star"?(w.zone==="life"?2.2:2.4)+.35*y:w.kind==="station"?2.4:w.kind==="planet"?1.05+.16*y:w.kind==="moon"?.62+.1*y:w.kind==="person"?[.4,.8,.66,.54,.42,.34][w.tier]:.42+(w.children.length?.18:0)}const B=(w,y,M,V,L=!0,R=N0(y))=>n.orbits.push({parent:w,radius:y,...Dr(M,V),omega:R,draw:L})-1,F=(w,y,M,V,L)=>{const R=w.map(ve=>zn(ve.ext+V,M)),ie=Math.max(0,yo-R.reduce((ve,oe)=>ve+oe,0))/w.length;let me=L;w.forEach((ve,oe)=>{ve.orbit=y,ve.phase=me+R[oe]/2,me+=R[oe]+ie})},P=(w,y,M)=>w.length===1||w.reduce((V,L)=>V+zn(L.ext+M,y),0)<=yo*.97;for(let w=n.bodies.length-1;w>=0;w--){const y=n.bodies[w];if(y.ext=y.radius*1.7,!y.children.length)continue;const M=y.children.map(ve=>n.bodies[ve]).sort((ve,oe)=>+!!oe.node.isBot-+!!ve.node.isBot||oe.ext-ve.ext||ve.seed-oe.seed),V=.3+y.radius*.08;let L=y.radius*1.9+V,R=[],ie=0;const me=()=>{const ve=L+Math.max(...R.map(we=>we.ext)),oe=B(y.i,ve,($t(y.id,ie+1)-.5)*(y.kind==="sun"?.1:.5),$t(y.id,ie+77)*yo);F(R,oe,ve,V,$t(y.id,ie+5)*yo),L=ve+Math.max(...R.map(we=>we.ext))+V,y.ext=L,R=[],ie++};for(const ve of M)R.length&&!P([...R,ve],L+Math.max(ve.ext,...R.map(oe=>oe.ext)),V)&&me(),R.push(ve);me()}const f=n.bodies[0];let b=f.ext+6;const T=(w,y,M,V)=>{if(!w.length)return-1;let L=b+Math.max(...w.map(ie=>ie.ext));for(let ie=0;ie<400&&!P(w,L,y);ie++)L*=1.04;const R=B(-1,L,M,$t(V)*yo);return F(w,R,L,y,$t(V,3)*yo),b=L+Math.max(...w.map(ie=>ie.ext))+y,R},H=w=>w.map(y=>n.bodies[n.byId.get(y)]),O=T(H(Y),5,0,"work"),_=b;b+=6;const ce=T(H(U),8,.06,"life");n.coreRadius=b,b+=8;const Ee=T(H(I),8,-.05,"net");for(const w of n.bodies)(w.kind==="star"||w.kind==="station")&&n.hazes.push({body:w.i,radius:w.ext*1.25});n.hazes.push({body:0,radius:f.radius*5});const E=[];for(let w=1;w<=5;w++){const y=n.bodies.filter(ye=>ye.tier===w).sort((ye,Qe)=>ye.region-Qe.region||ye.seed-Qe.seed);if(!y.length)continue;b+=w===1?10:14;const M=w>=4,V=Math.max(...y.map(ye=>ye.ext)),L=2*(V+(M?.5:.9)),R=b+V,ie=N0(R)*(w%2?1:-1),me=(w%2?1:-1)*.02*w,ve=$t("tier",w)*yo,oe=ye=>Math.max(1,Math.floor(yo*(R+ye*L)*.97/L));let we=1;for(let ye=oe(0);ye<y.length;we++)ye+=oe(we);M&&(we=Math.max(we,Math.min(9,Math.ceil(y.length/45))));const q=Array.from({length:we},(ye,Qe)=>B(-1,R+Qe*L,me,ve,!M||Qe===0||Qe===we-1,ie)),he=Array.from({length:we},(ye,Qe)=>oe(Qe)).reduce((ye,Qe)=>ye+Qe,0);let ee=0;for(let ye=0;ye<we;ye++){const Qe=ye===we-1?y.length-ee:Math.min(y.length-ee,Math.round(y.length*oe(ye)/he));for(let Ye=0;Ye<Qe;Ye++){const Pe=y[ee+Ye],tt=yo/Math.max(1,Qe);Pe.orbit=q[ye],Pe.phase=Ye*tt+ye*.37+(M?($t(Pe.id,9)-.5)*Math.max(0,tt-zn(Pe.ext+.3,R+ye*L))*.8:0),Pe.dr=M?($t(Pe.id,11)-.5)*L*.3:0,Pe.dy=M?($t(Pe.id,13)-.5)*Math.min(14,we*2.5):0}ee+=Qe}b=R+(we-1)*L+V+(M?8:0),E.push({key:"tier"+w,label:Ds[w],names:[[],["Innerster Kreis","Familie","Engste"],["Freunde","Freundeskreis"],["Weiterer Freundeskreis","Weitere Freunde","Bekannte"],["Freunde von Freunden","Indirekte Kontakte"],["Alle anderen","Gürtel","Kontaktgürtel","Geschäftskontakte","Bekanntschaften"]][w].concat([[],["Inner circle","Family","Closest"],["Friends","Circle of friends"],["Wider circle of friends","Acquaintances"],["Friends of friends","Indirect contacts"],["Everyone else","Belt","Business contacts"]][w]),body:-1,radius:b,orbit:q[0]})}return n.radius=b,n.regions.push({key:"work",label:"Work",names:["Work","Arbeit","Arbeitswelt","Hauptäste"],body:-1,radius:_,orbit:O}),ce>=0&&n.regions.push({key:"life",label:"Life",names:["Life","Leben","Privat"],body:-1,radius:n.coreRadius,orbit:ce}),n.regions.push(...E),n.regions.push({key:"net",label:c("Netzwerk","Network"),names:["Netzwerk","Kontakte","Network","Connections","Kontaktnetz","Alle Kontakte","Menschen","Heringe","Schwarm"],body:-1,radius:n.radius,orbit:Ee}),n.regions.push({key:"all",label:c("Universum","Universe"),names:["Universum","Alles","Gesamtansicht","Welt","Universe","Everything","Overview","World"],body:-1,radius:n.radius,orbit:-1}),n}function fn(e,o,t){for(const a of e.bodies){const n=a.i*3;if(a.orbit<0){t[n]=t[n+1]=t[n+2]=0;continue}const s=e.orbits[a.orbit],r=a.phase+s.omega*o,i=Math.cos(r)*(s.radius+a.dr),l=Math.sin(r)*(s.radius+a.dr),d=s.parent*3;t[n]=(s.parent<0?0:t[d])+s.ax[0]*i+s.az[0]*l+s.ay[0]*a.dy,t[n+1]=(s.parent<0?0:t[d+1])+s.ax[1]*i+s.az[1]*l+s.ay[1]*a.dy,t[n+2]=(s.parent<0?0:t[d+2])+s.ax[2]*i+s.az[2]*l+s.ay[2]*a.dy}}function Ir(e,o,t,a,n){const s=e.orbits[o],r=t+s.omega*a,i=Math.cos(r)*s.radius,l=Math.sin(r)*s.radius,d=s.parent*3;return[(s.parent<0?0:n[d])+s.ax[0]*i+s.az[0]*l,(s.parent<0?0:n[d+1])+s.ax[1]*i+s.az[1]*l,(s.parent<0?0:n[d+2])+s.ax[2]*i+s.az[2]*l]}function v0(e){return{size:Float32Array.from(e.bodies,o=>o.radius),radius:e.radius,home:e.coreRadius*2.5,step(o,t,a,n){fn(e,t+1,n),fn(e,t,a);for(let s=0;s<n.length;s++)n[s]-=a[s]},frame:(o,t)=>{const a=e.bodies[o];return t?a.ext*1.15:a.children.length?a.ext:a.radius*5.5}}}const pn=[.504,.493],Fr=[[-.364,.038],[-.219,.379],[-.302,.301],[.026,.509],[.341,.017],[.199,-.307],[-.316,-.23],[.131,-.406],[-.02,.377],[.4,.204],[.491,.077],[.334,-.302],[-.425,.343],[-.409,-.157],[.349,-.481],[.166,.326],[-.486,0],[-.57,-.122],[-.433,-.314],[.662,.069],[.643,-.173],[.107,-.682]],Sr=192,Ur="AQEBAQECAQEBAgICAwQEBQQHBQMFBQQEBQYHBwUFBwcHCAcHCwoJCwsKCwwLCQkICAkICQsLCgoKCgsLDAoJCgoICAgHCAkJCgsMCgoJCQoKCQgJCAgICAgHBwYGBQYFBQUFBQUFBQUMCwUFBQUEBQYDAwMBAgQCAQEBAQAAAQEBAQALBAABAQEBAgIDAwQDAwIDAwMDAwICAgICAgECAgUDAQECAwMDAgICAwMDAgMCAwQDBAMCAgICAgIBAQABAAEBAgICAgIDAwMDAwMDBAQEBAQEBQUFBQcIBwYHBwYIBwgHCggHBwkJCAoIBwgHCAoKCAkLCgoJCgwKCg0MCgoICQgIBwgJCA0LCgkKCgkJCwwICQkICQgICAkGBwYFBQYFBQUGBQUFBAQFBQYFBQYFBAQDBAMCAQICAQEBAQEBAQAAAQEAAQICAgECAgMDAgMDAwQEAgICAwICAgIDAwUEAgICAgMCAgYFAwQDAwMDBAQFBQMDAwICAQEBAQEBAQABBQQCAwMEAwIDBAQDBAMDBAMDBQQEBQcGBgYGBQYKBggIBwcHBwkHBwkIBgcHBwoKBwkKCgoJCgsLChEMCgoKCwsKCQgJCgoKCAgJCAgIDQ4ICwkJCggNCgYGBgYGBgUFBgYGBgcEGA8EBwYGBwYGBQYFBgQEBQMCAgIBAQEBAQEBAQEBAQMCAwUDAgMDAwMEAwQEBQQDBQQDAwQEBQICAwECAgICAwQEAwMDAwMEBAMGBgMFBAICAgEBAgEBAQECAQICAwQDBAQDAwUEBAUEAwMCBAUEBQYFBQUFBgYHCAgICAkHBwgHBwYHCAcHBgcJCQgHCQ0LCwsLCwsNDAsLCwoJCAcICggJCQgHBgYHBwgJCgkICQkJCAcGBQUGBgYGBwYGBgcHDQsGCAcGBwYGBwgGBgYGBQYFAwQDAgMCAQEBAQECAwMDBAQEAwQFBAQDBAUFBQUEBAQEAwQFBQQFBAICAwMDAwQDBAMDAgMDAwQEBAUGBAICAwIBAgMBAQICAgIDBAMEBAMDBAQEBQUDBAQEBAUEBAUFBwQFBwYFCQYHCBcFBAQEBQYFBwUGBgcIBQgGDBUMCwwMDA0ODA0MDA4MCQgICAgIBwcGBQYGBwgHCAkICAkKCAgICAcHBwcHBgYGBgYIBQcICAgICAkJCQoJCQkIBgcGBQUEAwQDAgICAgIEAwMDAwQGBgUEBQUFBQUFBgUFBQMDAwQEBQUFBAMCAgIDAwUDBAMDAgMDAwQCAwQEAwICAwIBAgIBAgMCAwUFBAUFBAQFBgQEBAQFBQQFBgYGBgkGBAUGBAUFAQMFBQcEAwQFBAUGBQYEBQYFBAYGBwoLDgwKDA4MDA0LDQoJCQgIBwcFBQcHBwcHBwgIBwkJCAsKCgkJCQgICAkICAoJCAgHCAgICAkJCQoMCwoKDAwMCgkJBgYGBgQDBAMBAgMEAwMDBAUGBQYFBQUGBQUFBgUFBQUEBQUEBQYEBAMDAgIBAQEDAwICAgMDAwMCAwMDAwICAwMCAQECAwIEBQYGBwUFBQUEBQQEAwMFBAMEBgUFBwgHBAUEAgMEAwIDAwQFAwUHCQUGBAQDBAQEBgcIDAsLDAoICgsKCQkJCAwHBgUFBQQEBQUFBwcHCAgICQoMCwwNDAoLDAsKCgwMCgsLCgoJCQkIBwgJCQkKCwsKCwwLDAsLCQcHBwUEBAICAQMDAwQDBAUFBQUFBAQEBQUEBQQFBgcFBQYFBQYGBQQDAgMCAgECAwICAwMDAwMDAwMDAwQEAwMCAgEBBAQEBQUFBgYGBgYEBAQEAwQEBAQEBgUFBgUFBQUGBAMDAgMFBAQEBAMFCwUFBQQEBAYFBgYHBgYJDAsJBwgIBgYJBBMGAwICAwICBAQGBgUEBgcJDQkLCw0ODg0MDBAMDgwMCw8NCgoKCgkJCQkJCQkKCgsLCgwNDAwMDAwKCAoIBgUEAwMDAwQDBAUFBgUEBQQDBAQFBQUFBgYEBAQFBgUFBAQDAgICAgICAgICAwMCAwQDAwMDAwQDBQQEAwIBBAUFBQUGBwcIBgYGBAUGBAQEBQUFBQYFBQQEBQMEAwQDAgMDAwYDBAUDBAYGBwYFBQQEAgIBAwQGBwcIBAMEAwUMAQMDAgEBAgQEBAQGBgUHBwYSFwgLDA4ODxAPDhAREA4NDBANCgsMCgoJCQsKCwsLCwwLCwsNDQ0NDAwLCwsJBgcGBwUCAwMEBQUEBgUEBAQEBQUEBQUFBQUFBAQFBwcFBQQCBAQCAgICAQUHBgMCAgIDAgMDBQgDBAMDAgIDBQUFBgYGBggHBwcGBgUEBAQEBQUEBQQDAwMEAwICAwQEAgEBAQIBAwMEBQQFBQUDAwUCAgICAgQFBAQGBAYGAwMCAgEBAgIBAQIDBAUFBQYJCg0LCw0NDQ0OEA8QEhAQEBAODQsMDAkKCgsMDAwLCw0MDQ8ODg4ODQ4ODQwLDAsJCAcHBwYFBQQEBAQEBQQDBQQEBQQFBQUEBgYGBQQEBQYEBQQEAwMEAgICAgMDAwQDAgIDAgMEBQcFAwMDAwMDBgUGCAcGBwcIBwUFBgMEAwMEBAMEBQQDAgQFAwQEBAICAAAAAgEBAQEBAgECAwEAAwICAwQDAwMFBQMDBAUDAwIBAQEAAQECAwMDBAUHBggJCwoKCgsODQ0MEBAQEQ8PEBAQDg4MCwkLDAsLCwwLDQsMDg0NEBAODg0ODg0MDAsLCggHCAcFBAQGBgUFAgIDBAQDBQUEBQUEBQYFBgUEBQYFBAQFBAQEBAQBAgMCAwMCAgIDAgICAQIDAwMDAwMDBgYGCgcICQkHBwUEAwIDAwMEAwIDBAQDBAUEAwIDAgIAAQICAAABAAABAgEBAgEBAQECBQkFBAIDAQIEBAQDAwMCAQMCAAECAwIDAwYGBQYHCQ4OCQgODg0NDQ8QDw4ODg4ODg4LCQwNDAoKCgoKCgsNDQ0QDQ4ODw4ODw4ODQwMDAsJBwYFBAQGBgYEAwMDBAQEBAQEBgYGBQQEBQYGBgYFBAMEBAQEBAQCAQICAgECAwICAgICAwMCAwMDBAMDCAgHBwkJCAgHBQQCAwICAgMDAgIEBQQEBQQCBw0CAwAAAAEEAQYBAQICAgUFAQIBBAMDBAMCAwICAgIFBAQEBA4IAwQDAgICAgMCBQUFBQUGBRkVCgsJCgwLCgwNDxAQDw0NCw4MCwkLCwkJCgkKCwwNCw0OCw0NDxAPDw8PDQwMDQ0MCwoHBQUGBgYFBQQEAwQEBAQECAcHBQMDBAYGBQMDBQQEAwMDAwMEAQECAgEBAgQDAgMDAwMDAwMDAwICCAkJCQoJBwUFBAEDAwAAAQECAwMBAgMFAwMCBQkCAgEBAAEDAwUDBAMFBgUFBAQDBAUDAQICAgEDAwIDAwMCBAgHBwYHBAMDAQUEBQoIBgYLCgcMDg0MCwwJCAoODhEPDw8NCwgLCwkICAcHCAwKCw4NDA0NDg0PDw4ODw8PDg0MDAwMDRQLBwUHBwUFBAQFAwMEAwQDBAQEBQMCAwUFBAMEBQMDBAQDAwMDAgEBAQIBAAIDAgECAwMEBAQEAgMBDAoKCwkJBgUIBQECAQAAAAEBAAEDAwECAgMDAQABAQECBAQBAgICAwQHBwUFBgYIBwcJAQEDBQMGBgUFBQMCAwUGBwYHBAMJAwIICQoKCAkMDAoLDQ0ODQwQEAsNDA0SDw4NDgsLDAwJBwcICAsKCgsLDQ4PDw4QDw4ODg8NDQ0NDAsLDA8MCwcGBQUDAwMEBAQDAgIDBQMDBAQDAwQFBQUFBAQFAwQCAwMDAgMCAQQCAQIBAQECAgMDAwQEAwIBCwsKCgkIBgUEAgABAAAAAAABAAMCAwEBAQQFAgICAQMDCAIAAgIDBAQGBwYHBwgICAgbBwYGBwQFBggICAUDBAQDBQoIBwYGBQMJEgoJCw4NDQwMDhAQDxAREQwKEhANDQwMDw8MDg8LCQkJCAcJCQkLDQ4PDg8PDg4ODg0MCwwMDQ0LCgoLCgkIBwUFAwQEBAQEBAQDAwMDBAQEAwQFBAUEAwMDAwMDBAUDAwMCAgMCAgICAgICAgICAwQEAwIBCgwLCwoGBAIBAAEAAAAAAAAAAAABAQICAgECBAMEAwIBBAAAAQMFBQQEBQYJCQoJCQYFCQoGCQYDBQcHCggGBAUGBwgHCAgGBwcJFBALDxQPEBASEhQUEA0QDw0NExYSDg0MDAwLDAwNCwkICAcICQgKDA0ODQ4PDw4NDQ0NDAwMDg4MCgoMCgkJCAgHBgQEBAMDBQYEAwQEBAQEBAQEBAQDAwMEAwQEBAQEBAQDAwQCAQEBAgIBAgECAwQEBQIBDQwLCAYEAgEAAAAAAAAAAAAAAAAAAgMBAgIBAwICAgACAAACBAUFBQQEBQYKCwsJDAsICAcHBQYGBwgHBwoHCQgIDQsJDAsKCwoKDhMTEhETExISExQVFxYSEhAQEhcUEBARERENDAwODgwMCgkICQoKCw0ODg0NDw8NDQ0NDQ4ODQ0OCwoKCgkJDQsJCQcGBgMEBQUFBQUDAwQEAwMEBQUDBAMDAwUEBAQDAwMEBAMCAQEDAgEBAgICAwUEBAMBDg0JBggGAgEAAAAAAAAAAAABAQABAgICAgEBAAIBAAECAAIEBQYFBAQDAwUJCwsKCwoJCgoJCAoLCQkJCwsIDQ8NEQ0OFBoXEREUExQSDxQWFRQWFhYYGyUZFhUREhMUEhMREhIRDw0ODg8ODg0KCgoKDA0PDg4ODxAPDg0ODg0MDAwTDAwLCgoLCwoJCQoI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BQUEAQMDAwQEAgUGBwYGCAkJCgwKCAYEAwINCAMDAgIDAQECAgEBAgMDBAUDAgEBAQEBAAEBAQEAAAAAAQEAAAAAAAEAAAABAQIBAQEBAAEBAQAAAAAAAAAAAAABBAUBAQMEAwYEBQYKDA0MDQ4OEA8RFBQVFxgYGhoYFxcXFxkXFRMSExMTEhMTFRYZGhwcGBUXGRkXFhYXGBoaGRgXFRgYFhUWFhQWFRIVGhQWFA8ODgwLDAwJCAkIBwcMDgkGBQMCAQIBAgQGBQUFBQQEBwcMCwcIBgQDAgMCAgQCAwMBAQICAQABAwMDBAUDAgAAAAAAAQAAAQIAAAEAAAAAAAAAAAAAAAABAQIBAgEBAAABAAABAAAAAAAAAAABAQQDAwIBAwQSDAYHCQsNCwsNDw8QEBETFBcZGRkYGBkZGRcWFRQUFBMRExISEhITFBYVFBMVFhcUFBQVFhUWFhYVExUXFRMVFhQXFRQTEA8SFBUUERANDAsLCwoMCwgIBwgFBAEBAAABAwUHBgYFBQQDBAYHBgUGBQUEAgEDAwICAgIAAgIBAAABAwMDBQQDAgAAAQAAAAAAAwUBAAAAAAABAQAAAQAAAQEBAQEBAQIBAQEAAAAAAAACAAAAAQAAAQECAgICAQIOCgUHBwkLCwsNDQ0NDg8SEBQVFRcYGBgXGBUVFRUVEhEQGBQQEBESEhISExQVFhQTFBQUFRUXFxUVFBYVFBISFBMTExISDQwSFBkUERALDA0LCAkNDAwKBwYEAgIBAAEFBQUGBQQDAwQDBAUEBQQEAwMDAgECAgICAQEBAgEBAAADBQMEBgUDAQEBAQAAAAABAgYAAAABAAAAAAMBAQEAAQEBAQEBAQEBAQECAwEBAQEAAQEBAQABAQECAQIDAgIBAwQGCAcMCgkMDg8NDA4NDRQSERQXFRYVFRYUFBMSEhAQEA8PDxAQEBITFhMUFRUUExUWFRYWFxgWFhYUEhAQEBARDg4SDw4OFR0REAwICAkHBwYHCgsIBgoFAwECBAQLCwcGAwMDCAcDBQUFBAUEAgICAgQCAgICAgIBAAEAAAEEBQQEBQYEAgMBAAAAAAEBAgABAAABAAACAQICAAABAQEBAQEBAQEBAgAFCQACAQABAQEAAQEBAQECAgICAwMCAwMFBQcICAgKDQwMDgwMDBAPDw8QEhISERISEhIREQ4NDg4ODg4ODg8QEhASEhUTEhQVFRUWFhcXFhUUDw0MDA4QDAwMCg4MFSkVCwoHBQYICAgKCwkFBgsHBAIECgsJBwYGBAUFBgQEBAUEBAQCAgICAgIBAgIBAQMBAQEAAQMEBQUEBAUEAwIBAAABAAABAgIBAAAAAAABAQAAAQEBAAABAQEAAQIBAQECAQEBAQAAAAEBAAEBAQECAgICAwMDAgEEBQUFBgcICQsNEQ0KCwkMDA0NDg4ODQ0PDw4PDgwMDAwMCwwMDAsMDA0PDxEREhMTEhISEhIWExMPDAsMCgkLDAkHCAkKChEQDAgIBwUFBggKCwgFBwkGBQQFCAkJBwYHBQUFBQQEAwQCAwMCAgMCAgEBAgIBAgMBAQAAAgQFBQYFBQUEAwIBAgABAAACAQEAAAAAAQAAAAAAAAEAAQEAAQEBAQEAAAEBAQEBAQAFAgABAQAAAQICAgIBAQECAgECAwQEBAUFBwoLCw0KCgkICQoLCwsNCwoMCwoMDAwNDQsJCgoKCgoLCwsMDQ8QEhISERAQDw8RDw8NCwkJCwsHBwYGBgYGBwkLBwcIBwUFBQYHBwUHBQUHBwUGCAgJCggHBwUGBAQDAgECAgMCAgECAgIBAgICAwIBAQEAAgMEBgcHBQUEBAMCBAEAAAAAAAAAAAAAAQABAgEAAAAAAAEAAAAAAQEDBAABAQEAAQECAgEBAQEBAQEBAQIBAQECAgEBAQICAwMDAwUFBwoICQkJCAkKCQkKCgoJCQkKCQkJCQcICAkKCQkKCgsLDA0MDhAPEBAPDQ4PDQwMCwkICAYFBAMEBQUEBQYEBQQEBgQDAwQEBAMFAwUHCAwJCQoKCggHBgUFAwIDAQEBAQEBAQECAgMCAgIDAwICAQEBAwQFBgcIBwcEAgIBAAAAAAAAAAAAAAAAAAAAAgABAAAAAAAAAAABAQABAgABAQEBAQEBAQICAgMBAQEBAQECAgECAQEBAgEBAQEDBQQGBQUGBQUGCAcHCAkHCAgHBwcHBgYFBgcHBwcHBgYGBggICQsLDA4NDA0MDA0LCQkJCAcFBQMEBAMEBAQCAwMCAwQDBAQEAwQDBgkEBAcGCAsICQkJCQgGBQUEBAMBAQEBAAIBAAEBAgIBAgICAgEBAQECBAUGBgcHBwYFAwIBAgEBAAAAAAEAAAAAAAAAAAABAAEAAAEAAAAAAAAAAAEBAQEBAQEBAgECAwIBAQIBAQEBAgEBAQEBAQEBAQABBAQEBQQEAwICAgIDBAUEBQUFBQUFBQQFBQYGBgYGBgYFBgYHBwgKCwsLCgsMDAsKCAcIBgUGBgQFBAMDAQIDAgMEAgIEBQQEBQMCBwoECgYHBgYHCAYGBQUFBgQDAgAAAAAAAAAAAAEBAQICAgICAgEBAgIEBAQGBwgHBgYFBAMCAQEGAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAQEBAQAAAQEBAQEBAgEBAQIBAgEDAQIBAQEBAAEBAAEBAgUGBAUFBAIBAAABAQIDAwMFBQUGBgUFBQUFBQYFBQYGBwYGBwgICAgICAkKCgkICAgHBgQFBAMDAgEBAQIDAQIDAgIEBQQFBQQEBQUFBwYEBAQEBAQFBAMDBAICAQABAQAAAAEBAQEAAgEBAgICAgIBAwMEBAUGBwgIBwYFAwMCAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAABAQEBAQEBAQEBAQEBBAQCAQEBAQEBAAAAAQEBAgIODQUEAwMCAQACAQECAAABAwQGBgYGBgUEBQUEBQUGBwYGBwcIBwcHCQkICAgHBgYGBQQDAwIBAgIBAQEAAAABAQIDAgMCBQQFBwUFBgQFBAMDAwQEAwIDBAMCAgEAAAAAAAEBAQAAAQEBAQECAQECAwMEBAUGCAcHBwUFBAICAAECAQEAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQEAAAAAAAEAAQEBAQQBAQIBAQEBAQEAAQEAAQEBAQEJDQkDAgICAgEAAAAAAQAAAAICAwMEBAUFBQYEBAQFBgUGBgcJCAgICQkKCAcHCAcGBQQFBQQDAgICAgAAAQEBAQMDBAQFBgYGCAYFBQMGAwICAgIDAgICBAMCAQEBAQAAAAIBAAAAAQEAAQEBAQECAwMEBQUHCAgIBwYFBAECAAEBAAABAgABAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAEAAQABAAEAAAEBAQUEAQEBAQEBAAAAAAAAAAEAAQICBwcGBQIBAQABAQEAAAABAAEKBAECAwMEBQcGBAQFBgYHBgcHBwkJCAkJCAgIBwUGBQQFBAMDAwICAgEBAQEBAQIDBgUGBwgJCAUFBQQCAgEBAAEDAgICAwMCAQMCAQAAAAEBAQAAAQEAAAEBAgEBAwQEBQUGBwcHBwcGBAEBAAAAAAAAAAAAAwUAAAAAAAAAAAAAAAAAAAAAAAEAAAEBAQAAAAEBAQACAgABAAIGAgICAgIBAQEBAQAAAAABAQICAwQGBgMBAwUAAQEBAQECAQAJBAECAwMDAwQFBQQEBgcHBwkHCQkKCQgIBwcHBAYGBAUFBAQEBAMDAgIDBAMDBAUGBwcHBwgJCAUEAwMBAQAAAAEBAQEBAgICAQMDAgEAAQEAAAAAAAAAAAAAAQIBAgMDBAUGBgYGBgYGAwICAAEAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAEBAQAAAAAAAAEBAAABAQEBAgEBAAEAAQICAgIBAQECAQABAQEBAgIDBwUEBQMCAwIAAQEAAAEBAQEBAgECAwMDAwMDAwMDBAYGBgcIBwYHBwgHCAcHBgYFBwUFBQUEBAMDAwQGBgYGBgcHBwcICAcGBgYEAgEBAQEAAAABAQEAAQICAQECAQAAAAEBAAAAAAAAAAEBAAECAwIDBAQEBQQFBQUFBAQCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAEAAAEAAQMBAQECAQICAQEBAQEBAQEAAQICAgIDAwMFAwABAQEAAAAAAAECAQEBAwUEAwMDAwMEAwUFBAUEAwYEBQYGBgYHBwYEEQsDBQUGBgYFBQYHBgcIBggICAgIBwYFBwUEAwEBAAAAAAABAAAAAAABAAEBAQAAAAEBAAAAAAAAAAAAAQEBAgQDAwMDBAQEBAUEAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAABAgEBAgMCAQICAgEBAQEBAQEBAQECAgIDAwYEAgEBAQEAAQEBAQEBAQECBAYEAwkGAwMDAwQGBAQEBAQEBQUHBgcICAgFEA4FBgUHBgcHBwgGBwcHCAkKCgkIBwYFBQQDAQEAAQEAAAABAAAAAAAAAQABAAAAAAAAAAAAAAAAAAEAAAAAAgMCAgICAwMDAwMEAwMDAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAABAQMIAgECAQgGAQEBAQQCAQEBAQEBAQICAwIBBQoEBgUBAQEBAAABAgIDAwQDAwICAQMEBAMCAgQEAwMEBAUGBQQGCAcHBwcGBwkHCAcHBwcHBgcHBwkICAgKCgkJCQcGBAMCAAABAQAAAAABAAAAAAEAAAEBAAAAAAAAAAAAAAAAAAEBAAABAgICAgECAwEDAwMDBAMCAAAAAAAAAAAAAQAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAQEAAQEBAgMGAwEBAgICAgEBAgMBAQEAAQEBAQICAgMCAggGDw0BAgEBAQEBAgICAgMCAQEDAgICAQIDAQICAwMCAwQEBAYGBgcHBQYIBwcGCQgICAgICgcICQcHBgYHCAcICAcHBgMDAQADAgAAAAAAAAAAAAAAAAEAAAAAAQAAAAAAAAAAAAAAAAABAgECAgECAgICAwMDAgIDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAQEAAAEBAQEDAQABAQEBAQEBAQEBAQEBAAEBAQEBAQICAwQHBAUCAgIBAAECAgEBAQICAwQCAQEDAwECAQECAQECAwMEBAkHBQYFCxcGCAYGBgcGBwcGCgcGBgUGBgYHBgYGCAYGBgUDAQABAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAECAgICAQICAgICAwMDAwMDAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAABBAEAAAAAAAAAAAABAQEBAgEBAQEBAQEBAQEBAQEBAQICAQECAgIDAwMFBgUEBAQEBQMBAQEBBAIBAgMBAQEAAQEBAQEBAQECAgMCAwQDBAQDDRQEBQUFBQYGBQYFBAUFBAQEBQUJBgUGBgUFBAUDAQEAAQAAAAAAAAAAAAAAAAAAAQEBAQEAAAABAQAAAAAAAAIDAgMEAwMDAwIEAwMEBAMCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQAAAAEAAAAAAAAAAAABAAEAAQEBAAEBAQEDAwIBAgICBAMAAQEAAQEBAAEBAAAAAAEAAAEAAQEBAQEBAQEBAQECAwABAgIBAQMCAgIBAQICAgIBAgIDAwICAgIDAgMCAQEBAgAAAAAAAAAAAAAAAAEAAQEBAQEBAAEBAAAAAAAAAAACAQECAQEBAgEBAgICAgIB",Rr="/universe/milkyway.jpg",L0=.01,Tr=(e,o,t=[1,1])=>{const a=(e-.5)*Math.PI*2*t[0],n=(.5-o)/1.03*Math.PI*t[1];return[Math.cos(a)*Math.cos(n),Math.sin(n),Math.sin(a)*Math.cos(n)]},zr=e=>new Set(e.toLowerCase().split(/[^a-z0-9äöüß]+/).filter(o=>o.length>2)),Y0=(e,o)=>{let t=0;for(const a of e)o.has(a)&&t++;return t/Math.max(1,Math.min(e.size,o.size))};let Ya=null;function an(e,o){if(!Ya){const s=atob(Ur);Ya=new Uint8Array(s.length);for(let r=0;r<s.length;r++)Ya[r]=s.charCodeAt(r)}const t=Sr,a=Math.floor((e/2+pn[0])*t),n=Math.floor((o/2+pn[1])*t);return a<0||n<0||a>=t||n>=t?0:Ya[n*t+a]/255}function Oo(e,o){let t=2166136261^o;for(let a=0;a<e.length;a++)t^=e.charCodeAt(a),t=Math.imul(t,16777619);return t^=t>>>13,t=Math.imul(t,1540483477),t^=t>>>15,(t>>>0)/4294967296}let Pa;function Fs(e,o){if(Pa?.half===e&&Pa.count===o)return Pa.data;const t=new Float32Array(o*4);let a=984321;const n=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,s=256,r=64,i=new Float64Array(r),l=new Uint32Array(r),d=[];for(let x=0;x<s;x++)for(let u=0;u<s;u++){const m=(u+.5)*2/s-1,p=(x+.5)*2/s-1,k=Math.hypot(m,p);if(k>=1)continue;const Y=an(m,p),U=Math.min(r-1,Math.floor(k*r));i[U]+=Y,l[U]++,d.push({x:m,z:p,r:k,v:Y})}const h=new Float64Array(d.length);let v=0;d.forEach(({r:x,v:u},m)=>{const p=Math.min(r-1,Math.floor(x*r)),k=i[p]/Math.max(1,l[p]),Y=u/Math.max(.025,k),U=Math.min(3.2,Math.max(0,Y-.42)),I=Math.pow(U,1.8)*Math.pow(u,1.2),D=.025*Math.exp(-x*x/.018)*Math.min(1,u*3);v+=I+D,h[m]=v});for(let x=0;x<o;x++){const u=n()*v;let m=0,p=h.length-1;for(;m<p;){const S=m+p>>>1;h[S]<u?m=S+1:p=S}const k=d[m],Y=k.x+(n()-.5)*2/s,U=k.z+(n()-.5)*2/s,I=(.026+.095*Math.exp(-k.r/.22))*e,D=(n()+n()+n()-1.5)*I;t.set([Y*e,D,U*e,n()],x*4)}return Pa={half:e,count:o,data:t},t}let Ha;function Vr(e,o){if(Ha?.half===e&&Ha.count===o)return Ha.sectors;const t=Fs(e,o),a=10,n=new Uint32Array(a*a),s=(d,h)=>Math.min(a-1,Math.max(0,Math.floor((h/e+1)*a/2)))*a+Math.min(a-1,Math.max(0,Math.floor((d/e+1)*a/2)));for(let d=0;d<t.length;d+=4)n[s(t[d],t[d+2])]++;const r=Array.from(n,d=>({data:new Float32Array(d*4),ranks:new Float32Array(d),min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]})),i=new Uint32Array(a*a);for(let d=0;d<t.length;d+=4){const h=s(t[d],t[d+2]),v=r[h],x=i[h];for(let u=0;u<4;u++){const m=t[d+u];v.data[x+u]=m,u<3&&(v.min[u]=Math.min(v.min[u],m),v.max[u]=Math.max(v.max[u],m))}v.ranks[x/4]=(d/4+.5)/o,i[h]+=4}const l=r.filter(d=>d.data.length>0);return Ha={half:e,count:o,sectors:l},l}function Gr(e,o=[]){const t=e.bodies.map(f=>({...f})),a=e.orbits.map(f=>({...f,draw:f.draw&&f.parent>=0})),n={...e,bodies:t,orbits:a},s=t.filter(f=>f.kind==="star"||f.kind==="station").sort((f,b)=>b.ext-f.ext),r=Math.max(30,...s.map(f=>f.ext)),i=Math.max(900,r*11),l=(f,b,T,H)=>{f.orbit=a.push({parent:-1,radius:Math.hypot(b,H),ax:[1,0,0],ay:[0,1,0],az:[0,0,1],omega:L0,draw:!1})-1,f.phase=Math.atan2(H,b),f.dr=0,f.dy=T},d=[{x:0,z:0,r:(t[0]?.ext??10)+40}],h=(f,b,T,H)=>d.every(O=>Math.hypot(O.x-f,O.z-b)>O.r+T+H);for(const f of s){let b=Fr.map(([T,H])=>[T*i,H*i]).find(([T,H])=>h(T,H,f.ext,12));for(let T=0;!b&&T<400;T++){const H=Oo(f.id,T)*Math.PI*2,O=(.3+.5*Oo(f.id,T+999))*i,_=Math.cos(H)*O,ce=Math.sin(H)*O;an(_/i,ce/i)>.2&&h(_,ce,f.ext,12)&&(b=[_,ce])}b??=[Math.cos(f.seed*6.283)*i*.8,Math.sin(f.seed*6.283)*i*.8],l(f,b[0],(f.seed-.5)*8,b[1]),d.push({x:b[0],z:b[1],r:f.ext})}const v=[[0,0],[.13,.22],[.2,.3],[.28,.4],[.36,.62],[.5,.86]],x=6,u=new Map,m=(f,b)=>Math.floor(f/x)*100003+Math.floor(b/x);for(const f of t){if(f.kind!=="person")continue;const[b,T]=v[f.tier]??v[5];let H=null;for(let _=0;_<60;_++){const ce=Oo(f.id,_*3)*Math.PI*2,Ee=Math.sqrt(b*b+(T*T-b*b)*Oo(f.id,_*3+1)),E=Math.cos(ce)*Ee,w=Math.sin(ce)*Ee;if(Math.pow(an(E,w),1.6)*3.2<Oo(f.id,_*3+2)&&_<50)continue;const y=E*i,M=w*i;if(!h(y,M,f.ext,3))continue;let V=!0;for(let L=-1;L<=1&&V;L++)for(let R=-1;R<=1&&V;R++)for(const ie of u.get(m(y+L*x,M+R*x))??[])if(Math.hypot(t[ie].dr-y,t[ie].phase-M)<f.ext+t[ie].ext+1.2){V=!1;break}if(V){H=[y,M];break}}H??=[Math.cos(f.seed*6.283)*T*i,Math.sin(f.seed*6.283)*T*i];const O=m(H[0],H[1]);u.has(O)||u.set(O,[]),u.get(O).push(f.i),f.dr=H[0],f.phase=H[1]}for(const f of t)if(f.kind==="person"){const b=f.dr,T=f.phase;l(f,b,(Oo(f.id,7)-.5)*(10+30*Math.exp(-Math.hypot(b,T)/(i*.25))),T)}const p=26e3,k=new Float32Array(p*4);let Y=12345;const U=()=>(Y=Math.imul(Y,1664525)+1013904223>>>0)/4294967296;for(let f=0;f<p;){const b=U()*2-1,T=U()*2-1,H=an(b,T);if(Math.pow(H,1.5)*1.6<U())continue;const O=Math.hypot(b,T),_=(.012+.06*Math.exp(-O/.14))*i;k.set([b*i+(U()-.5)*i*.011,(U()+U()+U()-1.5)*_,T*i+(U()-.5)*i*.011,U()],f*4),f++}const I=Float32Array.from(t,f=>f.radius),D=s.map(f=>({a:0,b:f.i,region:!1})),S=new Map,B=new Map,F=new Set;for(const f of o){const b=e.byId.get(f.node);if(b===void 0)continue;const T=f.apart?f.apart.map(M=>M*i*1.7):void 0,H=t.filter(M=>M.kind!=="person"&&M.path.some(V=>V.id===f.node)),O=new Map;for(const M of H){const V=e.byId.get(M.path[M.path.length-2]?.id??"");M.i!==b&&V!==void 0&&(O.has(V)||O.set(V,[]),O.get(V).push(M),f.apart&&V===b||D.push({a:V,b:M.i,region:!0}))}const _=f.stars.map(([M,V,L])=>({d:Tr(M,V,f.span),br:L,used:!1,off:Math.hypot(M-f.window[0],(V-f.window[1])*.5)})),ce=(M,V)=>Math.acos(Math.max(-1,Math.min(1,M[0]*V[0]+M[1]*V[1]+M[2]*V[2])))*57.2958,Ee=Math.max(T?0:t[b].ext*.85,f.reach??0);!T&&a[t[b].orbit].parent>=0&&(a[t[b].orbit]={...a[t[b].orbit],omega:0});const E=(M,V)=>{V.used=!0,S.set(M.i,{hub:b,at:T,dir:V.d,r:M.i===b||!f.depth?Ee:Ee*(f.depth[0]+(f.depth[1]-f.depth[0])*Oo(M.id,77))}),I[M.i]=M.i===b?.3:O.has(M.i)?.2:.13},w=_.filter(M=>M.off<.035).sort((M,V)=>V.br-M.br)[0]??_[0];if(!w)continue;T?(w.used=!0,B.set(f.node,{centre:T,look:w.d,r:Ee,width:i*.5}),F.add(b)):E(t[b],w);const y=[b];for(let M=0;M<y.length;M++){const V=y[M],L=V===b&&F.has(b)?w.d:S.get(V).dir;let R=(O.get(V)??[]).sort((q,he)=>+!!he.node.isBot-+!!q.node.isBot||he.desc-q.desc||q.seed-he.seed);if(!R.length)continue;const ie=[R[0]],me=R.slice(1),ve=new Map(R.map(q=>[q.i,zr(q.node.title)]));for(;me.length;){const q=ve.get(ie[ie.length-1].i);me.sort((he,ee)=>Y0(ve.get(ee.i),q)-Y0(ve.get(he.i),q)),ie.push(me.shift())}const oe=[];for(const q of ie){const he=O.has(q.i)?11:V===b?7:3.5,ee=_.filter(Qe=>!Qe.used&&!oe.includes(Qe)&&ce(Qe.d,L)>he&&[...S.values()].every(Ye=>ce(Ye.dir,Qe.d)>3.2)&&oe.every(Ye=>ce(Ye.d,Qe.d)>3.2));if(!ee.length)break;const ye=Math.min(...ee.map(Qe=>ce(Qe.d,L)));oe.push(ee.filter(Qe=>ce(Qe.d,L)<ye+3).sort((Qe,Ye)=>Ye.br-Qe.br)[0])}const we=q=>Math.atan2(q.d[1]-L[1],Math.atan2(q.d[2],q.d[0])-Math.atan2(L[2],L[0]));oe.sort((q,he)=>we(q)-we(he)),ie.slice(0,oe.length).forEach((q,he)=>{E(q,oe[he]),y.push(q.i)});for(const q of ie.slice(oe.length)){const he=_.find(ee=>!ee.used);he&&(E(q,he),y.push(q.i))}}}for(let f=0;f<a.length;f++)(S.has(a[f].parent)||F.has(a[f].parent))&&(a[f]={...a[f],draw:!1});const P=(f,b)=>{for(const[T,H]of S){if(T===H.hub)continue;const O=H.hub*3,_=t[T].seed*40,ce=H.at??[b[O],b[O+1],b[O+2]];b[T*3]=ce[0]+H.dir[0]*H.r+Math.sin(f*.21+_)*.12,b[T*3+1]=ce[1]+H.dir[1]*H.r+Math.sin(f*.17+_*1.7)*.15,b[T*3+2]=ce[2]+H.dir[2]*H.r+Math.cos(f*.19+_)*.12}for(const[T,H]of S)T===H.hub&&(b[T*3]+=H.dir[0]*H.r,b[T*3+1]+=H.dir[1]*H.r,b[T*3+2]+=H.dir[2]*H.r)};return{size:I,radius:i*.9,home:i*2.3,orbits:a,hazes:!0,links:D,disc:{image:Rr,half:i,centre:[pn[0],pn[1]],stars:k,spin:L0},step(f,b,T,H){fn(n,b+1,H),P(b+1,H),fn(n,b,T),P(b,T);for(let O=0;O<H.length;O++)H[O]-=T[O]},place:f=>B.get(f)??null,view:f=>{const b=S.get(f);return b?{yaw:Math.atan2(-b.dir[0],-b.dir[2]),pitch:Math.asin(-b.dir[1]),dist:f===b.hub?b.r:b.r*.42}:null},frame:(f,b)=>{const T=t[f],H=S.get(f);return H?f===H.hub?H.r*2.2:H.r*.3:f===0&&b?i*.9:b?T.ext*1.15:T.children.length?T.ext:T.radius*5.5},region:f=>f.startsWith("tier")?{follow:0,radius:(v[Number(f.slice(4))]??v[5])[1]*i}:f==="work"||f==="life"?{follow:0,radius:i*.6}:{follow:0,radius:i*.9}}}const Nr=`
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
`,Lr=[.66687,.69178],Yr=[[.59241,.72656,.459],[.60693,.71623,.455],[.6897,.63911,.439],[.71045,.75958,.431],[.70227,.63911,.424],[.70251,.77772,.412],[.66162,.77067,.408],[.62,.63936,.404],[.70813,.60761,.404],[.59399,.65625,.404],[.68774,.66406,.396],[.69031,.7374,.388],[.70605,.7006,.384],[.59888,.59073,.384],[.7467,.74546,.369],[.69202,.77823,.369],[.72742,.69103,.369],[.70972,.62349,.369],[.71082,.58896,.365],[.6012,.67591,.361],[.71497,.78528,.353],[.70264,.59602,.353],[.70264,.61442,.349],[.71802,.63407,.345],[.69885,.6066,.341],[.68591,.60081,.341],[.68506,.70615,.341],[.69556,.74471,.337],[.67908,.72656,.333],[.69312,.61139,.333],[.59619,.73639,.329],[.6604,.65121,.329],[.6748,.61215,.325],[.74207,.73488,.318],[.61304,.60988,.318],[.69995,.70943,.31],[.65259,.61265,.306],[.62061,.60408,.306],[.69458,.62626,.294],[.67273,.78881,.294],[.65051,.75328,.294],[.62512,.61568,.29],[.59717,.71547,.286],[.7334,.67692,.278],[.68848,.79158,.278],[.67639,.59728,.278],[.64612,.63886,.278],[.70129,.62878,.275],[.66956,.64113,.275],[.70532,.76764,.259],[.59229,.70111,.259],[.67651,.62651,.255],[.67981,.65701,.251],[.66711,.62324,.251],[.6532,.67868,.251],[.60486,.59955,.251],[.7124,.72681,.247],[.61011,.77419,.239],[.67822,.78805,.239],[.71704,.76436,.231],[.71118,.77848,.224],[.63562,.59123,.224],[.73315,.7689,.224],[.72729,.77873,.22],[.62524,.63407,.22],[.68201,.6938,.22],[.58789,.64541,.212],[.74451,.78175,.212],[.64197,.70867,.212],[.71912,.70136,.208],[.61536,.64945,.208],[.73804,.7815,.204],[.64343,.61064,.2],[.63916,.64995,.188],[.72278,.76815,.184],[.71851,.79284,.184],[.69202,.6003,.184],[.61487,.73765,.169],[.70374,.7437,.169],[.71484,.70943,.161]],Pr={node:"strategien",credit:c("Carina-Nebel: NASA, ESA, N. Smith (UC Berkeley), Hubble Heritage Team (STScI/AURA); CTIO: N. Smith, NOAO/AURA/NSF","Carina Nebula: NASA, ESA, N. Smith (UC Berkeley), Hubble Heritage Team (STScI/AURA); CTIO: N. Smith, NOAO/AURA/NSF"),images:[{width:2048,url:"/universe/carina-2048.webp"},{width:4096,url:"/universe/carina-4096.webp"},{width:8192,url:"/universe/carina-8192.webp"}],stars:Yr,window:Lr},Ht=128,Co=[8,4],Ja=Co[0]*Co[1];function Hr(e){const o=new Uint8Array(512);let t=e>>>0;for(let a=0;a<256;a++)o[a]=a;for(let a=255;a>0;a--){t=Math.imul(t,1664525)+1013904223>>>0;const n=t%(a+1);[o[a],o[n]]=[o[n],o[a]]}for(let a=0;a<256;a++)o[a+256]=o[a];return o}const Vn=Hr(7),Gn=e=>e*e*(3-2*e);function Nn(e,o,t){const a=Math.floor(e),n=Math.floor(o),s=Math.floor(t),r=Gn(e-a),i=Gn(o-n),l=Gn(t-s),d=(v,x,u)=>Vn[Vn[Vn[a+v&255]+n+x&255]+s+u&255]/255,h=(v,x,u)=>v+(x-v)*u;return h(h(h(d(0,0,0),d(1,0,0),r),h(d(0,1,0),d(1,1,0),r),i),h(h(d(0,0,1),d(1,0,1),r),h(d(0,1,1),d(1,1,1),r),i),l)}const Ln=(e,o,t)=>Nn(e,o,t)*.55+Nn(e*2.1,o*2.1,t*2.1)*.3+Nn(e*4.3,o*4.3,t*4.3)*.15;function P0(e,o,t){const a=new Float32Array(e.length);for(let n=0;n<2;n++){for(let s=0;s<o;s++)for(let r=0;r<o;r++){let i=0,l=0;for(let d=-t;d<=t;d++){const h=r+d;h>=0&&h<o&&(i+=e[s*o+h],l++)}a[s*o+r]=i/l}for(let s=0;s<o;s++)for(let r=0;r<o;r++){let i=0,l=0;for(let d=-t;d<=t;d++){const h=s+d;h>=0&&h<o&&(i+=a[h*o+r],l++)}e[s*o+r]=i/l}}}async function Jr(e,o=[.5,1.7]){const t=Ht*2,a=document.createElement("canvas");a.width=a.height=t;const n=a.getContext("2d",{willReadFrequently:!0});n.drawImage(e,0,0,t,t);const s=n.getImageData(0,0,t,t).data,i=[0,1,2].map(S=>{const B=new Float32Array(t*t);for(let F=0;F<t*t;F++)B[F]=s[F*4+S]/255;return B}).map(S=>{const B=new Float32Array(S.length),F=[];for(let P=0;P<t;P++)for(let f=0;f<t;f++){F.length=0;for(let b=-1;b<=1;b++)for(let T=-1;T<=1;T++)F.push(S[Math.min(t-1,Math.max(0,P+b))*t+Math.min(t-1,Math.max(0,f+T))]);F.sort((b,T)=>b-T),B[P*t+f]=F[4]}return B}),l=S=>i[0][S]*.3+i[1][S]*.55+i[2][S]*.15,d=Float32Array.from({length:t*t},(S,B)=>l(B)),h=new Float32Array(t*t),v=14;for(let S=0;S<t;S++)for(let B=0;B<t;B++){let F=0;for(let P=-v;P<=v;P+=2)for(let f=-v;f<=v;f+=2){const b=S+P,T=B+f;b>=0&&T>=0&&b<t&&T<t&&f*f+P*P<=v*v&&(F=Math.max(F,d[b*t+T]))}h[S*t+B]=F}P0(h,t,6);const x=i.map(S=>{const B=Float32Array.from(S);return P0(B,t,8),B}),u=(S,B,F)=>S[Math.min(t-1,Math.floor(F*t))*t+Math.min(t-1,Math.floor(B*t))],m=document.createElement("canvas");m.width=Ht*Co[0],m.height=Ht*(Co[1]*2+1);const p=m.getContext("2d").createImageData(m.width,m.height),k=.06,Y=140,U=7;for(let S=0;S<Ht;S++)for(let B=0;B<Ht;B++){const F=(B+.5)/Ht,P=(S+.5)/Ht,f=Math.max(1e-4,u(h,F,P)),b=u(d,F,P),T=Math.min(1,Math.max(.015,b/f)),H=-Math.log(T),O=x.map(R=>u(R,F,P)),_=Math.max(1e-4,O[0]*.3+O[1]*.55+O[2]*.15),ce=O.map(R=>R/_*f),Ee=.8+.06*(Ln(F*3,P*3,1.7)-.5)*2,E=Math.min(1,H/4),w=.34+.08*(Ln(F*2.2+5,P*2.2,3.1)-.5)*2,y=Math.min(.08+.14*Math.sqrt(E),Ee-3*k-w);let M=1;const V=[0,0,0];for(let R=0;R<Ja;R++){const ie=(R+.5)/Ja,me=Math.exp(-.5*((ie-Ee)/k)**2)/(k*Math.sqrt(2*Math.PI)),ve=.35+1.3*Ln(F*9,P*9,ie*6),oe=Math.max(0,1-Math.abs(ie-w)/y),we=H*(oe*oe*(3-2*oe))/(y*1)*ve,q=((Math.floor(R/Co[0])*Ht+S)*m.width+R%Co[0]*Ht+B)*4,he=q+Ht*Co[1]*m.width*4,ee=Qe=>Math.min(255,Math.round(255*Math.min(1,Qe*me/U)));p.data[q]=ee(ce[0]),p.data[q+1]=ee(ce[1]),p.data[q+2]=ee(ce[2]),p.data[q+3]=255;const ye=Math.min(255,Math.round(255*Math.sqrt(Math.min(1,we/Y))));p.data[he]=p.data[he+1]=p.data[he+2]=ye,p.data[he+3]=255;for(let Qe=0;Qe<3;Qe++)V[Qe]+=M*(p.data[q+Qe]/255)*U/Ja;M*=Math.exp(-((ye/255)**2)*Y/Ja)}const L=((Ht*Co[1]*2+S)*m.width+B)*4;for(let R=0;R<3;R++)p.data[L+R]=Math.min(255,Math.round(255*V[R]));p.data[L+3]=255}m.getContext("2d").putImageData(p,0,0);const I=await new Promise((S,B)=>m.toBlob(F=>F?S(F):B(new Error("toBlob")),"image/png")),D=new Image;return D.src=URL.createObjectURL(I),await D.decode(),{image:D,tiles:Co,res:Ht,dust:Y,glow:U,shell:o}}const Wr={node:"kunst",credit:c("Pferdekopfnebel: ESO","Horsehead Nebula: ESO"),images:[{width:2048,url:"/universe/horsehead-2048.webp"},{width:4096,url:"/universe/horsehead-4096.webp"}],volume:e=>Jr(e),depth:[.75,1.45],span:[.2699,.5721],window:[.35,.525],stars:[[.79434,.0725,1],[.26131,.4082,.997],[.22412,.58984,1],[.68141,.50098,.996],[.80302,.40039,.994],[.86632,.08,.968],[.38894,.35156,.454],[.81407,.8418,.992],[.84121,.8291,.992],[.45427,.31836,.313],[.96784,.48047,1],[.5196,.64844,.343],[.65025,.66211,.485],[.58492,.91211,.855],[.49648,.32129,.799],[.42312,.41504,.882],[.34673,.46094,.806],[.47839,.19336,.688],[.41809,.64258,1],[.44473,.465,.659],[.68442,.05566,.999],[.83417,.82943,.999],[.72663,.71875,.505],[.21809,.40527,.96],[.42111,.62109,.905],[.70251,.67676,.778],[.64422,.61426,.381],[.20503,.57227,.996],[.88744,.37207,.998],[.74472,.51953,.756],[.61139,.3571,.989],[.95477,.06152,.97],[.54975,.96615,.992],[.4124,.18717,.999],[.36784,.66309,.786],[.03417,.69727,.876],[.96784,.68066,.997],[.18258,.74316,.995],[.80838,.9834,.995],[.03719,.66699,.907],[.74171,.50977,.841],[.78693,.01562,.999],[.94975,.07031,.882],[.52362,.91992,.95],[.79095,.15332,1],[.56281,.98047,.969],[.04824,.78678,.994],[.92764,.79688,.988],[.26164,.08268,1],[.7464,.62695,.947],[.97152,.17839,.998],[.77655,.78646,.892],[.51658,.22331,.651],[.75176,.15039,.987],[.77956,.9222,.866],[.78526,.875,.859],[.27739,.44043,.721],[.9206,.9082,.514],[.96415,.05078,.997],[.97722,.06348,.991],[.66533,.00846,.999],[.45293,.22721,.575],[.1665,.7347,.917],[.81575,.72656,.86],[.29079,.4681,.968],[.73032,.67773,.739],[.93601,.45801,.996],[.87839,.85547,.496],[.96281,.94141,.429],[.38191,.21029,.988],[.41039,.66732,.737],[.20905,.54232,.995],[.73132,.53092,.748],[.69447,.03516,.93],[.53635,.0651,.998],[.05528,.62891,.893],[.85729,.17578,.902],[.82111,.21777,.99],[.92261,.90234,.718],[.98057,.39909,.993],[.98157,.36589,.981],[.60603,.03581,.993],[.57822,.88086,.447],[.89581,.38216,.995],[.13501,.0127,.991],[.0593,.65951,.909],[.22379,.93392,.503],[.22412,.01855,.98],[.94271,.00944,.953],[.12395,.08594,.992],[.86935,.06315,.973],[.8861,.01888,.906],[.95812,.84635,.548],[.82345,.03288,.955],[.82546,.16699,.975],[.45025,.69303,.469],[.11055,.70182,.754],[.43451,.6748,.518],[.09179,.00814,.958],[.8201,.78809,.672],[.41273,.34212,.412],[.5742,.67676,.397],[.82479,.81478,.69],[.95678,.97135,.494],[.50017,.86328,.294],[.67102,.83659,.394],[.1397,.97396,.46],[.5665,.4541,.347],[.42881,.83789,.302],[.61876,.63053,.388],[.87504,.90592,.482],[.62077,.41699,.311],[.93869,.91178,.458],[.73233,.56966,.652],[.43551,.72461,.433],[.71089,.44076,.496],[.53836,.7347,.287],[.53166,.65332,.335],[.21742,.82227,.524],[.90084,.94759,.442],[.39765,.67188,.62],[.51022,.72298,.274],[.47069,.28711,.355],[.72027,.93327,.45],[.71558,.93066,.43],[.59095,.8125,.263],[.19564,.8265,.508],[.71893,.71224,.534],[.44858,.61947,.465],[.68107,.8265,.332],[.62278,.80013,.307],[.45092,.72135,.377],[.65561,.81673,.333],[.66533,.51855,.511],[.31625,.35905,.388],[.66131,.83236,.319]]},Or={node:"startups",credit:c("Säulen der Schöpfung: NASA, ESA/Hubble and the Hubble Heritage Team","Pillars of Creation: NASA, ESA/Hubble and the Hubble Heritage Team"),images:[{width:2048,url:"/universe/pillars-2048.webp"},{width:4096,url:"/universe/pillars-4096.webp"}],span:[.2663,.5721],window:[.45,.65],stars:[[.10417,.265,.996],[.93686,.87305,.989],[.61979,.75,.565],[.52138,.94238,.995],[.15885,.2875,.768],[.43381,.72656,.865],[.1875,.9175,.742],[.65885,.12,.756],[.61711,.8584,.787],[.63951,.05078,.491],[.0723,.16309,.958],[.40835,.31445,.99],[.69654,.07812,.967],[.23727,.04297,.971],[.26375,.09375,.975],[.11813,.34961,.951],[.19145,.27344,.963],[.87882,.74023,.986],[.28106,.87012,.958],[.29633,.96875,.939],[.78646,.63,.606],[.53157,.04199,.473],[.4349,.27,.688],[.30729,.7325,.603],[.52342,.58984,.413],[.56771,.525,.516],[.20052,.63,.568],[.96334,.82715,.905],[.48676,.77637,.519],[.30729,.5675,.485],[.33096,.20312,.552],[.5611,.59863,.83],[.34375,.76,.607],[.96979,.68066,.999],[.14664,.60645,.841],[.18432,.60352,.855],[.0611,.42969,.856],[.3391,.96777,.906],[.13849,.53516,.838],[.14766,.66211,.804],[.73177,.4,.694],[.91955,.71094,.875],[.25866,.24316,.921],[.98846,.90658,.994],[.56517,.50781,.513],[.611,.12402,.834],[.35031,.6084,.674],[.89308,.96777,.734],[.53385,.1375,.528],[.44603,.28418,.894],[.22396,.7625,.46],[.53225,.45866,.993],[.17821,.26302,.991],[.52138,.7168,.426],[.14562,.03646,.993],[.4131,.08626,.995],[.08079,.14779,.982],[.5628,.73307,.987],[.98506,.96387,.987],[.23999,.08659,.984],[.22471,.5791,.985],[.35608,.04004,.991],[.77359,.79362,.989],[.66497,.54948,.651],[.02172,.08464,.974],[.52172,.63444,.346],[.96232,.13379,.562],[.85336,.1084,.587],[.37475,.5752,.605],[.49389,.61914,.568],[.93381,.12012,.569],[.35336,.87109,.484],[.88018,.05566,.941],[.86015,.01497,.931],[.3537,.56543,.954],[.04107,.23991,.951],[.54379,.87793,.678],[.64325,.31706,.99],[.75967,.25,.667],[.2556,.06641,.658],[.95316,.92448,.976],[.62322,.67969,.699],[.74745,.0319,.894],[.05499,.69922,.646],[.65682,.74121,.669],[.65411,.05404,.946],[.18024,.58691,.965],[.53462,.07812,.65],[.82485,.45508,.664],[.06721,.54036,.946],[.36796,.10905,.703],[.5594,.35905,.964],[.52478,.91081,.976],[.55804,.86068,.96],[.55126,.1084,.969],[.7573,.04297,.397],[.89002,.93555,.958],[.47794,.03939,.984],[.68873,.47233,.985],[.10794,.62598,.554],[.42532,.9069,.95],[.2186,.44303,.985],[.85031,.61914,.977],[.89375,.58919,.965],[.73625,.02441,.471],[.54888,.95312,.742],[.41853,.64941,.505],[.24134,.49772,.954],[.16701,.80566,.582],[.04073,.05078,.395],[.10285,.89746,.603],[.43143,.111,.988],[.86864,.1543,.462],[.63136,.16406,.649],[.02546,.33887,.448],[.60625,.79395,.578],[.889,.26758,.5],[.10794,.90918,.578],[.40631,.65625,.475],[.111,.30371,.483],[.03768,.19434,.428],[.19756,.17969,.521],[.72675,.08626,.921],[.94196,.77246,.496],[.78106,.44238,.617],[.71012,.04199,.846],[.14766,.50293,.916],[.85234,.09473,.395],[.97828,.52116,.933],[.92566,.95898,.482],[.67176,.01042,.854],[.14766,.71777,.497],[.19654,.43945,.564],[.82179,.32227,.553],[.34827,.67773,.479],[.39715,.8776,.879],[.58248,.70898,.496],[.259,.70833,.853],[.0998,.5153,.885],[.45927,.71745,.844],[.20774,.1543,.493],[.66191,.28223,.631],[.40699,.55241,.881],[.10081,.41895,.517],[.90122,.94238,.516],[.31806,.27832,.941],[.73014,.12793,.472],[.2427,.66211,.827],[.15071,.22852,.828],[.58181,.38737,.888],[.78479,.67741,.933],[.93992,.58789,.616],[.76918,.39421,.94],[.67176,.02832,.781],[.84521,.83952,.87],[.56178,.01921,.812],[.43381,.47559,.603],[.16225,.42155,.864],[.47726,.01367,.89],[.65275,.09766,.531],[.69756,.09863,.483],[.42702,.05599,.918],[.06415,.10352,.336],[.77699,.0293,.354],[.22437,.47461,.921],[.71283,.88021,.906],[.45146,.97884,.913],[.54277,.16211,.868],[.72098,.90495,.885],[.49796,.03158,.822],[.87882,.72559,.839],[.11914,.72852,.472],[.43449,.90397,.837],[.16293,.92708,.826],[.23693,.92936,.839],[.86965,.1416,.381],[.5017,.80436,.864],[.88086,.08984,.352],[.26714,.17741,.849],[.16395,.11816,.4],[.66599,.23014,.825],[.65784,.1377,.866],[.72335,.2972,.862],[.61202,.82454,.805],[.6799,.64388,.854],[.51426,.53418,.385],[.39952,.4056,.964],[.73625,.56999,.842],[.26477,.18424,.804],[.22912,.55632,.774],[.43041,.2474,.915],[.41378,.9873,.852],[.48337,.42904,.889],[.58554,.3304,.522],[.48201,.43522,.8],[.01018,.04329,.721],[.58758,.84342,.665],[.23456,.76497,.481],[.66802,.03027,.797],[.89138,.09928,.746],[.05193,.07943,.7],[.31602,.56185,.745],[.49457,.44987,.696],[.01663,.19694,.705],[.93415,.34831,.748],[.0241,.08952,.668],[.68907,.03451,.741],[.26239,.5472,.815],[.21249,.03581,.744],[.97284,.04329,.664],[.56517,.37663,.807],[.91785,.40397,.73],[.78004,.1875,.732],[.11745,.60742,.745],[.19145,.56413,.775],[.60726,.05599,.752],[.55227,.02376,.742],[.26477,.6849,.716],[.84657,.10579,.663],[.9647,.21159,.639],[.39749,.5446,.755],[.01358,.21094,.643],[.85642,.98665,.755],[.11914,.67741,.732],[.08147,.97135,.809],[.58893,.85645,.821],[.93686,.81706,.696],[.32926,.02865,.775],[.53971,.91178,.793],[.03836,.44368,.742],[.11643,.32845,.711],[.74134,.21777,.736],[.10183,.13151,.643],[.51324,.111,.793],[.04243,.30794,.655],[.14392,.16081,.702],[.31874,.37598,.755],[.26375,.6735,.687],[.8554,.21875,.642],[.2909,.91829,.573],[.33333,.67904,.707],[.10896,.41504,.747],[.17719,.84245,.76],[.11677,.42188,.741],[.05329,.31022,.64],[.63951,.11947,.831],[.02308,.35417,.651],[.21724,.01855,.658],[.60896,.08398,.726],[.10523,.35384,.693],[.79124,.81315,.784],[.17346,.88607,.752],[.19484,.22201,.703],[.04107,.78906,.744],[.88697,.66764,.839],[.12288,.33952,.695],[.50238,.05697,.755],[.52206,.05176,.723],[.50102,.06348,.762],[.62356,.21549,.805]]},Kr={node:"apps",credit:c("Krebsnebel: NASA, ESA and Allison Loll/Jeff Hester (Arizona State University). Acknowledgement: Davide De Martin (ESA/Hubble)","Crab Nebula: NASA, ESA and Allison Loll/Jeff Hester (Arizona State University). Acknowledgement: Davide De Martin (ESA/Hubble)"),images:[{width:2048,url:"/universe/crab-2048.webp"},{width:3864,url:"/universe/crab-3864.webp"}],span:[.2778,.5721],window:[.775,.8],stars:[[.86,.89,.764],[.6875,.8725,.723],[.9125,.71,.707],[.53,.0975,.765],[.4325,.1125,.395],[.815,.2575,.754],[.50879,.1123,.988],[.88184,.26562,.984],[.04297,.08691,.984],[.05664,.91406,.964],[.08984,.54004,.585],[.12109,.92188,.935],[.33398,.11426,.937],[.87988,.78711,.939],[.0918,.43848,.939],[.325,.8575,.588],[.18359,.83105,.56],[.16309,.88477,.999],[.27637,.06152,1],[.08073,.15007,.999],[.70508,.98698,1],[.02995,.62728,.999],[.24512,.44531,.83],[.74,.93,.332],[.65723,.84277,.998],[.74121,.74023,.632],[.0925,.1775,.316],[.59766,.03516,.863],[.51953,.96777,.86],[.8725,.8275,.298],[.0127,.92188,.999],[.21875,.96973,.775],[.2002,.88867,.779],[.33887,.06152,.745],[.05469,.89062,.746],[.1123,.23828,.739],[.69922,.6875,.821],[.07031,.46387,.764],[.43359,.92383,.728],[.31836,.63965,.938],[.16699,.22852,.703],[.96094,.96387,.723],[.55371,.03223,.673],[.10547,.68945,.655],[.85156,.9248,.674],[.47168,.91797,.691],[.55664,.09961,.735],[.96484,.41406,.643],[.08301,.75488,.842],[.95801,.38477,.644],[.11914,.83301,.664],[.7825,.9175,.207],[.39258,.11621,.396],[.73047,.27539,.971],[.31803,.91471,.535],[.64128,.80078,.701],[.3584,.78613,.855],[.78385,.55729,.893],[.865,.0775,.176],[.24577,.0459,.988],[.2347,.9834,.987],[.03255,.89746,.976],[.97331,.7321,.988],[.91406,.19434,.316],[.2207,.40723,.78],[.32715,.5599,.909],[.93848,.26758,.991],[.04688,.67188,.302],[.27767,.86686,.985],[.7725,.89,.144],[.74512,.2168,.922],[.38802,.13867,.391],[.3737,.91178,.538],[.2181,.69792,.998],[.73893,.78613,.981],[.90658,.31641,.538],[.2975,.1175,.121],[.87402,.12988,.476],[.0825,.1225,.119],[.75977,.76725,.989],[.6125,.075,.129],[.67773,.08398,.388],[.1575,.065,.112],[.81055,.3457,.894],[.34928,.0472,.975],[.03939,.47526,.974],[.22266,.36426,.576],[.05013,.22461,.929],[.0791,.82422,.969],[.92448,.11947,.899],[.7373,.07129,.991],[.99154,.66048,.901],[.90007,.67806,.952],[.22363,.8125,.711],[.49349,.14323,.552],[.86849,.90658,.859],[.59798,.95378,.842],[.98079,.77734,.851],[.43164,.1377,.981],[.4834,.66406,.961],[.25879,.2627,.975],[.49284,.07878,.492],[.69987,.88346,.827],[.90853,.41276,.962],[.89941,.12402,.143],[.03125,.71973,.333],[.01562,.61198,.744],[.20898,.80469,.647],[.87826,.23633,.715],[.12891,.46354,.984],[.65137,.19629,.755],[.16113,.23242,.445],[.89844,.5957,.314],[.25521,.56315,.986],[.28776,.27474,.668],[.08887,.36035,.428],[.1709,.96387,.411],[.37109,.8252,.777],[.88932,.22038,.634],[.30697,.30827,.98],[.8929,.41276,.667],[.62305,.87891,.41],[.84115,.79264,.865],[.69401,.73372,.993],[.88607,.66797,.898],[.80339,.2985,.854],[.91341,.60449,.428],[.09538,.84798,.811],[.5013,.22493,.835],[.06641,.49935,.44],[.05924,.56608,.515],[.40983,.88672,.642],[.13965,.05469,.349],[.90951,.28223,.515],[.78288,.6377,.731],[.49805,.0918,.3],[.39128,.95703,.763],[.34147,.38053,.889],[.07129,.22754,.34],[.37012,.9847,.332],[.15788,.95052,.722],[.89355,.14518,.764],[.93555,.88672,.341],[.55013,.07292,.726],[.97363,.3916,.341],[.03516,.74837,.563],[.15853,.75033,.924],[.50163,.13542,.957],[.16309,.03906,.14],[.72363,.11035,.345],[.85026,.60384,.632],[.64616,.80143,.954],[.90853,.29199,.551],[.39876,.6123,.981],[.1429,.19141,.645],[.67904,.13184,.883],[.14779,.64355,.793],[.03353,.61719,.665],[.06934,.85059,.152],[.9502,.94629,.637],[.15983,.83171,.565],[.05241,.30827,.614],[.28613,.20703,.328],[.31706,.42839,.986],[.40137,.65723,.812],[.8291,.87663,.621],[.10254,.67285,.57],[.19141,.20117,.13],[.05078,.38379,.275],[.98763,.23177,.585],[.86979,.07617,.598],[.5293,.21322,.976],[.35254,.05273,.27],[.74251,.85384,.6],[.65365,.10319,.383],[.37565,.83464,.793],[.1224,.5293,.956],[.21191,.88574,.179],[.07617,.41602,.263],[.51172,.20801,.646],[.7946,.87565,.552],[.93424,.2002,.56],[.31445,.93262,.277],[.78971,.94792,.537],[.63802,.17904,.963],[.56152,.38281,.969],[.05957,.75326,.544],[.63021,.03223,.509],[.93978,.03288,.504],[.25098,.5957,.691],[.09473,.78939,.492],[.93262,.52637,.288],[.2972,.7181,.899],[.45117,.15625,.44],[.91602,.03971,.488],[.77734,.18034,.964],[.5931,.13086,.53],[.40625,.94987,.502],[.83236,.16374,.587],[.88737,.1569,.414],[.8291,.8584,.242],[.76465,.95898,.233],[.34798,.57715,.96],[.44727,.96908,.482],[.84733,.47038,.722],[.9349,.76628,.484],[.30566,.8903,.474],[.23926,.40007,.781],[.23893,.87044,.467],[.89128,.55273,.487],[.5332,.20703,.563],[.22819,.55762,.757],[.59863,.34082,.998],[.22233,.49349,.987],[.69434,.65299,.734],[.80469,.4043,.793],[.81445,.09668,.286],[.01595,.98047,.414],[.03906,.70898,.289],[.93457,.6875,.216],[.27376,.5651,.663],[.53581,.70182,.969],[.50749,.97884,.412],[.06868,.36621,.409],[.93945,.65527,.212],[.64551,.11035,.323],[.77051,.89388,.394],[.54199,.19596,.73],[.02799,.35319,.384],[.25879,.60449,.653],[.08398,.88184,.179],[.2998,.16992,.188],[.68978,.65462,.831],[.92676,.71224,.685],[.47559,.94922,.184],[.46777,.49056,.995],[.16992,.46484,.607],[.86165,.60059,.836],[.28027,.05111,.359],[.26335,.98275,.364],[.2666,.56738,.548],[.86556,.7168,.772],[.57422,.11882,.771],[.04069,.93164,.345],[.6084,.8877,.183],[.65234,.8125,.851],[.04102,.80339,.661],[.29915,.26953,.569],[.80371,.96354,.352],[.01562,.79329,.363],[.71191,.16406,.514],[.13607,.79264,.751],[.66764,.55762,.959],[.03971,.73828,.697],[.73112,.32194,.965],[.66764,.93262,.334],[.69792,.12598,.458],[.20312,.03125,.319],[.75651,.87695,.335],[.40234,.30176,.825]]},Zr={node:"management",credit:c("Ringnebel: ESA/Webb, NASA, CSA, M. Barlow, N. Cox, R. Wesson","Ring Nebula: ESA/Webb, NASA, CSA, M. Barlow, N. Cox, R. Wesson"),images:[{width:2048,url:"/universe/ring-2048.webp"},{width:4096,url:"/universe/ring-4096.webp"}],span:[.2738,.5721],window:[.65,.775],stars:[[.88071,.195,.954],[.15482,.115,.835],[.76908,.97168,.957],[.18274,.7325,.764],[.23858,.4925,.943],[.84772,.09,.583],[.70051,.73,.576],[.34688,.28223,.919],[.96531,.92871,.777],[.07037,.04297,.805],[.54822,.8625,.457],[.65482,.7975,.472],[.34264,.4575,.825],[.11298,.13281,.874],[.18632,.65625,.52],[.08424,.3877,.837],[.48662,.55176,.936],[.91972,.33887,.874],[.86224,.76562,.774],[.84836,.61621,.762],[.78934,.9075,.391],[.50842,.75684,.842],[.76313,.53027,.928],[.8198,.8175,.37],[.84518,.8775,.354],[.0736,.89,.356],[.73604,.86,.349],[.84242,.62988,.62],[.92386,.105,.318],[.17867,.00977,.786],[.94914,.57845,.983],[.04361,.08301,.774],[.67005,.095,.34],[.86323,.57227,.618],[.06541,.96387,.666],[.36075,.85449,.727],[.5,.8875,.337],[.40355,.135,.375],[.48761,.94727,.717],[.91774,.61035,.722],[.11675,.91,.262],[.79187,.91309,.662],[.94549,.34766,.751],[.88702,.69629,.702],[.84264,.93,.325],[.1328,.55762,.73],[.25074,.03613,.595],[.56591,.85156,.711],[.47968,.27148,.902],[.24579,.14551,.642],[.55996,.83203,.715],[.77015,.35872,.984],[.91873,.53418,.471],[.26065,.18555,.659],[.37817,.8475,.27],[.50254,.7925,.403],[.20317,.74805,.6],[.59564,.17676,.668],[.9108,.42871,.7],[.95045,.81055,.616],[.89693,.33789,.711],[.76412,.64746,.524],[.3731,.4725,.734],[.19722,.37793,.816],[.7335,.805,.269],[.33756,.9275,.227],[.48985,.6175,.722],[.15059,.58691,.723],[.56091,.9175,.259],[.10208,.18652,.521],[.04658,.43652,.265],[.70305,.8825,.192],[.17259,.265,.242],[.89564,.36003,.71],[.93459,.06934,.429],[.41427,.09375,.471],[.18274,.8175,.202],[.11675,.6275,.22],[.2132,.2675,.305],[.80317,.97624,.867],[.68528,.9275,.168],[.63826,.43652,.852],[.51651,.13249,.863],[.45178,.1075,.25],[.9138,.94661,.962],[.08686,.9541,.961],[.2002,.71777,.403],[.07532,.49512,.34],[.82332,.11165,.95],[.49604,.55241,.955],[.30746,.97721,.974],[.13078,.19564,.967],[.464,.98893,.971],[.98283,.82161,.915],[.98646,.33203,.958],[.17867,.72168,.935],[.68065,.38607,.993],[.88243,.15072,.429],[.50297,.84082,.973],[.32805,.54883,.814],[.51536,.40234,.753],[.6115,.39453,.808],[.84974,.74056,.921],[.37384,.98047,.898],[.70367,.78906,.306],[.98316,.72721,.68],[.23984,.45801,.813],[.93824,.611,.879],[.43791,.2207,.824],[.07929,.8252,.27],[.11893,.52832,.351],[.76115,.13379,.314],[.1998,.62988,.736],[.04757,.35254,.201],[.3352,.96842,.803],[.86422,.15625,.248],[.02874,.25781,.52],[.93461,.99023,.709],[.48662,.84863,.252],[.47094,.17676,.708],[.67393,.07617,.53],[.30823,.91113,.496],[.46085,.38672,.738],[.04955,.03516,.478],[.85431,.91895,.224],[.87979,.47135,.685],[.83251,.86621,.431],[.06473,.76009,.954],[.83719,.03353,.889],[.71004,.01823,.88],[.10535,.97331,.889],[.93692,.47526,.413],[.09577,.03809,.877],[.75264,.94076,.9],[.4072,.11458,.674],[.14866,.24902,.254],[.98778,.88379,.857],[.65312,.74023,.616],[.69089,.17025,.905],[.95905,.42285,.877],[.04559,.79395,.395],[.09676,.60742,.867],[.47754,.45215,.972],[.86918,.68848,.296],[.51816,.47917,.983],[.23712,.63346,.859],[.12587,.68848,.414],[.98943,.56217,.841],[.73976,.06901,.808],[.90287,.28711,.581],[.59478,.94076,.612],[.89531,.82845,.838],[.68296,.67155,.973],[.47754,.82096,.641],[.60469,.83203,.867],[.29039,.88965,.368],[.1397,.59017,.633],[.83454,.72396,.866],[.66513,.77148,.936],[.3646,.57747,.97],[.95639,.68555,.428],[.90423,.24772,.89],[.6146,.90918,.538],[.23613,.43294,.759],[.1998,.37109,.716],[.53435,.53971,.973],[.24934,.70964,.869],[.61051,.63574,.9],[.7249,.53385,.864],[.72721,.58984,.982],[.94846,.0498,.377],[.35481,.2168,.426],[.30185,.30143,.954],[.90588,.54688,.384],[.75528,.61849,.968],[.98382,.37826,.783],[.21004,.59635,.857],[.74835,.66699,.888],[.76717,.42253,.957],[.27741,.33333,.797],[.84841,.8597,.324],[.63429,.82129,.41],[.11199,.74023,.373],[.09613,.6377,.346],[.87413,.32422,.6],[.20218,.91895,.285],[.74538,.63346,.726],[.63033,.94238,.336],[.92305,.51042,.566],[.14371,.8457,.289],[.61427,.2054,.462],[.93263,.20117,.241],[.82458,.64062,.297],[.55515,.72331,.928],[.58672,.1875,.332],[.58672,.58984,.735],[.70608,.39225,.816],[.9227,.15723,.328],[.65808,.11816,.346],[.24306,.34115,.729],[.19425,.70215,.359],[.69221,.33984,.871],[.98415,.10514,.58],[.72349,.77734,.269],[.51933,.95996,.353],[.09379,.50195,.422],[.37463,.44238,.832],[.91576,.68457,.34],[.19881,.65918,.471],[.95244,.54525,.282],[.26264,.0791,.28],[.18758,.4235,.943],[.83851,.34473,.95],[.33785,.88444,.378],[.46731,.59993,.854],[.80152,.92253,.41],[.21705,.02441,.258],[.17801,.57585,.715],[.88474,.56641,.431],[.73976,.53711,.783],[.70466,.83008,.311],[.83647,.09863,.271],[.29789,.19727,.427],[.70046,.74251,.5],[.60357,.92285,.304],[.74108,.33854,.824],[.09911,.79883,.27],[.35007,.41406,.789],[.46565,.56055,.927],[.77543,.43848,.954],[.74529,.42871,.752],[.19848,.68229,.279],[.46565,.21777,.843],[.90684,.59082,.313],[.22993,.30469,.412],[.01189,.72038,.77],[.09613,.04785,.219],[.98745,.09733,.746],[.59465,.20312,.442],[.66898,.16699,.292],[.35481,.48926,.75],[.85007,.7041,.808],[.21433,.60514,.933],[.86918,.53809,.437],[.74967,.07585,.711],[.9072,.80469,.764],[.90059,.30729,.504],[.87512,.69141,.301],[.4181,.24544,.783],[.31473,.14811,.812],[.01552,.40137,.674],[.50297,.1696,.602],[.01486,.31738,.657],[.4105,.39616,.812],[.05218,.62793,.685],[.07827,.22168,.692],[.58771,.49805,.755],[.71664,.50228,.747],[.79954,.46257,.764],[.5218,.92969,.719]]},qr={node:"live-produkt",credit:c("Orionnebel: NASA, ESA, M. Robberto (STScI/ESA) and the Hubble Space Telescope Orion Treasury Project Team","Orion Nebula: NASA, ESA, M. Robberto (STScI/ESA) and the Hubble Space Telescope Orion Treasury Project Team"),images:[{width:2048,url:"/universe/orion-2048.webp"},{width:4096,url:"/universe/orion-4096.webp"},{width:8192,url:"/universe/orion-8192.webp"}],span:[.2778,.5721],window:[.5,.65],stars:[[.6875,.8125,.919],[.13,.9275,.658],[.52832,.08008,.968],[.09375,.42285,.97],[.55371,.26758,.653],[.16113,.62402,.913],[.825,.585,.554],[.31934,.5127,.966],[.30371,.14258,.843],[.2825,.0825,.54],[.61426,.57812,.584],[.95996,.90137,.864],[.95215,.06543,.831],[.715,.2875,.586],[.4025,.0775,.449],[.91113,.96973,.708],[.94043,.89648,.714],[.535,.165,.474],[.29264,.14876,.983],[.6175,.6825,.601],[.21289,.18945,.423],[.36133,.50488,.981],[.32031,.77637,.851],[.22266,.13086,.773],[.64453,.77637,.834],[.8623,.33594,.437],[.74642,.00879,.998],[.64355,.50488,.508],[.74805,.48535,.883],[.555,.6725,.499],[.98568,.43522,.998],[.5791,.51367,.823],[.91634,.57812,.998],[.73828,.42773,.802],[.31,.71,.501],[.3325,.7675,.445],[.41309,.55957,.769],[.09831,.10254,.982],[.18359,.02246,.987],[.60677,.05664,.981],[.23242,.61133,.773],[.3623,.5918,.791],[.8252,.65039,.482],[.95768,.61393,.991],[.47233,.99089,.988],[.44792,.97982,.982],[.70703,.79492,.529],[.22168,.3457,.798],[.32487,.41667,.738],[.40527,.7168,.619],[.1862,.2373,.983],[.35645,.11296,.99],[.84798,.73568,.99],[.1901,.27018,.996],[.78646,.74414,.983],[.54688,.63965,.561],[.74707,.56152,.976],[.37077,.19141,.915],[.35742,.04199,.567],[.38281,.69792,.955],[.06706,.25911,.967],[.61361,.44564,.987],[.22201,.88704,.981],[.36947,.0319,.962],[.7959,.61816,.738],[.42773,.72656,.542],[.38574,.03385,.946],[.14258,.10482,.926],[.69368,.97591,.943],[.81673,.08822,.93],[.72624,.08203,.962],[.22526,.06901,.941],[.45866,.97754,.952],[.49316,.95117,.524],[.66309,.2959,.816],[.49284,.32259,.763],[.76693,.83366,.951],[.14876,.63151,.947],[.83691,.58822,.859],[.43066,.21191,.65],[.35156,.84863,.573],[.77246,.38835,.666],[.5166,.9043,.855],[.70312,.50684,.694],[.4834,.23633,.646],[.56055,.19824,.93],[.40039,.83105,.899],[.50521,.67122,.924],[.4668,.70312,.627],[.60938,.72493,.939],[.42676,.22559,.625],[.18555,.08203,.404],[.65918,.04395,.371],[.24674,.25456,.958],[.4873,.89941,.469],[.27539,.92773,.392],[.84538,.59798,.756],[.52669,.79102,.903],[.83496,.16016,.42],[.20312,.3584,.49],[.48177,.73568,.903],[.08496,.66309,.349],[.36751,.68294,.916],[.9847,.7526,.291],[.67676,.91699,.439],[.18652,.11523,.387],[.15625,.17676,.373],[.59896,.46712,.931],[.37598,.07031,.427],[.5166,.88184,.452],[.22266,.25488,.482],[.92383,.80469,.324],[.2334,.27669,.523],[.92773,.78906,.336],[.77441,.88086,.382],[.34668,.0127,.884],[.69141,.02734,.276],[.91504,.68164,.417],[.7959,.83301,.397],[.40723,.19824,.57],[.1696,.85319,.874],[.72168,.34212,.936],[.9707,.63151,.862],[.96777,.80078,.328],[.46615,.97721,.9],[.82715,.06445,.321],[.15885,.22135,.894],[.23958,.88477,.903],[.44727,.1709,.45],[.70312,.03158,.79],[.12402,.11393,.801],[.23698,.10449,.892],[.81348,.84863,.356],[.79915,.44401,.963],[.0778,.4554,.878],[.19629,.27637,.515],[.25781,.09505,.876],[.50684,.73145,.551],[.42285,.92546,.831],[.10938,.51953,.403],[.63965,.60156,.602],[.47754,.89355,.391],[.22005,.33529,.478],[.10124,.44401,.843],[.85319,.75423,.833],[.93262,.7373,.76],[.33984,.8418,.434],[.1123,.22298,.731],[.12565,.03613,.699],[.42904,.10905,.813],[.27214,.02148,.744],[.43522,.9873,.77],[.32715,.82617,.432],[.12012,.13639,.686],[.64844,.98503,.748],[.21029,.74772,.887],[.83691,.14648,.312],[.44238,.76465,.506],[.69336,.48926,.522],[.27799,.8112,.844],[.39551,.35449,.914],[.51204,.90755,.778],[.70996,.74805,.458],[.61328,.71191,.522],[.51367,.7627,.532],[.88021,.19401,.697],[.6888,.84277,.827],[.39258,.14453,.424],[.58105,.89355,.372],[.32064,.30273,.909],[.68066,.69727,.526],[.08008,.81836,.234],[.28743,.38672,.919],[.41862,.90039,.75],[.44922,.77832,.486],[.76172,.59375,.506],[.64062,.66309,.53],[.79883,.1582,.7],[.44596,.01953,.583],[.40039,.83691,.425],[.30762,.68262,.55],[.4235,.21257,.848],[.47363,.18457,.416],[.41406,.80078,.455],[.38607,.2998,.892],[.81836,.63542,.821],[.41211,.69336,.51],[.47461,.2334,.485],[.39551,.85254,.397],[.85579,.62272,.838],[.16634,.28906,.714],[.29264,.82617,.743],[.57324,.94238,.315],[.51758,.0459,.227],[.98079,.80241,.61],[.29004,.64551,.588],[.65039,.51204,.86],[.81348,.55859,.863],[.55078,.65267,.813],[.67285,.44824,.845],[.1849,.31315,.703],[.38965,.75391,.483],[.61361,.65299,.856],[.69922,.64941,.496],[.53613,.82064,.765],[.64518,.42253,.895],[.45996,.78125,.47],[.72363,.62565,.807],[.65723,.57227,.547],[.8151,.61979,.783],[.18066,.736,.692],[.55957,.77734,.476],[.57943,.43945,.91],[.23828,.09863,.31],[.42383,.16374,.694],[.56152,.64355,.491],[.71777,.6748,.505],[.6416,.47363,.801],[.20378,.61133,.87],[.53451,.60059,.798],[.32389,.28158,.855],[.84635,.55762,.875],[.66699,.63997,.769],[.56283,.19238,.687],[.43359,.73958,.746],[.39128,.72559,.754],[.7819,.66699,.745],[.35449,.68522,.767],[.73958,.5599,.787],[.38314,.29362,.775],[.31185,.27604,.861],[.60156,.69499,.747],[.27018,.56152,.873],[.60384,.78809,.68],[.90527,.45443,.704],[.22786,.58984,.836],[.24414,.57259,.828],[.8125,.59538,.713],[.69173,.45247,.715],[.65625,.65234,.728],[.65918,.45801,.713],[.20833,.49056,.713],[.65951,.34961,.828],[.54199,.95931,.502],[.33887,.64388,.773],[.62793,.39128,.786],[.26465,.61719,.806],[.36165,.52734,.904],[.42122,.0651,.343],[.31055,.63965,.768],[.20736,.18294,.548],[.4349,.26042,.647],[.40267,.56283,.883],[.32552,.27572,.768],[.89909,.0127,.635],[.43001,.61882,.723],[.35156,.62207,.745],[.63477,.02051,.66],[.23763,.59961,.772],[.65495,.26953,.714]]},b0=[],Ss=e=>[Math.cos(e.bearing)*Math.cos(e.height),Math.sin(e.height),Math.sin(e.bearing)*Math.cos(e.height)],H0=[Pr,Or,Wr,Kr,Zr,qr,...b0.map(e=>({...e.picture,node:e.anchor,reach:14,apart:Ss(e)}))],jr=b0.map(e=>{const[o,t]=e.picture.span??[1,1];return{name:e.name,anchor:e.anchor,image:e.picture.images[0].url,credit:e.picture.credit,size:e.size,aspect:o*360/(t*174.8),dir:Ss(e)}});function Xr(e){const o=[...e.nodes],t=[...e.edges],a=new Set(o.map(i=>i.id)),n=new Map;for(const i of e.edges)i.primary&&n.set(i.from,[...n.get(i.from)??[],i.to]);const s=new Map(o.map(i=>[i.id,i])),r=(i,l=new Set)=>(n.get(i)??[]).some(d=>!l.has(d)&&(l.add(d),!!s.get(d)?.remote||r(d,l)));for(const i of b0){if(!a.has(i.anchor)||r(i.anchor))continue;const l=o.findIndex(h=>h.id===i.anchor);o[l]={...o[l],type:"Person"};const d=(h,v,x)=>{o.push({id:h,title:v,type:"Thema",summary:c(`Demo – steht hier, bis ${i.name} über den Hub teilt; dann ersetzt durch das, was ${i.name} wirklich teilt.`,`Demo – stands here until ${i.name} shares over the hub; then replaced by what ${i.name} really shares.`),remote:{share:"demo",origin:i.name,origId:h,bot:!1,online:!1,at:""}}),t.push({id:`${x}>${h}`,from:x,to:h,type:"UNTERTHEMA",sourceIds:[],primary:!0})};i.demo.forEach(([h,v],x)=>{const u=`demo-${i.anchor}-${x}`;d(u,h,i.anchor),v.forEach((m,p)=>d(`${u}-${p}`,m,u))})}return{...e,nodes:o,edges:t}}const $r={id:"tech",name:"Tech-Planet",description:"Maschinenwelt wie eine Platine: Metallplatten, Leiterbahnen mit Lötpunkten, nachts cyanfarben leuchtend, Orbitalringe mit Stationen – für Produktion, CAD, Prototypen, Code.",nameEn:"Tech planet",descriptionEn:"Machine world like a circuit board: metal plates, traces with solder points glowing cyan at night, orbital rings with stations – for production, CAD, prototypes, code.",colors:["#7a8698","#3fe0ff"],params:[{name:"lichter",hint:"Leuchten der Leiterbahnen und Werklichter auf der Nachtseite, 0 dunkel … 1 hell und dicht",default:.6},{name:"raster",hint:"Anteil der Fläche mit Leiterbahn-Raster, 0 kaum … 1 überall",default:.5},{name:"ringe",hint:"Orbitalringe und Stationen, 0 keine … 0.5 ein Ring … 1 zwei dichte Ringe",default:.5}],glsl:`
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
    }`},_r={id:"venus",name:"Venus",description:"Geschlossene, blassgoldene Wolkendecke ohne Blick auf den Boden, zarte Bänder, Y-förmige Strukturen und Polarwirbel unter dichtem Dunst – für Kunst, Ästhetik, Wärme.",nameEn:"Venus",descriptionEn:"Closed, pale golden cloud deck with no view of the ground, delicate bands, Y-shaped features and polar vortices under dense haze – for art, aesthetics, warmth.",colors:["#ecd9a8","#b8873f"],params:[{name:"baender",hint:"Kontrast der Wolkenbänder und Fäden, 0 glatt … 1 stark gebändert",default:.45},{name:"wirbel",hint:"Y-/C-Strukturen, Scherung und Polarwirbel, 0 ruhig … 1 stürmisch",default:.45},{name:"dunst",hint:"Dicke des Dunsts am Rand und Weichheit des Bilds, 0 dünn … 1 dicht",default:.65}],glsl:`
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
    }`},el={id:"poesie",name:"Story-Planet",description:"Verträumte Marmorpapier-Welt: fließende Pastellbänder, Tintenmeere, die nachts leuchten, Strömungen wie Handschrift und ein Hauch Blattgold – für Texte, Stories, Künstler:innen.",nameEn:"Story planet",descriptionEn:"Dreamy marbled-paper world: flowing pastel bands, ink seas that glow at night, currents like handwriting and a touch of gold leaf – for texts, stories, artists.",colors:["#f3b8d8","#2b2366"],params:[{name:"baender",hint:"Pastellbänder, 0 sanfte einheitliche Lasur … 1 kräftige, gekämmte Marmorbänder",default:.6},{name:"tinte",hint:"Tintenmeere und ihr Leuchten auf der Nachtseite, 0 kaum … 1 große, hell leuchtende Buchten",default:.6},{name:"traum",hint:"Verträumtheit: Schrift, Goldschimmer, Wolkenschleier, Saum, 0 nüchtern … 1 sehr",default:.5}],glsl:`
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
    }`},tl={id:"gasriese",name:"Gasriese",description:"Gasriese mit Wolkenbändern, turbulenten Bandgrenzen, großen Sturmovalen und Saturnringen – für große, bündelnde Bots (management, finance).",nameEn:"Gas giant",descriptionEn:"Gas giant with cloud bands, turbulent band edges, large storm ovals and Saturn rings – for large bots that bring things together (management, finance).",colors:["#e2c59a","#9a5a36"],params:[{name:"baender",hint:"Zahl und Kontrast der Bänder, 0 wenige und sanft … 1 viele und kräftig",default:.5},{name:"stuerme",hint:"Sturmovale und Wirbel, 0 keine … 1 viele",default:.5},{name:"ringe",hint:"Ringsystem, 0 keins … 1 breit und hell",default:.6}],glsl:`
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
    }`},ol={id:"ozean",name:"Ozeanplanet",description:"Fast nur Wasser: tiefe Ozeane mit Sonnenglanz, wenige Inseln und Atolle, Wolkenwirbel, Polkappen – für fließende, verbindende Bots.",nameEn:"Ocean planet",descriptionEn:"Almost only water: deep oceans with sun glint, few islands and atolls, cloud swirls, polar caps – for flowing, connecting bots.",colors:["#1f5fa8","#f2f5f7"],params:[{name:"wolken",hint:"Wolkenbedeckung, 0 klar … 1 dicht",default:.5},{name:"inseln",hint:"Anteil Land, 0 nur Wasser … 1 viele Inseln",default:.25},{name:"eis",hint:"Größe der Polkappen, 0 keine … 1 groß",default:.4}],glsl:`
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
    }`},al={id:"wueste",name:"Wüstenplanet",description:"Rostroter Wüsten-/Marsplanet mit dunklen Ebenen, Kratern, Canyon, Dünen und Polkappen – für Werkstatt, Handwerk, Grundlagenarbeit.",nameEn:"Desert planet",descriptionEn:"Rust-red desert/Mars planet with dark plains, craters, a canyon, dunes and polar caps – for workshop, craft, groundwork.",colors:["#b8613a","#f2ece4"],params:[{name:"krater",hint:"Kraterdichte, 0 glatt … 1 übersät",default:.5},{name:"polkappen",hint:"Größe der Polkappen, 0 keine … 1 groß",default:.4},{name:"staub",hint:"Staubschleier in der Luft, 0 klar … 1 Staubsturm",default:.3}],glsl:`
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
    }`},nl={id:"eis",name:"Eisplanet",description:"Glatte Eiswelt mit rotbraunen Rissen, Chaos-Schollen und Sonnenglanz – für Ordnung, Archiv, kühle Prüfung.",nameEn:"Ice planet",descriptionEn:"Smooth ice world with red-brown cracks, chaos floes and sun glint – for order, archives, cool review.",colors:["#ebe6d9","#7fb0d8"],params:[{name:"risse",hint:"Netz der Risse und Chaos-Schollen, 0 fast glatt … 1 dicht zerfurcht",default:.6},{name:"glanz",hint:"Glanz des Eises, 0 matt … 1 spiegelnd (Sonnenreflex, Randschimmer)",default:.5},{name:"dunst",hint:"kalter Dunst am Rand, 0 klar … 1 dünner Schleier",default:.25}],glsl:`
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
    }`},sl={id:"lava",name:"Lavaplanet",description:"Schwarze Basaltkruste in Schollen, dazwischen glühende Risse, Lavaseen und Vulkane mit Ringablagerungen unter rauchigen Ascheschleiern – für Live-Betrieb, Hitze, Druck.",nameEn:"Lava planet",descriptionEn:"Black basalt crust in floes, glowing cracks between them, lava lakes and volcanoes with ring deposits under smoky veils of ash – for live operation, heat, pressure.",colors:["#2a201c","#ff6a1a"],params:[{name:"glut",hint:"Helligkeit und Temperatur der Glut, 0 dunkelrot glimmend … 1 weißglühend",default:.6},{name:"risse",hint:"Breite und Menge der Lavarisse und -seen, 0 wenige feine … 1 breit und überall",default:.5},{name:"asche",hint:"Ascheschleier über der Kruste, 0 klar … 1 dicht",default:.3}],glsl:`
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
    }`},il={id:"dschungel",name:"Dschungelplanet",description:"Erdähnlich: Kontinente mit dichtem Regenwald, Savannen, Gebirgen und Flüssen, blaue Meere, Wolken mit Gewittertürmen und Zyklonen, spärliche Lichter an Küsten bei Nacht – für Leben, lokale Geschäfte, Menschen.",nameEn:"Jungle planet",descriptionEn:"Earth-like: continents with dense rainforest, savannas, mountains and rivers, blue seas, clouds with thunderheads and cyclones, sparse lights along the coasts at night – for life, local businesses, people.",colors:["#2a6e30","#1d4f8f"],params:[{name:"wald",hint:"Anteil Wald gegenüber Savanne/Wüste, 0 karg … 1 üppiger Regenwald",default:.65},{name:"wasser",hint:"Anteil Meer, 0 viel Land … 1 fast nur Inseln",default:.55},{name:"wolken",hint:"Wolkenbedeckung, 0 klar … 1 dicht",default:.5}],glsl:`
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
    }`},rl={id:"kristall",name:"Kristallplanet",description:"Facettierte Kristallwelt wie eine Amethyst-Druse: einzelne Flächen blitzen im Sonnenlicht auf, Kanten und Risse leuchten von innen – für Ideen, Mind, Netzwerke.",nameEn:"Crystal planet",descriptionEn:"Faceted crystal world like an amethyst geode: single faces flash in the sunlight, edges and cracks glow from within – for ideas, Mind, networks.",colors:["#9b7bff","#7ff5ff"],params:[{name:"facetten",hint:"Größe der Facetten, 0 fein (viele kleine Kristalle) … 1 groß (wenige mächtige Flächen)",default:.5},{name:"leuchten",hint:"inneres Leuchten an Kanten und Rissen (auch nachts), 0 aus … 1 hell",default:.5},{name:"ringe",hint:"Ring aus Kristallsplittern, 0 keiner … 1 dicht",default:.3}],glsl:`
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
    }`},ll={id:"stadt",name:"Stadtplanet",description:"Eine Stadt über den ganzen Planeten: metallgraue Bezirke und Blöcke bei Tag, warmes Lichternetz aus Ringstraßen und strahlenförmigen Achsen bei Nacht, Verkehrsbänder in der Umlaufbahn – für Regierung, Verwaltung, Zentren.",nameEn:"City planet",descriptionEn:"One city over the whole planet: metal-grey districts and blocks by day, a warm web of lights from ring roads and radial axes by night, traffic bands in orbit – for government, administration, centres.",colors:["#8c9098","#ffbe6e"],params:[{name:"lichter",hint:"Lichter der Stadt auf der Nachtseite, 0 dunkel … 1 dicht und hell",default:.6},{name:"achsen",hint:"Ringstraßen und strahlenförmige Achsen um die Zentren, 0 kaum … 1 deutlich",default:.55},{name:"verkehr",hint:"Verkehrsbänder in der Umlaufbahn, 0 keine … 1 vier dichte Bänder",default:.5}],glsl:`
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
    }`},cl={id:"saturn",name:"Saturn",description:"Saturn nach Messwerten: abgeplatteter, blassgoldener Gasriese mit feinen Bändern, Sechseck am Nordpol und dem Ringsystem mit Cassini-Teilung, Schatten in beide Richtungen.",nameEn:"Saturn",descriptionEn:"Saturn by the measurements: a flattened, pale golden gas giant with fine bands, a hexagon at the north pole and the ring system with the Cassini Division, shadows in both directions.",colors:["#e7d3a8","#a9875c"],params:[{name:"baender",hint:"Kontrast der Wolkenbänder, 0 fast glatt … 1 kräftig (0.5 wie in echt)",default:.5},{name:"ringe",hint:"Dichte der Ringe, 0 keine … 0.6 wie in echt … 1 dichter",default:.6},{name:"sturm",hint:"weiße Sturmflecken in der Sturmallee, 0 ruhig … 1 viele",default:.25}],glsl:`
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
    }`},Uo=[$r,_r,el,tl,ol,al,nl,sl,il,rl,ll,cl],dl=`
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
`,t0=[{type:"saturn",ids:[]},{type:"stadt",ids:[],words:["regierung","verwaltung","government","stadt","city"]},{type:"tech",ids:[],words:["cad","prototyp","produktion","production","engine","technik","maschine","roboter","modell"]},{type:"tech",ids:[],params:{ringe:.9,lichter:.8},colors:["#8a8378","#ffb347"]},{type:"poesie",ids:[],words:["story","stories","gedicht","poesie","poetry","artist","kunstler","roman","schreiben","text","content"]},{type:"venus",ids:[],words:["kunst","art","print","malerei","bild"]},{type:"kristall",ids:[],words:["mind","idee","ideen","netzwerk","ki","ai","research"]},{type:"gasriese",ids:[],words:["management","kapital","finanz","quant"]},{type:"lava",ids:[],words:["live","betrieb","trading","go live"]},{type:"ozean",ids:[],words:["ozean","meer","insel","japan","app"]},{type:"dschungel",ids:[],words:["cafe","restaurant","laden","europa","europe","germany","geschaft","leben","startup","startups"]},{type:"wueste",ids:[],words:["werkstatt","daten","handwerk","code"]},{type:"eis",ids:[],words:["burokratie","archiv","ablage","validierung","ordnung","business"]}],Wa=e=>/^#?[0-9a-f]{6}$/i.test(e)?[parseInt(e.replace("#","").slice(0,2),16)/255,parseInt(e.replace("#","").slice(2,4),16)/255,parseInt(e.replace("#","").slice(4,6),16)/255]:null,nn=e=>{const o=(e??"").trim().toLowerCase(),t=ft(o);return o?Uo.find(a=>a.id===o)??Uo.find(a=>ft(a.id)===t||ft(a.name)===t)??Uo.find(a=>ft(a.name).startsWith(t)):void 0},hl=(e,o)=>{const t=" "+ft(e)+" ";return o.some(a=>t.includes(" "+ft(a)+" "))};function Al(e){const o=t0.find(a=>a.ids?.includes(e.id));if(o)return o;const t=e.path.slice(1).map(a=>a.title).reverse();for(const a of t){const n=t0.find(s=>s.words&&hl(a,s.words));if(n)return n}return null}function pa(e,o,t){const a=e.params.map(r=>{const i=o?.[r.name];return typeof i=="number"&&i>=0&&i<=1?i:r.default}),n=Wa(t?.[0]??"")??Wa(e.colors[0]),s=Wa(t?.[1]??"")??Wa(e.colors[1]);return{type:Uo.indexOf(e),knobs:[a[0]??.5,a[1]??.5,a[2]??.5],colors:[n,s]}}function ul(e,o=[]){const t=e.kind==="star";if(e.kind!=="planet"&&e.kind!=="moon"&&!t||e.path.some(i=>o.includes(i.id)))return null;const a=e.node.look,n=nn(a?.type);if(a&&n)return pa(n,a.params,a.colors);if(t){const i=t0.find(d=>d.ids?.includes(e.id)),l=nn(i?.type);return i&&l?pa(l,i.params,i.colors):null}if(So)return pa(So.type,So.params,So.colors);const s=Al(e),r=nn(s?.type);return s&&r?pa(r,s.params,s.colors):pa(Uo[Math.min(Uo.length-1,Math.floor(e.seed*Uo.length))])}function Us(){if(typeof location>"u")return null;let e=location.hash;try{e=decodeURIComponent(e)}catch{}const o=/schau=([^&]+)/.exec(e),t=o?nn(o[1]):void 0;if(!t)return null;const a=/[&#]p=([^&]+)/.exec(e)?.[1].split(",").map(Number)??[],n=Object.fromEntries(t.params.map((r,i)=>[r.name,a[i]]).filter(([,r])=>Number.isFinite(r))),s=/[&#]c=([^&]+)/.exec(e)?.[1].split(",").map(r=>"#"+r.replace("#",""));return{type:t,params:n,colors:s,key:e.replace(/[&#]?zu=[^&]*/,"")}}const So=Us();typeof window<"u"&&window.addEventListener("hashchange",()=>{(Us()?.key??null)!==(So?.key??null)&&location.reload()});function fl(e=[]){if(!So)return null;const o=So.type;return{title:c(`Schaukasten: ${o.name} – ${o.description}`,`Show case: ${o.nameEn??o.name} – ${o.descriptionEn??o.description}`),target:t=>t.bodies.filter(a=>a.kind==="planet"&&!a.path.some(n=>e.includes(n.id))).sort((a,n)=>n.radius-a.radius)[0]?.i??-1}}const J0=So?[So.type]:Uo,pl=dl+J0.map(e=>e.glsl).join(`
`)+`
    vec4 planetSurface(vec2 p, float d, vec3 n, float cover) {
      ${J0.map(e=>`if (abs(vLook.x - ${Uo.indexOf(e)}.0) < 0.5) return planet_${e.id}(p, d, n, cover);`).join(`
      `)}
      return vec4(-1.0);
    }`,gl=["#ffb45e","#ffd75e","#ff8fa3","#8fb8ff","#9be37a","#5ee6c8","#ffe9a8","#c9a2ff","#7fd4ff","#ff9d6e","#c3c9d6"],o0={id:"weltall",name:c("Weltall","Space"),aliases:oo()==="en"?["Weltall","Weltraum","All","Space","Universe","Cosmos","Stars"]:["Weltraum","All","Space","Kosmos","Sterne"],kinds:{sun:c("Schwarzes Loch","Black hole"),star:c("Stern","Star"),planet:"Planet",moon:c("Mond","Moon"),dust:c("Staub","Dust"),person:c("Lichtpunkt","Point of light"),station:"Station"},palette:{bg:["#03040b","#4a2390","#11688f"],sun:"#ffd27a",regions:["#ff9a4d","#6ec3ff","#c58bff","#7dffb0","#ff6fa8","#ffe36e","#5ee6e0","#b0b8ff"],life:["#ffb3d1","#b6ffa1","#ffe0a3"],sectors:gl,dust:"#8d8f99",station:"#cfd8e6",blocker:"#ff3b30",active:"#3dff7a",select:"#ffffff"},motion:e=>Gr(e,H0),credit:c("Milchstraße: NASA/JPL-Caltech (künstlerische Darstellung)","Milky Way: NASA/JPL-Caltech (artist's concept)"),look:e=>ul(e,o0.backdrops?.map(o=>o.node)),shows:()=>fl(o0.backdrops?.map(e=>e.node)),backdrops:H0,far:jr,background:`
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
    }`,body:pl+Nr+`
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
    }`,orbit:{color:"#9fb4ff",alpha:.3,dash:0,width:1.1},labels:{font:'"Avenir Next", "Helvetica Neue", system-ui, sans-serif',color:"#e9eeff",shadow:"0 0 6px #000, 0 0 2px #000",transform:"uppercase",spacing:"0.12em"},ui:{accent:"#9fc0ff",panel:"rgba(8, 10, 24, 0.72)",text:"#e9eeff",page:"#03040b"}},Ao=[o0],ml=["openai","elevenlabs","system"],W0=["niedrig","normal","hoch"];function ga(e){try{return localStorage.getItem(e)}catch{return null}}function Oa(e,o){try{localStorage.setItem(e,o)}catch{}}function wl(e,o,t){const a=document.createElement("section");a.className="tsettings",a.id="talk-settings",e.setAttribute("aria-controls",a.id),o.append(a);function n(D,S){const B=document.createElement("label");B.append(D,S),a.append(B)}const s=document.createElement("input");s.type="checkbox",s.checked=ga("mind-universe-speak")!=="0",s.onchange=()=>{Oa("mind-universe-speak",s.checked?"1":"0"),s.checked||t()},n(c("Sprachausgabe","Voice output"),s);const r=document.createElement("select");r.add(new Option("ChatGPT (OpenAI)","openai")),r.add(new Option("ElevenLabs","elevenlabs")),r.add(new Option("Mac (Anna)","system"));const i=ga("mind-universe-tts-provider");r.value=ml.includes(i)?i:"openai",n(c("Anbieter","Provider"),r);const l=document.createElement("select");n(c("Stimme","Voice"),l);const d=document.createElement("select"),h=oo()==="de"?{niedrig:"Niedrig",normal:"Normal",hoch:"Hoch"}:{niedrig:"Low",normal:"Normal",hoch:"High"};for(const D of W0)d.add(new Option(h[D],D));n(c("Empfindlichkeit beim Reinreden","Sensitivity to interruptions"),d);const v=document.createElement("div");v.setAttribute("role","status"),a.append(v);let x=null,u=0,m;const p=()=>r.value,k=()=>"mind-interruption-"+(x??"mind"),Y=()=>"mind-universe-voice-"+p()+"-"+(x??"mind");function U(){++u,a.hidden=!0,e.setAttribute("aria-expanded","false")}function I(){const D=p(),S=D==="elevenlabs"?m?.elevenVoices??[]:D==="openai"?(m?.openaiVoices??[]).map(F=>[F,F]):[],B=(D==="elevenlabs"&&x?m?.botVoices?.[x]:void 0)??(m?.provider===D?m.voice:"");l.replaceChildren(new Option(D==="system"?"Anna":B?c("Vorgabe · ","Preset · ")+(S.find(([F])=>F===B)?.[1]??c("hinterlegte Stimme","stored voice")):c("Standardstimme","Default voice"),""));for(const[F,P]of S)l.add(new Option(P,F));l.value=ga(Y())??"",l.selectedIndex<0&&(l.value=""),l.disabled=!S.length,v.textContent=""}return e.onclick=async()=>{if(!a.hidden){U();return}a.hidden=!1,e.setAttribute("aria-expanded","true"),I();const D=++u;m||(v.textContent=c("Stimmen werden geladen …","Loading voices …"));try{const S=await fetch("/api/tts/settings");if(!S.ok)throw new Error;const B=await S.json();D===u&&(m=B,I())}catch{D===u&&(v.textContent=c("Stimmenliste konnte nicht geladen werden.","Could not load the list of voices."))}},r.onchange=()=>{Oa("mind-universe-tts-provider",r.value),I()},l.onchange=()=>{Oa(Y(),l.value)},d.onchange=()=>{Oa(k(),d.value)},U(),{close:U,addField(D,S){n(D,S),a.append(v)},openChannel(D){x=D;const S=ga(k());d.value=W0.includes(S)?S:"normal"},sensitivity:()=>d.value,enabled:()=>s.checked,output:()=>({provider:p(),voice:ga(Y())||void 0})}}const vl="data:text/javascript;base64,Ly8gQmF0Y2ggbW9ubyBzYW1wbGVzIHNvIHZvaWNlIGFjdGl2aXR5IGNhbiBrZWVwIHRoZSBvbnNldCBvZiBhIG5ldyB1dHRlcmFuY2UuCmNsYXNzIFZvaWNlSW5wdXQgZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3IgewogIGJ1ZmZlciA9IG5ldyBGbG9hdDMyQXJyYXkoMTAyNCk7CiAgdXNlZCA9IDA7CiAgcHJvY2VzcyhpbnB1dHMpIHsKICAgIGZvciAoY29uc3Qgc2FtcGxlIG9mIGlucHV0c1swXT8uWzBdID8/IFtdKSB7CiAgICAgIHRoaXMuYnVmZmVyW3RoaXMudXNlZCsrXSA9IHNhbXBsZTsKICAgICAgaWYgKHRoaXMudXNlZCA9PT0gdGhpcy5idWZmZXIubGVuZ3RoKSB7CiAgICAgICAgdGhpcy5wb3J0LnBvc3RNZXNzYWdlKHRoaXMuYnVmZmVyLCBbdGhpcy5idWZmZXIuYnVmZmVyXSk7CiAgICAgICAgdGhpcy5idWZmZXIgPSBuZXcgRmxvYXQzMkFycmF5KDEwMjQpOwogICAgICAgIHRoaXMudXNlZCA9IDA7CiAgICAgIH0KICAgIH0KICAgIHJldHVybiB0cnVlOwogIH0KfQpyZWdpc3RlclByb2Nlc3NvcignbWluZC1pbnB1dCcsIFZvaWNlSW5wdXQpOwo=";function bl(e,o){const t=e.reduce((i,l)=>i+l.length,0),a=new ArrayBuffer(44+t*2),n=new DataView(a),s=(i,l)=>[...l].forEach((d,h)=>n.setUint8(i+h,d.charCodeAt(0)));s(0,"RIFF"),n.setUint32(4,a.byteLength-8,!0),s(8,"WAVE"),s(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,o,!0),n.setUint32(28,o*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),s(36,"data"),n.setUint32(40,t*2,!0);let r=44;for(const i of e)for(const l of i)n.setInt16(r,Math.round(Math.max(-1,Math.min(1,l))*32767),!0),r+=2;return new Blob([a],{type:"audio/wav"})}async function Rs(e,o){const t=new AudioContext,a=Ai();let n;const s=()=>{a(!1),n?.getTracks().forEach(r=>r.stop()),t.state!=="closed"&&t.close()};e.addEventListener("abort",s,{once:!0});try{let r=function(){a(!1),h=[],v=[],x=u=m=0};await t.resume(),n=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}}),e.throwIfAborted(),await t.audioWorklet.addModule(vl),e.throwIfAborted();const i=new AudioWorkletNode(t,"mind-input",{numberOfOutputs:1,outputChannelCount:[1]}),l=t.createGain();l.gain.value=0,i.connect(l).connect(t.destination),t.createMediaStreamSource(n).connect(i);let d=.002,h=[],v=[],x=0,u=0,m=0;return i.port.onmessage=({data:p})=>{const k=o.mode(),Y=o.preferences?.()??{pause:1.3};if(e.aborted||k==="muted"){r();return}let U=0;for(const P of p)U+=P*P;const I=Math.sqrt(U/p.length),D=p.length/t.sampleRate;o.level(Math.min(1,I*7));const S=o.sensitivity(),B=k==="barge"?{niedrig:.018,normal:.007,hoch:.0035}[S]:.009,F=Math.max(B,d*(S==="hoch"?2:3));if(!v.length&&I<F&&(d+=(I-d)*.025),v.length)v.push(p);else{if(h.push(p),h.length>Math.ceil(.4/D)&&h.shift(),x=I>F?x+D:Math.max(0,x-D*.55),a(x>=.02),x<(k==="barge"&&S==="niedrig"?.13:.055))return;a(!0),k==="barge"&&o.interrupt(),v=h,h=[],a(!0)}if(m+=D,u=I>Math.max(.0035,d*2)?0:u+D,u>=Y.pause||m>=90){const P=bl(v,t.sampleRate);r(),o.utterance(P)}},r}catch(r){throw e.removeEventListener("abort",s),s(),r}}const O0="mind-claude-chat-clean-v1",et=(e,o="",t)=>{const a=document.createElement(e);return o&&(a.className=o),t!==void 0&&(a.textContent=t),a},ra=e=>({method:"POST",body:JSON.stringify(e)});function xl(e){const o=document.getElementById("talk"),t=document.getElementById("talkbtns"),a=et("div","thead"),n=et("div","ttitle"),s=et("div","tsub"),r=et("button","tclose","×"),i=et("div","tphase");i.setAttribute("role","status");const l=et("div","tlog"),d=et("div","trow"),h=et("textarea"),v=et("button","tmic"),x=et("button","tsend","↑");for(const G of[r,v,x])G.type="button";v.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-3 0h6"/></svg>',h.rows=1,h.spellcheck=!1,r.title=c("Schließen","Close"),v.title=c("Sprechen","Speak"),x.title=c("Senden (Enter)","Send (Enter)");const u=et("button","tvoice tspeaker");u.type="button",u.setAttribute("aria-label",c("Sprachausgabe","Voice output")),u.title=c("Sprachausgabe","Voice output"),u.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zM15 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"/></svg>';const m=et("div","tnames");m.append(n,s);const p=et("div","tvoice-menu");p.append(u),a.append(m,p,r),d.append(h,x,v),o.append(a);const k=wl(u,p,()=>{Ye(),Oe()});o.append(l,i,d);const Y=et("button","tb mind adaptive-action"),U=et("button","tb body adaptive-action");for(const G of[Y,U]){G.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8 9 9 0 0 1-3.5-.7L4 20l1.2-4.1A8 8 0 1 1 20 11.5Z"/><path d="M8 11.5h8M10 14.5h4"/></svg>';const le=et("span","adaptive-tooltip");le.setAttribute("aria-hidden","true"),G.append(le)}const I=(G,le)=>{G.setAttribute("aria-label",le),G.querySelector(".adaptive-tooltip").textContent=le};I(Y,c("Mit Mind sprechen","Talk to Mind")),Y.type=U.type="button",U.hidden=!0,t.append(Y);let D=null,S=null,B=null,F=[];try{F=JSON.parse(localStorage.getItem(O0)??"[]")}catch{F=[]}const P=new Map,f=[];let b=null,T,H=null,O=!1,_=!1,ce=0;const Ee={pause:1.3,speed:1,length:"kurz",style:c("natürlich","natural"),effort:"medium"};let E={...Ee};try{E={...Ee,...JSON.parse(localStorage.getItem("mind-voice-pref")||"{}")}}catch{}for(const[G,le,ne]of[["length",c("Antwortlänge","Answer length"),["Gespräch","kurz","normal","ausführlich"]],["effort",c("Denken","Thinking"),["low","medium","high"]]]){const Ae=et("select"),Ie=oo()==="de"?{}:{Gespräch:"Conversation",kurz:"short",ausführlich:"detailed"};for(const Fe of ne)Ae.add(new Option(Ie[Fe]??Fe,Fe));Ae.value=E[G],Ae.onchange=()=>{E[G]=Ae.value,y()},k.addField(le,Ae)}for(const[G,le,ne,Ae,Ie]of[["pause",c("Sprechpause (Sek.)","Speech pause (sec.)"),.5,4,.1],["speed",c("Sprechtempo","Speech rate"),.75,1.5,.05]]){const Fe=et("input");Fe.type="number",Fe.min=String(ne),Fe.max=String(Ae),Fe.step=String(Ie),Fe.value=String(E[G]),Fe.onchange=()=>{Number.isFinite(Fe.valueAsNumber)&&(E[G]=Math.max(ne,Math.min(Ae,Fe.valueAsNumber))),Fe.value=String(E[G]),y()},k.addField(le,Fe)}const w=et("input");w.maxLength=160,w.value=E.style,w.onchange=()=>{E.style=w.value,y()},k.addField(c("Gesprächsstil","Conversation style"),w);function y(){try{localStorage.setItem("mind-voice-pref",JSON.stringify(E))}catch{}}let M=null,V=!1,L="",R=null,ie=null;const me=fetch("/api/claude/settings").then(G=>G.json()).catch(()=>null);let ve=new AbortController;const oe=matchMedia("(prefers-reduced-motion: reduce)");let we=0,q=[],he=!1,ee=null;const ye=(G,le)=>{if(G=G.replace(/[*_#`>]+/g,"").trim(),!k.enabled()||!G)return;const ne=ve.signal;q.push(fetch("/api/tts",{...ra({text:G,fast:!0,nodeId:le,...k.output()}),signal:ne}).then(async Ae=>{if(Ae.status===200)return Ae.blob();if(!Ae.ok)throw new Error((await Ae.json()).error||Ae.statusText);return null}).catch(Ae=>(ne.aborted||ot(c("Sprachausgabe: ","Voice output: ")+Ae.message),null))),he||Qe()};async function Qe(){he=!0;const G=we;for(Oe();q.length&&G===we;){const le=await q.shift();if(G!==we||!le)continue;const ne=new Audio(URL.createObjectURL(le));ee=ne,ne.playbackRate=E.speed,await new Promise(Ae=>{const Ie=ne;Ie.onended=Ie.onerror=Ie.onpause=()=>Ae(),Ie.play().catch(()=>Ae())}),URL.revokeObjectURL(ne.src),ee===ne&&(ee=null)}G===we&&(he=!1,Oe())}const Ye=()=>{we++,ve.abort(),ve=new AbortController,q=[];const G=ee;ee=null,G?.pause(),he=!1},Pe=(G,le,ne)=>{for(;;){const Ae=G.match(/^([\s\S]*?[.!?…:;])(\s+)/)??G.match(/^([\s\S]*?)\n+/);if(!Ae)break;ye(Ae[1],ne),G=G.slice(Ae[0].length)}return le&&G.trim()&&(ye(G,ne),G=""),G},tt=G=>{let le=P.get(G.id);if(!le){const ne=G.botId?e.thread(G.botId,G.botId===G.id?null:G.id):{threadId:null,msgs:[]};le={threadId:ne.threadId,lines:ne.msgs.map(Ae=>({who:Ae.role==="user"?"me":"them",text:Ae.content}))},P.set(G.id,le)}return le};function Oe(){o.hidden=!D,o.dataset.channel=D??"",document.body.classList.toggle("talking",!!D),Y.classList.toggle("on",D==="mind"),U.classList.toggle("on",D==="body"),U.hidden=!S?.botId,S?.id===Po&&(S={...S,title:S.botTitle}),S&&I(U,c(`Mit ${S.title} direkt reden`,`Talk directly to ${S.title}`));const G=he?"speaking":V||_?"thinking":T&&O?"listening":"idle";if(d.dataset.mode=O?"voice":"text",d.dataset.phase=G,v.setAttribute("aria-pressed",String(O)),v.setAttribute("aria-label",O?c("Zur Texteingabe wechseln","Switch to typing"):c("Zur Spracheingabe wechseln","Switch to speaking")),v.title=v.getAttribute("aria-label"),h.inert=x.inert=O,o.dataset.mic=T&&O?"on":"off",i.textContent={speaking:c("Spricht","Speaking"),thinking:L||c("Denkt nach","Thinking"),listening:c("Hört zu","Listening"),idle:O?c("Mikrofon startet …","Microphone starting …"):""}[G],x.textContent=V||he?"■":"↑",x.title=V||he?c("Stopp","Stop"):c("Senden (Enter)","Send (Enter)"),!D)return;const le=B;n.textContent=D==="mind"?"Mind":le?.title??"",s.textContent=D==="mind"?c("weiß über alles Bescheid","knows about everything"):le?.botId?le.botId===le.id?c("antwortet persönlich","answers in person"):c(`es antwortet ${le.botTitle}`,`${le.botTitle} answers`):c("kein Bot zuständig","no bot in charge"),h.placeholder=D==="mind"?c("Mind etwas fragen oder auftragen …","Ask Mind something or give it a task …"):c(`${le?.title??""} etwas sagen …`,`Say something to ${le?.title??""} …`);const ne=D==="mind"?[...F.slice(-14).map(Ie=>({who:Ie.role==="user"?"me":"them",text:Ie.content})),...f.slice(-3)]:le?tt(le).lines.slice(-14):[],Ae=ne.map(Ie=>et("div","tm "+Ie.who,Ie.text));ne.length||Ae.push(et("div","tm info",D==="mind"?c("Frag Mind nach allem, was hier zu sehen ist – es kann dich auch hinfliegen.","Ask Mind about anything you see here – it can also fly you there."):c("Noch kein Gespräch. Schreib oder sprich.","No conversation yet. Type or speak."))),l.replaceChildren(...Ae),l.scrollTop=l.scrollHeight}const st=G=>{if(!(G==="body"&&!S)){if(D===G&&(G==="mind"||B?.id===S?.id)){Dt();return}k.close(),no(),D=G,G==="body"&&(B=S),k.openChannel(G==="body"?B?.botId??null:null),Oe(),h.focus({preventScroll:!0})}};function Gt(G){const le=Fe=>fetch("/api/claude/ui-result",ra({id:G.id,...Fe})).catch(()=>{});if(G.kind==="bildschirm_ansehen"){const Fe=e.shot();return void le(Fe?{result:c("Bildschirmfoto der Universum-Ansicht.","Screenshot of the universe view."),image:Fe}:{result:c("Bildschirmfoto ging nicht.","The screenshot did not work.")})}if(G.kind!=="ui_anzeigen")return void le({result:c("Das geht in der Universum-Ansicht nicht (nur in der 2D-Karte). Hier gibt es: Körper anfliegen, herauszoomen, Karte mit Text zeigen. Sag dem Nutzer das kurz.",`That does not work in the universe view (only in the 2D map). Here you can: fly to bodies, zoom out, show a card with text. Tell ${ui()} briefly.`)});const ne=G.action??{},Ae=[],Ie=[ne.camera?.fly_to,ne.camera?.follow,ne.node,ne.highlight?.[0]].find(Fe=>typeof Fe=="string"&&!!Fe);Ie?Ae.push(e.fly(Ie)?c(`zu ${Ie} geflogen`,`flew to ${Ie}`):c(`Knoten ${Ie} nicht gefunden`,`node ${Ie} not found`)):(ne.camera?.reset||ne.zoom==="fit"||ne.zoom==="out")&&(e.overview(),Ae.push(c("herausgezoomt","zoomed out"))),(typeof ne.title=="string"||typeof ne.text=="string")&&(f.push({who:"info",text:[ne.title,ne.text,typeof ne.link=="string"&&/^https:\/\//.test(ne.link)?ne.link:""].filter(Boolean).join(`
`)}),Ae.push(c("Karte gezeigt","card shown"))),le({result:c(`${Ae.join(" · ")||"In der Universum-Ansicht gibt es nur Anfliegen, Herauszoomen und Textkarten"}. Bildschirm jetzt: ${e.screen()}`,`${Ae.join(" · ")||"The universe view only has flying to bodies, zooming out and text cards"}. Screen now: ${e.screen()}`)})}function at(){const G=[];let le=Date.now();for(let ne=F.length-1;ne>=0&&G.length<16;ne--){const Ae=F[ne],Ie=Ae.at??0;if(le-Ie>20*6e4)break;G.unshift(Ae),le=Ie}for(;G[0]?.role==="assistant";)G.shift();return G}async function Nt(G,le){const ne=await me;if(le!==ce)return;if(!ne?.hasKey){f.push({who:"err",text:c("Der Claude-API-Schlüssel fehlt. Bitte einmal in der Karte über den Mind-Knopf hinterlegen.","The Claude API key is missing. Please add it once in the map via the Mind button.")});return}F.push({role:"user",content:G,at:Date.now()});const Ae={role:"assistant",content:"",at:Date.now()};let Ie="",Fe="",Te=!1;R=new AbortController;try{const it=await fetch("/api/claude/chat",{...ra({messages:at(),cleanSession:!0,model:ne.model,screen:e.screen(),voicePreferences:{length:E.length,style:E.style,effort:E.effort}}),signal:R.signal});if(!it.ok)throw new Error("HTTP "+it.status);const Se=it.body.getReader(),He=new TextDecoder;let Lt="";for(;;){const{value:xo,done:vt}=await Se.read();if(vt)break;Lt+=He.decode(xo,{stream:!0});let ht;for(;(ht=Lt.indexOf(`

`))>=0;){const yt=Lt.slice(0,ht);if(Lt=Lt.slice(ht+2),!yt.startsWith("data: "))continue;const bt=JSON.parse(yt.slice(6));le===ce&&(bt.t==="delta"?(Ae.content+=bt.d,Te||(F.push(Ae),M=Ae,Te=!0),Ie=Pe(Ie+bt.d,!1),Oe()):bt.t==="ui"?Gt(bt):bt.t==="changed"?e.changed():bt.t==="error"&&(Fe=bt.error))}}}catch(it){it.name!=="AbortError"&&(Fe=c(`Verbindung: ${it.message}`,`Connection: ${it.message}`))}if(le===ce){R=null,M=null,Pe(Ie,!0),Ae.content=Ae.content.trim(),Ae.at=Date.now(),Fe&&f.push({who:"err",text:Fe});try{localStorage.setItem(O0,JSON.stringify(F.filter(it=>it.content).slice(-60)))}catch{}}}async function wo(G,le,ne,Ae){const Ie=tt(G);if(Ie.lines.push({who:"me",text:le}),!G.botId){Ie.lines.push({who:"err",text:c("Für diesen Körper ist kein Bot zuständig.","No bot is in charge of this body.")});return}try{const Fe=await fetch("/api/bot/run",ra({nodeId:G.botId,text:le+(oo()!=="de"?E.length==="Gespräch"?`
[Gesprächsmodus: Answer in English, as a turn in a conversation. Yes or no if that is enough, otherwise one sentence. No report, no list. Go into detail only when I say "explain".]`:`
[Gesprächsstil: `+E.style+"; answer length: "+({kurz:"short",ausführlich:"detailed"}[E.length]??E.length)+"; answer in English]":E.length==="Gespräch"?`
[Gesprächsmodus: Antworte als Zug im Gespräch. Ja oder Nein, wenn das genügt, sonst ein Satz. Kein Bericht, keine Aufzählung. Ausführlich nur, wenn ich „erklär mir“ sage.]`:`
[Gesprächsstil: `+E.style+"; Antwortlänge: "+E.length+"]"),threadId:Ie.threadId,via:ne?"stimme":"text",about:G.botId===G.id?null:G.id}));if(!Fe.ok)throw new Error(await Fe.text());let Te=await Fe.json();if(Ae!==ce){fetch("/api/bot/cancel",ra({runId:Te.id}));return}for(ie=Te.id,Ie.threadId=Te.threadId,e.changed();Ae===ce&&Te.status==="läuft"&&ie===Te.id;){if(L=xs(Te.steps?.at(-1)?.text,oo()),Oe(),await new Promise(Se=>setTimeout(Se,1500)),Ae!==ce)return;Te=(await(await fetch("/api/bot/runs")).json()).find(Se=>Se.id===Te.id)??Te}if(Ae!==ce||ie!==Te.id)return;Te.status==="fertig"&&Te.reply?(Ie.lines.push({who:"them",text:Te.reply.trim()}),Pe(Te.reply,!0,G.botId)):Ie.lines.push({who:"err",text:Te.error||c("Der Lauf ist ohne Antwort zu Ende gegangen.","The run ended without an answer.")})}catch(Fe){if(Ae!==ce)return;Ie.lines.push({who:"err",text:c(`Nicht gesendet: ${Fe.message}`,`Not sent: ${Fe.message}`)})}Ae===ce&&(ie=null),e.changed()}async function mt(G,le=!1){if(G=G.trim(),!G||!D)return;if((V||he)&&wt(),Qs(G)&&(D!=="body"||B?.id!==Po)){const Ae=e.chancellor();Ae&&(D="body",B=Ae,k.openChannel(Ae.botId))}H?.abort(),H=null,_=!1,T?.();const ne=++ce;Ye(),V=!0,L="",Oe(),D==="mind"?await Nt(G,ne):B&&await wo(B,G,le,ne),ne===ce&&(V=!1,L="",Oe())}function wt(){M&&(F=F.filter(G=>G!==M),M=null),++ce,Ye(),R?.abort(),R=null,ie&&(fetch("/api/bot/cancel",ra({runId:ie})),ie=null),V=!1,L=""}function vo(){wt(),Oe()}function Mt(){O=!1,b?.abort(),b=null,T=void 0,H?.abort(),H=null,_=!1,v.style.removeProperty("--voice-level")}function zo(){O&&(Mt(),Oe()),h.focus({preventScroll:!0})}function no(){Mt(),wt()}function Dt(){k.close(),no(),D=null,Oe()}function ot(G){const le={who:"err",text:G};D==="body"&&B?tt(B).lines.push(le):f.push(le),Oe()}async function It(){const G=new AbortController;b=G;try{const le=await Rs(G.signal,{mode:()=>_?"muted":V||he?"barge":"waiting",preferences:()=>E,sensitivity:k.sensitivity,level:ne=>v.style.setProperty("--voice-level",String(ne)),interrupt:()=>{wt(),Oe()},utterance:ne=>void bo(ne)});G.signal.aborted||(T=le,Oe())}catch(le){if(G.signal.aborted)return;O=!1,ot(c("Mikrofon: ","Microphone: ")+le.message)}}async function bo(G){const le=new AbortController;H=le,_=!0,Oe();try{const ne=await fetch("/api/stt",{method:"POST",headers:{"Content-Type":G.type},body:G,signal:le.signal}),Ae=await ne.json();if(le.signal.aborted)return;if(!ne.ok||Ae.error)throw new Error(Ae.error||ne.statusText);Ae.text?.trim()&&mt(Ae.text,!0)}catch(ne){le.signal.aborted||ot(c("Spracherkennung: ","Speech recognition: ")+ne.message)}finally{H===le&&(H=null,_=!1,Oe())}}return Y.onclick=()=>st("mind"),U.onclick=()=>st("body"),r.onclick=Dt,v.onclick=()=>{if(O){zo();return}O=!0,Oe(),It()},x.onclick=()=>{if(h.value.trim()){const G=h.value;h.value="",h.style.height="",mt(G)}else(V||he)&&vo()},h.addEventListener("input",()=>{h.style.height="auto",h.style.height=`${Math.min(120,h.scrollHeight)}px`}),h.addEventListener("keydown",G=>{if(G.stopPropagation(),G.key==="Enter"&&!G.shiftKey&&!G.isComposing){G.preventDefault();const le=h.value;h.value="",h.style.height="",mt(le)}G.key==="Escape"&&(V||he?vo():h.blur())}),Oe(),{directButton:U,focusText:zo,get voiceRim(){return D!=="body"||B?.id!==S?.id?0:!he||!ee||ee.paused||ee.ended||ee.currentTime<=0?.18:oe.matches?.85:.78+.22*Math.sin(ee.currentTime*5.2)},setBody(G){G?.id!==S?.id&&(D==="body"&&B?.id!==G?.id&&Dt(),S=G,Oe())},refreshed(){for(const G of[...P.keys()])!(V&&B?.id===G)&&!(D==="body"&&B?.id===G)&&P.delete(G)}}}const Je=(e,o="",t="")=>{const a=document.createElement(e);return a.className=o,a.textContent=t,a},Ka=(e,o)=>{const t=document.createElement("button");return t.type="button",t.textContent=e,t.onclick=o,t};function Bl(e){const o=Je("style");o.textContent=`
.census-open{position:fixed;left:50%;top:94px;transform:translateX(-50%);padding:7px 15px!important;border-radius:20px;z-index:5;font-size:12px!important}.census-open[hidden]{display:none}
.census-dialog{width:min(1020px,calc(100vw - 32px));max-height:calc(100dvh - 40px);padding:clamp(16px,3vw,34px);border:1px solid #49536a;border-radius:22px;background:#0d1320;color:#e8edf7;box-shadow:0 28px 100px #000b;font:14px/1.5 system-ui,sans-serif;overflow:auto;overscroll-behavior:contain}.census-dialog::backdrop{background:#030611ba;backdrop-filter:blur(7px)}
.census-dialog button{font:inherit;color:inherit;background:#182438;border:1px solid #41516e;border-radius:999px;padding:8px 14px;cursor:pointer}.census-dialog button:hover,.census-dialog button:focus-visible{border-color:#b8d6ff}.census-dialog button:disabled{opacity:.5;cursor:default}.census-top{display:flex;align-items:flex-start;justify-content:space-between;gap:14px}.census-eyebrow{letter-spacing:.16em;text-transform:uppercase;font-size:10px;color:#a8bcd5}.census-dialog h1{font-size:clamp(24px,4vw,36px);line-height:1.13;margin:6px 0 4px;letter-spacing:-.03em}.census-sub{color:#a8b6c9;font-size:13px;margin:0 0 15px}.census-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:17px 0 9px}.census-stat{padding:10px 12px;border:1px solid #334056;border-radius:10px}.census-stat strong{font-size:24px;display:block;font-variant-numeric:tabular-nums;line-height:1.1}.census-stat span{font-size:11px;color:#a8b6c9}.census-bar{display:flex;height:7px;overflow:hidden;border-radius:5px;background:#26344a;margin:0 0 8px}.census-bar i{display:block;transform-origin:left;animation:census-grow .65s ease both}.census-bar i:nth-child(1){background:#81c9ae}.census-bar i:nth-child(2){background:#dc9789}.census-bar i:nth-child(3){background:#6b7b95}.census-note{color:#a8b6c9;font-size:12px}.census-lead{margin:19px 0;padding:17px 19px;border-left:3px solid #b5cbe6;background:#141e2e;border-radius:0 12px 12px 0}.census-lead p{margin:5px 0 0;font-size:17px}.census-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:15px 0}.census-actions .census-voice{background:#dce7f8;color:#142034;border-color:#dce7f8;font-weight:600}.census-voice-status{font-size:12px;color:#a8b6c9}.census-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;margin:13px 0 20px}.census-goal{border:1px solid #334056;background:#111b2a;padding:15px;border-radius:12px;animation:census-in .35s ease both;min-width:0}.census-goal:first-child{grid-column:1/-1}.census-goal h3{margin:5px 0 8px;font-size:16px;line-height:1.35}.census-goal .census-status{color:#b8c5d6;text-transform:uppercase;font-size:10px;letter-spacing:.1em}.census-progress{font-size:17px;font-weight:600;margin:8px 0 11px;color:#e2ebfb}.census-goal p{margin:6px 0;overflow-wrap:anywhere}.census-goal b{color:#b6c9e0;font-size:11px;display:block}.census-dialog details{border-top:1px solid #334056;margin-top:12px;padding-top:10px}.census-dialog summary{cursor:pointer;color:#c3d6ed;font-size:13px}.census-dialog h2{font-size:17px;margin:20px 0 8px}.census-decisions{padding-left:23px;margin:8px 0 16px}.census-decisions li{padding:4px 0}.census-report{white-space:pre-wrap;overflow-wrap:anywhere;color:#cbd6e6;font-size:13px;line-height:1.55}.census-footer{margin-top:19px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}@keyframes census-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}@keyframes census-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}@media(max-width:620px){.census-grid{grid-template-columns:1fr}.census-stats{gap:5px}.census-stat{padding:7px}.census-stat strong{font-size:20px}}@media(prefers-reduced-motion:reduce){.census-goal,.census-bar i{animation:none}}
`,document.head.append(o);const t=document.createElement("dialog");t.className="census-dialog",t.setAttribute("aria-label",Ke("Census · Jahreszielübersicht","Think · Overview of the year goals")),document.body.append(t);const a=Ka(Ke("Census · Lage ansehen","Think · View the situation"),()=>{t.open||(D(),t.showModal())});a.className="census-open",a.hidden=!0,e.append(a);let n=null,s=null,r="",i="",l=0,d=!1,h=new Set,v=null,x=null,u="",m=!1,p=null,k=null;function Y(){x?.abort(),x=null,v?.pause(),v=null,u&&URL.revokeObjectURL(u),u="",m=!1,p&&(p.textContent=c("Vortrag anhören","Listen to the report"))}t.addEventListener("close",Y),t.addEventListener("cancel",Y);function U(B){return B.split("**Lage auf einen Blick**")[0].replace(/^\*\*Mein Vortrag[^\n]*\n/m,"").replace(/\*\*/g,"").replace(/`/g,"").trim()}async function I(){if(m){Y(),k&&(k.textContent=c("Angehalten","Paused"));return}if(!r)return;m=!0;const B=new AbortController;x=B,p&&(p.textContent=c("Vortrag stoppen","Stop the report"));const F=[];for(const P of U(r).split(/\n\s*\n/)){if(!P.trim())continue;const f=F.at(-1);f&&f.length+P.length<1100?F[F.length-1]+=`

`+P:F.push(P)}try{for(let P=0;P<F.length&&!B.signal.aborted;P++){k&&(k.textContent=c(`Vortrag · ${P+1}/${F.length}`,`Report · ${P+1}/${F.length}`));const f=await fetch("/api/tts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:F[P],fast:!0,nodeId:"regierung"}),signal:B.signal});if(f.status!==200)throw Error(c("Sprachausgabe nicht verfügbar. Der Originalvortrag ist unten lesbar.","Voice output not available. The original report can be read below."));const b=await f.blob();if(B.signal.aborted)break;u=URL.createObjectURL(b);const T=v=new Audio(u);await new Promise((H,O)=>{T.onended=()=>H(),T.onpause=()=>H(),T.onerror=()=>O(Error(c("Audio konnte nicht abgespielt werden.","The audio could not be played."))),T.play().catch(O)}),v===T&&(v=null,URL.revokeObjectURL(u),u="")}!B.signal.aborted&&k&&(k.textContent=c("Vortrag beendet","Report finished"))}catch(P){!B.signal.aborted&&k&&(k.textContent=String(P.message))}finally{x===B&&Y()}}function D(){if(!n)return;const B=Object.values(n.done??{}),F=B.filter(Ee=>Ee==="ok"||Ee==="unverändert").length,P=B.filter(Ee=>Ee==="fehler").length,f=B.filter(Ee=>Ee==="übersprungen").length,b=B.length,T=Je("div","census-top"),H=Je("div");H.append(Je("div","census-eyebrow",Ke("Census / Jahresplan","Think / Year plan")),Je("h1","",c("Die Lage der Galaxie","The state of the galaxy")),Je("p","census-sub",s?c(`Regierungspräsident · Stand ${s.stand}`,`President of the government · as of ${s.stand}`):c("Ergebnisse der letzten Denkrunde","Results of the last thinking round"))),T.append(H,Ka(c("Schließen","Close"),()=>t.close()));const O=Je("div","census-stats");for(const[Ee,E]of[[c("Befragt","Asked"),b],[c("Berichte","Reports"),F],[c("Fehler","Errors"),P],[c("Übersprungen","Skipped"),f]]){const w=Je("div","census-stat");w.append(Je("strong","",String(E)),Je("span","",Ee)),O.append(w)}const _=Je("div","census-bar");for(const Ee of[F,P,f]){const E=Je("i");E.style.width=(b?Ee/b*100:0)+"%",_.append(E)}if(t.replaceChildren(T,O,_,Je("div","census-note",P?c(`${P} Berichte fehlen. Die Lage ist deshalb nicht vollständig.`,`${P} reports are missing. The picture is therefore not complete.`):Ke("Status der gespeicherten Census-Läufe.","Status of the saved Think runs."))),r){const Ee=Je("div","census-lead");Ee.append(Je("div","census-eyebrow",c("persönlicher Befund","personal findings")),Je("p","",U(r).split(/\n\s*\n/)[0])),t.append(Ee);const E=Je("div","census-actions");p=Ka(c("Vortrag anhören","Listen to the report"),()=>void I()),p.className="census-voice",k=Je("span","census-voice-status",c("Originalvortrag · Stimme des Präsidenten","Original report · voice of the president")),E.append(p,k),t.append(E)}if(s?.ziele?.length){t.append(Je("h2","",c("Jahresziele · Ergebnis statt Beschäftigung","Year goals · results, not busyness")));const Ee=Je("div","census-grid");for(const[E,w]of s.ziele.entries()){const y=Je("article","census-goal");y.style.animationDelay=Math.min(E*65,300)+"ms",y.append(Je("div","census-status",w.status),Je("h3","",w.ziel),Je("div","census-progress",w.fortschritt??c("Fortschritt nicht messbar","Progress not measurable")));const M=(L,R,ie)=>{const me=Je("p");me.append(Je("b","",R),document.createTextNode(ie||c("Nicht belegt","No evidence"))),L.append(me)};M(y,c("Nachweis","Evidence"),w.ergebnisbeleg),M(y,c("Arbeit / Verantwortung","Work / responsibility"),w.aktivitaet),M(y,c("Nächste Entscheidung","Next decision"),w.naechste_entscheidung);const V=document.createElement("details");V.append(Je("summary","",c("Meilenstein, Blocker & Kurskorrektur","Milestone, blocker & course correction"))),M(V,c("Meilenstein","Milestone"),w.meilenstein),M(V,"Blocker",w.blocker),M(V,c("Empfohlene Kurskorrektur","Recommended course correction"),w.kurskorrektur),y.append(V),Ee.append(y)}t.append(Ee)}else t.append(Je("p","census-note",i||Ke("Für diesen Census liegt noch keine verknüpfte präsidiale Jahreszielauswertung vor.","For this Think round there is no linked presidential review of the year goals yet.")));if(r){const Ee=r.match(/\*\*Deine Entscheidungen[^\n]*\*\*\s*([\s\S]*?)(?=\n\s*\*\*|$)/)?.[1];if(Ee){const w=Je("ol","census-decisions");for(const y of Ee.split(`
`).filter(M=>/^\d+\.\s/.test(M.trim())))w.append(Je("li","",y.replace(/^\s*\d+\.\s*/,"")));t.append(Je("h2","",c("Entscheidungen nach Priorität","Decisions by priority")),w)}const E=document.createElement("details");E.append(Je("summary","",c("Vollständiger Originalvortrag","Full original report")),Je("div","census-report",r)),t.append(E)}const ce=Je("div","census-footer");ce.append(Je("div","census-note",c("Diese Ansicht startet keine Bots und erteilt keine Freigaben.","This view starts no bots and gives no approvals.")),Ka(c("Zurück zur Galaxie","Back to the galaxy"),()=>t.close())),t.append(ce)}async function S(B){const F=B?.phase==="lage"&&(!B.kind||B.kind==="ping");if(a.hidden=!F,!F||!B||(n?.id!==B.id?(Y(),n=B,s=null,r="",i="",l=0):n=B,d||s||Date.now()-l<15e3))return;d=!0,l=Date.now();const P=B.id;try{const f=await fetch("/api/state");if(!f.ok)throw Error(Ke("Census-Zustand nicht erreichbar","Think state not reachable"));const b=await f.json(),T=b.ping?.id===P?b.ping?.briefing:void 0;if(!T)return;const H=(b.botMessages??[]).find(ce=>ce.runId===T.runId&&ce.kind==="antwort"&&ce.from===T.nodeId),O=await fetch("/api/node-file?id="+encodeURIComponent(T.nodeId)+"&path="+encodeURIComponent(T.path));if(!O.ok)throw Error(c("Jahresziel-Datei nicht verfügbar","Year goals file not available"));const _=JSON.parse(await O.text());if(!Array.isArray(_.ziele))throw Error(c("Jahresziel-Datei ungültig","Year goals file invalid"));if(n?.id!==P)return;if(s=_,r=H?.text??"",i="",!h.has(P)){h.add(P);let ce=!1;try{ce=sessionStorage.getItem("mind-census-seen:"+P)==="1",sessionStorage.setItem("mind-census-seen:"+P,"1")}catch{}!ce&&!t.open?(D(),t.showModal()):t.open&&D()}}catch(f){i=f.message,t.open&&D()}finally{d=!1}}return{update:S}}const _t=e=>440*Math.pow(2,(e-69)/12),K0=(e,o,t)=>{const a=Math.max(0,Math.min(1,(t-e)/(o-e)));return a*a*(3-2*a)},At=1.05,yl=4*At,Yn=[[{bass:37,arp:[56,61,64]},{bass:37,arp:[56,61,64]}],[{bass:35,arp:[56,61,64]},{bass:35,arp:[56,61,64]}],[{bass:33,arp:[57,61,64]},{bass:30,arp:[57,62,66]}],[{bass:32,arp:[56,60,66]},{bass:32,arp:[56,60,63]}],[{bass:37,arp:[56,61,64]},{bass:37,arp:[56,61,64]}],[{bass:36,arp:[56,60,66]},{bass:36,arp:[56,60,66]}],[{bass:37,arp:[56,61,64]},{bass:33,arp:[57,61,66]}],[{bass:32,arp:[56,61,63]},{bass:32,arp:[56,60,63]}]],Za=[[[0,.75,68],[.75,.25,68],[1,3,68]],[[0,.75,68],[.75,.25,68],[1,1,68],[2,2,69]],[[0,1.5,69],[1.5,.5,68],[2,2,66]],[[0,2,68],[2,1,66],[3,1,63]],[[0,.75,64],[.75,.25,64],[1,3,64]],[[0,.75,66],[.75,.25,66],[1,3,66]],[[0,2,64],[2,2,69]],[[0,2,68],[2,2,63]]],kl=[1,3,4,6,8,9,12].map(e=>e%12),Z0=e=>kl.includes((e%12+12)%12),Pn={pedal:[0,.14],arp:[.08,.3],strings:[.22,.45],melody:[.38,.6],counter:[.52,.74],organ:[.66,.88],pulse:[.82,1]};class El{constructor(o,t){this.ctx=o;const a=o;this.master=a.createGain(),this.master.gain.value=0;const n=a.createBiquadFilter();n.type="lowpass",n.frequency.value=5200,n.Q.value=.3,this.master.connect(n),n.connect(t);for(const i of Object.keys(Pn)){const l=a.createGain();l.gain.value=0,l.connect(this.master),this.layer[i]=l,this.level[i]=0}this.vib=a.createOscillator(),this.vib.frequency.value=4.6,this.vibDepth=a.createGain(),this.vibDepth.gain.value=3.5,this.vib.connect(this.vibDepth),this.vib.start();const s=Math.floor(a.sampleRate*.25);this.noise=a.createBuffer(1,s,a.sampleRate);const r=this.noise.getChannelData(0);for(let i=0;i<s;i++)r[i]=(Math.random()*2-1)*Math.pow(1-i/s,6)}master;layer={};level={};near=0;nextBeat=0;beat=0;running=!1;counterNote=61;vib;vibDepth;noise;update(o,t){const a=this.ctx,n=a.currentTime;this.near+=(Math.max(0,Math.min(1,o))-this.near)*.04;const s=t&&this.near>.01;this.master.gain.setTargetAtTime(s?.9*K0(0,.06,this.near):0,n,s?1.2:.8);for(const r of Object.keys(Pn)){const[i,l]=Pn[r],d=s?K0(i,l,this.near):0;Math.abs(d-this.level[r])>.004&&(this.layer[r].gain.setTargetAtTime(d,n,1.6),this.level[r]=d)}if(!(!s&&(this.running&&this.master.gain.value<.002&&(this.running=!1),!this.running)))for(this.running||(this.running=!0,this.nextBeat=n+.15);this.nextBeat<n+.6;)this.scheduleBeat(this.nextBeat,this.beat++),this.nextBeat+=At}on(o){return this.level[o]>.01}scheduleBeat(o,t){const a=Math.floor(t/4)%Yn.length,n=t%4,s=Yn[a][n<2?0:1],r=Math.floor(t/(4*Yn.length));if(this.on("pedal")&&n%2===0&&this.organ(_t(s.bass),o,At*2.05,this.layer.pedal,[[.5,.5],[1,.38],[2,.12],[3,.05]],.11,.35),this.on("arp")&&s.arp.forEach((i,l)=>this.keys(_t(i),o+l*At/3,At*1.6,(l===0?.05:.042)*(n===0&&l===0?1.15:1),[-.25,0,.25][l])),this.on("strings")&&n%2===0&&[s.bass+12,...s.arp.map(l=>l+(r%2?12:0))].forEach((l,d)=>this.strings(_t(l),o,At*2.2,.018/(1+d*.15),[-.5,-.2,.15,.45][d]??0)),this.on("melody")&&n===0){const i=r%3===2?12:0;for(const[l,d,h]of Za[a])this.lead(_t(h+i),o+l*At,d*At,.05,i?.15:-.1)}if(this.on("counter")){const i=s.arp.map(x=>x-12).concat(s.arp),l=(Za[a][0]?.[2]??68)>=(Za[(a+7)%8][0]?.[2]??68),d=i.reduce((x,u)=>Math.abs(u-this.counterNote)<Math.abs(x-this.counterNote)&&(l?u<=this.counterNote:u>=this.counterNote)?u:x,i[0]),h=d>this.counterNote?1:d<this.counterNote?-1:0;let v=this.counterNote+h;for(;h&&!Z0(v);)v+=h;if(this.lead(_t(this.counterNote),o,At*.5,.028,.35,"counter"),this.lead(_t(h?v:d),o+At*.5,At*.5,.024,.35,"counter"),this.counterNote=h?Math.abs(d-v)<=2?d:v+h:d,Z0(this.counterNote)||(this.counterNote=d),(this.counterNote<49||this.counterNote>68)&&(this.counterNote=s.arp[1]-(this.counterNote>68?12:0)),r%2===1&&n===2)for(const[x,u,m]of Za[a])x<2&&this.lead(_t(m-7),o+x*At,Math.min(u,2)*At,.026,-.4,"counter")}if(this.on("organ")&&n%2===0&&[s.bass+12,s.arp[0],s.arp[1],s.arp[2]].forEach((l,d)=>this.organ(_t(l),o,At*2.1,this.layer.organ,[[.5,.3],[1,.45],[2,.3],[3,.12],[4,.1],[6,.05],[8,.035]],.035,.9,[-.3,-.1,.1,.3][d])),this.on("pulse")){const i=s.arp[2]+12;this.organ(_t(i),o,At*.8,this.layer.pulse,[[1,.5],[2,.25],[4,.08]],n===0?.03:.022,.03,.2),this.organ(_t(s.arp[0]+12),o,At*.8,this.layer.pulse,[[1,.5],[2,.25]],.02,.03,-.2),this.tick(o,n===0?.05:.03),n===0&&this.organ(_t(s.bass),o,yl,this.layer.pulse,[[.5,.6],[1,.3]],.05,1.8)}}organ(o,t,a,n,s,r,i=.08,l=0){const d=this.ctx,h=d.createGain(),v=d.createStereoPanner();v.pan.value=l,h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(r,t+i),h.gain.setValueAtTime(r,t+Math.max(i,a-.3)),h.gain.linearRampToValueAtTime(0,t+a+.35);for(const[x,u]of s){const m=d.createOscillator(),p=d.createGain();m.frequency.value=o*x,m.detune.value=x*37%5-2,p.gain.value=u,m.connect(p),p.connect(h),m.start(t),m.stop(t+a+.4)}h.connect(v),v.connect(n)}keys(o,t,a,n,s){const r=this.ctx,i=r.createGain(),l=r.createBiquadFilter(),d=r.createStereoPanner();d.pan.value=s,l.type="lowpass",l.frequency.setValueAtTime(o*6,t),l.frequency.exponentialRampToValueAtTime(o*1.6,t+a),i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(n,t+.008),i.gain.exponentialRampToValueAtTime(n*.35,t+.5),i.gain.exponentialRampToValueAtTime(1e-4,t+a);for(const[h,v,x]of[["triangle",1,1],["sine",2,.25],["sine",3.01,.06]]){const u=r.createOscillator(),m=r.createGain();u.type=h,u.frequency.value=o*v,m.gain.value=x,u.connect(m),m.connect(l),u.start(t),u.stop(t+a+.05)}l.connect(i),i.connect(d),d.connect(this.layer.arp)}strings(o,t,a,n,s){const r=this.ctx,i=r.createGain(),l=r.createBiquadFilter(),d=r.createStereoPanner();d.pan.value=s,l.type="lowpass",l.frequency.value=Math.min(2600,o*4),l.Q.value=.5,i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(n,t+1.3),i.gain.setValueAtTime(n,t+a-.2),i.gain.linearRampToValueAtTime(0,t+a+1.4);for(const h of[-7,0,6]){const v=r.createOscillator();v.type="sawtooth",v.frequency.value=o,v.detune.value=h,this.vibDepth.connect(v.detune),v.connect(l),v.start(t),v.stop(t+a+1.5)}l.connect(i),i.connect(d),d.connect(this.layer.strings)}lead(o,t,a,n,s,r="melody"){const i=this.ctx,l=i.createGain(),d=i.createStereoPanner();d.pan.value=s;const h=Math.min(.12,a*.3);l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(n,t+h),l.gain.setValueAtTime(n*.9,t+Math.max(h,a-.08)),l.gain.linearRampToValueAtTime(0,t+a+.25);for(const[v,x]of[[1,1],[2,.28],[3,.08]]){const u=i.createOscillator(),m=i.createGain();u.frequency.value=o*v,this.vibDepth.connect(u.detune),m.gain.value=x,u.connect(m),m.connect(l),u.start(t),u.stop(t+a+.3)}l.connect(d),d.connect(this.layer[r])}tick(o,t){const a=this.ctx,n=a.createBufferSource(),s=a.createBiquadFilter(),r=a.createGain();n.buffer=this.noise,s.type="bandpass",s.frequency.value=2400,s.Q.value=6,r.gain.value=t,n.connect(s),s.connect(r),r.connect(this.layer.pulse),n.start(o)}}const q0="/universe/horizon/",j0=(e,o,t)=>{const a=Math.max(0,Math.min(1,(t-e)/(o-e)));return a*a*(3-2*a)},Ts=new Float32Array(32).map((e,o)=>Math.sin(o/31*Math.PI/2)),Ql=Ts.slice().reverse();class Cl{constructor(o){this.ctx=o}ready=!1;set={};async load(){const o=await(await fetch(q0+"manifest.json")).json();await Promise.all(Object.values(o).flat().map(async t=>{const a=await fetch(q0+t.file);t.buf=await this.ctx.decodeAudioData(await a.arrayBuffer())})),this.set=o,this.ready=!0}play(o,t,a,n,s,r,i={}){const l=this.set[o];if(!l?.length)return;let d=l[0];for(const B of l)Math.abs(B.midi-t)<Math.abs(d.midi-t)&&(d=B);const h=this.ctx,v=d.buf,x=Math.pow(2,(t-d.midi)/12),u=i.attack??.03,m=i.release??.8,p=a+n+m,k=h.createGain();if(k.gain.setValueAtTime(0,a),k.gain.linearRampToValueAtTime(s,a+u),k.gain.setValueAtTime(s,Math.max(a+u,a+n)),k.gain.linearRampToValueAtTime(0,p),i.pan){const B=h.createStereoPanner();B.pan.value=i.pan,k.connect(B),B.connect(r)}else k.connect(r);const Y=d.loop[0],U=v.duration-.05,I=.5;let D=a,S=0;for(let B=0;B<12&&D<p;B++){const F=h.createBufferSource(),P=h.createGain(),f=(U-S)/x,b=D+f-I;F.buffer=v,F.playbackRate.value=x,B>0&&P.gain.setValueCurveAtTime(Ts,D,I);const T=f>2*I+.05&&b<p;if(T&&P.gain.setValueCurveAtTime(Ql,b,I),F.connect(P),P.connect(k),F.start(D,S),F.stop(Math.min(p,D+f)+.02),!T)break;D=b,S=Y}}}const eo=1.5,We=4*eo,Ml=[{bass:37,chord:[49,56,61,64]},{bass:35,chord:[47,56,61,64]},{bass:33,chord:[45,57,61,64]},{bass:32,chord:[44,56,61,64]},{bass:37,chord:[49,56,61,64]},{bass:33,chord:[45,57,61,66]},{bass:38,chord:[50,57,62,66]},{bass:32,chord:[44,56,60,63]}],X0=[[[0,1.5,68],[1.5,.5,68],[2,2,68]],[[0,1.5,68],[1.5,.5,68],[2,2,69]],[[0,2,68],[2,2,66]],[[0,3,64],[3,1,63]],[[0,1.5,64],[1.5,.5,64],[2,2,64]],[[0,1.5,66],[1.5,.5,66],[2,2,68]],[[0,2,69],[2,1,68],[3,1,66]],[[0,4,68]]],Dl=[[[1,1,61],[2,1,63],[3,1,64]],[[0,2,64],[2,1,61],[3,1,59]],[[0,2,61],[2,2,64]],[[0,2,61],[2,2,56]],[[1,1,56],[2,1,59],[3,1,61]],[[0,2,61],[2,2,57]],[[0,2,62],[2,2,57]],[[0,2,63],[2,2,60]]],Il=[1,2,3,2,1,2,3,2],Ia=[{name:"organ",bars:8,clock:!0},{name:"oboe",bars:8,clock:!0},{name:"high",bars:8,clock:!1},{name:"duet",bars:8,clock:!0},{name:"presto",bars:8,clock:!1},{name:"tutti",bars:8,clock:!1},{name:"fade",bars:8,clock:!0},{name:"deep",bars:4,clock:!0},{name:"oboe2",bars:8,clock:!0},{name:"tutti2",bars:4,clock:!1},{name:"still",bars:4,clock:!0}],$0=Ia.map((e,o)=>Ia.slice(0,o).reduce((t,a)=>t+a.bars,0)),Fl=Ia.reduce((e,o)=>e+o.bars,0),Hn={core:[0,.15],clock:[.12,.35],more:[.3,.6],tutti:[.6,.9]},Sl=(e,o)=>{let t=e-12;for(const a of o)for(let n=-24;n<=24;n+=12){const s=a+n;s<=e-3&&s>t&&(t=s)}return t};class Ul{constructor(o,t){this.ctx=o;const a=o;this.master=a.createGain(),this.master.gain.value=0,this.master.connect(t);for(const r of Object.keys(Hn)){const i=a.createGain();i.gain.value=0,i.connect(this.master),this.layer[r]=i,this.level[r]=0}const n=Math.floor(a.sampleRate*1.2);this.noise=a.createBuffer(1,n,a.sampleRate);const s=this.noise.getChannelData(0);for(let r=0;r<n;r++)s[r]=Math.random()*2-1;this.sampler=new Cl(a),this.loaded=this.sampler.load().catch(r=>console.warn("event horizon: samples not loaded",r))}master;layer={};level={};near=0;nextBeat=0;beat=0;running=!1;noise;sampler;loaded;update(o,t){const a=this.ctx,n=a.currentTime;this.near+=(Math.max(0,Math.min(1,o))-this.near)*.04;const s=t&&this.near>.01&&this.sampler.ready;this.master.gain.setTargetAtTime(s?.95*j0(0,.06,this.near):0,n,s?1.5:.9);for(const r of Object.keys(Hn)){const[i,l]=Hn[r],d=s?j0(i,l,this.near):0;Math.abs(d-this.level[r])>.004&&(this.layer[r].gain.setTargetAtTime(d,n,2),this.level[r]=d)}if(!(!s&&(this.running&&this.master.gain.value<.002&&(this.running=!1),!this.running)))for(this.running||(this.running=!0,this.nextBeat=n+.15);this.nextBeat<n+.8;)this.scheduleBeat(this.nextBeat,this.beat++),this.nextBeat+=eo}on(o){return this.level[o]>.01}p(o,t,a,n,s,r,i){this.on(r)&&this.sampler.play(o,t,a,n,s,this.layer[r],i)}melody(o,t,a,n,s,r,i=-.1){for(const[l,d,h]of X0[a])this.p(o,h+t,n+l*eo,(a===7?4.4:d*.97)*eo,s,r,{attack:.08,release:a===7?1.6:.6,pan:i})}counter(o,t,a,n){for(const[s,r,i]of Dl[o])this.p("viola",i,t+s*eo,r*eo*1.02,a,n,{attack:.18,release:.9,pan:.35})}figure(o,t,a,n,s){for(let r=0;r<2;r++){const i=Il[a*2+r];this.p("organ",o.chord[i]+12,t+r*eo/2,eo/2*.9,n,s,{attack:.03,release:.35,pan:i===3?.3:i===1?-.3:0})}}chord(o,t,a,n,s=0,r=We){o.chord.forEach((i,l)=>this.p("organ",i+s,t,r,a/(1+l*.12),n,{attack:.6,release:1.2,pan:[-.35,-.1,.1,.35][l]}))}scheduleBeat(o,t){const a=Math.floor(t/4)%Fl,n=t%4,s=n===0;let r=0;for(;a>=$0[r]+Ia[r].bars;)r++;const i=Ia[r],l=a-$0[r],d=i.bars===4?l+4:l,h=Ml[d];switch(i.clock&&!(i.name==="organ"&&l<4)&&this.tick(o,s?.06:.04),i.name){case"organ":s&&this.p("pedal",h.bass,o,We,.26,"core",{attack:1.5,release:1.5}),this.figure(h,o,n,.07*Math.min(1,.5+l/8),"core"),s&&l>=4&&this.chord(h,o,.05,"more");break;case"oboe":s&&(this.melody("oboe",0,d,o,.42,"core"),this.chord(h,o,.06,"core"),this.p("pedal",h.bass,o,We,.18,"more",{attack:1.5,release:1.5})),s&&l%2===0&&this.p("cello",h.bass+12,o,We*2,.05,"more",{attack:3,release:2.5,pan:-.3});break;case"high":{if(!s||l%2)break;const v={attack:We*.95,release:We*.9};this.p("violin",h.chord[3]+12,o,We*1.1,.085,"core",{...v,pan:.3}),this.p("violin",h.chord[2]+12,o+.3,We*1.1,.06,"more",{...v,pan:-.15}),this.p("viola",h.chord[1],o,We*1.1,.06,"more",{...v,pan:-.35}),this.p("pedal",h.bass,o,We*2,.12,"core",{attack:3,release:2.5});break}case"duet":s&&(this.melody(l<4?"clarinet":"flute",l<4?0:12,d,o,l<4?.38:.34,"core",l<4?-.15:.15),this.p("pedal",h.bass,o,We,.16,"core",{attack:1.5,release:1.5})),this.figure(h,o,n,.05,"more"),s&&l%2===0&&this.p("viola",h.chord[1],o,We*2,.04,"more",{attack:3,release:2,pan:.35});break;case"presto":{const v=new Set(h.chord.map(I=>I%12)),x=[];for(let I=h.bass+12;x.length<24;I++)v.has(I%12)&&x.push(I);const u=.55+l/14,m=eo/4,p=I=>{const D=Math.sin(t*12.9898+I*78.233)*43758.5453;return D-Math.floor(D)},k=I=>I<55?"cello":I<67?"viola":"violin",Y=(I,D,S,B,F)=>{this.p(k(I),I,D,S,B,"core",{attack:.025,release:.55,pan:F}),this.p(`${k(I)}S`,I,D,.2,B*.3,"core",{attack:.005,release:.2,pan:F})},U=(I,D,S=0)=>I.forEach(([B,F,P],f)=>Y(x[P],o+B*m+(p(f)-.5)*.024+(f===0?S:0),F*m*1.2,D*(.9+p(f+7)*.2),(B-1.5)*.15));if(l<6){const I=l+n;l%2===1&&n===3?U([[0,1,I],[1,3.8,I+2]],.11*u):U([[0,1,I],[1,1,I+1],[2,1,I+2],[3,1,I+3]],.11*u,n===0&&l>0&&l%2===0?.12:0)}else if(l===6)n<2?U([[0,1,6+n],[1,1,7+n],[2,1,8+n],[3,1,9+n]],.13):U([[0,2,9+(n-2)*2],[2,n===3?3:2,10+(n-2)*2]],.14);else if(s){const I={attack:1.2,release:2.5};this.p("violin",h.chord[3]+12,o,We*1.05,.13,"core",{...I,pan:.3}),this.p("violin",h.chord[1]+12,o,We*1.05,.1,"core",{...I,pan:-.1}),this.p("viola",h.chord[2],o,We*1.05,.1,"core",{...I,pan:-.35}),this.p("cello",h.bass+12,o,We*1.05,.12,"core",{...I,pan:-.2}),this.p("pedal",h.bass,o,We,.25,"tutti",{attack:1.5,release:2}),this.chord(h,o,.06,"tutti");for(const[D,S]of[[h.chord[0],-.25],[h.chord[1],.25]])this.p("horn",D,o+.4,We*.95,.12,"tutti",{attack:1.5,release:1.5,pan:S})}s&&l<7&&(this.p("pedal",h.bass,o,We,.14*u,"more",{attack:1,release:1}),l>=4&&this.chord(h,o,.05,"more"));break}case"tutti":if(!s)break;this.melody("cello",-12,d,o,.42,"core",-.2),this.chord(h,o,.07,"core"),this.melody("horn",-12,d,o,.34,"tutti",.2),this.melody("violin",12,d,o,.16,"tutti",.1),this.counter(d,o,.15,"more"),this.p("pedal",h.bass,o,We,.28,"more",{attack:.8,release:1.5}),this.chord(h,o,.07,"tutti",-12),this.p("violin",h.chord[2]+12,o,We,.05,"tutti",{attack:1,release:1.5,pan:.4});for(const[v,x]of[[h.chord[0],-.25],[h.chord[1],.25]])this.p("horn",v,o+.2,We*.95,.12,"tutti",{attack:1,release:1,pan:x});l%2===0&&this.p("bass",h.bass,o,We*2,.09,"tutti",{attack:1.5,release:2});break;case"fade":if(!s)break;this.melody(l<4?"horn":"cello",-12,d,o,l<4?.36:.4,"core",l<4?.15:-.15),this.p("pedal",h.bass,o,We,.2*(1-l/12),"core",{attack:1.5,release:1.5}),this.chord(h,o,.045*(1-l/10),"more");break;case"deep":if(!s||l%2)break;this.p("cello",h.bass+12,o,We*1.7,.07,"core",{attack:We*.7,release:3,pan:-.25}),this.p("cello",h.chord[1],o+.5,We*1.7,.05,"core",{attack:We*.8,release:3,pan:.25}),this.p("bass",h.bass,o,We*1.7,.06,"more",{attack:We*.8,release:3});break;case"oboe2":if(!s)break;if(this.melody("oboe",0,d,o,.4,"core",-.15),l>=2)for(const[v,x,u]of X0[d])this.p("clarinet",Sl(u,h.chord),o+v*eo,(d===7?4.4:x*.97)*eo,.24,"more",{attack:.12,release:.8,pan:.3});this.chord(h,o,.05,"core"),this.p("pedal",h.bass,o,We,.15,"core",{attack:1.5,release:1.5});break;case"tutti2":if(!s)break;this.melody("violin",12,d,o,.2,"core",.1),this.melody("flute",12,d,o,.22,"more",-.2),this.counter(d,o,.14,"more"),this.chord(h,o,.07,"core"),this.chord(h,o,.06,"tutti",-12),this.p("pedal",h.bass,o,We,.28,"tutti",{attack:.8,release:1.5});for(const[v,x]of[[h.chord[0],-.25],[h.chord[1],.25]])this.p("horn",v,o+.2,We*.95,.13,"tutti",{attack:1,release:1,pan:x});break;case"still":if(!s)break;this.p("pedal",h.bass,o,We,.16*(1-l/6),"core",{attack:1.5,release:2}),l<2&&this.chord(h,o,.04,"core");break}}tick(o,t){if(!this.on("clock"))return;const a=this.ctx,n=a.createBufferSource(),s=a.createBiquadFilter(),r=a.createGain();n.buffer=this.noise,s.type="bandpass",s.frequency.value=2600,s.Q.value=7,r.gain.setValueAtTime(t,o),r.gain.exponentialRampToValueAtTime(1e-4,o+.045),n.connect(s),s.connect(r),r.connect(this.layer.clock),n.start(o,Math.random()*.5),n.stop(o+.06)}}const lt=(e,o="",t="")=>{const a=document.createElement(e);return a.className=o,a.textContent=t,a};function Rl(e){const o=lt("style");o.textContent=`
.legatio-result{position:fixed;left:16px;top:125px;max-width:min(360px,calc(100vw - 32px));z-index:4;font:12px/1.45 system-ui;color:var(--text);}.legatio-result[hidden]{display:none}.legatio-result>button{padding:7px 12px!important;border-radius:20px;letter-spacing:.03em}.legatio-list{margin-top:7px;max-height:58vh;overflow:auto;background:var(--panel);border:1px solid color-mix(in srgb,var(--accent) 35%,transparent);border-radius:13px;padding:12px;backdrop-filter:blur(16px)}.legatio-list[hidden]{display:none}.legatio-list h3{margin:0 0 8px;font-size:13px;font-weight:600}.legatio-list details{border-top:1px solid #7e9bc42b;padding:8px 0}.legatio-list summary{cursor:pointer;line-height:1.55}.legatio-list p{margin:5px 0;opacity:.85;overflow-wrap:anywhere}.legatio-contact{padding:7px 0;border-bottom:1px solid #7e9bc422}.legatio-contact b{display:block;font-weight:600}.legatio-contact small{opacity:.72}.legatio-contact a{color:inherit;text-decoration:underline;opacity:.8}.legatio-levelup{position:fixed;transform:translate(-50%,-100%);pointer-events:none;text-align:center;z-index:6;max-width:min(500px,80vw);text-shadow:0 2px 9px #000,0 0 18px #000;background:transparent;color:var(--text)}.legatio-levelup[hidden]{display:none}.legatio-levelup strong{font-size:clamp(23px,3vw,38px);font-weight:550;letter-spacing:-.03em}.legatio-levelup span{display:block;font-size:13px;letter-spacing:.06em;opacity:.85}.legatio-levelup-name{margin:12px 0 0;font-size:18px;animation:legatio-float 2.4s ease both}.legatio-levelup-name small{display:block;font-size:12px;opacity:.8}@keyframes legatio-float{0%{opacity:0;transform:translateY(12px)}15%,70%{opacity:1}100%{opacity:0;transform:translateY(-13px)}}@media(prefers-reduced-motion:reduce){.legatio-levelup-name{animation:none}}`,document.head.append(o);const t=lt("div","legatio-result");t.hidden=!0;const a=document.createElement("button");a.type="button",a.setAttribute("aria-expanded","false");const n=lt("section","legatio-list");n.hidden=!0,t.append(a,n),e.append(t),a.onclick=()=>{n.hidden=!n.hidden,a.setAttribute("aria-expanded",String(!n.hidden))};const s=lt("div","legatio-levelup");s.hidden=!0,e.append(s);let r="",i=0,l=!1,d=!1,h=0;function v(p){if(!p.length)return;t.hidden=!1;const k=p[0];a.textContent=k.failed&&k.success===0?Ke("Legatio · abgebrochen","Find · cancelled"):Ke(`Legatio ${k.success}/${k.contacts.length}`,`Find ${k.success}/${k.contacts.length}`),a.title=c(`${k.success} Legaten fertig · ${k.researched} Kontakte geprüft · ${k.contacts.length} neue Vorschläge`,`${k.success} envoys done · ${k.researched} contacts checked · ${k.contacts.length} new suggestions`),n.replaceChildren(lt("h3","",Ke("Letzte Legatio-Ergebnisse","Latest Find results")));for(const[Y,U]of p.entries()){const I=document.createElement("details");I.open=Y===0;const D=new Date(U.to).toLocaleString(Aa(),{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});if(I.append(lt("summary","",c(`${D} · +${U.contacts.length} Vorschläge · ${U.researched} geprüft`,`${D} · +${U.contacts.length} suggestions · ${U.researched} checked`)),lt("p","",c(`${U.success}/${U.planned} Legaten fertig · ${U.failed} Fehler${U.outcome==="abgebrochen"?" · Abgebrochen":""}`,`${U.success}/${U.planned} envoys done · ${U.failed} errors${U.outcome==="abgebrochen"?" · Cancelled":""}`))),U.costs){const S=U.costs,B=F=>"$"+F.low.toFixed(2)+(Math.abs(F.high-F.low)>.005?"–"+F.high.toFixed(2):"");I.append(lt("p","",S.records?c(`Abo-Gegenwert ${B(S.abo)} · ${S.tokens.toLocaleString("de-DE")} Token · ${S.apiRecords?"API-Schätzung "+B(S.api):"keine API-Nutzung erfasst"}${S.unknown?" · teilweise unbekannt":""}`,`Subscription value ${B(S.abo)} · ${S.tokens.toLocaleString("en-US")} tokens · ${S.apiRecords?"API estimate "+B(S.api):"no API use recorded"}${S.unknown?" · partly unknown":""}`):c("Verbrauch nicht erfasst","Usage not recorded")))}U.errors?.length&&I.append(lt("p","",U.errors.join(" · "))),U.contacts.length||I.append(lt("p","",c("Keine neuen Kontakte in diesem Lauf.","No new contacts in this run.")));for(const S of U.contacts){const B=lt("div","legatio-contact");if(B.append(lt("b","",S.name),lt("small","",[S.skill,S.via?c("über ","via ")+S.via:""].filter(Boolean).join(" · ")||c("Skill noch offen","Skill still open"))),/^https?:\/\//i.test(S.source)){const F=document.createElement("a");F.href=S.source,F.target="_blank",F.rel="noopener noreferrer",F.textContent=c("Quelle","Source"),B.append(document.createElement("br"),F)}I.append(B)}n.append(I)}}function x(p){const k=++h;s.hidden=!1;const Y=lt("strong","",p.failed&&p.success===0?Ke("Legatio abgebrochen","Find cancelled"):c(`+${p.contacts.length} Kontakte`,`+${p.contacts.length} contacts`)),U=lt("span","",p.failed&&p.success===0?c(`${p.failed} Legaten fehlgeschlagen`,`${p.failed} envoys failed`):c(`${p.researched} geprüft · ${p.contacts.length} neue Vorschläge`,`${p.researched} checked · ${p.contacts.length} new suggestions`));s.replaceChildren(Y,U);const I=p.contacts.slice(0,5),D=S=>{if(k!==h)return;if(S>=I.length){window.setTimeout(()=>{k===h&&(s.hidden=!0)},3e3);return}const B=I[S],F=lt("div","legatio-levelup-name",B.name);F.append(lt("small","",B.skill||c("Neuer Kontaktvorschlag","New contact suggestion"))),s.querySelector(".legatio-levelup-name")?.remove(),s.append(F),window.setTimeout(()=>D(S+1),2400)};D(0)}async function u(p=!1){if(!(l||!p&&Date.now()-i<8e3)){l=!0,i=Date.now();try{const k=await fetch("/api/legatio/results");if(!k.ok)return;const Y=await k.json();if(!Array.isArray(Y)||!Y.length)return;Y[0].id!==r&&(r=Y[0].id,v(Y),(d||Date.now()-Date.parse(Y[0].to)<3e4)&&x(Y[0])),d=!0}catch{}finally{l=!1}}}function m(p,k,Y,U,I){s.hidden||(s.style.left=`${Y?Math.max(120,Math.min(U-120,p)):U/2}px`,s.style.top=`${Y?Math.max(120,Math.min(I-50,k-35)):I*.45}px`)}return{poll:u,frame:m}}const la=Math.PI*2,qa={hin:[176,214,255],zurück:[255,216,168]},ma=[255,228,188],wa=[198,232,208],Jn={ok:[196,240,214],unverändert:[170,186,210],fehler:[226,132,118],übersprungen:null},so=(e,o)=>`rgba(${e[0]},${e[1]},${e[2]},${Math.max(0,Math.min(1,o)).toFixed(3)})`,Tl={census:{root:46.25,weight:.85,thud:220,drive:2.6,open:1400,body:.85,steel:1},edictum:{root:41.2,weight:1.1,thud:170,drive:4.6,open:2300,body:1.05,steel:.7},legatio:{root:46.25,weight:.6,thud:300,drive:1.7,open:1e3,body:.6,steel:1.5}},va=[369.99,440,493.88,554.37,659.26,739.99,880,987.77,1108.73,1318.51,1479.98],_0=[[185,277.18,415.3,440,554.37],[146.83,220,369.99,554.37,659.26],[220,329.63,493.88,554.37,739.99],[164.81,246.94,369.99,415.3,493.88]];class zl{on=localStorage.getItem("mind-universe-ping-sound")!=="aus";ctx=null;out=null;lastBell=0;lastClink=0;unlock(){if(this.on){if(!this.ctx){try{this.ctx=new AudioContext}catch{return}const o=this.ctx,t=o.createGain(),a=o.createDynamicsCompressor(),n=o.createConvolver(),s=o.createGain(),r=Math.floor(o.sampleRate*6),i=o.createBuffer(2,r,o.sampleRate);for(let d=0;d<2;d++){const h=i.getChannelData(d);let v=0;for(let x=0;x<r;x++){const u=x/r;v+=(Math.random()*2-1-v)*(.5*Math.pow(1-u,2)+.03),h[x]=v*Math.pow(1-u,2.6)}}n.buffer=i,s.gain.value=.55,t.gain.value=.8,a.threshold.value=-16,a.ratio.value=5,a.attack.value=.004,a.release.value=.4;const l=o.createGain();l.gain.value=fi(),t.connect(a),t.connect(n),n.connect(s),s.connect(a),a.connect(l),l.connect(o.destination),pi(d=>{const h=o.currentTime,v=l.gain;if(typeof v.cancelAndHoldAtTime=="function")v.cancelAndHoldAtTime(h);else{const x=v.value;v.cancelScheduledValues(h),v.setValueAtTime(x,h)}v.setTargetAtTime(d,h,d<1?gi:mi)}),this.out=t}this.ctx.resume()}}toggle(){this.on=!this.on,localStorage.setItem("mind-universe-ping-sound",this.on?"an":"aus"),this.on?this.unlock():this.ctx?.suspend()}ready(){const o=this.ctx;return o&&this.out&&this.on&&o.state==="running"?o:null}tone(o,t,a,n,s=0,r="sine",i=0,l=.012,d){const h=this.ready();if(!h)return;const v=h.currentTime+i,x=h.createOscillator(),u=h.createGain(),m=h.createStereoPanner();x.type=r,x.frequency.setValueAtTime(o,v),t!==o&&x.frequency.exponentialRampToValueAtTime(t,v+n),u.gain.setValueAtTime(0,v),u.gain.linearRampToValueAtTime(a,v+l),u.gain.exponentialRampToValueAtTime(1e-4,v+n),m.pan.value=Math.max(-1,Math.min(1,s)),x.connect(u),u.connect(m),m.connect(d??this.out),x.start(v),x.stop(v+n+.05)}wave(o,t,a=1,n=[0],s=o?"edictum":"census"){const r=this.ready();if(!r)return;const i=Tl[s];s==="edictum"&&n.length===1&&(n=[0,.42]);const l=r.currentTime,d=i.root*a,h=t*.95;this.tone(d*2.2,d*.72,.9*i.weight,h,0,"sine",0,.02);const v=r.createBufferSource(),x=r.createBuffer(1,Math.floor(r.sampleRate*.6),r.sampleRate),u=x.getChannelData(0),m=r.createBiquadFilter(),p=r.createGain();for(let B=0;B<u.length;B++)u[B]=(Math.random()*2-1)*Math.pow(1-B/u.length,3);m.type="lowpass",m.frequency.value=i.thud,p.gain.value=1.1*i.weight,x.getChannelData(0),m.connect(p),p.connect(this.out);for(const B of n){const F=B?r.createBufferSource():v;F.buffer=x,F.connect(m),F.start(l+B),B&&this.tone(d*2,d*.8,.5,4,0,"sine",B,.02)}const k=r.createWaveShaper(),Y=new Float32Array(1024),U=r.createBiquadFilter(),I=r.createGain(),D=r.createOscillator(),S=r.createGain();for(let B=0;B<1024;B++){const F=B/511.5-1;Y[B]=Math.tanh(F*i.drive)}k.curve=Y,U.type="lowpass",U.Q.value=2.2,U.frequency.setValueAtTime(i.open,l),U.frequency.exponentialRampToValueAtTime(i.open*.28,l+1.2),U.frequency.exponentialRampToValueAtTime(110,l+h),I.gain.setValueAtTime(0,l),I.gain.linearRampToValueAtTime(.42*i.body,l+.05),I.gain.setValueAtTime(.42*i.body,l+1.4),I.gain.exponentialRampToValueAtTime(1e-4,l+h),D.frequency.value=.9,S.gain.value=.06,D.connect(S),S.connect(I.gain),D.start(l),D.stop(l+h);for(const[B,F,P]of[[1,-9,.5],[1,8,.5],[2,-5,.34],[2,6,.34],[3,3,.2],[4,-4,.12]]){const f=r.createOscillator(),b=r.createGain();f.type="sawtooth",f.frequency.setValueAtTime(d*B*1.06,l),f.frequency.exponentialRampToValueAtTime(d*B,l+.5),f.frequency.exponentialRampToValueAtTime(d*B*.94,l+h),f.detune.value=F,b.gain.value=P*.5,f.connect(b),b.connect(k),f.start(l),f.stop(l+h+.1)}k.connect(U),U.connect(I),I.connect(this.out);for(const[B,F,P]of[[2.76,.07,6],[5.4,.045,4.5],[8.93,.022,3],[11.34,.012,2.2]])this.tone(d*2*B,d*2*B*.985,F*i.steel,P,0,"sine",0,.006);if(s==="edictum")for(const[B,F,P]of[[82.41,.16,.5],[123.47,.12,.7],[164.81,.08,.9]])this.tone(B,B*.995,F,h*.7,-.2,"sawtooth",P,.9),this.tone(B*1.004,B,F*.8,h*.7,.2,"sawtooth",P,1.1);if(s==="legatio")for(const[B,F,P]of[[1.1,.075,-.25],[5.2,.04,.35]])this.tone(277.18,369.99,F,3.4,P,"triangle",B,1.1),this.tone(415.3,369.99,F*.8,3.6,P,"sine",B+2.6,.9),this.tone(554.37,554.37,F*.3,5,-P,"sine",B+.8,1.6)}horizon=null;horizonNear=0;horizonBus=null;blackHole(o){this.horizonNear=o;const t=this.ready();if(!t){this.horizon?.update(0,!1);return}!this.horizon&&o>.005&&(this.horizonBus=t.createGain(),this.horizonBus.gain.value=0,this.horizonBus.connect(this.out),this.horizon=localStorage.getItem("mind-horizon-song")==="1"?new El(t,this.horizonBus):new Ul(t,this.horizonBus)),this.horizonBus?.gain.setTargetAtTime(o>.005?1:0,t.currentTime,.1),this.horizon?.update(o,o>.005)}get musicState(){return{ambient:this.mus?.gain.value??0,horizon:this.horizonBus?.gain.value??0,near:this.horizonNear,context:this.ctx?.state??"none"}}mus=null;nextNote=0;nextChord=0;step=0;walk=4;lastBead=0;pad(o,t,a,n){const s=this.ready();if(!s||!this.mus)return;const r=s.currentTime+a,i=s.createGain(),l=s.createStereoPanner();l.pan.value=n,i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(t,r+5.5),i.gain.linearRampToValueAtTime(t*.7,r+12),i.gain.linearRampToValueAtTime(0,r+21);for(const[d,h,v]of[[.9985,"sine",1],[1.0015,"sine",1],[2.001,"triangle",.12]]){const x=s.createOscillator(),u=s.createGain();x.type=h,x.frequency.value=o*d,u.gain.value=v,x.connect(u),u.connect(i),x.start(r),x.stop(r+21.2)}i.connect(l),l.connect(this.mus)}music(o,t){const a=this.ready();if(!a)return;if(!this.mus){const r=a.createGain(),i=a.createBiquadFilter();r.gain.value=0,i.type="lowpass",i.frequency.value=1700,r.connect(i),i.connect(this.out),this.mus=r,this.nextChord=o+1500}if(this.mus.gain.setTargetAtTime(t?1:0,a.currentTime,1.5),!t||(o>=this.nextChord&&(this.nextChord=o+13e3+Math.random()*3e3,_0[this.step++%_0.length].forEach((r,i)=>this.pad(r,(i?.011:.006)/(1+i*.18),i*.8,[0,-.5,.5,-.2,.3][i]??0))),o<this.nextNote))return;this.nextNote=o+4500+Math.random()*7500,this.walk=Math.max(0,Math.min(va.length-1,this.walk+(Math.random()<.5?-1:1)*(1+Math.floor(Math.random()*2))));const n=va[this.walk],s=(Math.random()-.5)*.9;this.tone(n,n,.011,5,s,"sine",0,.06,this.mus),Math.random()<.4&&this.tone(n*.6674,n*.6674,.008,5,-s,"sine",.7,.08,this.mus)}bead(o,t,a,n,s){if(a-this.lastBead<130)return;this.lastBead=a;const r=Math.floor(o*97)%va.length,i=va[(r+[0,2,4][Math.floor(Math.random()*3)])%va.length],l=.03/(1+s*.07);this.tone(i,i,l,1.6,t,"sine",0,.002),this.tone(i*2.76,i*2.76,l*.2,.5,t,"sine",0,.002),n&&(this.tone(i*1.5,i*1.5,l*.8,1.4,-t,"sine",.24,.002),this.tone(i*1.5*2.76,i*1.5*2.76,l*.16,.45,-t,"sine",.24,.002))}bell(o,t,a){if(a-this.lastBell<160)return;this.lastBell=a;const n=[92.5,110,138.6,164.8,185,207.65],s=n[Math.floor(o*97)%n.length];this.tone(s,s*.98,.05,2.2,t,"sine",0,.03),this.tone(s*2.76,s*2.76,.012,1.2,t)}clink(o,t,a){if(a-this.lastClink<18)return;this.lastClink=a;const n=[1568,1760,2093,2349,2637,3136,3520,4186],s=n[Math.floor(o*211)%n.length]*(1+(o*13%1-.5)*.02);this.tone(s,s,.03,.9,t,"sine",0,.003),this.tone(s*2.4,s*2.4,.008,.35,t,"sine",0,.002)}answer(o,t,a){const n=(a?92.5:123.5)*Math.pow(1.122,Math.min(6,o)*2);this.tone(n,n*.97,.11,1.8,t,"triangle",0,.02),this.tone(n*2.76,n*2.74,.022,1.1,t)}chord(o){o.forEach((t,a)=>this.tone(t,t,.1,6,0,"triangle",a*.18,.4))}}const Vl=`#version 300 es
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
}`;function Gl(e){const o=document.createElement("canvas"),t=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;o.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none";const a=(x,u)=>{const m=t.createShader(x);if(t.shaderSource(m,u),t.compileShader(m),!t.getShaderParameter(m,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(m)??"shader");return m},n=t.createProgram();try{if(t.attachShader(n,a(t.VERTEX_SHADER,`#version 300 es
in vec2 aP; out vec2 vUv; void main() { vUv = aP * 0.5 + 0.5; gl_Position = vec4(aP, 0.0, 1.0); }`)),t.attachShader(n,a(t.FRAGMENT_SHADER,Vl)),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(n)??"link")}catch(x){return console.warn("Ping-Linse:",x),null}t.useProgram(n);const s=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,s),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);const r=t.getAttribLocation(n,"aP");t.enableVertexAttribArray(r),t.vertexAttribPointer(r,2,t.FLOAT,!1,0,0);const i=t.createTexture();t.bindTexture(t.TEXTURE_2D,i),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0);const l=x=>t.getUniformLocation(n,x),d={cam:l("uCam"),right:l("uRight"),up:l("uUp"),fwd:l("uFwd"),tan:l("uTan"),aspect:l("uAspect"),time:l("uTime"),max:l("uMax"),view:l("uView"),front:l("uFront"),tone:l("uTone")};let h=!1,v=!1;return{canvas:o,get ok(){return!v},draw(x,u,m,p,k){if(!v)try{(o.width!==e.width||o.height!==e.height)&&(o.width=e.width,o.height=e.height),t.viewport(0,0,o.width,o.height),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e);const Y=x.matrixWorld.elements;t.uniform3f(d.cam,x.position.x,x.position.y,x.position.z),t.uniform3f(d.right,Y[0],Y[1],Y[2]),t.uniform3f(d.up,Y[4],Y[5],Y[6]),t.uniform3f(d.fwd,-Y[8],-Y[9],-Y[10]),t.uniform1f(d.tan,Math.tan(x.fov*Math.PI/360)),t.uniform1f(d.aspect,x.aspect),t.uniform1f(d.time,p),t.uniform1f(d.max,m),t.uniformMatrix4fv(d.view,!1,x.matrixWorldInverse.elements),t.uniform4fv(d.front,u),t.uniform3f(d.tone,k[0]/255,k[1]/255,k[2]/255),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLES,0,3),h||(h=!0,o.style.display="block")}catch(Y){v=!0,console.warn("Ping-Linse:",Y),this.hide()}},hide(){h&&(h=!1,o.style.display="none")}}}const Wn=(e,o)=>o?[ka("edictum"),c("Chefs entscheiden und Bots arbeiten","Chiefs decide and bots work")]:e==="ultra"?[ka("legatio"),c("Bots recherchieren und finden Kontakte","Bots research and find contacts")]:e==="deep"?[c("Mandatum","Mandate"),c("jeder Bot schickt seine Bots an die Arbeit","every bot sends its bots to work")]:[ka("census"),c("Bots prüfen Fortschritt und nächste Schritte","Bots check progress and next steps")],Nl=e=>Ke(Ba[e].name,{ping:"Vox",ultra:"Find",deep:"Mandate"}[e]),Ba={ping:{name:"Vox",dur:13,fronts:[[0,1.2]],reach:1},ultra:{name:"Legatio",dur:12,fronts:[[0,1.15]],reach:1.25},deep:{name:"Mandatum",dur:16,fronts:[[0,1.25],[2.6,.8],[5.2,.55]],reach:1,later:!0}};function Ll(){const e=document.getElementById("sky"),o=document.createElement("canvas"),t=o.getContext("2d");o.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none";const a=Gl(e);e.after(o),a&&e.after(a.canvas);const n=document.createElement("style");n.textContent=`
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
@media(prefers-reduced-motion:reduce) { .vox-opt, .vox-tip { transition:none; } }`,document.head.append(n);const s=document.createElement("div"),r=document.createElement("button"),i=document.createElement("div"),l=document.createElement("div"),d=document.createElement("button");s.className="vox-ui",s.hidden=!0,r.className="vox-btn play",r.type="button",r.textContent="VOX",r.title=Ke("Vox – die Stimme: Census, Edictum oder Legatio aussenden","Vox – the voice: send out Think, Act or Find"),i.className="vox-menu",l.className="vox-line",l.style.display="none",d.className="vox-sound",d.type="button";const h={};[["census",-80,50],["edictum",0,88],["legatio",80,50]].forEach(([g,W,$],ue)=>{const re=document.createElement("button"),ke=document.createElement("span");re.type="button",re.className="vox-opt",re.textContent=ka(g),re.style.setProperty("--x",W+"px"),re.style.setProperty("--y",$+"px"),re.style.setProperty("--d",ue*.04+"s"),ke.className="vox-tip",re.append(ke),re.onclick=()=>void it(g),i.append(re),h[g]={b:re,tip:ke}});const v=document.createElement("div"),x=document.createElement("div");v.className="vox-side l",x.className="vox-side r",s.append(r,i,l,d,v,x),document.body.append(s);const u=Bl(s),m=Rl(s),p=new zl,k='<path d="M4 9.5h3l4-3.5v12l-4-3.5H4z"/>',Y=()=>{d.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${k}${p.on?'<path d="M15 9.5a3.5 3.5 0 0 1 0 5M17.6 7a7 7 0 0 1 0 10"/>':'<path d="M4 4l16 16"/>'}</svg>`,d.title=p.on?c("Ton ist an – ausschalten","Sound is on – turn off"):c("Ton ist aus – einschalten","Sound is off – turn on"),d.setAttribute("aria-label",d.title)};d.onclick=()=>{p.toggle(),Y()},Y(),p.unlock(),document.addEventListener("visibilitychange",()=>{document.hidden||p.unlock()}),window.addEventListener("focus",()=>p.unlock());const U=document.createElement("button"),I=document.createElement("button"),D=document.createElement("div");U.type=I.type="button",U.className=I.className="vox-sound",D.hidden=!0,D.style.cssText="position:fixed;top:52px;max-width:min(420px,85vw);max-height:65vh;overflow:auto;padding:14px;border:1px solid var(--accent);border-radius:12px;background:var(--panel);color:var(--text);font-size:12px;white-space:pre-wrap;z-index:30",s.append(U,I,D);const S=g=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+g+"</svg>";let B=null;const F=()=>{U.innerHTML=S(B==="night"?'<path d="M20 15A8 8 0 0 1 9 4a8 8 0 1 0 11 11Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>'),U.title=B===null?Ke("Legatio-Lesemodus nicht verfügbar","Find reading mode not available"):B==="day"?Ke("Legatio: Haiku API – auf Qwen wechseln","Find: Haiku API – switch to Qwen"):Ke("Legatio: Qwen – auf Haiku API wechseln","Find: Qwen – switch to Haiku API"),U.setAttribute("aria-label",U.title),U.disabled=B===null},P=async()=>{try{const g=await fetch("/api/legatio/reader-mode");if(!g.ok)throw Error();B=(await g.json()).mode==="night"?"night":"day"}catch{B=null}F()};F(),P(),U.onclick=async()=>{if(B){U.disabled=!0;try{if(!(await fetch("/api/legatio/reader-mode",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:B==="day"?"night":"day"})})).ok)throw Error();await P()}catch{U.title=c("Umschaltung fehlgeschlagen","Switching failed"),U.disabled=!1}}},I.innerHTML=S('<path d="M4 19h16M6 15v-4m6 4V5m6 10V9"/>'),I.title=c("KI-Verbrauch der letzten 24 Stunden","AI usage of the last 24 hours"),I.setAttribute("aria-label",I.title),I.onclick=async()=>{if(D.hidden=!D.hidden,D.hidden)return;D.textContent=c("Lade Verbrauch …","Loading usage …");const g=ue=>Math.abs(ue.high-ue.low)<.005?"$"+ue.low.toFixed(2):"$"+ue.low.toFixed(2)+"–"+ue.high.toFixed(2),W=ue=>Math.round(ue/1e3).toLocaleString(c("de-DE","en-US"))+"k",$=ue=>ue.tok.in+ue.tok.cacheRead+ue.tok.cw5m+ue.tok.cw1h+ue.tok.cwUnknown;try{const ue=await fetch("/api/usage/24h");if(!ue.ok)throw Error();const re=await ue.json(),ke=re.byModel,Le=new Date(Date.now()-864e5).toISOString().slice(0,10);let A=null;try{const Q=await fetch("/api/usage/reconcile?day="+Le);Q.ok&&(A=await Q.json())}catch{}const C=[c("KI-Verbrauch · letzte 24 Stunden","AI usage · last 24 hours"),"",c("Abo (nicht extra bezahlt): ","Subscription (not paid extra): ")+W($(ke.abo))+c(" Token rein, "," tokens in, ")+W(ke.abo.tok.out)+c(" raus"," out"),c("  API-Gegenwert: ","  API equivalent: ")+g(ke.abo.aboValue)+c(" (theoretisch)"," (theoretical)"),c("API-Schlüssel (wird abgerechnet): ","API key (billed): ")+W($(ke.api))+c(" rein, "," in, ")+W(ke.api.tok.out)+c(" raus"," out"),c("  Listenpreis: ","  List price: ")+g(ke.api.apiCost),c("Abgerechnet laut Anthropic (","Billed according to Anthropic (")+Le+" UTC): "+(A&&A.billed!==null?"$"+A.billed.toFixed(2)+" → "+A.status:c("nicht abgeglichen","not reconciled")+(A?" – "+A.note:"")),...ke.total.unpriced||ke.total.incomplete?[c("Unbekannt (nicht 0): ","Unknown (not 0): ")+ke.total.unpriced+c(" ohne Preis, "," without price, ")+ke.total.incomplete+c(" ohne vollständige Daten"," without complete data")]:[],...ke.total.legacy?[ke.total.legacy+c(" Alteinträge: Cache-Laufzeit unbekannt → Spanne"," old entries: cache lifetime unknown → range")]:[],...ke.cliUsdCumulativeIgnored?[c("Ignoriert: CLI-Kostenangabe $","Ignored: CLI cost figure $")+ke.cliUsdCumulativeIgnored.toFixed(2)+c(" (je Sitzung kumuliert)"," (cumulative per session)")]:[],"",c("Nach Runde:","By round:"),...re.byRound.map(Q=>"  "+Q.key+" · "+Q.runs+c(" Läufe · Abo "," runs · subscription ")+g(Q.aboValue)+" · API "+g(Q.apiCost)),"",c("Nach Bot (Top 10):","By bot (top 10):"),...re.byBot.slice(0,10).map(Q=>"  "+Q.key+" · "+Q.runs+c(" Läufe · Abo "," runs · subscription ")+g(Q.aboValue)+" · API "+g(Q.apiCost)+(Q.unpriced?" · "+Q.unpriced+c(" ohne Preis"," without price"):"")),"",c("Nach Modell und Weg:","By model and route:"),...ke.groups.map(Q=>"  "+Q.key+" · "+Q.runs+c(" Läufe · "," runs · ")+W($(Q)+Q.tok.out)+c(" Token · "," tokens · ")+(Q.key.startsWith("abo")?c("Gegenwert ","Equivalent ")+g(Q.aboValue):Q.key.startsWith("api")?c("Kosten ","Cost ")+g(Q.apiCost):c("Preis unbekannt","Price unknown")))];D.textContent=C.join(`
`)}catch{D.textContent=c("Verbrauch nicht verfügbar.","Usage not available.")}};const f=()=>p.unlock();window.addEventListener("pointerdown",f),window.addEventListener("keydown",f);const b=document.createElement("canvas");b.width=b.height=64;{const g=b.getContext("2d"),W=g.createRadialGradient(32,32,0,32,32,32);W.addColorStop(0,"rgba(255,255,255,1)"),W.addColorStop(.18,"rgba(255,255,255,0.55)"),W.addColorStop(.5,"rgba(255,255,255,0.12)"),W.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=W,g.fillRect(0,0,64,64)}const T=new Map,H=g=>{const W=g.join();let $=T.get(W);if(!$){$=document.createElement("canvas"),$.width=$.height=64;const ue=$.getContext("2d");ue.drawImage(b,0,0),ue.globalCompositeOperation="source-in",ue.fillStyle=so(g,1),ue.fillRect(0,0,64,64),T.set(W,$)}return $},O=(g,W,$,ue,re)=>{re<=.01||$<=0||(t.globalAlpha=Math.min(1,re),t.drawImage(H(ue),g-$,W-$,$*2,$*2))};let _=!0,ce=!1,Ee=!1,E=null,w="",y=!0,M=0,V=new Set,L=new Set,R=[];const ie=[],me=[],ve=[],oe=new Set;let we=null,q=null,he=null;const ee=new Float32Array(16);let ye=!1,Qe=1,Ye=qa.hin;const Pe=(g,W)=>{const $=g.bodies[W];for(let ue=$.path.length-2;ue>=0;ue--){const re=g.byId.get($.path[ue].id);if(re!==void 0&&(g.bodies[re].node.isBot||re===0))return re}return 0},tt=g=>(we?we.screen[g*4]/Math.max(1,we.w)*2-1:0)*.8,Oe=g=>g?.kind&&Ba[g.kind]?g.kind:"ping";function st(g,W){const $=g?.phase?g.id+":"+g.phase:"",ue=$!==w,re=we?.u,ke=Oe(g),Le=Ba[ke];if(ue){const J=y&&!ce;if(w=$,V=new Set(J&&g?Object.keys(g.done):[]),L=new Set(J&&g?g.running:[]),g&&!J&&(g.phase==="hin"||g.phase==="zurück")){const K=g.phase==="zurück";R=Le.fronts.map(([N,fe],te)=>({t0:W+N*1e3,dur:Le.dur,back:K,amp:fe,reach:Le.reach,rings:ke==="ultra"&&!K&&te===0})),oe.clear(),he={word:Wn(ke,K)[0],t0:W},p.wave(K,Le.dur,ke==="deep"?.75:1,Le.fronts.map(N=>N[0]),ke==="ultra"?"legatio":K?"edictum":"census")}g&&!J&&g.phase==="lage"&&p.chord([46.25,69.3,92.5,138.6]),g&&!J&&g.phase==="fertig"&&p.chord([46.25,92.5,116.54,138.6,185]),M=g&&(g.phase==="fertig"||g.phase==="abgebrochen")?J?0:W+9e3:1/0}if(y=!1,E=g?.phase?g:null,!E||!re)return;const A=E.phase==="zurück",C=R.length?Math.max(0,R[0].t0+R[0].dur*1e3-W):0;for(const J of E.running)if(!L.has(J)){const K=re.byId.get(J);if(K===void 0||!(A||ke==="deep")||!re.bodies[K].node.isBot)continue;ie.push({t0:W+C,dur:1300,from:Pe(re,K),to:K,col:qa.zurück})}L=new Set(E.running);let Q=0;for(const[J,K]of Object.entries(E.done))if(!V.has(J)){V.add(J);const N=re.byId.get(J),fe=Jn[K];if(N===void 0||!fe)continue;const te=!re.bodies[N].node.isBot,ae=W+C+(te?Q++%40*22:Q++%6*90),Be=(be,Ft)=>{me.push({t0:Ft,body:be,col:[226,240,255]});const se=(we?.reach??700)*.05;for(let X=0;X<5;X++){const xe=X/5*la+be*1.7,de=se*(.6+.5*(Math.sin(be*12.9+X*78.2)*43758.5%1+1)%1);ve.push({t0:Ft+250+X*130,body:be,off:[Math.cos(xe)*de,Math.sin(xe*2.3+be)*de*.25,Math.sin(xe)*de]})}};if(te&&ke==="ultra"){Be(N,ae);continue}if(ke==="ultra"){me.push({t0:ae,body:N,col:fe}),ie.push({t0:ae,dur:2e3,from:N,to:0,col:fe});continue}me.push({t0:ae,body:N,col:te?[226,240,255]:fe,small:te}),ie.push({t0:ae,dur:2e3,from:N,to:te?0:Pe(re,N),col:te?[214,232,255]:fe,thin:te})}}async function Gt(){if(!(ce||q||document.hidden))try{const g=await fetch("/api/ping"),W=g.ok?await g.json():null;if(ce||q)return;Ee=!!W?.legatio,st(W,performance.now()),u.update(W),m.poll()}catch{}}Gt(),setInterval(()=>void Gt(),2500);const at=new Map,Nt=new Map;let wo=!0;async function mt(){if(!document.hidden)try{const g=await fetch("/api/bot/runs");if(!g.ok)return;const W=await g.json(),$=performance.now(),ue=we?.u,re=new Map(Nt),ke=new Map;for(const A of W)A.status==="läuft"&&re.set(A.nodeId,A.from),ke.set(A.nodeId,A.status);const Le=E&&(E.phase==="hin"||E.phase==="zurück");if(ue&&!wo&&!Le){for(const[A,C]of re)if(!at.has(A)){const Q=ue.byId.get(A);if(Q===void 0)continue;const J=C&&C!=="owner"?ue.byId.get(C)??Pe(ue,Q):0;J!==Q&&ie.push({t0:$,dur:1400,from:J,to:Q,col:wa})}for(const A of at.keys())if(!re.has(A)){const C=ue.byId.get(A),Q=at.get(A),J=Q&&Q!=="owner"?ue.byId.get(Q):void 0;if(C===void 0)continue;const K=ke.get(A)==="fehlgeschlagen"?Jn.fehler:Jn.ok;J!==void 0&&J!==C?(ie.push({t0:$,dur:1600,from:C,to:J,col:K}),me.push({t0:$+1600,body:J,col:K})):me.push({t0:$,body:C,col:K})}}at.clear();for(const[A,C]of re)at.set(A,C);wo=!1}catch{}}mt(),setInterval(()=>void mt(),4e3);function wt(g,W,$=20){Nt.set(g,W),mt(),window.setTimeout(()=>{Nt.delete(g),mt()},$*1e3)}function vo(g="ping",W="hin"){const $=we?.u;if(!$||!Ba[g])return;q&&clearInterval(q.timer),ce=!0;const ue=$.bodies.filter(ae=>ae.node.isBot),re={},ke=Ba[g];for(const ae of ue)re[ae.id]=ae.path.slice(0,-1).filter(Be=>{const be=$.byId.get(Be.id);return be!==void 0&&$.bodies[be].node.isBot}).length;const Le=Math.max(0,...Object.values(re)),A=Array.from({length:Le+1},(ae,Be)=>ue.filter(be=>re[be.id]===Be).map(be=>be.id)).filter(ae=>ae.length);if(g==="ultra"){const ae=$.bodies.filter(be=>be.kind==="person"&&!be.node.isBot),Be=ae.filter((be,Ft)=>Ft%Math.max(1,Math.floor(ae.length/20))===0).slice(0,20);A.length=0;for(const be of Object.keys(re))delete re[be];for(const be of Be)re[be.id]=0;Be.length&&A.push(Be.map(be=>be.id))}const C="demo-"+Date.now(),Q=g==="deep"?5200:3400,J=performance.now(),K=ke.dur*1e3*.75,N=(ae,Be,be)=>{const Ft=Math.max(0,be-K),se=Math.min(Be.length-1,Math.floor(Ft/Q)),X={},xe=[];return Be.forEach((de,Ce)=>de.forEach((Ve,Ze)=>{const Xe=Math.abs(Math.sin(Ze*12.9898+Ce*78.233)*43758.5453)%1,Me=Ce*Q+Q*(.35+.6*Xe);Ft>=Me?X[Ve]=Xe<.55?"ok":Xe<.93?"unverändert":"fehler":be>0&&Ce===se&&xe.push(Ve)})),{id:C,kind:g,phase:ae,levels:Be,level:se,depth:re,running:xe,done:X}},fe=W==="hin"?[...A].reverse():A,te=K+A.length*Q+600;q={t0:J,timer:window.setInterval(()=>{const ae=performance.now()-J,Be=performance.now();if(ae<te){st(N(W,fe,ae),Be);return}st({id:C,kind:g,phase:W==="hin"&&g!=="ultra"?"lage":"fertig",levels:fe,level:fe.length-1,depth:re,running:[],done:{}},Be),clearInterval(q.timer),q=null},120)}}const Mt=document.createElement("button");Mt.type="button",x.appendChild(Mt);function zo(){q&&(clearInterval(q.timer),q=null),ce=!1,E=null,w="",y=!0,Gt()}function no(g){_=g,ce&&zo(),Mt.className="vox-mode"+(_?"":" real"),Mt.innerHTML=`<i></i>${_?c("Vorführung","Demo"):c("Echt","Live")}`,Mt.title=_?c("Vorführung: VOX spielt den Ablauf nur vor, es wird kein Bot gestartet. Klick schaltet auf echt.","Demo: VOX only plays the course, no bot is started. A click switches to live."):c("Echt: VOX startet wirklich Bot-Läufe. Klick schaltet zurück auf Vorführung.","Live: VOX really starts bot runs. A click switches back to demo."),r.classList.toggle("play",_),r.classList.toggle("real",!_),i.classList.toggle("real",!_),i.classList.contains("open")&&Ie(!0)}Mt.onclick=()=>{no(!_),ot(_?Ke("Vorführung: es wird kein Bot gestartet.","Demo: no bot is started."):Ke("Echt: Census, Edictum und Legatio starten jetzt wirklich Bot-Läufe.","Live: Think, Act and Find now really start bot runs."))};let Dt=null;const ot=g=>{Dt={text:g,until:performance.now()+7e3}},It=document.createElement("button");It.type="button",It.className="vox-pill show",It.textContent=c("Arbeit","Work"),It.title=c("Vorführung: zeigt, wie es aussieht und klingt, wenn Bots arbeiten und miteinander reden – mit viel Betrieb im Quant. Es wird kein Bot gestartet.","Demo: shows what it looks and sounds like when bots work and talk to each other – with a lot going on in Quant. No bot is started."),x.appendChild(It);let bo=[];function G(){for(const g of bo)clearTimeout(g);bo=[],Nt.clear(),mt(),It.classList.remove("on")}function le(){if(bo.length)return G(),ot(Ke("Vorführung Arbeit beendet.","Work demo ended.")),!1;const g=we?.u;if(!g)return!1;const W=N=>!!N.node.isBot,$=g.bodies.filter(W),ue=g.byId.get("quant")??g.bodies.findIndex(N=>/quant/i.test(N.node.title)),re=ue>=0?g.bodies[ue]:null,ke=re?$.filter(N=>N.path.some(fe=>fe.id===re.id)):[],Le=(ke.length>=3?ke:$).slice(0,14),A=$.filter(N=>!Le.includes(N));if(Le.length<2)return ot(Ke("Vorführung Arbeit: hier gibt es zu wenige Bots.","Work demo: there are too few bots here.")),!1;const C=(N,fe)=>{bo.push(window.setTimeout(fe,N))},Q=(N,fe,te,ae)=>{C(N,()=>{Nt.set(fe,te),mt()}),C(N+ae*1e3,()=>{Nt.delete(fe),mt()})},J=N=>N[Math.floor(Math.random()*N.length)];It.classList.add("on"),ot(Ke(`Vorführung · Arbeit: erst einzelne Bots, dann viel Hin und Her im ${re&&ke.length>=3?re.node.title:"Baum"}. Es wird nichts gestartet.`,`Demo · Work: first single bots, then a lot of back and forth in ${re&&ke.length>=3?re.node.title:"the tree"}. Nothing is started.`));const K=A.length?A:Le;Q(400,J(K).id,void 0,9),Q(2200,J(K).id,void 0,8),Q(5e3,Le[0].id,void 0,6);for(let N=1;N<Math.min(5,Le.length);N++)Q(6500+N*500,Le[N].id,Le[0].id,5+Math.random()*3);for(let N=1e4;N<31e3;N+=(N>14e3&&N<26e3?650:1300)*(.7+Math.random()*.6)){const fe=J(Le);let te=J(Le);te===fe&&(te=Le[(Le.indexOf(fe)+1)%Le.length]),Q(N,fe.id,te.id,3.5+Math.random()*4)}return A.length&&Q(17e3,Le[0].id,J(A).id,6),C(37e3,()=>{G(),ot(Ke("Vorführung Arbeit: zu Ende.","Work demo: finished."))}),!0}It.onclick=()=>{p.unlock(),le()};const ne=()=>E?.phase==="hin"||E?.phase==="zurück",Ae=()=>E?.phase==="lage"||!!E&&Oe(E)==="ultra"&&!ne();function Ie(g){if(Te(),g){const W=_?c(" (Vorführung, es wird kein Bot gestartet)"," (demo, no bot is started)"):"",$=(ue,re,ke)=>{h[ue].b.disabled=!re,h[ue].tip.textContent=ke};$("census",!ne(),ne()?Ke("Es läuft gerade ein Durchgang.","A round is running right now."):Ke("Census · Denken: Ziele, Ergebnisse und nächste Schritte prüfen, von unten nach oben"+(_?W:" – startet einen Lauf je Bot"),"Think: check goals, results and next steps, from the bottom up"+(_?W:" – starts one run per bot"))),$("edictum",_?!ne():Ae(),!_&&!Ae()?Ke("Edictum: erst nach einem Census, wenn die Lage bei dir liegt.","Act: only after a Think round, once the picture is with you."):Ke("Edictum · Handeln: Chefs entscheiden, Bots führen Aufträge aus – auch ohne neue Vorgaben"+W,"Act: chiefs decide, bots carry out tasks – even without new instructions"+W)),$("legatio",(_||Ee)&&!ne(),ne()?Ke("Es läuft gerade ein Durchgang.","A round is running right now."):_?Ke("Legatio · Finden: Kontakt-Bots recherchieren und erweitern dein Netzwerk"+W,"Find: contact bots research and grow your network"+W):Ee?Ke("Legatio · Finden: Kontakt-Bots recherchieren und erweitern dein Netzwerk – startet die Legaten","Find: contact bots research and grow your network – starts the envoys"):Ke("Legatio: der Server kann sie noch nicht. In der Vorführung ist sie frei.","Find: the server cannot do it yet. In the demo it is available."))}i.classList.toggle("open",g),r.classList.toggle("on",g)}r.onclick=()=>{p.unlock(),Ie(!i.classList.contains("open"))},no(!0),window.addEventListener("pointerdown",g=>{i.classList.contains("open")&&!s.contains(g.target)&&Ie(!1)}),window.addEventListener("keydown",g=>{g.key==="Escape"&&Ie(!1)});let Fe=null;const Te=()=>{Fe&&(clearTimeout(Fe.timer),h[Fe.what].b.classList.remove("arm"),Fe=null)};async function it(g){if(p.unlock(),_){Ie(!1),vo(g==="legatio"?"ultra":"ping",g==="edictum"?"zurück":"hin");return}if(!(g==="legatio"&&!Ee)){if(!Fe||Fe.what!==g||performance.now()>Fe.until){Te(),Fe={what:g,until:performance.now()+6e3},h[g].b.classList.add("arm");const W=we?.u.bodies.filter($=>$.node.isBot).length??0;h[g].tip.textContent=g==="census"?c(`Echt starten? Noch ein Klick, und ${W||"alle"} Bots laufen los.`,`Start for real? One more click and ${W||"all"} bots set off.`):g==="edictum"?ka("edictum")+c(" starten? Noch ein Klick, und die Chefs führen die Arbeitsrunde an."," – start? One more click and the chiefs lead the work round."):c("Echt starten? Noch ein Klick, und fünf Legaten suchen im Netz (Haiku-Läufe mit Websuche).","Start for real? One more click and five envoys search the web (Haiku runs with web search)."),Fe.timer=window.setTimeout(()=>{i.classList.contains("open")?Ie(!0):Te()},6e3);return}Te(),Ie(!1);try{const W=await fetch("/api/ping",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(g==="legatio"?{action:"start",kind:"ultra"}:{action:g==="census"?"start":"back"})}),$=await W.json();$.text?ot(Ke($.text,$.text)):W.ok||ot(Ke("Das ging nicht.","That did not work.")),y=!1,Gt()}catch{ot(Ke("Keine Verbindung zum Mind-Server.","No connection to the Mind server."))}}}window.addEventListener("hashchange",()=>{/ping-demo/.test(location.hash)&&!_&&no(!0)}),window.universePing={play:vo,openMenu:Ie,work:wt,showWork:le,mode:g=>no(g),get state(){return{kind:Oe(E),demo:_,phase:E?.phase??null,level:E?.level??0,running:E?.running.length??0,done:E?Object.keys(E.done).length:0,waves:R.length,sparks:ie.length,bursts:me.length,born:ve.length,sound:p.on,music:p.musicState,lens:a?a.ok:!1}}};const Se=new Ne,He=new Ne,Lt=getComputedStyle(document.documentElement).getPropertyValue("--label-font").trim()||"system-ui, sans-serif";let xo=!1,vt="";function ht(g,W,$,ue,re,ke=0){if(re<=.004||W<=0)return;const Le=144,A=g.camera.position;t.beginPath();let C=!1;for(let Q=0;Q<=Le;Q++){const J=Q/Le*la,K=ke?1+.011*Math.sin(J*7+ke*.9)+.007*Math.sin(J*13-ke*1.4)+.004*Math.sin(J*31+ke*2.2):1,N=Math.cos(J)*W*K,fe=Math.sin(J)*W*K;if((N-A.x)*He.x+(0-A.y)*He.y+(fe-A.z)*He.z<g.camera.near){C=!1;continue}Se.set(N,0,fe).project(g.camera);const te=(Se.x*.5+.5)*g.w,ae=(.5-Se.y*.5)*g.h;C?t.lineTo(te,ae):(t.moveTo(te,ae),C=!0)}t.globalAlpha=1,t.strokeStyle=so(ue,re),t.lineWidth=$,t.stroke()}const yt=(g,W)=>g.screen[W*4+2]>0?[g.screen[W*4],g.screen[W*4+1],g.screen[W*4+3]]:null,bt=(g,W,$)=>W*g.reach*1.3*(1-Math.pow(1-$/1.25,1.7)),sa=(g,W,$)=>{const ue=Math.min(1,Math.max(0,$/(W*g.reach*1.3)));return 1.25*g.dur*(1-Math.pow(1-ue,1/1.7))};let Bo=0;function Vo(g){we=g,ye=!1;const W=g.now,$=W/1e3;m.frame(g.screen[0],g.screen[1]-Math.max(0,g.screen[3]),g.screen[2]>0,g.w,g.h);const ue=wi(),re=vi();let ke=0;if(g.on&&ue.visiting&&ue.enabled&&!re&&g.centreSize){const se=Math.hypot(g.camera.position.x-g.P[0],g.camera.position.y-g.P[1],g.camera.position.z-g.P[2])/g.centreSize;ke=1-Math.max(0,Math.min(1,Math.log(Math.max(se,4)/4)/Math.log(32/4)))}p.blackHole(ke),p.music(W,g.on&&ue.enabled&&!re&&!ue.visiting);{const se=Math.min(.1,Math.max(0,(W-Bo)/1e3));Bo=W;const X=E&&(E.phase==="hin"||E.phase==="zurück")?2:0,xe=at.size+X;if(g.on&&xe>0){const de=.42/(1+xe*.05);for(const[Ce,Ve]of at)if(Math.random()<de*se*(Ve&&Ve!=="owner"?1.5:1)){const Ze=g.u.byId.get(Ce);let Xe=0;for(let Me=0;Me<Ce.length;Me++)Xe=(Xe*31+Ce.charCodeAt(Me))%9973;p.bead(Xe/9973,Ze===void 0?0:tt(Ze),W,!!Ve&&Ve!=="owner",xe)}X&&Math.random()<de*X*se&&p.bead(Math.random(),Math.random()*1.4-.7,W,!1,xe)}}E&&W>M&&(E=null,ce&&zo());const Le=g.on&&(!!E||!!he||at.size>0||ve.length>0||R.length>0||ie.length>0||me.length>0);s.hidden===g.on&&(s.hidden=!g.on),Dt&&W>Dt.until&&(Dt=null);const A=E,C=i.classList.contains("open");let Q=Dt?.text??"";if(!Q&&A){const se=Nl(Oe(A)),X=A.levels.reduce((de,Ce)=>de+Ce.length,0),xe=Object.keys(A.done).length;Q=(ce?c("Vorführung · ","Demo · "):"")+(A.phase==="lage"?"":A.phase==="fertig"?c(`${se} · fertig`,`${se} · done`):A.phase==="abgebrochen"?c(`${se} · abgebrochen`,`${se} · cancelled`):c(`${[...new Set([se,...Wn(Oe(A),A.phase==="zurück")])].join(" · ")} · Ebene ${Math.min(A.level+1,A.levels.length)}/${A.levels.length} · ${xe}/${X}`,`${[...new Set([se,...Wn(Oe(A),A.phase==="zurück")])].join(" · ")} · level ${Math.min(A.level+1,A.levels.length)}/${A.levels.length} · ${xe}/${X}`))}if((!Q||!Dt&&A?.phase==="lage")&&at.size){const se=Q?Q+" · ":"",X=[...at].map(([xe,de])=>{const Ce=g.u.byId.get(xe),Ve=de&&de!=="owner"?g.u.byId.get(de):void 0;return Ce===void 0?"":(Ve!==void 0&&Ve!==Ce?g.u.bodies[Ve].node.title+" ↔ ":"")+g.u.bodies[Ce].node.title}).filter(Boolean);Q=X.length>3?c(`${se}${X.length} Bots arbeiten`,`${se}${X.length} bots working`):X.length?`${se}${X.join(", ")} ${X.length>1?c("arbeiten","are working"):c("arbeitet","is working")}`:Q}Q!==vt&&(vt=Q,l.textContent=Q);const J=!!Q&&!C;J!==(l.style.display!=="none")&&(l.style.display=J?"":"none");const K=document.getElementById("card"),N=K&&!K.hidden?K.offsetWidth+24:14;if(d.dataset.r!==String(N)&&(d.dataset.r=String(N),d.style.right=N+"px",U.style.right=N+40+"px",I.style.right=N+80+"px",D.style.right=N+"px"),Le!==xo&&(xo=Le,o.style.display=Le?"block":"none"),!Le)return;const fe=Math.min(window.devicePixelRatio||1,2),te=Math.round(g.w*fe),ae=Math.round(g.h*fe);(o.width!==te||o.height!==ae)&&(o.width=te,o.height=ae),t.setTransform(fe,0,0,fe,0,0),t.clearRect(0,0,g.w,g.h),t.globalCompositeOperation="lighter",t.lineCap="round",t.lineJoin="round";const Be=g.u.bodies.length,be=yt(g,0);if(g.camera.getWorldDirection(He),ee.fill(0),R=R.filter(se=>W-se.t0<se.dur*1250),R.forEach((se,X)=>{const xe=(W-se.t0)/1e3/se.dur;if(xe<0)return;const de=qa[se.back?"zurück":"hin"],Ce=bt(se,g.reach,xe),Ve=Math.min(1,xe*10)*Math.pow(Math.max(0,1-xe/1.25),.7)*se.amp,Ze=!!a?.ok;X<4&&(ee.set([Ce,g.reach*.03*Ve,g.reach*(.034+.03*xe),0],X*4),ye=!0,Qe=g.reach*se.reach*1.4,Ye=de),ht(g,Ce,1,[255,255,255],(Ze?.2:.7)*Ve,$+X),ht(g,Ce,Ze?9:16,de,(Ze?.035:.12)*Ve,$+X);for(let Me=0;Me<90;Me++){const $e=Math.abs(Math.sin(Me*127.1+X*17+Math.floor($*7+Me*.37)*311.7)*43758.5453)%1,_e=$e*7919%1,Yt=Me/90*la+$e*.6,rt=Ce*(1.004-_e*.07);Se.set(Math.cos(Yt)*rt,($e-.5)*g.reach*.02,Math.sin(Yt)*rt),!((Se.x-g.camera.position.x)*He.x+(Se.y-g.camera.position.y)*He.y+(Se.z-g.camera.position.z)*He.z<g.camera.near)&&(Se.project(g.camera),O((Se.x*.5+.5)*g.w,(.5-Se.y*.5)*g.h,1.6+_e*3.2,$e>.5?[255,255,255]:de,Ve*(1-_e)*.75))}!g.blackHole&&be&&xe<.25&&O(be[0],be[1],Math.max(70,be[2]*11)*(1+xe*5),de,Math.pow(1-xe/.25,2)*.7*se.amp);const Xe=xe*se.dur;for(let Me=1;Me<Be;Me++){if(g.screen[Me*4+2]<=0)continue;const $e=Math.hypot(g.P[Me*3],g.P[Me*3+2]);if($e>g.reach*se.reach*1.3)continue;const _e=Xe-sa(se,g.reach,$e);if(_e<0||_e>2.6)continue;const Yt=Math.exp(-_e*2)*Math.min(1,se.amp),rt=g.u.bodies[Me],Wo=g.screen[Me*4+3];O(g.screen[Me*4],g.screen[Me*4+1],Math.max(rt.node.isBot?8:4,Wo*2.4)*(1+Yt),de,Yt*(rt.node.isBot?.9:.5)),X===0&&rt.node.isBot&&!oe.has(Me)&&(oe.add(Me),p.bell(rt.seed,tt(Me),W)),se.rings&&rt.kind==="person"&&!rt.node.isBot&&!oe.has(Me)&&(oe.add(Me),me.push({t0:W,body:Me,col:[226,240,255],small:!0}))}}),he){const se=(W-he.t0)/4200;if(se>=1)he=null;else{const X=Math.min(1,se/.05),xe=X*(se<.6?1:Math.pow(1-(se-.6)/.4,2)),de=1+.5*Math.pow(1-X,2)+.06*se,Ce=be?be[0]:g.w/2,Ve=be?be[1]-Math.max(30,be[2]*2.2)-16:g.h*.3,Ze=Math.max(13,Math.min(22,g.w/60))*de;t.globalAlpha=xe,t.font=`600 ${Ze.toFixed(1)}px ${Lt}`,t.textAlign="center",t.textBaseline="alphabetic",t.letterSpacing=`${(Ze*(.42+.25*se)).toFixed(1)}px`,t.shadowColor="rgba(190,215,255,0.9)",t.shadowBlur=18*(1.4-se),t.fillStyle="#fff",t.fillText(he.word.toUpperCase(),Ce+Ze*.2,Ve),t.shadowBlur=0,t.letterSpacing="0px"}}if(!g.blackHole&&E?.phase==="lage"&&be&&O(be[0],be[1],Math.max(46,be[2]*7)*(1+.08*Math.sin($*1.3)),[255,232,196],.34+.12*Math.sin($*1.3)),E&&(E.phase==="hin"||E.phase==="zurück")){const se=qa[E.phase];if(!(R.length>0&&W-R[0].t0<R[0].dur*900))for(const xe of E.running){const de=g.u.byId.get(xe),Ce=de===void 0?null:yt(g,de);if(!Ce||de===void 0)continue;const Ve=.5+.5*Math.sin($*3.4+g.u.bodies[de].seed*40);if(!g.u.bodies[de].node.isBot){O(Ce[0],Ce[1],Math.max(5,Ce[2]*2.4)*(1+.3*Ve),[226,240,255],.25+.3*Ve);continue}O(Ce[0],Ce[1],Math.max(11,Ce[2]*3.2)*(1.1+.25*Ve),se,.4+.3*Ve),t.globalAlpha=1,t.strokeStyle=so(se,.25+.3*Ve),t.lineWidth=1.2,t.beginPath(),t.arc(Ce[0],Ce[1],Math.max(8,Ce[2]*1.5)+3+2*Ve,0,la),t.stroke()}}const Ft=E&&(E.phase==="hin"||E.phase==="zurück")?E.running:null;for(const[se,X]of at){if(Ft?.includes(se))continue;const xe=g.u.byId.get(se),de=xe===void 0?null:yt(g,xe);if(!de||xe===void 0)continue;const Ce=$*1.6+g.u.bodies[xe].seed*40,Ve=.5+.5*Math.sin(Ce),Ze=Math.max(13,de[2]*1.7)+5;O(de[0],de[1],Math.max(30,de[2]*3.8)*(1.05+.25*Ve),wa,.5+.3*Ve);const Xe=X&&X!=="owner"?g.u.byId.get(X):void 0,Me=Xe===void 0||Xe===xe?null:yt(g,Xe);if(Me){const $e=de[0]-Me[0],_e=de[1]-Me[1],Yt=Math.hypot($e,_e)||1,rt=(de[0]+Me[0])/2-_e*.18,Wo=(de[1]+Me[1])/2+$e*.18-Yt*.06,Un=Xt=>{const Pt=1-Xt;return[Pt*Pt*Me[0]+2*Pt*Xt*rt+Xt*Xt*de[0],Pt*Pt*Me[1]+2*Pt*Xt*Wo+Xt*Xt*de[1]]};t.globalAlpha=1,t.lineWidth=1.8,t.strokeStyle=so(ma,.6+.2*Ve),t.beginPath(),t.moveTo(Me[0],Me[1]),t.quadraticCurveTo(rt,Wo,de[0],de[1]),t.stroke(),t.lineWidth=7,t.strokeStyle=so(ma,.13),t.stroke(),t.lineWidth=16,t.strokeStyle=so(ma,.05),t.stroke();const Rn=Math.min(.5,110/Yt);for(let Xt=0;Xt<3;Xt++){const Pt=($*Rn+Xt/3+g.u.bodies[xe].seed)%2,di=Pt<1?Pt:2-Pt;for(let ia=0;ia<5;ia++){const hi=Math.min(1,Math.max(0,di-(Pt<1?1:-1)*ia*11/Yt)),[C0,M0]=Un(hi);O(C0,M0,13-ia*2,Pt<1?ma:wa,1-ia*.17),ia||O(C0,M0,4,[255,255,255],1)}}const Q0=.5+.5*Math.sin(Ce+2.1);O(Me[0],Me[1],Math.max(30,Me[2]*3.8)*(1.05+.25*Q0),ma,.5+.3*Q0)}t.globalAlpha=1,t.strokeStyle=so(wa,.16+.14*Ve),t.lineWidth=1,t.beginPath(),t.arc(de[0],de[1],Ze,0,la),t.stroke();for(let $e=0;$e<6;$e++){const _e=$*2.2+g.u.bodies[xe].seed*9-$e*.16;O(de[0]+Math.cos(_e)*Ze,de[1]+Math.sin(_e)*Ze*.92,4.6-$e*.5,wa,.9-$e*.14)}}for(let se=me.length-1;se>=0;se--){const X=me[se],xe=(W-X.t0)/(X.small?700:900);if(xe>=1){me.splice(se,1);continue}const de=yt(g,X.body);if(xe<0||(X.rang||(X.rang=!0,X.small?p.clink(g.u.bodies[X.body].seed,tt(X.body),W):p.answer(E?.depth[g.u.bodies[X.body].id]??0,tt(X.body),E?.phase==="zurück")),!de))continue;const Ce=Math.max(X.small?4:8,de[2]*1.4)+xe*(X.small?16:46);t.globalAlpha=1,t.strokeStyle=so(X.col,(1-xe)*(X.small?.6:.8)),t.lineWidth=(X.small?1.2:2.2)*(1-xe)+.4,t.beginPath(),t.arc(de[0],de[1],Ce,0,la),t.stroke(),O(de[0],de[1],Math.max(X.small?7:12,de[2]*3)*(1.3-xe*.5),X.col,(1-xe)*.8)}for(let se=ve.length-1;se>=0;se--){const X=ve[se],xe=(W-X.t0)/1e3;if(xe>=14){ve.splice(se,1);continue}if(xe<0||X.body>=Be)continue;X.rang||(X.rang=!0,p.clink((g.u.bodies[X.body].seed+se*.137)%1,tt(X.body),W-100));const de=1-Math.pow(1-Math.min(1,xe/.9),3),Ce=X.body*3;if(Se.set(g.P[Ce]+X.off[0]*de,g.P[Ce+1]+X.off[1]*de,g.P[Ce+2]+X.off[2]*de),(Se.x-g.camera.position.x)*He.x+(Se.y-g.camera.position.y)*He.y+(Se.z-g.camera.position.z)*He.z<g.camera.near)continue;Se.project(g.camera);const Ve=.75+.25*Math.sin($*5+se),Ze=(xe<.9?1:Math.pow(Math.max(0,1-(xe-.9)/13.1),.9))*Ve,Xe=(Se.x*.5+.5)*g.w,Me=(.5-Se.y*.5)*g.h,$e=xe<.9?1:1+1.6*Math.exp(-(xe-.9)*3.5);O(Xe,Me,11*$e,[214,230,255],Ze*.75),O(Xe,Me,3.4,[255,255,255],Ze);const _e=9*$e*Ze;t.strokeStyle=`rgba(240,246,255,${(Ze*.7).toFixed(3)})`,t.lineWidth=.8,t.beginPath(),t.moveTo(Xe-_e,Me),t.lineTo(Xe+_e,Me),t.moveTo(Xe,Me-_e),t.lineTo(Xe,Me+_e),t.stroke()}for(let se=ie.length-1;se>=0;se--){const X=ie[se],xe=(W-X.t0)/X.dur;if(xe>=1){ie.splice(se,1);continue}if(xe<0||X.from>=Be||X.to>=Be||X.from===X.to)continue;const de=X.from*4,Ce=X.to*4;if(g.screen[de+2]<=0||g.screen[Ce+2]<=0)continue;const Ve=g.screen[de],Ze=g.screen[de+1],Xe=g.screen[Ce],Me=g.screen[Ce+1],$e=Math.min(1,xe*8)*Math.min(1,(1-xe)*4),_e=Xe-Ve,Yt=Me-Ze,rt=Math.hypot(_e,Yt);if(rt<2)continue;const Wo=Math.min(28,rt*.08),Un=(Ve+Xe)/2-Yt/rt*Wo,Rn=(Ze+Me)/2+_e/rt*Wo;t.beginPath(),t.moveTo(Ve,Ze),t.quadraticCurveTo(Un,Rn,Xe,Me),t.strokeStyle=so(X.col,$e*.16),t.lineWidth=X.thin?3:6,t.stroke(),t.strokeStyle=so(X.col,$e*.78),t.lineWidth=X.thin?.7:1.4,t.stroke()}t.globalAlpha=1,t.globalCompositeOperation="source-over"}function Fn(){a&&(ye&&we?.on?a.draw(we.camera,ee,Qe,we.now/1e3,Ye):a.hide())}function Sn(g,W,$,ue){if(ue.set(0,0,0,0),!($<=0))for(const re of R){const ke=(g-re.t0)/1e3;if(ke<0||ke>4.5)continue;const Le=bt(re,W,ke/re.dur)/$,A=(re.back?1:re.rings?.66:.83)*Math.min(1,ke/.18)*Math.exp(-ke*.85)*(1-Do.smoothstep(ke,3.2,4.5));A>ue.z&&ue.set(Le,ke,A,re.back?2:re.rings?1:0)}}return{frame:Vo,after:Fn,holeImpulse:Sn}}const Yl=`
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
@media (max-width: 760px) { .aud-text { left: 16px; right: 16px; width: auto; top: auto; bottom: 150px; transform: none; } .aud-text.show { transform: none; } .aud-body { max-height: 26vh; } .aud-show { left: 8px; right: 8px; width: auto; top: 70px; bottom: 50vh; } }
`,Pl={x:-.52,y:.02,r:.4},Hl=e=>({x:-.02+.2*e-.012*e*e,y:.6+.045*e,r:.085/(1+.22*e)}),Jl=5,Wl=e=>e*e*(3-2*e),ja=Po,Ol=()=>oo()==="de"?`
[Gesprächsmodus: Antworte als Zug im Gespräch. Ja oder Nein, wenn das genügt, sonst ein Satz. Kein Bericht, keine Aufzählung. Ausführlich nur, wenn ich „erklär mir“ sage.]
[Audienz: Sprich so, dass ich es beim ersten Hören ohne Vorwissen verstehe – keine Knoten-IDs, keine unerklärten Abkürzungen. Willst du mir eine Datei aus deinem Knotenordner zeigen (Entwurf, PDF, Bild), schreib eine eigene Zeile „[zeige: <pfad im Knotenordner>]“ – ich sehe sie sofort hier.]`:`
[Gesprächsmodus: Answer in English, as a turn in a conversation. Yes or no if that is enough, otherwise one sentence. No report, no list. Go into detail only when I say "explain".]
[Audienz: Speak so that I understand it the first time I hear it, without background knowledge – no node ids, no unexplained abbreviations. If you want to show me a file from your node folder (draft, PDF, picture), write a line of its own "[zeige: <path in the node folder>]" – I see it here at once.]`,ba=e=>new Promise(o=>window.setTimeout(o,e)),zs=e=>e.replace(/\[zeige:[^\]]*\]/gi,"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/[*_#`>]+/g,"").replace(/\s+/g," ").trim(),Xa=e=>{const o=zs(e),t=o.match(/^.{12,}?[.!?…](?=\s|$)/),a=t?t[0]:o;return a.length>240?a.slice(0,237).replace(/\s+\S*$/,"")+" …":a};function es(e){if(!e)return{q:"",rec:""};const o=(e.text??"").replace(/\s*\[(geprüft|checked)[^\]]*\]|\s*\[(ungeprüft|unchecked)\]/g,"").trim(),t=o.match(/^([\s\S]*?)[;.]?\s*(?:Empfehlung|Recommendation):\s*([\s\S]+)$/),a=(e.question??(t?t[1]:o)).replace(/^(Owner|Besitzer|Imperator)\s*[:–-]\s*/i,"").trim(),n=(e.recommendation??(t?t[2]:"")).trim();return{q:a,rec:n}}const Kl=()=>oo()==="de"?{geld:"Geld und Konten",privat:"Privates",aussen:"geht nach außen",loeschen:"Löschen",bots:"Bots anlegen oder stilllegen",zugang:"persönlicher Zugang",technik:"technisch nur du"}:{geld:"money and accounts",privat:"private matters",aussen:"goes outside",loeschen:"deleting",bots:"creating or retiring bots",zugang:"personal access",technik:"technically only you"},Zl=new Set(["und","dann","also","ok","okay","gut","danke","bitte","jetzt","so","na","ja","alles","klar","der","die","das","den","zum","zur","mal","schön","prima","super","kommen","wir","gehen","machen","sehr","vielen","dank","erstmal","erst","einmal","für","heute"]),ql=new Set(["and","then","so","ok","okay","good","thanks","thank","you","please","now","yes","all","right","the","one","very","much","great","fine","lets","let","us","go","for","today","alright"]);function jl(e){const o=e.split(" ").filter(Boolean);if(!o.length||o.length>7)return null;if(/^(that s it|thats it|that is it|that s all|end (the )?audience)( thanks| thank you)?$/.test(e))return"end";if(/^(again|once more|one more time|repeat|pardon|sorry)( please)?$/.test(e))return"again";const t=o.filter(a=>!ql.has(a));return t.length?t.every(a=>/^(next|continue|on)$/.test(a))?"next":t.every(a=>/^(back|previous)$/.test(a))?"prev":t.every(a=>/^(end|stop|finish|done|enough)$/.test(a))?"end":null:null}function Xl(e){if(oo()!=="de")return jl(e);const o=e.split(" ").filter(Boolean);if(!o.length||o.length>7)return null;if(/^(das war s|das wars|das war es|audienz (ende|beenden))( danke)?$/.test(e))return"end";if(/^(noch ?mal|noch einmal|wiederhol(e|en)?|wie bitte)( bitte)?$/.test(e))return"again";const t=o.filter(a=>!Zl.has(a));return t.length?t.every(a=>/^(weiter|nächste[rsn]?|next)$/.test(a))?"next":t.every(a=>/^(zurück|vorherige[rsn]?)$/.test(a))?"prev":t.every(a=>/^(ende|beenden|schluss|genug|feierabend)$/.test(a))?"end":null:null}function $l(e,o){const t=[];for(const a of e.matchAll(/\[zeige:\s*([^\]]+)\]/gi))for(const n of a[1].split(","))n.trim()&&t.push({node:o,path:n.trim().replace(/^\.?\//,"")});for(const a of e.matchAll(/\/nodes\/([\w-]+)\/([^\s)\]"'<>]+)/g)){let n=a[2].replace(/[.,;:]+$/,"");try{n=decodeURIComponent(n)}catch{}t.push({node:a[1],path:n})}return t.filter((a,n)=>!/(^|\/)\.\.?(\/|$)/.test(a.path)&&t.findIndex(s=>s.node===a.node&&s.path===a.path)===n).slice(0,6)}const sn=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function _l(e){const o=s=>sn(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/(^|[^*])\*([^*]+)\*/g,"$1<i>$2</i>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\[([^\]]+)\]\([^)]*\)/g,"<u>$1</u>");let t="",a=!1,n=!1;for(const s of e.split(`
`)){if(/^```/.test(s)){a&&(t+="</ul>",a=!1),t+=n?"</pre>":"<pre>",n=!n;continue}if(n){t+=sn(s)+`
`;continue}const r=s.match(/^(#{1,6})\s+(.*)$/),i=s.match(/^\s*(?:[-*]|\d+\.)\s+(.*)$/);!i&&a&&(t+="</ul>",a=!1),r?t+=`<h${Math.min(4,r[1].length+1)}>${o(r[2])}</h${Math.min(4,r[1].length+1)}>`:i?(a||(t+="<ul>",a=!0),t+=`<li>${o(i[1])}</li>`):/^\s*(-{3,}|\*{3,})\s*$/.test(s)?t+="<hr>":/^\s*\|/.test(s)?t+=`<pre>${sn(s)}</pre>`:s.trim()&&(t+=`<p>${o(s)}</p>`)}return t+(a?"</ul>":"")+(n?"</pre>":"")}function ec(){const e=document.createElement("style");e.textContent=Yl,document.head.appendChild(e);const o=document.createElement("div");o.className="aud",o.hidden=!0,o.innerHTML=`<div class="aud-veil"></div><div class="aud-head">${c("Audienz","Audience")}</div>
    <div class="aud-text"><div class="aud-count"></div><div class="aud-title"></div><div class="aud-path"></div><div class="aud-body"></div><div class="aud-files"></div><div class="aud-meta"></div><div class="aud-reply"></div></div>
    <div class="aud-show" hidden><div class="aud-show-bar"><button class="aud-show-x" title="${c("Schließen (Esc)","Close (Esc)")}" aria-label="${c("Schließen","Close")}">×</button></div><div class="aud-show-in"></div></div>
    <div class="aud-lead" role="status" aria-live="polite"><div class="aud-state"><span class="aud-dot"></span><span class="aud-who"></span><span class="aud-mic"></span></div><div class="aud-hint"></div><button class="aud-int" type="button" hidden>${c("Unterbrechen (Leertaste)","Interrupt (space bar)")}</button><div class="aud-heard"></div></div>
    <div class="aud-nav"><button class="aud-btn prev" title="${c("Zurück (←)","Back (←)")}" aria-label="${c("Zurück","Back")}">←</button><button class="aud-btn next" title="${c("Weiter (→)","Next (→)")}" aria-label="${c("Weiter","Next")}">→</button><button class="aud-btn end" title="${c("Audienz beenden (Esc)","End the audience (Esc)")}">${c("Beenden","End")}</button></div>`,document.body.appendChild(o);const t=A=>o.querySelector(A),a=t(".aud-text"),n=t(".aud-count"),s=t(".aud-title"),r=t(".aud-path"),i=t(".aud-body"),l=t(".aud-meta"),d=t(".aud-files"),h=t(".aud-btn.prev"),v=t(".aud-btn.next"),x=t(".aud-btn.end"),u=t(".aud-reply"),m=t(".aud-lead"),p=t(".aud-who"),k=t(".aud-mic"),Y=t(".aud-hint"),U=t(".aud-int"),I=t(".aud-heard"),D=t(".aud-show"),S=t(".aud-show-bar"),B=t(".aud-show-in"),F=t(".aud-show-x"),P=document.createElement("button");P.type="button",P.className="aud-open",P.hidden=!0,P.title=c("Audienz: die Planeten mit einem Anliegen kommen zu dir, der Kanzler führt durch das Gespräch","Audience: the planets with a matter come to you, the Chancellor leads through the conversation");{const A=document.querySelector(".vox-side.l");A?(P.className="vox-pill",A.appendChild(P)):document.body.appendChild(P)}let f=[],b=-1;const T=A=>`/api/node-raw?id=${encodeURIComponent(A.node)}&path=${encodeURIComponent(A.path)}`,H=A=>A.path.split("/").pop()||A.path;function O(){S.replaceChildren(...f.map((A,C)=>{const Q=document.createElement("button");return Q.type="button",Q.className="aud-file"+(C===b?" on":""),Q.textContent=H(A),Q.title=`${A.node}/${A.path}`,Q.onclick=()=>void _(C),Q}),F),d.replaceChildren(...f.map((A,C)=>{const Q=document.createElement("button");return Q.type="button",Q.className="aud-file"+(C===b?" on":""),Q.textContent="▸ "+H(A),Q.title=c("Zeigen","Show"),Q.onclick=()=>void _(C),Q}))}async function _(A){const C=f[A];if(!C)return;b=A,D.hidden=!1,O();const Q=(C.path.split(".").pop()??"").toLowerCase(),J=T(C),K=ae=>{const Be=document.createElement("iframe");return ae&&Be.setAttribute("sandbox",""),Be.src=J,Be.title=H(C),Be},N=ae=>{const Be=document.createElement("div");return Be.className="msg",Be.textContent=ae,Be};if(/^(png|jpe?g|gif|webp|svg)$/.test(Q)){const ae=new Image;ae.src=J,ae.alt=H(C),ae.onerror=()=>B.replaceChildren(N(c(`${H(C)} ist im Ordner von ${C.node} nicht zu finden.`,`${H(C)} cannot be found in the folder of ${C.node}.`))),B.replaceChildren(ae);return}if(Q==="pdf"){B.replaceChildren(K(!1));return}if(/^html?$/.test(Q)){B.replaceChildren(K(!0));return}if(/^(md|markdown|txt|csv|json|log|yaml|yml|py|ts|js)$/.test(Q)){try{const ae=await fetch(`/api/node-file?id=${encodeURIComponent(C.node)}&path=${encodeURIComponent(C.path)}`),Be=await ae.text();if(b!==A)return;if(!ae.ok)throw new Error((()=>{try{return JSON.parse(Be).error??Be}catch{return Be}})());const be=document.createElement("div");be.className="md",be.innerHTML=/^(md|markdown)$/.test(Q)?_l(Be):`<pre>${sn(Be)}</pre>`,B.replaceChildren(be)}catch(ae){b===A&&B.replaceChildren(N(c(`Nicht lesbar: ${ae.message}`,`Not readable: ${ae.message}`)))}return}const fe=document.createElement("a");fe.href=J+"&dl=1",fe.textContent=c(`${H(C)} herunterladen`,`Download ${H(C)}`);const te=N(c("Diese Art Datei kann das Fenster nicht zeigen. ","The window cannot show this kind of file. "));te.append(fe),B.replaceChildren(te)}function ce(){D.hidden=!0,B.replaceChildren(),b=-1,O()}function Ee(A,C){f=A,b=-1,B.replaceChildren(),D.hidden=!0,O(),C&&A.length&&_(0)}function E(A){const C=A.filter(Q=>!f.some(J=>J.node===Q.node&&J.path===Q.path));A.length&&(f=[...f,...C],_(f.findIndex(Q=>Q.node===A[0].node&&Q.path===A[0].path)))}F.onclick=ce;let w=!1,y=!1,M=!1,V=/audienz(?!-demo)/.test(location.hash),L=0,R="ruht",ie="",me=!1,ve=0,oe=null,we=null,q=null,he=null,ee=null,ye=!1;const Qe=new Map,Ye=A=>({method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(A)}),Pe=A=>{const C=vt?.u,Q=C?.byId.get(A);if(Q===void 0||!C)return A;const J=C.bodies[Q].node;return A===Po&&J.agentProfile?.name||J.title};function tt(A){const C=vt?.u,Q=C?.byId.get(A);if(!C||Q===void 0)return null;const J=C.bodies[Q],K=N=>{const fe=C.byId.get(N);return fe!==void 0&&!!C.bodies[fe].node.isBot};return J.kind==="person"&&K("netzwerken")?"netzwerken":K(A)?A:[...J.path].reverse().map(N=>N.id).find(K)??null}let Oe=0;function st(A,C=ie){R=A,ie=C,window.clearInterval(Oe),m.className="aud-lead "+{ruht:"",spricht:"spricht",hört:"hoert",versteht:"denkt",denkt:"denkt"}[A];const Q=()=>A==="spricht"?c(`${C} spricht`,`${C} is speaking`):A==="hört"?c("Du bist dran","Your turn"):A==="versteht"?c("Verstehe …","Understanding …"):A==="denkt"?c(`${C} überlegt … ${Math.round((Date.now()-ve)/1e3)} s`,`${C} is thinking … ${Math.round((Date.now()-ve)/1e3)} s`):C?c(`${C} tritt vor`,`${C} steps forward`):"";p.textContent=Q(),A==="denkt"&&(Oe=window.setInterval(()=>{R==="denkt"&&(p.textContent=Q())},1e3)),k.textContent=A==="hört"?ye?c("Mikro offen","Mic open"):c("Mikro aus","Mic off"):c("Mikro zu","Mic closed"),Y.textContent=A==="hört"?ye?c("Sprich jetzt. „Weiter“ / „der Nächste“ · „zurück“ · „Ende“ – oder → ← Esc.",'Speak now. "Next" / "next please" · "back" · "end" – or → ← Esc.'):c("Ohne Mikrofon: → ← Esc führen weiter.","Without a microphone: → ← Esc lead on."):A==="spricht"?c("Leertaste unterbricht – dann bist du dran.","The space bar interrupts – then it is your turn."):A==="denkt"?c("Leertaste unterbricht und bricht die Antwort ab.","The space bar interrupts and cancels the answer."):A==="versteht"?c("Was du gesagt hast, wird erkannt.","What you said is being recognised."):"",U.hidden=!(A==="spricht"||A==="denkt"),A!=="hört"?m.style.setProperty("--lvl","0"):ee?.()}const Gt=()=>{we?.abort(),we=null;const A=oe;oe=null,A?.pause()},at=()=>{he&&!me&&fetch("/api/bot/cancel",Ye({runId:he})).catch(()=>{}),he=null};function Nt(){!Te||!w||!(R==="spricht"||R==="denkt")||(L++,Gt(),at(),wo(L))}async function wo(A){st("ruht",""),k.textContent=c("Mikro zu","Mic closed"),await ba(450),A===L&&Te&&st("hört")}async function mt(A,C,Q){if(A=zs(A),Q!==L||!A)return;st("spricht",Pe(C));const J=new AbortController;we=J;try{const K=await fetch("/api/tts",{...Ye({text:A,fast:!0,nodeId:C}),signal:J.signal});if(Q!==L||J.signal.aborted)return;if(K.status===200){const N=new Audio(URL.createObjectURL(await K.blob()));oe=N,await new Promise(fe=>{N.onended=N.onerror=N.onpause=()=>fe(),N.play().catch(()=>fe())}),URL.revokeObjectURL(N.src),oe===N&&(oe=null)}else K.status!==204&&(I.textContent=c("Sprachausgabe: ","Voice output: ")+(await K.json().catch(()=>({}))).error),await ba(Math.min(7e3,1200+A.length*45))}catch{}}let wt=null,vo=!0;function Mt(A){const C=wt;if(wt=null,!C||me)return;const Q=vo;vo=!1,fetch("/api/audienz",{...Ye({segment:{...C,how:A},first:Q}),keepalive:!0}).catch(()=>{})}function zo(A,C,Q=""){wt&&wt.nodeId===A||(wt={nodeId:A,bot:C,matter:Q,since:new Date().toISOString()})}function no(A,C=""){const Q=vt?.u,J=A&&Q?Q.byId.get(A):void 0,K=J===void 0||!Q?null:Q.bodies[J],N=A&&Q?yt(Q,A):null;if(Lt=A??"",xo=(vt?.now??0)+(A?900:0),a.classList.remove("show"),u.textContent="",n.textContent=A?c(`Anliegen ${He+1} von ${Se.length}`,`Matter ${He+1} of ${Se.length}`):c("Kanzler","Chancellor"),s.textContent=A?K?.node.title??A:Pe(ja),r.textContent=K&&A?K.path.slice(0,-1).map(ae=>ae.title).join(" › "):"",A){const{q:ae,rec:Be}=es(N);if(i.replaceChildren(document.createTextNode(ae||c("Kein Text zum Anliegen hinterlegt.","No text stored for this matter."))),Be){const be=document.createElement("span");be.className="aud-rec",be.textContent=c("Empfehlung: ","Recommendation: ")+Be,i.append(be)}if(N?.reserve){const be=document.createElement("span");be.className="aud-res",be.textContent=c("Dir vorbehalten: ","Reserved for you: ")+(Kl()[N.reserve]??N.reserve),i.append(be)}}else i.textContent=C;const fe=N?.at?new Date(N.at):null,te=bt(N);l.textContent=A?[fe&&!isNaN(+fe)?c("seit ","since ")+fe.toLocaleDateString(Aa(),{day:"numeric",month:"long",year:"numeric"}):"",N?.by?c("gemeldet von ","reported by ")+N.by:"",te?c(`schon gehört am ${new Date(N.heardAt).toLocaleDateString("de-DE")} – wartet auf den Bot`,`already heard on ${new Date(N.heardAt).toLocaleDateString("en-US")} – waiting for the bot`):""].filter(Boolean).join(" · "):"",h.disabled=!M&&(y||He===0),v.disabled=M,Ee(A&&N?.show?.length?N.show.map(ae=>({node:A,path:ae})):[],!!A)}async function Dt(A,C){const Q=++L;Gt(),at(),y=!0,no(null,A),(!wt||wt.nodeId!==null)&&zo(null,ja),await mt(A,ja,Q),Q===L&&(C?C():wo(Q))}async function ot(){const A=++L;Gt(),at(),y=!1,M=!1;const C=Se[He];no(C),st("ruht",Pe(C));const Q=vt?yt(vt.u,C):null,{q:J,rec:K}=es(Q),N=tt(C)??C;if(zo(C,N,[J,K?c(`Empfehlung: ${K}`,`Recommendation: ${K}`):""].filter(Boolean).join(" – ")),await ba(1500),A!==L)return;const fe=vt?.u,te=fe?.byId.get(C),ae=fe&&te!==void 0?fe.bodies[te].path.slice(0,-1).at(-1)?.title:void 0,Be=ae?c(`Hier ist ${Pe(C)}, aus dem Bereich ${ae}.`,`This is ${Pe(C)}, from ${ae}.`):c(`Hier ist ${Pe(C)}.`,`This is ${Pe(C)}.`),be=J?c(`Ich brauche von dir: ${Xa(J)}${K?` Ich empfehle: ${Xa(K)}`:""}`,`I need from you: ${Xa(J)}${K?` I recommend: ${Xa(K)}`:""}`):c("Ich habe ein Anliegen, aber es steht kein Text dabei.","I have a matter, but there is no text with it.");await mt(`${Be} ${be}`,N,A),A===L&&wo(A)}const It=()=>{const A=Se.length;M=!1,Dt(A===0?c("Blocker gibt es keine. Frag mich, was du wissen willst – oder sag Ende.","There are no blockers. Ask me what you want to know – or say end."):A===1?c("Ein Anliegen wartet auf dich.","One matter is waiting for you."):c(`${A} Anliegen warten auf dich.`,`${A} matters are waiting for you.`),A?()=>void ot():void 0)},bo=()=>{const A=Se.length;M=!0,Dt(c(`Das ${A===1?"war das eine Anliegen":`waren alle ${A} Anliegen`}. Frag mich noch etwas – oder sag Ende.`,`${A===1?"That was the one matter":`Those were all ${A} matters`}. Ask me something else – or say end.`))};function G(A){if(!(!Te||!w)){if(A>0){if(M)return;if(Mt("weiter"),y){Se.length&&ot();return}return He>=Se.length-1?bo():(He++,void ot())}if(Mt("zurück"),M||y||He===0)return void ot();He--,ot()}}async function le(A,C,Q){const J=++L;Gt(),at(),u.textContent="",ve=Date.now(),st("denkt",Pe(A));try{let K;if(me)await ba(900),K={id:"probe",threadId:"probe",status:"fertig",reply:c(`(Probe, kein Lauf) ${Pe(A)} hat gehört: ${C}`,`(Trial, no run) ${Pe(A)} heard: ${C}`)+(/zeig/i.test(C)||oo()!=="de"&&/show/i.test(C)?`
[zeige: CLAUDE.md]`:"")};else{const N=await fetch("/api/bot/run",Ye({nodeId:A,text:C+Ol(),threadId:Qe.get(A)??null,via:"stimme",about:Q&&Q!==A?Q:null}));if(!N.ok)throw new Error(await N.text());if(K=await N.json(),J!==L){fetch("/api/bot/cancel",Ye({runId:K.id})).catch(()=>{});return}for(he=K.id,K.threadId&&Qe.set(A,K.threadId);J===L&&K.status==="läuft";){if(await ba(1500),J!==L)return;K=(await(await fetch("/api/bot/runs")).json()).find(te=>te.id===K.id)??K}}if(J!==L)return;if(he=null,K.status==="fertig"&&K.reply){const N=K.reply.replace(/\n?\s*\[zeige:[^\]]*\]\s*/gi,`
`).trim(),fe=$l(K.reply,A);u.textContent=`${Pe(A)}: ${N}`,a.classList.add("show"),fe.length&&E(fe),await mt(N.replace(/\n*\s*(Bei OK werde ich|On OK I will)[^\n]*$/i,""),A,J)}else u.textContent=K.error||c("Der Lauf ist ohne Antwort zu Ende gegangen.","The run ended without an answer.")}catch(K){if(J!==L)return;he=null,u.textContent=c(`Nicht gesendet: ${K.message}`,`Not sent: ${K.message}`)}J===L&&wo(J)}function ne(A){const C=A.trim();if(!Te||!w||!C)return;const Q=C.toLowerCase().replace(/[^a-zäöüß ]/g," ").replace(/\s+/g," ").trim(),J=Xl(Q);if(J)return I.textContent=c(`„${C}“ – ${J==="next"?"weiter":J==="prev"?"zurück":J==="end"?"Ende":"noch einmal"}`,`"${C}" – ${J==="next"?"next":J==="prev"?"back":J==="end"?"end":"once more"}`),J==="next"?G(1):J==="prev"?G(-1):J==="end"?Bo():y?void(M?bo():It()):void ot();if(!Q)return;const K=y?null:Se[He],N=K&&!Qs(C)?tt(K):ja;if(!N){u.textContent=c("Für diesen Körper ist kein Bot zuständig.","No bot is in charge of this body.");return}I.textContent=c(`„${C}“ → an ${Pe(N)}`,`"${C}" → to ${Pe(N)}`),le(N,C,K)}async function Ae(A){if(!Te||!w||R!=="hört")return;const C=L;st("versteht");try{const Q=await fetch("/api/stt",{method:"POST",headers:{"Content-Type":A.type},body:A}),J=await Q.json();if(!Te||!w||C!==L)return;if(!Q.ok||J.error)throw new Error(J.error||Q.statusText);J.text?.trim()&&ne(J.text)}catch(Q){I.textContent=c("Spracherkennung: ","Speech recognition: ")+Q.message}C===L&&Te&&R==="versteht"&&st("hört")}const Ie=()=>{try{return Math.max(1.8,Number(JSON.parse(localStorage.getItem("mind-voice-pref")||"{}").pause)||0)}catch{return 1.8}};async function Fe(){const A=new AbortController;q=A;try{ee=await Rs(A.signal,{mode:()=>R==="hört"?"waiting":"muted",preferences:()=>({pause:Ie()}),sensitivity:()=>"normal",level:C=>{R==="hört"&&m.style.setProperty("--lvl",String(Math.min(1,C)))},interrupt:()=>{},utterance:C=>void Ae(C)}),ye=!A.signal.aborted,R==="hört"&&st("hört")}catch(C){ye=!1,A.signal.aborted||(I.textContent=c("Mikrofon: ","Microphone: ")+C.message+c(" – die Pfeiltasten führen weiter."," – the arrow keys lead on."),R==="hört"&&st("hört"))}}let Te=!1,it=/audienz/.test(location.hash),Se=[],He=0,Lt="",xo=0,vt=null;const ht=new Map,yt=(A,C)=>{const Q=A.byId.get(C);return Q===void 0?null:A.bodies[Q].node.blocker??null},bt=A=>!!A?.heardAt&&A.heardAt>(A.changedAt??A.at??"");function sa(A=!1){const C=vt;return!C||!C.on?(it=!0,V=A,!1):(Te&&Bo(),Se=C.u.bodies.filter(Q=>Q.node.blocker).map(Q=>Q.id).sort((Q,J)=>{const K=yt(C.u,Q),N=yt(C.u,J);return+bt(K)-+bt(N)||(K?.at??"").localeCompare(N?.at??"")}),it=!1,!Se.length&&!A?(Fn(c("Niemand wartet: kein Planet hat ein Anliegen.","Nobody is waiting: no planet has a matter.")),!1):(w=A,o.classList.toggle("real",w),I.textContent="",u.textContent="",st("ruht",""),Te=!0,He=0,Lt="",o.hidden=!1,document.body.classList.add("aud-on"),requestAnimationFrame(()=>o.classList.add("on")),window.universe?.command("Übersicht"),w&&(Qe.clear(),wt=null,vo=!0,ye=!1,Fe(),It()),!0))}function Bo(){w&&Mt("ende"),L++,Gt(),at(),q?.abort(),q=null,ee=null,ye=!1,window.clearInterval(Oe),ce(),f=[],w=!1,y=!1,M=!1,Te=!1,document.body.classList.remove("aud-on"),o.classList.remove("on"),a.classList.remove("show"),window.setTimeout(()=>{Te||(o.hidden=!0)},900),/audienz/.test(location.hash)&&history.replaceState(null,"",location.pathname+location.search)}function Vo(A){if(!Te)return;if(w)return G(A);const C=Math.max(0,Math.min(Se.length-1,He+A));C!==He&&(He=C,a.classList.remove("show"))}function Fn(A){s.textContent="",n.textContent="",r.textContent="",l.textContent="",i.textContent=A,o.hidden=!1,o.classList.add("on"),a.classList.add("show"),window.setTimeout(()=>{Te||(a.classList.remove("show"),o.classList.remove("on"),o.hidden=!0)},4e3)}h.onclick=()=>Vo(-1),v.onclick=()=>Vo(1),x.onclick=Bo,P.onclick=()=>{sa(!0)},U.onclick=Nt,window.addEventListener("keydown",A=>{if(!Te||A.metaKey||A.ctrlKey||A.altKey||A.target instanceof HTMLInputElement||A.target instanceof HTMLTextAreaElement)return;const C=A.key==="ArrowRight"?1:A.key==="ArrowLeft"?-1:0;if(C)Vo(C);else if(A.key===" ")w?Nt():Vo(1);else if(A.key==="Escape")D.hidden?Bo():ce();else return;A.preventDefault(),A.stopImmediatePropagation()},!0),window.addEventListener("hashchange",()=>{if(/audienz/.test(location.hash)&&!Te){const A=/audienz(?!-demo)/.test(location.hash);sa(A)||(it=!0,V=A)}});function Sn(A,C){if(w){C>xo&&a.classList.add("show");return}const Q=Se[He];if(Q===Lt){C>xo&&a.classList.add("show");return}Lt=Q,xo=C+900;const J=A.byId.get(Q),K=J===void 0?null:A.bodies[J],N=yt(A,Q);n.textContent=c(`Anliegen ${He+1} von ${Se.length}`,`Matter ${He+1} of ${Se.length}`),s.textContent=K?.node.title??Q,r.textContent=K?K.path.slice(0,-1).map(te=>te.title).join(" › "):"",i.textContent=N?.text?.trim()||c("Kein Text zum Anliegen hinterlegt.","No text stored for this matter.");const fe=N?.at?new Date(N.at):null;l.textContent=[fe&&!isNaN(+fe)?c("seit ","since ")+fe.toLocaleDateString(Aa(),{day:"numeric",month:"long",year:"numeric"}):"",N?.by?c("gemeldet von ","reported by ")+N.by:""].filter(Boolean).join(" · "),h.disabled=He===0,v.disabled=He===Se.length-1}const g=new Ne,W=new Ne,$=new Ne,ue=new Ne;function re(A){vt=A,it&&A.on&&A.u.bodies.length>1&&sa(V);{const te=A.on&&!Te?A.u.bodies.reduce((Be,be)=>Be+(be.node.blocker?1:0),0):-1,ae=te<0?"":te?c(`Audienz · ${te}`,`Audience · ${te}`):c("Audienz","Audience");P.hidden!==te<0&&(P.hidden=te<0),ae&&P.textContent!==ae&&(P.textContent=ae)}if(Te&&!A.on&&Bo(),!Te&&!ht.size)return;const C=new Map;if(Te){const te=!(w&&y)&&Se.length>0,ae=te?He+1:M?Se.length:He;te&&C.set(Se[He],Pl);for(let Be=0;Be<Jl&&ae+Be<Se.length;Be++)C.set(Se[ae+Be],Hl(Be));Sn(A.u,A.now)}for(const[te,ae]of C){const Be=ht.get(te);Be?(Be.to=ae,Be.in=!0):ht.set(te,{id:te,w:0,spot:{...ae,x:ae.x+.5,y:ae.y+.15},to:ae,in:!0})}for(const te of ht.values())C.has(te.id)||(te.in=!1);const Q=A.camera.matrixWorld.elements,J=Math.tan(A.camera.fov*Math.PI/360),K=1-Math.exp(-A.dt*3.2);W.set(Q[0],Q[1],Q[2]),$.set(Q[4],Q[5],Q[6]),ue.set(-Q[8],-Q[9],-Q[10]);const N=A.camera.position;let fe=A.camera.near;for(const te of[...ht.values()]){const ae=A.u.byId.get(te.id);if(te.w=Math.max(0,Math.min(1,te.w+(te.in?1:-1)*A.dt/(te.in?1.6:2.2))),ae===void 0||!te.in&&te.w<=0){ht.delete(te.id);continue}te.spot.x+=(te.to.x-te.spot.x)*K,te.spot.y+=(te.to.y-te.spot.y)*K,te.spot.r+=(te.to.r-te.spot.r)*K;const Be=ae*3;g.set(A.P[Be]-N.x,A.P[Be+1]-N.y,A.P[Be+2]-N.z);let be=g.dot(ue);const Ft=be<A.camera.near*4;Ft&&(be=Math.max(g.length(),A.camera.near*4));const se=Ft?0:g.dot(W)/(be*J),X=Ft?0:g.dot($)/(be*J),xe=A.size[ae]/(te.spot.r*J),de=Wl(te.w),Ce=Math.exp(Math.log(be)*(1-de)+Math.log(xe)*de),Ve=(se+(te.spot.x-se)*de)*Ce*J,Ze=(X+(te.spot.y-X)*de)*Ce*J;A.P[Be]=N.x+ue.x*Ce+W.x*Ve+$.x*Ze,A.P[Be+1]=N.y+ue.y*Ce+W.y*Ve+$.y*Ze,A.P[Be+2]=N.z+ue.z*Ce+W.z*Ve+$.z*Ze,fe=Math.min(fe,Math.max(.01,(Ce-A.size[ae]*2.5)*.5))}fe<A.camera.near&&(A.camera.near=fe,A.camera.updateProjectionMatrix())}const ke=new Map;function Le(A){const C=vt;if(!ht.size||!C)return-1;const Q=C.u.bodies[A],J=Q&&ht.get(Q.id);if(!J||J.w<.02)return-1;if(C.looks[A*10]>=0)return A;let K=ke.get(A);if(K===void 0||C.looks[K*10]<0){const N=[];for(let fe=0;fe<C.u.bodies.length;fe++)C.looks[fe*10]>=0&&N.push(fe);K=N.length?N[Math.floor(Q.seed*N.length)%N.length]:A,ke.set(A,K)}return K}return window.universeAudienz={start:sa,stop:Bo,next:()=>Vo(1),prev:()=>Vo(-1),hear:ne,set dry(A){me=A},get dry(){return me},interrupt:Nt,showFile:(A,C)=>E([{node:A,path:C}]),get state(){return{active:Te,real:w,optio:y,over:M,stage:R,speaker:ie,at:He,total:Se.length,now:Se[He]??null,guests:[...ht.values()].map(A=>({id:A.id,w:+A.w.toFixed(2),in:A.in})),mic:ye,label:p.textContent,shown:f.map(A=>`${A.node}/${A.path}`),showing:b}}},{place:re,guest:Le}}const tc=420;function oc(e,o=tc){const t=Math.floor(e.length/4),a=Math.min(o,t),n=new Float32Array(a*4);for(let s=0;s<a;s++){const r=Math.floor((s+.5)*t/a)*4;n.set(e.subarray(r,r+4),s*4)}return n}const ac=`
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
}`,nc=`
varying vec2 vP; varying vec3 vCol;
void main() {
  float a = exp(-dot(vP, vP) * 3.4) - 0.034;                    // soft to the rim, nothing at the corners
  if (a <= 0.0) discard;
  gl_FragColor = vec4(vCol * a, 0.0);
}`,sc=`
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
`,Ko={way:'<svg viewBox="0 0 20 20"><circle cx="4" cy="15.5" r="1.8"/><circle cx="16" cy="4.5" r="1.8"/><path d="M5.6 14.4C9 12 7 8.5 10.2 7.6c1.8-.5 3 .2 4.4-2"/></svg>',open:'<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="2"/><path d="M10 8V3.2M10 12v4.8M8 10H3.2M12 10h4.8"/><circle cx="10" cy="2.6" r=".9"/><circle cx="10" cy="17.4" r=".9"/><circle cx="2.6" cy="10" r=".9"/><circle cx="17.4" cy="10" r=".9"/></svg>',mail:'<svg viewBox="0 0 20 20"><rect x="2.8" y="4.8" width="14.4" height="10.4" rx="1.8"/><path d="m3.4 6 6.6 5 6.6-5"/></svg>',wa:'<svg viewBox="0 0 20 20"><path d="M10 2.8a7.2 7.2 0 0 0-6.2 10.9L3 17l3.4-.8A7.2 7.2 0 1 0 10 2.8z"/><path d="M7.4 7.2c-.3 1.200.6 2.800 1.800 3.900 1.100 1 2.400 1.600 3.400 1.400l.5-1.300-1.500-.8-.7.7c-.8-.3-1.700-1.200-2-2l.7-.7-.8-1.500z"/></svg>',li:'<svg viewBox="0 0 20 20"><rect x="2.8" y="2.8" width="14.4" height="14.4" rx="2.4"/><path d="M6.4 8.6v5M6.4 6.1v.1M9.6 13.600v-5M9.600 10.800c0-1.400 1-2.200 2.100-2.200s1.900.8 1.900 2.200v2.800"/></svg>',about:'<svg viewBox="0 0 20 20"><circle cx="7" cy="7.4" r="2.600"/><path d="M2.600 15.600c.4-2.400 2.200-3.800 4.400-3.800 1.200 0 2.300.4 3.100 1.200"/><path d="M12 9.400h5.400v4.400h-2.600l-1.600 1.600v-1.600H12z"/></svg>',fly:'<svg viewBox="0 0 20 20"><path d="M3.5 10.5 16.5 4l-4.6 12.6-2.3-5.2z"/><path d="M9.6 11.4 16.5 4"/></svg>'},io="255,234,200";function ic(e){const o=document.createElement("style");o.textContent=sc,document.head.appendChild(o);const t=document.getElementById("sky"),a=document.createElement("canvas"),n=a.getContext("2d");a.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none",t.after(a);let s=!0,r=!1,i="",l=!1,d=null,h=0,v=!1;const x=new Map;async function u(E){if(!v){v=!0;try{const w=await(await fetch("/api/state")).json(),y=new Map,M=L=>{const R=E.byId.get(L);return R!==void 0&&(R===0||E.bodies[R].kind==="person")},V=(L,R)=>{L===R||!M(L)||!M(R)||((y.get(L)??y.set(L,new Set).get(L)).add(R),(y.get(R)??y.set(R,new Set).get(R)).add(L))};for(const L of w.edges??[])L.primary||V(L.from,L.to);d=y,x.clear()}catch{}finally{v=!1,h=performance.now()}}}const m=(E,w)=>{const y=E.byId.get(w),M=y===void 0?null:E.bodies[y].node.connectionVia??null,V=M?E.byId.get(M):void 0;return M&&V!==void 0&&V!==y&&E.bodies[V].kind==="person"?M:null};function p(E,w){if(!d)return null;const y=x.get(w.id);if(y)return y;const M=E.bodies[0].id,V=[w.id],L=new Set(V);let R=!0;const ie=()=>{for(let oe=m(E,V[V.length-1]);oe&&!L.has(oe);oe=m(E,oe))V.push(oe),L.add(oe)};if(ie(),V.length===1&&!d.get(w.id)?.has(M)){const oe=new Map([[w.id,""]]),we=[w.id];let q="";for(;we.length&&!q;){const he=we.shift();for(const ee of d.get(he)??[])if(!oe.has(ee)){if(oe.set(ee,he),ee===M||m(E,ee)||d.get(ee)?.has(M)){q=ee;break}we.push(ee)}}if(q){const he=[];for(let ee=q;ee&&ee!==w.id;ee=oe.get(ee))he.unshift(ee);for(const ee of he)ee!==M&&(V.push(ee),L.add(ee));ie()}else R=!1}const me=[0,...V.reverse().map(oe=>E.byId.get(oe)).filter(oe=>oe!==void 0&&oe!==0)],ve={ids:me,known:R};return x.set(w.id,ve),ve}const k=document.createElement("div");k.className="mark-box";const Y=document.createElement("div");Y.className="mark-row",k.append(Y);const U=(E,w,y)=>{const M=document.createElement("button");return M.type="button",M.className="mark-b",M.innerHTML=E+`<span>${w}</span>`,M.setAttribute("aria-label",w),M.onclick=V=>{V.stopPropagation(),y(),F()},Y.append(M),M};let I=-1,D=null;const S=U(Ko.way,c("Weg von dir hierher","The way from you to here"),()=>{s=!s}),B=U(Ko.open,c("Aufklappen: was hier kreist","Unfold: what orbits here"),()=>{r=!r});U(Ko.fly,c("Hinfliegen (Doppelklick)","Fly there (double-click)"),()=>{I>=0&&e.fly(I)});const F=()=>{S.classList.toggle("on",s),B.classList.toggle("on",r)},P=document.createElement("div");P.className="mark-sep",Y.append(P);const f={mail:U(Ko.mail,c("E-Mail","Email"),()=>void _("mail")),whatsapp:U(Ko.wa,"WhatsApp",()=>void _("whatsapp")),linkedin:U(Ko.li,"LinkedIn",()=>void _("linkedin"))},b=U(Ko.about,c("Über diese Person sprechen","Talk about this person"),()=>{I>=0&&e.about(I)});b.classList.add("mark-about"),Y.insertBefore(b,P);const T=E=>E.node.connectionContact??{},H=()=>{const E=D?T(D):{},w={mail:E.email??E.emails?.[0],whatsapp:E.phone,linkedin:E.linkedin},y=D?.node.title??"";Object.keys(f).forEach(M=>{const V=f[M];V.hidden=!D,V.classList.toggle("none",!w[M]);const L=M==="mail"?c("E-Mail","Email"):M==="whatsapp"?"WhatsApp":"LinkedIn";V.querySelector("span").textContent=w[M]?c(`${L} an ${y}`,`${L} to ${y}`):c(`${L}: noch nicht hinterlegt – Klick trägt es ein`,`${L}: not stored yet – a click adds it`)}),P.hidden=!D,b.hidden=!D,D&&(b.querySelector("span").textContent=c(`Über ${y} sprechen`,`Talk about ${y}`),b.setAttribute("aria-label",c(`Über ${y} sprechen`,`Talk about ${y}`)))};async function O(E,w){try{const y=await(await fetch("/api/state")).json(),M=y.nodes.find(R=>R.id===E);if(!M)return!1;const V={...M.connectionContact??{},...w};return Object.keys(V).forEach(R=>{V[R]||delete V[R]}),M.connectionContact=V,(await fetch("/api/state",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(y)})).ok}catch{return!1}}async function _(E){const w=D;if(!w)return;const y=T(w),M=w.node.title,V=[...new Set([y.email,...y.emails??[]].filter(R=>!!R))];let L=E==="mail"?V[0]:E==="whatsapp"?y.phone:y.linkedin;if(E==="mail"&&V.length>1){const R=prompt(c("E-Mail-Adresse auswählen (Nummer):","Choose email address (number):")+`
`+V.map((ie,me)=>me+1+". "+ie).join(`
`));if(!R||(L=V[Number(R)-1],!L))return}if(!L){let R=prompt(E==="mail"?c(`E-Mail-Adresse von ${M}:`,`Email address of ${M}:`):E==="whatsapp"?c(`Mobilnummer von ${M} (mit Ländervorwahl, z. B. +49 …):`,`Mobile number of ${M} (with country code, e.g. +1 …):`):c(`LinkedIn-Profil von ${M} (Adresse):`,`LinkedIn profile of ${M} (address):`),"")?.trim();if(!R)return;if(E==="linkedin"&&!/^https?:\/\//.test(R)&&(R="https://"+R),!(E==="mail"?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(R):E==="whatsapp"?R.replace(/\D/g,"").length>=6:/^https:\/\/([a-z]+\.)?linkedin\.com\//.test(R))){e.note(E==="mail"?c("Das ist keine E-Mail-Adresse.","That is not an email address."):E==="whatsapp"?c("Das ist keine Telefonnummer.","That is not a phone number."):c("Das ist keine LinkedIn-Adresse.","That is not a LinkedIn address."));return}const me=E==="mail"?{email:R}:E==="whatsapp"?{phone:R}:{linkedin:R};if(!await O(w.id,me)){e.note(c("Nicht gespeichert – der Stand hat sich gerade geändert. Bitte noch einmal.","Not saved – the state has just changed. Please try again."));return}w.node.connectionContact={...y,...me},H(),e.note(c(`Bei ${M} hinterlegt.`,`Stored for ${M}.`)),L=R}E==="mail"?location.href="mailto:"+L:E==="whatsapp"?window.open("https://wa.me/"+L.replace(/[^\d+]/g,"").replace(/^\+/,"").replace(/^00/,""),"_blank","noopener"):window.open(L,"_blank","noopener")}F(),H();function ce(E,w){return E.id!==i&&(i=E.id,s=!0,r=!1,F()),Y.querySelector(".mark-wormhole")?.remove(),w&&Y.append(w),I=E.i,B.hidden=!E.children.length,D=E.kind==="person"?E:null,H(),k}function Ee(E){const w=E.selected>=0?E.u.bodies[E.selected]:null,y=E.on&&!!w&&(s||r);if(y!==l&&(l=y,a.style.display=y?"block":"none"),!y||!w)return;const M=Math.min(window.devicePixelRatio||1,2),V=Math.round(E.w*M),L=Math.round(E.h*M);(a.width!==V||a.height!==L)&&(a.width=V,a.height=L),n.setTransform(M,0,0,M,0,0),n.clearRect(0,0,E.w,E.h),n.globalCompositeOperation="lighter",n.lineCap="round",n.lineJoin="round";const R=me=>E.screen[me*4+2]>0?[E.screen[me*4],E.screen[me*4+1],E.screen[me*4+3]]:null,ie=E.now/1e3;if(s){const me=w.kind==="person";me&&!v&&(!d||E.now-h>12e4)&&u(E.u);const ve=me?p(E.u,w):null,oe=me?ve?.ids??[]:w.path.map(ee=>E.u.byId.get(ee.id)).filter(ee=>ee!==void 0);!me&&oe[0]!==0&&oe.unshift(0);const we=oe.filter(ee=>!!R(ee)),q=we.map(R).filter(ee=>!!ee);if(ve&&!ve.known&&q.length>1){n.setLineDash([7,9]),n.beginPath(),n.moveTo(q[0][0],q[0][1]),n.lineTo(q[q.length-1][0],q[q.length-1][1]),n.lineWidth=5,n.strokeStyle=`rgba(${io},.12)`,n.stroke(),n.lineWidth=1.8,n.strokeStyle=`rgba(${io},.85)`,n.stroke(),n.setLineDash([]);const ee=(q[0][0]+q[q.length-1][0])/2,ye=(q[0][1]+q[q.length-1][1])/2;n.globalCompositeOperation="source-over",n.font="11px system-ui, sans-serif",n.textAlign="center",n.lineWidth=3,n.strokeStyle="rgba(6,8,14,.75)",n.strokeText(c("Weg unbekannt","Way unknown"),ee,ye-7),n.fillStyle=`rgba(${io},.9)`,n.fillText(c("Weg unbekannt","Way unknown"),ee,ye-7),n.globalCompositeOperation="lighter"}else if(q.length>1){const ee=()=>{n.beginPath();let ye=q[0][0],Qe=q[0][1];if(E.blackHole&&we[0]===0){const Ye=q[1][0]-ye,Pe=q[1][1]-Qe,tt=Math.hypot(Ye,Pe),Oe=Math.min(tt,q[0][2]*1.07);tt>0&&(ye+=Ye/tt*Oe,Qe+=Pe/tt*Oe)}n.moveTo(ye,Qe);for(let Ye=1;Ye<q.length;Ye++)n.lineTo(q[Ye][0],q[Ye][1])};n.setLineDash([]),ee(),n.lineWidth=9,n.strokeStyle=`rgba(${io},.07)`,n.stroke(),n.lineWidth=3.5,n.strokeStyle=`rgba(${io},.16)`,n.stroke(),n.lineWidth=1.3,n.strokeStyle=`rgba(${io},.7)`,n.stroke(),n.setLineDash([2,16]),n.lineDashOffset=-ie*26,n.lineWidth=2.6,n.strokeStyle="rgba(255,250,240,.85)",ee(),n.stroke(),n.setLineDash([]),q.forEach((ye,Qe)=>{Qe===q.length-1||E.blackHole&&we[Qe]===0||(n.beginPath(),n.arc(ye[0],ye[1],3,0,Math.PI*2),n.fillStyle=`rgba(${io},.85)`,n.fill())}),ve&&(n.globalCompositeOperation="source-over",n.font="11px system-ui, sans-serif",n.textAlign="left",we.forEach((ye,Qe)=>{if(Qe===0||Qe===we.length-1)return;const Ye=q[Qe],Pe=E.u.bodies[ye].node.title;n.lineWidth=3,n.strokeStyle="rgba(6,8,14,.75)",n.strokeText(Pe,Ye[0]+8,Ye[1]-6),n.fillStyle=`rgba(${io},.92)`,n.fillText(Pe,Ye[0]+8,Ye[1]-6)}),n.globalCompositeOperation="lighter")}const he=R(w.i);if(he&&E.blackHole&&w.id==="owner"){const ee=Math.max(12,he[2]*1.5)+5;n.globalCompositeOperation="source-over",n.beginPath(),n.arc(he[0],he[1],ee,0,Math.PI*2),n.lineWidth=1,n.strokeStyle="rgba(195,215,240,.42)",n.stroke(),n.globalCompositeOperation="lighter"}else if(he){const ee=Math.max(12,he[2]*1.5)+5+Math.sin(ie*2.2);n.beginPath(),n.arc(he[0],he[1],ee,0,Math.PI*2),n.lineWidth=1.4,n.strokeStyle=`rgba(${io},.8)`,n.stroke(),n.lineWidth=6,n.strokeStyle=`rgba(${io},.1)`,n.stroke()}}if(r){const me=R(w.i);if(me){w.children.forEach(ve=>{const oe=R(ve);if(!oe)return;n.beginPath();let we=me[0],q=me[1];if(E.blackHole&&w.id==="owner"){const he=oe[0]-we,ee=oe[1]-q,ye=Math.hypot(he,ee);if(ye<=me[2]*1.07)return;we+=he/ye*me[2]*1.07,q+=ee/ye*me[2]*1.07}n.moveTo(we,q),n.lineTo(oe[0],oe[1]),n.lineWidth=1,n.strokeStyle="rgba(214,230,255,.38)",n.stroke(),n.beginPath(),n.arc(oe[0],oe[1],2.6,0,Math.PI*2),n.fillStyle="rgba(226,238,255,.9)",n.fill()}),n.globalCompositeOperation="source-over",n.lineWidth=.85,n.strokeStyle="rgba(195,215,245,.75)";for(const ve of E.leaders??[])n.beginPath(),n.moveTo(ve.x,ve.y),n.lineTo(ve.endX,ve.endY),n.stroke()}}}return{buttons:ce,frame:Ee,get state(){return{way:s,open:r,forId:i}}}}const ts=e=>e.replace(/^[?#]/,"").split("&").includes("fps=1");if(ts(location.search)||ts(location.hash)){const e=document.createElement("div");e.style.cssText="position:fixed;top:8px;right:8px;z-index:9999;padding:4px 8px;border-radius:6px;background:rgba(0,0,0,.55);color:#cfe;font:12px/1.3 ui-monospace,Menlo,monospace;pointer-events:none;white-space:pre",e.textContent=c("… Bilder/s","… fps"),document.body.appendChild(e);const o=[];let t=performance.now(),a=t;const n=s=>{o.push(s-t),t=s;let r=o.reduce((i,l)=>i+l,0);for(;r>1e3&&o.length>1;)r-=o.shift();if(s-a>250){a=s;const i=o.length*1e3/r,l=Math.max(...o);e.textContent=c(`${i.toFixed(0)} Bilder/s
längste Pause ${l.toFixed(0)} ms`,`${i.toFixed(0)} fps
longest gap ${l.toFixed(0)} ms`),e.style.color=i>=55?"#cfe":i>=30?"#fd8":"#f99"}requestAnimationFrame(n)};requestAnimationFrame(n)}const pt=e=>document.getElementById(e),ao=pt("sky"),x0=pt("labels"),a0=pt("card"),On=pt("say"),uo=pt("q"),$o=pt("mic"),Vs=pt("worlds");function rc(){document.title=c("Mind · Universum","Mind · Universe");const e=pt("to-map");e.textContent=c("← Karte","← Map"),e.title=c("Zurück zur 2D-Karte – der gewählte Körper bleibt ausgewählt","Back to the 2D map – the chosen body stays selected"),Vs.title=c("Welt wechseln","Change world"),pt("offline").textContent=c("keine Verbindung","no connection"),pt("talk").setAttribute("aria-label",c("Gespräch","Conversation")),uo.placeholder=c("Bring mich zu … · Zeig mir meine … · Enterprise · Bring mich zurück · Welt Unterwasser","Take me to … · Show me my … · Enterprise · Take me back · World Underwater"),uo.setAttribute("aria-label",c("Befehl","Command")),$o.title=c("Befehl sprechen","Speak a command"),$o.setAttribute("aria-label",$o.title);const o=document.querySelector("#cmd .hint");o&&(o.textContent=c("Ziehen dreht · Rad zoomt · W A S D bewegt · Klick fliegt an · / schreibt · ⌫ zurück","Drag rotates · wheel zooms · W A S D moves · click flies there · / types · ⌫ back"))}rc();const Zt=e=>[parseInt(e.slice(1,3),16)/255,parseInt(e.slice(3,5),16)/255,parseInt(e.slice(5,7),16)/255],Kn=(e,o,t)=>[e[0]+(o[0]-e[0])*t,e[1]+(o[1]-e[1])*t,e[2]+(o[2]-e[2])*t],dt=e=>new Ne(e[0],e[1],e[2]),lc=4,B0=50,fo=An??new Pi({canvas:ao,antialias:!0,alpha:!1,powerPreference:"high-performance"}),Gs=matchMedia("(max-width: 700px) and (pointer: coarse)").matches;fo.setPixelRatio(Math.min(window.devicePixelRatio||1,Gs?1.25:2));const ut=new Hi,pe=new Ji(B0,1,.05,1e6),aa=new URLSearchParams(location.search),Mn=aa.get("centre")!=="sun",po=!["aus","off","0"].includes(aa.get("stars")??""),na=po&&aa.get("grade")!=="classic",os=Number(aa.get("density")??(Gs?"80000":"500000")),Fa=po?Math.min(5e5,Math.max(0,Number.isFinite(os)?Math.floor(os):5e5)):0,n0=Math.floor(Fa*.1),rn=Fa-n0,s0=new Ua,Zn=new Ua,ct={uTime:{value:0},uRes:{value:new Wt(1,1)},uWarp:{value:0},uStarStyle:{value:po?1:0},uArtGrade:{value:na?1:0},uStarNear:{value:0},uPrevVP:{value:s0},uMotionScale:{value:1}};let i0=!1;const go=()=>{const e=new Ki;return e.setAttribute("position",new ua(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e.instanceCount=0,e},xt=(e,o,t,a)=>{const n=new ta(new Float32Array(Math.max(1,t)*a),a);return n.setUsage(_n),e.setAttribute(o,n),n},Tt=(e,o,t,a)=>new qi({vertexShader:e,fragmentShader:o,uniforms:{...ct,...t},depthTest:!1,depthWrite:!1,transparent:a!=="none",blending:a==="none"?$i:_i,blendEquation:Xi,blendSrc:S0,blendDst:a==="add"?S0:ji}),Dn=(e,o)=>{const t=new Eo(e,new Oi);return t.frustumCulled=!1,t.renderOrder=o,ut.add(t),t},Ns=new w0;Ns.setAttribute("position",new ua(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const as=Dn(Ns,0);let Go=go(),Qo=go(),St=go();const Ea=Dn(Go,1),gn=Dn(Qo,2),r0=Dn(St,3),jt=new Wi(new Uint8Array([0,0,0,255]),1,1);jt.needsUpdate=!0;const ge={uCentreHole:{value:new Wt(1,0)},uArtMap:{value:jt},uArtCentre:{value:new Wt(.5,.5)},uArtHalf:{value:1},uArtAngle:{value:0},uArtGas:{value:0},uNeb:{value:jt},uNebK:{value:0},uNebOff:{value:new Wt},uNebSpan:{value:new Wt(1,1)},uFar:{value:jt},uFarK:{value:0},uFarDir:{value:new Ne(1,0,0)},uFarSize:{value:new Wt(.1,.1)},uFar2:{value:jt},uFarK2:{value:0},uFarDir2:{value:new Ne(1,0,0)},uFarSize2:{value:new Wt(.1,.1)},uHoleTex:{value:jt},uHoleSize:{value:new Wt(1,1)},uVol:{value:jt},uVolK:{value:0},uVolC:{value:new Ne},uVolR:{value:new Wt(1,2)},uVolS:{value:new Wt},uVolP:{value:new Ne(1,1,1)},uHole:{value:new Ne},uHoleAxis:{value:new Ne(0,-1,0)},uHoleR:{value:new Wt},uCam:{value:new Ne},uTan:{value:1},uRight:{value:new Ne},uUp:{value:new Ne},uFwd:{value:new Ne},uBgA:{value:new Ne},uBgB:{value:new Ne},uBgC:{value:new Ne}},Io={uHoleImpulse:{value:new Zi},uVoiceRim:{value:0},uNear:{value:0},uGlow:{value:lc},uMinPx:{value:1.3},uBlocker:{value:new Ne},uActive:{value:new Ne},uSelect:{value:new Ne},uBgA:ge.uBgA,uBgB:ge.uBgB,uBgC:ge.uBgC},ya={uColor:{value:new Ne},uDash:{value:0},uWidth:{value:1}};let z=Is({nodes:[],edges:[]}),mn=-1,j=v0(z),ze=new Float32Array(3),qo=new Float32Array(3),ln=new Float32Array(1),l0=[],Qa=new Float32Array(3),Qt=new Float32Array(10),nt=new Float32Array(4),Ge={};const ns=new URLSearchParams(location.search).get("welt")??localStorage.getItem("mind-universe-world")??"";let Re=Ao.find(e=>e.id===ns)??Ao.find(e=>e.aliases.some(o=>o.toLowerCase()===ns))??Ao[0],Ro=new Set,c0=[],wn=null;const Ls=()=>{const e=document.activeElement;return e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement};let De=-1,mo=-1,qe=0,Yo=!0,cn=0;const To=()=>!!j.yRange,Z={target:new Ne,dist:400,yaw:.6,pitch:.55};let je=null,Ca=-1;const fa=[],Sa=new Set,vn=new URLSearchParams(location.search).get("vergleich")==="1",Ys=vn?1e3:Date.now()/1e3%1e5,ss=performance.now();function is(e){const o=Re.palette,t=[1,1,1],a=(s,r)=>Zt(s[r%s.length]);if(e.kind==="sun")return Zt(o.sun);if(e.kind==="person"){const s=a(o.sectors,e.region),r=[1,1,.94,.86,.74,.62][e.tier]??.6;return[s[0]*r,s[1]*r,s[2]*r]}const n=e.zone==="work"?a(o.regions,e.region):e.zone==="life"?a(o.life,e.region):e.zone==="net"?Zt(o.station):Zt(o.dust);return e.kind==="planet"?Kn(n,t,.12):e.kind==="moon"?Kn(n,t,.3):e.kind==="dust"?Kn(n,Zt(o.dust),.55):n}function bn(e,o=!0){const t=new URLSearchParams(location.search),a=[...t.keys()].every(l=>["welt","renderer","vergleich","stars","density","cull","grade","gas","cloud","utm_source"].includes(l));if(e.id!=="weltall"&&(An||o&&a&&t.get("renderer")!=="webgl"&&!location.hash.includes("schau="))){location.href="/universe.html?welt="+e.id+location.hash;return}if(Re=e,ge.uCentreHole.value.y=0,ct.uArtGrade.value=na&&e.id==="weltall"?1:0,ct.uStarStyle.value=po&&e.id==="weltall"?1:0,i0=!1,!e.embed)try{localStorage.setItem("mind-universe-world",e.id)}catch{}const n=e.palette;ge.uBgA.value.copy(dt(Zt(n.bg[0]))),ge.uBgB.value.copy(dt(Zt(n.bg[1]))),ge.uBgC.value.copy(dt(Zt(n.bg[2]))),Io.uBlocker.value.copy(dt(Zt(n.blocker))),Io.uActive.value.copy(dt(Zt(n.active))),Io.uSelect.value.copy(dt(Zt(n.select))),ya.uColor.value.copy(dt(Zt(e.orbit.color))),ya.uDash.value=e.orbit.dash,ya.uWidth.value=e.orbit.width;for(const l of[as,Ea,gn,r0])l.material.dispose();as.material=Tt(Fi,Ii(e.background),ge,"none"),Ea.material=Tt(Ui,Si(e.haze),{},"add"),gn.material=Tt(Ni,Gi,ya,"add");const r=e.id==="weltall"&&!An&&["gargantua","gargantua-v3"].includes(t.get("hole")??"gargantua")?e.body.replace("vec4 worldBody(",(t.get("hole")==="gargantua-v3"?gr:pr)+`
vec4 worldBody(`).replace("vec4 fullHole=blackHole(p,d);","vec4 fullHole=gargantuaExperiment(p,d);"):e.body;r0.material=Tt(Yi,Li(r),Io,"over"),ti(),j=(e.motion??v0)(z),Ea.visible=j.hazes??!e.motion,Hs(),Ks(),qs(),js(),Zs(),Io.uNear.value=e.markers==="near"?1:0,z.bodies.length&&(je=null,Z.dist=qe>=0&&z.bodies[qe]&&De>=0?Jo(j.frame(qe,!1)):j.home,j.homeView&&(Z.yaw=j.homeView.yaw,Z.pitch=j.homeView.pitch)),cc(e.embed);const i=document.documentElement.style;document.documentElement.dataset.world=e.id,i.setProperty("--accent",e.ui.accent),i.setProperty("--panel",e.ui.panel),i.setProperty("--text",e.ui.text),i.setProperty("--page",e.ui.page),i.setProperty("--label-font",e.labels.font),i.setProperty("--label-color",e.labels.color),i.setProperty("--label-shadow",e.labels.shadow),i.setProperty("--label-transform",e.labels.transform),i.setProperty("--label-spacing",e.labels.spacing),i.setProperty("--blocker",n.blocker),i.setProperty("--active",n.active),Vs.replaceChildren(...Ao.map(l=>{const d=document.createElement("button");return d.type="button",d.textContent=l.name,d.className=l.id===e.id?"on":"",d.onclick=()=>{bn(l),gt(c(`Welt: ${l.name}`,`World: ${l.name}`))},d})),o&&(cn=1),Vt()}let ko=null;function cc(e){if(document.body.classList.toggle("embedded",!!e),!e){ko?.remove(),ko=null;return}ko?.getAttribute("src")!==e&&(ko?.remove(),ko=document.createElement("iframe"),ko.id="embed",ko.src=e,ko.title=Re.name,document.body.append(ko))}const dc=()=>j.orbits??(Re.motion?[]:z.orbits);let Ps=[];function Hs(){const e=Ps=dc().map((o,t)=>({orbit:o,originalIndex:t})).filter(({orbit:o})=>o.draw);Qo.dispose(),Qo=go(),Ge.oC=xt(Qo,"iC",e.length,3),Ge.oAx=xt(Qo,"iAx",e.length,3),Ge.oAz=xt(Qo,"iAz",e.length,3),Ge.oRA=xt(Qo,"iRA",e.length,2),e.forEach(({orbit:o},t)=>{Ge.oAx.array.set(o.ax,t*3),Ge.oAz.array.set(o.az,t*3)}),Qo.instanceCount=e.length,gn.geometry=Qo,gn.visible=e.length>0}const xn=new Map,Bn=(e,o)=>{let t=xn.get(e);return t?t.image&&o?.(t):(t=new ar().load(e,a=>{a.anisotropy=Math.min(8,fo.capabilities.getMaxAnisotropy()),a.needsUpdate=!0,o?.(a)}),t.wrapS=nr,xn.set(e,t)),t},hc=na&&aa.get("gas")!=="0",yn={value:0},kt={uCentreHole:ge.uCentreHole,uNucleus:{value:0},uSoftGas:{value:0},uCloudOrganic:{value:aa.get("cloud")==="round"?0:1},uMap:{value:jt},uFade:{value:1},uCentre:{value:new Wt(.5,.5)},uHalf:{value:1}};let lo=null,jo=null,to=null,Ut=null;const d0={value:0};let _o=[],zt=null,ca=0,da=0;const h0={value:1},Ma={value:1};let qt=null;const Js={value:0},A0={value:1};let Bt=null,Jt=-1,y0=0,Kt=0;const Ws={value:0},u0={value:1},rs=new Ne;function Ac(e){const o=new Float32Array(e);for(let t=0;t<e;t++)o[t]=(t+.5)/Math.max(1,e);return new ta(o,1)}function $a(e,o){const t=go(),a=e.length/4;return t.setAttribute("iStar",new ta(e,4)),t.setAttribute("iRank",o?new ta(o,1):Ac(a)),t.instanceCount=a,t}function kn(e,o){const t=e.getAttribute("iRank").array;let a=0,n=t.length;for(;a<n;){const s=a+n>>>1;t[s]<o?a=s+1:n=s}return a}function uc(e){const o=new Float32Array(e*4);let t=77321;const a=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;for(let n=0;n<e;n++){const s=a()*Math.PI*2,r=a()*2-1,i=Math.sqrt(1-r*r),l=.16+.84*Math.cbrt(a()),d=.65+.35*a();o.set([Math.cos(s)*i*l,r*l*d,Math.sin(s)*i*l,a()],n*4)}return o}function fc(e){if(!Bt)return;const o=De>0?De:qe>0?qe:-1,t=o>0&&Z.dist<230;if(Jt!==o&&Kt>.005)Kt=Math.max(0,Kt-e*3);else{if(Jt!==o&&(Jt=o),Jt>0&&z.bodies[Jt]){Ho(Jt,rs),Bt.position.copy(rs);const r=Math.max(35,Math.min(160,(j.size[Jt]??1)*18));Bt.scale.setScalar(r),Bt.rotation.y=z.bodies[Jt].seed*Math.PI*2}const n=Jt>0?pe.position.distanceTo(Bt.position):1/0,s=t&&Jt===o?1-Do.smoothstep(n,28,155):0;Kt+=(s-Kt)*Math.min(1,e*4)}Ws.value=(na?.28:.36)*Kt,u0.value=Math.max(.01,Math.min(1,Kt*1.35));const a=Bt.geometry;a.instanceCount=kn(a,u0.value),Bt.visible=Kt>.005&&Jt>0,y0=Bt.visible?a.instanceCount:0}const ls=new rr,cs=new Ua,ds=new Ua,_a=new Ua,Os=aa.get("cull")!=="0";function pc(e,o){if(!zt)return;zt.rotation.y=e;const t=Z.dist/Math.max(1,j.disc?.half??1),a=1-Do.smoothstep(t,.1,1);Ma.value=.018+.982*a,h0.value=na?.1+.3*a:.18+.62*a;const n=o>.001?80:4;_a.copy(pe.projectionMatrix),_a.elements[0]/=1+2*n/Math.max(1,ct.uRes.value.x),_a.elements[5]/=1+2*n/Math.max(1,ct.uRes.value.y),ds.makeRotationY(e),cs.multiplyMatrices(_a,pe.matrixWorldInverse).multiply(ds),ls.setFromProjectionMatrix(cs),ca=0,da=0;let s=0;for(const{mesh:i,bounds:l}of _o){i.rotation.y=e,i.visible=ls.intersectsBox(l);const d=i.geometry,h=d.getAttribute("iStar").count;d.instanceCount=kn(d,Ma.value),i.visible&&(s+=h,ca+=d.instanceCount,da++)}zt.visible=!Os||t>.65||s>rn*.78;const r=zt.geometry;if(r.instanceCount=kn(r,Ma.value),zt.visible){for(const{mesh:i}of _o)i.visible=!1;ca=r.instanceCount,da=1}}function gc(e){const o=new Float32Array(e*4);let t=918273;const a=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;for(let n=0;n<e;n++){const s=a()*Math.PI*2,r=a()*2-1,i=Math.sqrt(1-r*r),l=7+100*Math.pow(a(),2.3);o.set([Math.cos(s)*i*l,r*l*.78,Math.sin(s)*i*l,a()],n*4)}return o}function Ks(){Ut&&(ut.remove(Ut),Ut.geometry.dispose(),Ut.material.dispose(),Ut=null);for(const l of[lo,jo,to,zt,Bt,qt,..._o.map(d=>d.mesh)])l&&(ut.remove(l),l.geometry.dispose(),l.material.dispose());lo=jo=to=zt=Bt=qt=null,Kt=0,Jt=-1,y0=0,_o=[],ca=0,da=0;const e=j.disc;if(!e)return;kt.uMap.value=Bn(e.image),kt.uCentre.value.set(e.centre[0],e.centre[1]),kt.uHalf.value=e.half,ge.uArtMap.value=kt.uMap.value,ge.uArtCentre.value.copy(kt.uCentre.value),ge.uArtHalf.value=e.half;const o=-e.centre[0]*2*e.half,t=(1-e.centre[0])*2*e.half,a=-e.centre[1]*2*e.half,n=(1-e.centre[1])*2*e.half,s=new w0;s.setAttribute("position",new ua(new Float32Array([o,0,a,t,0,a,t,0,n,o,0,n]),3)),s.setAttribute("uv",new ua(new Float32Array([0,1,1,1,1,0,0,0]),2)),s.setIndex([0,1,2,0,2,3]),lo=new Eo(s,Tt(Ti,Ri,kt,"add")),lo.material.side=er;const r=go(),i=new ta(e.stars,4);r.setAttribute("iStar",i),r.instanceCount=e.stars.length/4,jo=new Eo(r,Tt(F0,I0,kt,"add")),lo.renderOrder=.4,jo.renderOrder=.6;for(const l of[lo,jo])l.frustumCulled=!1,ut.add(l);if(po&&Re.id==="weltall"){const l=oc(e.stars),d=go();d.setAttribute("iStar",new ta(l,4)),d.instanceCount=l.length/4,Ut=new Eo(d,Tt(ac,nc,{...kt,uGlow:d0},"add")),Ut.frustumCulled=!1,Ut.renderOrder=.45,Ut.visible=!1,ut.add(Ut)}if(hc&&Re.id==="weltall"){const l=Math.min(1600,Math.floor(e.stars.length/4/12)),d=new Float32Array(l*4);for(let v=0;v<l;v++){const x=Math.floor(v*e.stars.length/4/l)*4;d.set(e.stars.subarray(x,x+4),v*4)}const h=go();h.setAttribute("iStar",new ta(d,4)),h.instanceCount=l,to=new Eo(h,Tt(F0,I0,{...kt,uSoftGas:yn},"add")),to.frustumCulled=!1,to.renderOrder=.48,to.visible=!1,ut.add(to)}if(Mn&&Re.id==="weltall"&&po&&(qt=new Eo($a(gc(Math.min(22e3,Math.max(4500,Math.floor(Fa*.045))))),Tt(za,Ta,{...kt,uDenseLight:Js,uDenseCutoff:A0,uDenseLocal:{value:1},uNucleus:{value:1}},"add")),qt.frustumCulled=!1,qt.visible=!1,qt.renderOrder=.58,ut.add(qt)),Fa>0&&Re.id==="weltall"){const l=$a(Fs(e.half,rn));zt=new Eo(l,Tt(za,Ta,{...kt,uDenseLight:h0,uDenseCutoff:Ma,uDenseLocal:{value:0}},"add")),zt.frustumCulled=!1,zt.renderOrder=.55,ut.add(zt);const d=Os?Vr(e.half,rn):[];for(const h of d){const v=$a(h.data,h.ranks),x=new Eo(v,Tt(za,Ta,{...kt,uDenseLight:h0,uDenseCutoff:Ma,uDenseLocal:{value:0}},"add"));x.frustumCulled=!1,x.renderOrder=.55,ut.add(x),_o.push({mesh:x,bounds:new tr(new Ne(...h.min),new Ne(...h.max))})}ca=rn,da=_o.length,n0>0&&(Bt=new Eo($a(uc(n0)),Tt(za,Ta,{...kt,uDenseLight:Ws,uDenseCutoff:u0,uDenseLocal:{value:1}},"add")),Bt.frustumCulled=!1,Bt.visible=!1,Bt.renderOrder=.57,ut.add(Bt))}}let co=null;function Zs(){co&&(ut.remove(co.object),co.dispose(),co=null),!(!Re.scene||!z.bodies.length)&&(co=Re.scene({u:z,size:j.size,uniforms:{uTime:ct.uTime,uCam:ge.uCam,uBgA:ge.uBgA,uBgB:ge.uBgB,uBgC:ge.uBgC},state:e=>Ro.has(z.bodies[e].id)?2:z.bodies[e].node.blocker?1:0}),ut.add(co.object))}let Ot=null;function qs(){Ot&&(ut.remove(Ot),Ot.geometry.dispose(),Ot.material.dispose(),Ot=null);const e=j.links;if(!e?.length)return;const o=new w0;o.setAttribute("position",new ua(new Float32Array(e.length*6),3).setUsage(_n)),o.setAttribute("aAlpha",new ua(new Float32Array(e.length*2),1).setUsage(_n)),Ot=new or(o,Tt(Vi,zi,ya,"add")),Ot.frustumCulled=!1,Ot.renderOrder=2.5,ut.add(Ot)}function mc(){const e=j.links;if(!Ot||!e)return;const o=Ot.geometry.getAttribute("position"),t=Ot.geometry.getAttribute("aAlpha"),a=ge.uNebK.value;e.forEach((n,s)=>{o.array.set([ze[n.a*3],ze[n.a*3+1],ze[n.a*3+2],ze[n.b*3],ze[n.b*3+1],ze[n.b*3+2]],s*6);const r=De===n.a||De===n.b?1.8:1,i=(n.region?.5*a:.22*(1-a))*r;t.array[s*2]=i,t.array[s*2+1]=i}),o.needsUpdate=t.needsUpdate=!0}let f0=new Set,Mo=0,Rt=null;const hs=new Set;function js(){f0=new Set;for(const e of Re.backdrops??[])for(const o of z.bodies)o.kind!=="person"&&o.path.some(t=>t.id===e.node)&&!(o.id===e.node&&j.place?.(e.node))&&f0.add(o.i)}function Xs(e){if(hs.has(e))return;hs.add(e);const o=e.images.filter(a=>a.width<=fo.capabilities.maxTextureSize).sort((a,n)=>a.width-n.width),t=a=>{(Rt===e||!Rt)&&(ge.uNeb.value=a,Rt=e)};o.length&&Bn(o[0].url,a=>{t(a),o.length>1&&Bn(o[o.length-1].url,t),e.volume&&e.volume(a.image).then(n=>{const s=new sr(n.image);s.generateMipmaps=!1,s.minFilter=s.magFilter=ir,s.needsUpdate=!0,$s.set(e,{tex:s,g:n})}).catch(n=>console.warn("Gaswolke:",n))})}const $s=new Map;function wc(e){if(Et&&!je){const m=Et;Et=null,xc(m)}else Et&&je&&Et.anchor>=0&&je.toTarget.copy(Da(Et.far,Et.anchor).pos);const o=je?je.toFollow:qe,t=z.bodies[o],a=vc();dn=a,a&&qe<0&&!je&&(Yo=!1);const n=a?.bd??(t?[...t.path].reverse().map(m=>Re.backdrops?.find(p=>p.node===m.id&&!(m.id===t.id&&j.place?.(p.node)))).find(m=>!!m)??null:null);let s=0;if(n){Xs(n);const m=z.byId.get(n.node)??o,p=j.frame(m,!0),k=j.place?.(n.node);if(Rt!==n&&Mo<.02){Rt=n;const Y=n.images.map(U=>xn.get(U.url)).filter(U=>U?.image).pop();Y&&(ge.uNeb.value=Y)}Rt===n&&ge.uNeb.value!==jt&&(s=k?1-Math.min(1,Math.max(0,(pe.position.distanceTo(dt(k.centre))-k.r*2.5)/(k.r*2.5))):1-Math.min(1,Math.max(0,(Z.dist-p*1.3)/(p*3)))),k||j.view?.(m)?ge.uNebOff.value.set(0,0):ge.uNebOff.value.set((pe.position.x-ze[m*3]+pe.position.z-ze[m*3+2])/p*.0035,(pe.position.y-ze[m*3+1])/p*.0035)}Mo+=(s-Mo)*Math.min(1,e*1.6),ge.uNebSpan.value.set(Rt?.span?.[0]??1,Rt?.span?.[1]??1),ge.uNebK.value=Mo*Mo*(3-2*Mo);const r=Rt?$s.get(Rt):void 0,i=Rt?z.byId.get(Rt.node):void 0,l=i!==void 0?j.view?.(i):null;if(r&&i!==void 0&&l){const m=Math.cos(l.pitch);ge.uVol.value=r.tex,ge.uVolK.value=ge.uNebK.value,ge.uVolC.value.set(ze[i*3]+l.dist*m*Math.sin(l.yaw),ze[i*3+1]+l.dist*Math.sin(l.pitch),ze[i*3+2]+l.dist*m*Math.cos(l.yaw)),ge.uVolR.value.set(r.g.shell[0]*l.dist,r.g.shell[1]*l.dist),ge.uVolS.value.set(r.g.dust,r.g.glow),ge.uVolP.value.set(r.g.tiles[0],r.g.tiles[1],r.g.res)}else ge.uVolK.value=0;j.disc&&(kt.uFade.value=(1-.9*ge.uNebK.value)*(.3+.7*Math.min(1,Math.max(0,(Z.dist/j.disc.half-.04)/.55))));let d=1/0,h=null;if(Ue=null,Et)Ue=Et.anchor>=0?Da(Et.far,Et.anchor):Et;else if(a)Ue=a.back;else if(De>=0){const m=Re.far?.find(p=>p.anchor===z.bodies[De]?.id);m&&(h=m,Ue=Da(m,De),d=pe.position.distanceTo(Ue.pos))}const v=[];if([[ge.uFar,ge.uFarK,ge.uFarDir,ge.uFarSize],[ge.uFar2,ge.uFarK2,ge.uFarDir2,ge.uFarSize2]].forEach(([m,p,k,Y],U)=>{const I=Re.far?.[U];if(!I){p.value=0;return}m.value=us(I.image);const D=I.anchor?j.place?.(I.anchor):null,S=D?pe.position.distanceTo(dt(D.centre)):0,B=D?Math.min(3,D.width/Math.max(S,.001)):Math.tan(I.size*Math.PI/360)*2;D?k.value.copy(dt(D.centre)).sub(pe.position).normalize():k.value.set(...I.dir).normalize(),Y.value.set(B,B/I.aspect),p.value=m.value===jt||a?.far===I?0:1,p.value>0&&ge.uFwd.value.dot(k.value)>Math.cos(pe.fov*.9*Math.PI/180)&&v.push(I)}),Ue){const m=Ue.home?j.disc?.image??Ue.far.image:Ue.far.image;ge.uHoleTex.value=us(m),ge.uHoleSize.value.set(1,Ue.home?1:1/Ue.far.aspect)}if(Ue&&ge.uHoleTex.value!==jt){ge.uHole.value.copy(Ue.pos),ge.uHoleR.value.set(Ue.r,1);const m=Ue.far.anchor?j.place?.(Ue.far.anchor):null,p=Ue.far.anchor?z.byId.get(Ue.far.anchor):void 0,k=Ue.home?p!==void 0?Ho(p):new Ne:m?dt(m.centre):null;k&&k.distanceToSquared(Ue.pos)>1e-6&&ge.uHoleAxis.value.copy(k).sub(Ue.pos).normalize(),h&&d<Ue.r*40&&!v.includes(h)&&v.push(h)}else ge.uHoleR.value.y=0;const u=[Re.credit,n&&Mo>.3?n.credit:"",...v.map(m=>m.credit)].filter(Boolean).join(" · ");As.textContent!==u&&(As.textContent=u)}const As=pt("credit"),us=e=>{const o=Bn(e);return o.image?o:jt};let Ue=null,Et=null,p0=!1,dn=null;const Da=(e,o)=>({pos:Ho(o),r:(z.bodies[o]?.radius??1)*3+1.2,far:e,home:!1,anchor:o});function vc(){for(const e of Re.far??[]){const o=e.anchor?j.place?.(e.anchor):null,t=o&&Re.backdrops?.find(s=>s.node===e.anchor);if(!o||!t||pe.position.distanceTo(dt(o.centre))>o.r*5)continue;const a=dt(o.look),n=new Ne().crossVectors(new Ne(0,1,0),a).normalize();return{bd:t,far:e,back:{pos:dt(o.centre).addScaledVector(a,o.r*.62).addScaledVector(n,o.r*.1).add(new Ne(0,-o.r*.1,0)),r:o.r*.06,far:e,home:!0,anchor:-1}}}return null}const bc=e=>({follow:-1,target:e.pos.clone(),dist:e.r*.7,yaw:Z.yaw,pitch:Z.pitch});function _s(e){if(fa.push(In()),De=-1,mo=-1,Vt(),!e.home){const o=Re.backdrops?.find(t=>t.node===e.far.anchor);o&&Xs(o)}ho({...bc(e),warp:1}),Et=e,gt(e.home?c("Durchs Wurmloch zurück in die Milchstraße.","Through the wormhole back to the Milky Way."):c(`Durchs Wurmloch zu ${e.far.name}s Mind.`,`Through the wormhole to ${e.far.name}'s Mind.`))}function xc(e){const o=e.far.anchor?z.byId.get(e.far.anchor):void 0;if(o===void 0)return;if(e.home){const d=Da(e.far,o);qe=-1,Z.target.copy(d.pos),Z.dist=d.r*.7,Mo=0,ge.uNebK.value=0,Ct(o,!1,!1);return}const t=j.place?.(e.far.anchor),a=Re.backdrops?.find(d=>d.node===e.far.anchor);if(!t||!a)return;const n=dt(t.look),s=Math.atan2(-n.x,-n.z),r=Math.asin(-n.y);qe=-1,Yo=!1,Z.target.copy(dt(t.centre)).addScaledVector(n,t.r),Z.dist=t.r*2.4,Z.yaw=s,Z.pitch=r;const i=a.images.map(d=>xn.get(d.url)).filter(d=>d?.image).pop();i&&(Rt=a,ge.uNeb.value=i,Mo=1),ho({follow:-1,target:Z.target.clone(),dist:t.r,yaw:s,pitch:r,warp:.35});const l=z.bodies.filter(d=>d.id!==e.far.anchor&&d.path.some(h=>h.id===e.far.anchor)).length;gt(l?c(`${e.far.name}s Mind: ${l} geteilte Knoten.`,`${e.far.name}'s Mind: ${l} shared nodes.`):c(`${e.far.name}s Galaxie – noch hat ${e.far.name} nichts mit dir geteilt.`,`${e.far.name}'s galaxy – ${e.far.name} has not shared anything with you yet.`))}function Bc(e){if(e.home||De===e.anchor&&qe===e.anchor&&!je){_s(e);return}Ct(e.anchor),gt(c(`Kurs auf ${z.bodies[e.anchor].node.title} – noch ein Klick, und es geht durchs Wurmloch.`,`Heading for ${z.bodies[e.anchor].node.title} – one more click and you go through the wormhole.`))}function ei(e,o){if(!Ue||ge.uHoleR.value.y<=0)return!1;const t=Ue.pos.clone(),a=Ue.pos.clone().addScaledVector(new Ne(0,1,0).applyQuaternion(pe.quaternion),Ue.r);if(t.clone().sub(pe.position).dot(Xo)<=pe.near)return!1;t.project(pe),a.project(pe);const n=d=>[(d.x*.5+.5)*ea,(.5-d.y*.5)*Fo],[s,r]=n(t),[i,l]=n(a);return Math.hypot(e-s,o-r)<Math.max(14,Math.hypot(i-s,l-r)*1.1)}function ti(){Qa=new Float32Array(Math.max(1,z.bodies.length)*3);for(const e of z.bodies)Qa.set(is(e),e.i*3);Qt=new Float32Array(Math.max(1,z.bodies.length)*10);for(const e of z.bodies){const o=Re.look?.(e);o?Qt.set([o.type,...o.knobs,...o.colors[0],...o.colors[1]],e.i*10):Qt[e.i*10]=-1}Ge.hColor&&(z.hazes.forEach((e,o)=>Ge.hColor.array.set(is(z.bodies[e.body]),o*3)),Ge.hColor.needsUpdate=!0)}function yc(e){const o={sel:z.bodies[De]?.id,fol:z.bodies[qe]?.id},t=mn<0,a=new Map(z.bodies.map(i=>[i.id,i.i])),n=ze,s=qo;z=Is(Re.far?Xr(e):e),mn=e.revision,wn=e,oa.refreshed(),j=(Re.motion??v0)(z),j.adopt?.(i=>{const l=a.get(i);return l===void 0?null:[n[l*3],n[l*3+1],n[l*3+2],s[l*3],s[l*3+1],s[l*3+2]]});const r=z.bodies.length;ze=new Float32Array(Math.max(1,r)*3),qo=new Float32Array(Math.max(1,r)*3),ln=new Float32Array(Math.max(1,r)),nt=new Float32Array(Math.max(1,r)*4),l0=z.bodies.map(i=>i.i);for(const i of[Go,St])i.dispose();if(St=go(),Go=go(),Ge={pos:xt(St,"iPos",r,3),vel:xt(St,"iVel",r,3),a:xt(St,"iA",r,4),color:xt(St,"iColor",r,3),state:xt(St,"iState",r,4),look:xt(St,"iLook",r,4),pal1:xt(St,"iPal1",r,3),pal2:xt(St,"iPal2",r,3),hPos:xt(Go,"iPos",z.hazes.length,3),hRS:xt(Go,"iRS",z.hazes.length,2),hColor:xt(Go,"iColor",z.hazes.length,3)},St.instanceCount=r,Go.instanceCount=z.hazes.length,r0.geometry=St,Ea.geometry=Go,Hs(),Ks(),qs(),js(),Zs(),z.hazes.forEach((i,l)=>{Ge.hRS.array[l*2]=i.radius,Ge.hRS.array[l*2+1]=z.bodies[i.body].seed}),ti(),De=o.sel?z.byId.get(o.sel)??-1:-1,qe=o.fol?z.byId.get(o.fol)??0:0,t){Z.dist=j.home,j.homeView&&(Z.yaw=j.homeView.yaw),Z.pitch=j.homeView?j.homeView.pitch:To()?.42:j.disc?.8:Z.pitch;const i=li(),l=Re.shows?.();i?Ct(z.byId.get(i)??Ra(z,i),!1,!1):l&&(Ca=l.target(z),Ct(Ca,!1,!1)),l&&gt(l.title)}if(t&&co?.view){const i=co.view;je=null,qe=-1,Yo=!1,De=-1,Z.target.set(i[0],i[1],i[2]),Z.dist=i[3],Z.yaw=Math.PI+.25,Z.pitch=.3}Vt()}async function k0(){try{let o=xi();if(!o){const a=await fetch("/api/state");if(!a.ok)throw new Error(String(a.status));o=await a.json()}Bi(o);const t=Di(o);(t.revision!==mn||!z.bodies.length)&&yc(t),document.body.classList.remove("offline")}catch{document.body.classList.add("offline"),mn<0&&gt(c("Keine Verbindung zum Mind-Server.","No connection to the Mind server."))}}async function E0(){try{const e=await(await fetch("/api/bot/runs")).json(),o=e.filter(s=>s.status==="läuft"),t=JSON.stringify(o)!==JSON.stringify(c0);c0=o;const a=new Set(e.filter(s=>s.status==="läuft").map(s=>s.nodeId)),n=a.size!==Ro.size||[...a].some(s=>!Ro.has(s));Ro=a,(n||t)&&Vt()}catch{}}const Ho=(e,o=new Ne)=>o.set(ze[e*3],ze[e*3+1],ze[e*3+2]),In=()=>({follow:z.bodies[qe]?.id??null,selected:z.bodies[De]?.id??null,target:[Z.target.x,Z.target.y,Z.target.z],dist:Z.dist,yaw:Z.yaw,pitch:Z.pitch}),Jo=e=>e/Math.sin(B0*Math.PI/360)*1.08,kc=(e,o)=>Jo(j.frame(e.i,o));function ho(e){Et=null;const o=e.follow>=0?Ho(e.follow):e.target.clone(),t=o.distanceTo(Z.target),a=Math.max(Z.dist,e.dist),n=Math.max(Z.dist/e.dist,e.dist/Z.dist),s=e.warp??(t>40&&t>a*1.2?1:n>6?.6:t>a*.5||n>2.5?.25:0);je={t0:performance.now(),dur:s>=1?2600:s>.4?2e3:1300,fTarget:Z.target.clone(),fDist:Z.dist,fYaw:Z.yaw,fPitch:Z.pitch,toFollow:e.follow,toTarget:o,toDist:e.dist,toYaw:e.yaw??Z.yaw+(s>=1?.5:.15),toPitch:e.pitch??Z.pitch,warp:s}}function Ct(e,o=!1,t=!0){if(e<0||!z.bodies[e])return!1;t&&fa.push(In()),De=e,mo=-1;const a=z.bodies[e],n=j.view?.(e);n?ho({follow:e,dist:n.dist,yaw:n.yaw,pitch:n.pitch}):Re.id==="weltall"&&Mn&&a.id==="owner"&&!o?ho({follow:e,dist:Jo(j.size[e]*5.05),pitch:.23}):Re.far?.some(r=>r.anchor===a.id)?ho({follow:e,dist:Jo(a.radius*9),pitch:.32}):ho({follow:e,dist:kc(a,o),pitch:To()?.2:a.children.length||o?.5:.22});const s=/schau=/.test(location.hash)?location.hash.slice(1).split("&").filter(r=>r&&!r.startsWith("zu=")).join("&"):"";try{window.history.replaceState(null,"","#"+(s?s+"&":"")+"zu="+encodeURIComponent(a.id))}catch{}return Vt(),!0}function fs(e){if(e.body>=0){Ct(e.body,!0);return}fa.push(In()),De=-1,Vt();const o=j.region?.(e.key);ho(o?{follow:o.follow,dist:Jo(o.radius),pitch:To()?.2:.95}:{follow:0,dist:Jo(Re.motion?j.radius:e.radius),pitch:To()?.25:.95})}function oi(){fa.push(In()),De=-1,Vt();const e=qe>=0?qe:0;ho({follow:e,dist:Jo(To()?j.radius:Ho(e).length()+j.radius),pitch:To()?.42:.9,warp:.6})}function ai(){const e=fa.pop();if(!e)return!1;const o=e.follow?z.byId.get(e.follow)??-1:-1;return De=e.selected?z.byId.get(e.selected)??-1:-1,ho({follow:o,target:dt(e.target),dist:e.dist,yaw:e.yaw,pitch:e.pitch}),Vt(),!0}function Ec(e,o){let t=0;if(je){const n=je,s=Math.min(1,(e-n.t0)/n.dur),r=s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,i=n.toFollow>=0?Ho(n.toFollow):n.toTarget;Z.target.lerpVectors(n.fTarget,i,r),Z.dist=Math.exp(Math.log(n.fDist)+(Math.log(n.toDist)-Math.log(n.fDist))*r);let l=(n.toYaw-n.fYaw)%(Math.PI*2);l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),Z.yaw=n.fYaw+l*r,Z.pitch=n.fPitch+(n.toPitch-n.fPitch)*r,t=n.warp*Math.pow(Math.sin(Math.PI*s),.9),s>=1&&(qe=n.toFollow,je=null,Yo=!j.view?.(qe),Vt())}else{if(qe>=0&&z.bodies[qe]&&Ho(qe,Z.target),Sa.size&&!Ls()){const n=new Ne(-Math.sin(Z.yaw),0,-Math.cos(Z.yaw)),s=new Ne(Math.cos(Z.yaw),0,-Math.sin(Z.yaw)),r=new Ne,i=(...l)=>l.some(d=>Sa.has(d));i("w","arrowup")&&r.add(n),i("s","arrowdown")&&r.sub(n),i("d","arrowright")&&r.add(s),i("a","arrowleft")&&r.sub(s),i("e"," ")&&(r.y+=1),i("q","c")&&(r.y-=1),r.lengthSq()&&(qe=-1,Yo=!1,Z.target.addScaledVector(r.normalize(),Z.dist*.9*o))}Yo&&!vn&&(Z.yaw+=o*.035)}Z.pitch=Math.max(-1.5,Math.min(1.5,Z.pitch));const a=Math.cos(Z.pitch);return pe.position.set(Z.target.x+Z.dist*a*Math.sin(Z.yaw),Z.target.y+Z.dist*Math.sin(Z.pitch),Z.target.z+Z.dist*a*Math.cos(Z.yaw)),pe.fov=B0+26*t,j.yRange&&(pe.position.y=Math.max(j.yRange[0],Math.min(j.yRange[1],pe.position.y))),j.floorAt&&(pe.position.y=Math.max(pe.position.y,j.floorAt(pe.position.x,pe.position.z)+4)),pe.near=Math.max(.02,Z.dist*.01),pe.far=Z.dist+j.radius*4+1e3,pe.lookAt(Z.target),pe.updateProjectionMatrix(),pe.updateMatrixWorld(),t}const en=new Map;Er();Ar();const Qc=fr(x0,e=>{const o=z.byId.get(e);o!==void 0&&Ct(o)}),qn={focus:0,hover:1,star:2,child:3,region:4};let xa=null,En=[],g0=[];const jn=new Map;let ps="";function Cc(e,o,t){xa=null,En=[],g0=[],Qc(z.bodies.filter(u=>u.node.type==="Person"&&Na(u.id)).map(u=>{const m=u.i*4,p=nt[m],k=nt[m+1],Y=nt[m+3];return{id:u.id,name:u.node.title,x:p,y:k,radius:Y,visible:nt[m+2]>pe.near&&p>=0&&p<=e&&k>=0&&k<=o}}));const a=De>=0&&!je&&Qn.state.open&&Qn.state.forId===z.bodies[De]?.id,n=new Set(a?z.bodies[De].children:[]),s=a?z.bodies[De].id:"";s!==ps&&(ps=s,jn.clear());const r=[];if(a){for(const u of[a0,pt("dock"),pt("top"),document.querySelector(".vox-ui .vox-side.r"),document.querySelector(".vox-ui .vox-side.l")]){if(!u||u.hidden)continue;const m=u.getBoundingClientRect();m.width&&m.height&&r.push({left:m.left-8,top:m.top-8,right:m.right+8,bottom:m.bottom+8})}r.push({left:e/2-165,top:0,right:e/2+165,bottom:112})}const i=new Map,l=(u,m)=>{const p=z.bodies[u];if(!p)return;const k=i.get(p.id);if(k&&qn[k.cls]<=qn[m])return;const Y=(p.node.blocker?" blocked":"")+(Ro.has(p.id)?" running":"");i.set(p.id,{cls:m,body:u,text:p.node.title+(m==="star"&&p.blockIn?`  ● ${p.blockIn}`:""),extra:Y+(m==="star"&&p.blockIn?" has-block":"")})};if(!Re.motion)for(const u of z.regions)u.key.startsWith("tier")&&u.orbit>=0&&i.set("region:"+u.key,{cls:"region",body:-1,pos:Ir(z,u.orbit,.9,No,ze),text:u.label,extra:""});for(const u of z.bodies)(u.kind==="sun"||u.kind==="star"||u.kind==="station")&&l(u.i,"star");if(De>=0&&z.bodies[De]){const u=z.bodies[De].children.map(m=>z.bodies[m]).sort((m,p)=>+!!p.node.isBot-+!!m.node.isBot||p.ext-m.ext).slice(0,28);for(const m of u)l(m.i,"child");l(De,"focus")}for(const u of z.bodies)u.kind==="person"&&Na(u.id)&&l(u.i,"child");if(mo>=0&&!i.has(z.bodies[mo]?.id)&&l(mo,"hover"),dn)for(const u of z.bodies)u.id!==dn.bd.node&&u.path.some(m=>m.id===dn.bd.node)&&l(u.i,u.children.length?"star":"child");Ue?.home&&p0&&ge.uHoleR.value.y>0&&i.set("hole",{cls:"hover",body:-1,pos:[Ue.pos.x,Ue.pos.y-Ue.r*1.1,Ue.pos.z],text:Ue.home?c("Wurmloch · zurück zur Milchstraße","Wormhole · back to the Milky Way"):c(`Wurmloch · ${Ue.far.name}s Mind`,`Wormhole · ${Ue.far.name}'s Mind`),extra:" hole"});for(const[u,m]of en)i.has(u)||(m.el.remove(),en.delete(u));const d=[],h=new Ne,v=u=>u.cls==="focus"?0:a&&n.has(u.body)?.5:qn[u.cls];for(const[u,m]of[...i].sort((p,k)=>v(p[1])-v(k[1]))){const p=a&&n.has(m.body);let k=en.get(u);k||(k={el:document.createElement("div"),text:""},x0.append(k.el),en.set(u,k));const Y=m.text+"|unread:"+Na(u);if(k.text!==Y){const[b,T]=m.text.split("  ● ");if(k.el.textContent=b,k.text=Y,T){const H=document.createElement("span");H.className="badge",H.textContent=" ● "+T,k.el.append(H)}}k.el.className=`lbl ${m.cls}${m.extra}${p?" orbit-callout":""}`,m.pos?h.set(m.pos[0],m.pos[1],m.pos[2]):Ho(m.body,h);const U=h.clone().sub(pe.position).dot(Xo);h.project(pe);const I=(h.x*.5+.5)*e,D=(.5-h.y*.5)*o,S=m.body>=0?Math.max(3,(Ue&&Ue.anchor===m.body?Ue.r*1.05:j.size[m.body])*t(U)):0,B=m.text.length*(m.cls==="focus"?9:p?7.8:7)+14+(Na(u)?35:0);let F=D+Math.min(S,o)+6,P=I,f=U>pe.near&&I>-40&&I<e+40&&F>0&&F<o+10;if(p){if(f=U>pe.near&&I>=0&&I<=e&&D>=0&&D<=o,f){const b=vr(I,D,S,B,e,o,r,nt[De*4],nt[De*4+1],jn.get(u));b?(P=b.x,F=b.y,r.push({...b.rect,left:b.rect.left-4,right:b.rect.right+4,top:b.rect.top-3,bottom:b.rect.bottom+3}),g0.push(b.leader),jn.set(u,b.choice)):f=!1}}else f&&m.cls!=="focus"&&m.cls!=="hover"&&(m.cls==="child"&&S<3.2&&De>=0&&Z.dist>j.frame(De,!0)*6?f=!1:f=!d.some(b=>Math.abs(b[0]-I)<(b[2]+B)/2&&Math.abs(b[1]-F)<17)&&(!a||!r.some(b=>Cs(Ms(I,F,B),b))));if(k.el.style.display=f?"":"none",f&&(k.el.style.transform=`translate(${P.toFixed(1)}px, ${F.toFixed(1)}px) translateX(-50%)`,d.push([P,F,B,0])),f&&m.body>=0&&(m.cls!=="hover"||["sun","star","station"].includes(z.bodies[m.body].kind)||De>=0&&z.bodies[De]?.children.includes(m.body))&&En.push({body:m.body,x:I,y:D,lx:P,by:F,width:B,radius:S}),m.cls==="focus"&&(xa=f?[I,F+26]:null,a)){const b=Math.max(200,Lo.offsetWidth+28,B+20),T=Math.max(110,Lo.offsetHeight+38);r.push({left:I-b/2,top:F-8,right:I+b/2,bottom:F+26+T});const H=Math.min(90,S+12);r.push({left:I-H,top:D-H,right:I+H,bottom:D+H})}}const x=!!xa&&!je&&[...Lo.children].some(u=>!u.hidden);Lo.style.display=x?"flex":"none",x&&(Lo.style.transform=`translate(${xa[0].toFixed(1)}px, ${xa[1].toFixed(1)}px) translateX(-50%)`)}function ni(e){const o=e.kind==="person"?z.bodies[z.byId.get("netzwerken")??-1]:void 0,t=o?.node.isBot?o:e.node.isBot?e:[...e.path].reverse().map(a=>z.bodies[z.byId.get(a.id)??-1]).find(a=>a&&a.node.isBot);return{id:e.id,title:e.node.title,botId:t?.id??null,botTitle:(t?.id===Po?t.node.agentProfile?.name:void 0)||t?.node.title||""}}function Mc(){const e=z.bodies[De],o=e?e.children.slice(0,12).map(t=>`${z.bodies[t].node.title} [${z.bodies[t].id}]`).join(", "):"";return oo()!=="de"?`View "Universe" (3D picture of the same Mind data, world ${Re.name}; instead of the 2D map). `+(e?`Selected and in view: ${Re.kinds[e.kind]} "${e.node.title}" [${e.id}], path ${e.path.map(t=>t.title).join(" › ")}${e.node.blocker?", has a blocker":""}${o?`. In orbit: ${o}`:""}. `:"Nothing selected, looking at the centre. ")+`Camera distance ${Z.dist.toFixed(0)} of ${j.radius.toFixed(0)} (radius of the whole). Controllable here: fly to nodes (ui_anzeigen node or camera.fly_to), zoom out (zoom fit).`:`Ansicht „Universum“ (3D-Darstellung derselben Mind-Daten, Welt ${Re.name}; statt der 2D-Karte). `+(e?`Ausgewählt und im Blick: ${Re.kinds[e.kind]} „${e.node.title}“ [${e.id}], Pfad ${e.path.map(t=>t.title).join(" › ")}${e.node.blocker?", hat einen Blocker":""}${o?`. Im Orbit: ${o}`:""}. `:"Nichts ausgewählt, Blick auf das Zentrum. ")+`Kamera-Abstand ${Z.dist.toFixed(0)} von ${j.radius.toFixed(0)} (Radius des Ganzen). Steuerbar hier: Knoten anfliegen (ui_anzeigen node oder camera.fly_to), herauszoomen (zoom fit).`}const oa=xl({chancellor:()=>{const e=z.byId.get(Po),o=e===void 0?void 0:z.bodies[e]?.node;return o?.isBot?{id:o.id,title:o.agentProfile?.name||o.title,botId:o.id,botTitle:o.agentProfile?.name||o.title}:null},screen:Mc,fly:e=>Ct(z.byId.get(e)??Ra(z,e)),overview:oi,shot:()=>{try{return fo.render(ut,pe),ao.toDataURL("image/jpeg",.7).split(",")[1]??null}catch{return null}},changed:()=>{E0(),k0()},thread:(e,o)=>{const t=z.bodies[0]?.id,a=(wn?.botMessages??[]).filter(n=>(n.from===t&&n.to===e||n.from===e&&n.to===t)&&(!o||n.about===o)&&(n.kind==="frage"||n.kind==="antwort"));return{threadId:a.length?a[a.length-1].threadId:null,msgs:a.slice(-8).map(n=>({role:n.from===t?"user":"assistant",content:n.text}))}}});function Vt(){const e=z.bodies[De];if(a0.hidden=!e,pt("to-map").href=e?"/?focus="+encodeURIComponent(e.id):"/",oa.setBody(e&&!je?ni(e):null),!e){T0();return}const o=(u,m,p)=>{const k=document.createElement(u);return k.className=m,p!==void 0&&(k.textContent=p),k},t=[Re.id==="weltall"&&e.kind==="sun"&&!Mn?c("Zentralgestirn","Central star"):Re.kinds[e.kind],e.node.type,e.node.isBot?"Bot":"",e.tier?Ds[e.tier]:"",Ro.has(e.id)?c("läuft gerade","running now"):""].filter(Boolean).join(" · "),a=e.kind==="person"||e.node.type==="Person";a||T0();const n=a?Mr(z,e.id):e.path.slice(0,-1),s=o("div",a?"path contact-route":"path");n.forEach((u,m)=>{if(a&&n.length<2)return;if(m&&s.append(" › "),a&&u.id===e.id){s.append(o("span","route-current",u.title));return}const p=o("button","",u.title);p.type="button",p.onclick=()=>Ct(z.byId.get(u.id)??-1),s.append(p)});const r=o("a","tomap","2D");r.href="/?focus="+encodeURIComponent(e.id);const i=o("button","close","×");i.type="button",i.title=c("Auswahl aufheben","Clear selection"),i.onclick=()=>{De=-1,Vt()};const l=[],d=[e],h=new Set;for(let u=d.shift();u;u=d.shift()){if(h.has(u.id))continue;h.add(u.id);const m=u.node.blocker;if(m){const p=m.question?.trim()||m.text;if(u.id===e.id)l.push(o("div","blocker",p));else{const k=o("button","blocker soft blocker-jump",p);k.type="button",k.title=c("Zum Blocker: ","To the blocker: ")+u.node.title;const Y=u.id;k.onclick=()=>Ct(z.byId.get(Y)??-1),l.push(k)}}for(const p of u.children){const k=z.bodies[p];k&&k.blockIn&&d.push(k)}}const v=[i,o("h2","",e.node.title),a?n.length>1?s:null:o("div","kind"+(Ro.has(e.id)?" running":""),t),!a&&e.path.length>1?s:null,...l,a?lr(e.node):null,a?Cr(e.node.connectionContact?.phone,e.id,e.node.title):null,a?br(e.node):e.node.summary?o("p","sum",e.node.summary.length>220?e.node.summary.slice(0,220).trimEnd()+" …":e.node.summary):null,a?xr(wn,e.id,u=>Ct(z.byId.get(u)??-1)):e.children.length?o("div","kids",c(`${e.children.length} im Orbit · ${e.desc} insgesamt`,`${e.children.length} in orbit · ${e.desc} in total`)):null,r],x=c0.filter(u=>u.nodeId===e.id);for(const u of x){const m=(wn?.botMessages??[]).find(Y=>Y.runId===u.id&&Y.kind==="frage"),p=o("div","run-detail"),k=z.bodies[z.byId.get(u.from)??-1]?.node.title??u.from;p.append(o("strong","",c("Aktueller Auftrag","Current task")),o("div","run-task",Mi(m?.text)||c("Auftrag noch nicht verfügbar","Task not available yet")),o("div","run-meta",c("Von ","From ")+k+c(" · seit "," · since ")+new Date(u.startedAt).toLocaleTimeString(Aa(),{hour:"2-digit",minute:"2-digit"})),o("div","run-step",xs(u.steps.at(-1)?.text,oo())),o("div","run-meta",c("Letzte Aktivität: ","Last activity: ")+(u.steps.at(-1)?new Date(u.steps.at(-1).at).toLocaleTimeString(Aa()):c("nicht bestätigt","not confirmed")))),v.splice(4,0,p)}a0.replaceChildren(...v.filter(u=>!!u)),Lo.replaceChildren(...[Qn.buttons(e,Dc(e)),e.kind==="person"?null:oa.directButton].filter(u=>!!u))}const Xn=Ll(),gs=ec(),Qn=ic({fly:e=>{Ct(e),gt(c(`Kurs auf ${z.bodies[e].node.title}.`,`Heading for ${z.bodies[e].node.title}.`))},about:e=>{De!==e&&(De=e,Vt()),oa.setBody(ni(z.bodies[e])),oa.directButton?.click()},note:gt});let $n={i:-1,t:0};const Lo=document.createElement("div");Lo.style.cssText="position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:auto;will-change:transform";x0.append(Lo);function Dc(e){const o=Re.far?.find(n=>n.anchor===e.id);if(!o)return null;const t=document.createElement("button");t.type="button",t.className="mark-b mark-wormhole",t.innerHTML='<svg viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="8" ry="4" transform="rotate(-35 10 10)"/><ellipse cx="10" cy="10" rx="4" ry="2" transform="rotate(-35 10 10)"/></svg>';const a=document.createElement("span");return a.textContent=c(`Durchs Wurmloch zu ${o.name}s Mind`,`Through the wormhole to ${o.name}'s Mind`),t.append(a),t.setAttribute("aria-label",a.textContent),t.onclick=n=>{n.stopPropagation(),_s(Da(o,e.i))},t}let ms=0;function gt(e){On.textContent=e,On.classList.add("show"),clearTimeout(ms),ms=window.setTimeout(()=>On.classList.remove("show"),5e3)}function ws(e){const o=ft(e);return Ao.find(t=>[t.id,t.name,...t.aliases].some(a=>ft(a)===o))??Ao.find(t=>[t.name,...t.aliases].some(a=>ft(a).startsWith(o)&&o.length>=3))}function Cn(e){const o=e.trim().replace(/[.!?…]+$/,"").trim(),t=o.toLowerCase();if(!o)return"";let a;if(a=t.match(/^(?:welt|world|wechsle? (?:zur|in die) welt)\s+(.+)$/)){const l=ws(a[1]);return l?(bn(l),c(`Welt: ${l.name}.`,`World: ${l.name}.`)):c(`Die Welt „${a[1]}“ ist noch nicht freigeschaltet. Verfügbar: ${Ao.map(d=>d.name).join(", ")}.`,`The world "${a[1]}" is not unlocked yet. Available: ${Ao.map(d=>d.name).join(", ")}.`)}if(/zur(?:ü|ue)ck\b|^back$|go back/.test(t))return ai()?c("Zurück zur vorherigen Ansicht.","Back to the previous view."):c("Es gibt keine frühere Ansicht.","There is no earlier view.");if(/\benterprise\b|ins (?:welt)?all\b|herauszoomen|rauszoomen|(?:ü|ue)bersicht|gesamtansicht|zoom out|auftauchen/.test(t))return oi(),z.bodies[De]?c(`Weit hinaus – Fokus bleibt auf ${z.bodies[De].node.title}.`,`Far out – focus stays on ${z.bodies[De].node.title}.`):c("Weit hinaus.","Far out.");if(a=o.match(/^(?:zeige?(?: mir)?|show(?: me)?)\s+(?:(?:meine[nr]?|mein|die|den|das|der|my|the)\s+)?(.+)$/i)){const l=G0(z,a[1]);return l?(fs(l),c(`Kurs auf ${l.label}.`,`Heading for ${l.label}.`)):c(`Keine Region „${a[1]}“ gefunden.`,`No region "${a[1]}" found.`)}const n=(o.match(/^(?:bringe? mich (?:zu[rm]?|nach)|warp (?:zu[rm]?|nach|to)|fliege? (?:zu[rm]?|nach)|gehe? zu[rm]?|take me to|go to|warp|zu[rm]?)\s+(.+)$/i)?.[1]??o).trim(),s=Ra(z,n);if(s>=0)return Ct(s),c(`Kurs auf ${z.bodies[s].node.title}.`,`Heading for ${z.bodies[s].node.title}.`);const r=ws(n);if(r)return bn(r),c(`Welt: ${r.name}.`,`World: ${r.name}.`);const i=G0(z,n);return i?(fs(i),c(`Kurs auf ${i.label}.`,`Heading for ${i.label}.`)):c(`Kein Ziel gefunden für „${n}“.`,`No destination found for "${n}".`)}pt("cmd").addEventListener("submit",e=>{e.preventDefault();const o=uo.value;o.trim()&&(gt(Cn(o)),uo.value="",uo.blur())});const vs=window.SpeechRecognition??window.webkitSpeechRecognition;if(vs){const e=new vs;let o=!1;e.lang=Aa(),e.interimResults=!1,e.onresult=t=>{const a=t.results[0][0].transcript;uo.value=a,gt(c(`„${a}“ – ${Cn(a)}`,`"${a}" – ${Cn(a)}`)),uo.value=""},e.onend=()=>{o=!1,$o.classList.remove("on")},e.onerror=t=>gt(t.error==="not-allowed"?c("Mikrofon ist nicht freigegeben.","The microphone is not allowed."):c("Nichts verstanden.","Did not catch that.")),$o.onclick=()=>{if(o){e.stop();return}try{e.start(),o=!0,$o.classList.add("on"),gt(c("Ich höre …","Listening …"))}catch{}}}else $o.hidden=!0;function si(e,o){let t=-1,a=1/0;for(const r of En){const i=Math.abs(e-r.lx),l=Math.abs(o-r.by-7);if(i<=r.width/2+5&&l<=13){const d=l+i/Math.max(1,r.width);d<a&&(a=d,t=r.body)}}if(t>=0)return t;for(const r of En){const i=Math.max(26,Math.min(64,r.radius+18)),l=Math.hypot(e-r.x,o-r.y);if(l<=i){const d=l/i;d<a&&(a=d,t=r.body)}}if(t>=0)return t;let n=-1,s=1e9;for(const r of z.bodies){const i=r.i*4;if(nt[i+2]<=0)continue;const l=Math.max(nt[i+3],12),d=Math.hypot(nt[i]-e,nt[i+1]-o);if(d>l)continue;const h=d/l+nt[i+2]*1e-6;h<s&&(s=h,n=r.i)}return n}const ha=new Map;let ro=null,hn=0;ao.addEventListener("pointerdown",e=>{try{ao.setPointerCapture(e.pointerId)}catch{}ha.set(e.pointerId,{x:e.clientX,y:e.clientY}),ro={x:e.clientX,y:e.clientY,moved:!1},hn=0,uo.blur()});ao.addEventListener("pointermove",e=>{const o=ha.get(e.pointerId);if(!o){const n=si(e.clientX,e.clientY);p0=n<0&&ei(e.clientX,e.clientY),n!==mo&&(mo=n),ao.style.cursor=n>=0||p0?"pointer":"grab";return}const t=e.clientX-o.x,a=e.clientY-o.y;if(o.x=e.clientX,o.y=e.clientY,ha.size===2){const[n,s]=[...ha.values()],r=Math.hypot(n.x-s.x,n.y-s.y);hn&&!je&&(Z.dist=Math.max(ri(),Math.min(j.radius*8,Z.dist*(hn/r)))),hn=r,ro&&(ro.moved=!0);return}if(ro&&Math.hypot(e.clientX-ro.x,e.clientY-ro.y)>5&&(ro.moved=!0),ro?.moved&&!je)if(Yo=!1,e.shiftKey){qe=-1;const n=2*Z.dist*Math.tan(pe.fov*Math.PI/360)/Math.max(1,Fo),s=pe.matrixWorld.elements;Z.target.x+=n*(-t*s[0]+a*s[4]),Z.target.y+=n*(-t*s[1]+a*s[5]),Z.target.z+=n*(-t*s[2]+a*s[6]),ao.style.cursor="grabbing"}else Z.yaw-=t*.005,Z.pitch+=a*.005});const ii=e=>{const o=ro;if(ha.delete(e.pointerId),ha.size||(ro=null),o&&!o.moved&&e.type==="pointerup"){const t=si(e.clientX,e.clientY),a=Ue&&(!Ue.home&&t===Ue.anchor||t<0&&ei(e.clientX,e.clientY))?Ue:null;if(a)Bc(a);else if(t>=0){const n=performance.now(),s=t===$n.i&&n-$n.t<420;$n={i:t,t:n},s?(Ct(t),gt(c(`Kurs auf ${z.bodies[t].node.title}.`,`Heading for ${z.bodies[t].node.title}.`))):(De=t,mo=-1,Vt(),gt(c(`${z.bodies[t].node.title} markiert – Doppelklick fliegt hin.`,`${z.bodies[t].node.title} marked – double-click flies there.`)))}}};ao.addEventListener("pointerup",ii);ao.addEventListener("pointercancel",ii);ao.addEventListener("pointerleave",()=>{mo=-1});const ri=()=>qe>=0&&z.bodies[qe]?j.size[qe]*2.4:.5;ao.addEventListener("wheel",e=>{e.preventDefault(),!je&&(Z.dist=Math.max(ri(),Math.min(j.radius*8,Z.dist*Math.exp(e.deltaY*(e.ctrlKey?.01:.0014)))))},{passive:!1});window.addEventListener("keydown",e=>{if(Ls()){e.key==="Escape"&&document.activeElement===uo&&uo.blur();return}if(!(e.metaKey||e.ctrlKey||e.altKey||e.key==="Enter"&&e.target instanceof HTMLButtonElement)){if(e.key==="/"||e.key==="Enter"){e.preventDefault(),pt("talk").hidden?document.querySelector(".tb.mind")?.click():oa.focusText();return}if(e.key==="Escape"){De=-1,Vt();return}if(e.key==="Backspace"){gt(ai()?c("Zurück zur vorherigen Ansicht.","Back to the previous view."):c("Es gibt keine frühere Ansicht.","There is no earlier view."));return}Sa.add(e.key.toLowerCase()),(e.key.startsWith("Arrow")||e.key===" ")&&e.preventDefault()}});window.addEventListener("keyup",e=>Sa.delete(e.key.toLowerCase()));window.addEventListener("blur",()=>Sa.clear());const li=()=>{const e=location.hash.match(/zu=([^&]+)/);try{return e?decodeURIComponent(e[1]):""}catch{return""}};window.addEventListener("hashchange",()=>{const e=li(),o=e?z.byId.get(e)??Ra(z,e):-1;o>=0&&o!==De&&Ct(o)});const Xo=new Ne;let bs=performance.now(),No=Ys,ea=0,Fo=0,m0=0;function Ic(){const e=window.innerWidth,o=window.innerHeight;e===ea&&o===Fo||(ea=e,Fo=o,fo.setSize(e,o,!1),pe.aspect=e/Math.max(1,o),fo.getDrawingBufferSize(ct.uRes.value),Io.uMinPx.value=1.3*fo.getPixelRatio())}function ci(e){requestAnimationFrame(ci);const o=Math.min(.1,(e-bs)/1e3);if(bs=e,Re.embed)return;if(Ic(),No=Ys+(vn?0:(e-ss)/1e3),ct.uTime.value=vn?1:(e-ss)/1e3,Io.uVoiceRim.value=Re.id==="weltall"?oa.voiceRim:0,j.step(o,No,ze,qo),Ca>=0&&je){const m=Ca;Ca=-1,je.toYaw=Math.atan2(-ze[m*3],-ze[m*3+2])+.65,je.toPitch=.2,je.toDist=Jo(j.size[m]*1.45)}cn=Math.max(0,cn-o*1.6);const t=Math.max(Ec(e,o),Math.sin(cn*Math.PI)*.45);ct.uWarp.value=t,gs.place({now:e,dt:o,u:z,P:ze,size:j.size,camera:pe,on:!To(),looks:Qt}),Zn.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),i0||(s0.copy(Zn),i0=!0),ct.uMotionScale.value=Math.min(2,1/Math.max(.5,o*60));const a=Z.dist/Math.max(1,j.disc?.half??1),n=Do.smoothstep(a,.12,.55),s=Do.smoothstep(Math.max(Math.abs(pe.matrixWorld.elements[9]),Math.abs(pe.position.y)/Math.max(1e-6,pe.position.length())),.1,.42);ct.uStarNear.value=po&&Re.id==="weltall"?1-n*s:0,Ut&&j.disc&&(d0.value=n*(1-s)*(1-.6*t)*(.3+.7*Do.smoothstep(Math.abs(pe.matrixWorld.elements[9]),.02,.22)),Ut.visible=d0.value>.004,Ut.rotation.y=-j.disc.spin*No),ge.uArtGas.value=na&&Re.id==="weltall"&&j.disc?ct.uStarNear.value*(1-.65*Kt):0,ge.uArtAngle.value=j.disc?j.disc.spin*No:0,wc(o),mc(),lo&&(lo.visible=!po||ct.uStarNear.value<.999),Re.id==="weltall"&&po&&(Ea.visible=ct.uStarNear.value<.999&&(j.hazes??!Re.motion)),lo&&jo&&j.disc&&(lo.rotation.y=jo.rotation.y=-j.disc.spin*No),to&&j.disc&&(yn.value=Do.smoothstep(ct.uStarNear.value,.12,.7)*(1-.55*Kt)*(1-.55*t),to.visible=yn.value>.005,to.rotation.y=-j.disc.spin*No),zt&&j.disc&&(pc(-j.disc.spin*No,t),fc(o));const r=pe.matrixWorld.elements,i=Re.id==="weltall"&&Mn&&z.bodies[0]?.id==="owner",l=i?j.size[0]:1,d=Math.max(l,.001),h=ze[0]??0,v=ze[1]??0,x=ze[2]??0;if(bi(i&&(!je||je.toFollow===0),Math.hypot(pe.position.x-h,pe.position.y-v,pe.position.z-x)/d,Math.hypot(Z.target.x-h,Z.target.y-v,Z.target.z-x)/d,localStorage.getItem("mind-universe-ping-sound")!=="aus"),ge.uCentreHole.value.set(l,i?1-Do.smoothstep(pe.position.length()/Math.max(l,.001),45,80):0),qt){const m=pe.position.length()/Math.max(l,.001),p=i?1-Do.smoothstep(m,28,65):0;Js.value=.67*p,A0.value=Math.max(.01,p),qt.visible=p>.008,qt.scale.setScalar(l*.8),qt.geometry.instanceCount=kn(qt.geometry,A0.value)}ge.uRight.value.set(r[0],r[1],r[2]),ge.uUp.value.set(r[4],r[5],r[6]),Xo.set(-r[8],-r[9],-r[10]),ge.uFwd.value.copy(Xo),ge.uTan.value=Math.tan(pe.fov*Math.PI/360),ge.uCam.value.copy(pe.position);const u=z.bodies.length;if(u&&Ge.pos){const m=pe.position.x,p=pe.position.y,k=pe.position.z,Y=Fo/2/ge.uTan.value,U=new Ne;for(let f=0;f<u;f++){const b=ze[f*3],T=ze[f*3+1],H=ze[f*3+2],O=(b-m)*Xo.x+(T-p)*Xo.y+(H-k)*Xo.z;ln[f]=O,O>pe.near?(U.set(b,T,H).project(pe),nt[f*4]=(U.x*.5+.5)*ea,nt[f*4+1]=(.5-U.y*.5)*Fo,nt[f*4+2]=O,nt[f*4+3]=j.size[f]*Y/O):nt[f*4+2]=-1}l0.sort((f,b)=>ln[b]-ln[f]);const I=Ge.pos.array,D=Ge.vel.array,S=Ge.a.array,B=Ge.color.array,F=Ge.state.array;for(let f=0;f<u;f++){const b=l0[f],T=z.bodies[b];I[f*3]=ze[b*3],I[f*3+1]=ze[b*3+1],I[f*3+2]=ze[b*3+2];const H=gs.guest(b);D[f*3]=qo[b*3],D[f*3+1]=qo[b*3+1],D[f*3+2]=qo[b*3+2],S[f*4]=Ue&&!Ue.home&&Ue.anchor===b?.001:j.size[b],S[f*4+1]=H>=0?z0.planet:f0.has(b)?1:z0[T.kind],S[f*4+2]=T.seed,S[f*4+3]=T.tier,B[f*3]=Qa[b*3],B[f*3+1]=Qa[b*3+1],B[f*3+2]=Qa[b*3+2];const O=Ge.look.array,_=Ge.pal1.array,ce=Ge.pal2.array,Ee=(H>=0?H:b)*10;O[f*4]=Qt[Ee],O[f*4+1]=Qt[Ee+1],O[f*4+2]=Qt[Ee+2],O[f*4+3]=Qt[Ee+3],i&&T.id==="owner"&&H<0&&(O[f*4]=-2,O[f*4+1]=Math.abs(pe.position.y-ze[b*3+1])/Math.max(.001,Math.hypot(pe.position.x-ze[b*3],pe.position.y-ze[b*3+1],pe.position.z-ze[b*3+2]))),_[f*3]=Qt[Ee+4],_[f*3+1]=Qt[Ee+5],_[f*3+2]=Qt[Ee+6],ce[f*3]=Qt[Ee+7],ce[f*3+1]=Qt[Ee+8],ce[f*3+2]=Qt[Ee+9],F[f*4]=T.node.blocker&&H<0?1:0,F[f*4+1]=Ro.has(T.id)?1:0,F[f*4+2]=b===De?1:0,F[f*4+3]=b===mo&&b!==De?1:0}Ge.pos.needsUpdate=Ge.vel.needsUpdate=Ge.a.needsUpdate=Ge.color.needsUpdate=Ge.state.needsUpdate=Ge.look.needsUpdate=Ge.pal1.needsUpdate=Ge.pal2.needsUpdate=!0;const P=z.bodies[De];Ps.forEach(({orbit:f,originalIndex:b},T)=>{const H=f.parent*3;Ge.oC.array[T*3]=f.parent<0?0:ze[H],Ge.oC.array[T*3+1]=f.parent<0?0:ze[H+1],Ge.oC.array[T*3+2]=f.parent<0?0:ze[H+2],Ge.oRA.array[T*2]=f.radius,Ge.oRA.array[T*2+1]=f.draw?Re.orbit.alpha*(P&&(P.orbit===b||f.parent===De)?2.6:f.parent<0?1:.7):0}),Ge.oC.needsUpdate=Ge.oRA.needsUpdate=!0,z.hazes.forEach((f,b)=>{Ge.hPos.array[b*3]=ze[f.body*3],Ge.hPos.array[b*3+1]=ze[f.body*3+1],Ge.hPos.array[b*3+2]=ze[f.body*3+2]}),Ge.hPos.needsUpdate=!0,co?.update(ze,qo,o,pe),Cc(ea,Fo,f=>Y/Math.max(f,.001)),Qn.frame({now:e,u:z,screen:nt,w:ea,h:Fo,selected:De,on:!To(),leaders:g0,blackHole:i}),Xn.frame({now:e,dt:o,u:z,P:ze,screen:nt,camera:pe,w:ea,h:Fo,reach:j.disc?j.disc.half*.8:j.radius,on:!To(),blackHole:i,centreSize:j.size[0]}),i?Xn.holeImpulse(e,j.disc?j.disc.half*.8:j.radius,j.size[0],Io.uHoleImpulse.value):Io.uHoleImpulse.value.set(0,0,0,0)}fo.render(ut,pe),Xn.after(),s0.copy(Zn),m0+=(performance.now()-e-m0)*.05}/schau=/.test(location.hash)&&(Re=Ao.find(e=>e.shows?.())??Ao.find(e=>e.scene)??Re);bn(Re,!1);requestAnimationFrame(ci);k0();E0();setInterval(()=>{document.hidden||E0()},4e3);setInterval(()=>{document.hidden||k0()},12e4);window.universe={look:(e,o,t,a=60,n=Math.PI,s=.1)=>{je=null,qe=-1,Yo=!1,Z.target.set(e,o,t),Z.dist=a,Z.yaw=n,Z.pitch=s},command:e=>{const o=Cn(e);return gt(o),o},get state(){return{renderer:An?"webgpu":"webgl",bodies:z.bodies.length,selected:z.bodies[De]?.id??null,follow:z.bodies[qe]?.id??null,dist:Z.dist,yaw:Z.yaw,pitch:Z.pitch,world:Re.id,flying:!!je,history:fa.length,running:[...Ro],cpuMs:Math.round(m0*100)/100,starStyle:po?"photo":"classic",artGrade:na,softGas:to?.visible?yn.value:0,denseStars:zt?Fa:0,denseVisible:ca,localVisible:y0,localFade:Math.round(Kt*100)/100,denseVisibleSectors:da,denseSectors:_o.length,warp:ct.uWarp.value,starNear:ct.uStarNear.value,wormhole:ge.uHoleR.value.y>0?Ue?.home?"home":Ue?.far.anchor??null:null,triangles:fo.info.render.triangles,calls:fo.info.render.calls,scene:co?.stats?.()??null}}};
