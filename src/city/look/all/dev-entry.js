// Look-Leitung: Gesamtvorschau – alle nach Bildern abgenommenen Pakete zusammen auf der unveränderten Stadt.
// ?only=frame,facades schränkt ein; ?look=off zeigt die Stadt ohne Pakete.
import {whenCityReady} from '../dev-apply.js';
import {apply as ground} from '../ground/index.js';
import {apply as facades} from '../facades/index.js';
import {apply as shopfronts} from '../shopfronts/index.js';
import {apply as props} from '../props/index.js';
import {apply as region} from '../region/index.js';
import {apply as frame} from '../frame/index.js';
const only=new URLSearchParams(location.search).get('only')?.split(',');
const P={ground,facades,shopfronts,props,region,frame};
whenCityReady('all',async c=>{const out={};for(const [k,f] of Object.entries(P)){if(only&&!only.includes(k))continue;try{out[k]=window.__look[k]=await f(c)||true}catch(e){console.error('[look:'+k+']',e);out[k]={error:String(e&&e.stack||e)}}}return out});
