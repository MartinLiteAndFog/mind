export type LabelRect={left:number;top:number;right:number;bottom:number};
export type OrbitLeader={x:number;y:number;endX:number;endY:number};
export const overlaps=(a:LabelRect,b:LabelRect)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
export const labelRect=(x:number,y:number,width:number,height=20):LabelRect=>({left:x-width/2,top:y,right:x+width/2,bottom:y+height});
export function placeOrbitLabel(x:number,y:number,r:number,width:number,w:number,h:number,blocked:LabelRect[],cx:number,cy:number,preferred?:number){
 const half=width/2,radius=Math.min(64,Math.max(3,r)),margin=10;
 if(width>w-2*margin)return null;
 const dir=x<cx?-1:1,vertical=y<cy?-1:1;
 let best:{x:number;y:number;rect:LabelRect;leader:OrbitLeader;choice:number;score:number}|null=null;
 let choice=-1;
 for(const dist of [22,44,72,108,155,220,310,430]){
  for(const [dx,dy] of [[dir,0],[-dir,0],[dir,vertical],[-dir,vertical],[0,vertical],[dir,-vertical],[-dir,-vertical],[0,-vertical]]){
   choice++;
   const rawX=x+dx*(radius+half+dist),rawY=y-10+dy*(radius+dist);
   const px=Math.max(half+margin,Math.min(w-half-margin,rawX)),py=Math.max(margin,Math.min(h-margin-20,rawY));
   const rect=labelRect(px,py,width);
   if(blocked.some(b=>overlaps(rect,b)))continue;
   const endX=Math.max(rect.left,Math.min(rect.right,x)),endY=Math.max(rect.top,Math.min(rect.bottom,y));
   const vx=endX-x,vy=endY-y,len=Math.hypot(vx,vy);
   if(len<radius+7)continue;
   const score=len+(choice===preferred?-18:0)+Math.abs(px-rawX)*.12+Math.abs(py-rawY)*.12;
   if(!best||score<best.score)best={x:px,y:py,rect,choice,score,leader:{x:x+vx/len*radius,y:y+vy/len*radius,endX,endY}};
  }
 }
 return best;
}
