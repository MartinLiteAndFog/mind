// Metric, continuous road surfacing. Keep mapped road geometry and markings unchanged.
// Photographic colour/normal maps already in public/city/textures (Poly Haven CC0).
const kinds=new Set(['asphalt','bus','paint','concrete','curb','drain']);
const glsl=`
varying vec2 vStreetMetric;
float streetHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float streetNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(streetHash(i),streetHash(i+vec2(1.,0.)),f.x),mix(streetHash(i+vec2(0.,1.)),streetHash(i+vec2(1.)),f.x),f.y);}
`;
export function streetShader(vertex,fragment,kind){
 if(!kinds.has(kind)||!vertex.includes('#include <begin_vertex>')||!fragment.includes('#include <map_fragment>'))return null;
 const metric=kind==='asphalt'||kind==='bus';
 const varying='varying vec2 vStreetMetric;\n';
 vertex=varying+vertex.replace('#include <begin_vertex>',`#include <begin_vertex>\n vStreetMetric=(modelMatrix*vec4(transformed,1.)).xz;\n${metric?`#ifdef USE_MAP\n vMapUv=vStreetMetric/2.8;\n#endif\n#ifdef USE_NORMALMAP\n vNormalMapUv=vStreetMetric/2.8;\n#endif`:''}`);
 let code='';
 if(metric)code=`
 vec2 p=vStreetMetric;
 float broad=streetNoise(p*.13),mid=streetNoise(p*.48),grain=streetNoise(p*16.);
 // Repaired sections are bounded irregular areas; separate long-scale wear from aggregate.
 vec2 cell=floor(p/vec2(7.5,4.0)),q=fract(p/vec2(7.5,4.0));
 float repairMask=smoothstep(.70,.90,streetHash(cell+12.));
 float edge=min(min(q.x,1.-q.x),min(q.y,1.-q.y));
 float repairArea=repairMask*smoothstep(.05,.13,edge+(mid-.5)*.045);
 float seam=repairMask*(1.-smoothstep(.004,.016,abs(edge-.08)))*.13;
 float streak=streetNoise(vec2(p.x*.17,p.y*2.7));
 diffuseColor.rgb*=clamp(.77+.24*broad+.13*mid+.075*grain-.15*repairArea-seam-.07*streak,.55,1.10);
 ${kind==='bus'?'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.102,.097),smoothstep(.71,.91,mid)*.42);':''}`;
 else if(kind==='paint')code=`
 float grit=streetNoise(vStreetMetric*35.),wear=streetNoise(vStreetMetric*2.6);
 float worn=smoothstep(.47,.80,wear*.65+grit*.35);
 diffuseColor.rgb*=.91-.28*worn-.10*grit;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.115,.104),smoothstep(.79,.94,wear*.7+grit*.3)*.65);`;
 else if(kind==='concrete')code=`
 vec2 p=vStreetMetric;float large=streetNoise(p*.38),fine=streetNoise(p*23.);
 float slab=streetHash(floor(p/1.48));
 vec2 joints=fract(p/1.48);float edge=min(min(joints.x,1.-joints.x),min(joints.y,1.-joints.y));
 float grime=(1.-smoothstep(.005,.09,edge))*streetNoise(p*4.);
 diffuseColor.rgb*=.82+.14*large+.10*slab+.07*fine-.11*grime;`;
 else code=`diffuseColor.rgb*=.88+.12*streetNoise(vStreetMetric*4.)+.06*streetNoise(vStreetMetric*31.);`;
 fragment=glsl+fragment.replace('#include <map_fragment>','#include <map_fragment>\n'+code);
 return {vertex,fragment};
}
export function installStreetFinish(material,kind){
 if(!material||!kinds.has(kind)||material.userData.streetFinish)return false;
 const prior=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){prior.call(this,shader,renderer);const next=streetShader(shader.vertexShader,shader.fragmentShader,kind);if(next){shader.vertexShader=next.vertex;shader.fragmentShader=next.fragment}};
 material.customProgramCacheKey=()=>key+'|metric-street-v1-'+kind;
 material.userData.streetFinish=kind;material.needsUpdate=true;return true;
}
export function applyStreetRealism(scene,materials){
 const stats={materials:0,meshes:0,byKind:{},trianglesAdded:0,drawCallsAdded:0};
 const mapped=new Map(materials);
 const paving=scene.getObjectByName('Concrete sidewalks, granite curbs and drainage');
 if(paving)for(const o of paving.children){if(!o.isMesh||Array.isArray(o.material))continue;const m=o.material;mapped.set(m,m.metalness>.2?'drain':m.bumpScale>.01?'concrete':'curb')}
 for(const [m,kind] of mapped)if(installStreetFinish(m,kind)){stats.materials++;stats.byKind[kind]=(stats.byKind[kind]||0)+1;}
 scene.traverse(o=>{if(o.isMesh&&mapped.has(o.material))stats.meshes++});return stats;
}
