import {readFileSync,writeFileSync,existsSync,renameSync} from 'node:fs';
import {join} from 'node:path';
import {DATA_DIR} from './store.ts';

export interface Letter {id:string;peer:string;at:string;text:string;mine:boolean}
const path=join(DATA_DIR,'direct-v1.json');
export const letters=():Letter[]=>existsSync(path)?JSON.parse(readFileSync(path,'utf8')):[];
export function record(letter:Letter){
  const all=letters();
  if(all.some(l=>l.id===letter.id&&l.peer===letter.peer&&l.mine===letter.mine))return;
  all.push(letter);
  writeFileSync(path+'.tmp',JSON.stringify(all),{mode:0o600});
  renameSync(path+'.tmp',path);
}
export interface Route {id:string;rootId:string;own:boolean;ownerId:string;owner:string;members:string[];memberIds:string[]}
export function routes(shares:Route[]){
  const peers=new Map<string,{name:string;peer:string;route:Route}>();
  for(const s of shares){
    const ids=s.own?s.memberIds:[s.ownerId];
    ids?.forEach((peer,i)=>{
      const name=s.own?s.members[i]:s.owner;
      if(peer&&name&&(!peers.has(peer)||s.own))peers.set(peer,{peer,name,route:s});
    });
  }
  return [...peers.values()];
}
