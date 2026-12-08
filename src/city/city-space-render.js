// The architecture adapter owns geometry; this controller owns only its
// render lifecycle. Camera/controls, flight exclusion and selection belong to A.
export function createSpaceRenderController({renderer,geometry,canOpen=()=>true}){
 if(!renderer?.shadowMap||!geometry||typeof geometry.open!=='function'||typeof geometry.close!=='function')throw TypeError('Invalid space render adapter');
 let activeId=null,disposed=false,revision=0;
 const supportedIds=Object.freeze([...new Set(geometry.supportedIds)]);
 const supported=new Set(supportedIds);
 function changed(){revision++;renderer.shadowMap.needsUpdate=true}
 function open(id){
  if(disposed||!supported.has(id)||!canOpen())return false;
  if(activeId===id)return true;
  // Architecture adapter must guarantee invalid/failing opens are atomic.
  if(geometry.open(id)!==true)return false;
  activeId=id;changed();return true;
 }
 function close(){
  if(disposed||activeId===null)return false;
  if(geometry.close()!==true)return false;
  activeId=null;changed();return true;
 }
 function dispose(){
  if(disposed)return false;
  if(activeId!==null&&!close())return false;
  geometry.dispose?.();disposed=true;return true;
 }
 return {supportedIds,open,close,dispose,get activeId(){return activeId},get revision(){return revision},get disposed(){return disposed}};
}
