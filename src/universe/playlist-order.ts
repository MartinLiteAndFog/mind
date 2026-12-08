export type RepeatMode = 'all' | 'off' | 'one';
export function nextIndex(count:number, current:number, direction:1|-1, repeat:RepeatMode, automatic=false):number {
  if(count<=0)return -1;
  if(current<0)return direction===1?0:count-1;
  if(automatic&&repeat==='one')return current;
  const next=current+direction;
  if(next>=0&&next<count)return next;
  return repeat==='all'||(!automatic&&repeat==='one')?(next+count)%count:-1;
}
