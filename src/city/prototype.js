import {addContextFacadeData,installContextFacade,contextNight} from './context-facade.js';
import {applyStreetRealism} from './street-material-realism.js';
import {loadRiggedCharacter} from './rigged-character.js';
import {applyCitySignFaces} from './city-sign-faces.js';
import {contactShadowHeight} from './city-contact-shadow.js';
import {createActorWorldSync} from './city-actor-world-sync.js';
import {pilotSpaces,assignSpaces,PILOT_BIN} from './city-spaces.js';
import {createSpaceGeometry} from './architecture-space-geometry.js';
import {createSpaceRenderController} from './city-space-render.js';
import {createSpaceNavigation} from './city-space-navigation.js';
import {createQuantOffice,QUANT_OFFICE,QUANT_DESKS} from './quant-office.js';
import {createQuantWorkbench} from './quant-workbench.js';
import {applyConversationPose} from './conversation-pose.js';
import * as THREE from 'three';
import {createVehicle,updateVehicleLights} from './vehicles.js';
import {setupCityLighting,buildLightPools} from './lighting.js';
import {buildNYCStreets} from './streetscape.js';
import {buildPaving} from './paving.js';
import {buildPark} from './park.js';
import {makeSocialFigures,animateSocialFigures} from './social-figures.js';
import {contactAdjacency,chooseMeeting,isLinkedMeeting} from './contact-meetings.js';
import {createPedestrianRoutes,attachPedestrianRoutes,advancePedestrians} from './pedestrian-motion.js';
import {createFigureModels} from './figure-models.js';
import {equipNickCave,createStreetWorld,createStreetPlayer} from './nick-cave.js';
import {buildRoofscape} from './roofscape.js';
import {applyArchitectureFinishes} from './architecture-materials.js';
import {applyArchitectureGlazing} from './architecture-glazing.js';
import {buildStorefrontDetails} from './architecture-storefronts.js';
import {buildStreetEntryDetails} from './architecture-street-entries.js';
import {prepareConnectedShopInteriors} from './architecture-shop-interiors.js';
import {memorialLocation,buildMemorial} from './memorial.js';
import {createManhattanFlight} from './manhattan.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const $=id=>document.getElementById(id);
let streetPlayer=null,streetWorld=null,spaceNav=null,spaceRenderer=null,pilotBuilding=null,pilotRooms=[],roomAssignments=[],quantOffice=null,quantBuilding=null,quantNodeIds=new Set(),quantParents=new Map(),officeLabels=[],quantWorkbench=null,quantDecisions=[],quantReadState={ok:false,at:null};
const scene=new THREE.Scene();scene.background=new THREE.Color(0xcbd8db);scene.fog=null;
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.debug.checkShaderErrors=new URLSearchParams(location.search).has('shaderDebug');renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.setSize(innerWidth,innerHeight,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;$('stage').append(renderer.domElement);
const camera=new THREE.OrthographicCamera(-100,100,60,-60,.1,1800);camera.position.set(-118,185,-155);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(7,12,-7);controls.enableDamping=true;controls.minZoom=.65;controls.maxZoom=3.5;controls.maxPolarAngle=Math.PI*.43;controls.minPolarAngle=.25;controls.update();
scene.add(new THREE.HemisphereLight(0xe1ecff,0x948574,.65));const sun=new THREE.DirectionalLight(0xfff0da,1.75);sun.position.set(-110,145,-145);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=3;Object.assign(sun.shadow.camera,{left:-120,right:120,top:120,bottom:-120,near:1,far:340});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.065;sun.shadow.bias=-.00015;scene.add(sun);
let seed=492;const rnd=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};const rr=(a,b)=>a+(b-a)*rnd();
const mats=new Map();const mat=(color,roughness=.85)=>{const k=color+':'+roughness;if(!mats.has(k))mats.set(k,new THREE.MeshStandardMaterial({color,roughness}));return mats.get(k)};
function outdoorReflection(){
 const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d'),sky=g.createLinearGradient(0,0,0,512);sky.addColorStop(0,'#4279ad');sky.addColorStop(.35,'#93b7d3');sky.addColorStop(.49,'#f8e0b6');sky.addColorStop(.52,'#9b9b8a');sky.addColorStop(1,'#686d68');g.fillStyle=sky;g.fillRect(0,0,1024,512);
 for(let i=0;i<80;i++){const x=i*13,h=rr(8,50);g.fillStyle=i%4===0?'#687c88':'#8c9798';g.fillRect(x,260-h,rr(8,19),h+10)}
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.mapping=THREE.EquirectangularReflectionMapping;const gen=new THREE.PMREMGenerator(renderer);scene.environment=gen.fromEquirectangular(tx).texture;scene.environmentIntensity=.38;tx.dispose();gen.dispose()
}
outdoorReflection();
let photoSky=null,towerSky=null,towerRaw=null,heroModel=null,heroGroup=null,heroLOD=null,heroHighTriangles=0,heroLowTriangles=0;try{photoSky=await new HDRLoader().loadAsync('/city/models/daylight.hdr');photoSky.mapping=THREE.EquirectangularReflectionMapping;const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromEquirectangular(photoSky).texture;scene.environmentIntensity=1.0;pmrem.dispose()}catch(e){console.warn('Photographic HDRI fallback',e)}
try{const sky=await new HDRLoader().loadAsync('/city/models/open-daylight.hdr');sky.mapping=THREE.EquirectangularReflectionMapping;const pmrem=new THREE.PMREMGenerator(renderer);towerSky=pmrem.fromEquirectangular(sky).texture;towerRaw=sky;pmrem.dispose()}catch(e){console.warn('Tower HDRI fallback',e)}
const photoImages=new Map();
await Promise.all(['brick','stone','asphalt','walk','grass'].map(async kind=>{for(const channel of ['diff','nor_gl']){try{const image=new Image();image.src='/city/textures/'+kind+'_'+channel+'.jpg';await image.decode();photoImages.set(kind+'_'+channel,image)}catch{}}}));
function photoTexture(kind,channel,repeat=1){const img=photoImages.get(kind+'_'+channel);if(!img)return null;const t=new THREE.Texture(img);t.colorSpace=channel==='diff'?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repeat,repeat);t.anisotropy=8;t.needsUpdate=true;return t}
const boxGeo=new THREE.BoxGeometry(1,1,1),sphereGeo=new THREE.IcosahedronGeometry(1,1),cylGeo=new THREE.CylinderGeometry(1,1,1,10);
function mesh(geo,m,x,y,z,sx,sy,sz,parent=scene,shadow=true){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o}
const box=(x,y,z,w,h,d,c,p=scene,shadow=true)=>mesh(boxGeo,c?.isMaterial?c:mat(typeof c==='number'||typeof c==='string'?c:0xaaaaaa),x,y,z,w,h,d,p,shadow);
const cyl=(x,y,z,r,h,c,p=scene)=>mesh(cylGeo,mat(c),x,y,z,r,h,r,p);
const ball=(x,y,z,r,c,p=scene)=>mesh(sphereGeo,mat(c),x,y,z,r,r,r,p);
function surface(kind){
 const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');const colors={asphalt:'#414750',walk:'#bfb3a1',roof:'#817b71',grass:'#638b3e'};ctx.fillStyle=colors[kind];ctx.fillRect(0,0,256,256);
 for(let i=0;i<18000;i++){ctx.fillStyle=i%2?'rgba(255,255,255,.055)':'rgba(0,0,0,.07)';ctx.fillRect(rnd()*256,rnd()*256,rr(.4,2),rr(.4,2))}
 if(kind==='walk'){ctx.strokeStyle='#6b655c66';ctx.lineWidth=1.2;for(let i=0;i<256;i+=32){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,256);ctx.moveTo(0,i);ctx.lineTo(256,i);ctx.stroke()}}
 if(kind==='roof'){for(let i=0;i<45;i++){const x=rnd()*256,y=rnd()*256,r=rr(7,40),d=ctx.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,i%2?'#3c403b55':'#f1e4c535');d.addColorStop(1,'#77777700');ctx.fillStyle=d;ctx.fillRect(x-r,y-r,2*r,2*r)}ctx.strokeStyle='#4b4c4544';for(let i=0;i<256;i+=16){ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(256,i);ctx.stroke()}}
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(kind==='walk'?12:8,kind==='walk'?12:8);tx.anisotropy=8;return new THREE.MeshStandardMaterial({map:tx,roughness:.95,bumpMap:tx,bumpScale:kind==='asphalt'?.07:.035});
}
function photoSurface(kind,repeat,tint=0xffffff){let base=photoTexture(kind,'diff',repeat);const normal=photoTexture(kind,'nor_gl',repeat);if(!base)return surface(kind);if(kind==='grass'||kind==='walk'){const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');g.fillStyle=kind==='grass'?'#718e3e':'#c6bca9';g.fillRect(0,0,1024,1024);g.globalCompositeOperation='soft-light';g.globalAlpha=kind==='grass'?.58:.46;g.drawImage(photoImages.get(kind+'_diff'),0,0,1024,1024);base.dispose();base=new THREE.CanvasTexture(c);base.colorSpace=THREE.SRGBColorSpace;base.wrapS=base.wrapT=THREE.RepeatWrapping;base.repeat.set(repeat,repeat);base.anisotropy=8;tint=0xffffff}return new THREE.MeshStandardMaterial({color:tint,map:base,normalMap:normal,normalScale:new THREE.Vector2(.35,.35),roughness:.94})}
const asphalt=photoSurface('asphalt',9,0x939597),walk=photoSurface('walk',12,0xcac1b2),grassSurface=photoSurface('grass',13,0xc6cfac),roofSurface=surface('roof'),stone=0xb9a892;
box(0,-.8,0,350,1.3,350,0xaab3a4);
function road(x,z,w,d){box(x,-.01,z,w,.16,d,asphalt,scene,false)}
function slab(x,z,w,d,c=walk){box(x,.12,z,w,.4,d,c,scene,false)}
road(0,0,22,280);road(0,0,280,22);road(87,0,14,280);road(0,83,280,15);road(-102,0,14,280);road(0,-91,280,14);
for(const [x,z,w,d] of [[-56,-47,87,75],[46,-47,68,75],[-56,46,87,68],[46,46,68,68],[125,-47,59,75],[125,46,59,68],[-56,122,87,62],[46,122,68,62]])slab(x,z,w,d);
for(let z=-130;z<137;z+=7){if(Math.abs(z)<17||Math.abs(z-83)<12||Math.abs(z+91)<12)continue;box(0,.1,z,.17,.025,3.1,0xeed8a3,scene,false)}
for(let x=-130;x<139;x+=7){if(Math.abs(x)<17||Math.abs(x-87)<12||Math.abs(x+102)<12)continue;box(x,.1,0,3.1,.025,.17,0xeed8a3,scene,false)}
for(const [cx,cz] of [[0,0],[87,0],[0,83],[-102,0],[0,-91]])for(let i=-5;i<=5;i++){for(const s of [-1,1]){box(cx+i*1.6,.12,cz+s*8,1,.025,3.2,0xf5ebd7,scene,false);box(cx+s*8,.12,cz+i*1.6,3.2,.025,1,0xf5ebd7,scene,false)}}
function streetText(text,x,z,rotation){const c=document.createElement('canvas');c.width=512;c.height=64;const g=c.getContext('2d');g.font='bold 38px Arial';g.fillStyle='#eee6d4';g.textAlign='center';g.textBaseline='middle';g.fillText(text,256,32);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const p=new THREE.Mesh(new THREE.PlaneGeometry(23,2.9),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));p.rotation.set(-Math.PI/2,0,rotation);p.position.set(x,.36,z);scene.add(p)}streetText('E 23rd St',-37,0,0);streetText('Madison Ave',0,-32,Math.PI/2);
function facade(w,h,base,glass=false,style='auto'){
 const c=document.createElement('canvas'), e=document.createElement('canvas');c.width=e.width=512;c.height=e.height=768;const g=c.getContext('2d'),em=e.getContext('2d');const W=c.width,H=c.height;const col=new THREE.Color(base);
 const brick=!glass&&(style==='brick'||(style==='auto'&&col.r-col.b>.12&&rnd()<.66)), limestone=!glass&&!brick;
 if(brick) col.lerp(new THREE.Color('#a6533d'),.52);else if(limestone)col.lerp(new THREE.Color('#d1c1a6'),.2);
 const bump=document.createElement('canvas');bump.width=W;bump.height=H;const bumpCtx=bump.getContext('2d');bumpCtx.fillStyle=glass?'#9a9a9a':'#d0d0d0';bumpCtx.fillRect(0,0,W,H);g.fillStyle=col.getStyle();g.fillRect(0,0,W,H);em.fillStyle='#000';em.fillRect(0,0,W,H);
 if(!glass){const bh=brick?8:27,bw=brick?24:60;for(let y=0;y<H;y+=bh){for(let x=-(Math.floor(y/bh)%2)*bw/2;x<W;x+=bw){g.fillStyle=col.clone().multiplyScalar(rr(.79,1.13)).getStyle();g.fillRect(x+1,y+1,bw-1.6,bh-1.1)}}for(let i=0;i<6000;i++){g.fillStyle=i%2?'#ffffff0d':'#00000012';g.fillRect(rnd()*W,rnd()*H,rr(.3,2),rr(.3,2))}}
 if(!glass){const img=photoImages.get((brick?'brick':'stone')+'_diff');if(img){g.save();g.globalAlpha=brick?.52:.52;g.globalCompositeOperation='overlay';const size=brick?160:235;for(let yy=0;yy<H;yy+=size)for(let xx=0;xx<W;xx+=size)g.drawImage(img,xx,yy,size,size);g.restore()}}
 const nx=Math.max(2,Math.round(w/(glass?2.45:3.1))),ny=Math.max(2,Math.round(h/(glass?3.5:3.6))),cw=W/nx,ch=H/ny;
 for(let row=0;row<ny;row++)for(let n=0;n<nx;n++){const x=n*cw,y=row*ch,lit=false,pad=glass?.045:.19,ww=cw*(1-2*pad),hh=ch*(glass?.86:.68),xx=x+cw*pad,yy=y+ch*.1;
 if(!glass){g.fillStyle=brick?'#523b32':'#706759';g.fillRect(xx-2,yy-2,ww+4,hh+5);g.fillStyle=brick?'#c5a58b':'#e7d5b9';g.fillRect(xx-3,yy-4,ww+6,3);g.fillRect(xx-4,yy+hh+2,ww+8,4)}
 const grad=g.createLinearGradient(xx,yy,xx+ww,yy+hh);if(lit){grad.addColorStop(0,'#ffe3a2');grad.addColorStop(.55,'#c38d51');grad.addColorStop(1,'#6d4c38')}else{grad.addColorStop(0,glass?'#9ebbc9':'#8ba8b5');grad.addColorStop(.37,'#567f91');grad.addColorStop(.44,'#7797a1');grad.addColorStop(1,'#263f4c')}
 g.fillStyle=grad;g.fillRect(xx,yy,ww,hh);bumpCtx.fillStyle=glass?'#838383':'#555555';bumpCtx.fillRect(xx,yy,ww,hh);if(lit){em.fillStyle=glass?'#aa7638':'#d09144';em.fillRect(xx,yy,ww,hh);g.fillStyle='#5e493e88';g.fillRect(xx,yy+hh*.72,ww,hh*.28);g.fillStyle='#f8c779';g.fillRect(xx+ww*.2,yy+hh*.17,ww*.3,hh*.08)}
 if(((row*37+n*17+Math.floor(w*13+h*17+base.toString().length*7))%11)<4){
 const warm=em.createLinearGradient(0,yy,0,yy+hh);warm.addColorStop(0,'#ffc98d');warm.addColorStop(.24,'#c7a781');warm.addColorStop(.75,'#906b48');warm.addColorStop(1,'#392c21');em.fillStyle=warm;em.fillRect(xx+1,yy+1,ww-2,hh-2);em.fillStyle='#24201a';em.fillRect(xx+ww*.48,yy,Math.max(1,ww*.055),hh);if(!glass)em.fillRect(xx,yy+hh*.5,ww,Math.max(1,hh*.045));em.fillStyle='#ffe4b9';em.fillRect(xx+ww*.22,yy+hh*.12,ww*.46,hh*.075);}
 g.fillStyle=glass?'#2a3b43':'#c6b7a3';g.fillRect(xx+ww*.48,yy,Math.max(1,ww*.055),hh);if(!glass)g.fillRect(xx,yy+hh*.5,ww,Math.max(1,hh*.045));else{g.fillStyle='#b4c1bd';g.fillRect(x,y,cw,Math.max(2,ch*.075));g.fillRect(x,y,cw*.055,ch)}
 if(!glass&&row%3===0){g.fillStyle='#e4c9a14d';g.fillRect(x,y+ch*.94,cw,2)}
 }
 const tx=new THREE.CanvasTexture(c),et=new THREE.CanvasTexture(e),bt=new THREE.CanvasTexture(bump);tx.colorSpace=et.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;
 const m=new THREE.MeshStandardMaterial({map:tx,bumpMap:bt,bumpScale:glass?.025:.16,emissiveMap:et,emissive:0xffdab0,emissiveIntensity:0,roughness:glass?.28:.88,metalness:glass?.23:0});m.userData.cityFacade=true;return m
}
function roofDetails(g,w,d,h,glass){
 const rim=glass?0x718082:0xc2ad91, metal=0x6a6f6b;
 box(0,h+.66,-d/2,w+.5,.8,.42,rim,g);box(0,h+.66,d/2,w+.5,.8,.42,rim,g);box(-w/2,h+.66,0,.42,.8,d,rim,g);box(w/2,h+.66,0,.42,.8,d,rim,g);
 for(let i=0;i<Math.max(1,w/12);i++){const x=rr(-w*.35,w*.35),z=rr(-d*.34,d*.34);box(x,h+1.15,z,2.9,1.25,2.1,metal,g);box(x,h+1.81,z,2.4,.09,1.7,0xa5aaa0,g);for(let n=0;n<5;n++)box(x-1+n*.46,h+1.88,z,.09,.04,1.5,0x525a56,g,false)}
 if(!glass&&w>12&&h<45){const x=-w*.26,z=d*.23;box(x,h+1.4,z,3.5,2.6,3.4,0xa08c75,g);box(x,h+2.8,z,3.8,.22,3.8,0x796c5c,g);cyl(x+w*.16,h+2,z-d*.18,.22,3,0x4e5551,g)}
 if(glass){for(let i=0;i<3;i++){box(-w*.28+i*w*.28,h+.9,-d*.32,1.9,.7,1.5,0x5c5148,g);ball(-w*.28+i*w*.28,h+1.8,-d*.32,.8,0x6d9148,g)}}
}
function fireEscape(g,w,d,h){
 const x=w*.5+.85,z=d*.07,iron=0x433d36;
 for(let y=4.5;y<h-2;y+=4){box(x,y,z,1.8,.16,3.8,iron,g);box(x+.8,y+.63,z,.1,1.2,3.8,iron,g);for(let zz=-1.6;zz<=1.6;zz+=.75)box(x+.84,y+.6,z+zz,.07,1.1,.07,iron,g);if(y+4<h){const st=box(x,y+2,z, .75,.13,4.6,iron,g);st.rotation.x=.83}}
}
for(const side of [-1,1])for(let i=-95;i<95;i+=12){if(Math.abs(i)<18||Math.abs(i-87)<12||Math.abs(i+91)<12)continue;box(i,.12,side*10.1,8.5,.025,.13,0xcca875,scene,false);box(side*10.1,.12,i,.13,.025,8.5,0xcca875,scene,false)}
const sites=[];const clickable=[];
function register(id,title,kind,text,tone,point,obj){const s={id,title,kind,text,tone,point,obj};sites.push(s);if(obj){obj.userData.site=id;clickable.push(obj)}return s}
function building(x,z,w,d,h,base,glass=false,site=null){const g=new THREE.Group();scene.add(g);g.position.set(x,0,z);const f=facade(w,h,base,glass),side=facade(d,h,base,glass);const roof=roofSurface;const b=new THREE.Mesh(boxGeo,[side,side,roof,roof,f,f]);b.position.y=h/2+.4;b.scale.set(w,h,d);b.castShadow=b.receiveShadow=true;g.add(b);box(0,h+.5,0,w+.55,.65,d+.55,roofSurface,g);box(0,.7,0,w+.25,1.1,d+.25,0x9b8a78,g);for(let i=0;i<Math.max(1,w/10);i++)box(rr(-w*.33,w*.33),h+1.1,rr(-d*.28,d*.28),rr(1.7,3.5),1.2,rr(2,4),0x777e7a,g);if(!glass&&h<45&&w>13&&rnd()<.6){const tx=w*.3,tz=-d*.2;cyl(tx,h+2.9,tz,1.65,3,0x725743,g);cyl(tx,h+4.55,tz,1.8,.35,0x554b3d,g);for(const dx of [-1,1])for(const dz of [-1,1])box(tx+dx,h+1.2,tz+dz,.18,2,.18,0x494941,g)}
roofDetails(g,w,d,h,glass);if(!glass&&h<38&&h>15&&w>12&&rnd()<.6)fireEscape(g,w,d,h);
if(!glass){for(let y=4.2;y<h;y+=12){box(0,y,-d/2-.08,w+.35,.20,.28,0xc0ad95,g);box(-w/2-.08,y,0,.28,.20,d+.35,0xc0ad95,g)}} 
if(!glass&&site){for(let y=5.5;y<h-1;y+=3.6){for(let x=-w/2+1.6;x<w/2-1;x+=3.1){box(x,y,-d/2-.16,2.0,.15,.45,0xc3b09a,g);}}}
if(site)register(...site,new THREE.Vector3(x,h+3,z),b);return g}
const shopGlow=new THREE.MeshStandardMaterial({color:0x738b90,emissive:0x000000,emissiveIntensity:0,roughness:.26});
shopGlow.name='city shop glow';
function storefront(g,x,z,w,clr,sign){box(x,2.0,z,w,3,.35,0x3f5150,g);for(let i=0;i<Math.floor(w/2);i++)box(x-w/2+1+i*2,1.9,z-.21,1.55,2.35,.10,shopGlow,g);const aw=box(x,3.8,z-.85,w+.3,.17,2,clr,g);aw.rotation.x=-.24;box(x,3.48,z-1.77,w+.3,.38,.12,clr,g);for(let i=0;i<w;i+=1.3)box(x-w/2+i+.4,3.83,z-.85,.45,.10,1.9,0xf5ead4,g);if(sign){const c=document.createElement('canvas');c.width=512;c.height=96;const ctx=c.getContext('2d');ctx.fillStyle='#24342f';ctx.fillRect(0,0,512,96);ctx.fillStyle='#fff4cb';ctx.font='bold 54px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(sign,256,48);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const p=new THREE.Mesh(new THREE.PlaneGeometry(w,1.6),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));p.rotation.y=Math.PI;p.position.set(x,4.8,z-.45);g.add(p)}}
const hq=building(30,34,25,30,39,'#687f8e',true,['hq','Glenn HQ','Agents','42 active agents · 7 idle. Dispatch and coordination.','#56e4d3']);storefront(hq,0,-15.25,22,0x427b6b,'GLENN HQ');
building(34,40,17,18,53,'#69827e',true);building(37,43,12,13,70,'#738e95',true);
const shop=building(61,23,19,17,14,'#b16e54',false,['customers','Customer requests','Demand','Demo: 12 open requests. Each person in the queue represents an unresolved request.','#f1c96b']);storefront(shop,0,-8.7,17,0x9c4637,'COFFEE');
const rev=building(44,23,13,17,16,'#c6b295',false,['revenue','Revenue','Business','Demo: $124,580 revenue. A busy storefront represents customer activity, not a financial feed.','#94df83']);storefront(rev,0,-8.7,12,0x547b4d,'MARKET');
building(73,24,7,18,22,'#ac9984');building(63,49,26,28,25,'#a58a77');building(63,51,19,20,33,'#9b8a76');building(21,62,18,20,28,'#a6624f');building(46,66,23,14,19,'#b6a48b');
building(-27,35,28,35,24,'#c6b8a2');building(-27,41,20,23,36,'#c0aa8c');building(-59,28,27,22,13,'#c2af93');building(-83,33,16,30,30,'#a0a29b',true);building(-51,59,34,22,22,'#ab644e');building(-81,59,17,21,35,'#b9a891');
building(72,-74,19,17,11,'#aa785f');building(24,-73,21,18,10,'#b7a089');building(25,-26,15,12,8,'#b66f51');
for(let i=0;i<18;i++){const x=i<9?rr(101,149):rr(-90,76),z=i<9?rr(-77,76):rr(100,144);building(x,z,rr(12,21),rr(13,20),rr(20,58),['#a99580','#c2b097','#9e9d8e','#aa8d79'][i%4],i%5===0)}
// Madison Square Park
box(-56,.32,-47,81,.16,69,0x6e964d);box(-56,.44,-47,79,.12,6,0xcac0a6);box(-56,.44,-47,6,.12,67,0xcac0a6);box(-56,.44,-19,79,.12,3,0xcac0a6);box(-20,.44,-47,3,.12,65,0xcac0a6);
const greens=[0x365a2b,0x577a29,0x7d9138,0x31582c,0x73954a,0x9ca143];
const leafGeo=new THREE.IcosahedronGeometry(1,2),leafLowGeo=new THREE.IcosahedronGeometry(1,1);const foliageBatches=[];
const lp=leafGeo.attributes.position;for(let i=0;i<lp.count;i++){const x=lp.getX(i),y=lp.getY(i),z=lp.getZ(i),k=1+.09*Math.sin(x*17+y*9+z*13)+.09*Math.sin(y*21-z*11);lp.setXYZ(i,x*k,y*k,z*k)}leafGeo.computeVertexNormals();
function branch(a,b,r){const v=b.clone().sub(a),m=a.clone().add(b).multiplyScalar(.5);const o=mesh(cylGeo,mat(0x66503b),m.x,m.y,m.z,r,v.length(),r);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize())}
function tree(x,z,size=1){
 const height=rr(4.5,6.6)*size;const trunk=new THREE.Vector3(x,0,z),top=new THREE.Vector3(x+rr(-.35,.35)*size,height*.82,z+rr(-.35,.35)*size);branch(trunk,top,.16*size);
 const width=rr(1.8,2.6)*size;for(let j=0;j<7;j++){const ang=j*2.399+rr(-.3,.3),r=width*rr(.35,.8),end=new THREE.Vector3(x+Math.cos(ang)*r,height*rr(.66,.93),z+Math.sin(ang)*r);branch(new THREE.Vector3(x,height*rr(.35,.62),z),end,.065*size);for(let n=0;n<5;n++){const q=rr(.90,1.43)*size;const color=greens[(j+n+Math.floor(rr(0,greens.length)))%greens.length];mesh(leafGeo,mat(color),end.x+rr(-.9,.9)*size,end.y+rr(-.45,1.1)*size,end.z+rr(-.9,.9)*size,q*1.1,q*.95,q)}}
}
for(let i=0;i<95;i++){const x=rr(-93,-16),z=rr(-79,-15);if(Math.abs(x+56)<6||Math.abs(z+47)<5||Math.abs(z+19)<2||Math.hypot(x+56,z+47)<10)continue;tree(x,z,rr(.85,1.35))}
for(const z of [-75,-63,-31,-14,18,40,65])for(const x of [-14,14,82])if(!(x===-14&&z<0))tree(x,z,.65);
for(let i=0;i<6;i++){const x=-87+i*12;box(x,.9,-42,3.5,.4,1,0x745a41);box(x,1.5,-41.6,3.5,.7,.15,0x745a41);box(x-1,.5,-42,.2,1,.8,0x424945);box(x+1,.5,-42,.2,1,.8,0x424945)}
cyl(-56,.8,-47,3,1.3,0xc9beab);box(-56,2,-47,1.7,2,1.7,0xb8b09e);cyl(-56,3.8,-47,.45,1.7,0x6b8777);ball(-56,4.9,-47,.43,0x6b8777);
const parkEdge=0xa79c7c;
for(const [x,z,w,d] of [[-56,-81,80,.65],[-56,-13,80,.65],[-96,-47,.65,68],[-16,-47,.65,68]])box(x,.42,z,w,.36,d,parkEdge);
for(let i=0;i<32;i++){const x=-91+i*2.15;if(Math.abs(x+56)<7)continue;for(const z of [-78,-16]){ball(x,.73,z,.75,0x456331);if(i%3===0)ball(x,.95,z,.32,[0xc87c89,0xe3b56c,0xb95d64][i%3])}}
for(let i=0;i<7;i++){const x=-89+i*10.4;box(x,.54,-19,4.0,.38,.9,0x8a6c50);box(x,.95,-18.55,4,.65,.1,0x5c5143)}
for(const [x,z] of [[-78,-47],[-37,-47],[-56,-67],[-56,-27]]){cyl(x,2.35,z,.12,4.2,0x3e4943);ball(x,4.5,z,.24,0xffdca1)}
register('park','Madison Square Park','People','People and conversations. The park acts as a social meeting space.','#a8d88a',new THREE.Vector3(-56,5,-47));
const kiosk=new THREE.Group();scene.add(kiosk);kiosk.position.set(-28,0,-23);box(0,2,0,10,4,7,0x53744d,kiosk);storefront(kiosk,0,-3.6,9,0x507845,'SHAKE SHACK');box(0,4.2,0,11,.4,8,0x626e53,kiosk);
// Street lamps
for(const x of [-90,-70,-50,-30,14,34,54,74])for(const z of [-12,12]){cyl(x,2.6,z,.11,5,0x4d5651);box(x+.6,5,z,1.3,.13,.18,0x4d5651);ball(x+1.2,4.9,z,.22,0xffdb9c)}
// Construction yard with active and idle workers
slab(59,-40,32,27,0xc4ad83);const siteBase=box(59,.35,-40,30,.4,25,0xb09d80);register('bots','Grok-Bots','Production','12 active · 3 idle (demo). Active workers build; idle workers stay by the benches.','#ffc95b',new THREE.Vector3(59,12,-40),siteBase);
for(const x of [47,55,63,71])for(const z of [-49,-40,-31]){box(x,5,z,.45,10,.45,0xd18a38);for(const y of [3.2,6.4,9.6])box(x,y,z,8,.28,.35,0xb28350)}
for(const y of [3.4,6.7])box(59,y,-40,28,.32,20,0xc7b18b);
for(const x of [45,73])for(let z=-52;z<=-28;z+=2)box(x,.95,z,.15,1.5,1.7,0xdcb96e);
box(69,12,-49,.6,24,.6,0xe0a12a);box(61,24,-49,19,.4,.4,0xe0a12a);box(69,24,-49,2,1.5,2,0xb89452);box(53,19,-49,.09,10,.09,0x53504a);box(53,14,-49,2,.7,1.3,0xb4a68e);
const blocker=building(100,31,12,17,17,'#9b8b7b',false,['blocker','Human blocker','Critical approval','Demo: one critical approval is holding up an operation. Fire response is reserved for severe blockers.','#ff796c']);
const movers=[],socialFigures=[],contactMeetings=[];
const pedestrianStats={assigned:0,walkers:0,routes:0};window.__cityPedestrians=pedestrianStats;
const headGeo=new THREE.SphereGeometry(1,10,8),limbGeo=new THREE.CapsuleGeometry(.5,1,3,7);
const personBodyGeo=new THREE.LatheGeometry([[0,0],[.73,0],[.84,.12],[.78,.42],[1,.77],[.96,.89],[.67,.98],[0,1]].map(([x,y])=>new THREE.Vector2(x,y)),10);
const personLimbGeo=new THREE.CylinderGeometry(.50,.37,1,8,1);
const hairGeo=new THREE.SphereGeometry(1,10,7,0,Math.PI*2,0,Math.PI*.57);
const faceGeo=new THREE.LatheGeometry([[0,-1],[.48,-.98],[.68,-.76],[.84,-.43],[.96,-.02],[1,.34],[.86,.70],[.51,.94],[0,1.02]].map(([x,y])=>new THREE.Vector2(x,y)),12);
const figureModels=createFigureModels();
const HUMAN_SCALE=.81;
let figureSerial=0;
function person(x,z,shirt,worker=false,y=0,character=null){
 const nick=character==='nick';
 const g=new THREE.Group();g.position.set(x,y+.35,z);g.scale.setScalar(HUMAN_SCALE);scene.add(g);
 const id=++figureSerial;let localSeed=id*91731;const random=()=>{localSeed=(Math.imul(localSeed,1664525)+1013904223)>>>0;return localSeed/4294967296};
 const skin=nick?0xd4a28a:[0xc68a61,0xe0ac86,0x95623f,0x694831,0xf0c7a6,0xb58165][Math.floor(random()*6)],pants=nick?0x18181a:[0x344354,0x44464b,0x716b5e,0x334b60,0x313738,0x666d71][Math.floor(random()*6)],hair=nick?0x1d1b19:[0x392c23,0x262727,0x644a33,0x967550,0x57443c][Math.floor(random()*5)];
 // Natural adult proportions. Thin wrists, tapered trousers, shoulder/hip variation.
 const build=nick?.83:.89+random()*.23,height=nick?1.09:.94+random()*.12;
 const style=nick?2:worker?0:id%6,coat=style===2||style===5,skirt=style===3,shortSleeves=style===1||style===4,wardrobeParts=[];
 const cloth=(geo,c,x,y,z,sx,sy,sz,parent=g)=>{const o=mesh(geo,mat(c,.82),x,y,z,sx,sy,sz,parent);o.userData.wardrobe=c;return o};
 const garment=(geo,x,y,z,sx,sy,sz,parent=g)=>{const o=cloth(geo,shirt,x,y,z,sx,sy,sz,parent);wardrobeParts.push(o);return o};
 const nearDetail=(geo,c,x,y,z,sx,sy,sz,parent=g)=>{const o=cloth(geo,c,x,y,z,sx,sy,sz,parent);o.userData.figureNearOnly=true;return o};
 const torso=garment(coat?figureModels.coat:figureModels.shirt,0,coat?.755:.886,0,.219*build,coat?.67:.535,(coat?.151:.143)*build);
 cloth(figureModels.pelvis,skirt?shirt:pants,0,.755,0,.166*build,.220,.096*build);
 cloth(limbGeo,skin,0,1.435,0,.091,.065,.09);
 const headPivot=new THREE.Group();headPivot.position.y=1.435;g.add(headPivot);
 const H=(geo,c,x,y,z,sx,sy,sz,detail=false)=>(detail?nearDetail:cloth)(geo,c,x,y-1.435,z,sx,sy,sz,headPivot);
 const complexion=new THREE.Color(skin);
 const shade=complexion.clone().multiplyScalar(.62).getHex(),lip=complexion.clone().lerp(new THREE.Color(0x9d6459),.23).getHex();
 const fw=nick?.88:.96+(id%5)*.021;
 H(figureModels.faces[nick?0:id%3],skin,0,1.592,.012,.101*fw,nick?.153:.142,.112);
 for(const side of [-1,1]){
  H(headGeo,skin,side*.098*fw,1.583,0,.020,.033,.021);
  H(headGeo,shade,side*.039*fw,1.604,.109,.013,.004,.004,true);
  H(headGeo,hair,side*.039*fw,1.624,.116,.018,.003,.004,true);
 }
 H(headGeo,lip,0,1.518,.109,.019,.003,.004,true);
 H(figureModels.hair[nick?2:style===3||style===5?1:0],hair,0,1.592,.012,.105*fw,nick?.156:.145,.116);
 if(style===1||style===4)H(headGeo,hair,-.029,1.689,.027,.077,.046,.078);
 if(style===3)H(headGeo,hair,.078,1.675,-.083,.062,.071,.065);
 if(style===5)H(boxGeo,0x41403a,0,1.601,.121,.159,.024,.021);
 if(!nick&&!worker&&id%4===0)cloth(boxGeo,0xe3ded3,0,1.404,.091,.115,.045,.055,g);
 
 if(!nick&&(style===2||style===5)){
  cloth(boxGeo,0xd4d0c4,0,1.365,.116,.11,.095,.028);
  cloth(boxGeo,0x383c43,0,1.285,.139,.025,.115,.015);
  for(const side of [-1,1]){const lapel=garment(boxGeo,side*.060,1.31,.119,.043,.19,.021);lapel.rotation.z=side*.28;lapel.userData.figureNearOnly=true}
  for(let i=0;i<3;i++)nearDetail(headGeo,0x383c43,.018,1.16-i*.074,.133,.010,.010,.009);
 }else if(!nick&&!worker){
  const collar=nearDetail(hairGeo,shirt,0,1.414,0,.089,.025,.093);wardrobeParts.push(collar);
 }
 if(style===4){cloth(boxGeo,0x313c43,0,1.15,-.17,.29,.34,.15);for(const side of [-1,1])cloth(boxGeo,0x4a4b46,side*.12,1.23,.12,.028,.32,.025)}
 if(worker){H(headGeo,0xeab62c,0,1.697,.002,.139,.081,.14);H(boxGeo,0xeab62c,0,1.651,.034,.29,.028,.28);cloth(boxGeo,0xe6bf57,0,1.15,.13,.29,.36,.025);for(const side of [-1,1])cloth(boxGeo,0xf1df9b,side*.093,1.16,.145,.028,.34,.013)}
 const legs=[],arms=[],knees=[],elbows=[],ankles=[];
 for(const side of [-1,1]){
  const hip=new THREE.Group();hip.position.set(side*.09*build,.88,0);g.add(hip);legs.push(hip);
  cloth(figureModels.thigh,skirt?skin:pants,0,-.211,0,.177,.440,.183,hip);
  const knee=new THREE.Group();knee.position.y=-.428;hip.add(knee);knees.push(knee);
  cloth(figureModels.calf,skirt?skin:pants,0,-.181,0,.139,.382,.14,knee);
  nearDetail(headGeo,skirt?skin:pants,0,0,0,.065,.063,.067,knee);
  const ankle=new THREE.Group();ankle.position.y=-.382;knee.add(ankle);ankles.push(ankle);
  cloth(figureModels.shoeUpper,style===1?0x67696a:0x343634,0,-.006,.047,.156,.108,.255,ankle);
  cloth(figureModels.shoeSole,style===1?0xc0bdb4:0x30312e,0,-.053,.047,.156,.025,.255,ankle);
  for(let j=0;j<2;j++)nearDetail(boxGeo,0xb0a99a,0,.048,.083+j*.035,.085,.008,.012,ankle);
 }
 if(skirt){const o=garment(figureModels.skirt,0,.535,0,.235,.425,.196);o.rotation.z=0;}
 for(const side of [-1,1]){
  const arm=new THREE.Group();arm.position.set(side*.21*build,1.357,0);g.add(arm);arm.rotation.z=side*.09;arms.push(arm);
  garment(figureModels.sleeve,0,-.143,0,.145,.301,.15,arm);
  const shoulder=garment(headGeo,0,-.027,0,.073,.076,.076,arm);shoulder.userData.figureNearOnly=true;
  const elbow=new THREE.Group();elbow.position.y=-.293;arm.add(elbow);elbows.push(elbow);
  if(shortSleeves)cloth(figureModels.forearm,skin,0,-.127,0,.105,.254,.105,elbow);
  else garment(figureModels.forearm,0,-.127,0,.113,.254,.12,elbow);
  if(shortSleeves)nearDetail(headGeo,skin,0,-.01,0,.058,.056,.059,elbow);
  else {const seam=garment(headGeo,0,-.01,0,.061,.059,.063,elbow);seam.userData.figureNearOnly=true}
  cloth(headGeo,skin,0,-.287,.014,.042,.076,.041,elbow);
  nearDetail(headGeo,skin,-side*.031,-.268,.038,.018,.034,.020,elbow);
 }
 if(!nick&&!worker&&id%5===0){const arm=arms[1];elbows[1].rotation.x=-.25;cloth(boxGeo,0x968066,.015,-.42,.01,.17,.22,.11,arm);}
 g.scale.y*=height;g.userData.figure=true;
 return {g,legs,arms,knees,elbows,ankles,torso,wardrobeParts,height,style,headPivot};
}
const peopleColors=[0x30657a,0xd5a256,0xaa5947,0x485c50,0xeee1c8,0x50516a,0x91806e];
for(let i=0;i<63;i++){const side=i%4;let x,z,dx,dz;if(side===0){x=rr(-92,80);z=12.8;dx=1;dz=0}else if(side===1){x=rr(15,77);z=-12.8;dx=-1;dz=0}else if(side===2){x=-12.8;z=rr(-82,77);dx=0;dz=1}else{x=12.8;z=rr(-82,77);dx=0;dz=-1}const p=person(x,z,peopleColors[i%7]);movers.push({...p,x,z,dx,dz,s:rr(.6,1.1),phase:rr(0,8),type:'walk'})}
for(let i=0;i<12;i++){const p=person(54+i*1.35,12.4,peopleColors[i%7]);p.g.rotation.y=-Math.PI/2;movers.push({...p,type:'queue',phase:i})}
function cafe(x,z,count){for(let i=0;i<count;i++){const px=x+i*3.5;cyl(px,1.05,z,.9,.13,0x8f6950);cyl(px,.58,z,.09,1,0x444a43);for(const side of [-1,1]){box(px+side*1.15,.48,z,.65,.18,.65,0x8f6950);const guest=person(px+side*1.15,z,peopleColors[(i+side+7)%7]);guest.g.scale.setScalar(HUMAN_SCALE);guest.g.rotation.y=side*Math.PI/2;guest.g.position.y=.2;guest.legs.forEach(l=>{l.rotation.x=-1.3})}if(i%2===0){cyl(px,2,z,.06,3.8,0x5b5949);const parasol=new THREE.Mesh(new THREE.ConeGeometry(1.5,.65,12),mat(i%3?0xbc6c43:0xd9bd85));parasol.position.set(px,3.7,z);parasol.castShadow=true;scene.add(parasol)}}}
cafe(-35,-16,4);cafe(20,14,3);
for(let i=0;i<17;i++){const px=-88+i*3.8,p=person(px,-47+rr(-1,1),peopleColors[i%7]);movers.push({...p,x:px,z:-47,dx:1,dz:0,s:rr(.35,.7),phase:rr(0,10),type:'walk'})}

const workers=[];for(let i=0;i<15;i++){const x=rr(48,70),z=rr(-48,-32),y=i<7?3.6:i<12?6.9:0;const p=person(x,z,0xe89e36,true,y);p.g.rotation.y=rr(0,6);workers.push({...p,x,z,active:i<12,phase:rr(0,8)});if(i<12)box(x+.5,y+.7,z,.7,.6,.7,0xb78953)}
function car(color,fire=false,kind=null){const g=createVehicle(fire?'fire':kind||(color===0xf3bd25?'taxi-suv':'sedan'),color);scene.add(g);return g}
const cars=[];for(let i=0;i<13;i++){const color=i%4===0?[0x303b42,0x9ca5aa,0xd9d8ce][i%3]:0xf3bd25;const kind=color===0xf3bd25?(i%3?'taxi-suv':'taxi-sedan'):(i%8===4?'suv':'sedan');const g=car(color,false,kind);cars.push({g,axis:i%2?'x':'z',lane:i%3===0?-3.2:3.2,pos:rr(-110,110),speed:rr(4,8)*(i%3===0?-1:1)})}
const express=createVehicle('bus',0xa6adae);scene.add(express);cars.push({g:express,axis:'x',lane:7.3,pos:-43,speed:5.5,bus:true,min:-145,max:145});
for(const [x,z,col] of [[-46,8.5,0x647784],[-32,-8.6,0xc5c0b1],[21,8.7,0x9a4840],[39,8.5,0x334956],[-8.5,-25,0xf2ba27],[8.6,44,0xd4d0c3]]){const g=car(col);g.position.set(x,.12,z);g.rotation.y=Math.abs(z)<10?Math.PI/2:0}
const fire=car(0xb72d27,true);fire.position.set(77,.1,6.6);fire.rotation.y=Math.PI/2;const beacon=ball(77,2.8,6.6,.5,0xff3434);const light=new THREE.PointLight(0xff3020,0,10);light.position.set(77,3,6.6);scene.add(light);
for(let i=0;i<3;i++)person(78+i*1.4,12.5,0xb82d22,true);

let cityLayout='studio';let cityBuildings=[];let nycStreets=null;
const DATA_CENTER={lat:40.7408889,lon:-73.9878889},METRIC=.85,GRID=Math.PI*29/180;
function geoPoint(lon,lat){const e=(lon-DATA_CENTER.lon)*111320*Math.cos(DATA_CENTER.lat*Math.PI/180),n=(lat-DATA_CENTER.lat)*111320;return [METRIC*(e*Math.cos(GRID)-n*Math.sin(GRID)),METRIC*(-e*Math.sin(GRID)-n*Math.cos(GRID))]}
const mapPalette=[['#a65b42',false,'brick'],['#c9b9a2',false,'stone'],['#ab9e8d',false,'stone'],['#9bafb4',true,'glass'],['#bd997a',false,'brick'],['#637f8b',true,'glass'],['#d5c6ad',false,'stone'],['#916452',false,'brick'],['#777d78',true,'glass'],['#b9aaa1',false,'stone']];
const mapMats=[];
function mapWallMaterial(i){if(!mapMats[i]){const [base,glass,style]=mapPalette[i];const m=facade(12,29,base,glass,style);for(const tx of [m.map,m.emissiveMap,m.bumpMap]){tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.needsUpdate=true}mapMats[i]=m}return mapMats[i]}
function closeRing(points){if(points.length>1&&Math.hypot(points[0][0]-points.at(-1)[0],points[0][1]-points.at(-1)[1])<.001)return points.slice(0,-1);return points}
function shapeFor(points){const sh=new THREE.Shape();points.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));sh.closePath();return sh}
function surfaceShape(points,y,material,holes=[]){const shape=shapeFor(points);for(const h of holes)shape.holes.push(shapeFor(h));const geo=new THREE.ShapeGeometry(shape);geo.rotateX(-Math.PI/2);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/45,uv.getY(i)/45);const o=new THREE.Mesh(geo,material);o.position.y=y;o.receiveShadow=true;scene.add(o);return o}
function polygonArea(pts){let a=0;for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];a+=p[0]*q[1]-q[0]*p[1]}return a/2}
function geoBuilding(f,poly){
 const ring=closeRing(poly[0].map(p=>geoPoint(p[0],p[1])));if(ring.length<3||Math.abs(polygonArea(ring))<3)return null;
 const x=ring.reduce((a,p)=>a+p[0],0)/ring.length,z=ring.reduce((a,p)=>a+p[1],0)/ring.length;
 if(x < -175||x>185||z< -185||z>145)return null;
 const raw=(Number(f.properties.HEIGHTROOF)||22)*.3048*METRIC;
 // Preserve real relative roof heights; gently compress tall towers so street life remains readable.
 const oneMadison=String(f.properties.BIN)==='1087769',h=oneMadison?108:Math.max(2.5,raw>45?45+Math.sqrt(raw-45)*4.3:raw),wallH=oneMadison?9:h,year=Number(f.properties.CNSTRCT_YR)||1920;
 const code=Math.abs(Number(f.properties.BIN)||0),idx=year>=1990?[3,5,8][code%3]:year>=1950?[2,3,6,9][code%4]:[0,1,4,6,7,9][code%6];
 const group=new THREE.Group();group.position.set(x,0,z);scene.add(group);
 const local=ring.map(p=>[p[0]-x,p[1]-z]);const holes=poly.slice(1).map(r=>closeRing(r.map(p=>geoPoint(p[0],p[1])).map(p=>[p[0]-x,p[1]-z]))).filter(r=>r.length>2);
 const sh=shapeFor(local);for(const ho of holes)sh.holes.push(shapeFor(ho));const cap=new THREE.ShapeGeometry(sh);cap.rotateX(-Math.PI/2);
 const u=cap.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/18,u.getY(i)/18);
 const roof=new THREE.Mesh(cap,roofSurface);roof.position.y=wallH+.4;roof.receiveShadow=roof.castShadow=true;group.add(roof);
 const pos=[],uvs=[],ind=[];
 for(const loop of [local,...holes])for(let i=0;i<loop.length;i++){const a=loop[i],b=loop[(i+1)%loop.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<.15)continue;const k=pos.length/3,rep=Math.max(.2,len/12),rise=Math.max(.2,wallH/29);pos.push(a[0],.4,a[1],b[0],.4,b[1],b[0],wallH+.4,b[1],a[0],wallH+.4,a[1]);uvs.push(0,0,rep,0,rep,rise,0,rise);ind.push(k,k+1,k+2,k,k+2,k+3)}
 const wallGeo=new THREE.BufferGeometry();wallGeo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));wallGeo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));wallGeo.setIndex(ind);wallGeo.computeVertexNormals();const m=mapWallMaterial(idx);m.side=THREE.DoubleSide;const walls=new THREE.Mesh(wallGeo,m);walls.castShadow=walls.receiveShadow=true;group.add(walls);
 // add cornice, roof details and setback hints without replacing the municipal footprint
 for(let i=0;i<local.length;i++){const a=local[i],b=local[(i+1)%local.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<1.6)continue;const trim=box((a[0]+b[0])/2,wallH+.48,(a[1]+b[1])/2,len+.15,.3,.28,mapPalette[idx][1]?0x778383:0xb6a48b,group);trim.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);}
 if(!oneMadison&&h>7&&Math.abs(polygonArea(local))>80){box(0,h+1.15,0,2.4,1.3,1.8,0x6a6e68,group);if(h<45&&year<1950){cyl(2,h+2.3,-1,1.05,2.2,0x755940,group);cyl(2,h+3.45,-1,1.18,.2,0x5d5144,group)}}
 const area=Math.abs(polygonArea(local)),near=Math.hypot(x,z+18)<125;
 if(near&&!oneMadison&&area>35){
  const stone=mapPalette[idx][1]?0x919a96:0xb7a58d;
  for(let i=0;i<local.length;i++){const a=local[i],b=local[(i+1)%local.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<3)continue;
   const ang=-Math.atan2(b[1]-a[1],b[0]-a[0]),xx=(a[0]+b[0])/2,zz=(a[1]+b[1])/2;
   for(const y of [3.8,Math.min(h-1,8.5),...Array.from({length:Math.max(0,Math.floor((h-14)/15))},(_,j)=>14+j*15)].filter(v=>v>1&&v<h-.8)){const trim=box(xx,y,zz,len+.1,.16,.34,stone,group);trim.rotation.y=ang}
   const parapet=box(xx,h+.55,zz,len+.04,.7,.27,stone,group);parapet.rotation.y=ang;
  }
  for(let n=0;n<Math.min(7,Math.ceil(area/160));n++){let xx=rr(Math.min(...local.map(p=>p[0])),Math.max(...local.map(p=>p[0]))),zz=rr(Math.min(...local.map(p=>p[1])),Math.max(...local.map(p=>p[1])));if(!inside([xx,zz],local)||local.some((a,i)=>distSeg([xx,zz],a,local[(i+1)%local.length])<2))continue;box(xx,h+1.05,zz,2.4,.95,1.8,0x737b77,group);for(let k=0;k<4;k++)box(xx-.72+k*.48,h+1.57,zz,.07,.07,1.42,0x454c49,group,false)}
  if(h>15&&year<1950&&area>85){let xx=0,zz=0;if(inside([xx,zz],local)){for(const dx of [-.7,.7])for(const dz of [-.7,.7])box(xx+dx,h+1.2,zz+dz,.12,2,.12,0x4d4a3e,group);cyl(xx,h+2.9,zz,1.15,2.0,0x745a42,group);cyl(xx,h+3.99,zz,1.25,.25,0x584e42,group)}}
 }
 const towerStart=group.children.length;
 if(oneMadison){
 const tx=1.0-x,tz=30.4-z,glass=mapWallMaterial(5),dark=0x493e3a,metal=0xa9aba4;
 // Architectural interpretation of the tower's distinctive projecting glass volumes.
 box(tx+3.1,57,tz,7.0,98,15,dark,group);
 box(tx-1.6,58,tz,10,98,14,glass,group);
 for(const [low,high,shift,depth] of [[11,25,-2,15],[28,42,-3.3,17],[46,61,-.4,14],[64,78,-3.4,17],[81,96,-1,15],[99,108,-1.7,14]]){
  const w=12.5;box(tx+shift,(low+high)/2,tz,w,high-low,depth,glass,group);
  for(let y=low+.25;y<=high;y+=2.9){box(tx+shift,y,tz,w+.42,.18,depth+.34,metal,group);box(tx+shift-w/2-.23,y+1.05,tz,.07,.07,depth,0xacc4cb,group)}
 }
 box(tx,108.2,tz,10.6,.55,13.8,roofSurface,group);
 }
 return {x,z,h,group,walls,roof,props:f.properties,ring,towerParts:oneMadison?group.children.slice(towerStart):[]}
}
function roadSegment(a,b,w,y,material){const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<.2)return;if(Math.max(Math.abs(a[0]),Math.abs(b[0]))>850||Math.max(Math.abs(a[1]),Math.abs(b[1]))>850)return;const o=box((a[0]+b[0])/2,y,(a[1]+b[1])/2,w,.065,l+.4,material,scene,false);o.rotation.y=Math.atan2(dx,dz)}
function inside(p,poly){let v=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])v=!v}return v}
function distSeg(p,a,b){const x=b[0]-a[0],z=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z||1)));return Math.hypot(p[0]-a[0]-x*t,p[1]-a[1]-z*t)}
const modelClay=new THREE.MeshStandardMaterial({name:'Manhattan · untextured architectural clay',color:0xc2bfba,roughness:.92,metalness:0});
function massingGeometry(ring,holes,h,x=0,z=0){
 const sh=shapeFor(ring.map(p=>[p[0]-x,p[1]-z]));
 for(const r of holes)if(r.length>=3)sh.holes.push(shapeFor(r.map(p=>[p[0]-x,p[1]-z])));
 const g=new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false,steps:1,curveSegments:1});g.rotateX(-Math.PI/2);g.translate(0,.4,0);g.deleteAttribute('uv');g.clearGroups();g.computeBoundingSphere();return g;
}
function buildMassing(buildings,blds,keep){
 const finish=new URLSearchParams(location.search).get('contextFinish')!=='old';if(finish)installContextFacade(modelClay);
 const known=new Set(blds.map(b=>b.props)),tiles=new Map();let inner=0,outer=0,triangles=0,missingHeight=0,minH=Infinity,maxH=0;
 function height(props){const v=Number(props.HEIGHTROOF);if(!Number.isFinite(v)||v<=0){missingHeight++;return 6*METRIC}return v*.3048*METRIC}
 function tally(g,h){triangles+=(g.index?.count??g.attributes.position.count)/3;minH=Math.min(minH,h/METRIC);maxH=Math.max(maxH,h/METRIC)}
 for(const b of blds){
  if(keep.has(b))continue;
  const h=height(b.props),f=buildings.features.find(f=>f.properties===b.props),holes=f?.geometry?.type==='Polygon'?f.geometry.coordinates.slice(1).map(r=>closeRing(r.map(p=>geoPoint(...p)))):[];
  const g=massingGeometry(b.ring,holes,h,b.x,b.z);if(finish)addContextFacadeData(g,h,b.props);
  for(const o of [...b.group.children])if(o!==b.walls)o.removeFromParent();
  b.walls.geometry=g;b.walls.userData.contextMassing=true;b.walls.material=modelClay;b.walls.castShadow=b.walls.receiveShadow=true;b.h=h;b.roof=null;b.massing=true;tally(g,h);inner++;
 }
 for(const f of buildings.features){
  if(known.has(f.properties)||!f.geometry)continue;
  for(const poly of f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.type==='MultiPolygon'?f.geometry.coordinates:[]){
   const ring=closeRing(poly[0].map(p=>geoPoint(...p)));if(ring.length<3||Math.abs(polygonArea(ring))<3)continue;
   const h=height(f.properties),holes=poly.slice(1).map(r=>closeRing(r.map(p=>geoPoint(...p))));
   const g=massingGeometry(ring,holes,h);if(finish)addContextFacadeData(g,h,f.properties);tally(g,h);outer++;
   const x=ring.reduce((a,p)=>a+p[0],0)/ring.length,z=ring.reduce((a,p)=>a+p[1],0)/ring.length,key=Math.floor(x/100)+':'+Math.floor(z/100);
   if(!tiles.has(key))tiles.set(key,[]);tiles.get(key).push(g);
  }
 }
 for(const [key,gs] of tiles){const g=mergeGeometries(gs,false);if(!g)throw Error('Massing merge failed');const o=new THREE.Mesh(g,modelClay);o.name='Manhattan model tile '+key;o.castShadow=o.receiveShadow=true;o.userData.massing=true;o.userData.contextMassing=true;scene.add(o);for(const q of gs)q.dispose()}
 window.__cityMassing={inner,outer,total:inner+outer,triangles,tiles:tiles.size,material:modelClay.name,contextFacade:finish,facadesIllustrative:finish,textureless:!modelClay.map,missingHeight,heightsM:[minH,maxH],source:'NYC OTI Building Footprints HEIGHTROOF; no invented setbacks'};
}
let parkSystem=null;let memorial=null;let revenueQueue=[],revenueDemoCount=10;
async function realCity(){
 const [buildings,osm]=await Promise.all(['/city/madison-footprints.geojson','/city/madison-osm.json'].map(async url=>{const r=await fetch(url);if(!r.ok)throw Error(url);return r.json()}));
 if(!buildings.features?.length||!osm.elements?.length)throw Error('Missing local NYC source data');
 const preserve=new Set([...cars.map(c=>c.g),...movers.map(p=>p.g),...socialFigures.map(p=>p.g),...workers.map(p=>p.g),fire,beacon]);
 for(const o of [...scene.children])if(!o.isLight&&!preserve.has(o))scene.remove(o);
 clickable.length=0;const modelBase=new THREE.Mesh(new THREE.PlaneGeometry(720,760),walk.clone());modelBase.rotation.x=-Math.PI/2;modelBase.position.set(-80,-.05,-135);modelBase.receiveShadow=true;scene.add(modelBase);
 const parkWays=osm.elements.filter(w=>w.tags?.leisure==='park'&&w.tags?.name==='Madison Square Park').sort((a,b)=>b.geometry.length-a.geometry.length);
 const park=closeRing(parkWays[0].geometry.map(p=>geoPoint(p.lon,p.lat)));const parkGrass=grassSurface.clone();parkGrass.color.set(0x9cae88);surfaceShape(park,.1,parkGrass);
 const footPaths=[],parkPaths=[],parkAreas=[];const roads=[];
 for(const w of osm.elements){const t=w.tags||{},hw=t.highway;if(!hw||w.geometry.length<2)continue;const pts=w.geometry.map(p=>geoPoint(p.lon,p.lat));if(!pts.some(p=>Math.abs(p[0])<250&&Math.abs(p[1])<250))continue;
 const foot=['footway','path','pedestrian','steps','cycleway'].includes(hw);
 if(foot){
  if(t.footway==='sidewalk'||t.footway==='crossing'||!pts.some(p=>inside(p,park)))continue;
  if(t.area==='yes'){const ring=closeRing(pts);parkAreas.push(ring);const ground=walk.clone();if(t.surface==='sand')ground.color.set(0xc5b499);surfaceShape(ring,.225,ground);continue}
  const width=t.highway==='pedestrian'?3.8:t.surface==='paving_stones'?2.65:1.75;
  parkPaths.push({points:pts,width});for(let i=1;i<pts.length;i++)footPaths.push([pts[i-1],pts[i]]);
  continue
 }
 if(!['primary','secondary','tertiary','residential','service','living_street','secondary_link','primary_link'].includes(hw))continue;
 const width=t.name==='East 23rd Street'?18:t.name==='Madison Avenue'?14:hw==='primary'?9:hw==='secondary'?11:hw==='residential'?9:hw==='service'?4:6;
 for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];if(distSeg([0,-30],a,b)>310)continue;roads.push([a,b,width]);roadSegment(a,b,width+3.2,.23,walk);roadSegment(a,b,width,.28,asphalt);
 if(width>=9&&t.name!=='East 23rd Street'){const len=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let k=5;k<len-4;k+=8){const x=a[0]+(b[0]-a[0])*k/len,z=a[1]+(b[1]-a[1])*k/len;const o=box(x,.32,z,.11,.025,3.2,0xd7bd80,scene,false);o.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1])}}}
 }
 // Reference-matched 23rd Street: red curb bus lanes, double yellow and painted buffer.
 const bx=-5.69,bz=3.99;
 const busSurface=photoSurface('asphalt',9,0xc86d72);busSurface.roughness=.94;
 const whiteRoad=mat(0xe4e1d6,.92).clone(),yellowRoad=mat(0xe7be50,.92).clone(),crosswalkPaint=mat(0xece6d5,.92).clone();
 const streetSpans=[[-145,-110],[-90,bx-9],[bx+9,70],[88,145]];
 const roadLabelMaterials=new Map();
 const roadLabel=(label,x,z,dir)=>{
  const c=document.createElement('canvas');c.width=128;c.height=512;const ctx=c.getContext('2d');ctx.fillStyle='#eee9dd';ctx.font='bold 100px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
  for(const [i,txt] of label.split(' ').entries()){ctx.save();ctx.translate(64,130+i*230);ctx.scale(.90,1.9);ctx.fillText(txt,0,0,126);ctx.restore()}
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;const m=new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const shared=roadLabelMaterials.get(label)||m;roadLabelMaterials.set(label,shared);if(shared!==m){m.dispose();tx.dispose()}shared.transparent=false;shared.alphaTest=.45;
  const o=new THREE.Mesh(new THREE.PlaneGeometry(2.35,6.6),shared);o.rotation.set(-Math.PI/2,0,dir>0?Math.PI/2:-Math.PI/2);o.position.set(x,.366,z);scene.add(o);
 };
 for(const [a,b] of streetSpans){
  const len=b-a,c=(a+b)/2;
  for(const sign of [-1,1]){
   const laneZ=bz+sign*7.35;
   box(c,.333,laneZ,len,.02,3.10,busSurface,scene,false);
   box(c,.35,bz+sign*5.77,len,.018,.105,whiteRoad,scene,false);
   box(c,.35,bz+sign*.82,len,.019,.095,yellowRoad,scene,false);
   box(c,.35,bz+sign*.64,len,.019,.085,yellowRoad,scene,false);
   for(let x=a+12;x<b-8;x+=36)roadLabel('BUS ONLY',x,laneZ,sign);
  }
  for(let x=a+3;x<b-2;x+=7){const m=box(x,.35,bz,1.85,.017,.12,yellowRoad,scene,false);m.rotation.y=-.67}
 }
 window.__cityTraffic={busModel:'MCI D4500CL',fleet:3417,route:'BxM7',dimensionsM:express.userData.dimensions,redLaneSegments:streetSpans.length*2,reference:'Street View + MCI D4500 family specifications'};

 for(let i=-5;i<=5;i++){for(const sign of [-1,1]){box(bx+i*1.25,.34,bz+sign*7.2,.72,.025,2.8,crosswalkPaint,scene,false);box(bx+sign*7.6,.34,bz+i*1.25,2.8,.025,.72,crosswalkPaint,scene,false)}}
 nycStreets=buildNYCStreets(scene,{bx,bz});window.__cityStreets=nycStreets;
 window.__cityPaving=buildPaving(scene,{bx,bz,streetSpans,roads,park,footprints:buildings.features.flatMap(f=>{const g=f.geometry;return (g?.type==='Polygon'?[g.coordinates]:g?.type==='MultiPolygon'?g.coordinates:[]).map(poly=>closeRing(poly[0].map(p=>geoPoint(...p))))})});
 if(new URLSearchParams(location.search).get('streetFinish')!=='old')window.__cityStreetFinish=applyStreetRealism(scene,[[asphalt,'asphalt'],[busSurface,'bus'],[walk,'concrete'],[whiteRoad,'paint'],[yellowRoad,'paint'],[crosswalkPaint,'paint'],...[...roadLabelMaterials.values()].map(m=>[m,'paint'])]);
 streetText('E 23rd St',32,bz-2,0);streetText('Madison Ave',bx+2,-40,Math.PI/2);
 const blds=[];for(const f of buildings.features){const g=f.geometry;if(!g)continue;for(const poly of g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[]){const o=geoBuilding(f,poly);if(o)blds.push(o)}}
 cityBuildings=blds;for(const b of blds){b.walls.userData.cityBuilding=true;clickable.push(b.walls)}
 const nearest=(x,z,filter=()=>true)=>blds.filter(filter).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))[0];
 function attach(id,bld,pt){const site=sites.find(s=>s.id===id);if(!site)return;site.obj=bld?.walls||null;site.point.set(...pt);if(site.obj){site.obj.userData.site=id;clickable.push(site.obj)}}
 const hero=blds.find(b=>String(b.props.BIN)==='1087769');let heroAsset=false;
 if(hero&&new URLSearchParams(location.search).get('asset')!=='procedural'){
  try{const gltf=await new GLTFLoader().loadAsync('/city/models/one-madison-v4.glb?v=1');const model=gltf.scene;model.name='One Madison · cool curtain wall v4';heroModel=model;heroGroup=hero.group;model.position.set(1-hero.x,0,30.4-hero.z);model.scale.setScalar(METRIC);hero.h=189.3*METRIC;hero.walls.material=new THREE.MeshBasicMaterial({visible:false});hero.roof.visible=false;model.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.userData.site='hq';if(towerSky){for(const m of Array.isArray(o.material)?o.material:[o.material]){if(/reflective glass|transparent glass|spandrel/i.test(m.name)){m.envMap=towerSky;m.envMapIntensity=1.35;m.needsUpdate=true}}}clickable.push(o)}});hero.group.add(model);for(const old of hero.towerParts)old.removeFromParent();try{const low=await new GLTFLoader().loadAsync('/city/models/one-madison-lod2.glb?v=1');heroLOD=low.scene;heroLOD.name='One Madison · LOD1';heroLOD.position.copy(model.position);heroLOD.scale.copy(model.scale);heroLOD.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.userData.site='hq';clickable.push(o);heroLowTriangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3}});model.traverse(o=>{if(o.isMesh)heroHighTriangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3});hero.group.add(heroLOD);heroLOD.visible=true;model.visible=false}catch(e){console.warn('LOD fallback',e)}
heroAsset=true;window.__cityHero={loaded:true,heightM:189.3,cityScale:METRIC,pods:7,hdr:!!photoSky,towerHdr:!!towerSky,meshes:clickable.filter(o=>o.userData.site==='hq').length};}catch(e){console.warn('One Madison GLB fallback',e);window.__cityHero={loaded:false,error:String(e)}}
 }
 const districtIds=new Set();let groundBaked=false,districtMeshes=0;
 if(new URLSearchParams(location.search).get('asset')!=='procedural'){
  try{const [gltf,manifest]=await Promise.all([new GLTFLoader().loadAsync('/city/models/23rd-street-v6.glb?v=1'),fetch('/city/models/23rd-street-v6.json').then(r=>{if(!r.ok)throw Error('district manifest');return r.json()})]);
   gltf.scene.name='23rd Street · Blender architectural detail';gltf.scene.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;districtMeshes++;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(m.name.includes("warm interior")){m.color.set(0x53676e);m.emissive?.set(0);m.emissiveIntensity=0;m.roughness=.28;m.metalness=.22}}}});scene.add(gltf.scene);for(const n of manifest.buildings)districtIds.add(String(n.bin));
   // Keep the municipal meshes as pick targets; remove duplicated procedural trim and shops.
   for(const b of blds)if(districtIds.has(String(b.props.BIN))){for(const o of [...b.group.children])if(o!==b.walls&&o!==b.roof)o.removeFromParent();}
   try{const ao=await new THREE.TextureLoader().loadAsync('/city/models/madison-ground-ao.png?v=1');ao.colorSpace=THREE.NoColorSpace;ao.anisotropy=4;const m=new THREE.ShaderMaterial({uniforms:{ao:{value:ao}},vertexShader:'varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'uniform sampler2D ao; varying vec2 vUv; void main(){float a=texture2D(ao,vUv).r; float edge=smoothstep(0.0,0.04,min(min(vUv.x,vUv.y),min(1.0-vUv.x,1.0-vUv.y))); gl_FragColor=vec4(0.07,0.055,0.04,(1.0-a)*0.38*edge);}',transparent:true,depthWrite:false});const ground=new THREE.Mesh(new THREE.PlaneGeometry(350,300),m);ground.rotation.x=-Math.PI/2;ground.position.y=.365;ground.renderOrder=2;ground.name='Cycles baked ground ambient occlusion';scene.add(ground);groundBaked=true}catch(e){console.warn('AO fallback',e)}
  }catch(e){console.warn('23rd Street asset fallback',e)}
 }
 const blue=blds.find(b=>String(b.props.BIN)==='1016300');
 if(blue&&new URLSearchParams(location.search).get('asset')!=='procedural'){
  try{const g=await new GLTFLoader().loadAsync('/city/models/18-east-23rd.glb?v=1');g.scene.name='18 East 23rd Street · reference facade';g.scene.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.userData.buildingBin='1016300';clickable.push(o)}});scene.add(g.scene);for(const o of [...blue.group.children])if(o!==blue.walls)o.removeFromParent();blue.walls.material=new THREE.MeshBasicMaterial({visible:false});districtIds.add('1016300');window.__cityBlue={loaded:true,bin:'1016300',height:blue.h,triangles:0};g.scene.traverse(o=>{if(o.isMesh)window.__cityBlue.triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3})}catch(e){console.warn('18 E 23rd fallback',e)}
 }
 window.__cityHistorical={};
 if(new URLSearchParams(location.search).get('asset')!=='procedural'){
  for(const [bin,file,title] of [['1016301','16-east-23rd','DIG · historic limestone facade'],['1016302','14-east-23rd','Popeyes · historic buff facade'],['1016303','10-12-east-23rd','Nails Spa · historic twin facade'],['1016304','balcony-tower','1985 residential balcony tower'],['1088749','ibm-one-madison-avenue','IBM · One Madison Avenue'],['1016296','26-east-23rd-mapped','26 East 23rd · McDonald’s'],['1016295','28-east-23rd-mapped','28 East 23rd · retail'],['1016294','30-east-23rd-mapped','30 East 23rd · brick and sidewalk shed'],['1089831','45-east-22nd-tower','45 East 22nd · Madison Square Park Tower'],['1016278','flatiron-building','Flatiron Building'],['1016280','21-east-22nd','21 East 22nd · historic loft'],['1016283','29-east-22nd','29 East 22nd · historic loft'],['1016741','metlife-clocktower','Metropolitan Life Clock Tower'],['1088910','11-madison-avenue','11 Madison Avenue · Art Deco']]){
   const b=blds.find(b=>String(b.props.BIN)===bin);if(!b)continue;
   try{const g=await new GLTFLoader().loadAsync('/city/models/'+file+'.glb?v=5');g.scene.name=title;let triangles=0;
    g.scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;o.userData.buildingBin=bin;clickable.push(o);triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(m.normalMap){m.normalMap.anisotropy=4;m.normalScale.set(.23,.23)}if(/Window glass|Shop glass|Tower glass|IBM.*glass|Retail glass|45 glass/i.test(m.name)&&towerSky){m.envMap=towerSky;m.envMapIntensity=.8;m.needsUpdate=true}}});
    scene.add(g.scene);for(const o of [...b.group.children])if(o!==b.walls)o.removeFromParent();b.walls.material=new THREE.MeshBasicMaterial({visible:false});if(bin==='1016304')b.h=Number(b.props.HEIGHTROOF)*.3048*METRIC;if(bin==='1088749')b.h=137.16*METRIC;if(bin==='1089831')b.h=237*METRIC;if(['1016278','1016280','1016283','1088910'].includes(bin))b.h=Number(b.props.HEIGHTROOF)*.3048*METRIC;if(bin==='1016741')b.h=213.36*METRIC;districtIds.add(bin);window.__cityHistorical[bin]={loaded:true,title,triangles,roofHeight:b.h};
   }catch(e){window.__cityHistorical[bin]={loaded:false,error:String(e)};console.warn('Historic building fallback',bin,e)}
  }
 }
 window.__cityRetail24={loaded:false};
 if(heroAsset){try{const g=await new GLTFLoader().loadAsync('/city/models/24-east-23rd-mapped.glb?v=1');let triangles=0;g.scene.name='24 East 23rd · three storefronts';g.scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;o.userData.site='hq';o.userData.buildingBin='1087769';clickable.push(o);triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(/Retail glass/i.test(m.name)&&towerSky){m.envMap=towerSky;m.envMapIntensity=1.1;m.needsUpdate=true}}});scene.add(g.scene);window.__cityRetail24={loaded:true,triangles,stores:['Taco Bell','Pop’s Pizza','Tous les Jours']}}catch(e){window.__cityRetail24.error=String(e);console.warn('Retail podium fallback',e)}}
 const hqb=hero||nearest(21*METRIC,-62*METRIC,b=>b.h>35),cb=nearest(31*METRIC,35*METRIC),rb=nearest(48*METRIC,31*METRIC),bb=nearest(67*METRIC,-41*METRIC,b=>b!==hqb);
 const coreKeep=new Set(blds.filter(b=>districtIds.has(String(b.props.BIN))||b===hero||b===cb||b===rb||b===bb));
 const activeRoof=nearest(25*METRIC,36*METRIC,b=>b.h<13&&b.h>2.5&&b!==cb&&b!==rb)||nearest(16*METRIC,35*METRIC,b=>b!==cb&&b!==rb);
 const activeKiosk=blds.find(b=>String(b.props.BIN)==='1016740')||nearest(-55*METRIC,-49*METRIC,b=>b.h<8);if(activeRoof)coreKeep.add(activeRoof);if(activeKiosk)coreKeep.add(activeKiosk);
 buildMassing(buildings,blds,coreKeep);
 attach('hq',hqb,[hqb.x,Math.min(hqb.h,65),hqb.z]);attach('customers',cb,[cb.x,8,bz+12]);attach('revenue',rb,[rb.x+4,10,bz+12]);attach('blocker',bb,[bb.x,Math.min(bb.h,35),bb.z]);
 function realShop(b,name,color){if(b.massing||districtIds.has(String(b.props.BIN)))return;const z=Math.min(...b.ring.map(p=>p[1]))-b.z;storefront(b.group,0,z-.2,Math.min(8,Math.max(3,Math.max(...b.ring.map(p=>p[0]))-Math.min(...b.ring.map(p=>p[0]))-1)),color,name)}
 realShop(cb,'COFFEE',0x9c4637);realShop(rb,'MARKET',0x547b4d);
 for(const [i,b] of blds.filter(b=>b.z>14&&b.z<42&&b.x>-42&&b.x<110&&b!==cb&&b!==rb&&b!==hqb).slice(0,12).entries()){if(b.h<5)continue;realShop(b,['BAKERY','DELI','BOOKS','FLOWERS','NYC CAFE','STUDIO'][i%6],[0x9c4637,0x547b4d,0x405b67,0x87694a][i%4])}
 
 // actual low roof is temporarily the visual stage for Grok production
 const wb=activeRoof;
 const wx=wb.x,wz=wb.z,wy=wb.h+.5;attach('bots',wb,[wx,wy+7,wz]);
 for(const x of [-4,0,4])for(const z of [-3,3]){box(wx+x,wy+2,wz+z,.22,4,.22,0xcfa03d);box(wx+x,wy+4,wz, .25,.18,6,0xcfa03d)}
 box(wx,wy+2.2,wz,9,.2,6,0xc4ad83);box(wx+5,wy+4,wz-4,.3,8,.3,0xe2aa29);box(wx+1,wy+8,wz-4,9,.24,.25,0xe2aa29);
 for(let i=0;i<workers.length;i++){const w=workers[i];w.x=wx+rr(-3,3);w.z=wz+rr(-2.2,2.2);w.g.position.set(w.x,wy+(i<8?2.45:.25),w.z);w.g.scale.setScalar(HUMAN_SCALE)}
 // actual park perimeter and mapped paths, trees sampled inside the polygon
 const minX=Math.min(...park.map(p=>p[0])),maxX=Math.max(...park.map(p=>p[0])),minZ=Math.min(...park.map(p=>p[1])),maxZ=Math.max(...park.map(p=>p[1]));
 const kioskClearing=activeKiosk?[{x:activeKiosk.x-3,z:activeKiosk.z-3,r:12.0},{x:activeKiosk.x-12,z:activeKiosk.z-14,r:8.5}]:[];
 const memorialSite=memorialLocation(parkPaths,park,parkAreas,inside,distSeg,kioskClearing);
 parkSystem=buildPark(scene,{boundary:park,paths:parkPaths,areas:parkAreas,clearings:memorialSite?[...kioskClearing,memorialSite]:kioskClearing,inside,distSeg,grass:parkGrass,walk});
 if(memorialSite){memorial=buildMemorial(scene,memorialSite);clickable.push(...memorial.targets);}

 const planted=parkSystem.stats.trees;window.__cityPark=parkSystem.stats;
 const parkX=(minX+maxX)/2,parkZ=(minZ+maxZ)/2;attach('park',null,[parkX,5,parkZ]);
 const longer=footPaths.filter(([a,b])=>Math.hypot(b[0]-a[0],b[1]-a[1])>5);
 for(let i=0;i<32&&longer.length;i++){const [a,b]=longer[Math.floor(rnd()*longer.length)],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;const pp=person(x,z,peopleColors[i%7]);pp.g.scale.setScalar(HUMAN_SCALE);pp.g.scale.y*=pp.height||1;movers.push({...pp,x,z,dx:dx/len,dz:dz/len,s:rr(.35,.8),phase:rr(0,len),span:Math.min(14,len*.48),type:'walk',park:true})}

 const kiosk=activeKiosk;if(kiosk){
  // The mapped kiosk footprint stays fixed. Service counter opens to its NW-facing footpath.
  for(const child of [...kiosk.group.children])if(child!==kiosk.walls)child.removeFromParent();
  kiosk.walls.material=new THREE.MeshBasicMaterial({visible:false});
  const r=kiosk.ring,edges=r.map((a,i)=>({a,b:r[(i+1)%r.length]})).filter(e=>Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1])>5);
  const front={a:r.reduce((a,b)=>a[0]<b[0]?a:b),b:r.reduce((a,b)=>a[1]<b[1]?a:b)};
  const fx=(front.a[0]+front.b[0])/2,fz=(front.a[1]+front.b[1])/2,dx=front.b[0]-front.a[0],dz=front.b[1]-front.a[1],width=Math.hypot(dx,dz);
  let nx=-dz/width,nz=dx/width;if(nx*(fx-kiosk.x)+nz*(fz-kiosk.z)<0){nx=-nx;nz=-nz}
  const angle=Math.atan2(nx,nz),g=new THREE.Group();g.name='Park kiosk · revenue queue';g.position.set(fx,0,fz);g.rotation.y=angle;scene.add(g);
  const dark=new THREE.MeshStandardMaterial({color:0x59665b,roughness:.83}),trim=new THREE.MeshStandardMaterial({color:0x424a45,roughness:.83}),warm=new THREE.MeshStandardMaterial({color:0xe9c69a,emissive:0xffcb82,emissiveIntensity:0,roughness:.65});warm.name='Kiosk warm fixture';
  const baseGeo=massingGeometry(r,[],3.32,kiosk.x,kiosk.z);const body=new THREE.Mesh(baseGeo,dark);body.position.set(kiosk.x,0,kiosk.z);body.castShadow=body.receiveShadow=true;scene.add(body);body.userData.site='revenue';clickable.push(body);
  const roof=new THREE.Mesh(massingGeometry(r.map(([x,z])=>[kiosk.x+(x-kiosk.x)*1.065,kiosk.z+(z-kiosk.z)*1.065]),[],.32,kiosk.x,kiosk.z),trim);roof.position.set(kiosk.x,3.30,kiosk.z);roof.castShadow=roof.receiveShadow=true;scene.add(roof);
  const B=(x,y,z,w,h,d,m)=>{const o=box(x,y,z,w,h,d,m,g);o.userData.site='revenue';clickable.push(o);return o};
  B(0,1.9,.05,width*.77,2.25,.12,trim);B(0,2.05,.13,width*.72,1.64,.06,warm);const kioskGlass=new THREE.MeshStandardMaterial({color:0x9ca7a1,transparent:true,opacity:.18,roughness:.18,metalness:.1,depthWrite:false});
  for(let i=0;i<4;i++){const w=width*.72/4;B((i-1.5)*w,2.03,.19,w-.09,1.48,.055,kioskGlass);B((i-2)*w,2.04,.23,.055,1.65,.10,trim)}
  B(0,1.18,.38,width*.79,.12,.82,0x92755a);for(let i=0;i<5;i++){B((i-2)*width*.123,1.49,.165,width*.085,.13,.06,0x665a40);B((i-2)*width*.123,2.38,.165,width*.073,.11,.06,0x80644a)}B(0,.71,.23,width*.78,.82,.22,dark);
  B(0,3.27,.28,width*.92,.66,.28,trim);B(0,3.68,.48,width*1.04,.16,1.10,trim);B(0,3.37,1.00,width*.94,.58,.14,trim);
  const sign=document.createElement('canvas');sign.width=512;sign.height=96;const sx=sign.getContext('2d');sx.fillStyle='#252e28';sx.fillRect(0,0,512,96);sx.fillStyle='#fff0c8';sx.textAlign='center';sx.textBaseline='middle';sx.font='bold 58px Arial';sx.fillText('SHAKE SHACK',256,48);
  const tex=new THREE.CanvasTexture(sign);tex.colorSpace=THREE.SRGBColorSpace;const sm=new THREE.MeshBasicMaterial({map:tex});const sg=new THREE.Mesh(new THREE.PlaneGeometry(width*.88,.58),sm);sg.position.set(0,3.37,1.08);g.add(sg);
  // Paved queue space along the front, then bending parallel to the adjacent mapped path.
  const transform=(x,z)=>[fx+x*Math.cos(angle)+z*Math.sin(angle),fz-x*Math.sin(angle)+z*Math.cos(angle)];
  const plaza=[[-width*.65,.1],[width*.65,.1],[width*.68,2.0],[width*.63,5.0],[width*.35,7.0],[-width*.65,7.0]].map(p=>transform(...p));surfaceShape(plaza,.265,walk);
  const route=[[0,1.20],[0,2.5],[1.0,3.4],[2.25,4.15],[2.5,5.3],[1.7,6.1],[.5,6.3],[-1.2,6.3]];
  const lens=[];let total=0;for(let i=1;i<route.length;i++){total+=Math.hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]);lens.push(total)}
  for(const [i,p] of movers.filter(p=>p.type==='queue').entries()){
   const d=Math.min(i*.82,total-.05);let k=lens.findIndex(v=>v>=d);if(k<0)k=lens.length-1;const a=route[k],b=route[k+1],f=(d-(k?lens[k-1]:0))/(lens[k]-(k?lens[k-1]:0)),x=a[0]+(b[0]-a[0])*f,z=a[1]+(b[1]-a[1])*f;
   const q=transform(x,z);p.g.position.set(q[0],.30,q[1]);p.queueAngle=angle+Math.atan2(a[0]-b[0],a[1]-b[1]);p.g.rotation.y=p.queueAngle;p.g.scale.setScalar(HUMAN_SCALE);p.g.scale.y*=p.height||1;p.g.visible=i<revenueDemoCount;for(const m of p.wardrobeParts||[p.torso])m.userData.wardrobe=peopleColors[i%peopleColors.length];p.parkQueue=true;revenueQueue.push(p);
  }
  attach('revenue',kiosk,[fx+nx*1.9,5.7,fz+nz*1.9]);
  window.__cityRevenueQueue={get count(){return revenueQueue.filter(p=>p.g.visible).length},capacity:revenueQueue.length,source:'illustrative; no revenue feed',setCount(n){revenueDemoCount=THREE.MathUtils.clamp(Math.floor(Number(n)||0),0,revenueQueue.length);revenueQueue.forEach((p,i)=>p.g.visible=i<revenueDemoCount);return revenueDemoCount}};
  window.__cityKiosk={bin:String(kiosk.props.BIN),center:[kiosk.x,kiosk.z],front:[fx,fz],queue:revenueQueue.length,clearing:kioskClearing};
 }
 const social=makeSocialFigures({person,parkSystem,park,parkPaths,buildings:blds,roads,inside,distSeg,kiosk:window.__cityKiosk,memorial:memorialSite,box,mesh,cylGeo,mat,colors:peopleColors});
 socialFigures.push(...social.figures);contactMeetings.push(...social.meetings);window.__citySocial=social.stats;
 // align simulation with actual street corridors (illustrative traffic, not live GPS)
 for(let i=0;i<cars.length;i++){const c=cars[i];if(c.bus){c.axis='x';c.lane=bz+7.35;c.min=-145;c.max=145;c.pos=-46;c.speed=5.1;continue}c.axis=i%3?'x':'z';c.speed=Math.abs(c.speed)*(c.axis==='z'||i%2===0?-1:1);c.lane=c.axis==='x'?bz+(c.speed>0?3.5:-3.5):bx+(i%2?2.5:-2.5);c.min=c.axis==='x'?-145:-155;c.max=c.axis==='x'?145:-3;c.pos=c.min+(c.max-c.min)*(i+.5)/13}
 let q=0;
 for(let i=0;i<movers.length;i++){const p=movers[i];if(p.park)continue;p.g.scale.setScalar(HUMAN_SCALE);p.g.scale.y*=p.height||1;if(p.type==='queue'){if(!p.parkQueue){p.g.position.set(cb.x-6+q++*.93,.37,bz+11);p.g.rotation.y=-Math.PI/2}continue}if(i%3===0){p.x=bx-9;p.z=rr(-128,-24);p.dx=0;p.dz=1}else if(i%3===1){p.x=rr(-92,112);p.z=bz+11;p.dx=1;p.dz=0}else{p.x=rr(-90,105);p.z=bz-11;p.dx=-1;p.dz=0}}
 const pedestrianNetwork=createPedestrianRoutes({park,parkPaths,buildings:blds,roads,parkSystem,socialFigures,revenueQueue,memorial:memorialSite,inside,distSeg,bx,bz,streetSpans});
 Object.assign(pedestrianStats,attachPedestrianRoutes(movers,pedestrianNetwork));
 streetWorld=createStreetWorld({routes:pedestrianNetwork.routes,buildings:blds,roads,park,parkPaths,parkSystem,inside,distSeg,socialFigures,revenueQueue,memorial:memorialSite,vehicles:[...cars,fire],surfaceHeight:window.__cityPaving?.heightAt});
 fire.position.set(bx+4,.12,-34);fire.rotation.y=0;beacon.position.set(bx+4,2.8,-34);light.position.set(bx+4,3,-34);
 for(let i=0;i<3;i++)person(bx+9,-32-i*1.7,0xb82d22,true);
 camera.position.set(-143,235,-250);controls.target.set(-8,62,-9);controls.update();
 cityLayout='real';window.__cityGeo={buildings:blds.length,parkTrees:planted,source:'NYC OTI Building Footprints + OpenStreetMap',heroAsset,blenderDistrict:districtIds.size,districtMeshes,groundBaked};
 document.querySelector('.tag .muted').textContent='NYC GEOMETRY · SIMULATION';
 document.getElementById('mapMode').textContent='Studio';
 document.getElementById('mapMode').onclick=()=>location.href='?layout=studio';
 const attribution=document.getElementById('attribution');attribution.classList.remove('hidden');
}
if(new URLSearchParams(location.search).get('layout')!=='studio'){
 try{await realCity()}catch(err){console.warn('NYC map unavailable',err);location.replace('?layout=studio');throw err}
}

const liveInstances=[];let actorWorldSync=null;
const figureGeometryLOD=new Map([...figureModels.lod,
 [headGeo,new THREE.SphereGeometry(1,6,4)],
 [faceGeo,new THREE.SphereGeometry(1,6,4)],
 [limbGeo,new THREE.CapsuleGeometry(.5,1,1,5)],
 [personBodyGeo,new THREE.LatheGeometry([[0,0],[.73,0],[.78,.42],[1,.77],[.96,.89],[.67,.98],[0,1]].map(([x,y])=>new THREE.Vector2(x,y)),6)],
 [personLimbGeo,new THREE.CylinderGeometry(.50,.37,1,5,1)],
 [hairGeo,new THREE.SphereGeometry(1,6,4,0,Math.PI*2,0,Math.PI*.57)]
]);
const triangleCount=g=>(g.index?.count??g.attributes.position.count)/3;
let figureLOD='full',figureLODOverride=null;
const figurePerf={level:'full',submitted:0,fullEquivalent:0,removed:0,visibleRoots:0,culledRoots:0,parts:0};
const figureFrustum=new THREE.Frustum(),figureProjection=new THREE.Matrix4(),figureBounds=new THREE.Sphere(new THREE.Vector3(),2.0),figureCull=new Map();
function chooseFigureLOD(){
 const px=renderer.domElement.clientHeight*camera.zoom/(camera.top-camera.bottom)*1.4;
 const next=(streetPlayer?.active?'full':null)||figureLODOverride||(figureLOD==='low'?(px>37?'full':'low'):(px<29?'low':'full'));
 if(next===figureLOD)return;
 figureLOD=next;for(const b of liveInstances){if(b.low)b.inst.geometry=figureLOD==='low'?b.low:b.full}
}
window.__cityFigureLOD={get stats(){return {...figurePerf}},set(mode){figureLODOverride=mode==='low'||mode==='full'?mode:null;chooseFigureLOD();syncActors()}};

function instanceActors(){actorWorldSync=null;
 const roots=[...cars.map(c=>c.g),...movers.map(p=>p.g),...socialFigures.map(p=>p.g),...workers.map(p=>p.g),fire];const groups=new Map();
 for(const root of roots){root.traverse(o=>{if(!o.isMesh||Array.isArray(o.material)||o.material.transparent)return;const key=o.geometry.uuid+':'+o.material.uuid+':'+!!root.userData.figure;let bucket=groups.get(key);if(!bucket)groups.set(key,bucket=[]);bucket.push({root,o})})}
 for(const entries of groups.values()){if(entries.length<2&&entries[0].o.userData.wardrobe===undefined)continue;const first=entries[0].o,inst=new THREE.InstancedMesh(first.geometry,first.material,entries.length);inst.frustumCulled=false;inst.castShadow=first.castShadow;inst.receiveShadow=true;inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(inst);for(const {o} of entries)o.visible=false;liveInstances.push({entries,inst,full:first.geometry,low:entries[0].root.userData.figure?figureGeometryLOD.get(first.geometry):null,figure:!!entries[0].root.userData.figure})}
}
const actorZero=new THREE.Matrix4().makeScale(0,0,0),actorColor=new THREE.Color();
function syncActors(){
 chooseFigureLOD();if(!actorWorldSync)actorWorldSync=createActorWorldSync(liveInstances);actorWorldSync();const viewCamera=quantOffice?.active?quantOffice.camera:spaceNav?.active?spaceNav.camera:streetPlayer?.active?streetPlayer.camera:camera;viewCamera.updateMatrixWorld(true);
 figureFrustum.setFromProjectionMatrix(figureProjection.multiplyMatrices(viewCamera.projectionMatrix,viewCamera.matrixWorldInverse));figureCull.clear();
 let submitted=0,fullEquivalent=0,parts=0;const roots=new Set();let culledRoots=0;
 for(const b of liveInstances){
  const {entries,inst}=b;let count=0,fullCount=0;
  for(const {root,o} of entries){
   if(!root.visible)continue;
   if(b.figure){
    if(!figureCull.has(root)){figureBounds.center.setFromMatrixPosition(root.matrixWorld);figureBounds.center.y+=.75;const visible=figureFrustum.intersectsSphere(figureBounds);figureCull.set(root,visible);if(!visible)culledRoots++}
    if(!figureCull.get(root))continue;
    fullCount++;roots.add(root);
    // Sub-pixel facial features disappear at overview distances. Clothing,
    // carried objects, hands, shoes and every moving joint stay intact.
    if(figureLOD==='low'&&(o.userData.figureNearOnly||(o.geometry===headGeo&&Math.max(o.scale.x,o.scale.y,o.scale.z)<.045)))continue;
   }
   inst.setMatrixAt(count,o.matrixWorld);
   if(o.userData.wardrobe!==undefined||inst.instanceColor){actorColor.set(o.userData.wardrobe??0xffffff);inst.setColorAt(count,actorColor)}
   count++;
  }
  inst.count=count;inst.instanceMatrix.needsUpdate=true;if(inst.instanceColor)inst.instanceColor.needsUpdate=true;
  if(b.figure){submitted+=count*triangleCount(inst.geometry);fullEquivalent+=fullCount*triangleCount(b.full);parts+=count}
 }
 Object.assign(figurePerf,{level:figureLOD,submitted,fullEquivalent,removed:fullEquivalent-submitted,visibleRoots:roots.size,culledRoots,parts});
}
function batchStatic(){
 const dynamic=new Set([...cars.map(c=>c.g),...movers.map(p=>p.g),...socialFigures.map(p=>p.g),...workers.map(p=>p.g),fire,beacon,...clickable]);const buckets=new Map();
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{if(!o.isMesh||o.userData.parkAsset||Array.isArray(o.material)||o.material.transparent||o.geometry.attributes.uv===undefined)return;for(let a=o;a;a=a.parent)if(dynamic.has(a))return;const key=(o.geometry===leafGeo?'leaf:':'static:')+o.material.uuid+':'+o.castShadow+':'+o.receiveShadow+':'+!!o.geometry.index+':'+Object.keys(o.geometry.attributes).sort().join(',');let b=buckets.get(key);if(!b)buckets.set(key,b=[]);b.push(o)});
 for(const arr of buckets.values()){if(arr.length<5)continue;const geos=arr.map(o=>o.geometry.clone().applyMatrix4(o.matrixWorld));let merged;try{merged=mergeGeometries(geos,false)}catch{}for(const g of geos)g.dispose();if(!merged)continue;const o=new THREE.Mesh(merged,arr[0].material);o.castShadow=arr[0].castShadow;o.receiveShadow=arr[0].receiveShadow;scene.add(o);if(arr[0].geometry===leafGeo){const g2=arr.map(a=>leafLowGeo.clone().applyMatrix4(a.matrixWorld));let low=mergeGeometries(g2,false);for(const g of g2)g.dispose();if(low){foliageBatches.push({o,high:merged,low});o.geometry=low}}for(const old of arr)old.removeFromParent()}
}
if(cityLayout==='real'){const roofs=buildRoofscape(scene,cityBuildings,clickable,inside,distSeg);window.__cityRoofscape=roofs.stats;}
if(cityLayout==='real'){window.__cityArchitecture=applyArchitectureFinishes(scene);window.__cityStorefrontDetails=buildStorefrontDetails(scene);}
if(cityLayout==='real')window.__cityStreetEntries=buildStreetEntryDetails(scene);
batchStatic();if(cityLayout==='real')window.__citySignFaces=applyCitySignFaces(scene);for(const p of [...movers,...socialFigures,...workers])p.g.traverse(o=>{if(o.isMesh&&o.userData.wardrobe!==undefined)o.material=mat(0xffffff,.82)});instanceActors();window.__cityFigures={styles:6,walkers:movers.filter(p=>p.type==='walk').length,queue:movers.filter(p=>p.parkQueue).length,workers:workers.length,articulated:true};
function buildLocalReflections(){
 if(!heroModel||!towerRaw)return;const bg=scene.background,oldShadow=renderer.shadowMap.enabled;const pmrem=new THREE.PMREMGenerator(renderer);const probes=[];heroGroup.visible=false;scene.background=towerRaw;renderer.shadowMap.enabled=false;
 try{
 // Fuer die 128-px-Spiegelbilder reichen einfache Materialien: wenige gemeinsame Shader statt einer eigenen Fassung je Stadtmaterial
 const simple=new Map(),swapped=[];const plain=m=>{if(!m?.isMeshStandardMaterial)return m;if(!simple.has(m))simple.set(m,new THREE.MeshLambertMaterial({map:m.map,color:m.color,vertexColors:m.vertexColors,side:m.side,transparent:m.transparent,opacity:m.opacity,alphaTest:m.alphaTest,emissive:m.emissive,emissiveIntensity:m.emissiveIntensity}));return simple.get(m)};
 scene.traverseVisible(o=>{if(o.isMesh){swapped.push([o,o.material]);o.material=Array.isArray(o.material)?o.material.map(plain):plain(o.material)}});
 try{for(const y of [26,80,135]){const rt=new THREE.WebGLCubeRenderTarget(128,{type:THREE.HalfFloatType,generateMipmaps:false});const c=new THREE.CubeCamera(.5,650,rt);c.position.set(1,y,30.4);scene.add(c);c.update(renderer,scene);probes.push(pmrem.fromCubemap(rt.texture).texture);scene.remove(c);rt.dispose()}}finally{for(const [o,m] of swapped)o.material=m;for(const m of simple.values())m.dispose()}
 for(const model of [heroModel,heroLOD].filter(Boolean))model.traverse(o=>{if(!o.isMesh)return;for(const m of Array.isArray(o.material)?o.material:[o.material]){const match=m.name.match(/zone (\d)/);if(!match)continue;m.envMap=probes[Number(match[1])];m.envMapIntensity=1.15;m.needsUpdate=true}});window.__cityHero.reflectionProbes=probes.length;
 }catch(e){console.warn('Local reflection probe fallback',e)}finally{heroGroup.visible=true;scene.background=bg;renderer.shadowMap.enabled=oldShadow;pmrem.dispose()}
}
renderer.transmissionResolutionScale=.5;buildLocalReflections();
const roomLight={value:.0},towerLampMats=new Set(),towerGlassMats=new Set();
for(const model of [heroModel,heroLOD].filter(Boolean))model.traverse(o=>{if(!o.isMesh)return;for(const m of Array.isArray(o.material)?o.material:[o.material]){
 if(/Interior lamp warm|Interior warm ceiling/.test(m.name))towerLampMats.add(m);
 if(/glass.*zone/.test(m.name))towerGlassMats.add(m);
 if(model!==heroLOD||!m.map||!/glass.*zone/.test(m.name)||m.userData.roomShader)return;
 m.userData.roomShader=true;
 m.onBeforeCompile=shader=>{
 shader.uniforms.uCityNight=roomLight;
 shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRoomWorld;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvRoomWorld=(modelMatrix*vec4(transformed,1.0)).xyz;');
 shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nuniform float uCityNight; varying vec3 vRoomWorld;');
 shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 #ifdef USE_MAP
 vec2 roomUV=fract(vMapUv);
 float pane=step(.055,roomUV.x)*step(roomUV.x,.945)*step(.10,roomUV.y)*step(roomUV.y,.94);
 vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
 vec2 ux=dFdx(vMapUv),uy=dFdy(vMapUv);
 vec3 T=normalize(px*uy.y-py*ux.y+vec3(1e-8,0.,0.));
 vec3 B=normalize(py*ux.x-px*uy.x+vec3(0.,1e-8,0.));
 float det=ux.x*uy.y-ux.y*uy.x;T*=sign(det);B*=sign(det);
 vec3 V=normalize(vViewPosition);
 vec3 ray=vec3(dot(-V,T),dot(-V,B),max(.15,abs(dot(V,normal))));
 vec3 start=vec3(roomUV,0.);
 vec3 safeRay=vec3(ray.x>=0.?max(ray.x,.0001):min(ray.x,-.0001),ray.y>=0.?max(ray.y,.0001):min(ray.y,-.0001),ray.z);
 vec3 bounds=vec3(ray.x>0.?1.:0.,ray.y>0.?1.:0.,1.35);
 vec3 hitT=(bounds-start)/safeRay;
 float hit=min(hitT.x,min(hitT.y,hitT.z));
 vec3 rp=start+ray*hit;
 float ceilHit=step(hitT.y,hitT.z)*step(hitT.y,hitT.x)*step(0.,ray.y);
 float fixture=ceilHit*step(.22,rp.x)*step(rp.x,.78)*step(.48,rp.z)*step(rp.z,.72);
 float shade=.20+.26*clamp(rp.y,0.,1.)+.32*ceilHit;
 vec3 wx=dFdx(vRoomWorld),wy=dFdy(vRoomWorld);
 vec3 dU=(wx*uy.y-wy*ux.y)/(det+sign(det)*1e-12);
 vec3 dV=(wy*ux.x-wx*uy.x)/(det+sign(det)*1e-12);
 vec3 paneCenter=vRoomWorld+dU*(.5-roomUV.x)+dV*(.5-roomUV.y);
 vec3 paneID=floor(paneCenter*2.+.5);
 float occ=fract(sin(dot(paneID,vec3(12.9898,78.233,39.425)))*43758.5453);
 float occupied=step(.76,occ);
 float lightAmount=occupied*(.012+.70*uCityNight)*pane;
 float fresnel=pow(1.-clamp(abs(dot(V,normal)),0.,1.),4.);
 totalEmissiveRadiance+=vec3(1.,.61,.28)*lightAmount*(shade+fixture*1.6)*(1.-.72*fresnel);
 #endif`);
 };
 m.customProgramCacheKey=()=> 'room-parallax-v2';
 m.needsUpdate=true;
}});
const officeLight={value:.45},retailLight={value:.9},shopHour={value:19};
if(cityLayout==='real')window.__cityGlazing=applyArchitectureGlazing(scene);
const cityLighting=setupCityLighting(scene,roomLight,officeLight,retailLight,shopHour);
if(cityLayout==='real')window.__cityConnectedShops=prepareConnectedShopInteriors(scene);
pilotBuilding=cityBuildings.find(b=>String(b.props.BIN)===PILOT_BIN)||null;
if(pilotBuilding){
 const spaces=pilotSpaces(pilotBuilding),geometry=createSpaceGeometry({scene,building:pilotBuilding,spaces});
 // Tested closer facade endpoint avoids the L1 traffic-light arm.
 pilotRooms=spaces.map(r=>({...r,openable:geometry.supportedIds.includes(r.id),camera:r.level===1?{...r.camera,position:[r.camera.position[0],r.camera.position[1],r.facade.planeZ-2.95],fov:65}:r.camera}));
 spaceRenderer=createSpaceRenderController({renderer,geometry,canOpen:()=>!!cityFlight&&cityFlight.mode==='street'&&!cityFlight.flying&&!streetPlayer?.active&&!streetPlayer?.placing&&!cityFlight.useOverview()});
}
const vehicleRoots=[];scene.traverse(o=>{if(o.isGroup&&o.userData.dimensions&&o.userData.kind)vehicleRoots.push(o)});
const lightPools=buildLightPools(scene,[...(nycStreets?.lampPoints||[]),...(parkSystem?.lampPoints||[])],vehicleRoots);parkSystem?.bakeLamps?.([...(nycStreets?.lampPoints||[]),...(parkSystem?.lampPoints||[])]);
window.__cityLighting={rooms:cityLighting.stats,pools:lightPools.stats,get night(){return roomLight.value},get office(){return officeLight.value},get retail(){return retailLight.value}};
const timeInput=$('cityHour'),timeLabel=$('cityTime'),timeAuto=$('cityTimeAuto');
let manualHour=new URLSearchParams(location.search).has('hour')?THREE.MathUtils.clamp(Number(new URLSearchParams(location.search).get('hour'))||0,0,23.99):null,lastCityTime=-1;
function getNYHour(){const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'America/New_York',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());return Number(parts.find(p=>p.type==='hour').value)+Number(parts.find(p=>p.type==='minute').value)/60}
function updateCityTime(force=false){
 const h=manualHour??getNYHour();if(!force&&Math.abs(h-lastCityTime)<.035)return;lastCityTime=h;shopHour.value=h;
 // Solar elevation from date and latitude; approximate local solar noon.
 const d=new Date(),start=new Date(d.getFullYear(),0,1),doy=(d-start)/86400000+1,lat=40.7409*Math.PI/180;
 const dec=23.44*Math.PI/180*Math.sin(2*Math.PI*(284+doy)/365.25),ha=(h-12)*Math.PI/12;
 const el=Math.asin(Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(ha))*180/Math.PI;
 const daylight=Math.max(0,Math.sin(el*Math.PI/180)),day=THREE.MathUtils.smoothstep(el,-5,12),sunset=THREE.MathUtils.smoothstep(el,-5,1)*(1-THREE.MathUtils.smoothstep(el,4,16));
 roomLight.value=1-THREE.MathUtils.smoothstep(el,-7,4);contextNight.value=roomLight.value;
 // Continuous opening/closing curves: no abrupt change at the hour boundary.
 const ramp=THREE.MathUtils.smoothstep;
 officeLight.value=.12+.48*ramp(h,6,9)-.31*ramp(h,17,21)-.17*ramp(h,22,24);
 retailLight.value=.34+.60*ramp(h,6,9)-.56*ramp(h,21,24);
 sun.intensity=2.3*day*THREE.MathUtils.smoothstep(el,-1,12)+.015;sun.color.setRGB(1,.95-.30*sunset,.88-.47*sunset);
 const theta=(h-12)*Math.PI/12;sun.position.set(-110*Math.sin(theta+.85),12+170*daylight,-145*Math.cos(theta+.85));
 const hemi=scene.children.find(o=>o.isHemisphereLight);if(hemi){hemi.intensity=.26+.52*day;hemi.color.setRGB(.37+.45*day,.52+.40*day,.86+.14*day);hemi.groundColor.setRGB(.17+.37*day,.19+.29*day,.26+.20*day)}
 scene.environmentIntensity=.14+.86*day;renderer.toneMappingExposure=1.02+.10*roomLight.value;
 if(scene.background?.isColor){scene.background.setRGB(.014+.57*day+.065*sunset,.025+.63*day+.024*sunset,.062+.69*day);if(scene.fog)scene.fog.color.copy(scene.background)}
 cityLighting.update(day);updateVehicleLights(roomLight.value);
 for(const m of towerGlassMats){
  m.envMapIntensity=.10+1.22*day;
  if(m.transmission>0){m.transmission=.30+.34*(1-day);m.color.setRGB(.45,.55,.68);m.envMapIntensity=.18+.86*day;}
 }
 for(const m of towerLampMats)m.emissiveIntensity=(m.name.includes('lamp')?1.8:.35)*(.06+.94*(1-day));
 renderer.shadowMap.needsUpdate=true;
 if(timeInput)timeInput.value=String(h);
 if(timeLabel){let min=Math.round(h*60)%1440;timeLabel.textContent=String(Math.floor(min/60)).padStart(2,'0')+':'+String(min%60).padStart(2,'0')+' NYC'}
}
if(timeInput)timeInput.oninput=()=>{manualHour=Number(timeInput.value);timeAuto.textContent='Live';updateCityTime(true)};
if(timeAuto)timeAuto.onclick=()=>{manualHour=null;updateCityTime(true)};
window.__cityTime={set(h){manualHour=h;updateCityTime(true)},get hour(){return lastCityTime},get night(){return roomLight.value},get lampMaterials(){return towerLampMats.size},get shaderMaterials(){let n=0;for(const m of towerGlassMats)if(m.userData.roomShader)n++;return n}};
updateCityTime(true);setInterval(()=>{if(!window.__cityFlight?.flying)updateCityTime()},10000);

const nickAvatar=streetWorld?person(0,0,0x1a1a1c,false,0,'nick'):null;
if(nickAvatar){equipNickCave(nickAvatar);nickAvatar.g.visible=false;}
let characterRig=null;
window.__cityCharacter={mode:'procedural',requested:new URLSearchParams(location.search).get('character')==='rig'};
if(nickAvatar&&window.__cityCharacter.requested){
 try{
  characterRig=await loadRiggedCharacter('/city/models/characters/a-pilot-v1.glb');
  nickAvatar.g.traverse(o=>{if(o.isMesh)o.visible=false});
  nickAvatar.g.add(characterRig.visual);
  characterRig.visual.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;o.frustumCulled=false}});
  document.querySelector('#nickHud .nickInfo strong').textContent='Rig pilot · Street mode';
  window.__cityCharacter={mode:'rig-pilot',requested:true,...characterRig.stats};
 }catch(error){characterRig?.dispose();characterRig=null;window.__cityCharacter={mode:'procedural',requested:true,error:String(error)};console.warn('Rig pilot fallback',error)}
}

const shadowRoots=[...cars.map(c=>c.g),...movers.map(p=>p.g),...socialFigures.map(p=>p.g),...workers.map(p=>p.g),fire,...(nickAvatar?[nickAvatar.g]:[])];
const dynamicCasters=[];for(const g of shadowRoots)g.traverse(o=>{if(o.isMesh&&o.castShadow)dynamicCasters.push(o)});for(const {inst} of liveInstances)if(inst.castShadow)dynamicCasters.push(inst);
const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=64;const shctx=shadowCanvas.getContext('2d');const grad=shctx.createRadialGradient(32,32,1,32,32,31);grad.addColorStop(0,'rgba(0,0,0,.68)');grad.addColorStop(.45,'rgba(0,0,0,.36)');grad.addColorStop(1,'rgba(0,0,0,0)');shctx.fillStyle=grad;shctx.fillRect(0,0,64,64);
const shadowTex=new THREE.CanvasTexture(shadowCanvas),shadowMat=new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,opacity:.75,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
const contactShadows=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),shadowMat,shadowRoots.length);contactShadows.frustumCulled=false;contactShadows.castShadow=false;contactShadows.renderOrder=3;scene.add(contactShadows);
const shadowDummy=new THREE.Object3D();
function updateContactShadows(){if(!contactShadows.visible)return;let n=0;for(let i=0;i<shadowRoots.length;i++){const g=shadowRoots[i];if(!g.visible||figureCull.get(g)===false)continue;const vehicle=i<cars.length||g===fire;shadowDummy.position.set(g.position.x,contactShadowHeight(g,vehicle,streetWorld?.ground),g.position.z);shadowDummy.rotation.set(0,g.rotation.y,0);shadowDummy.scale.set(vehicle?(g.userData.dimensions?.[0]||2)*.90:.55,1,vehicle?(g.userData.dimensions?.[2]||4.7)*.89:.45);shadowDummy.updateMatrix();contactShadows.setMatrixAt(n++,shadowDummy.matrix)}contactShadows.count=n;contactShadows.instanceMatrix.needsUpdate=true}
let qualityMode=new URLSearchParams(location.search).get('quality')||localStorage.getItem('mindCityQuality')||'city',activeLOD='';
function updateQuality(){
 const scale=camera.zoom*innerHeight/(camera.top-camera.bottom);
 // At normal city scale, a 1.48m pane is only a few pixels. Use actual geometry only when meaningful.
 const high=qualityMode==='high'||(qualityMode==='auto'&&scale>(activeLOD==='high'?8.5:10));
 const level=high?'high':'city';
 if(activeLOD!==level){
  activeLOD=level;
  if(heroLOD&&heroModel){heroLOD.visible=!high;heroModel.visible=high}
  for(const a of foliageBatches)a.o.geometry=high?a.high:a.low;parkSystem?.setQuality(high);
  for(const o of dynamicCasters)o.castShadow=false;contactShadows.visible=true;
 }
 // City mode caches building and vegetation shadows; moving actors have cheap ground contact shadows.
 renderer.shadowMap.autoUpdate=false;
 if(window.__cityHero)Object.assign(window.__cityHero,{lod:heroLOD?level:'high',highTriangles:heroHighTriangles,lowTriangles:heroLowTriangles});
}
const qualityButton=$('qualityMode');
if(qualityButton){const setLabel=()=>qualityButton.textContent='Quality: '+qualityMode;setLabel();qualityButton.onclick=()=>{qualityMode=qualityMode==='auto'?'high':qualityMode==='high'?'city':'auto';localStorage.setItem('mindCityQuality',qualityMode);setLabel();updateQuality()}}
function visibleInHierarchy(o){for(let a=o;a;a=a.parent)if(!a.visible)return false;return true}


const tones={agents:'#56e4d3',bots:'#ffc95b',customers:'#f1c96b',revenue:'#94df83',blocker:'#ff796c',park:'#a8d88a'};
const items=[['hq','Agents','42 active · 7 idle','42',tones.agents],['bots','Grok-Bots','12 active · 3 idle','15',tones.bots],['customers','Requests','Open customer requests','12',tones.customers],['revenue','Revenue','Illustrative total','$124k',tones.revenue],['blocker','Blockers','Critical approval','1',tones.blocker],['park','People','Social activity','+24%',tones.park]];
const labels=new Map();for(const s of sites){const el=document.createElement('button');el.className='label';el.style.setProperty('--tone',s.tone);el.textContent=s.title;el.onclick=()=>select(s.id);$('labels').append(el);labels.set(s.id,el)}
for(const [id,title,sub,val,tone] of items){const el=document.createElement('button');el.className='metric';el.style.setProperty('--tone',tone);el.innerHTML='<i></i><span>'+title+'<small>'+sub+'</small></span><b>'+val+'</b>';el.onclick=()=>select(id);$('metrics').append(el)}
let selected=null,focus=null,focusZoom=null,paused=false,speed=1,showLabels=true;
let districtLabels=[],residentNameLabels=[],districtStamp='',dataMode='offline',mindNodes=[],personNodes=[],topicNodes=[],nodeById=new Map(),runningIds=new Set(),residentSlots=[],residentQueue=[],seenResidents=new Set(),residentCursor=0,rotationAt=0,buildingByNode=new Map(),buildingNodes=new Map(),rootByNode=new Map(),liveRunsKnown=false;
let meetingAdj=new Map(),meetingCursor=0,nextMeetingRotation=0;
const meetingSlots=()=>contactMeetings.flatMap(g=>g.slots);
const allContactSlots=()=>[...residentSlots,...meetingSlots()];
const visibleContacts=()=>allContactSlots().filter(p=>p.resident);
const palette=[0xf2e5d0,0x356c92,0xb78a60,0xb66049,0x57628b,0x658362,0x90637e,0xd9a344,0x334a4a,0x7d6159];
const hashId=id=>{let h=2166136261;for(const c of String(id))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
function setMetric(id,sub,value){const idx=items.findIndex(i=>i[0]===id);const el=$('metrics').children[idx];if(!el)return;el.querySelector('small').textContent=sub;el.querySelector('b').textContent=value}
function nodeLink(n){return '/universe.html?renderer=webgl&welt=weltall#zu='+encodeURIComponent(n.id)}
function openMindNode(n){location.href=nodeLink(n)}
function setResident(slot,n){
 slot.resident=n||null;slot.g.visible=!!n;slot.g.userData.resident=n?{id:n.id,title:n.title}:null;if(!n)return;
 if(slot.torso)for(const m of slot.wardrobeParts||[slot.torso])m.userData.wardrobe=palette[hashId(n.id)%palette.length];
 seenResidents.add(n.id);
}
function refillResidents(){
 const visible=new Set(allContactSlots().map(p=>p.resident?.id).filter(Boolean));
 residentQueue=personNodes.filter(n=>!seenResidents.has(n.id)&&!visible.has(n.id)).sort((a,b)=>hashId(a.id)-hashId(b.id));
}
function nextResident(){
 if(!residentQueue.length){if(seenResidents.size>=personNodes.length)seenResidents.clear();refillResidents()}
 const occupied=new Set(allContactSlots().map(p=>p.resident?.id).filter(Boolean));
 while(residentQueue.length){const n=residentQueue.shift();if(!occupied.has(n.id)&&nodeById.has(n.id))return nodeById.get(n.id)}
 return null;
}
function updatePeopleMetric(){
 setMetric('park',visibleContacts().length+' represented · network',String(personNodes.length));
 $('residentStatus').textContent=seenResidents.size+' / '+personNodes.length+' visited this round';
}
function assignMeeting(group,rotate=false){
 const current=group.slots.map(p=>p.resident).filter(Boolean);
 if(!rotate&&current.length===group.slots.length&&current.every(n=>nodeById.get(n.id)?.type==='Person')){
  for(const slot of group.slots)slot.resident=nodeById.get(slot.resident.id);
  return;
 }
 const occupied=new Set(allContactSlots().map(p=>p.resident?.id).filter(Boolean));
 let members=chooseMeeting(personNodes,meetingAdj,occupied,seenResidents,group.slots.length,hashId);
 if(members.length!==group.slots.length){
  if(rotate&&current.length===group.slots.length)return;
  for(const n of current)occupied.delete(n.id);
  members=chooseMeeting(personNodes,meetingAdj,occupied,seenResidents,group.slots.length,hashId);
 }
 group.slots.forEach((slot,i)=>setResident(slot,members[i]||null));group.linked=isLinkedMeeting(members,meetingAdj);
}
function rotateMeeting(){
 if(!contactMeetings.length||personNodes.length<visibleContacts().length+4)return;
 const group=contactMeetings[meetingCursor++%contactMeetings.length];assignMeeting(group,true);refillResidents();updatePeopleMetric();
 if(selected?.id==='meeting:'+group.id&&!$('detail').classList.contains('hidden'))selectMeeting(group);
}
window.__cityContactMeetings={get stats(){
 const participants=meetingSlots().filter(p=>p.resident),all=visibleContacts();
 return {groups:contactMeetings.filter(g=>g.slots.some(p=>p.resident)).length,sizes:contactMeetings.map(g=>g.slots.filter(p=>p.resident).length),participants:participants.length,linked:contactMeetings.filter(g=>g.linked).length,walkers:residentSlots.filter(p=>p.resident).length,total:all.length,duplicates:all.length-new Set(all.map(p=>p.resident.id)).size,source:'symbolic meetings of actual Mind contacts; no actual conversation data'}
},rotate:rotateMeeting};
function rotateResident(){
 if(!personNodes.length||!residentSlots.length)return;
 const slot=residentSlots[residentCursor++%residentSlots.length],n=nextResident();
 if(!n)return;setResident(slot,n);
 // Route continuity survives a symbolic contact change.
 if(!slot.route){if(!slot.route){slot.enterAt=t;slot.phase=0}}
 updatePeopleMetric();
}
function assignBuildings(edges){
 buildingByNode.clear();buildingNodes.clear();rootByNode.clear();if(!cityBuildings.length)return;
 const parents=new Map(edges.filter(e=>e.primary).map(e=>[e.to,e.from]));quantParents=parents;
 function top(n){let id=n.id,prev=id,seen=new Set();while(id&&id!=='owner'&&!seen.has(id)){seen.add(id);prev=id;id=parents.get(id)}return prev}
 const buildings=[...cityBuildings].sort((a,b)=>a.x-b.x||a.z-b.z);
 const roots=[...new Set(topicNodes.map(top))].sort();
 const districts=new Map();roots.forEach((root,i)=>districts.set(root,buildings.filter((_,k)=>k%roots.length===i)));
 for(const n of topicNodes){const root=top(n);rootByNode.set(n.id,root);let bs=districts.get(root);if(!bs?.length)bs=buildings;const b=bs[hashId(n.id)%bs.length];buildingByNode.set(n.id,b);if(!buildingNodes.has(b))buildingNodes.set(b,[]);buildingNodes.get(b).push(n)}
 quantBuilding=buildings.find(b=>String(b.props.BIN)===QUANT_OFFICE.bin)||null;
 quantNodeIds=new Set();
 if(quantBuilding&&nodeById.has('quant')){
  for(const n of topicNodes){let id=n.id,seen=new Set();while(id&&!seen.has(id)){if(id==='quant'){quantNodeIds.add(n.id);break}seen.add(id);id=parents.get(id)}}
  const moved=topicNodes.filter(n=>quantNodeIds.has(n.id));
  for(const n of moved){const old=buildingByNode.get(n.id);if(old&&old!==quantBuilding)buildingNodes.set(old,(buildingNodes.get(old)||[]).filter(q=>q.id!==n.id));buildingByNode.set(n.id,quantBuilding)}
  buildingNodes.set(quantBuilding,[...(buildingNodes.get(quantBuilding)||[]).filter(n=>!quantNodeIds.has(n.id)),...moved]);
 }
 if(pilotBuilding&&pilotRooms.some(r=>r.openable)){
  const openable=pilotRooms.filter(r=>r.openable),local=buildingNodes.get(pilotBuilding)||[];
  // Keep the normal allocation if possible. If it has fewer than two nodes,
  // relocate only the minimum number of existing non-person nodes in this local view.
  const eligible=n=>n&&n.id!=='owner'&&n.type!=='Person'&&!quantNodeIds.has(n.id);
  const previous=new Map(roomAssignments.map(r=>[r.id,r.assignment]));
  const pool=local.filter(eligible);
  const preferred=roomAssignments.map(r=>nodeById.get(r.assignment?.nodeId)).filter(eligible);
  const others=[...preferred,...topicNodes.filter(eligible).sort((a,b)=>hashId('space-pilot|'+a.id)-hashId('space-pilot|'+b.id))];
  for(const n of others){
   if(pool.length>=openable.length&&!preferred.some(q=>q.id===n.id))break;
   if(pool.some(q=>q.id===n.id))continue;
   const old=buildingByNode.get(n.id);if(!old||old===pilotBuilding)continue;
   buildingNodes.set(old,(buildingNodes.get(old)||[]).filter(q=>q.id!==n.id));
   buildingByNode.set(n.id,pilotBuilding);local.push(n);pool.push(n);
  }
  buildingNodes.set(pilotBuilding,local);
  roomAssignments=assignSpaces(openable,pool,previous);
 }
 for(const b of buildings){b.walls.userData.mindNodes=buildingNodes.get(b)||[];b.walls.userData.cityBuilding=true}
}
function refreshDistrictLabels(){
 const signature=topicNodes.map(n=>n.id).join('|');if(signature===districtStamp)return;districtStamp=signature;
 for(const d of districtLabels)d.el.remove();districtLabels=[];
 const roots=[...new Set(rootByNode.values())].map(id=>nodeById.get(id)).filter(n=>n&&n.id!=='owner');
 for(const n of roots.slice(0,14)){const b=buildingByNode.get(n.id);if(!b)continue;const el=document.createElement('button');el.className='districtLabel';el.textContent=n.title;el.onclick=()=>selectNode(n,b);$('labels').append(el);districtLabels.push({n,b,el,point:new THREE.Vector3(b.x,Math.min(b.h+4,85),b.z)})}
 if(!residentNameLabels.length){for(let i=0;i<5;i++){const el=document.createElement('button');el.className='residentName';$('labels').append(el);residentNameLabels.push(el)}}
}
// Every contact in a conversation has an individual clickable name, at all city zoom levels.
for(const group of contactMeetings){
 for(const p of group.slots){
  const n=document.createElement('button');n.className='residentName meetingMember';n.style.visibility='hidden';
  n.onclick=()=>{if(p.resident)selectPerson(p.resident,p)};$('labels').append(n);p.nameLabel=n;
 }
}
const screenVec=new THREE.Vector3(),nameRay=new THREE.Raycaster(),nameNdc=new THREE.Vector2();let nextNameUpdate=0;
function updateNetworkLabels(){
 const street=!!streetPlayer?.active,labelCam=street?streetPlayer.camera:camera;
 if(dataMode!=='live'){for(const g of contactMeetings){for(const p of g.slots)p.nameLabel.style.visibility='hidden'}return}if(performance.now()<nextNameUpdate)return;nextNameUpdate=performance.now()+90;
 const occupied=[];
 for(const el of labels.values()){if(el.style.visibility==='hidden')continue;const r=el.getBoundingClientRect();occupied.push([r.left-7,r.top-5,r.right+7,r.bottom+5])}
 function place(el,point){screenVec.copy(point).project(labelCam);const x=(screenVec.x*.5+.5)*innerWidth,y=(-screenVec.y*.5+.5)*innerHeight;const w=Math.min(170,Math.max(58,el.textContent.length*6+14));
 const rect=[x-w/2,y-22,x+w/2,y+2];const hidden=(screenVec.z>1||screenVec.z< -1)||x<235||x>innerWidth-35||y<85||y>innerHeight-65||occupied.some(r=>rect[0]<r[2]&&rect[2]>r[0]&&rect[1]<r[3]&&rect[3]>r[1]);el.style.visibility=hidden?'hidden':'visible';if(hidden)return false;el.style.left=x+'px';el.style.top=y+'px';occupied.push(rect);return true}
 // Place each meeting as a complete block of real names. Prefer the actual
 // head positions; if they collide, stack the entire group and shift it clear.
 const bounds={left:Math.min(235,innerWidth*.22),right:innerWidth-12,top:82,bottom:innerHeight-65};
 const gap=5;
 const overlaps=(r,others)=>others.some(q=>r[0]<q[2]+gap&&r[2]+gap>q[0]&&r[1]<q[3]+gap&&r[3]+gap>q[1]);
 const fits=(r,others)=>r[0]>=bounds.left&&r[2]<=bounds.right&&r[1]>=bounds.top&&r[3]<=bounds.bottom&&!overlaps(r,others);
 const rect=(x,y,w,h)=>[x-w/2,y-h,x+w/2,y];
 const renderName=(n,r)=>{n.style.left=((r[0]+r[2])/2)+'px';n.style.top=r[3]+'px';n.style.visibility='visible';occupied.push(r)};
 const candidates=[];
 for(const g of contactMeetings){
  for(const p of g.slots)p.nameLabel.style.visibility='hidden';
  const members=g.slots.filter(p=>p.resident&&p.g.visible&&figureCull.get(p.g)!==false);if(!members.length||(street&&members.every(p=>p.g.position.distanceToSquared(labelCam.position)>45*45)))continue;
  const point=new THREE.Vector3(g.x,1.96,g.z);
  screenVec.copy(point).project(labelCam);
  if((screenVec.z>1||screenVec.z< -1)||Math.abs(screenVec.x)>1.05||Math.abs(screenVec.y)>1.05)continue;
  const gx=(screenVec.x*.5+.5)*innerWidth,gy=(-screenVec.y*.5+.5)*innerHeight;
  nameRay.setFromCamera(nameNdc.set(screenVec.x,screenVec.y),labelCam);
  nameRay.far=Math.max(0,point.clone().sub(nameRay.ray.origin).dot(nameRay.ray.direction)-.3);
  if(nameRay.intersectObjects(cityBuildings.flatMap(b=>b.roof?[b.walls,b.roof]:[b.walls]).filter(o=>visibleInHierarchy(o)&&o.material?.visible!==false),false).length)continue;
  const names=members.map(p=>{
   const n=p.nameLabel;n.textContent=p.resident.title;n.title=p.resident.title;
   const pt=p.g.position.clone().add(new THREE.Vector3(0,1.67,0));screenVec.copy(pt).project(labelCam);
   return {n,x:(screenVec.x*.5+.5)*innerWidth,y:(-screenVec.y*.5+.5)*innerHeight,w:Math.max(24,n.offsetWidth),h:Math.max(18,n.offsetHeight)};
  });
  candidates.push({gx,gy,names});
 }
 candidates.sort((a,b)=>Math.hypot(a.gx-innerWidth*.5,a.gy-innerHeight*.5)-Math.hypot(b.gx-innerWidth*.5,b.gy-innerHeight*.5));
 for(const {gx,gy,names} of candidates){
  let rs=[],ok=true;
  for(const v of names){const r=rect(v.x,v.y-4,v.w,v.h);if(!fits(r,[...occupied,...rs])){ok=false;break}rs.push(r)}
  if(!ok){
   // Names stay adjacent and individually clickable. No generic count labels.
   const w=Math.max(...names.map(n=>n.w)),height=names.reduce((a,n)=>a+n.h,0)+gap*(names.length-1);
   const cx=Math.max(bounds.left+w/2,Math.min(bounds.right-w/2,gx));
   const base=Math.max(bounds.top+height,Math.min(bounds.bottom,gy-5));
   rs=[];ok=false;
   for(const [dx,dy] of [[0,0],[0,-height-8],[0,height+10],[-w-10,0],[w+10,0],[-w*.65,-height-8],[w*.65,-height-8],[0,-2*height-12],[0,2*height+12],[-w-18,height+10],[w+18,height+10]]){
    const x=Math.max(bounds.left+w/2,Math.min(bounds.right-w/2,cx+dx));
    const y=Math.max(bounds.top+height,Math.min(bounds.bottom,base+dy));
    let cursor=y-height;const test=names.map(n=>{cursor+=n.h;const r=rect(x,cursor,n.w,n.h);cursor+=gap;return r});
    if(test.every(r=>fits(r,occupied))){rs=test;ok=true;break}
   }
  }
  if(ok)names.forEach((v,i)=>renderName(v.n,rs[i]));
 }
 for(const d of districtLabels)place(d.el,d.point);

 // Choose from the people currently in the park/street, spread the labels apart.
 let used=0;const ordered=street?[...residentSlots].sort((a,b)=>a.g.position.distanceToSquared(labelCam.position)-b.g.position.distanceToSquared(labelCam.position)):residentSlots;const start=Math.floor(Math.max(0,t)/12)%Math.max(1,residentSlots.length);
 for(let i=0;i<residentSlots.length&&used<residentNameLabels.length;i++){const p=ordered[(street?i:(start+i*7)%ordered.length)];if(!p?.resident||!p.g.visible||figureCull.get(p.g)===false||(street&&p.g.position.distanceToSquared(labelCam.position)>45*45))continue;const pt=p.g.position.clone().add(new THREE.Vector3(0,1.65,0));screenVec.copy(pt).project(labelCam);if(screenVec.z< -1||screenVec.z>1||Math.abs(screenVec.x)>1||Math.abs(screenVec.y)>1)continue;nameRay.setFromCamera(nameNdc.set(screenVec.x,screenVec.y),labelCam);const rayDistance=pt.clone().sub(nameRay.ray.origin).dot(nameRay.ray.direction);nameRay.far=Math.max(0,rayDistance-.3);if(cityBuildings.length&&nameRay.intersectObjects(cityBuildings.flatMap(b=>b.roof?[b.walls,b.roof]:[b.walls]),false).length)continue;const el=residentNameLabels[used];el.textContent=p.resident.title;el.onclick=()=>{if(p.resident)selectPerson(p.resident,p)};if(place(el,pt))used++}
 for(let i=used;i<residentNameLabels.length;i++)residentNameLabels[i].style.visibility='hidden'
}
function selectMeeting(g){
 $('detailAction').textContent='Zoom to scene';
 const members=g.slots.filter(p=>p.resident);
 if(!members.length)return;
 selected={id:'meeting:'+g.id,title:'Contact group',point:new THREE.Vector3(g.x,1.1,g.z)};
 $('detail').classList.remove('hidden');$('detailKind').textContent='CONTACT GROUP · MIND NETWORK';$('detailTitle').textContent=members.length+' contacts';
 $('detailText').textContent=(g.linked?'Connected in your Mind network. ':'Contacts from your Mind network. ')+'Symbolic meeting, not an actual conversation or location.';
 $('detailNodeLink').classList.add('hidden');$('detailAction').classList.remove('hidden');$('buildingList').replaceChildren();
 for(const p of members){const button=document.createElement('button');button.textContent=p.resident.title;button.onclick=()=>selectPerson(p.resident,p);$('buildingList').append(button)}
}
function selectPerson(n,slot=null){
 $('detailAction').textContent='Zoom to scene';
 selected={id:'person:'+n.id,title:n.title,point:slot?slot.g.position.clone().add(new THREE.Vector3(0,1.5,0)):sites.find(s=>s.id==='park').point.clone(),node:n};
 $('detail').classList.remove('hidden');$('detailKind').textContent='PERSON · MIND NETWORK';$('detailTitle').textContent=n.title;$('detailText').textContent=slot?'Currently represented in the city. Symbolic figure, not actual location.':'Contact in your Mind network. Not currently on the street.';$('detailNodeLink').classList.remove('hidden');$('detailNodeLink').onclick=()=>openMindNode(n);$('detailAction').classList.toggle('hidden',!slot);$('buildingList').replaceChildren()
}
function selectNode(n,b=null){
 if(n.id==='quant'&&quantOffice){selectQuantBuilding();return}

 const room=roomAssignments.find(r=>r.assignment?.nodeId===n.id);if(room){selectRoom(room);return}
 $('detailAction').textContent='Zoom to scene';
 b=b||buildingByNode.get(n.id);selected={id:'node:'+n.id,title:n.title,point:b?new THREE.Vector3(b.x,5,b.z):sites[0].point.clone(),node:n};
 $('detail').classList.remove('hidden');$('detailKind').textContent=n.isBot?(runningIds.has(n.id)?'BOT · RUNNING':'BOT · '+(liveRunsKnown?'NOT RUNNING':'STATUS UNKNOWN')):'MIND NODE';$('detailTitle').textContent=n.title;$('detailText').textContent='Actual Mind node · symbolic building assignment.'+(n.blocker?' Human approval outstanding.':'');$('detailNodeLink').classList.remove('hidden');$('detailNodeLink').onclick=()=>openMindNode(n);$('detailAction').classList.toggle('hidden',!b);$('buildingList').replaceChildren()
}
function selectRoom(room){
 const n=nodeById.get(room.assignment?.nodeId);
 selected={id:'space:'+room.id,title:n?.title||room.label,point:new THREE.Vector3().fromArray(room.camera.target),node:n,room};
 $('detail').classList.remove('hidden');$('detailKind').textContent='18 EAST 23RD · '+room.label.toUpperCase();
 $('detailTitle').textContent=n?.title||'Unassigned room';
 $('detailText').textContent='Empty modeled room. Symbolic Mind assignment, not actual tenancy or a surveyed interior.';
 $('detailAction').textContent='Visit floor';$('detailAction').classList.toggle('hidden',!room.openable);
 $('detailNodeLink').classList.toggle('hidden',!n);$('detailNodeLink').onclick=n?()=>openMindNode(n):null;
 $('buildingList').replaceChildren();
 const back=document.createElement('button');back.textContent='All floors';back.onclick=()=>selectBuilding(pilotBuilding);$('buildingList').append(back);
}
function selectQuantBuilding(){
 const n=nodeById.get('quant');if(!n||!quantOffice)return;
 selected={id:'quant-office',title:'Quant',point:new THREE.Vector3(QUANT_OFFICE.center[0],QUANT_OFFICE.floorY+1.5,QUANT_OFFICE.center[1]),node:n};
 $('detail').classList.remove('hidden');$('detailKind').textContent='ONE MADISON · QUANT';$('detailTitle').textContent='Quant office';
 $('detailText').textContent='Floor 4 · symbolic workspace. Four connected Mind work areas.';
 $('detailAction').textContent='Enter office';$('detailAction').classList.remove('hidden');$('detailNodeLink').classList.remove('hidden');$('detailNodeLink').onclick=()=>openMindNode(n);$('buildingList').replaceChildren();
 for(const d of QUANT_DESKS){const child=nodeById.get(d.id);if(!child)continue;const b=document.createElement('button');b.textContent=child.title;b.onclick=()=>openMindNode(child);$('buildingList').append(b)}
}
function selectBuilding(b){
 if(b===quantBuilding&&quantOffice&&nodeById.has('quant')){selectQuantBuilding();return}
 const ns=buildingNodes.get(b)||[];
 if(b===pilotBuilding&&pilotRooms.some(r=>r.openable)){
  selected={id:'building:'+PILOT_BIN,title:'18 East 23rd Street',point:new THREE.Vector3(b.x,5,b.z)};
  $('detail').classList.remove('hidden');$('detailKind').textContent='BUILDING · MIND SPACES';
  $('detailTitle').textContent=selected.title;$('detailText').textContent='Choose a floor. Two modeled rooms can be opened; Mind assignments are symbolic.';
  $('detailAction').textContent='Zoom to scene';$('detailAction').classList.remove('hidden');$('detailNodeLink').classList.add('hidden');$('buildingList').replaceChildren();
  for(const room of roomAssignments.length?roomAssignments:pilotRooms.filter(r=>r.openable)){
   const n=nodeById.get(room.assignment?.nodeId),button=document.createElement('button');button.dataset.roomId=room.id;
   button.textContent=room.label+' · '+(n?.title||'Unassigned');button.onclick=()=>selectRoom(room);$('buildingList').append(button);
  }
  for(const n of ns.filter(n=>!roomAssignments.some(r=>r.assignment?.nodeId===n.id))){
   const button=document.createElement('button');button.textContent=n.title;button.onclick=()=>selectNode(n,b);$('buildingList').append(button);
  }
  return;
 }
 if(!ns.length)return;
 const top=ns.find(n=>n.isBot)||ns[0];selectNode(top,b);$('detailKind').textContent='BUILDING · '+ns.length+' MIND NODES';$('detailText').textContent='Choose a node in this building. Locations are a visual metaphor.';
 for(const n of ns){const button=document.createElement('button');button.textContent=n.title+(runningIds.has(n.id)?' · running':'');button.onclick=()=>selectNode(n,b);$('buildingList').append(button)}
}
function searchMind(){
 const q=$('mindSearch').value.trim().toLowerCase(),out=$('mindResults');out.replaceChildren();if(!q)return;
 const all=mindNodes.filter(n=>n.title.toLowerCase().includes(q)).slice(0,30);
 for(const n of all){const b=document.createElement('button');b.textContent=n.title+(n.type==='Person'?' · person':n.isBot?' · bot':' · node');b.onclick=()=>n.type==='Person'?selectPerson(n,allContactSlots().find(p=>p.resident?.id===n.id)):selectNode(n);out.append(b)}
}
$('mindSearch').addEventListener('input',searchMind);
async function refreshMind(){
 if(window.__cityFlight?.flying)return;
 try{
 const r=await fetch('/api/state',{cache:'no-store'});if(!r.ok)throw Error('Mind '+r.status);const state=await r.json();if(!Array.isArray(state.nodes))throw Error('No Mind nodes');
 mindNodes=state.nodes.filter(n=>n.id&&typeof n.title==='string');nodeById=new Map(mindNodes.map(n=>[n.id,n]));personNodes=mindNodes.filter(n=>n.type==='Person');topicNodes=mindNodes.filter(n=>n.type!=='Person');const peopleIds=new Set(personNodes.map(n=>n.id));
 seenResidents=new Set([...seenResidents].filter(id=>peopleIds.has(id)));residentQueue=residentQueue.filter(n=>peopleIds.has(n.id));
 if(!residentSlots.length){residentSlots=[...movers.filter(p=>p.type==='walk'&&!p.park).slice(0,40),...movers.filter(p=>p.park).slice(0,24)];if(residentSlots.length<64)residentSlots.push(...movers.filter(p=>p.type==='walk'&&!residentSlots.includes(p)).slice(0,64-residentSlots.length));for(const p of residentSlots){p.g.visible=false;p.resident=null}}
 for(const p of movers){if(p.parkQueue)continue;if(p.type==='queue'||!residentSlots.includes(p))p.g.visible=false}
 for(const p of residentSlots){if(p.resident&&!peopleIds.has(p.resident.id))setResident(p,null)}
 meetingAdj=contactAdjacency(personNodes,state.edges||[]);
 for(const p of meetingSlots())if(p.resident&&!peopleIds.has(p.resident.id))setResident(p,null);
 for(const group of contactMeetings)assignMeeting(group);
 refillResidents();for(const p of residentSlots)if(!p.resident)setResident(p,nextResident());
 assignBuildings(state.edges||[]);
 const botNodes=mindNodes.filter(n=>n.isBot),grok=botNodes.filter(n=>/grok/i.test(n.title)||/grok/i.test(JSON.stringify(n.agentProfile?.members||[])));
 try{const rr=await fetch('/api/bot/runs',{cache:'no-store'});if(!rr.ok)throw Error('runs');const runs=await rr.json();runningIds=new Set(runs.filter(r=>r.status==='läuft').map(r=>r.nodeId));liveRunsKnown=true}catch{liveRunsKnown=false;runningIds.clear()}
 const active=botNodes.filter(n=>runningIds.has(n.id)),blocked=mindNodes.filter(n=>n.blocker);
 const wnodes=[...active,...botNodes.filter(n=>!runningIds.has(n.id))];
 for(let i=0;i<workers.length;i++){const w=workers[i];w.node=wnodes[i]||null;w.g.visible=!!w.node;w.active=!!w.node&&runningIds.has(w.node.id)}
 // Only actual blockers get emergency equipment. No revenue/customer metrics invented.
 const critical=blocked.filter(n=>n.blocker?.critical===true||['critical','kritisch','urgent','dringend'].includes(String(n.blocker?.severity||n.blocker?.priority||'').toLowerCase()));fire.visible=beacon.visible=critical.length>0;
 setMetric('hq',liveRunsKnown?active.length+' running · '+(botNodes.length-active.length)+' not running':'Run status unavailable',String(botNodes.length));
 setMetric('bots',grok.length?'Configured Grok bots · '+grok.filter(n=>runningIds.has(n.id)).length+' running':'No Grok bots in your Mind',String(grok.length));
 setMetric('customers','Actual non-person Mind nodes',String(topicNodes.length));const mi=$('metrics').children[2].querySelector('span');if(mi.firstChild?.nodeType===3)mi.firstChild.nodeValue='Mind nodes';
 setMetric('revenue','No connected revenue feed','—');
 setMetric('blocker','Nodes awaiting human approval',String(blocked.length));
 updatePeopleMetric();
 const hq=sites.find(s=>s.id==='hq'),bs=sites.find(s=>s.id==='bots'),cs=sites.find(s=>s.id==='customers'),rev=sites.find(s=>s.id==='revenue'),bl=sites.find(s=>s.id==='blocker'),pk=sites.find(s=>s.id==='park');
 hq.title='Mind HQ';hq.text=botNodes.length+' bots · '+(liveRunsKnown?active.length+' running':'run status unknown')+'.';
 bs.title='Grok / Bots';bs.text=grok.length+' actual Grok bots in your Mind. The construction site currently represents all '+botNodes.length+' bots, with '+workers.filter(w=>w.active).length+' working figures visible.';
 cs.title='Mind nodes';cs.text=topicNodes.length+' actual non-person nodes, distributed across the real buildings. Search or click a building.';
 rev.text='Kiosk queue is a demonstration. No revenue feed connected; queue length will represent revenue once linked.';
 bl.title='Human blockers';bl.text=blocked.length+' actual nodes awaiting approval. '+critical.length+' explicitly critical. No fire response without a priority flag.';
 pk.title='People';pk.text=personNodes.length+' network people. '+visibleContacts().length+' represented at once, including '+meetingSlots().filter(p=>p.resident).length+' in symbolic conversation groups. Every person appears in rotation.';
 for(const ss of sites)labels.get(ss.id).textContent=ss.title;
 $('residentStatus').textContent=seenResidents.size+' / '+personNodes.length+' visited this round';
 $('dataStatus').textContent='MIND LIVE · '+mindNodes.length+' NODES';$('dataStatus').style.color='#69e3cb';
 document.querySelector('.tag .muted').textContent=(cityLayout==='real'?'NYC GEOMETRY':'STUDIO')+' · MIND LIVE';
 dataMode='live';quantDecisions=Array.isArray(state.decisions)?state.decisions:[];quantReadState={ok:true,at:new Date().toISOString()};quantWorkbench?.refresh();refreshDistrictLabels();searchMind();
 }catch(e){$('dataStatus').textContent='MIND DATA UNAVAILABLE';$('dataStatus').style.color='#f1c96b';dataMode='offline';quantReadState={...quantReadState,ok:false};quantWorkbench?.refresh()}
}
function personAt(x,y,aim=false){let best=null,dist=aim?110:26;const cam=streetPlayer?.active?streetPlayer.camera:camera;for(const p of allContactSlots()){if(!p?.resident||!p.g.visible||figureCull.get(p.g)===false)continue;if(streetPlayer?.active&&p.g.position.distanceToSquared(cam.position)>35*35)continue;const point=p.g.position.clone().add(new THREE.Vector3(0,.82,0)),v=point.clone().project(cam);if(v.z>1||v.z< -1||Math.abs(v.x)>1||Math.abs(v.y)>1)continue;const d=Math.hypot((v.x*.5+.5)*innerWidth-x,(-v.y*.5+.5)*innerHeight-y);if(d>=dist)continue;nameRay.setFromCamera(nameNdc.set(v.x,v.y),cam);nameRay.far=Math.max(0,point.clone().sub(nameRay.ray.origin).dot(nameRay.ray.direction)-.3);if(nameRay.intersectObjects(cityBuildings.flatMap(b=>b.roof?[b.walls,b.roof]:[b.walls]).filter(o=>visibleInHierarchy(o)&&o.material?.visible!==false),false).length)continue;dist=d;best=p}return best}
function streetInteract(x,y,aim){
 if(!streetPlayer?.active)return false;
 const p=personAt(x,y,aim);if(p){selectPerson(p.resident,p);if(document.pointerLockElement)document.exitPointerLock();return true}
 const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,-y/innerHeight*2+1),streetPlayer.camera);ray.far=aim?25:80;
 const hit=ray.intersectObjects(clickable.filter(o=>visibleInHierarchy(o)&&o.material?.visible!==false),false)[0];if(!hit)return false;
 if(hit.object.userData.memorial){revealMemorial();if(document.pointerLockElement)document.exitPointerLock();return true}
 const b=cityBuildings.find(b=>b.walls===hit.object||String(b.props.BIN)===hit.object.userData.buildingBin);
 if(hit.object.userData.site==='hq'&&quantOffice){selectQuantBuilding()}else if(b&&(buildingNodes.has(b)||b===pilotBuilding))selectBuilding(b);else if(hit.object.userData.site)select(hit.object.userData.site);else return false;
 if(document.pointerLockElement)document.exitPointerLock();return true;
}
const hoverName=$('personHover');renderer.domElement.addEventListener('pointermove',e=>{if(e.buttons||document.pointerLockElement||streetPlayer?.placing||spaceNav?.active||quantOffice?.active||dataMode!=='live'){quantOffice?.clearHover();hoverName.classList.add('hidden');return}
 if(!streetPlayer?.active&&quantOffice?.hover(e.clientX,e.clientY)){hoverName.textContent='Quant · One Madison · Floor 4';hoverName.style.left=e.clientX+'px';hoverName.style.top=(e.clientY-14)+'px';hoverName.classList.remove('hidden');renderer.domElement.style.cursor='pointer';return}
 renderer.domElement.style.cursor='';const p=personAt(e.clientX,e.clientY);if(!p){hoverName.classList.add('hidden');return}hoverName.textContent=p.resident.title;hoverName.style.left=e.clientX+'px';hoverName.style.top=(e.clientY-14)+'px';hoverName.classList.remove('hidden')});renderer.domElement.addEventListener('pointerleave',()=>{quantOffice?.clearHover();hoverName.classList.add('hidden');renderer.domElement.style.cursor=''})

function select(id){$('detailAction').textContent='Zoom to scene';$('detailNodeLink').classList.add('hidden');$('detailAction').classList.remove('hidden');$('buildingList').replaceChildren();selected=sites.find(s=>s.id===id);if(!selected)return;$('detail').classList.remove('hidden');$('detailKind').textContent=selected.kind+(dataMode==='live'?' · MIND':' · SIMULATION');$('detailTitle').textContent=selected.title;$('detailText').textContent=selected.text;if(dataMode==='live'){const ns=id==='blocker'?mindNodes.filter(n=>n.blocker):id==='hq'||id==='bots'?mindNodes.filter(n=>n.isBot):id==='park'?allContactSlots().map(p=>p.resident).filter(Boolean):id==='customers'?topicNodes.slice(0,30):[];for(const n of ns.slice(0,96)){const b=document.createElement('button');b.textContent=n.title+(runningIds.has(n.id)?' · running':'');b.onclick=()=>n.type==='Person'?selectPerson(n,allContactSlots().find(p=>p.resident?.id===n.id)):selectNode(n);$('buildingList').append(b)}}}
$('close').onclick=()=>$('detail').classList.add('hidden');$('detailAction').onclick=()=>{if(streetPlayer?.active)streetPlayer.leave();if(selected?.id==='quant-office'){openQuantOffice();return}if(selected?.room){openRoom(selected.room.id);return}if(selected){const isContact=selected.id.startsWith('person:')||selected.id.startsWith('meeting:');focus=new THREE.Vector3(selected.point.x,isContact?1.2:selected.id==='bots'?selected.point.y-4:5,selected.point.z);focusZoom=isContact?Math.min(12,(camera.top-camera.bottom)/22):selected.id==='park'?1.5:2.1}};
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'Play':'Pause'};for(const b of document.querySelectorAll('[data-speed]'))b.onclick=()=>{speed=+b.dataset.speed;document.querySelectorAll('[data-speed]').forEach(x=>x.classList.toggle('active',x===b))};
$('reset').onclick=()=>{quantOffice?.close(true);spaceNav?.close();streetPlayer?.leave();focus=null;focusZoom=null;if(cityFlight){cityFlight.reset();return}camera.position.set(...(cityLayout==='real'?[-143,235,-250]:[-118,185,-155]));camera.zoom=1;camera.updateProjectionMatrix();controls.target.set(...(cityLayout==='real'?[-8,62,-9]:[7,12,-7]));controls.update()};
$('labelsToggle').onclick=()=>{showLabels=!showLabels;$('labels').style.display=showLabels?'':'none'};
const memorialDialog=$('memorialDialog');
function revealMemorial(){hoverName.classList.add('hidden');$('memorialInscription').textContent='In memory of the night he died and the great game began.';if(!memorialDialog.open)memorialDialog.showModal();}
memorialDialog.addEventListener('cancel',e=>{e.preventDefault();memorialDialog.close();});
memorialDialog.addEventListener('click',e=>{if(e.target===memorialDialog)memorialDialog.close()});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&memorialDialog.open){e.stopImmediatePropagation();e.preventDefault();memorialDialog.close()}},true);
let down;renderer.domElement.addEventListener('pointerdown',e=>{focus=null;focusZoom=null;down=[e.clientX,e.clientY]});renderer.domElement.addEventListener('wheel',()=>{focusZoom=null},{passive:true});renderer.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;
 if(quantOffice?.active){quantOffice.pick(e.clientX,e.clientY);return}
 if(spaceNav?.active||streetPlayer?.active||streetPlayer?.placing||cityFlight?.useOverview())return;
 if(quantOffice?.hover(e.clientX,e.clientY)){openQuantOffice();return}const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1),camera);const hit=ray.intersectObjects(clickable.filter(visibleInHierarchy),false)[0];if(hit?.object.userData.memorial){revealMemorial();return}const pp=personAt(e.clientX,e.clientY);if(pp){selectPerson(pp.resident,pp);return}if(hit){if(quantOffice&&hit.object.userData.site==='hq'){for(let a=hit.object;a;a=a.parent)if(a===heroGroup){selectQuantBuilding();return}}const b=cityBuildings.find(b=>b.walls===hit.object||String(b.props.BIN)===hit.object.userData.buildingBin);if(dataMode==='live'&&b&&(buildingNodes.has(b)||b===pilotBuilding))selectBuilding(b);else if(hit.object.userData.site)select(hit.object.userData.site)}});
function resize(){const stage=$('stage');const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight),a=w/h;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8));const vh=['facades','nails','traffic','ibm','park','retail','flatiron','clocktower','night','kiosk','roofs','people','figures','contacts'].includes(new URLSearchParams(location.search).get('view'))?110:cityLayout==='real'?(innerWidth<750?340:295):(innerWidth<750?180:158);camera.top=vh/2;camera.bottom=-vh/2;camera.left=-vh*a/2;camera.right=vh*a/2;camera.updateProjectionMatrix();renderer.setSize(w,h,true);spaceNav?.resize(w,h);quantOffice?.resize();renderer.setRenderTarget(null);renderer.setViewport(0,0,w,h);renderer.setScissorTest(false)}addEventListener('resize',resize);new ResizeObserver(resize).observe($('stage'));resize();
const viewOffset=new THREE.Vector3(),viewportSize=new THREE.Vector2();
let lensOn=false;const lensEl=$('lens');
function renderCityScreen(){if(window.__cityHold)return;const span=(camera.top-camera.bottom)/camera.zoom,enable=!quantOffice?.active&&!spaceNav?.active&&!streetPlayer?.active&&span<430&&!cityFlight?.flying&&!cityFlight?.useOverview();if(enable!==lensOn){lensOn=enable;lensEl.classList.toggle('active',enable)}renderer.setRenderTarget(null);renderer.getSize(viewportSize);renderer.setViewport(0,0,viewportSize.x,viewportSize.y);renderer.setScissorTest(false);renderer.render(scene,quantOffice?.active?quantOffice.camera:spaceNav?.active?spaceNav.camera:streetPlayer?.active?streetPlayer.camera:camera)}
function keepOrthoClear(){
 viewOffset.subVectors(camera.position,controls.target);
 const span=(camera.top-camera.bottom)/Math.max(.0001,camera.zoom),dir=viewOffset.clone().normalize();
 // Orthographic zoom does not move the camera. Back it away along the unchanged
 // view axis whenever the near plane would intersect the foreground.
 const minimum=cityFlight?cityFlight.safeDistance(span,dir):Math.max(140,span*1.6);
 const distance=viewOffset.length();
 if(distance<minimum||(!cityFlight?.flying&&distance>minimum*1.03)){viewOffset.setLength(minimum);camera.position.copy(controls.target).add(viewOffset);camera.updateMatrixWorld(true)}
 const d=camera.position.distanceTo(controls.target),far=Math.max(6000,d+span*4+3000),near=Math.max(.1,d-Math.max(3000,span*4));
 if(Math.abs(camera.near-near)>.001||Math.abs(camera.far-far)>.001){camera.near=near;camera.far=far;camera.updateProjectionMatrix()}
}
const cityFlight=cityLayout==='real'?createManhattanFlight({scene,camera,controls,renderer,geoPoint,getNight(){return roomLight.value},clearFocus(){quantOffice?.close(true);spaceNav?.close();focus=null;focusZoom=null},getQuality(){return qualityMode},prepare(){nycStreets?.update(0,roomLight.value);lightPools.update(roomLight.value,camera,retailLight.value);syncActors();updateContactShadows()},quality(q){qualityMode=q;updateQuality();if(qualityButton)qualityButton.textContent='Quality: '+qualityMode}}):null;
window.__cityFlight=cityFlight;
function openRoom(id){
 const r=roomAssignments.find(r=>r.id===id)||pilotRooms.find(r=>r.id===id);
 if(!r||!spaceRenderer||quantOffice?.active)return false;
 focus=null;focusZoom=null;
 return spaceNav?.begin(r,spaceRenderer)||false;
}
if(spaceRenderer){
 spaceNav=createSpaceNavigation({ortho:camera,controls,canEnter:()=>!quantOffice?.active&&!!cityFlight&&cityFlight.mode==='street'&&cityFlight.stats.ready&&!cityFlight.flying&&!cityFlight.useOverview()&&!streetPlayer?.active&&!streetPlayer?.placing,onState(state,room){
  const active=state!=='idle';document.body.classList.toggle('space-visit',active);$('spaceHud').hidden=!active;
  if(active){$('personHover').classList.add('hidden');$('spaceTitle').textContent=room.label+' · '+(nodeById.get(room.assignment?.nodeId)?.title||'Unassigned');$('spaceStatus').textContent=state==='approaching'?'Approaching building…':'Empty modeled room · symbolic assignment';$('spaceMind').hidden=!nodeById.has(room.assignment?.nodeId);$('spaceMind').onclick=()=>{const n=nodeById.get(room.assignment?.nodeId);if(n)openMindNode(n)};}
 }});
 const stage=$('stage');spaceNav.resize(stage.clientWidth,stage.clientHeight);
 $('spaceExit').onclick=()=>spaceNav.close();
 $('spacePilot').hidden=false;$('spacePilot').onclick=()=>{if(!cityFlight?.flying&&cityFlight?.mode==='street'&&!spaceNav.active&&!streetPlayer?.active)selectBuilding(pilotBuilding)};
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&spaceNav.active){e.preventDefault();e.stopImmediatePropagation();spaceNav.close()}},true);
 window.__citySpaces={get rooms(){return roomAssignments.map(r=>({...r,title:nodeById.get(r.assignment?.nodeId)?.title||null}))},get state(){return spaceNav.state},get activeId(){return spaceRenderer.activeId},get error(){return spaceNav.error},open:openRoom,close:()=>spaceNav.close(),selectBuilding:()=>selectBuilding(pilotBuilding)};
}

if(nickAvatar&&streetWorld){
 streetPlayer=createStreetPlayer({avatar:nickAvatar,characterRig,world:streetWorld,renderer,ortho:camera,controls,canEnter:()=>!quantOffice?.active&&!spaceNav?.active&&!!cityFlight&&cityFlight.mode==='street'&&!cityFlight.flying&&!cityFlight.useOverview(),onEnter(){focus=null;focusZoom=null;$('detail').classList.add('hidden');$('personHover').classList.add('hidden')},onExit(){controls.update();nextNameUpdate=0},onInteract:streetInteract,walkers:movers.filter(p=>p.type==='walk')});
 window.__cityNick=streetPlayer;
}else $('nickPeg').hidden=true;

function openQuantOffice(){if(!quantOffice||!nodeById.has('quant'))return false;focus=null;focusZoom=null;return quantOffice.begin()}
if(heroGroup){
 const officeNode=id=>{const n=nodeById.get(id);if(n)openMindNode(n)};
 quantOffice=createQuantOffice({scene,tower:heroGroup,renderer,camera,controls,canEnter:()=>!!cityFlight&&cityFlight.mode==='street'&&cityFlight.stats.ready&&!cityFlight.flying&&!cityFlight.useOverview()&&!streetPlayer?.active&&!streetPlayer?.placing&&!spaceNav?.active&&nodeById.has('quant'),onNode:id=>showOfficeNode(id),onState(state,oldCamera){
  if(state==='inside'||state==='returning'){const canvas=$('quantTransition');if(state==='inside')renderer.render(scene,camera);else if(oldCamera)renderer.render(scene,oldCamera);canvas.width=renderer.domElement.width;canvas.height=renderer.domElement.height;canvas.getContext('2d').drawImage(renderer.domElement,0,0);canvas.classList.remove('fade');canvas.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>canvas.classList.add('fade')))}
  const active=state!=='idle';document.body.classList.toggle('quant-visit',active);$('quantHud').hidden=!active;$('quantStatus').textContent=state==='approaching'?'Flying into One Madison…':state==='returning'?'Returning to city…':'Floor 4 · isometric workspace · drag to orbit · scroll to zoom';
  $('quantExit').disabled=state==='returning';$('quantNode').hidden=true;$('personHover').classList.add('hidden');$('quantLabels').hidden=state!=='inside';
  if(!active){renderer.domElement.style.cursor='';$('quantTransition').hidden=true}
 }});
 quantWorkbench=createQuantWorkbench({panel:$('quantNode'),getNode:id=>quantNodeIds.has(id)?nodeById.get(id):null,getChildren:id=>[...quantNodeIds].filter(x=>quantParents.get(x)===id).map(x=>nodeById.get(x)).filter(Boolean),getParent:id=>quantNodeIds.has(quantParents.get(id))?nodeById.get(quantParents.get(id)):null,getDecisions:id=>quantDecisions.filter(d=>d.nodeId===id).sort((a,b)=>String(b.date||b.at||'').localeCompare(String(a.date||a.at||''))),getReadState:()=>quantReadState,onOpen:officeNode});
 function showOfficeNode(id){if(quantOffice?.state==='inside')quantWorkbench.open(id)}
 $('quantExit').onclick=()=>quantOffice.close();$('quantMind').textContent='Quant-Arbeitsbereich';$('quantMind').onclick=()=>showOfficeNode('quant');$('quantTransition').addEventListener('transitionend',()=>{$('quantTransition').hidden=true});
 $('quantPilot').hidden=false;$('quantPilot').onclick=openQuantOffice;
 for(const d of quantOffice.labels){const el=document.createElement('button');el.className='quantDeskLabel';el.onclick=()=>showOfficeNode(d.id);$('quantLabels').append(el);officeLabels.push({...d,el})}
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&quantOffice.active){e.preventDefault();e.stopImmediatePropagation();quantOffice.close()}},true);
 window.__quantOffice={open:openQuantOffice,close:()=>quantOffice.close(),get stats(){return {...quantOffice.stats,assigned:quantNodeIds.size,nodeIds:QUANT_DESKS.filter(d=>nodeById.has(d.id)).map(d=>d.id)}},get state(){return quantOffice.state},get camera(){return quantOffice.camera},get floor(){return QUANT_OFFICE},get band(){return quantOffice.band},select:showOfficeNode};
}
let last=performance.now(),t=0;const v=new THREE.Vector3(),walkers=movers.filter(p=>p.type==='walk');
function frame(now){requestAnimationFrame(frame);const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
 if(quantOffice?.active){
  quantOffice.update(dt);
  if(quantOffice.active){
   if(quantOffice.state==='inside'){
    for(const d of officeLabels){const pt=d.position.clone().add(quantOffice.root.position).project(quantOffice.camera);d.el.textContent=nodeById.get(d.id)?.title||d.id;d.el.style.left=((pt.x*.5+.5)*innerWidth)+'px';d.el.style.top=((-pt.y*.5+.5)*innerHeight)+'px';d.el.style.visibility=pt.z>1||Math.abs(pt.x)>1||Math.abs(pt.y)>1?'hidden':'visible'}
   }else{syncActors();updateContactShadows()}
   renderCityScreen();return
  }
 }
 if(spaceNav?.active){
  spaceNav.update(dt);if(spaceNav.active){syncActors();updateContactShadows();lightPools.update(roomLight.value,spaceNav.camera,retailLight.value);renderCityScreen();return}
 }
 if(!cityFlight?.flying&&!streetPlayer?.active)controls.update();cityFlight?.update(now);if(quantOffice)$('quantPilot').hidden=cityFlight?.mode!=='street'||cityFlight?.flying||cityFlight?.useOverview()||!nodeById.has('quant');if(spaceRenderer)$('spacePilot').hidden=cityFlight?.mode!=='street'||cityFlight?.flying||cityFlight?.useOverview();streetPlayer?.update(dt);if(!streetPlayer?.active)keepOrthoClear();if(cityFlight?.flying)renderer.shadowMap.needsUpdate=false;if(cityFlight?.useOverview()){for(const g of contactMeetings)for(const p of g.slots)p.nameLabel.style.visibility='hidden';renderCityScreen();return}if(cityFlight?.flying){updateQuality();renderCityScreen();return}if(!paused){t+=dt*speed;if(dataMode==='live'&&t>=rotationAt){rotateResident();rotationAt=t+1.6}if(dataMode==='live'&&t>=nextMeetingRotation){rotateMeeting();nextMeetingRotation=t+12}for(const c of cars){const direction=Math.sign(c.speed);let advance=Math.abs(c.speed)*dt*speed;
 for(const other of cars){if(other===c||other.axis!==c.axis||Math.abs(other.lane-c.lane)>.3||Math.sign(other.speed)!==direction)continue;const ahead=(other.pos-c.pos)*direction;if(ahead<=0)continue;const gap=((c.g.userData.dimensions?.[2]||4.8)+(other.g.userData.dimensions?.[2]||4.8))*.425+1.4;advance=Math.min(advance,Math.max(0,ahead-gap))}
 if(nycStreets){const phase=nycStreets.phase(t),stop=phase!==c.axis+'Green';const cross=c.axis==='x'?-5.69:3.99;const limit=cross-direction*(c.axis==='x'?9.5:11.0)-direction*(c.g.userData.dimensions?.[2]||4.8)*.425;const dist=(limit-c.pos)*direction;if(stop&&dist>=0)advance=Math.min(advance,dist)}
 c.pos+=advance*direction;if(c.pos>(c.max??140))c.pos=c.min??-140;if(c.pos<(c.min??-140))c.pos=c.max??140;c.g.position.set(c.axis==='x'?c.pos:c.lane,.31,c.axis==='z'?c.pos:c.lane);c.g.rotation.y=c.axis==='x'?Math.PI/2:0;if(c.speed<0)c.g.rotation.y+=Math.PI}advancePedestrians(walkers,t,dt*speed,pedestrianStats,window.__cityPaving?.heightAt);for(const p of movers){if(p.type==='walk'&&p.route)continue;if(p.type==='walk'){let span=p.span??18,q=((((p.enterAt===undefined?t:t-p.enterAt)*p.s)+p.phase)%(span*4));const forward=q<span*2;q=forward?q-span:span*3-q;p.g.position.x=p.x+p.dx*q;p.g.position.z=p.z+p.dz*q;p.g.rotation.y=Math.atan2(p.dx,p.dz)+(forward?0:Math.PI);const gait=t*6.2+p.phase,stride=Math.sin(gait);p.g.position.y=.35+Math.abs(stride)*.021;if(p.headPivot){p.headPivot.rotation.y=Math.sin(t*.47+p.phase)*.08;p.headPivot.rotation.z=Math.sin(gait)*.018}p.legs[0].rotation.x=stride*.32;p.legs[1].rotation.x=-stride*.32;for(let j=0;j<2;j++){const swing=Math.sin(gait+j*Math.PI);if(p.knees)p.knees[j].rotation.x=Math.max(0,-swing)*.44;if(p.elbows)p.elbows[j].rotation.x=-.16-Math.max(0,swing)*.19;p.arms[j].rotation.x=-p.legs[j].rotation.x*.68}}else p.g.rotation.y=(p.queueAngle??-Math.PI/2)+Math.sin(t*.8+p.phase)*.065}animateSocialFigures(socialFigures,t);for(const p of socialFigures)if(p.pose==='talk')applyConversationPose(p,t);for(const w of workers)if(w.active){w.g.position.x=w.x+Math.sin(t*.8+w.phase)*.5;w.g.position.z=w.z+Math.cos(t*.8+w.phase)*.5;w.g.rotation.y=Math.sin(t+w.phase)*.65;w.arms[0].rotation.x=-.8+Math.sin(t*3+w.phase)*.5;w.arms[1].rotation.x=-.6+Math.cos(t*3+w.phase)*.4}beacon.visible=fire.visible&&Math.sin(t*7)>0;light.intensity=beacon.visible?15:0}
if(focus){const delta=focus.clone().sub(controls.target).multiplyScalar(Math.min(1,dt*4));camera.position.add(delta);controls.target.add(delta);if(delta.length()<.015)focus=null}if(focusZoom!==null){camera.zoom+=(focusZoom-camera.zoom)*Math.min(1,dt*4);camera.updateProjectionMatrix();if(Math.abs(focusZoom-camera.zoom)<.01)focusZoom=null}updateQuality();nycStreets?.update(t,roomLight.value);lightPools.update(roomLight.value,streetPlayer?.active?streetPlayer.camera:camera,retailLight.value);syncActors();updateContactShadows();renderCityScreen();const labelCamera=streetPlayer?.active?streetPlayer.camera:camera;for(const s of sites){v.copy(s.point).project(labelCamera);const e=labels.get(s.id);e.style.left=((v.x*.5+.5)*innerWidth)+'px';e.style.top=Math.max(68,(-v.y*.5+.5)*innerHeight)+'px';e.style.visibility=v.z>1||v.z< -1||Math.abs(v.x)>1||Math.abs(v.y)>1||(streetPlayer?.active&&s.point.distanceToSquared(labelCamera.position)>85*85)?'hidden':'visible'}if(!cityFlight?.flying&&(streetPlayer?.active||!cityFlight||cityFlight.stats.span<220))updateNetworkLabels()}
if(new URLSearchParams(location.search).get('view')==='contacts'&&contactMeetings.length){const g=contactMeetings.find(g=>g.park)||contactMeetings[0];controls.target.set(g.x,1.3,g.z);camera.position.copy(controls.target).add(new THREE.Vector3(-15,13,-16));controls.maxZoom=12;camera.zoom=5.1;camera.updateProjectionMatrix();controls.update();
}else if(new URLSearchParams(location.search).get('view')==='figures'&&revenueQueue.length){
 const p=revenueQueue[Math.min(3,revenueQueue.length-1)].g.position;controls.target.set(p.x,1.0,p.z);camera.position.copy(controls.target).add(new THREE.Vector3(-15,10,-16));controls.maxZoom=12;camera.zoom=11.5;camera.updateProjectionMatrix();controls.update();
}else if(new URLSearchParams(location.search).get('view')==='people'){controls.target.set(-48,1.9,-40);camera.position.set(-85,38,-80);camera.zoom=3.1;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='roofs'){controls.target.set(-10,30,27);camera.position.set(-48,145,-45);camera.zoom=1.18;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='skyline'){controls.minZoom=.42;controls.target.set(-65,70,-120);camera.position.set(-360,400,-650);camera.zoom=.51;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='night'){controls.target.set(-16,14,9);camera.position.set(-75,54,-87);camera.zoom=1.55;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='flatiron'){controls.target.set(-116,36,43);camera.position.set(-180,97,-53);camera.zoom=1.1;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='clocktower'){controls.target.set(15,86,-50);camera.position.set(-135,158,-155);camera.zoom=.65;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='retail'){controls.target.set(-10,6,17.4);camera.position.set(-11,46,-82);camera.zoom=2.0;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='kiosk'){controls.target.set(-48,3,-40);camera.position.set(-92,47,-92);camera.zoom=3.1;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='park'){controls.target.set(-62,4,-42);camera.position.set(-102,62,-4);camera.zoom=1.85;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='ibm'){controls.target.set(12,9,-14);camera.position.set(-49,31,37);camera.zoom=2.2;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='traffic'){controls.target.set(-27,2,5);camera.position.set(-49,31,-43);camera.zoom=3.4;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='balconies'){controls.target.set(-61,35,20);camera.position.set(-49,69,-85);camera.zoom=2.2;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='nails'){controls.target.set(-34.5,10,17.4);camera.position.set(-31,12,2);camera.zoom=3.4;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='facades'){controls.target.set(-19,10.8,17.4);camera.position.set(-20,11.8,2);camera.zoom=3.4;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='blue'){controls.target.set(-12,8.5,17.4);camera.position.set(-22,12,-30);camera.zoom=3.1;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}else if(new URLSearchParams(location.search).get('view')==='tower'){controls.target.set(1,80,30.4);camera.position.set(-112,150,-150);camera.zoom=1.15;camera.updateProjectionMatrix();controls.update();$('labels').style.display='none'}if(cityFlight){const view=new URLSearchParams(location.search).get('view');if(view==='manhattan'||location.hash==='#manhattan')cityFlight.startIsland();else if(!view||view==='madison'){cityFlight.startDefault()}else cityFlight.startStreet()}
// Start in drei Schritten: Stadt bauen, Look-Pakete anwenden, Shader einmal fuer den Endzustand parallel uebersetzen, dann erst zeichnen.
// Vorher wurde waehrend des Umbaus gezeichnet; jedes Material wurde dadurch vier- bis sechsmal uebersetzt und blockierte den Hauptfaden.
window.__cityReveal=async()=>{
 if(!window.__cityHold)return;
 const t0=performance.now(),rt=new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType});
 try{
  $('loading').textContent='Preparing light and materials…';scene.updateMatrixWorld(true);
  // Ein leerer Durchlauf setzt Himmel, Umgebungslicht und Schatten auf den Endzustand
  const kids=scene.children.filter(o=>o.visible&&!o.isLight);for(const o of kids)o.visible=false;window.__cityHold=false;try{renderCityScreen()}finally{window.__cityHold=true;for(const o of kids)o.visible=true}
  scene.traverse=scene.traverseVisible;renderer.setRenderTarget(rt);let ready;try{ready=renderer.compileAsync(scene,camera)}finally{delete scene.traverse;renderer.setRenderTarget(null)}
  await Promise.race([ready,new Promise(r=>setTimeout(r,60000))]);
 }catch(e){console.warn('Shader-Vorbereitung',e)}
 rt.dispose();renderer.shadowMap.needsUpdate=true;window.__cityHold=false;window.__cityRevealMs=Math.round(performance.now()-t0);$('loading').classList.add('hidden');
};
if(window.__cityHold)setTimeout(()=>window.__cityReveal(),45000);else $('loading').classList.add('hidden');
keepOrthoClear();requestAnimationFrame(frame);window.__mindCity={scene,renderer,camera,sites,cars,workers,layout:cityLayout,version:'0.52-context-facades',get live(){return {mode:dataMode,nodes:mindNodes.length,people:personNodes.length,visible:visibleContacts().length,seen:seenResidents.size,buildings:buildingNodes.size,running:runningIds.size,actorBatches:liveInstances.length,textures:photoImages.size,districts:districtLabels.length}},rotate:rotateResident,perf:{get quality(){return qualityMode},get lod(){return activeLOD},setQuality(q){qualityMode=q;updateQuality()},invalidateShadows(){renderer.shadowMap.needsUpdate=true},get stats(){return {...renderer.info.render,heroHighTriangles,heroLowTriangles,foliageBatches:foliageBatches.length,activeLOD,qualityMode}}}};refreshMind();setInterval(refreshMind,30000);

