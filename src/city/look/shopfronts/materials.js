import * as THREE from 'three';
// Kit-Material (eine Zeichnung für alle Profile, Sockel, Markisen): Vertex-Farbe + je Vertex Rauheit/Metall/Emission,
// Fußschmutz und feine Rauheitsstreuung. Boden-Overlay: Lichtteppich (additiv) und Schmutzkante (abdunkelnd) in einem Pass.

const NOISE=`float sfkH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float sfkN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sfkH(i),sfkH(i+vec2(1,0)),f.x),mix(sfkH(i+vec2(0,1)),sfkH(i+vec2(1,1)),f.x),f.y);}`;

export function createKitMaterial(u,name){
 const m=new THREE.MeshStandardMaterial({name,vertexColors:true,roughness:1,metalness:1});
 m.onBeforeCompile=sh=>{
  sh.uniforms.uSfNight=u.uSfNight;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aSfPbr; varying vec3 vSfPbr; varying vec3 vSfKW;')
   .replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvSfPbr=aSfPbr;vSfKW=(modelMatrix*vec4(transformed,1.)).xyz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uSfNight; varying vec3 vSfPbr; varying vec3 vSfKW;\n'+NOISE)
   .replace('#include <color_fragment>',`#include <color_fragment>
    float sfFoot=1.-smoothstep(.40,.75,vSfKW.y);
    float sfG=sfkN(vSfKW.xz*9.+vSfKW.y*3.)*.6+sfkN(vec2(vSfKW.x*2.,vSfKW.y*14.))*.4;
    diffuseColor.rgb*=1.-.45*sfFoot*(.5+.5*sfG)-.06*sfG;`)
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    roughnessFactor=clamp(vSfPbr.x*(.85+.3*sfG)+.25*sfFoot,.04,1.);`)
   .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n metalnessFactor=vSfPbr.y;')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vColor.rgb*vSfPbr.z*(.08+.92*uSfNight);');
 };
 m.customProgramCacheKey=()=>'look-shopfront-kit-v1';
 return m;
}

export function createGroundMaterial(u){
 return new THREE.ShaderMaterial({
  name:'Shopfront · sidewalk light and grime',
  uniforms:{uSfNight:u.uSfNight},
  vertexShader:`attribute vec2 aSfUv; attribute vec4 aSfK; varying vec2 vUv; varying vec4 vK; varying vec3 vW;
   void main(){vUv=aSfUv;vK=aSfK;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`uniform float uSfNight; varying vec2 vUv; varying vec4 vK; varying vec3 vW;
   ${NOISE}
   void main(){
    vec4 o;
    if(vK.x<.5){ // Lichtteppich: Fensterbreite vorn, weicher Abfall in die Tiefe, Ränder öffnen sich
     float d=vUv.y,half_=mix(vK.z,1.,d)*.5,s=abs(vUv.x-.5);
     float edge=1.-smoothstep(half_-.12-.35*d,half_+.04,s);
     float fall=pow(1.-d,2.2)*(.35+.65*(1.-d));
     float n=.85+.15*sfkN(vW.xz*2.3);
     vec3 c=mix(vec3(1.,.74,.46),vec3(1.,.84,.62),fract(vK.w*7.));
     o=vec4(c*edge*fall*n*vK.y*uSfNight*.30,0.);
    }else{ // Schmutzkante: dunkler Saum am Fassadenfuß, fleckig
     float d=vUv.y;float n=sfkN(vW.xz*vec2(2.5,4.))*.6+sfkN(vW.xz*11.)*.4;
     float a=pow(1.-d,1.7)*(.28+.32*n);
     o=vec4(0.,0.,0.,a*.62);
    }
    gl_FragColor=o;
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`,
  transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendEquation:THREE.AddEquation,
  polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,toneMapped:true
 });
}
