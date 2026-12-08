import * as THREE from 'three';
// Approximate local streetscape only. Surveyed building envelopes are unchanged;
// bay layouts are illustrative, not surveyed. The full-island model stays clay.
export const contextNight={value:0};
export function addContextFacadeData(g,height,props={}){
 const p=g.attributes.position,n=g.attributes.normal,data=new Float32Array(p.count*4),faces=new Map(),assign=[];
 const seed=((Math.abs(Number(props.BIN)||1234)%997)+1)/998;
 const modern=Number(props.CNSTRCT_YR)>=1970?1:0;
 const floors=Math.max(1,Math.round(height/(modern?3.15:2.95)));
 for(let i=0;i<p.count;i++){
  const nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i),x=p.getX(i),z=p.getZ(i);
  if(Math.abs(ny)>.6){assign.push(null);continue}
  const a=-nz*x+nx*z,key=[nx,nz,nx*x+nz*z].map(x=>Math.round(x*100)).join(':');
  let f=faces.get(key);if(!f)faces.set(key,f={min:a,max:a});f.min=Math.min(f.min,a);f.max=Math.max(f.max,a);assign.push({f,a});
 }
 for(let i=0;i<p.count;i++){
  const j=i*4,a=assign[i];data[j+2]=seed;data[j+3]=modern;
  if(!a){data[j+1]=-2;continue}
  const w=Math.max(.001,a.f.max-a.f.min),bays=Math.max(1,Math.round(w/(modern?1.65:2.45)));
  data[j]=(a.a-a.f.min)/w*bays;data[j+1]=(p.getY(i)-.4)/Math.max(height,.01)*floors;
 }
 g.setAttribute('cityFacadeData',new THREE.BufferAttribute(data,4));return g;
}
export function installContextFacade(material){
 if(material.userData.contextFacade)return false;
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){previous.call(this,shader,renderer);shader.uniforms.uContextNight=contextNight;
 shader.vertexShader='attribute vec4 cityFacadeData;\nvarying vec4 vContextFacade;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvContextFacade=cityFacadeData;');
 shader.fragmentShader=`varying vec4 vContextFacade;\nuniform float uContextNight;\nfloat contextHash(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}\n`+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec2 fq=vContextFacade.xy;vec2 fcell=floor(fq);vec2 fp=fract(fq);float fs=vContextFacade.z;float modern=vContextFacade.w;
 vec2 edge=min(fp,1.-fp);vec2 aa=max(fwidth(fq)*.65,vec2(.004));
 float visibleDetail=1.-smoothstep(.15,.55,max(aa.x,aa.y));
 float wallMask=step(-.5,fq.y);float groundFloor=1.-step(1.,fq.y);
 float windowX=mix(.22,.075,modern);float windowY=mix(.19,.09,modern);
 float windowMask=smoothstep(windowX-aa.x,windowX+aa.x,edge.x)*smoothstep(windowY-aa.y,windowY+aa.y,edge.y);
 float recess=smoothstep(windowX-.055-aa.x,windowX-.055+aa.x,edge.x)*smoothstep(windowY-.045-aa.y,windowY-.045+aa.y,edge.y);
 float mullion=1.-smoothstep(.015,.015+aa.x,abs(fp.x-.5));
 float sash=(1.-smoothstep(.018,.018+aa.y,abs(fp.y-.47)))*(1.-modern);
 float variation=contextHash(fcell+fs*127.);
 vec3 masonry=mix(vec3(.33,.27,.21),vec3(.69,.66,.59),smoothstep(.05,.95,fs));
 vec3 curtain=mix(vec3(.29,.34,.36),vec3(.48,.49,.48),fs);
 vec3 wallCol=mix(masonry,curtain,modern);wallCol*=.91+.14*contextHash(vec2(fcell.y,fs*77.));
 float sill=(1.-smoothstep(.022,.022+aa.y,abs(fp.y-.15)))*(1.-modern);
 wallCol*=1.-sill*.16;
 vec3 glassCol=mix(vec3(.074,.10,.118),vec3(.24,.33,.40),clamp(fp.y*.76+variation*.35,0.,1.));
 glassCol=mix(glassCol,wallCol*.64,max(mullion,sash)*.92);
 float facadeWindow=windowMask*wallMask*visibleDetail;
 vec3 facadeCol=mix(wallCol,wallCol*.53,recess*.85);facadeCol=mix(facadeCol,glassCol,windowMask);
 facadeCol=mix(facadeCol,wallCol,groundFloor*.25);
 vec3 distantWall=mix(mix(masonry,curtain,modern),vec3(.17,.23,.27),mix(.26,.65,modern));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(distantWall,facadeCol,visibleDetail),wallMask*.94);
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.83,1.-wallMask);
 `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>\n totalEmissiveRadiance+=vec3(.54,.31,.12)*facadeWindow*step(.79,variation)*uContextNight*(1.-max(mullion,sash))*.75;`);
 };material.customProgramCacheKey=()=>key+'|local-context-facade-v1';material.userData.contextFacade=true;material.needsUpdate=true;return true;
}
