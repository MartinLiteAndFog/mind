import type {ServerResponse} from 'node:http';
import {waStatus} from './whatsapp-unread.ts';
import {emailStatus} from './email-unread.ts';
const clients=new Map<ServerResponse,string>();
let timer:ReturnType<typeof setInterval>|undefined;
function snapshot(){
  const wa=waStatus(),mail=emailStatus();
  return JSON.stringify({whatsapp:{connected:wa.connected,unread:wa.connected?wa.unread:{}},email:{connected:mail.connected,unread:mail.connected?mail.unread:{}}});
}
export function pushMessageEvents(){
  const data=snapshot();
  for(const [res,last] of clients){
    if(res.destroyed||res.writableEnded||res.writableLength>64000){clients.delete(res);res.destroy();continue;}
    if(data!==last){res.write('data: '+data+'\n\n');clients.set(res,data);}
  }
  if(!clients.size&&timer){clearInterval(timer);timer=undefined;}
}
export function subscribeMessageEvents(res:ServerResponse){
  if(clients.size>=16){res.statusCode=503;res.end();return;}
  res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store','Connection':'keep-alive','X-Accel-Buffering':'no'});
  res.write('retry: 3000\n\n');
  clients.set(res,'');pushMessageEvents();
  // Expiry/disconnect also updates the UI without a new ingest.
  if(!timer){timer=setInterval(pushMessageEvents,2000);timer.unref();}
  res.on('close',()=>{clients.delete(res);if(!clients.size&&timer){clearInterval(timer);timer=undefined;}});
}
