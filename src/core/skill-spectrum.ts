import type {GraphNode} from './model.ts';
import {seedSpectrum} from './skill-spectrum-data.ts';
export const spectrumSectors=['Handwerk & Technik','Architektur & Design','Kunst & Kultur','Bildung & Sprachen','Gesundheit','Wissenschaft & Biotech','Business & Investment','Recht & Beratung','Politik & Gesellschaft','Sport & Leistungssport','Weitere / offen'];
const ranges=[[12,42],[42,62],[62,88],[88,142],[142,176],[176,207],[207,249],[249,290],[290,344],[344,358]];
export const spectrumKey=(sector:string,label:string)=>sector+'\u0000'+label.trim().toLowerCase();
const positions=new Map(seedSpectrum.map(x=>[spectrumKey(x.sector,x.label),x.position]));
export function skillPosition(sector:string,label:string){return positions.get(spectrumKey(sector,label))??.5}
export function hasSkillPosition(sector:string,label:string){return positions.has(spectrumKey(sector,label))}
export function setSkillPositions(items:{sector:string;label:string;position:number}[]){for(const x of items)if(Number.isFinite(x.position))positions.set(spectrumKey(x.sector,x.label),Math.max(0,Math.min(1,x.position)))}
export function skillColor(sector:string,p=.5,soft=false){const range=ranges[spectrumSectors.indexOf(sector)];if(!range)return '#a5a8aa';return 'hsl('+(range[0]+(range[1]-range[0])*p).toFixed(1)+' '+(soft?37:57)+'% '+(soft?67:54)+'%)'}
export function primarySkill(n:GraphNode){const sector=spectrumSectors.includes(n.connectionSector??'')?n.connectionSector!:n.connectionSkills?.[0]?.sector??'Weitere / offen';const list=(n.connectionSkills??[]).filter(x=>x.sector===sector&&!x.label.startsWith('Historischer Kontaktbereich:'));const label=n.connectionPrimarySkill?.trim()||list[0]?.label||'';return {sector,label,position:label?skillPosition(sector,label):.5}}
export function recentActivity(n:GraphNode,now=Date.now()){
 const events=[...(n.connectionActivity??[])];
 const dedup=new Map<string,{kind:string;at:string}>();
 for(const e of events){const t=Date.parse(e.at);if(!Number.isFinite(t)||t>now+60000||now-t>30*86400000)continue;dedup.set(e.kind+':'+e.at.slice(0,10),e)}
 const latest=[...dedup.values()].sort((a,b)=>Date.parse(b.at)-Date.parse(a.at));
 let score=0;for(const e of latest){const weight=e.kind==='research'?.28:e.kind==='mention'?.45:e.kind==='reported'?.85:1;score+=weight*Math.exp(-(now-Date.parse(e.at))/(7*86400000))}
 return {score:Math.min(1,score),latest:latest[0],events:latest.length};
}
