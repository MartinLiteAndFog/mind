import {tr} from '../core/i18n.ts';
type Preview={ok:boolean;error?:string;ticket?:string;from?:string;subject?:string;date?:string;text?:string;truncated?:boolean};
let active:HTMLDialogElement|undefined;
const errorText=(code?:string)=>code==='http_403'?tr('Gmail-Berechtigung fehlt. Die E-Mail ist weiterhin ungelesen.','Gmail permission missing. The email remains unread.'):code==='no_unread'?tr('Keine ungelesene E-Mail mehr vorhanden.','No unread email remains.'):code==='no_text_preview'?tr('Keine sichere Textvorschau verfügbar.','No safe text preview available.'):tr('Gmail-Verbindung prüfen. Lesestatus nicht bestätigt.','Check Gmail connection. Reading status not confirmed.');
export async function openEmailPreview(id:string,name:string){
  if(active?.open)return;
  const d=document.createElement('dialog');active=d;
  d.style.cssText='width:min(480px,calc(100vw - 28px));max-height:76dvh;padding:18px;border:1px solid #53637e;border-radius:14px;background:#111827;color:#edf2fa;font:14px/1.5 system-ui;box-shadow:0 12px 60px #000b;overflow:auto;box-sizing:border-box';
  d.setAttribute('aria-label',tr('E-Mail von ','Email from ')+name);
  const head=document.createElement('div');head.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:12px';
  const title=document.createElement('b');title.textContent=tr('E-Mail von ','Email from ')+name;
  const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label',tr('Schließen','Close'));close.style.cssText='background:none;border:0;color:inherit;font:25px system-ui;cursor:pointer';close.onclick=()=>d.close();
  head.append(title,close);
  const subject=document.createElement('h3');subject.style.cssText='font-size:16px;margin:12px 0 4px;overflow-wrap:anywhere';
  const meta=document.createElement('div');meta.style.cssText='font-size:11px;opacity:.65;overflow-wrap:anywhere';
  const content=document.createElement('div');content.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;margin:16px 0;max-height:45dvh;overflow:auto;user-select:text';
  const status=document.createElement('div');status.style.cssText='font-size:11px;opacity:.78';status.setAttribute('aria-live','polite');
  const retry=document.createElement('button');retry.type='button';retry.hidden=true;retry.textContent=tr('Gelesen-Markierung erneut versuchen','Retry marking as read');retry.style.cssText='margin-top:8px;padding:7px 10px;border:1px solid #53637e;border-radius:7px;background:transparent;color:inherit;cursor:pointer';
  const next=document.createElement('button');next.type='button';next.hidden=true;next.textContent=tr('Weitere ungelesene E-Mail','Next unread email');next.style.cssText=retry.style.cssText;
  d.append(head,subject,meta,content,status,retry,next);document.body.append(d);
  d.addEventListener('close',()=>{d.remove();if(active===d)active=undefined});
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
  d.addEventListener('keydown',e=>e.stopPropagation());
  d.showModal();
  const post=async(action:string,ticket?:string):Promise<Preview>=>{
    const r=await fetch('/api/email/preview',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({action,id,ticket})});if(!r.ok)throw Error();return r.json();
  };
  async function mark(ticket:string){
    retry.hidden=true;status.textContent=tr('Wird als gelesen markiert …','Marking as read …');
    try{const r=await post('mark',ticket);if(!d.open)return;
      if(r.ok){status.textContent=tr('Als gelesen markiert.','Marked as read.');next.hidden=false;}
      else{status.textContent=errorText(r.error);retry.hidden=false;retry.onclick=()=>void mark(ticket);}
    }catch{status.textContent=errorText();retry.hidden=false;retry.onclick=()=>void mark(ticket);}
  }
  async function load(){
    retry.hidden=true;next.hidden=true;status.textContent='';subject.textContent='';meta.textContent='';content.textContent=tr('E-Mail wird geladen …','Loading email …');
    try{const r=await post('open');if(!d.open)return;if(!r.ok||!r.ticket){content.textContent=errorText(r.error);return;}
      subject.textContent=r.subject||tr('(Kein Betreff)','(No subject)');
      meta.textContent=[r.from,r.date].filter(Boolean).join(' · ');
      content.textContent=(r.text??'')+(r.truncated?'\n\n'+tr('[Vorschau gekürzt]','[Preview shortened]'):'');
      content.scrollTop=0;
      const ticket=r.ticket;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(d.open&&document.visibilityState==='visible')void mark(ticket);else if(d.open){retry.hidden=false;retry.onclick=()=>void mark(ticket);}}));
    }catch{content.textContent=errorText();}
  }
  next.onclick=()=>void load();void load();
}
