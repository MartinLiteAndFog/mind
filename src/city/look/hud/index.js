// City HUD in the universe/ocean language: glass pills, one Controls button that folds the tools out,
// one Activity button for the left panel. Additive: moves existing controls (listeners stay), changes no city code.
const CSS=`
body{--hud-accent:#9fc0ff;--hud-panel:rgba(8,10,24,.74);--hud-text:#e9eeff;--hud-line:color-mix(in srgb,var(--hud-accent) 26%,transparent);--hud-ease:cubic-bezier(.16,1,.3,1)}
header.glass,#panel.glass,#detail.glass,#dock.glass,#manhattanBack.glass,#quantNode.glass{background:var(--hud-panel);border:1px solid var(--hud-line);color:var(--hud-text);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 16px 40px -18px rgba(0,0,0,.75)}
header.glass{border-radius:999px;padding:9px 18px 9px 14px;gap:11px}
header.glass .logo{color:var(--hud-accent)}
header.glass .tag .muted{letter-spacing:.14em;font-size:10px;color:color-mix(in srgb,var(--hud-text) 60%,transparent)}
#dock.glass{border-radius:999px;padding:5px;gap:3px}
#dock>span:not(#cityTime){display:none}
#dock a,#dock>button{padding:7px 14px;border-radius:999px;border:0;background:none;color:color-mix(in srgb,var(--hud-text) 72%,transparent);font:inherit;font-size:13px;text-decoration:none;cursor:pointer;transition:background .18s var(--hud-ease),color .18s}
#dock a:hover,#dock>button:hover{color:var(--hud-text);background:color-mix(in srgb,var(--hud-accent) 12%,transparent)}
#dock>button.active{background:color-mix(in srgb,var(--hud-accent) 28%,transparent);color:var(--hud-text)}
#dock #hudMore{display:inline-flex;align-items:center;gap:9px;margin-left:5px;border:1px solid color-mix(in srgb,var(--hud-accent) 40%,transparent);background:color-mix(in srgb,var(--hud-accent) 10%,transparent);color:var(--hud-text)}
#dock #hudMore[aria-expanded=true]{background:color-mix(in srgb,var(--hud-accent) 26%,transparent);border-color:color-mix(in srgb,var(--hud-accent) 65%,transparent)}
.hudCaret{width:7px;height:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(1px) rotate(-135deg);transition:transform .22s var(--hud-ease)}
[aria-expanded=true]>.hudCaret{transform:translateY(-2px) rotate(45deg)}
#hudActivity .hudCaret{transform:translateY(-2px) rotate(45deg)}
#hudActivity[aria-expanded=true] .hudCaret{transform:translateY(1px) rotate(-135deg)}
#hudMenu{position:absolute;right:0;bottom:calc(100% + 10px);min-width:300px;padding:14px 16px 15px;border-radius:16px;background:rgba(8,10,24,.86);border:1px solid var(--hud-line);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 18px 48px -18px rgba(0,0,0,.8);display:grid;gap:13px;white-space:normal;transform-origin:100% 100%;animation:hudOpen .24s var(--hud-ease)}
#hudMenu[hidden]{display:none}
@keyframes hudOpen{from{opacity:0;transform:translateY(8px) scale(.97)}to{opacity:1;transform:none}}
#hudMenu .hudGroup{display:grid;gap:7px}
#hudMenu .hudLabel{font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;color:color-mix(in srgb,var(--hud-text) 58%,transparent)}
#hudMenu .hudRow{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
#hudMenu button{padding:7px 13px;border-radius:999px;border:1px solid color-mix(in srgb,var(--hud-accent) 24%,transparent);background:none;color:color-mix(in srgb,var(--hud-text) 84%,transparent);font:inherit;font-size:12.5px;cursor:pointer;transition:background .18s var(--hud-ease),border-color .18s}
#hudMenu button:hover{border-color:color-mix(in srgb,var(--hud-accent) 55%,transparent);color:var(--hud-text)}
#hudMenu button.active{background:color-mix(in srgb,var(--hud-accent) 28%,transparent);border-color:color-mix(in srgb,var(--hud-accent) 62%,transparent);color:var(--hud-text)}
#hudMenu #cityTime{font-size:13px!important;font-variant-numeric:tabular-nums;min-width:74px!important;color:var(--hud-text)}
#hudMenu #cityHour{flex:1;min-width:120px;width:auto!important;accent-color:var(--hud-accent)!important}
#hudActivity{position:absolute;left:18px;top:84px;z-index:6;display:inline-flex;align-items:center;gap:9px;padding:8px 15px;border-radius:999px;border:1px solid var(--hud-line);background:var(--hud-panel);color:var(--hud-text);font:inherit;font-size:13px;cursor:pointer;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
#hudActivity b{font-variant-numeric:tabular-nums;color:var(--hud-accent);font-weight:600}
#hudActivity[aria-expanded=true]{background:color-mix(in srgb,var(--hud-accent) 22%,var(--hud-panel))}
#panel.glass{top:128px;border-radius:16px;max-height:calc(100% - 220px);scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--hud-accent) 35%,transparent) transparent;transform-origin:0 0;animation:hudOpen .24s var(--hud-ease)}
body.hudActivityOff #panel{display:none}
#panel input{border-radius:999px!important;border:1px solid var(--hud-line)!important;background:rgba(14,18,34,.7)!important;color:var(--hud-text)!important;padding:8px 13px!important}
#detail.glass{border-radius:16px;padding:18px 20px 16px;scrollbar-width:thin}
@media(min-width:751px){#detail.glass{top:76px;width:min(340px,calc(100vw - 36px));max-height:calc(100% - 170px);overflow:auto}}
#detail #detailText{max-height:32vh;overflow:auto;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--hud-accent) 35%,transparent) transparent}
#detail #detailKind{display:block;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:color-mix(in srgb,var(--hud-text) 66%,transparent)}
#detail #detailTitle{margin:6px 26px 10px 0;font-size:clamp(24px,2.3vw,32px);line-height:1.08;font-weight:650;letter-spacing:-.01em;text-wrap:balance;overflow-wrap:anywhere}
#detail #detailText{margin:0;padding:13px 15px;border-radius:14px;background:rgba(14,18,34,.72);border:1px solid rgba(214,226,255,.16);font-size:14px;line-height:1.42;overflow-wrap:anywhere}
#detail #detailText:empty{display:none}
#detail button{border-radius:999px!important;border:1px solid color-mix(in srgb,var(--hud-accent) 32%,transparent);background:color-mix(in srgb,var(--hud-accent) 10%,transparent)!important;color:var(--hud-text);padding:8px 15px;font-size:13px}
#detail button:hover{background:color-mix(in srgb,var(--hud-accent) 24%,transparent)!important}
#detail #close{border:0;background:none!important;padding:4px 8px}
:is(#dock,#hudMenu,#panel,#detail) :is(button,a,input):focus-visible,#hudActivity:focus-visible{outline:2px solid var(--hud-accent);outline-offset:2px}
::selection{background:color-mix(in srgb,var(--hud-accent) 40%,transparent)}
@media(max-width:750px){#hudActivity{left:8px;top:58px;padding:7px 12px;font-size:12px}#panel.glass{top:96px;width:150px}#dock a,#dock>button{padding:7px 10px;font-size:12px}#hudMenu{right:auto;left:50%;transform:translateX(-50%);min-width:min(300px,calc(100vw - 24px));animation:none}}
@media(prefers-reduced-motion:reduce){#hudMenu,#panel.glass{animation:none}.hudCaret{transition:none}}
`;
export function applyHud(){
 if(document.getElementById('hudStyle'))return;
 const $=id=>document.getElementById(id),dock=$('dock'),panel=$('panel');if(!dock)return;
 const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
 const st=el('style');st.id='hudStyle';st.textContent=CSS;document.head.append(st);
 // one Controls button; the tools fold out in groups
 const menu=el('div');menu.id='hudMenu';menu.hidden=true;menu.setAttribute('role','group');menu.setAttribute('aria-label','City controls');
 const group=(label,nodes)=>{const n=nodes.filter(Boolean);if(!n.length)return;const g=el('div','hudGroup'),r=el('div','hudRow');r.append(...n);g.append(el('div','hudLabel',label),r);menu.append(g)};
 group('Time',[$('cityTime'),$('cityHour'),$('cityTimeAuto')]);
 group('Speed',[$('pause'),...dock.querySelectorAll('[data-speed]'),$('reset')]);
 group('View',[$('qualityMode'),$('labelsToggle'),$('mapMode')]);
 group('Sound',[$('citySound')]);
 const more=el('button');more.id='hudMore';more.type='button';more.setAttribute('aria-expanded','false');more.setAttribute('aria-controls','hudMenu');more.append(el('span','','Controls'),el('span','hudCaret'));
 const set=on=>{menu.hidden=!on;more.setAttribute('aria-expanded',String(on))};
 more.onclick=e=>{e.stopPropagation();set(menu.hidden)};
 menu.addEventListener('pointerdown',e=>e.stopPropagation());
 addEventListener('pointerdown',e=>{if(!menu.hidden&&!menu.contains(e.target)&&e.target!==more&&!more.contains(e.target))set(false)},true);
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){set(false);more.focus()}});
 dock.append(more,menu);
 // one Activity button for the left panel
 if(panel){
  const act=el('button');act.id='hudActivity';act.type='button';act.setAttribute('aria-controls','panel');
  const count=el('b'),read=()=>{const m=[...panel.querySelectorAll('.metric')].find(x=>/^People/.test(x.textContent.trim()));const v=m?.querySelector('strong,b')?.textContent?.trim()||m?.textContent.match(/\d{2,}/)?.[0]||'';count.textContent=v};
  act.append(el('span','','Activity'),count,el('span','hudCaret'));
  const KEY='mind-city-hud-activity',show=on=>{document.body.classList.toggle('hudActivityOff',!on);act.setAttribute('aria-expanded',String(on));try{localStorage.setItem(KEY,on?'1':'0')}catch{}};
  let on=false;try{on=localStorage.getItem(KEY)==='1'}catch{}
  show(on);act.onclick=()=>show(document.body.classList.contains('hudActivityOff'));
  panel.before(act);read();const mt=$('metrics');if(mt)new MutationObserver(read).observe(mt,{childList:true,subtree:true,characterData:true});
 }
}
