// Independent channel snapshots. Only a connected source may populate its
// counts; an address or profile alone must never create a notification.
export type MessageChannel='whatsapp'|'email'|'telegram'|'linkedin';
export const channels:MessageChannel[]=['whatsapp','email','telegram','linkedin'];
const counts=new Map<MessageChannel,Map<string,number>>();
export function replaceUnread(channel:MessageChannel,snapshot:unknown){
  const next=new Map<string,number>();
  if(snapshot&&typeof snapshot==='object'&&!Array.isArray(snapshot)){
    for(const [id,count] of Object.entries(snapshot)){
      if(typeof count==='number'&&Number.isInteger(count)&&count>0&&count<=9999)next.set(id,count);
    }
  }
  counts.set(channel,next);
}
export function unreadChannels(id:string){
  return channels.flatMap(channel=>{
    const count=counts.get(channel)?.get(id)??0;
    return count>0?[{channel,count}]:[];
  });
}
export const messageCount=(id:string)=>unreadChannels(id).reduce((sum,x)=>sum+x.count,0);

let events:EventSource|undefined;
export function startMessageEvents(){
  if(events||typeof EventSource==='undefined')return;
  events=new EventSource('/api/messages/events');
  events.onmessage=e=>{try{
    const data=JSON.parse(e.data);
    for(const channel of ['whatsapp','email'] as const){
      const status=data[channel];replaceUnread(channel,status?.connected?status.unread:{});
    }
  }catch{/* existing polling remains as fallback */}};
}
let emailStarted=false;
export function startEmailStatus(){
  if(emailStarted)return;emailStarted=true;startMessageEvents();
  const read=async()=>{try{const res=await fetch('/api/email/unread',{cache:'no-store'});if(!res.ok)throw Error();const data=await res.json();replaceUnread('email',data.connected?data.unread:{});}catch{replaceUnread('email',{});}};
  void read();setInterval(()=>void read(),8000);
}
