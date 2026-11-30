import type {GraphState,GraphNode} from './model.ts';
import {ancestors,children,addChild,nodeById} from './graph.ts';
import {people} from './connections.ts';

export const NETWORK_ROOT='netzwerken';
export const NETWORK_RELATIONS=['FRIEND','KENNT','VATER_VON','FAMILIE','EHE','ELTERNTEIL','HISTORISCHE_VERMITTLUNG'];
export function ensureNetwork(s:GraphState){
 const ensure=(id:string,title:string,parent:string,plane?:number)=>{
  if(nodeById(s,id))return;
  const at=new Date().toISOString();
  s.nodes.push({id,title,type:'Thema',summary:'',openPoints:[],sourceIds:[],createdAt:at,lastWorkedAt:at,...(plane===undefined?{}:{plane})});
  s.edges.push({id:parent+'>'+id,from:parent,to:id,primary:true,type:'UNTERTHEMA',sourceIds:[]});
 };
 ensure(NETWORK_ROOT,'Network','owner',2);ensure('freunde','Friends',NETWORK_ROOT);ensure('zuordnung-offen','Other contacts',NETWORK_ROOT);
}
export function localPeople(s:GraphState){return people(s).filter(n=>!n.remote);}
export function approvedPeople(s:GraphState){return localPeople(s).filter(n=>n.connectionShare===true&&!n.private&&!ancestors(s,n.id).some(id=>nodeById(s,id)?.private));}
export function addLocalContact(s:GraphState,name:string,skill:string,sector:string,degree:1|2|3|4|5){
 ensureNetwork(s);
 const n=addChild(s,degree<=3?'freunde':'zuordnung-offen',name,'Person');
 n.connectionCloseness=degree;n.connectionSector=sector;
 if(skill)n.connectionSkills=[{sector,label:skill,source:'Owner'}];
 s.edges.push({id:'owner>'+n.id,from:'owner',to:n.id,primary:false,type:degree<=3?'FRIEND':'KENNT',sourceIds:[]});
 return n;
}
export function networkSnapshot(s:GraphState){
 const ns=approvedPeople(s),ids=new Set(ns.map(n=>n.id));ids.add('owner');
 // No notes, messages, activity, closeness, files, contacts details or requests.
 return {version:1 as const,people:ns.map(n=>({id:n.id,title:n.title.slice(0,160),sector:n.connectionSector??n.connectionSkills?.[0]?.sector??'Weitere / offen',skill:(n.connectionPrimarySkill??n.connectionSkills?.[0]?.label??'').slice(0,160)})),
 edges:s.edges.filter(e=>!e.primary&&ids.has(e.from)&&ids.has(e.to)&&NETWORK_RELATIONS.includes(e.type)).map(e=>({from:e.from,to:e.to,type:e.type}))};
}
export type NetworkSnapshot=ReturnType<typeof networkSnapshot>;
export function peerAnchor(s:GraphState,peerId:string){return peerId?localPeople(s).find(n=>n.connectionMind?.peerId===peerId):undefined;}
