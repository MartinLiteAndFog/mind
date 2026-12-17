// Laubkronen: Die Kugelkrone aus park.js ist nur noch Ortsangabe. Auf ihrer Hülle hängen einzelne Blätter (mode 'leaves',
// je zwei Dreiecke, ohne Textur) oder Büschelkarten mit Blatt-Textur (mode 'cards'). Ein dunkler, grober Kern schließt Lücken und wirft den Schatten.
import * as THREE from 'three';
// Nachtlicht: Die Laternen der City sind keine echten Lichtquellen (nur Lichtflecken am Boden). Ihr Licht wird deshalb einmalig je Blatt
// aus Abstand und Richtung zur Laterne berechnet und als Attribut aLamp abgelegt; im Shader kostet es nur eine Multiplikation.
export function lampShader(sh,night){
 sh.uniforms.uLeafNight=night;
 sh.vertexShader='attribute vec4 aLamp;varying vec2 vLamp;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLamp=vec2(aLamp.x,normal.y*.5+.5);');
 sh.fragmentShader='varying vec2 vLamp;uniform float uLeafNight;\n'+sh.fragmentShader.replace('#include <opaque_fragment>','vec3 leafGrey=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.5,.2))),.55);outgoingLight+=(mix(diffuseColor.rgb,leafGrey,.35)*vec3(1.,.66,.32)*vLamp.x*vLamp.x*15.+leafGrey*vec3(.085,.105,.17)*(.2+.8*vLamp.y))*uLeafNight;\n#include <opaque_fragment>');
}
export function bakeLamps(meshes,lamps){
 let lit=0;
 for(const m of meshes){
  const g=m.geometry,p=g.attributes.position,n=g.attributes.normal,out=new Uint8Array(p.count*4),step=m.userData.leafVerts||1;g.computeBoundingBox();const b=g.boundingBox;
  const near=lamps.filter(l=>l.x>b.min.x-15&&l.x<b.max.x+15&&l.z>b.min.z-15&&l.z<b.max.z+15);
  if(near.length)for(let i=0;i<p.count;i+=step){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);let e=0;
   for(const l of near){const dx=l.x-x,dy=l.y-y,dz=l.z-z,d=Math.hypot(dx,dy,dz)+.01,reach=l.park?13:15;if(d>reach)continue;
    const w=1-(d/reach)**2,c=(dx*nx+dy*ny+dz*nz)/d;e+=(l.park?1:1.25)*w*w/(1+(d/3.4)**2)*(.10+.90*Math.max(0,(c+.25)/1.25))}
   if(e>.02)lit++;const v=Math.round(255*Math.sqrt(Math.min(1,e)));for(let k=0;k<step;k++)out[(i+k)*4]=v;
  }
  g.setAttribute('aLamp',new THREE.BufferAttribute(out,4,true));
 }
 return lit;
}
export function buildLeafCrowns(tiles,{mode='leaves',density=1,wind,night={value:0}}){
 let s=90210;const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296},rr=(a,b)=>a+(b-a)*rnd();
 const CARDS=mode==='cards';
 const DARK=[.012,.036,.007],MID=[.092,.172,.020],LIGHT=[.36,.45,.065]; // linear: Schatten, Grundton, Sonnenblatt
 const mix=(a,b,t)=>a+(b-a)*t,clamp=x=>x<0?0:x>1?1:x,norm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l]},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const meshes=[],stats={trees:0,leaves:0,triangles:0,coreTriangles:0};
 const patch=(m,key,flutter)=>{m.name='Park leaf';m.onBeforeCompile=sh=>{sh.uniforms.uWind=wind;lampShader(sh,night); // Name enthält „leaf“, damit streetglow die Kronen nicht wie Hauswände anstrahlt
   sh.vertexShader='uniform float uWind;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float wh=clamp((position.y-3.0)/9.0,0.0,1.0);float ph=uWind*1.25+position.x*.13+position.z*.09;
   transformed.x+=(sin(ph)*.20+sin(ph*2.7+position.y)*.05)*wh;transformed.z+=(cos(ph*.9)*.14+sin(ph*3.1+position.x)*.04)*wh;transformed.y+=sin(ph*1.7)*.04*wh;
   ${flutter?'float fl=sin(uWind*4.2+position.x*5.1+position.z*4.3+position.y*3.7)*.035*wh;transformed+=vec3(fl,-fl*.6,fl*.7);':''}`);
   if(flutter)sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>',THREE.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;',''));
  };m.customProgramCacheKey=()=>key;return m};
 const core=patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}),'park-leaf-core-v5',false);
 const leafMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78,side:THREE.DoubleSide});
 if(CARDS){leafMat.map=clusterTexture();leafMat.alphaTest=.42;leafMat.alphaToCoverage=true}
 patch(leafMat,'park-leaf-'+mode+'-v5',true);
 function clusterTexture(){
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  for(let i=0;i<26;i++){const a=rr(0,6.283),r=Math.sqrt(rnd())*82,x=128+Math.cos(a)*r,y=128+Math.sin(a)*r,w=rr(44,62),h=w*rr(.42,.56),v=Math.round(mix(150,255,i/25));
   g.save();g.translate(x,y);g.rotate(a+rr(-.7,.7));g.fillStyle=`rgb(${v},${v},${Math.round(v*.94)})`;g.beginPath();g.moveTo(-w/2,0);g.quadraticCurveTo(0,-h,w/2,0);g.quadraticCurveTo(0,h,-w/2,0);g.fill();
   g.strokeStyle='rgba(60,70,40,.28)';g.lineWidth=1.6;g.beginPath();g.moveTo(-w*.45,0);g.lineTo(w*.45,0);g.stroke();g.restore()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
 }
 const ico=new THREE.IcosahedronGeometry(1,1).attributes.position;
 for(const tile of tiles.values()){
  const byTree=new Map();for(const l of tile.lobes){if(!byTree.has(l.cc))byTree.set(l.cc,[]);byTree.get(l.cc).push(l)}
  const P=[],N=[],C=[],U=[],I=[],cp=[],cn=[],cc=[];
  for(const [ctr,all] of byTree){
   stats.trees++;const hull=all.filter(l=>l.level<2),big=all.filter(l=>l.level===0),{yMin,yMax,Rc}=all[0];
   for(const l of big)for(let i=0;i<ico.count;i++){const d=norm([ico.getX(i),ico.getY(i),ico.getZ(i)]),k=.98,y=l.c.y+d[1]*l.R*.92*k,t=clamp((y-yMin)/(yMax-yMin));
     cp.push(l.c.x+d[0]*l.R*k,y,l.c.z+d[2]*l.R*k);cn.push(d[0]*127,d[1]*127,d[2]*127);for(let q=0;q<3;q++)cc.push(255*mix(DARK[q],MID[q],.05+.22*t))}
   const tone=rr(.80,1.12),warm=rr(-.16,.20);
   for(const l of hull){
    const area=12.57*l.R*l.R,n=Math.round(area*(CARDS?2.7:6.2)*density*(l.level?1:.55));
    for(let i=0;i<n;i++){
     const y0=1-2*(i+.5)/n,rad=Math.sqrt(1-y0*y0),a=i*2.399963+l.R*9,j=.16,d=norm([Math.cos(a)*rad+rr(-j,j),y0+rr(-j,j),Math.sin(a)*rad+rr(-j,j)]);
     const off=1+(rnd()<.22?rr(.04,.22):rr(-.05,.06)),p=[l.c.x+d[0]*l.R*off,l.c.y+d[1]*l.R*.92*off,l.c.z+d[2]*l.R*off];
     let near=9;for(const o of hull){if(o===l)continue;const q=Math.hypot(p[0]-o.c.x,(p[1]-o.c.y)/.92,p[2]-o.c.z)/o.R;if(q<near)near=q;if(near<.93)break}
     if(near<.93)continue;
     const out=norm([p[0]-ctr.x,(p[1]-ctr.y)*.8,p[2]-ctr.z]);if(d[0]*out[0]+d[1]*out[1]+d[2]*out[2]<-.25)continue;
     // Schattenfarbe: Höhe in der Krone, Lage am Ballen (oben hell, unten dunkel), Nähe zum Nachbarballen (Spalte = dunkel)
     const t=clamp((p[1]-yMin)/(yMax-yMin)),gap=clamp((near-.93)/.42),lit=clamp(-.10+.36*t+.40*(d[1]*.5+.5)+.34*gap)*rr(.72,1.2)*tone,c=[0,0,0];
     for(let q=0;q<3;q++)c[q]=lit<.5?mix(DARK[q],MID[q],lit*2):mix(MID[q],LIGHT[q],Math.min(1,(lit-.5)*2));c[0]*=1+warm+rr(-.05,.07);c[2]*=1-warm;
     const sn=norm([d[0]*.55+out[0]*.45+rr(-.22,.22),d[1]*.55+out[1]*.45+.22+rr(-.22,.22),d[2]*.55+out[2]*.45+rr(-.22,.22)]);
     // Blattspitze hängt nach unten und leicht nach außen
     const fn=norm([d[0]+rr(-.65,.65),d[1]+.35+rr(-.5,.5),d[2]+rr(-.65,.65)]);let tip=norm([d[0]*.5+rr(-.7,.7),-.75+rr(-.4,.5),d[2]*.5+rr(-.7,.7)]);const side=norm(cross(tip,fn));tip=norm(cross(fn,side));
     const L=CARDS?rr(.95,1.4):rr(.46,.80),W=CARDS?L*.5:L*rr(.24,.31),b=P.length/3;
     const v=CARDS?[[-.5,-1,0,0,0],[-.5,1,0,0,1],[.5,1,0,1,1],[.5,-1,0,1,0]]:[[-.45,0,0,0,0],[-.05,1,.10,0,0],[.55,0,-.06,0,0],[-.05,-1,.10,0,0]];
     for(const [x,y,z,u,w] of v){for(let q=0;q<3;q++)P.push(p[q]+tip[q]*x*L+side[q]*y*W+fn[q]*z*L);N.push(sn[0]*127,sn[1]*127,sn[2]*127,0);const e=CARDS?1:(x>.4?1.12:x<-.3?.82:1);C.push(Math.min(255,c[0]*e*255),Math.min(255,c[1]*e*255),Math.min(255,c[2]*e*255),255);if(CARDS)U.push(u,w)}
     I.push(b,b+1,b+2,b,b+2,b+3);stats.leaves++;stats.triangles+=2;
    }
   }
  }
  if(!P.length)continue;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(N),4,true));g.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(C),4,true));if(CARDS)g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(P.length/3>65535?new THREE.Uint32BufferAttribute(I,1):new THREE.Uint16BufferAttribute(I,1));g.computeBoundingSphere();
  const k=new THREE.BufferGeometry();k.setAttribute('position',new THREE.Float32BufferAttribute(cp,3));k.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(cn),3,true));k.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(cc),3,true));k.computeBoundingSphere();stats.coreTriangles+=cp.length/9;
  const a=new THREE.Mesh(g,leafMat),b=new THREE.Mesh(k,core);a.receiveShadow=true;a.castShadow=false;b.castShadow=b.receiveShadow=true;a.userData.leafVerts=4;a.name='Laub';b.name='Laubkern';meshes.push(a,b);
 }
 return {meshes,stats};
}
