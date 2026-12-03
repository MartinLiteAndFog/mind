// Independent local text-network prototype. Co-occurrence is not a factual relationship.
import type {GraphState,GraphNode} from './model.ts';
import {children,addChild,addCrossLink} from './graph.ts';
export const sectors=['Handwerk & Technik','Architektur & Design','Kunst & Kultur','Recht & Beratung','Business & Investment','Wissenschaft & Biotech','Gesundheit','Bildung & Sprachen','Politik & Gesellschaft','Sport & Leistungssport','Weitere / offen'];
const stop=new Set('ich du er sie es wir ihr ein eine einen einem einer der die das den dem des und oder aber ist sind war waren hat haben habe als mit von zu zum zur in im am an auf aus für bei nach über so sehr auch noch dann gerade mal hey mir mich dich sich sein seine seiner seiner ihr ihre zwei jahre year years the a an and is are was were has have had he she they with of to from for in on at as who that this not nicht kein keine keinen'.split(' '));
export function tokens(text:string){return (text.toLocaleLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}-]*/gu)??[]).filter(w=>w.length>2&&!stop.has(w)&&!/^\d+$/.test(w));}
export function topicClusters(text:string):string[][]{
 const words=tokens(text), adj=new Map<string,Map<string,number>>();
 for(let i=0;i<words.length;i++){
  const a=words[i];if(!adj.has(a))adj.set(a,new Map());
  for(let j=i+1;j<Math.min(words.length,i+4);j++){const b=words[j];if(a===b)continue;if(!adj.has(b))adj.set(b,new Map());const w=1/(j-i);for(const [x,y] of [[a,b],[b,a]])adj.get(x)!.set(y,(adj.get(x)!.get(y)??0)+w);}
 }
 // Weighted label propagation, deterministic, small corpus only. Not Louvain.
 const labels=new Map([...adj.keys()].map(k=>[k,k]));
 const order=[...adj.keys()].sort((a,b)=>adj.get(b)!.size-adj.get(a)!.size||a.localeCompare(b));
 for(let pass=0;pass<12;pass++){let moved=false;for(const a of order){const score=new Map<string,number>();for(const [b,w] of adj.get(a)!){const l=labels.get(b)!;score.set(l,(score.get(l)??0)+w);}const best=[...score].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))[0]?.[0];if(best&&best!==labels.get(a)){labels.set(a,best);moved=true;}}if(!moved)break;}
 const groups=new Map<string,string[]>();for(const a of order){const l=labels.get(a)!;groups.set(l,[...(groups.get(l)??[]),a]);}return [...groups.values()].sort((a,b)=>b.length-a.length);
}
export function people(s:GraphState){const out:GraphNode[]=[];const visit=(id:string)=>{if(['geburtstage','dienste-organisationen'].includes(id))return;const kids=children(s,id);const n=s.nodes.find(n=>n.id===id);if(n&&!n.remote&&(!kids.length||n.type==='Person'))out.push(n);kids.forEach(visit);};children(s,'netzwerken').forEach(visit);for(const n of s.nodes)if(n.remote?.network&&n.type==='Person')out.push(n);return out;}
const norm=(x:string)=>x.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase();
export function searchPeople(s:GraphState,q:string){
 const query=tokens(norm(q));if(!query.length)return [];
 return people(s).map(n=>{const terms=new Set(tokens(norm([n.title,n.summary,...(n.connectionSkills??[]).map(k=>k.label+' '+k.sector),...(n.connectionTopics??[]).map(k=>k.label)].join(' '))));const score=query.reduce((a,w)=>a+(terms.has(w)?3:[...terms].some(t=>t.startsWith(w)&&w.length>3)?1:0),0);return {id:n.id,title:n.title,score};}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title));
}
export function contactPaths(s:GraphState,from:string,to:string,maxHops=3):string[]|null{
 const q:[[string,string[]]]=[[from,[from]]];const seen=new Set([from]);
 while(q.length){const [id,path]=q.shift()!;if(id===to)return path;if(path.length>maxHops)continue;for(const e of s.edges){if(e.primary||!['FRIEND','KENNT','VATER_VON','FAMILIE','EHE','ELTERNTEIL'].includes(e.type))continue;const other=e.from===id?e.to:e.to===id?e.from:null;if(other&&!seen.has(other)){seen.add(other);q.push([other,[...path,other]]);}}}return null;
}
export function saveObservation(s:GraphState,personId:string,newName:string,raw:string,labels:string[],otherId:string,relation:string){
 if(!raw.trim())throw new Error('Text fehlt');
 const existing=people(s).filter(p=>!p.remote);let n=existing.find(p=>p.id===personId);
 if(!n){const name=newName.trim();if(!name)throw new Error('Person auswählen oder Namen angeben');const matches=existing.filter(p=>norm(p.title)===norm(name));if(matches.length)throw new Error('Name bereits vorhanden – vorhandenen Kontakt auswählen');n=addChild(s,'zuordnung-offen',name,'Person');}
 n.connectionTopics??=[];for(const label of labels.map(x=>x.trim()).filter(Boolean)){if(!n.connectionTopics.some(t=>norm(t.label)===norm(label)))n.connectionTopics.push({label,source:raw,at:new Date().toISOString()});}
 n.connectionObservations??=[];if(!n.connectionObservations.some(o=>o.text===raw))n.connectionObservations.push({text:raw,at:new Date().toISOString()});
 if(otherId&&otherId!==n.id&&existing.some(p=>p.id===otherId)&&['KENNT','VATER_VON'].includes(relation)){
  if(!s.edges.some(e=>!e.primary&&e.type===relation&&((e.from===n!.id&&e.to===otherId)||(relation==='KENNT'&&e.to===n!.id&&e.from===otherId))))addCrossLink(s,n.id,otherId,relation);
 }
 return n.id;
}

/** Explicit closeness overrides structural defaults. Indirect contacts are displayed as satellites. */
export function closeness(s:GraphState,id:string):1|2|3|4|5 {
 const n=s.nodes.find(n=>n.id===id);
 if(n?.connectionCloseness && [1,2,3,4,5].includes(n.connectionCloseness))return n.connectionCloseness;
 let cur=id;const seen=new Set<string>();
 while(!seen.has(cur)){seen.add(cur);
  if(cur==='familie')return 1;
  if(cur==='freunde')return 2;
  if(cur==='bekanntschaften')return 4;
  if(cur==='geschaeftskontakte'||cur==='zuordnung-offen')return 5;
  const parent=s.edges.find(e=>e.primary&&e.to===cur)?.from;if(!parent)break;cur=parent;
 }
 return 5;
}

// All shortest confirmed routes, bounded to prevent combinatorial explosion.
export function shortestContactRoutes(s:GraphState,from:string,to:string,limit=12,exclude?:[string,string]):string[][] {
 const adj=new Map<string,Set<string>>();
 for(const e of s.edges){if(e.primary||!['FRIEND','KENNT','VATER_VON','FAMILIE','EHE','ELTERNTEIL'].includes(e.type))continue;
  if(exclude&&exclude.includes(e.from)&&exclude.includes(e.to))continue;
  for(const [a,b] of [[e.from,e.to],[e.to,e.from]]){if(!adj.has(a))adj.set(a,new Set());adj.get(a)!.add(b);}
 }
 const dist=new Map([[from,0]]),prev=new Map<string,string[]>(),q=[from];
 for(let i=0;i<q.length;i++){const a=q[i],d=dist.get(a)!;if(dist.has(to)&&d>=dist.get(to)!)continue;
  for(const b of [...(adj.get(a)??[])].sort((a,b)=>closeness(s,a)-closeness(s,b)||a.localeCompare(b))){
   if(!dist.has(b)){dist.set(b,d+1);prev.set(b,[a]);q.push(b);}
   else if(dist.get(b)===d+1)prev.get(b)!.push(a);
  }
 }
 const out:string[][]=[];if(!dist.has(to))return out;
 const walk=(id:string,tail:string[])=>{if(out.length>=limit)return;if(id===from){out.push([from,...tail]);return;}for(const a of prev.get(id)??[])walk(a,[id,...tail]);};
 walk(to,[]);return out;
}
export function requestMatches(s:GraphState,from:string,text:string){
 const ignored=new Set('wurde wurde gerne gern mochte mochten mochte will wurde gerne kennenlernen kennen lernen treffen suche sucht jemand jemanden person kontakt brauche braucht helfen hilfe finden kann bitte deutschland deutsch deutschen deutscher deutsche deutsches'.split(' '));
 const words=[...new Set(tokens(norm(text)).filter(w=>!ignored.has(w)))];
 const matches=people(s).filter(n=>n.id!==from).map(n=>{
  // Only this person's own name, skills and topic labels, not names mentioned in biography.
  const labels=[n.title,...(n.connectionSkills??[]).map(k=>k.label),...(n.connectionTopics??[]).map(k=>k.label)];
  const matches=(label:string,w:string)=>tokens(norm(label)).some(t=>t===w||(w.length>=5&&(t.startsWith(w)||w.startsWith(t)&&t.length>=5)));
  const hits=words.filter(w=>labels.some(label=>matches(label,w)));
  const matchedLabels=[...new Set(labels.filter(label=>words.some(w=>matches(label,w))))];
  const paths=hits.length?shortestContactRoutes(s,from,n.id):[];
  return {id:n.id,title:n.title,score:hits.length,paths,matchedLabels};
 }).filter(n=>n.score>0);
 // Prefer matching all query terms, then shortest reachability; do not invent paths.
 return matches.sort((a,b)=>b.score-a.score||(a.paths[0]?.length??Infinity)-(b.paths[0]?.length??Infinity)||a.title.localeCompare(b.title)).slice(0,8);
}

// Bounded alternatives: equal-length routes first, then shortest detours found by omitting one main-path edge.
export function contactRouteOptions(s:GraphState,from:string,to:string){
 const shortest=shortestContactRoutes(s,from,to,12);
 if(!shortest.length)return [];
 const main=shortest[0],seen=new Set(shortest.map(p=>p.join('|'))),detours:string[][]=[];
 for(let i=1;i<main.length;i++){
  for(const p of shortestContactRoutes(s,from,to,4,[main[i-1],main[i]])){
   const key=p.join('|');if(seen.has(key)||p.length>main.length+2)continue;
   seen.add(key);detours.push(p);
  }
 }
 return [...shortest,...detours.sort((a,b)=>a.length-b.length||a.join('|').localeCompare(b.join('|'))).slice(0,3)].slice(0,6);
}


// Explain useful relationship context, not the already visible sequence of nodes.
export function connectionExplanation(s:GraphState,from:string,to:string,routes:string[][]):string {
 if(!routes.length)return 'Für eine persönliche Vorstellung fehlt bisher eine belegte Verbindung.';
 const name=(id:string)=>s.nodes.find(n=>n.id===id)?.title??id;
 const owner=s.nodes.find(n=>n.id==='owner')?.id??'owner';
 const ownerName=name(owner);
 const mediators=[...new Set(routes.filter(p=>p.length===routes[0].length).map(p=>p[p.length-2]).filter(id=>id&&id!==from&&id!==owner))];
 const contexts=[...new Set(mediators.flatMap(id=>s.edges.filter(e=>!e.primary&&((e.from===id&&e.to===to)||(e.to===id&&e.from===to))).flatMap(e=>(e.connectionContext??[]).filter(c=>s.sources.some(src=>src.id===c.sourceId)).map(c=>c.text.trim().replace(/[.!?]+$/,'')))))];
 const labels:Record<number,string>={1:'engsten Freundes- und Familienkreis',2:'Freundeskreis',3:'lockeren Freundeskreis',4:'Bekanntenkreis',5:'geschäftlichen oder weiteren Kontaktkreis'};
 const grouped=new Map<number,string[]>();
 for(const id of mediators){
  if(!s.edges.some(e=>!e.primary&&e.type==='FRIEND'&&((e.from===owner&&e.to===id)||(e.to===owner&&e.from===id))))continue;
  const tier=closeness(s,id);if(!grouped.has(tier))grouped.set(tier,[]);grouped.get(tier)!.push(name(id));
 }
 const join=(items:string[])=>items.length>1?items.slice(0,-1).join(', ')+' und '+items[items.length-1]:items[0];
 const proximity=[...grouped].map(([tier,names])=>join(names)+(names.length>1?' gehören':' gehört')+' zu '+ownerName+'s '+labels[tier]).join('; ');
 const first=routes[0][1];
 const ask=from===to?'':first&&first!==to?'Bitte '+name(first)+' um eine persönliche Vorstellung.':'Eine persönliche Kontaktaufnahme ist möglich, sofern die Person zustimmt.';
 const sentences:string[]=[];
 if(contexts.length){sentences.push(contexts.slice(0,2).join('; ')+'.');sentences.push([proximity,proximity?ask.replace(/^Bitte /,'bitte ').replace(/[.!?]+$/,''):ask.replace(/[.!?]+$/,'')].filter(Boolean).join('; ')+'.');}
 else if(proximity){sentences.push(proximity+'.');sentences.push(ask);}
 else if(from===owner&&routes[0].length===2){sentences.push(name(to)+' gehört zu deinem '+labels[closeness(s,to)]+'.');}
 else {sentences.push('Die persönliche Nähe der vermittelnden Kontakte zum Ziel ist noch nicht genauer dokumentiert.');sentences.push(ask);}
 return sentences.filter(x=>x&&x!=='.').join(' ');
}


// Indirect network distance counts confirmed interpersonal edges, never organisational hierarchy.
export function networkDistances(s:GraphState,owner:string,previous?:Map<string,string>){
 const adj=new Map<string,string[]>();
 for(const e of s.edges){
  if(e.primary||!['FRIEND','KENNT','VATER_VON','FAMILIE','EHE','ELTERNTEIL'].includes(e.type))continue;
  for(const [a,b] of [[e.from,e.to],[e.to,e.from]]){if(!adj.has(a))adj.set(a,[]);adj.get(a)!.push(b);}
 }
 const d=new Map([[owner,0]]),q=[owner];
 for(let i=0;i<q.length;i++)for(const b of adj.get(q[i])??[])if(!d.has(b)){d.set(b,d.get(q[i])!+1);previous?.set(b,q[i]);q.push(b);}
 return d;
}
