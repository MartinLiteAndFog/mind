// Read-only Mind workbench. Personal checklist is local to this browser, never a Mind status or approval.
const KEY='mind-city.quant-workbench.v1';
export function createQuantWorkbench({panel,getNode,getChildren,getParent,getDecisions,getReadState,onOpen}){
 const el=id=>panel.querySelector('#'+id),make=(tag,cls='',text='')=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
 let id=null,tab='overview',storageOK=true,checks={},notes={};
 try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}');checks=saved.checks||{};notes=saved.notes||{}}catch{storageOK=false}
 const list=el('quantChildren'),content=el('quantContent');
 const timestamp=t=>typeof t==='string'&&t?new Date(t).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'}):'nicht erfasst';
 const num=(v,d=2)=>Number.isFinite(v)?v.toLocaleString('de-DE',{maximumFractionDigits:d}):'—';
 function persist(){try{localStorage.setItem(KEY,JSON.stringify({checks,notes}));storageOK=true}catch{storageOK=false}el('quantLocalStatus').textContent=storageOK?'Nur lokal in diesem Browser gespeichert.':'Lokaler Speicher nicht verfügbar; Änderungen nur in dieser Sitzung.'}
 const section=(title,body)=>{const s=make('section','qw-section');s.append(make('h3','',title));if(typeof body==='string')s.append(make('div','qw-prose',body));else if(body)s.append(body);content.append(s);return s};
 const nodeButton=n=>{const b=make('button','qw-child',n.title);b.dataset.nodeId=n.id;b.onclick=()=>open(n.id);if(n.blocker)b.append(make('span','qw-flag','Blocker'));return b};
 function render(){
  const n=getNode(id);if(!n){panel.hidden=true;return}
  el('quantNodeTitle').textContent=n.title;
  const state=getReadState(),children=getChildren(id),p=getParent(id);
  el('quantNodeText').textContent=(n.type||'Mind-Knoten')+' · '+children.length+' direkte Unterknoten';
  el('quantDataStatus').textContent=state.ok?'Mind gelesen: '+timestamp(state.at):'Mind offline · zuletzt gelesener Stand '+timestamp(state.at);
  el('quantBack').hidden=!p;el('quantBack').onclick=()=>open(p.id);
  el('quantNodeOpen').onclick=()=>onOpen(id);
  el('quantBreadcrumb').replaceChildren();const trail=[];let cur=n;const seen=new Set();while(cur&&!seen.has(cur.id)){seen.add(cur.id);trail.unshift(cur);cur=getParent(cur.id)}for(const v of trail){const b=make('button','qw-crumb',v.title);b.onclick=()=>open(v.id);el('quantBreadcrumb').append(b)}
  for(const b of panel.querySelectorAll('[data-qw-tab]')){const active=b.dataset.qwTab===tab;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active))}
  list.replaceChildren();for(const child of children)list.append(nodeButton(child));el('quantChildrenHeading').hidden=!children.length;
  content.replaceChildren();content.scrollTop=0;
  if(tab==='overview'){
   if(n.blocker?.text)section('Offener Blocker',n.blocker.text);
   section('Zusammenfassung',n.summary||'Keine Zusammenfassung in Mind hinterlegt.');
   if(n.okNext?.text)section('Nächstes OK · nur Anzeige',n.okNext.text);
   if(n.lastWorkedAt)section('Letzte Bearbeitung',timestamp(n.lastWorkedAt));
   if(n.instruction?.text){const d=make('details');d.append(make('summary','','Arbeitsanweisung'),make('div','qw-prose',n.instruction.text));section('Auftrag',d)}
  }else if(tab==='tasks'){
   const tasks=[...(Array.isArray(n.todos?.pos)?n.todos.pos:[]).map(t=>({t,kind:'Hebel'})),...(Array.isArray(n.todos?.neg)?n.todos.neg:[]).map(t=>({t,kind:'Risiko'})),...(Array.isArray(n.openPoints)?n.openPoints:[]).map(t=>({t,kind:'Offen'}))].filter(x=>typeof x.t==='string');
   if(n.blocker?.text)section('Blocker · keine Freigabe erteilen',n.blocker.text);
   const ul=make('div','qw-tasks');
   const unique=new Set();
   for(const {t,kind} of tasks){const key=id+'|'+kind+'|'+t;if(unique.has(key))continue;unique.add(key);const label=make('label','qw-task'),c=make('input');c.type='checkbox';c.checked=!!checks[key];c.setAttribute('aria-label',kind+': '+t);const words=make('span');words.append(make('small','',kind),make('span','',t));label.append(c,words);c.onchange=()=>{if(c.checked)checks[key]=true;else delete checks[key];persist()};ul.append(label)}
   section('Arbeitsliste · persönliche Markierungen',tasks.length?ul:'Keine Aufgaben oder offenen Punkte hinterlegt.');
   if(n.todos?.at)section('Aufgabenstand',timestamp(n.todos.at));
   const textarea=make('textarea','qw-notes');textarea.id='quantNotes';textarea.placeholder='Eigene Arbeitsnotiz für diesen Knoten …';textarea.value=notes[id]||'';textarea.setAttribute('aria-label','Lokale Arbeitsnotiz');textarea.oninput=()=>{notes[id]=textarea.value;persist()};section('Eigene Notizen · lokal',textarea);
   const status=make('p','qw-caption',storageOK?'Nur lokal in diesem Browser gespeichert.':'Lokaler Speicher nicht verfügbar.');status.id='quantLocalStatus';content.append(status);
  }else if(tab==='strategies'){
   const nodes=[n,...children].filter(v=>v.best?.top);
   if(!nodes.length)section('Erfasste Beststände','Kein Beststand für diesen Knoten oder seine direkten Unterknoten hinterlegt.');
   else{
    section('Dokumentierte Beststände','Werte aus Mind, nicht neu berechnet oder unabhängig validiert. Unterschiedliche Testzeiträume, Einsatzgrößen und Einheiten sind nicht direkt vergleichbar. „Vorwärts“ ist der gespeicherte Status, kein eigener Nachweis.');
    for(const v of nodes){
     const rows=[v.best.top,...(Array.isArray(v.best.runners)?v.best.runners:[])].filter(x=>x&&typeof x.name==='string');
     const wrap=make('div','qw-strategies');wrap.append(make('p','qw-caption','Stand: '+timestamp(v.best.at)));
     for(const [i,r] of rows.entries()){
      const card=make('article','qw-result');card.append(make('small','qw-caption',i?'Weitere Variante':'Erfasster Beststand'),make('h4','',r.name));
      const stats=make('div','qw-stats');
      for(const [k,val] of [['Ergebnis',num(r.profitEur)+(Number.isFinite(r.profitEur)?' '+(r.unit||'EUR'):'')],['Max. Drawdown',num(r.maxDdPct)+(Number.isFinite(r.maxDdPct)?' %':'')],['Sharpe',num(r.sharpe)]]){const a=make('div');a.append(make('small','',k),make('strong','',val));stats.append(a)}
      card.append(stats,make('div','qw-caption','Vorwärts (Mind): '+(r.forward||'nicht erfasst')));if(r.basis)card.append(make('div','qw-prose',r.basis));wrap.append(card);
     }
     section(v.title,wrap);
    }
   }
  }else{
   const decisions=getDecisions(id);
   if(!decisions.length)section('Entscheidungen','Keine direkten Entscheidungen für diesen Knoten erfasst.');
   for(const d of decisions){const a=make('div');a.append(make('p','qw-caption',(d.kind||'Entscheidung')+' · '+timestamp(d.date)),make('div','qw-prose',d.content||''));if(d.rationale){const details=make('details');details.append(make('summary','','Begründung'),make('div','qw-prose',d.rationale));a.append(details)}section(d.id||'Entscheidung',a)}
  }
 }
 function open(nodeId){if(!getNode(nodeId))return false;if(id!==nodeId){id=nodeId;tab='overview'}panel.hidden=false;render();return true}
 for(const b of panel.querySelectorAll('[data-qw-tab]'))b.onclick=()=>{tab=b.dataset.qwTab;render()};
 el('quantNodeClose').onclick=()=>{panel.hidden=true};
 return {open,refresh(){if(panel.hidden||!id)return;if(!getNode(id)){panel.hidden=true;id=null;return}if(document.activeElement?.id==='quantNotes')return;const top=panel.scrollTop;render();panel.scrollTop=top},get selected(){return id}};
}

