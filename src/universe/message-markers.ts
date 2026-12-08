import {openEmailPreview} from './email-preview.ts';
import { tr } from '../core/i18n.ts';
import { unreadChannels, type MessageChannel } from './message-status.ts';
type Point={id:string;name:string;x:number;y:number;radius:number;visible:boolean};
const icon=(path:string)=>'<svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">'+path+'</svg>';
const styles:Record<MessageChannel,{name:string;bg:string;edge:string;icon:string}>={
  whatsapp:{name:'WhatsApp',bg:'#16884c',edge:'#9de8ad',icon:icon('<path d="M10 3a7 7 0 0 0-6 10.5L3 17l3.5-.9A7 7 0 1 0 10 3z"/><path d="M7 6.8c-2 2 3.8 7.8 6 5.8l-1.6-1.5-1.1.6-2-2 .6-1.2z"/>')},
  email:{name:'E-Mail',bg:'#53637e',edge:'#c5d6ef',icon:icon('<rect x="2.5" y="4.5" width="15" height="11" rx="1.5"/><path d="m3 5.5 7 5.2 7-5.2"/>')},
  telegram:{name:'Telegram',bg:'#247ea7',edge:'#a1dfff',icon:icon('<path fill="currentColor" stroke="none" d="M2 9.5 17 3.8 14.1 16l-4.3-3.5-2.5 2 .3-4.2 7.1-4.5-8.8 3.5z"/>')},
  linkedin:{name:'LinkedIn',bg:'#0a66c2',edge:'#a5ceff',icon:icon('<path stroke-width="2.1" d="M5 8v7m4-7v7m0-4.5c0-3.4 6-3.7 6 0V15"/><circle fill="currentColor" stroke="none" cx="5" cy="5" r="1.2"/>')}
};
export function createMessageMarkers(parent:HTMLElement,select:(id:string)=>void){
  const layer=document.createElement('div');layer.className='mind-message-markers';layer.style.cssText='position:absolute;inset:0;pointer-events:none';parent.append(layer);
  const items=new Map<string,{el:HTMLButtonElement;sig:string}>();
  return (points:Point[])=>{
    const seen=new Set<string>();
    for(const p of points){
      const active=unreadChannels(p.id);
      for(const [index,{channel,count}] of active.entries()){
        const key=p.id+'|'+channel,style=styles[channel];seen.add(key);
        let item=items.get(key);
        if(!item){
          const el=document.createElement('button');el.type='button';el.className='mind-message-planet';el.dataset.channel=channel;
          el.style.cssText='position:absolute;left:0;top:0;width:16px;height:16px;padding:0;display:grid;place-items:center;border-radius:50%;border:1px solid '+style.edge+';color:white;background:'+style.bg+';pointer-events:auto;cursor:pointer;box-shadow:0 1px 5px #000a';
          el.addEventListener('pointerdown',e=>e.stopPropagation());el.addEventListener('click',e=>{e.stopPropagation();if(channel==='email')void openEmailPreview(p.id,p.name);else select(p.id);});
          layer.append(el);item={el,sig:''};items.set(key,item);
        }
        const sig=p.name+'|'+count;
        if(item.sig!==sig){
          item.sig=sig;item.el.innerHTML=style.icon;
          const desc=style.name+' · '+p.name+' · '+count+tr(' ungelesen',' unread');
          item.el.title=desc;item.el.setAttribute('aria-label',desc);
          const badge=document.createElement('span');badge.textContent=String(count);badge.style.cssText='position:absolute;left:11px;top:-6px;background:'+style.bg+';border:1px solid '+style.edge+';border-radius:8px;min-width:12px;padding:0 2px;font:600 9px/12px system-ui';item.el.append(badge);
        }
        item.el.style.display=p.visible?'grid':'none';
        if(p.visible)item.el.style.transform='translate('+Math.round(p.x-8+(index-(active.length-1)/2)*27)+'px,'+Math.round(p.y-Math.max(5,p.radius)-19)+'px)';
      }
    }
    for(const [id,item] of items)if(!seen.has(id)){item.el.remove();items.delete(id);}
  };
}
