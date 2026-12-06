// One quieting bus for scene audio only, never the microphone or synthesized speech.
export const DUCK_GAIN = 0.15;
export const DUCK_ATTACK = 0.045;
export const DUCK_RELEASE = 0.36;
const active = new Set<symbol>();
const listeners = new Set<(gain:number)=>void>();
export const sceneGain = () => active.size ? DUCK_GAIN : 1;
export function createSpeechDucker(){
  const key=Symbol('voice-input');
  return (speaking:boolean)=>{
    if(active.has(key)===speaking)return;
    const before=sceneGain();
    if(speaking)active.add(key);else active.delete(key);
    const after=sceneGain();
    if(before!==after)for(const listener of listeners)listener(after);
  };
}
export function onSceneGain(listener:(gain:number)=>void){
  listeners.add(listener);listener(sceneGain());
  return ()=>listeners.delete(listener);
}
