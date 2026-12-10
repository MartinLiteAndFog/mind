// frame · Auflösungsregler: misst die Bildzeit (Abstand der Hauptaufrufe) und senkt/erhöht die Renderauflösung
// stufenweise mit Hysterese. Nur das Szenenziel wird skaliert; Canvas, DOM-Labels und UI bleiben unverändert scharf.
export const STEPS=[1,.9,.8,.7,.6,.5];
export function createScaler(opts){
 const win=[],stats={level:0,scale:1,p50:0,p90:0,p95:0,changes:0,last:'',mode:opts.adaptive?'auto':'fixed'};
 let last=0,lastChange=0,goodSince=0,evalAt=0,backoff=1;
 const q=(a,p)=>{const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor((s.length-1)*p))]||0};
 function tick(now){
  if(last){const dt=now-last;if(dt>0&&dt<250){win.push(dt);if(win.length>90)win.shift()}}
  last=now;
  stats.mode=opts.adaptive?'auto':'fixed';
  if(!opts.adaptive){const s=opts.scale;stats.scale=s;stats.level=STEPS.indexOf(s);return s}
  if(now<evalAt||win.length<45){return stats.scale}
  evalAt=now+500;
  stats.p50=+q(win,.5).toFixed(2);stats.p90=+q(win,.9).toFixed(2);stats.p95=+q(win,.95).toFixed(2);
  const max=STEPS.length-1,minLevel=STEPS.findIndex(s=>s<=opts.minScale+1e-6);
  const floorLevel=minLevel<0?max:minLevel;
  if(stats.p90>opts.budgetHi&&now-lastChange>1500&&stats.level<floorLevel){
   stats.level++;lastChange=now;goodSince=0;stats.changes++;stats.last='down@'+stats.p90;win.length=0;backoff=Math.min(8,backoff*2);
  }else if(stats.p95<opts.budgetLo&&stats.level>0){ // p95 unter Budget: bei 60-Hz-Vsync (16,7 ms) heißt das 'keine verpassten Bilder' → vorsichtig hochtasten
   if(!goodSince)goodSince=now;
   if(now-goodSince>3000*backoff&&now-lastChange>3000){stats.level--;lastChange=now;goodSince=0;stats.changes++;stats.last='up@'+stats.p95;win.length=0;backoff=Math.max(1,backoff/2)}
  }else{goodSince=0;if(now-lastChange>20000)backoff=1}
  stats.scale=STEPS[stats.level];
  return stats.scale;
 }
 function reset(){win.length=0;last=0;stats.level=0;stats.scale=1;backoff=1}
 return {tick,reset,stats};
}
