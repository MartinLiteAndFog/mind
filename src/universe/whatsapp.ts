// Only counts keyed by local node id; no chat content or names fetched.
import './lang.ts';
import { tr } from '../core/i18n.ts';
import { replaceUnread } from './message-status.ts';
let unread:Record<string,number>={};
let connected=false;
export const waCount=(id:string)=>unread[id]??0;
export const waConnected=()=>connected;
export function waBadge(id:string):HTMLElement|null{
  const count=waCount(id);if(!count)return null;
  const e=document.createElement('span');e.className='mind-wa-badge';e.title=count+tr(' ungelesene WhatsApp-Nachrichten (sichtbare Chatliste)',' unread WhatsApp messages (visible chat list)');
  e.style.cssText='display:inline-flex;align-items:center;gap:3px;margin-left:5px;color:#fff;background:#16884c;border-radius:9px;padding:1px 5px;font:600 10px/14px system-ui;vertical-align:middle';
  e.innerHTML='<svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 3a7 7 0 0 0-6 10.5L3 17l3.5-.9A7 7 0 1 0 10 3z"/><path d="M7 6.8c-2 2 3.8 7.8 6 5.8l-1.6-1.5-1.1.6-2-2 .6-1.2z"/></svg>';e.append(String(count));return e;
}
let started=false;
export function startWhatsAppStatus(){
  if(started)return;started=true;
  async function read(){try{const r=await fetch('/api/whatsapp/unread',{cache:'no-store'});if(!r.ok)throw Error();const data=await r.json();connected=!!data.connected;unread=connected?data.unread??{}:{};}catch{connected=false;unread={};}finally{replaceUnread('whatsapp',unread);}}
  void read();setInterval(()=>void read(),8000);
}

// The real conversation stays in WhatsApp Web (including photos and attachments).
// Open only on an explicit click, never send a message or import the conversation.
export function waChatUrl(phone:string):string|null{
  const digits=phone.replace(/\D/g,'').replace(/^00/,'');
  return /^[1-9]\d{6,14}$/.test(digits)?'https://web.whatsapp.com/send?phone='+digits:null;
}
let activeCard:{id:string;phone:string;box:HTMLElement}|null=null;
export function clearWaChatCard(){activeCard=null;}
export function waChatCard(phone:string|undefined,id:string,name:string):HTMLElement|null{
  if(!phone){activeCard=null;return null;}
  if(activeCard?.id===id&&activeCard.phone===phone)return activeCard.box;
  const url=waChatUrl(phone);if(!url)return null;
  const box=document.createElement('div');
  box.className='mind-wa-chat-card';
  box.style.cssText='display:flex;flex-direction:column;gap:7px;margin:12px 0;padding:10px 0;border-top:1px solid rgba(127,160,175,.22)';
  const label=document.createElement('div');label.textContent='WhatsApp';label.style.cssText='font-size:12px;font-weight:600;color:#81dba4';
  const number=document.createElement('span');number.textContent=phone;number.style.cssText='font-size:12px;opacity:.85';label.append(' · ',number);
  const a=document.createElement('a');a.textContent=tr('Chat und Bilder öffnen','Open chat and pictures');a.href=url;a.target='_blank';a.rel='noopener noreferrer';
  a.style.cssText='display:block;text-align:center;padding:9px 10px;border:1px solid rgba(79,192,132,.5);border-radius:8px;color:#a6eac0;text-decoration:none;background:rgba(22,136,76,.10);font-size:12px';
  a.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    const width=Math.min(560,Math.max(320,screen.availWidth*.42)),height=Math.max(480,screen.availHeight-80);
    window.open(url,'_blank','popup,noopener,noreferrer,width='+Math.round(width)+',height='+height+',left='+Math.max(0,Math.round(screen.availWidth-width))+',top=32');
  });
  const note=document.createElement('div');note.textContent=(waConnected()?tr('Lokale Brücke verbunden. ','Local bridge connected. '):tr('Lokale Brücke nicht verbunden. WhatsApp Web in Chrome öffnen. ','Local bridge disconnected. Open WhatsApp Web in Chrome. '))+tr('Vorschau nur auf Abruf. Keine dauerhafte Speicherung.','Preview only on request. Nothing is stored permanently.');note.style.cssText='font-size:11px;opacity:.66;line-height:1.4';
  const badge=waBadge(id);if(badge)label.append(badge);
  const preview=document.createElement('button');preview.type='button';preview.textContent=tr('Chat hier anzeigen','Show the chat here');preview.dataset.mindWaPreview='1';preview.dataset.phone=url.split('phone=')[1];preview.dataset.name=name;preview.style.cssText='width:100%;padding:8px;border:1px solid rgba(79,192,132,.35);border-radius:8px;color:#a6eac0;background:transparent;cursor:pointer;font-size:12px';
  const panel=document.createElement('div');panel.className='mind-wa-preview-content';panel.hidden=true;panel.style.cssText='display:flex;flex-direction:column;gap:7px;max-height:48vh;overflow:auto;overscroll-behavior:contain;color:var(--text);font-size:12px;line-height:1.4';panel.style.setProperty('display','none');
  preview.addEventListener('click',async()=>{
    panel.hidden=false;panel.style.display='flex';preview.disabled=true;panel.textContent=tr('WhatsApp-Vorschau wird angefragt …','Requesting WhatsApp preview …');
    const post=async(action:string,b:object)=>{const r=await fetch('/api/whatsapp/preview/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b),cache:'no-store'});if(!r.ok)throw Error(tr('Anfrage fehlgeschlagen','Request failed'));return r.json();};
    try{
      const {ticket}=await post('request',{id});
      for(let i=0;i<22;i++){
        await new Promise(r=>setTimeout(r,2000));
        if(activeCard?.id!==id)return;
        const r=await post('poll',{ticket});
        if(r.state==='pending')continue;
        if(r.state!=='done'||!r.result?.ok){panel.textContent=r.result?.reason??tr('Keine Antwort der Erweiterung. WhatsApp Web öffnen und Erweiterung neu laden.','No answer from the extension. Open WhatsApp Web and reload the extension.');return;}
        panel.replaceChildren();
        const info=document.createElement('small');info.textContent=tr('Sichtbarer Chat · lokale Momentaufnahme','Visible chat · local snapshot');panel.append(info);
        for(const m of r.result.messages??[]){
          const bubble=document.createElement('div');bubble.style.cssText='max-width:90%;padding:8px 10px;border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere;align-self:'+(m.out?'flex-end;background:#164734':'flex-start;background:rgba(140,160,180,.14)');
          bubble.append(document.createTextNode(m.text??''));
          for(const data of m.images??[]){if(typeof data!=='string'||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(data))continue;const img=document.createElement('img');img.src=data;img.alt=tr('WhatsApp-Bildvorschau','WhatsApp picture preview');img.style.cssText='display:block;max-width:100%;border-radius:8px;margin-top:5px';bubble.append(img);}
          panel.append(bubble);
        }
        return;
      }
      panel.textContent=tr('Keine Antwort. Bitte die Chrome-Erweiterung aktualisieren und den Chat in WhatsApp Web öffnen.','No answer. Please update the Chrome extension and open the chat in WhatsApp Web.');
    }catch{panel.textContent=tr('Vorschau nicht erreichbar. Mind-Server oder Chrome-Erweiterung prüfen.','Preview not reachable. Check the Mind server or the Chrome extension.');}finally{preview.disabled=false;}
  });
  box.append(label,a,preview,panel,note);activeCard={id,phone,box};return box;
}

