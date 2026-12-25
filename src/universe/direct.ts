import type {GraphState} from '../core/model.ts';
import {tr as translate} from '../core/i18n.ts';
type Msg={id:string;text:string;at:string;mine:boolean;branch?:string;bot?:boolean};
type Peer={english?:boolean;peer:string;name:string;branches?:Msg[];messages:Msg[];canSend:boolean};
let current:{stateOf:(id:string)=>{unread:number}|null;openFor:(id:string,b:HTMLButtonElement)=>boolean}|undefined;
/** for the button row at a contact (mark.ts); safe before directChat() has run */
export const dmState=(nodeId:string)=>current?.stateOf(nodeId)??null;
export const dmOpen=(nodeId:string,b:HTMLButtonElement)=>current?.openFor(nodeId,b)??false;
export function directChat(onPeers:()=>void=()=>{}){
 let english=false;
 const tr=(de:string,en:string)=>english?en:translate(de,en);
 const css=document.createElement('style');
 css.textContent=`
 .dm-pin,.dm-box{font:14px/1.45 system-ui;color:#f4fbff;background:#0a1a2dfa;border:1px solid #78e6ff80;box-shadow:0 6px 26px #0008;border-radius:18px}
 .dm-pin{position:fixed;z-index:16;padding:7px 12px;cursor:pointer;pointer-events:auto;transform:translate(-50%,-100%);white-space:nowrap;max-width:180px;overflow:hidden;text-overflow:ellipsis}
 .dm-pin[data-new=yes]{background:#a9f3ff;color:#052235;box-shadow:0 0 20px #64dcff66}
 .dm-box{position:fixed;margin:0;padding:14px;width:min(370px,calc(100vw - 24px));max-width:none;box-sizing:border-box;max-height:85dvh}
 .dm-box[open]{display:flex;flex-direction:column;gap:10px}
 .dm-box::backdrop{background:#010a1844}
 .dm-box header,.dm-box footer{display:flex;align-items:center;gap:7px}
 .dm-box strong{flex:1;overflow-wrap:anywhere}
 .dm-box button{cursor:pointer;background:#163858;color:white;border:1px solid #87c6db55;border-radius:14px;padding:8px 11px;font:inherit}
 .dm-box footer button{background:#a9f3ff;color:#052235}
 .dm-box button:disabled{opacity:.55}
 .dm-box section{overflow:auto;max-height:42dvh;min-height:60px}
 .dm-box article{padding:10px 12px;border-radius:15px 15px 15px 3px;background:#1a304a;max-width:85%;margin:7px 0;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}
 .dm-box article.mine{background:#125062;margin-left:auto;border-radius:15px 15px 3px}
 .dm-box small{display:block;color:#bce6f6;font-size:11px;margin-bottom:4px}
 .dm-box textarea{font:inherit;background:#051320;border:1px solid #7fa8bd;border-radius:12px;padding:9px;color:white;min-width:0;flex:1;resize:none;user-select:text}
 #dm-inbox{color:#def7ff;background:#0a1a2ded;border:1px solid #78e6ff80;border-radius:20px;padding:6px 12px;cursor:pointer}
 #dm-inbox[data-new=yes]{background:#a9f3ff;color:#052235}
 .dm-box article[data-state=new]{border-left:3px solid #a9f3ff}
 .dm-box output{font-size:12px;color:#bce6f6}
 `;
 document.head.append(css);
 const box=document.createElement('dialog');box.className='dm-box';
 box.innerHTML='<header><strong id="dm-name"></strong><button></button><button>×</button></header><section></section><footer><textarea rows="2" maxlength="8000"></textarea><button></button></footer><output role="status"></output>';
 document.body.append(box);box.setAttribute('aria-labelledby','dm-name');
 const [sound,close,send]=box.querySelectorAll('button'),input=box.querySelector('textarea')!,list=box.querySelector('section')!,status=box.querySelector('output')!;
 close.ariaLabel=tr('Schließen','Close');close.onclick=()=>box.close();
 input.placeholder=tr('Direktnachricht','Direct message');input.ariaLabel=input.placeholder;send.textContent=tr('Senden','Send');
 for(const ev of ['keydown','keyup','pointerdown','wheel'])box.addEventListener(ev,e=>e.stopPropagation());
 let audio:AudioContext|undefined;
 function unlock(){try{audio??=new AudioContext();void audio.resume().catch(()=>{});}catch{}}
 for(const e of ['pointerdown','keydown'])window.addEventListener(e,unlock,{capture:true,once:true});
 function chime(){
  if(!audio||audio.state!=='running'||localStorage.dmMute==='1')return;
  for(const [delta,hz] of [[0,880],[.155,1318.51]]) {
   const o=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+delta;
   o.frequency.value=hz;gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.043,t+.009);
   gain.gain.exponentialRampToValueAtTime(.0001,t+.72);o.connect(gain).connect(audio.destination);o.start(t);o.stop(t+.75);
  }
 }
 function tone(){sound.textContent=localStorage.dmMute==='1'?tr('Ton aus','Muted'):tr('Ton an','Sound on');sound.setAttribute('aria-pressed',String(localStorage.dmMute!=='1'))}
 tone();sound.onclick=()=>{localStorage.dmMute=localStorage.dmMute==='1'?'0':'1';tone();unlock();chime()};
 const pins=new Map<string,HTMLButtonElement>(),drafts=new Map<string,string>();
 let peers:Peer[]=[],graph:GraphState|undefined,active='',last='',pending=false,busy=false;
 const inbox=document.createElement('button');inbox.id='dm-inbox';inbox.hidden=true;
 document.querySelector('#top')?.prepend(inbox);
 const menu=document.createElement('dialog');menu.className='dm-box';document.body.append(menu);
 menu.ariaLabel=tr('Nachrichten','Messages');
 inbox.onclick=()=>{if(peers.length===1)open(peers[0],inbox);else menu.showModal()};
 const incoming=(p:Peer)=>p.messages.filter(m=>!m.mine);
 const prefix=(p:Peer)=>'dm-v2-'+p.peer+':';
 const state=(p:Peer,m:Msg)=>localStorage.getItem(prefix(p)+m.id)??'new';
 const unread=(p:Peer)=>incoming(p).filter(m=>state(p,m)==='new').length;
 function migrate(p:Peer){
  const k=prefix(p);
  if(localStorage.getItem(k))return;
  const items=incoming(p),marker=localStorage.getItem('dm-seen-'+p.peer);
  const pos=items.findIndex(m=>m.id===marker);
  items.forEach((m,i)=>{
   if(i<=pos)localStorage.setItem(k+m.id,'seen');
   else if(pos<0&&m.branch)localStorage.setItem(k+m.id,'history');
  });
  localStorage.setItem(k,'1');
 }
 function visibleRows(){
  if(!box.open||document.hidden||!document.hasFocus())return;
  const p=peers.find(x=>x.peer===active);if(!p)return;
  const clip=list.getBoundingClientRect();let changed=false;
  for(const row of list.querySelectorAll<HTMLElement>('article[data-id]')){
   const r=row.getBoundingClientRect();
   if(Math.min(clip.bottom,innerHeight,r.bottom)-Math.max(clip.top,0,r.top)<Math.min(clip.height*.65,r.height*.85))continue;
   if(row.dataset.state==='seen')continue;
   localStorage.setItem(prefix(p)+row.dataset.id,'seen');row.dataset.state='seen';changed=true;
  }
  if(changed)refresh();
 }
 let timer=0;
 function checkRows(){clearTimeout(timer);timer=window.setTimeout(visibleRows,550)}
 list.onscroll=checkRows;window.addEventListener('focus',checkRows);
 window.addEventListener('storage',e=>{if(e.key?.startsWith('dm-v2-'))refresh()});
  function render(p:Peer){
  const key=JSON.stringify(p.messages);
  if(key!==last){
   const follow=!last||list.scrollHeight-list.clientHeight-list.scrollTop<24;
   const anchor=Array.from(list.querySelectorAll('article')).find(r=>r.getBoundingClientRect().bottom>list.getBoundingClientRect().top);
   const offset=anchor?.getBoundingClientRect().top;
   last=key;list.replaceChildren();
   if(!p.messages.length)list.textContent=tr('Noch keine Nachrichten','No messages yet');
   for(const m of p.messages){
    const row=document.createElement('article'),label=document.createElement('small');
    const author=m.mine?tr('Du','You'):p.name;
    const channel=m.branch?m.branch:tr('Direkt','Direct');
    label.textContent=(m.bot?author+' · Bot':author)+' · '+channel+' · '+new Date(m.at).toLocaleString();
    row.dataset.key=m.id;
    if(!m.mine){
     row.dataset.id=m.id;row.dataset.state=state(p,m);
     if(row.dataset.state==='history')label.textContent+=' · '+tr('Alter Verlauf','History');
    }
    if(m.mine)row.className='mine';
    row.append(label,document.createTextNode(m.text));list.append(row);
   }
   const replacement=anchor&&Array.from(list.querySelectorAll('article')).find(r=>r.dataset.key===anchor.dataset.key);
   if(follow)list.scrollTop=list.scrollHeight;
   else if(replacement&&offset!==undefined)list.scrollTop+=replacement.getBoundingClientRect().top-offset;
   checkRows();
  }

  send.disabled=pending||!p.canSend;
  if(!p.canSend)status.textContent=tr('Die andere Seite muss zuerst eine Direktnachricht senden.','Waiting for the other side to start the chat.');
 }
 box.onclose=()=>{drafts.set(active,input.value);active='';english=false;refresh()};
 function open(p:Peer,b:HTMLButtonElement){
  english=!!p.english;tone();input.placeholder=tr('Direktnachricht','Direct message');input.ariaLabel=input.placeholder;
  send.textContent=tr('Senden','Send');close.ariaLabel=tr('Schließen','Close');
  active=p.peer;last='';status.textContent='';input.value=drafts.get(active)??'';
  box.querySelector('strong')!.textContent='Mind · '+p.name;
  box.showModal();render(p);
  list.querySelector('article[data-state=new]')?.scrollIntoView({block:'start'});
  const rect=b.getBoundingClientRect();
  box.style.left=Math.max(10,Math.min(innerWidth-box.offsetWidth-10,rect.x+rect.width/2-box.offsetWidth/2))+'px';
  box.style.top=Math.max(10,Math.min(innerHeight-box.offsetHeight-10,rect.bottom+6))+'px';
  input.focus();refresh();
 }
 /** the one map node that stands for this peer (linked by peerId, else by a unique name); '' if none or ambiguous */
 function nodeOf(p:Peer){
  if(!graph)return '';
  const links=graph.nodes.filter(n=>n.connectionMind?.peerId===p.peer);
  const match=links.length?links:graph.nodes.filter(n=>!n.connectionMind?.peerId&&n.connectionMind?.name===p.name);
  return match.length===1&&(links.length||peers.filter(x=>x.name===p.name).length===1)?match[0].id:'';
 }
 /** is this contact a connected Mind, and how many messages are unread? */
 function stateOf(nodeId:string){const p=peers.find(x=>nodeOf(x)===nodeId);return p?{unread:unread(p)}:null}
 function openFor(nodeId:string,b:HTMLButtonElement){const p=peers.find(x=>nodeOf(x)===nodeId);if(!p)return false;open(p,b);return true}
 let shownKey='';
 function refresh(){
  if(!graph)return;
  const keep=new Set<string>();
  const total=peers.reduce((sum,p)=>sum+unread(p),0);
  inbox.hidden=false;inbox.dataset.new=total?'yes':'no';
  inbox.textContent=tr('Nachrichten','Messages')+(total?' · '+total:'');
  const menuKey=JSON.stringify(peers.map(p=>[p.peer,p.name,unread(p)]));
  if(menu.dataset.key!==menuKey){
   menu.dataset.key=menuKey;menu.replaceChildren();
   const done=document.createElement('button');done.textContent=tr('Schließen','Close');done.onclick=()=>menu.close();menu.append(done);
   if(!peers.length)menu.append(document.createTextNode(tr('Noch keine gemeinsamen Äste verbunden.','No shared branches connected yet.')));
   for(const p of peers){
    const button=document.createElement('button');button.textContent=p.name+' · '+unread(p);
    button.onclick=()=>{menu.close();const current=peers.find(q=>q.peer===p.peer);if(current)open(current,inbox)};
    menu.append(button);
   }
  }
  for(const p of peers){
   const id=nodeOf(p);
   if(active===p.peer)render(p);
   const count=unread(p);
   
   keep.add(p.peer);
   let b=pins.get(p.peer);
   if(!b){b=document.createElement('button');b.className='dm-pin';b.hidden=true;pins.set(p.peer,b);document.body.append(b)}
   b.dataset.id=id;b.dataset.new=count?'yes':'no';b.textContent='◌ '+p.name+(count?' · '+count:'');
   b.ariaLabel='Mind · '+p.name+' · '+count+tr(' ungelesen',' unread');
   b.onclick=e=>{e.stopPropagation();open(p,b!)};
  }
  for(const [k,b] of pins)if(!keep.has(k)){b.remove();pins.delete(k)}
  if(active&&!keep.has(active))box.close();
  if(shownKey!==menuKey){shownKey=menuKey;onPeers()}
 }
 async function poll(){
  if(busy||!graph)return;
  busy=true;
  try{
   const r=await fetch('/api/direct',{cache:'no-store',signal:AbortSignal.timeout(6000)});
   if(!r.ok)throw Error();
   const next:Peer[]=await r.json();
   let ring=false;
   for(const p of next){
    const combined=[...(p.branches??[]),...p.messages];
    p.messages=[...new Map(combined.map(m=>[m.mine+':'+m.id,m])).values()]
      .sort((a,b)=>Date.parse(a.at)-Date.parse(b.at)||a.id.localeCompare(b.id));
    migrate(p);
    const prior=peers.find(x=>x.peer===p.peer);
    const known=new Set(prior&&incoming(prior).map(m=>m.id));
    if(prior&&incoming(p).some(m=>!known.has(m.id)&&state(p,m)==='new'))ring=true;
   }
   peers=next;refresh();if(ring)chime();
  }catch{if(active)status.textContent=tr('Verbindung unterbrochen','Connection lost')}
  finally{busy=false}
 }
 send.onclick=async()=>{
  const text=input.value.trim(),peer=active;if(!text||pending||send.disabled)return;
  pending=true;send.disabled=true;input.disabled=true;status.textContent='…';
  try{
   const r=await fetch('/api/direct',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({peer,text})});
   if(!r.ok)throw Error();
   const {online}=await r.json();drafts.delete(peer);
   if(active===peer){input.value='';status.textContent=online?tr('Gesendet','Sent'):tr('Beim Hub hinterlegt','Queued at hub')}
   await poll();
  }catch{if(active===peer)status.textContent=tr('Versand unbestätigt. Verlauf prüfen.','Send unconfirmed. Check history.')}
  finally{pending=false;input.disabled=false;refresh();if(active===peer)input.focus()}
 };
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send.click()}};
 setInterval(poll,5000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){checkRows();void poll()}});
 current={stateOf,openFor};
 return {sync(s:GraphState){graph=s;void poll()},place(index:(id:string)=>number|undefined,screen:Float32Array,w:number,h:number,near:number,selected:number){
  let fallback=0;
  for(const b of pins.values()){
   const i=index(b.dataset.id!),j=(i??-1)*4;
   const visible=i!==undefined&&screen[j+2]>near&&screen[j]>=0&&screen[j]<=w&&screen[j+1]>=0&&screen[j+1]<=h;
   const unread=b.dataset.new==='yes';
   b.hidden=!unread&&(!visible||i!==selected);
   if(b.hidden||b.matches(':hover,:active,:focus-visible'))continue;
   const left=(visible?Math.max(92,Math.min(w-92,screen[j])):w-98);
   const top=(visible?Math.max(80,Math.min(h-70,screen[j+1]-Math.min(screen[j+3],100)-18)):120+44*fallback++);
   if(!b.style.left||Math.abs(parseFloat(b.style.left)-left)>5||Math.abs(parseFloat(b.style.top)-top)>5){
    b.style.left=left+'px';b.style.top=top+'px';
   }
  }
 }};
}
