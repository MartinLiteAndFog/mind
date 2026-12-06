var Gu=Object.defineProperty;var Vu=(n,e,t)=>e in n?Gu(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Bt=(n,e,t)=>Vu(n,typeof e!="symbol"?e+"":e,t);import{t as T,O as vd,g as xi,a as Hu}from"./i18n-CgP7vUeU.js";import{v as Nt,l as gs,m as Vs,s as Yc,t as Wu,a as Yu}from"./universe-7d7AZqob.js";import{p as Xu,B as Ju,h as Ku,x as qu,C as Zu,y as lh,G as $u,b as ju}from"./io-CDM2l2P_.js";import{b as ef,B as tf,h as nf,H as af,a as sf,c as of,D as rf,d as lf,e as xd,f as wd,g as fo,i as po,L as cf,j as df,O as hf,k as uf}from"./shaders-BoX2U2bm.js";const ch=(n,e)=>n.left<e.right&&n.right>e.left&&n.top<e.bottom&&n.bottom>e.top,dh=(n,e,t,i=20)=>({left:n-t/2,top:e,right:n+t/2,bottom:e+i});function ff(n,e,t,i,a,s,o,r,l,c){const d=i/2,h=Math.min(64,Math.max(3,t)),u=10;if(i>a-2*u)return null;const g=n<r?-1:1,v=e<l?-1:1;let b=null,m=-1;for(const f of[22,44,72,108,155,220,310,430])for(const[_,S]of[[g,0],[-g,0],[g,v],[-g,v],[0,v],[g,-v],[-g,-v],[0,-v]]){m++;const E=n+_*(h+d+f),C=e-10+S*(h+f),x=Math.max(d+u,Math.min(a-d-u,E)),p=Math.max(u,Math.min(s-u-20,C)),w=dh(x,p,i);if(o.some(V=>ch(w,V)))continue;const N=Math.max(w.left,Math.min(w.right,n)),F=Math.max(w.top,Math.min(w.bottom,e)),y=N-n,L=F-e,Q=Math.hypot(y,L);if(Q<h+7)continue;const D=Q+(m===c?-18:0)+Math.abs(x-E)*.12+Math.abs(p-C)*.12;(!b||D<b.score)&&(b={x,y:p,rect:w,choice:m,score:D,leader:{x:n+y/Q*h,y:e+L/Q*h,endX:N,endY:F}})}return b}function pf(n){const e=n.connectionProfile;if(!(e!=null&&e.headline)&&!(e!=null&&e.bio))return null;const t=document.createElement("div");if(t.className="person-bio",t.style.cssText="font-size:13px;line-height:1.55;margin:10px 0",e.headline){const i=document.createElement("strong");i.textContent=e.headline,t.append(i)}if(e.bio){const i=document.createElement("p");i.textContent=e.bio,i.style.cssText="margin:5px 0;opacity:.85",t.append(i)}return t}function mf(n,e,t){if(!n)return null;const i=new Set(n.edges.filter(r=>!r.primary&&r.type==="FRIEND"&&(r.from===e||r.to===e)).map(r=>r.from===e?r.to:r.from)),a=n.nodes.filter(r=>i.has(r.id)&&(r.type==="Person"||r.id==="owner")).sort((r,l)=>r.title.localeCompare(l.title,T("de","en"))).slice(0,3),s=document.createElement("div");s.className="kids person-friends",s.style.cssText="margin:10px 0;opacity:1;font-size:12px;line-height:1.6";const o=document.createElement("strong");if(o.textContent=T("Freunde · Nähe noch offen","Friends · closeness still open"),s.append(o),!a.length){const r=document.createElement("div");r.textContent=T("Engste Freunde noch nicht bestätigt.","Closest friends not confirmed yet."),r.style.opacity=".65",s.append(r)}for(const r of a){const l=document.createElement("button");l.type="button",l.textContent=r.title,l.style.cssText="display:block;background:none;border:0;color:var(--accent);padding:3px 0;cursor:pointer;text-align:left;font:inherit",l.onclick=()=>t(r.id),s.append(l)}return s}let Nl={},Yr=!1;const $o=n=>Nl[n]??0;function hh(n){const e=$o(n);if(!e)return null;const t=document.createElement("span");return t.className="mind-wa-badge",t.title=e+T(" ungelesene WhatsApp-Nachrichten (sichtbare Chatliste)"," unread WhatsApp messages (visible chat list)"),t.style.cssText="display:inline-flex;align-items:center;gap:3px;margin-left:5px;color:#fff;background:#16884c;border-radius:9px;padding:1px 5px;font:600 10px/14px system-ui;vertical-align:middle",t.innerHTML='<svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 3a7 7 0 0 0-6 10.5L3 17l3.5-.9A7 7 0 1 0 10 3z"/><path d="M7 6.8c-2 2 3.8 7.8 6 5.8l-1.6-1.5-1.1.6-2-2 .6-1.2z"/></svg>',t.append(String(e)),t}function gf(){async function n(){try{const e=await fetch("/api/whatsapp/unread",{cache:"no-store"});if(!e.ok)throw Error();const t=await e.json();Yr=!!t.connected,Nl=Yr?t.unread??{}:{}}catch{Yr=!1,Nl={}}}n(),setInterval(()=>void n(),8e3)}function Af(n){const e=n.replace(/\D/g,"").replace(/^00/,"");return/^[1-9]\d{6,14}$/.test(e)?"https://web.whatsapp.com/send?phone="+e:null}let fi=null;function bd(){fi=null}function vf(n,e,t){if(!n)return fi=null,null;if((fi==null?void 0:fi.id)===e&&fi.phone===n)return fi.box;const i=Af(n);if(!i)return null;const a=document.createElement("div");a.className="mind-wa-chat-card",a.style.cssText="display:flex;flex-direction:column;gap:7px;margin:12px 0;padding:10px 0;border-top:1px solid rgba(127,160,175,.22)";const s=document.createElement("div");s.textContent="WhatsApp",s.style.cssText="font-size:12px;font-weight:600;color:#81dba4";const o=document.createElement("span");o.textContent=n,o.style.cssText="font-size:12px;opacity:.85",s.append(" · ",o);const r=document.createElement("a");r.textContent=T("Chat und Bilder öffnen","Open chat and pictures"),r.href=i,r.target="_blank",r.rel="noopener noreferrer",r.style.cssText="display:block;text-align:center;padding:9px 10px;border:1px solid rgba(79,192,132,.5);border-radius:8px;color:#a6eac0;text-decoration:none;background:rgba(22,136,76,.10);font-size:12px",r.addEventListener("click",u=>{if(u.metaKey||u.ctrlKey||u.shiftKey||u.altKey)return;u.preventDefault();const g=Math.min(560,Math.max(320,screen.availWidth*.42)),v=Math.max(480,screen.availHeight-80);window.open(i,"_blank","popup,noopener,noreferrer,width="+Math.round(g)+",height="+v+",left="+Math.max(0,Math.round(screen.availWidth-g))+",top=32")});const l=document.createElement("div");l.textContent=T("Vorschau des geöffneten Chats, nur auf Abruf. Keine dauerhafte Speicherung.","Preview of the open chat, only on request. Nothing is stored permanently."),l.style.cssText="font-size:11px;opacity:.66;line-height:1.4";const c=hh(e);c&&s.append(c);const d=document.createElement("button");d.type="button",d.textContent=T("Chat hier anzeigen","Show the chat here"),d.dataset.mindWaPreview="1",d.dataset.phone=i.split("phone=")[1],d.dataset.name=t,d.style.cssText="width:100%;padding:8px;border:1px solid rgba(79,192,132,.35);border-radius:8px;color:#a6eac0;background:transparent;cursor:pointer;font-size:12px";const h=document.createElement("div");return h.className="mind-wa-preview-content",h.hidden=!0,h.style.cssText="display:flex;flex-direction:column;gap:7px;max-height:48vh;overflow:auto;overscroll-behavior:contain;color:var(--text);font-size:12px;line-height:1.4",h.style.setProperty("display","none"),d.addEventListener("click",async()=>{var g,v;h.hidden=!1,h.style.display="flex",d.disabled=!0,h.textContent=T("WhatsApp-Vorschau wird angefragt …","Requesting WhatsApp preview …");const u=async(b,m)=>{const f=await fetch("/api/whatsapp/preview/"+b,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m),cache:"no-store"});if(!f.ok)throw Error(T("Anfrage fehlgeschlagen","Request failed"));return f.json()};try{const{ticket:b}=await u("request",{id:e});for(let m=0;m<22;m++){if(await new Promise(S=>setTimeout(S,2e3)),(fi==null?void 0:fi.id)!==e)return;const f=await u("poll",{ticket:b});if(f.state==="pending")continue;if(f.state!=="done"||!((g=f.result)!=null&&g.ok)){h.textContent=((v=f.result)==null?void 0:v.reason)??T("Keine Antwort der Erweiterung. WhatsApp Web öffnen und Erweiterung neu laden.","No answer from the extension. Open WhatsApp Web and reload the extension.");return}h.replaceChildren();const _=document.createElement("small");_.textContent=T("Sichtbarer Chat · lokale Momentaufnahme","Visible chat · local snapshot"),h.append(_);for(const S of f.result.messages??[]){const E=document.createElement("div");E.style.cssText="max-width:90%;padding:8px 10px;border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere;align-self:"+(S.out?"flex-end;background:#164734":"flex-start;background:rgba(140,160,180,.14)"),E.append(document.createTextNode(S.text??""));for(const C of S.images??[]){if(typeof C!="string"||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(C))continue;const x=document.createElement("img");x.src=C,x.alt=T("WhatsApp-Bildvorschau","WhatsApp picture preview"),x.style.cssText="display:block;max-width:100%;border-radius:8px;margin-top:5px",E.append(x)}h.append(E)}return}h.textContent=T("Keine Antwort. Bitte die Chrome-Erweiterung aktualisieren und den Chat in WhatsApp Web öffnen.","No answer. Please update the Chrome extension and open the chat in WhatsApp Web.")}catch{h.textContent=T("Vorschau nicht erreichbar. Mind-Server oder Chrome-Erweiterung prüfen.","Preview not reachable. Check the Mind server or the Chrome extension.")}finally{d.disabled=!1}}),a.append(s,r,d,h,l),fi={id:e,phone:n,box:a},a}const Md={sun:0,star:1,planet:2,moon:3,dust:4,person:5,station:6};function xf(n,e){const t=[],i=new Set;let a=e;for(;a&&!i.has(a);){i.add(a);const s=n.byId.get(a),o=s===void 0?void 0:n.bodies[s];if(!o)break;t.unshift({id:o.id,title:o.node.title}),a=o.node.connectionVia}return t}const uh=["",T("Innerster Kreis","Inner circle"),T("Freunde","Friends"),T("Weiterer Freundeskreis","Wider circle of friends"),T("Freunde von Freunden","Friends of friends"),T("Alle anderen","Everyone else")];function li(n,e=0){let t=2166136261^e;for(let i=0;i<n.length;i++)t^=n.charCodeAt(i),t=Math.imul(t,16777619);return t^=t>>>13,t=Math.imul(t,1540483477),t^=t>>>15,(t>>>0)/4294967296}function _n(n){return n.toLowerCase().replace(/ß/g,"ss").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u").replace(/[^a-z0-9]+/g," ").replace(/(.)\1+/g,"$1").trim()}function Ed(n,e){if(n===e)return 0;if(!n.length||!e.length)return Math.max(n.length,e.length);let t=Array.from({length:e.length+1},(i,a)=>a);for(let i=1;i<=n.length;i++){const a=[i];for(let s=1;s<=e.length;s++)a[s]=Math.min(t[s]+1,a[s-1]+1,t[s-1]+(n[i-1]===e[s-1]?0:1));t=a}return t[e.length]}function Ql(n,e){if(!n||!e)return 0;if(n===e)return 1;if(e.startsWith(n+" "))return .92;if((" "+e+" ").includes(" "+n+" "))return .88;if(e.startsWith(n))return .84;if(e.includes(n))return .78;const t=n.split(" "),i=e.split(" "),a=o=>i.some(r=>o===r||o.length>=4&&Ed(o,r)<=(o.length>=8?2:1)||o.length>=3&&r.startsWith(o));if(t.every(a))return .72-.02*Math.abs(i.length-t.length);const s=1-Ed(n,e)/Math.max(n.length,e.length);return s>=.72?s*.8:0}function ro(n,e,t=!1){const i=_n(e);if(!i)return-1;const a=n.byId.get(e.trim());if(a!==void 0)return a;let s=-1,o=.5;for(const r of n.bodies){let l=Math.max(Ql(i,r.norm),Ql(i,_n(r.id))*.95);l&&(l+=(r.children.length?t?.06:.015:0)+(r.node.isBot?.01:0)+(r.kind==="star"?.01:0)+(r.tier?(6-r.tier)*.002:0)-r.path.length*5e-4,l>o&&(o=l,s=r.i))}return s}function _d(n,e){const t=_n(e);if(!t)return null;for(const o of n.regions)if(o.names.some(r=>_n(r)===t))return o;const i=ro(n,e,!0);if(i>=0)return{key:"body:"+n.bodies[i].id,label:n.bodies[i].node.title,names:[],body:i,radius:n.bodies[i].ext,orbit:-1};let a=null,s=.7;for(const o of n.regions)for(const r of o.names){const l=Ql(t,_n(r));l>s&&(s=l,a=o)}return a}function wf(n,e){const t=[Math.cos(e),0,Math.sin(e)],i=Math.cos(n),a=Math.sin(n),s=o=>{const r=t[0]*o[0]+t[1]*o[1]+t[2]*o[2],l=[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]];return[o[0]*i+l[0]*a+t[0]*r*(1-i),o[1]*i+l[1]*a+t[1]*r*(1-i),o[2]*i+l[2]*a+t[2]*r*(1-i)]};return{ax:s([1,0,0]),ay:s([0,1,0]),az:s([0,0,1])}}const Sd=n=>.35/Math.pow(n+1,.8),Gi=Math.PI*2,Xr=(n,e)=>2*Math.asin(Math.min(1,n/e));function fh(n){var q;const e=new Map(n.nodes.map(B=>[B.id,B])),t=new Map;for(const B of n.edges)B.primary&&B.from!==B.to&&e.has(B.from)&&e.has(B.to)&&!t.has(B.to)&&t.set(B.to,B.from);const i=e.has(vd)?vd:(q=n.nodes.find(B=>!t.has(B.id)))==null?void 0:q.id,a={bodies:[],orbits:[],byId:new Map,regions:[],radius:100,coreRadius:50,hazes:[]};if(!i)return a;t.delete(i);const s=new Map;for(const[B,U]of t)s.has(U)||s.set(U,[]),s.get(U).push(B);const o=new Map,r=new Map,l=[i];o.set(i,[{id:i,title:e.get(i).title}]);for(let B=0;B<l.length;B++)for(const U of s.get(l[B])??[])o.has(U)||(o.set(U,[...o.get(l[B]),{id:U,title:e.get(U).title}]),r.set(U,l[B]===i?U:r.get(l[B])),l.push(U));const c=s.get(i)??[],d=B=>{const U=e.get(B);return B==="netzwerken"||U.plane===2?"net":U.plane===1?"life":"work"},h=new Set(Xu(n).map(B=>B.id).filter(B=>B!==i&&e.has(B))),u=new Set(c.filter(B=>!h.has(B))),g=B=>{if(B===i||u.has(B)||h.has(B))return null;const U=t.get(B);if(!U||!o.has(B))return i;if(!e.get(B).isBot)return U;let H=U;for(let J=0;J<64&&H!==i&&!u.has(H)&&!h.has(H)&&!e.get(H).isBot;J++)H=t.get(H)??i;return H},v=new Map;for(const B of n.nodes){const U=g(B.id);U&&(v.has(U)||v.set(U,[]),v.get(U).push(B.id))}const b=Ju(n,i),m=B=>{var Y;const U=b.get(B),H=Zu(n,B),J=e.get(B);return U!==void 0&&U>=2&&(J.connectionVia||H>=4)||(Y=J.remote)!=null&&Y.network&&J.remote.origId!=="netzwerken"?4:H<=3?H:5},f=c.filter(B=>u.has(B)&&d(B)==="work"),_=c.filter(B=>u.has(B)&&d(B)==="life"),S=c.filter(B=>u.has(B)&&d(B)==="net"),E=[i,...f,..._,...S,...h],C=new Set;for(let B=0;B<E.length;B++){const U=E[B];if(C.has(U))continue;C.add(U);const H=e.get(U),J=g(U),Y=J?a.bodies[a.byId.get(J)]:null,X=r.get(U),re=U===i||!X?"core":d(X),we=h.has(U)?m(U):0,Me=U===i?"sun":u.has(U)?re==="net"?"station":"star":h.has(U)?"person":H.isBot?Y&&(Y.kind==="star"||Y.kind==="sun"||Y.kind==="station")?"planet":"moon":"dust",se=Me==="person"?Math.max(0,Ku.indexOf(qu(H).sector)):re==="work"?f.indexOf(X):re==="life"?_.indexOf(X):0,le={i:a.bodies.length,id:U,node:H,kind:Me,zone:re,radius:1,ext:1,parent:Y?Y.i:-1,children:[],orbit:-1,phase:0,dy:0,dr:0,region:Math.max(0,se),tier:we,seed:li(U),path:o.get(U)??[{id:U,title:H.title}],blockIn:0,desc:0,norm:_n(H.title)};a.bodies.push(le),a.byId.set(U,le.i),Y&&Y.children.push(le.i);for(const Ve of v.get(U)??[])E.push(Ve)}for(const B of n.nodes)if(!C.has(B.id)){const U={i:a.bodies.length,id:B.id,node:B,kind:"dust",zone:"core",radius:1,ext:1,parent:0,children:[],orbit:-1,phase:0,dy:0,dr:0,region:0,tier:0,seed:li(B.id),path:[{id:B.id,title:B.title}],blockIn:0,desc:0,norm:_n(B.title)};a.bodies.push(U),a.byId.set(B.id,U.i),a.bodies[0].children.push(U.i)}for(let B=a.bodies.length-1;B>=0;B--){const U=a.bodies[B];U.blockIn+=U.node.blocker?1:0,U.parent>=0&&(a.bodies[U.parent].blockIn+=U.blockIn,a.bodies[U.parent].desc+=U.desc+1)}for(const B of a.bodies){const U=Math.log2(1+B.desc);B.radius=B.kind==="sun"?7:B.kind==="star"?(B.zone==="life"?2.2:2.4)+.35*U:B.kind==="station"?2.4:B.kind==="planet"?1.05+.16*U:B.kind==="moon"?.62+.1*U:B.kind==="person"?[.4,.8,.66,.54,.42,.34][B.tier]:.42+(B.children.length?.18:0)}const x=(B,U,H,J,Y=!0,X=Sd(U))=>a.orbits.push({parent:B,radius:U,...wf(H,J),omega:X,draw:Y})-1,p=(B,U,H,J,Y)=>{const X=B.map(Me=>Xr(Me.ext+J,H)),re=Math.max(0,Gi-X.reduce((Me,se)=>Me+se,0))/B.length;let we=Y;B.forEach((Me,se)=>{Me.orbit=U,Me.phase=we+X[se]/2,we+=X[se]+re})},w=(B,U,H)=>B.length===1||B.reduce((J,Y)=>J+Xr(Y.ext+H,U),0)<=Gi*.97;for(let B=a.bodies.length-1;B>=0;B--){const U=a.bodies[B];if(U.ext=U.radius*1.7,!U.children.length)continue;const H=U.children.map(Me=>a.bodies[Me]).sort((Me,se)=>+!!se.node.isBot-+!!Me.node.isBot||se.ext-Me.ext||Me.seed-se.seed),J=.3+U.radius*.08;let Y=U.radius*1.9+J,X=[],re=0;const we=()=>{const Me=Y+Math.max(...X.map(le=>le.ext)),se=x(U.i,Me,(li(U.id,re+1)-.5)*(U.kind==="sun"?.1:.5),li(U.id,re+77)*Gi);p(X,se,Me,J,li(U.id,re+5)*Gi),Y=Me+Math.max(...X.map(le=>le.ext))+J,U.ext=Y,X=[],re++};for(const Me of H)X.length&&!w([...X,Me],Y+Math.max(Me.ext,...X.map(se=>se.ext)),J)&&we(),X.push(Me);we()}const N=a.bodies[0];let F=N.ext+6;const y=(B,U,H,J)=>{if(!B.length)return-1;let Y=F+Math.max(...B.map(re=>re.ext));for(let re=0;re<400&&!w(B,Y,U);re++)Y*=1.04;const X=x(-1,Y,H,li(J)*Gi);return p(B,X,Y,U,li(J,3)*Gi),F=Y+Math.max(...B.map(re=>re.ext))+U,X},L=B=>B.map(U=>a.bodies[a.byId.get(U)]),Q=y(L(f),5,0,"work"),D=F;F+=6;const V=y(L(_),8,.06,"life");a.coreRadius=F,F+=8;const ne=y(L(S),8,-.05,"net");for(const B of a.bodies)(B.kind==="star"||B.kind==="station")&&a.hazes.push({body:B.i,radius:B.ext*1.25});a.hazes.push({body:0,radius:N.radius*5});const R=[];for(let B=1;B<=5;B++){const U=a.bodies.filter(Ce=>Ce.tier===B).sort((Ce,ze)=>Ce.region-ze.region||Ce.seed-ze.seed);if(!U.length)continue;F+=B===1?10:14;const H=B>=4,J=Math.max(...U.map(Ce=>Ce.ext)),Y=2*(J+(H?.5:.9)),X=F+J,re=Sd(X)*(B%2?1:-1),we=(B%2?1:-1)*.02*B,Me=li("tier",B)*Gi,se=Ce=>Math.max(1,Math.floor(Gi*(X+Ce*Y)*.97/Y));let le=1;for(let Ce=se(0);Ce<U.length;le++)Ce+=se(le);H&&(le=Math.max(le,Math.min(9,Math.ceil(U.length/45))));const Ve=Array.from({length:le},(Ce,ze)=>x(-1,X+ze*Y,we,Me,!H||ze===0||ze===le-1,re)),ge=Array.from({length:le},(Ce,ze)=>se(ze)).reduce((Ce,ze)=>Ce+ze,0);let Ie=0;for(let Ce=0;Ce<le;Ce++){const ze=Ce===le-1?U.length-Ie:Math.min(U.length-Ie,Math.round(U.length*se(Ce)/ge));for(let tt=0;tt<ze;tt++){const rt=U[Ie+tt],ct=Gi/Math.max(1,ze);rt.orbit=Ve[Ce],rt.phase=tt*ct+Ce*.37+(H?(li(rt.id,9)-.5)*Math.max(0,ct-Xr(rt.ext+.3,X+Ce*Y))*.8:0),rt.dr=H?(li(rt.id,11)-.5)*Y*.3:0,rt.dy=H?(li(rt.id,13)-.5)*Math.min(14,le*2.5):0}Ie+=ze}F=X+(le-1)*Y+J+(H?8:0),R.push({key:"tier"+B,label:uh[B],names:[[],["Innerster Kreis","Familie","Engste"],["Freunde","Freundeskreis"],["Weiterer Freundeskreis","Weitere Freunde","Bekannte"],["Freunde von Freunden","Indirekte Kontakte"],["Alle anderen","Gürtel","Kontaktgürtel","Geschäftskontakte","Bekanntschaften"]][B].concat([[],["Inner circle","Family","Closest"],["Friends","Circle of friends"],["Wider circle of friends","Acquaintances"],["Friends of friends","Indirect contacts"],["Everyone else","Belt","Business contacts"]][B]),body:-1,radius:F,orbit:Ve[0]})}return a.radius=F,a.regions.push({key:"work",label:"Work",names:["Work","Arbeit","Arbeitswelt","Hauptäste"],body:-1,radius:D,orbit:Q}),V>=0&&a.regions.push({key:"life",label:"Life",names:["Life","Leben","Privat"],body:-1,radius:a.coreRadius,orbit:V}),a.regions.push(...R),a.regions.push({key:"net",label:T("Netzwerk","Network"),names:["Netzwerk","Kontakte","Network","Connections","Kontaktnetz","Alle Kontakte","Menschen","Heringe","Schwarm"],body:-1,radius:a.radius,orbit:ne}),a.regions.push({key:"all",label:T("Universum","Universe"),names:["Universum","Alles","Gesamtansicht","Welt","Universe","Everything","Overview","World"],body:-1,radius:a.radius,orbit:-1}),a}function mr(n,e,t){for(const i of n.bodies){const a=i.i*3;if(i.orbit<0){t[a]=t[a+1]=t[a+2]=0;continue}const s=n.orbits[i.orbit],o=i.phase+s.omega*e,r=Math.cos(o)*(s.radius+i.dr),l=Math.sin(o)*(s.radius+i.dr),c=s.parent*3;t[a]=(s.parent<0?0:t[c])+s.ax[0]*r+s.az[0]*l+s.ay[0]*i.dy,t[a+1]=(s.parent<0?0:t[c+1])+s.ax[1]*r+s.az[1]*l+s.ay[1]*i.dy,t[a+2]=(s.parent<0?0:t[c+2])+s.ax[2]*r+s.az[2]*l+s.ay[2]*i.dy}}function bf(n,e,t,i,a){const s=n.orbits[e],o=t+s.omega*i,r=Math.cos(o)*s.radius,l=Math.sin(o)*s.radius,c=s.parent*3;return[(s.parent<0?0:a[c])+s.ax[0]*r+s.az[0]*l,(s.parent<0?0:a[c+1])+s.ax[1]*r+s.az[1]*l,(s.parent<0?0:a[c+2])+s.ax[2]*r+s.az[2]*l]}function Xc(n){return{size:Float32Array.from(n.bodies,e=>e.radius),radius:n.radius,home:n.coreRadius*2.5,step(e,t,i,a){mr(n,t+1,a),mr(n,t,i);for(let s=0;s<a.length;s++)a[s]-=i[s]},frame:(e,t)=>{const i=n.bodies[e];return t?i.ext*1.15:i.children.length?i.ext:i.radius*5.5}}}const gr=[.504,.493],Mf=[[-.364,.038],[-.219,.379],[-.302,.301],[.026,.509],[.341,.017],[.199,-.307],[-.316,-.23],[.131,-.406],[-.02,.377],[.4,.204],[.491,.077],[.334,-.302],[-.425,.343],[-.409,-.157],[.349,-.481],[.166,.326],[-.486,0],[-.57,-.122],[-.433,-.314],[.662,.069],[.643,-.173],[.107,-.682]],Ef=192,_f="AQEBAQECAQEBAgICAwQEBQQHBQMFBQQEBQYHBwUFBwcHCAcHCwoJCwsKCwwLCQkICAkICQsLCgoKCgsLDAoJCgoICAgHCAkJCgsMCgoJCQoKCQgJCAgICAgHBwYGBQYFBQUFBQUFBQUMCwUFBQUEBQYDAwMBAgQCAQEBAQAAAQEBAQALBAABAQEBAgIDAwQDAwIDAwMDAwICAgICAgECAgUDAQECAwMDAgICAwMDAgMCAwQDBAMCAgICAgIBAQABAAEBAgICAgIDAwMDAwMDBAQEBAQEBQUFBQcIBwYHBwYIBwgHCggHBwkJCAoIBwgHCAoKCAkLCgoJCgwKCg0MCgoICQgIBwgJCA0LCgkKCgkJCwwICQkICQgICAkGBwYFBQYFBQUGBQUFBAQFBQYFBQYFBAQDBAMCAQICAQEBAQEBAQAAAQEAAQICAgECAgMDAgMDAwQEAgICAwICAgIDAwUEAgICAgMCAgYFAwQDAwMDBAQFBQMDAwICAQEBAQEBAQABBQQCAwMEAwIDBAQDBAMDBAMDBQQEBQcGBgYGBQYKBggIBwcHBwkHBwkIBgcHBwoKBwkKCgoJCgsLChEMCgoKCwsKCQgJCgoKCAgJCAgIDQ4ICwkJCggNCgYGBgYGBgUFBgYGBgcEGA8EBwYGBwYGBQYFBgQEBQMCAgIBAQEBAQEBAQEBAQMCAwUDAgMDAwMEAwQEBQQDBQQDAwQEBQICAwECAgICAwQEAwMDAwMEBAMGBgMFBAICAgEBAgEBAQECAQICAwQDBAQDAwUEBAUEAwMCBAUEBQYFBQUFBgYHCAgICAkHBwgHBwYHCAcHBgcJCQgHCQ0LCwsLCwsNDAsLCwoJCAcICggJCQgHBgYHBwgJCgkICQkJCAcGBQUGBgYGBwYGBgcHDQsGCAcGBwYGBwgGBgYGBQYFAwQDAgMCAQEBAQECAwMDBAQEAwQFBAQDBAUFBQUEBAQEAwQFBQQFBAICAwMDAwQDBAMDAgMDAwQEBAUGBAICAwIBAgMBAQICAgIDBAMEBAMDBAQEBQUDBAQEBAUEBAUFBwQFBwYFCQYHCBcFBAQEBQYFBwUGBgcIBQgGDBUMCwwMDA0ODA0MDA4MCQgICAgIBwcGBQYGBwgHCAkICAkKCAgICAcHBwcHBgYGBgYIBQcICAgICAkJCQoJCQkIBgcGBQUEAwQDAgICAgIEAwMDAwQGBgUEBQUFBQUFBgUFBQMDAwQEBQUFBAMCAgIDAwUDBAMDAgMDAwQCAwQEAwICAwIBAgIBAgMCAwUFBAUFBAQFBgQEBAQFBQQFBgYGBgkGBAUGBAUFAQMFBQcEAwQFBAUGBQYEBQYFBAYGBwoLDgwKDA4MDA0LDQoJCQgIBwcFBQcHBwcHBwgIBwkJCAsKCgkJCQgICAkICAoJCAgHCAgICAkJCQoMCwoKDAwMCgkJBgYGBgQDBAMBAgMEAwMDBAUGBQYFBQUGBQUFBgUFBQUEBQUEBQYEBAMDAgIBAQEDAwICAgMDAwMCAwMDAwICAwMCAQECAwIEBQYGBwUFBQUEBQQEAwMFBAMEBgUFBwgHBAUEAgMEAwIDAwQFAwUHCQUGBAQDBAQEBgcIDAsLDAoICgsKCQkJCAwHBgUFBQQEBQUFBwcHCAgICQoMCwwNDAoLDAsKCgwMCgsLCgoJCQkIBwgJCQkKCwsKCwwLDAsLCQcHBwUEBAICAQMDAwQDBAUFBQUFBAQEBQUEBQQFBgcFBQYFBQYGBQQDAgMCAgECAwICAwMDAwMDAwMDAwQEAwMCAgEBBAQEBQUFBgYGBgYEBAQEAwQEBAQEBgUFBgUFBQUGBAMDAgMFBAQEBAMFCwUFBQQEBAYFBgYHBgYJDAsJBwgIBgYJBBMGAwICAwICBAQGBgUEBgcJDQkLCw0ODg0MDBAMDgwMCw8NCgoKCgkJCQkJCQkKCgsLCgwNDAwMDAwKCAoIBgUEAwMDAwQDBAUFBgUEBQQDBAQFBQUFBgYEBAQFBgUFBAQDAgICAgICAgICAwMCAwQDAwMDAwQDBQQEAwIBBAUFBQUGBwcIBgYGBAUGBAQEBQUFBQYFBQQEBQMEAwQDAgMDAwYDBAUDBAYGBwYFBQQEAgIBAwQGBwcIBAMEAwUMAQMDAgEBAgQEBAQGBgUHBwYSFwgLDA4ODxAPDhAREA4NDBANCgsMCgoJCQsKCwsLCwwLCwsNDQ0NDAwLCwsJBgcGBwUCAwMEBQUEBgUEBAQEBQUEBQUFBQUFBAQFBwcFBQQCBAQCAgICAQUHBgMCAgIDAgMDBQgDBAMDAgIDBQUFBgYGBggHBwcGBgUEBAQEBQUEBQQDAwMEAwICAwQEAgEBAQIBAwMEBQQFBQUDAwUCAgICAgQFBAQGBAYGAwMCAgEBAgIBAQIDBAUFBQYJCg0LCw0NDQ0OEA8QEhAQEBAODQsMDAkKCgsMDAwLCw0MDQ8ODg4ODQ4ODQwLDAsJCAcHBwYFBQQEBAQEBQQDBQQEBQQFBQUEBgYGBQQEBQYEBQQEAwMEAgICAgMDAwQDAgIDAgMEBQcFAwMDAwMDBgUGCAcGBwcIBwUFBgMEAwMEBAMEBQQDAgQFAwQEBAICAAAAAgEBAQEBAgECAwEAAwICAwQDAwMFBQMDBAUDAwIBAQEAAQECAwMDBAUHBggJCwoKCgsODQ0MEBAQEQ8PEBAQDg4MCwkLDAsLCwwLDQsMDg0NEBAODg0ODg0MDAsLCggHCAcFBAQGBgUFAgIDBAQDBQUEBQUEBQYFBgUEBQYFBAQFBAQEBAQBAgMCAwMCAgIDAgICAQIDAwMDAwMDBgYGCgcICQkHBwUEAwIDAwMEAwIDBAQDBAUEAwIDAgIAAQICAAABAAABAgEBAgEBAQECBQkFBAIDAQIEBAQDAwMCAQMCAAECAwIDAwYGBQYHCQ4OCQgODg0NDQ8QDw4ODg4ODg4LCQwNDAoKCgoKCgsNDQ0QDQ4ODw4ODw4ODQwMDAsJBwYFBAQGBgYEAwMDBAQEBAQEBgYGBQQEBQYGBgYFBAMEBAQEBAQCAQICAgECAwICAgICAwMCAwMDBAMDCAgHBwkJCAgHBQQCAwICAgMDAgIEBQQEBQQCBw0CAwAAAAEEAQYBAQICAgUFAQIBBAMDBAMCAwICAgIFBAQEBA4IAwQDAgICAgMCBQUFBQUGBRkVCgsJCgwLCgwNDxAQDw0NCw4MCwkLCwkJCgkKCwwNCw0OCw0NDxAPDw8PDQwMDQ0MCwoHBQUGBgYFBQQEAwQEBAQECAcHBQMDBAYGBQMDBQQEAwMDAwMEAQECAgEBAgQDAgMDAwMDAwMDAwICCAkJCQoJBwUFBAEDAwAAAQECAwMBAgMFAwMCBQkCAgEBAAEDAwUDBAMFBgUFBAQDBAUDAQICAgEDAwIDAwMCBAgHBwYHBAMDAQUEBQoIBgYLCgcMDg0MCwwJCAoODhEPDw8NCwgLCwkICAcHCAwKCw4NDA0NDg0PDw4ODw8PDg0MDAwMDRQLBwUHBwUFBAQFAwMEAwQDBAQEBQMCAwUFBAMEBQMDBAQDAwMDAgEBAQIBAAIDAgECAwMEBAQEAgMBDAoKCwkJBgUIBQECAQAAAAEBAAEDAwECAgMDAQABAQECBAQBAgICAwQHBwUFBgYIBwcJAQEDBQMGBgUFBQMCAwUGBwYHBAMJAwIICQoKCAkMDAoLDQ0ODQwQEAsNDA0SDw4NDgsLDAwJBwcICAsKCgsLDQ4PDw4QDw4ODg8NDQ0NDAsLDA8MCwcGBQUDAwMEBAQDAgIDBQMDBAQDAwQFBQUFBAQFAwQCAwMDAgMCAQQCAQIBAQECAgMDAwQEAwIBCwsKCgkIBgUEAgABAAAAAAABAAMCAwEBAQQFAgICAQMDCAIAAgIDBAQGBwYHBwgICAgbBwYGBwQFBggICAUDBAQDBQoIBwYGBQMJEgoJCw4NDQwMDhAQDxAREQwKEhANDQwMDw8MDg8LCQkJCAcJCQkLDQ4PDg8PDg4ODg0MCwwMDQ0LCgoLCgkIBwUFAwQEBAQEBAQDAwMDBAQEAwQFBAUEAwMDAwMDBAUDAwMCAgMCAgICAgICAgICAwQEAwIBCgwLCwoGBAIBAAEAAAAAAAAAAAABAQICAgECBAMEAwIBBAAAAQMFBQQEBQYJCQoJCQYFCQoGCQYDBQcHCggGBAUGBwgHCAgGBwcJFBALDxQPEBASEhQUEA0QDw0NExYSDg0MDAwLDAwNCwkICAcICQgKDA0ODQ4PDw4NDQ0NDAwMDg4MCgoMCgkJCAgHBgQEBAMDBQYEAwQEBAQEBAQEBAQDAwMEAwQEBAQEBAQDAwQCAQEBAgIBAgECAwQEBQIBDQwLCAYEAgEAAAAAAAAAAAAAAAAAAgMBAgIBAwICAgACAAACBAUFBQQEBQYKCwsJDAsICAcHBQYGBwgHBwoHCQgIDQsJDAsKCwoKDhMTEhETExISExQVFxYSEhAQEhcUEBARERENDAwODgwMCgkICQoKCw0ODg0NDw8NDQ0NDQ4ODQ0OCwoKCgkJDQsJCQcGBgMEBQUFBQUDAwQEAwMEBQUDBAMDAwUEBAQDAwMEBAMCAQEDAgEBAgICAwUEBAMBDg0JBggGAgEAAAAAAAAAAAABAQABAgICAgEBAAIBAAECAAIEBQYFBAQDAwUJCwsKCwoJCgoJCAoLCQkJCwsIDQ8NEQ0OFBoXEREUExQSDxQWFRQWFhYYGyUZFhUREhMUEhMREhIRDw0ODg8ODg0KCgoKDA0PDg4ODxAPDg0ODg0MDAwTDAwLCgoLCwoJCQoIBgQEBQYGBgYGBQQEBAMEBQQDBQQDAwQEBAQEAwICBAUCAQMGAgIDAwICAwQEBAMBDgsIBgcGAAAAAAAAAAAAAAABAQEBAgQDAgEBAwICAQICAgMEBgYFBAMFBgYJCwwLCwoLCwwNDAwMDAwMDg8OERISEhISFhocGhcYGx8cFhgaGBcZGRkeHxwbFxQSExQTFBEXFhQSEg8QDw0NDw4ODQkJCw4ODg8QEBAPDg8ODQ4NDQsMDA4NCwwLCwoJCQ8KBwcGBQUFBgQGBQUEBAMDBQQDBAQDAwMEBAIEAwMDAwQDAgMDAgIDAgECAwMEBAQCDQsJBgMAAAEAAAEBAAAAAQABAgICAQIDAgICAgEDAgIDBAUEBwcGBQYHCAkLCw0QEQ4ODQwNDg8QERIUFRMQFRUUFBMTFRkcGxodGSkqGhseGhwcHBocJiMgGBMTERIVExMYGBUXGhUUExIPDw8PDg4MDQ0ODhAQExMODg4PDQ4ODw0NDQ0ODw8NCw0LCw0LBwcGBgYEBQYGBgcGBQQDBAMDAgMDAwIDBAMDBQQEBAQFBAMCAgMDAgIDAgQEBQQCDQwGBAMDAwECAAUDAAAAAAABAgICAQEDAQACAQEDAwIFBAcFBwgJCgsLDA0MDQsNDA8NDA0OEBAREhMXGxYXFxYUFRQVFxkfHhweHyMhHR4eHh4mIRoiMCYpIRoYFxYTExYbGh0dHBoXFBgXExEQEBAQEQwOEA8RERISEhEREA8ODg4ODg4NDw4PDAwNCgkJCAkJCAcGBgYHBwkIBwUEBAMCAgECAwMEAwQFBAQEBAUGBAUEAgICAgEDAgMEBAMCCwkFAwMDAwYDAAAAAAAAAQECBAEBAwEAAAABAwMDAgQGBAQFCAoLCwsMDQ0NDAwMCwwLDA0NDg4RExQZHRYWGBgXFxgZGxsjJCAgICMoIh4dHR4fHx0jJyYqJSIdGxkYFxUbHR0jLCIgGyUbGRcTERMSERAREA8RFBMTFRMSEhAODQ8QDAwNDw8ODQ0ODQsKCQkKCQcICAcFBgcICAcGBQUEAwICAwUEBAQEBQQEBQQEBAMEAgECAgIDAwMDBAQDCQcGBAIBBAMCAQIDAAAAAQEBAAABAQAAAAAAAQICAwMFBQUHCgsLDQ0NDg0NDg4NDAoLDg0LDRARFBUVFhcYGhoaGRcYGRshISEhISAhJCEfHx8dHRwaHCMmIiIfIB8eHBcZGBkdJCcuJyQfHBwdFxcVFBQSEhUUExMSFBQUEhEREA8ODAwMDQ4ODQ0PDw4NCwgICQkJCAgIBgUHBgYGBAUEBAIBAgYFBAMEBAQEBAQEAwMDAgECAgECAwMDBAQDCAcFBAMDBAICAgABAAABAAAAAAAAAAAAAAEBAQECAwMGBwkJCQwKCwsNDg8ODg4MCwsMDg4PDw8QFBMUFhcYGhobGxwcGRodHiElICAfISIhICAeIiEfICAlIyUkIiEfICAeHSEfJCYtJx8gJCEfHBobFxYVExcYFRgUExQUEhISEhAODw4ODA4NDA0ODw8ODAsICQoJCQkJCAYGBgUGBQQDAwMCAgMDBQQEBgUEBgUEBAQEAwEBAgEBBAQDBAMDCAcFBQUFBgICAQEAAAAAAAAAAQEAAgAAAQEBAQQDAwMGCAkJCgsMDAsNDw8PDg8ODAwPEg8REhISExQWFRYXGhsbGx0gHx8cHR0hIiQiISElJSMlIiIiIiQoIyMkJyUiJCYjKSkoKysoKSckJiUiIB4gHhsYFRYZFhgXFxYXFRMSEhIQEQ8ODQ0ODQ0LDg8ODAwKCQoLCgsKCQkHBwcGBQUFBQQDAQIDBQQGBwYEBAQEBAMEAgIBAgIDAwMDBAQDCQcHBgkFBAMCAQAAAQAAAAEBAgEBAQAAAAECAgUDAwUHCgoLCwsMDA0ODg8PDg4ODg0PERARExQUFRscFhcYGBobHBwdHx4dHh4fIiMhIiEjKyorJyImKiYnIyUnKScmJiUnLS4wMDMxKywuLykmIyMlIB8eHRoXGBkXGhkcHhMTERETEQ4NDQ0PDAwMDQ4ODQwNDAoJCgsMCwsKCQgIBwUGBAQFAwICBQgIBwYFBAMDAwMEAwMCAQIFBAMEBAMDCAkGBwUCAAEAAAAAAAABAQIBAgIAAAAAAQEDAwIEBQYICQsLDAwMDQ0ODxAODQ4PDg4PDw8PEhQUFBofGBkcHx0eHyEfHx8eIB4fIiIhJSYiJy4rKSoqMisrKCMkKCsrMDEsLC8sLjEwRVA7MSwsKCUmJB8hIxwbGxkXGxkeHBYVExQSEA8ODQ0ODA0NDg8ODw4PDQsLCgoLDAwLCgkJCAcFBQQEBgQDBggHBQYGBAQEAwQEBQQDAQIDBAMDAwQDCQcFBgQBAAAAAQAAAQABAQIDAgAAAAABAQECAwQGBwkKDAwMDQ8ODg8ODg4ODw4PDw8QERISExMSExUXGBwpNB4hIR0gJCAfISMhISQkJCUkIicsLC0pJyYrLyclKC4wMzMxMDAvMTEwR2BDOzQwLSsoKCQmIB8fIR0bGBgbHRYVFxgREA8PDQwMDQwMDA4PDxAQDgwMDAoKDAwMDAsJCQkFBQUEBgUEBQYHBgYFBAUEAwYFBQQFAwIDBAMDBAQDBwUEAgIAAAAAAAEBAQABAwICAQABAAECAQMDBAUICw4ODQ0ODw8PDg8ODhAPEA8PEREREhQSEhETFRQWFxofKS4gIi0sJSMgHyUnJiMkJSQmJSEjKzEtKSUmKiopJykwNDE0MTAwNTIzMkRCQDoxMS8tKScpJCQfICAdGhsdGhgUFRUTEhAODQwRDQwNDg0NDxAODhEODAsLCgsLDQ0LCQoJBgUEBQUGBgUHBwYFBAUDBAYGBAUFBQMEBAQEBAQEBQUDAwIBAAAAAQEAAAECAgEBAQAAAQIBAQMEBgoLDQ4SFQ0ODg8QEA8PEA8QERARERESEhMSERISExMUFhUXHiMhITg7KSwlIiIkJiQiISoyJSUgJS8xLyUlLisnKCYnNVM1MzAuMDQ9OTQ5OT85Nzo1MCsqJyYjIR4eGxwaHyghFxMTEhAODQwODA0NDg0NDw8ODxEPDQ4OCwoMDAwMCwoLCAcFBQUFBQUHBgUEBAQEBAQFBgUFBAQEBAMEBQQEBAMCAAAAAAEBAAAAAAEBAQAAAAAAAgMCAgMFCAsMDQwOFg4NDhAQFBEPEBERERERDw8RERESERESEhMUFRYXGh0fISMsMjQsIiIkJiUfHSwwJCQiHiYyLSgoLy8oKCknLzoxNDEtLjI9Pzc0Nj49PTs5NjQvJyUmJiEjIhsVJzkoGxcVEhAPDg4MDA0PDg0MDg8ODw8QDxARDQsMDg4MDAsLCgkHBAQEBgYHBQQFAwIDAwQFBQQDAwMFAwQDBAQEBAMAAQEAAQIBAAACAAAAAAEAAAEAAAIDAwUHCwwOEA4PDA8PEBARExISEhETExERERARDxAQDxEVFBQVFhgZGh4fISMnLjMsJSMkJCYjIiQjISMjHyMzLy8uKygoKSsnKTAyMzIzMjAyNDU3NjQ3Ozs6OTs5MS4oJikqJR8aGi8lJCIYFRMQEA8OEA4PEA4NDg8PDxAREREPDw0MDQ8PDQ0NCwoJBgYFBQgGBQUFBAQDAwMEBAQDAwMEAwMEBAQDBAMBAAABAAEDAAABAQAAAQAAAQAAAAACBAcJDA0ODxARExISEBERERISERMTEhAREhAQEBARERMUFBUWGBkaHSEiIygpJycqJyMlKCotKSklJiQiICEqLzY4LiwrKi4xMTM4MjIwMS4tMDU0NjU1Njk5Ojg1MzQxLSwrKi0uHh8iISQdGhkUEhAQFhEQEA4OEBIRERESEhIREA0NDQ4QDw4ODAoKCQgFBgcFBQUDAwMDAwMEBAUFBQMDAwQFBAMEAQEAAAABAQEBAAAAAAAAAAAAAAAAAAIEBQgMDQwNDxEREhETEhISExQTFBQTEBEREBIREBESEhQWFxYZGhocHyIlJioqKikoKS0nKTApLC0pKCUkIyUnLTg/PTUyLDEuMTEwMDEuMDIwNDY4NzY0Nj06Njc0MjAyMi0oLTE5KCIfHiUiHSIbGBMRERISEQ4PDxITEhITExMSERQQDg4ODw8NDAoKCgoIBQUGBgcFAgMDAwMEAwQEBAMDAwQEBAUEAQAAAAAAAQEAAAAAAAABAAAAAAAAAQIFBgkLCg8SDhAUEhMUEhISExQVFBMSERESEhITEhMTERQXGRkaGx0fIiUoKiorKykqKiopLC0lJSkrMSonJygqLjM9Tzg9SEE+OjIvMDIvLjQzNTw7Ojg2NTg6ODo4My4vNTEqKzY0LigjHyIlJCQhHxsXFRQWFhIQEBEUEhMVExMSExQSERAOERAPDwsJCgwKBgQFBQUFAwMEBQMDAwMDBAUDBAQDBQUEAAAAAAABAAABAAAAAAAAAAAAAAAAAgQGBggKDBAPDhERFBMSFBQUExQUFBMTERMTExIVFhUWFRgYGhscHSAkJykrLi0tLC0vMS81MTAzKDREODEuLzEyMTI4QD9EWEtMSjk2MTQ1MS4yNTc2OTo6ODY4OTU7ODUxLiwtKSsxMC8tIx8hISAeHR8iHBkXGRkWFBMVEhESExQTFRUTFBIRDg8QDw0MDA0LBwUFBQQFBAQEBAMDBAMDBAUEBAUEBAQDAQAAAAABAQAAAAEAAAAAAAAAAAAAAgQGCQgNDw8PEBISFBQUFRYVExEREhIUFBUUFBUWFhcXGBkcHR4hJiYoKiwuMDM1Njs8Pz1APkNKP2NeMjo8Ozk4P0VXUUZHQD8/PDo0NTo7OTI0MzY5Oj05OTg6ODY3ODcxMC4qLjo2LzQ1LyojHR4cHCMlJB4cGhobHBkVFRMVFBQWFRYVFBMSEQ8QEBAODg4LCQYFBAUEAwMDAwMEBAMDBAYHBQUEBAQCAAAAAAAAAQEBAAEAAAAAAAAAAAABAgMGCAkNDxAREBEVFxMUFRcVFxQREhETFRYWFRUWHSIZHB4gICMmMC0sLzM1OTw8Q0lNUVJPTExMSFZgO0NMTEhDSU9XVVNPRjxFOjQsNTw8Ojg8OTg7Nzk9PDo8ODk4OTs1NjE1P0Y8NC8yMyonJCQfGRkdICEhICEdHBwaGBYVFhcWFxgWFBMTFBIPEQ8NDA4NCgkIBgUDBAMDAgMDAwMEBQcHBQQFBQQDAgEAAAAAAQIBAAAAAAAAAAAAAAABAgMGCAkNDxEREhITGBcVFRYWFhYUExESFBQVFxYXGRwdHiEjJSksLS8zNzs7QUNFTVFSVVlUYltTTVRiUEBTXF1UVV5ibHVxX0pEPTU0Nzs4Ozg7PTgyOTU1Pj4/Ozo4Ojc4PDw7OU1XRzw4MzIyKiQjHBwaGyElIiIhIB4eGxgXGBgXFxYXGBUTExQSERAODQ0NDA0KBwQEAwQCAgMDAwQFBAcHBwUFBAQDAgEBAQECAwIBAQAAAAAAAAAAAAAEAwMHBwkMExMTFxUTGRcVFhUVGBYTEhQVFhgXGBkYGxseIiQmKCotMTU7P0FDQkpPU1lQTlNdZGJgX1pcaFxXYFdQX2xrf6ekkV9HSURLTkVGRTw6PTgsMzUuNT08Ojs6OTs3Oj44PF9LWFZAOTIzLCQkHh8eGxoeIiEfHiAgIBwaGhkYFxgYGBYVFBQTERAQDw0NDQwJCAUEAwQDAgICAwYGBQcHBwYEBAMDAwEDAwQFBAMBAQAAAAAAAAAAAAIHBwcICQsLDhITFBQWFxgWFRYVFxYUFh0iJSQdGxscHyImKCYtLy0yNztBSE1IR1JZWWJeUE9lYlxZaGJob2dgVUlKYm5wfamzk2VgWFpqZWRjVTtAPzw4NTo5NDY0PD4+PTo4ODs/RElTWVtTSzozKyktKxwgHhwaISQhHCEiIh8eHRsaGBkZGBcWFRUTEhERDg0NDQwKCAYEBAIDAwMDBAQFBAYHBwgGBAQDBQQEBgcHAwICAQAAAAAAAAAAAgMEBggICgsLEBMTFh8WFhYXFRgWFBQXGyg3PTgqIh8eIiklKCw0OTtBREhOTE9KSlZXYod1WlxcaHFkYWhxfXtrUl9kaXJ5jZKNhndfXWVqcHNuY0lXTkNDPEI+OTc0Mzo9PTczNj5ERUVOWFlcVFRHOTArKiEgIh8bGhsaHR4pJiIhHh0cGhoaGRoYFhQSEhEQEQ4NDAwKBwcFBQMDBAMEBAQEBAYHBwgHBQUDBwgJCQcFBQQCAQEBAAAAAQEDAwQEBwoJCwoMERMSFRsXFhQWFhcWFRYXIDNHUU9ALiQiIyguMT49PUhLQ05UTUtUSWZscXluamxubnRxb3F3bGtoWmNud3d3eHFxcnRqVmNvenZ1cmttYVVLQz5EQkNDOTU1Ojo7OTg+PUZNTFJTVlRkZTgyKigiIyQZFhgVGB0hJigkIB8eHBsaGxkZFxUUEhEQERANDAsLCQgGBQQDBQQDAwQFBgcIBwcIBQMCCwoJCgcFBQMCAgEBAgIBAQMFBAQEBwkKCgsOEBIUFBYWFxYUFRYVGRoYIzVMZG9bQS8rLi8zNz9ITlBTRUNMS0tVXmxtbWxwdXRvcG9wfIGAa2ZmbW5kbXuFcWZte3teR1JraWl2bmhuaG9iUk1XT1BbTDgyMzRMRDI3PEBERVFRT0taYTo0LykkJSIgHhoVGCEpJCYwKCIiHhsbGxoYFxYUFBIREREODQ0OCwcGBwcDBAUEBAUGBwgICQkHBgQCDgsLCQkIBgMCAgIEAwMCAgIEAwQFBQgJCgwOEREVFxcZGxsbGhYZHBsaITVOdKSPWkAyMzI0QEVNVFx/aVdTWmBqbnJ2d3R3eXh4cnRud3dwcG+HemlhYHNxaF5jZ2NOQ0ZUXmNiZGJZYmdiVlhlYF5cUk9eQTo9PzQ1Pz4/RUxaXF1YQzo9Ny8lLCYhIx8eJCkmICQrLCYrIBwbGxkXGBgUExMSEREQDQwNDAkHBwYEBQYGBQcHCAkJCwoHBgMDDQsMCQoIBQMDAwUFAwMDBAMEAwUFBgYHDA4OEBIVFhkgHx8eIB4bHB8jJTJMbLvGdFRBNDI+TElTZ3N3hXlaYHV1cnNzg3d3eXl3b3B1cW5vbXB9dmpoY2VmYFpXUk1JSVFIVmZfZmtWXmFeT1xqaGdhW1aCWkNFPjUxOTpBR1JVZVhQSkxFODIsKyokIyMfGyc4LCIkJiYlIRsaGxsYFhcVFRUTExEQDg0ODAkICAcFBQYGBgcHCQoKCwoIBwUDDQwMDAkHBgMDBQUDBAQEBAQFBQQFBggICw0NERQTFRweJCchIyYwICYkJi5DWIKdeVtQPzpAW1dKYWt7dW1aY3V4eXR2d3h9eXVxa3FxcG9rZ2lpaWpiXGhqa2tpY15WWmZSRERSVmdYWWBbVl5wbm5nYVtvWldJPTgyLDI1P01laVdfU1JDLC8vLComJCMcHTAtMTUmJSUqJxsbGxsaFxcYFhYVExEQDg0NDQoICAcGBgcICAgJCQoLCgsJCAYEDAsKDAkHBgQFBQQEBQUDAwQFBAUEBwcHCg0PExIUFxofJCMoJSYvJiMgJCZBVmd8dnpZSUU8YGFLVniCa11cbnt3eHd2dndzcXB3fXpsb2xnZGNsaGNjaGdqbGhlZlxVVVVKODpGSERIT0VMWFFqdG9waFldY2RVSEM5NTU5RFBiYXCIUjs1LSksLSwlIyUgICMlMEEqIyUoKyMcHBsZGBgYFhUVExISDw8ODQsICAcFBgcICQoKCgoMCgoJCAYECwoKCgsIBgYFBQQEBAQDBAQFBgQGCAcICgwQDxMXFxgmIiknKi0sLysrLDpJZXOIh39dS0ZGWGyKhq2bX2Rzd3dxcHNya2ppaGV3eHJsZmRmYmdpYmNgX2BiZ2VmaFpWTk9TQz9aUUtYXGJcWVBhdHlvXl9iZFxZWlBBRkAyR1FXYnl9TUNCQzM4KigkJSkkJB4nMzc0LCIiJyQfHRsaGRoZGBgVEhISEA8PDgwJCAYFBgUHCAkKDAoJCQsKCAYECwwKCgkHBggGBgYFBAQFAwUGBgQHCAgKDA4QEBUaGBodJCotLzQuKy4zPERLX3h6i4llXF1qcX2ZorujXm55eHRtamtrbGRfYmpxbmxrZGBbWltgYFlgY11dYF9fYmFeVVNXWFRgZmdscmxeUFJzemhfVWtzaWBZV0hCSEA8Rk9UVGN1WEtDPzszIygpJyUkIyAjLDI5MygiIiUkHxsbHBoZGBgVEhISEA4ODg0LCAYFBQUGCAkJCgoICAoKCAYFDg0KCgkGCAgHBgYEAwQFBAYFBAQICQoJDxIPERQYGR4jKCknJzU/Kik6RkpTandwg6aFbm1uanl9jJVwbnJkZWhqZ2lubGloYmlpamVfYF5WUlNVU1VUWFNXWllWXFtaWlNSVFZWWWNrd3FbWU9pg2BUWWJ6fnFeV0dPT0RCQUZQTVNbWU9BPjgoJiktLiUkICMfISwyNTUsIyYmKCAdHBsaFxcVExMSEg8NDAwLCQYFBAUGBgkJCAgICAgJCQgFDg4LCgcGBwgJBwUFBAQEBQYFBAYICQoKDhQTFBUYGiAmJikmKSswKzdCR1FWYG9/kqeRfXF4d3aBe3ZtbmVhZGtvbWptZ2ZmZGVkXl5XVVBSU1dQSEpRSUNGTkpKU1RSUExVU09OU19pbm5fU1RcZ2FbXFFmgI1sbJlyUUJHRERHU1dVYVJJPj86MigrKyUoIR4aHiUpMTFDPSEkKCIeHhsaGBcVFRUTExAODQwMCgcGBQUFBggJCAgICAgJCQgFDhEKCggJCQgICAcGAwQEBQQGBQcICAkLDRAUFxcYGx4hKCcmJigsN0RITlJWV26FoqeCemp3d3Z7fHFkWWJsbnFxZ2hnW19aUFdVV1daU0xOUEpRUEpHRUhESURJTUtVVFpgXlVVXGFianNvam1wamZabHBnTGt1dIxqZU1NT0pGVFxVWmJNPjg8MygmKCYmIh4cGyMuLi09SR8jIiIeHh4bGxgXGBUUExAPDgwLCQkGBAMFBQYICQkJCQcIBwYGDQ4MDgoJCQkICAYEAwQEBAQEBQcHCAoKDREVFhcZHR8iIiUlJyw1O0ZMUF1lbX6bp5h0bGJ2eHVyY1RTWmRtcG5sY2FlYVxYVlRTT1FSWlJOTE5sUE5JTUhGS01MS1BXVFlXWFJbZ2lqZmVpc3V4b2NlYW1pX1FodGJcbWBKUVBLUFdPUGBaQzo8NyMiIyMiHh0fISEpNToyJB8iISMhHiAdGhkXFxYUExEPDg0MCggJBQQEBAYICAcHBwYFBwYGDQ4NDAsLCgkGBQUEAwMDBQUFBggHCQoMDxAVFxgbHSAgIiUrMjM8Q0hOVWJtfIeLqIhma2tub2RVVF1naGNiZnFwZmFeXl1cVVdSSE5LSkRESEhHQUdHR01MUlZUTU9QUldeXmNjZWpqZ2t3dXt9e2lsamFXUlBUX29ybFhXVFFUUVZXUlRcS0A8PCkkJiMgHRkbIyU0NDErIiQkIyQjIB4hGxgXGBYVExMQDgwLCwgJBwQEAwUGBwgGBwYEBQUFDgwMDQ0LCwkHBgUDAgIEBgYFBgcJCgwPDhIUGBkaHSIiISxAMjpCSVNVY2ZrdWlha2BqhmZeY1ZTXV5nZFZYanNqXFJPTk9SVFJbVUpBRExkWUhFRUdHRVBUV1pZVlNXWlhXWVxhZWJjbWt4e3x0dHhwaGZgTkhSYnNzb29rY1JPUlhbT1RTTko+MjItJCMgHx0fHi87KScmLyokIx8hIx4jHRkYGBUWFBIQDg0MCwoJCAUFBQUEBgcFBgUEBQUGDgwLDA0LCwgGBgUDAgIFBgYFBggJCw0PEBQUFhobHSAiITM/Mj5ITlxfZWZ5bE1UXmJnc2BcWFFVWVtdX1VgZ2RlU0lMQUFRVlVWTj44R1RbWFFJTkZJTEtOSk9TV1JVWFhWWWFfY2FeanFycGxrZ3R6fG9eaFtLYnNugo2FWlhQTldST1ZSSktEMzcvJyMfHiAqKS0tMkY+LjIiHhweJCAfHhwYGBYVFBIQDg4NCwoKCQcFBgUFBQYEBAQEBAQECwwNDA4LCgkHBQQDAwQEBQYFBwoKCw0OEhQWFxgaHiAgIycuPEFJTlVgXWeCamNeX15dXl1PSkpRXV1XUVBRVFtZTENBQ0NIR0pNQkVCTU1MS09iWU9OUUZKTkxSUlJVVlxfY2pqY2ptb21xcXFzamVyfHpucGlYYHJ3f4VvYVlUUFJWWFNUWEpDNTYwJh4bIyEvLCktSFoxHScaGx0dICIfHR0ZFxcXFREQDw4ODQsKCgcGBgYFBAUFBAUEAwMEDAwNDQwKCggGAwICAwQEBQYGCAoLDA0QEhQWFxkaHiAhJig1Q0VNUlVhZGZwc2phZWNcXFJLRkdQUk9JTU5HR0dIQT06Pzo/QEFNSklKTU1LS1RlWFlZU0lJU1VaWlNRWWBlaWZlaXB7fXNxb250dWtncm5naWtdXGZyep5xZVhSWVpSW09TVkNGPDgxKiUbITAtMSgpR0gmJSQkGhwfICEfHR0dGhcXFhMSEBAQDgsKCQcGBgYGBAYGBQUDAwMDDwwMCwkJCQcFAwMCAwMEBQUFCAoLDA4TExQXFxkbHiElLDc9P0laXV1mYGJlamNhal9XV01LSkNFOjtBRkRJSD1AQDk6OTk6PUBBTUdHQkNNUU5RUFBPTE5RT01QTklWWl5jZGVrbnVvbm5wbnF4d3ZsbmteYWhpXE1vbWVlb2FWWVJMUUtKS01OQjwxMCYdISUiMikbMj0oKS82IR8eJCMgHxweHRgXFxUTFBYSDgsLCQgHBwYEBAUGBAQCAgIDDQwMCgsJCAcEAwMCAwQFBgUHCAoMDg8UFhYXGRoeICMnMjw+Q0tZZ2FcVk9UXFhSW1hOTUVFR0JCQEI+QERCQT89PT05ODs9OkJNQUFJR0pOU1VTUVJTVVdbWlpYXV1ZW19iYF9kaG9ycW5zc210c3V1cHNrYGtuaVtbcldUbGhkYURER0RGTFFKPDo0OSkfLCAgKCAgJSQoKystNSocICAiIB0fHRsZGBcVFBQSEA0MCgcHBgYEBAUFBAMCAgECDQwLCwsIBgYEBAQDBAMFBQcJCQsOEBAUFhYWGRsdJycnMjxBTlNUYlhTUk1OTlFRWFFTRzo6SEc/QkU+RT5DRDs8Ozw9PkFGR05QREtTUlVYUVNfXGJfXWFeXmNjZWZiYFxdaGdoZGNscnh7c3Fyc3V9enlzanVycnthXWRceHFtWlZNR1BJRkhDQTowWVUiIyckICYlICglJSstKiEeISIiIh8gHh4bFxcWFRQVFA4MCwgICAcFBQQEBAIBAQABDQwLCgoIBwYEAwMDAwUFBgkKCxARDxISFRUWGhweJCUrMDtCVlZXamJLQj9AR01QTlBJOjFJTUFCRklAPj0/PDo8Oj0/QUJKTk5RUVBUYV1WUlRdXGJkYmJeYGdmaW9sa2dpfHl3b2ttam1udnh2d3R+gH93bGVqcXNrUl9Sd3hlXGBbTVphQ0lMPi0/TUAwHScjIiwqJCsoJSwyLykjIyclJCEgHh8cFxcXGBcXGBANDAkHBwYGBQMDAQIBAQABDAsJCgsJCAYHAwQDAwUFBwoLDQ8RERASFBYYGhwhIykqMDlDTFBlZ2JdQ0E7SUxOTUMzOjxKSEFHR0VIPD5CPj8/QD4+RkhLSklNTk9TWlpYVlVYXF9dYmhqcHh9e4SCfXhzdYGAeHV8hHNsbnFycnJ/hoF/dmdmbmtnWVVUZ3ZnaWZdT1FQSlZROjlMQClSOR0mJSosIyQrKiYuNzInJSkpJCIhIR8dGRgYFxYXHBcPDgsJBQYHBQQDAgEAAAABCgoMDAsKBwcGBAQDBQcFBwsMDw4QERARFBkbGh4hIiouOUNIT2SNeImbXlVAS1FbPTRCRkVDRkdJQ0REQ0ZCQkJAPjk7QkBCRkpJQ0pMUU1PUVJaXVlhcXZ4b3yAg4uNh4F6eoaFhXp6j4RzZm1ya3BtgYaBfW5scGhhW1RXaXZ4bGhiTk5MSkA/P0Y9ND1RRh8kKzEyIiElKCgtNTYrJCYlJiQiIB8dGhgYFxcXGhYQDw0KBwYGBQQFBAEAAQEACwgICAkIBgYFBAMEBgkLCQ0PDg4OEBARGBscHyIgIywzOkdKT3WFfZl9XFtDSEs9NEFIQUNERUI/QEE9Q0U/QT0+OjlERUBFUFBOTlNSTVBWWV9pY2V4h4WDeXiEioePkYyAgomPh4F6eoGAZmt7eXJ2cHx9gXhrb3FmVVRSVWF2c3ZnYFRBPDlCRkQ4PURDPigjKi80LiEhJygtODQrJygnIyQhIiEfHBkYFxcYFxkVDw0LCAYGBQQEAgEAAAAACAgIBwYGBAQEBAQGCAkJCQ0PDA0QDxMWGRgZHR8kJzA1P0BMV2lwe4FuYVU8Qzw3PkZLUEdDQTk6O0pSREE9PDpARkdLS0tSUVBTV2BbVWRma29wdXmEi4mKlpaHj4qQoqCGg4qXmIqDfnV+dWWAiH98dHSAhXdrX2tzYUJHWWJkc3NdX1JIPDFLU0I9QExDNS44JTRCNSIjIyYtOTspJiYjJSYiIyMgHxoYGBcXGBoXEw4LCQcGBQUFAwEAAAAABwcHBwYFBAQDBgcHCAkJCg0NDQ0REhIWFxkbGyImLTU8PkFNX2hnc3FoZ0g6NzY+R0xMTEhEOzY6PUdYRz1AQEVKV1FRT1dSR1hZW1xdWG1tbnh3hYV9d36OkqyakZagq6yYgISRpJqLe3N3enVveX9/fHJ3fXNnXmNtZ15MVohxY3JYWF1ROjI6RkBBPEFGPCwrJzpHQCwlIScvNDUrJyIjJyYjIiQiHxwYGRgYFxgZFhEMCggHBwUEAwEAAQAABwcGBgYEBQMEBQYHBwgHDA0NDQ8PFBUXFxobHiIlLTU8P0JMWVxhZ11TT0s/PDhASUtLR0dIOTo8PD9KSENESEtQU1lgX2BRWF9eY2puand3d4GJkIR8coCMiaewt6mrsbKtnYGHpKCUgnF9dHN+dHt6eXl4bXNzZWJrbnJSRGWIV25aYV1POjU9QUJIO0dZTzIiKj1CRDYlIyYvMjMyKSImJycjIiMhIB4bGBgbGhkdGBUQCwsKCQcFBwIAAQAABwcFBQYEBAMEBgcICAgIERENDA4QERQVFxkbHyImMDQ2PT1KT1JTQkNBPkk8QEVLUUtMSEQ+Oz5CSE1NSkhJTVlnbnF5dF5caWVmcnp5gZaJfImhpZtwcZScoZy0vq/EwbmzqYeEqamNfXCFe297dnR5cnhzcW51ZGJcZWxXTj1fbXxwYVBOPzU+TE5URU1XUDgpM0c7RDgnJCcrLjMvKCUoKSYkJSYnJCAbGRcbGhgfHRYTDgsJCggGBwIBAAAABwYFBQQDBQgIDAgGCAgLCw0ODQ4QEhUWGRseICMqNDk2Ozs/UE1DRD04Oz4+QkpUUE5XSEM8PkBBREhFTlBPV3qCeXuMfWBkaGl2hIOIj52UhYiPqZhneYqLqJKSmZGuxcrGs5eLrLGPfnmHgnaKf3J7e3VqZ2ZkZnBpXWNTY0hhe3t1XlhOPjY/SlRQT1lcTkE2Mj01RjcpJSUmLDMyKiYnKCYnKCcrJyMdGxkYGxwdHRYTEA0LCQgGAgMCAQAABwYFCggEBQgMCgYHCAgLDA0OEA8SFBQYIR4fJCUoMDI1Nz1ETEQ+Oz07PEJLSUpPTlFSTEE/PkNAQUREUlRZcoWPhnp2ZGBpbHWHh5aUiYyGdnqchG57j4h2lY6AeJScpayop7Cgsrqki3qRhXOMf250e3hsXmJhYWZvXl5af1Riin1vb19JPz1DREZLWkxJT0cyOSw4NisoJiUrKzQ4KyglJiwqKCopKScfHR0aHiAeHBgWEw8MCgkGAwICAQEACAcMFgYFCAkNCggICwsNDQ0OFRYTFRgcHyEhJSwtLiwuMjo+SUo9OTo6QkBKTUhQUVBIQkM/QD5BSEpLWmRrg4SIem1pX2ptdIOKmJuXmpGEfZCfhHqChXByfX92h6OooKedjo6TsK+vrIeRgnmHd2x1c3NrZFpeW2JnXFlnfl5XiWpcYFRDQD8+PD9McUpTWU08NSYoKiwuKyssLDM1MConKCwuLiwtKysiHh0cHyYeHhwXExANDAkHBQQEAwEBEBULCgYJCwkJCQkKCw4NDA0QEhcTFBkbHSAjKSoxMCktQkhKRkM6ODk4P0BHS0xNRT9BR0NIQjpMT0pdcHJ5eHN1am5xc3t0gIWGkJOYmZCXpot5mIJkYm56Y3SEhpqalKqnmZaIkZyZuY+RfXyKhoOBd3BxZl9iVFxjXWpxc2hWfHBfVlhKSEE9OzpIUE5OUldJLSYeMS0sLywoKTU1MykmLC4yNjAwLjAnISAfHSMlHx4aFRIODQoIBwgGAwEBDA8JCQkKCgsLCQoKCQwNDxAPERMVFxodICMmLC4xMiYwTVlXRz89ODo8QUVMT1JMS0ZSS0ZKPUBGSU5tdnRrWltob29rdYmLj5OLkJ+blre+nZSNaGZibYR9T0xydIKQjauoucSgh5+Sk3yHgIiUk4l0dGlyaF1gVl1hWGhxcGpUkY9tW2BYTkI4QTtDUFlKR1NIMiYoODYuKyghLTY2NCcnLi42NjQwMjQtJiIgISwyJSEbFhMREA0KCQgFBQIBCgsKFAYKDAoLCQsKDQ0OERIWFBUWFx0hISMnKyswNCwxR0lKPj49NTk/QExRTkpNTFRMPkRBQkJIY2BmZ1lVWV1rfG5whoWNoZOBj5+1tJuTkXZdWHNnc2lXYFxOX2F4f5GpuLivl62ynpeBhoGQjYKAbGFmZVpaW1hTWGpxdm1OjZtlcmFaSkE+RTxHXllTUltNNCwxNzcvKysoMjFQTyorLjE0NzczNDYxKSUlJycqJB8cFxUVEw8NCQcGBQIBEA8VGQsLCQoMCwsNDQ8PDxMYFhYWFR8eICIlKC8yMjtSQENBMzE0Nzs6Q0tLTU1PUk9APUBHSEhjbWZgaWdsbGJqgnd/h4OSoZd8kJeKhICOeExmfm9cU2FuW2ZgZF9td3OVoaq4prPQwamxrpuBhIV8YFleZF9XVVVRUmNvcmBLdbJ7ZmdaSk5FRj5MWFZaWlBAMjAuMThAQEYjJjVQWjAxLzQ0NjYzOTk0KycmKCgpIh8dGBYUEhEQCwkJBQMDERIfEw0MCQkJCwoLDQ8PEBIVFxkWGBwfHyAkKjMuKTJBUk1BNDIyODo8RUZLSU1VUEQ8Rk5TUGCBdmZWWmV7gXNniIJ8i5SYlJebg3Vue3xnT1dmX2Brc2h2elNtcmx3f3Bykq21sbKytL7d0rCHh4J1YFlna2NYU1BSVF9ycWBSaY92YWZdT1FFQj1KUFhlZVBENjQ1Mz0+LTMnJFNVODo0PDkzNTY1O0M2LCkpJigqJSEdGBcUExAPDAoLCAYDDBETCwsJCQoHCQ0ODQ8QEBMXHRgVGh0eHyEkJiYmKCw8Wl1JMjE1NjdARURGUVNQR0dCUl1XYXJ2XltRX2SPg4J8jp+KlqCPl5iHcmZxcltPWWFcXXSBgGNzemRrdnF6e311e5e3ub6pp7Pa3LWUkoFwW1VsbGRfWlNST1txdGNWVXhtb2lcVktGPztITFtrdGFQOTg9MjY0HicyN0I9Njw4ODEyNDg7P0I6LispJiQlKSMdGRcUEg8QDgsMCQYDCxIRDQcJCQkICg0RDQ4UFRQTFhgaGBwgISUlKi8pLTQxTlo6LS83NDhDS05MUFNLRE5MUVxaamNjamhcYF1we3yLiYqWnZCJm49ybWRjWlNabWNkY3h+ZVxgWVlka3Bye4CTkYSuyMC8sJ+8yLe0kIJyYXZpZmFfW1VUVVpreGpZWmp5e3JmXUZCPTs7S1lmZF1RSkM0MTkwLik5PkI8P0M7MDMzMz0/QUA8Mi0sKigmKSohGRgVExAQEAwNCgcFCw4KBgoIBwoKCwsLEA4RFBITFRUVGBsdISIlKSsoLDI5QDgyLy81NTlEUFFQU1hPRlNaY1NYXU9bcnBlZWVwZ3iKfoqcj4uXn4FwY1hTS1dpZGh1dWxnWVdbVVJLWnaKe3mSt66cs8W9xrCmyNGyioJwcm9yamFhYFVOVFltdGxdY3OIa3lybFVAPUE5S1pfXlNNSUg7OjMlKDdAP0FEQ0Y+NDY0Pj9AQ0A8NDAuLSgnLC8kGxkVExAPDw4NCwgFCQkJCgkIBwkLCwwMERMOEA8QExUWFxseISInKSgqKyxBQy4tLTEzN0JRVltKUk9QU11naFtfWlFZa2tkY2xsbHp/doeXlJ6jfXBmX1NPS2l2amtmY1tNUVBYY2ZiZXeBfI2grrytpbi+0sO50tfCqYx+gG2EdmllYFZQUFdmdm9id46MZmtvdmBDPkFETlVUYVJOTkVDPCUeJj9COUFCREdBOTM3S0BDQ0A/NzAyMS0vNzYmHRkWExIREBANDAoECAsICwkGCQkMCgsMDQ0OERAQExQXGBwdICAmLCwxLDI2PjAqMTEzNVmLaVJHSz9RW29zXWRcW1hXZmZkZ2ZviZCFgIGOmJZ9YGViXU1LXnVzfntvWVNPVFdWWnKBgX+Claaioamgpb/G3c/CvtXPpJKhlnqJdWtmXFRRVl9hcHBge4SLcG5oaVdEPUFKVVFPaGJUQUJOOSIbKzg4OjhARUE/QzY1O0JFRUNDOjMzMTE1OzgrHxoXFRMSEA8NDAkFCQkICQgIBwkKCgwODAwMDQ4QFRUWGBocICAlKCYoLVBCMS8qLi0yP1JnU0hKPUxZXXJsWltUVmBdYlRSX2FygIyUg4mOko9pXFxXV05VaGiCaGJpXFNSZVxjbomSiYeMlJueqKeescbN0tO/tcu3nau8nH+PgXBjXVZPVGFqbHFfb4KBcGpma1hHQERMUVNRYFhHPE9PPCYfNDk8OjZIRkE3TDw6REVERkRDOzUyMjItMjYsIBkVFBMSEA0MDQoGCQYHCAcJCggHCwwNCgoKDA0TFRUWGBkcHiAlJiQnPmBDV0coKy82QD48RUhFSFJdYGBgX1NQUltPUEpPX2x3gouJgpiEj3dgWlhTV09aY2piUFtUXFpbZWF0iYySioaJjZyqtaasuc3U0tO/sci5uM/DlICdg2huYlVQUV1ncm5ccIiJemhqhm9KSURCP0VXXkxDQVBMMCcqLzc6OjhMUEs4NTpBU09IQj9COjIxMjErKzAqIBgVExMRDxEQDwoHCQYGBwcHBwcICgoMCgoKDA0UFhUWFxkbHiIoKCcqP1NJTjcrLzI2NjxCRUJJTlpXX2JbWVJRTVBJP0hJantzd3F1h499g2lZVU9XX1VhX2BTVWNdVltgYWVwe4qLg3d+i6K5v7nAxNTb08+5r7+4sJmQfWmJe2loYlVRU1tidHNWW4iUcnB4iWdSUUVCS2RiV4ReREQ2MzExMTQ1PkFHTUg5MDxIUlRDPj5BPDY0MC4vKCQpJBgVFBMPDxoNDQkFBwYICQcHBgcJCgkLCQkLDAwRFxIVGBodHiIlJScuNT0/ODExMjc3OT1BREFKVVpWWVxZV1BKUE5ISEtFUmlydHF4jIJ+b11ZVlBTXmNlXE5NaVtRVFlYYHV8eH51b2yAnr3NycTO0djVzcW4qLKpgX12Z2yEcmpnYlVHTVVsenZYZpmsf29zcGZVS0xEWHNXb6ZtUEE7SDY0MjQ/QURGRkE9NTo+PUI8Pj9AOzg1My0tLicsJRkWExEODwwNDAgFBgcNCgcHBwYKCgoLCAkLDAwOEBIVFxodHiMkJSkwNjo1MzAvNDU1P0FBQkVNWlZVXVtbWU1OT0tBSEtOWV1zc3J4e4V+YFNTT0hYZmdbUVxTUFBSb2pydoKBbmliaXeQrMPQz8/RzM7OvK6pnLKgcXV0c3GAdWdqa1VIR1Npd3ZdZqu2eGpjZGtUUVdPbGZXamtmW1dDPDEyLTJEOz9BRUZDMjk/OD9DQUI/OUI5NC8qLjAuJBkWExEQDg0MCwkHCAgOCgUFCAUJCwoKCAoLCwsODxIWGBkbHSEjJicrNjo3NiwvMzQ8RUZDRlZVUVlXW1pWVVhVVk87Qk9teXSHgoKCkpp2W1ZSR0lkbGJWTFhZVEtSdHmIinZoaWBlcoWdt8fN0tfRyMW6qaifjpqcY2lkam13cmZraFdPSVRlen1lcZ2FdnhWYWdPT09XXVpdWFtoZEo+Oi83LTQ6PDs7REg6MTQ/Qz9DRkQ9OUM9NC8tMDMtIxkVEhIQDg4MCgsJCAkQDAYFBwUJCQsJCQsMCw0ODxMWGBsdHiImKjcrNTg3Mi0uMTY7R0pFTVpSUFhXVlVVW19cYE1BRk9igIaTk5SBnpdpVVdyY11yaWBRTF9aT1poaH2CenBxcW53gZexxtLW29zXzbusqp+bhHNzcWhVXVxmbG1wal1NRFBigntnY3p9inhVW19WST9LVFlhVVdbYkI4NCkwLjk9Pzs/R0M5NDhAQjlEQz09Ojs9Mi4vMzMrIhoVFRERDw4MCgoKCwcOCwUDBQUHBgkJCAkKCwwOEBMVHxweHiAmKTYuMjMwLzIwMDg/RkhLT1RQWGBdWVZWVGNhU0tFQ01hbZSUj419kIBfTEtmfW9uYGBOVWBPTmV/eIJta3J3foCCl7PH09rf4t7YwaOiopGRiWp1gW1neG5saXJyZlNMRVNpgXFdbnyPm4FfXlZTSklEUFxiWF1gXFFANikxMzc9PjhDTFVCLzk+Pzc6QEI7OTg2Ly4vMzMpHxgVFBAPDw0MCwkLCwkICQUDBQcKCwcIBwgKCwwPEBMWGRweIiInKigrLi0sNTMwNTg9RUhMT09RW11dXVlVW2JfQkhFRlFieJiYjnyBlHFZR0hOYnZwWFFOW1ZSUmFwcHZxYW5/hIiXss3Z4eXm5d3NspCVk5OSjIKHc2NkZ2JxbXlyX1FNSFdrdGlte4CNoXpeWlNMS09JVGJhYXZ4W01COjM1Njk9PTpDREc3Mjk3Ojk3RUI4NzcxLTAzPj4pHhgTEREPDQwLDAsKCQoGCQYGBAYHGw4FBwgKCgwODxMVGyAfIiMlKikqLCorLSszNjU7QklISk5SWVlcXVZfbWRTQUlISFZzi5CEeHSFjXFXR0tQZGtnU0xSWFRHW2xtem5lYGyHj520zNzi5ePm597LnI6Ni5eWiJGDbmBQYmZqdnpwWk1OSVZoaWSFdnGUhHJnWk5NTElPUVlibndsUkBCPDg8OTs8PDxDR0A4OTcyODM2Q0E6MzMvLTM6TE4sHBcUERAPDQwNCwwLCAcICAYFBAUGDggFCAkJCgsPERQWGRkeICIkJykrLC4tLS4yODs+QUZHSU1QV1laWlViZVxSREFGS1iCmqOSgXF9gGlUR01SZGhaUlBWWVlTcIaPgWtscXuQpLXK2eLo7Onn6OG9nI+Eh4uNhpF7a1hOYmhodnltVURdVVVma2yOem6Md3FoWExPUE1ST19tcHZmS0k/Ojs8Pj48PzxER0E8Ozg0Ozw5PT86ODAuLTQ+Sk4vHBgUEQ8ODQ0LCgwMCAgJCAQDBgYFBwgFCQoJCgwRFxUYGRsgICQnJSkvMTQtKzIyNj8/QERHRkpQVllZXVxpX1FURUBDTWCQpaOViHZ7eGBNRU1XaGVaU1dcXmFagaOkfWt6jpGitcTN3uXq7urk5dOxj3p4j5uHgYSCY0tRW2JuemxlUkZZWF1raH+ncICLeWtiVU5NS1ZZWl9pbGFfV0o7Pjs5REE+QUNHRT85OTlCOzM6Ozk0NS0sLDI3R0QrHxcTEBAODg0LDQ0NBwkLBAQDBQUFBgkGBwoJCg0QFyEZGBsiIiQkJyo2NjYvKS8yNj4+RkFARVBTVVdbXmlkT0hOQj9DV2qYpqObfHB3bFpKSk5cZVlOVF5eXmJwh6asgmh6jp+ywsXM3uns7+bV1r6jh3mEk5uNeHVtaExSWWiSe2pgUU5YWmNnY5CecIuJeGlgVVFOUVpdW2FlbmteXkQ9PDo6SkFCQkNJR0A9ODc3RD03PDYyLi4sKjE4R0QrHRUSDxAODQ0MDQwMBwwHBAMDBAMEBAUGBwgJCw0QFx4ZGRkgISMlKCsuLTYvKTA1OTxER0NDRk5TVVleVlxVR0dOREFLW22KnamwiGp1ZFhJTlJbXWBUVV5cZmOJl5SgdnuQnbDCyMrR4Onp5+bUyLOXf4WanJaPgnRlXUxQWJWvgG5YTlNbYmlrY3uHb4mCdGddUk5SWFddWGJqc3BiWEk5OTw/SkVGRkNGRUNAODo3UEMzODUxLzAtLDQ9RkYqGhUSDg8PDw4NDQ0KBwUEAwICAwQEBQUGBwcKDQ8REhUZGhseICUmKCsqJzMtLjA2PUZFRkNERUxTWVlfVVFJTlFTTkdIVneNnqDHomxtYFFGT1dcYV5SWF1db2t/nZWogoOSq7rHzczT3+bl1NjRvqqEf5WenJGKfGhZTlR0fJeNd2ZVWFhgZ2VqZG6GiIt7cGJaTkxPU1NeWmZnbmloV0A2PEFFREZGRkVCQkI+Oz0+Tz8xNzQvLi8sLTI8Rj4mGRQRDw8ODg0NDQwHBAMDAgMBAgQEBQUGBgcICw8SEhQXGRoeICQmKSgqKystMzY6PkdEQ0JCRE1UWl5jU09GSExZWENHWoGXop+8kndrXFBHTFdgYllVW19ebHyYlpepoZqktMDH1c3T2uHg0c2/qZKBi5CSj4V8cWVXZWl5e4+Jc19gYF1cYGJlZXaFi4RwZVpjTktMVFxbXWxnZGxnUTU5Rz9DRUhHRkVCQ0RCPz0/QjMvMjIuLi8sLzEzPjokGhURDw8ODQwNDQoIBQMDAwMCAgUFBAUFBggMFhIQExUWGxseICIlKCotOSwvOzs0OD9DQEJERlFWYWBYU1BCPVNXS0pMXYOWnqiZfoZuXFNJUFdiZVVWXl9aZoyzppaduq+0wcfP18zU3dzQwb2vnZSNjY6LenFtbHViXGZldHyJbFVfWl9aaGRbaYSBgmtpXlJSUktRYmVaWWZ3a2RfTDU3QTxCQUdFQz9BR0xIPTtGPi4uLi4sLC0tLywvNTIjGxUREA8NDg0NDQkGAwIBAgECAgMDAwYFBgYRIhUSERUaHBoeISUnJyw2OzMwOTg0OkBBPUFESVVZZWBZUklFRkhGQElQYXmQmpZ/g4lsYE9HTVdhXlZaZV5hbZS6xqyvyc3Q0M7Z2NTV1c65tbqtopuXjoqFd2VkcHFuaE1hbXJ4XFNbXmJial9fd3R/hYh3W1JSTlBYZWNUWV+PeGVgRzs+P0VBSElEQj1BREZAOjU3Ly4tKywsKissLzE0NS8jGhMQDg0NDQwMDQkFAQEEAgEBAQIDAwYGBQgOFBERExkgFxocICUoKS08PSwrQ0c1N0A8OEVHTVhlXl1aTkpOUzw5QkZUaXqKiI+JlnxkXkxCRVFYWVBbXl9zf6K/ycLM1tzZ19bX2tjQyLmst7Wpo6Kbk4J3bV9nZ218aE9bYGVYVldWY3dfYGNzent8jIVgX1FWU1heZGZiYWp1eX5bSEJAQURGSktGQz9GRkJDOjEsKSwsLCooKikrLCwwMi4kGhIPDQsMCwsMDQsJAQACAwEBAQMDAwYGCAoMDg8PEhUWFxgcHyUoKzMxLCssPUo5OTw9OkFFT1NXVllWTk9LRzo6PkRVc4B7hJeXkXZiXVJDQVJUUUxZW2x2kLO4wszJ2t7b3NfV08/Hwry9v7euopyUjYF1cGdtbG11W0xTWmtmZVpkc3RjX2p6eXeCimZZWExUXWRlaGljXmVkg4FVT0RERUpFSUtEQkNFQENJODUtKiosKSgoJycpKyctLSwkGxYPDQwLDA8ODAsLAQEGAgECAQICBAgJCgsLCw4RERITFxkcHyYoMTo4MC8tODw7ODo7PD9ESE1UWV1UUE5MRDo5REpVaXZ2fZCIhnJgXFFRRVFZTVRdYHR/lKyyytbL1OXj2NbX0czLycjCurWroJCJfH15a2hmaGFZUktcZnJoXVhxaFBnaHiMhHd+dWhwX1FfZGFsYl1dW2FpdmJYUFBTUExISEdDQUpKQ0VBPDUqKiosKScoKScnKigqLSwnGxQRDQsMDhQLCwsKAQEFAgABAQICAwYHCgoMCgwPDxETGBocICgrMDM2MScsODw4ODo9PUJFSFFTU15bVU5CS0gzU11YYXNwbouDfmhaWFFKRk9YUl5dYnF7lJ+n0tXPzdvg0dDSzMjMx8XAtqmdl4Fwc3hybGlkXFlYU1FnaGJaVF9nXWltd4KIe39wbHd9ZFtpZWNkW1hiZGduX1FMVVxgWUxKR0c+QUpRTElDOS0qKSooKCcoJyYkIiUnKSkmGhEQDgsNDgsLCgoJAQEBAQABAQEDAQYICgkKCQsNDhAUGBocICItMjIyLykwPTs1ODo9PUVFTVNUWFxbXVNHTEE6VVhfYmdnb5CKdmRVV1RMS05PUlxXWmd1kZqn0dDUyMnS1sLEvbvAvrauqqGShntybWFiZ2BaWFlWYmRcXWFUVWdhaXZvkYKDlnxsYnZ6Y11fYWBVWVxoZWVoU0ZNXV1hWU1JSUU/REVIR0c/NiwrKyknJyYkJSUgHiAlJighFhEODgwMDQwMDggHAQEAAQABAQECAwUICAcICQoLDhEVFxgaHx8oLyktKiszOTczNjo7PkFGSUxdX19fXVtSSDo7PUdcZWBkbpeRc1tVVldMTEdESlJUV2VrjKOoy9DLyMXH0biyu6usrqSgm5iDcoF3bmNhWFNYU1NbbWRdYFpbZ2BfaXN8fmuJnYBxZ3NvXFVTU1lVXWFTXm1gUkZMWlZWV01IRURBRkpIR0ZCOC0qKygnJSUiJigcHiAiIiUgFhAODg0MDAoKBwUHAQEBAQECAgICAwQFBgYHBwgKDBATFhgaHx8nKSsqJyswMjczNzs7PUFFRk9aXGBmXVJVRjc7QExgal5ncpKObFZWUlpQSUVBRExRT2Jxkauft8nFwcS/v6edr5ySk42VgoR4cIJ/cm9uX1pdWlxbXGFZZV9rc1VoanJ3dFyLjHZsbWhfWE9QW1lbaF5ghXtjVEhMVVNUUk9IQkRJRklLV05GOygpKCgnJSQkIh8eHh0gITogFRIQDwwMDAkIBwsGAQECAgEBAQEBAgUGBAcGBQYICw4QFBcaHCElJy0qKiksMEc3NTs6PUJGTExTV1xbVnZ1RTY5SlNhYl5xdpCWiGJbZGBTSEdDZ1VPTFlriKaXnamurK+0tJyMmqGOgYB/d3JsZ2hkZGhfV2VnXVdXU1ZYY2xmXnGBeoRram+MgG9iZGBcWVFeXlhiYGV0fWxYSEJMTEtUTE5JR0lTUFBTV0lANionJCYmJyUkIB4fHhweICQbFRISDgwMCgcJCxIEAQMCAgICAQABBAUFBAQEBAYHCg4RFRYYHCEjJikoKCUqMj82NDc7PkJIUFBPVFJbXoGVTzo3QlViVF5zfIqXontdaF1WSkhHXVVSTFhgeJOSkqSZk5CYlI18e5KSgX1sdHNdVllcYGNdYFhRaFxQUlRncmljbHx3iHhoboaHf2xgW1tcWFlWVmNqZ2h4fGFFQ0FBQkdNRlBQTE1YV1NaSUU6LSwnJCYmJycmIB0fHR0dGxoZFhMSDQsIBggKBQEDAgMCAQIBAQEBBAUDAwMDAwYHCQwPFBcXHiEhJyonJiUqMDEwMzg9PUBNUFZVUUlcXG6KWEA5PEhWX2ZygpKXmohsX2FcTkZOUUtPUVZaaoaSkKmwmYuFlph0b3iRinJrZ2RgZGNfV1plaGZbY2VcZGZ0Zmd0enRna2R1e4F6b2VeYV1XU1leXG9wf3t9clhJQjhATEdLTE9SS1FbX1ZVS0QyJSYmJygnJyUiIB8fGxsdGxkXFRIRDQsHCQgGBAICAQICAQEBAQABBQUCAwICAwQFCAsOERUaHBwhJCImJikwLTAwMzk9PkJJS0xQTE9ZWV1tUkI5N0JYZW5yf4ybloZtXGRlWEZPVExKTVNZYG+AhpimqqiWmZmThoKFiI96cH6AZVVVWFxYW11fYV1kaGZdaXF0eHlsWn+FcIB4cmdfZ19QUmV4aHhyeYB3cltMPztCTk1TUk1OTFFqbllUST0sJyclKSooKCUhISAeGx0eHBwZFRMODAwICAgFBAICAQMCAQEBAgMDBQYCAgIBAgMEBwsPExQYGx4hIyIjKzE5Li8xNDk9P0VPUExKU1RYVFhNSUI8QEpRWWtycXuSnoV3bV11Z09KSk5LUFRTVmRrd4aSmqmqoZiSnaCNf4eelIOCeFJgYFpqXWBtfV1iYmFqaF50dG1qd66VcJaUcm5gZGZbUWJ/anJ3bndnXFJORUFFQldZUlNbU1ZkXU5IQjIpKCgqKispKSUjICEeGyAgHR4eFhILCQgGBQMFBAIDAgEBAQEAAgQDBwgFAwMBAgMEBQwOFhYZHh4eICIhKCkvLi8wNDo9PUZPSUhHU1VYUVFKRUBAQ0hNVGR0cXCElo6CeWF4d1lCTVFHS1NVTVZZYXZ/iZupoLCgiImUhXyPn5SLgWZubVxhaXJ3bVphY22CdHl6aWNoiKSEcZKVgHdeY11fXmB3dmN3dHVkSkdGUklIU2BfW1xbVldiU0dEOyonJygsLisqKCYjIiIfICEfHRsYFg0KCQgEBgcEAgMDAgEBAQEBAwMCAwcGAwEAAQIDBgsNEhcXGhwcHSAgJSYpLCswNzk9QEpKQklNTFBXVlBPST9BQ0ZHS19yeWl4l5CIe2ZtfWFHRlVFREtPU1VeX2N6hY6gqJ+0roeOto+Dja+jk4eLgGdXXmJXXIR4anWAhX1qW2WJlXRhdnNxa2VnWVlmcnd9fWJlWm1iSD89RUpWYGNjXVtYVVRmVlNNOC4mJyosLzAqKCclIiMgJCEfHRkSEQ4JBwgJBwUDAwMCAQEBAgEDAgIBAgQDAgEBAwMEBwkOExQWGRobGyEgJCYpKC0uPD09QElKREpPUFBQVlNPSEBBQ0dIS1xscW12lpuKbWFud2VLPk9MRUtMU1ZcWlVoe4eQnZyrrLGTmZyJgqezsrKXdl9gZGFcYHNybmxqZm1rYm+Je1tpY2lvZ2RfVVVweWt1cmddU1lSQDQ9UFhgX2NgWl1WaW9caFtDQS0kKiotLi4qKSglJCMhISEeGxcQDgoICgoIBQMEAwQEAgEBAgEBBAYCAwIEAgEBAQMHBw0QEREUGRgaHCAhIiUmM0AxNUA/PkFHRUNHUE1PU1JKREVCRklIRlNeXWp9l5uael1jdmZRQUVMTU5SU1VaXVZgbn2Bho2Sn6mpnLOygpCYgJVwZGx0fm5zcnF1goF7b3BueYmHbV9hXWpsaV5VTViBeVxsb19US0VFODpHSl9kXFpgXV5od359cE1BOCctLSwsLiwrLCkoJyUkIyAbGRkSCgcJCgkGAwQFAwUEAgECAgEBBQYEAgIAAwIAAAMGBw0PDxIUFxcZGxweHyEmOT4tMjhAPjtAQ0lJTlVVUU5LRkZFRUpJQkVNYm99mZymn5lxX2RPTUhOVFdXVFRcbVplaG5udnl0gJqiqKmtqayUdnN4epS+rJaUiYiOkoqImIBrg4NlYmViX1tcWVFLUGZ4dWhlY1RKPD49Nz9ES1tgXFpfZWBkcoaKY1NKOzE8NC4vLi8wLSopKCYlJB8bGBURDQYGBAQEAwcFBAUDBAEAAQIBAQIFBgAAAAABAgMFBAYJDRIUHBgaHBseHSInMC0qMTU8PDo/REZIS05TUk9PSWZbQkZHQz1HXWB7kZiYnJWCdGBXWVJRT1hhWVVNZl9ia2NiY2tpbXN7jZidnJqjo56fqaezurWTg4uVkXyEkHZ6fG9cYWJhWlZaVEpRYnFoa2NfTUg+OTUvOURIUlxmZWBlanNldH11VV1YUEw5NzIxMS8xLy0qKiooJiIdFxQNBgUFBAQEBQYEBgYEAgEBAQEBAAACAwAAAwMBAwMCAgMFCxATGxobGxwfHCEmKisqMTI3PDw/Q0RGRExOSlFRTWJZQ0VCREFFUGJugpKenZGDg3pgXVlOSk1fX2BWXmNeZmdmZWFqamJjaXF0Z3qCjpiZmpylo5iJjYB2b2x5c3VtY1tUWVxYWVZWVU9fbHdvYVtTRj0/NzE5Q1FYW2VsZl1kbYV0amhnW1pDPF8+NTMyMzIxMi8yMSwrKyQfFxQNCAUEBQUEBgYHBwYGAgIBAgEAAAEAAQAAAgMAAAECAgIFCQ4SFhoZGh0aHiElKSYqMTE6Qj0+RkNBQ0xLR0xQVU9LREdFREVFUWlqdX+bmZmNc3pkXVhST0dNZWZZV19hYWpwbWNcZWZcVk9JRFtgbnp4f4CFh4KBg3dhY2BkaGloZlpNUlZYV1RUXFxpcHBkVVhQREFERj5BUVxfZ3F3cnBvdZB0XGBYUVBHMl9AMDIzMzQ1NjU3NjAzMSgfFREMBgQGBwcHBAUIBQUGAgEBAQECAAEBAQABAAAAAAABAQIGBwwRFhcYFxoaHCMqKCcpMDA5PDs5QD9EQkdJR0tRVlNPTU1LSEVGTllea4mZrbCcbWphYVdUV09GWHJka19gZ2hvdW9rY1xgWUxCNThOU1phbHBcZ3BqYlhRVWBlY2ppY1tSTU9OR0tTWl1kaGBOUE5HPkNDVk5XZmJib3Byc3J3f4SBdV9URzw9U0ovMDE0MjQ4OTw3Ojs5My0iFQwJBwcHCxAEBAcHBQYFAQABAAABAAEBAAAAAAAAAAABBQMGBw0RFRcZGBgXGSMuJyUoKy06OTo7PD49QEBDRk5PU1NRUlxQS0lGRkxWYXyJp7OxkHBhYGxbT0tPUGtydndtYl9nbnR4emxlX1NRRkBYUVFbXFxZUE9MUU9TVVhcW19eVE5JSU1ISFNaVl5aX1VHRT9AQEpTUlpdZmttb2hwc3h0cI6pdlVKPzo3TDQyMTI0MzU4OT05OD4+PDMhEgoKCQYJBwUFBgYFBgYGAQAAAAQBAAAAAAAAAAAAAAABBQIFCwwPFBcaHBoWGyIqKyYmKi8wNjs9QDo7PT5BS1JKUFdSU1tSSEpIRUhRYHV7k6SuoXx+bmhtV0hNUlxpdHuBamxoa259hXqBbWxlV1RcVFhMUE9OQjk+RktTXGNiVlRSU1BQVFRISUxTTVRaWFRUQjw7S1NQUVpZYGpmZnBydnp1cJCMalJFPDo2MjMwLzI4OTs7Ojw7PERKQC0YDgsHBggGBAIEBQYGBQQEAQAAAQEAAAAAAAAAAAIBAAABAQEHDAsNEhUaHBgYGyQrLCgnKi0wMzo/PTo5OjxBR05MUFdSVlpxYkxJQkhNVV9ojZejoY2ck2pVWVZRS1JSZWx/e3t1bWxlbGduXWBiYFxaVE1dV0VJRkZKUVhgZWVeVFJUV1hXU05IRD9DSk1WVFJNQTw+T1NSWFlZYmRhanp6hnV2fXhkWk9DQjk0NzAuMzM5PTo9Pjw+RlJTMiITCggFBgYEBAMDBAwHBQQEAQAAAAAAAAAAAAAAAAEBAAAAAAAHCwsLDxQXEhcaGytBKSYoKCstMTc7PDw3Njs+RU1MT1phYl6Kh0xJQUZLU1tnhZGJlp6anYVfWV5YS05QUFlmdnt6c3NvX1RYXF9hYWVjWVthYV5gXFlXWl5hYmJaUVhaVVhRTk1KQT1FSUpRVU1EREZQVl1iZGZoaWRpgIN9cnWDf2VTR1BXSz80MzE1NDI2Ojw9QT9AdIdULBsPCQoFBQMDAgIEBAUIBgMDAAAAAgAAAAAAAAAAAAAAAQAAAAEEBwwKDBETFRscITk6KiUmJiksMDg5Ojk7Nzk7QUpFUVpjamxpZ2VNQUJHTlddboaOipqloZaIiG1iUEtPTktPXGtzfXt+bFlYWV1kYVpZX2ZgZmdiX1pZWlpdYWBYW1xXV1ZSUkpJQDg8TFFUVFJJSVFeYGVmZ2dfY25+ioR5lJ+IdVJISlhwVD42NTE0NjExNjtGVEZJhHpCJhULBQYFAwIBAgMECwwHBAICAQADBgAAAAAAAAAAAAAAAAAAAAECBwkKCwwPGBkXHSghJCIjJCcqLTU0Nzg4NjY8QkRHTFZpf3VrZoheSUNIS09WZHqQh4ygpKWThHmBblBUUlZUU15mdHyEcmliXFtdW1hXU2hpXVhZVVVYUkpUVVNUXmFTUE1NT1BJQjs3QVROUV9aY19pXVpdYWVccYWIgYygvKuKb1dIUExMTT41NDY3MzEyOj9PVVNeZ0w1IRcKBAMDBAMBAwQFBwkGBQMCAgABAAAAAQAAAAAAAAEAAAAAAQEBBQUHCQgOFRYXGB0dHh8jIyQoLDEyNjY5NzU6P0ZKRkxfa2lkcWhbSkhAQ0ZLWXB/f4KXpqWeiouKcGNWWl9gXmJiYGx+gX2CenNoX1lYUVhdYFdOS1FQVk9YVlJOS1BOSUdKS0ZJRkVHSktSXmZjZ2JrWk1TbntpgJaKhZOpoId1Xk1NTUpJRz46ODk4NDQ7QktTSFVTRTwrHBcRBgYDBAQDAwMEBgYHBgMDAQAAAAAAAAAAAAAAAAEBAQAAAQEBAgUGBgcLERYYFxobGB8hICImKjAxNTc4NTQ4O0BFR0lXXFtkYlpRS0lNRkZGUWhydXaJnaKnpKKof2JoXXRta2liYGVpcnl3e399fG5hYVRVZ2pbVFBPVVhgaGVcWVFfT01PSUZGR1FTUUdbY2RjZGJoYVRQf494lJeapJmcj3FRS0hNSkBBPj0+Ozk6OjxBSl1VR0Y+Oi0fFg8KBgMDAwQCAwQEBwgHBAIDAAAAAAAAAAAAAAAAAAAAAAABAQAAAwcEBwoJDhMWFhgZFxsfICElKSstMTU0MjI0OjxBRktYW1pgZV9STkdPSERJUl5wZnB7hpGhoaSxoW5tbGtvanFiTWJqa2pveoSCi4V2dWxqcHBpX1xVWGNlbGZiZmRmXVxXU1BOUV9cXWBsbGxrbmppb4N0eZOClJqYqKSagGtUSEhJRD49OjtBPEBBSFBGSU9EQUM4LiMZEg8NBwYEBAMFBQUHCAcGBQQDAAAAAAAAAQAAAAABAAAAAQMBAAAABQQFCgoLDRAUFRUXGRgeHyAjJisxLDMzMzIzODtHR0lSU1VgYltYVlBSTEZKT1BbYV1reoKRm6ChpIxsdnl8dmtnUVNhYWNgZ2xtdHl3e392c3t9bmtuZWZpbWlYXF9gXVRSVFRSUlRdXmVwa3FwZGdjgpWRnLR6jqCVn5CTfmFQRUdNRz4+Ojw+QEBDTE9KWldHQDguJh4XDwsIBggFBQUGBQcJBwcGBgQDAQEAAAAAAAEAAAAAAAAAAQEBAQAAAgMFCAgLDQ4SFBcWGx4aHB8iIyYxKy0vMjIxNDlAQkVNTlhfW1djYllfU05HSk1NYFhdbnp/kZefm5t8couJmXNhY1BMVVJOUllcX2VobW1va3l+eXZ+bWtoYGBaW1tWUktTVVRXW15laWxweGtZUVhzqZWOqJ6IkI6TmX5tXlhGQUNIQzs7O0BLREBGTFx1f19BOjAnHxgTCwgHCAkHBgYGBQkKCAgHBQUEAAAAAAAAAAAAAAAAAQAAAAEAAAAAAQEFCAgLDg0PExUVFxwaGR0eISMmKCouLzIwMDY8QkRNTlNaXGBlZltbUU5IRUxOU1FNX2tyfIiWlpOQjo2VkY+Lf25cVEtJS1NNTVheXlxeYFhcYWhhX25qYmdjZ2dmX1xsZ19bYmxwdXRyclRZbIKasI54mZCBf3SOoHZYTk9UREA8PD09QURLRU1PXaagbk1BNSkhGxYSDAgGBwcHBQcHCAkKCQgHBgUFAAAAAAAAAAAAAAAAAAAAAAABAAICAgIEBgoJDhAOERQUFRcZGBsdHyAlJicpKi8xMDM4PUBESVBRV2NlXlpcWVBMREFAR0tLUV5lb3qFiICFh4GFi4qQfnmCd2JTSEhRS1BWVlRQUEtMUVFUV2JmV1VeY2VsY2lvaF5jaGxqbGN9d2F+lKKNjIt5iYV0d3mHgmJKRkhRRz44OjxAQUNGUldaZ3pwVEM5LCIeFxENDAcICQcGCQkJCgoLCQgGBgcEAQAAAQEAAAAAAQAAAAABAQACAAEAAQACCgsHDA4ODxESExUWFxkbHh8iIyUlKC0tLDE0PT09RU5QU1thYVpZXVhJRD86QEVLTVteZnN4cnWLh52ofH6Uj3iKfXNwaklHVE5NV1JVU0xGRk5QVFZgXllbWl5oZl5iX2FgZGFdZGSQf4mhqaqPioR/f3t1bGdqaFNERE5LOzk7PD1ER0dUW1tfYE5QSDYrJCIbFQ8ODAoJCgcICgsLCwoMCQgHBwcEAQAAAQYCAAAAAAAAAAABAAACAAAAAAACCAkICgwPDg8RERQWFhcbHh4eHyEkJigqLC0vPDs6PEROUlBdYFtiW05GS0M/Oz1CSE9SWmZuc3J4hIufk5CamZN9c2p9jV9NXVBTWlpeWllZWF1ZU15uZmRjanJpbW5qZmdiWVxjgZaDjJydq6SIdHZ1aWJiXFRUTUlEQkJRT0xCRkRIR1JhYF5ZUkdEPjgvIyAYEg4aHAgLCwkICQ0KCgsMCQkHBgYDAAABAAEBAAAAAAAAAgAAAQAAAAAAAAEDBwgJDAwPEA8PDxMWFhgbHBwcHR8hIyUnKystMTM3OD9KR0hTYlxeZlNQU05DOjk8P0hIS1djbmlqgH+ChoubkZGSlntulpRabW1eWlZWYWJsdmhgYWVwdHJwcXFyZlhoZVxeYVtedaF8mJiUm3BoZ2hlYFpaT0RAQD89NjxPUkg/SktUYWBgXFxQRjoxMzooHxkSERINDQwOCwkJCwsJCQwMCAgHBwYEAQEAAAAAAAAAAAAAAAAABAMAAAAAAAIFCAkICA0PDQwODhETFBcZGRkaGx0eICMlJikrLS4yODo/QEhMWFVTZmNfWE1DQTo4PUA+P09bZGNeand8gIKOjIqRjo6BdJSagXJhaGJVUlheZGViYmRoZWZma11cbmR1dH54cmBaW3+XoaKbh2djY2VgV1ZYR0A8PT05NDE3Pz5FTVWJsn9jZ1tENS8qKiYeGhMRDwwLCwwKCwsMDAoKCgsLCQcHBwUEAgEAAAEBAAAAAAABAAACAgEAAAAAAQEEBgcFDw4MDRAMDhARExQVFhUXGhscHR8iJCUoLC4uMjs9O0NLT0pKUVVcXk1KRj06PDs+O0JHUldhYGVvd3t6hYeIiouOjZy3j4h8aWBYVlxaVV9kYmZqYF1hdm5JZXhzdm1nXGZddZCYoK2fe2pnWVRVT0lGWEQ7NDg9NDw/PEJGTlOAlHmOkX1ALystJiAaFRIOCw0NDA4aDgsMDAsLDAsJCAcGBgUFAgICAgAAAAAAAAAAAAABBwEAAQAAAAADCQYEEAwLDQ4NDg8PEhMUFBQUFxkbHR4gISQkKCssLzc6P0NISkhHSkxRVFZSRj09PDs7Nzo+S0p1a2FhZ2t1eXh5foGDh42WhIiJfGNhbGpeX25fan1waXVoanhdVFpcbmp3cnZma5agn52Mb1tdVktUTUVBSD87Nzc5Mz9FP0ZLT09YVV5xeWg2LSkoIRkZFA4MDhAQDg4RDgwLCwsLDAsKCAcHBQUGAgMBAQEAAAABAAAAAQEABAEBAQACAgAACAgEBggMCwkMDQ8QERIREhQSFRkcHBwfISMjKCosMDU4PD1CR0pKSUhHTlpTSkBBQDs7OTY7Oj5YXFdUVltja2txdXd+gomTfX6GiHNua3RoWFdkcoeCfnlxaGZiaVpccXxxfYGCbHmnqJyHb1RSS0RFQj9DRkE7PDw5Nz5CQ0dNSUhMS0lNT0EvLCYhGBQTDQoOEBAODg0MDQsLDAsQCwkJBwcHBQUHAwIBAAEAAAIBAAAAAQABAQAAAAABBQEBAwQEBggIBwgLDAwOERERDxASExYYGxweIiEhJCcqLTI0NTk+REZJSU5IS1JLTURDRD08PDk1NztBSEdFSE1WXmJmcXV4eX2Cd4aGk5mXgnh7ZF9jbHSCfmBYZVhZZXyBZnVyhpKRgW6BkoF0cUFAQDs2ODg+P0M5Oj47Oz9GPD5EQ0NCPzk6QDYsJx8bFBIPCw0ODg8QDw4QDQ0MDAwLCggIBgYGBAUHAgEBAQAAAAUGAAAAAAAAAAABAQAAAQABAgMEBggJBwkJCwsNDw8QDw8RExQTFyAlISUjJCYqKywxNTc7QkJESElJTFNNSUhHRT48QkI3MzEwOjtGZE5LUllfXmJtaWddY4CJjJSYkomXeHZkW1VjdW1zbWFmbn1zb21ze4qNcm1qaWhUUDw/OjY8RDc4Oz0+Oz0+QENPPkVHPTw/NzUxLzAoHx0ZFA8RDw8RERAQEQ8PDQwMDQwIBwcFBAYFBQUGAgAAAQAAAAEJAgEBAQAAAAAAAAAAAAACAwEDCAcICAYGBwoNDw8PEA8OEBESGCFmRCAiJCYpLCswMzM3Oz1BRENGS1JPSUZKSUJCRUA2NjItMDU8VENASE1WVldhYV9XUWZ1cnV9dn+EhXlxamVRWGBudmhmYF5mbGdkV2JxWGRaUUVGTUlDPTk6PTc9Pzo4OT1AQD5BQj4+OTg8NzArJSQcGRUQDw4PDxESEhMSERAODAsMDAoHBwYEBQUFBgYHAwIBAQABAAMBAAEAAQAAAAAAAAAAAQABAQEDBwcHBwYHCQkKDAsPEBAMDBITFBhCOh8sKSQoKy8uKy4yODs8P0JDSExOSElJR0dMUkY5Njc0LjEtLjI2PUVJT1JVYltWS1xjTUZdf4CFhH5pVVpYUFSDZGJTSUtOWl9ia25aUFdhU05WU0U1Ojo2ODlBPzs1OD9CQUA9PTg5PDczLygkHxoXEw8SEBIREBEREhIREQ8ODg0MCggJBwQEBAUHBgcGAgEBAAAAAAMCAQAAAAAAAAAAAAAAAAEBAwIDBQcFBAYHDgsJCQsLDAwNDBATExUZHhw8ViUmJyssLy4yNzo6Oz1AREVISElNSklMXFdFQD47NjAxLC0zNDs/RlZRUEtQTlVOU15jb3FwdHhwYFVWTEleXlZBQklQXVBvdY9mXFtvX1NPUE0zLzEtLTU9Ojs9PD9GRzs9PD43NDIuKSYeGxcTEA4PEBEREBETEhAPDw0ODQsLCAgHBQQEBQcHBgcGAgABAQAAAAAAAgAAAAAAAAAAAAAAAAABAgECAgIDAwUJDg0JCAoMDAwPERETFhYZGx8lOCciJCUqLzIxNDg8Ojs+P0FBQkRJS0xQVWhmUk1IPzItLC4wMTI0PUNISkBITEtKWVVUV19cYWhlZ1xTTk9UTUVCRkpER0pjWllaUFdgWUtIRUREOjouLTQzOD49Oz0/RT05ODc0Li4rJCEcGhMODQ4QDw8PDxAREBAODQwMDg4KCAcGBAMEBQcHBwYGAgECAgAAAAEBAAAAAAAAAAAAAAAAAAABAAEBAQECBAYJDAsICAgMDg8QDxITExcZGCQkHiEjJCUlJywtLjE3Ojo6Oj09PD1BR05SV2RpZGBTRzszLi40MDA0Njc9QDw8QkZBQ0lISFBSV1lWVlhNTVBTVklHOkVSRzdMT1VMT09OS0VMRUFBQjw6NTM4Pz89TkhITkI8Ni4rKSckIR4ZEQ4QDwwPDg8QERMTEg8PDQsMDQ4JBwYGBQUFBgcGBgcGAgICAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAACAQEBAgQFBwsICAgIDQ8OEBIVEhcVGiIdHx4gIyIjJSouKy0yNTI2OD0/Ojo8QURTU15yf4RuUkU4MC49PTMxNDY4PD8+PkBAPTw8Pk5MUExNS09MSU96cVFCOUhoYjgzQFNMRENMV1NOSERBPj08Ojw5VnZsTERIPzoyLyspJCIgHhgUEA4PDAsNDhASEhIPDw4NDAsKDAwJBgUFBAUFBgYGBQYGAgIBAwEAAAABAQAAAAAAAAAAAAAAAAAAAAAAAQEAAQMEBwcGBQYOCw0OEBEVEhMTGBcaHBwdICIjJCcrLC0tMTA0ODo8Nzc5Oj9CR1BgcoZuWU4+My8yNjgyNTo0Oj89Oj06NjY1PURPU0JNSEVIR0JFT0tAODU+SEU/NDY7MjVHVGZbT0dKPkA9QFBBX39jQD8+Oi8rKCoiHiEhHBcSEBANCw4PDxASERAPDgwMCwoLCgoKBgUFBgUFBQYGBgUFAgEBAgAAAAADAgAAAAAAAAAAAAAAAAAAAAAAAQEBAQEEBwQEBAYNCgkNDwwPERETFxYaGR0dHiAlJikrKy0rLi8wMzU1MzU2Njk7PUVIT1lgXVNGPjQuLTIwLzg3Oj47OTs1MjI1QUZFQjs8Pj8/Q0VCQlJENjMwOj9HNjEwO0JLUFhfYFZnVkQ7Q0tGTE1BQTgyMywpJB4eISAeGRUSEQ4NDA0ODw8QDw8QDgwLCgoLCgkIBwQGBwUFBgcGBQUFAwIBAAAAAQAEAwAAAAAAAAAAAAADAgAAAAAAAAAAAQEAAgMEBAQIBwkLDA4NDxATFBcZFxoZHx8hJCouKyopLC0uMDI0MjQ3NDY3Nj9BQ0hNTkxIRDkwLS8sKzQ2Njo4Ojs5NC4zOTk4ODs7OTk6PElFMlRaOz1CNj1CMDVAQ0xQY2tjcXKOclFKRklHQD1CRDgwKyknIhwiHx0bFRMODQwMDAsNDw4PDxAPDAwLCgoKCQoIBgYIBwUFBgYGBAQEAgIBAAAAAwECAwAAAAAAAAAAAAACAQAAAAAAAAAAAAAAAgMDBAMFBAUICg4QDw4SFRYWFhcWHyAdISMmKCYnKiwrLC4wLjE1MjA0NDY5OD1AP0A+Pjo0LC0sLS8wMjAyNjQ1NTEuLTE0Njk4NTEwO0k5Nz9JTUlKQj41L0hQRklTZGtuh5SOkWxASEVCPDMyMjApIyMhGxwdGBYYExENCgkLDQwPDxEVDQ4NDAsKCgkKCgoIBggIBwUFBQUGBQQCAwMCAQEAAQECBAEBAAAAAAAAAAIBAAAAAAAAAAAAAAABAgIEBAQEAwQHCg0QDw8RFBUUFRgVGiMgHiAlJykqKisoKi4tLjExMC4wMDAyNDQ1Oj02OTY3NDIuLS4tLCssLi8uLDAvLS8wMDAwMC8vMzI0OjY+VV5MQzMwOUxhWlZWWnCYn4R0ZEU3Ozk5NSclIyMgISMaFhcbFRITEQ8MCgsODgwNDQ4PDg4MDAoJCQkKCgoIBgkIBwYFBQYFBAIBAgICAQAAAAACAQAAAAAAAAABAQABAQIAAAAAAAAAAAAGAQECBAQDAwQGCAwMDw8PEhQTExcVGBsbHB0hJCUpKicmJS4uLS0vLS8tKywuMDAyNzs2NjU2NjUvMC8sKSopKi0rJicrKywsLSsrLi4uLTA1ODY5R1tSPDgzOT1FR1VyZXCAg2tcTj04LC0tKyMeHh8cHx4ZExUVFBUREA0LCgsNDw0NDQ0NDQ0LCwoJCQkKCAkJBgcIBwUFBQUDAgIBAgIBAQEAAAEBAAMDAAAAAAABAAABAQEAAAEAAAAAAAAAAAABAgMEAwMFCAsNDA0OERMTEhcYGBoZGRodICQlKSUkKCoxMCsqKiwrKikrLSwuMDQ3NDEyMzExMjErKCgnJignJSQmKCkrLCwtKy0uLy4vMzM5Pzw+Ojw9Nzg9P0JJRUVFR0c/Mzw0KSYiIB0bGxobGhwVEhcSERUQDg0MDAwODg0PDQ0MCwsLCgkKCgoKCQoJCAcIBwUDAwQDAgIBAQICAQEBAAABAQIBAAAAAAAAAAAAAgAAAAEAAAAAAAAAAAAAAAEDAwIEBgkLDAwTEBMVFRcaGBgZGRgZHyQiJSMkJigwLSopLCorKSgnKSoqKy8yMTIyMzIwLiwtKiYjJCUoJygkJygqKywtLS4rLCosLi41ODY5NDQ4OTg1OT00NDc7NzYtKjMxKyAfHRkZGhkYFxQSEhQSEBIQDw8ODQ0PDw0MDAsKCgoKCgsKCQkJCQoJCQcHBgQCAgIDAwEBAQICAQIBAAAAAAAAAAAAAAEAAAAAAAABAAAAAAAAAAEAAAAAAAAAAgIDBggJCgwRDRIVFRUXGBgZGRoaHCAhIiMmJiUrKScmJikoJiYmJigpKy0uLjAvLy8tLCosLCcjJCcoJycjJSYlKiopKygnJycpKiktMzExNS4wNTItMzQ2NDAvLiwtKiwoKB8dHBoWGR4YExISExMPDw8RDxAODg8QDQwNDAoLCwoLCgoJCQgICQoJCAcGBAMDAwMCAgEBAwUBAQMGAAEAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAEDBAYJCgoLDg8REhQXGBgYFxccGyAiISEpLikqKCUnKiglJCMlJicnKCkrLi0tKykqKicmKSYlKCYkJCUjIiUlKCooKSgnKCcnKCgnKSwrLCopLSwpKSw6NCcnKykqKSUgHx8cGyEYFxoUEA8QEQ8ODg4NDg4MDxAQDAwMCwsKCQoKCgoICAgHCAgIBgcFAwMDAwMDAgEBAQICAgIBAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAAAAAAAAAAAAAEDBAMJCQkLDQ4QEhQUFhcZGRYZGRoiICIeIiorKiktJyYlIyMlJygmJiYpKCosKCcnJiYmJScsLCQkIiMiISMoKCkpKCgnKCcnJiYmJyorJScpKConJiYrLiUnJykjIh8dGxkXGBoVEg8RDw8QEQ4NDA0LDAsMDw8ODQsLDAwMHw0JDQkHCAgHCAcHBgQDAwMDAwMCAwIBAQAAAQMBAQAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAgMFBwYNFQsQERETExUYFxcWGBccHh0aHyIhKSgvKigkIyIhJCYmJiUnKCgpKCckJCQkJCcnJiUjIyQiISIkJSgmJSYmKCgnJSUlJScrJyUnJiYlIykqJyYjIyEcHBsbFhMUFRQRERAQEQ8KCgsKCQcHBwgKDA4ODAwMDQwLEAoOEgUGBwYGCAYFBQQDBAMCAwICAgICAQICAQIBAQAAAQAAAAAAAAAAAAAAAAAAAAECAQAAAAAAAAAAAAAAAAAAAAMEBQYICgoNEBAREBIUGRkWGBcYGhoaHB4eICYpJiIiHx8fISIkJCYlJygoJyckJCQjJCQlJCUkJCUiIiIjIyUkJCQlJiQlJyUlJSMjJiUlIiEhHyUnIx8fHBkYGBYVExAQEBANDg8ODw0LCAcFBAMFBAgGCQoLDAwMCwoJCAgJBwQFBQUFBgYFBAMDAwMCBAMDAgMCAAIDAQEBAgEAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQEDBQcIBwgMDA0OEBERFBUUFBYWFxoYGRwdHCQnIB0eHR4fICEjIyQlJyYpJiQlJSMjIiIlJiUkJCMhISIkJCQlJCIjIyAgISIkIR8fICEfHR0eHB8dHBgaFxYVFRQREQwLDQ4KCQsMCwkHBwYDAwQEAwYGBggLDQ0MCwsKCQgFBAUFBQUEBAQEAwQEAwQEBAMDAwIBAAEBAQIBAgEAAAAAAAAAAAAAAAEAAAEBAAABAQEAAAAAAAAAAgAAAAAAAQABAwUHBwYFCAwNDhAQDxESFBQVFRgYFhkaHB8cGRkZGxwcHyIhICAiIiMmJSUlIiIhISEkJCUiJCUhIiIjIiQjIyIiIR4cHB4pHBwdHBwbGxoZGhoWFxkXFRQQEA8PDgkKCgsKCgkHCAYFBAMCAgIEBwMIBwcJDAwLCwoJBwYFBQUFBQUDAgQEBAQDAwQDAwMDAgICAgEBAgEBAgEBAAAAAQAAAAAAAAEAAAEBAAAAAQEBAAAAAAAAAAAAAQAAAAAAAAIEBwYFBQgMDg0QEA8QEhQTFBQVFxcZHB4bGRcXFxcZHB4eHR0eICAeHyIjHx8fIiUmISAgIiMhICAhICAhICEhHh0aGhweHRsYGhkZGBcXFhYVExQUExINDQwMDAgICAoICQkEBgQCAwIDBAIDBgoJBgkJCg0MCggHBgUDBQQEBAMDAgICBAQDAwQDAwQDAgIBAwEBAQACAgABAAAAAQEABQYAAAAAAAAAAAAAAQABAAAAAwAAAAAAAAAAAAABAAACBgcIBgUIDA0NDg4ODxERExMUFhgZGRwhHRcWFRYXGRoZFxcZHBoaGhkaGhodICglHBwfICAgHh0eHh4dHB0dGxwZGRkbIBYRFBcWExQXEhQTEBEQExINCw0MCAcMBwcFBAUFAwMEAwQEBAQFBwkHBwkJCg0LCAcGBQMOCgMDBAIDAgEEBAMDAwMEBAQEAgEAAAABAQEBAQEBAQAAAQEAAgIAAAAAAAABAQEBAQEAAQEACAEAAAAAAAAAAQEBBgMBAwQHBQYHCAsNDQwNDw4QERIVFRQXGBkbHRgXFhYWFxcWFBQUFRYWFhYWFRgcHiAdGRocHRwbGhsbGx0dGxsZGRkYGBcbGxQWFhESFRITERIPDQ4ODw8LBwkHBQkKCQgHBQUEAQMDAwQEAgUGBwYGCAkJCgwKCAYEAwINCAMDAgIDAQECAgEBAgMDBAUDAgEBAQEBAAEBAQEAAAAAAQEAAAAAAAEAAAABAQIBAQEBAAEBAQAAAAAAAAAAAAABBAUBAQMEAwYEBQYKDA0MDQ4OEA8RFBQVFxgYGhoYFxcXFxkXFRMSExMTEhMTFRYZGhwcGBUXGRkXFhYXGBoaGRgXFRgYFhUWFhQWFRIVGhQWFA8ODgwLDAwJCAkIBwcMDgkGBQMCAQIBAgQGBQUFBQQEBwcMCwcIBgQDAgMCAgQCAwMBAQICAQABAwMDBAUDAgAAAAAAAQAAAQIAAAEAAAAAAAAAAAAAAAABAQIBAgEBAAABAAABAAAAAAAAAAABAQQDAwIBAwQSDAYHCQsNCwsNDw8QEBETFBcZGRkYGBkZGRcWFRQUFBMRExISEhITFBYVFBMVFhcUFBQVFhUWFhYVExUXFRMVFhQXFRQTEA8SFBUUERANDAsLCwoMCwgIBwgFBAEBAAABAwUHBgYFBQQDBAYHBgUGBQUEAgEDAwICAgIAAgIBAAABAwMDBQQDAgAAAQAAAAAAAwUBAAAAAAABAQAAAQAAAQEBAQEBAQIBAQEAAAAAAAACAAAAAQAAAQECAgICAQIOCgUHBwkLCwsNDQ0NDg8SEBQVFRcYGBgXGBUVFRUVEhEQGBQQEBESEhISExQVFhQTFBQUFRUXFxUVFBYVFBISFBMTExISDQwSFBkUERALDA0LCAkNDAwKBwYEAgIBAAEFBQUGBQQDAwQDBAUEBQQEAwMDAgECAgICAQEBAgEBAAADBQMEBgUDAQEBAQAAAAABAgYAAAABAAAAAAMBAQEAAQEBAQEBAQEBAQECAwEBAQEAAQEBAQABAQECAQIDAgIBAwQGCAcMCgkMDg8NDA4NDRQSERQXFRYVFRYUFBMSEhAQEA8PDxAQEBITFhMUFRUUExUWFRYWFxgWFhYUEhAQEBARDg4SDw4OFR0REAwICAkHBwYHCgsIBgoFAwECBAQLCwcGAwMDCAcDBQUFBAUEAgICAgQCAgICAgIBAAEAAAEEBQQEBQYEAgMBAAAAAAEBAgABAAABAAACAQICAAABAQEBAQEBAQEBAgAFCQACAQABAQEAAQEBAQECAgICAwMCAwMFBQcICAgKDQwMDgwMDBAPDw8QEhISERISEhIREQ4NDg4ODg4ODg8QEhASEhUTEhQVFRUWFhcXFhUUDw0MDA4QDAwMCg4MFSkVCwoHBQYICAgKCwkFBgsHBAIECgsJBwYGBAUFBgQEBAUEBAQCAgICAgIBAgIBAQMBAQEAAQMEBQUEBAUEAwIBAAABAAABAgIBAAAAAAABAQAAAQEBAAABAQEAAQIBAQECAQEBAQAAAAEBAAEBAQECAgICAwMDAgEEBQUFBgcICQsNEQ0KCwkMDA0NDg4ODQ0PDw4PDgwMDAwMCwwMDAsMDA0PDxEREhMTEhISEhIWExMPDAsMCgkLDAkHCAkKChEQDAgIBwUFBggKCwgFBwkGBQQFCAkJBwYHBQUFBQQEAwQCAwMCAgMCAgEBAgIBAgMBAQAAAgQFBQYFBQUEAwIBAgABAAACAQEAAAAAAQAAAAAAAAEAAQEAAQEBAQEAAAEBAQEBAQAFAgABAQAAAQICAgIBAQECAgECAwQEBAUFBwoLCw0KCgkICQoLCwsNCwoMCwoMDAwNDQsJCgoKCgoLCwsMDQ8QEhISERAQDw8RDw8NCwkJCwsHBwYGBgYGBwkLBwcIBwUFBQYHBwUHBQUHBwUGCAgJCggHBwUGBAQDAgECAgMCAgECAgIBAgICAwIBAQEAAgMEBgcHBQUEBAMCBAEAAAAAAAAAAAAAAQABAgEAAAAAAAEAAAAAAQEDBAABAQEAAQECAgEBAQEBAQEBAQIBAQECAgEBAQICAwMDAwUFBwoICQkJCAkKCQkKCgoJCQkKCQkJCQcICAkKCQkKCgsLDA0MDhAPEBAPDQ4PDQwMCwkICAYFBAMEBQUEBQYEBQQEBgQDAwQEBAMFAwUHCAwJCQoKCggHBgUFAwIDAQEBAQEBAQECAgMCAgIDAwICAQEBAwQFBgcIBwcEAgIBAAAAAAAAAAAAAAAAAAAAAgABAAAAAAAAAAABAQABAgABAQEBAQEBAQICAgMBAQEBAQECAgECAQEBAgEBAQEDBQQGBQUGBQUGCAcHCAkHCAgHBwcHBgYFBgcHBwcHBgYGBggICQsLDA4NDA0MDA0LCQkJCAcFBQMEBAMEBAQCAwMCAwQDBAQEAwQDBgkEBAcGCAsICQkJCQgGBQUEBAMBAQEBAAIBAAEBAgIBAgICAgEBAQECBAUGBgcHBwYFAwIBAgEBAAAAAAEAAAAAAAAAAAABAAEAAAEAAAAAAAAAAAEBAQEBAQEBAgECAwIBAQIBAQEBAgEBAQEBAQEBAQABBAQEBQQEAwICAgIDBAUEBQUFBQUFBQQFBQYGBgYGBgYFBgYHBwgKCwsLCgsMDAsKCAcIBgUGBgQFBAMDAQIDAgMEAgIEBQQEBQMCBwoECgYHBgYHCAYGBQUFBgQDAgAAAAAAAAAAAAEBAQICAgICAgEBAgIEBAQGBwgHBgYFBAMCAQEGAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAQEBAQAAAQEBAQEBAgEBAQIBAgEDAQIBAQEBAAEBAAEBAgUGBAUFBAIBAAABAQIDAwMFBQUGBgUFBQUFBQYFBQYGBwYGBwgICAgICAkKCgkICAgHBgQFBAMDAgEBAQIDAQIDAgIEBQQFBQQEBQUFBwYEBAQEBAQFBAMDBAICAQABAQAAAAEBAQEAAgEBAgICAgIBAwMEBAUGBwgIBwYFAwMCAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAABAQEBAQEBAQEBAQEBBAQCAQEBAQEBAAAAAQEBAgIODQUEAwMCAQACAQECAAABAwQGBgYGBgUEBQUEBQUGBwYGBwcIBwcHCQkICAgHBgYGBQQDAwIBAgIBAQEAAAABAQIDAgMCBQQFBwUFBgQFBAMDAwQEAwIDBAMCAgEAAAAAAAEBAQAAAQEBAQECAQECAwMEBAUGCAcHBwUFBAICAAECAQEAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQEAAAAAAAEAAQEBAQQBAQIBAQEBAQEAAQEAAQEBAQEJDQkDAgICAgEAAAAAAQAAAAICAwMEBAUFBQYEBAQFBgUGBgcJCAgICQkKCAcHCAcGBQQFBQQDAgICAgAAAQEBAQMDBAQFBgYGCAYFBQMGAwICAgIDAgICBAMCAQEBAQAAAAIBAAAAAQEAAQEBAQECAwMEBQUHCAgIBwYFBAECAAEBAAABAgABAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAEAAQABAAEAAAEBAQUEAQEBAQEBAAAAAAAAAAEAAQICBwcGBQIBAQABAQEAAAABAAEKBAECAwMEBQcGBAQFBgYHBgcHBwkJCAkJCAgIBwUGBQQFBAMDAwICAgEBAQEBAQIDBgUGBwgJCAUFBQQCAgEBAAEDAgICAwMCAQMCAQAAAAEBAQAAAQEAAAEBAgEBAwQEBQUGBwcHBwcGBAEBAAAAAAAAAAAAAwUAAAAAAAAAAAAAAAAAAAAAAAEAAAEBAQAAAAEBAQACAgABAAIGAgICAgIBAQEBAQAAAAABAQICAwQGBgMBAwUAAQEBAQECAQAJBAECAwMDAwQFBQQEBgcHBwkHCQkKCQgIBwcHBAYGBAUFBAQEBAMDAgIDBAMDBAUGBwcHBwgJCAUEAwMBAQAAAAEBAQEBAgICAQMDAgEAAQEAAAAAAAAAAAAAAQIBAgMDBAUGBgYGBgYGAwICAAEAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAEBAQAAAAAAAAEBAAABAQEBAgEBAAEAAQICAgIBAQECAQABAQEBAgIDBwUEBQMCAwIAAQEAAAEBAQEBAgECAwMDAwMDAwMDBAYGBgcIBwYHBwgHCAcHBgYFBwUFBQUEBAMDAwQGBgYGBgcHBwcICAcGBgYEAgEBAQEAAAABAQEAAQICAQECAQAAAAEBAAAAAAAAAAEBAAECAwIDBAQEBQQFBQUFBAQCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAEAAAEAAQMBAQECAQICAQEBAQEBAQEAAQICAgIDAwMFAwABAQEAAAAAAAECAQEBAwUEAwMDAwMEAwUFBAUEAwYEBQYGBgYHBwYEEQsDBQUGBgYFBQYHBgcIBggICAgIBwYFBwUEAwEBAAAAAAABAAAAAAABAAEBAQAAAAEBAAAAAAAAAAAAAQEBAgQDAwMDBAQEBAUEAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAABAgEBAgMCAQICAgEBAQEBAQEBAQECAgIDAwYEAgEBAQEAAQEBAQEBAQECBAYEAwkGAwMDAwQGBAQEBAQEBQUHBgcICAgFEA4FBgUHBgcHBwgGBwcHCAkKCgkIBwYFBQQDAQEAAQEAAAABAAAAAAAAAQABAAAAAAAAAAAAAAAAAAEAAAAAAgMCAgICAwMDAwMEAwMDAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAABAQMIAgECAQgGAQEBAQQCAQEBAQEBAQICAwIBBQoEBgUBAQEBAAABAgIDAwQDAwICAQMEBAMCAgQEAwMEBAUGBQQGCAcHBwcGBwkHCAcHBwcHBgcHBwkICAgKCgkJCQcGBAMCAAABAQAAAAABAAAAAAEAAAEBAAAAAAAAAAAAAAAAAAEBAAABAgICAgECAwEDAwMDBAMCAAAAAAAAAAAAAQAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAQEAAQEBAgMGAwEBAgICAgEBAgMBAQEAAQEBAQICAgMCAggGDw0BAgEBAQEBAgICAgMCAQEDAgICAQIDAQICAwMCAwQEBAYGBgcHBQYIBwcGCQgICAgICgcICQcHBgYHCAcICAcHBgMDAQADAgAAAAAAAAAAAAAAAAEAAAAAAQAAAAAAAAAAAAAAAAABAgECAgECAgICAwMDAgIDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAQEAAAEBAQEDAQABAQEBAQEBAQEBAQEBAAEBAQEBAQICAwQHBAUCAgIBAAECAgEBAQICAwQCAQEDAwECAQECAQECAwMEBAkHBQYFCxcGCAYGBgcGBwcGCgcGBgUGBgYHBgYGCAYGBgUDAQABAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAECAgICAQICAgICAwMDAwMDAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAABBAEAAAAAAAAAAAABAQEBAgEBAQEBAQEBAQEBAQEBAQICAQECAgIDAwMFBgUEBAQEBQMBAQEBBAIBAgMBAQEAAQEBAQEBAQECAgMCAwQDBAQDDRQEBQUFBQYGBQYFBAUFBAQEBQUJBgUGBgUFBAUDAQEAAQAAAAAAAAAAAAAAAAAAAQEBAQEAAAABAQAAAAAAAAIDAgMEAwMDAwIEAwMEBAMCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQAAAAEAAAAAAAAAAAABAAEAAQEBAAEBAQEDAwIBAgICBAMAAQEAAQEBAAEBAAAAAAEAAAEAAQEBAQEBAQEBAQECAwABAgIBAQMCAgIBAQICAgIBAgIDAwICAgIDAgMCAQEBAgAAAAAAAAAAAAAAAAEAAQEBAQEBAAEBAAAAAAAAAAACAQECAQEBAgEBAgICAgIB",Sf="/universe/milkyway.jpg",yd=.01,yf=(n,e,t=[1,1])=>{const i=(n-.5)*Math.PI*2*t[0],a=(.5-e)/1.03*Math.PI*t[1];return[Math.cos(i)*Math.cos(a),Math.sin(a),Math.sin(i)*Math.cos(a)]},Cf=n=>new Set(n.toLowerCase().split(/[^a-z0-9äöüß]+/).filter(e=>e.length>2)),Cd=(n,e)=>{let t=0;for(const i of n)e.has(i)&&t++;return t/Math.max(1,Math.min(n.size,e.size))};let mo=null;function jo(n,e){if(!mo){const s=atob(_f);mo=new Uint8Array(s.length);for(let o=0;o<s.length;o++)mo[o]=s.charCodeAt(o)}const t=Ef,i=Math.floor((n/2+gr[0])*t),a=Math.floor((e/2+gr[1])*t);return i<0||a<0||i>=t||a>=t?0:mo[a*t+i]/255}function ya(n,e){let t=2166136261^e;for(let i=0;i<n.length;i++)t^=n.charCodeAt(i),t=Math.imul(t,16777619);return t^=t>>>13,t=Math.imul(t,1540483477),t^=t>>>15,(t>>>0)/4294967296}let Ka;function ph(n,e){if((Ka==null?void 0:Ka.half)===n&&Ka.count===e)return Ka.data;const t=new Float32Array(e*4);let i=984321;const a=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=256,o=64,r=new Float64Array(o),l=new Uint32Array(o),c=[];for(let u=0;u<s;u++)for(let g=0;g<s;g++){const v=(g+.5)*2/s-1,b=(u+.5)*2/s-1,m=Math.hypot(v,b);if(m>=1)continue;const f=jo(v,b),_=Math.min(o-1,Math.floor(m*o));r[_]+=f,l[_]++,c.push({x:v,z:b,r:m,v:f})}const d=new Float64Array(c.length);let h=0;c.forEach(({r:u,v:g},v)=>{const b=Math.min(o-1,Math.floor(u*o)),m=r[b]/Math.max(1,l[b]),f=g/Math.max(.025,m),_=Math.min(3.2,Math.max(0,f-.42)),S=Math.pow(_,1.8)*Math.pow(g,1.2),E=.025*Math.exp(-u*u/.018)*Math.min(1,g*3);h+=S+E,d[v]=h});for(let u=0;u<e;u++){const g=a()*h;let v=0,b=d.length-1;for(;v<b;){const C=v+b>>>1;d[C]<g?v=C+1:b=C}const m=c[v],f=m.x+(a()-.5)*2/s,_=m.z+(a()-.5)*2/s,S=(.026+.095*Math.exp(-m.r/.22))*n,E=(a()+a()+a()-1.5)*S;t.set([f*n,E,_*n,a()],u*4)}return Ka={half:n,count:e,data:t},t}let qa;function Bf(n,e){if((qa==null?void 0:qa.half)===n&&qa.count===e)return qa.sectors;const t=ph(n,e),i=10,a=new Uint32Array(i*i),s=(c,d)=>Math.min(i-1,Math.max(0,Math.floor((d/n+1)*i/2)))*i+Math.min(i-1,Math.max(0,Math.floor((c/n+1)*i/2)));for(let c=0;c<t.length;c+=4)a[s(t[c],t[c+2])]++;const o=Array.from(a,c=>({data:new Float32Array(c*4),ranks:new Float32Array(c),min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]})),r=new Uint32Array(i*i);for(let c=0;c<t.length;c+=4){const d=s(t[c],t[c+2]),h=o[d],u=r[d];for(let g=0;g<4;g++){const v=t[c+g];h.data[u+g]=v,g<3&&(h.min[g]=Math.min(h.min[g],v),h.max[g]=Math.max(h.max[g],v))}h.ranks[u/4]=(c/4+.5)/e,r[d]+=4}const l=o.filter(c=>c.data.length>0);return qa={half:n,count:e,sectors:l},l}function Tf(n,e=[]){var N,F;const t=n.bodies.map(y=>({...y})),i=n.orbits.map(y=>({...y,draw:y.draw&&y.parent>=0})),a={...n,bodies:t,orbits:i},s=t.filter(y=>y.kind==="star"||y.kind==="station").sort((y,L)=>L.ext-y.ext),o=Math.max(30,...s.map(y=>y.ext)),r=Math.max(900,o*11),l=(y,L,Q,D)=>{y.orbit=i.push({parent:-1,radius:Math.hypot(L,D),ax:[1,0,0],ay:[0,1,0],az:[0,0,1],omega:yd,draw:!1})-1,y.phase=Math.atan2(D,L),y.dr=0,y.dy=Q},c=[{x:0,z:0,r:(((N=t[0])==null?void 0:N.ext)??10)+40}],d=(y,L,Q,D)=>c.every(V=>Math.hypot(V.x-y,V.z-L)>V.r+Q+D);for(const y of s){let L=Mf.map(([Q,D])=>[Q*r,D*r]).find(([Q,D])=>d(Q,D,y.ext,12));for(let Q=0;!L&&Q<400;Q++){const D=ya(y.id,Q)*Math.PI*2,V=(.3+.5*ya(y.id,Q+999))*r,ne=Math.cos(D)*V,R=Math.sin(D)*V;jo(ne/r,R/r)>.2&&d(ne,R,y.ext,12)&&(L=[ne,R])}L??(L=[Math.cos(y.seed*6.283)*r*.8,Math.sin(y.seed*6.283)*r*.8]),l(y,L[0],(y.seed-.5)*8,L[1]),c.push({x:L[0],z:L[1],r:y.ext})}const h=[[0,0],[.13,.22],[.2,.3],[.28,.4],[.36,.62],[.5,.86]],u=6,g=new Map,v=(y,L)=>Math.floor(y/u)*100003+Math.floor(L/u);for(const y of t){if(y.kind!=="person")continue;const[L,Q]=h[y.tier]??h[5];let D=null;for(let ne=0;ne<60;ne++){const R=ya(y.id,ne*3)*Math.PI*2,q=Math.sqrt(L*L+(Q*Q-L*L)*ya(y.id,ne*3+1)),B=Math.cos(R)*q,U=Math.sin(R)*q;if(Math.pow(jo(B,U),1.6)*3.2<ya(y.id,ne*3+2)&&ne<50)continue;const H=B*r,J=U*r;if(!d(H,J,y.ext,3))continue;let Y=!0;for(let X=-1;X<=1&&Y;X++)for(let re=-1;re<=1&&Y;re++)for(const we of g.get(v(H+X*u,J+re*u))??[])if(Math.hypot(t[we].dr-H,t[we].phase-J)<y.ext+t[we].ext+1.2){Y=!1;break}if(Y){D=[H,J];break}}D??(D=[Math.cos(y.seed*6.283)*Q*r,Math.sin(y.seed*6.283)*Q*r]);const V=v(D[0],D[1]);g.has(V)||g.set(V,[]),g.get(V).push(y.i),y.dr=D[0],y.phase=D[1]}for(const y of t)if(y.kind==="person"){const L=y.dr,Q=y.phase;l(y,L,(ya(y.id,7)-.5)*(10+30*Math.exp(-Math.hypot(L,Q)/(r*.25))),Q)}const b=26e3,m=new Float32Array(b*4);let f=12345;const _=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296;for(let y=0;y<b;){const L=_()*2-1,Q=_()*2-1,D=jo(L,Q);if(Math.pow(D,1.5)*1.6<_())continue;const V=Math.hypot(L,Q),ne=(.012+.06*Math.exp(-V/.14))*r;m.set([L*r+(_()-.5)*r*.011,(_()+_()+_()-1.5)*ne,Q*r+(_()-.5)*r*.011,_()],y*4),y++}const S=Float32Array.from(t,y=>y.radius),E=s.map(y=>({a:0,b:y.i,region:!1})),C=new Map,x=new Map,p=new Set;for(const y of e){const L=n.byId.get(y.node);if(L===void 0)continue;const Q=y.apart?y.apart.map(J=>J*r*1.7):void 0,D=t.filter(J=>J.kind!=="person"&&J.path.some(Y=>Y.id===y.node)),V=new Map;for(const J of D){const Y=n.byId.get(((F=J.path[J.path.length-2])==null?void 0:F.id)??"");J.i!==L&&Y!==void 0&&(V.has(Y)||V.set(Y,[]),V.get(Y).push(J),y.apart&&Y===L||E.push({a:Y,b:J.i,region:!0}))}const ne=y.stars.map(([J,Y,X])=>({d:yf(J,Y,y.span),br:X,used:!1,off:Math.hypot(J-y.window[0],(Y-y.window[1])*.5)})),R=(J,Y)=>Math.acos(Math.max(-1,Math.min(1,J[0]*Y[0]+J[1]*Y[1]+J[2]*Y[2])))*57.2958,q=Math.max(Q?0:t[L].ext*.85,y.reach??0);!Q&&i[t[L].orbit].parent>=0&&(i[t[L].orbit]={...i[t[L].orbit],omega:0});const B=(J,Y)=>{Y.used=!0,C.set(J.i,{hub:L,at:Q,dir:Y.d,r:J.i===L||!y.depth?q:q*(y.depth[0]+(y.depth[1]-y.depth[0])*ya(J.id,77))}),S[J.i]=J.i===L?.3:V.has(J.i)?.2:.13},U=ne.filter(J=>J.off<.035).sort((J,Y)=>Y.br-J.br)[0]??ne[0];if(!U)continue;Q?(U.used=!0,x.set(y.node,{centre:Q,look:U.d,r:q,width:r*.5}),p.add(L)):B(t[L],U);const H=[L];for(let J=0;J<H.length;J++){const Y=H[J],X=Y===L&&p.has(L)?U.d:C.get(Y).dir;let re=(V.get(Y)??[]).sort((ge,Ie)=>+!!Ie.node.isBot-+!!ge.node.isBot||Ie.desc-ge.desc||ge.seed-Ie.seed);if(!re.length)continue;const we=[re[0]],Me=re.slice(1),se=new Map(re.map(ge=>[ge.i,Cf(ge.node.title)]));for(;Me.length;){const ge=se.get(we[we.length-1].i);Me.sort((Ie,Ce)=>Cd(se.get(Ce.i),ge)-Cd(se.get(Ie.i),ge)),we.push(Me.shift())}const le=[];for(const ge of we){const Ie=V.has(ge.i)?11:Y===L?7:3.5,Ce=ne.filter(tt=>!tt.used&&!le.includes(tt)&&R(tt.d,X)>Ie&&[...C.values()].every(rt=>R(rt.dir,tt.d)>3.2)&&le.every(rt=>R(rt.d,tt.d)>3.2));if(!Ce.length)break;const ze=Math.min(...Ce.map(tt=>R(tt.d,X)));le.push(Ce.filter(tt=>R(tt.d,X)<ze+3).sort((tt,rt)=>rt.br-tt.br)[0])}const Ve=ge=>Math.atan2(ge.d[1]-X[1],Math.atan2(ge.d[2],ge.d[0])-Math.atan2(X[2],X[0]));le.sort((ge,Ie)=>Ve(ge)-Ve(Ie)),we.slice(0,le.length).forEach((ge,Ie)=>{B(ge,le[Ie]),H.push(ge.i)});for(const ge of we.slice(le.length)){const Ie=ne.find(Ce=>!Ce.used);Ie&&(B(ge,Ie),H.push(ge.i))}}}for(let y=0;y<i.length;y++)(C.has(i[y].parent)||p.has(i[y].parent))&&(i[y]={...i[y],draw:!1});const w=(y,L)=>{for(const[Q,D]of C){if(Q===D.hub)continue;const V=D.hub*3,ne=t[Q].seed*40,R=D.at??[L[V],L[V+1],L[V+2]];L[Q*3]=R[0]+D.dir[0]*D.r+Math.sin(y*.21+ne)*.12,L[Q*3+1]=R[1]+D.dir[1]*D.r+Math.sin(y*.17+ne*1.7)*.15,L[Q*3+2]=R[2]+D.dir[2]*D.r+Math.cos(y*.19+ne)*.12}for(const[Q,D]of C)Q===D.hub&&(L[Q*3]+=D.dir[0]*D.r,L[Q*3+1]+=D.dir[1]*D.r,L[Q*3+2]+=D.dir[2]*D.r)};return{size:S,radius:r*.9,home:r*2.3,orbits:i,hazes:!0,links:E,disc:{image:Sf,half:r,centre:[gr[0],gr[1]],stars:m,spin:yd},step(y,L,Q,D){mr(a,L+1,D),w(L+1,D),mr(a,L,Q),w(L,Q);for(let V=0;V<D.length;V++)D[V]-=Q[V]},place:y=>x.get(y)??null,view:y=>{const L=C.get(y);return L?{yaw:Math.atan2(-L.dir[0],-L.dir[2]),pitch:Math.asin(-L.dir[1]),dist:y===L.hub?L.r:L.r*.42}:null},frame:(y,L)=>{const Q=t[y],D=C.get(y);return D?y===D.hub?D.r*2.2:D.r*.3:y===0&&L?r*.9:L?Q.ext*1.15:Q.children.length?Q.ext:Q.radius*5.5},region:y=>y.startsWith("tier")?{follow:0,radius:(h[Number(y.slice(4))]??h[5])[1]*r}:y==="work"||y==="life"?{follow:0,radius:r*.6}:{follow:0,radius:r*.9}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jc="187",Rf=0,Bd=1,Df=2,er=1,If=2,Qs=3,Ga=0,Pn=1,Bi=2,Oa=0,Hs=1,Td=2,Rd=3,Dd=4,mh=5,Ia=100,Uf=101,Ff=102,kf=103,Lf=104,Pf=200,Ol=201,Nf=202,Qf=203,gh=204,Kc=205,Of=206,zf=207,Gf=208,Vf=209,Hf=210,Wf=211,Yf=212,Xf=213,Jf=214,zl=0,Gl=1,Vl=2,$s=3,Hl=4,Wl=5,Yl=6,Xl=7,Ah=0,Kf=1,qf=2,ji=0,vh=1,xh=2,wh=3,bh=4,Mh=5,Eh=6,_h=7,Sh=300,As=301,js=302,Jr=303,Kr=304,Ar=1e3,$i=1001,Jl=1002,mn=1003,Zf=1004,go=1005,Un=1006,qr=1007,ga=1008,si=1009,yh=1010,Ch=1011,eo=1012,qc=1013,Qi=1014,Ti=1015,Oi=1016,Zc=1017,$c=1018,vs=1020,Bh=35902,Th=35899,Rh=1021,Dh=1022,Ri=1023,wa=1026,Aa=1027,Ih=1028,jc=1029,Va=1030,ed=1031,td=1033,tr=33776,nr=33777,ir=33778,ar=33779,Kl=35840,ql=35841,Zl=35842,$l=35843,jl=36196,ec=37492,tc=37496,nc=37488,ic=37489,vr=37490,ac=37491,sc=37808,oc=37809,rc=37810,lc=37811,cc=37812,dc=37813,hc=37814,uc=37815,fc=37816,pc=37817,mc=37818,gc=37819,Ac=37820,vc=37821,xc=36492,wc=36494,bc=36495,Mc=36283,Ec=36284,xr=36285,_c=36286,$f=3200,Id=0,jf=1,pa="",ti="srgb",wr="srgb-linear",br="linear",Vt="srgb",Zr=7680,ep=519,tp=512,np=513,ip=514,Uh=515,ap=516,sp=517,Fh=518,kh=519,op=35044,Sc=35048,Ud="300 es",Ai=2e3,Mr=2001;function rp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function to(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lp(){const n=to("canvas");return n.style.display="block",n}const Fd={};function kd(...n){const e="THREE."+n.shift();console.log(e,...n)}function Lh(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ut(...n){n=Lh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ot(...n){n=Lh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function sr(...n){const e=n.join(" ");e in Fd||(Fd[e]=!0,ut(...n))}function cp(n,e,t){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const dp={[zl]:zl,[Vl]:Yl,[Hl]:Hl,[$s]:Wl,[Gl]:Gl,[Yl]:Vl,[Xl]:Xl,[Wl]:$s};class Ya{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let s=0,o=a.length;s<o;s++)a[s].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ld=1234567;const Ws=Math.PI/180,no=180/Math.PI;function bs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function Tt(n,e,t){return Math.max(e,Math.min(t,n))}function nd(n,e){return(n%e+e)%e}function hp(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function up(n,e,t){return n!==e?(t-n)/(e-n):0}function Ys(n,e,t){return(1-t)*n+t*e}function fp(n,e,t,i){return Ys(n,e,1-Math.exp(-t*i))}function pp(n,e=1){return e-Math.abs(nd(n,e*2)-e)}function mp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function gp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ap(n,e){return n+Math.floor(Math.random()*(e-n+1))}function vp(n,e){return n+Math.random()*(e-n)}function xp(n){return n*(.5-Math.random())}function wp(n){n!==void 0&&(Ld=n);let e=Ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bp(n){return n*Ws}function Mp(n){return n*no}function Ep(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function _p(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ph(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sp(n,e,t,i,a){const s=Math.cos,o=Math.sin,r=s(t/2),l=o(t/2),c=s((e+i)/2),d=o((e+i)/2),h=s((e-i)/2),u=o((e-i)/2),g=s((i-e)/2),v=o((i-e)/2);switch(a){case"XYX":n.set(r*d,l*h,l*u,r*c);break;case"YZY":n.set(l*u,r*d,l*h,r*c);break;case"ZXZ":n.set(l*h,l*u,r*d,r*c);break;case"XZX":n.set(r*d,l*v,l*g,r*c);break;case"YXY":n.set(l*g,r*d,l*v,r*c);break;case"ZYZ":n.set(l*v,l*g,r*d,r*c);break;default:ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function id(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nh(n,e){if(e.constructor===Float32Array)return n;const t=id(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Qh(n,e){if(e.constructor===Float32Array)return n;const t=id(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const ua={DEG2RAD:Ws,RAD2DEG:no,generateUUID:bs,clamp:Tt,euclideanModulo:nd,mapLinear:hp,inverseLerp:up,lerp:Ys,damp:fp,pingpong:pp,smoothstep:mp,smootherstep:gp,randInt:Ap,randFloat:vp,randFloatSpread:xp,seededRandom:wp,degToRad:bp,radToDeg:Mp,isPowerOfTwo:Ep,ceilPowerOfTwo:_p,floorPowerOfTwo:Ph,setQuaternionFromProperEuler:Sp,normalize:Qh,denormalize:Nh},fd=class fd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),a=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*a+e.x,this.y=s*a+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fd.prototype.isVector2=!0;let xt=fd;class Ms{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,s,o,r){let l=i[a+0],c=i[a+1],d=i[a+2],h=i[a+3],u=s[o+0],g=s[o+1],v=s[o+2],b=s[o+3];if(h!==b||l!==u||c!==g||d!==v){let m=l*u+c*g+d*v+h*b;m<0&&(u=-u,g=-g,v=-v,b=-b,m=-m);let f=1-r;if(m<.9995){const _=Math.acos(m),S=Math.sin(_);f=Math.sin(f*_)/S,r=Math.sin(r*_)/S,l=l*f+u*r,c=c*f+g*r,d=d*f+v*r,h=h*f+b*r}else{l=l*f+u*r,c=c*f+g*r,d=d*f+v*r,h=h*f+b*r;const _=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=_,c*=_,d*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,a,s,o){const r=i[a],l=i[a+1],c=i[a+2],d=i[a+3],h=s[o],u=s[o+1],g=s[o+2],v=s[o+3];return e[t]=r*v+d*h+l*g-c*u,e[t+1]=l*v+d*u+c*h-r*g,e[t+2]=c*v+d*g+r*u-l*h,e[t+3]=d*v-r*h-l*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,a=e._y,s=e._z,o=e._order,r=Math.cos,l=Math.sin,c=r(i/2),d=r(a/2),h=r(s/2),u=l(i/2),g=l(a/2),v=l(s/2);switch(o){case"XYZ":this._x=u*d*h+c*g*v,this._y=c*g*h-u*d*v,this._z=c*d*v+u*g*h,this._w=c*d*h-u*g*v;break;case"YXZ":this._x=u*d*h+c*g*v,this._y=c*g*h-u*d*v,this._z=c*d*v-u*g*h,this._w=c*d*h+u*g*v;break;case"ZXY":this._x=u*d*h-c*g*v,this._y=c*g*h+u*d*v,this._z=c*d*v+u*g*h,this._w=c*d*h-u*g*v;break;case"ZYX":this._x=u*d*h-c*g*v,this._y=c*g*h+u*d*v,this._z=c*d*v-u*g*h,this._w=c*d*h+u*g*v;break;case"YZX":this._x=u*d*h+c*g*v,this._y=c*g*h+u*d*v,this._z=c*d*v-u*g*h,this._w=c*d*h-u*g*v;break;case"XZY":this._x=u*d*h-c*g*v,this._y=c*g*h-u*d*v,this._z=c*d*v+u*g*h,this._w=c*d*h+u*g*v;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],a=t[4],s=t[8],o=t[1],r=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=i+r+h;if(u>0){const g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(d-l)*g,this._y=(s-c)*g,this._z=(o-a)*g}else if(i>r&&i>h){const g=2*Math.sqrt(1+i-r-h);this._w=(d-l)/g,this._x=.25*g,this._y=(a+o)/g,this._z=(s+c)/g}else if(r>h){const g=2*Math.sqrt(1+r-i-h);this._w=(s-c)/g,this._x=(a+o)/g,this._y=.25*g,this._z=(l+d)/g}else{const g=2*Math.sqrt(1+h-i-r);this._w=(o-a)/g,this._x=(s+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,a=e._y,s=e._z,o=e._w,r=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+o*r+a*c-s*l,this._y=a*d+o*l+s*r-i*c,this._z=s*d+o*c+i*l-a*r,this._w=o*d-i*r-a*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,s=e._z,o=e._w,r=this.dot(e);r<0&&(i=-i,a=-a,s=-s,o=-o,r=-r);let l=1-t;if(r<.9995){const c=Math.acos(r),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const pd=class pd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*a,this.y=s[1]*t+s[4]*i+s[7]*a,this.z=s[2]*t+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*a+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*a+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*a+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,a=this.z,s=e.x,o=e.y,r=e.z,l=e.w,c=2*(o*a-r*i),d=2*(r*t-s*a),h=2*(s*i-o*t);return this.x=t+l*c+o*h-r*d,this.y=i+l*d+r*c-s*h,this.z=a+l*h+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a,this.y=s[1]*t+s[5]*i+s[9]*a,this.z=s[2]*t+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,a=e.y,s=e.z,o=t.x,r=t.y,l=t.z;return this.x=a*l-s*r,this.y=s*o-i*l,this.z=i*r-a*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $r.copy(this).projectOnVector(e),this.sub($r)}reflect(e){return this.sub($r.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pd.prototype.isVector3=!0;let Z=pd;const $r=new Z,Pd=new Ms,md=class md{constructor(e,t,i,a,s,o,r,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,o,r,l,c)}set(e,t,i,a,s,o,r,l,c){const d=this.elements;return d[0]=e,d[1]=a,d[2]=r,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],g=i[5],v=i[8],b=a[0],m=a[3],f=a[6],_=a[1],S=a[4],E=a[7],C=a[2],x=a[5],p=a[8];return s[0]=o*b+r*_+l*C,s[3]=o*m+r*S+l*x,s[6]=o*f+r*E+l*p,s[1]=c*b+d*_+h*C,s[4]=c*m+d*S+h*x,s[7]=c*f+d*E+h*p,s[2]=u*b+g*_+v*C,s[5]=u*m+g*S+v*x,s[8]=u*f+g*E+v*p,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*r*c-i*s*d+i*r*l+a*s*c-a*o*l}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],d=e[8],h=d*o-r*c,u=r*l-d*s,g=c*s-o*l,v=t*h+i*u+a*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/v;return e[0]=h*b,e[1]=(a*c-d*i)*b,e[2]=(r*i-a*o)*b,e[3]=u*b,e[4]=(d*t-a*l)*b,e[5]=(a*s-r*t)*b,e[6]=g*b,e[7]=(i*l-c*t)*b,e[8]=(o*t-i*s)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,s,o,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*r)+o+e,-a*c,a*l,-a*(-c*o+l*r)+r+t,0,0,1),this}scale(e,t){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jr.makeScale(e,t)),this}rotate(e){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jr.makeRotation(-e)),this}translate(e,t){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};md.prototype.isMatrix3=!0;let vt=md;const jr=new vt,Nd=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qd=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){const n={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(a,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Vt&&(a.r=ea(a.r),a.g=ea(a.g),a.b=ea(a.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vt&&(a.r=us(a.r),a.g=us(a.g),a.b=us(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===pa?br:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,o){return a.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wr]:{primaries:e,whitePoint:i,transfer:br,toXYZ:Nd,fromXYZ:Qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:i,transfer:Vt,toXYZ:Nd,fromXYZ:Qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),n}const It=yp();function ea(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Za;class Cp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Za===void 0&&(Za=to("canvas")),Za.width=e.width,Za.height=e.height;const a=Za.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Za}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=to("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let o=0;o<s.length;o++)s[o]=ea(s[o]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ea(t[i]/255)*255):t[i]=ea(t[i]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bp=0;class ad{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let o=0,r=a.length;o<r;o++)a[o].isDataTexture?s.push(el(a[o].image)):s.push(el(a[o]))}else s=el(a);i.url=s}return t||(e.images[this.uuid]=i),i}}function el(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}let Tp=0;const tl=new Z;class gn extends Ya{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,i=$i,a=$i,s=Un,o=ga,r=Ri,l=si,c=gn.DEFAULT_ANISOTROPY,d=pa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=bs(),this.name="",this.source=new ad(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ar:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case Jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ar:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case Jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Sh;gn.DEFAULT_ANISOTROPY=1;const gd=class gd{constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*a+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*a+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*a+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*a+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,s;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],g=l[5],v=l[9],b=l[2],m=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-b)<.01&&Math.abs(v-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+b)<.1&&Math.abs(v+m)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,E=(g+1)/2,C=(f+1)/2,x=(d+u)/4,p=(h+b)/4,w=(v+m)/4;return S>E&&S>C?S<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(S),a=x/i,s=p/i):E>C?E<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(E),i=x/a,s=w/a):C<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(C),i=p/s,a=w/s),this.set(i,a,s,t),this}let _=Math.sqrt((m-v)*(m-v)+(h-b)*(h-b)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(m-v)/_,this.y=(h-b)/_,this.z=(u-d)/_,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gd.prototype.isVector4=!0;let tn=gd;class Rp extends Ya{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=new gn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new ad(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends Rp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Oh extends gn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=mn,this.minFilter=mn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dp extends gn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=mn,this.minFilter=mn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Nr=class Nr{constructor(e,t,i,a,s,o,r,l,c,d,h,u,g,v,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,o,r,l,c,d,h,u,g,v,b,m)}set(e,t,i,a,s,o,r,l,c,d,h,u,g,v,b,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=a,f[1]=s,f[5]=o,f[9]=r,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=g,f[7]=v,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,a=1/$a.setFromMatrixColumn(e,0).length(),s=1/$a.setFromMatrixColumn(e,1).length(),o=1/$a.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,a=e.y,s=e.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(a),c=Math.sin(a),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=o*d,g=o*h,v=r*d,b=r*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=g+v*c,t[5]=u-b*c,t[9]=-r*l,t[2]=b-u*c,t[6]=v+g*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*d,g=l*h,v=c*d,b=c*h;t[0]=u+b*r,t[4]=v*r-g,t[8]=o*c,t[1]=o*h,t[5]=o*d,t[9]=-r,t[2]=g*r-v,t[6]=b+u*r,t[10]=o*l}else if(e.order==="ZXY"){const u=l*d,g=l*h,v=c*d,b=c*h;t[0]=u-b*r,t[4]=-o*h,t[8]=v+g*r,t[1]=g+v*r,t[5]=o*d,t[9]=b-u*r,t[2]=-o*c,t[6]=r,t[10]=o*l}else if(e.order==="ZYX"){const u=o*d,g=o*h,v=r*d,b=r*h;t[0]=l*d,t[4]=v*c-g,t[8]=u*c+b,t[1]=l*h,t[5]=b*c+u,t[9]=g*c-v,t[2]=-c,t[6]=r*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,g=o*c,v=r*l,b=r*c;t[0]=l*d,t[4]=b-u*h,t[8]=v*h+g,t[1]=h,t[5]=o*d,t[9]=-r*d,t[2]=-c*d,t[6]=g*h+v,t[10]=u-b*h}else if(e.order==="XZY"){const u=o*l,g=o*c,v=r*l,b=r*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+b,t[5]=o*d,t[9]=g*h-v,t[2]=v*h-g,t[6]=r*d,t[10]=b*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ip,e,Up)}lookAt(e,t,i){const a=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),sa.crossVectors(i,On),sa.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),sa.crossVectors(i,On)),sa.normalize(),Ao.crossVectors(On,sa),a[0]=sa.x,a[4]=Ao.x,a[8]=On.x,a[1]=sa.y,a[5]=Ao.y,a[9]=On.y,a[2]=sa.z,a[6]=Ao.z,a[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],g=i[13],v=i[2],b=i[6],m=i[10],f=i[14],_=i[3],S=i[7],E=i[11],C=i[15],x=a[0],p=a[4],w=a[8],N=a[12],F=a[1],y=a[5],L=a[9],Q=a[13],D=a[2],V=a[6],ne=a[10],R=a[14],q=a[3],B=a[7],U=a[11],H=a[15];return s[0]=o*x+r*F+l*D+c*q,s[4]=o*p+r*y+l*V+c*B,s[8]=o*w+r*L+l*ne+c*U,s[12]=o*N+r*Q+l*R+c*H,s[1]=d*x+h*F+u*D+g*q,s[5]=d*p+h*y+u*V+g*B,s[9]=d*w+h*L+u*ne+g*U,s[13]=d*N+h*Q+u*R+g*H,s[2]=v*x+b*F+m*D+f*q,s[6]=v*p+b*y+m*V+f*B,s[10]=v*w+b*L+m*ne+f*U,s[14]=v*N+b*Q+m*R+f*H,s[3]=_*x+S*F+E*D+C*q,s[7]=_*p+S*y+E*V+C*B,s[11]=_*w+S*L+E*ne+C*U,s[15]=_*N+S*Q+E*R+C*H,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],a=e[8],s=e[12],o=e[1],r=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],g=e[14],v=e[3],b=e[7],m=e[11],f=e[15],_=l*g-c*u,S=r*g-c*h,E=r*u-l*h,C=o*g-c*d,x=o*u-l*d,p=o*h-r*d;return t*(b*_-m*S+f*E)-i*(v*_-m*C+f*x)+a*(v*S-b*C+f*p)-s*(v*E-b*x+m*p)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],a=e[8],s=e[1],o=e[5],r=e[9],l=e[2],c=e[6],d=e[10];return t*(o*d-r*c)-i*(s*d-r*l)+a*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],g=e[11],v=e[12],b=e[13],m=e[14],f=e[15],_=t*r-i*o,S=t*l-a*o,E=t*c-s*o,C=i*l-a*r,x=i*c-s*r,p=a*c-s*l,w=d*b-h*v,N=d*m-u*v,F=d*f-g*v,y=h*m-u*b,L=h*f-g*b,Q=u*f-g*m,D=_*Q-S*L+E*y+C*F-x*N+p*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/D;return e[0]=(r*Q-l*L+c*y)*V,e[1]=(a*L-i*Q-s*y)*V,e[2]=(b*p-m*x+f*C)*V,e[3]=(u*x-h*p-g*C)*V,e[4]=(l*F-o*Q-c*N)*V,e[5]=(t*Q-a*F+s*N)*V,e[6]=(m*E-v*p-f*S)*V,e[7]=(d*p-u*E+g*S)*V,e[8]=(o*L-r*F+c*w)*V,e[9]=(i*F-t*L-s*w)*V,e[10]=(v*x-b*E+f*_)*V,e[11]=(h*E-d*x-g*_)*V,e[12]=(r*N-o*y-l*w)*V,e[13]=(t*y-i*N+a*w)*V,e[14]=(b*S-v*C-m*_)*V,e[15]=(d*C-h*S+u*_)*V,this}scale(e){const t=this.elements,i=e.x,a=e.y,s=e.z;return t[0]*=i,t[4]*=a,t[8]*=s,t[1]*=i,t[5]*=a,t[9]*=s,t[2]*=i,t[6]*=a,t[10]*=s,t[3]*=i,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),a=Math.sin(t),s=1-i,o=e.x,r=e.y,l=e.z,c=s*o,d=s*r;return this.set(c*o+i,c*r-a*l,c*l+a*r,0,c*r+a*l,d*r+i,d*l-a*o,0,c*l-a*r,d*l+a*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,s,o){return this.set(1,i,s,0,e,1,o,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){const a=this.elements,s=t._x,o=t._y,r=t._z,l=t._w,c=s+s,d=o+o,h=r+r,u=s*c,g=s*d,v=s*h,b=o*d,m=o*h,f=r*h,_=l*c,S=l*d,E=l*h,C=i.x,x=i.y,p=i.z;return a[0]=(1-(b+f))*C,a[1]=(g+E)*C,a[2]=(v-S)*C,a[3]=0,a[4]=(g-E)*x,a[5]=(1-(u+f))*x,a[6]=(m+_)*x,a[7]=0,a[8]=(v+S)*p,a[9]=(m-_)*p,a[10]=(1-(u+b))*p,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=$a.set(a[0],a[1],a[2]).length();const r=$a.set(a[4],a[5],a[6]).length(),l=$a.set(a[8],a[9],a[10]).length();s<0&&(o=-o),ci.copy(this);const c=1/o,d=1/r,h=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=d,ci.elements[5]*=d,ci.elements[6]*=d,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),i.x=o,i.y=r,i.z=l,this}makePerspective(e,t,i,a,s,o,r=Ai,l=!1){const c=this.elements,d=2*s/(t-e),h=2*s/(i-a),u=(t+e)/(t-e),g=(i+a)/(i-a);let v,b;if(l)v=s/(o-s),b=o*s/(o-s);else if(r===Ai)v=-(o+s)/(o-s),b=-2*o*s/(o-s);else if(r===Mr)v=-o/(o-s),b=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,s,o,r=Ai,l=!1){const c=this.elements,d=2/(t-e),h=2/(i-a),u=-(t+e)/(t-e),g=-(i+a)/(i-a);let v,b;if(l)v=1/(o-s),b=o/(o-s);else if(r===Ai)v=-2/(o-s),b=-(o+s)/(o-s);else if(r===Mr)v=-1/(o-s),b=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Nr.prototype.isMatrix4=!0;let Xt=Nr;const $a=new Z,ci=new Xt,Ip=new Z(0,0,0),Up=new Z(1,1,1),sa=new Z,Ao=new Z,On=new Z,Od=new Xt,zd=new Ms;class Ha{constructor(e=0,t=0,i=0,a=Ha.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const a=e.elements,s=a[0],o=a[4],r=a[8],l=a[1],c=a[5],d=a[9],h=a[2],u=a[6],g=a[10];switch(t){case"XYZ":this._y=Math.asin(Tt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(r,g));break;case"XZY":this._z=Math.asin(-Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-d,g),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Od,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ha.DEFAULT_ORDER="XYZ";class zh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Fp=0;const Gd=new Z,ja=new Ms,Vi=new Xt,vo=new Z,ys=new Z,kp=new Z,Lp=new Ms,Vd=new Z(1,0,0),Hd=new Z(0,1,0),Wd=new Z(0,0,1),Yd={type:"added"},Pp={type:"removed"},es={type:"childadded",child:null},nl={type:"childremoved",child:null};class Nn extends Ya{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nn.DEFAULT_UP.clone();const e=new Z,t=new Ha,i=new Ms,a=new Z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Xt},normalMatrix:{value:new vt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=Nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ja.setFromAxisAngle(e,t),this.quaternion.multiply(ja),this}rotateOnWorldAxis(e,t){return ja.setFromAxisAngle(e,t),this.quaternion.premultiply(ja),this}rotateX(e){return this.rotateOnAxis(Vd,e)}rotateY(e){return this.rotateOnAxis(Hd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return Gd.copy(e).applyQuaternion(this.quaternion),this.position.add(Gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vd,e)}translateY(e){return this.translateOnAxis(Hd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vo.copy(e):vo.set(e,t,i);const a=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(ys,vo,this.up):Vi.lookAt(vo,ys,this.up),this.quaternion.setFromRotationMatrix(Vi),a&&(Vi.extractRotation(a.matrixWorld),ja.setFromRotationMatrix(Vi),this.quaternion.premultiply(ja.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yd),es.child=e,this.dispatchEvent(es),es.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pp),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yd),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Lp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*a,s[13]+=i-s[1]*t-s[5]*i-s[9]*a,s[14]+=a-s[2]*t-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(r=>({...r})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(e.materials,this.material[l]));a.material=r}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let r=0;r<this.children.length;r++)a.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];a.animations.push(s(e.animations,l))}}if(t){const r=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),h=o(e.shapes),u=o(e.skeletons),g=o(e.animations),v=o(e.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),g.length>0&&(i.animations=g),v.length>0&&(i.nodes=v)}return i.object=a,i;function o(r){const l=[];for(const c in r){const d=r[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Nn.DEFAULT_UP=new Z(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class xo extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Np={type:"move"};class il{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,s=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,i),f=this._getHandJoint(c,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),g=.02,v=.005;c.inputState.pinching&&u>g+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));r!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(r.matrix.fromArray(a.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,a.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(a.linearVelocity)):r.hasLinearVelocity=!1,a.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(a.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return r!==null&&(r.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new xo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oa={h:0,s:0,l:0},wo={h:0,s:0,l:0};function al(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class zt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=It.workingColorSpace){return this.r=e,this.g=t,this.b=i,It.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=It.workingColorSpace){if(e=nd(e,1),t=Tt(t,0,1),i=Tt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=al(o,s,e+1/3),this.g=al(o,s,e),this.b=al(o,s,e-1/3)}return It.colorSpaceToWorking(this,a),this}setStyle(e,t=ti){function i(s){s!==void 0&&parseFloat(s)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=a[1],r=a[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){const i=Gh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}copyLinearToSRGB(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return It.workingToColorSpace(wn.copy(this),e),Math.round(Tt(wn.r*255,0,255))*65536+Math.round(Tt(wn.g*255,0,255))*256+Math.round(Tt(wn.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(wn.copy(this),t);const i=wn.r,a=wn.g,s=wn.b,o=Math.max(i,a,s),r=Math.min(i,a,s);let l,c;const d=(r+o)/2;if(r===o)l=0,c=0;else{const h=o-r;switch(c=d<=.5?h/(o+r):h/(2-o-r),o){case i:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-i)/h+2;break;case s:l=(i-a)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=ti){It.workingToColorSpace(wn.copy(this),e);const t=wn.r,i=wn.g,a=wn.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(oa),this.setHSL(oa.h+e,oa.s+t,oa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oa),e.getHSL(wo);const i=Ys(oa.h,wo.h,t),a=Ys(oa.s,wo.s,t),s=Ys(oa.l,wo.l,t);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*a,this.g=s[1]*t+s[4]*i+s[7]*a,this.b=s[2]*t+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new zt;zt.NAMES=Gh;class Qp extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ha,this.environmentIntensity=1,this.environmentRotation=new Ha,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const di=new Z,Hi=new Z,sl=new Z,Wi=new Z,ts=new Z,ns=new Z,Xd=new Z,ol=new Z,rl=new Z,ll=new Z,cl=new tn,dl=new tn,hl=new tn;class gi{constructor(e=new Z,t=new Z,i=new Z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),di.subVectors(e,t),a.cross(di);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,i,a,s){di.subVectors(a,t),Hi.subVectors(i,t),sl.subVectors(e,t);const o=di.dot(di),r=di.dot(Hi),l=di.dot(sl),c=Hi.dot(Hi),d=Hi.dot(sl),h=o*c-r*r;if(h===0)return s.set(0,0,0),null;const u=1/h,g=(c*l-r*d)*u,v=(o*d-r*l)*u;return s.set(1-g-v,v,g)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,i,a,s,o,r,l){return this.getBarycoord(e,t,i,a,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(r,Wi.z),l)}static getInterpolatedAttribute(e,t,i,a,s,o){return cl.setScalar(0),dl.setScalar(0),hl.setScalar(0),cl.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,i),hl.fromBufferAttribute(e,a),o.setScalar(0),o.addScaledVector(cl,s.x),o.addScaledVector(dl,s.y),o.addScaledVector(hl,s.z),o}static isFrontFacing(e,t,i,a){return di.subVectors(i,t),Hi.subVectors(e,t),di.cross(Hi).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),di.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,s){return gi.getInterpolation(e,this.a,this.b,this.c,t,i,a,s)}containsPoint(e){return gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,a=this.b,s=this.c;let o,r;ts.subVectors(a,i),ns.subVectors(s,i),ol.subVectors(e,i);const l=ts.dot(ol),c=ns.dot(ol);if(l<=0&&c<=0)return t.copy(i);rl.subVectors(e,a);const d=ts.dot(rl),h=ns.dot(rl);if(d>=0&&h<=d)return t.copy(a);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),t.copy(i).addScaledVector(ts,o);ll.subVectors(e,s);const g=ts.dot(ll),v=ns.dot(ll);if(v>=0&&g<=v)return t.copy(s);const b=g*c-l*v;if(b<=0&&c>=0&&v<=0)return r=c/(c-v),t.copy(i).addScaledVector(ns,r);const m=d*v-g*h;if(m<=0&&h-d>=0&&g-v>=0)return Xd.subVectors(s,a),r=(h-d)/(h-d+(g-v)),t.copy(a).addScaledVector(Xd,r);const f=1/(m+b+u);return o=b*f,r=u*f,t.copy(i).addScaledVector(ts,o).addScaledVector(ns,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Es{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,r=s.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(s,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bo.copy(i.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}const a=e.children;for(let s=0,o=a.length;s<o;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),Mo.subVectors(this.max,Cs),is.subVectors(e.a,Cs),as.subVectors(e.b,Cs),ss.subVectors(e.c,Cs),ra.subVectors(as,is),la.subVectors(ss,as),Ca.subVectors(is,ss);let t=[0,-ra.z,ra.y,0,-la.z,la.y,0,-Ca.z,Ca.y,ra.z,0,-ra.x,la.z,0,-la.x,Ca.z,0,-Ca.x,-ra.y,ra.x,0,-la.y,la.x,0,-Ca.y,Ca.x,0];return!ul(t,is,as,ss,Mo)||(t=[1,0,0,0,1,0,0,0,1],!ul(t,is,as,ss,Mo))?!1:(Eo.crossVectors(ra,la),t=[Eo.x,Eo.y,Eo.z],ul(t,is,as,ss,Mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],hi=new Z,bo=new Es,is=new Z,as=new Z,ss=new Z,ra=new Z,la=new Z,Ca=new Z,Cs=new Z,Mo=new Z,Eo=new Z,Ba=new Z;function ul(n,e,t,i,a){for(let s=0,o=n.length-3;s<=o;s+=3){Ba.fromArray(n,s);const r=a.x*Math.abs(Ba.x)+a.y*Math.abs(Ba.y)+a.z*Math.abs(Ba.z),l=e.dot(Ba),c=t.dot(Ba),d=i.dot(Ba);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>r)return!1}return!0}const an=new Z,_o=new xt;let Op=0;class Qn extends Ya{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=op,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=e!==void 0?id(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qh(e,this.array)}}class Vh extends Qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Hh extends Qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class wi extends Qn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const zp=new Es,Bs=new Z,fl=new Z;class Qr{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):zp.setFromPoints(e).getCenter(i);let a=0;for(let s=0,o=e.length;s<o;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);const t=Bs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Bs,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(fl)),this.expandByPoint(Bs.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gp=0;const Kn=new Xt,pl=new Nn,os=new Z,zn=new Es,Ts=new Es,ln=new Z;class oi extends Ya{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rp(e)?Hh:Vh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new vt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let a=0,s=e.length;a<s;a++){const o=e[a];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wi(i,3))}else{const i=Math.min(e.length,t.count);for(let a=0;a<i;a++){const s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){const s=t[i];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const r=t[s];Ts.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(zn.min,Ts.min),zn.expandByPoint(ln),ln.addVectors(zn.max,Ts.max),zn.expandByPoint(ln)):(zn.expandByPoint(Ts.min),zn.expandByPoint(Ts.max))}zn.getCenter(i);let a=0;for(let s=0,o=e.count;s<o;s++)ln.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(ln));if(t)for(let s=0,o=t.length;s<o;s++){const r=t[s],l=this.morphTargetsRelative;for(let c=0,d=r.count;c<d;c++)ln.fromBufferAttribute(r,c),l&&(os.fromBufferAttribute(e,c),ln.add(os)),a=Math.max(a,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,a=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const r=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)r[N]=new Z,l[N]=new Z;const d=new Z,h=new Z,u=new Z,g=new xt,v=new xt,b=new xt,m=new Z,f=new Z;function _(N,F,y){c[N]=c[F]=c[y]=1,d.fromBufferAttribute(i,N),h.fromBufferAttribute(i,F),u.fromBufferAttribute(i,y),g.fromBufferAttribute(s,N),v.fromBufferAttribute(s,F),b.fromBufferAttribute(s,y),h.sub(d),u.sub(d),v.sub(g),b.sub(g);const L=1/(v.x*b.y-b.x*v.y);isFinite(L)&&(m.copy(h).multiplyScalar(b.y).addScaledVector(u,-v.y).multiplyScalar(L),f.copy(u).multiplyScalar(v.x).addScaledVector(h,-b.x).multiplyScalar(L),r[N].add(m),r[F].add(m),r[y].add(m),l[N].add(f),l[F].add(f),l[y].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,F=S.length;N<F;++N){const y=S[N],L=y.start,Q=y.count;for(let D=L,V=L+Q;D<V;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const E=new Z,C=new Z,x=new Z,p=new Z;function w(N){x.fromBufferAttribute(a,N),p.copy(x);const F=r[N];E.copy(F),E.sub(x.multiplyScalar(x.dot(F))).normalize(),C.crossVectors(p,F);const L=C.dot(l[N])<0?-1:1;o.setXYZW(N,E.x,E.y,E.z,L)}for(let N=0,F=i.count;N<F;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,g=i.count;u<g;u++)i.setXYZ(u,0,0,0);const a=new Z,s=new Z,o=new Z,r=new Z,l=new Z,c=new Z,d=new Z,h=new Z;if(e)for(let u=0,g=e.count;u<g;u+=3){const v=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),d.subVectors(o,s),h.subVectors(a,s),d.cross(h),r.fromBufferAttribute(i,v),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),r.add(d),l.add(d),c.add(d),i.setXYZ(v,r.x,r.y,r.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)a.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,s),h.subVectors(a,s),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(r,l){const c=r.array,d=r.itemSize,h=r.normalized,u=new c.constructor(l.length*d);let g=0,v=0;for(let b=0,m=l.length;b<m;b++){r.isInterleavedBufferAttribute?g=l[b]*r.data.stride+r.offset:g=l[b]*d;for(let f=0;f<d;f++)u[v++]=c[g++]}return new Qn(u,d,h)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new oi,i=this.index.array,a=this.attributes;for(const r in a){const l=a[r],c=e(l,i);t.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let d=0,h=c.length;d<h;d++){const u=c[d],g=e(u,i);l.push(g)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const g=c[h];d.push(g.toJSON(e.data))}d.length>0&&(a[l]=d,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere=r.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const c in a){const d=a[c];this.setAttribute(c,d.clone(t))}const s=e.morphAttributes;for(const c in s){const d=[],h=s[c];for(let u=0,g=h.length;u<g;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ml=new Z,Vp=new Z,Hp=new vt;class fa{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const a=ml.subVectors(i,t).cross(Vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const a=e.delta(ml),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(a,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Hp.getNormalMatrix(e),a=this.coplanarPoint(ml).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Wp=0;class lo extends Ya{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=Hs,this.side=Ga,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=Kc,this.blendEquation=Ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const o=[];for(const r in s){const l=s[r];delete l.metadata,o.push(l)}return o}if(t){const s=a(e.textures),o=a(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fa().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const a=t.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Xi=new Z,gl=new Z,So=new Z,yo=new Z;class Wh{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){gl.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),yo.copy(this.origin).sub(gl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(So),r=yo.dot(this.direction),l=-yo.dot(So),c=yo.lengthSq(),d=Math.abs(1-o*o);let h,u,g,v;if(d>0)if(h=o*l-r,u=o*r-l,v=s*d,h>=0)if(u>=-v)if(u<=v){const b=1/d;h*=b,u*=b,g=h*(h+o*u+2*r)+u*(o*h+u+2*l)+c}else u=s,h=Math.max(0,-(o*u+r)),g=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(o*u+r)),g=-h*h+u*(u+2*l)+c;else u<=-v?(h=Math.max(0,-(-o*s+r)),u=h>0?-s:Math.min(Math.max(-s,-l),s),g=-h*h+u*(u+2*l)+c):u<=v?(h=0,u=Math.min(Math.max(-s,-l),s),g=u*(u+2*l)+c):(h=Math.max(0,-(o*s+r)),u=h>0?s:Math.min(Math.max(-s,-l),s),g=-h*h+u*(u+2*l)+c);else u=o>0?-s:s,h=Math.max(0,-(o*u+r)),g=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(gl).addScaledVector(So,u),g}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);const i=Xi.dot(this.direction),a=Xi.dot(Xi)-i*i,s=e.radius*e.radius;if(a>s)return null;const o=Math.sqrt(s-a),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,s,o,r,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),d>=0?(s=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(s=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||s>a||((s>i||isNaN(i))&&(i=s),(o<a||isNaN(a))&&(a=o),h>=0?(r=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(r=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||r>a)||((r>i||i!==i)&&(i=r),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,a,s){const o=this.origin,r=this.direction,l=r.x,c=r.y,d=r.z,h=e.x-o.x,u=e.y-o.y,g=e.z-o.z,v=t.x-o.x,b=t.y-o.y,m=t.z-o.z,f=i.x-o.x,_=i.y-o.y,S=i.z-o.z,E=Math.abs(l),C=Math.abs(c),x=Math.abs(d);let p,w,N,F,y,L,Q,D,V,ne,R,q;if(E>=C&&E>=x?(N=l,L=h,V=v,q=f,l>=0?(p=c,w=d,F=u,y=g,Q=b,D=m,ne=_,R=S):(p=d,w=c,F=g,y=u,Q=m,D=b,ne=S,R=_)):C>=x?(N=c,L=u,V=b,q=_,c>=0?(p=d,w=l,F=g,y=h,Q=m,D=v,ne=S,R=f):(p=l,w=d,F=h,y=g,Q=v,D=m,ne=f,R=S)):(N=d,L=g,V=m,q=S,d>=0?(p=l,w=c,F=h,y=u,Q=v,D=b,ne=f,R=_):(p=c,w=l,F=u,y=h,Q=b,D=v,ne=_,R=f)),N===0)return null;const B=p/N,U=w/N,H=1/N,J=F-B*L,Y=y-U*L,X=Q-B*V,re=D-U*V,we=ne-B*q,Me=R-U*q,se=we*re-Me*X,le=J*Me-Y*we,Ve=X*Y-re*J;if(a){if(se<0||le<0||Ve<0)return null}else if((se<0||le<0||Ve<0)&&(se>0||le>0||Ve>0))return null;const ge=se+le+Ve;if(ge===0)return null;const Ie=H*(se*L+le*V+Ve*q);return(ge>0?Ie<0:Ie>0)?null:this.at(Ie/ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yh extends lo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ha,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jd=new Xt,Ta=new Wh,Co=new Qr,Kd=new Z,Bo=new Z,To=new Z,Ro=new Z,Al=new Z,Do=new Z,qd=new Z,Io=new Z;class En extends Nn{constructor(e=new oi,t=new Yh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=a.length;s<o;s++){const r=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(e,t){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(a,e);const r=this.morphTargetInfluences;if(s&&r){Do.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=r[l],h=s[l];d!==0&&(Al.fromBufferAttribute(h,e),o?Do.addScaledVector(Al,d):Do.addScaledVector(Al.sub(t),d))}t.add(Do)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(s),Ta.copy(e.ray).recast(e.near),!(Co.containsPoint(Ta.origin)===!1&&(Ta.intersectSphere(Co,Kd)===null||Ta.origin.distanceToSquared(Kd)>(e.far-e.near)**2))&&(Jd.copy(s).invert(),Ta.copy(e.ray).applyMatrix4(Jd),!(i.boundingBox!==null&&Ta.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ta)))}_computeIntersections(e,t,i){let a;const s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,g=s.drawRange;if(r!==null)if(Array.isArray(o))for(let v=0,b=u.length;v<b;v++){const m=u[v],f=o[m.materialIndex],_=Math.max(m.start,g.start),S=Math.min(r.count,Math.min(m.start+m.count,g.start+g.count));for(let E=_,C=S;E<C;E+=3){const x=r.getX(E),p=r.getX(E+1),w=r.getX(E+2);a=Uo(this,f,e,i,c,d,h,x,p,w),a&&(a.faceIndex=Math.floor(E/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const v=Math.max(0,g.start),b=Math.min(r.count,g.start+g.count);for(let m=v,f=b;m<f;m+=3){const _=r.getX(m),S=r.getX(m+1),E=r.getX(m+2);a=Uo(this,o,e,i,c,d,h,_,S,E),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,b=u.length;v<b;v++){const m=u[v],f=o[m.materialIndex],_=Math.max(m.start,g.start),S=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let E=_,C=S;E<C;E+=3){const x=E,p=E+1,w=E+2;a=Uo(this,f,e,i,c,d,h,x,p,w),a&&(a.faceIndex=Math.floor(E/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const v=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let m=v,f=b;m<f;m+=3){const _=m,S=m+1,E=m+2;a=Uo(this,o,e,i,c,d,h,_,S,E),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}}function Yp(n,e,t,i,a,s,o,r){let l;if(e.side===Pn?l=i.intersectTriangle(o,s,a,!0,r):l=i.intersectTriangle(a,s,o,e.side===Ga,r),l===null)return null;Io.copy(r),Io.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Io);return c<t.near||c>t.far?null:{distance:c,point:Io.clone(),object:n}}function Uo(n,e,t,i,a,s,o,r,l,c){n.getVertexPosition(r,Bo),n.getVertexPosition(l,To),n.getVertexPosition(c,Ro);const d=Yp(n,e,t,i,Bo,To,Ro,qd);if(d){const h=new Z;gi.getBarycoord(qd,Bo,To,Ro,h),a&&(d.uv=gi.getInterpolatedAttribute(a,r,l,c,h,new xt)),s&&(d.uv1=gi.getInterpolatedAttribute(s,r,l,c,h,new xt)),o&&(d.normal=gi.getInterpolatedAttribute(o,r,l,c,h,new Z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new Z,materialIndex:0};gi.getNormal(Bo,To,Ro,u.normal),d.face=u,d.barycoord=h}return d}class Xh extends gn{constructor(e=null,t=1,i=1,a,s,o,r,l,c=mn,d=mn,h,u){super(null,o,r,l,c,d,a,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class za extends Qn{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ra=new Qr,Xp=new xt(.5,.5),Fo=new Z;class io{constructor(e=new fa,t=new fa,i=new fa,a=new fa,s=new fa,o=new fa){this.planes=[e,t,i,a,s,o]}set(e,t,i,a,s,o){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(a),r[4].copy(s),r[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai,i=!1){const a=this.planes,s=e.elements,o=s[0],r=s[1],l=s[2],c=s[3],d=s[4],h=s[5],u=s[6],g=s[7],v=s[8],b=s[9],m=s[10],f=s[11],_=s[12],S=s[13],E=s[14],C=s[15];if(a[0].setComponents(c-o,g-d,f-v,C-_).normalize(),a[1].setComponents(c+o,g+d,f+v,C+_).normalize(),a[2].setComponents(c+r,g+h,f+b,C+S).normalize(),a[3].setComponents(c-r,g-h,f-b,C-S).normalize(),i)a[4].setComponents(l,u,m,E).normalize(),a[5].setComponents(c-l,g-u,f-m,C-E).normalize();else if(a[4].setComponents(c-l,g-u,f-m,C-E).normalize(),t===Ai)a[5].setComponents(c+l,g+u,f+m,C+E).normalize();else if(t===Mr)a[5].setComponents(l,u,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ra.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ra.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ra)}intersectsSprite(e){Ra.center.set(0,0,0);const t=Xp.distanceTo(e.center);return Ra.radius=.7071067811865476+t,Ra.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ra)}intersectsSphere(e){const t=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const a=t[i];if(Fo.x=a.normal.x>0?e.max.x:e.min.x,Fo.y=a.normal.y>0?e.max.y:e.min.y,Fo.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Zd=new Xt;class sd{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){const s=t[a];Zd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new io),i[a].setFromProjectionMatrix(Zd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new io),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new sd().copy(this)}}class Jp extends lo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Er=new Z,_r=new Z,$d=new Xt,Rs=new Wh,ko=new Qr,vl=new Z,jd=new Z;class Kp extends Nn{constructor(e=new oi,t=new Jp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let a=1,s=t.count;a<s;a++)Er.fromBufferAttribute(t,a-1),_r.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=Er.distanceTo(_r);e.setAttribute("lineDistance",new wi(i,1))}else ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(a),ko.radius+=s,e.ray.intersectsSphere(ko)===!1)return;$d.copy(a).invert(),Rs.copy(e.ray).applyMatrix4($d);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const g=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let b=g,m=v-1;b<m;b+=c){const f=d.getX(b),_=d.getX(b+1),S=Lo(this,e,Rs,l,f,_,b);S&&t.push(S)}if(this.isLineLoop){const b=d.getX(v-1),m=d.getX(g),f=Lo(this,e,Rs,l,b,m,v-1);f&&t.push(f)}}else{const g=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let b=g,m=v-1;b<m;b+=c){const f=Lo(this,e,Rs,l,b,b+1,b);f&&t.push(f)}if(this.isLineLoop){const b=Lo(this,e,Rs,l,v-1,g,v-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=a.length;s<o;s++){const r=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Lo(n,e,t,i,a,s,o){const r=n.geometry.attributes.position;if(Er.fromBufferAttribute(r,a),_r.fromBufferAttribute(r,s),t.distanceSqToSegment(Er,_r,vl,jd)>i)return;vl.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(vl);if(!(c<e.near||c>e.far))return{distance:c,point:jd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const e0=new Z,t0=new Z;class qp extends Kp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let a=0,s=t.count;a<s;a+=2)e0.fromBufferAttribute(t,a),t0.fromBufferAttribute(t,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+e0.distanceTo(t0);e.setAttribute("lineDistance",new wi(i,1))}else ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jh extends gn{constructor(e=[],t=As,i,a,s,o,r,l,c,d){super(e,t,i,a,s,o,r,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xs extends gn{constructor(e,t,i=Qi,a,s,o,r=mn,l=mn,c,d=wa,h=1){if(d!==wa&&d!==Aa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,a,s,o,r,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ad(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Kh extends xs{constructor(e,t=Qi,i=As,a,s,o=mn,r=mn,l,c=wa){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,i,a,s,o,r,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class qh extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class co extends oi{constructor(e=1,t=1,i=1,a=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:s,depthSegments:o};const r=this;a=Math.floor(a),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],d=[],h=[];let u=0,g=0;v("z","y","x",-1,-1,i,t,e,o,s,0),v("z","y","x",1,-1,i,t,-e,o,s,1),v("x","z","y",1,1,e,i,t,a,o,2),v("x","z","y",1,-1,e,i,-t,a,o,3),v("x","y","z",1,-1,e,t,i,a,s,4),v("x","y","z",-1,-1,e,t,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new wi(c,3)),this.setAttribute("normal",new wi(d,3)),this.setAttribute("uv",new wi(h,2));function v(b,m,f,_,S,E,C,x,p,w,N){const F=E/p,y=C/w,L=E/2,Q=C/2,D=x/2,V=p+1,ne=w+1;let R=0,q=0;const B=new Z;for(let U=0;U<ne;U++){const H=U*y-Q;for(let J=0;J<V;J++){const Y=J*F-L;B[b]=Y*_,B[m]=H*S,B[f]=D,c.push(B.x,B.y,B.z),B[b]=0,B[m]=0,B[f]=x>0?1:-1,d.push(B.x,B.y,B.z),h.push(J/p),h.push(1-U/w),R+=1}}for(let U=0;U<w;U++)for(let H=0;H<p;H++){const J=u+H+V*U,Y=u+H+V*(U+1),X=u+(H+1)+V*(U+1),re=u+(H+1)+V*U;l.push(J,Y,re),l.push(Y,X,re),q+=6}r.addGroup(g,q,N),g+=q,u+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Or extends oi{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};const s=e/2,o=t/2,r=Math.floor(i),l=Math.floor(a),c=r+1,d=l+1,h=e/r,u=t/l,g=[],v=[],b=[],m=[];for(let f=0;f<d;f++){const _=f*u-o;for(let S=0;S<c;S++){const E=S*h-s;v.push(E,-_,0),b.push(0,0,1),m.push(S/r),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<r;_++){const S=_+c*f,E=_+c*(f+1),C=_+1+c*(f+1),x=_+1+c*f;g.push(S,E,x),g.push(E,C,x)}this.setIndex(g),this.setAttribute("position",new wi(v,3)),this.setAttribute("normal",new wi(b,3)),this.setAttribute("uv",new wi(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.width,e.height,e.widthSegments,e.heightSegments)}}function ws(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const a=n[t][i];if(n0(a))a.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(n0(a[0])){const s=[];for(let o=0,r=a.length;o<r;o++)s[o]=a[o].clone();e[t][i]=s}else e[t][i]=a.slice();else e[t][i]=a}}return e}function Tn(n){const e={};for(let t=0;t<n.length;t++){const i=ws(n[t]);for(const a in i)e[a]=i[a]}return e}function n0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}const $p={clone:ws,merge:Tn};var jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ba extends lo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=Zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const o=this.uniforms[a].value;o&&o.isTexture?t.uniforms[a]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[a]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[a]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[a]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[a]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[a]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[a]={type:"m4",value:o.toArray()}:t.uniforms[a]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(a.value);break;case"v2":this.uniforms[i].value=new xt().fromArray(a.value);break;case"v3":this.uniforms[i].value=new Z().fromArray(a.value);break;case"v4":this.uniforms[i].value=new tn().fromArray(a.value);break;case"m3":this.uniforms[i].value=new vt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new Xt().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class tm extends ba{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nm extends lo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class im extends lo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const xl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(i0(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!i0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function i0(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class am{constructor(e,t,i){const a=this;let s=!1,o=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){r++,s===!1&&a.onStart!==void 0&&a.onStart(d,o,r),s=!0},this.itemEnd=function(d){o++,a.onProgress!==void 0&&a.onProgress(d,o,r),o===r&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(d){a.onError!==void 0&&a.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const g=c[h],v=c[h+1];if(g.global&&(g.lastIndex=0),g.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const sm=new am;class od{constructor(e){this.manager=e!==void 0?e:sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(a,s){i.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}od.DEFAULT_MATERIAL_NAME="__DEFAULT";const rs=new WeakMap;class om extends od{constructor(e){super(e)}load(e,t,i,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=xl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=rs.get(o);h===void 0&&(h=[],rs.set(o,h)),h.push({onLoad:t,onError:a})}return o}const r=to("img");function l(){d(),t&&t(this);const h=rs.get(this)||[];for(let u=0;u<h.length;u++){const g=h[u];g.onLoad&&g.onLoad(this)}rs.delete(this),s.manager.itemEnd(e)}function c(h){d(),a&&a(h),xl.remove(`image:${e}`);const u=rs.get(this)||[];for(let g=0;g<u.length;g++){const v=u[g];v.onError&&v.onError(h)}rs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),xl.add(`image:${e}`,r),s.manager.itemStart(e),r.fetchPriority=this.priority,r.src=e,r}}class rm extends od{constructor(e){super(e)}load(e,t,i,a){const s=new gn,o=new om(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(r){s.image=r,s.needsUpdate=!0,t!==void 0&&t(s)},i,a),s}}const Po=new Z,No=new Ms,Mi=new Z;class $h extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Po,No,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,No,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Po,No,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,No,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ca=new Z,a0=new xt,s0=new xt;class mi extends $h{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ca.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ca.x,ca.y).multiplyScalar(-e/ca.z),ca.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ca.x,ca.y).multiplyScalar(-e/ca.z)}getViewSize(e,t){return this.getViewBounds(e,a0,s0),t.subVectors(s0,a0)}setViewOffset(e,t,i,a,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ws*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,s=-.5*a;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*a/l,t-=o.offsetY*i/c,a*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(s+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class lm extends $h{constructor(e=-1,t=1,i=1,a=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-e,o=i+e,r=a+t,l=a-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=d*this.view.offsetY,l=r-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class cm extends oi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const ls=-90,cs=1;class yc extends Nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new mi(ls,cs,e,t);a.layers=this.layers,this.add(a);const s=new mi(ls,cs,e,t);s.layers=this.layers,this.add(s);const o=new mi(ls,cs,e,t);o.layers=this.layers,this.add(o);const r=new mi(ls,cs,e,t);r.layers=this.layers,this.add(r);const l=new mi(ls,cs,e,t);l.layers=this.layers,this.add(l);const c=new mi(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,a,s,o,r,l]=t;for(const c of t)this.remove(c);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,r,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,3,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,g),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class dm extends mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function o0(n,e,t,i){const a=hm(i);switch(t){case Rh:return n*e;case Ih:return n*e/a.components*a.byteLength;case jc:return n*e/a.components*a.byteLength;case Va:return n*e*2/a.components*a.byteLength;case ed:return n*e*2/a.components*a.byteLength;case Dh:return n*e*3/a.components*a.byteLength;case Ri:return n*e*4/a.components*a.byteLength;case td:return n*e*4/a.components*a.byteLength;case tr:case nr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ir:case ar:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ql:case $l:return Math.max(n,16)*Math.max(e,8)/4;case Kl:case Zl:return Math.max(n,8)*Math.max(e,8)/2;case jl:case ec:case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tc:case vr:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xc:case wc:case bc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Mc:case Ec:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xr:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hm(n){switch(n){case si:case yh:return{byteLength:1,components:1};case eo:case Ch:case Oi:return{byteLength:2,components:1};case Zc:case $c:return{byteLength:2,components:4};case Qi:case qc:case Ti:return{byteLength:4,components:1};case Bh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jc}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jh(){let n=null,e=!1,t=null,i=null;function a(s,o){i=n.requestAnimationFrame(a),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function um(n){const e=new WeakMap;function t(r,l){const c=r.array,d=r.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),r.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:h}}function i(r,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,r),h.length===0)n.bufferSubData(c,0,d);else{h.sort((g,v)=>g.start-v.start);let u=0;for(let g=1;g<h.length;g++){const v=h[u],b=h[g];b.start<=v.start+v.count+1?v.count=Math.max(v.count,b.start+b.count-v.start):(++u,h[u]=b)}h.length=u+1;for(let g=0,v=h.length;g<v;g++){const b=h[g];n.bufferSubData(c,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(n.deleteBuffer(l.buffer),e.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=e.get(r);(!d||d.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:a,remove:s,update:o}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ym=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Pm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ag=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,eA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,oA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,bA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,MA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,EA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_A=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,SA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,CA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,TA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,DA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,UA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,FA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,PA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,GA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,VA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,HA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,WA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bt={alphahash_fragment:fm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:Am,alphatest_pars_fragment:vm,aomap_fragment:xm,aomap_pars_fragment:wm,batching_pars_vertex:bm,batching_vertex:Mm,begin_vertex:Em,beginnormal_vertex:_m,bsdfs:Sm,iridescence_fragment:ym,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Dm,color_fragment:Im,color_pars_fragment:Um,color_pars_vertex:Fm,color_vertex:km,common:Lm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Nm,displacementmap_vertex:Qm,emissivemap_fragment:Om,emissivemap_pars_fragment:zm,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Hm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Ym,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:ag,envmap_vertex:Jm,fog_vertex:Km,fog_pars_vertex:qm,fog_fragment:Zm,fog_pars_fragment:$m,gradientmap_pars_fragment:jm,lightmap_pars_fragment:eg,lights_lambert_fragment:tg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:sg,lights_toon_pars_fragment:og,lights_phong_fragment:rg,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:dg,lights_fragment_begin:hg,lights_fragment_maps:ug,lights_fragment_end:fg,lightprobes_pars_fragment:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:vg,map_fragment:xg,map_pars_fragment:wg,map_particle_fragment:bg,map_particle_pars_fragment:Mg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:_g,morphinstance_vertex:Sg,morphcolor_vertex:yg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Bg,morphtarget_vertex:Tg,normal_fragment_begin:Rg,normal_fragment_maps:Dg,normal_pars_fragment:Ig,normal_pars_vertex:Ug,normal_vertex:Fg,normalmap_pars_fragment:kg,clearcoat_normal_fragment_begin:Lg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Qg,opaque_fragment:Og,packing:zg,premultiplied_alpha_fragment:Gg,project_vertex:Vg,dithering_fragment:Hg,dithering_pars_fragment:Wg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:Kg,shadowmap_vertex:qg,shadowmask_pars_fragment:Zg,skinbase_vertex:$g,skinning_pars_vertex:jg,skinning_vertex:eA,skinnormal_vertex:tA,specularmap_fragment:nA,specularmap_pars_fragment:iA,tonemapping_fragment:aA,tonemapping_pars_fragment:sA,transmission_fragment:oA,transmission_pars_fragment:rA,uv_pars_fragment:lA,uv_pars_vertex:cA,uv_vertex:dA,worldpos_vertex:hA,background_vert:uA,background_frag:fA,backgroundCube_vert:pA,backgroundCube_frag:mA,cube_vert:gA,cube_frag:AA,depth_vert:vA,depth_frag:xA,distance_vert:wA,distance_frag:bA,equirect_vert:MA,equirect_frag:EA,linedashed_vert:_A,linedashed_frag:SA,meshbasic_vert:yA,meshbasic_frag:CA,meshlambert_vert:BA,meshlambert_frag:TA,meshmatcap_vert:RA,meshmatcap_frag:DA,meshnormal_vert:IA,meshnormal_frag:UA,meshphong_vert:FA,meshphong_frag:kA,meshphysical_vert:LA,meshphysical_frag:PA,meshtoon_vert:NA,meshtoon_frag:QA,points_vert:OA,points_frag:zA,shadow_vert:GA,shadow_frag:VA,sprite_vert:HA,sprite_frag:WA},We={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},yi={basic:{uniforms:Tn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Tn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Tn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Tn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Tn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new zt(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Tn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Tn([We.points,We.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Tn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Tn([We.common,We.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Tn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Tn([We.sprite,We.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:Tn([We.common,We.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:Tn([We.lights,We.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};yi.physical={uniforms:Tn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};const Qo={r:0,b:0,g:0},YA=new Xt,eu=new vt;eu.set(-1,0,0,0,1,0,0,0,1);function XA(n,e,t,i,a,s){const o=new zt(0);let r=a===!0?0:1,l,c,d=null,h=0,u=null;function g(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){const E=_.backgroundBlurriness>0;S=e.get(S,E)}return S}function v(_){let S=!1;const E=g(_);E===null?m(o,r):E&&E.isColor&&(m(E,1),S=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(_,S){const E=g(S);E&&E.isCubeTexture?(c===void 0&&(c=new En(new co(1,1,1),new ba({name:"BackgroundCubeMaterial",uniforms:ws(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,x,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(YA.makeRotationFromEuler(S.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(eu),c.material.toneMapped=It.getTransfer(E.colorSpace)!==Vt,(d!==E||h!==E.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=E,h=E.version,u=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new En(new Or(2,2),new ba({name:"BackgroundMaterial",uniforms:ws(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Ga,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=It.getTransfer(E.colorSpace)!==Vt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||h!==E.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=E,h=E.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,S){_.getRGB(Qo,Zh(n)),t.buffers.color.setClear(Qo.r,Qo.g,Qo.b,S,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),r=S,m(o,r)},getClearAlpha:function(){return r},setClearAlpha:function(_){r=_,m(o,r)},render:v,addToRenderList:b,dispose:f}}function JA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=u(null);let s=a,o=!1;function r(y,L,Q,D,V){let ne=!1;const R=h(y,D,Q,L);s!==R&&(s=R,c(s.object)),ne=g(y,D,Q,V),ne&&v(y,D,Q,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,E(y,L,Q,D),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function d(y){return n.deleteVertexArray(y)}function h(y,L,Q,D){const V=D.wireframe===!0;let ne=i[L.id];ne===void 0&&(ne={},i[L.id]=ne);const R=y.isInstancedMesh===!0?y.id:0;let q=ne[R];q===void 0&&(q={},ne[R]=q);let B=q[Q.id];B===void 0&&(B={},q[Q.id]=B);let U=B[V];return U===void 0&&(U=u(l()),B[V]=U),U}function u(y){const L=[],Q=[],D=[];for(let V=0;V<t;V++)L[V]=0,Q[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:Q,attributeDivisors:D,object:y,attributes:{},index:null}}function g(y,L,Q,D){const V=s.attributes,ne=L.attributes;let R=0;const q=Q.getAttributes();for(const B in q)if(q[B].location>=0){const H=V[B];let J=ne[B];if(J===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),H===void 0||H.attribute!==J||J&&H.data!==J.data)return!0;R++}return s.attributesNum!==R||s.index!==D}function v(y,L,Q,D){const V={},ne=L.attributes;let R=0;const q=Q.getAttributes();for(const B in q)if(q[B].location>=0){let H=ne[B];H===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(H=y.instanceColor));const J={};J.attribute=H,H&&H.data&&(J.data=H.data),V[B]=J,R++}s.attributes=V,s.attributesNum=R,s.index=D}function b(){const y=s.newAttributes;for(let L=0,Q=y.length;L<Q;L++)y[L]=0}function m(y){f(y,0)}function f(y,L){const Q=s.newAttributes,D=s.enabledAttributes,V=s.attributeDivisors;Q[y]=1,D[y]===0&&(n.enableVertexAttribArray(y),D[y]=1),V[y]!==L&&(n.vertexAttribDivisor(y,L),V[y]=L)}function _(){const y=s.newAttributes,L=s.enabledAttributes;for(let Q=0,D=L.length;Q<D;Q++)L[Q]!==y[Q]&&(n.disableVertexAttribArray(Q),L[Q]=0)}function S(y,L,Q,D,V,ne,R){R===!0?n.vertexAttribIPointer(y,L,Q,V,ne):n.vertexAttribPointer(y,L,Q,D,V,ne)}function E(y,L,Q,D){b();const V=D.attributes,ne=Q.getAttributes(),R=L.defaultAttributeValues;for(const q in ne){const B=ne[q];if(B.location>=0){let U=V[q];if(U===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(U=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(U=y.instanceColor)),U!==void 0){const H=U.normalized,J=U.itemSize,Y=e.get(U);if(Y===void 0)continue;const X=Y.buffer,re=Y.type,we=Y.bytesPerElement,Me=re===n.INT||re===n.UNSIGNED_INT||U.gpuType===qc;if(U.isInterleavedBufferAttribute){const se=U.data,le=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Ve=U.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let ge=0;ge<B.locationSize;ge++)f(B.location+ge,se.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ge=0;ge<B.locationSize;ge++)m(B.location+ge);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ge=0;ge<B.locationSize;ge++)S(B.location+ge,J/B.locationSize,re,H,le*we,(Ve+J/B.locationSize*ge)*we,Me)}else{if(U.isInstancedBufferAttribute){for(let se=0;se<B.locationSize;se++)f(B.location+se,U.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let se=0;se<B.locationSize;se++)m(B.location+se);n.bindBuffer(n.ARRAY_BUFFER,X);for(let se=0;se<B.locationSize;se++)S(B.location+se,J/B.locationSize,re,H,J*we,J/B.locationSize*se*we,Me)}}else if(R!==void 0){const H=R[q];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(B.location,H);break;case 3:n.vertexAttrib3fv(B.location,H);break;case 4:n.vertexAttrib4fv(B.location,H);break;default:n.vertexAttrib1fv(B.location,H)}}}}_()}function C(){N();for(const y in i){const L=i[y];for(const Q in L){const D=L[Q];for(const V in D){const ne=D[V];for(const R in ne)d(ne[R].object),delete ne[R];delete D[V]}}delete i[y]}}function x(y){if(i[y.id]===void 0)return;const L=i[y.id];for(const Q in L){const D=L[Q];for(const V in D){const ne=D[V];for(const R in ne)d(ne[R].object),delete ne[R];delete D[V]}}delete i[y.id]}function p(y){for(const L in i){const Q=i[L];for(const D in Q){const V=Q[D];if(V[y.id]===void 0)continue;const ne=V[y.id];for(const R in ne)d(ne[R].object),delete ne[R];delete V[y.id]}}}function w(y){for(const L in i){const Q=i[L],D=y.isInstancedMesh===!0?y.id:0,V=Q[D];if(V!==void 0){for(const ne in V){const R=V[ne];for(const q in R)d(R[q].object),delete R[q];delete V[ne]}delete Q[D],Object.keys(Q).length===0&&delete i[L]}}}function N(){F(),o=!0,s!==a&&(s=a,c(s.object))}function F(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:r,reset:N,resetDefaultState:F,dispose:C,releaseStatesOfGeometry:x,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function KA(n,e,t){let i;function a(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function r(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let g=0;g<d;g++)u+=c[g];t.update(u,i,1)}this.setMode=a,this.render=s,this.renderInstances=o,this.renderMultiDraw=r}function qA(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const p=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(p){return!(p!==Ri&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(p){const w=p===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==si&&p!==Ti&&!w&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(ut("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),x=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:E,maxSamples:C,samples:x}}function ZA(n){const e=this;let t=null,i=0,a=!1,s=!1;const o=new fa,r=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const g=h.length!==0||u||i!==0||a;return a=u,i=h.length,g},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,g){const v=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!a||v===null||v.length===0||s&&!m)s?d(null):c();else{const _=s?0:i,S=_*4;let E=f.clippingState||null;l.value=E,E=d(v,u,S,g);for(let C=0;C!==S;++C)E[C]=t[C];f.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,g,v){const b=h!==null?h.length:0;let m=null;if(b!==0){if(m=l.value,v!==!0||m===null){const f=g+b*4,_=u.matrixWorldInverse;r.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,E=g;S!==b;++S,E+=4)o.copy(h[S]).applyMatrix4(_,r),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}class rd extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Jh(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new co(5,5,5),s=new ba({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:Oa});s.uniforms.tEquirect.value=t;const o=new En(a,s),r=t.minFilter;return t.minFilter===ga&&(t.minFilter=Un),new yc(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,a);e.setRenderTarget(s)}}const r0=256,$A=3,jA=20,tu=256,nu=16,e1=3,t1=new Z,n1=new zt;class Sr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yc(1,10,null),this._boxMesh=new En(new co(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){const{size:o=256,position:r=t1}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,v=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(n1));const m=new yc(i,a,d);return m.position.copy(r),m.update(l,e),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=v,e.background=b,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(r0,Ph(e))}_fromTexture(e,t){e.mapping===As||e.mapping===js?this._setSize(e.image.length===0?r0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=l0(e,!1,!1),i=Math.log2(e)-$A;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=l0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===As||e.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=d0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=c0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=i1(),this._integrationMaterial=a1());const t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/nu);for(let o=0;o<=i;o++){const r=Sr.lodToRoughness(o,i);if(o>i-e1)s.roughness.value=r,this._renderCube(e,o,this._integrationMaterial);else{const l=r>0?Math.log2(t)+.5*Math.log2(6/(tu*Math.pow(r,4)))+.5:0;a.roughness.value=r,a.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=s1());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(s,0,i)}}function l0(n,e,t){return new rd(n,{minFilter:ga,generateMipmaps:e,type:Oi,colorSpace:wr,depthBuffer:t})}function ho(n,e,t){return new ba({name:n,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:Pn,blending:Oa,depthTest:!1,depthWrite:!1})}function i1(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function a1(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function s1(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function c0(){return ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function d0(){return ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function o1(n){let e=new WeakMap,t=new WeakMap,i=null;function a(u,g=!1){return u==null?null:g?o(u):s(u)}function s(u){if(u&&u.isTexture){const g=u.mapping;if(g===Jr||g===Kr)if(e.has(u)){const v=e.get(u).texture;return r(v,u.mapping)}else{const v=u.image;if(v&&v.height>0){const b=new rd(v.height);return b.fromEquirectangularTexture(n,u),e.set(u,b),u.addEventListener("dispose",c),r(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const g=u.mapping,v=g===Jr||g===Kr,b=g===As||g===js;if(v||b){let m=t.get(u);const f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new Sr(n)),m=v?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const _=u.image;return v&&_&&_.height>0||b&&_&&l(_)?(i===null&&(i=new Sr(n)),m=v?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function r(u,g){return g===Jr?u.mapping=As:g===Kr&&(u.mapping=js),u}function l(u){let g=0;const v=6;for(let b=0;b<v;b++)u[b]!==void 0&&g++;return g===v}function c(u){const g=u.target;g.removeEventListener("dispose",c);const v=e.get(g);v!==void 0&&(e.delete(g),v.dispose())}function d(u){const g=u.target;g.removeEventListener("dispose",d);const v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:h}}function r1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&sr("WebGLRenderer: "+i+" extension not supported."),a}}}function l1(n,e,t,i){const a={},s=new WeakMap,o=new FinalizationRegistry(v=>delete a[v]);function r(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",r),delete a[v.id],o.unregister(v);const b=s.get(v);b&&(e.remove(b),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,b){return a[b.id]!==void 0||(b.addEventListener("dispose",r),a[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function d(v){const b=v.attributes;for(const m in b)e.update(b[m],n.ARRAY_BUFFER)}function h(v){const b=v.index,m=v.attributes.position;let f=0;if(m===void 0)return;const _=b!==null?b.array.length:m.array.length/3-1,S=m.count>=65535?Hh:Vh,E=new S(Math.ceil(_/3)*6,1),C=E.array;if(b!==null){const p=b.array;f=b.version;for(let w=0,N=0;w<_;w+=3){const F=p[w+0],y=p[w+1],L=p[w+2];C[N++]=F,C[N++]=y,C[N++]=y,C[N++]=L,C[N++]=L,C[N++]=F}}else{f=m.version;for(let p=0,w=0;p<_;p+=3){const N=p+0,F=p+1,y=p+2;C[w++]=N,C[w++]=F,C[w++]=F,C[w++]=y,C[w++]=y,C[w++]=N}}E.version=f;const x=s.get(v);x&&e.remove(x),s.set(v,E)}function u(v){const b=s.get(v);if(b){const m=v.index;m!==null&&b.version<m.version&&h(v)}else h(v);return s.get(v)}function g(){for(const v in a){const b=a[v].deref();b!==void 0&&l(b)}}return{get:c,update:d,getWireframeAttribute:u,dispose:g}}function c1(n,e,t){let i;function a(h){i=h}let s,o;function r(h){s=h.type,o=h.bytesPerElement}function l(h,u){n.drawElements(i,u,s,h*o),t.update(u,i,1)}function c(h,u,g){g!==0&&(n.drawElementsInstanced(i,u,s,h*o,g),t.update(u,i,g))}function d(h,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,h,0,g);let b=0;for(let m=0;m<g;m++)b+=u[m];t.update(b,i,1)}this.setMode=a,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function d1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,r){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=r*(s/3);break;case n.LINES:t.lines+=r*(s/2);break;case n.LINE_STRIP:t.lines+=r*(s-1);break;case n.LINE_LOOP:t.lines+=r*s;break;case n.POINTS:t.points+=r*s;break;default:Ot("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function h1(n,e,t){const i=new WeakMap,a=new tn;function s(o,r,l){const c=o.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(r);if(u===void 0||u.count!==h){let N=function(){p.dispose(),i.delete(r),r.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,b=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],f=r.morphAttributes.normal||[],_=r.morphAttributes.color||[];let S=0;g===!0&&(S=1),v===!0&&(S=2),b===!0&&(S=3);let E=r.attributes.position.count*S,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const x=new Float32Array(E*C*4*h),p=new Oh(x,E,C,h);p.type=Ti,p.needsUpdate=!0;const w=S*4;for(let F=0;F<h;F++){const y=m[F],L=f[F],Q=_[F],D=E*C*4*F;for(let V=0;V<y.count;V++){const ne=V*w;g===!0&&(a.fromBufferAttribute(y,V),x[D+ne+0]=a.x,x[D+ne+1]=a.y,x[D+ne+2]=a.z,x[D+ne+3]=0),v===!0&&(a.fromBufferAttribute(L,V),x[D+ne+4]=a.x,x[D+ne+5]=a.y,x[D+ne+6]=a.z,x[D+ne+7]=0),b===!0&&(a.fromBufferAttribute(Q,V),x[D+ne+8]=a.x,x[D+ne+9]=a.y,x[D+ne+10]=a.z,x[D+ne+11]=Q.itemSize===4?a.w:1)}}u={count:h,texture:p,size:new xt(E,C)},i.set(r,u),r.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];const v=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function u1(n,e,t,i,a){let s=new WeakMap;function o(c){const d=a.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==d&&(e.update(u),s.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const g=c.skeleton;s.get(g)!==d&&(g.update(),s.set(g,d))}return u}function r(){s=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:r}}const f1={[vh]:"LINEAR_TONE_MAPPING",[xh]:"REINHARD_TONE_MAPPING",[wh]:"CINEON_TONE_MAPPING",[bh]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function p1(n,e,t,i,a,s){const o=new Ii(e,t,{type:n,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let r=null,l=null,c=null;const d=new oi;d.setAttribute("position",new wi([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new wi([0,2,0,0,2,0],2));const h=new tm({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new En(d,h),g=new lm(-1,1,1,-1,0,1);let v=null,b=null,m=!1,f,_=null,S=[],E=!1;this.setSize=function(C,x){o.setSize(C,x),r!==null&&r.setSize(C,x),l!==null&&l.setSize(C,x);for(let p=0;p<S.length;p++){const w=S[p];w.setSize&&w.setSize(C,x)}},this.setEffects=function(C){S=C,E=S.length>0&&S[0].isRenderPass===!0;const x=o.width,p=o.height;S.length>0&&r===null&&(r=new Ii(x,p,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new Ii(x,p,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));const w=a===!0&&S.some(N=>N.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new xs(x,p),s===!0&&(c.format=Aa,c.type=vs)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let N=0;N<S.length;N++){const F=S[N];F.setSize&&F.setSize(x,p),w&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(C,x){if(m||C.toneMapping===ji&&S.length===0)return!1;if(_=x,x!==null){const p=x.width,w=x.height;(o.width!==p||o.height!==w)&&this.setSize(p,w)}return E===!1&&C.setRenderTarget(o),f=C.toneMapping,C.toneMapping=ji,!0},this.hasRenderPass=function(){return E},this.end=function(C,x){C.toneMapping=f,m=!0;let p=o,w=r;for(let N=0;N<S.length;N++){const F=S[N];F.enabled!==!1&&(F.render(C,w,p,x),F.needsSwap!==!1&&(p=w,w=w===r?l:r))}if(v!==C.outputColorSpace||b!==C.toneMapping){v=C.outputColorSpace,b=C.toneMapping,h.defines={},It.getTransfer(v)===Vt&&(h.defines.SRGB_TRANSFER="");const N=f1[b];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=p.texture,C.setRenderTarget(_),C.render(u,g),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),r!==null&&r.dispose(),l!==null&&l.dispose(),d.dispose(),h.dispose()}}const iu=new gn,au=new xs(1,1),su=new Kh(1),ou=new Oh,ru=new Dp,lu=new Jh,h0=[],u0=[],f0=new Float32Array(16),p0=new Float32Array(9),m0=new Float32Array(4);function _s(n,e,t){const i=n[0];if(i<=0||i>0)return n;const a=e*t;let s=h0[a];if(s===void 0&&(s=new Float32Array(a),h0[a]=s),e!==0){i.toArray(s,0);for(let o=1,r=0;o!==e;++o)r+=t,n[o].toArray(s,r)}return s}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zr(n,e){let t=u0[e];t===void 0&&(t=new Int32Array(e),u0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function m1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function g1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function A1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function v1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function x1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;m0.set(i),n.uniformMatrix2fv(this.addr,!1,m0),on(t,i)}}function w1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;p0.set(i),n.uniformMatrix3fv(this.addr,!1,p0),on(t,i)}}function b1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;f0.set(i),n.uniformMatrix4fv(this.addr,!1,f0),on(t,i)}}function M1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function E1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function _1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function S1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function y1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function C1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function B1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function T1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function Gr(n){return n.version===0&&(n.compareFunction=kh,n.needsUpdate=!0),n}function R1(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?s=Gr(au):s=iu,t.setTexture2D(e||s,a)}function D1(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||ru,a)}function I1(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Gr(su):s=lu,t.setTextureCube(e||s,a)}function U1(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||ou,a)}function F1(n){switch(n){case 5126:return m1;case 35664:return g1;case 35665:return A1;case 35666:return v1;case 35674:return x1;case 35675:return w1;case 35676:return b1;case 5124:case 35670:return M1;case 35667:case 35671:return E1;case 35668:case 35672:return _1;case 35669:case 35673:return S1;case 5125:return y1;case 36294:return C1;case 36295:return B1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return U1}}function k1(n,e){n.uniform1fv(this.addr,e)}function L1(n,e){const t=_s(e,this.size,2);n.uniform2fv(this.addr,t)}function P1(n,e){const t=_s(e,this.size,3);n.uniform3fv(this.addr,t)}function N1(n,e){const t=_s(e,this.size,4);n.uniform4fv(this.addr,t)}function Q1(n,e){const t=_s(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O1(n,e){const t=_s(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function z1(n,e){const t=_s(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function G1(n,e){n.uniform1iv(this.addr,e)}function V1(n,e){n.uniform2iv(this.addr,e)}function H1(n,e){n.uniform3iv(this.addr,e)}function W1(n,e){n.uniform4iv(this.addr,e)}function Y1(n,e){n.uniform1uiv(this.addr,e)}function X1(n,e){n.uniform2uiv(this.addr,e)}function J1(n,e){n.uniform3uiv(this.addr,e)}function K1(n,e){n.uniform4uiv(this.addr,e)}function q1(n,e,t){const i=this.cache,a=e.length,s=zr(t,a);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Gr(au):o=iu;for(let r=0;r!==a;++r)t.setTexture2D(e[r]||o,s[r])}function Z1(n,e,t){const i=this.cache,a=e.length,s=zr(t,a);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==a;++o)t.setTexture3D(e[o]||ru,s[o])}function $1(n,e,t){const i=this.cache,a=e.length,s=zr(t,a);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Gr(su):o=lu;for(let r=0;r!==a;++r)t.setTextureCube(e[r]||o,s[r])}function j1(n,e,t){const i=this.cache,a=e.length,s=zr(t,a);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==a;++o)t.setTexture2DArray(e[o]||ou,s[o])}function ev(n){switch(n){case 5126:return k1;case 35664:return L1;case 35665:return P1;case 35666:return N1;case 35674:return Q1;case 35675:return O1;case 35676:return z1;case 5124:case 35670:return G1;case 35667:case 35671:return V1;case 35668:case 35672:return H1;case 35669:case 35673:return W1;case 5125:return Y1;case 36294:return X1;case 36295:return J1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return j1}}class tv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=F1(t.type)}}class nv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ev(t.type)}}class iv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let s=0,o=a.length;s!==o;++s){const r=a[s];r.setValue(e,t[r.id],i)}}}const wl=/(\w+)(\])?(\[|\.)?/g;function g0(n,e){n.seq.push(e),n.map[e.id]=e}function av(n,e,t){const i=n.name,a=i.length;for(wl.lastIndex=0;;){const s=wl.exec(i),o=wl.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===a){g0(t,c===void 0?new tv(r,n,e):new nv(r,n,e));break}else{let h=t.map[r];h===void 0&&(h=new iv(r),g0(t,h)),t=h}}}class or{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=e.getActiveUniform(t,o),l=e.getUniformLocation(t,r.name);av(r,l,this)}const a=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(o):s.push(o);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,i,a){const s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,o=t.length;s!==o;++s){const r=t[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,s=e.length;a!==s;++a){const o=e[a];o.id in t&&i.push(o)}return i}}function A0(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const sv=37297;let ov=0;function rv(n,e){const t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=a;o<s;o++){const r=o+1;i.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return i.join(`
`)}const v0=new vt;function lv(n){It._getMatrix(v0,It.workingColorSpace,n);const e=`mat3( ${v0.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(n)){case br:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function x0(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+rv(n.getShaderSource(e),r)}else return s}function cv(n,e){const t=lv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const dv={[vh]:"Linear",[xh]:"Reinhard",[wh]:"Cineon",[bh]:"ACESFilmic",[Eh]:"AgX",[_h]:"Neutral",[Mh]:"Custom"};function hv(n,e){const t=dv[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Oo=new Z;function uv(){It.getLuminanceCoefficients(Oo);const n=Oo.x.toFixed(4),e=Oo.y.toFixed(4),t=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function pv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(e,a),o=s.name;let r=1;s.type===n.FLOAT_MAT2&&(r=2),s.type===n.FLOAT_MAT3&&(r=3),s.type===n.FLOAT_MAT4&&(r=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:r}}return t}function Os(n){return n!==""}function w0(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function b0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(n){return n.replace(gv,Av)}function Av(n,e){const t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cc(t)}const vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function M0(n){return n.replace(vv,xv)}function xv(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function E0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const wv={[er]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function bv(n){return wv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Mv={[js]:"ENVMAP_MODE_REFRACTION"};function Ev(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Mv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _v={[Ah]:"ENVMAP_BLENDING_MULTIPLY",[Kf]:"ENVMAP_BLENDING_MIX",[qf]:"ENVMAP_BLENDING_ADD"};function Sv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_v[n.combine]||"ENVMAP_BLENDING_NONE"}function yv(n,e,t,i){const a=n.getContext(),s=t.defines;let o=t.vertexShader,r=t.fragmentShader;const l=bv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Ev(t),h=Sv(t),u=fv(t),g=pv(s),v=a.createProgram();let b,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Os).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Os).join(`
`),m.length>0&&(m+=`
`)):(b=[E0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),m=[E0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?bt.tonemapping_pars_fragment:"",t.toneMapping!==ji?hv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,cv("linearToOutputTexel",t.outputColorSpace),uv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),o=Cc(o),o=w0(o,t),o=b0(o,t),r=Cc(r),r=w0(r,t),r=b0(r,t),o=M0(o),r=M0(r),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=f+b+o,S=f+m+r,E=A0(a,a.VERTEX_SHADER,_),C=A0(a,a.FRAGMENT_SHADER,S);a.attachShader(v,E),a.attachShader(v,C),t.index0AttributeName!==void 0?a.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function x(F){if(n.debug.checkShaderErrors){const y=a.getProgramInfoLog(v)||"",L=a.getShaderInfoLog(E)||"",Q=a.getShaderInfoLog(C)||"",D=y.trim(),V=L.trim(),ne=Q.trim();let R=!0,q=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,v,E,C);else{const B=x0(a,E,"vertex"),U=x0(a,C,"fragment");Ot("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+B+`
`+U)}else D!==""?ut("WebGLProgram: Program Info Log:",D):(V===""||ne==="")&&(q=!1);q&&(F.diagnostics={runnable:R,programLog:D,vertexShader:{log:V,prefix:b},fragmentShader:{log:ne,prefix:m}})}a.deleteShader(E),a.deleteShader(C),p=new or(a,v),w=mv(a,v)}let p;this.getUniforms=function(){return p===void 0&&x(this),p};let w;this.getAttributes=function(){return w===void 0&&x(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=a.getProgramParameter(v,sv)),N},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ov++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=C,this}let Cv=0;class Bv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Tv(e),t.set(e,i)),i}}class Tv{constructor(e){this.id=Cv++,this.code=e,this.usedTimes=0}}function Rv(n){return n===Va||n===vr||n===xr}function Dv(n,e,t,i,a,s){const o=new zh,r=new Bv,l=new Set,c=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}function v(p,w,N,F,y,L){const Q=F.fog,D=y.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?F.environment:null,ne=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,R=e.get(p.envMap||V,ne),q=u[p.type];let B=i.precision;p.precision!==null&&(B=i.getMaxPrecision(p.precision),B!==p.precision&&ut("WebGLProgram.getParameters:",p.precision,"not supported, using",B,"instead."));const U=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,H=U!==void 0?U.length:0;let J=0;D.morphAttributes.position!==void 0&&(J=1),D.morphAttributes.normal!==void 0&&(J=2),D.morphAttributes.color!==void 0&&(J=3);let Y,X,re,we;if(q){const I=yi[q];Y=I.vertexShader,X=I.fragmentShader}else{Y=p.vertexShader,X=p.fragmentShader;const I=r.getVertexShaderStage(p),Ae=r.getFragmentShaderStage(p);r.update(p,I,Ae),re=I.id,we=Ae.id}const Me=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),le=y.isInstancedMesh===!0,Ve=y.isBatchedMesh===!0,ge=!!p.map,Ie=!!p.matcap,Ce=!!R,ze=Ce&&R.isPMREMTexture===!0,tt=!!p.aoMap,rt=!!p.lightMap,ct=!!p.bumpMap&&p.wireframe===!1,wt=!!p.normalMap,qt=!!p.displacementMap,_t=!!p.emissiveMap,Jt=!!p.metalnessMap,jt=!!p.roughnessMap,Ht=p.anisotropy>0,W=p.clearcoat>0,en=p.diffuseRoughness>0,St=p.dispersion>0,kt=p.retroreflectivity>0,Ue=p.iridescence>0,Rt=p.sheen>0,Ye=p.transmission>0,it=Ht&&!!p.anisotropyMap,k=W&&!!p.clearcoatMap,A=W&&!!p.clearcoatNormalMap,z=W&&!!p.clearcoatRoughnessMap,ie=en&&!!p.diffuseRoughnessMap,$=Ue&&!!p.iridescenceMap,fe=Ue&&!!p.iridescenceThicknessMap,ve=Rt&&!!p.sheenColorMap,ae=Rt&&!!p.sheenRoughnessMap,oe=!!p.specularMap,ce=!!p.specularColorMap,P=!!p.specularIntensityMap,ue=Ye&&!!p.transmissionMap,de=Ye&&!!p.thicknessMap,_e=!!p.gradientMap,ye=!!p.alphaMap,Te=p.alphaTest>0,Xe=!!p.alphaHash,pt=!!p.extensions;let Be=ji;p.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Be=n.toneMapping);const $e=ze?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,gt={shaderID:q,shaderType:p.type,shaderName:p.name,vertexShader:Y,fragmentShader:X,defines:p.defines,customVertexShaderID:re,customFragmentShaderID:we,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:B,batching:Ve,batchingColor:Ve&&y._colorsTexture!==null,instancing:le,instancingColor:le&&y.instanceColor!==null,instancingMorph:le&&y.morphTexture!==null,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ge,matcap:Ie,envMap:Ce,envMapMode:Ce&&R.mapping,envMapPMREM:ze,envMapMaxLod:ze?$e.length-1:null,envMapSize:ze?$e[0].width:null,aoMap:tt,lightMap:rt,bumpMap:ct,normalMap:wt,displacementMap:qt,emissiveMap:_t,normalMapObjectSpace:wt&&p.normalMapType===jf,normalMapTangentSpace:wt&&p.normalMapType===Id,packedNormalMap:wt&&p.normalMapType===Id&&Rv(p.normalMap.format),metalnessMap:Jt,roughnessMap:jt,anisotropy:Ht,anisotropyMap:it,clearcoat:W,clearcoatMap:k,clearcoatNormalMap:A,clearcoatRoughnessMap:z,diffuseRoughness:en,diffuseRoughnessMap:ie,dispersion:St,retroreflection:kt,iridescence:Ue,iridescenceMap:$,iridescenceThicknessMap:fe,sheen:Rt,sheenColorMap:ve,sheenRoughnessMap:ae,specularMap:oe,specularColorMap:ce,specularIntensityMap:P,transmission:Ye,transmissionMap:ue,thicknessMap:de,gradientMap:_e,opaque:p.transparent===!1&&p.blending===Hs&&p.alphaToCoverage===!1,alphaMap:ye,alphaTest:Te,alphaHash:Xe,combine:p.combine,mapUv:ge&&g(p.map.channel),aoMapUv:tt&&g(p.aoMap.channel),lightMapUv:rt&&g(p.lightMap.channel),bumpMapUv:ct&&g(p.bumpMap.channel),normalMapUv:wt&&g(p.normalMap.channel),displacementMapUv:qt&&g(p.displacementMap.channel),emissiveMapUv:_t&&g(p.emissiveMap.channel),metalnessMapUv:Jt&&g(p.metalnessMap.channel),roughnessMapUv:jt&&g(p.roughnessMap.channel),anisotropyMapUv:it&&g(p.anisotropyMap.channel),clearcoatMapUv:k&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:A&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:$&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:ae&&g(p.sheenRoughnessMap.channel),specularMapUv:oe&&g(p.specularMap.channel),specularColorMapUv:ce&&g(p.specularColorMap.channel),specularIntensityMapUv:P&&g(p.specularIntensityMap.channel),transmissionMapUv:ue&&g(p.transmissionMap.channel),thicknessMapUv:de&&g(p.thicknessMap.channel),alphaMapUv:ye&&g(p.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(wt||Ht),vertexNormals:!!D.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!D.attributes.uv&&(ge||ye),fog:!!Q,useFog:p.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||D.attributes.normal===void 0&&wt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:J,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:L.filter(I=>I.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Be,decodeVideoTexture:ge&&p.map.isVideoTexture===!0&&It.getTransfer(p.map.colorSpace)===Vt,decodeVideoTextureEmissive:_t&&p.emissiveMap.isVideoTexture===!0&&It.getTransfer(p.emissiveMap.colorSpace)===Vt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Bi,flipSided:p.side===Pn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:pt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&p.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function b(p){const w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(const N in p.defines)w.push(N),w.push(p.defines[N]);return p.isRawShaderMaterial===!1&&(m(w,p),f(w,p),w.push(n.outputColorSpace)),w.push(p.customProgramCacheKey),w.join()}function m(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbes),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function f(p,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function _(p){const w=u[p.type];let N;if(w){const F=yi[w];N=$p.clone(F.uniforms)}else N=p.uniforms;return N}function S(p,w){let N=d.get(w);return N!==void 0?++N.usedTimes:(N=new yv(n,w,p,a),c.push(N),d.set(w,N)),N}function E(p){if(--p.usedTimes===0){const w=c.indexOf(p);c[w]=c[c.length-1],c.pop(),d.delete(p.cacheKey),p.destroy()}}function C(p){r.remove(p)}function x(){r.dispose()}return{getParameters:v,getProgramCacheKey:b,getUniforms:_,acquireProgram:S,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:x}}function Iv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let r=n.get(o);return r===void 0&&(r={},n.set(o,r)),r}function i(o){n.delete(o)}function a(o,r,l){n.get(o)[r]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function Uv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function _0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function S0(){const n=[];let e=0;const t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function r(u,g,v,b,m,f){let _=n[e];return _===void 0?(_={id:u.id,object:u,geometry:g,material:v,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:f},n[e]=_):(_.id=u.id,_.object=u,_.geometry=g,_.material=v,_.materialVariant=o(u),_.groupOrder=b,_.renderOrder=u.renderOrder,_.z=m,_.group=f),e++,_}function l(u,g,v,b,m,f,_){_.reversedDepth===!0&&(m=-m);const S=r(u,g,v,b,m,f);v.transmission>0?i.push(S):v.transparent===!0?a.push(S):t.push(S)}function c(u,g,v,b,m,f){const _=r(u,g,v,b,m,f);v.transmission>0?i.unshift(_):v.transparent===!0?a.unshift(_):t.unshift(_)}function d(u,g){t.length>1&&t.sort(u||Uv),i.length>1&&i.sort(g||_0),a.length>1&&a.sort(g||_0)}function h(){for(let u=e,g=n.length;u<g;u++){const v=n[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:l,unshift:c,finish:h,sort:d}}function Fv(){let n=new WeakMap;function e(i,a){const s=n.get(i);let o;return s===void 0?(o=new S0,n.set(i,[o])):a>=s.length?(o=new S0,s.push(o)):o=s[a],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function kv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new zt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new zt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":t={color:new zt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function Lv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Pv=0;function Nv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qv(n){const e=new kv,t=Lv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);const a=new Z,s=new Xt,o=new Xt;function r(c){let d=0,h=0,u=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let g=0,v=0,b=0,m=0,f=0,_=0,S=0,E=0,C=0,x=0,p=0,w=0,N=0,F=0;c.sort(Nv);for(let L=0,Q=c.length;L<Q;L++){const D=c[L],V=D.color,ne=D.intensity,R=D.distance;let q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Va?q=D.shadow.map.texture:q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=V.r*ne,h+=V.g*ne,u+=V.b*ne;else if(D.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(D.sh.coefficients[B],ne);F++}else if(D.isSunLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const U=D.shadow,H=t.get(D);H.shadowIntensity=U.intensity,H.shadowBias=U.bias,H.shadowNormalBias=U.normalBias,H.shadowRadius=U.radius,H.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[v]=H,i.sunShadowMap[v]=q;const J=U.getViewportCount();for(let Y=0;Y<J;Y++)i.sunShadowMatrix[b+Y]=U.getMatrix(Y),i.sunShadowCascade[b+Y]=U._cascadeData[Y];b+=J,v++}i.sun[g]=B,g++}else if(D.isDirectionalLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const U=D.shadow,H=t.get(D);H.shadowIntensity=U.intensity,H.shadowBias=U.bias,H.shadowNormalBias=U.normalBias,H.shadowRadius=U.radius,H.shadowMapSize=U.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=q,i.directionalShadowMatrix[m]=D.shadow.matrix,C++}i.directional[m]=B,m++}else if(D.isSpotLight){const B=e.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(V).multiplyScalar(ne),B.distance=R,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,i.spot[_]=B;const U=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,U.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[_]=U.matrix,D.castShadow){const H=t.get(D);H.shadowIntensity=U.intensity,H.shadowBias=U.bias,H.shadowNormalBias=U.normalBias,H.shadowRadius=U.radius,H.shadowMapSize=U.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=q,p++}_++}else if(D.isRectAreaLight){const B=e.get(D);B.color.copy(V).multiplyScalar(ne),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=B,S++}else if(D.isPointLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){const U=D.shadow,H=t.get(D);H.shadowIntensity=U.intensity,H.shadowBias=U.bias,H.shadowNormalBias=U.normalBias,H.shadowRadius=U.radius,H.shadowMapSize=U.mapSize,H.shadowCameraNear=U.camera.near,H.shadowCameraFar=U.camera.far,i.pointShadow[f]=H,i.pointShadowMap[f]=q,i.pointShadowMatrix[f]=D.shadow.matrix,x++}i.point[f]=B,f++}else if(D.isHemisphereLight){const B=e.get(D);B.skyColor.copy(D.color).multiplyScalar(ne),B.groundColor.copy(D.groundColor).multiplyScalar(ne),i.hemi[E]=B,E++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const y=i.hash;(y.sunLength!==g||y.directionalLength!==m||y.pointLength!==f||y.spotLength!==_||y.rectAreaLength!==S||y.hemiLength!==E||y.numSunShadows!==v||y.numDirectionalShadows!==C||y.numPointShadows!==x||y.numSpotShadows!==p||y.numSpotMaps!==w||y.numLightProbes!==F)&&(i.sun.length=g,i.directional.length=m,i.spot.length=_,i.rectArea.length=S,i.point.length=f,i.hemi.length=E,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+w-N,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=F,y.sunLength=g,y.directionalLength=m,y.pointLength=f,y.spotLength=_,y.rectAreaLength=S,y.hemiLength=E,y.numSunShadows=v,y.numDirectionalShadows=C,y.numPointShadows=x,y.numSpotShadows=p,y.numSpotMaps=w,y.numLightProbes=F,i.version=Pv++)}function l(c,d){let h=0,u=0,g=0,v=0,b=0,m=0;const f=d.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){const E=c[_];if(E.isSunLight){const C=i.sun[h];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(f),h++}else if(E.isDirectionalLight){const C=i.directional[u];C.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(f),u++}else if(E.isSpotLight){const C=i.spot[v];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(f),v++}else if(E.isRectAreaLight){const C=i.rectArea[b];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(f),o.identity(),s.copy(E.matrixWorld),s.premultiply(f),o.extractRotation(s),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),b++}else if(E.isPointLight){const C=i.point[g];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(f),g++}else if(E.isHemisphereLight){const C=i.hemi[m];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(f),m++}}}return{setup:r,setupView:l,state:i}}function y0(n){const e=new Qv(n),t=[],i=[],a=[];function s(h){d.camera=h,t.length=0,i.length=0,a.length=0}function o(h){h.isLightProbeGrid?a.push(h):t.push(h)}function r(h){i.push(h)}function l(){e.setup(t),a.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:r}}function Ov(n){let e=new WeakMap;function t(a,s=0){const o=e.get(a);let r;return o===void 0?(r=new y0(n),e.set(a,[r])):s>=o.length?(r=new y0(n),o.push(r)):r=o[s],r}function i(){e=new WeakMap}return{get:t,dispose:i}}const zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Vv=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Hv=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],C0=new Xt,Ds=new Z,bl=new Z;function Wv(n,e,t){let i=new io;const a=new xt,s=new xt,o=new tn,r=new nm,l=new im,c={},d=t.maxTextureSize,h={[Ga]:Pn,[Pn]:Ga,[Bi]:Bi},u=new ba({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:zv,fragmentShader:Gv}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const v=new oi;v.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new En(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let f=this.type;this.render=function(x,p,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;this.type===If&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);const N=n.getRenderTarget(),F=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Oa),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const Q=f!==this.type;Q&&p.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=x.length;D<V;D++){const ne=x[D],R=ne.shadow;if(R===void 0){ut("WebGLShadowMap:",ne,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;a.copy(R.mapSize);const q=R.getFrameExtents();a.multiply(q),s.copy(R.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(s.x=Math.floor(d/q.x),a.x=s.x*q.x,R.mapSize.x=s.x),a.y>d&&(s.y=Math.floor(d/q.y),a.y=s.y*q.y,R.mapSize.y=s.y));const B=n.state.buffers.depth.getReversed();if(R.camera._reversedDepth=B,R.map===null||Q===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Qs){if(ne.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Ii(a.x,a.y,{format:Va,type:Oi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),R.map.texture.name=ne.name+".shadowMap",R.map.depthTexture=new xs(a.x,a.y,Ti),R.map.depthTexture.name=ne.name+".shadowMapDepth",R.map.depthTexture.format=wa,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=mn,R.map.depthTexture.magFilter=mn}else ne.isPointLight?(R.map=new rd(a.x),R.map.depthTexture=new Kh(a.x,Qi)):(R.map=new Ii(a.x,a.y),R.map.depthTexture=new xs(a.x,a.y,Qi)),R.map.depthTexture.name=ne.name+".shadowMap",R.map.depthTexture.format=wa,this.type===er?(R.map.depthTexture.compareFunction=B?Fh:Uh,R.map.depthTexture.minFilter=Un,R.map.depthTexture.magFilter=Un):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=mn,R.map.depthTexture.magFilter=mn);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==a.x||R.map.height!==a.y)&&R.map.setSize(a.x,a.y);const U=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();ne.isPointLight!==!0&&R.updateMatrices(ne,w);const H=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:w.layers;for(let J=0;J<U;J++){const Y=R.getCamera(J);if(ne.isPointLight){const X=R.camera,re=R.matrix,we=ne.distance||X.far;we!==X.far&&(X.far=we,X.updateProjectionMatrix()),Ds.setFromMatrixPosition(ne.matrixWorld),X.position.copy(Ds),bl.copy(X.position),bl.add(Vv[J]),X.up.copy(Hv[J]),X.lookAt(bl),X.updateMatrixWorld(),re.makeTranslation(-Ds.x,-Ds.y,-Ds.z),C0.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),R._frustum.setFromProjectionMatrix(C0,X.coordinateSystem,X.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)n.setRenderTarget(R.map,J),n.clear();else{J===0&&(n.setRenderTarget(R.map),n.clear());const X=R.getViewport(J);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),L.viewport(o)}i=R.getFrustum(J),E(p,w,Y,ne,H,this.type)}R.isPointLightShadow!==!0&&this.type===Qs&&_(R,w),R.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(N,F,y)};function _(x,p){const w=e.update(b);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,g.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),x.mapPass===null?x.mapPass=new Ii(a.x,a.y,{format:Va,type:Oi}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),u.uniforms.shadow_pass.value=x.map.depthTexture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(p,null,w,u,b,null),g.uniforms.shadow_pass.value=x.mapPass.texture,g.uniforms.resolution.value.set(x.map.width,x.map.height),g.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(p,null,w,g,b,null)}function S(x,p,w,N){let F=null;const y=w.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(y!==void 0)F=y;else if(F=w.isPointLight===!0?l:r,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const L=F.uuid,Q=p.uuid;let D=c[L];D===void 0&&(D={},c[L]=D);let V=D[Q];V===void 0&&(V=F.clone(),D[Q]=V,p.addEventListener("dispose",C)),F=V}if(F.visible=p.visible,F.wireframe=p.wireframe,N===Qs?F.side=p.shadowSide!==null?p.shadowSide:p.side:F.side=p.shadowSide!==null?p.shadowSide:h[p.side],F.alphaMap=p.alphaMap,F.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,F.map=p.map,F.clipShadows=p.clipShadows,F.clippingPlanes=p.clippingPlanes,F.clipIntersection=p.clipIntersection,F.displacementMap=p.displacementMap,F.displacementScale=p.displacementScale,F.displacementBias=p.displacementBias,F.wireframeLinewidth=p.wireframeLinewidth,F.linewidth=p.linewidth,w.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const L=n.properties.get(F);L.light=w}return F}function E(x,p,w,N,F,y){if(x.visible===!1)return;if(x.layers.test(F)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&y===Qs)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,x.matrixWorld);const D=e.update(x),V=x.material;if(Array.isArray(V)){const ne=D.groups;for(let R=0,q=ne.length;R<q;R++){const B=ne[R],U=V[B.materialIndex];if(U&&U.visible){const H=S(x,U,N,y);x.onBeforeShadow(n,x,p,w,D,H,B),n.renderBufferDirect(w,null,D,H,x,B),x.onAfterShadow(n,x,p,w,D,H,B)}}}else if(V.visible){const ne=S(x,V,N,y);x.onBeforeShadow(n,x,p,w,D,ne,null),n.renderBufferDirect(w,null,D,ne,x,null),x.onAfterShadow(n,x,p,w,D,ne,null)}}const Q=x.children;for(let D=0,V=Q.length;D<V;D++)E(Q[D],p,w,N,F,y)}function C(x){x.target.removeEventListener("dispose",C);for(const w in c){const N=c[w],F=x.target.uuid;F in N&&(N[F].dispose(),delete N[F])}}}function Yv(n,e){function t(){let P=!1;const ue=new tn;let de=null;const _e=new tn(0,0,0,0);return{setMask:function(ye){de!==ye&&!P&&(n.colorMask(ye,ye,ye,ye),de=ye)},setLocked:function(ye){P=ye},setClear:function(ye,Te,Xe,pt,Be){Be===!0&&(ye*=pt,Te*=pt,Xe*=pt),ue.set(ye,Te,Xe,pt),_e.equals(ue)===!1&&(n.clearColor(ye,Te,Xe,pt),_e.copy(ue))},reset:function(){P=!1,de=null,_e.set(-1,0,0,0)}}}function i(){let P=!1,ue=!1,de=null,_e=null,ye=null;return{setReversed:function(Te){if(ue!==Te){const Xe=e.get("EXT_clip_control");Te?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),ue=Te;const pt=ye;ye=null,this.setClear(pt)}},getReversed:function(){return ue},setTest:function(Te){Te?se(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(Te){de!==Te&&!P&&(n.depthMask(Te),de=Te)},setFunc:function(Te){if(ue&&(Te=dp[Te]),_e!==Te){switch(Te){case zl:n.depthFunc(n.NEVER);break;case Gl:n.depthFunc(n.ALWAYS);break;case Vl:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case Hl:n.depthFunc(n.EQUAL);break;case Wl:n.depthFunc(n.GEQUAL);break;case Yl:n.depthFunc(n.GREATER);break;case Xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=Te}},setLocked:function(Te){P=Te},setClear:function(Te){ye!==Te&&(ye=Te,ue&&(Te=1-Te),n.clearDepth(Te))},reset:function(){P=!1,de=null,_e=null,ye=null,ue=!1}}}function a(){let P=!1,ue=null,de=null,_e=null,ye=null,Te=null,Xe=null,pt=null,Be=null;return{setTest:function($e){P||($e?se(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function($e){ue!==$e&&!P&&(n.stencilMask($e),ue=$e)},setFunc:function($e,gt,I){(de!==$e||_e!==gt||ye!==I)&&(n.stencilFunc($e,gt,I),de=$e,_e=gt,ye=I)},setOp:function($e,gt,I){(Te!==$e||Xe!==gt||pt!==I)&&(n.stencilOp($e,gt,I),Te=$e,Xe=gt,pt=I)},setLocked:function($e){P=$e},setClear:function($e){Be!==$e&&(n.clearStencil($e),Be=$e)},reset:function(){P=!1,ue=null,de=null,_e=null,ye=null,Te=null,Xe=null,pt=null,Be=null}}}const s=new t,o=new i,r=new a;let l={};const c=new WeakMap;let d={},h={},u={},g=new WeakMap,v=[],b=null,m=!1,f=null,_=null,S=null,E=null,C=null,x=null,p=null,w=new zt(0,0,0),N=0,F=!1,y=null,L=null,Q=null,D=null,V=null;const ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let R=!1,q=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),R=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),R=q>=2);let U=null,H={};const J=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),X=new tn().fromArray(J),re=new tn().fromArray(Y);function we(P,ue,de,_e){const ye=new Uint8Array(4),Te=n.createTexture();n.bindTexture(P,Te),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<de;Xe++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(ue+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return Te}const Me={};Me[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),se(n.DEPTH_TEST),o.setFunc($s),ct(!1),wt(Bd),se(n.CULL_FACE),tt(Oa);function se(P){d[P]!==!0&&(n.enable(P),d[P]=!0)}function le(P){d[P]!==!1&&(n.disable(P),d[P]=!1)}function Ve(P,ue){return u[P]!==ue?(n.bindFramebuffer(P,ue),u[P]=ue,P===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ue),P===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function ge(P,ue){let de=v,_e=!1;if(P){de=g.get(ue),de===void 0&&(de=[],g.set(ue,de));const ye=P.textures;if(de.length!==ye.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,Xe=ye.length;Te<Xe;Te++)de[Te]=n.COLOR_ATTACHMENT0+Te;de.length=ye.length,_e=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,_e=!0);_e&&n.drawBuffers(de)}function Ie(P){return b!==P?(n.useProgram(P),b=P,!0):!1}const Ce={[Ia]:n.FUNC_ADD,[Uf]:n.FUNC_SUBTRACT,[Ff]:n.FUNC_REVERSE_SUBTRACT};Ce[kf]=n.MIN,Ce[Lf]=n.MAX;const ze={[Pf]:n.ZERO,[Ol]:n.ONE,[Nf]:n.SRC_COLOR,[gh]:n.SRC_ALPHA,[Hf]:n.SRC_ALPHA_SATURATE,[Gf]:n.DST_COLOR,[Of]:n.DST_ALPHA,[Qf]:n.ONE_MINUS_SRC_COLOR,[Kc]:n.ONE_MINUS_SRC_ALPHA,[Vf]:n.ONE_MINUS_DST_COLOR,[zf]:n.ONE_MINUS_DST_ALPHA,[Wf]:n.CONSTANT_COLOR,[Yf]:n.ONE_MINUS_CONSTANT_COLOR,[Xf]:n.CONSTANT_ALPHA,[Jf]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(P,ue,de,_e,ye,Te,Xe,pt,Be,$e){if(P===Oa){m===!0&&(le(n.BLEND),m=!1);return}if(m===!1&&(se(n.BLEND),m=!0),P!==mh){if(P!==f||$e!==F){if((_!==Ia||C!==Ia)&&(n.blendEquation(n.FUNC_ADD),_=Ia,C=Ia),$e)switch(P){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Td:n.blendFunc(n.ONE,n.ONE);break;case Rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ot("WebGLState: Invalid blending: ",P);break}else switch(P){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Td:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rd:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dd:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",P);break}S=null,E=null,x=null,p=null,w.set(0,0,0),N=0,f=P,F=$e}return}ye=ye||ue,Te=Te||de,Xe=Xe||_e,(ue!==_||ye!==C)&&(n.blendEquationSeparate(Ce[ue],Ce[ye]),_=ue,C=ye),(de!==S||_e!==E||Te!==x||Xe!==p)&&(n.blendFuncSeparate(ze[de],ze[_e],ze[Te],ze[Xe]),S=de,E=_e,x=Te,p=Xe),(pt.equals(w)===!1||Be!==N)&&(n.blendColor(pt.r,pt.g,pt.b,Be),w.copy(pt),N=Be),f=P,F=!1}function rt(P,ue){P.side===Bi?le(n.CULL_FACE):se(n.CULL_FACE);let de=P.side===Pn;ue&&(de=!de),ct(de),P.blending===Hs&&P.transparent===!1?tt(Oa):tt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);const _e=P.stencilWrite;r.setTest(_e),_e&&(r.setMask(P.stencilWriteMask),r.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),r.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(P){y!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),y=P)}function wt(P){P!==Rf?(se(n.CULL_FACE),P!==L&&(P===Bd?n.cullFace(n.BACK):P===Df?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),L=P}function qt(P){P!==Q&&(R&&n.lineWidth(P),Q=P)}function _t(P,ue,de){P?(se(n.POLYGON_OFFSET_FILL),(D!==ue||V!==de)&&(D=ue,V=de,o.getReversed()&&(ue=-ue,de=-de),n.polygonOffset(ue,de))):le(n.POLYGON_OFFSET_FILL)}function Jt(P){P?se(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function jt(P){P===void 0&&(P=n.TEXTURE0+ne-1),U!==P&&(n.activeTexture(P),U=P)}function Ht(P,ue,de){de===void 0&&(U===null?de=n.TEXTURE0+ne-1:de=U);let _e=H[de];_e===void 0&&(_e={type:void 0,texture:void 0},H[de]=_e),(_e.type!==P||_e.texture!==ue)&&(U!==de&&(n.activeTexture(de),U=de),n.bindTexture(P,ue||Me[P]),_e.type=P,_e.texture=ue)}function W(){const P=H[U];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function en(){try{n.compressedTexImage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function St(){try{n.compressedTexImage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function kt(){try{n.texSubImage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function Ue(){try{n.texSubImage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function Rt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function Ye(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function it(){try{n.texStorage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function k(){try{n.texStorage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function A(){try{n.texImage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function z(){try{n.texImage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function ie(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function $(P,ue){h[P]!==ue&&(n.pixelStorei(P,ue),h[P]=ue)}function fe(P){X.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),X.copy(P))}function ve(P){re.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),re.copy(P))}function ae(P,ue){let de=c.get(ue);de===void 0&&(de=new WeakMap,c.set(ue,de));let _e=de.get(P);_e===void 0&&(_e=n.getUniformBlockIndex(ue,P.name),n.uniformBlockBinding(ue,_e,_e),de.set(P,_e))}function oe(P,ue,de){const ye=c.get(ue).get(P);l[ye]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,de),l[ye]=de)}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},U=null,H={},u={},l={},g=new WeakMap,v=[],b=null,m=!1,f=null,_=null,S=null,E=null,C=null,x=null,p=null,w=new zt(0,0,0),N=0,F=!1,y=null,L=null,Q=null,D=null,V=null,X.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:se,disable:le,bindFramebuffer:Ve,drawBuffers:ge,useProgram:Ie,setBlending:tt,setMaterial:rt,setFlipSided:ct,setCullFace:wt,setLineWidth:qt,setPolygonOffset:_t,setScissorTest:Jt,activeTexture:jt,bindTexture:Ht,unbindTexture:W,compressedTexImage2D:en,compressedTexImage3D:St,texImage2D:A,texImage3D:z,pixelStorei:$,getParameter:ie,updateUBOMapping:ae,uniformBlockBinding:oe,texStorage2D:it,texStorage3D:k,texSubImage2D:kt,texSubImage3D:Ue,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ye,scissor:fe,viewport:ve,reset:ce}}function Xv(n,e,t,i,a,s,o){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,d=new WeakMap,h=new Set;let u;const g=new WeakMap,v=new Set,b=new FinalizationRegistry(k=>v.delete(k));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(k,A){return m?new OffscreenCanvas(k,A):to("canvas")}function _(k,A,z){let ie=1;const $=it(k);if(($.width>z||$.height>z)&&(ie=z/Math.max($.width,$.height)),ie<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const fe=Math.floor(ie*$.width),ve=Math.floor(ie*$.height);u===void 0&&(u=f(fe,ve));const ae=A?f(fe,ve):u;return ae.width=fe,ae.height=ve,ae.getContext("2d").drawImage(k,0,0,fe,ve),ut("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+fe+"x"+ve+")."),ae}else return"data"in k&&ut("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),k;return k}function S(k){return k.generateMipmaps}function E(k){n.generateMipmap(k)}function C(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(k,A,z,ie,$,fe=!1){if(k!==null){if(n[k]!==void 0)return n[k];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ve;ie&&(ve=e.get("EXT_texture_norm16"),ve||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=A;if(A===n.RED&&(z===n.FLOAT&&(ae=n.R32F),z===n.HALF_FLOAT&&(ae=n.R16F),z===n.UNSIGNED_BYTE&&(ae=n.R8),z===n.UNSIGNED_SHORT&&ve&&(ae=ve.R16_EXT),z===n.SHORT&&ve&&(ae=ve.R16_SNORM_EXT)),A===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(ae=n.R8UI),z===n.UNSIGNED_SHORT&&(ae=n.R16UI),z===n.UNSIGNED_INT&&(ae=n.R32UI),z===n.BYTE&&(ae=n.R8I),z===n.SHORT&&(ae=n.R16I),z===n.INT&&(ae=n.R32I)),A===n.RG&&(z===n.FLOAT&&(ae=n.RG32F),z===n.HALF_FLOAT&&(ae=n.RG16F),z===n.UNSIGNED_BYTE&&(ae=n.RG8),z===n.UNSIGNED_SHORT&&ve&&(ae=ve.RG16_EXT),z===n.SHORT&&ve&&(ae=ve.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(ae=n.RG8UI),z===n.UNSIGNED_SHORT&&(ae=n.RG16UI),z===n.UNSIGNED_INT&&(ae=n.RG32UI),z===n.BYTE&&(ae=n.RG8I),z===n.SHORT&&(ae=n.RG16I),z===n.INT&&(ae=n.RG32I)),A===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),z===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),z===n.UNSIGNED_INT&&(ae=n.RGB32UI),z===n.BYTE&&(ae=n.RGB8I),z===n.SHORT&&(ae=n.RGB16I),z===n.INT&&(ae=n.RGB32I)),A===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),z===n.UNSIGNED_INT&&(ae=n.RGBA32UI),z===n.BYTE&&(ae=n.RGBA8I),z===n.SHORT&&(ae=n.RGBA16I),z===n.INT&&(ae=n.RGBA32I)),A===n.RGB&&(z===n.UNSIGNED_SHORT&&ve&&(ae=ve.RGB16_EXT),z===n.SHORT&&ve&&(ae=ve.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),A===n.RGBA){const oe=fe?br:It.getTransfer($);z===n.FLOAT&&(ae=n.RGBA32F),z===n.HALF_FLOAT&&(ae=n.RGBA16F),z===n.UNSIGNED_BYTE&&(ae=oe===Vt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ve&&(ae=ve.RGBA16_EXT),z===n.SHORT&&ve&&(ae=ve.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function p(k,A){let z;return k?A===null||A===Qi||A===vs?z=n.DEPTH24_STENCIL8:A===Ti?z=n.DEPTH32F_STENCIL8:A===eo&&(z=n.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Qi||A===vs?z=n.DEPTH_COMPONENT24:A===Ti?z=n.DEPTH_COMPONENT32F:A===eo&&(z=n.DEPTH_COMPONENT16),z}function w(k,A){return S(k)===!0||k.isFramebufferTexture&&k.minFilter!==mn&&k.minFilter!==Un?Math.log2(Math.max(A.width,A.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?A.mipmaps.length:1}function N(k){const A=new WeakRef(k);i.get(k).__ref=A,v.add(A),b.register(k,A,A)}function F(k){const A=i.get(k).__ref;A!==void 0&&(v.delete(A),b.unregister(A))}function y(k){Q(k.target)}function L(k){D(k.target)}function Q(k){k.removeEventListener("dispose",y),F(k),ne(k),k.isVideoTexture&&d.delete(k),k.isHTMLTexture&&h.delete(k)}function D(k){k.removeEventListener("dispose",L),F(k),q(k)}function V(){for(const k of v){const A=k.deref();A!==void 0&&(A.isRenderTarget===!0?D(A):Q(A))}v.clear(),h.clear()}function ne(k){const A=i.get(k);if(A.__webglInit===void 0)return;const z=k.source,ie=g.get(z);if(ie){const $=ie[A.__cacheKey];$.usedTimes--,$.usedTimes===0&&R(k),Object.keys(ie).length===0&&g.delete(z)}i.remove(k)}function R(k){const A=i.get(k);n.deleteTexture(A.__webglTexture);const z=k.source,ie=g.get(z);delete ie[A.__cacheKey],o.memory.textures--}function q(k){const A=i.get(k);A.__depthDisposeCallback&&A.__depthDisposeCallback();const z=k.depthTexture;if(z&&z.renderTarget===k&&Q(z),k.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let fe=0;fe<A.__webglFramebuffer[$].length;fe++)n.deleteFramebuffer(A.__webglFramebuffer[$][fe]);else n.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)n.deleteFramebuffer(A.__webglFramebuffer[$]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ie=k.textures;for(let $=0,fe=ie.length;$<fe;$++){const ve=i.get(ie[$]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(ie[$])}i.remove(k)}let B=0;function U(){B=0}function H(){return B}function J(k){B=k}function Y(){const k=B;return k>=a.maxTextures&&ut("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+a.maxTextures),B+=1,k}function X(k){const A=[];return A.push(k.wrapS),A.push(k.wrapT),A.push(k.wrapR||0),A.push(k.magFilter),A.push(k.minFilter),A.push(k.anisotropy),A.push(k.internalFormat),A.push(k.format),A.push(k.type),A.push(k.generateMipmaps),A.push(k.mipmapsAutoUpdate),A.push(k.premultiplyAlpha),A.push(k.flipY),A.push(k.unpackAlignment),A.push(k.colorSpace),A.join()}function re(k,A){const z=i.get(k);if(k.isVideoTexture&&Rt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&z.__version!==k.version){const ie=k.image;if(ie===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(z,k,A);return}}else k.isExternalTexture&&(z.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+A)}function we(k,A){const z=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&z.__version!==k.version){rt(z,k,A);return}else k.isExternalTexture&&(z.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+A)}function Me(k,A){const z=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&z.__version!==k.version){rt(z,k,A);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+A)}function se(k,A){const z=i.get(k);if(k.version>0&&z.__version!==k.version){ct(z,k,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+A)}const le={[Ar]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[Jl]:n.MIRRORED_REPEAT},Ve={[mn]:n.NEAREST,[Zf]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[qr]:n.LINEAR_MIPMAP_NEAREST,[ga]:n.LINEAR_MIPMAP_LINEAR},ge={[tp]:n.NEVER,[kh]:n.ALWAYS,[np]:n.LESS,[Uh]:n.LEQUAL,[ip]:n.EQUAL,[Fh]:n.GEQUAL,[ap]:n.GREATER,[sp]:n.NOTEQUAL};function Ie(k,A){if(A.type===Ti&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Un||A.magFilter===qr||A.magFilter===go||A.magFilter===ga||A.minFilter===Un||A.minFilter===qr||A.minFilter===go||A.minFilter===ga)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,le[A.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,le[A.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,le[A.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,Ve[A.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,Ve[A.minFilter]),A.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,ge[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===mn||A.minFilter!==go&&A.minFilter!==ga||A.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ce(k,A){let z=!1;k.__webglInit===void 0&&(k.__webglInit=!0,A.addEventListener("dispose",y),N(A));const ie=A.source;let $=g.get(ie);$===void 0&&($={},g.set(ie,$));const fe=X(A);if(fe!==k.__cacheKey){$[fe]===void 0&&($[fe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),$[fe].usedTimes++;const ve=$[k.__cacheKey];ve!==void 0&&($[k.__cacheKey].usedTimes--,ve.usedTimes===0&&R(A)),k.__cacheKey=fe,k.__webglTexture=$[fe].texture}return z}function ze(k,A,z){return Math.floor(Math.floor(k/z)/A)}function tt(k,A,z,ie){const fe=k.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,z,ie,A.data);else{fe.sort((P,ue)=>P.start-ue.start);let ve=0;for(let P=1;P<fe.length;P++){const ue=fe[ve],de=fe[P],_e=ue.start+ue.count,ye=ze(de.start,A.width,4),Te=ze(ue.start,A.width,4);de.start<=_e+1&&ye===Te&&ze(de.start+de.count-1,A.width,4)===ye?ue.count=Math.max(ue.count,de.start+de.count-ue.start):(++ve,fe[ve]=de)}fe.length=ve+1;const ae=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let P=0,ue=fe.length;P<ue;P++){const de=fe[P],_e=Math.floor(de.start/4),ye=Math.ceil(de.count/4),Te=_e%A.width,Xe=Math.floor(_e/A.width),pt=ye,Be=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(n.TEXTURE_2D,0,Te,Xe,pt,Be,z,ie,A.data)}k.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ae),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function rt(k,A,z){let ie=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ie=n.TEXTURE_3D);const $=Ce(k,A),fe=A.source;t.bindTexture(ie,k.__webglTexture,n.TEXTURE0+z);const ve=i.get(fe);if(fe.version!==ve.__version||$===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Be=It.getPrimaries(It.workingColorSpace),$e=A.colorSpace===pa?null:It.getPrimaries(A.colorSpace),gt=A.colorSpace===pa||Be===$e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let oe=_(A.image,!1,a.maxTextureSize);oe=Ye(A,oe);const ce=s.convert(A.format,A.colorSpace),P=s.convert(A.type);let ue=x(A.internalFormat,ce,P,A.normalized,A.colorSpace,A.isVideoTexture);Ie(ie,A);let de;const _e=A.mipmaps,ye=A.isVideoTexture!==!0,Te=ve.__version===void 0||$===!0,Xe=fe.dataReady,pt=w(A,oe);if(A.isDepthTexture)ue=p(A.format===Aa,A.type),Te&&(ye?t.texStorage2D(n.TEXTURE_2D,1,ue,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,ue,oe.width,oe.height,0,ce,P,null));else if(A.isDataTexture)if(_e.length>0){ye&&Te&&t.texStorage2D(n.TEXTURE_2D,pt,ue,_e[0].width,_e[0].height);for(let Be=0,$e=_e.length;Be<$e;Be++)de=_e[Be],ye?Xe&&t.texSubImage2D(n.TEXTURE_2D,Be,0,0,de.width,de.height,ce,P,de.data):t.texImage2D(n.TEXTURE_2D,Be,ue,de.width,de.height,0,ce,P,de.data);A.generateMipmaps=!1}else ye?(Te&&t.texStorage2D(n.TEXTURE_2D,pt,ue,oe.width,oe.height),Xe&&tt(A,oe,ce,P)):t.texImage2D(n.TEXTURE_2D,0,ue,oe.width,oe.height,0,ce,P,oe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ye&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pt,ue,_e[0].width,_e[0].height,oe.depth);for(let Be=0,$e=_e.length;Be<$e;Be++)if(de=_e[Be],A.format!==Ri)if(ce!==null)if(ye){if(Xe)if(A.layerUpdates.size>0){const gt=o0(de.width,de.height,A.format,A.type);for(const I of A.layerUpdates){const Ae=de.data.subarray(I*gt/de.data.BYTES_PER_ELEMENT,(I+1)*gt/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Be,0,0,I,de.width,de.height,1,ce,Ae)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Be,0,0,0,de.width,de.height,oe.depth,ce,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Be,ue,de.width,de.height,oe.depth,0,de.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Be,0,0,0,de.width,de.height,oe.depth,ce,P,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Be,ue,de.width,de.height,oe.depth,0,ce,P,de.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ye&&Te&&t.texStorage2D(n.TEXTURE_2D,pt,ue,_e[0].width,_e[0].height);for(let Be=0,$e=_e.length;Be<$e;Be++)de=_e[Be],A.format!==Ri?ce!==null?ye?Xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,Be,0,0,de.width,de.height,ce,de.data):t.compressedTexImage2D(n.TEXTURE_2D,Be,ue,de.width,de.height,0,de.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Xe&&t.texSubImage2D(n.TEXTURE_2D,Be,0,0,de.width,de.height,ce,P,de.data):t.texImage2D(n.TEXTURE_2D,Be,ue,de.width,de.height,0,ce,P,de.data)}else if(A.isDataArrayTexture)if(ye){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pt,ue,oe.width,oe.height,oe.depth),Xe)if(A.layerUpdates.size>0){const Be=o0(oe.width,oe.height,A.format,A.type);for(const $e of A.layerUpdates){const gt=oe.data.subarray($e*Be/oe.data.BYTES_PER_ELEMENT,($e+1)*Be/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$e,oe.width,oe.height,1,ce,P,gt)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ce,P,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ue,oe.width,oe.height,oe.depth,0,ce,P,oe.data);else if(A.isData3DTexture)ye?(Te&&t.texStorage3D(n.TEXTURE_3D,pt,ue,oe.width,oe.height,oe.depth),Xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ce,P,oe.data)):t.texImage3D(n.TEXTURE_3D,0,ue,oe.width,oe.height,oe.depth,0,ce,P,oe.data);else if(A.isFramebufferTexture){if(Te)if(ye)t.texStorage2D(n.TEXTURE_2D,pt,ue,oe.width,oe.height);else{let Be=oe.width,$e=oe.height;for(let gt=0;gt<pt;gt++)t.texImage2D(n.TEXTURE_2D,gt,ue,Be,$e,0,ce,P,null),Be>>=1,$e>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const Be=n.canvas;if(Be.hasAttribute("layoutsubtree")||Be.setAttribute("layoutsubtree","true"),oe.parentNode!==Be){Be.appendChild(oe),h.add(A),Be.onpaint=$e=>{const gt=$e.changedElements;for(const I of h)gt.includes(I.image)&&(I.needsUpdate=!0)},Be.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{const gt=n.RGBA,I=n.RGBA,Ae=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,gt,I,Ae,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_e.length>0){if(ye&&Te){const Be=it(_e[0]);t.texStorage2D(n.TEXTURE_2D,pt,ue,Be.width,Be.height)}for(let Be=0,$e=_e.length;Be<$e;Be++)de=_e[Be],ye?Xe&&t.texSubImage2D(n.TEXTURE_2D,Be,0,0,ce,P,de):t.texImage2D(n.TEXTURE_2D,Be,ue,ce,P,de);A.generateMipmaps=!1}else if(ye){if(Te){const Be=it(oe);t.texStorage2D(n.TEXTURE_2D,pt,ue,Be.width,Be.height)}Xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,P,oe)}else t.texImage2D(n.TEXTURE_2D,0,ue,ce,P,oe);S(A)&&A.mipmapsAutoUpdate===!0&&E(ie),ve.__version=fe.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function ct(k,A,z){if(A.image.length!==6)return;const ie=Ce(k,A),$=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+z);const fe=i.get($);if($.version!==fe.__version||ie===!0){t.activeTexture(n.TEXTURE0+z);const ve=It.getPrimaries(It.workingColorSpace),ae=A.colorSpace===pa?null:It.getPrimaries(A.colorSpace),oe=A.colorSpace===pa||ve===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const ce=A.isCompressedTexture||A.image[0].isCompressedTexture,P=A.image[0]&&A.image[0].isDataTexture,ue=[];for(let I=0;I<6;I++)!ce&&!P?ue[I]=_(A.image[I],!0,a.maxCubemapSize):ue[I]=P?A.image[I].image:A.image[I],ue[I]=Ye(A,ue[I]);const de=ue[0],_e=s.convert(A.format,A.colorSpace),ye=s.convert(A.type);let Te=x(A.internalFormat,_e,ye,A.normalized,A.colorSpace);const Xe=A.isVideoTexture!==!0,pt=fe.__version===void 0||ie===!0,Be=$.dataReady;let $e=w(A,de);Ie(n.TEXTURE_CUBE_MAP,A);let gt;if(A.isDepthTexture){if(Te=p(A.format===Aa,A.type),pt)if(Xe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Te,de.width,de.height);else for(let I=0;I<6;I++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,Te,de.width,de.height,0,_e,ye,null)}else if(ce){Xe&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,Te,de.width,de.height);for(let I=0;I<6;I++){gt=ue[I].mipmaps;for(let Ae=0;Ae<gt.length;Ae++){const De=gt[Ae];A.format!==Ri?_e!==null?Xe?Be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae,0,0,De.width,De.height,_e,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae,Te,De.width,De.height,0,De.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae,0,0,De.width,De.height,_e,ye,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae,Te,De.width,De.height,0,_e,ye,De.data)}}}else{if(gt=A.mipmaps,Xe&&pt){gt.length>0&&$e++;const I=it(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,Te,I.width,I.height)}for(let I=0;I<6;I++)if(P){Xe?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,ue[I].width,ue[I].height,_e,ye,ue[I].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,Te,ue[I].width,ue[I].height,0,_e,ye,ue[I].data);for(let Ae=0;Ae<gt.length;Ae++){const Ke=gt[Ae].image[I].image;Xe?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae+1,0,0,Ke.width,Ke.height,_e,ye,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae+1,Te,Ke.width,Ke.height,0,_e,ye,Ke.data)}}else{Xe?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,_e,ye,ue[I]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,Te,_e,ye,ue[I]);for(let Ae=0;Ae<gt.length;Ae++){const De=gt[Ae];Xe?Be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae+1,0,0,_e,ye,De.image[I]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae+1,Te,_e,ye,De.image[I])}}}S(A)&&A.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),fe.__version=$.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function wt(k,A,z,ie,$,fe){const ve=s.convert(z.format,z.colorSpace),ae=s.convert(z.type),oe=x(z.internalFormat,ve,ae,z.normalized,z.colorSpace),ce=i.get(A),P=i.get(z);if(P.__renderTarget=A,!ce.__hasExternalTextures){const ue=Math.max(1,A.width>>fe),de=Math.max(1,A.height>>fe);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,fe,oe,ue,de,A.depth,0,ve,ae,null):t.texImage2D($,fe,oe,ue,de,0,ve,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),Ue(A)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,$,P.__webglTexture,0,kt(A)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,$,P.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(k,A,z){if(n.bindRenderbuffer(n.RENDERBUFFER,k),A.depthBuffer){const ie=A.depthTexture,$=ie&&ie.isDepthTexture?ie.type:null,fe=p(A.stencilBuffer,$),ve=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ue(A)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(A),fe,A.width,A.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(A),fe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,fe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,k)}else{const ie=A.textures;for(let $=0;$<ie.length;$++){const fe=ie[$],ve=s.convert(fe.format,fe.colorSpace),ae=s.convert(fe.type),oe=x(fe.internalFormat,ve,ae,fe.normalized,fe.colorSpace);Ue(A)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(A),oe,A.width,A.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(A),oe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,oe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _t(k,A,z){const ie=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=i.get(A.depthTexture);$.__renderTarget=A;const fe=ie?A.depthTexture.image[0]:A.depthTexture.image;(!$.__webglTexture||fe.width!==A.width||fe.height!==A.height)&&(fe.width=A.width,fe.height=A.height,A.depthTexture.needsUpdate=!0),ie?se(A.depthTexture,0):re(A.depthTexture,0);const ve=$.__webglTexture,ae=kt(A),oe=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ce=A.depthTexture.format===Aa?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===wa)Ue(A)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,oe,ve,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,ce,oe,ve,0);else if(A.depthTexture.format===Aa)Ue(A)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,oe,ve,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,ce,oe,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(k){const A=i.get(k),z=k.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==k.depthTexture){const ie=k.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ie){const $=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ie.removeEventListener("dispose",$)};ie.addEventListener("dispose",$),A.__depthDisposeCallback=$}A.__boundDepthTexture=ie}if(k.depthTexture&&!A.__autoAllocateDepthBuffer)if(z)for(let ie=0;ie<6;ie++)_t(A.__webglFramebuffer[ie],k,ie);else k.texture.mipmaps.length>0?_t(A.__webglFramebuffer[0],k,0):_t(A.__webglFramebuffer,k,0);else if(z){A.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ie]),A.__webglDepthbuffer[ie]===void 0)A.__webglDepthbuffer[ie]=n.createRenderbuffer(),qt(A.__webglDepthbuffer[ie],k,!1);else{const $=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=A.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,fe)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),qt(A.__webglDepthbuffer,k,!1);else{const $=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(k,A,z){const ie=i.get(k);A!==void 0&&wt(ie.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Jt(k)}function Ht(k){const A=k.texture,z=i.get(k),ie=i.get(A);k.addEventListener("dispose",L),N(k);const $=k.textures,fe=k.isWebGLCubeRenderTarget===!0,ve=$.length>1;if(ve||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=A.version,o.memory.textures++),fe){z.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(A.mipmaps.length>0){z.__webglFramebuffer[ae]=[];for(let oe=0;oe<A.mipmaps.length;oe++)z.__webglFramebuffer[ae][oe]=n.createFramebuffer()}else z.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(A.mipmaps.length>0){z.__webglFramebuffer=[];for(let ae=0;ae<A.mipmaps.length;ae++)z.__webglFramebuffer[ae]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ve)for(let ae=0,oe=$.length;ae<oe;ae++){const ce=i.get($[ae]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(k.samples>0&&Ue(k)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ae=0;ae<$.length;ae++){const oe=$[ae];z.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ae]);const ce=s.convert(oe.format,oe.colorSpace),P=s.convert(oe.type),ue=x(oe.internalFormat,ce,P,oe.normalized,oe.colorSpace,k.isXRRenderTarget===!0),de=kt(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,ue,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,z.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(z.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),Ie(n.TEXTURE_CUBE_MAP,A);for(let ae=0;ae<6;ae++)if(A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)wt(z.__webglFramebuffer[ae][oe],k,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,oe);else wt(z.__webglFramebuffer[ae],k,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);S(A)?E(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ae=0,oe=$.length;ae<oe;ae++){const ce=$[ae],P=i.get(ce);let ue=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ue=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,P.__webglTexture),Ie(ue,ce),wt(z.__webglFramebuffer,k,ce,n.COLOR_ATTACHMENT0+ae,ue,0),S(ce)&&E(ue)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ae=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,ie.__webglTexture),Ie(ae,A),A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)wt(z.__webglFramebuffer[oe],k,A,n.COLOR_ATTACHMENT0,ae,oe);else wt(z.__webglFramebuffer,k,A,n.COLOR_ATTACHMENT0,ae,0);S(A)?E(ae):A.mipmaps.length>0&&n.texParameteri(ae,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&Jt(k)}function W(k){const A=k.textures;for(let z=0,ie=A.length;z<ie;z++){const $=A[z];if(S($)&&$.mipmapsAutoUpdate===!0){const fe=C(k),ve=i.get($).__webglTexture;t.bindTexture(fe,ve),E(fe),t.unbindTexture()}}}const en=[];function St(k){if(k.samples>0){if(Ue(k)===!1){const A=k.textures,z=k.width,ie=k.height;let $=n.COLOR_BUFFER_BIT;const fe=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(k),ae=A.length>1;if(ae)for(let ce=0;ce<A.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ce=0;ce<A.length;ce++){if(k.resolveDepthBuffer&&(k.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[ce]);const P=i.get(A[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,z,ie,0,0,z,ie,$,n.NEAREST),l===!0&&(en.length=0,en.push(n.COLOR_ATTACHMENT0+ce),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&en.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,en))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let ce=0;ce<A.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,ve.__webglColorRenderbuffer[ce]);const P=i.get(A[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){const A=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function kt(k){return Math.min(a.maxSamples,k.samples)}function Ue(k){const A=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Rt(k){const A=o.render.frame;d.get(k)!==A&&(d.set(k,A),k.update())}function Ye(k,A){const z=k.colorSpace,ie=k.format,$=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||z!==wr&&z!==pa&&(It.getTransfer(z)===Vt?(ie!==Ri||$!==si)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",z)),A}function it(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=U,this.getTextureUnits=H,this.setTextureUnits=J,this.setTexture2D=re,this.setTexture2DArray=we,this.setTexture3D=Me,this.setTextureCube=se,this.rebindTextures=jt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Ue,this.dispose=V}function Jv(n,e){function t(i,a=pa){let s;const o=It.getTransfer(a);if(i===si)return n.UNSIGNED_BYTE;if(i===Zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Th)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yh)return n.BYTE;if(i===Ch)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===qc)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===Oi)return n.HALF_FLOAT;if(i===Rh)return n.ALPHA;if(i===Dh)return n.RGB;if(i===Ri)return n.RGBA;if(i===wa)return n.DEPTH_COMPONENT;if(i===Aa)return n.DEPTH_STENCIL;if(i===Ih)return n.RED;if(i===jc)return n.RED_INTEGER;if(i===Va)return n.RG;if(i===ed)return n.RG_INTEGER;if(i===td)return n.RGBA_INTEGER;if(i===tr||i===nr||i===ir||i===ar)if(o===Vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===tr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ar)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===tr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ir)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ar)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kl||i===ql||i===Zl||i===$l)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Kl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ql)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$l)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===ec||i===tc||i===nc||i===ic||i===vr||i===ac)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===jl||i===ec)return o===Vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===tc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===nc)return s.COMPRESSED_R11_EAC;if(i===ic)return s.COMPRESSED_SIGNED_R11_EAC;if(i===vr)return s.COMPRESSED_RG11_EAC;if(i===ac)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sc||i===oc||i===rc||i===lc||i===cc||i===dc||i===hc||i===uc||i===fc||i===pc||i===mc||i===gc||i===Ac||i===vc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===sc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ac)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xc||i===wc||i===bc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===xc)return o===Vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mc||i===Ec||i===xr||i===_c)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Mc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ec)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Zv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new qh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ba({vertexShader:Kv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new En(new Or(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $v extends Ya{constructor(e,t){super();const i=this;let a=null,s=1,o=null,r="local-floor",l=1,c=null,d=null,h=null,u=null,g=null,v=null;const b=typeof XRWebGLBinding<"u",m=new Zv,f={},_=t.getContextAttributes();let S=null,E=null;const C=[],x=[],p=new xt;let w=null,N=null;const F=new mi;F.viewport=new tn;const y=new mi;y.viewport=new tn;const L=[F,y],Q=new dm;let D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let re=C[X];return re===void 0&&(re=new il,C[X]=re),re.getTargetRaySpace()},this.getControllerGrip=function(X){let re=C[X];return re===void 0&&(re=new il,C[X]=re),re.getGripSpace()},this.getHand=function(X){let re=C[X];return re===void 0&&(re=new il,C[X]=re),re.getHandSpace()};function ne(X){const re=x.indexOf(X.inputSource);if(re===-1)return;const we=C[re];we!==void 0&&(we.update(X.inputSource,X.frame,c||o),we.dispatchEvent({type:X.type,data:X.inputSource}))}function R(){a.removeEventListener("select",ne),a.removeEventListener("selectstart",ne),a.removeEventListener("selectend",ne),a.removeEventListener("squeeze",ne),a.removeEventListener("squeezestart",ne),a.removeEventListener("squeezeend",ne),a.removeEventListener("end",R),a.removeEventListener("inputsourceschange",q);for(let X=0;X<C.length;X++){const re=x[X];re!==null&&(x[X]=null,C[X].disconnect(re))}D=null,V=null,m.reset();for(const X in f)delete f[X];if(e.setRenderTarget(S),g=null,u=null,h=null,a=null,E=null,Y.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(p.width,p.height,!1),N!==null){const X=N.camera;X.fov=N.fov,X.zoom=N.zoom,X.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){r=X,i.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(a,t)),h},this.getFrame=function(){return v},this.getSession=function(){return a},this.setSession=async function(X){if(a=X,a!==null){if(S=e.getRenderTarget(),a.addEventListener("select",ne),a.addEventListener("selectstart",ne),a.addEventListener("selectend",ne),a.addEventListener("squeeze",ne),a.addEventListener("squeezestart",ne),a.addEventListener("squeezeend",ne),a.addEventListener("end",R),a.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Me=null,se=null;_.depth&&(se=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=_.stencil?Aa:wa,Me=_.stencil?vs:Qi);const le={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(le),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Ii(u.textureWidth,u.textureHeight,{format:Ri,type:si,depthTexture:new xs(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const we={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(a,t,we),a.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Ii(g.framebufferWidth,g.framebufferHeight,{format:Ri,type:si,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await a.requestReferenceSpace(r),Y.setContext(a),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(X){for(let re=0;re<X.removed.length;re++){const we=X.removed[re],Me=x.indexOf(we);Me>=0&&(x[Me]=null,C[Me].disconnect(we))}for(let re=0;re<X.added.length;re++){const we=X.added[re];let Me=x.indexOf(we);if(Me===-1){for(let le=0;le<C.length;le++)if(le>=x.length){x.push(we),Me=le;break}else if(x[le]===null){x[le]=we,Me=le;break}if(Me===-1)break}const se=C[Me];se&&se.connect(we)}}function B(X,re){re===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(re.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(a===null)return;let re=X.near,we=X.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(we=m.depthFar)),Q.near=y.near=F.near=re,Q.far=y.far=F.far=we,(D!==Q.near||V!==Q.far)&&(a.updateRenderState({depthNear:Q.near,depthFar:Q.far}),D=Q.near,V=Q.far),Q.layers.mask=X.layers.mask|6,F.layers.mask=Q.layers.mask&-5,y.layers.mask=Q.layers.mask&-3;const Me=X.parent,se=Q.cameras;B(Q,Me);for(let le=0;le<se.length;le++)B(se[le],Me);Q.projectionMatrix.copy(F.projectionMatrix),Q.projectionMatrixInverse.copy(F.projectionMatrixInverse),N===null&&X.isPerspectiveCamera&&(N={camera:X,fov:X.fov,zoom:X.zoom}),U(X,Q,Me)};function U(X,re,we){we===null?X.matrix.copy(re.matrixWorld):(X.matrix.copy(we.matrixWorld),X.matrix.invert(),X.matrix.multiply(re.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=no*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Q)},this.getCameraTexture=function(X){return f[X]};let H=null;function J(X,re){if(d=re.getViewerPose(c||o),v=re,d!==null){const we=d.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let Me=!1;we.length!==Q.cameras.length&&(Q.cameras.length=0,Me=!0);for(let ge=0;ge<we.length;ge++){const Ie=we[ge];let Ce=null;if(g!==null)Ce=g.getViewport(Ie);else{const tt=h.getViewSubImage(u,Ie);Ce=tt.viewport,ge===0&&(e.setRenderTargetTextures(E,tt.colorTexture,tt.depthStencilTexture),e.setRenderTarget(E))}let ze=L[ge];ze===void 0&&(ze=new mi,ze.layers.enable(ge),ze.viewport=new tn,L[ge]=ze),ze.matrix.fromArray(Ie.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ie.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),ge===0&&(Q.matrix.copy(ze.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Me===!0&&Q.cameras.push(ze)}const se=a.enabledFeatures;if(se&&se.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&b){h=i.getBinding();const ge=h.getDepthInformation(we[0]);ge&&ge.isValid&&ge.texture&&m.init(ge,a.renderState)}if(se&&se.includes("camera-access")&&b){e.state.unbindTexture(),h=i.getBinding();for(let ge=0;ge<we.length;ge++){const Ie=we[ge].camera;if(Ie){let Ce=f[Ie];Ce||(Ce=new qh,f[Ie]=Ce);const ze=h.getCameraImage(Ie);Ce.sourceTexture=ze}}}}for(let we=0;we<C.length;we++){const Me=x[we],se=C[we];Me!==null&&se!==void 0&&se.update(Me,re,c||o)}H&&H(X,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),v=null}const Y=new jh;Y.setAnimationLoop(J),this.setAnimationLoop=function(X){H=X},this.dispose=function(){}}}const jv=new Xt,cu=new vt;cu.set(-1,0,0,0,1,0,0,0,1);function ex(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Zh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,_,S,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(m,f):f.isMeshLambertMaterial?(s(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),d(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&g(m,f,E)):f.isMeshMatcapMaterial?(s(m,f),v(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),b(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&r(m,f)):f.isPointsMaterial?l(m,f,_,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Pn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Pn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const _=e.get(f),S=_.envMap,E=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(jv.makeRotationFromEuler(E)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(cu),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function r(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,_,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function g(m,f,_){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Pn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){const _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function tx(n,e,t,i){let a={},s={};function o(_,S){const E=S.program;i.uniformBlockBinding(_,E,a[_.id])}function r(_,S){let E=a[_.id];E===void 0&&(v(_),E=l(_),a[_.id]=E,_.addEventListener("dispose",m));const C=S.program;i.updateUBOMapping(_,C);const x=e.render.frame;s[_.id]!==x&&(c(_),s[_.id]=x)}function l(_){const S=n.createBuffer(),E=_.__size,C=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,E,C),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(_){const S=a[_.id],E=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let x=0,p=E.length;x<p;x++){const w=E[x];if(Array.isArray(w))for(let N=0,F=w.length;N<F;N++)d(w[N],x,N,C);else d(w,x,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,S,E,C){if(u(_,S,E,C)===!0){const x=_.__offset,p=_.value;if(Array.isArray(p)){let w=0;for(let N=0;N<p.length;N++){const F=p[N],y=b(F,!0);h(F,_.__data,w),w+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,_.__data)}}function h(_,S,E){typeof _=="number"||typeof _=="boolean"?S[E]=_:_.isMatrix3?(S[E]=_.elements[0],S[E+1]=_.elements[1],S[E+2]=_.elements[2],S[E+3]=0,S[E+4]=_.elements[3],S[E+5]=_.elements[4],S[E+6]=_.elements[5],S[E+7]=0,S[E+8]=_.elements[6],S[E+9]=_.elements[7],S[E+10]=_.elements[8],S[E+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-E),E):_.toArray(S,E)}function u(_,S,E,C){const x=_.value,p=S+"_"+E;if(Array.isArray(x)){C[p]===void 0&&(C[p]=[]);const w=C[p];let N=!1;for(let F=0;F<x.length;F++)g(x[F],w,F)===!0&&(N=!0);return N}return g(x,C,p)}function g(_,S,E){if(S[E]===void 0)return typeof _=="number"||typeof _=="boolean"?S[E]=_:ArrayBuffer.isView(_)?S[E]=_.slice():S[E]=_.clone(),!0;{const C=S[E];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return S[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function v(_){const S=_.uniforms;let E=0;const C=16;for(let p=0,w=S.length;p<w;p++){const N=Array.isArray(S[p])?S[p]:[S[p]];for(let F=0,y=N.length;F<y;F++){const L=N[F],Q=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(S[p])||Array.isArray(L.value);let V=E;for(let R=0,q=Q.length;R<q;R++){const B=Q[R],U=b(B,D),H=E%C,J=H%U.boundary,Y=H+J;E+=J,Y!==0&&C-Y<U.storage&&(E+=C-Y),R===0&&(V=E),E+=U.storage}const ne=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new ne((E-V)/Float32Array.BYTES_PER_ELEMENT),L.__offset=V}}const x=E%C;return x>0&&(E+=C-x),_.__size=E,_.__cache={},this}function b(_,S){const E={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(E.boundary=4,E.storage=4):_.isVector2?(E.boundary=8,E.storage=8):_.isVector3||_.isColor?(E.boundary=16,E.storage=12):_.isVector4?(E.boundary=16,E.storage=16):_.isMatrix3?(E.boundary=16,E.storage=48):_.isMatrix4?(E.boundary=16,E.storage=64):_.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(E.boundary=16,E.storage=_.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(_){const S=_.target;S.removeEventListener("dispose",m),n.deleteBuffer(a[S.id]),delete a[S.id],delete s[S.id]}function f(){for(const _ in a)n.deleteBuffer(a[_]);a={},s={}}return{bind:o,update:r,dispose:f}}const nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ei=null;function ix(){return Ei===null&&(Ei=new Xh(nx,16,16,Va,Oi),Ei.name="DFG_LUT",Ei.minFilter=Un,Ei.magFilter=Un,Ei.wrapS=$i,Ei.wrapT=$i,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}class ax{constructor(e={}){const{canvas:t=lp(),context:i=null,depth:a=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:g=si}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;const b=g,m=new Set([td,ed,jc]),f=new Set([si,Qi,eo,vs,Zc,$c]),_=new Uint32Array(4),S=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let C=null,x=null;const p=[],w=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let y=!1,L=null,Q=null,D=null,V=null;this._outputColorSpace=ti;let ne=0,R=0,q=null,B=-1,U=null;const H=new tn,J=new tn;let Y=null;const X=new zt(0);let re=0,we=t.width,Me=t.height,se=1,le=null,Ve=null;const ge=new tn(0,0,we,Me),Ie=new tn(0,0,we,Me);let Ce=!1;const ze=new io,tt=new sd;let rt=!1,ct=!1;const wt=new Xt,qt=new Z,_t=new tn,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function Ht(){return q===null?se:1}let W=i;function en(M,G){return t.getContext(M,G)}let St,kt,Ue,Rt,Ye,it,k,A,z,ie,$,fe,ve,ae,oe,ce,P,ue,de,_e,ye,Te,Xe;try{const M={alpha:!0,depth:a,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jc}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",I,!1),W===null){const G="webgl2";if(W=en(G,M),W===null)throw en(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(M){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",I,!1),Ot("WebGLRenderer: "+M.message),M}function pt(){St=new r1(W),St.init(),ye=new Jv(W,St),kt=new qA(W,St,e,ye),Ue=new Yv(W,St),kt.reversedDepthBuffer&&u&&Ue.buffers.depth.setReversed(!0),Q=W.createFramebuffer(),D=W.createFramebuffer(),V=W.createFramebuffer(),Rt=new d1(W),Ye=new Iv,it=new Xv(W,St,Ue,Ye,kt,ye,Rt),k=new o1(F),A=new um(W),Te=new JA(W,A),z=new l1(W,A,Rt,Te),ie=new u1(W,z,A,Te,Rt),ue=new h1(W,kt,it),oe=new ZA(Ye),$=new Dv(F,k,St,kt,Te,oe),fe=new ex(F,Ye),ve=new Fv,ae=new Ov(St),P=new XA(F,k,Ue,ie,v,l),ce=new Wv(F,ie,kt),Xe=new tx(W,Rt,kt,Ue),de=new KA(W,St,Rt),_e=new c1(W,St,Rt),Rt.programs=$.programs,F.capabilities=kt,F.extensions=St,F.properties=Ye,F.renderLists=ve,F.shadowMap=ce,F.state=Ue,F.info=Rt}b!==si&&(N=new p1(b,t.width,t.height,r,a,s));const Be=new $v(F,W);this.xr=Be,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const M=St.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=St.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(M){M!==void 0&&(se=M,this.setSize(we,Me,!1))},this.getSize=function(M){return M.set(we,Me)},this.setSize=function(M,G,te=!0){if(Be.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}we=M,Me=G,t.width=Math.floor(M*se),t.height=Math.floor(G*se),te===!0&&(t.style.width=M+"px",t.style.height=G+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,M,G)},this.getDrawingBufferSize=function(M){return M.set(we*se,Me*se).floor()},this.setDrawingBufferSize=function(M,G,te){we=M,Me=G,se=te,t.width=Math.floor(M*te),t.height=Math.floor(G*te),this.setViewport(0,0,M,G)},this.setEffects=function(M){if(b===si){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let G=0;G<M.length;G++)if(M[G].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(H)},this.getViewport=function(M){return M.copy(ge)},this.setViewport=function(M,G,te,j){M.isVector4?ge.set(M.x,M.y,M.z,M.w):ge.set(M,G,te,j),Ue.viewport(H.copy(ge).multiplyScalar(Ht()).round())},this.getScissor=function(M){return M.copy(Ie)},this.setScissor=function(M,G,te,j){M.isVector4?Ie.set(M.x,M.y,M.z,M.w):Ie.set(M,G,te,j),Ue.scissor(J.copy(Ie).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(M){Ue.setScissorTest(Ce=M)},this.setOpaqueSort=function(M){le=M},this.setTransparentSort=function(M){Ve=M},this.getClearColor=function(M){return M.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(M=!0,G=!0,te=!0){let j=0;if(M){let ee=!1;if(q!==null){const Fe=q.texture.format;ee=m.has(Fe)}if(ee){const Fe=q.texture.type,Ze=f.has(Fe),Pe=P.getClearColor(),He=P.getClearAlpha(),Je=Pe.r,at=Pe.g,yt=Pe.b;Ze?(_[0]=Je,_[1]=at,_[2]=yt,_[3]=He,W.clearBufferuiv(W.COLOR,0,_)):(S[0]=Je,S[1]=at,S[2]=yt,S[3]=He,W.clearBufferiv(W.COLOR,0,S))}else j|=W.COLOR_BUFFER_BIT}G&&(j|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(j|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&W.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),L=M},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",I,!1),P.dispose(),ve.dispose(),ae.dispose(),it.dispose(),Ye.dispose(),k.dispose(),ie.dispose(),z.dispose(),Te.dispose(),Xe.dispose(),$.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",ft),Be.removeEventListener("sessionend",O),K.stop()};function $e(M){M.preventDefault(),kd("WebGLRenderer: Context Lost."),y=!0}function gt(){kd("WebGLRenderer: Context Restored."),y=!1;const M=Rt.autoReset,G=ce.enabled,te=ce.autoUpdate,j=ce.needsUpdate,ee=ce.type;pt(),Rt.autoReset=M,ce.enabled=G,ce.autoUpdate=te,ce.needsUpdate=j,ce.type=ee}function I(M){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ae(M){const G=M.target;G.removeEventListener("dispose",Ae),De(G)}function De(M){Ke(M),Ye.remove(M)}function Ke(M){const G=Ye.get(M).programs;G!==void 0&&(G.forEach(function(te){$.releaseProgram(te)}),M.isShaderMaterial&&$.releaseShaderCache(M))}this.renderBufferDirect=function(M,G,te,j,ee,Fe){G===null&&(G=Jt);const Ze=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Pe=st(M,G,te,j,ee);Ue.setMaterial(j,Ze);let He=te.index,Je=1;if(j.wireframe===!0){if(He=z.getWireframeAttribute(te),He===void 0)return;Je=2}const at=te.drawRange,yt=te.attributes.position;let qe=at.start*Je,Ct=(at.start+at.count)*Je;Fe!==null&&(qe=Math.max(qe,Fe.start*Je),Ct=Math.min(Ct,(Fe.start+Fe.count)*Je)),He!==null?(qe=Math.max(qe,0),Ct=Math.min(Ct,He.count)):yt!=null&&(qe=Math.max(qe,0),Ct=Math.min(Ct,yt.count));const Zt=Ct-qe;if(Zt<0||Zt===1/0)return;Te.setup(ee,j,Pe,te,He);let Gt,Yt=de;if(He!==null&&(Gt=A.get(He),Yt=_e,Yt.setIndex(Gt)),ee.isMesh)j.wireframe===!0?(Ue.setLineWidth(j.wireframeLinewidth*Ht()),Yt.setMode(W.LINES)):Yt.setMode(W.TRIANGLES);else if(ee.isLine){let An=j.linewidth;An===void 0&&(An=1),Ue.setLineWidth(An*Ht()),ee.isLineSegments?Yt.setMode(W.LINES):ee.isLineLoop?Yt.setMode(W.LINE_LOOP):Yt.setMode(W.LINE_STRIP)}else ee.isPoints?Yt.setMode(W.POINTS):ee.isSprite&&Yt.setMode(W.TRIANGLES);if(ee.isBatchedMesh)if(St.get("WEBGL_multi_draw"))Yt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const An=ee._multiDrawStarts,je=ee._multiDrawCounts,Cn=ee._multiDrawCount,Qt=He?A.get(He).bytesPerElement:1,_a=Ye.get(j).currentProgram.getUniforms();for(let vn=0;vn<Cn;vn++)_a.setValue(W,"_gl_DrawID",vn),Yt.render(An[vn]/Qt,je[vn])}else if(ee.isInstancedMesh)Yt.renderInstances(qe,Zt,ee.count);else if(te.isInstancedBufferGeometry){const An=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,je=Math.min(te.instanceCount,An);Yt.renderInstances(qe,Zt,je)}else Yt.render(qe,Zt)};function Le(M,G,te,j){L!==null&&M.isNodeMaterial&&L.setObject(j,M),rt===!0&&oe.setState(M,te,!1),M.transparent===!0&&M.side===Bi&&M.forceSinglePass===!1?(M.side=Pn,M.needsUpdate=!0,me(M,G,j),M.side=Ga,M.needsUpdate=!0,me(M,G,j),M.side=Bi):me(M,G,j)}this.compile=function(M,G,te=null){te===null&&(te=M),L!==null&&L.renderStart(M,G,te),x=ae.get(te),x.init(G),w.push(x),te.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(x.pushLight(ee),ee.castShadow&&x.pushShadow(ee))}),M!==te&&M.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(x.pushLight(ee),ee.castShadow&&x.pushShadow(ee))}),x.setupLights(),L!==null&&L.updateLights(x.state.lightsArray),ct=this.localClippingEnabled,rt=oe.init(this.clippingPlanes,ct),rt===!0&&oe.setGlobalState(this.clippingPlanes,G),L!==null&&ce.render(x.state.shadowsArray,te,G);const j=new Set;return M.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Fe=ee.material;if(Fe)if(Array.isArray(Fe))for(let Ze=0;Ze<Fe.length;Ze++){const Pe=Fe[Ze];Le(Pe,te,G,ee),j.add(Pe)}else Le(Fe,te,G,ee),j.add(Fe)}),x=w.pop(),L!==null&&L.renderEnd(),j},this.compileAsync=function(M,G,te=null){const j=this.compile(M,G,te);return new Promise(ee=>{function Fe(){if(j.forEach(function(Ze){const He=Ye.get(Ze).currentProgram;(He===void 0||He.isReady())&&j.delete(Ze)}),j.size===0){ee(M);return}setTimeout(Fe,10)}St.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let ot=null;function mt(M){ot&&ot(M)}function ft(){K.stop()}function O(){K.start()}const K=new jh;K.setAnimationLoop(mt),typeof self<"u"&&K.setContext(self),this.setAnimationLoop=function(M){ot=M,Be.setAnimationLoop(M),M===null?K.stop():K.start()},Be.addEventListener("sessionstart",ft),Be.addEventListener("sessionend",O),this.render=function(M,G){if(G!==void 0&&G.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;L!==null&&L.renderStart(M,G);const te=Be.enabled===!0&&Be.isPresenting===!0,j=N!==null&&(q===null||te)&&N.begin(F,q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(G),G=Be.getCamera()),M.isScene===!0&&M.onBeforeRender(F,M,G,q),x=ae.get(M,w.length),x.init(G),x.state.textureUnits=it.getTextureUnits(),w.push(x),wt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?tt.setFromArrayCamera(G):ze.setFromProjectionMatrix(wt,Ai,G.reversedDepth),ct=this.localClippingEnabled,rt=oe.init(this.clippingPlanes,ct),C=ve.get(M,p.length),C.init(),p.push(C),this.info.render.frame++,Be.enabled===!0&&Be.isPresenting===!0){const Ze=F.xr.getDepthSensingMesh();Ze!==null&&pe(Ze,G,-1/0,F.sortObjects)}pe(M,G,0,F.sortObjects),C.finish(),L!==null&&L.updateLights(x.state.lightsArray),F.sortObjects===!0&&C.sort(le,Ve),jt=Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1,jt&&P.addToRenderList(C,M),this.info.autoReset===!0&&this.info.reset(),rt===!0&&oe.beginShadows();const ee=x.state.shadowsArray;if(ce.render(ee,M,G),rt===!0&&oe.endShadows(),(j&&N.hasRenderPass())===!1){const Ze=C.opaque,Pe=C.transmissive;if(x.setupLights(),G.isArrayCamera){const He=G.cameras;if(Pe.length>0)for(let Je=0,at=He.length;Je<at;Je++){const yt=He[Je];xe(Ze,Pe,M,yt)}jt&&P.render(M);for(let Je=0,at=He.length;Je<at;Je++){const yt=He[Je];Re(C,M,yt,yt.viewport)}}else Pe.length>0&&xe(Ze,Pe,M,G),jt&&P.render(M),Re(C,M,G)}q!==null&&R===0&&(it.updateMultisampleRenderTarget(q),it.updateRenderTargetMipmap(q)),j&&N.end(F),M.isScene===!0&&M.onAfterRender(F,M,G),Te.resetDefaultState(),B=-1,U=null,w.pop(),w.length>0?(x=w[w.length-1],it.setTextureUnits(x.state.textureUnits),rt===!0&&oe.setGlobalState(F.clippingPlanes,x.state.camera)):x=null,p.pop(),p.length>0?C=p[p.length-1]:C=null,L!==null&&L.renderEnd()};function pe(M,G,te,j){if(M.visible===!1)return;if(M.layers.test(G.layers)){if(M.isGroup)te=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(G);else if(M.isLight)x.pushLight(M),M.castShadow&&x.pushShadow(M);else if(M.isSprite){const Ze=G.isArrayCamera?tt:ze;if(!M.frustumCulled||M.intersectsFrustum(Ze)){j&&_t.setFromMatrixPosition(M.matrixWorld).applyMatrix4(wt);const Pe=ie.update(M),He=M.material;He.visible&&C.push(M,Pe,He,te,_t.z,null,G)}}else if(M.isMesh||M.isLine||M.isPoints){const Ze=G.isArrayCamera?tt:ze;if(!M.frustumCulled||M.intersectsFrustum(Ze)){const Pe=ie.update(M),He=M.material;if(j&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),_t.copy(M.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),_t.copy(Pe.boundingSphere.center)),_t.applyMatrix4(M.matrixWorld).applyMatrix4(wt)),Array.isArray(He)){const Je=Pe.groups;for(let at=0,yt=Je.length;at<yt;at++){const qe=Je[at],Ct=He[qe.materialIndex];Ct&&Ct.visible&&C.push(M,Pe,Ct,te,_t.z,qe,G)}}else He.visible&&C.push(M,Pe,He,te,_t.z,null,G)}}}const Fe=M.children;for(let Ze=0,Pe=Fe.length;Ze<Pe;Ze++)pe(Fe[Ze],G,te,j)}function Re(M,G,te,j){const{opaque:ee,transmissive:Fe,transparent:Ze}=M;x.setupLightsView(te),rt===!0&&oe.setGlobalState(F.clippingPlanes,te),j&&Ue.viewport(H.copy(j)),ee.length>0&&be(ee,G,te),Fe.length>0&&be(Fe,G,te),Ze.length>0&&be(Ze,G,te),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function xe(M,G,te,j){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[j.id]===void 0){const qe=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[j.id]=new Ii(1,1,{generateMipmaps:!0,type:qe?Oi:si,minFilter:ga,samples:Math.max(4,kt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}const Fe=x.state.transmissionRenderTarget[j.id],Ze=j.viewport||H;Fe.setSize(Ze.z*F.transmissionResolutionScale,Ze.w*F.transmissionResolutionScale);const Pe=F.getRenderTarget(),He=F.getActiveCubeFace(),Je=F.getActiveMipmapLevel();F.setRenderTarget(Fe),F.getClearColor(X),re=F.getClearAlpha(),re<1&&F.setClearColor(16777215,.5),F.clear(),jt&&P.render(te);const at=F.toneMapping;F.toneMapping=ji;const yt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),x.setupLightsView(j),rt===!0&&oe.setGlobalState(F.clippingPlanes,j),be(M,te,j),it.updateMultisampleRenderTarget(Fe),it.updateRenderTargetMipmap(Fe),St.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Ct=0,Zt=G.length;Ct<Zt;Ct++){const Gt=G[Ct],{object:Yt,geometry:An,material:je,group:Cn}=Gt;if(je.side===Bi&&Yt.layers.test(j.layers)){const Qt=je.side;je.side=Pn,je.needsUpdate=!0,Qe(Yt,te,j,An,je,Cn),je.side=Qt,je.needsUpdate=!0,qe=!0}}qe===!0&&(it.updateMultisampleRenderTarget(Fe),it.updateRenderTargetMipmap(Fe))}F.setRenderTarget(Pe,He,Je),F.setClearColor(X,re),yt!==void 0&&(j.viewport=yt),F.toneMapping=at}function be(M,G,te){const j=G.isScene===!0?G.overrideMaterial:null;for(let ee=0,Fe=M.length;ee<Fe;ee++){const Ze=M[ee],{object:Pe,geometry:He,group:Je}=Ze;let at=Ze.material;at.allowOverride===!0&&j!==null&&(at=j),Pe.layers.test(te.layers)&&Qe(Pe,G,te,He,at,Je)}}function Qe(M,G,te,j,ee,Fe){L!==null&&ee.isNodeMaterial&&L.setObject(M,ee),M.onBeforeRender(F,G,te,j,ee,Fe),M.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),ee.onBeforeRender(F,G,te,j,M,Fe),ee.transparent===!0&&ee.side===Bi&&ee.forceSinglePass===!1?(ee.side=Pn,ee.needsUpdate=!0,F.renderBufferDirect(te,G,j,ee,M,Fe),ee.side=Ga,ee.needsUpdate=!0,F.renderBufferDirect(te,G,j,ee,M,Fe),ee.side=Bi):F.renderBufferDirect(te,G,j,ee,M,Fe),M.onAfterRender(F,G,te,j,ee,Fe)}function Ne(M){let G=0;for(const te of M)te.texture!==null&&G++;return G}function me(M,G,te){G.isScene!==!0&&(G=Jt);const j=Ye.get(M),ee=x.state.lights,Fe=x.state.shadowsArray,Ze=ee.state.version,Pe=$.getParameters(M,ee.state,Fe,G,te,x.state.lightProbeGridArray),He=$.getProgramCacheKey(Pe);let Je=j.programs;j.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?G.environment:null,j.fog=G.fog;const at=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;j.envMap=k.get(M.envMap||j.environment,at),j.envMapRotation=j.environment!==null&&M.envMap===null?G.environmentRotation:M.envMapRotation,Je===void 0&&(M.addEventListener("dispose",Ae),Je=new Map,j.programs=Je,j.programVariants=new Map);let yt=Je.get(He);if(yt!==void 0){if(j.currentProgram===yt&&j.lightsStateVersion===Ze)return Ge(M,Pe),yt}else Pe.uniforms=$.getUniforms(M),L!==null&&M.isNodeMaterial&&L.build(M,te,Pe),M.onBeforeCompile(Pe,F),yt=$.acquireProgram(Pe,He),Je.set(He,yt),j.uniforms=Pe.uniforms;const qe=j.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(qe.clippingPlanes=oe.uniform),Ge(M,Pe),j.needsLights=Ut(M),j.lightsStateVersion=Ze,j.needsLights&&(qe.ambientLightColor.value=ee.state.ambient,qe.lightProbe.value=ee.state.probe,qe.sunLights.value=ee.state.sun,qe.sunLightShadows.value=ee.state.sunShadow,qe.directionalLights.value=ee.state.directional,qe.directionalLightShadows.value=ee.state.directionalShadow,qe.spotLights.value=ee.state.spot,qe.spotLightShadows.value=ee.state.spotShadow,qe.rectAreaLights.value=ee.state.rectArea,qe.ltc_1.value=ee.state.rectAreaLTC1,qe.ltc_2.value=ee.state.rectAreaLTC2,qe.pointLights.value=ee.state.point,qe.pointLightShadows.value=ee.state.pointShadow,qe.hemisphereLights.value=ee.state.hemi,qe.sunShadowMatrix.value=ee.state.sunShadowMatrix,qe.sunShadowCascade.value=ee.state.sunShadowCascade,qe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,qe.spotLightMatrix.value=ee.state.spotLightMatrix,qe.spotLightMap.value=ee.state.spotLightMap,qe.pointShadowMatrix.value=ee.state.pointShadowMatrix),j.numLightProbeGrids=Ne(x.state.lightProbeGridArray),j.currentProgram=yt,j.uniformsList=null,yt}function he(M,G,te,j,ee){const Fe=Ye.get(M),Ze=Fe.currentProgram.id+","+j+","+ee;let Pe=Fe.programVariants.get(Ze);return Pe===void 0?(Pe=me(M,G,te),Fe.programVariants.set(Ze,Pe)):(Fe.currentProgram=Pe,Fe.uniformsList=null,Fe.outputColorSpace=j,Fe.toneMapping=ee),Pe}function Oe(M){if(M.uniformsList===null){const G=M.currentProgram.getUniforms();M.uniformsList=or.seqWithValue(G.seq,M.uniforms)}return M.uniformsList}function Ge(M,G){const te=Ye.get(M);te.outputColorSpace=G.outputColorSpace,te.batching=G.batching,te.batchingColor=G.batchingColor,te.instancing=G.instancing,te.instancingColor=G.instancingColor,te.instancingMorph=G.instancingMorph,te.skinning=G.skinning,te.morphTargets=G.morphTargets,te.morphNormals=G.morphNormals,te.morphColors=G.morphColors,te.morphTargetsCount=G.morphTargetsCount,te.numClippingPlanes=G.numClippingPlanes,te.numIntersection=G.numClipIntersection,te.vertexAlphas=G.vertexAlphas,te.vertexTangents=G.vertexTangents,te.toneMapping=G.toneMapping}function st(M,G,te,j,ee){G.isScene!==!0&&(G=Jt),it.resetTextureUnits();const Fe=G.fog,Ze=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?G.environment:null,Pe=q===null?F.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:It.workingColorSpace,He=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Je=k.get(j.envMap||Ze,He),at=j.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,yt=!!te.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),qe=!!te.morphAttributes.position,Ct=!!te.morphAttributes.normal,Zt=!!te.morphAttributes.color;let Gt=ji;j.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Gt=F.toneMapping);const Yt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,An=Yt!==void 0?Yt.length:0,je=Ye.get(j),Cn=x.state.lights;if(rt===!0&&(ct===!0||M!==U)){const $t=M===U&&j.id===B;oe.setState(j,M,$t)}let Qt=!1,_a=!1;j.version===je.__version?je.needsLights&&je.lightsStateVersion!==Cn.state.version||ee.isBatchedMesh&&je.batching===!1||!ee.isBatchedMesh&&je.batching===!0||ee.isBatchedMesh&&je.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&je.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&je.instancing===!1||!ee.isInstancedMesh&&je.instancing===!0||ee.isSkinnedMesh&&je.skinning===!1||!ee.isSkinnedMesh&&je.skinning===!0||ee.isInstancedMesh&&je.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&je.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&je.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&je.instancingMorph===!1&&ee.morphTexture!==null||je.envMap!==Je||j.fog===!0&&je.fog!==Fe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==oe.numPlanes||je.numIntersection!==oe.numIntersection)||je.vertexAlphas!==at||je.vertexTangents!==yt||je.morphTargets!==qe||je.morphNormals!==Ct||je.morphColors!==Zt||je.morphTargetsCount!==An||je.numLightProbeGrids!==Ne(x.state.lightProbeGridArray)?Qt=!0:(je.outputColorSpace!==Pe||je.toneMapping!==Gt)&&(_a=!0):(Qt=!0,je.__version=j.version);let vn=je.currentProgram;(Qt===!0||_a===!0)&&(vn=_a===!0?he(j,G,ee,Pe,Gt):me(j,G,ee),L&&j.isNodeMaterial&&L.onUpdateProgram(j,vn,je));let uo=!1,aa=!1,Sa=!1;const Lt=vn.getUniforms(),dn=je.uniforms;if(Ue.useProgram(vn.program)&&(uo=!0,aa=!0,Sa=!0),j.id!==B&&(B=j.id,aa=!0),uo||U!==M){Ue.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Lt.setValue(W,"projectionMatrix",M.projectionMatrix),Lt.setValue(W,"viewMatrix",M.matrixWorldInverse);const rn=Lt.map.cameraPosition;rn!==void 0&&rn.setValue(W,qt.setFromMatrixPosition(M.matrixWorld)),kt.logarithmicDepthBuffer&&Lt.setValue(W,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Lt.setValue(W,"isOrthographic",M.isOrthographicCamera===!0),U!==M&&(U=M,aa=!0,Sa=!0)}if(je.needsLights&&(Cn.state.sunShadowMap.length>0&&Lt.setValue(W,"sunShadowMap",Cn.state.sunShadowMap,it),Cn.state.directionalShadowMap.length>0&&Lt.setValue(W,"directionalShadowMap",Cn.state.directionalShadowMap,it),Cn.state.spotShadowMap.length>0&&Lt.setValue(W,"spotShadowMap",Cn.state.spotShadowMap,it),Cn.state.pointShadowMap.length>0&&Lt.setValue(W,"pointShadowMap",Cn.state.pointShadowMap,it)),ee.isSkinnedMesh){Lt.setOptional(W,ee,"bindMatrix"),Lt.setOptional(W,ee,"bindMatrixInverse");const $t=ee.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Lt.setValue(W,"boneTexture",$t.boneTexture,it))}ee.isBatchedMesh&&(Lt.setOptional(W,ee,"batchingTexture"),Lt.setValue(W,"batchingTexture",ee._matricesTexture,it),Lt.setOptional(W,ee,"batchingIdTexture"),Lt.setValue(W,"batchingIdTexture",ee._indirectTexture,it),Lt.setOptional(W,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Lt.setValue(W,"batchingColorTexture",ee._colorsTexture,it));const ri=te.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&ue.update(ee,te,vn),(aa||je.receiveShadow!==ee.receiveShadow)&&(je.receiveShadow=ee.receiveShadow,Lt.setValue(W,"receiveShadow",ee.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&G.environment!==null&&(dn.envMapIntensity.value=G.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=ix()),aa){if(Lt.setValue(W,"toneMappingExposure",F.toneMappingExposure),je.needsLights&&At(dn,Sa),Fe&&j.fog===!0&&fe.refreshFogUniforms(dn,Fe),fe.refreshMaterialUniforms(dn,j,se,Me,x.state.transmissionRenderTarget[M.id]),je.needsLights&&je.numLightProbeGrids>0){const $t=E;let rn=0;for(const zi of x.state.lightProbeGridArray)zi.texture!==null&&($t.textures[rn]=zi.texture,$t.min[rn]=zi.boundingBox.min,$t.max[rn]=zi.boundingBox.max,$t.resolution[rn]=zi.resolution,rn++);for(const zi in $t)$t[zi].length=rn;dn.probesSH.value=$t.textures,dn.probesMin.value=$t.min,dn.probesMax.value=$t.max,dn.probesResolution.value=$t.resolution}or.upload(W,Oe(je),dn,it)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(or.upload(W,Oe(je),dn,it),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Lt.setValue(W,"center",ee.center),Lt.setValue(W,"modelViewMatrix",ee.modelViewMatrix),Lt.setValue(W,"normalMatrix",ee.normalMatrix),Lt.setValue(W,"modelMatrix",ee.matrixWorld),j.uniformsGroups!==void 0){const $t=j.uniformsGroups;for(let rn=0,zi=$t.length;rn<zi;rn++){const Ad=$t[rn];Xe.update(Ad,vn),Xe.bind(Ad,vn)}}return vn}function At(M,G){M.ambientLightColor.needsUpdate=G,M.lightProbe.needsUpdate=G,M.sunLights.needsUpdate=G,M.sunLightShadows.needsUpdate=G,M.directionalLights.needsUpdate=G,M.directionalLightShadows.needsUpdate=G,M.pointLights.needsUpdate=G,M.pointLightShadows.needsUpdate=G,M.spotLights.needsUpdate=G,M.spotLightShadows.needsUpdate=G,M.rectAreaLights.needsUpdate=G,M.hemisphereLights.needsUpdate=G}function Ut(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(M,G,te){const j=Ye.get(M);j.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ye.get(M.texture).__webglTexture=G,Ye.get(M.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:te,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,G){const te=Ye.get(M);te.__webglFramebuffer=G,te.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(M,G=0,te=0){q=M,ne=G,R=te;let j=null,ee=!1,Fe=!1;if(M){const Pe=Ye.get(M);if(Pe.__useDefaultFramebuffer!==void 0){Ue.bindFramebuffer(W.FRAMEBUFFER,Pe.__webglFramebuffer),H.copy(M.viewport),J.copy(M.scissor),Y=M.scissorTest,Ue.viewport(H),Ue.scissor(J),Ue.setScissorTest(Y),B=-1;return}else if(Pe.__webglFramebuffer===void 0)it.setupRenderTarget(M);else if(Pe.__hasExternalTextures)it.rebindTextures(M,Ye.get(M.texture).__webglTexture,Ye.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const at=M.depthTexture;if(Pe.__boundDepthTexture!==at){if(at!==null&&Ye.has(at)&&(M.width!==at.image.width||M.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(M)}}const He=M.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Fe=!0);const Je=Ye.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Je[G])?j=Je[G][te]:j=Je[G],ee=!0):M.samples>0&&it.useMultisampledRTT(M)===!1?j=Ye.get(M).__webglMultisampledFramebuffer:Array.isArray(Je)?j=Je[te]:j=Je,H.copy(M.viewport),J.copy(M.scissor),Y=M.scissorTest}else H.copy(ge).multiplyScalar(se).floor(),J.copy(Ie).multiplyScalar(se).floor(),Y=Ce;if(te!==0&&(j=Q),Ue.bindFramebuffer(W.FRAMEBUFFER,j)&&Ue.drawBuffers(M,j),Ue.viewport(H),Ue.scissor(J),Ue.setScissorTest(Y),ee){const Pe=Ye.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pe.__webglTexture,te)}else if(Fe){const Pe=G;for(let He=0;He<M.textures.length;He++){const Je=Ye.get(M.textures[He]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+He,Je.__webglTexture,te,Pe)}}else if(M!==null&&te!==0){const Pe=Ye.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Pe.__webglTexture,te)}B=-1};function Pt(M){const G=Ye.get(M);return(G.__readFormat!==M.format||G.__readType!==M.type)&&(G.__readFormat=M.format,G.__readType=M.type,G.__formatReadable=kt.textureFormatReadable(M.format),G.__typeReadable=kt.textureTypeReadable(M.type)),G}this.readRenderTargetPixels=function(M,G,te,j,ee,Fe,Ze,Pe=0){if(!(M&&M.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Ye.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ze!==void 0&&(He=He[Ze],Array.isArray(He)&&(He=He[0])),He){Ue.bindFramebuffer(W.FRAMEBUFFER,He);try{const Je=M.textures[Pe],at=Je.format,yt=Je.type;M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Pe);const qe=Pt(Je);if(qe.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=M.width-j&&te>=0&&te<=M.height-ee&&W.readPixels(G,te,j,ee,ye.convert(at),ye.convert(yt),Fe)}finally{const Je=q!==null?Ye.get(q).__webglFramebuffer:null;Ue.bindFramebuffer(W.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(M,G,te,j,ee,Fe,Ze,Pe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Ye.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ze!==void 0&&(He=He[Ze],Array.isArray(He)&&(He=He[0])),He)if(G>=0&&G<=M.width-j&&te>=0&&te<=M.height-ee){Ue.bindFramebuffer(W.FRAMEBUFFER,He);const Je=M.textures[Pe],at=Je.format,yt=Je.type;M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Pe);const qe=Pt(Je);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ct=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ct),W.bufferData(W.PIXEL_PACK_BUFFER,Fe.byteLength,W.STREAM_READ),W.readPixels(G,te,j,ee,ye.convert(at),ye.convert(yt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const Zt=q!==null?Ye.get(q).__webglFramebuffer:null;Ue.bindFramebuffer(W.FRAMEBUFFER,Zt);const Gt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await cp(W,Gt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ct),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Fe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ct),W.deleteSync(Gt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,G=null,te=0){const j=Math.pow(2,-te),ee=Math.floor(M.image.width*j),Fe=Math.floor(M.image.height*j),Ze=G!==null?G.x:0,Pe=G!==null?G.y:0;it.setTexture2D(M,0),W.copyTexSubImage2D(W.TEXTURE_2D,te,0,0,Ze,Pe,ee,Fe),Ue.unbindTexture()},this.copyTextureToTexture=function(M,G,te=null,j=null,ee=0,Fe=0){let Ze,Pe,He,Je,at,yt,qe,Ct,Zt;const Gt=M.isCompressedTexture?M.mipmaps[Fe]:M.image;if(te!==null)Ze=te.max.x-te.min.x,Pe=te.max.y-te.min.y,He=te.isBox3?te.max.z-te.min.z:1,Je=te.min.x,at=te.min.y,yt=te.isBox3?te.min.z:0;else{const Lt=Math.pow(2,-ee);Ze=Math.floor(Gt.width*Lt),Pe=Math.floor(Gt.height*Lt),M.isDataArrayTexture?He=Gt.depth:M.isData3DTexture?He=Math.floor(Gt.depth*Lt):He=1,Je=0,at=0,yt=0}j!==null?(qe=j.x,Ct=j.y,Zt=j.z):(qe=0,Ct=0,Zt=0);const Yt=ye.convert(G.format),An=ye.convert(G.type);let je;G.isData3DTexture?(it.setTexture3D(G,0),je=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(it.setTexture2DArray(G,0),je=W.TEXTURE_2D_ARRAY):(it.setTexture2D(G,0),je=W.TEXTURE_2D),Ue.activeTexture(W.TEXTURE0),Ue.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),Ue.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Ue.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);const Cn=Ue.getParameter(W.UNPACK_ROW_LENGTH),Qt=Ue.getParameter(W.UNPACK_IMAGE_HEIGHT),_a=Ue.getParameter(W.UNPACK_SKIP_PIXELS),vn=Ue.getParameter(W.UNPACK_SKIP_ROWS),uo=Ue.getParameter(W.UNPACK_SKIP_IMAGES);Ue.pixelStorei(W.UNPACK_ROW_LENGTH,Gt.width),Ue.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Gt.height),Ue.pixelStorei(W.UNPACK_SKIP_PIXELS,Je),Ue.pixelStorei(W.UNPACK_SKIP_ROWS,at),Ue.pixelStorei(W.UNPACK_SKIP_IMAGES,yt);const aa=M.isDataArrayTexture||M.isData3DTexture,Sa=G.isDataArrayTexture||G.isData3DTexture;if(M.isDepthTexture){const Lt=Ye.get(M),dn=Ye.get(G),ri=Ye.get(Lt.__renderTarget),$t=Ye.get(dn.__renderTarget);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,ri.__webglFramebuffer),Ue.bindFramebuffer(W.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let rn=0;rn<He;rn++)aa&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ye.get(M).__webglTexture,ee,yt+rn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ye.get(G).__webglTexture,Fe,Zt+rn)),W.blitFramebuffer(Je,at,Je+Ze,at+Pe,qe,Ct,qe+Ze,Ct+Pe,W.DEPTH_BUFFER_BIT,W.NEAREST);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ee!==0||M.isRenderTargetTexture||Ye.has(M)){const Lt=Ye.get(M),dn=Ye.get(G);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,D),Ue.bindFramebuffer(W.DRAW_FRAMEBUFFER,V);for(let ri=0;ri<He;ri++)aa?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Lt.__webglTexture,ee,yt+ri):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Lt.__webglTexture,ee),Sa?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,dn.__webglTexture,Fe,Zt+ri):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,dn.__webglTexture,Fe),ee!==0?W.blitFramebuffer(Je,at,Je+Ze,at+Pe,qe,Ct,qe+Ze,Ct+Pe,W.COLOR_BUFFER_BIT,W.NEAREST):Sa?W.copyTexSubImage3D(je,Fe,qe,Ct,Zt+ri,Je,at,Ze,Pe):W.copyTexSubImage2D(je,Fe,qe,Ct,Je,at,Ze,Pe);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Sa?M.isDataTexture||M.isData3DTexture?W.texSubImage3D(je,Fe,qe,Ct,Zt,Ze,Pe,He,Yt,An,Gt.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(je,Fe,qe,Ct,Zt,Ze,Pe,He,Yt,Gt.data):W.texSubImage3D(je,Fe,qe,Ct,Zt,Ze,Pe,He,Yt,An,Gt):M.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Fe,qe,Ct,Ze,Pe,Yt,An,Gt.data):M.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Fe,qe,Ct,Gt.width,Gt.height,Yt,Gt.data):W.texSubImage2D(W.TEXTURE_2D,Fe,qe,Ct,Ze,Pe,Yt,An,Gt);Ue.pixelStorei(W.UNPACK_ROW_LENGTH,Cn),Ue.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Qt),Ue.pixelStorei(W.UNPACK_SKIP_PIXELS,_a),Ue.pixelStorei(W.UNPACK_SKIP_ROWS,vn),Ue.pixelStorei(W.UNPACK_SKIP_IMAGES,uo),Fe===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&W.generateMipmap(je),Ue.unbindTexture()},this.initRenderTarget=function(M){Ye.get(M).__webglFramebuffer===void 0&&it.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?it.setTextureCube(M,0):M.isData3DTexture?it.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?it.setTexture2DArray(M,0):it.setTexture2D(M,0),Ue.unbindTexture()},this.resetState=function(){ne=0,R=0,q=null,Ue.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}}const sx=`
float bhBand(float x,float w){float q=x/max(w,0.001);return exp(-q*q);}
vec3 bhHeat(float h){
  return mix(vec3(0.92,0.12,0.012),vec3(1.0,0.88,0.62),clamp(h,0.0,1.0));
}
// Three overlapping, co-planar flows, with independent angular speeds and
// optical depths. Vertical structure is a smooth envelope, not separate
// upright noise columns. Each field winds around the same hole.
// Horizontally coherent ribbons in a continuous three-dimensional flow.
// The three independent patterns drift past each other at different rates.
float bhFlow(float r,float angle,float v,float t,float speed,float seed,float frequency){
  // Unlimited differential phase t/r^1.18 winds any cloud into subpixel rings.
  // Advect with a mean rotation plus bounded, renewing shear instead.
  float turn=t*speed*0.38;
  float shear=sin(t*0.095*speed+seed)*1.25+sin(t*0.047+seed*0.7)*0.45;
  float a=angle-turn-shear/pow(max(r,1.0),1.18)-0.25*r;
  vec2 dir=vec2(cos(a),sin(a));
  // Positive radial phase velocity transports density features inward.
  // A travelling, non-axisymmetric displacement breaks the concentric bands.
  float ripple=0.25*sin(a*2.0+r*0.65+t*0.12+seed)
              +0.16*sin(a*3.0-r*0.83-t*0.085+seed*0.31);
  vec3 q=vec3(dir*(1.55+0.22*r),(r+ripple)*frequency+t*0.075*speed)
         +vec3(seed,seed*0.43,seed*0.81);
  float large=noise3(q*0.72);
  // Bend sheets slowly around the orbit. A height coordinate is essential:
  // a height-independent density makes all knots into vertical stripes.
  float bend=(large-0.5)*0.82;
  // Domain-warped small eddies, stretched by shear in the orbital direction.
  // Counter-rotating local curls live inside the slower global flow.
  vec3 eddyCoord=vec3(q.xy*1.75,q.z*1.4)+vec3(v*0.19,0.0,v*0.55);
  float e1=noise3(eddyCoord+vec3(2.7,seed,t*0.11));
  float e2=noise3(eddyCoord+vec3(13.7,-seed,-t*0.13));
  float twist=(e1-0.5)*1.25;
  float cs=cos(twist),sn=sin(twist);
  vec2 curl=mat2(cs,sn,-sn,cs)*vec2((e2-0.5)*0.65,(e1-0.5)*0.85);
  float height=v+bend+curl.x;
  vec3 fq=vec3(q.xy*1.12,q.z*1.18)+height*vec3(0.19,0.24,2.1)+vec3(curl.y*0.7,-curl.x*0.9,curl.y*0.8);
  float fold=noise3(fq);
  float thread=noise3(vec3(q.xy*2.15,q.z*2.4)+(height+fold*0.35)*vec3(0.28,0.41,5.3)+vec3(curl*2.4,0.7*e2));
  float filament=pow(max(0.0,1.0-abs(thread-0.52)*2.1),5.0);
  return smoothstep(0.23,0.76,large*0.30+fold*0.35+thread*0.24+filament*0.11);
}
vec4 bhGas(vec3 p,float t,float detail){
  float physicalR=length(p.xz);
  float r=1.02+(physicalR-1.145)*1.13;
  if(r<=1.02||r>=5.91)return vec4(0.0);
  float h0=0.075+0.47*exp(-max(0.0,r-1.0)*0.56);
  if(abs(p.y)>0.0375+2.6*h0)return vec4(0.0);
  float a=atan(p.z,p.x+0.00001);
  float inlet=smoothstep(1.02,1.36,r);
  float warp=noise3(vec3(p.x*0.45,0.0,p.z*0.45)+7.1)-0.5;
  float outlet=(1.0-smoothstep(2.85+warp*0.5,5.65+warp*0.5,r))*mix(1.0,0.38,smoothstep(2.65,4.7,r));
  float radial=inlet*outlet*pow(max(1.0,r/1.35),-0.48);
  float h=h0*(0.9+0.2*warp);
  float y=p.y-0.075*warp;
  float v=y/h;
  float envelope=exp(-0.88*v*v);
  if(radial*envelope<0.003)return vec4(0.0);
  float fieldPhase=a-t*0.38;
  float field=noise3(vec3(cos(fieldPhase)*2.2,sin(fieldPhase)*2.2,r*0.78+t*0.045)+vec3(3.1,9.7,1.6));
  float fieldBend=(field-0.5)*0.46;
  float warm=bhFlow(r+fieldBend,a+fieldBend*0.16,v,t,1.0,7.3,1.15);
  float bright=bhFlow(r+fieldBend,a+fieldBend*0.16,v,t,1.27,19.1,1.8);
  float dark=bhFlow(r+fieldBend,a+fieldBend*0.16,v,t,0.74,33.6,0.95);
  // Not three hard disks: their soft vertical profiles interpenetrate.
  float coreHeat=exp(-max(0.0,r-1.18)*1.12);
  float base=radial*envelope*(0.055+1.70*warm*warm)*(1.0+1.7*coreHeat)*mix(0.70,1.30,field);
  float hot=radial*exp(-1.65*pow(v-0.14,2.0))*(0.018+1.48*pow(bright,3.0))*detail;
  float dust=radial*exp(-0.77*pow(v+0.22,2.0))*(0.04+0.83*dark*dark)*detail;
  float rho=base+hot+dust;
  float innerHeat=exp(-max(0.0,r-1.1)*0.40);
  // The inner flow is dense and nearly white-hot; cooler outer gas is amber/red.
  vec3 warmCol=mix(bhHeat(0.24+0.38*warm+0.22*innerHeat),vec3(1.0,0.985,0.94),coreHeat);
  vec3 hotCol=mix(mix(vec3(1.0,0.48,0.13),vec3(1.0,0.93,0.78),bright),vec3(1.0,0.995,0.975),coreHeat);
  vec3 emiss=base*warmCol*(0.88+0.48*warm+0.42*coreHeat)
           +hot*hotCol*(1.15+0.62*coreHeat)
           +dust*vec3(0.46,0.12,0.024)*(0.26+0.40*dark);
  // Sparse glowing knots carried by the inner orbital flow. Periodic
  // angular coordinate keeps the particles continuous around the seam.
  if(coreHeat>0.15&&detail>0.25){
    float phase=a-t*0.54-1.10*sin(t*0.12)/pow(max(r,1.0),1.18);
    vec3 grain=vec3(cos(phase)*17.0,sin(phase)*17.0,r*15.0+v*3.0+t*0.82);
    // Concentrated, advected knots with a continuous distribution of sizes.
    // The highest frequencies fade in only when the shadow is large enough.
    float spark=pow(smoothstep(0.48,0.83,noise3(grain)),2.0);
    float fineLOD=smoothstep(40.0,95.0,vPx);
    float micro=0.0;
    if(fineLOD>0.001){
      vec3 fineGrain=grain*1.85+vec3(5.2,12.7,3.8);
      micro=pow(smoothstep(0.54,0.87,noise3(fineGrain)),2.5)*fineLOD;
    }
    float knots=(spark*1.1+micro*0.68)*coreHeat*coreHeat*envelope*radial*detail*1.85;
    emiss+=vec3(1.0,0.995,0.975)*knots;
  }
  return vec4(rho,emiss/max(rho,0.0001));
}
vec4 blackHole(vec2 p,float d){
  float aa=clamp(0.85/max(vPx,1.0),0.002,0.28);
  float shadow=1.0-smoothstep(1.105-aa,1.12+aa,d);
  if(d>6.15)return vec4(0.0);
  float inc=clamp(vLook.y,0.055,1.0),side=sqrt(max(0.0,1.0-inc*inc));
  float angle=atan(p.y,p.x+0.00001);
  // Slow, monumental motion: a tenth of the previous animation speed.
  float t=uTime*0.054;
  float detail=smoothstep(7.0,30.0,vPx);
  float ring=bhBand(d-1.146,max(0.012,aa*0.55));
  vec3 c=vec3(1.0,0.97,0.90)*ring*0.70;
  if(detail<0.001){
    float r=length(vec2(p.x,p.y/max(inc,0.13)));
    float a=smoothstep(1.18,1.52,r)*(1.0-smoothstep(2.0,4.3,r))*0.6;
    return vec4(c+bhHeat(0.6)*a,max(shadow,a*0.5));
  }
  // Integrate front to back inside the bounding sphere and the thick disk slab.
  // Stop at the opaque shadow: nothing behind the black hole shines through.
  float tilt=0.105*(1.0-inc);
  vec2 q=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*p;
  if(shadow>0.999&&q.y>=-0.10)return vec4(0.0,0.0,0.0,1.0);
  float zmax=sqrt(max(0.0,6.0*6.0-d*d));
  float nearZ=min(zmax,(1.02-q.y*side)/inc);
  float farZ=max(-zmax,(-1.02-q.y*side)/inc);
  if(d<1.12)farZ=max(farZ,sqrt(max(0.0,1.12*1.12-d*d)));
  vec3 cloud=vec3(0.0);float transmission=1.0;
  if(nearZ>farZ){
    // Fixed upper bound; only the nearby owner executes the expensive path.
    // More samples at shallow viewing angles. The stratified sub-step
    // offset breaks coherent vertical ray-marching bands without temporal noise.
    int steps=int(mix(20.0,inc<0.25?44.0:32.0,detail));
    float ds=(nearZ-farZ)/float(steps);
    float jitter=0.25+0.50*noise2(q*vec2(2.1,0.72)+vec2(13.1,6.2));
    for(int i=0;i<44;i++){
      if(i>=steps)break;
      float z=nearZ-(float(i)+jitter)*ds;
      vec3 gp=vec3(q.x,q.y*side+z*inc,q.y*inc-z*side);
      vec4 gas=bhGas(gp,t,detail);
      float opacity=1.0-exp(-gas.x*ds*1.95);
      float boost=0.82+0.18*gp.x/max(1.0,length(gp.xz))*side;
      cloud+=transmission*opacity*gas.yzw*boost;
      transmission*=1.0-opacity;
      if(transmission<0.015)break;
    }
  }
  // A folded view of the same turbulent material around the photon shadow.
  // Integrate several irregular layers in the lensed upper/lower images.
  float bend=(1.0-inc)*pow(abs(sin(angle)),1.6);
  float inner=1.165+0.045*bend,outer=1.42+0.98*bend;
  float ar=(d-inner)/max(outer-inner,0.09);
  float profile=smoothstep(-aa,0.09,ar)*(1.0-smoothstep(0.45,1.16,ar));
  vec3 folded=vec3(0.0);float tr=1.0;
  if(profile>0.001&&bend>0.001){
    float r=1.36+max(0.0,ar)*2.65;
    r+=0.075*noise2(vec2(cos(angle),sin(angle))*6.0+vec2(ar*3.0,t*0.08));
    for(int j=0;j<5;j++){
      float z=(float(j)-2.0)*0.13;
      vec4 gas=bhGas(vec3(cos(angle+3.14159)*r,z,sin(angle+3.14159)*r),t,detail);
      float a=1.0-exp(-gas.x*0.67);
      folded+=tr*a*gas.yzw;
      tr*=1.0-a;
    }
    // Contrast comes from the same gas, not a second uniformly glowing ring.
    // Local density and temperature structure reveal gaps and bright fronts.
    float limbHeat=exp(-max(0.0,ar)*2.65);
    float structure=noise3(vec3(cos(angle-t*0.38)*3.1,sin(angle-t*0.38)*3.1,ar*4.8+t*0.048));
    float lanes=mix(0.60,1.25,smoothstep(0.24,0.76,structure));
    float hemisphere=mix(0.79,1.0,smoothstep(-0.15,0.15,q.y));
    folded=mix(folded,vec3(max(folded.r,max(folded.g,folded.b)))*vec3(1.0,0.985,0.96),limbHeat*0.63);
    folded*=profile*(1.0-inc)*hemisphere*1.65*lanes;
  }
  c=cloud+transmission*(c+folded);
  c*=1.0-shadow*(1.0-(1.0-inc)*smoothstep(0.10,0.42,-q.y)*0.85);
  // Leave the central silhouette genuinely black; foreground gas may cross it.
  float alpha=max(shadow,1.0-transmission);
  alpha=max(alpha,(1.0-tr)*profile*(1.0-inc)*0.68);
  float fade=1.0-smoothstep(5.65,6.08,d);
  c=c/(1.0+max(0.0,max(c.r,max(c.g,c.b))-0.84)*0.85);
  return vec4(min(c,vec3(0.995,0.99,0.97))*fade,alpha);
}
`,ox=[.66687,.69178],rx=[[.59241,.72656,.459],[.60693,.71623,.455],[.6897,.63911,.439],[.71045,.75958,.431],[.70227,.63911,.424],[.70251,.77772,.412],[.66162,.77067,.408],[.62,.63936,.404],[.70813,.60761,.404],[.59399,.65625,.404],[.68774,.66406,.396],[.69031,.7374,.388],[.70605,.7006,.384],[.59888,.59073,.384],[.7467,.74546,.369],[.69202,.77823,.369],[.72742,.69103,.369],[.70972,.62349,.369],[.71082,.58896,.365],[.6012,.67591,.361],[.71497,.78528,.353],[.70264,.59602,.353],[.70264,.61442,.349],[.71802,.63407,.345],[.69885,.6066,.341],[.68591,.60081,.341],[.68506,.70615,.341],[.69556,.74471,.337],[.67908,.72656,.333],[.69312,.61139,.333],[.59619,.73639,.329],[.6604,.65121,.329],[.6748,.61215,.325],[.74207,.73488,.318],[.61304,.60988,.318],[.69995,.70943,.31],[.65259,.61265,.306],[.62061,.60408,.306],[.69458,.62626,.294],[.67273,.78881,.294],[.65051,.75328,.294],[.62512,.61568,.29],[.59717,.71547,.286],[.7334,.67692,.278],[.68848,.79158,.278],[.67639,.59728,.278],[.64612,.63886,.278],[.70129,.62878,.275],[.66956,.64113,.275],[.70532,.76764,.259],[.59229,.70111,.259],[.67651,.62651,.255],[.67981,.65701,.251],[.66711,.62324,.251],[.6532,.67868,.251],[.60486,.59955,.251],[.7124,.72681,.247],[.61011,.77419,.239],[.67822,.78805,.239],[.71704,.76436,.231],[.71118,.77848,.224],[.63562,.59123,.224],[.73315,.7689,.224],[.72729,.77873,.22],[.62524,.63407,.22],[.68201,.6938,.22],[.58789,.64541,.212],[.74451,.78175,.212],[.64197,.70867,.212],[.71912,.70136,.208],[.61536,.64945,.208],[.73804,.7815,.204],[.64343,.61064,.2],[.63916,.64995,.188],[.72278,.76815,.184],[.71851,.79284,.184],[.69202,.6003,.184],[.61487,.73765,.169],[.70374,.7437,.169],[.71484,.70943,.161]],lx={node:"strategien",credit:T("Carina-Nebel: NASA, ESA, N. Smith (UC Berkeley), Hubble Heritage Team (STScI/AURA); CTIO: N. Smith, NOAO/AURA/NSF","Carina Nebula: NASA, ESA, N. Smith (UC Berkeley), Hubble Heritage Team (STScI/AURA); CTIO: N. Smith, NOAO/AURA/NSF"),images:[{width:2048,url:"/universe/carina-2048.webp"},{width:4096,url:"/universe/carina-4096.webp"},{width:8192,url:"/universe/carina-8192.webp"}],stars:rx,window:ox},qn=128,Ki=[8,4],zo=Ki[0]*Ki[1];function cx(n){const e=new Uint8Array(512);let t=n>>>0;for(let i=0;i<256;i++)e[i]=i;for(let i=255;i>0;i--){t=Math.imul(t,1664525)+1013904223>>>0;const a=t%(i+1);[e[i],e[a]]=[e[a],e[i]]}for(let i=0;i<256;i++)e[i+256]=e[i];return e}const Ml=cx(7),El=n=>n*n*(3-2*n);function _l(n,e,t){const i=Math.floor(n),a=Math.floor(e),s=Math.floor(t),o=El(n-i),r=El(e-a),l=El(t-s),c=(h,u,g)=>Ml[Ml[Ml[i+h&255]+a+u&255]+s+g&255]/255,d=(h,u,g)=>h+(u-h)*g;return d(d(d(c(0,0,0),c(1,0,0),o),d(c(0,1,0),c(1,1,0),o),r),d(d(c(0,0,1),c(1,0,1),o),d(c(0,1,1),c(1,1,1),o),r),l)}const Sl=(n,e,t)=>_l(n,e,t)*.55+_l(n*2.1,e*2.1,t*2.1)*.3+_l(n*4.3,e*4.3,t*4.3)*.15;function B0(n,e,t){const i=new Float32Array(n.length);for(let a=0;a<2;a++){for(let s=0;s<e;s++)for(let o=0;o<e;o++){let r=0,l=0;for(let c=-t;c<=t;c++){const d=o+c;d>=0&&d<e&&(r+=n[s*e+d],l++)}i[s*e+o]=r/l}for(let s=0;s<e;s++)for(let o=0;o<e;o++){let r=0,l=0;for(let c=-t;c<=t;c++){const d=s+c;d>=0&&d<e&&(r+=i[d*e+o],l++)}n[s*e+o]=r/l}}}async function dx(n,e=[.5,1.7]){const t=qn*2,i=document.createElement("canvas");i.width=i.height=t;const a=i.getContext("2d",{willReadFrequently:!0});a.drawImage(n,0,0,t,t);const s=a.getImageData(0,0,t,t).data,r=[0,1,2].map(C=>{const x=new Float32Array(t*t);for(let p=0;p<t*t;p++)x[p]=s[p*4+C]/255;return x}).map(C=>{const x=new Float32Array(C.length),p=[];for(let w=0;w<t;w++)for(let N=0;N<t;N++){p.length=0;for(let F=-1;F<=1;F++)for(let y=-1;y<=1;y++)p.push(C[Math.min(t-1,Math.max(0,w+F))*t+Math.min(t-1,Math.max(0,N+y))]);p.sort((F,y)=>F-y),x[w*t+N]=p[4]}return x}),l=C=>r[0][C]*.3+r[1][C]*.55+r[2][C]*.15,c=Float32Array.from({length:t*t},(C,x)=>l(x)),d=new Float32Array(t*t),h=14;for(let C=0;C<t;C++)for(let x=0;x<t;x++){let p=0;for(let w=-h;w<=h;w+=2)for(let N=-h;N<=h;N+=2){const F=C+w,y=x+N;F>=0&&y>=0&&F<t&&y<t&&N*N+w*w<=h*h&&(p=Math.max(p,c[F*t+y]))}d[C*t+x]=p}B0(d,t,6);const u=r.map(C=>{const x=Float32Array.from(C);return B0(x,t,8),x}),g=(C,x,p)=>C[Math.min(t-1,Math.floor(p*t))*t+Math.min(t-1,Math.floor(x*t))],v=document.createElement("canvas");v.width=qn*Ki[0],v.height=qn*(Ki[1]*2+1);const b=v.getContext("2d").createImageData(v.width,v.height),m=.06,f=140,_=7;for(let C=0;C<qn;C++)for(let x=0;x<qn;x++){const p=(x+.5)/qn,w=(C+.5)/qn,N=Math.max(1e-4,g(d,p,w)),F=g(c,p,w),y=Math.min(1,Math.max(.015,F/N)),L=-Math.log(y),Q=u.map(Y=>g(Y,p,w)),D=Math.max(1e-4,Q[0]*.3+Q[1]*.55+Q[2]*.15),V=Q.map(Y=>Y/D*N),ne=.8+.06*(Sl(p*3,w*3,1.7)-.5)*2,R=Math.min(1,L/4),q=.34+.08*(Sl(p*2.2+5,w*2.2,3.1)-.5)*2,B=Math.min(.08+.14*Math.sqrt(R),ne-3*m-q);let U=1;const H=[0,0,0];for(let Y=0;Y<zo;Y++){const X=(Y+.5)/zo,re=Math.exp(-.5*((X-ne)/m)**2)/(m*Math.sqrt(2*Math.PI)),we=.35+1.3*Sl(p*9,w*9,X*6),Me=Math.max(0,1-Math.abs(X-q)/B),se=L*(Me*Me*(3-2*Me))/(B*1)*we,le=((Math.floor(Y/Ki[0])*qn+C)*v.width+Y%Ki[0]*qn+x)*4,Ve=le+qn*Ki[1]*v.width*4,ge=Ce=>Math.min(255,Math.round(255*Math.min(1,Ce*re/_)));b.data[le]=ge(V[0]),b.data[le+1]=ge(V[1]),b.data[le+2]=ge(V[2]),b.data[le+3]=255;const Ie=Math.min(255,Math.round(255*Math.sqrt(Math.min(1,se/f))));b.data[Ve]=b.data[Ve+1]=b.data[Ve+2]=Ie,b.data[Ve+3]=255;for(let Ce=0;Ce<3;Ce++)H[Ce]+=U*(b.data[le+Ce]/255)*_/zo;U*=Math.exp(-((Ie/255)**2)*f/zo)}const J=((qn*Ki[1]*2+C)*v.width+x)*4;for(let Y=0;Y<3;Y++)b.data[J+Y]=Math.min(255,Math.round(255*H[Y]));b.data[J+3]=255}v.getContext("2d").putImageData(b,0,0);const S=await new Promise((C,x)=>v.toBlob(p=>p?C(p):x(new Error("toBlob")),"image/png")),E=new Image;return E.src=URL.createObjectURL(S),await E.decode(),{image:E,tiles:Ki,res:qn,dust:f,glow:_,shell:e}}const hx={node:"kunst",credit:T("Pferdekopfnebel: ESO","Horsehead Nebula: ESO"),images:[{width:2048,url:"/universe/horsehead-2048.webp"},{width:4096,url:"/universe/horsehead-4096.webp"}],volume:n=>dx(n),depth:[.75,1.45],span:[.2699,.5721],window:[.35,.525],stars:[[.79434,.0725,1],[.26131,.4082,.997],[.22412,.58984,1],[.68141,.50098,.996],[.80302,.40039,.994],[.86632,.08,.968],[.38894,.35156,.454],[.81407,.8418,.992],[.84121,.8291,.992],[.45427,.31836,.313],[.96784,.48047,1],[.5196,.64844,.343],[.65025,.66211,.485],[.58492,.91211,.855],[.49648,.32129,.799],[.42312,.41504,.882],[.34673,.46094,.806],[.47839,.19336,.688],[.41809,.64258,1],[.44473,.465,.659],[.68442,.05566,.999],[.83417,.82943,.999],[.72663,.71875,.505],[.21809,.40527,.96],[.42111,.62109,.905],[.70251,.67676,.778],[.64422,.61426,.381],[.20503,.57227,.996],[.88744,.37207,.998],[.74472,.51953,.756],[.61139,.3571,.989],[.95477,.06152,.97],[.54975,.96615,.992],[.4124,.18717,.999],[.36784,.66309,.786],[.03417,.69727,.876],[.96784,.68066,.997],[.18258,.74316,.995],[.80838,.9834,.995],[.03719,.66699,.907],[.74171,.50977,.841],[.78693,.01562,.999],[.94975,.07031,.882],[.52362,.91992,.95],[.79095,.15332,1],[.56281,.98047,.969],[.04824,.78678,.994],[.92764,.79688,.988],[.26164,.08268,1],[.7464,.62695,.947],[.97152,.17839,.998],[.77655,.78646,.892],[.51658,.22331,.651],[.75176,.15039,.987],[.77956,.9222,.866],[.78526,.875,.859],[.27739,.44043,.721],[.9206,.9082,.514],[.96415,.05078,.997],[.97722,.06348,.991],[.66533,.00846,.999],[.45293,.22721,.575],[.1665,.7347,.917],[.81575,.72656,.86],[.29079,.4681,.968],[.73032,.67773,.739],[.93601,.45801,.996],[.87839,.85547,.496],[.96281,.94141,.429],[.38191,.21029,.988],[.41039,.66732,.737],[.20905,.54232,.995],[.73132,.53092,.748],[.69447,.03516,.93],[.53635,.0651,.998],[.05528,.62891,.893],[.85729,.17578,.902],[.82111,.21777,.99],[.92261,.90234,.718],[.98057,.39909,.993],[.98157,.36589,.981],[.60603,.03581,.993],[.57822,.88086,.447],[.89581,.38216,.995],[.13501,.0127,.991],[.0593,.65951,.909],[.22379,.93392,.503],[.22412,.01855,.98],[.94271,.00944,.953],[.12395,.08594,.992],[.86935,.06315,.973],[.8861,.01888,.906],[.95812,.84635,.548],[.82345,.03288,.955],[.82546,.16699,.975],[.45025,.69303,.469],[.11055,.70182,.754],[.43451,.6748,.518],[.09179,.00814,.958],[.8201,.78809,.672],[.41273,.34212,.412],[.5742,.67676,.397],[.82479,.81478,.69],[.95678,.97135,.494],[.50017,.86328,.294],[.67102,.83659,.394],[.1397,.97396,.46],[.5665,.4541,.347],[.42881,.83789,.302],[.61876,.63053,.388],[.87504,.90592,.482],[.62077,.41699,.311],[.93869,.91178,.458],[.73233,.56966,.652],[.43551,.72461,.433],[.71089,.44076,.496],[.53836,.7347,.287],[.53166,.65332,.335],[.21742,.82227,.524],[.90084,.94759,.442],[.39765,.67188,.62],[.51022,.72298,.274],[.47069,.28711,.355],[.72027,.93327,.45],[.71558,.93066,.43],[.59095,.8125,.263],[.19564,.8265,.508],[.71893,.71224,.534],[.44858,.61947,.465],[.68107,.8265,.332],[.62278,.80013,.307],[.45092,.72135,.377],[.65561,.81673,.333],[.66533,.51855,.511],[.31625,.35905,.388],[.66131,.83236,.319]]},ux={node:"startups",credit:T("Säulen der Schöpfung: NASA, ESA/Hubble and the Hubble Heritage Team","Pillars of Creation: NASA, ESA/Hubble and the Hubble Heritage Team"),images:[{width:2048,url:"/universe/pillars-2048.webp"},{width:4096,url:"/universe/pillars-4096.webp"}],span:[.2663,.5721],window:[.45,.65],stars:[[.10417,.265,.996],[.93686,.87305,.989],[.61979,.75,.565],[.52138,.94238,.995],[.15885,.2875,.768],[.43381,.72656,.865],[.1875,.9175,.742],[.65885,.12,.756],[.61711,.8584,.787],[.63951,.05078,.491],[.0723,.16309,.958],[.40835,.31445,.99],[.69654,.07812,.967],[.23727,.04297,.971],[.26375,.09375,.975],[.11813,.34961,.951],[.19145,.27344,.963],[.87882,.74023,.986],[.28106,.87012,.958],[.29633,.96875,.939],[.78646,.63,.606],[.53157,.04199,.473],[.4349,.27,.688],[.30729,.7325,.603],[.52342,.58984,.413],[.56771,.525,.516],[.20052,.63,.568],[.96334,.82715,.905],[.48676,.77637,.519],[.30729,.5675,.485],[.33096,.20312,.552],[.5611,.59863,.83],[.34375,.76,.607],[.96979,.68066,.999],[.14664,.60645,.841],[.18432,.60352,.855],[.0611,.42969,.856],[.3391,.96777,.906],[.13849,.53516,.838],[.14766,.66211,.804],[.73177,.4,.694],[.91955,.71094,.875],[.25866,.24316,.921],[.98846,.90658,.994],[.56517,.50781,.513],[.611,.12402,.834],[.35031,.6084,.674],[.89308,.96777,.734],[.53385,.1375,.528],[.44603,.28418,.894],[.22396,.7625,.46],[.53225,.45866,.993],[.17821,.26302,.991],[.52138,.7168,.426],[.14562,.03646,.993],[.4131,.08626,.995],[.08079,.14779,.982],[.5628,.73307,.987],[.98506,.96387,.987],[.23999,.08659,.984],[.22471,.5791,.985],[.35608,.04004,.991],[.77359,.79362,.989],[.66497,.54948,.651],[.02172,.08464,.974],[.52172,.63444,.346],[.96232,.13379,.562],[.85336,.1084,.587],[.37475,.5752,.605],[.49389,.61914,.568],[.93381,.12012,.569],[.35336,.87109,.484],[.88018,.05566,.941],[.86015,.01497,.931],[.3537,.56543,.954],[.04107,.23991,.951],[.54379,.87793,.678],[.64325,.31706,.99],[.75967,.25,.667],[.2556,.06641,.658],[.95316,.92448,.976],[.62322,.67969,.699],[.74745,.0319,.894],[.05499,.69922,.646],[.65682,.74121,.669],[.65411,.05404,.946],[.18024,.58691,.965],[.53462,.07812,.65],[.82485,.45508,.664],[.06721,.54036,.946],[.36796,.10905,.703],[.5594,.35905,.964],[.52478,.91081,.976],[.55804,.86068,.96],[.55126,.1084,.969],[.7573,.04297,.397],[.89002,.93555,.958],[.47794,.03939,.984],[.68873,.47233,.985],[.10794,.62598,.554],[.42532,.9069,.95],[.2186,.44303,.985],[.85031,.61914,.977],[.89375,.58919,.965],[.73625,.02441,.471],[.54888,.95312,.742],[.41853,.64941,.505],[.24134,.49772,.954],[.16701,.80566,.582],[.04073,.05078,.395],[.10285,.89746,.603],[.43143,.111,.988],[.86864,.1543,.462],[.63136,.16406,.649],[.02546,.33887,.448],[.60625,.79395,.578],[.889,.26758,.5],[.10794,.90918,.578],[.40631,.65625,.475],[.111,.30371,.483],[.03768,.19434,.428],[.19756,.17969,.521],[.72675,.08626,.921],[.94196,.77246,.496],[.78106,.44238,.617],[.71012,.04199,.846],[.14766,.50293,.916],[.85234,.09473,.395],[.97828,.52116,.933],[.92566,.95898,.482],[.67176,.01042,.854],[.14766,.71777,.497],[.19654,.43945,.564],[.82179,.32227,.553],[.34827,.67773,.479],[.39715,.8776,.879],[.58248,.70898,.496],[.259,.70833,.853],[.0998,.5153,.885],[.45927,.71745,.844],[.20774,.1543,.493],[.66191,.28223,.631],[.40699,.55241,.881],[.10081,.41895,.517],[.90122,.94238,.516],[.31806,.27832,.941],[.73014,.12793,.472],[.2427,.66211,.827],[.15071,.22852,.828],[.58181,.38737,.888],[.78479,.67741,.933],[.93992,.58789,.616],[.76918,.39421,.94],[.67176,.02832,.781],[.84521,.83952,.87],[.56178,.01921,.812],[.43381,.47559,.603],[.16225,.42155,.864],[.47726,.01367,.89],[.65275,.09766,.531],[.69756,.09863,.483],[.42702,.05599,.918],[.06415,.10352,.336],[.77699,.0293,.354],[.22437,.47461,.921],[.71283,.88021,.906],[.45146,.97884,.913],[.54277,.16211,.868],[.72098,.90495,.885],[.49796,.03158,.822],[.87882,.72559,.839],[.11914,.72852,.472],[.43449,.90397,.837],[.16293,.92708,.826],[.23693,.92936,.839],[.86965,.1416,.381],[.5017,.80436,.864],[.88086,.08984,.352],[.26714,.17741,.849],[.16395,.11816,.4],[.66599,.23014,.825],[.65784,.1377,.866],[.72335,.2972,.862],[.61202,.82454,.805],[.6799,.64388,.854],[.51426,.53418,.385],[.39952,.4056,.964],[.73625,.56999,.842],[.26477,.18424,.804],[.22912,.55632,.774],[.43041,.2474,.915],[.41378,.9873,.852],[.48337,.42904,.889],[.58554,.3304,.522],[.48201,.43522,.8],[.01018,.04329,.721],[.58758,.84342,.665],[.23456,.76497,.481],[.66802,.03027,.797],[.89138,.09928,.746],[.05193,.07943,.7],[.31602,.56185,.745],[.49457,.44987,.696],[.01663,.19694,.705],[.93415,.34831,.748],[.0241,.08952,.668],[.68907,.03451,.741],[.26239,.5472,.815],[.21249,.03581,.744],[.97284,.04329,.664],[.56517,.37663,.807],[.91785,.40397,.73],[.78004,.1875,.732],[.11745,.60742,.745],[.19145,.56413,.775],[.60726,.05599,.752],[.55227,.02376,.742],[.26477,.6849,.716],[.84657,.10579,.663],[.9647,.21159,.639],[.39749,.5446,.755],[.01358,.21094,.643],[.85642,.98665,.755],[.11914,.67741,.732],[.08147,.97135,.809],[.58893,.85645,.821],[.93686,.81706,.696],[.32926,.02865,.775],[.53971,.91178,.793],[.03836,.44368,.742],[.11643,.32845,.711],[.74134,.21777,.736],[.10183,.13151,.643],[.51324,.111,.793],[.04243,.30794,.655],[.14392,.16081,.702],[.31874,.37598,.755],[.26375,.6735,.687],[.8554,.21875,.642],[.2909,.91829,.573],[.33333,.67904,.707],[.10896,.41504,.747],[.17719,.84245,.76],[.11677,.42188,.741],[.05329,.31022,.64],[.63951,.11947,.831],[.02308,.35417,.651],[.21724,.01855,.658],[.60896,.08398,.726],[.10523,.35384,.693],[.79124,.81315,.784],[.17346,.88607,.752],[.19484,.22201,.703],[.04107,.78906,.744],[.88697,.66764,.839],[.12288,.33952,.695],[.50238,.05697,.755],[.52206,.05176,.723],[.50102,.06348,.762],[.62356,.21549,.805]]},fx={node:"apps",credit:T("Krebsnebel: NASA, ESA and Allison Loll/Jeff Hester (Arizona State University). Acknowledgement: Davide De Martin (ESA/Hubble)","Crab Nebula: NASA, ESA and Allison Loll/Jeff Hester (Arizona State University). Acknowledgement: Davide De Martin (ESA/Hubble)"),images:[{width:2048,url:"/universe/crab-2048.webp"},{width:3864,url:"/universe/crab-3864.webp"}],span:[.2778,.5721],window:[.775,.8],stars:[[.86,.89,.764],[.6875,.8725,.723],[.9125,.71,.707],[.53,.0975,.765],[.4325,.1125,.395],[.815,.2575,.754],[.50879,.1123,.988],[.88184,.26562,.984],[.04297,.08691,.984],[.05664,.91406,.964],[.08984,.54004,.585],[.12109,.92188,.935],[.33398,.11426,.937],[.87988,.78711,.939],[.0918,.43848,.939],[.325,.8575,.588],[.18359,.83105,.56],[.16309,.88477,.999],[.27637,.06152,1],[.08073,.15007,.999],[.70508,.98698,1],[.02995,.62728,.999],[.24512,.44531,.83],[.74,.93,.332],[.65723,.84277,.998],[.74121,.74023,.632],[.0925,.1775,.316],[.59766,.03516,.863],[.51953,.96777,.86],[.8725,.8275,.298],[.0127,.92188,.999],[.21875,.96973,.775],[.2002,.88867,.779],[.33887,.06152,.745],[.05469,.89062,.746],[.1123,.23828,.739],[.69922,.6875,.821],[.07031,.46387,.764],[.43359,.92383,.728],[.31836,.63965,.938],[.16699,.22852,.703],[.96094,.96387,.723],[.55371,.03223,.673],[.10547,.68945,.655],[.85156,.9248,.674],[.47168,.91797,.691],[.55664,.09961,.735],[.96484,.41406,.643],[.08301,.75488,.842],[.95801,.38477,.644],[.11914,.83301,.664],[.7825,.9175,.207],[.39258,.11621,.396],[.73047,.27539,.971],[.31803,.91471,.535],[.64128,.80078,.701],[.3584,.78613,.855],[.78385,.55729,.893],[.865,.0775,.176],[.24577,.0459,.988],[.2347,.9834,.987],[.03255,.89746,.976],[.97331,.7321,.988],[.91406,.19434,.316],[.2207,.40723,.78],[.32715,.5599,.909],[.93848,.26758,.991],[.04688,.67188,.302],[.27767,.86686,.985],[.7725,.89,.144],[.74512,.2168,.922],[.38802,.13867,.391],[.3737,.91178,.538],[.2181,.69792,.998],[.73893,.78613,.981],[.90658,.31641,.538],[.2975,.1175,.121],[.87402,.12988,.476],[.0825,.1225,.119],[.75977,.76725,.989],[.6125,.075,.129],[.67773,.08398,.388],[.1575,.065,.112],[.81055,.3457,.894],[.34928,.0472,.975],[.03939,.47526,.974],[.22266,.36426,.576],[.05013,.22461,.929],[.0791,.82422,.969],[.92448,.11947,.899],[.7373,.07129,.991],[.99154,.66048,.901],[.90007,.67806,.952],[.22363,.8125,.711],[.49349,.14323,.552],[.86849,.90658,.859],[.59798,.95378,.842],[.98079,.77734,.851],[.43164,.1377,.981],[.4834,.66406,.961],[.25879,.2627,.975],[.49284,.07878,.492],[.69987,.88346,.827],[.90853,.41276,.962],[.89941,.12402,.143],[.03125,.71973,.333],[.01562,.61198,.744],[.20898,.80469,.647],[.87826,.23633,.715],[.12891,.46354,.984],[.65137,.19629,.755],[.16113,.23242,.445],[.89844,.5957,.314],[.25521,.56315,.986],[.28776,.27474,.668],[.08887,.36035,.428],[.1709,.96387,.411],[.37109,.8252,.777],[.88932,.22038,.634],[.30697,.30827,.98],[.8929,.41276,.667],[.62305,.87891,.41],[.84115,.79264,.865],[.69401,.73372,.993],[.88607,.66797,.898],[.80339,.2985,.854],[.91341,.60449,.428],[.09538,.84798,.811],[.5013,.22493,.835],[.06641,.49935,.44],[.05924,.56608,.515],[.40983,.88672,.642],[.13965,.05469,.349],[.90951,.28223,.515],[.78288,.6377,.731],[.49805,.0918,.3],[.39128,.95703,.763],[.34147,.38053,.889],[.07129,.22754,.34],[.37012,.9847,.332],[.15788,.95052,.722],[.89355,.14518,.764],[.93555,.88672,.341],[.55013,.07292,.726],[.97363,.3916,.341],[.03516,.74837,.563],[.15853,.75033,.924],[.50163,.13542,.957],[.16309,.03906,.14],[.72363,.11035,.345],[.85026,.60384,.632],[.64616,.80143,.954],[.90853,.29199,.551],[.39876,.6123,.981],[.1429,.19141,.645],[.67904,.13184,.883],[.14779,.64355,.793],[.03353,.61719,.665],[.06934,.85059,.152],[.9502,.94629,.637],[.15983,.83171,.565],[.05241,.30827,.614],[.28613,.20703,.328],[.31706,.42839,.986],[.40137,.65723,.812],[.8291,.87663,.621],[.10254,.67285,.57],[.19141,.20117,.13],[.05078,.38379,.275],[.98763,.23177,.585],[.86979,.07617,.598],[.5293,.21322,.976],[.35254,.05273,.27],[.74251,.85384,.6],[.65365,.10319,.383],[.37565,.83464,.793],[.1224,.5293,.956],[.21191,.88574,.179],[.07617,.41602,.263],[.51172,.20801,.646],[.7946,.87565,.552],[.93424,.2002,.56],[.31445,.93262,.277],[.78971,.94792,.537],[.63802,.17904,.963],[.56152,.38281,.969],[.05957,.75326,.544],[.63021,.03223,.509],[.93978,.03288,.504],[.25098,.5957,.691],[.09473,.78939,.492],[.93262,.52637,.288],[.2972,.7181,.899],[.45117,.15625,.44],[.91602,.03971,.488],[.77734,.18034,.964],[.5931,.13086,.53],[.40625,.94987,.502],[.83236,.16374,.587],[.88737,.1569,.414],[.8291,.8584,.242],[.76465,.95898,.233],[.34798,.57715,.96],[.44727,.96908,.482],[.84733,.47038,.722],[.9349,.76628,.484],[.30566,.8903,.474],[.23926,.40007,.781],[.23893,.87044,.467],[.89128,.55273,.487],[.5332,.20703,.563],[.22819,.55762,.757],[.59863,.34082,.998],[.22233,.49349,.987],[.69434,.65299,.734],[.80469,.4043,.793],[.81445,.09668,.286],[.01595,.98047,.414],[.03906,.70898,.289],[.93457,.6875,.216],[.27376,.5651,.663],[.53581,.70182,.969],[.50749,.97884,.412],[.06868,.36621,.409],[.93945,.65527,.212],[.64551,.11035,.323],[.77051,.89388,.394],[.54199,.19596,.73],[.02799,.35319,.384],[.25879,.60449,.653],[.08398,.88184,.179],[.2998,.16992,.188],[.68978,.65462,.831],[.92676,.71224,.685],[.47559,.94922,.184],[.46777,.49056,.995],[.16992,.46484,.607],[.86165,.60059,.836],[.28027,.05111,.359],[.26335,.98275,.364],[.2666,.56738,.548],[.86556,.7168,.772],[.57422,.11882,.771],[.04069,.93164,.345],[.6084,.8877,.183],[.65234,.8125,.851],[.04102,.80339,.661],[.29915,.26953,.569],[.80371,.96354,.352],[.01562,.79329,.363],[.71191,.16406,.514],[.13607,.79264,.751],[.66764,.55762,.959],[.03971,.73828,.697],[.73112,.32194,.965],[.66764,.93262,.334],[.69792,.12598,.458],[.20312,.03125,.319],[.75651,.87695,.335],[.40234,.30176,.825]]},px={node:"management",credit:T("Ringnebel: ESA/Webb, NASA, CSA, M. Barlow, N. Cox, R. Wesson","Ring Nebula: ESA/Webb, NASA, CSA, M. Barlow, N. Cox, R. Wesson"),images:[{width:2048,url:"/universe/ring-2048.webp"},{width:4096,url:"/universe/ring-4096.webp"}],span:[.2738,.5721],window:[.65,.775],stars:[[.88071,.195,.954],[.15482,.115,.835],[.76908,.97168,.957],[.18274,.7325,.764],[.23858,.4925,.943],[.84772,.09,.583],[.70051,.73,.576],[.34688,.28223,.919],[.96531,.92871,.777],[.07037,.04297,.805],[.54822,.8625,.457],[.65482,.7975,.472],[.34264,.4575,.825],[.11298,.13281,.874],[.18632,.65625,.52],[.08424,.3877,.837],[.48662,.55176,.936],[.91972,.33887,.874],[.86224,.76562,.774],[.84836,.61621,.762],[.78934,.9075,.391],[.50842,.75684,.842],[.76313,.53027,.928],[.8198,.8175,.37],[.84518,.8775,.354],[.0736,.89,.356],[.73604,.86,.349],[.84242,.62988,.62],[.92386,.105,.318],[.17867,.00977,.786],[.94914,.57845,.983],[.04361,.08301,.774],[.67005,.095,.34],[.86323,.57227,.618],[.06541,.96387,.666],[.36075,.85449,.727],[.5,.8875,.337],[.40355,.135,.375],[.48761,.94727,.717],[.91774,.61035,.722],[.11675,.91,.262],[.79187,.91309,.662],[.94549,.34766,.751],[.88702,.69629,.702],[.84264,.93,.325],[.1328,.55762,.73],[.25074,.03613,.595],[.56591,.85156,.711],[.47968,.27148,.902],[.24579,.14551,.642],[.55996,.83203,.715],[.77015,.35872,.984],[.91873,.53418,.471],[.26065,.18555,.659],[.37817,.8475,.27],[.50254,.7925,.403],[.20317,.74805,.6],[.59564,.17676,.668],[.9108,.42871,.7],[.95045,.81055,.616],[.89693,.33789,.711],[.76412,.64746,.524],[.3731,.4725,.734],[.19722,.37793,.816],[.7335,.805,.269],[.33756,.9275,.227],[.48985,.6175,.722],[.15059,.58691,.723],[.56091,.9175,.259],[.10208,.18652,.521],[.04658,.43652,.265],[.70305,.8825,.192],[.17259,.265,.242],[.89564,.36003,.71],[.93459,.06934,.429],[.41427,.09375,.471],[.18274,.8175,.202],[.11675,.6275,.22],[.2132,.2675,.305],[.80317,.97624,.867],[.68528,.9275,.168],[.63826,.43652,.852],[.51651,.13249,.863],[.45178,.1075,.25],[.9138,.94661,.962],[.08686,.9541,.961],[.2002,.71777,.403],[.07532,.49512,.34],[.82332,.11165,.95],[.49604,.55241,.955],[.30746,.97721,.974],[.13078,.19564,.967],[.464,.98893,.971],[.98283,.82161,.915],[.98646,.33203,.958],[.17867,.72168,.935],[.68065,.38607,.993],[.88243,.15072,.429],[.50297,.84082,.973],[.32805,.54883,.814],[.51536,.40234,.753],[.6115,.39453,.808],[.84974,.74056,.921],[.37384,.98047,.898],[.70367,.78906,.306],[.98316,.72721,.68],[.23984,.45801,.813],[.93824,.611,.879],[.43791,.2207,.824],[.07929,.8252,.27],[.11893,.52832,.351],[.76115,.13379,.314],[.1998,.62988,.736],[.04757,.35254,.201],[.3352,.96842,.803],[.86422,.15625,.248],[.02874,.25781,.52],[.93461,.99023,.709],[.48662,.84863,.252],[.47094,.17676,.708],[.67393,.07617,.53],[.30823,.91113,.496],[.46085,.38672,.738],[.04955,.03516,.478],[.85431,.91895,.224],[.87979,.47135,.685],[.83251,.86621,.431],[.06473,.76009,.954],[.83719,.03353,.889],[.71004,.01823,.88],[.10535,.97331,.889],[.93692,.47526,.413],[.09577,.03809,.877],[.75264,.94076,.9],[.4072,.11458,.674],[.14866,.24902,.254],[.98778,.88379,.857],[.65312,.74023,.616],[.69089,.17025,.905],[.95905,.42285,.877],[.04559,.79395,.395],[.09676,.60742,.867],[.47754,.45215,.972],[.86918,.68848,.296],[.51816,.47917,.983],[.23712,.63346,.859],[.12587,.68848,.414],[.98943,.56217,.841],[.73976,.06901,.808],[.90287,.28711,.581],[.59478,.94076,.612],[.89531,.82845,.838],[.68296,.67155,.973],[.47754,.82096,.641],[.60469,.83203,.867],[.29039,.88965,.368],[.1397,.59017,.633],[.83454,.72396,.866],[.66513,.77148,.936],[.3646,.57747,.97],[.95639,.68555,.428],[.90423,.24772,.89],[.6146,.90918,.538],[.23613,.43294,.759],[.1998,.37109,.716],[.53435,.53971,.973],[.24934,.70964,.869],[.61051,.63574,.9],[.7249,.53385,.864],[.72721,.58984,.982],[.94846,.0498,.377],[.35481,.2168,.426],[.30185,.30143,.954],[.90588,.54688,.384],[.75528,.61849,.968],[.98382,.37826,.783],[.21004,.59635,.857],[.74835,.66699,.888],[.76717,.42253,.957],[.27741,.33333,.797],[.84841,.8597,.324],[.63429,.82129,.41],[.11199,.74023,.373],[.09613,.6377,.346],[.87413,.32422,.6],[.20218,.91895,.285],[.74538,.63346,.726],[.63033,.94238,.336],[.92305,.51042,.566],[.14371,.8457,.289],[.61427,.2054,.462],[.93263,.20117,.241],[.82458,.64062,.297],[.55515,.72331,.928],[.58672,.1875,.332],[.58672,.58984,.735],[.70608,.39225,.816],[.9227,.15723,.328],[.65808,.11816,.346],[.24306,.34115,.729],[.19425,.70215,.359],[.69221,.33984,.871],[.98415,.10514,.58],[.72349,.77734,.269],[.51933,.95996,.353],[.09379,.50195,.422],[.37463,.44238,.832],[.91576,.68457,.34],[.19881,.65918,.471],[.95244,.54525,.282],[.26264,.0791,.28],[.18758,.4235,.943],[.83851,.34473,.95],[.33785,.88444,.378],[.46731,.59993,.854],[.80152,.92253,.41],[.21705,.02441,.258],[.17801,.57585,.715],[.88474,.56641,.431],[.73976,.53711,.783],[.70466,.83008,.311],[.83647,.09863,.271],[.29789,.19727,.427],[.70046,.74251,.5],[.60357,.92285,.304],[.74108,.33854,.824],[.09911,.79883,.27],[.35007,.41406,.789],[.46565,.56055,.927],[.77543,.43848,.954],[.74529,.42871,.752],[.19848,.68229,.279],[.46565,.21777,.843],[.90684,.59082,.313],[.22993,.30469,.412],[.01189,.72038,.77],[.09613,.04785,.219],[.98745,.09733,.746],[.59465,.20312,.442],[.66898,.16699,.292],[.35481,.48926,.75],[.85007,.7041,.808],[.21433,.60514,.933],[.86918,.53809,.437],[.74967,.07585,.711],[.9072,.80469,.764],[.90059,.30729,.504],[.87512,.69141,.301],[.4181,.24544,.783],[.31473,.14811,.812],[.01552,.40137,.674],[.50297,.1696,.602],[.01486,.31738,.657],[.4105,.39616,.812],[.05218,.62793,.685],[.07827,.22168,.692],[.58771,.49805,.755],[.71664,.50228,.747],[.79954,.46257,.764],[.5218,.92969,.719]]},mx={node:"live-produkt",credit:T("Orionnebel: NASA, ESA, M. Robberto (STScI/ESA) and the Hubble Space Telescope Orion Treasury Project Team","Orion Nebula: NASA, ESA, M. Robberto (STScI/ESA) and the Hubble Space Telescope Orion Treasury Project Team"),images:[{width:2048,url:"/universe/orion-2048.webp"},{width:4096,url:"/universe/orion-4096.webp"},{width:8192,url:"/universe/orion-8192.webp"}],span:[.2778,.5721],window:[.5,.65],stars:[[.6875,.8125,.919],[.13,.9275,.658],[.52832,.08008,.968],[.09375,.42285,.97],[.55371,.26758,.653],[.16113,.62402,.913],[.825,.585,.554],[.31934,.5127,.966],[.30371,.14258,.843],[.2825,.0825,.54],[.61426,.57812,.584],[.95996,.90137,.864],[.95215,.06543,.831],[.715,.2875,.586],[.4025,.0775,.449],[.91113,.96973,.708],[.94043,.89648,.714],[.535,.165,.474],[.29264,.14876,.983],[.6175,.6825,.601],[.21289,.18945,.423],[.36133,.50488,.981],[.32031,.77637,.851],[.22266,.13086,.773],[.64453,.77637,.834],[.8623,.33594,.437],[.74642,.00879,.998],[.64355,.50488,.508],[.74805,.48535,.883],[.555,.6725,.499],[.98568,.43522,.998],[.5791,.51367,.823],[.91634,.57812,.998],[.73828,.42773,.802],[.31,.71,.501],[.3325,.7675,.445],[.41309,.55957,.769],[.09831,.10254,.982],[.18359,.02246,.987],[.60677,.05664,.981],[.23242,.61133,.773],[.3623,.5918,.791],[.8252,.65039,.482],[.95768,.61393,.991],[.47233,.99089,.988],[.44792,.97982,.982],[.70703,.79492,.529],[.22168,.3457,.798],[.32487,.41667,.738],[.40527,.7168,.619],[.1862,.2373,.983],[.35645,.11296,.99],[.84798,.73568,.99],[.1901,.27018,.996],[.78646,.74414,.983],[.54688,.63965,.561],[.74707,.56152,.976],[.37077,.19141,.915],[.35742,.04199,.567],[.38281,.69792,.955],[.06706,.25911,.967],[.61361,.44564,.987],[.22201,.88704,.981],[.36947,.0319,.962],[.7959,.61816,.738],[.42773,.72656,.542],[.38574,.03385,.946],[.14258,.10482,.926],[.69368,.97591,.943],[.81673,.08822,.93],[.72624,.08203,.962],[.22526,.06901,.941],[.45866,.97754,.952],[.49316,.95117,.524],[.66309,.2959,.816],[.49284,.32259,.763],[.76693,.83366,.951],[.14876,.63151,.947],[.83691,.58822,.859],[.43066,.21191,.65],[.35156,.84863,.573],[.77246,.38835,.666],[.5166,.9043,.855],[.70312,.50684,.694],[.4834,.23633,.646],[.56055,.19824,.93],[.40039,.83105,.899],[.50521,.67122,.924],[.4668,.70312,.627],[.60938,.72493,.939],[.42676,.22559,.625],[.18555,.08203,.404],[.65918,.04395,.371],[.24674,.25456,.958],[.4873,.89941,.469],[.27539,.92773,.392],[.84538,.59798,.756],[.52669,.79102,.903],[.83496,.16016,.42],[.20312,.3584,.49],[.48177,.73568,.903],[.08496,.66309,.349],[.36751,.68294,.916],[.9847,.7526,.291],[.67676,.91699,.439],[.18652,.11523,.387],[.15625,.17676,.373],[.59896,.46712,.931],[.37598,.07031,.427],[.5166,.88184,.452],[.22266,.25488,.482],[.92383,.80469,.324],[.2334,.27669,.523],[.92773,.78906,.336],[.77441,.88086,.382],[.34668,.0127,.884],[.69141,.02734,.276],[.91504,.68164,.417],[.7959,.83301,.397],[.40723,.19824,.57],[.1696,.85319,.874],[.72168,.34212,.936],[.9707,.63151,.862],[.96777,.80078,.328],[.46615,.97721,.9],[.82715,.06445,.321],[.15885,.22135,.894],[.23958,.88477,.903],[.44727,.1709,.45],[.70312,.03158,.79],[.12402,.11393,.801],[.23698,.10449,.892],[.81348,.84863,.356],[.79915,.44401,.963],[.0778,.4554,.878],[.19629,.27637,.515],[.25781,.09505,.876],[.50684,.73145,.551],[.42285,.92546,.831],[.10938,.51953,.403],[.63965,.60156,.602],[.47754,.89355,.391],[.22005,.33529,.478],[.10124,.44401,.843],[.85319,.75423,.833],[.93262,.7373,.76],[.33984,.8418,.434],[.1123,.22298,.731],[.12565,.03613,.699],[.42904,.10905,.813],[.27214,.02148,.744],[.43522,.9873,.77],[.32715,.82617,.432],[.12012,.13639,.686],[.64844,.98503,.748],[.21029,.74772,.887],[.83691,.14648,.312],[.44238,.76465,.506],[.69336,.48926,.522],[.27799,.8112,.844],[.39551,.35449,.914],[.51204,.90755,.778],[.70996,.74805,.458],[.61328,.71191,.522],[.51367,.7627,.532],[.88021,.19401,.697],[.6888,.84277,.827],[.39258,.14453,.424],[.58105,.89355,.372],[.32064,.30273,.909],[.68066,.69727,.526],[.08008,.81836,.234],[.28743,.38672,.919],[.41862,.90039,.75],[.44922,.77832,.486],[.76172,.59375,.506],[.64062,.66309,.53],[.79883,.1582,.7],[.44596,.01953,.583],[.40039,.83691,.425],[.30762,.68262,.55],[.4235,.21257,.848],[.47363,.18457,.416],[.41406,.80078,.455],[.38607,.2998,.892],[.81836,.63542,.821],[.41211,.69336,.51],[.47461,.2334,.485],[.39551,.85254,.397],[.85579,.62272,.838],[.16634,.28906,.714],[.29264,.82617,.743],[.57324,.94238,.315],[.51758,.0459,.227],[.98079,.80241,.61],[.29004,.64551,.588],[.65039,.51204,.86],[.81348,.55859,.863],[.55078,.65267,.813],[.67285,.44824,.845],[.1849,.31315,.703],[.38965,.75391,.483],[.61361,.65299,.856],[.69922,.64941,.496],[.53613,.82064,.765],[.64518,.42253,.895],[.45996,.78125,.47],[.72363,.62565,.807],[.65723,.57227,.547],[.8151,.61979,.783],[.18066,.736,.692],[.55957,.77734,.476],[.57943,.43945,.91],[.23828,.09863,.31],[.42383,.16374,.694],[.56152,.64355,.491],[.71777,.6748,.505],[.6416,.47363,.801],[.20378,.61133,.87],[.53451,.60059,.798],[.32389,.28158,.855],[.84635,.55762,.875],[.66699,.63997,.769],[.56283,.19238,.687],[.43359,.73958,.746],[.39128,.72559,.754],[.7819,.66699,.745],[.35449,.68522,.767],[.73958,.5599,.787],[.38314,.29362,.775],[.31185,.27604,.861],[.60156,.69499,.747],[.27018,.56152,.873],[.60384,.78809,.68],[.90527,.45443,.704],[.22786,.58984,.836],[.24414,.57259,.828],[.8125,.59538,.713],[.69173,.45247,.715],[.65625,.65234,.728],[.65918,.45801,.713],[.20833,.49056,.713],[.65951,.34961,.828],[.54199,.95931,.502],[.33887,.64388,.773],[.62793,.39128,.786],[.26465,.61719,.806],[.36165,.52734,.904],[.42122,.0651,.343],[.31055,.63965,.768],[.20736,.18294,.548],[.4349,.26042,.647],[.40267,.56283,.883],[.32552,.27572,.768],[.89909,.0127,.635],[.43001,.61882,.723],[.35156,.62207,.745],[.63477,.02051,.66],[.23763,.59961,.772],[.65495,.26953,.714]]},ld=[],du=n=>[Math.cos(n.bearing)*Math.cos(n.height),Math.sin(n.height),Math.sin(n.bearing)*Math.cos(n.height)],T0=[lx,ux,hx,fx,px,mx,...ld.map(n=>({...n.picture,node:n.anchor,reach:14,apart:du(n)}))],gx=ld.map(n=>{const[e,t]=n.picture.span??[1,1];return{name:n.name,anchor:n.anchor,image:n.picture.images[0].url,credit:n.picture.credit,size:n.size,aspect:e*360/(t*174.8),dir:du(n)}});function Ax(n){const e=[...n.nodes],t=[...n.edges],i=new Set(e.map(r=>r.id)),a=new Map;for(const r of n.edges)r.primary&&a.set(r.from,[...a.get(r.from)??[],r.to]);const s=new Map(e.map(r=>[r.id,r])),o=(r,l=new Set)=>(a.get(r)??[]).some(c=>{var d;return!l.has(c)&&(l.add(c),!!((d=s.get(c))!=null&&d.remote)||o(c,l))});for(const r of ld){if(!i.has(r.anchor)||o(r.anchor))continue;const l=e.findIndex(d=>d.id===r.anchor);e[l]={...e[l],type:"Person"};const c=(d,h,u)=>{e.push({id:d,title:h,type:"Thema",summary:T(`Demo – steht hier, bis ${r.name} über den Hub teilt; dann ersetzt durch das, was ${r.name} wirklich teilt.`,`Demo – stands here until ${r.name} shares over the hub; then replaced by what ${r.name} really shares.`),remote:{share:"demo",origin:r.name,origId:d,bot:!1,online:!1,at:""}}),t.push({id:`${u}>${d}`,from:u,to:d,type:"UNTERTHEMA",sourceIds:[],primary:!0})};r.demo.forEach(([d,h],u)=>{const g=`demo-${r.anchor}-${u}`;c(g,d,r.anchor),h.forEach((v,b)=>c(`${g}-${b}`,v,g))})}return{...n,nodes:e,edges:t}}const vx={id:"tech",name:"Tech-Planet",description:"Maschinenwelt wie eine Platine: Metallplatten, Leiterbahnen mit Lötpunkten, nachts cyanfarben leuchtend, Orbitalringe mit Stationen – für Produktion, CAD, Prototypen, Code.",nameEn:"Tech planet",descriptionEn:"Machine world like a circuit board: metal plates, traces with solder points glowing cyan at night, orbital rings with stations – for production, CAD, prototypes, code.",colors:["#7a8698","#3fe0ff"],params:[{name:"lichter",hint:"Leuchten der Leiterbahnen und Werklichter auf der Nachtseite, 0 dunkel … 1 hell und dicht",default:.6},{name:"raster",hint:"Anteil der Fläche mit Leiterbahn-Raster, 0 kaum … 1 überall",default:.5},{name:"ringe",hint:"Orbitalringe und Stationen, 0 keine … 0.5 ein Ring … 1 zwei dichte Ringe",default:.5}],glsl:`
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
    }`},xx={id:"venus",name:"Venus",description:"Geschlossene, blassgoldene Wolkendecke ohne Blick auf den Boden, zarte Bänder, Y-förmige Strukturen und Polarwirbel unter dichtem Dunst – für Kunst, Ästhetik, Wärme.",nameEn:"Venus",descriptionEn:"Closed, pale golden cloud deck with no view of the ground, delicate bands, Y-shaped features and polar vortices under dense haze – for art, aesthetics, warmth.",colors:["#ecd9a8","#b8873f"],params:[{name:"baender",hint:"Kontrast der Wolkenbänder und Fäden, 0 glatt … 1 stark gebändert",default:.45},{name:"wirbel",hint:"Y-/C-Strukturen, Scherung und Polarwirbel, 0 ruhig … 1 stürmisch",default:.45},{name:"dunst",hint:"Dicke des Dunsts am Rand und Weichheit des Bilds, 0 dünn … 1 dicht",default:.65}],glsl:`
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
    }`},wx={id:"poesie",name:"Story-Planet",description:"Verträumte Marmorpapier-Welt: fließende Pastellbänder, Tintenmeere, die nachts leuchten, Strömungen wie Handschrift und ein Hauch Blattgold – für Texte, Stories, Künstler:innen.",nameEn:"Story planet",descriptionEn:"Dreamy marbled-paper world: flowing pastel bands, ink seas that glow at night, currents like handwriting and a touch of gold leaf – for texts, stories, artists.",colors:["#f3b8d8","#2b2366"],params:[{name:"baender",hint:"Pastellbänder, 0 sanfte einheitliche Lasur … 1 kräftige, gekämmte Marmorbänder",default:.6},{name:"tinte",hint:"Tintenmeere und ihr Leuchten auf der Nachtseite, 0 kaum … 1 große, hell leuchtende Buchten",default:.6},{name:"traum",hint:"Verträumtheit: Schrift, Goldschimmer, Wolkenschleier, Saum, 0 nüchtern … 1 sehr",default:.5}],glsl:`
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
    }`},bx={id:"gasriese",name:"Gasriese",description:"Gasriese mit Wolkenbändern, turbulenten Bandgrenzen, großen Sturmovalen und Saturnringen – für große, bündelnde Bots (management, finance).",nameEn:"Gas giant",descriptionEn:"Gas giant with cloud bands, turbulent band edges, large storm ovals and Saturn rings – for large bots that bring things together (management, finance).",colors:["#e2c59a","#9a5a36"],params:[{name:"baender",hint:"Zahl und Kontrast der Bänder, 0 wenige und sanft … 1 viele und kräftig",default:.5},{name:"stuerme",hint:"Sturmovale und Wirbel, 0 keine … 1 viele",default:.5},{name:"ringe",hint:"Ringsystem, 0 keins … 1 breit und hell",default:.6}],glsl:`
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
    }`},Mx={id:"ozean",name:"Ozeanplanet",description:"Fast nur Wasser: tiefe Ozeane mit Sonnenglanz, wenige Inseln und Atolle, Wolkenwirbel, Polkappen – für fließende, verbindende Bots.",nameEn:"Ocean planet",descriptionEn:"Almost only water: deep oceans with sun glint, few islands and atolls, cloud swirls, polar caps – for flowing, connecting bots.",colors:["#1f5fa8","#f2f5f7"],params:[{name:"wolken",hint:"Wolkenbedeckung, 0 klar … 1 dicht",default:.5},{name:"inseln",hint:"Anteil Land, 0 nur Wasser … 1 viele Inseln",default:.25},{name:"eis",hint:"Größe der Polkappen, 0 keine … 1 groß",default:.4}],glsl:`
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
    }`},Ex={id:"wueste",name:"Wüstenplanet",description:"Rostroter Wüsten-/Marsplanet mit dunklen Ebenen, Kratern, Canyon, Dünen und Polkappen – für Werkstatt, Handwerk, Grundlagenarbeit.",nameEn:"Desert planet",descriptionEn:"Rust-red desert/Mars planet with dark plains, craters, a canyon, dunes and polar caps – for workshop, craft, groundwork.",colors:["#b8613a","#f2ece4"],params:[{name:"krater",hint:"Kraterdichte, 0 glatt … 1 übersät",default:.5},{name:"polkappen",hint:"Größe der Polkappen, 0 keine … 1 groß",default:.4},{name:"staub",hint:"Staubschleier in der Luft, 0 klar … 1 Staubsturm",default:.3}],glsl:`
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
    }`},_x={id:"eis",name:"Eisplanet",description:"Glatte Eiswelt mit rotbraunen Rissen, Chaos-Schollen und Sonnenglanz – für Ordnung, Archiv, kühle Prüfung.",nameEn:"Ice planet",descriptionEn:"Smooth ice world with red-brown cracks, chaos floes and sun glint – for order, archives, cool review.",colors:["#ebe6d9","#7fb0d8"],params:[{name:"risse",hint:"Netz der Risse und Chaos-Schollen, 0 fast glatt … 1 dicht zerfurcht",default:.6},{name:"glanz",hint:"Glanz des Eises, 0 matt … 1 spiegelnd (Sonnenreflex, Randschimmer)",default:.5},{name:"dunst",hint:"kalter Dunst am Rand, 0 klar … 1 dünner Schleier",default:.25}],glsl:`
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
    }`},Sx={id:"lava",name:"Lavaplanet",description:"Schwarze Basaltkruste in Schollen, dazwischen glühende Risse, Lavaseen und Vulkane mit Ringablagerungen unter rauchigen Ascheschleiern – für Live-Betrieb, Hitze, Druck.",nameEn:"Lava planet",descriptionEn:"Black basalt crust in floes, glowing cracks between them, lava lakes and volcanoes with ring deposits under smoky veils of ash – for live operation, heat, pressure.",colors:["#2a201c","#ff6a1a"],params:[{name:"glut",hint:"Helligkeit und Temperatur der Glut, 0 dunkelrot glimmend … 1 weißglühend",default:.6},{name:"risse",hint:"Breite und Menge der Lavarisse und -seen, 0 wenige feine … 1 breit und überall",default:.5},{name:"asche",hint:"Ascheschleier über der Kruste, 0 klar … 1 dicht",default:.3}],glsl:`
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
    }`},yx={id:"dschungel",name:"Dschungelplanet",description:"Erdähnlich: Kontinente mit dichtem Regenwald, Savannen, Gebirgen und Flüssen, blaue Meere, Wolken mit Gewittertürmen und Zyklonen, spärliche Lichter an Küsten bei Nacht – für Leben, lokale Geschäfte, Menschen.",nameEn:"Jungle planet",descriptionEn:"Earth-like: continents with dense rainforest, savannas, mountains and rivers, blue seas, clouds with thunderheads and cyclones, sparse lights along the coasts at night – for life, local businesses, people.",colors:["#2a6e30","#1d4f8f"],params:[{name:"wald",hint:"Anteil Wald gegenüber Savanne/Wüste, 0 karg … 1 üppiger Regenwald",default:.65},{name:"wasser",hint:"Anteil Meer, 0 viel Land … 1 fast nur Inseln",default:.55},{name:"wolken",hint:"Wolkenbedeckung, 0 klar … 1 dicht",default:.5}],glsl:`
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
    }`},Cx={id:"kristall",name:"Kristallplanet",description:"Facettierte Kristallwelt wie eine Amethyst-Druse: einzelne Flächen blitzen im Sonnenlicht auf, Kanten und Risse leuchten von innen – für Ideen, Mind, Netzwerke.",nameEn:"Crystal planet",descriptionEn:"Faceted crystal world like an amethyst geode: single faces flash in the sunlight, edges and cracks glow from within – for ideas, Mind, networks.",colors:["#9b7bff","#7ff5ff"],params:[{name:"facetten",hint:"Größe der Facetten, 0 fein (viele kleine Kristalle) … 1 groß (wenige mächtige Flächen)",default:.5},{name:"leuchten",hint:"inneres Leuchten an Kanten und Rissen (auch nachts), 0 aus … 1 hell",default:.5},{name:"ringe",hint:"Ring aus Kristallsplittern, 0 keiner … 1 dicht",default:.3}],glsl:`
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
    }`},Bx={id:"stadt",name:"Stadtplanet",description:"Eine Stadt über den ganzen Planeten: metallgraue Bezirke und Blöcke bei Tag, warmes Lichternetz aus Ringstraßen und strahlenförmigen Achsen bei Nacht, Verkehrsbänder in der Umlaufbahn – für Regierung, Verwaltung, Zentren.",nameEn:"City planet",descriptionEn:"One city over the whole planet: metal-grey districts and blocks by day, a warm web of lights from ring roads and radial axes by night, traffic bands in orbit – for government, administration, centres.",colors:["#8c9098","#ffbe6e"],params:[{name:"lichter",hint:"Lichter der Stadt auf der Nachtseite, 0 dunkel … 1 dicht und hell",default:.6},{name:"achsen",hint:"Ringstraßen und strahlenförmige Achsen um die Zentren, 0 kaum … 1 deutlich",default:.55},{name:"verkehr",hint:"Verkehrsbänder in der Umlaufbahn, 0 keine … 1 vier dichte Bänder",default:.5}],glsl:`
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
    }`},Tx={id:"saturn",name:"Saturn",description:"Saturn nach Messwerten: abgeplatteter, blassgoldener Gasriese mit feinen Bändern, Sechseck am Nordpol und dem Ringsystem mit Cassini-Teilung, Schatten in beide Richtungen.",nameEn:"Saturn",descriptionEn:"Saturn by the measurements: a flattened, pale golden gas giant with fine bands, a hexagon at the north pole and the ring system with the Cassini Division, shadows in both directions.",colors:["#e7d3a8","#a9875c"],params:[{name:"baender",hint:"Kontrast der Wolkenbänder, 0 fast glatt … 1 kräftig (0.5 wie in echt)",default:.5},{name:"ringe",hint:"Dichte der Ringe, 0 keine … 0.6 wie in echt … 1 dichter",default:.6},{name:"sturm",hint:"weiße Sturmflecken in der Sturmallee, 0 ruhig … 1 viele",default:.25}],glsl:`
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
    }`},ta=[vx,xx,wx,bx,Mx,Ex,_x,Sx,yx,Cx,Bx,Tx],Rx=`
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
`,Bc=[{type:"saturn",ids:[]},{type:"stadt",ids:[],words:["regierung","verwaltung","government","stadt","city"]},{type:"tech",ids:[],words:["cad","prototyp","produktion","production","engine","technik","maschine","roboter","modell"]},{type:"tech",ids:[],params:{ringe:.9,lichter:.8},colors:["#8a8378","#ffb347"]},{type:"poesie",ids:[],words:["story","stories","gedicht","poesie","poetry","artist","kunstler","roman","schreiben","text","content"]},{type:"venus",ids:[],words:["kunst","art","print","malerei","bild"]},{type:"kristall",ids:[],words:["mind","idee","ideen","netzwerk","ki","ai","research"]},{type:"gasriese",ids:[],words:["management","kapital","finanz","quant"]},{type:"lava",ids:[],words:["live","betrieb","trading","go live"]},{type:"ozean",ids:[],words:["ozean","meer","insel","japan","app"]},{type:"dschungel",ids:[],words:["cafe","restaurant","laden","europa","europe","germany","geschaft","leben","startup","startups"]},{type:"wueste",ids:[],words:["werkstatt","daten","handwerk","code"]},{type:"eis",ids:[],words:["burokratie","archiv","ablage","validierung","ordnung","business"]}],Go=n=>/^#?[0-9a-f]{6}$/i.test(n)?[parseInt(n.replace("#","").slice(0,2),16)/255,parseInt(n.replace("#","").slice(2,4),16)/255,parseInt(n.replace("#","").slice(4,6),16)/255]:null,rr=n=>{const e=(n??"").trim().toLowerCase(),t=_n(e);return e?ta.find(i=>i.id===e)??ta.find(i=>_n(i.id)===t||_n(i.name)===t)??ta.find(i=>_n(i.name).startsWith(t)):void 0},Dx=(n,e)=>{const t=" "+_n(n)+" ";return e.some(i=>t.includes(" "+_n(i)+" "))};function Ix(n){const e=Bc.find(i=>{var a;return(a=i.ids)==null?void 0:a.includes(n.id)});if(e)return e;const t=n.path.slice(1).map(i=>i.title).reverse();for(const i of t){const a=Bc.find(s=>s.words&&Dx(i,s.words));if(a)return a}return null}function Is(n,e,t){const i=n.params.map(o=>{const r=e==null?void 0:e[o.name];return typeof r=="number"&&r>=0&&r<=1?r:o.default}),a=Go((t==null?void 0:t[0])??"")??Go(n.colors[0]),s=Go((t==null?void 0:t[1])??"")??Go(n.colors[1]);return{type:ta.indexOf(n),knobs:[i[0]??.5,i[1]??.5,i[2]??.5],colors:[a,s]}}function Ux(n,e=[]){const t=n.kind==="star";if(n.kind!=="planet"&&n.kind!=="moon"&&!t||n.path.some(r=>e.includes(r.id)))return null;const i=n.node.look,a=rr(i==null?void 0:i.type);if(i&&a)return Is(a,i.params,i.colors);if(t){const r=Bc.find(c=>{var d;return(d=c.ids)==null?void 0:d.includes(n.id)}),l=rr(r==null?void 0:r.type);return r&&l?Is(l,r.params,r.colors):null}if(vi)return Is(vi.type,vi.params,vi.colors);const s=Ix(n),o=rr(s==null?void 0:s.type);return s&&o?Is(o,s.params,s.colors):Is(ta[Math.min(ta.length-1,Math.floor(n.seed*ta.length))])}function hu(){var o,r;if(typeof location>"u")return null;let n=location.hash;try{n=decodeURIComponent(n)}catch{}const e=/schau=([^&]+)/.exec(n),t=e?rr(e[1]):void 0;if(!t)return null;const i=((o=/[&#]p=([^&]+)/.exec(n))==null?void 0:o[1].split(",").map(Number))??[],a=Object.fromEntries(t.params.map((l,c)=>[l.name,i[c]]).filter(([,l])=>Number.isFinite(l))),s=(r=/[&#]c=([^&]+)/.exec(n))==null?void 0:r[1].split(",").map(l=>"#"+l.replace("#",""));return{type:t,params:a,colors:s,key:n.replace(/[&#]?zu=[^&]*/,"")}}const vi=hu();typeof window<"u"&&window.addEventListener("hashchange",()=>{var n;(((n=hu())==null?void 0:n.key)??null)!==((vi==null?void 0:vi.key)??null)&&location.reload()});function Fx(n=[]){if(!vi)return null;const e=vi.type;return{title:T(`Schaukasten: ${e.name} – ${e.description}`,`Show case: ${e.nameEn??e.name} – ${e.descriptionEn??e.description}`),target:t=>{var i;return((i=t.bodies.filter(a=>a.kind==="planet"&&!a.path.some(s=>n.includes(s.id))).sort((a,s)=>s.radius-a.radius)[0])==null?void 0:i.i)??-1}}}const R0=vi?[vi.type]:ta,kx=Rx+R0.map(n=>n.glsl).join(`
`)+`
    vec4 planetSurface(vec2 p, float d, vec3 n, float cover) {
      ${R0.map(n=>`if (abs(vLook.x - ${ta.indexOf(n)}.0) < 0.5) return planet_${n.id}(p, d, n, cover);`).join(`
      `)}
      return vec4(-1.0);
    }`,Lx=["#ffb45e","#ffd75e","#ff8fa3","#8fb8ff","#9be37a","#5ee6c8","#ffe9a8","#c9a2ff","#7fd4ff","#ff9d6e","#c3c9d6"],Tc={id:"weltall",name:T("Weltall","Space"),aliases:xi()==="en"?["Weltall","Weltraum","All","Space","Universe","Cosmos","Stars"]:["Weltraum","All","Space","Kosmos","Sterne"],kinds:{sun:T("Schwarzes Loch","Black hole"),star:T("Stern","Star"),planet:"Planet",moon:T("Mond","Moon"),dust:T("Staub","Dust"),person:T("Lichtpunkt","Point of light"),station:"Station"},palette:{bg:["#03040b","#4a2390","#11688f"],sun:"#ffd27a",regions:["#ff9a4d","#6ec3ff","#c58bff","#7dffb0","#ff6fa8","#ffe36e","#5ee6e0","#b0b8ff"],life:["#ffb3d1","#b6ffa1","#ffe0a3"],sectors:Lx,dust:"#8d8f99",station:"#cfd8e6",blocker:"#ff3b30",active:"#3dff7a",select:"#ffffff"},motion:n=>Tf(n,T0),credit:T("Milchstraße: NASA/JPL-Caltech (künstlerische Darstellung)","Milky Way: NASA/JPL-Caltech (artist's concept)"),look:n=>{var e;return Ux(n,(e=Tc.backdrops)==null?void 0:e.map(t=>t.node))},shows:()=>{var n;return Fx((n=Tc.backdrops)==null?void 0:n.map(e=>e.node))},backdrops:T0,far:gx,background:`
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
    }`,body:kx+sx+`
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
      if(vKind < 0.5 && vLook.x < -1.5) return blackHole(p,d);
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
    }`,orbit:{color:"#9fb4ff",alpha:.3,dash:0,width:1.1},labels:{font:'"Avenir Next", "Helvetica Neue", system-ui, sans-serif',color:"#e9eeff",shadow:"0 0 6px #000, 0 0 2px #000",transform:"uppercase",spacing:"0.12em"},ui:{accent:"#9fc0ff",panel:"rgba(8, 10, 24, 0.72)",text:"#e9eeff",page:"#03040b"}},Ui=[Tc],Px=["openai","elevenlabs","system"],D0=["niedrig","normal","hoch"];function Us(n){try{return localStorage.getItem(n)}catch{return null}}function Vo(n,e){try{localStorage.setItem(n,e)}catch{}}function Nx(n,e,t){const i=document.createElement("section");i.className="tsettings",i.id="talk-settings",n.setAttribute("aria-controls",i.id),e.append(i);function a(E,C){const x=document.createElement("label");x.append(E,C),i.append(x)}const s=document.createElement("input");s.type="checkbox",s.checked=Us("mind-universe-speak")!=="0",s.onchange=()=>{Vo("mind-universe-speak",s.checked?"1":"0"),s.checked||t()},a(T("Sprachausgabe","Voice output"),s);const o=document.createElement("select");o.add(new Option("ChatGPT (OpenAI)","openai")),o.add(new Option("ElevenLabs","elevenlabs")),o.add(new Option("Mac (Anna)","system"));const r=Us("mind-universe-tts-provider");o.value=Px.includes(r)?r:"openai",a(T("Anbieter","Provider"),o);const l=document.createElement("select");a(T("Stimme","Voice"),l);const c=document.createElement("select"),d=xi()==="de"?{niedrig:"Niedrig",normal:"Normal",hoch:"Hoch"}:{niedrig:"Low",normal:"Normal",hoch:"High"};for(const E of D0)c.add(new Option(d[E],E));a(T("Empfindlichkeit beim Reinreden","Sensitivity to interruptions"),c);const h=document.createElement("div");h.setAttribute("role","status"),i.append(h);let u=null,g=0,v;const b=()=>o.value,m=()=>"mind-interruption-"+(u??"mind"),f=()=>"mind-universe-voice-"+b()+"-"+(u??"mind");function _(){++g,i.hidden=!0,n.setAttribute("aria-expanded","false")}function S(){var p,w;const E=b(),C=E==="elevenlabs"?(v==null?void 0:v.elevenVoices)??[]:E==="openai"?((v==null?void 0:v.openaiVoices)??[]).map(N=>[N,N]):[],x=(E==="elevenlabs"&&u?(p=v==null?void 0:v.botVoices)==null?void 0:p[u]:void 0)??((v==null?void 0:v.provider)===E?v.voice:"");l.replaceChildren(new Option(E==="system"?"Anna":x?T("Vorgabe · ","Preset · ")+(((w=C.find(([N])=>N===x))==null?void 0:w[1])??T("hinterlegte Stimme","stored voice")):T("Standardstimme","Default voice"),""));for(const[N,F]of C)l.add(new Option(F,N));l.value=Us(f())??"",l.selectedIndex<0&&(l.value=""),l.disabled=!C.length,h.textContent=""}return n.onclick=async()=>{if(!i.hidden){_();return}i.hidden=!1,n.setAttribute("aria-expanded","true"),S();const E=++g;v||(h.textContent=T("Stimmen werden geladen …","Loading voices …"));try{const C=await fetch("/api/tts/settings");if(!C.ok)throw new Error;const x=await C.json();E===g&&(v=x,S())}catch{E===g&&(h.textContent=T("Stimmenliste konnte nicht geladen werden.","Could not load the list of voices."))}},o.onchange=()=>{Vo("mind-universe-tts-provider",o.value),S()},l.onchange=()=>{Vo(f(),l.value)},c.onchange=()=>{Vo(m(),c.value)},_(),{close:_,addField(E,C){a(E,C),i.append(h)},openChannel(E){u=E;const C=Us(m());c.value=D0.includes(C)?C:"normal"},sensitivity:()=>c.value,enabled:()=>s.checked,output:()=>({provider:b(),voice:Us(f())||void 0})}}const Qx=.15,Ox=.045,zx=.36,lr=new Set,Rc=new Set,yr=()=>lr.size?Qx:1;function Gx(){const n=Symbol("voice-input");return e=>{if(lr.has(n)===e)return;const t=yr();e?lr.add(n):lr.delete(n);const i=yr();if(t!==i)for(const a of Rc)a(i)}}function Vx(n){return Rc.add(n),n(yr()),()=>Rc.delete(n)}const Hx="data:text/javascript;base64,Ly8gQmF0Y2ggbW9ubyBzYW1wbGVzIHNvIHZvaWNlIGFjdGl2aXR5IGNhbiBrZWVwIHRoZSBvbnNldCBvZiBhIG5ldyB1dHRlcmFuY2UuCmNsYXNzIFZvaWNlSW5wdXQgZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3IgewogIGJ1ZmZlciA9IG5ldyBGbG9hdDMyQXJyYXkoMTAyNCk7CiAgdXNlZCA9IDA7CiAgcHJvY2VzcyhpbnB1dHMpIHsKICAgIGZvciAoY29uc3Qgc2FtcGxlIG9mIGlucHV0c1swXT8uWzBdID8/IFtdKSB7CiAgICAgIHRoaXMuYnVmZmVyW3RoaXMudXNlZCsrXSA9IHNhbXBsZTsKICAgICAgaWYgKHRoaXMudXNlZCA9PT0gdGhpcy5idWZmZXIubGVuZ3RoKSB7CiAgICAgICAgdGhpcy5wb3J0LnBvc3RNZXNzYWdlKHRoaXMuYnVmZmVyLCBbdGhpcy5idWZmZXIuYnVmZmVyXSk7CiAgICAgICAgdGhpcy5idWZmZXIgPSBuZXcgRmxvYXQzMkFycmF5KDEwMjQpOwogICAgICAgIHRoaXMudXNlZCA9IDA7CiAgICAgIH0KICAgIH0KICAgIHJldHVybiB0cnVlOwogIH0KfQpyZWdpc3RlclByb2Nlc3NvcignbWluZC1pbnB1dCcsIFZvaWNlSW5wdXQpOwo=";function Wx(n,e){const t=n.reduce((r,l)=>r+l.length,0),i=new ArrayBuffer(44+t*2),a=new DataView(i),s=(r,l)=>[...l].forEach((c,d)=>a.setUint8(r+d,c.charCodeAt(0)));s(0,"RIFF"),a.setUint32(4,i.byteLength-8,!0),s(8,"WAVE"),s(12,"fmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,1,!0),a.setUint32(24,e,!0),a.setUint32(28,e*2,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),s(36,"data"),a.setUint32(40,t*2,!0);let o=44;for(const r of n)for(const l of r)a.setInt16(o,Math.round(Math.max(-1,Math.min(1,l))*32767),!0),o+=2;return new Blob([i],{type:"audio/wav"})}async function uu(n,e){const t=new AudioContext,i=Gx();let a;const s=()=>{i(!1),a==null||a.getTracks().forEach(o=>o.stop()),t.state!=="closed"&&t.close()};n.addEventListener("abort",s,{once:!0});try{let o=function(){i(!1),d=[],h=[],u=g=v=0};await t.resume(),a=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1}}),n.throwIfAborted(),await t.audioWorklet.addModule(Hx),n.throwIfAborted();const r=new AudioWorkletNode(t,"mind-input",{numberOfOutputs:1,outputChannelCount:[1]}),l=t.createGain();l.gain.value=0,r.connect(l).connect(t.destination),t.createMediaStreamSource(a).connect(r);let c=.002,d=[],h=[],u=0,g=0,v=0;return r.port.onmessage=({data:b})=>{var w;const m=e.mode(),f=((w=e.preferences)==null?void 0:w.call(e))??{pause:1.3};if(n.aborted||m==="muted"){o();return}let _=0;for(const N of b)_+=N*N;const S=Math.sqrt(_/b.length),E=b.length/t.sampleRate;e.level(Math.min(1,S*7));const C=e.sensitivity(),x=m==="barge"?{niedrig:.018,normal:.007,hoch:.0035}[C]:.009,p=Math.max(x,c*(C==="hoch"?2:3));if(!h.length&&S<p&&(c+=(S-c)*.025),h.length)h.push(b);else{if(d.push(b),d.length>Math.ceil(.4/E)&&d.shift(),u=S>p?u+E:Math.max(0,u-E*.55),i(u>=.02),u<(m==="barge"&&C==="niedrig"?.13:.055))return;i(!0),m==="barge"&&e.interrupt(),h=d,d=[],i(!0)}if(v+=E,g=S>Math.max(.0035,c*2)?0:g+E,g>=f.pause||v>=90){const N=Wx(h,t.sampleRate);o(),e.utterance(N)}},o}catch(o){throw n.removeEventListener("abort",s),s(),o}}const I0="mind-claude-chat-clean-v1",nn=(n,e="",t)=>{const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i},ds=n=>({method:"POST",body:JSON.stringify(n)});function Yx(n){const e=document.getElementById("talk"),t=document.getElementById("talkbtns"),i=nn("div","thead"),a=nn("div","ttitle"),s=nn("div","tsub"),o=nn("button","tclose","×"),r=nn("div","tphase");r.setAttribute("role","status");const l=nn("div","tlog"),c=nn("div","trow"),d=nn("textarea"),h=nn("button","tmic"),u=nn("button","tsend","↑");for(const A of[o,h,u])A.type="button";h.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-3 0h6"/></svg>',d.rows=1,d.spellcheck=!1,o.title=T("Schließen","Close"),h.title=T("Sprechen","Speak"),u.title=T("Senden (Enter)","Send (Enter)");const g=nn("button","tvoice tspeaker");g.type="button",g.setAttribute("aria-label",T("Sprachausgabe","Voice output")),g.title=T("Sprachausgabe","Voice output"),g.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zM15 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"/></svg>';const v=nn("div","tnames");v.append(a,s);const b=nn("div","tvoice-menu");b.append(g),i.append(v,b,o),c.append(d,u,h),e.append(i);const m=Nx(g,b,()=>{ze(),ct()});e.append(l,r,c);const f=nn("button","tb mind adaptive-action"),_=nn("button","tb body adaptive-action");for(const A of[f,_]){A.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8 9 9 0 0 1-3.5-.7L4 20l1.2-4.1A8 8 0 1 1 20 11.5Z"/><path d="M8 11.5h8M10 14.5h4"/></svg>';const z=nn("span","adaptive-tooltip");z.setAttribute("aria-hidden","true"),A.append(z)}const S=(A,z)=>{A.setAttribute("aria-label",z),A.querySelector(".adaptive-tooltip").textContent=z};S(f,T("Mit Mind sprechen","Talk to Mind")),f.type=_.type="button",_.hidden=!0,t.append(f);let E=null,C=null,x=null,p=[];try{p=JSON.parse(localStorage.getItem(I0)??"[]")}catch{p=[]}const w=new Map,N=[];let F=null,y,L=null,Q=!1,D=!1,V=0;const ne={pause:1.3,speed:1,length:"kurz",style:T("natürlich","natural"),effort:"medium"};let R={...ne};try{R={...ne,...JSON.parse(localStorage.getItem("mind-voice-pref")||"{}")}}catch{}for(const[A,z,ie]of[["length",T("Antwortlänge","Answer length"),["Gespräch","kurz","normal","ausführlich"]],["effort",T("Denken","Thinking"),["low","medium","high"]]]){const $=nn("select"),fe=xi()==="de"?{}:{Gespräch:"Conversation",kurz:"short",ausführlich:"detailed"};for(const ve of ie)$.add(new Option(fe[ve]??ve,ve));$.value=R[A],$.onchange=()=>{R[A]=$.value,B()},m.addField(z,$)}for(const[A,z,ie,$,fe]of[["pause",T("Sprechpause (Sek.)","Speech pause (sec.)"),.5,4,.1],["speed",T("Sprechtempo","Speech rate"),.75,1.5,.05]]){const ve=nn("input");ve.type="number",ve.min=String(ie),ve.max=String($),ve.step=String(fe),ve.value=String(R[A]),ve.onchange=()=>{Number.isFinite(ve.valueAsNumber)&&(R[A]=Math.max(ie,Math.min($,ve.valueAsNumber))),ve.value=String(R[A]),B()},m.addField(z,ve)}const q=nn("input");q.maxLength=160,q.value=R.style,q.onchange=()=>{R.style=q.value,B()},m.addField(T("Gesprächsstil","Conversation style"),q);function B(){try{localStorage.setItem("mind-voice-pref",JSON.stringify(R))}catch{}}let U=null,H=!1,J="",Y=null,X=null;const re=fetch("/api/claude/settings").then(A=>A.json()).catch(()=>null);let we=new AbortController;const Me=matchMedia("(prefers-reduced-motion: reduce)");let se=0,le=[],Ve=!1,ge=null;const Ie=(A,z)=>{if(A=A.replace(/[*_#`>]+/g,"").trim(),!m.enabled()||!A)return;const ie=we.signal;le.push(fetch("/api/tts",{...ds({text:A,fast:!0,nodeId:z,...m.output()}),signal:ie}).then(async $=>{if($.status===200)return $.blob();if(!$.ok)throw new Error((await $.json()).error||$.statusText);return null}).catch($=>(ie.aborted||Ye(T("Sprachausgabe: ","Voice output: ")+$.message),null))),Ve||Ce()};async function Ce(){Ve=!0;const A=se;for(ct();le.length&&A===se;){const z=await le.shift();if(A!==se||!z)continue;const ie=new Audio(URL.createObjectURL(z));ge=ie,ie.playbackRate=R.speed,await new Promise($=>{const fe=ie;fe.onended=fe.onerror=fe.onpause=()=>$(),fe.play().catch(()=>$())}),URL.revokeObjectURL(ie.src),ge===ie&&(ge=null)}A===se&&(Ve=!1,ct())}const ze=()=>{se++,we.abort(),we=new AbortController,le=[];const A=ge;ge=null,A==null||A.pause(),Ve=!1},tt=(A,z,ie)=>{for(;;){const $=A.match(/^([\s\S]*?[.!?…:;])(\s+)/)??A.match(/^([\s\S]*?)\n+/);if(!$)break;Ie($[1],ie),A=A.slice($[0].length)}return z&&A.trim()&&(Ie(A,ie),A=""),A},rt=A=>{let z=w.get(A.id);if(!z){const ie=A.botId?n.thread(A.botId,A.botId===A.id?null:A.id):{threadId:null,msgs:[]};z={threadId:ie.threadId,lines:ie.msgs.map($=>({who:$.role==="user"?"me":"them",text:$.content}))},w.set(A.id,z)}return z};function ct(){e.hidden=!E,e.dataset.channel=E??"",document.body.classList.toggle("talking",!!E),f.classList.toggle("on",E==="mind"),_.classList.toggle("on",E==="body"),_.hidden=!(C!=null&&C.botId),C&&S(_,T(`Mit ${C.title} direkt reden`,`Talk directly to ${C.title}`));const A=Ve?"speaking":H||D?"thinking":y&&Q?"listening":"idle";if(c.dataset.mode=Q?"voice":"text",c.dataset.phase=A,h.setAttribute("aria-pressed",String(Q)),h.setAttribute("aria-label",Q?T("Zur Texteingabe wechseln","Switch to typing"):T("Zur Spracheingabe wechseln","Switch to speaking")),h.title=h.getAttribute("aria-label"),d.inert=u.inert=Q,e.dataset.mic=y&&Q?"on":"off",r.textContent={speaking:T("Spricht","Speaking"),thinking:J||T("Denkt nach","Thinking"),listening:T("Hört zu","Listening"),idle:Q?T("Mikrofon startet …","Microphone starting …"):""}[A],u.textContent=H||Ve?"■":"↑",u.title=H||Ve?T("Stopp","Stop"):T("Senden (Enter)","Send (Enter)"),!E)return;const z=x;a.textContent=E==="mind"?"Mind":(z==null?void 0:z.title)??"",s.textContent=E==="mind"?T("weiß über alles Bescheid","knows about everything"):z!=null&&z.botId?z.botId===z.id?T("antwortet persönlich","answers in person"):T(`es antwortet ${z.botTitle}`,`${z.botTitle} answers`):T("kein Bot zuständig","no bot in charge"),d.placeholder=E==="mind"?T("Mind etwas fragen oder auftragen …","Ask Mind something or give it a task …"):T(`${(z==null?void 0:z.title)??""} etwas sagen …`,`Say something to ${(z==null?void 0:z.title)??""} …`);const ie=E==="mind"?[...p.slice(-14).map(fe=>({who:fe.role==="user"?"me":"them",text:fe.content})),...N.slice(-3)]:z?rt(z).lines.slice(-14):[],$=ie.map(fe=>nn("div","tm "+fe.who,fe.text));ie.length||$.push(nn("div","tm info",E==="mind"?T("Frag Mind nach allem, was hier zu sehen ist – es kann dich auch hinfliegen.","Ask Mind about anything you see here – it can also fly you there."):T("Noch kein Gespräch. Schreib oder sprich.","No conversation yet. Type or speak."))),l.replaceChildren(...$),l.scrollTop=l.scrollHeight}const wt=A=>{if(!(A==="body"&&!C)){if(E===A&&(A==="mind"||(x==null?void 0:x.id)===(C==null?void 0:C.id))){Rt();return}m.close(),Ue(),E=A,A==="body"&&(x=C),m.openChannel(A==="body"?(x==null?void 0:x.botId)??null:null),ct(),d.focus({preventScroll:!0})}};function qt(A){var ve,ae,oe,ce;const z=P=>fetch("/api/claude/ui-result",ds({id:A.id,...P})).catch(()=>{});if(A.kind==="bildschirm_ansehen"){const P=n.shot();return void z(P?{result:T("Bildschirmfoto der Universum-Ansicht.","Screenshot of the universe view."),image:P}:{result:T("Bildschirmfoto ging nicht.","The screenshot did not work.")})}if(A.kind!=="ui_anzeigen")return void z({result:T("Das geht in der Universum-Ansicht nicht (nur in der 2D-Karte). Hier gibt es: Körper anfliegen, herauszoomen, Karte mit Text zeigen. Sag dem Nutzer das kurz.",`That does not work in the universe view (only in the 2D map). Here you can: fly to bodies, zoom out, show a card with text. Tell ${Hu()} briefly.`)});const ie=A.action??{},$=[],fe=[(ve=ie.camera)==null?void 0:ve.fly_to,(ae=ie.camera)==null?void 0:ae.follow,ie.node,(oe=ie.highlight)==null?void 0:oe[0]].find(P=>typeof P=="string"&&!!P);fe?$.push(n.fly(fe)?T(`zu ${fe} geflogen`,`flew to ${fe}`):T(`Knoten ${fe} nicht gefunden`,`node ${fe} not found`)):((ce=ie.camera)!=null&&ce.reset||ie.zoom==="fit"||ie.zoom==="out")&&(n.overview(),$.push(T("herausgezoomt","zoomed out"))),(typeof ie.title=="string"||typeof ie.text=="string")&&(N.push({who:"info",text:[ie.title,ie.text,typeof ie.link=="string"&&/^https:\/\//.test(ie.link)?ie.link:""].filter(Boolean).join(`
`)}),$.push(T("Karte gezeigt","card shown"))),z({result:T(`${$.join(" · ")||"In der Universum-Ansicht gibt es nur Anfliegen, Herauszoomen und Textkarten"}. Bildschirm jetzt: ${n.screen()}`,`${$.join(" · ")||"The universe view only has flying to bodies, zooming out and text cards"}. Screen now: ${n.screen()}`)})}function _t(){var ie;const A=[];let z=Date.now();for(let $=p.length-1;$>=0&&A.length<16;$--){const fe=p[$],ve=fe.at??0;if(z-ve>20*6e4)break;A.unshift(fe),z=ve}for(;((ie=A[0])==null?void 0:ie.role)==="assistant";)A.shift();return A}async function Jt(A,z){const ie=await re;if(z!==V)return;if(!(ie!=null&&ie.hasKey)){N.push({who:"err",text:T("Der Claude-API-Schlüssel fehlt. Bitte einmal in der Karte über den Mind-Knopf hinterlegen.","The Claude API key is missing. Please add it once in the map via the Mind button.")});return}p.push({role:"user",content:A,at:Date.now()});const $={role:"assistant",content:"",at:Date.now()};let fe="",ve="",ae=!1;Y=new AbortController;try{const oe=await fetch("/api/claude/chat",{...ds({messages:_t(),cleanSession:!0,model:ie.model,screen:n.screen(),voicePreferences:{length:R.length,style:R.style,effort:R.effort}}),signal:Y.signal});if(!oe.ok)throw new Error("HTTP "+oe.status);const ce=oe.body.getReader(),P=new TextDecoder;let ue="";for(;;){const{value:de,done:_e}=await ce.read();if(_e)break;ue+=P.decode(de,{stream:!0});let ye;for(;(ye=ue.indexOf(`

`))>=0;){const Te=ue.slice(0,ye);if(ue=ue.slice(ye+2),!Te.startsWith("data: "))continue;const Xe=JSON.parse(Te.slice(6));z===V&&(Xe.t==="delta"?($.content+=Xe.d,ae||(p.push($),U=$,ae=!0),fe=tt(fe+Xe.d,!1),ct()):Xe.t==="ui"?qt(Xe):Xe.t==="changed"?n.changed():Xe.t==="error"&&(ve=Xe.error))}}}catch(oe){oe.name!=="AbortError"&&(ve=T(`Verbindung: ${oe.message}`,`Connection: ${oe.message}`))}if(z===V){Y=null,U=null,tt(fe,!0),$.content=$.content.trim(),$.at=Date.now(),ve&&N.push({who:"err",text:ve});try{localStorage.setItem(I0,JSON.stringify(p.filter(oe=>oe.content).slice(-60)))}catch{}}}async function jt(A,z,ie,$){var ve,ae;const fe=rt(A);if(fe.lines.push({who:"me",text:z}),!A.botId){fe.lines.push({who:"err",text:T("Für diesen Körper ist kein Bot zuständig.","No bot is in charge of this body.")});return}try{const oe=await fetch("/api/bot/run",ds({nodeId:A.botId,text:z+(xi()!=="de"?R.length==="Gespräch"?`
[Gesprächsmodus: Answer in English, as a turn in a conversation. Yes or no if that is enough, otherwise one sentence. No report, no list. Go into detail only when I say "explain".]`:`
[Gesprächsstil: `+R.style+"; answer length: "+({kurz:"short",ausführlich:"detailed"}[R.length]??R.length)+"; answer in English]":R.length==="Gespräch"?`
[Gesprächsmodus: Antworte als Zug im Gespräch. Ja oder Nein, wenn das genügt, sonst ein Satz. Kein Bericht, keine Aufzählung. Ausführlich nur, wenn ich „erklär mir“ sage.]`:`
[Gesprächsstil: `+R.style+"; Antwortlänge: "+R.length+"]"),threadId:fe.threadId,via:ie?"stimme":"text",about:A.botId===A.id?null:A.id}));if(!oe.ok)throw new Error(await oe.text());let ce=await oe.json();if($!==V){fetch("/api/bot/cancel",ds({runId:ce.id}));return}for(X=ce.id,fe.threadId=ce.threadId,n.changed();$===V&&ce.status==="läuft"&&X===ce.id;){if(J=lh((ae=(ve=ce.steps)==null?void 0:ve.at(-1))==null?void 0:ae.text,xi()),ct(),await new Promise(ue=>setTimeout(ue,1500)),$!==V)return;ce=(await(await fetch("/api/bot/runs")).json()).find(ue=>ue.id===ce.id)??ce}if($!==V||X!==ce.id)return;ce.status==="fertig"&&ce.reply?(fe.lines.push({who:"them",text:ce.reply.trim()}),tt(ce.reply,!0,A.botId)):fe.lines.push({who:"err",text:ce.error||T("Der Lauf ist ohne Antwort zu Ende gegangen.","The run ended without an answer.")})}catch(oe){if($!==V)return;fe.lines.push({who:"err",text:T(`Nicht gesendet: ${oe.message}`,`Not sent: ${oe.message}`)})}$===V&&(X=null),n.changed()}async function Ht(A,z=!1){if(A=A.trim(),!A||!E)return;(H||Ve)&&W(),L==null||L.abort(),L=null,D=!1,y==null||y();const ie=++V;ze(),H=!0,J="",ct(),E==="mind"?await Jt(A,ie):x&&await jt(x,A,z,ie),ie===V&&(H=!1,J="",ct())}function W(){U&&(p=p.filter(A=>A!==U),U=null),++V,ze(),Y==null||Y.abort(),Y=null,X&&(fetch("/api/bot/cancel",ds({runId:X})),X=null),H=!1,J=""}function en(){W(),ct()}function St(){Q=!1,F==null||F.abort(),F=null,y=void 0,L==null||L.abort(),L=null,D=!1,h.style.removeProperty("--voice-level")}function kt(){Q&&(St(),ct()),d.focus({preventScroll:!0})}function Ue(){St(),W()}function Rt(){m.close(),Ue(),E=null,ct()}function Ye(A){const z={who:"err",text:A};E==="body"&&x?rt(x).lines.push(z):N.push(z),ct()}async function it(){const A=new AbortController;F=A;try{const z=await uu(A.signal,{mode:()=>D?"muted":H||Ve?"barge":"waiting",preferences:()=>R,sensitivity:m.sensitivity,level:ie=>h.style.setProperty("--voice-level",String(ie)),interrupt:()=>{W(),ct()},utterance:ie=>void k(ie)});A.signal.aborted||(y=z,ct())}catch(z){if(A.signal.aborted)return;Q=!1,Ye(T("Mikrofon: ","Microphone: ")+z.message)}}async function k(A){var ie;const z=new AbortController;L=z,D=!0,ct();try{const $=await fetch("/api/stt",{method:"POST",headers:{"Content-Type":A.type},body:A,signal:z.signal}),fe=await $.json();if(z.signal.aborted)return;if(!$.ok||fe.error)throw new Error(fe.error||$.statusText);(ie=fe.text)!=null&&ie.trim()&&Ht(fe.text,!0)}catch($){z.signal.aborted||Ye(T("Spracherkennung: ","Speech recognition: ")+$.message)}finally{L===z&&(L=null,D=!1,ct())}}return f.onclick=()=>wt("mind"),_.onclick=()=>wt("body"),o.onclick=Rt,h.onclick=()=>{if(Q){kt();return}Q=!0,ct(),it()},u.onclick=()=>{if(d.value.trim()){const A=d.value;d.value="",d.style.height="",Ht(A)}else(H||Ve)&&en()},d.addEventListener("input",()=>{d.style.height="auto",d.style.height=`${Math.min(120,d.scrollHeight)}px`}),d.addEventListener("keydown",A=>{if(A.stopPropagation(),A.key==="Enter"&&!A.shiftKey&&!A.isComposing){A.preventDefault();const z=d.value;d.value="",d.style.height="",Ht(z)}A.key==="Escape"&&(H||Ve?en():d.blur())}),ct(),{directButton:_,focusText:kt,get voiceRim(){return E!=="body"||(x==null?void 0:x.id)!==(C==null?void 0:C.id)?0:!Ve||!ge||ge.paused||ge.ended||ge.currentTime<=0?.18:Me.matches?.85:.78+.22*Math.sin(ge.currentTime*5.2)},setBody(A){(A==null?void 0:A.id)!==(C==null?void 0:C.id)&&(E==="body"&&(x==null?void 0:x.id)!==(A==null?void 0:A.id)&&Rt(),C=A,ct())},refreshed(){for(const A of[...w.keys()])!(H&&(x==null?void 0:x.id)===A)&&!(E==="body"&&(x==null?void 0:x.id)===A)&&w.delete(A)}}}const Dt=(n,e="",t="")=>{const i=document.createElement(n);return i.className=e,i.textContent=t,i},Ho=(n,e)=>{const t=document.createElement("button");return t.type="button",t.textContent=n,t.onclick=e,t};function Xx(n){const e=Dt("style");e.textContent=`
.census-open{position:fixed;left:50%;top:94px;transform:translateX(-50%);padding:7px 15px!important;border-radius:20px;z-index:5;font-size:12px!important}.census-open[hidden]{display:none}
.census-dialog{width:min(1020px,calc(100vw - 32px));max-height:calc(100dvh - 40px);padding:clamp(16px,3vw,34px);border:1px solid #49536a;border-radius:22px;background:#0d1320;color:#e8edf7;box-shadow:0 28px 100px #000b;font:14px/1.5 system-ui,sans-serif;overflow:auto;overscroll-behavior:contain}.census-dialog::backdrop{background:#030611ba;backdrop-filter:blur(7px)}
.census-dialog button{font:inherit;color:inherit;background:#182438;border:1px solid #41516e;border-radius:999px;padding:8px 14px;cursor:pointer}.census-dialog button:hover,.census-dialog button:focus-visible{border-color:#b8d6ff}.census-dialog button:disabled{opacity:.5;cursor:default}.census-top{display:flex;align-items:flex-start;justify-content:space-between;gap:14px}.census-eyebrow{letter-spacing:.16em;text-transform:uppercase;font-size:10px;color:#a8bcd5}.census-dialog h1{font-size:clamp(24px,4vw,36px);line-height:1.13;margin:6px 0 4px;letter-spacing:-.03em}.census-sub{color:#a8b6c9;font-size:13px;margin:0 0 15px}.census-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:17px 0 9px}.census-stat{padding:10px 12px;border:1px solid #334056;border-radius:10px}.census-stat strong{font-size:24px;display:block;font-variant-numeric:tabular-nums;line-height:1.1}.census-stat span{font-size:11px;color:#a8b6c9}.census-bar{display:flex;height:7px;overflow:hidden;border-radius:5px;background:#26344a;margin:0 0 8px}.census-bar i{display:block;transform-origin:left;animation:census-grow .65s ease both}.census-bar i:nth-child(1){background:#81c9ae}.census-bar i:nth-child(2){background:#dc9789}.census-bar i:nth-child(3){background:#6b7b95}.census-note{color:#a8b6c9;font-size:12px}.census-lead{margin:19px 0;padding:17px 19px;border-left:3px solid #b5cbe6;background:#141e2e;border-radius:0 12px 12px 0}.census-lead p{margin:5px 0 0;font-size:17px}.census-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:15px 0}.census-actions .census-voice{background:#dce7f8;color:#142034;border-color:#dce7f8;font-weight:600}.census-voice-status{font-size:12px;color:#a8b6c9}.census-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;margin:13px 0 20px}.census-goal{border:1px solid #334056;background:#111b2a;padding:15px;border-radius:12px;animation:census-in .35s ease both;min-width:0}.census-goal:first-child{grid-column:1/-1}.census-goal h3{margin:5px 0 8px;font-size:16px;line-height:1.35}.census-goal .census-status{color:#b8c5d6;text-transform:uppercase;font-size:10px;letter-spacing:.1em}.census-progress{font-size:17px;font-weight:600;margin:8px 0 11px;color:#e2ebfb}.census-goal p{margin:6px 0;overflow-wrap:anywhere}.census-goal b{color:#b6c9e0;font-size:11px;display:block}.census-dialog details{border-top:1px solid #334056;margin-top:12px;padding-top:10px}.census-dialog summary{cursor:pointer;color:#c3d6ed;font-size:13px}.census-dialog h2{font-size:17px;margin:20px 0 8px}.census-decisions{padding-left:23px;margin:8px 0 16px}.census-decisions li{padding:4px 0}.census-report{white-space:pre-wrap;overflow-wrap:anywhere;color:#cbd6e6;font-size:13px;line-height:1.55}.census-footer{margin-top:19px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}@keyframes census-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}@keyframes census-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}@media(max-width:620px){.census-grid{grid-template-columns:1fr}.census-stats{gap:5px}.census-stat{padding:7px}.census-stat strong{font-size:20px}}@media(prefers-reduced-motion:reduce){.census-goal,.census-bar i{animation:none}}
`,document.head.append(e);const t=document.createElement("dialog");t.className="census-dialog",t.setAttribute("aria-label",Nt("Census · Jahreszielübersicht","Think · Overview of the year goals")),document.body.append(t);const i=Ho(Nt("Census · Lage ansehen","Think · View the situation"),()=>{t.open||(E(),t.showModal())});i.className="census-open",i.hidden=!0,n.append(i);let a=null,s=null,o="",r="",l=0,c=!1,d=new Set,h=null,u=null,g="",v=!1,b=null,m=null;function f(){u==null||u.abort(),u=null,h==null||h.pause(),h=null,g&&URL.revokeObjectURL(g),g="",v=!1,b&&(b.textContent=T("Vortrag anhören","Listen to the report"))}t.addEventListener("close",f),t.addEventListener("cancel",f);function _(x){return x.split("**Lage auf einen Blick**")[0].replace(/^\*\*Mein Vortrag[^\n]*\n/m,"").replace(/\*\*/g,"").replace(/`/g,"").trim()}async function S(){if(v){f(),m&&(m.textContent=T("Angehalten","Paused"));return}if(!o)return;v=!0;const x=new AbortController;u=x,b&&(b.textContent=T("Vortrag stoppen","Stop the report"));const p=[];for(const w of _(o).split(/\n\s*\n/)){if(!w.trim())continue;const N=p.at(-1);N&&N.length+w.length<1100?p[p.length-1]+=`

`+w:p.push(w)}try{for(let w=0;w<p.length&&!x.signal.aborted;w++){m&&(m.textContent=T(`Vortrag · ${w+1}/${p.length}`,`Report · ${w+1}/${p.length}`));const N=await fetch("/api/tts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:p[w],fast:!0,nodeId:"regierung"}),signal:x.signal});if(N.status!==200)throw Error(T("Sprachausgabe nicht verfügbar. Der Originalvortrag ist unten lesbar.","Voice output not available. The original report can be read below."));const F=await N.blob();if(x.signal.aborted)break;g=URL.createObjectURL(F);const y=h=new Audio(g);await new Promise((L,Q)=>{y.onended=()=>L(),y.onpause=()=>L(),y.onerror=()=>Q(Error(T("Audio konnte nicht abgespielt werden.","The audio could not be played."))),y.play().catch(Q)}),h===y&&(h=null,URL.revokeObjectURL(g),g="")}!x.signal.aborted&&m&&(m.textContent=T("Vortrag beendet","Report finished"))}catch(w){!x.signal.aborted&&m&&(m.textContent=String(w.message))}finally{u===x&&f()}}function E(){var ne,R;if(!a)return;const x=Object.values(a.done??{}),p=x.filter(q=>q==="ok"||q==="unverändert").length,w=x.filter(q=>q==="fehler").length,N=x.filter(q=>q==="übersprungen").length,F=x.length,y=Dt("div","census-top"),L=Dt("div");L.append(Dt("div","census-eyebrow",Nt("Census / Jahresplan","Think / Year plan")),Dt("h1","",T("Die Lage der Galaxie","The state of the galaxy")),Dt("p","census-sub",s?T(`Regierungspräsident · Stand ${s.stand}`,`President of the government · as of ${s.stand}`):T("Ergebnisse der letzten Denkrunde","Results of the last thinking round"))),y.append(L,Ho(T("Schließen","Close"),()=>t.close()));const Q=Dt("div","census-stats");for(const[q,B]of[[T("Befragt","Asked"),F],[T("Berichte","Reports"),p],[T("Fehler","Errors"),w],[T("Übersprungen","Skipped"),N]]){const U=Dt("div","census-stat");U.append(Dt("strong","",String(B)),Dt("span","",q)),Q.append(U)}const D=Dt("div","census-bar");for(const q of[p,w,N]){const B=Dt("i");B.style.width=(F?q/F*100:0)+"%",D.append(B)}if(t.replaceChildren(y,Q,D,Dt("div","census-note",w?T(`${w} Berichte fehlen. Die Lage ist deshalb nicht vollständig.`,`${w} reports are missing. The picture is therefore not complete.`):Nt("Status der gespeicherten Census-Läufe.","Status of the saved Think runs."))),o){const q=Dt("div","census-lead");q.append(Dt("div","census-eyebrow",T("persönlicher Befund","personal findings")),Dt("p","",_(o).split(/\n\s*\n/)[0])),t.append(q);const B=Dt("div","census-actions");b=Ho(T("Vortrag anhören","Listen to the report"),()=>void S()),b.className="census-voice",m=Dt("span","census-voice-status",T("Originalvortrag · Stimme des Präsidenten","Original report · voice of the president")),B.append(b,m),t.append(B)}if((ne=s==null?void 0:s.ziele)!=null&&ne.length){t.append(Dt("h2","",T("Jahresziele · Ergebnis statt Beschäftigung","Year goals · results, not busyness")));const q=Dt("div","census-grid");for(const[B,U]of s.ziele.entries()){const H=Dt("article","census-goal");H.style.animationDelay=Math.min(B*65,300)+"ms",H.append(Dt("div","census-status",U.status),Dt("h3","",U.ziel),Dt("div","census-progress",U.fortschritt??T("Fortschritt nicht messbar","Progress not measurable")));const J=(X,re,we)=>{const Me=Dt("p");Me.append(Dt("b","",re),document.createTextNode(we||T("Nicht belegt","No evidence"))),X.append(Me)};J(H,T("Nachweis","Evidence"),U.ergebnisbeleg),J(H,T("Arbeit / Verantwortung","Work / responsibility"),U.aktivitaet),J(H,T("Nächste Entscheidung","Next decision"),U.naechste_entscheidung);const Y=document.createElement("details");Y.append(Dt("summary","",T("Meilenstein, Blocker & Kurskorrektur","Milestone, blocker & course correction"))),J(Y,T("Meilenstein","Milestone"),U.meilenstein),J(Y,"Blocker",U.blocker),J(Y,T("Empfohlene Kurskorrektur","Recommended course correction"),U.kurskorrektur),H.append(Y),q.append(H)}t.append(q)}else t.append(Dt("p","census-note",r||Nt("Für diesen Census liegt noch keine verknüpfte präsidiale Jahreszielauswertung vor.","For this Think round there is no linked presidential review of the year goals yet.")));if(o){const q=(R=o.match(/\*\*Deine Entscheidungen[^\n]*\*\*\s*([\s\S]*?)(?=\n\s*\*\*|$)/))==null?void 0:R[1];if(q){const U=Dt("ol","census-decisions");for(const H of q.split(`
`).filter(J=>/^\d+\.\s/.test(J.trim())))U.append(Dt("li","",H.replace(/^\s*\d+\.\s*/,"")));t.append(Dt("h2","",T("Entscheidungen nach Priorität","Decisions by priority")),U)}const B=document.createElement("details");B.append(Dt("summary","",T("Vollständiger Originalvortrag","Full original report")),Dt("div","census-report",o)),t.append(B)}const V=Dt("div","census-footer");V.append(Dt("div","census-note",T("Diese Ansicht startet keine Bots und erteilt keine Freigaben.","This view starts no bots and gives no approvals.")),Ho(T("Zurück zur Galaxie","Back to the galaxy"),()=>t.close())),t.append(V)}async function C(x){var N,F;const p=(x==null?void 0:x.phase)==="lage"&&(!x.kind||x.kind==="ping");if(i.hidden=!p,!p||!x||((a==null?void 0:a.id)!==x.id?(f(),a=x,s=null,o="",r="",l=0):a=x,c||s||Date.now()-l<15e3))return;c=!0,l=Date.now();const w=x.id;try{const y=await fetch("/api/state");if(!y.ok)throw Error(Nt("Census-Zustand nicht erreichbar","Think state not reachable"));const L=await y.json(),Q=((N=L.ping)==null?void 0:N.id)===w?(F=L.ping)==null?void 0:F.briefing:void 0;if(!Q)return;const D=(L.botMessages??[]).find(R=>R.runId===Q.runId&&R.kind==="antwort"&&R.from===Q.nodeId),V=await fetch("/api/node-file?id="+encodeURIComponent(Q.nodeId)+"&path="+encodeURIComponent(Q.path));if(!V.ok)throw Error(T("Jahresziel-Datei nicht verfügbar","Year goals file not available"));const ne=JSON.parse(await V.text());if(!Array.isArray(ne.ziele))throw Error(T("Jahresziel-Datei ungültig","Year goals file invalid"));if((a==null?void 0:a.id)!==w)return;if(s=ne,o=(D==null?void 0:D.text)??"",r="",!d.has(w)){d.add(w);let R=!1;try{R=sessionStorage.getItem("mind-census-seen:"+w)==="1",sessionStorage.setItem("mind-census-seen:"+w,"1")}catch{}!R&&!t.open?(E(),t.showModal()):t.open&&E()}}catch(y){r=y.message,t.open&&E()}finally{c=!1}}return{update:C}}const ui=n=>440*Math.pow(2,(n-69)/12),U0=(n,e,t)=>{const i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},bn=1.05,Jx=4*bn,yl=[[{bass:37,arp:[56,61,64]},{bass:37,arp:[56,61,64]}],[{bass:35,arp:[56,61,64]},{bass:35,arp:[56,61,64]}],[{bass:33,arp:[57,61,64]},{bass:30,arp:[57,62,66]}],[{bass:32,arp:[56,60,66]},{bass:32,arp:[56,60,63]}],[{bass:37,arp:[56,61,64]},{bass:37,arp:[56,61,64]}],[{bass:36,arp:[56,60,66]},{bass:36,arp:[56,60,66]}],[{bass:37,arp:[56,61,64]},{bass:33,arp:[57,61,66]}],[{bass:32,arp:[56,61,63]},{bass:32,arp:[56,60,63]}]],Wo=[[[0,.75,68],[.75,.25,68],[1,3,68]],[[0,.75,68],[.75,.25,68],[1,1,68],[2,2,69]],[[0,1.5,69],[1.5,.5,68],[2,2,66]],[[0,2,68],[2,1,66],[3,1,63]],[[0,.75,64],[.75,.25,64],[1,3,64]],[[0,.75,66],[.75,.25,66],[1,3,66]],[[0,2,64],[2,2,69]],[[0,2,68],[2,2,63]]],Kx=[1,3,4,6,8,9,12].map(n=>n%12),F0=n=>Kx.includes((n%12+12)%12),Cl={pedal:[0,.14],arp:[.08,.3],strings:[.22,.45],melody:[.38,.6],counter:[.52,.74],organ:[.66,.88],pulse:[.82,1]};class qx{constructor(e,t){Bt(this,"master");Bt(this,"layer",{});Bt(this,"level",{});Bt(this,"near",0);Bt(this,"nextBeat",0);Bt(this,"beat",0);Bt(this,"running",!1);Bt(this,"counterNote",61);Bt(this,"vib");Bt(this,"vibDepth");Bt(this,"noise");this.ctx=e;const i=e;this.master=i.createGain(),this.master.gain.value=0;const a=i.createBiquadFilter();a.type="lowpass",a.frequency.value=5200,a.Q.value=.3,this.master.connect(a),a.connect(t);for(const r of Object.keys(Cl)){const l=i.createGain();l.gain.value=0,l.connect(this.master),this.layer[r]=l,this.level[r]=0}this.vib=i.createOscillator(),this.vib.frequency.value=4.6,this.vibDepth=i.createGain(),this.vibDepth.gain.value=3.5,this.vib.connect(this.vibDepth),this.vib.start();const s=Math.floor(i.sampleRate*.25);this.noise=i.createBuffer(1,s,i.sampleRate);const o=this.noise.getChannelData(0);for(let r=0;r<s;r++)o[r]=(Math.random()*2-1)*Math.pow(1-r/s,6)}update(e,t){const i=this.ctx,a=i.currentTime;this.near+=(Math.max(0,Math.min(1,e))-this.near)*.04;const s=t&&this.near>.01;this.master.gain.setTargetAtTime(s?.9*U0(0,.06,this.near):0,a,s?1.2:.8);for(const o of Object.keys(Cl)){const[r,l]=Cl[o],c=s?U0(r,l,this.near):0;Math.abs(c-this.level[o])>.004&&(this.layer[o].gain.setTargetAtTime(c,a,1.6),this.level[o]=c)}if(!(!s&&(this.running&&this.master.gain.value<.002&&(this.running=!1),!this.running)))for(this.running||(this.running=!0,this.nextBeat=a+.15);this.nextBeat<a+.6;)this.scheduleBeat(this.nextBeat,this.beat++),this.nextBeat+=bn}on(e){return this.level[e]>.01}scheduleBeat(e,t){var r,l;const i=Math.floor(t/4)%yl.length,a=t%4,s=yl[i][a<2?0:1],o=Math.floor(t/(4*yl.length));if(this.on("pedal")&&a%2===0&&this.organ(ui(s.bass),e,bn*2.05,this.layer.pedal,[[.5,.5],[1,.38],[2,.12],[3,.05]],.11,.35),this.on("arp")&&s.arp.forEach((c,d)=>this.keys(ui(c),e+d*bn/3,bn*1.6,(d===0?.05:.042)*(a===0&&d===0?1.15:1),[-.25,0,.25][d])),this.on("strings")&&a%2===0&&[s.bass+12,...s.arp.map(d=>d+(o%2?12:0))].forEach((d,h)=>this.strings(ui(d),e,bn*2.2,.018/(1+h*.15),[-.5,-.2,.15,.45][h]??0)),this.on("melody")&&a===0){const c=o%3===2?12:0;for(const[d,h,u]of Wo[i])this.lead(ui(u+c),e+d*bn,h*bn,.05,c?.15:-.1)}if(this.on("counter")){const c=s.arp.map(v=>v-12).concat(s.arp),d=(((r=Wo[i][0])==null?void 0:r[2])??68)>=(((l=Wo[(i+7)%8][0])==null?void 0:l[2])??68),h=c.reduce((v,b)=>Math.abs(b-this.counterNote)<Math.abs(v-this.counterNote)&&(d?b<=this.counterNote:b>=this.counterNote)?b:v,c[0]),u=h>this.counterNote?1:h<this.counterNote?-1:0;let g=this.counterNote+u;for(;u&&!F0(g);)g+=u;if(this.lead(ui(this.counterNote),e,bn*.5,.028,.35,"counter"),this.lead(ui(u?g:h),e+bn*.5,bn*.5,.024,.35,"counter"),this.counterNote=u?Math.abs(h-g)<=2?h:g+u:h,F0(this.counterNote)||(this.counterNote=h),(this.counterNote<49||this.counterNote>68)&&(this.counterNote=s.arp[1]-(this.counterNote>68?12:0)),o%2===1&&a===2)for(const[v,b,m]of Wo[i])v<2&&this.lead(ui(m-7),e+v*bn,Math.min(b,2)*bn,.026,-.4,"counter")}if(this.on("organ")&&a%2===0&&[s.bass+12,s.arp[0],s.arp[1],s.arp[2]].forEach((d,h)=>this.organ(ui(d),e,bn*2.1,this.layer.organ,[[.5,.3],[1,.45],[2,.3],[3,.12],[4,.1],[6,.05],[8,.035]],.035,.9,[-.3,-.1,.1,.3][h])),this.on("pulse")){const c=s.arp[2]+12;this.organ(ui(c),e,bn*.8,this.layer.pulse,[[1,.5],[2,.25],[4,.08]],a===0?.03:.022,.03,.2),this.organ(ui(s.arp[0]+12),e,bn*.8,this.layer.pulse,[[1,.5],[2,.25]],.02,.03,-.2),this.tick(e,a===0?.05:.03),a===0&&this.organ(ui(s.bass),e,Jx,this.layer.pulse,[[.5,.6],[1,.3]],.05,1.8)}}organ(e,t,i,a,s,o,r=.08,l=0){const c=this.ctx,d=c.createGain(),h=c.createStereoPanner();h.pan.value=l,d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(o,t+r),d.gain.setValueAtTime(o,t+Math.max(r,i-.3)),d.gain.linearRampToValueAtTime(0,t+i+.35);for(const[u,g]of s){const v=c.createOscillator(),b=c.createGain();v.frequency.value=e*u,v.detune.value=u*37%5-2,b.gain.value=g,v.connect(b),b.connect(d),v.start(t),v.stop(t+i+.4)}d.connect(h),h.connect(a)}keys(e,t,i,a,s){const o=this.ctx,r=o.createGain(),l=o.createBiquadFilter(),c=o.createStereoPanner();c.pan.value=s,l.type="lowpass",l.frequency.setValueAtTime(e*6,t),l.frequency.exponentialRampToValueAtTime(e*1.6,t+i),r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(a,t+.008),r.gain.exponentialRampToValueAtTime(a*.35,t+.5),r.gain.exponentialRampToValueAtTime(1e-4,t+i);for(const[d,h,u]of[["triangle",1,1],["sine",2,.25],["sine",3.01,.06]]){const g=o.createOscillator(),v=o.createGain();g.type=d,g.frequency.value=e*h,v.gain.value=u,g.connect(v),v.connect(l),g.start(t),g.stop(t+i+.05)}l.connect(r),r.connect(c),c.connect(this.layer.arp)}strings(e,t,i,a,s){const o=this.ctx,r=o.createGain(),l=o.createBiquadFilter(),c=o.createStereoPanner();c.pan.value=s,l.type="lowpass",l.frequency.value=Math.min(2600,e*4),l.Q.value=.5,r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(a,t+1.3),r.gain.setValueAtTime(a,t+i-.2),r.gain.linearRampToValueAtTime(0,t+i+1.4);for(const d of[-7,0,6]){const h=o.createOscillator();h.type="sawtooth",h.frequency.value=e,h.detune.value=d,this.vibDepth.connect(h.detune),h.connect(l),h.start(t),h.stop(t+i+1.5)}l.connect(r),r.connect(c),c.connect(this.layer.strings)}lead(e,t,i,a,s,o="melody"){const r=this.ctx,l=r.createGain(),c=r.createStereoPanner();c.pan.value=s;const d=Math.min(.12,i*.3);l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(a,t+d),l.gain.setValueAtTime(a*.9,t+Math.max(d,i-.08)),l.gain.linearRampToValueAtTime(0,t+i+.25);for(const[h,u]of[[1,1],[2,.28],[3,.08]]){const g=r.createOscillator(),v=r.createGain();g.frequency.value=e*h,this.vibDepth.connect(g.detune),v.gain.value=u,g.connect(v),v.connect(l),g.start(t),g.stop(t+i+.3)}l.connect(c),c.connect(this.layer[o])}tick(e,t){const i=this.ctx,a=i.createBufferSource(),s=i.createBiquadFilter(),o=i.createGain();a.buffer=this.noise,s.type="bandpass",s.frequency.value=2400,s.Q.value=6,o.gain.value=t,a.connect(s),s.connect(o),o.connect(this.layer.pulse),a.start(e)}}const k0="/universe/horizon/",L0=(n,e,t)=>{const i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},fu=new Float32Array(32).map((n,e)=>Math.sin(e/31*Math.PI/2)),Zx=fu.slice().reverse();class $x{constructor(e){Bt(this,"ready",!1);Bt(this,"set",{});this.ctx=e}async load(){const e=await(await fetch(k0+"manifest.json")).json();await Promise.all(Object.values(e).flat().map(async t=>{const i=await fetch(k0+t.file);t.buf=await this.ctx.decodeAudioData(await i.arrayBuffer())})),this.set=e,this.ready=!0}play(e,t,i,a,s,o,r={}){const l=this.set[e];if(!(l!=null&&l.length))return;let c=l[0];for(const x of l)Math.abs(x.midi-t)<Math.abs(c.midi-t)&&(c=x);const d=this.ctx,h=c.buf,u=Math.pow(2,(t-c.midi)/12),g=r.attack??.03,v=r.release??.8,b=i+a+v,m=d.createGain();if(m.gain.setValueAtTime(0,i),m.gain.linearRampToValueAtTime(s,i+g),m.gain.setValueAtTime(s,Math.max(i+g,i+a)),m.gain.linearRampToValueAtTime(0,b),r.pan){const x=d.createStereoPanner();x.pan.value=r.pan,m.connect(x),x.connect(o)}else m.connect(o);const f=c.loop[0],_=h.duration-.05,S=.5;let E=i,C=0;for(let x=0;x<12&&E<b;x++){const p=d.createBufferSource(),w=d.createGain(),N=(_-C)/u,F=E+N-S;p.buffer=h,p.playbackRate.value=u,x>0&&w.gain.setValueCurveAtTime(fu,E,S);const y=N>2*S+.05&&F<b;if(y&&w.gain.setValueCurveAtTime(Zx,F,S),p.connect(w),w.connect(m),p.start(E,C),p.stop(Math.min(b,E+N)+.02),!y)break;E=F,C=f}}}const pi=1.5,Ft=4*pi,jx=[{bass:37,chord:[49,56,61,64]},{bass:35,chord:[47,56,61,64]},{bass:33,chord:[45,57,61,64]},{bass:32,chord:[44,56,61,64]},{bass:37,chord:[49,56,61,64]},{bass:33,chord:[45,57,61,66]},{bass:38,chord:[50,57,62,66]},{bass:32,chord:[44,56,60,63]}],P0=[[[0,1.5,68],[1.5,.5,68],[2,2,68]],[[0,1.5,68],[1.5,.5,68],[2,2,69]],[[0,2,68],[2,2,66]],[[0,3,64],[3,1,63]],[[0,1.5,64],[1.5,.5,64],[2,2,64]],[[0,1.5,66],[1.5,.5,66],[2,2,68]],[[0,2,69],[2,1,68],[3,1,66]],[[0,4,68]]],e2=[[[1,1,61],[2,1,63],[3,1,64]],[[0,2,64],[2,1,61],[3,1,59]],[[0,2,61],[2,2,64]],[[0,2,61],[2,2,56]],[[1,1,56],[2,1,59],[3,1,61]],[[0,2,61],[2,2,57]],[[0,2,62],[2,2,57]],[[0,2,63],[2,2,60]]],t2=[1,2,3,2,1,2,3,2],ao=[{name:"organ",bars:8,clock:!0},{name:"oboe",bars:8,clock:!0},{name:"high",bars:8,clock:!1},{name:"duet",bars:8,clock:!0},{name:"presto",bars:8,clock:!1},{name:"tutti",bars:8,clock:!1},{name:"fade",bars:8,clock:!0},{name:"deep",bars:4,clock:!0},{name:"oboe2",bars:8,clock:!0},{name:"tutti2",bars:4,clock:!1},{name:"still",bars:4,clock:!0}],N0=ao.map((n,e)=>ao.slice(0,e).reduce((t,i)=>t+i.bars,0)),n2=ao.reduce((n,e)=>n+e.bars,0),Bl={core:[0,.15],clock:[.12,.35],more:[.3,.6],tutti:[.6,.9]},i2=(n,e)=>{let t=n-12;for(const i of e)for(let a=-24;a<=24;a+=12){const s=i+a;s<=n-3&&s>t&&(t=s)}return t};class a2{constructor(e,t){Bt(this,"master");Bt(this,"layer",{});Bt(this,"level",{});Bt(this,"near",0);Bt(this,"nextBeat",0);Bt(this,"beat",0);Bt(this,"running",!1);Bt(this,"noise");Bt(this,"sampler");Bt(this,"loaded");this.ctx=e;const i=e;this.master=i.createGain(),this.master.gain.value=0,this.master.connect(t);for(const o of Object.keys(Bl)){const r=i.createGain();r.gain.value=0,r.connect(this.master),this.layer[o]=r,this.level[o]=0}const a=Math.floor(i.sampleRate*1.2);this.noise=i.createBuffer(1,a,i.sampleRate);const s=this.noise.getChannelData(0);for(let o=0;o<a;o++)s[o]=Math.random()*2-1;this.sampler=new $x(i),this.loaded=this.sampler.load().catch(o=>console.warn("event horizon: samples not loaded",o))}update(e,t){const i=this.ctx,a=i.currentTime;this.near+=(Math.max(0,Math.min(1,e))-this.near)*.04;const s=t&&this.near>.01&&this.sampler.ready;this.master.gain.setTargetAtTime(s?.95*L0(0,.06,this.near):0,a,s?1.5:.9);for(const o of Object.keys(Bl)){const[r,l]=Bl[o],c=s?L0(r,l,this.near):0;Math.abs(c-this.level[o])>.004&&(this.layer[o].gain.setTargetAtTime(c,a,2),this.level[o]=c)}if(!(!s&&(this.running&&this.master.gain.value<.002&&(this.running=!1),!this.running)))for(this.running||(this.running=!0,this.nextBeat=a+.15);this.nextBeat<a+.8;)this.scheduleBeat(this.nextBeat,this.beat++),this.nextBeat+=pi}on(e){return this.level[e]>.01}p(e,t,i,a,s,o,r){this.on(o)&&this.sampler.play(e,t,i,a,s,this.layer[o],r)}melody(e,t,i,a,s,o,r=-.1){for(const[l,c,d]of P0[i])this.p(e,d+t,a+l*pi,(i===7?4.4:c*.97)*pi,s,o,{attack:.08,release:i===7?1.6:.6,pan:r})}counter(e,t,i,a){for(const[s,o,r]of e2[e])this.p("viola",r,t+s*pi,o*pi*1.02,i,a,{attack:.18,release:.9,pan:.35})}figure(e,t,i,a,s){for(let o=0;o<2;o++){const r=t2[i*2+o];this.p("organ",e.chord[r]+12,t+o*pi/2,pi/2*.9,a,s,{attack:.03,release:.35,pan:r===3?.3:r===1?-.3:0})}}chord(e,t,i,a,s=0,o=Ft){e.chord.forEach((r,l)=>this.p("organ",r+s,t,o,i/(1+l*.12),a,{attack:.6,release:1.2,pan:[-.35,-.1,.1,.35][l]}))}scheduleBeat(e,t){const i=Math.floor(t/4)%n2,a=t%4,s=a===0;let o=0;for(;i>=N0[o]+ao[o].bars;)o++;const r=ao[o],l=i-N0[o],c=r.bars===4?l+4:l,d=jx[c];switch(r.clock&&!(r.name==="organ"&&l<4)&&this.tick(e,s?.06:.04),r.name){case"organ":s&&this.p("pedal",d.bass,e,Ft,.26,"core",{attack:1.5,release:1.5}),this.figure(d,e,a,.07*Math.min(1,.5+l/8),"core"),s&&l>=4&&this.chord(d,e,.05,"more");break;case"oboe":s&&(this.melody("oboe",0,c,e,.42,"core"),this.chord(d,e,.06,"core"),this.p("pedal",d.bass,e,Ft,.18,"more",{attack:1.5,release:1.5})),s&&l%2===0&&this.p("cello",d.bass+12,e,Ft*2,.05,"more",{attack:3,release:2.5,pan:-.3});break;case"high":{if(!s||l%2)break;const h={attack:Ft*.95,release:Ft*.9};this.p("violin",d.chord[3]+12,e,Ft*1.1,.085,"core",{...h,pan:.3}),this.p("violin",d.chord[2]+12,e+.3,Ft*1.1,.06,"more",{...h,pan:-.15}),this.p("viola",d.chord[1],e,Ft*1.1,.06,"more",{...h,pan:-.35}),this.p("pedal",d.bass,e,Ft*2,.12,"core",{attack:3,release:2.5});break}case"duet":s&&(this.melody(l<4?"clarinet":"flute",l<4?0:12,c,e,l<4?.38:.34,"core",l<4?-.15:.15),this.p("pedal",d.bass,e,Ft,.16,"core",{attack:1.5,release:1.5})),this.figure(d,e,a,.05,"more"),s&&l%2===0&&this.p("viola",d.chord[1],e,Ft*2,.04,"more",{attack:3,release:2,pan:.35});break;case"presto":{const h=new Set(d.chord.map(S=>S%12)),u=[];for(let S=d.bass+12;u.length<24;S++)h.has(S%12)&&u.push(S);const g=.55+l/14,v=pi/4,b=S=>{const E=Math.sin(t*12.9898+S*78.233)*43758.5453;return E-Math.floor(E)},m=S=>S<55?"cello":S<67?"viola":"violin",f=(S,E,C,x,p)=>{this.p(m(S),S,E,C,x,"core",{attack:.025,release:.55,pan:p}),this.p(`${m(S)}S`,S,E,.2,x*.3,"core",{attack:.005,release:.2,pan:p})},_=(S,E,C=0)=>S.forEach(([x,p,w],N)=>f(u[w],e+x*v+(b(N)-.5)*.024+(N===0?C:0),p*v*1.2,E*(.9+b(N+7)*.2),(x-1.5)*.15));if(l<6){const S=l+a;l%2===1&&a===3?_([[0,1,S],[1,3.8,S+2]],.11*g):_([[0,1,S],[1,1,S+1],[2,1,S+2],[3,1,S+3]],.11*g,a===0&&l>0&&l%2===0?.12:0)}else if(l===6)a<2?_([[0,1,6+a],[1,1,7+a],[2,1,8+a],[3,1,9+a]],.13):_([[0,2,9+(a-2)*2],[2,a===3?3:2,10+(a-2)*2]],.14);else if(s){const S={attack:1.2,release:2.5};this.p("violin",d.chord[3]+12,e,Ft*1.05,.13,"core",{...S,pan:.3}),this.p("violin",d.chord[1]+12,e,Ft*1.05,.1,"core",{...S,pan:-.1}),this.p("viola",d.chord[2],e,Ft*1.05,.1,"core",{...S,pan:-.35}),this.p("cello",d.bass+12,e,Ft*1.05,.12,"core",{...S,pan:-.2}),this.p("pedal",d.bass,e,Ft,.25,"tutti",{attack:1.5,release:2}),this.chord(d,e,.06,"tutti");for(const[E,C]of[[d.chord[0],-.25],[d.chord[1],.25]])this.p("horn",E,e+.4,Ft*.95,.12,"tutti",{attack:1.5,release:1.5,pan:C})}s&&l<7&&(this.p("pedal",d.bass,e,Ft,.14*g,"more",{attack:1,release:1}),l>=4&&this.chord(d,e,.05,"more"));break}case"tutti":if(!s)break;this.melody("cello",-12,c,e,.42,"core",-.2),this.chord(d,e,.07,"core"),this.melody("horn",-12,c,e,.34,"tutti",.2),this.melody("violin",12,c,e,.16,"tutti",.1),this.counter(c,e,.15,"more"),this.p("pedal",d.bass,e,Ft,.28,"more",{attack:.8,release:1.5}),this.chord(d,e,.07,"tutti",-12),this.p("violin",d.chord[2]+12,e,Ft,.05,"tutti",{attack:1,release:1.5,pan:.4});for(const[h,u]of[[d.chord[0],-.25],[d.chord[1],.25]])this.p("horn",h,e+.2,Ft*.95,.12,"tutti",{attack:1,release:1,pan:u});l%2===0&&this.p("bass",d.bass,e,Ft*2,.09,"tutti",{attack:1.5,release:2});break;case"fade":if(!s)break;this.melody(l<4?"horn":"cello",-12,c,e,l<4?.36:.4,"core",l<4?.15:-.15),this.p("pedal",d.bass,e,Ft,.2*(1-l/12),"core",{attack:1.5,release:1.5}),this.chord(d,e,.045*(1-l/10),"more");break;case"deep":if(!s||l%2)break;this.p("cello",d.bass+12,e,Ft*1.7,.07,"core",{attack:Ft*.7,release:3,pan:-.25}),this.p("cello",d.chord[1],e+.5,Ft*1.7,.05,"core",{attack:Ft*.8,release:3,pan:.25}),this.p("bass",d.bass,e,Ft*1.7,.06,"more",{attack:Ft*.8,release:3});break;case"oboe2":if(!s)break;if(this.melody("oboe",0,c,e,.4,"core",-.15),l>=2)for(const[h,u,g]of P0[c])this.p("clarinet",i2(g,d.chord),e+h*pi,(c===7?4.4:u*.97)*pi,.24,"more",{attack:.12,release:.8,pan:.3});this.chord(d,e,.05,"core"),this.p("pedal",d.bass,e,Ft,.15,"core",{attack:1.5,release:1.5});break;case"tutti2":if(!s)break;this.melody("violin",12,c,e,.2,"core",.1),this.melody("flute",12,c,e,.22,"more",-.2),this.counter(c,e,.14,"more"),this.chord(d,e,.07,"core"),this.chord(d,e,.06,"tutti",-12),this.p("pedal",d.bass,e,Ft,.28,"tutti",{attack:.8,release:1.5});for(const[h,u]of[[d.chord[0],-.25],[d.chord[1],.25]])this.p("horn",h,e+.2,Ft*.95,.13,"tutti",{attack:1,release:1,pan:u});break;case"still":if(!s)break;this.p("pedal",d.bass,e,Ft,.16*(1-l/6),"core",{attack:1.5,release:2}),l<2&&this.chord(d,e,.04,"core");break}}tick(e,t){if(!this.on("clock"))return;const i=this.ctx,a=i.createBufferSource(),s=i.createBiquadFilter(),o=i.createGain();a.buffer=this.noise,s.type="bandpass",s.frequency.value=2600,s.Q.value=7,o.gain.setValueAtTime(t,e),o.gain.exponentialRampToValueAtTime(1e-4,e+.045),a.connect(s),s.connect(o),o.connect(this.layer.clock),a.start(e,Math.random()*.5),a.stop(e+.06)}}const hn=(n,e="",t="")=>{const i=document.createElement(n);return i.className=e,i.textContent=t,i};function s2(n){const e=hn("style");e.textContent=`
.legatio-result{position:fixed;left:16px;top:125px;max-width:min(360px,calc(100vw - 32px));z-index:4;font:12px/1.45 system-ui;color:var(--text);}.legatio-result[hidden]{display:none}.legatio-result>button{padding:7px 12px!important;border-radius:20px;letter-spacing:.03em}.legatio-list{margin-top:7px;max-height:58vh;overflow:auto;background:var(--panel);border:1px solid color-mix(in srgb,var(--accent) 35%,transparent);border-radius:13px;padding:12px;backdrop-filter:blur(16px)}.legatio-list[hidden]{display:none}.legatio-list h3{margin:0 0 8px;font-size:13px;font-weight:600}.legatio-list details{border-top:1px solid #7e9bc42b;padding:8px 0}.legatio-list summary{cursor:pointer;line-height:1.55}.legatio-list p{margin:5px 0;opacity:.85;overflow-wrap:anywhere}.legatio-contact{padding:7px 0;border-bottom:1px solid #7e9bc422}.legatio-contact b{display:block;font-weight:600}.legatio-contact small{opacity:.72}.legatio-contact a{color:inherit;text-decoration:underline;opacity:.8}.legatio-levelup{position:fixed;transform:translate(-50%,-100%);pointer-events:none;text-align:center;z-index:6;max-width:min(500px,80vw);text-shadow:0 2px 9px #000,0 0 18px #000;background:transparent;color:var(--text)}.legatio-levelup[hidden]{display:none}.legatio-levelup strong{font-size:clamp(23px,3vw,38px);font-weight:550;letter-spacing:-.03em}.legatio-levelup span{display:block;font-size:13px;letter-spacing:.06em;opacity:.85}.legatio-levelup-name{margin:12px 0 0;font-size:18px;animation:legatio-float 2.4s ease both}.legatio-levelup-name small{display:block;font-size:12px;opacity:.8}@keyframes legatio-float{0%{opacity:0;transform:translateY(12px)}15%,70%{opacity:1}100%{opacity:0;transform:translateY(-13px)}}@media(prefers-reduced-motion:reduce){.legatio-levelup-name{animation:none}}`,document.head.append(e);const t=hn("div","legatio-result");t.hidden=!0;const i=document.createElement("button");i.type="button",i.setAttribute("aria-expanded","false");const a=hn("section","legatio-list");a.hidden=!0,t.append(i,a),n.append(t),i.onclick=()=>{a.hidden=!a.hidden,i.setAttribute("aria-expanded",String(!a.hidden))};const s=hn("div","legatio-levelup");s.hidden=!0,n.append(s);let o="",r=0,l=!1,c=!1,d=0;function h(b){var f;if(!b.length)return;t.hidden=!1;const m=b[0];i.textContent=m.failed&&m.success===0?Nt("Legatio · abgebrochen","Find · cancelled"):Nt(`Legatio ${m.success}/${m.contacts.length}`,`Find ${m.success}/${m.contacts.length}`),i.title=T(`${m.success} Legaten fertig · ${m.researched} Kontakte geprüft · ${m.contacts.length} neue Vorschläge`,`${m.success} envoys done · ${m.researched} contacts checked · ${m.contacts.length} new suggestions`),a.replaceChildren(hn("h3","",Nt("Letzte Legatio-Ergebnisse","Latest Find results")));for(const[_,S]of b.entries()){const E=document.createElement("details");E.open=_===0;const C=new Date(S.to).toLocaleString(gs(),{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});if(E.append(hn("summary","",T(`${C} · +${S.contacts.length} Vorschläge · ${S.researched} geprüft`,`${C} · +${S.contacts.length} suggestions · ${S.researched} checked`)),hn("p","",T(`${S.success}/${S.planned} Legaten fertig · ${S.failed} Fehler${S.outcome==="abgebrochen"?" · Abgebrochen":""}`,`${S.success}/${S.planned} envoys done · ${S.failed} errors${S.outcome==="abgebrochen"?" · Cancelled":""}`))),S.costs){const x=S.costs,p=w=>"$"+w.low.toFixed(2)+(Math.abs(w.high-w.low)>.005?"–"+w.high.toFixed(2):"");E.append(hn("p","",x.records?T(`Abo-Gegenwert ${p(x.abo)} · ${x.tokens.toLocaleString("de-DE")} Token · ${x.apiRecords?"API-Schätzung "+p(x.api):"keine API-Nutzung erfasst"}${x.unknown?" · teilweise unbekannt":""}`,`Subscription value ${p(x.abo)} · ${x.tokens.toLocaleString("en-US")} tokens · ${x.apiRecords?"API estimate "+p(x.api):"no API use recorded"}${x.unknown?" · partly unknown":""}`):T("Verbrauch nicht erfasst","Usage not recorded")))}(f=S.errors)!=null&&f.length&&E.append(hn("p","",S.errors.join(" · "))),S.contacts.length||E.append(hn("p","",T("Keine neuen Kontakte in diesem Lauf.","No new contacts in this run.")));for(const x of S.contacts){const p=hn("div","legatio-contact");if(p.append(hn("b","",x.name),hn("small","",[x.skill,x.via?T("über ","via ")+x.via:""].filter(Boolean).join(" · ")||T("Skill noch offen","Skill still open"))),/^https?:\/\//i.test(x.source)){const w=document.createElement("a");w.href=x.source,w.target="_blank",w.rel="noopener noreferrer",w.textContent=T("Quelle","Source"),p.append(document.createElement("br"),w)}E.append(p)}a.append(E)}}function u(b){const m=++d;s.hidden=!1;const f=hn("strong","",b.failed&&b.success===0?Nt("Legatio abgebrochen","Find cancelled"):T(`+${b.contacts.length} Kontakte`,`+${b.contacts.length} contacts`)),_=hn("span","",b.failed&&b.success===0?T(`${b.failed} Legaten fehlgeschlagen`,`${b.failed} envoys failed`):T(`${b.researched} geprüft · ${b.contacts.length} neue Vorschläge`,`${b.researched} checked · ${b.contacts.length} new suggestions`));s.replaceChildren(f,_);const S=b.contacts.slice(0,5),E=C=>{var w;if(m!==d)return;if(C>=S.length){window.setTimeout(()=>{m===d&&(s.hidden=!0)},3e3);return}const x=S[C],p=hn("div","legatio-levelup-name",x.name);p.append(hn("small","",x.skill||T("Neuer Kontaktvorschlag","New contact suggestion"))),(w=s.querySelector(".legatio-levelup-name"))==null||w.remove(),s.append(p),window.setTimeout(()=>E(C+1),2400)};E(0)}async function g(b=!1){if(!(l||!b&&Date.now()-r<8e3)){l=!0,r=Date.now();try{const m=await fetch("/api/legatio/results");if(!m.ok)return;const f=await m.json();if(!Array.isArray(f)||!f.length)return;f[0].id!==o&&(o=f[0].id,h(f),(c||Date.now()-Date.parse(f[0].to)<3e4)&&u(f[0])),c=!0}catch{}finally{l=!1}}}function v(b,m,f,_,S){s.hidden||(s.style.left=`${f?Math.max(120,Math.min(_-120,b)):_/2}px`,s.style.top=`${f?Math.max(120,Math.min(S-50,m-35)):S*.45}px`)}return{poll:g,frame:v}}const hs=Math.PI*2,Tl=4,o2=220,Yo={hin:[176,214,255],zurück:[255,216,168]},Fs=[255,228,188],ks=[198,232,208],Rl={ok:[196,240,214],unverändert:[170,186,210],fehler:[226,132,118],übersprungen:null},_i=(n,e)=>`rgba(${n[0]},${n[1]},${n[2]},${Math.max(0,Math.min(1,e)).toFixed(3)})`,r2={census:{root:46.25,weight:.85,thud:220,drive:2.6,open:1400,body:.85,steel:1},edictum:{root:41.2,weight:1.1,thud:170,drive:4.6,open:2300,body:1.05,steel:.7},legatio:{root:46.25,weight:.6,thud:300,drive:1.7,open:1e3,body:.6,steel:1.5}},Ls=[369.99,440,493.88,554.37,659.26,739.99,880,987.77,1108.73,1318.51,1479.98],Q0=[[185,277.18,415.3,440,554.37],[146.83,220,369.99,554.37,659.26],[220,329.63,493.88,554.37,739.99],[164.81,246.94,369.99,415.3,493.88]];class l2{constructor(){Bt(this,"on",localStorage.getItem("mind-universe-ping-sound")!=="aus");Bt(this,"ctx",null);Bt(this,"out",null);Bt(this,"lastBell",0);Bt(this,"lastClink",0);Bt(this,"horizon",null);Bt(this,"horizonNear",0);Bt(this,"mus",null);Bt(this,"nextNote",0);Bt(this,"nextChord",0);Bt(this,"step",0);Bt(this,"walk",4);Bt(this,"lastBead",0)}unlock(){if(this.on){if(!this.ctx){try{this.ctx=new AudioContext}catch{return}const e=this.ctx,t=e.createGain(),i=e.createDynamicsCompressor(),a=e.createConvolver(),s=e.createGain(),o=Math.floor(e.sampleRate*6),r=e.createBuffer(2,o,e.sampleRate);for(let c=0;c<2;c++){const d=r.getChannelData(c);let h=0;for(let u=0;u<o;u++){const g=u/o;h+=(Math.random()*2-1-h)*(.5*Math.pow(1-g,2)+.03),d[u]=h*Math.pow(1-g,2.6)}}a.buffer=r,s.gain.value=.55,t.gain.value=.8,i.threshold.value=-16,i.ratio.value=5,i.attack.value=.004,i.release.value=.4;const l=e.createGain();l.gain.value=yr(),t.connect(i),t.connect(a),a.connect(s),s.connect(i),i.connect(l),l.connect(e.destination),Vx(c=>{const d=e.currentTime,h=l.gain;if(typeof h.cancelAndHoldAtTime=="function")h.cancelAndHoldAtTime(d);else{const u=h.value;h.cancelScheduledValues(d),h.setValueAtTime(u,d)}h.setTargetAtTime(c,d,c<1?Ox:zx)}),this.out=t}this.ctx.resume()}}toggle(){var e;this.on=!this.on,localStorage.setItem("mind-universe-ping-sound",this.on?"an":"aus"),this.on?this.unlock():(e=this.ctx)==null||e.suspend()}ready(){const e=this.ctx;return e&&this.out&&this.on&&e.state==="running"?e:null}tone(e,t,i,a,s=0,o="sine",r=0,l=.012){const c=this.ready();if(!c)return;const d=c.currentTime+r,h=c.createOscillator(),u=c.createGain(),g=c.createStereoPanner();h.type=o,h.frequency.setValueAtTime(e,d),t!==e&&h.frequency.exponentialRampToValueAtTime(t,d+a),u.gain.setValueAtTime(0,d),u.gain.linearRampToValueAtTime(i,d+l),u.gain.exponentialRampToValueAtTime(1e-4,d+a),g.pan.value=Math.max(-1,Math.min(1,s)),h.connect(u),u.connect(g),g.connect(this.out),h.start(d),h.stop(d+a+.05)}wave(e,t,i=1,a=[0],s=e?"edictum":"census"){const o=this.ready();if(!o)return;const r=r2[s];s==="edictum"&&a.length===1&&(a=[0,.42]);const l=o.currentTime,c=r.root*i,d=t*.95;this.tone(c*2.2,c*.72,.9*r.weight,d,0,"sine",0,.02);const h=o.createBufferSource(),u=o.createBuffer(1,Math.floor(o.sampleRate*.6),o.sampleRate),g=u.getChannelData(0),v=o.createBiquadFilter(),b=o.createGain();for(let x=0;x<g.length;x++)g[x]=(Math.random()*2-1)*Math.pow(1-x/g.length,3);v.type="lowpass",v.frequency.value=r.thud,b.gain.value=1.1*r.weight,u.getChannelData(0),v.connect(b),b.connect(this.out);for(const x of a){const p=x?o.createBufferSource():h;p.buffer=u,p.connect(v),p.start(l+x),x&&this.tone(c*2,c*.8,.5,4,0,"sine",x,.02)}const m=o.createWaveShaper(),f=new Float32Array(1024),_=o.createBiquadFilter(),S=o.createGain(),E=o.createOscillator(),C=o.createGain();for(let x=0;x<1024;x++){const p=x/511.5-1;f[x]=Math.tanh(p*r.drive)}m.curve=f,_.type="lowpass",_.Q.value=2.2,_.frequency.setValueAtTime(r.open,l),_.frequency.exponentialRampToValueAtTime(r.open*.28,l+1.2),_.frequency.exponentialRampToValueAtTime(110,l+d),S.gain.setValueAtTime(0,l),S.gain.linearRampToValueAtTime(.42*r.body,l+.05),S.gain.setValueAtTime(.42*r.body,l+1.4),S.gain.exponentialRampToValueAtTime(1e-4,l+d),E.frequency.value=.9,C.gain.value=.06,E.connect(C),C.connect(S.gain),E.start(l),E.stop(l+d);for(const[x,p,w]of[[1,-9,.5],[1,8,.5],[2,-5,.34],[2,6,.34],[3,3,.2],[4,-4,.12]]){const N=o.createOscillator(),F=o.createGain();N.type="sawtooth",N.frequency.setValueAtTime(c*x*1.06,l),N.frequency.exponentialRampToValueAtTime(c*x,l+.5),N.frequency.exponentialRampToValueAtTime(c*x*.94,l+d),N.detune.value=p,F.gain.value=w*.5,N.connect(F),F.connect(m),N.start(l),N.stop(l+d+.1)}m.connect(_),_.connect(S),S.connect(this.out);for(const[x,p,w]of[[2.76,.07,6],[5.4,.045,4.5],[8.93,.022,3],[11.34,.012,2.2]])this.tone(c*2*x,c*2*x*.985,p*r.steel,w,0,"sine",0,.006);if(s==="edictum")for(const[x,p,w]of[[82.41,.16,.5],[123.47,.12,.7],[164.81,.08,.9]])this.tone(x,x*.995,p,d*.7,-.2,"sawtooth",w,.9),this.tone(x*1.004,x,p*.8,d*.7,.2,"sawtooth",w,1.1);if(s==="legatio")for(const[x,p,w]of[[1.1,.075,-.25],[5.2,.04,.35]])this.tone(277.18,369.99,p,3.4,w,"triangle",x,1.1),this.tone(415.3,369.99,p*.8,3.6,w,"sine",x+2.6,.9),this.tone(554.37,554.37,p*.3,5,-w,"sine",x+.8,1.6)}blackHole(e){var i,a;this.horizonNear=e;const t=this.ready();if(!t){(i=this.horizon)==null||i.update(0,!1);return}!this.horizon&&e>.005&&(this.horizon=localStorage.getItem("mind-horizon-song")==="1"?new qx(t,this.out):new a2(t,this.out)),(a=this.horizon)==null||a.update(e,!0)}pad(e,t,i,a){const s=this.ready();if(!s||!this.mus)return;const o=s.currentTime+i,r=s.createGain(),l=s.createStereoPanner();l.pan.value=a,r.gain.setValueAtTime(0,o),r.gain.linearRampToValueAtTime(t,o+5.5),r.gain.linearRampToValueAtTime(t*.7,o+12),r.gain.linearRampToValueAtTime(0,o+21);for(const[c,d,h]of[[.9985,"sine",1],[1.0015,"sine",1],[2.001,"triangle",.12]]){const u=s.createOscillator(),g=s.createGain();u.type=d,u.frequency.value=e*c,g.gain.value=h,u.connect(g),g.connect(r),u.start(o),u.stop(o+21.2)}r.connect(l),l.connect(this.mus)}music(e,t){const i=this.ready();if(!i)return;if(!this.mus){const o=i.createGain(),r=i.createBiquadFilter();o.gain.value=0,r.type="lowpass",r.frequency.value=1700,o.connect(r),r.connect(this.out),this.mus=o,this.nextChord=e+1500}if(this.mus.gain.setTargetAtTime(t?1-.9*Math.min(1,this.horizonNear*1.6):0,i.currentTime,1.5),!t||(e>=this.nextChord&&(this.nextChord=e+13e3+Math.random()*3e3,Q0[this.step++%Q0.length].forEach((o,r)=>this.pad(o,(r?.011:.006)/(1+r*.18),r*.8,[0,-.5,.5,-.2,.3][r]??0))),e<this.nextNote))return;this.nextNote=e+4500+Math.random()*7500,this.walk=Math.max(0,Math.min(Ls.length-1,this.walk+(Math.random()<.5?-1:1)*(1+Math.floor(Math.random()*2))));const a=Ls[this.walk],s=(Math.random()-.5)*.9;this.tone(a,a,.011,5,s,"sine",0,.06),Math.random()<.4&&this.tone(a*.6674,a*.6674,.008,5,-s,"sine",.7,.08)}bead(e,t,i,a,s){if(i-this.lastBead<130)return;this.lastBead=i;const o=Math.floor(e*97)%Ls.length,r=Ls[(o+[0,2,4][Math.floor(Math.random()*3)])%Ls.length],l=.03/(1+s*.07);this.tone(r,r,l,1.6,t,"sine",0,.002),this.tone(r*2.76,r*2.76,l*.2,.5,t,"sine",0,.002),a&&(this.tone(r*1.5,r*1.5,l*.8,1.4,-t,"sine",.24,.002),this.tone(r*1.5*2.76,r*1.5*2.76,l*.16,.45,-t,"sine",.24,.002))}bell(e,t,i){if(i-this.lastBell<160)return;this.lastBell=i;const a=[92.5,110,138.6,164.8,185,207.65],s=a[Math.floor(e*97)%a.length];this.tone(s,s*.98,.05,2.2,t,"sine",0,.03),this.tone(s*2.76,s*2.76,.012,1.2,t)}clink(e,t,i){if(i-this.lastClink<18)return;this.lastClink=i;const a=[1568,1760,2093,2349,2637,3136,3520,4186],s=a[Math.floor(e*211)%a.length]*(1+(e*13%1-.5)*.02);this.tone(s,s,.03,.9,t,"sine",0,.003),this.tone(s*2.4,s*2.4,.008,.35,t,"sine",0,.002)}answer(e,t,i){const a=(i?92.5:123.5)*Math.pow(1.122,Math.min(6,e)*2);this.tone(a,a*.97,.11,1.8,t,"triangle",0,.02),this.tone(a*2.76,a*2.74,.022,1.1,t)}chord(e){e.forEach((t,i)=>this.tone(t,t,.1,6,0,"triangle",i*.18,.4))}}const c2=`#version 300 es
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
}`;function d2(n){const e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;e.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none";const i=(u,g)=>{const v=t.createShader(u);if(t.shaderSource(v,g),t.compileShader(v),!t.getShaderParameter(v,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(v)??"shader");return v},a=t.createProgram();try{if(t.attachShader(a,i(t.VERTEX_SHADER,`#version 300 es
in vec2 aP; out vec2 vUv; void main() { vUv = aP * 0.5 + 0.5; gl_Position = vec4(aP, 0.0, 1.0); }`)),t.attachShader(a,i(t.FRAGMENT_SHADER,c2)),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(a)??"link")}catch(u){return console.warn("Ping-Linse:",u),null}t.useProgram(a);const s=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,s),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);const o=t.getAttribLocation(a,"aP");t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,0,0);const r=t.createTexture();t.bindTexture(t.TEXTURE_2D,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0);const l=u=>t.getUniformLocation(a,u),c={cam:l("uCam"),right:l("uRight"),up:l("uUp"),fwd:l("uFwd"),tan:l("uTan"),aspect:l("uAspect"),time:l("uTime"),max:l("uMax"),view:l("uView"),front:l("uFront"),tone:l("uTone")};let d=!1,h=!1;return{canvas:e,get ok(){return!h},draw(u,g,v,b,m){if(!h)try{(e.width!==n.width||e.height!==n.height)&&(e.width=n.width,e.height=n.height),t.viewport(0,0,e.width,e.height),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,n);const f=u.matrixWorld.elements;t.uniform3f(c.cam,u.position.x,u.position.y,u.position.z),t.uniform3f(c.right,f[0],f[1],f[2]),t.uniform3f(c.up,f[4],f[5],f[6]),t.uniform3f(c.fwd,-f[8],-f[9],-f[10]),t.uniform1f(c.tan,Math.tan(u.fov*Math.PI/360)),t.uniform1f(c.aspect,u.aspect),t.uniform1f(c.time,b),t.uniform1f(c.max,v),t.uniformMatrix4fv(c.view,!1,u.matrixWorldInverse.elements),t.uniform4fv(c.front,g),t.uniform3f(c.tone,m[0]/255,m[1]/255,m[2]/255),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLES,0,3),d||(d=!0,e.style.display="block")}catch(f){h=!0,console.warn("Ping-Linse:",f),this.hide()}},hide(){d&&(d=!1,e.style.display="none")}}}const Dl=(n,e)=>e?[Vs("edictum"),T("Chefs entscheiden und Bots arbeiten","Chiefs decide and bots work")]:n==="ultra"?[Vs("legatio"),T("Bots recherchieren und finden Kontakte","Bots research and find contacts")]:n==="deep"?[T("Mandatum","Mandate"),T("jeder Bot schickt seine Bots an die Arbeit","every bot sends its bots to work")]:[Vs("census"),T("Bots prüfen Fortschritt und nächste Schritte","Bots check progress and next steps")],h2=n=>Nt(zs[n].name,{ping:"Vox",ultra:"Find",deep:"Mandate"}[n]),zs={ping:{name:"Vox",dur:13,fronts:[[0,1.2]],reach:1},ultra:{name:"Legatio",dur:12,fronts:[[0,1.15]],reach:1.25},deep:{name:"Mandatum",dur:16,fronts:[[0,1.25],[2.6,.8],[5.2,.55]],reach:1,later:!0}};function u2(){const n=document.getElementById("sky"),e=document.createElement("canvas"),t=e.getContext("2d");e.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none";const i=d2(n);n.after(e),i&&n.after(i.canvas);const a=document.createElement("style");a.textContent=`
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
@media(prefers-reduced-motion:reduce) { .vox-opt, .vox-tip { transition:none; } }`,document.head.append(a);const s=document.createElement("div"),o=document.createElement("button"),r=document.createElement("div"),l=document.createElement("div"),c=document.createElement("button");s.className="vox-ui",s.hidden=!0,o.className="vox-btn play",o.type="button",o.textContent="VOX",o.title=Nt("Vox – die Stimme: Census, Edictum oder Legatio aussenden","Vox – the voice: send out Think, Act or Find"),r.className="vox-menu",l.className="vox-line",l.style.display="none",c.className="vox-sound",c.type="button";const d={};[["census",-80,50],["edictum",0,88],["legatio",80,50]].forEach(([I,Ae,De],Ke)=>{const Le=document.createElement("button"),ot=document.createElement("span");Le.type="button",Le.className="vox-opt",Le.textContent=Vs(I),Le.style.setProperty("--x",Ae+"px"),Le.style.setProperty("--y",De+"px"),Le.style.setProperty("--d",Ke*.04+"s"),ot.className="vox-tip",Le.append(ot),Le.onclick=()=>void oe(I),r.append(Le),d[I]={b:Le,tip:ot}});const h=document.createElement("div"),u=document.createElement("div");h.className="vox-side l",u.className="vox-side r",s.append(o,r,l,c,h,u),document.body.append(s);const g=Xx(s),v=s2(s),b=new l2,m='<path d="M4 9.5h3l4-3.5v12l-4-3.5H4z"/>',f=()=>{c.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${m}${b.on?'<path d="M15 9.5a3.5 3.5 0 0 1 0 5M17.6 7a7 7 0 0 1 0 10"/>':'<path d="M4 4l16 16"/>'}</svg>`,c.title=b.on?T("Ton ist an – ausschalten","Sound is on – turn off"):T("Ton ist aus – einschalten","Sound is off – turn on"),c.setAttribute("aria-label",c.title)};c.onclick=()=>{b.toggle(),f()},f(),b.unlock(),document.addEventListener("visibilitychange",()=>{document.hidden||b.unlock()}),window.addEventListener("focus",()=>b.unlock());const _=document.createElement("button"),S=document.createElement("button"),E=document.createElement("div");_.type=S.type="button",_.className=S.className="vox-sound",E.hidden=!0,E.style.cssText="position:fixed;top:52px;max-width:min(420px,85vw);max-height:65vh;overflow:auto;padding:14px;border:1px solid var(--accent);border-radius:12px;background:var(--panel);color:var(--text);font-size:12px;white-space:pre-wrap;z-index:30",s.append(_,S,E);const C=I=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I+"</svg>";let x=null;const p=()=>{_.innerHTML=C(x==="night"?'<path d="M20 15A8 8 0 0 1 9 4a8 8 0 1 0 11 11Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>'),_.title=x===null?Nt("Legatio-Lesemodus nicht verfügbar","Find reading mode not available"):x==="day"?Nt("Legatio: Haiku API – auf Qwen wechseln","Find: Haiku API – switch to Qwen"):Nt("Legatio: Qwen – auf Haiku API wechseln","Find: Qwen – switch to Haiku API"),_.setAttribute("aria-label",_.title),_.disabled=x===null},w=async()=>{try{const I=await fetch("/api/legatio/reader-mode");if(!I.ok)throw Error();x=(await I.json()).mode==="night"?"night":"day"}catch{x=null}p()};p(),w(),_.onclick=async()=>{if(x){_.disabled=!0;try{if(!(await fetch("/api/legatio/reader-mode",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:x==="day"?"night":"day"})})).ok)throw Error();await w()}catch{_.title=T("Umschaltung fehlgeschlagen","Switching failed"),_.disabled=!1}}},S.innerHTML=C('<path d="M4 19h16M6 15v-4m6 4V5m6 10V9"/>'),S.title=T("KI-Verbrauch der letzten 24 Stunden","AI usage of the last 24 hours"),S.setAttribute("aria-label",S.title),S.onclick=async()=>{if(E.hidden=!E.hidden,E.hidden)return;E.textContent=T("Lade Verbrauch …","Loading usage …");const I=Ke=>Math.abs(Ke.high-Ke.low)<.005?"$"+Ke.low.toFixed(2):"$"+Ke.low.toFixed(2)+"–"+Ke.high.toFixed(2),Ae=Ke=>Math.round(Ke/1e3).toLocaleString(T("de-DE","en-US"))+"k",De=Ke=>Ke.tok.in+Ke.tok.cacheRead+Ke.tok.cw5m+Ke.tok.cw1h+Ke.tok.cwUnknown;try{const Ke=await fetch("/api/usage/24h");if(!Ke.ok)throw Error();const Le=await Ke.json(),ot=Le.byModel,mt=new Date(Date.now()-864e5).toISOString().slice(0,10);let ft=null;try{const K=await fetch("/api/usage/reconcile?day="+mt);K.ok&&(ft=await K.json())}catch{}const O=[T("KI-Verbrauch · letzte 24 Stunden","AI usage · last 24 hours"),"",T("Abo (nicht extra bezahlt): ","Subscription (not paid extra): ")+Ae(De(ot.abo))+T(" Token rein, "," tokens in, ")+Ae(ot.abo.tok.out)+T(" raus"," out"),T("  API-Gegenwert: ","  API equivalent: ")+I(ot.abo.aboValue)+T(" (theoretisch)"," (theoretical)"),T("API-Schlüssel (wird abgerechnet): ","API key (billed): ")+Ae(De(ot.api))+T(" rein, "," in, ")+Ae(ot.api.tok.out)+T(" raus"," out"),T("  Listenpreis: ","  List price: ")+I(ot.api.apiCost),T("Abgerechnet laut Anthropic (","Billed according to Anthropic (")+mt+" UTC): "+(ft&&ft.billed!==null?"$"+ft.billed.toFixed(2)+" → "+ft.status:T("nicht abgeglichen","not reconciled")+(ft?" – "+ft.note:"")),...ot.total.unpriced||ot.total.incomplete?[T("Unbekannt (nicht 0): ","Unknown (not 0): ")+ot.total.unpriced+T(" ohne Preis, "," without price, ")+ot.total.incomplete+T(" ohne vollständige Daten"," without complete data")]:[],...ot.total.legacy?[ot.total.legacy+T(" Alteinträge: Cache-Laufzeit unbekannt → Spanne"," old entries: cache lifetime unknown → range")]:[],...ot.cliUsdCumulativeIgnored?[T("Ignoriert: CLI-Kostenangabe $","Ignored: CLI cost figure $")+ot.cliUsdCumulativeIgnored.toFixed(2)+T(" (je Sitzung kumuliert)"," (cumulative per session)")]:[],"",T("Nach Runde:","By round:"),...Le.byRound.map(K=>"  "+K.key+" · "+K.runs+T(" Läufe · Abo "," runs · subscription ")+I(K.aboValue)+" · API "+I(K.apiCost)),"",T("Nach Bot (Top 10):","By bot (top 10):"),...Le.byBot.slice(0,10).map(K=>"  "+K.key+" · "+K.runs+T(" Läufe · Abo "," runs · subscription ")+I(K.aboValue)+" · API "+I(K.apiCost)+(K.unpriced?" · "+K.unpriced+T(" ohne Preis"," without price"):"")),"",T("Nach Modell und Weg:","By model and route:"),...ot.groups.map(K=>"  "+K.key+" · "+K.runs+T(" Läufe · "," runs · ")+Ae(De(K)+K.tok.out)+T(" Token · "," tokens · ")+(K.key.startsWith("abo")?T("Gegenwert ","Equivalent ")+I(K.aboValue):K.key.startsWith("api")?T("Kosten ","Cost ")+I(K.apiCost):T("Preis unbekannt","Price unknown")))];E.textContent=O.join(`
`)}catch{E.textContent=T("Verbrauch nicht verfügbar.","Usage not available.")}};const N=()=>b.unlock();window.addEventListener("pointerdown",N),window.addEventListener("keydown",N);const F=document.createElement("canvas");F.width=F.height=64;{const I=F.getContext("2d"),Ae=I.createRadialGradient(32,32,0,32,32,32);Ae.addColorStop(0,"rgba(255,255,255,1)"),Ae.addColorStop(.18,"rgba(255,255,255,0.55)"),Ae.addColorStop(.5,"rgba(255,255,255,0.12)"),Ae.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=Ae,I.fillRect(0,0,64,64)}const y=new Map,L=I=>{const Ae=I.join();let De=y.get(Ae);if(!De){De=document.createElement("canvas"),De.width=De.height=64;const Ke=De.getContext("2d");Ke.drawImage(F,0,0),Ke.globalCompositeOperation="source-in",Ke.fillStyle=_i(I,1),Ke.fillRect(0,0,64,64),y.set(Ae,De)}return De},Q=(I,Ae,De,Ke,Le)=>{Le<=.01||De<=0||(t.globalAlpha=Math.min(1,Le),t.drawImage(L(Ke),I-De,Ae-De,De*2,De*2))};let D=!0,V=!1,ne=!1,R=null,q="",B=!0,U=0,H=new Set,J=new Set,Y=[];const X=[],re=[],we=[],Me=new Set;let se=null,le=null,Ve=null;const ge=new Float32Array(16);let Ie=!1,Ce=1,ze=Yo.hin;const tt=(I,Ae)=>{const De=I.bodies[Ae];for(let Ke=De.path.length-2;Ke>=0;Ke--){const Le=I.byId.get(De.path[Ke].id);if(Le!==void 0&&(I.bodies[Le].node.isBot||Le===0))return Le}return 0},rt=I=>(se?se.screen[I*4]/Math.max(1,se.w)*2-1:0)*.8,ct=I=>I!=null&&I.kind&&zs[I.kind]?I.kind:"ping";function wt(I,Ae){const De=I!=null&&I.phase?I.id+":"+I.phase:"",Ke=De!==q,Le=se==null?void 0:se.u,ot=ct(I),mt=zs[ot];if(Ke){const pe=B&&!V;if(q=De,H=new Set(pe&&I?Object.keys(I.done):[]),J=new Set(pe&&I?I.running:[]),I&&!pe&&(I.phase==="hin"||I.phase==="zurück")){const Re=I.phase==="zurück";Y=mt.fronts.map(([xe,be],Qe)=>({t0:Ae+xe*1e3,dur:mt.dur,back:Re,amp:be,reach:mt.reach,rings:ot==="ultra"&&!Re&&Qe===0})),Me.clear(),Ve={word:Dl(ot,Re)[0],t0:Ae},b.wave(Re,mt.dur,ot==="deep"?.75:1,mt.fronts.map(xe=>xe[0]),ot==="ultra"?"legatio":Re?"edictum":"census")}I&&!pe&&I.phase==="lage"&&b.chord([46.25,69.3,92.5,138.6]),I&&!pe&&I.phase==="fertig"&&b.chord([46.25,92.5,116.54,138.6,185]),U=I&&(I.phase==="fertig"||I.phase==="abgebrochen")?pe?0:Ae+9e3:1/0}if(B=!1,R=I!=null&&I.phase?I:null,!R||!Le)return;const ft=R.phase==="zurück",O=Y.length?Math.max(0,Y[0].t0+Y[0].dur*1e3-Ae):0;for(const pe of R.running)if(!J.has(pe)){const Re=Le.byId.get(pe);if(Re===void 0||!(ft||ot==="deep")||!Le.bodies[Re].node.isBot)continue;X.push({t0:Ae+O,dur:1300,from:tt(Le,Re),to:Re,col:Yo.zurück})}J=new Set(R.running);let K=0;for(const[pe,Re]of Object.entries(R.done))if(!H.has(pe)){H.add(pe);const xe=Le.byId.get(pe),be=Rl[Re];if(xe===void 0||!be)continue;const Qe=!Le.bodies[xe].node.isBot,Ne=Ae+O+(Qe?K++%40*22:K++%6*90),me=(he,Oe)=>{re.push({t0:Oe,body:he,col:[226,240,255]});const Ge=((se==null?void 0:se.reach)??700)*.05;for(let st=0;st<5;st++){const At=st/5*hs+he*1.7,Ut=Ge*(.6+.5*(Math.sin(he*12.9+st*78.2)*43758.5%1+1)%1);we.push({t0:Oe+250+st*130,body:he,off:[Math.cos(At)*Ut,Math.sin(At*2.3+he)*Ut*.25,Math.sin(At)*Ut]})}};if(Qe&&ot==="ultra"){me(xe,Ne);continue}if(ot==="ultra"){re.push({t0:Ne,body:xe,col:be}),X.push({t0:Ne,dur:2e3,from:xe,to:0,col:be});continue}re.push({t0:Ne,body:xe,col:Qe?[226,240,255]:be,small:Qe}),X.push({t0:Ne,dur:2e3,from:xe,to:Qe?0:tt(Le,xe),col:Qe?[214,232,255]:be,thin:Qe})}}async function qt(){if(!(V||le||document.hidden))try{const I=await fetch("/api/ping"),Ae=I.ok?await I.json():null;if(V||le)return;ne=!!(Ae!=null&&Ae.legatio),wt(Ae,performance.now()),g.update(Ae),v.poll()}catch{}}qt(),setInterval(()=>void qt(),2500);const _t=new Map,Jt=new Map;let jt=!0;async function Ht(){if(!document.hidden)try{const I=await fetch("/api/bot/runs");if(!I.ok)return;const Ae=await I.json(),De=performance.now(),Ke=se==null?void 0:se.u,Le=new Map(Jt),ot=new Map;for(const ft of Ae)ft.status==="läuft"&&Le.set(ft.nodeId,ft.from),ot.set(ft.nodeId,ft.status);const mt=R&&(R.phase==="hin"||R.phase==="zurück");if(Ke&&!jt&&!mt){for(const[ft,O]of Le)if(!_t.has(ft)){const K=Ke.byId.get(ft);if(K===void 0)continue;const pe=O&&O!=="owner"?Ke.byId.get(O)??tt(Ke,K):0;pe!==K&&X.push({t0:De,dur:1400,from:pe,to:K,col:ks})}for(const ft of _t.keys())if(!Le.has(ft)){const O=Ke.byId.get(ft),K=_t.get(ft),pe=K&&K!=="owner"?Ke.byId.get(K):void 0;if(O===void 0)continue;const Re=ot.get(ft)==="fehlgeschlagen"?Rl.fehler:Rl.ok;pe!==void 0&&pe!==O?(X.push({t0:De,dur:1600,from:O,to:pe,col:Re}),re.push({t0:De+1600,body:pe,col:Re})):re.push({t0:De,body:O,col:Re})}}_t.clear();for(const[ft,O]of Le)_t.set(ft,O);jt=!1}catch{}}Ht(),setInterval(()=>void Ht(),4e3);function W(I,Ae,De=20){Jt.set(I,Ae),Ht(),window.setTimeout(()=>{Jt.delete(I),Ht()},De*1e3)}function en(I="ping",Ae="hin"){const De=se==null?void 0:se.u;if(!De||!zs[I])return;le&&clearInterval(le.timer),V=!0;const Ke=De.bodies.filter(Ne=>Ne.node.isBot),Le={},ot=zs[I];for(const Ne of Ke)Le[Ne.id]=Ne.path.slice(0,-1).filter(me=>{const he=De.byId.get(me.id);return he!==void 0&&De.bodies[he].node.isBot}).length;const mt=Math.max(0,...Object.values(Le)),ft=Array.from({length:mt+1},(Ne,me)=>Ke.filter(he=>Le[he.id]===me).map(he=>he.id)).filter(Ne=>Ne.length);if(I==="ultra"){const Ne=De.bodies.filter(he=>he.kind==="person"&&!he.node.isBot),me=Ne.filter((he,Oe)=>Oe%Math.max(1,Math.floor(Ne.length/20))===0).slice(0,20);ft.length=0;for(const he of Object.keys(Le))delete Le[he];for(const he of me)Le[he.id]=0;me.length&&ft.push(me.map(he=>he.id))}const O="demo-"+Date.now(),K=I==="deep"?5200:3400,pe=performance.now(),Re=ot.dur*1e3*.75,xe=(Ne,me,he)=>{const Oe=Math.max(0,he-Re),Ge=Math.min(me.length-1,Math.floor(Oe/K)),st={},At=[];return me.forEach((Ut,Pt)=>Ut.forEach((M,G)=>{const te=Math.abs(Math.sin(G*12.9898+Pt*78.233)*43758.5453)%1,j=Pt*K+K*(.35+.6*te);Oe>=j?st[M]=te<.55?"ok":te<.93?"unverändert":"fehler":he>0&&Pt===Ge&&At.push(M)})),{id:O,kind:I,phase:Ne,levels:me,level:Ge,depth:Le,running:At,done:st}},be=Ae==="hin"?[...ft].reverse():ft,Qe=Re+ft.length*K+600;le={t0:pe,timer:window.setInterval(()=>{const Ne=performance.now()-pe,me=performance.now();if(Ne<Qe){wt(xe(Ae,be,Ne),me);return}wt({id:O,kind:I,phase:Ae==="hin"&&I!=="ultra"?"lage":"fertig",levels:be,level:be.length-1,depth:Le,running:[],done:{}},me),clearInterval(le.timer),le=null},120)}}const St=document.createElement("button");St.type="button",u.appendChild(St);function kt(){le&&(clearInterval(le.timer),le=null),V=!1,R=null,q="",B=!0,qt()}function Ue(I){D=I,V&&kt(),St.className="vox-mode"+(D?"":" real"),St.innerHTML=`<i></i>${D?T("Vorführung","Demo"):T("Echt","Live")}`,St.title=D?T("Vorführung: VOX spielt den Ablauf nur vor, es wird kein Bot gestartet. Klick schaltet auf echt.","Demo: VOX only plays the course, no bot is started. A click switches to live."):T("Echt: VOX startet wirklich Bot-Läufe. Klick schaltet zurück auf Vorführung.","Live: VOX really starts bot runs. A click switches back to demo."),o.classList.toggle("play",D),o.classList.toggle("real",!D),r.classList.toggle("real",!D),r.classList.contains("open")&&fe(!0)}St.onclick=()=>{Ue(!D),Ye(D?Nt("Vorführung: es wird kein Bot gestartet.","Demo: no bot is started."):Nt("Echt: Census, Edictum und Legatio starten jetzt wirklich Bot-Läufe.","Live: Think, Act and Find now really start bot runs."))};let Rt=null;const Ye=I=>{Rt={text:I,until:performance.now()+7e3}},it=document.createElement("button");it.type="button",it.className="vox-pill show",it.textContent=T("Arbeit","Work"),it.title=T("Vorführung: zeigt, wie es aussieht und klingt, wenn Bots arbeiten und miteinander reden – mit viel Betrieb im Quant. Es wird kein Bot gestartet.","Demo: shows what it looks and sounds like when bots work and talk to each other – with a lot going on in Quant. No bot is started."),u.appendChild(it);let k=[];function A(){for(const I of k)clearTimeout(I);k=[],Jt.clear(),Ht(),it.classList.remove("on")}function z(){if(k.length)return A(),Ye(Nt("Vorführung Arbeit beendet.","Work demo ended.")),!1;const I=se==null?void 0:se.u;if(!I)return!1;const Ae=xe=>!!xe.node.isBot,De=I.bodies.filter(Ae),Ke=I.byId.get("quant")??I.bodies.findIndex(xe=>/quant/i.test(xe.node.title)),Le=Ke>=0?I.bodies[Ke]:null,ot=Le?De.filter(xe=>xe.path.some(be=>be.id===Le.id)):[],mt=(ot.length>=3?ot:De).slice(0,14),ft=De.filter(xe=>!mt.includes(xe));if(mt.length<2)return Ye(Nt("Vorführung Arbeit: hier gibt es zu wenige Bots.","Work demo: there are too few bots here.")),!1;const O=(xe,be)=>{k.push(window.setTimeout(be,xe))},K=(xe,be,Qe,Ne)=>{O(xe,()=>{Jt.set(be,Qe),Ht()}),O(xe+Ne*1e3,()=>{Jt.delete(be),Ht()})},pe=xe=>xe[Math.floor(Math.random()*xe.length)];it.classList.add("on"),Ye(Nt(`Vorführung · Arbeit: erst einzelne Bots, dann viel Hin und Her im ${Le&&ot.length>=3?Le.node.title:"Baum"}. Es wird nichts gestartet.`,`Demo · Work: first single bots, then a lot of back and forth in ${Le&&ot.length>=3?Le.node.title:"the tree"}. Nothing is started.`));const Re=ft.length?ft:mt;K(400,pe(Re).id,void 0,9),K(2200,pe(Re).id,void 0,8),K(5e3,mt[0].id,void 0,6);for(let xe=1;xe<Math.min(5,mt.length);xe++)K(6500+xe*500,mt[xe].id,mt[0].id,5+Math.random()*3);for(let xe=1e4;xe<31e3;xe+=(xe>14e3&&xe<26e3?650:1300)*(.7+Math.random()*.6)){const be=pe(mt);let Qe=pe(mt);Qe===be&&(Qe=mt[(mt.indexOf(be)+1)%mt.length]),K(xe,be.id,Qe.id,3.5+Math.random()*4)}return ft.length&&K(17e3,mt[0].id,pe(ft).id,6),O(37e3,()=>{A(),Ye(Nt("Vorführung Arbeit: zu Ende.","Work demo: finished."))}),!0}it.onclick=()=>{b.unlock(),z()};const ie=()=>(R==null?void 0:R.phase)==="hin"||(R==null?void 0:R.phase)==="zurück",$=()=>(R==null?void 0:R.phase)==="lage"||!!R&&ct(R)==="ultra"&&!ie();function fe(I){if(ae(),I){const Ae=D?T(" (Vorführung, es wird kein Bot gestartet)"," (demo, no bot is started)"):"",De=(Ke,Le,ot)=>{d[Ke].b.disabled=!Le,d[Ke].tip.textContent=ot};De("census",!ie(),ie()?Nt("Es läuft gerade ein Durchgang.","A round is running right now."):Nt("Census · Denken: Ziele, Ergebnisse und nächste Schritte prüfen, von unten nach oben"+(D?Ae:" – startet einen Lauf je Bot"),"Think: check goals, results and next steps, from the bottom up"+(D?Ae:" – starts one run per bot"))),De("edictum",D?!ie():$(),!D&&!$()?Nt("Edictum: erst nach einem Census, wenn die Lage bei dir liegt.","Act: only after a Think round, once the picture is with you."):Nt("Edictum · Handeln: Chefs entscheiden, Bots führen Aufträge aus – auch ohne neue Vorgaben"+Ae,"Act: chiefs decide, bots carry out tasks – even without new instructions"+Ae)),De("legatio",(D||ne)&&!ie(),ie()?Nt("Es läuft gerade ein Durchgang.","A round is running right now."):D?Nt("Legatio · Finden: Kontakt-Bots recherchieren und erweitern dein Netzwerk"+Ae,"Find: contact bots research and grow your network"+Ae):ne?Nt("Legatio · Finden: Kontakt-Bots recherchieren und erweitern dein Netzwerk – startet die Legaten","Find: contact bots research and grow your network – starts the envoys"):Nt("Legatio: der Server kann sie noch nicht. In der Vorführung ist sie frei.","Find: the server cannot do it yet. In the demo it is available."))}r.classList.toggle("open",I),o.classList.toggle("on",I)}o.onclick=()=>{b.unlock(),fe(!r.classList.contains("open"))},Ue(!0),window.addEventListener("pointerdown",I=>{r.classList.contains("open")&&!s.contains(I.target)&&fe(!1)}),window.addEventListener("keydown",I=>{I.key==="Escape"&&fe(!1)});let ve=null;const ae=()=>{ve&&(clearTimeout(ve.timer),d[ve.what].b.classList.remove("arm"),ve=null)};async function oe(I){if(b.unlock(),D){fe(!1),en(I==="legatio"?"ultra":"ping",I==="edictum"?"zurück":"hin");return}if(!(I==="legatio"&&!ne)){if(!ve||ve.what!==I||performance.now()>ve.until){ae(),ve={what:I,until:performance.now()+6e3},d[I].b.classList.add("arm");const Ae=(se==null?void 0:se.u.bodies.filter(De=>De.node.isBot).length)??0;d[I].tip.textContent=I==="census"?T(`Echt starten? Noch ein Klick, und ${Ae||"alle"} Bots laufen los.`,`Start for real? One more click and ${Ae||"all"} bots set off.`):I==="edictum"?Vs("edictum")+T(" starten? Noch ein Klick, und die Chefs führen die Arbeitsrunde an."," – start? One more click and the chiefs lead the work round."):T("Echt starten? Noch ein Klick, und fünf Legaten suchen im Netz (Haiku-Läufe mit Websuche).","Start for real? One more click and five envoys search the web (Haiku runs with web search)."),ve.timer=window.setTimeout(()=>{r.classList.contains("open")?fe(!0):ae()},6e3);return}ae(),fe(!1);try{const Ae=await fetch("/api/ping",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(I==="legatio"?{action:"start",kind:"ultra"}:{action:I==="census"?"start":"back"})}),De=await Ae.json();De.text?Ye(Nt(De.text,De.text)):Ae.ok||Ye(Nt("Das ging nicht.","That did not work.")),B=!1,qt()}catch{Ye(Nt("Keine Verbindung zum Mind-Server.","No connection to the Mind server."))}}}window.addEventListener("hashchange",()=>{/ping-demo/.test(location.hash)&&!D&&Ue(!0)}),window.universePing={play:en,openMenu:fe,work:W,showWork:z,mode:I=>Ue(I),get state(){return{kind:ct(R),demo:D,phase:(R==null?void 0:R.phase)??null,level:(R==null?void 0:R.level)??0,running:(R==null?void 0:R.running.length)??0,done:R?Object.keys(R.done).length:0,waves:Y.length,sparks:X.length,bursts:re.length,born:we.length,sound:b.on,lens:i?i.ok:!1}}};const ce=new Z,P=new Z,ue=getComputedStyle(document.documentElement).getPropertyValue("--label-font").trim()||"system-ui, sans-serif";let de=!1,_e="";function ye(I,Ae,De,Ke,Le,ot=0){if(Le<=.004||Ae<=0)return;const mt=144,ft=I.camera.position;t.beginPath();let O=!1;for(let K=0;K<=mt;K++){const pe=K/mt*hs,Re=ot?1+.011*Math.sin(pe*7+ot*.9)+.007*Math.sin(pe*13-ot*1.4)+.004*Math.sin(pe*31+ot*2.2):1,xe=Math.cos(pe)*Ae*Re,be=Math.sin(pe)*Ae*Re;if((xe-ft.x)*P.x+(0-ft.y)*P.y+(be-ft.z)*P.z<I.camera.near){O=!1;continue}ce.set(xe,0,be).project(I.camera);const Qe=(ce.x*.5+.5)*I.w,Ne=(.5-ce.y*.5)*I.h;O?t.lineTo(Qe,Ne):(t.moveTo(Qe,Ne),O=!0)}t.globalAlpha=1,t.strokeStyle=_i(Ke,Le),t.lineWidth=De,t.stroke()}const Te=(I,Ae)=>I.screen[Ae*4+2]>0?[I.screen[Ae*4],I.screen[Ae*4+1],I.screen[Ae*4+3]]:null,Xe=(I,Ae,De)=>Ae*I.reach*1.3*(1-Math.pow(1-De/1.25,1.7)),pt=(I,Ae,De)=>{const Ke=Math.min(1,Math.max(0,De/(Ae*I.reach*1.3)));return 1.25*I.dur*(1-Math.pow(1-Ke,1/1.7))};let Be=0;function $e(I){se=I,Ie=!1;const Ae=I.now,De=Ae/1e3;v.frame(I.screen[0],I.screen[1]-Math.max(0,I.screen[3]),I.screen[2]>0,I.w,I.h),b.music(Ae,I.on);{let me=0;if(I.blackHole&&I.on&&I.centreSize&&I.centreSize>0){const he=Math.hypot(I.camera.position.x-I.P[0],I.camera.position.y-I.P[1],I.camera.position.z-I.P[2])/I.centreSize;me=1-Math.max(0,Math.min(1,Math.log(Math.max(he,Tl)/Tl)/Math.log(o2/Tl))),window.__horizon={d:he,near:me}}b.blackHole(me)}{const me=Math.min(.1,Math.max(0,(Ae-Be)/1e3));Be=Ae;const he=R&&(R.phase==="hin"||R.phase==="zurück")?2:0,Oe=_t.size+he;if(I.on&&Oe>0){const Ge=.42/(1+Oe*.05);for(const[st,At]of _t)if(Math.random()<Ge*me*(At&&At!=="owner"?1.5:1)){const Ut=I.u.byId.get(st);let Pt=0;for(let M=0;M<st.length;M++)Pt=(Pt*31+st.charCodeAt(M))%9973;b.bead(Pt/9973,Ut===void 0?0:rt(Ut),Ae,!!At&&At!=="owner",Oe)}he&&Math.random()<Ge*he*me&&b.bead(Math.random(),Math.random()*1.4-.7,Ae,!1,Oe)}}R&&Ae>U&&(R=null,V&&kt());const Ke=I.on&&(!!R||!!Ve||_t.size>0||we.length>0||Y.length>0||X.length>0||re.length>0);s.hidden===I.on&&(s.hidden=!I.on),Rt&&Ae>Rt.until&&(Rt=null);const Le=R,ot=r.classList.contains("open");let mt=(Rt==null?void 0:Rt.text)??"";if(!mt&&Le){const me=h2(ct(Le)),he=Le.levels.reduce((Ge,st)=>Ge+st.length,0),Oe=Object.keys(Le.done).length;mt=(V?T("Vorführung · ","Demo · "):"")+(Le.phase==="lage"?"":Le.phase==="fertig"?T(`${me} · fertig`,`${me} · done`):Le.phase==="abgebrochen"?T(`${me} · abgebrochen`,`${me} · cancelled`):T(`${[...new Set([me,...Dl(ct(Le),Le.phase==="zurück")])].join(" · ")} · Ebene ${Math.min(Le.level+1,Le.levels.length)}/${Le.levels.length} · ${Oe}/${he}`,`${[...new Set([me,...Dl(ct(Le),Le.phase==="zurück")])].join(" · ")} · level ${Math.min(Le.level+1,Le.levels.length)}/${Le.levels.length} · ${Oe}/${he}`))}if((!mt||!Rt&&(Le==null?void 0:Le.phase)==="lage")&&_t.size){const me=mt?mt+" · ":"",he=[..._t].map(([Oe,Ge])=>{const st=I.u.byId.get(Oe),At=Ge&&Ge!=="owner"?I.u.byId.get(Ge):void 0;return st===void 0?"":(At!==void 0&&At!==st?I.u.bodies[At].node.title+" ↔ ":"")+I.u.bodies[st].node.title}).filter(Boolean);mt=he.length>3?T(`${me}${he.length} Bots arbeiten`,`${me}${he.length} bots working`):he.length?`${me}${he.join(", ")} ${he.length>1?T("arbeiten","are working"):T("arbeitet","is working")}`:mt}mt!==_e&&(_e=mt,l.textContent=mt);const ft=!!mt&&!ot;ft!==(l.style.display!=="none")&&(l.style.display=ft?"":"none");const O=document.getElementById("card"),K=O&&!O.hidden?O.offsetWidth+24:14;if(c.dataset.r!==String(K)&&(c.dataset.r=String(K),c.style.right=K+"px",_.style.right=K+40+"px",S.style.right=K+80+"px",E.style.right=K+"px"),Ke!==de&&(de=Ke,e.style.display=Ke?"block":"none"),!Ke)return;const pe=Math.min(window.devicePixelRatio||1,2),Re=Math.round(I.w*pe),xe=Math.round(I.h*pe);(e.width!==Re||e.height!==xe)&&(e.width=Re,e.height=xe),t.setTransform(pe,0,0,pe,0,0),t.clearRect(0,0,I.w,I.h),t.globalCompositeOperation="lighter",t.lineCap="round",t.lineJoin="round";const be=I.u.bodies.length,Qe=Te(I,0);if(I.camera.getWorldDirection(P),ge.fill(0),Y=Y.filter(me=>Ae-me.t0<me.dur*1250),Y.forEach((me,he)=>{const Oe=(Ae-me.t0)/1e3/me.dur;if(Oe<0)return;const Ge=Yo[me.back?"zurück":"hin"],st=Xe(me,I.reach,Oe),At=Math.min(1,Oe*10)*Math.pow(Math.max(0,1-Oe/1.25),.7)*me.amp,Ut=!!(i!=null&&i.ok);he<4&&(ge.set([st,I.reach*.03*At,I.reach*(.034+.03*Oe),0],he*4),Ie=!0,Ce=I.reach*me.reach*1.4,ze=Ge),ye(I,st,1,[255,255,255],(Ut?.2:.7)*At,De+he),ye(I,st,Ut?9:16,Ge,(Ut?.035:.12)*At,De+he);for(let M=0;M<90;M++){const G=Math.abs(Math.sin(M*127.1+he*17+Math.floor(De*7+M*.37)*311.7)*43758.5453)%1,te=G*7919%1,j=M/90*hs+G*.6,ee=st*(1.004-te*.07);ce.set(Math.cos(j)*ee,(G-.5)*I.reach*.02,Math.sin(j)*ee),!((ce.x-I.camera.position.x)*P.x+(ce.y-I.camera.position.y)*P.y+(ce.z-I.camera.position.z)*P.z<I.camera.near)&&(ce.project(I.camera),Q((ce.x*.5+.5)*I.w,(.5-ce.y*.5)*I.h,1.6+te*3.2,G>.5?[255,255,255]:Ge,At*(1-te)*.75))}!I.blackHole&&Qe&&Oe<.25&&Q(Qe[0],Qe[1],Math.max(70,Qe[2]*11)*(1+Oe*5),Ge,Math.pow(1-Oe/.25,2)*.7*me.amp);const Pt=Oe*me.dur;for(let M=1;M<be;M++){if(I.screen[M*4+2]<=0)continue;const G=Math.hypot(I.P[M*3],I.P[M*3+2]);if(G>I.reach*me.reach*1.3)continue;const te=Pt-pt(me,I.reach,G);if(te<0||te>2.6)continue;const j=Math.exp(-te*2)*Math.min(1,me.amp),ee=I.u.bodies[M],Fe=I.screen[M*4+3];Q(I.screen[M*4],I.screen[M*4+1],Math.max(ee.node.isBot?8:4,Fe*2.4)*(1+j),Ge,j*(ee.node.isBot?.9:.5)),he===0&&ee.node.isBot&&!Me.has(M)&&(Me.add(M),b.bell(ee.seed,rt(M),Ae)),me.rings&&ee.kind==="person"&&!ee.node.isBot&&!Me.has(M)&&(Me.add(M),re.push({t0:Ae,body:M,col:[226,240,255],small:!0}))}}),Ve){const me=(Ae-Ve.t0)/4200;if(me>=1)Ve=null;else{const he=Math.min(1,me/.05),Oe=he*(me<.6?1:Math.pow(1-(me-.6)/.4,2)),Ge=1+.5*Math.pow(1-he,2)+.06*me,st=Qe?Qe[0]:I.w/2,At=Qe?Qe[1]-Math.max(30,Qe[2]*2.2)-16:I.h*.3,Ut=Math.max(13,Math.min(22,I.w/60))*Ge;t.globalAlpha=Oe,t.font=`600 ${Ut.toFixed(1)}px ${ue}`,t.textAlign="center",t.textBaseline="alphabetic",t.letterSpacing=`${(Ut*(.42+.25*me)).toFixed(1)}px`,t.shadowColor="rgba(190,215,255,0.9)",t.shadowBlur=18*(1.4-me),t.fillStyle="#fff",t.fillText(Ve.word.toUpperCase(),st+Ut*.2,At),t.shadowBlur=0,t.letterSpacing="0px"}}if(!I.blackHole&&(R==null?void 0:R.phase)==="lage"&&Qe&&Q(Qe[0],Qe[1],Math.max(46,Qe[2]*7)*(1+.08*Math.sin(De*1.3)),[255,232,196],.34+.12*Math.sin(De*1.3)),R&&(R.phase==="hin"||R.phase==="zurück")){const me=Yo[R.phase];if(!(Y.length>0&&Ae-Y[0].t0<Y[0].dur*900))for(const Oe of R.running){const Ge=I.u.byId.get(Oe),st=Ge===void 0?null:Te(I,Ge);if(!st||Ge===void 0)continue;const At=.5+.5*Math.sin(De*3.4+I.u.bodies[Ge].seed*40);if(!I.u.bodies[Ge].node.isBot){Q(st[0],st[1],Math.max(5,st[2]*2.4)*(1+.3*At),[226,240,255],.25+.3*At);continue}Q(st[0],st[1],Math.max(11,st[2]*3.2)*(1.1+.25*At),me,.4+.3*At),t.globalAlpha=1,t.strokeStyle=_i(me,.25+.3*At),t.lineWidth=1.2,t.beginPath(),t.arc(st[0],st[1],Math.max(8,st[2]*1.5)+3+2*At,0,hs),t.stroke()}}const Ne=R&&(R.phase==="hin"||R.phase==="zurück")?R.running:null;for(const[me,he]of _t){if(Ne!=null&&Ne.includes(me))continue;const Oe=I.u.byId.get(me),Ge=Oe===void 0?null:Te(I,Oe);if(!Ge||Oe===void 0)continue;const st=De*1.6+I.u.bodies[Oe].seed*40,At=.5+.5*Math.sin(st),Ut=Math.max(13,Ge[2]*1.7)+5;Q(Ge[0],Ge[1],Math.max(30,Ge[2]*3.8)*(1.05+.25*At),ks,.5+.3*At);const Pt=he&&he!=="owner"?I.u.byId.get(he):void 0,M=Pt===void 0||Pt===Oe?null:Te(I,Pt);if(M){const G=Ge[0]-M[0],te=Ge[1]-M[1],j=Math.hypot(G,te)||1,ee=(Ge[0]+M[0])/2-te*.18,Fe=(Ge[1]+M[1])/2+G*.18-j*.06,Ze=Je=>{const at=1-Je;return[at*at*M[0]+2*at*Je*ee+Je*Je*Ge[0],at*at*M[1]+2*at*Je*Fe+Je*Je*Ge[1]]};t.globalAlpha=1,t.lineWidth=1.8,t.strokeStyle=_i(Fs,.6+.2*At),t.beginPath(),t.moveTo(M[0],M[1]),t.quadraticCurveTo(ee,Fe,Ge[0],Ge[1]),t.stroke(),t.lineWidth=7,t.strokeStyle=_i(Fs,.13),t.stroke(),t.lineWidth=16,t.strokeStyle=_i(Fs,.05),t.stroke();const Pe=Math.min(.5,110/j);for(let Je=0;Je<3;Je++){const at=(De*Pe+Je/3+I.u.bodies[Oe].seed)%2,yt=at<1?at:2-at;for(let qe=0;qe<5;qe++){const Ct=Math.min(1,Math.max(0,yt-(at<1?1:-1)*qe*11/j)),[Zt,Gt]=Ze(Ct);Q(Zt,Gt,13-qe*2,at<1?Fs:ks,1-qe*.17),qe||Q(Zt,Gt,4,[255,255,255],1)}}const He=.5+.5*Math.sin(st+2.1);Q(M[0],M[1],Math.max(30,M[2]*3.8)*(1.05+.25*He),Fs,.5+.3*He)}t.globalAlpha=1,t.strokeStyle=_i(ks,.16+.14*At),t.lineWidth=1,t.beginPath(),t.arc(Ge[0],Ge[1],Ut,0,hs),t.stroke();for(let G=0;G<6;G++){const te=De*2.2+I.u.bodies[Oe].seed*9-G*.16;Q(Ge[0]+Math.cos(te)*Ut,Ge[1]+Math.sin(te)*Ut*.92,4.6-G*.5,ks,.9-G*.14)}}for(let me=re.length-1;me>=0;me--){const he=re[me],Oe=(Ae-he.t0)/(he.small?700:900);if(Oe>=1){re.splice(me,1);continue}const Ge=Te(I,he.body);if(Oe<0||(he.rang||(he.rang=!0,he.small?b.clink(I.u.bodies[he.body].seed,rt(he.body),Ae):b.answer((R==null?void 0:R.depth[I.u.bodies[he.body].id])??0,rt(he.body),(R==null?void 0:R.phase)==="zurück")),!Ge))continue;const st=Math.max(he.small?4:8,Ge[2]*1.4)+Oe*(he.small?16:46);t.globalAlpha=1,t.strokeStyle=_i(he.col,(1-Oe)*(he.small?.6:.8)),t.lineWidth=(he.small?1.2:2.2)*(1-Oe)+.4,t.beginPath(),t.arc(Ge[0],Ge[1],st,0,hs),t.stroke(),Q(Ge[0],Ge[1],Math.max(he.small?7:12,Ge[2]*3)*(1.3-Oe*.5),he.col,(1-Oe)*.8)}for(let me=we.length-1;me>=0;me--){const he=we[me],Oe=(Ae-he.t0)/1e3;if(Oe>=14){we.splice(me,1);continue}if(Oe<0||he.body>=be)continue;he.rang||(he.rang=!0,b.clink((I.u.bodies[he.body].seed+me*.137)%1,rt(he.body),Ae-100));const Ge=1-Math.pow(1-Math.min(1,Oe/.9),3),st=he.body*3;if(ce.set(I.P[st]+he.off[0]*Ge,I.P[st+1]+he.off[1]*Ge,I.P[st+2]+he.off[2]*Ge),(ce.x-I.camera.position.x)*P.x+(ce.y-I.camera.position.y)*P.y+(ce.z-I.camera.position.z)*P.z<I.camera.near)continue;ce.project(I.camera);const At=.75+.25*Math.sin(De*5+me),Ut=(Oe<.9?1:Math.pow(Math.max(0,1-(Oe-.9)/13.1),.9))*At,Pt=(ce.x*.5+.5)*I.w,M=(.5-ce.y*.5)*I.h,G=Oe<.9?1:1+1.6*Math.exp(-(Oe-.9)*3.5);Q(Pt,M,11*G,[214,230,255],Ut*.75),Q(Pt,M,3.4,[255,255,255],Ut);const te=9*G*Ut;t.strokeStyle=`rgba(240,246,255,${(Ut*.7).toFixed(3)})`,t.lineWidth=.8,t.beginPath(),t.moveTo(Pt-te,M),t.lineTo(Pt+te,M),t.moveTo(Pt,M-te),t.lineTo(Pt,M+te),t.stroke()}for(let me=X.length-1;me>=0;me--){const he=X[me],Oe=(Ae-he.t0)/he.dur;if(Oe>=1){X.splice(me,1);continue}if(Oe<0||he.from>=be||he.to>=be||he.from===he.to)continue;const Ge=he.from*4,st=he.to*4;if(I.screen[Ge+2]<=0||I.screen[st+2]<=0)continue;const At=I.screen[Ge],Ut=I.screen[Ge+1],Pt=I.screen[st],M=I.screen[st+1],G=Math.min(1,Oe*8)*Math.min(1,(1-Oe)*4),te=Pt-At,j=M-Ut,ee=Math.hypot(te,j);if(ee<2)continue;const Fe=Math.min(28,ee*.08),Ze=(At+Pt)/2-j/ee*Fe,Pe=(Ut+M)/2+te/ee*Fe;t.beginPath(),t.moveTo(At,Ut),t.quadraticCurveTo(Ze,Pe,Pt,M),t.strokeStyle=_i(he.col,G*.16),t.lineWidth=he.thin?3:6,t.stroke(),t.strokeStyle=_i(he.col,G*.78),t.lineWidth=he.thin?.7:1.4,t.stroke()}t.globalAlpha=1,t.globalCompositeOperation="source-over"}function gt(){i&&(Ie&&(se!=null&&se.on)?i.draw(se.camera,ge,Ce,se.now/1e3,ze):i.hide())}return{frame:$e,after:gt}}const f2=`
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
`,p2={x:-.52,y:.02,r:.4},m2=n=>({x:-.02+.2*n-.012*n*n,y:.6+.045*n,r:.085/(1+.22*n)}),g2=5,A2=n=>n*n*(3-2*n),Xo="planer",v2=()=>xi()==="de"?`
[Gesprächsmodus: Antworte als Zug im Gespräch. Ja oder Nein, wenn das genügt, sonst ein Satz. Kein Bericht, keine Aufzählung. Ausführlich nur, wenn ich „erklär mir“ sage.]
[Audienz: Sprich so, dass ich es beim ersten Hören ohne Vorwissen verstehe – keine Knoten-IDs, keine unerklärten Abkürzungen. Willst du mir eine Datei aus deinem Knotenordner zeigen (Entwurf, PDF, Bild), schreib eine eigene Zeile „[zeige: <pfad im Knotenordner>]“ – ich sehe sie sofort hier.]`:`
[Gesprächsmodus: Answer in English, as a turn in a conversation. Yes or no if that is enough, otherwise one sentence. No report, no list. Go into detail only when I say "explain".]
[Audienz: Speak so that I understand it the first time I hear it, without background knowledge – no node ids, no unexplained abbreviations. If you want to show me a file from your node folder (draft, PDF, picture), write a line of its own "[zeige: <path in the node folder>]" – I see it here at once.]`,Ps=n=>new Promise(e=>window.setTimeout(e,n)),pu=n=>n.replace(/\[zeige:[^\]]*\]/gi,"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/[*_#`>]+/g,"").replace(/\s+/g," ").trim(),Jo=n=>{const e=pu(n),t=e.match(/^.{12,}?[.!?…](?=\s|$)/),i=t?t[0]:e;return i.length>240?i.slice(0,237).replace(/\s+\S*$/,"")+" …":i};function O0(n){if(!n)return{q:"",rec:""};const e=(n.text??"").replace(/\s*\[(geprüft|checked)[^\]]*\]|\s*\[(ungeprüft|unchecked)\]/g,"").trim(),t=e.match(/^([\s\S]*?)[;.]?\s*(?:Empfehlung|Recommendation):\s*([\s\S]+)$/),i=(n.question??(t?t[1]:e)).replace(/^(Owner|Besitzer|Imperator)\s*[:–-]\s*/i,"").trim(),a=(n.recommendation??(t?t[2]:"")).trim();return{q:i,rec:a}}const x2=()=>xi()==="de"?{geld:"Geld und Konten",privat:"Privates",aussen:"geht nach außen",loeschen:"Löschen",bots:"Bots anlegen oder stilllegen",zugang:"persönlicher Zugang",technik:"technisch nur du"}:{geld:"money and accounts",privat:"private matters",aussen:"goes outside",loeschen:"deleting",bots:"creating or retiring bots",zugang:"personal access",technik:"technically only you"},w2=new Set(["und","dann","also","ok","okay","gut","danke","bitte","jetzt","so","na","ja","alles","klar","der","die","das","den","zum","zur","mal","schön","prima","super","kommen","wir","gehen","machen","sehr","vielen","dank","erstmal","erst","einmal","für","heute"]),b2=new Set(["and","then","so","ok","okay","good","thanks","thank","you","please","now","yes","all","right","the","one","very","much","great","fine","lets","let","us","go","for","today","alright"]);function M2(n){const e=n.split(" ").filter(Boolean);if(!e.length||e.length>7)return null;if(/^(that s it|thats it|that is it|that s all|end (the )?audience)( thanks| thank you)?$/.test(n))return"end";if(/^(again|once more|one more time|repeat|pardon|sorry)( please)?$/.test(n))return"again";const t=e.filter(i=>!b2.has(i));return t.length?t.every(i=>/^(next|continue|on)$/.test(i))?"next":t.every(i=>/^(back|previous)$/.test(i))?"prev":t.every(i=>/^(end|stop|finish|done|enough)$/.test(i))?"end":null:null}function E2(n){if(xi()!=="de")return M2(n);const e=n.split(" ").filter(Boolean);if(!e.length||e.length>7)return null;if(/^(das war s|das wars|das war es|audienz (ende|beenden))( danke)?$/.test(n))return"end";if(/^(noch ?mal|noch einmal|wiederhol(e|en)?|wie bitte)( bitte)?$/.test(n))return"again";const t=e.filter(i=>!w2.has(i));return t.length?t.every(i=>/^(weiter|nächste[rsn]?|next)$/.test(i))?"next":t.every(i=>/^(zurück|vorherige[rsn]?)$/.test(i))?"prev":t.every(i=>/^(ende|beenden|schluss|genug|feierabend)$/.test(i))?"end":null:null}function _2(n,e){const t=[];for(const i of n.matchAll(/\[zeige:\s*([^\]]+)\]/gi))for(const a of i[1].split(","))a.trim()&&t.push({node:e,path:a.trim().replace(/^\.?\//,"")});for(const i of n.matchAll(/\/nodes\/([\w-]+)\/([^\s)\]"'<>]+)/g)){let a=i[2].replace(/[.,;:]+$/,"");try{a=decodeURIComponent(a)}catch{}t.push({node:i[1],path:a})}return t.filter((i,a)=>!/(^|\/)\.\.?(\/|$)/.test(i.path)&&t.findIndex(s=>s.node===i.node&&s.path===i.path)===a).slice(0,6)}const cr=n=>n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function S2(n){const e=s=>cr(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/(^|[^*])\*([^*]+)\*/g,"$1<i>$2</i>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\[([^\]]+)\]\([^)]*\)/g,"<u>$1</u>");let t="",i=!1,a=!1;for(const s of n.split(`
`)){if(/^```/.test(s)){i&&(t+="</ul>",i=!1),t+=a?"</pre>":"<pre>",a=!a;continue}if(a){t+=cr(s)+`
`;continue}const o=s.match(/^(#{1,6})\s+(.*)$/),r=s.match(/^\s*(?:[-*]|\d+\.)\s+(.*)$/);!r&&i&&(t+="</ul>",i=!1),o?t+=`<h${Math.min(4,o[1].length+1)}>${e(o[2])}</h${Math.min(4,o[1].length+1)}>`:r?(i||(t+="<ul>",i=!0),t+=`<li>${e(r[1])}</li>`):/^\s*(-{3,}|\*{3,})\s*$/.test(s)?t+="<hr>":/^\s*\|/.test(s)?t+=`<pre>${cr(s)}</pre>`:s.trim()&&(t+=`<p>${e(s)}</p>`)}return t+(i?"</ul>":"")+(a?"</pre>":"")}function y2(){const n=document.createElement("style");n.textContent=f2,document.head.appendChild(n);const e=document.createElement("div");e.className="aud",e.hidden=!0,e.innerHTML=`<div class="aud-veil"></div><div class="aud-head">${T("Audienz","Audience")}</div>
    <div class="aud-text"><div class="aud-count"></div><div class="aud-title"></div><div class="aud-path"></div><div class="aud-body"></div><div class="aud-files"></div><div class="aud-meta"></div><div class="aud-reply"></div></div>
    <div class="aud-show" hidden><div class="aud-show-bar"><button class="aud-show-x" title="${T("Schließen (Esc)","Close (Esc)")}" aria-label="${T("Schließen","Close")}">×</button></div><div class="aud-show-in"></div></div>
    <div class="aud-lead" role="status" aria-live="polite"><div class="aud-state"><span class="aud-dot"></span><span class="aud-who"></span><span class="aud-mic"></span></div><div class="aud-hint"></div><button class="aud-int" type="button" hidden>${T("Unterbrechen (Leertaste)","Interrupt (space bar)")}</button><div class="aud-heard"></div></div>
    <div class="aud-nav"><button class="aud-btn prev" title="${T("Zurück (←)","Back (←)")}" aria-label="${T("Zurück","Back")}">←</button><button class="aud-btn next" title="${T("Weiter (→)","Next (→)")}" aria-label="${T("Weiter","Next")}">→</button><button class="aud-btn end" title="${T("Audienz beenden (Esc)","End the audience (Esc)")}">${T("Beenden","End")}</button></div>`,document.body.appendChild(e);const t=O=>e.querySelector(O),i=t(".aud-text"),a=t(".aud-count"),s=t(".aud-title"),o=t(".aud-path"),r=t(".aud-body"),l=t(".aud-meta"),c=t(".aud-files"),d=t(".aud-btn.prev"),h=t(".aud-btn.next"),u=t(".aud-btn.end"),g=t(".aud-reply"),v=t(".aud-lead"),b=t(".aud-who"),m=t(".aud-mic"),f=t(".aud-hint"),_=t(".aud-int"),S=t(".aud-heard"),E=t(".aud-show"),C=t(".aud-show-bar"),x=t(".aud-show-in"),p=t(".aud-show-x"),w=document.createElement("button");w.type="button",w.className="aud-open",w.hidden=!0,w.title=T("Audienz: die Planeten mit einem Anliegen kommen zu dir, der Optio führt durch das Gespräch","Audience: the planets with a matter come to you, the Optio leads through the conversation");{const O=document.querySelector(".vox-side.l");O?(w.className="vox-pill",O.appendChild(w)):document.body.appendChild(w)}let N=[],F=-1;const y=O=>`/api/node-raw?id=${encodeURIComponent(O.node)}&path=${encodeURIComponent(O.path)}`,L=O=>O.path.split("/").pop()||O.path;function Q(){C.replaceChildren(...N.map((O,K)=>{const pe=document.createElement("button");return pe.type="button",pe.className="aud-file"+(K===F?" on":""),pe.textContent=L(O),pe.title=`${O.node}/${O.path}`,pe.onclick=()=>void D(K),pe}),p),c.replaceChildren(...N.map((O,K)=>{const pe=document.createElement("button");return pe.type="button",pe.className="aud-file"+(K===F?" on":""),pe.textContent="▸ "+L(O),pe.title=T("Zeigen","Show"),pe.onclick=()=>void D(K),pe}))}async function D(O){const K=N[O];if(!K)return;F=O,E.hidden=!1,Q();const pe=(K.path.split(".").pop()??"").toLowerCase(),Re=y(K),xe=me=>{const he=document.createElement("iframe");return me&&he.setAttribute("sandbox",""),he.src=Re,he.title=L(K),he},be=me=>{const he=document.createElement("div");return he.className="msg",he.textContent=me,he};if(/^(png|jpe?g|gif|webp|svg)$/.test(pe)){const me=new Image;me.src=Re,me.alt=L(K),me.onerror=()=>x.replaceChildren(be(T(`${L(K)} ist im Ordner von ${K.node} nicht zu finden.`,`${L(K)} cannot be found in the folder of ${K.node}.`))),x.replaceChildren(me);return}if(pe==="pdf"){x.replaceChildren(xe(!1));return}if(/^html?$/.test(pe)){x.replaceChildren(xe(!0));return}if(/^(md|markdown|txt|csv|json|log|yaml|yml|py|ts|js)$/.test(pe)){try{const me=await fetch(`/api/node-file?id=${encodeURIComponent(K.node)}&path=${encodeURIComponent(K.path)}`),he=await me.text();if(F!==O)return;if(!me.ok)throw new Error((()=>{try{return JSON.parse(he).error??he}catch{return he}})());const Oe=document.createElement("div");Oe.className="md",Oe.innerHTML=/^(md|markdown)$/.test(pe)?S2(he):`<pre>${cr(he)}</pre>`,x.replaceChildren(Oe)}catch(me){F===O&&x.replaceChildren(be(T(`Nicht lesbar: ${me.message}`,`Not readable: ${me.message}`)))}return}const Qe=document.createElement("a");Qe.href=Re+"&dl=1",Qe.textContent=T(`${L(K)} herunterladen`,`Download ${L(K)}`);const Ne=be(T("Diese Art Datei kann das Fenster nicht zeigen. ","The window cannot show this kind of file. "));Ne.append(Qe),x.replaceChildren(Ne)}function V(){E.hidden=!0,x.replaceChildren(),F=-1,Q()}function ne(O,K){N=O,F=-1,x.replaceChildren(),E.hidden=!0,Q(),K&&O.length&&D(0)}function R(O){const K=O.filter(pe=>!N.some(Re=>Re.node===pe.node&&Re.path===pe.path));O.length&&(N=[...N,...K],D(N.findIndex(pe=>pe.node===O[0].node&&pe.path===O[0].path)))}p.onclick=V;let q=!1,B=!1,U=!1,H=/audienz(?!-demo)/.test(location.hash),J=0,Y="ruht",X="",re=!1,we=0,Me=null,se=null,le=null,Ve=null,ge=null,Ie=!1;const Ce=new Map,ze=O=>({method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(O)}),tt=O=>{const K=_e==null?void 0:_e.u,pe=K==null?void 0:K.byId.get(O);return pe===void 0||!K?O:K.bodies[pe].node.title};function rt(O){const K=_e==null?void 0:_e.u,pe=K==null?void 0:K.byId.get(O);if(!K||pe===void 0)return null;const Re=K.bodies[pe],xe=be=>{const Qe=K.byId.get(be);return Qe!==void 0&&!!K.bodies[Qe].node.isBot};return Re.kind==="person"&&xe("netzwerken")?"netzwerken":xe(O)?O:[...Re.path].reverse().map(be=>be.id).find(xe)??null}let ct=0;function wt(O,K=X){Y=O,X=K,window.clearInterval(ct),v.className="aud-lead "+{ruht:"",spricht:"spricht",hört:"hoert",versteht:"denkt",denkt:"denkt"}[O];const pe=()=>O==="spricht"?T(`${K} spricht`,`${K} is speaking`):O==="hört"?T("Du bist dran","Your turn"):O==="versteht"?T("Verstehe …","Understanding …"):O==="denkt"?T(`${K} überlegt … ${Math.round((Date.now()-we)/1e3)} s`,`${K} is thinking … ${Math.round((Date.now()-we)/1e3)} s`):K?T(`${K} tritt vor`,`${K} steps forward`):"";b.textContent=pe(),O==="denkt"&&(ct=window.setInterval(()=>{Y==="denkt"&&(b.textContent=pe())},1e3)),m.textContent=O==="hört"?Ie?T("Mikro offen","Mic open"):T("Mikro aus","Mic off"):T("Mikro zu","Mic closed"),f.textContent=O==="hört"?Ie?T("Sprich jetzt. „Weiter“ / „der Nächste“ · „zurück“ · „Ende“ – oder → ← Esc.",'Speak now. "Next" / "next please" · "back" · "end" – or → ← Esc.'):T("Ohne Mikrofon: → ← Esc führen weiter.","Without a microphone: → ← Esc lead on."):O==="spricht"?T("Leertaste unterbricht – dann bist du dran.","The space bar interrupts – then it is your turn."):O==="denkt"?T("Leertaste unterbricht und bricht die Antwort ab.","The space bar interrupts and cancels the answer."):O==="versteht"?T("Was du gesagt hast, wird erkannt.","What you said is being recognised."):"",_.hidden=!(O==="spricht"||O==="denkt"),O!=="hört"?v.style.setProperty("--lvl","0"):ge==null||ge()}const qt=()=>{se==null||se.abort(),se=null;const O=Me;Me=null,O==null||O.pause()},_t=()=>{Ve&&!re&&fetch("/api/bot/cancel",ze({runId:Ve})).catch(()=>{}),Ve=null};function Jt(){!ae||!q||!(Y==="spricht"||Y==="denkt")||(J++,qt(),_t(),jt(J))}async function jt(O){wt("ruht",""),m.textContent=T("Mikro zu","Mic closed"),await Ps(450),O===J&&ae&&wt("hört")}async function Ht(O,K,pe){if(O=pu(O),pe!==J||!O)return;wt("spricht",tt(K));const Re=new AbortController;se=Re;try{const xe=await fetch("/api/tts",{...ze({text:O,fast:!0,nodeId:K}),signal:Re.signal});if(pe!==J||Re.signal.aborted)return;if(xe.status===200){const be=new Audio(URL.createObjectURL(await xe.blob()));Me=be,await new Promise(Qe=>{be.onended=be.onerror=be.onpause=()=>Qe(),be.play().catch(()=>Qe())}),URL.revokeObjectURL(be.src),Me===be&&(Me=null)}else xe.status!==204&&(S.textContent=T("Sprachausgabe: ","Voice output: ")+(await xe.json().catch(()=>({}))).error),await Ps(Math.min(7e3,1200+O.length*45))}catch{}}let W=null,en=!0;function St(O){const K=W;if(W=null,!K||re)return;const pe=en;en=!1,fetch("/api/audienz",{...ze({segment:{...K,how:O},first:pe}),keepalive:!0}).catch(()=>{})}function kt(O,K,pe=""){W&&W.nodeId===O||(W={nodeId:O,bot:K,matter:pe,since:new Date().toISOString()})}function Ue(O,K=""){var me;const pe=_e==null?void 0:_e.u,Re=O&&pe?pe.byId.get(O):void 0,xe=Re===void 0||!pe?null:pe.bodies[Re],be=O&&pe?Te(pe,O):null;if(ue=O??"",de=((_e==null?void 0:_e.now)??0)+(O?900:0),i.classList.remove("show"),g.textContent="",a.textContent=O?T(`Anliegen ${P+1} von ${ce.length}`,`Matter ${P+1} of ${ce.length}`):"Optio",s.textContent=O?(xe==null?void 0:xe.node.title)??O:tt(Xo),o.textContent=xe&&O?xe.path.slice(0,-1).map(he=>he.title).join(" › "):"",O){const{q:he,rec:Oe}=O0(be);if(r.replaceChildren(document.createTextNode(he||T("Kein Text zum Anliegen hinterlegt.","No text stored for this matter."))),Oe){const Ge=document.createElement("span");Ge.className="aud-rec",Ge.textContent=T("Empfehlung: ","Recommendation: ")+Oe,r.append(Ge)}if(be!=null&&be.reserve){const Ge=document.createElement("span");Ge.className="aud-res",Ge.textContent=T("Dir vorbehalten: ","Reserved for you: ")+(x2()[be.reserve]??be.reserve),r.append(Ge)}}else r.textContent=K;const Qe=be!=null&&be.at?new Date(be.at):null,Ne=Xe(be);l.textContent=O?[Qe&&!isNaN(+Qe)?T("seit ","since ")+Qe.toLocaleDateString(gs(),{day:"numeric",month:"long",year:"numeric"}):"",be!=null&&be.by?T("gemeldet von ","reported by ")+be.by:"",Ne?T(`schon gehört am ${new Date(be.heardAt).toLocaleDateString("de-DE")} – wartet auf den Bot`,`already heard on ${new Date(be.heardAt).toLocaleDateString("en-US")} – waiting for the bot`):""].filter(Boolean).join(" · "):"",d.disabled=!U&&(B||P===0),h.disabled=U,ne(O&&((me=be==null?void 0:be.show)!=null&&me.length)?be.show.map(he=>({node:O,path:he})):[],!!O)}async function Rt(O,K){const pe=++J;qt(),_t(),B=!0,Ue(null,O),(!W||W.nodeId!==null)&&kt(null,Xo),await Ht(O,Xo,pe),pe===J&&(K?K():jt(pe))}async function Ye(){var Ge;const O=++J;qt(),_t(),B=!1,U=!1;const K=ce[P];Ue(K),wt("ruht",tt(K));const pe=_e?Te(_e.u,K):null,{q:Re,rec:xe}=O0(pe),be=rt(K)??K;if(kt(K,be,[Re,xe?T(`Empfehlung: ${xe}`,`Recommendation: ${xe}`):""].filter(Boolean).join(" – ")),await Ps(1500),O!==J)return;const Qe=_e==null?void 0:_e.u,Ne=Qe==null?void 0:Qe.byId.get(K),me=Qe&&Ne!==void 0?(Ge=Qe.bodies[Ne].path.slice(0,-1).at(-1))==null?void 0:Ge.title:void 0,he=me?T(`Hier ist ${tt(K)}, aus dem Bereich ${me}.`,`This is ${tt(K)}, from ${me}.`):T(`Hier ist ${tt(K)}.`,`This is ${tt(K)}.`),Oe=Re?T(`Ich brauche von dir: ${Jo(Re)}${xe?` Ich empfehle: ${Jo(xe)}`:""}`,`I need from you: ${Jo(Re)}${xe?` I recommend: ${Jo(xe)}`:""}`):T("Ich habe ein Anliegen, aber es steht kein Text dabei.","I have a matter, but there is no text with it.");await Ht(`${he} ${Oe}`,be,O),O===J&&jt(O)}const it=()=>{const O=ce.length;U=!1,Rt(O===0?T("Blocker gibt es keine. Frag mich, was du wissen willst – oder sag Ende.","There are no blockers. Ask me what you want to know – or say end."):O===1?T("Ein Anliegen wartet auf dich.","One matter is waiting for you."):T(`${O} Anliegen warten auf dich.`,`${O} matters are waiting for you.`),O?()=>void Ye():void 0)},k=()=>{const O=ce.length;U=!0,Rt(T(`Das ${O===1?"war das eine Anliegen":`waren alle ${O} Anliegen`}. Frag mich noch etwas – oder sag Ende.`,`${O===1?"That was the one matter":`Those were all ${O} matters`}. Ask me something else – or say end.`))};function A(O){if(!(!ae||!q)){if(O>0){if(U)return;if(St("weiter"),B){ce.length&&Ye();return}return P>=ce.length-1?k():(P++,void Ye())}if(St("zurück"),U||B||P===0)return void Ye();P--,Ye()}}async function z(O,K,pe){const Re=++J;qt(),_t(),g.textContent="",we=Date.now(),wt("denkt",tt(O));try{let xe;if(re)await Ps(900),xe={id:"probe",threadId:"probe",status:"fertig",reply:T(`(Probe, kein Lauf) ${tt(O)} hat gehört: ${K}`,`(Trial, no run) ${tt(O)} heard: ${K}`)+(/zeig/i.test(K)||xi()!=="de"&&/show/i.test(K)?`
[zeige: CLAUDE.md]`:"")};else{const be=await fetch("/api/bot/run",ze({nodeId:O,text:K+v2(),threadId:Ce.get(O)??null,via:"stimme",about:pe&&pe!==O?pe:null}));if(!be.ok)throw new Error(await be.text());if(xe=await be.json(),Re!==J){fetch("/api/bot/cancel",ze({runId:xe.id})).catch(()=>{});return}for(Ve=xe.id,xe.threadId&&Ce.set(O,xe.threadId);Re===J&&xe.status==="läuft";){if(await Ps(1500),Re!==J)return;xe=(await(await fetch("/api/bot/runs")).json()).find(Ne=>Ne.id===xe.id)??xe}}if(Re!==J)return;if(Ve=null,xe.status==="fertig"&&xe.reply){const be=xe.reply.replace(/\n?\s*\[zeige:[^\]]*\]\s*/gi,`
`).trim(),Qe=_2(xe.reply,O);g.textContent=`${tt(O)}: ${be}`,i.classList.add("show"),Qe.length&&R(Qe),await Ht(be.replace(/\n*\s*(Bei OK werde ich|On OK I will)[^\n]*$/i,""),O,Re)}else g.textContent=xe.error||T("Der Lauf ist ohne Antwort zu Ende gegangen.","The run ended without an answer.")}catch(xe){if(Re!==J)return;Ve=null,g.textContent=T(`Nicht gesendet: ${xe.message}`,`Not sent: ${xe.message}`)}Re===J&&jt(Re)}function ie(O){const K=O.trim();if(!ae||!q||!K)return;const pe=K.toLowerCase().replace(/[^a-zäöüß ]/g," ").replace(/\s+/g," ").trim(),Re=E2(pe);if(Re)return S.textContent=T(`„${K}“ – ${Re==="next"?"weiter":Re==="prev"?"zurück":Re==="end"?"Ende":"noch einmal"}`,`"${K}" – ${Re==="next"?"next":Re==="prev"?"back":Re==="end"?"end":"once more"}`),Re==="next"?A(1):Re==="prev"?A(-1):Re==="end"?Be():B?void(U?k():it()):void Ye();if(!pe)return;const xe=B?null:ce[P],be=xe&&!/\b(optio|adjutant)\b/.test(pe)?rt(xe):Xo;if(!be){g.textContent=T("Für diesen Körper ist kein Bot zuständig.","No bot is in charge of this body.");return}S.textContent=T(`„${K}“ → an ${tt(be)}`,`"${K}" → to ${tt(be)}`),z(be,K,xe)}async function $(O){var pe;if(!ae||!q||Y!=="hört")return;const K=J;wt("versteht");try{const Re=await fetch("/api/stt",{method:"POST",headers:{"Content-Type":O.type},body:O}),xe=await Re.json();if(!ae||!q||K!==J)return;if(!Re.ok||xe.error)throw new Error(xe.error||Re.statusText);(pe=xe.text)!=null&&pe.trim()&&ie(xe.text)}catch(Re){S.textContent=T("Spracherkennung: ","Speech recognition: ")+Re.message}K===J&&ae&&Y==="versteht"&&wt("hört")}const fe=()=>{try{return Math.max(1.8,Number(JSON.parse(localStorage.getItem("mind-voice-pref")||"{}").pause)||0)}catch{return 1.8}};async function ve(){const O=new AbortController;le=O;try{ge=await uu(O.signal,{mode:()=>Y==="hört"?"waiting":"muted",preferences:()=>({pause:fe()}),sensitivity:()=>"normal",level:K=>{Y==="hört"&&v.style.setProperty("--lvl",String(Math.min(1,K)))},interrupt:()=>{},utterance:K=>void $(K)}),Ie=!O.signal.aborted,Y==="hört"&&wt("hört")}catch(K){Ie=!1,O.signal.aborted||(S.textContent=T("Mikrofon: ","Microphone: ")+K.message+T(" – die Pfeiltasten führen weiter."," – the arrow keys lead on."),Y==="hört"&&wt("hört"))}}let ae=!1,oe=/audienz/.test(location.hash),ce=[],P=0,ue="",de=0,_e=null;const ye=new Map,Te=(O,K)=>{const pe=O.byId.get(K);return pe===void 0?null:O.bodies[pe].node.blocker??null},Xe=O=>!!(O!=null&&O.heardAt)&&O.heardAt>(O.changedAt??O.at??"");function pt(O=!1){var pe;const K=_e;return!K||!K.on?(oe=!0,H=O,!1):(ae&&Be(),ce=K.u.bodies.filter(Re=>Re.node.blocker).map(Re=>Re.id).sort((Re,xe)=>{const be=Te(K.u,Re),Qe=Te(K.u,xe);return+Xe(be)-+Xe(Qe)||((be==null?void 0:be.at)??"").localeCompare((Qe==null?void 0:Qe.at)??"")}),oe=!1,!ce.length&&!O?(gt(T("Niemand wartet: kein Planet hat ein Anliegen.","Nobody is waiting: no planet has a matter.")),!1):(q=O,e.classList.toggle("real",q),S.textContent="",g.textContent="",wt("ruht",""),ae=!0,P=0,ue="",e.hidden=!1,document.body.classList.add("aud-on"),requestAnimationFrame(()=>e.classList.add("on")),(pe=window.universe)==null||pe.command("Übersicht"),q&&(Ce.clear(),W=null,en=!0,Ie=!1,ve(),it()),!0))}function Be(){q&&St("ende"),J++,qt(),_t(),le==null||le.abort(),le=null,ge=null,Ie=!1,window.clearInterval(ct),V(),N=[],q=!1,B=!1,U=!1,ae=!1,document.body.classList.remove("aud-on"),e.classList.remove("on"),i.classList.remove("show"),window.setTimeout(()=>{ae||(e.hidden=!0)},900),/audienz/.test(location.hash)&&history.replaceState(null,"",location.pathname+location.search)}function $e(O){if(!ae)return;if(q)return A(O);const K=Math.max(0,Math.min(ce.length-1,P+O));K!==P&&(P=K,i.classList.remove("show"))}function gt(O){s.textContent="",a.textContent="",o.textContent="",l.textContent="",r.textContent=O,e.hidden=!1,e.classList.add("on"),i.classList.add("show"),window.setTimeout(()=>{ae||(i.classList.remove("show"),e.classList.remove("on"),e.hidden=!0)},4e3)}d.onclick=()=>$e(-1),h.onclick=()=>$e(1),u.onclick=Be,w.onclick=()=>{pt(!0)},_.onclick=Jt,window.addEventListener("keydown",O=>{if(!ae||O.metaKey||O.ctrlKey||O.altKey||O.target instanceof HTMLInputElement||O.target instanceof HTMLTextAreaElement)return;const K=O.key==="ArrowRight"?1:O.key==="ArrowLeft"?-1:0;if(K)$e(K);else if(O.key===" ")q?Jt():$e(1);else if(O.key==="Escape")E.hidden?Be():V();else return;O.preventDefault(),O.stopImmediatePropagation()},!0),window.addEventListener("hashchange",()=>{if(/audienz/.test(location.hash)&&!ae){const O=/audienz(?!-demo)/.test(location.hash);pt(O)||(oe=!0,H=O)}});function I(O,K){var Ne;if(q){K>de&&i.classList.add("show");return}const pe=ce[P];if(pe===ue){K>de&&i.classList.add("show");return}ue=pe,de=K+900;const Re=O.byId.get(pe),xe=Re===void 0?null:O.bodies[Re],be=Te(O,pe);a.textContent=T(`Anliegen ${P+1} von ${ce.length}`,`Matter ${P+1} of ${ce.length}`),s.textContent=(xe==null?void 0:xe.node.title)??pe,o.textContent=xe?xe.path.slice(0,-1).map(me=>me.title).join(" › "):"",r.textContent=((Ne=be==null?void 0:be.text)==null?void 0:Ne.trim())||T("Kein Text zum Anliegen hinterlegt.","No text stored for this matter.");const Qe=be!=null&&be.at?new Date(be.at):null;l.textContent=[Qe&&!isNaN(+Qe)?T("seit ","since ")+Qe.toLocaleDateString(gs(),{day:"numeric",month:"long",year:"numeric"}):"",be!=null&&be.by?T("gemeldet von ","reported by ")+be.by:""].filter(Boolean).join(" · "),d.disabled=P===0,h.disabled=P===ce.length-1}const Ae=new Z,De=new Z,Ke=new Z,Le=new Z;function ot(O){_e=O,oe&&O.on&&O.u.bodies.length>1&&pt(H);{const Ne=O.on&&!ae?O.u.bodies.reduce((he,Oe)=>he+(Oe.node.blocker?1:0),0):-1,me=Ne<0?"":Ne?T(`Audienz · ${Ne}`,`Audience · ${Ne}`):T("Audienz","Audience");w.hidden!==Ne<0&&(w.hidden=Ne<0),me&&w.textContent!==me&&(w.textContent=me)}if(ae&&!O.on&&Be(),!ae&&!ye.size)return;const K=new Map;if(ae){const Ne=!(q&&B)&&ce.length>0,me=Ne?P+1:U?ce.length:P;Ne&&K.set(ce[P],p2);for(let he=0;he<g2&&me+he<ce.length;he++)K.set(ce[me+he],m2(he));I(O.u,O.now)}for(const[Ne,me]of K){const he=ye.get(Ne);he?(he.to=me,he.in=!0):ye.set(Ne,{id:Ne,w:0,spot:{...me,x:me.x+.5,y:me.y+.15},to:me,in:!0})}for(const Ne of ye.values())K.has(Ne.id)||(Ne.in=!1);const pe=O.camera.matrixWorld.elements,Re=Math.tan(O.camera.fov*Math.PI/360),xe=1-Math.exp(-O.dt*3.2);De.set(pe[0],pe[1],pe[2]),Ke.set(pe[4],pe[5],pe[6]),Le.set(-pe[8],-pe[9],-pe[10]);const be=O.camera.position;let Qe=O.camera.near;for(const Ne of[...ye.values()]){const me=O.u.byId.get(Ne.id);if(Ne.w=Math.max(0,Math.min(1,Ne.w+(Ne.in?1:-1)*O.dt/(Ne.in?1.6:2.2))),me===void 0||!Ne.in&&Ne.w<=0){ye.delete(Ne.id);continue}Ne.spot.x+=(Ne.to.x-Ne.spot.x)*xe,Ne.spot.y+=(Ne.to.y-Ne.spot.y)*xe,Ne.spot.r+=(Ne.to.r-Ne.spot.r)*xe;const he=me*3;Ae.set(O.P[he]-be.x,O.P[he+1]-be.y,O.P[he+2]-be.z);let Oe=Ae.dot(Le);const Ge=Oe<O.camera.near*4;Ge&&(Oe=Math.max(Ae.length(),O.camera.near*4));const st=Ge?0:Ae.dot(De)/(Oe*Re),At=Ge?0:Ae.dot(Ke)/(Oe*Re),Ut=O.size[me]/(Ne.spot.r*Re),Pt=A2(Ne.w),M=Math.exp(Math.log(Oe)*(1-Pt)+Math.log(Ut)*Pt),G=(st+(Ne.spot.x-st)*Pt)*M*Re,te=(At+(Ne.spot.y-At)*Pt)*M*Re;O.P[he]=be.x+Le.x*M+De.x*G+Ke.x*te,O.P[he+1]=be.y+Le.y*M+De.y*G+Ke.y*te,O.P[he+2]=be.z+Le.z*M+De.z*G+Ke.z*te,Qe=Math.min(Qe,Math.max(.01,(M-O.size[me]*2.5)*.5))}Qe<O.camera.near&&(O.camera.near=Qe,O.camera.updateProjectionMatrix())}const mt=new Map;function ft(O){const K=_e;if(!ye.size||!K)return-1;const pe=K.u.bodies[O],Re=pe&&ye.get(pe.id);if(!Re||Re.w<.02)return-1;if(K.looks[O*10]>=0)return O;let xe=mt.get(O);if(xe===void 0||K.looks[xe*10]<0){const be=[];for(let Qe=0;Qe<K.u.bodies.length;Qe++)K.looks[Qe*10]>=0&&be.push(Qe);xe=be.length?be[Math.floor(pe.seed*be.length)%be.length]:O,mt.set(O,xe)}return xe}return window.universeAudienz={start:pt,stop:Be,next:()=>$e(1),prev:()=>$e(-1),hear:ie,set dry(O){re=O},get dry(){return re},interrupt:Jt,showFile:(O,K)=>R([{node:O,path:K}]),get state(){return{active:ae,real:q,optio:B,over:U,stage:Y,speaker:X,at:P,total:ce.length,now:ce[P]??null,guests:[...ye.values()].map(O=>({id:O.id,w:+O.w.toFixed(2),in:O.in})),mic:Ie,label:b.textContent,shown:N.map(O=>`${O.node}/${O.path}`),showing:F}}},{place:ot,guest:ft}}const C2=420;function B2(n,e=C2){const t=Math.floor(n.length/4),i=Math.min(e,t),a=new Float32Array(i*4);for(let s=0;s<i;s++){const o=Math.floor((s+.5)*t/i)*4;a.set(n.subarray(o,o+4),s*4)}return a}const T2=`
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
}`,R2=`
varying vec2 vP; varying vec3 vCol;
void main() {
  float a = exp(-dot(vP, vP) * 3.4) - 0.034;                    // soft to the rim, nothing at the corners
  if (a <= 0.0) discard;
  gl_FragColor = vec4(vCol * a, 0.0);
}`,D2=`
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
`,Da={way:'<svg viewBox="0 0 20 20"><circle cx="4" cy="15.5" r="1.8"/><circle cx="16" cy="4.5" r="1.8"/><path d="M5.6 14.4C9 12 7 8.5 10.2 7.6c1.8-.5 3 .2 4.4-2"/></svg>',open:'<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="2"/><path d="M10 8V3.2M10 12v4.8M8 10H3.2M12 10h4.8"/><circle cx="10" cy="2.6" r=".9"/><circle cx="10" cy="17.4" r=".9"/><circle cx="2.6" cy="10" r=".9"/><circle cx="17.4" cy="10" r=".9"/></svg>',mail:'<svg viewBox="0 0 20 20"><rect x="2.8" y="4.8" width="14.4" height="10.4" rx="1.8"/><path d="m3.4 6 6.6 5 6.6-5"/></svg>',wa:'<svg viewBox="0 0 20 20"><path d="M10 2.8a7.2 7.2 0 0 0-6.2 10.9L3 17l3.4-.8A7.2 7.2 0 1 0 10 2.8z"/><path d="M7.4 7.2c-.3 1.200.6 2.800 1.800 3.900 1.100 1 2.400 1.600 3.400 1.400l.5-1.300-1.500-.8-.7.7c-.8-.3-1.700-1.200-2-2l.7-.7-.8-1.500z"/></svg>',li:'<svg viewBox="0 0 20 20"><rect x="2.8" y="2.8" width="14.4" height="14.4" rx="2.4"/><path d="M6.4 8.6v5M6.4 6.1v.1M9.6 13.600v-5M9.600 10.800c0-1.400 1-2.200 2.100-2.200s1.900.8 1.900 2.200v2.800"/></svg>',about:'<svg viewBox="0 0 20 20"><circle cx="7" cy="7.4" r="2.600"/><path d="M2.600 15.600c.4-2.400 2.200-3.800 4.400-3.800 1.200 0 2.300.4 3.100 1.200"/><path d="M12 9.400h5.400v4.400h-2.600l-1.600 1.600v-1.600H12z"/></svg>',fly:'<svg viewBox="0 0 20 20"><path d="M3.5 10.5 16.5 4l-4.6 12.6-2.3-5.2z"/><path d="M9.6 11.4 16.5 4"/></svg>'},Si="255,234,200";function I2(n){const e=document.createElement("style");e.textContent=D2,document.head.appendChild(e);const t=document.getElementById("sky"),i=document.createElement("canvas"),a=i.getContext("2d");i.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none",t.after(i);let s=!0,o=!1,r="",l=!1,c=null,d=0,h=!1;const u=new Map;async function g(R){if(!h){h=!0;try{const q=await(await fetch("/api/state")).json(),B=new Map,U=J=>{const Y=R.byId.get(J);return Y!==void 0&&(Y===0||R.bodies[Y].kind==="person")},H=(J,Y)=>{J===Y||!U(J)||!U(Y)||((B.get(J)??B.set(J,new Set).get(J)).add(Y),(B.get(Y)??B.set(Y,new Set).get(Y)).add(J))};for(const J of q.edges??[])J.primary||H(J.from,J.to);c=B,u.clear()}catch{}finally{h=!1,d=performance.now()}}}const v=(R,q)=>{const B=R.byId.get(q),U=B===void 0?null:R.bodies[B].node.connectionVia??null,H=U?R.byId.get(U):void 0;return U&&H!==void 0&&H!==B&&R.bodies[H].kind==="person"?U:null};function b(R,q){var Me,se;if(!c)return null;const B=u.get(q.id);if(B)return B;const U=R.bodies[0].id,H=[q.id],J=new Set(H);let Y=!0;const X=()=>{for(let le=v(R,H[H.length-1]);le&&!J.has(le);le=v(R,le))H.push(le),J.add(le)};if(X(),H.length===1&&!((Me=c.get(q.id))!=null&&Me.has(U))){const le=new Map([[q.id,""]]),Ve=[q.id];let ge="";for(;Ve.length&&!ge;){const Ie=Ve.shift();for(const Ce of c.get(Ie)??[])if(!le.has(Ce)){if(le.set(Ce,Ie),Ce===U||v(R,Ce)||(se=c.get(Ce))!=null&&se.has(U)){ge=Ce;break}Ve.push(Ce)}}if(ge){const Ie=[];for(let Ce=ge;Ce&&Ce!==q.id;Ce=le.get(Ce))Ie.unshift(Ce);for(const Ce of Ie)Ce!==U&&(H.push(Ce),J.add(Ce));X()}else Y=!1}const re=[0,...H.reverse().map(le=>R.byId.get(le)).filter(le=>le!==void 0&&le!==0)],we={ids:re,known:Y};return u.set(q.id,we),we}const m=document.createElement("div");m.className="mark-box";const f=document.createElement("div");f.className="mark-row",m.append(f);const _=(R,q,B)=>{const U=document.createElement("button");return U.type="button",U.className="mark-b",U.innerHTML=R+`<span>${q}</span>`,U.setAttribute("aria-label",q),U.onclick=H=>{H.stopPropagation(),B(),p()},f.append(U),U};let S=-1,E=null;const C=_(Da.way,T("Weg von dir hierher","The way from you to here"),()=>{s=!s}),x=_(Da.open,T("Aufklappen: was hier kreist","Unfold: what orbits here"),()=>{o=!o});_(Da.fly,T("Hinfliegen (Doppelklick)","Fly there (double-click)"),()=>{S>=0&&n.fly(S)});const p=()=>{C.classList.toggle("on",s),x.classList.toggle("on",o)},w=document.createElement("div");w.className="mark-sep",f.append(w);const N={mail:_(Da.mail,T("E-Mail","Email"),()=>void D("mail")),whatsapp:_(Da.wa,"WhatsApp",()=>void D("whatsapp")),linkedin:_(Da.li,"LinkedIn",()=>void D("linkedin"))},F=_(Da.about,T("Über diese Person sprechen","Talk about this person"),()=>{S>=0&&n.about(S)});F.classList.add("mark-about"),f.insertBefore(F,w);const y=R=>R.node.connectionContact??{},L=()=>{const R=E?y(E):{},q={mail:R.email,whatsapp:R.phone,linkedin:R.linkedin},B=(E==null?void 0:E.node.title)??"";Object.keys(N).forEach(U=>{const H=N[U];H.hidden=!E,H.classList.toggle("none",!q[U]);const J=U==="mail"?T("E-Mail","Email"):U==="whatsapp"?"WhatsApp":"LinkedIn";H.querySelector("span").textContent=q[U]?T(`${J} an ${B}`,`${J} to ${B}`):T(`${J}: noch nicht hinterlegt – Klick trägt es ein`,`${J}: not stored yet – a click adds it`)}),w.hidden=!E,F.hidden=!E,E&&(F.querySelector("span").textContent=T(`Über ${B} sprechen`,`Talk about ${B}`),F.setAttribute("aria-label",T(`Über ${B} sprechen`,`Talk about ${B}`)))};async function Q(R,q){try{const B=await(await fetch("/api/state")).json(),U=B.nodes.find(Y=>Y.id===R);if(!U)return!1;const H={...U.connectionContact??{},...q};return Object.keys(H).forEach(Y=>{H[Y]||delete H[Y]}),U.connectionContact=H,(await fetch("/api/state",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(B)})).ok}catch{return!1}}async function D(R){var J;const q=E;if(!q)return;const B=y(q),U=q.node.title;let H=R==="mail"?B.email:R==="whatsapp"?B.phone:B.linkedin;if(!H){let Y=(J=prompt(R==="mail"?T(`E-Mail-Adresse von ${U}:`,`Email address of ${U}:`):R==="whatsapp"?T(`Mobilnummer von ${U} (mit Ländervorwahl, z. B. +49 …):`,`Mobile number of ${U} (with country code, e.g. +1 …):`):T(`LinkedIn-Profil von ${U} (Adresse):`,`LinkedIn profile of ${U} (address):`),""))==null?void 0:J.trim();if(!Y)return;if(R==="linkedin"&&!/^https?:\/\//.test(Y)&&(Y="https://"+Y),!(R==="mail"?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Y):R==="whatsapp"?Y.replace(/\D/g,"").length>=6:/^https:\/\/([a-z]+\.)?linkedin\.com\//.test(Y))){n.note(R==="mail"?T("Das ist keine E-Mail-Adresse.","That is not an email address."):R==="whatsapp"?T("Das ist keine Telefonnummer.","That is not a phone number."):T("Das ist keine LinkedIn-Adresse.","That is not a LinkedIn address."));return}const re=R==="mail"?{email:Y}:R==="whatsapp"?{phone:Y}:{linkedin:Y};if(!await Q(q.id,re)){n.note(T("Nicht gespeichert – der Stand hat sich gerade geändert. Bitte noch einmal.","Not saved – the state has just changed. Please try again."));return}q.node.connectionContact={...B,...re},L(),n.note(T(`Bei ${U} hinterlegt.`,`Stored for ${U}.`)),H=Y}R==="mail"?location.href="mailto:"+H:R==="whatsapp"?window.open("https://wa.me/"+H.replace(/[^\d+]/g,"").replace(/^\+/,"").replace(/^00/,""),"_blank","noopener"):window.open(H,"_blank","noopener")}p(),L();function V(R,q){var B;return R.id!==r&&(r=R.id,s=!0,o=!1,p()),(B=f.querySelector(".mark-wormhole"))==null||B.remove(),q&&f.append(q),S=R.i,x.hidden=!R.children.length,E=R.kind==="person"?R:null,L(),m}function ne(R){const q=R.selected>=0?R.u.bodies[R.selected]:null,B=R.on&&!!q&&(s||o);if(B!==l&&(l=B,i.style.display=B?"block":"none"),!B||!q)return;const U=Math.min(window.devicePixelRatio||1,2),H=Math.round(R.w*U),J=Math.round(R.h*U);(i.width!==H||i.height!==J)&&(i.width=H,i.height=J),a.setTransform(U,0,0,U,0,0),a.clearRect(0,0,R.w,R.h),a.globalCompositeOperation="lighter",a.lineCap="round",a.lineJoin="round";const Y=re=>R.screen[re*4+2]>0?[R.screen[re*4],R.screen[re*4+1],R.screen[re*4+3]]:null,X=R.now/1e3;if(s){const re=q.kind==="person";re&&!h&&(!c||R.now-d>12e4)&&g(R.u);const we=re?b(R.u,q):null,Me=re?(we==null?void 0:we.ids)??[]:q.path.map(ge=>R.u.byId.get(ge.id)).filter(ge=>ge!==void 0);!re&&Me[0]!==0&&Me.unshift(0);const se=Me.filter(ge=>!!Y(ge)),le=se.map(Y).filter(ge=>!!ge);if(we&&!we.known&&le.length>1){a.setLineDash([7,9]),a.beginPath(),a.moveTo(le[0][0],le[0][1]),a.lineTo(le[le.length-1][0],le[le.length-1][1]),a.lineWidth=5,a.strokeStyle=`rgba(${Si},.12)`,a.stroke(),a.lineWidth=1.8,a.strokeStyle=`rgba(${Si},.85)`,a.stroke(),a.setLineDash([]);const ge=(le[0][0]+le[le.length-1][0])/2,Ie=(le[0][1]+le[le.length-1][1])/2;a.globalCompositeOperation="source-over",a.font="11px system-ui, sans-serif",a.textAlign="center",a.lineWidth=3,a.strokeStyle="rgba(6,8,14,.75)",a.strokeText(T("Weg unbekannt","Way unknown"),ge,Ie-7),a.fillStyle=`rgba(${Si},.9)`,a.fillText(T("Weg unbekannt","Way unknown"),ge,Ie-7),a.globalCompositeOperation="lighter"}else if(le.length>1){const ge=()=>{a.beginPath();let Ie=le[0][0],Ce=le[0][1];if(R.blackHole&&se[0]===0){const ze=le[1][0]-Ie,tt=le[1][1]-Ce,rt=Math.hypot(ze,tt),ct=Math.min(rt,le[0][2]*1.07);rt>0&&(Ie+=ze/rt*ct,Ce+=tt/rt*ct)}a.moveTo(Ie,Ce);for(let ze=1;ze<le.length;ze++)a.lineTo(le[ze][0],le[ze][1])};a.setLineDash([]),ge(),a.lineWidth=9,a.strokeStyle=`rgba(${Si},.07)`,a.stroke(),a.lineWidth=3.5,a.strokeStyle=`rgba(${Si},.16)`,a.stroke(),a.lineWidth=1.3,a.strokeStyle=`rgba(${Si},.7)`,a.stroke(),a.setLineDash([2,16]),a.lineDashOffset=-X*26,a.lineWidth=2.6,a.strokeStyle="rgba(255,250,240,.85)",ge(),a.stroke(),a.setLineDash([]),le.forEach((Ie,Ce)=>{Ce===le.length-1||R.blackHole&&se[Ce]===0||(a.beginPath(),a.arc(Ie[0],Ie[1],3,0,Math.PI*2),a.fillStyle=`rgba(${Si},.85)`,a.fill())}),we&&(a.globalCompositeOperation="source-over",a.font="11px system-ui, sans-serif",a.textAlign="left",se.forEach((Ie,Ce)=>{if(Ce===0||Ce===se.length-1)return;const ze=le[Ce],tt=R.u.bodies[Ie].node.title;a.lineWidth=3,a.strokeStyle="rgba(6,8,14,.75)",a.strokeText(tt,ze[0]+8,ze[1]-6),a.fillStyle=`rgba(${Si},.92)`,a.fillText(tt,ze[0]+8,ze[1]-6)}),a.globalCompositeOperation="lighter")}const Ve=Y(q.i);if(Ve&&R.blackHole&&q.id==="owner"){const ge=Math.max(12,Ve[2]*1.5)+5;a.globalCompositeOperation="source-over",a.beginPath(),a.arc(Ve[0],Ve[1],ge,0,Math.PI*2),a.lineWidth=1,a.strokeStyle="rgba(195,215,240,.42)",a.stroke(),a.globalCompositeOperation="lighter"}else if(Ve){const ge=Math.max(12,Ve[2]*1.5)+5+Math.sin(X*2.2);a.beginPath(),a.arc(Ve[0],Ve[1],ge,0,Math.PI*2),a.lineWidth=1.4,a.strokeStyle=`rgba(${Si},.8)`,a.stroke(),a.lineWidth=6,a.strokeStyle=`rgba(${Si},.1)`,a.stroke()}}if(o){const re=Y(q.i);if(re){q.children.forEach(we=>{const Me=Y(we);if(!Me)return;a.beginPath();let se=re[0],le=re[1];if(R.blackHole&&q.id==="owner"){const Ve=Me[0]-se,ge=Me[1]-le,Ie=Math.hypot(Ve,ge);if(Ie<=re[2]*1.07)return;se+=Ve/Ie*re[2]*1.07,le+=ge/Ie*re[2]*1.07}a.moveTo(se,le),a.lineTo(Me[0],Me[1]),a.lineWidth=1,a.strokeStyle="rgba(214,230,255,.38)",a.stroke(),a.beginPath(),a.arc(Me[0],Me[1],2.6,0,Math.PI*2),a.fillStyle="rgba(226,238,255,.9)",a.fill()}),a.globalCompositeOperation="source-over",a.lineWidth=.85,a.strokeStyle="rgba(195,215,245,.75)";for(const we of R.leaders??[])a.beginPath(),a.moveTo(we.x,we.y),a.lineTo(we.endX,we.endY),a.stroke()}}}return{buttons:V,frame:ne,get state(){return{way:s,open:o,forId:r}}}}const z0=n=>n.replace(/^[?#]/,"").split("&").includes("fps=1");if(z0(location.search)||z0(location.hash)){const n=document.createElement("div");n.style.cssText="position:fixed;top:8px;right:8px;z-index:9999;padding:4px 8px;border-radius:6px;background:rgba(0,0,0,.55);color:#cfe;font:12px/1.3 ui-monospace,Menlo,monospace;pointer-events:none;white-space:pre",n.textContent=T("… Bilder/s","… fps"),document.body.appendChild(n);const e=[];let t=performance.now(),i=t;const a=s=>{e.push(s-t),t=s;let o=e.reduce((r,l)=>r+l,0);for(;o>1e3&&e.length>1;)o-=e.shift();if(s-i>250){i=s;const r=e.length*1e3/o,l=Math.max(...e);n.textContent=T(`${r.toFixed(0)} Bilder/s
längste Pause ${l.toFixed(0)} ms`,`${r.toFixed(0)} fps
longest gap ${l.toFixed(0)} ms`),n.style.color=r>=55?"#cfe":r>=30?"#fd8":"#f99"}requestAnimationFrame(a)};requestAnimationFrame(a)}const Sn=n=>document.getElementById(n),bi=Sn("sky"),mu=Sn("labels"),Dc=Sn("card"),Il=Sn("say"),Fi=Sn("q"),Pa=Sn("mic"),gu=Sn("worlds");function U2(){document.title=T("Mind · Universum","Mind · Universe");const n=Sn("to-map");n.textContent=T("← Karte","← Map"),n.title=T("Zurück zur 2D-Karte – der gewählte Körper bleibt ausgewählt","Back to the 2D map – the chosen body stays selected"),gu.title=T("Welt wechseln","Change world"),Sn("offline").textContent=T("keine Verbindung","no connection"),Sn("talk").setAttribute("aria-label",T("Gespräch","Conversation")),Fi.placeholder=T("Bring mich zu … · Zeig mir meine … · Enterprise · Bring mich zurück · Welt Unterwasser","Take me to … · Show me my … · Enterprise · Take me back · World Underwater"),Fi.setAttribute("aria-label",T("Befehl","Command")),Pa.title=T("Befehl sprechen","Speak a command"),Pa.setAttribute("aria-label",Pa.title);const e=document.querySelector("#cmd .hint");e&&(e.textContent=T("Ziehen dreht · Rad zoomt · W A S D bewegt · Klick fliegt an · / schreibt · ⌫ zurück","Drag rotates · wheel zooms · W A S D moves · click flies there · / types · ⌫ back"))}U2();const ni=n=>[parseInt(n.slice(1,3),16)/255,parseInt(n.slice(3,5),16)/255,parseInt(n.slice(5,7),16)/255],Ul=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],pn=n=>new Z(n[0],n[1],n[2]),F2=4,cd=50,ki=Yc??new ax({canvas:bi,antialias:!0,alpha:!1,powerPreference:"high-performance"});ki.setPixelRatio(Math.min(window.devicePixelRatio||1,2));const Mn=new Qp,nt=new mi(cd,1,.05,1e6),Xa=new URLSearchParams(location.search),Vr=Xa.get("centre")!=="sun",Li=!["aus","off","0"].includes(Xa.get("stars")??""),Ja=Li&&Xa.get("grade")!=="classic",G0=Number(Xa.get("density")??"500000"),so=Li?Math.min(5e5,Math.max(0,Number.isFinite(G0)?Math.floor(G0):5e5)):0,Ic=Math.floor(so*.1),dr=so-Ic,Uc=new Xt,Fl=new Xt,fn={uTime:{value:0},uRes:{value:new xt(1,1)},uWarp:{value:0},uStarStyle:{value:Li?1:0},uArtGrade:{value:Ja?1:0},uStarNear:{value:0},uPrevVP:{value:Uc},uMotionScale:{value:1}};let Fc=!1;const Pi=()=>{const n=new cm;return n.setAttribute("position",new Qn(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n.instanceCount=0,n},Rn=(n,e,t,i)=>{const a=new za(new Float32Array(Math.max(1,t)*i),i);return a.setUsage(Sc),n.setAttribute(e,a),a},Hn=(n,e,t,i)=>new ba({vertexShader:n,fragmentShader:e,uniforms:{...fn,...t},depthTest:!1,depthWrite:!1,transparent:i!=="none",blending:i==="none"?Oa:mh,blendEquation:Ia,blendSrc:Ol,blendDst:i==="add"?Ol:Kc}),Hr=(n,e)=>{const t=new En(n,new Yh);return t.frustumCulled=!1,t.renderOrder=e,Mn.add(t),t},Au=new oi;Au.setAttribute("position",new Qn(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const V0=Hr(Au,0);let da=Pi(),Ji=Pi(),Gn=Pi();const Xs=Hr(da,1),Cr=Hr(Ji,2),kc=Hr(Gn,3),ai=new Xh(new Uint8Array([0,0,0,255]),1,1);ai.needsUpdate=!0;const et={uCentreHole:{value:new xt(1,0)},uArtMap:{value:ai},uArtCentre:{value:new xt(.5,.5)},uArtHalf:{value:1},uArtAngle:{value:0},uArtGas:{value:0},uNeb:{value:ai},uNebK:{value:0},uNebOff:{value:new xt},uNebSpan:{value:new xt(1,1)},uFar:{value:ai},uFarK:{value:0},uFarDir:{value:new Z(1,0,0)},uFarSize:{value:new xt(.1,.1)},uFar2:{value:ai},uFarK2:{value:0},uFarDir2:{value:new Z(1,0,0)},uFarSize2:{value:new xt(.1,.1)},uHoleTex:{value:ai},uHoleSize:{value:new xt(1,1)},uVol:{value:ai},uVolK:{value:0},uVolC:{value:new Z},uVolR:{value:new xt(1,2)},uVolS:{value:new xt},uVolP:{value:new Z(1,1,1)},uHole:{value:new Z},uHoleAxis:{value:new Z(0,-1,0)},uHoleR:{value:new xt},uCam:{value:new Z},uTan:{value:1},uRight:{value:new Z},uUp:{value:new Z},uFwd:{value:new Z},uBgA:{value:new Z},uBgB:{value:new Z},uBgC:{value:new Z}},Ua={uVoiceRim:{value:0},uNear:{value:0},uGlow:{value:F2},uMinPx:{value:1.3},uBlocker:{value:new Z},uActive:{value:new Z},uSelect:{value:new Z},uBgA:et.uBgA,uBgB:et.uBgB,uBgC:et.uBgC},Gs={uColor:{value:new Z},uDash:{value:0},uWidth:{value:1}};let Ee=fh({nodes:[],edges:[]}),Br=-1,Se=Xc(Ee),Et=new Float32Array(3),Fa=new Float32Array(3),hr=new Float32Array(1),Lc=[],Js=new Float32Array(3),Ln=new Float32Array(10),In=new Float32Array(4),Mt={};const H0=new URLSearchParams(location.search).get("welt")??localStorage.getItem("mind-universe-world")??"";let dt=Ui.find(n=>n.id===H0)??Ui.find(n=>n.aliases.some(e=>e.toLowerCase()===H0))??Ui[0],na=new Set,Pc=[],va=null;const vu=()=>{const n=document.activeElement;return n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement||n instanceof HTMLSelectElement};let ht=-1,Ni=-1,Wt=0,xa=!0,ur=0;const ia=()=>!!Se.yRange,ke={target:new Z,dist:400,yaw:.6,pitch:.55};let Kt=null,Ks=-1;const Ss=[],oo=new Set,Tr=new URLSearchParams(location.search).get("vergleich")==="1",xu=Tr?1e3:Date.now()/1e3%1e5,W0=performance.now();function Y0(n){const e=dt.palette,t=[1,1,1],i=(s,o)=>ni(s[o%s.length]);if(n.kind==="sun")return ni(e.sun);if(n.kind==="person"){const s=i(e.sectors,n.region),o=[1,1,.94,.86,.74,.62][n.tier]??.6;return[s[0]*o,s[1]*o,s[2]*o]}const a=n.zone==="work"?i(e.regions,n.region):n.zone==="life"?i(e.life,n.region):n.zone==="net"?ni(e.station):ni(e.dust);return n.kind==="planet"?Ul(a,t,.12):n.kind==="moon"?Ul(a,t,.3):n.kind==="dust"?Ul(a,ni(e.dust),.55):a}function Rr(n,e=!0){const t=new URLSearchParams(location.search),i=[...t.keys()].every(o=>["welt","renderer","vergleich","stars","density","cull","grade","gas","cloud","utm_source"].includes(o));if(n.id!=="weltall"&&(Yc||e&&i&&t.get("renderer")!=="webgl"&&!location.hash.includes("schau="))){location.href="/universe.html?welt="+n.id+location.hash;return}if(dt=n,et.uCentreHole.value.y=0,fn.uArtGrade.value=Ja&&n.id==="weltall"?1:0,fn.uStarStyle.value=Li&&n.id==="weltall"?1:0,Fc=!1,!n.embed)try{localStorage.setItem("mind-universe-world",n.id)}catch{}const a=n.palette;et.uBgA.value.copy(pn(ni(a.bg[0]))),et.uBgB.value.copy(pn(ni(a.bg[1]))),et.uBgC.value.copy(pn(ni(a.bg[2]))),Ua.uBlocker.value.copy(pn(ni(a.blocker))),Ua.uActive.value.copy(pn(ni(a.active))),Ua.uSelect.value.copy(pn(ni(a.select))),Gs.uColor.value.copy(pn(ni(n.orbit.color))),Gs.uDash.value=n.orbit.dash,Gs.uWidth.value=n.orbit.width;for(const o of[V0,Xs,Cr,kc])o.material.dispose();V0.material=Hn(tf,ef(n.background),et,"none"),Xs.material=Hn(af,nf(n.haze),{},"add"),Cr.material=Hn(uf,hf,Gs,"add"),kc.material=Hn(of,sf(n.body),Ua,"over"),Uu(),Se=(n.motion??Xc)(Ee),Xs.visible=Se.hazes??!n.motion,bu(),Su(),Cu(),Bu(),yu(),Ua.uNear.value=n.markers==="near"?1:0,Ee.bodies.length&&(Kt=null,ke.dist=Wt>=0&&Ee.bodies[Wt]&&ht>=0?Ea(Se.frame(Wt,!1)):Se.home,Se.homeView&&(ke.yaw=Se.homeView.yaw,ke.pitch=Se.homeView.pitch)),k2(n.embed);const s=document.documentElement.style;document.documentElement.dataset.world=n.id,s.setProperty("--accent",n.ui.accent),s.setProperty("--panel",n.ui.panel),s.setProperty("--text",n.ui.text),s.setProperty("--page",n.ui.page),s.setProperty("--label-font",n.labels.font),s.setProperty("--label-color",n.labels.color),s.setProperty("--label-shadow",n.labels.shadow),s.setProperty("--label-transform",n.labels.transform),s.setProperty("--label-spacing",n.labels.spacing),s.setProperty("--blocker",a.blocker),s.setProperty("--active",a.active),gu.replaceChildren(...Ui.map(o=>{const r=document.createElement("button");return r.type="button",r.textContent=o.name,r.className=o.id===n.id?"on":"",r.onclick=()=>{Rr(o),yn(T(`Welt: ${o.name}`,`World: ${o.name}`))},r})),e&&(ur=1),Jn()}let Bn=null;function k2(n){if(document.body.classList.toggle("embedded",!!n),!n){Bn==null||Bn.remove(),Bn=null;return}(Bn==null?void 0:Bn.getAttribute("src"))!==n&&(Bn==null||Bn.remove(),Bn=document.createElement("iframe"),Bn.id="embed",Bn.src=n,Bn.title=dt.name,document.body.append(Bn))}const L2=()=>Se.orbits??(dt.motion?[]:Ee.orbits);let wu=[];function bu(){const n=wu=L2().map((e,t)=>({orbit:e,originalIndex:t})).filter(({orbit:e})=>e.draw);Ji.dispose(),Ji=Pi(),Mt.oC=Rn(Ji,"iC",n.length,3),Mt.oAx=Rn(Ji,"iAx",n.length,3),Mt.oAz=Rn(Ji,"iAz",n.length,3),Mt.oRA=Rn(Ji,"iRA",n.length,2),n.forEach(({orbit:e},t)=>{Mt.oAx.array.set(e.ax,t*3),Mt.oAz.array.set(e.az,t*3)}),Ji.instanceCount=n.length,Cr.geometry=Ji,Cr.visible=n.length>0}const Dr=new Map,Ir=(n,e)=>{let t=Dr.get(n);return t?t.image&&(e==null||e(t)):(t=new rm().load(n,i=>{i.anisotropy=Math.min(8,ki.capabilities.getMaxAnisotropy()),i.needsUpdate=!0,e==null||e(i)}),t.wrapS=Ar,Dr.set(n,t)),t},P2=Ja&&Xa.get("gas")!=="0",Ur={value:0},Fn={uCentreHole:et.uCentreHole,uNucleus:{value:0},uSoftGas:{value:0},uCloudOrganic:{value:Xa.get("cloud")==="round"?0:1},uMap:{value:ai},uFade:{value:1},uCentre:{value:new xt(.5,.5)},uHalf:{value:1}};let Ci=null,ka=null,Wn=null,Vn=null;const Nc={value:0};let Na=[],Yn=null,fs=0,ps=0;const Qc={value:1},qs={value:1};let ii=null;const Mu={value:0},Oc={value:1};let Dn=null,Zn=-1,dd=0,ei=0;const Eu={value:0},zc={value:1},X0=new Z;function N2(n){const e=new Float32Array(n);for(let t=0;t<n;t++)e[t]=(t+.5)/Math.max(1,n);return new za(e,1)}function Ko(n,e){const t=Pi(),i=n.length/4;return t.setAttribute("iStar",new za(n,4)),t.setAttribute("iRank",e?new za(e,1):N2(i)),t.instanceCount=i,t}function Fr(n,e){const t=n.getAttribute("iRank").array;let i=0,a=t.length;for(;i<a;){const s=i+a>>>1;t[s]<e?i=s+1:a=s}return i}function Q2(n){const e=new Float32Array(n*4);let t=77321;const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<n;a++){const s=i()*Math.PI*2,o=i()*2-1,r=Math.sqrt(1-o*o),l=.16+.84*Math.cbrt(i()),c=.65+.35*i();e.set([Math.cos(s)*r*l,o*l*c,Math.sin(s)*r*l,i()],a*4)}return e}function O2(n){if(!Dn)return;const e=ht>0?ht:Wt>0?Wt:-1,t=e>0&&ke.dist<230;if(Zn!==e&&ei>.005)ei=Math.max(0,ei-n*3);else{if(Zn!==e&&(Zn=e),Zn>0&&Ee.bodies[Zn]){Ma(Zn,X0),Dn.position.copy(X0);const o=Math.max(35,Math.min(160,(Se.size[Zn]??1)*18));Dn.scale.setScalar(o),Dn.rotation.y=Ee.bodies[Zn].seed*Math.PI*2}const a=Zn>0?nt.position.distanceTo(Dn.position):1/0,s=t&&Zn===e?1-ua.smoothstep(a,28,155):0;ei+=(s-ei)*Math.min(1,n*4)}Eu.value=(Ja?.28:.36)*ei,zc.value=Math.max(.01,Math.min(1,ei*1.35));const i=Dn.geometry;i.instanceCount=Fr(i,zc.value),Dn.visible=ei>.005&&Zn>0,dd=Dn.visible?i.instanceCount:0}const J0=new io,K0=new Xt,q0=new Xt,qo=new Xt,_u=Xa.get("cull")!=="0";function z2(n,e){var r;if(!Yn)return;Yn.rotation.y=n;const t=ke.dist/Math.max(1,((r=Se.disc)==null?void 0:r.half)??1),i=1-ua.smoothstep(t,.1,1);qs.value=.018+.982*i,Qc.value=Ja?.1+.3*i:.18+.62*i;const a=e>.001?80:4;qo.copy(nt.projectionMatrix),qo.elements[0]/=1+2*a/Math.max(1,fn.uRes.value.x),qo.elements[5]/=1+2*a/Math.max(1,fn.uRes.value.y),q0.makeRotationY(n),K0.multiplyMatrices(qo,nt.matrixWorldInverse).multiply(q0),J0.setFromProjectionMatrix(K0),fs=0,ps=0;let s=0;for(const{mesh:l,bounds:c}of Na){l.rotation.y=n,l.visible=J0.intersectsBox(c);const d=l.geometry,h=d.getAttribute("iStar").count;d.instanceCount=Fr(d,qs.value),l.visible&&(s+=h,fs+=d.instanceCount,ps++)}Yn.visible=!_u||t>.65||s>dr*.78;const o=Yn.geometry;if(o.instanceCount=Fr(o,qs.value),Yn.visible){for(const{mesh:l}of Na)l.visible=!1;fs=o.instanceCount,ps=1}}function G2(n){const e=new Float32Array(n*4);let t=918273;const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<n;a++){const s=i()*Math.PI*2,o=i()*2-1,r=Math.sqrt(1-o*o),l=7+100*Math.pow(i(),2.3);e.set([Math.cos(s)*r*l,o*l*.78,Math.sin(s)*r*l,i()],a*4)}return e}function Su(){Vn&&(Mn.remove(Vn),Vn.geometry.dispose(),Vn.material.dispose(),Vn=null);for(const l of[Ci,ka,Wn,Yn,Dn,ii,...Na.map(c=>c.mesh)])l&&(Mn.remove(l),l.geometry.dispose(),l.material.dispose());Ci=ka=Wn=Yn=Dn=ii=null,ei=0,Zn=-1,dd=0,Na=[],fs=0,ps=0;const n=Se.disc;if(!n)return;Fn.uMap.value=Ir(n.image),Fn.uCentre.value.set(n.centre[0],n.centre[1]),Fn.uHalf.value=n.half,et.uArtMap.value=Fn.uMap.value,et.uArtCentre.value.copy(Fn.uCentre.value),et.uArtHalf.value=n.half;const e=-n.centre[0]*2*n.half,t=(1-n.centre[0])*2*n.half,i=-n.centre[1]*2*n.half,a=(1-n.centre[1])*2*n.half,s=new oi;s.setAttribute("position",new Qn(new Float32Array([e,0,i,t,0,i,t,0,a,e,0,a]),3)),s.setAttribute("uv",new Qn(new Float32Array([0,1,1,1,1,0,0,0]),2)),s.setIndex([0,1,2,0,2,3]),Ci=new En(s,Hn(lf,rf,Fn,"add")),Ci.material.side=Bi;const o=Pi(),r=new za(n.stars,4);o.setAttribute("iStar",r),o.instanceCount=n.stars.length/4,ka=new En(o,Hn(wd,xd,Fn,"add")),Ci.renderOrder=.4,ka.renderOrder=.6;for(const l of[Ci,ka])l.frustumCulled=!1,Mn.add(l);if(Li&&dt.id==="weltall"){const l=B2(n.stars),c=Pi();c.setAttribute("iStar",new za(l,4)),c.instanceCount=l.length/4,Vn=new En(c,Hn(T2,R2,{...Fn,uGlow:Nc},"add")),Vn.frustumCulled=!1,Vn.renderOrder=.45,Vn.visible=!1,Mn.add(Vn)}if(P2&&dt.id==="weltall"){const l=Math.min(1600,Math.floor(n.stars.length/4/12)),c=new Float32Array(l*4);for(let h=0;h<l;h++){const u=Math.floor(h*n.stars.length/4/l)*4;c.set(n.stars.subarray(u,u+4),h*4)}const d=Pi();d.setAttribute("iStar",new za(c,4)),d.instanceCount=l,Wn=new En(d,Hn(wd,xd,{...Fn,uSoftGas:Ur},"add")),Wn.frustumCulled=!1,Wn.renderOrder=.48,Wn.visible=!1,Mn.add(Wn)}if(Vr&&dt.id==="weltall"&&Li&&(ii=new En(Ko(G2(Math.min(22e3,Math.max(4500,Math.floor(so*.045))))),Hn(po,fo,{...Fn,uDenseLight:Mu,uDenseCutoff:Oc,uDenseLocal:{value:1},uNucleus:{value:1}},"add")),ii.frustumCulled=!1,ii.visible=!1,ii.renderOrder=.58,Mn.add(ii)),so>0&&dt.id==="weltall"){const l=Ko(ph(n.half,dr));Yn=new En(l,Hn(po,fo,{...Fn,uDenseLight:Qc,uDenseCutoff:qs,uDenseLocal:{value:0}},"add")),Yn.frustumCulled=!1,Yn.renderOrder=.55,Mn.add(Yn);const c=_u?Bf(n.half,dr):[];for(const d of c){const h=Ko(d.data,d.ranks),u=new En(h,Hn(po,fo,{...Fn,uDenseLight:Qc,uDenseCutoff:qs,uDenseLocal:{value:0}},"add"));u.frustumCulled=!1,u.renderOrder=.55,Mn.add(u),Na.push({mesh:u,bounds:new Es(new Z(...d.min),new Z(...d.max))})}fs=dr,ps=Na.length,Ic>0&&(Dn=new En(Ko(Q2(Ic)),Hn(po,fo,{...Fn,uDenseLight:Eu,uDenseCutoff:zc,uDenseLocal:{value:1}},"add")),Dn.frustumCulled=!1,Dn.visible=!1,Dn.renderOrder=.57,Mn.add(Dn))}}let cn=null;function yu(){cn&&(Mn.remove(cn.object),cn.dispose(),cn=null),!(!dt.scene||!Ee.bodies.length)&&(cn=dt.scene({u:Ee,size:Se.size,uniforms:{uTime:fn.uTime,uCam:et.uCam,uBgA:et.uBgA,uBgB:et.uBgB,uBgC:et.uBgC},state:n=>na.has(Ee.bodies[n].id)?2:Ee.bodies[n].node.blocker?1:0}),Mn.add(cn.object))}let $n=null;function Cu(){$n&&(Mn.remove($n),$n.geometry.dispose(),$n.material.dispose(),$n=null);const n=Se.links;if(!(n!=null&&n.length))return;const e=new oi;e.setAttribute("position",new Qn(new Float32Array(n.length*6),3).setUsage(Sc)),e.setAttribute("aAlpha",new Qn(new Float32Array(n.length*2),1).setUsage(Sc)),$n=new qp(e,Hn(df,cf,Gs,"add")),$n.frustumCulled=!1,$n.renderOrder=2.5,Mn.add($n)}function V2(){const n=Se.links;if(!$n||!n)return;const e=$n.geometry.getAttribute("position"),t=$n.geometry.getAttribute("aAlpha"),i=et.uNebK.value;n.forEach((a,s)=>{e.array.set([Et[a.a*3],Et[a.a*3+1],Et[a.a*3+2],Et[a.b*3],Et[a.b*3+1],Et[a.b*3+2]],s*6);const o=ht===a.a||ht===a.b?1.8:1,r=(a.region?.5*i:.22*(1-i))*o;t.array[s*2]=r,t.array[s*2+1]=r}),e.needsUpdate=t.needsUpdate=!0}let Gc=new Set,qi=0,un=null;const Z0=new Set;function Bu(){var n;Gc=new Set;for(const e of dt.backdrops??[])for(const t of Ee.bodies)t.kind!=="person"&&t.path.some(i=>i.id===e.node)&&!(t.id===e.node&&((n=Se.place)!=null&&n.call(Se,e.node)))&&Gc.add(t.i)}function Tu(n){if(Z0.has(n))return;Z0.add(n);const e=n.images.filter(i=>i.width<=ki.capabilities.maxTextureSize).sort((i,a)=>i.width-a.width),t=i=>{(un===n||!un)&&(et.uNeb.value=i,un=n)};e.length&&Ir(e[0].url,i=>{t(i),e.length>1&&Ir(e[e.length-1].url,t),n.volume&&n.volume(i.image).then(a=>{const s=new gn(a.image);s.generateMipmaps=!1,s.minFilter=s.magFilter=Un,s.needsUpdate=!0,Ru.set(n,{tex:s,g:a})}).catch(a=>console.warn("Gaswolke:",a))})}const Ru=new Map;function H2(n){var v,b,m,f,_,S,E,C;if(kn&&!Kt){const x=kn;kn=null,X2(x)}else kn&&Kt&&kn.anchor>=0&&Kt.toTarget.copy(Zs(kn.far,kn.anchor).pos);const e=Kt?Kt.toFollow:Wt,t=Ee.bodies[e],i=W2();fr=i,i&&Wt<0&&!Kt&&(xa=!1);const a=(i==null?void 0:i.bd)??(t?[...t.path].reverse().map(x=>{var p;return(p=dt.backdrops)==null?void 0:p.find(w=>{var N;return w.node===x.id&&!(x.id===t.id&&((N=Se.place)!=null&&N.call(Se,w.node)))})}).find(x=>!!x)??null:null);let s=0;if(a){Tu(a);const x=Ee.byId.get(a.node)??e,p=Se.frame(x,!0),w=(v=Se.place)==null?void 0:v.call(Se,a.node);if(un!==a&&qi<.02){un=a;const N=a.images.map(F=>Dr.get(F.url)).filter(F=>F==null?void 0:F.image).pop();N&&(et.uNeb.value=N)}un===a&&et.uNeb.value!==ai&&(s=w?1-Math.min(1,Math.max(0,(nt.position.distanceTo(pn(w.centre))-w.r*2.5)/(w.r*2.5))):1-Math.min(1,Math.max(0,(ke.dist-p*1.3)/(p*3)))),w||(b=Se.view)!=null&&b.call(Se,x)?et.uNebOff.value.set(0,0):et.uNebOff.value.set((nt.position.x-Et[x*3]+nt.position.z-Et[x*3+2])/p*.0035,(nt.position.y-Et[x*3+1])/p*.0035)}qi+=(s-qi)*Math.min(1,n*1.6),et.uNebSpan.value.set(((m=un==null?void 0:un.span)==null?void 0:m[0])??1,((f=un==null?void 0:un.span)==null?void 0:f[1])??1),et.uNebK.value=qi*qi*(3-2*qi);const o=un?Ru.get(un):void 0,r=un?Ee.byId.get(un.node):void 0,l=r!==void 0?(_=Se.view)==null?void 0:_.call(Se,r):null;if(o&&r!==void 0&&l){const x=Math.cos(l.pitch);et.uVol.value=o.tex,et.uVolK.value=et.uNebK.value,et.uVolC.value.set(Et[r*3]+l.dist*x*Math.sin(l.yaw),Et[r*3+1]+l.dist*Math.sin(l.pitch),Et[r*3+2]+l.dist*x*Math.cos(l.yaw)),et.uVolR.value.set(o.g.shell[0]*l.dist,o.g.shell[1]*l.dist),et.uVolS.value.set(o.g.dust,o.g.glow),et.uVolP.value.set(o.g.tiles[0],o.g.tiles[1],o.g.res)}else et.uVolK.value=0;Se.disc&&(Fn.uFade.value=(1-.9*et.uNebK.value)*(.3+.7*Math.min(1,Math.max(0,(ke.dist/Se.disc.half-.04)/.55))));let c=1/0,d=null;if(lt=null,kn)lt=kn.anchor>=0?Zs(kn.far,kn.anchor):kn;else if(i)lt=i.back;else if(ht>=0){const x=(S=dt.far)==null?void 0:S.find(p=>{var w;return p.anchor===((w=Ee.bodies[ht])==null?void 0:w.id)});x&&(d=x,lt=Zs(x,ht),c=nt.position.distanceTo(lt.pos))}const h=[];if([[et.uFar,et.uFarK,et.uFarDir,et.uFarSize],[et.uFar2,et.uFarK2,et.uFarDir2,et.uFarSize2]].forEach(([x,p,w,N],F)=>{var V,ne;const y=(V=dt.far)==null?void 0:V[F];if(!y){p.value=0;return}x.value=j0(y.image);const L=y.anchor?(ne=Se.place)==null?void 0:ne.call(Se,y.anchor):null,Q=L?nt.position.distanceTo(pn(L.centre)):0,D=L?Math.min(3,L.width/Math.max(Q,.001)):Math.tan(y.size*Math.PI/360)*2;L?w.value.copy(pn(L.centre)).sub(nt.position).normalize():w.value.set(...y.dir).normalize(),N.value.set(D,D/y.aspect),p.value=x.value===ai||(i==null?void 0:i.far)===y?0:1,p.value>0&&et.uFwd.value.dot(w.value)>Math.cos(nt.fov*.9*Math.PI/180)&&h.push(y)}),lt){const x=lt.home?((E=Se.disc)==null?void 0:E.image)??lt.far.image:lt.far.image;et.uHoleTex.value=j0(x),et.uHoleSize.value.set(1,lt.home?1:1/lt.far.aspect)}if(lt&&et.uHoleTex.value!==ai){et.uHole.value.copy(lt.pos),et.uHoleR.value.set(lt.r,1);const x=lt.far.anchor?(C=Se.place)==null?void 0:C.call(Se,lt.far.anchor):null,p=lt.far.anchor?Ee.byId.get(lt.far.anchor):void 0,w=lt.home?p!==void 0?Ma(p):new Z:x?pn(x.centre):null;w&&w.distanceToSquared(lt.pos)>1e-6&&et.uHoleAxis.value.copy(w).sub(lt.pos).normalize(),d&&c<lt.r*40&&!h.includes(d)&&h.push(d)}else et.uHoleR.value.y=0;const g=[dt.credit,a&&qi>.3?a.credit:"",...h.map(x=>x.credit)].filter(Boolean).join(" · ");$0.textContent!==g&&($0.textContent=g)}const $0=Sn("credit"),j0=n=>{const e=Ir(n);return e.image?e:ai};let lt=null,kn=null,Vc=!1,fr=null;const Zs=(n,e)=>{var t;return{pos:Ma(e),r:(((t=Ee.bodies[e])==null?void 0:t.radius)??1)*3+1.2,far:n,home:!1,anchor:e}};function W2(){var n,e;for(const t of dt.far??[]){const i=t.anchor?(n=Se.place)==null?void 0:n.call(Se,t.anchor):null,a=i&&((e=dt.backdrops)==null?void 0:e.find(r=>r.node===t.anchor));if(!i||!a||nt.position.distanceTo(pn(i.centre))>i.r*5)continue;const s=pn(i.look),o=new Z().crossVectors(new Z(0,1,0),s).normalize();return{bd:a,far:t,back:{pos:pn(i.centre).addScaledVector(s,i.r*.62).addScaledVector(o,i.r*.1).add(new Z(0,-i.r*.1,0)),r:i.r*.06,far:t,home:!0,anchor:-1}}}return null}const Y2=n=>({follow:-1,target:n.pos.clone(),dist:n.r*.7,yaw:ke.yaw,pitch:ke.pitch});function Du(n){var e;if(Ss.push(Wr()),ht=-1,Ni=-1,Jn(),!n.home){const t=(e=dt.backdrops)==null?void 0:e.find(i=>i.node===n.far.anchor);t&&Tu(t)}Di({...Y2(n),warp:1}),kn=n,yn(n.home?T("Durchs Wurmloch zurück in die Milchstraße.","Through the wormhole back to the Milky Way."):T(`Durchs Wurmloch zu ${n.far.name}s Mind.`,`Through the wormhole to ${n.far.name}'s Mind.`))}function X2(n){var c,d;const e=n.far.anchor?Ee.byId.get(n.far.anchor):void 0;if(e===void 0)return;if(n.home){const h=Zs(n.far,e);Wt=-1,ke.target.copy(h.pos),ke.dist=h.r*.7,qi=0,et.uNebK.value=0,Xn(e,!1,!1);return}const t=(c=Se.place)==null?void 0:c.call(Se,n.far.anchor),i=(d=dt.backdrops)==null?void 0:d.find(h=>h.node===n.far.anchor);if(!t||!i)return;const a=pn(t.look),s=Math.atan2(-a.x,-a.z),o=Math.asin(-a.y);Wt=-1,xa=!1,ke.target.copy(pn(t.centre)).addScaledVector(a,t.r),ke.dist=t.r*2.4,ke.yaw=s,ke.pitch=o;const r=i.images.map(h=>Dr.get(h.url)).filter(h=>h==null?void 0:h.image).pop();r&&(un=i,et.uNeb.value=r,qi=1),Di({follow:-1,target:ke.target.clone(),dist:t.r,yaw:s,pitch:o,warp:.35});const l=Ee.bodies.filter(h=>h.id!==n.far.anchor&&h.path.some(u=>u.id===n.far.anchor)).length;yn(l?T(`${n.far.name}s Mind: ${l} geteilte Knoten.`,`${n.far.name}'s Mind: ${l} shared nodes.`):T(`${n.far.name}s Galaxie – noch hat ${n.far.name} nichts mit dir geteilt.`,`${n.far.name}'s galaxy – ${n.far.name} has not shared anything with you yet.`))}function J2(n){if(n.home||ht===n.anchor&&Wt===n.anchor&&!Kt){Du(n);return}Xn(n.anchor),yn(T(`Kurs auf ${Ee.bodies[n.anchor].node.title} – noch ein Klick, und es geht durchs Wurmloch.`,`Heading for ${Ee.bodies[n.anchor].node.title} – one more click and you go through the wormhole.`))}function Iu(n,e){if(!lt||et.uHoleR.value.y<=0)return!1;const t=lt.pos.clone(),i=lt.pos.clone().addScaledVector(new Z(0,1,0).applyQuaternion(nt.quaternion),lt.r);if(t.clone().sub(nt.position).dot(La)<=nt.near)return!1;t.project(nt),i.project(nt);const a=c=>[(c.x*.5+.5)*Qa,(.5-c.y*.5)*Zi],[s,o]=a(t),[r,l]=a(i);return Math.hypot(n-s,e-o)<Math.max(14,Math.hypot(r-s,l-o)*1.1)}function Uu(){var n;Js=new Float32Array(Math.max(1,Ee.bodies.length)*3);for(const e of Ee.bodies)Js.set(Y0(e),e.i*3);Ln=new Float32Array(Math.max(1,Ee.bodies.length)*10);for(const e of Ee.bodies){const t=(n=dt.look)==null?void 0:n.call(dt,e);t?Ln.set([t.type,...t.knobs,...t.colors[0],...t.colors[1]],e.i*10):Ln[e.i*10]=-1}Mt.hColor&&(Ee.hazes.forEach((e,t)=>Mt.hColor.array.set(Y0(Ee.bodies[e.body]),t*3)),Mt.hColor.needsUpdate=!0)}function K2(n){var r,l,c,d;const e={sel:(r=Ee.bodies[ht])==null?void 0:r.id,fol:(l=Ee.bodies[Wt])==null?void 0:l.id},t=Br<0,i=new Map(Ee.bodies.map(h=>[h.id,h.i])),a=Et,s=Fa;Ee=fh(dt.far?Ax(n):n),Br=n.revision,va=n,Wa.refreshed(),Se=(dt.motion??Xc)(Ee),(c=Se.adopt)==null||c.call(Se,h=>{const u=i.get(h);return u===void 0?null:[a[u*3],a[u*3+1],a[u*3+2],s[u*3],s[u*3+1],s[u*3+2]]});const o=Ee.bodies.length;Et=new Float32Array(Math.max(1,o)*3),Fa=new Float32Array(Math.max(1,o)*3),hr=new Float32Array(Math.max(1,o)),In=new Float32Array(Math.max(1,o)*4),Lc=Ee.bodies.map(h=>h.i);for(const h of[da,Gn])h.dispose();if(Gn=Pi(),da=Pi(),Mt={pos:Rn(Gn,"iPos",o,3),vel:Rn(Gn,"iVel",o,3),a:Rn(Gn,"iA",o,4),color:Rn(Gn,"iColor",o,3),state:Rn(Gn,"iState",o,4),look:Rn(Gn,"iLook",o,4),pal1:Rn(Gn,"iPal1",o,3),pal2:Rn(Gn,"iPal2",o,3),hPos:Rn(da,"iPos",Ee.hazes.length,3),hRS:Rn(da,"iRS",Ee.hazes.length,2),hColor:Rn(da,"iColor",Ee.hazes.length,3)},Gn.instanceCount=o,da.instanceCount=Ee.hazes.length,kc.geometry=Gn,Xs.geometry=da,bu(),Su(),Cu(),Bu(),yu(),Ee.hazes.forEach((h,u)=>{Mt.hRS.array[u*2]=h.radius,Mt.hRS.array[u*2+1]=Ee.bodies[h.body].seed}),Uu(),ht=e.sel?Ee.byId.get(e.sel)??-1:-1,Wt=e.fol?Ee.byId.get(e.fol)??0:0,t){ke.dist=Se.home,Se.homeView&&(ke.yaw=Se.homeView.yaw),ke.pitch=Se.homeView?Se.homeView.pitch:ia()?.42:Se.disc?.8:ke.pitch;const h=Ou(),u=(d=dt.shows)==null?void 0:d.call(dt);h?Xn(Ee.byId.get(h)??ro(Ee,h),!1,!1):u&&(Ks=u.target(Ee),Xn(Ks,!1,!1)),u&&yn(u.title)}if(t&&(cn!=null&&cn.view)){const h=cn.view;Kt=null,Wt=-1,xa=!1,ht=-1,ke.target.set(h[0],h[1],h[2]),ke.dist=h[3],ke.yaw=Math.PI+.25,ke.pitch=.3}Jn()}async function hd(){try{let e=Wu();if(!e){const i=await fetch("/api/state");if(!i.ok)throw new Error(String(i.status));e=await i.json()}Yu(e);const t=ju(e);(t.revision!==Br||!Ee.bodies.length)&&K2(t),document.body.classList.remove("offline")}catch{document.body.classList.add("offline"),Br<0&&yn(T("Keine Verbindung zum Mind-Server.","No connection to the Mind server."))}}async function ud(){try{const n=await(await fetch("/api/bot/runs")).json(),e=n.filter(s=>s.status==="läuft"),t=JSON.stringify(e)!==JSON.stringify(Pc);Pc=e;const i=new Set(n.filter(s=>s.status==="läuft").map(s=>s.nodeId)),a=i.size!==na.size||[...i].some(s=>!na.has(s));na=i,(a||t)&&Jn()}catch{}}const Ma=(n,e=new Z)=>e.set(Et[n*3],Et[n*3+1],Et[n*3+2]),Wr=()=>{var n,e;return{follow:((n=Ee.bodies[Wt])==null?void 0:n.id)??null,selected:((e=Ee.bodies[ht])==null?void 0:e.id)??null,target:[ke.target.x,ke.target.y,ke.target.z],dist:ke.dist,yaw:ke.yaw,pitch:ke.pitch}},Ea=n=>n/Math.sin(cd*Math.PI/360)*1.08,q2=(n,e)=>Ea(Se.frame(n.i,e));function Di(n){kn=null;const e=n.follow>=0?Ma(n.follow):n.target.clone(),t=e.distanceTo(ke.target),i=Math.max(ke.dist,n.dist),a=Math.max(ke.dist/n.dist,n.dist/ke.dist),s=n.warp??(t>40&&t>i*1.2?1:a>6?.6:t>i*.5||a>2.5?.25:0);Kt={t0:performance.now(),dur:s>=1?2600:s>.4?2e3:1300,fTarget:ke.target.clone(),fDist:ke.dist,fYaw:ke.yaw,fPitch:ke.pitch,toFollow:n.follow,toTarget:e,toDist:n.dist,toYaw:n.yaw??ke.yaw+(s>=1?.5:.15),toPitch:n.pitch??ke.pitch,warp:s}}function Xn(n,e=!1,t=!0){var o,r;if(n<0||!Ee.bodies[n])return!1;t&&Ss.push(Wr()),ht=n,Ni=-1;const i=Ee.bodies[n],a=(o=Se.view)==null?void 0:o.call(Se,n);a?Di({follow:n,dist:a.dist,yaw:a.yaw,pitch:a.pitch}):dt.id==="weltall"&&Vr&&i.id==="owner"&&!e?Di({follow:n,dist:Ea(Se.size[n]*5.05),pitch:.23}):(r=dt.far)!=null&&r.some(l=>l.anchor===i.id)?Di({follow:n,dist:Ea(i.radius*9),pitch:.32}):Di({follow:n,dist:q2(i,e),pitch:ia()?.2:i.children.length||e?.5:.22});const s=/schau=/.test(location.hash)?location.hash.slice(1).split("&").filter(l=>l&&!l.startsWith("zu=")).join("&"):"";try{window.history.replaceState(null,"","#"+(s?s+"&":"")+"zu="+encodeURIComponent(i.id))}catch{}return Jn(),!0}function eh(n){var t;if(n.body>=0){Xn(n.body,!0);return}Ss.push(Wr()),ht=-1,Jn();const e=(t=Se.region)==null?void 0:t.call(Se,n.key);Di(e?{follow:e.follow,dist:Ea(e.radius),pitch:ia()?.2:.95}:{follow:0,dist:Ea(dt.motion?Se.radius:n.radius),pitch:ia()?.25:.95})}function Fu(){Ss.push(Wr()),ht=-1,Jn();const n=Wt>=0?Wt:0;Di({follow:n,dist:Ea(ia()?Se.radius:Ma(n).length()+Se.radius),pitch:ia()?.42:.9,warp:.6})}function ku(){const n=Ss.pop();if(!n)return!1;const e=n.follow?Ee.byId.get(n.follow)??-1:-1;return ht=n.selected?Ee.byId.get(n.selected)??-1:-1,Di({follow:e,target:pn(n.target),dist:n.dist,yaw:n.yaw,pitch:n.pitch}),Jn(),!0}function Z2(n,e){var a;let t=0;if(Kt){const s=Kt,o=Math.min(1,(n-s.t0)/s.dur),r=o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2,l=s.toFollow>=0?Ma(s.toFollow):s.toTarget;ke.target.lerpVectors(s.fTarget,l,r),ke.dist=Math.exp(Math.log(s.fDist)+(Math.log(s.toDist)-Math.log(s.fDist))*r);let c=(s.toYaw-s.fYaw)%(Math.PI*2);c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2),ke.yaw=s.fYaw+c*r,ke.pitch=s.fPitch+(s.toPitch-s.fPitch)*r,t=s.warp*Math.pow(Math.sin(Math.PI*o),.9),o>=1&&(Wt=s.toFollow,Kt=null,xa=!((a=Se.view)!=null&&a.call(Se,Wt)),Jn())}else{if(Wt>=0&&Ee.bodies[Wt]&&Ma(Wt,ke.target),oo.size&&!vu()){const s=new Z(-Math.sin(ke.yaw),0,-Math.cos(ke.yaw)),o=new Z(Math.cos(ke.yaw),0,-Math.sin(ke.yaw)),r=new Z,l=(...c)=>c.some(d=>oo.has(d));l("w","arrowup")&&r.add(s),l("s","arrowdown")&&r.sub(s),l("d","arrowright")&&r.add(o),l("a","arrowleft")&&r.sub(o),l("e"," ")&&(r.y+=1),l("q","c")&&(r.y-=1),r.lengthSq()&&(Wt=-1,xa=!1,ke.target.addScaledVector(r.normalize(),ke.dist*.9*e))}xa&&!Tr&&(ke.yaw+=e*.035)}ke.pitch=Math.max(-1.5,Math.min(1.5,ke.pitch));const i=Math.cos(ke.pitch);return nt.position.set(ke.target.x+ke.dist*i*Math.sin(ke.yaw),ke.target.y+ke.dist*Math.sin(ke.pitch),ke.target.z+ke.dist*i*Math.cos(ke.yaw)),nt.fov=cd+26*t,Se.yRange&&(nt.position.y=Math.max(Se.yRange[0],Math.min(Se.yRange[1],nt.position.y))),Se.floorAt&&(nt.position.y=Math.max(nt.position.y,Se.floorAt(nt.position.x,nt.position.z)+4)),nt.near=Math.max(.02,ke.dist*.01),nt.far=ke.dist+Se.radius*4+1e3,nt.lookAt(ke.target),nt.updateProjectionMatrix(),nt.updateMatrixWorld(),t}const Zo=new Map;gf();const kl={focus:0,hover:1,star:2,child:3,region:4};let Ns=null,kr=[],Hc=[];const Ll=new Map;let th="";function $2(n,e,t){var g,v,b;Ns=null,kr=[],Hc=[];const i=ht>=0&&!Kt&&Lr.state.open&&Lr.state.forId===((g=Ee.bodies[ht])==null?void 0:g.id),a=new Set(i?Ee.bodies[ht].children:[]),s=i?Ee.bodies[ht].id:"";s!==th&&(th=s,Ll.clear());const o=[];if(i){for(const m of[Dc,Sn("dock"),Sn("top"),document.querySelector(".vox-ui .vox-side.r"),document.querySelector(".vox-ui .vox-side.l")]){if(!m||m.hidden)continue;const f=m.getBoundingClientRect();f.width&&f.height&&o.push({left:f.left-8,top:f.top-8,right:f.right+8,bottom:f.bottom+8})}o.push({left:n/2-165,top:0,right:n/2+165,bottom:112})}const r=new Map,l=(m,f)=>{const _=Ee.bodies[m];if(!_)return;const S=r.get(_.id);if(S&&kl[S.cls]<=kl[f])return;const E=(_.node.blocker?" blocked":"")+(na.has(_.id)?" running":"");r.set(_.id,{cls:f,body:m,text:_.node.title+(f==="star"&&_.blockIn?`  ● ${_.blockIn}`:""),extra:E+(f==="star"&&_.blockIn?" has-block":"")})};if(!dt.motion)for(const m of Ee.regions)m.key.startsWith("tier")&&m.orbit>=0&&r.set("region:"+m.key,{cls:"region",body:-1,pos:bf(Ee,m.orbit,.9,ha,Et),text:m.label,extra:""});for(const m of Ee.bodies)(m.kind==="sun"||m.kind==="star"||m.kind==="station")&&l(m.i,"star");if(ht>=0&&Ee.bodies[ht]){const m=Ee.bodies[ht].children.map(f=>Ee.bodies[f]).sort((f,_)=>+!!_.node.isBot-+!!f.node.isBot||_.ext-f.ext).slice(0,28);for(const f of m)l(f.i,"child");l(ht,"focus")}for(const m of Ee.bodies)m.kind==="person"&&$o(m.id)&&l(m.i,"child");if(Ni>=0&&!r.has((v=Ee.bodies[Ni])==null?void 0:v.id)&&l(Ni,"hover"),fr)for(const m of Ee.bodies)m.id!==fr.bd.node&&m.path.some(f=>f.id===fr.bd.node)&&l(m.i,m.children.length?"star":"child");lt!=null&&lt.home&&Vc&&et.uHoleR.value.y>0&&r.set("hole",{cls:"hover",body:-1,pos:[lt.pos.x,lt.pos.y-lt.r*1.1,lt.pos.z],text:lt.home?T("Wurmloch · zurück zur Milchstraße","Wormhole · back to the Milky Way"):T(`Wurmloch · ${lt.far.name}s Mind`,`Wormhole · ${lt.far.name}'s Mind`),extra:" hole"});for(const[m,f]of Zo)r.has(m)||(f.el.remove(),Zo.delete(m));const c=[],d=new Z,h=m=>m.cls==="focus"?0:i&&a.has(m.body)?.5:kl[m.cls];for(const[m,f]of[...r].sort((_,S)=>h(_[1])-h(S[1]))){const _=i&&a.has(f.body);let S=Zo.get(m);S||(S={el:document.createElement("div"),text:""},mu.append(S.el),Zo.set(m,S));const E=f.text+"|wa:"+$o(m);if(S.text!==E){const[Q,D]=f.text.split("  ● ");if(S.el.textContent=Q,S.text=E,D){const ne=document.createElement("span");ne.className="badge",ne.textContent=" ● "+D,S.el.append(ne)}const V=hh(m);V&&S.el.append(V)}S.el.className=`lbl ${f.cls}${f.extra}${_?" orbit-callout":""}`,f.pos?d.set(f.pos[0],f.pos[1],f.pos[2]):Ma(f.body,d);const C=d.clone().sub(nt.position).dot(La);d.project(nt);const x=(d.x*.5+.5)*n,p=(.5-d.y*.5)*e,w=f.body>=0?Math.max(3,(lt&&lt.anchor===f.body?lt.r*1.05:Se.size[f.body])*t(C)):0,N=f.text.length*(f.cls==="focus"?9:_?7.8:7)+14+($o(m)?35:0);let F=p+Math.min(w,e)+6,y=x,L=C>nt.near&&x>-40&&x<n+40&&F>0&&F<e+10;if(_){if(L=C>nt.near&&x>=0&&x<=n&&p>=0&&p<=e,L){const Q=ff(x,p,w,N,n,e,o,In[ht*4],In[ht*4+1],Ll.get(m));Q?(y=Q.x,F=Q.y,o.push({...Q.rect,left:Q.rect.left-4,right:Q.rect.right+4,top:Q.rect.top-3,bottom:Q.rect.bottom+3}),Hc.push(Q.leader),Ll.set(m,Q.choice)):L=!1}}else L&&f.cls!=="focus"&&f.cls!=="hover"&&(f.cls==="child"&&w<3.2&&ht>=0&&ke.dist>Se.frame(ht,!0)*6?L=!1:L=!c.some(Q=>Math.abs(Q[0]-x)<(Q[2]+N)/2&&Math.abs(Q[1]-F)<17)&&(!i||!o.some(Q=>ch(dh(x,F,N),Q))));if(S.el.style.display=L?"":"none",L&&(S.el.style.transform=`translate(${y.toFixed(1)}px, ${F.toFixed(1)}px) translateX(-50%)`,c.push([y,F,N,0])),L&&f.body>=0&&(f.cls!=="hover"||["sun","star","station"].includes(Ee.bodies[f.body].kind)||ht>=0&&((b=Ee.bodies[ht])!=null&&b.children.includes(f.body)))&&kr.push({body:f.body,x,y:p,lx:y,by:F,width:N,radius:w}),f.cls==="focus"&&(Ns=L?[x,F+26]:null,i)){const Q=Math.max(200,ma.offsetWidth+28,N+20),D=Math.max(110,ma.offsetHeight+38);o.push({left:x-Q/2,top:F-8,right:x+Q/2,bottom:F+26+D});const V=Math.min(90,w+12);o.push({left:x-V,top:p-V,right:x+V,bottom:p+V})}}const u=!!Ns&&!Kt&&[...ma.children].some(m=>!m.hidden);ma.style.display=u?"flex":"none",u&&(ma.style.transform=`translate(${Ns[0].toFixed(1)}px, ${Ns[1].toFixed(1)}px) translateX(-50%)`)}function Lu(n){const e=n.kind==="person"?Ee.bodies[Ee.byId.get("netzwerken")??-1]:void 0,t=e!=null&&e.node.isBot?e:n.node.isBot?n:[...n.path].reverse().map(i=>Ee.bodies[Ee.byId.get(i.id)??-1]).find(i=>i&&i.node.isBot);return{id:n.id,title:n.node.title,botId:(t==null?void 0:t.id)??null,botTitle:(t==null?void 0:t.node.title)??""}}function j2(){const n=Ee.bodies[ht],e=n?n.children.slice(0,12).map(t=>`${Ee.bodies[t].node.title} [${Ee.bodies[t].id}]`).join(", "):"";return xi()!=="de"?`View "Universe" (3D picture of the same Mind data, world ${dt.name}; instead of the 2D map). `+(n?`Selected and in view: ${dt.kinds[n.kind]} "${n.node.title}" [${n.id}], path ${n.path.map(t=>t.title).join(" › ")}${n.node.blocker?", has a blocker":""}${e?`. In orbit: ${e}`:""}. `:"Nothing selected, looking at the centre. ")+`Camera distance ${ke.dist.toFixed(0)} of ${Se.radius.toFixed(0)} (radius of the whole). Controllable here: fly to nodes (ui_anzeigen node or camera.fly_to), zoom out (zoom fit).`:`Ansicht „Universum“ (3D-Darstellung derselben Mind-Daten, Welt ${dt.name}; statt der 2D-Karte). `+(n?`Ausgewählt und im Blick: ${dt.kinds[n.kind]} „${n.node.title}“ [${n.id}], Pfad ${n.path.map(t=>t.title).join(" › ")}${n.node.blocker?", hat einen Blocker":""}${e?`. Im Orbit: ${e}`:""}. `:"Nichts ausgewählt, Blick auf das Zentrum. ")+`Kamera-Abstand ${ke.dist.toFixed(0)} von ${Se.radius.toFixed(0)} (Radius des Ganzen). Steuerbar hier: Knoten anfliegen (ui_anzeigen node oder camera.fly_to), herauszoomen (zoom fit).`}const Wa=Yx({screen:j2,fly:n=>Xn(Ee.byId.get(n)??ro(Ee,n)),overview:Fu,shot:()=>{try{return ki.render(Mn,nt),bi.toDataURL("image/jpeg",.7).split(",")[1]??null}catch{return null}},changed:()=>{ud(),hd()},thread:(n,e)=>{var a;const t=(a=Ee.bodies[0])==null?void 0:a.id,i=((va==null?void 0:va.botMessages)??[]).filter(s=>(s.from===t&&s.to===n||s.from===n&&s.to===t)&&(!e||s.about===e)&&(s.kind==="frage"||s.kind==="antwort"));return{threadId:i.length?i[i.length-1].threadId:null,msgs:i.slice(-8).map(s=>({role:s.from===t?"user":"assistant",content:s.text}))}}});function Jn(){var g,v,b,m;const n=Ee.bodies[ht];if(Dc.hidden=!n,Sn("to-map").href=n?"/?focus="+encodeURIComponent(n.id):"/",Wa.setBody(n&&!Kt?Lu(n):null),!n){bd();return}const e=(f,_,S)=>{const E=document.createElement(f);return E.className=_,S!==void 0&&(E.textContent=S),E},t=[dt.id==="weltall"&&n.kind==="sun"&&!Vr?T("Zentralgestirn","Central star"):dt.kinds[n.kind],n.node.type,n.node.isBot?"Bot":"",n.tier?uh[n.tier]:"",na.has(n.id)?T("läuft gerade","running now"):""].filter(Boolean).join(" · "),i=n.kind==="person"||n.node.type==="Person";i||bd();const a=i?xf(Ee,n.id):n.path.slice(0,-1),s=e("div",i?"path contact-route":"path");a.forEach((f,_)=>{if(i&&a.length<2)return;if(_&&s.append(" › "),i&&f.id===n.id){s.append(e("span","route-current",f.title));return}const S=e("button","",f.title);S.type="button",S.onclick=()=>Xn(Ee.byId.get(f.id)??-1),s.append(S)});const o=e("a","tomap","2D");o.href="/?focus="+encodeURIComponent(n.id);const r=e("button","close","×");r.type="button",r.title=T("Auswahl aufheben","Clear selection"),r.onclick=()=>{ht=-1,Jn()};const l=[],c=[n],d=new Set;for(let f=c.shift();f;f=c.shift()){if(d.has(f.id))continue;d.add(f.id);const _=f.node.blocker;if(_){const S=((g=_.question)==null?void 0:g.trim())||_.text;if(f.id===n.id)l.push(e("div","blocker",S));else{const E=e("button","blocker soft blocker-jump",S);E.type="button",E.title=T("Zum Blocker: ","To the blocker: ")+f.node.title;const C=f.id;E.onclick=()=>Xn(Ee.byId.get(C)??-1),l.push(E)}}for(const S of f.children){const E=Ee.bodies[S];E&&E.blockIn&&c.push(E)}}const h=[r,e("h2","",n.node.title),i?a.length>1?s:null:e("div","kind"+(na.has(n.id)?" running":""),t),!i&&n.path.length>1?s:null,...l,i?vf((v=n.node.connectionContact)==null?void 0:v.phone,n.id,n.node.title):null,i?pf(n.node):n.node.summary?e("p","sum",n.node.summary.length>220?n.node.summary.slice(0,220).trimEnd()+" …":n.node.summary):null,i?mf(va,n.id,f=>Xn(Ee.byId.get(f)??-1)):n.children.length?e("div","kids",T(`${n.children.length} im Orbit · ${n.desc} insgesamt`,`${n.children.length} in orbit · ${n.desc} in total`)):null,o],u=Pc.filter(f=>f.nodeId===n.id);for(const f of u){const _=((va==null?void 0:va.botMessages)??[]).find(C=>C.runId===f.id&&C.kind==="frage"),S=e("div","run-detail"),E=((b=Ee.bodies[Ee.byId.get(f.from)??-1])==null?void 0:b.node.title)??f.from;S.append(e("strong","",T("Aktueller Auftrag","Current task")),e("div","run-task",$u(_==null?void 0:_.text)||T("Auftrag noch nicht verfügbar","Task not available yet")),e("div","run-meta",T("Von ","From ")+E+T(" · seit "," · since ")+new Date(f.startedAt).toLocaleTimeString(gs(),{hour:"2-digit",minute:"2-digit"})),e("div","run-step",lh((m=f.steps.at(-1))==null?void 0:m.text,xi())),e("div","run-meta",T("Letzte Aktivität: ","Last activity: ")+(f.steps.at(-1)?new Date(f.steps.at(-1).at).toLocaleTimeString(gs()):T("nicht bestätigt","not confirmed")))),h.splice(4,0,S)}Dc.replaceChildren(...h.filter(f=>!!f)),ma.replaceChildren(...[Lr.buttons(n,ew(n)),n.kind==="person"?null:Wa.directButton].filter(f=>!!f))}const nh=u2(),ih=y2(),Lr=I2({fly:n=>{Xn(n),yn(T(`Kurs auf ${Ee.bodies[n].node.title}.`,`Heading for ${Ee.bodies[n].node.title}.`))},about:n=>{var e;ht!==n&&(ht=n,Jn()),Wa.setBody(Lu(Ee.bodies[n])),(e=Wa.directButton)==null||e.click()},note:yn});let Pl={i:-1,t:0};const ma=document.createElement("div");ma.style.cssText="position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:auto;will-change:transform";mu.append(ma);function ew(n){var a;const e=(a=dt.far)==null?void 0:a.find(s=>s.anchor===n.id);if(!e)return null;const t=document.createElement("button");t.type="button",t.className="mark-b mark-wormhole",t.innerHTML='<svg viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="8" ry="4" transform="rotate(-35 10 10)"/><ellipse cx="10" cy="10" rx="4" ry="2" transform="rotate(-35 10 10)"/></svg>';const i=document.createElement("span");return i.textContent=T(`Durchs Wurmloch zu ${e.name}s Mind`,`Through the wormhole to ${e.name}'s Mind`),t.append(i),t.setAttribute("aria-label",i.textContent),t.onclick=s=>{s.stopPropagation(),Du(Zs(e,n.i))},t}let ah=0;function yn(n){Il.textContent=n,Il.classList.add("show"),clearTimeout(ah),ah=window.setTimeout(()=>Il.classList.remove("show"),5e3)}function sh(n){const e=_n(n);return Ui.find(t=>[t.id,t.name,...t.aliases].some(i=>_n(i)===e))??Ui.find(t=>[t.name,...t.aliases].some(i=>_n(i).startsWith(e)&&e.length>=3))}function Pr(n){var l;const e=n.trim().replace(/[.!?…]+$/,"").trim(),t=e.toLowerCase();if(!e)return"";let i;if(i=t.match(/^(?:welt|world|wechsle? (?:zur|in die) welt)\s+(.+)$/)){const c=sh(i[1]);return c?(Rr(c),T(`Welt: ${c.name}.`,`World: ${c.name}.`)):T(`Die Welt „${i[1]}“ ist noch nicht freigeschaltet. Verfügbar: ${Ui.map(d=>d.name).join(", ")}.`,`The world "${i[1]}" is not unlocked yet. Available: ${Ui.map(d=>d.name).join(", ")}.`)}if(/zur(?:ü|ue)ck\b|^back$|go back/.test(t))return ku()?T("Zurück zur vorherigen Ansicht.","Back to the previous view."):T("Es gibt keine frühere Ansicht.","There is no earlier view.");if(/\benterprise\b|ins (?:welt)?all\b|herauszoomen|rauszoomen|(?:ü|ue)bersicht|gesamtansicht|zoom out|auftauchen/.test(t))return Fu(),Ee.bodies[ht]?T(`Weit hinaus – Fokus bleibt auf ${Ee.bodies[ht].node.title}.`,`Far out – focus stays on ${Ee.bodies[ht].node.title}.`):T("Weit hinaus.","Far out.");if(i=e.match(/^(?:zeige?(?: mir)?|show(?: me)?)\s+(?:(?:meine[nr]?|mein|die|den|das|der|my|the)\s+)?(.+)$/i)){const c=_d(Ee,i[1]);return c?(eh(c),T(`Kurs auf ${c.label}.`,`Heading for ${c.label}.`)):T(`Keine Region „${i[1]}“ gefunden.`,`No region "${i[1]}" found.`)}const a=(((l=e.match(/^(?:bringe? mich (?:zu[rm]?|nach)|warp (?:zu[rm]?|nach|to)|fliege? (?:zu[rm]?|nach)|gehe? zu[rm]?|take me to|go to|warp|zu[rm]?)\s+(.+)$/i))==null?void 0:l[1])??e).trim(),s=ro(Ee,a);if(s>=0)return Xn(s),T(`Kurs auf ${Ee.bodies[s].node.title}.`,`Heading for ${Ee.bodies[s].node.title}.`);const o=sh(a);if(o)return Rr(o),T(`Welt: ${o.name}.`,`World: ${o.name}.`);const r=_d(Ee,a);return r?(eh(r),T(`Kurs auf ${r.label}.`,`Heading for ${r.label}.`)):T(`Kein Ziel gefunden für „${a}“.`,`No destination found for "${a}".`)}Sn("cmd").addEventListener("submit",n=>{n.preventDefault();const e=Fi.value;e.trim()&&(yn(Pr(e)),Fi.value="",Fi.blur())});const oh=window.SpeechRecognition??window.webkitSpeechRecognition;if(oh){const n=new oh;let e=!1;n.lang=gs(),n.interimResults=!1,n.onresult=t=>{const i=t.results[0][0].transcript;Fi.value=i,yn(T(`„${i}“ – ${Pr(i)}`,`"${i}" – ${Pr(i)}`)),Fi.value=""},n.onend=()=>{e=!1,Pa.classList.remove("on")},n.onerror=t=>yn(t.error==="not-allowed"?T("Mikrofon ist nicht freigegeben.","The microphone is not allowed."):T("Nichts verstanden.","Did not catch that.")),Pa.onclick=()=>{if(e){n.stop();return}try{n.start(),e=!0,Pa.classList.add("on"),yn(T("Ich höre …","Listening …"))}catch{}}}else Pa.hidden=!0;function Pu(n,e){let t=-1,i=1/0;for(const o of kr){const r=Math.abs(n-o.lx),l=Math.abs(e-o.by-7);if(r<=o.width/2+5&&l<=13){const c=l+r/Math.max(1,o.width);c<i&&(i=c,t=o.body)}}if(t>=0)return t;for(const o of kr){const r=Math.max(26,Math.min(64,o.radius+18)),l=Math.hypot(n-o.x,e-o.y);if(l<=r){const c=l/r;c<i&&(i=c,t=o.body)}}if(t>=0)return t;let a=-1,s=1e9;for(const o of Ee.bodies){const r=o.i*4;if(In[r+2]<=0)continue;const l=Math.max(In[r+3],12),c=Math.hypot(In[r]-n,In[r+1]-e);if(c>l)continue;const d=c/l+In[r+2]*1e-6;d<s&&(s=d,a=o.i)}return a}const ms=new Map;let jn=null,pr=0;bi.addEventListener("pointerdown",n=>{try{bi.setPointerCapture(n.pointerId)}catch{}ms.set(n.pointerId,{x:n.clientX,y:n.clientY}),jn={x:n.clientX,y:n.clientY,moved:!1},pr=0,Fi.blur()});bi.addEventListener("pointermove",n=>{const e=ms.get(n.pointerId);if(!e){const a=Pu(n.clientX,n.clientY);Vc=a<0&&Iu(n.clientX,n.clientY),a!==Ni&&(Ni=a),bi.style.cursor=a>=0||Vc?"pointer":"grab";return}const t=n.clientX-e.x,i=n.clientY-e.y;if(e.x=n.clientX,e.y=n.clientY,ms.size===2){const[a,s]=[...ms.values()],o=Math.hypot(a.x-s.x,a.y-s.y);pr&&!Kt&&(ke.dist=Math.max(Qu(),Math.min(Se.radius*8,ke.dist*(pr/o)))),pr=o,jn&&(jn.moved=!0);return}if(jn&&Math.hypot(n.clientX-jn.x,n.clientY-jn.y)>5&&(jn.moved=!0),jn!=null&&jn.moved&&!Kt)if(xa=!1,n.shiftKey){Wt=-1;const a=2*ke.dist*Math.tan(nt.fov*Math.PI/360)/Math.max(1,Zi),s=nt.matrixWorld.elements;ke.target.x+=a*(-t*s[0]+i*s[4]),ke.target.y+=a*(-t*s[1]+i*s[5]),ke.target.z+=a*(-t*s[2]+i*s[6]),bi.style.cursor="grabbing"}else ke.yaw-=t*.005,ke.pitch+=i*.005});const Nu=n=>{const e=jn;if(ms.delete(n.pointerId),ms.size||(jn=null),e&&!e.moved&&n.type==="pointerup"){const t=Pu(n.clientX,n.clientY),i=lt&&(!lt.home&&t===lt.anchor||t<0&&Iu(n.clientX,n.clientY))?lt:null;if(i)J2(i);else if(t>=0){const a=performance.now(),s=t===Pl.i&&a-Pl.t<420;Pl={i:t,t:a},s?(Xn(t),yn(T(`Kurs auf ${Ee.bodies[t].node.title}.`,`Heading for ${Ee.bodies[t].node.title}.`))):(ht=t,Ni=-1,Jn(),yn(T(`${Ee.bodies[t].node.title} markiert – Doppelklick fliegt hin.`,`${Ee.bodies[t].node.title} marked – double-click flies there.`)))}}};bi.addEventListener("pointerup",Nu);bi.addEventListener("pointercancel",Nu);bi.addEventListener("pointerleave",()=>{Ni=-1});const Qu=()=>Wt>=0&&Ee.bodies[Wt]?Se.size[Wt]*2.4:.5;bi.addEventListener("wheel",n=>{n.preventDefault(),!Kt&&(ke.dist=Math.max(Qu(),Math.min(Se.radius*8,ke.dist*Math.exp(n.deltaY*(n.ctrlKey?.01:.0014)))))},{passive:!1});window.addEventListener("keydown",n=>{var e;if(vu()){n.key==="Escape"&&document.activeElement===Fi&&Fi.blur();return}if(!(n.metaKey||n.ctrlKey||n.altKey||n.key==="Enter"&&n.target instanceof HTMLButtonElement)){if(n.key==="/"||n.key==="Enter"){n.preventDefault(),Sn("talk").hidden?(e=document.querySelector(".tb.mind"))==null||e.click():Wa.focusText();return}if(n.key==="Escape"){ht=-1,Jn();return}if(n.key==="Backspace"){yn(ku()?T("Zurück zur vorherigen Ansicht.","Back to the previous view."):T("Es gibt keine frühere Ansicht.","There is no earlier view."));return}oo.add(n.key.toLowerCase()),(n.key.startsWith("Arrow")||n.key===" ")&&n.preventDefault()}});window.addEventListener("keyup",n=>oo.delete(n.key.toLowerCase()));window.addEventListener("blur",()=>oo.clear());const Ou=()=>{const n=location.hash.match(/zu=([^&]+)/);try{return n?decodeURIComponent(n[1]):""}catch{return""}};window.addEventListener("hashchange",()=>{const n=Ou(),e=n?Ee.byId.get(n)??ro(Ee,n):-1;e>=0&&e!==ht&&Xn(e)});const La=new Z;let rh=performance.now(),ha=xu,Qa=0,Zi=0,Wc=0;function tw(){const n=window.innerWidth,e=window.innerHeight;n===Qa&&e===Zi||(Qa=n,Zi=e,ki.setSize(n,e,!1),nt.aspect=n/Math.max(1,e),ki.getDrawingBufferSize(fn.uRes.value),Ua.uMinPx.value=1.3*ki.getPixelRatio())}function zu(n){var d,h;requestAnimationFrame(zu);const e=Math.min(.1,(n-rh)/1e3);if(rh=n,dt.embed)return;if(tw(),ha=xu+(Tr?0:(n-W0)/1e3),fn.uTime.value=Tr?1:(n-W0)/1e3,Ua.uVoiceRim.value=dt.id==="weltall"?Wa.voiceRim:0,Se.step(e,ha,Et,Fa),Ks>=0&&Kt){const u=Ks;Ks=-1,Kt.toYaw=Math.atan2(-Et[u*3],-Et[u*3+2])+.65,Kt.toPitch=.2,Kt.toDist=Ea(Se.size[u]*1.45)}ur=Math.max(0,ur-e*1.6);const t=Math.max(Z2(n,e),Math.sin(ur*Math.PI)*.45);fn.uWarp.value=t,ih.place({now:n,dt:e,u:Ee,P:Et,size:Se.size,camera:nt,on:!ia(),looks:Ln}),Fl.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),Fc||(Uc.copy(Fl),Fc=!0),fn.uMotionScale.value=Math.min(2,1/Math.max(.5,e*60));const i=ke.dist/Math.max(1,((d=Se.disc)==null?void 0:d.half)??1),a=ua.smoothstep(i,.12,.55),s=ua.smoothstep(Math.max(Math.abs(nt.matrixWorld.elements[9]),Math.abs(nt.position.y)/Math.max(1e-6,nt.position.length())),.1,.42);fn.uStarNear.value=Li&&dt.id==="weltall"?1-a*s:0,Vn&&Se.disc&&(Nc.value=a*(1-s)*(1-.6*t)*(.3+.7*ua.smoothstep(Math.abs(nt.matrixWorld.elements[9]),.02,.22)),Vn.visible=Nc.value>.004,Vn.rotation.y=-Se.disc.spin*ha),et.uArtGas.value=Ja&&dt.id==="weltall"&&Se.disc?fn.uStarNear.value*(1-.65*ei):0,et.uArtAngle.value=Se.disc?Se.disc.spin*ha:0,H2(e),V2(),Ci&&(Ci.visible=!Li||fn.uStarNear.value<.999),dt.id==="weltall"&&Li&&(Xs.visible=fn.uStarNear.value<.999&&(Se.hazes??!dt.motion)),Ci&&ka&&Se.disc&&(Ci.rotation.y=ka.rotation.y=-Se.disc.spin*ha),Wn&&Se.disc&&(Ur.value=ua.smoothstep(fn.uStarNear.value,.12,.7)*(1-.55*ei)*(1-.55*t),Wn.visible=Ur.value>.005,Wn.rotation.y=-Se.disc.spin*ha),Yn&&Se.disc&&(z2(-Se.disc.spin*ha,t),O2(e));const o=nt.matrixWorld.elements,r=dt.id==="weltall"&&Vr&&((h=Ee.bodies[0])==null?void 0:h.id)==="owner",l=r?Se.size[0]:1;if(et.uCentreHole.value.set(l,r?1-ua.smoothstep(nt.position.length()/Math.max(l,.001),45,80):0),ii){const u=nt.position.length()/Math.max(l,.001),g=r?1-ua.smoothstep(u,28,65):0;Mu.value=.67*g,Oc.value=Math.max(.01,g),ii.visible=g>.008,ii.scale.setScalar(l*.8),ii.geometry.instanceCount=Fr(ii.geometry,Oc.value)}et.uRight.value.set(o[0],o[1],o[2]),et.uUp.value.set(o[4],o[5],o[6]),La.set(-o[8],-o[9],-o[10]),et.uFwd.value.copy(La),et.uTan.value=Math.tan(nt.fov*Math.PI/360),et.uCam.value.copy(nt.position);const c=Ee.bodies.length;if(c&&Mt.pos){const u=nt.position.x,g=nt.position.y,v=nt.position.z,b=Zi/2/et.uTan.value,m=new Z;for(let p=0;p<c;p++){const w=Et[p*3],N=Et[p*3+1],F=Et[p*3+2],y=(w-u)*La.x+(N-g)*La.y+(F-v)*La.z;hr[p]=y,y>nt.near?(m.set(w,N,F).project(nt),In[p*4]=(m.x*.5+.5)*Qa,In[p*4+1]=(.5-m.y*.5)*Zi,In[p*4+2]=y,In[p*4+3]=Se.size[p]*b/y):In[p*4+2]=-1}Lc.sort((p,w)=>hr[w]-hr[p]);const f=Mt.pos.array,_=Mt.vel.array,S=Mt.a.array,E=Mt.color.array,C=Mt.state.array;for(let p=0;p<c;p++){const w=Lc[p],N=Ee.bodies[w];f[p*3]=Et[w*3],f[p*3+1]=Et[w*3+1],f[p*3+2]=Et[w*3+2];const F=ih.guest(w);_[p*3]=Fa[w*3],_[p*3+1]=Fa[w*3+1],_[p*3+2]=Fa[w*3+2],S[p*4]=lt&&!lt.home&&lt.anchor===w?.001:Se.size[w],S[p*4+1]=F>=0?Md.planet:Gc.has(w)?1:Md[N.kind],S[p*4+2]=N.seed,S[p*4+3]=N.tier,E[p*3]=Js[w*3],E[p*3+1]=Js[w*3+1],E[p*3+2]=Js[w*3+2];const y=Mt.look.array,L=Mt.pal1.array,Q=Mt.pal2.array,D=(F>=0?F:w)*10;y[p*4]=Ln[D],y[p*4+1]=Ln[D+1],y[p*4+2]=Ln[D+2],y[p*4+3]=Ln[D+3],r&&N.id==="owner"&&F<0&&(y[p*4]=-2,y[p*4+1]=Math.abs(nt.position.y-Et[w*3+1])/Math.max(.001,Math.hypot(nt.position.x-Et[w*3],nt.position.y-Et[w*3+1],nt.position.z-Et[w*3+2]))),L[p*3]=Ln[D+4],L[p*3+1]=Ln[D+5],L[p*3+2]=Ln[D+6],Q[p*3]=Ln[D+7],Q[p*3+1]=Ln[D+8],Q[p*3+2]=Ln[D+9],C[p*4]=N.node.blocker&&F<0?1:0,C[p*4+1]=na.has(N.id)?1:0,C[p*4+2]=w===ht?1:0,C[p*4+3]=w===Ni&&w!==ht?1:0}Mt.pos.needsUpdate=Mt.vel.needsUpdate=Mt.a.needsUpdate=Mt.color.needsUpdate=Mt.state.needsUpdate=Mt.look.needsUpdate=Mt.pal1.needsUpdate=Mt.pal2.needsUpdate=!0;const x=Ee.bodies[ht];wu.forEach(({orbit:p,originalIndex:w},N)=>{const F=p.parent*3;Mt.oC.array[N*3]=p.parent<0?0:Et[F],Mt.oC.array[N*3+1]=p.parent<0?0:Et[F+1],Mt.oC.array[N*3+2]=p.parent<0?0:Et[F+2],Mt.oRA.array[N*2]=p.radius,Mt.oRA.array[N*2+1]=p.draw?dt.orbit.alpha*(x&&(x.orbit===w||p.parent===ht)?2.6:p.parent<0?1:.7):0}),Mt.oC.needsUpdate=Mt.oRA.needsUpdate=!0,Ee.hazes.forEach((p,w)=>{Mt.hPos.array[w*3]=Et[p.body*3],Mt.hPos.array[w*3+1]=Et[p.body*3+1],Mt.hPos.array[w*3+2]=Et[p.body*3+2]}),Mt.hPos.needsUpdate=!0,cn==null||cn.update(Et,Fa,e,nt),$2(Qa,Zi,p=>b/Math.max(p,.001)),Lr.frame({now:n,u:Ee,screen:In,w:Qa,h:Zi,selected:ht,on:!ia(),leaders:Hc,blackHole:r}),nh.frame({now:n,dt:e,u:Ee,P:Et,screen:In,camera:nt,w:Qa,h:Zi,reach:Se.disc?Se.disc.half*.8:Se.radius,on:!ia(),blackHole:r,centreSize:Se.size[0]})}ki.render(Mn,nt),nh.after(),Uc.copy(Fl),Wc+=(performance.now()-n-Wc)*.05}/schau=/.test(location.hash)&&(dt=Ui.find(n=>{var e;return(e=n.shows)==null?void 0:e.call(n)})??Ui.find(n=>n.scene)??dt);Rr(dt,!1);requestAnimationFrame(zu);hd();ud();setInterval(()=>{document.hidden||ud()},4e3);setInterval(()=>{document.hidden||hd()},12e4);window.universe={look:(n,e,t,i=60,a=Math.PI,s=.1)=>{Kt=null,Wt=-1,xa=!1,ke.target.set(n,e,t),ke.dist=i,ke.yaw=a,ke.pitch=s},command:n=>{const e=Pr(n);return yn(e),e},get state(){var n,e,t;return{renderer:Yc?"webgpu":"webgl",bodies:Ee.bodies.length,selected:((n=Ee.bodies[ht])==null?void 0:n.id)??null,follow:((e=Ee.bodies[Wt])==null?void 0:e.id)??null,dist:ke.dist,yaw:ke.yaw,pitch:ke.pitch,world:dt.id,flying:!!Kt,history:Ss.length,running:[...na],cpuMs:Math.round(Wc*100)/100,starStyle:Li?"photo":"classic",artGrade:Ja,softGas:Wn!=null&&Wn.visible?Ur.value:0,denseStars:Yn?so:0,denseVisible:fs,localVisible:dd,localFade:Math.round(ei*100)/100,denseVisibleSectors:ps,denseSectors:Na.length,warp:fn.uWarp.value,starNear:fn.uStarNear.value,wormhole:et.uHoleR.value.y>0?lt!=null&&lt.home?"home":(lt==null?void 0:lt.far.anchor)??null:null,triangles:ki.info.render.triangles,calls:ki.info.render.calls,scene:((t=cn==null?void 0:cn.stats)==null?void 0:t.call(cn))??null}}};
