import './lang.ts';
import { tr } from '../core/i18n.ts';
import type { GraphNode, GraphState } from '../core/model.ts';
export function personBio(n:GraphNode):HTMLElement|null{
  const p=n.connectionProfile;
  if(!p?.headline&&!p?.bio)return null;
  const box=document.createElement('div');box.className='person-bio';box.style.cssText='font-size:13px;line-height:1.55;margin:10px 0';
  if(p.headline){const h=document.createElement('strong');h.textContent=p.headline;box.append(h);}
  if(p.bio){const body=document.createElement('p');body.textContent=p.bio;body.style.cssText='margin:5px 0;opacity:.85';box.append(body);}
  return box;
}
export function personFriends(s:GraphState|null,id:string,open:(id:string)=>void):HTMLElement|null{
  if(!s)return null;
  // A direct FRIEND edge documents a friendship; owner-relative closeness cannot rank another person's friends.
  const ids=new Set(s.edges.filter(e=>!e.primary&&e.type==='FRIEND'&&(e.from===id||e.to===id)).map(e=>e.from===id?e.to:e.from));
  const friends=s.nodes.filter(n=>ids.has(n.id)&&(n.type==='Person'||n.id==='owner')).sort((a,b)=>a.title.localeCompare(b.title,tr('de','en'))).slice(0,3);
  const box=document.createElement('div');box.className='kids person-friends';box.style.cssText='margin:10px 0;opacity:1;font-size:12px;line-height:1.6';
  const label=document.createElement('strong');label.textContent=tr('Freunde · Nähe noch offen','Friends · closeness still open');box.append(label);
  if(!friends.length){const p=document.createElement('div');p.textContent=tr('Engste Freunde noch nicht bestätigt.','Closest friends not confirmed yet.');p.style.opacity='.65';box.append(p);}
  for(const n of friends){const b=document.createElement('button');b.type='button';b.textContent=n.title;b.style.cssText='display:block;background:none;border:0;color:var(--accent);padding:3px 0;cursor:pointer;text-align:left;font:inherit';b.onclick=()=>open(n.id);box.append(b);}
  return box;
}
