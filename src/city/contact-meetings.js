// Symbolic meetings of actual Mind contacts. Never create or modify Mind edges.
export function contactAdjacency(people,edges){
 const ids=new Set(people.map(n=>n.id)),adj=new Map(people.map(n=>[n.id,new Set()]));
 for(const e of edges){if(e.from!==e.to&&ids.has(e.from)&&ids.has(e.to)){adj.get(e.from).add(e.to);adj.get(e.to).add(e.from)}}
 return adj;
}
export function chooseMeeting(people,adj,occupied,seen,size,hash){
 const available=people.filter(n=>!occupied.has(n.id));
 if(available.length<size)return [];
 const order=(a,b)=>Number(seen.has(a.id))-Number(seen.has(b.id))||hash(a.id)-hash(b.id);
 available.sort(order);
 const byId=new Map(available.map(n=>[n.id,n]));
 // Prefer a connected subgraph, prioritising unseen contacts. No claim of an actual meeting.
 for(const seed of available){
  const group=[seed],used=new Set([seed.id]);
  while(group.length<size){
   const neighbors=new Set(group.flatMap(n=>[...(adj.get(n.id)||[])]));
   const next=[...neighbors].filter(id=>byId.has(id)&&!used.has(id)).map(id=>byId.get(id)).sort(order)[0];
   if(!next)break;group.push(next);used.add(next.id);
  }
  if(group.length===size)return group;
 }
 return available.slice(0,size);
}
export function isLinkedMeeting(members,adj){
 if(members.length<2)return false;
 const ids=new Set(members.map(n=>n.id)),seen=new Set([members[0].id]),queue=[members[0].id];
 while(queue.length){for(const id of adj.get(queue.shift())||[])if(ids.has(id)&&!seen.has(id)){seen.add(id);queue.push(id)}}
 return seen.size===ids.size;
}

