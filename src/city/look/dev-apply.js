// Look-Team: gemeinsamer Vorschau-Einstieg. Lädt die unveränderte Stadt und ruft danach das Paket auf.
// ?look=off schaltet das Paket für den Vorher/Nachher-Vergleich im selben Bundle ab.
import '../prototype.js';
export function whenCityReady(name,apply){
  const off=new URLSearchParams(location.search).get('look')==='off';
  const t=setInterval(()=>{
    const c=window.__mindCity;
    if(!c||!document.querySelector('#loading')?.classList.contains('hidden'))return;
    clearInterval(t);
    window.__look=window.__look||{};
    if(off){window.__look[name]={off:true};return}
    Promise.resolve().then(()=>apply(c)).then(r=>{window.__look[name]=r||{ok:true}}).catch(e=>{console.error('[look:'+name+']',e);window.__look[name]={error:String(e&&e.stack||e)}});
  },100);
}
