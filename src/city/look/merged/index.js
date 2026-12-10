// Look-Zusammenführung (Claude, 09.12.2026): wendet alle abgenommenen Pakete in fester Reihenfolge auf die geladene Stadt an.
// Bäume/Park/Brunnen kommen aus park.js. ?only=a,b schränkt ein; ?look=off = nichts; ?people=off = ohne Menschen und Nick.
import {apply as ground} from '../ground/index.js';
import {apply as facades} from '../facades/index.js';
import {apply as shopfronts} from '../shopfronts/index.js';
import {apply as interiors} from '../interiors/index.js';
import {apply as props} from '../props/index.js';
import {apply as region} from '../region/index.js';
import {apply as frame} from '../frame/index.js';
import {apply as people} from '../people/index.js';
import {apply as nick} from '../nick/index.js';
import {apply as landmarks} from '../landmarks/index.js';
import {applyHud} from '../hud/index.js';
const ORDER=[['ground',ground],['facades',facades],['interiors',interiors],['shopfronts',shopfronts],['props',props],['region',region],['landmarks',landmarks],['people',people],['nick',nick],['frame',frame],['hud',applyHud]];
export async function applyAll(c){
  const q=new URLSearchParams(location.search),only=q.get('only')?.split(','),noPeople=q.get('people')==='off';
  window.__look=window.__look||{};const out={};
  for(const [k,f] of ORDER){
    if(only&&!only.includes(k))continue;
    if(noPeople&&(k==='people'||k==='nick'))continue;
    try{out[k]=window.__look[k]=await f(c)||true}
    catch(e){console.error('[look:'+k+']',e);out[k]={error:String(e&&e.stack||e)}}
  }
  // Dachansicht mit Rooftop-Bar nur auf Wunsch: /city.html?rooftop=1 (Skyline-Licht + Dachkamera + Bar, Nacht 22 Uhr)
  if(q.has('rooftop')){
    try{await import('../skyline/dev-entry.js');out.rooftop=false}
    catch(e){console.error('[look:rooftop]',e);out.rooftop={error:String(e&&e.stack||e)}}
  }
  window.__cityLandmarks=window.__look.landmarks;
  return out;
}
