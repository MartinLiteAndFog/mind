// frame · Nachbearbeitung: HDR-Szenenziel (MSAA), Umgebungsverdeckung in halber Auflösung (nur aus Tiefe),
// Himmel + Luftperspektive/Höhennebel, Glühen (Dual-Filter-Mipkette), ACES + sRGB in einem Abschlusspass.
import * as THREE from 'three';

const VS=`varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
const COMMON=`
vec3 viewPos(sampler2D tD,vec2 uv,mat4 invP){float d=texture2D(tD,uv).r;vec4 v=invP*vec4(vec3(uv,d)*2.-1.,1.);return v.xyz/v.w;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`;

const AO_FS=`varying vec2 vUv;uniform sampler2D tDepth;uniform mat4 invProj;uniform vec2 fullSize;uniform float radius,projScale,isOrtho,intensity,bias,maxPx;
${COMMON}
void main(){
 float d=texture2D(tDepth,vUv).r;if(d>=.99999){gl_FragColor=vec4(1.,1e4,0.,1.);return;}
 vec3 P=viewPos(tDepth,vUv,invProj);vec2 px=1./fullSize;vec2 nb=px*2.;
 vec3 pr=viewPos(tDepth,vUv+vec2(nb.x,0.),invProj),pl=viewPos(tDepth,vUv-vec2(nb.x,0.),invProj);
 vec3 pu=viewPos(tDepth,vUv+vec2(0.,nb.y),invProj),pd=viewPos(tDepth,vUv-vec2(0.,nb.y),invProj);
 vec3 dx=abs(pr.z-P.z)<abs(P.z-pl.z)?pr-P:P-pl;vec3 dy=abs(pu.z-P.z)<abs(P.z-pd.z)?pu-P:P-pd;
 vec3 n=normalize(cross(dx,dy));vec3 V=isOrtho>.5?vec3(0.,0.,1.):normalize(-P);if(dot(n,V)<0.)n=-n;
 float rPx=clamp(radius*projScale/(isOrtho>.5?1.:-P.z),1.5,maxPx);
 float rot=ign(gl_FragCoord.xy)*6.2831853;float occ=0.;float minD=isOrtho>.5?.04*radius:max(.04*radius,.05+.003*(-P.z));
 for(int i=0;i<10;i++){
  float fi=float(i);float a=fi*2.3999632+rot;float rr=sqrt((fi+.5)/10.)*rPx;
  vec2 o=vec2(cos(a),sin(a))*rr*px;vec3 S=viewPos(tDepth,vUv+o,invProj);vec3 v=S-P;float vv=dot(v,v);
  float fall=max(0.,1.-vv/(radius*radius));
  occ+=max(0.,(dot(n,v)-minD)*inversesqrt(vv+1e-6)-bias)*fall;
 }
 float ao=clamp(1.-intensity*occ/10.,0.,1.);
 gl_FragColor=vec4(ao,-P.z,0.,1.);
}`;

const BLUR_FS=`varying vec2 vUv;uniform sampler2D tAO;uniform vec2 dir;uniform float tolAbs,tolRel;
void main(){vec4 c=texture2D(tAO,vUv);float z=c.g;if(z>9e3){gl_FragColor=c;return;}
 // Tiefengefälle entlang der Blur-Richtung: flache Böden im Streiflicht werden als Ebene erkannt (keine Streifen)
 float zp=texture2D(tAO,vUv+dir).g,zm=texture2D(tAO,vUv-dir).g;float sl=abs(zp-z)<abs(z-zm)?zp-z:z-zm;if(abs(sl)>.25*z)sl=0.;
 float tol=tolAbs+tolRel*z;float s=c.r*.2,w=.2;
 for(int i=1;i<=4;i++){float fi=float(i);float g=exp(-fi*fi/8.);
  vec4 a=texture2D(tAO,vUv+dir*fi),b=texture2D(tAO,vUv-dir*fi);
  float wa=g*max(0.,1.-abs(a.g-(z+sl*fi))/tol),wb=g*max(0.,1.-abs(b.g-(z-sl*fi))/tol);s+=a.r*wa+b.r*wb;w+=wa+wb;}
 gl_FragColor=vec4(s/w,z,0.,1.);}`;

const DOWN_FS=`varying vec2 vUv;uniform sampler2D tSrc;uniform vec2 texel;uniform float threshold,knee,first;
vec3 pre(vec3 c){c=min(c,vec3(48.));if(first<.5)return c;float br=max(c.r,max(c.g,c.b));float s=clamp(br-threshold+knee,0.,2.*knee);s=s*s/(4.*knee+1e-4);return c*max(s,br-threshold)/max(br,1e-4);}
void main(){vec2 h=texel*.5;
 vec3 c=pre(texture2D(tSrc,vUv).rgb)*4.+pre(texture2D(tSrc,vUv+vec2(-h.x,-h.y)).rgb)+pre(texture2D(tSrc,vUv+vec2(h.x,-h.y)).rgb)+pre(texture2D(tSrc,vUv+vec2(-h.x,h.y)).rgb)+pre(texture2D(tSrc,vUv+vec2(h.x,h.y)).rgb);
 gl_FragColor=vec4(c/8.,1.);}`;

const UP_FS=`varying vec2 vUv;uniform sampler2D tSrc;uniform vec2 texel;
void main(){vec2 h=texel*.5;vec3 c=
 texture2D(tSrc,vUv+vec2(-h.x*2.,0.)).rgb+texture2D(tSrc,vUv+vec2(h.x*2.,0.)).rgb+texture2D(tSrc,vUv+vec2(0.,h.y*2.)).rgb+texture2D(tSrc,vUv+vec2(0.,-h.y*2.)).rgb+
 (texture2D(tSrc,vUv+vec2(-h.x,h.y)).rgb+texture2D(tSrc,vUv+vec2(h.x,h.y)).rgb+texture2D(tSrc,vUv+vec2(h.x,-h.y)).rgb+texture2D(tSrc,vUv+vec2(-h.x,-h.y)).rgb)*2.;
 gl_FragColor=vec4(c/12.,1.);}`;

const COMP_FS=`varying vec2 vUv;
uniform sampler2D tColor,tDepth,tAO,tBloom,tBloom1,tBloom2,tBloom3;uniform vec2 b2Texel,b3Texel;uniform mat4 invProj,camWorld;uniform vec3 camPos;uniform float isOrtho,orthoRef,orthoEye,aspect;
uniform vec3 sunDir,sunCol,zenith,horizon,below,sunsetCol,fogTint;uniform float sunset,dayF,nightF;
uniform vec2 rtTexel;uniform float fxaaOn,debugAO,skyTime,cloudsOn;uniform float aoOn,aoStrength,skyOn,fogOn,fogBeta,fogH,fogMax,bloomOn,bloomStrength,exposure,inscatterSun;uniform vec3 bgColor;
${COMMON}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return s;}
// Wolkendecke: zwei Schichten auf einer gedachten Ebene über der Stadt, zur Sonne hin heller, am Horizont im Dunst
vec4 clouds(vec3 rd,vec3 base){
 float h=rd.y;if(h<.015)return vec4(0.);
 vec2 p=rd.xz/(h+.16);vec2 w=vec2(skyTime*.006,skyTime*.0025);
 vec2 wp=p+.35*vec2(fbm(p*.6+3.1),fbm(p*.6+7.7));
 float d=fbm(wp*1.3+w)+.3*fbm(wp*4.1+w*1.7)-.15;
 float cov=smoothstep(.5,.64,d);
 float cirrus=smoothstep(.5,.9,fbm(vec2(p.x*.35+p.y*.2,p.y*1.6)-w*.6))*.28;
 vec2 sf=normalize(sunDir.xz+1e-5);
 float d2=fbm((wp+sf*.16)*1.3+w)+.3*fbm((wp+sf*.16)*4.1+w*1.7)-.15;
 float lit=clamp(.62+(d-d2)*3.2,0.,1.);
 float lum=dot(horizon,vec3(.3,.5,.2));
 vec3 bright=mix(horizon,vec3(lum),.8)*2.5+sunCol*.3*dayF+sunsetCol*sunset*.55*pow(max(0.,dot(normalize(rd.xz+1e-5),sf))*.5+.5,2.);
 vec3 dark=mix(zenith,vec3(lum),.6)*1.05;
 vec3 c=mix(dark,bright,lit*mix(1.,.7,smoothstep(.62,.8,d)));
 float a=max(cov*.93,cirrus);
 a*=smoothstep(.015,.16,h);
 return vec4(c,a);
}
vec3 skyCol(vec3 rd){
 float h=rd.y,hp=max(h,0.);
 vec3 c=mix(horizon,zenith,pow(hp,.5));
 c=mix(c,below,smoothstep(0.,.25,-h));
 float mu=dot(rd,sunDir);
 vec2 fl=normalize(rd.xz+1e-5),sf=normalize(sunDir.xz+1e-5);
 c+=sunsetCol*pow(max(0.,dot(fl,sf))*.5+.5,4.)*exp(-hp*5.)*sunset;
 float g=.78,mie=(1.-g*g)/(12.566*pow(1.+g*g-2.*g*mu,1.5));
 c+=sunCol*mie*.035*dayF;
 // Sterne nur nachts und nur oberhalb des Dunstes
 if(nightF>.01&&h>.04){vec3 q=rd*190.;vec3 id=floor(q);float r=fract(sin(dot(id,vec3(12.99,78.23,37.72)))*43758.5);vec3 f=fract(q)-.5;
  c+=vec3(.9,.95,1.)*step(.9965,r)*smoothstep(.22,0.,length(f))*nightF*smoothstep(.04,.3,h)*(.5+r*.9)*.5;}
 vec4 cl=cloudsOn>.5?clouds(rd,c):vec4(0.);
 c+=sunCol*smoothstep(.99975,.99992,mu)*30.*step(-.02,sunDir.y)*(1.-isOrtho)*(1.-cl.a);
 c=mix(c,cl.rgb,cl.a);
 return c;
}
vec3 fogCol(vec3 rd){
 vec3 r=normalize(vec3(rd.x,max(rd.y,0.)*.35+.02,rd.z));
 vec3 c=mix(horizon,zenith,.12)*fogTint;
 float mu=dot(r,sunDir);float g=.6,mie=(1.-g*g)/(12.566*pow(1.+g*g-2.*g*mu,1.5));
 c+=sunCol*mie*inscatterSun*dayF;
 c+=sunsetCol*sunset*.35*pow(max(0.,mu)*.5+.5,3.);
 return c;
}
float lu(vec3 c){c=c/(1.+c);return dot(c,vec3(.299,.587,.114));}
vec3 fxaa(vec2 uv){vec2 p=rtTexel;
 vec3 cNW=texture2D(tColor,uv+vec2(-1.,-1.)*p).rgb,cNE=texture2D(tColor,uv+vec2(1.,-1.)*p).rgb,cSW=texture2D(tColor,uv+vec2(-1.,1.)*p).rgb,cSE=texture2D(tColor,uv+vec2(1.,1.)*p).rgb,cM=texture2D(tColor,uv).rgb;
 float lNW=lu(cNW),lNE=lu(cNE),lSW=lu(cSW),lSE=lu(cSE),lM=lu(cM);
 float lMin=min(lM,min(min(lNW,lNE),min(lSW,lSE))),lMax=max(lM,max(max(lNW,lNE),max(lSW,lSE)));
 if(lMax-lMin<max(.0312,lMax*.125))return cM;
 vec2 dir=vec2(-((lNW+lNE)-(lSW+lSE)),((lNW+lSW)-(lNE+lSE)));
 float red=max((lNW+lNE+lSW+lSE)*.03125,1./128.);float rcp=1./(min(abs(dir.x),abs(dir.y))+red);dir=clamp(dir*rcp,-8.,8.)*p;
 vec3 A=.5*(texture2D(tColor,uv+dir*(1./3.-.5)).rgb+texture2D(tColor,uv+dir*(2./3.-.5)).rgb);
 vec3 B=A*.5+.25*(texture2D(tColor,uv-dir*.5).rgb+texture2D(tColor,uv+dir*.5).rgb);
 float lB=lu(B);return (lB<lMin||lB>lMax)?A:B;}
vec3 aces(vec3 c){
 const mat3 i=mat3(vec3(.59719,.07600,.02840),vec3(.35458,.90834,.13383),vec3(.04823,.01566,.83777));
 const mat3 o=mat3(vec3(1.60475,-.10208,-.00327),vec3(-.53108,1.10813,-.07276),vec3(-.07367,-.00605,1.07602));
 c*=exposure/.6;c=i*c;vec3 a=c*(c+.0245786)-.000090537;vec3 b=c*(.983729*c+.4329510)+.238081;c=a/b;c=o*c;return clamp(c,0.,1.);
}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
void main(){
 vec3 col=fxaaOn>.5?fxaa(vUv):texture2D(tColor,vUv).rgb;float d=texture2D(tDepth,vUv).r;
 vec4 vp=invProj*vec4(vec3(vUv,d)*2.-1.,1.);vp/=vp.w;vec3 wp=(camWorld*vec4(vp.xyz,1.)).xyz;
 vec3 fwd=-normalize(camWorld[2].xyz);
 vec3 rd=isOrtho>.5?fwd:normalize(wp-camPos);
 if(d>=.99999){
  vec3 rs=rd;if(isOrtho>.5)rs=normalize(fwd+normalize(camWorld[1].xyz)*(vUv.y-.5)*.9+normalize(camWorld[0].xyz)*(vUv.x-.5)*.9*aspect);
  col=skyOn>.5?skyCol(rs):bgColor;
 }else{
  if(aoOn>.5){float a=texture2D(tAO,vUv).r;a=mix(1.,a,aoStrength);float l=dot(col,vec3(.2126,.7152,.0722));col*=mix(a,1.,smoothstep(1.2,4.,l));}
  if(fogOn>.5){
   float dist=isOrtho>.5?max(0.,-vp.z-orthoRef)+orthoEye:length(wp-camPos);
   float h1=wp.y,h0=isOrtho>.5?wp.y-rd.y*dist:camPos.y;
   float dh=h1-h0;float k=abs(dh)<.5?exp(-max(h0,0.)/fogH):fogH*(exp(-max(h0,0.)/fogH)-exp(-max(h1,0.)/fogH))/dh;
   float f=min(fogMax,1.-exp(-fogBeta*dist*k));
   col=mix(col,fogCol(rd),f);
  }
 }
 if(bloomOn>.5){
  vec3 b=texture2D(tBloom,vUv).rgb+texture2D(tBloom1,vUv).rgb;
  vec2 o2=b2Texel*.5,o3=b3Texel*.5;
  b+=.25*(texture2D(tBloom2,vUv+o2).rgb+texture2D(tBloom2,vUv-o2).rgb+texture2D(tBloom2,vUv+vec2(o2.x,-o2.y)).rgb+texture2D(tBloom2,vUv-vec2(o2.x,-o2.y)).rgb);
  b+=.25*(texture2D(tBloom3,vUv+o3).rgb+texture2D(tBloom3,vUv-o3).rgb+texture2D(tBloom3,vUv+vec2(o3.x,-o3.y)).rgb+texture2D(tBloom3,vUv-vec2(o3.x,-o3.y)).rgb);
  col+=b*bloomStrength;}
 if(debugAO>.5){gl_FragColor=vec4(vec3(texture2D(tAO,vUv).r),1.);return;}
 col=srgb(aces(col));
 col+=(ign(gl_FragCoord.xy+.5)-.5)/255.;
 gl_FragColor=vec4(col,1.);
}`;

function rt(w,h,o){const t=new THREE.WebGLRenderTarget(w,h,{depthBuffer:false,generateMipmaps:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,...o});t.texture.colorSpace=THREE.NoColorSpace;return t}

// Himmelsfunktion (Verlauf, Wolken, Sterne) als Text – index.js baut daraus auch die Spiegelumgebung der Stadt
export const SKY_FN=COMP_FS.slice(COMP_FS.indexOf('float h21(vec2 p)'),COMP_FS.indexOf('vec3 fogCol(vec3 rd)'));
export function createPost({renderer,render,opts}){
 const gl=renderer.getContext();
 const tri=new THREE.BufferGeometry();tri.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
 const quad=new THREE.Mesh(tri);quad.frustumCulled=false;const qcam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
 const M=(fs,u)=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false});
 const U=v=>({value:v});
 const aoMat=M(AO_FS,{tDepth:U(null),invProj:U(new THREE.Matrix4()),fullSize:U(new THREE.Vector2()),radius:U(1),projScale:U(1),isOrtho:U(0),intensity:U(1),bias:U(.1),maxPx:U(40)});
 const blurMat=M(BLUR_FS,{tAO:U(null),dir:U(new THREE.Vector2()),tolAbs:U(.05),tolRel:U(.04)});
 const downMat=M(DOWN_FS,{tSrc:U(null),texel:U(new THREE.Vector2()),threshold:U(1),knee:U(.5),first:U(0)});
 const upMat=M(UP_FS,{tSrc:U(null),texel:U(new THREE.Vector2())});upMat.blending=THREE.AdditiveBlending;upMat.transparent=true;
 const compU={tColor:U(null),tDepth:U(null),tAO:U(null),tBloom:U(null),tBloom1:U(null),tBloom2:U(null),tBloom3:U(null),b2Texel:U(new THREE.Vector2()),b3Texel:U(new THREE.Vector2()),invProj:U(new THREE.Matrix4()),camWorld:U(new THREE.Matrix4()),camPos:U(new THREE.Vector3()),isOrtho:U(0),orthoRef:U(0),orthoEye:U(100),aspect:U(1),
  sunDir:U(new THREE.Vector3(0,1,0)),sunCol:U(new THREE.Color()),zenith:U(new THREE.Color()),horizon:U(new THREE.Color()),below:U(new THREE.Color()),sunsetCol:U(new THREE.Color()),fogTint:U(new THREE.Color(1,1,1)),sunset:U(0),dayF:U(1),nightF:U(0),
  rtTexel:U(new THREE.Vector2()),fxaaOn:U(1),debugAO:U(0),skyTime:U(0),cloudsOn:U(1),aoOn:U(1),aoStrength:U(1),skyOn:U(1),fogOn:U(1),fogBeta:U(.0004),fogH:U(180),fogMax:U(.9),bloomOn:U(0),bloomStrength:U(0),exposure:U(1),inscatterSun:U(.5),bgColor:U(new THREE.Color())};
 const compMat=M(COMP_FS,compU);
 let main=null,ao=[],bloomD=[],bloomU=[],W=0,H=0,fmt='';
 const stats={format:'',size:[0,0],samples:0,calls:0};
 function makeMain(w,h){
  main?.dispose();
  const want=opts.hdr==='rg11b10'&&gl.getExtension('EXT_color_buffer_float');
  const o={samples:opts.msaa,type:want?THREE.UnsignedInt101111Type:THREE.HalfFloatType,format:want?THREE.RGBFormat:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false};
  main=rt(w,h,o);main.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);main.depthTexture.minFilter=main.depthTexture.magFilter=THREE.NearestFilter;
  main.resolveDepthBuffer=opts.depthResolve!==false;fmt=want?'R11G11B10F':'RGBA16F';stats.format=fmt;stats.samples=opts.msaa;
 }
 function ensure(w,h){
  if(w===W&&h===H&&main&&main.samples===opts.msaa&&stats.format===(opts.hdr==='rg11b10'?'R11G11B10F':'RGBA16F'))return;
  W=w;H=h;stats.size=[w,h];makeMain(w,h);
  for(const t of [...ao,...bloomD,...bloomU])t.dispose();
  const hw=Math.max(1,w>>1),hh=Math.max(1,h>>1);
  ao=[rt(hw,hh,{type:THREE.HalfFloatType,format:THREE.RGFormat,minFilter:THREE.LinearFilter}),rt(hw,hh,{type:THREE.HalfFloatType,format:THREE.RGFormat})];
  bloomD=[];bloomU=[];
  for(let i=1;i<=4;i++)bloomD.push(rt(Math.max(1,w>>i),Math.max(1,h>>i),{type:THREE.HalfFloatType,format:THREE.RGBAFormat}));
 }
 function pass(mat,target){quad.material=mat;renderer.setRenderTarget(target);render(quad,qcam);stats.calls++}
 // Abschnitte; frameState wird von index.js pro Bild gefüllt
 function runAO(camera){
  const invP=camera.projectionMatrixInverse,isO=camera.isOrthographicCamera?1:0;
  const u=aoMat.uniforms;u.tDepth.value=main.depthTexture;u.invProj.value.copy(invP);u.fullSize.value.set(W,H);u.isOrtho.value=isO;
  u.radius.value=isO?opts.aoRadiusOverview:opts.aoRadius;u.projScale.value=.5*camera.projectionMatrix.elements[5]*H;u.intensity.value=opts.aoIntensity;u.bias.value=opts.aoBias;u.maxPx.value=opts.aoMaxPx*(H/820);
  pass(aoMat,ao[0]);
  const b=blurMat.uniforms;b.tolAbs.value=isO?.6:.04;b.tolRel.value=isO?0:.035;
  b.tAO.value=ao[0].texture;b.dir.value.set(1/ao[0].width,0);pass(blurMat,ao[1]);
  b.tAO.value=ao[1].texture;b.dir.value.set(0,1/ao[0].height);pass(blurMat,ao[0]);
 }
 function runBloom(F){
  const d=downMat.uniforms;
  for(let i=0;i<4;i++){const src=i===0?main.texture:bloomD[i-1].texture;const sw=i===0?W:bloomD[i-1].width,sh=i===0?H:bloomD[i-1].height;
   d.tSrc.value=src;d.texel.value.set(1/sw,1/sh);d.first.value=i===0?1:0;d.threshold.value=F.bloomThreshold;d.knee.value=F.bloomThreshold*.5;pass(downMat,bloomD[i])}
  if(opts.bloomDebug!==3)return; // Hochrechenkette nur als Option (kostete im Bildlauf ~6 ms, Ursache offen)
  // Hochrechnen additiv in die Abwärtskette (keine Lese-/Schreibkonflikte, keine Extraziele)
  const u=upMat.uniforms,ac=renderer.autoClear;renderer.autoClear=false;
  try{for(let i=2;i>=0;i--){const src=bloomD[i+1];u.tSrc.value=src.texture;u.texel.value.set(1/src.width,1/src.height);pass(upMat,bloomD[i])}}finally{renderer.autoClear=ac}
 }
 function runComposite(camera,F){
  const invP=camera.projectionMatrixInverse,isO=camera.isOrthographicCamera?1:0;
  const c=compU;
  c.tColor.value=main.texture;c.tDepth.value=main.depthTexture;c.tAO.value=ao[0].texture;c.tBloom.value=bloomD[0].texture;c.tBloom1.value=bloomD[1].texture;c.tBloom2.value=bloomD[2].texture;c.tBloom3.value=bloomD[3].texture;c.b2Texel.value.set(1/bloomD[2].width,1/bloomD[2].height);c.b3Texel.value.set(1/bloomD[3].width,1/bloomD[3].height);
  c.invProj.value.copy(invP);c.camWorld.value.copy(camera.matrixWorld);c.camPos.value.setFromMatrixPosition(camera.matrixWorld);c.isOrtho.value=isO;c.aspect.value=W/H;c.rtTexel.value.set(1/W,1/H);
  c.skyTime.value=performance.now()*.001%10000;c.cloudsOn.value=opts.clouds===false?0:1;c.aoOn.value=F.ao?1:0;c.skyOn.value=F.sky?1:0;c.fogOn.value=F.fog?1:0;c.bloomOn.value=F.bloom?1:0;
  quad.material=compMat;renderer.setRenderTarget(null);
  render(quad,qcam);stats.calls++;
 }
 function run(camera,F){stats.calls=0;if(F.ao)runAO(camera);if(F.bloom&&opts.bloomDebug!==2)runBloom(F);runComposite(camera,F)}
 // Messhilfe: Stufe n-mal ausführen und mit GPU-Zeitabfrage messen (nur zur Analyse, nicht im Bildlauf)
 function stageFn(kind,camera,F){return kind==='ao'?()=>runAO(camera):kind==='bloom'?()=>runBloom(F):()=>runComposite(camera,F)}
 return {ensure,run,stageFn,get main(){return main},uniforms:compU,stats,dispose(){for(const t of [main,...ao,...bloomD,...bloomU])t?.dispose();for(const m of [aoMat,blurMat,downMat,upMat,compMat])m.dispose();tri.dispose()}};
}
