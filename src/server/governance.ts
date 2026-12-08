// Mind governance: deterministic measurement, existing offices, bounded autonomy.
import type { GraphState } from '../core/model.ts';
import { readUsageRows, readDayEvents } from './daylog.ts';
export const TARGETS = { overheadTokensPct:15, managementLayers:2, routineReviews:1, forwardingPct:0, duplicatePct:2, adminWaitPct:5 };
export const OFFICES: Record<string,string> = {
 regierung:'Präsident – Strategie, Prioritäten, keine Einzelfallsteuerung',
 planer:'Generalstabschef / Optio – Absicht, Abhängigkeiten, Einsatzplanung',
 regierungsplanung:'Organisation – nur bei konkretem strukturellem Bedarf',
 cash:'Quartiermeister – Budget und Ressourcen',
 buerokratie:'Bürokratieindex – automatisiert messen, belegte Empfehlungen',
 management:'Personal, Ausbildung, Evaluation – leistungsbasiert',
 justizia:'Unabhängige Rechts- und Sicherheitskontrolle',
 ethos:'Kommunikation und Dokumentation',
 vorzimmer:'Admissio – eine notwendige Prüfung vor dem Souverän',
 sekretaerin:'Assistenz – keine reine KI-Nachrichtenweiterleitung',
 'demografie-umfragen':'Lagebild – Daten statt laufender KI-Umfragen'
};
export type Mission = { goal:string; intent:string; context:string; autonomy:0|1|2|3|4; budget:string; limits:string; reporting:string; success:string; by:string; at:string };
export const levels = ['Ausführung','Methodenfreiheit','Initiative','Delegation','Strategische Führung'];
export const defaultLevel = (s:GraphState,id:string):number => {
 if(id==='regierung'||id==='planer') return 4;
 if(OFFICES[id]) return 2;
 const parent=new Map(s.edges.filter(e=>e.primary).map(e=>[e.to,e.from]));
 return s.nodes.some(n=>{if(!n.isBot||n.id===id)return false;const seen=new Set<string>();let p=parent.get(n.id);while(p&&!seen.has(p)){if(p===id)return true;seen.add(p);if(s.nodes.some(q=>q.id===p&&q.isBot))return false;p=parent.get(p);}return false;})?3:2;
};
export function missionPolicy(s:GraphState,id:string) {
 const n=s.nodes.find(n=>n.id===id); const m=n?.mission;
 return '\n\n## Auftragstaktik / mission command (bindend innerhalb bestehender Rechte)\n'+
 (OFFICES[id]?'Funktion: '+OFFICES[id]+'. ':'')+
 'Autonomie A'+(m?.autonomy??defaultLevel(s,id))+' (keine Erweiterung technischer Rechte). '+
 (m?'Aktuelles Mandat: '+JSON.stringify(m)+'\n':'')+
 'Ziel und Absicht vor Lösungsweg. Handle lokal, reversibel und innerhalb des Mandats; plane nur so viel wie nötig. A0 konkreter Auftrag; A1 Methodenwahl; A2 eigene Teilaufgaben; A3 vorhandene Unterbots und bestehendes OK-Budget delegieren; A4 strategische Prioritäten im eigenen Bereich. Alle Ausgaben, externe Aktionen, Rechte, Live-Änderungen und sonstigen Vorbehalte bleiben unverändert. '+
 'Ein Amt ist eine Funktion, kein zusätzlicher KI-Lauf. Nutze vorhandene Ergebnisse und das Lagebild; teile relevante, freigegebene Erkenntnisse per dg peer-note <ID> "<Befund/Beleg>" ohne Empfänger zu starten. Prüfe dg messages. Kein KI-Weiterreichen von Nachrichten, keine routinemäßige Mehrfachprüfung; risikobasierte Pflichtkontrollen bleiben. Bei echter Unsicherheit oder Konflikt eskalieren. '+
 'Bei Aktualisierungen keine rekursiven Rundum-Aufrufe; nur konkrete Aufgaben mit bestehender Freigabe. '+(OFFICES[id]?'Verwaltung arbeitet ereignisgesteuert; dg bureaucracy zeigt Messwerte ohne zusätzliche KI. ':'')+
 'Ziel: mindestens 85% produktive Ressourcen; max. zwei Führungsebenen als Ziel, nicht als Grund Sicherheitsgrenzen zu überspringen.';
}
const pct=(a:number,b:number)=>b?Math.round(a/b*1000)/10:null;
export function bureaucracyReport(s:GraphState,days=7,at=Date.now()) {
 const from=at-Math.min(60,Math.max(1,days))*86400000;
 const events=readDayEvents(from,at);
 const runs=events.filter(e=>e.type==='run');
 const usage=readUsageRows(from,at,events);
 const isOffice=(id:string)=>Object.hasOwn(OFFICES,id);
 const tok=(r:ReturnType<typeof readUsageRows>[number])=>Object.values(r.tok).reduce((a,b)=>a+b,0)+Object.values(r.tokLong??{}).reduce((a,b)=>a+b,0);
 const total=usage.reduce((a,r)=>a+tok(r),0), office=usage.filter(r=>isOffice(r.node)).reduce((a,r)=>a+tok(r),0);
 const byRun=new Map(runs.filter(r=>r.runId).map(r=>[r.runId,r]));
 const depth=(r:any)=>{let d=0,p=r.parentRunId;const seen=new Set<string>();while(p&&byRun.has(p)&&!seen.has(p)){seen.add(p);const parent=byRun.get(p)!;if(isOffice(parent.node)||s.nodes.some(n=>n.isBot&&s.edges.some(e=>e.primary&&e.from===parent.node&&e.to===n.id)))d++;p=parent.parentRunId;}return d;};
 const gate=events.filter(e=>e.type==='gate');
 const metered=new Set(usage.filter(r=>r.runId&&r.complete&&tok(r)>0).map(r=>r.runId));
 const roster=s.nodes.filter(n=>n.isBot&&!n.remote&&n.id!=='owner');
 const perOffice=Object.entries(OFFICES).filter(([id])=>roster.some(n=>n.id===id)).map(([id,role])=>({id,role,runs:runs.filter(r=>r.node===id).length,tokens:usage.filter(r=>r.node===id).reduce((a,r)=>a+tok(r),0)}));
 return {from:new Date(from).toISOString(),to:new Date(at).toISOString(),targets:TARGETS,activeBotNodes:roster.length,officeNodes:perOffice.length,completedRunRecords:runs.length,officeRuns:runs.filter(r=>isOffice(r.node)).length,measuredTokens:total,officeTokens:office,officeTokenSharePct:pct(office,total),meteredRunCoveragePct:pct(runs.filter(r=>metered.has(r.runId??'')).length,runs.length),incompleteUsageRecords:usage.filter(r=>!r.complete).length,legacyUsageRecords:usage.filter(r=>r.legacy).length,maxObservedManagementChain:runs.length?Math.max(...runs.map(depth)):null,gateReviews:gate.length,duplicateWorkPct:null,forwardingPct:null,adminWaitPct:null,perOffice,note:'Amtstoken sind ein Proxy, nicht automatisch unproduktiv. Historische Rollen und fehlende lokale Token können das Bild verzerren. Unbekannte Kennzahlen sind null; keine automatische Stilllegung ohne Beleg und Freigabe.'};
}
export function bureaucracyText(s:GraphState,days=7) {const r=bureaucracyReport(s,days);return 'Bürokratieindex (reine Code-Auswertung):\n'+JSON.stringify(r,null,2);}
export const tournament = {baseline:'single',structures:['central','hierarchy','mission','swarm','situational'],sizes:[3,5,10,20],qualifyingTasks:3,finalists:4,holdoutTasks:5,repeats:2,proposedApiBudgetEur:20,weights:{quality:0.5,cost:0.2,speed:0.2,humanDecisions:0.1},status:'planned; no paid or live runs'};
export const candidates = tournament.structures.flatMap(structure=>tournament.sizes.map(size=>({id:structure+'-'+size,structure,size})));
export function rankAgent(x:{competence:number;success:number;knowledge:number;efficiency:number;availability:number}){return [x.competence,x.success,x.knowledge,x.efficiency,x.availability].reduce((a,v,i)=>a+Math.max(0,Math.min(100,v))*[.35,.25,.20,.10,.10][i],0);}


export type AgentCandidate = {id:string;competence:number;success:number;knowledge:number;efficiency:number;availability:number};
export function chooseTeam(list:AgentCandidate[],size:number) {
 const unique=new Set<string>();
 return list.filter(x=>{if(!x.id||unique.has(x.id)||!['competence','success','knowledge','efficiency','availability'].every(k=>Number.isFinite(x[k as keyof AgentCandidate])&&Number(x[k as keyof AgentCandidate])>=0&&Number(x[k as keyof AgentCandidate])<=100)||x.availability===0)return false;unique.add(x.id);return true;}).map(x=>({...x,score:rankAgent(x)})).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)).slice(0,Math.max(0,Math.min(20,Math.floor(size))));
}
/** Observational promotion proposal only; successful completion alone is not validated quality. */
export function promotionProposal(validated:number,successful:number,leadershipValidated=false){
 if(!Number.isInteger(validated)||!Number.isInteger(successful)||validated<0||successful<0||successful>validated)return null;
 const rate=validated?successful/validated:0;
 if(validated>=100&&rate>=.95)return leadershipValidated?4:3;
 if(validated>=30&&rate>=.9)return 2;
 return validated>=10?1:0;
}
export function scoreTournament(x:{quality:number;cost:number;speed:number;humanDecisions:number;violation:boolean}){
 const values=[x.quality,x.cost,x.speed,x.humanDecisions];
 if(x.violation||values.some(v=>!Number.isFinite(v)||v<0||v>100))return null;
 return values.reduce((a,v,i)=>a+v*[.5,.2,.2,.1][i],0);
}
