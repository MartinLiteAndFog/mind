import type {BotMessage,GraphNode} from '../core/model.ts';
import type {Route} from './mail.ts';

export function branchInbox(nodes:GraphNode[], messages:BotMessage[], shares:Route[], peer:string, name:string, unique:boolean){
  const joined=new Set(shares.filter(s=>!s.own&&s.ownerId===peer).map(s=>s.id));
  const remote=new Set(nodes.filter(n=>n.remote&&joined.has(n.remote.share)).map(n=>n.id));
  const titles=new Map(nodes.map(n=>[n.id,n.title]));
  const alias='partner:'+name;
  const identified=new Map(messages.filter(m=>m.partnerPeer).map(m=>[m.runId,m.partnerPeer]));
  return messages.flatMap(m=>{
    if(m.kind!=='frage'&&m.kind!=='antwort')return [];
    const mine=m.from==='owner'||m.to===alias;
    const source=identified.get(m.runId);
    const owned=(source?source===peer:unique)&&
      ((m.from===alias&&m.kind==='frage')||(m.to===alias&&m.kind==='antwort'));
    const mirrored=(m.from==='owner'&&remote.has(m.to)&&m.kind==='frage')||
      (m.to==='owner'&&m.kind==='antwort'&&(remote.has(m.from)||
        (m.threadId.startsWith('thr-hub-')&&joined.has(m.threadId.slice(8)))));
    if(!owned&&!mirrored)return [];
    const node=owned?(mine?m.from:m.to):(mine?m.to:m.from);
    return [{id:m.id,at:m.at,text:m.text,mine,branch:titles.get(m.about||node)||node,bot:m.kind==='antwort'&&m.from!=='owner'}];
  });
}
