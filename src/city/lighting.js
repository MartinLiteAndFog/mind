import * as THREE from 'three';
// Lighting is emissive + cheap batched additive ground illumination, not one shadow light per fixture.
const hash=(x,y,z)=>{const a=Math.sin(x*12.9898+y*78.233+z*37.719)*43758.5453;return a-Math.floor(a)};
// Interior profiles are artistic interpretations of the existing storefront models,
 // not surveyed interiors or actual opening hours.
 const profileNames=['office','retail','bakery','pizza','taco','DIG','Popeyes','McDonalds','nail salon','barbershop','Salt & Pepper','IBM lobby'];
 function shopProfile(bin,x,y,z,name,shop,height){
  if(/IBM lobby glass/i.test(name)&&y<7)return 11;
  if(y>3.15||y<.45)return 0;
  if(bin==='1087769'&&Math.abs(z-17.42)<.8&&x>=-8.9&&x<=10.95)return x<-2.24?4:x<4.33?3:2;
  if(bin==='1016301')return 5;
  if(bin==='1016302')return 6;
  if(bin==='1016296')return 7;
  if(bin==='1016303')return x>-34.0?8:x>-39.0?9:10;
  return shop||height>.95?1:0;
 }
 export function setupCityLighting(scene,night,office,retail,hour={value:19}){
 scene.updateMatrixWorld(true);
 const roomMats=new Map(),glassMats=new Set(),fixtures=new Set(),atlas=new Set(),stoneWash=new Set();let panes=0,meshes=0,shopPanes=0;const entrances=new Map(),profiles={};
 const pts=Array.from({length:6},()=>new THREE.Vector3());
 function prepare(o,shop){
  const original=o.geometry;let geo=original.index?original.toNonIndexed():original.clone();
  const p=geo.attributes.position;if(!p||p.count%3)return false;
  const arr=new Float32Array(p.count*4);
  function point(i,j){return pts[j].fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld)}
  function same(a,b){return a.distanceToSquared(b)<1e-8}
  for(let i=0;i<p.count;){
   for(let j=0;j<3;j++)point(i+j,j);
   const n=new THREE.Vector3().subVectors(pts[1],pts[0]).cross(new THREE.Vector3().subVectors(pts[2],pts[0])).normalize();
   let count=3;
   if(i+5<p.count){
    for(let j=3;j<6;j++)point(i+j,j);
    let common=0;for(let a=0;a<3;a++)if(pts.slice(3).some(b=>same(pts[a],b)))common++;
    const n2=new THREE.Vector3().subVectors(pts[4],pts[3]).cross(new THREE.Vector3().subVectors(pts[5],pts[3])).normalize();
    if(common>=2&&n.dot(n2)>.98)count=6;
   }
   const axis=Math.abs(n.x)>Math.abs(n.z)?'z':'x';let lo=Infinity,hi=-Infinity,bot=Infinity,top=-Infinity;
   const c=new THREE.Vector3();
   for(let j=0;j<count;j++){const v=pts[j];lo=Math.min(lo,v[axis]);hi=Math.max(hi,v[axis]);bot=Math.min(bot,v.y);top=Math.max(top,v.y);c.add(v)}
   c.multiplyScalar(1/count);
   const valid=Math.abs(n.y)<.38&&hi-lo>.12&&top-bot>.16;
   // Stable occupancy across panes and opposite faces of a glazing slab.
   const profile=shopProfile(String(o.userData.buildingBin||''),c.x,c.y,c.z,o.material.name,shop,top-bot);
   const isShop=profile>0,rand=hash(Math.round(c.x*2),Math.round(c.y*2),Math.round(c.z*2));
   for(let j=0;j<count;j++){const k=(i+j)*4;arr[k]=(pts[j][axis]-lo)/Math.max(.001,hi-lo);arr[k+1]=(pts[j].y-bot)/Math.max(.001,top-bot);arr[k+2]=valid?rand:-1;arr[k+3]=profile}
   if(valid){panes++;if(isShop){shopPanes++;profiles[profileNames[profile]]=(profiles[profileNames[profile]]||0)+1;
    // Only the ground floor generates street spill. Merge opposite slab faces
    // and neighboring panes to avoid multiple lights per shop.
    if(c.y<3.9&&top-bot>1.0&&hi-lo>.45){
     const key=Math.round(c.x/2.5)+':'+Math.round(c.z/2.5)+':'+axis;
     if(!entrances.has(key)&&entrances.size<160)entrances.set(key,{x:c.x,z:c.z,y:c.y,nx:n.x,nz:n.z,width:hi-lo,height:top-bot});
    }
   }}i+=count;
  }
  geo.setAttribute('cityRoom',new THREE.BufferAttribute(arr,4));o.geometry=geo;return true;
 }
 function roomMaterial(m){
  if(roomMats.has(m))return roomMats.get(m);
  const a=m.clone();a.name=m.name+' · room lighting';a.emissive.set(0);a.emissiveIntensity=0;
  a.onBeforeCompile=shader=>{
   shader.uniforms.uRoomNight=night;shader.uniforms.uOffice=office;shader.uniforms.uRetail=retail;shader.uniforms.uShopHour=hour;
   shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 cityRoom; varying vec4 vCityRoom;').replace('#include <begin_vertex>','#include <begin_vertex>\nvCityRoom=cityRoom;');
   shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vCityRoom; uniform float uRoomNight,uOffice,uRetail,uShopHour;');
   shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    float profile=floor(vCityRoom.w+.5),isShop=step(.5,profile),seed=vCityRoom.z;
    // Simulated schedules vary by storefront type, rather than actual business hours.
    float shopsOpen=uRetail;
    if(profile==2.||profile==8.||profile==9.)shopsOpen=.12+.84*smoothstep(6.,9.,uShopHour)-.76*smoothstep(19.,22.,uShopHour);
    if(profile==3.||profile==4.||profile==6.||profile==7.)shopsOpen=.26+.70*smoothstep(8.,11.,uShopHour)-.59*smoothstep(22.,24.,uShopHour);
    if(profile==11.)shopsOpen=.68;
    float occupied=step(1.-mix(uOffice,shopsOpen,isShop),seed)*step(0.,seed);
    vec2 uv=clamp(vCityRoom.xy,0.,1.);
    float pane=smoothstep(.025,.065,uv.x)*smoothstep(.025,.065,1.-uv.x)*smoothstep(.02,.055,uv.y)*smoothstep(.02,.055,1.-uv.y);
    // Analytic ray-box interiors: real perspective change without extra geometry.
    // Reconstruct tangent axes using screen derivatives, with an orthographic view vector.
    vec3 V=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
    float facing=clamp(abs(dot(V,normal)),.08,1.);
    vec2 ux=dFdx(uv),uy=dFdy(uv);
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    float det=ux.x*uy.y-ux.y*uy.x;
    float validUV=step(1e-10,abs(det));
    float invDet=(det<0.?-1.:1.)/max(abs(det),1e-10);
    vec3 dU=(dx*uy.y-dy*ux.y)*invDet;
    vec3 dV=(dy*ux.x-dx*uy.x)*invDet;
    vec3 T=normalize(dU+vec3(1e-7,0.,0.)),B=normalize(dV+vec3(0.,1e-7,0.));
    float roomDepth=mix(1.35,2.7,isShop);
    vec3 ray=vec3(-dot(V,T)*roomDepth/max(.25,length(dU)),-dot(V,B)*roomDepth/max(.25,length(dV)),facing);
    vec3 start=vec3(clamp(uv,.001,.999),0.);
    vec3 target=vec3(step(0.,ray.xy),1.);
    vec3 safeRay=sign(ray+vec3(1e-7))*max(abs(ray),vec3(.0001));
    vec3 distances=(target-start)/safeRay;
    float hit=min(distances.x,min(distances.y,distances.z));
    vec3 rp=clamp(start+ray*hit,0.,1.);
    float ceiling=step(distances.y,min(distances.x,distances.z))*step(0.,ray.y);
    float floorMask=step(distances.y,min(distances.x,distances.z))*(1.-step(0.,ray.y));
    float rear=step(distances.z,min(distances.x,distances.y));
    float sideWall=1.-ceiling-floorMask-rear;
    float style=fract(seed*17.731);
    vec3 tint=mix(mix(vec3(1.,.55,.27),vec3(1.,.85,.64),style),vec3(.78,.89,1.),step(.78,style)*(1.-isShop)*.85);
    vec3 wallColor=mix(vec3(.35,.29,.22),vec3(.65,.58,.47),style);
    vec3 room=wallColor*(.70+.30*rear)+ceiling*vec3(.21)+floorMask*vec3(-.14)+sideWall*vec3(-.08);
    // Different rooms share the same ray-box geometry. All extra furniture is
    // drawn as depth layers and occluded against the wall intersection.
    float pixelWidth=max(length(ux),length(uy));
    float detail=1.-smoothstep(.035,.12,pixelWidth);
    float shelfMask=step(.16,rp.x)*step(rp.x,.88)*rear*isShop;
    float shelfLine=1.-smoothstep(.032,.07,abs(fract(rp.y*4.3)-.12));
    float merch=step(.20,fract(rp.x*8.+seed))*step(.30,fract(rp.y*4.3))*step(fract(rp.y*4.3),.82);
    float counterT=.36/max(ray.z,.01);
    vec2 counter=start.xy+ray.xy*counterT;
    float counterHit=step(counterT,hit)*step(.08,counter.x)*step(counter.x,.92)*step(.12,counter.y)*step(counter.y,.36)*isShop;
    if(isShop>.5){
     // Front panes are not identical displays: alternate entrances, seating and counters.
     float bay=fract(seed*7.31),display=step(.22,bay);
     if(profile==1.){
      room=mix(room,vec3(.11,.085,.057),shelfMask*shelfLine*.8*detail*display);
      room=mix(room,vec3(.36,.26,.15),shelfMask*merch*.62*detail*display);
     }else if(profile==2.){
      // Bakery: pale timber shelves, individual bread loaves, glass display.
      room=mix(room,vec3(.64,.57,.40),rear*.65);
      float bread=step(length(vec2((fract(rp.x*7.)-.5)*1.8,(fract(rp.y*3.4)-.40)*2.5)),.44);
      room=mix(room,vec3(.25,.13,.055),shelfMask*shelfLine*.85*detail*display);
      room=mix(room,vec3(.72,.37,.11),shelfMask*bread*.95*detail*display);
      tint=vec3(1.,.79,.49);counterHit*=display;
      room=mix(room,vec3(.45,.30,.15),counterHit*.85);
     }else if(profile==3.){
      // Pizzeria: brick wall, oven mouths, stone counter, slices on trays.
      room=mix(room,vec3(.48,.23,.13),rear*.75);
      vec2 brick=fract(vec2(rp.x*7.+floor(rp.y*6.)*.5,rp.y*6.));
      float grout=1.-step(.07,brick.x)*step(.09,brick.y);
      room=mix(room,vec3(.61,.49,.38),rear*grout*.45*detail);
      vec2 oven=vec2((rp.x-.52)*2.8,(rp.y-.43)*3.3);
      float ovenMask=rear*step(length(oven),.57)*display;
      room=mix(room,vec3(.07,.05,.035),ovenMask*.95*detail);
      room=mix(room,vec3(.74,.27,.055),ovenMask*step(rp.y,.34)*.65*detail);
      tint=vec3(1.,.68,.37);
      room=mix(room,vec3(.51,.43,.33),counterHit*.9*display);
     }else if(profile==4.||profile==6.||profile==7.||profile==5.||profile==10.){
      // Restaurants: differentiated finishes, menu boards, serving lines and table silhouettes.
      vec3 accent=profile==4.?vec3(.36,.19,.53):profile==6.?vec3(.75,.27,.05):profile==7.?vec3(.58,.14,.08):profile==5.?vec3(.20,.36,.19):vec3(.31,.26,.18);
      vec3 base=profile==5.?vec3(.53,.61,.46):profile==4.?vec3(.48,.43,.52):vec3(.67,.58,.46);
      room=mix(room,base,rear*.7);
      float board=rear*step(.12,rp.x)*step(rp.x,.88)*step(.65,rp.y)*step(rp.y,.91);
      float divider=step(.06,fract(rp.x*3.7));
      float menu=board*divider*detail;
      room=mix(room,accent,menu*.95*display);
      float rows=step(.24,fract(rp.y*22.))*step(.28,fract(rp.x*11.+seed))*step(fract(rp.x*11.+seed),.82);
      room=mix(room,vec3(.85,.76,.62),menu*rows*.8*display);
      room=mix(room,accent,counterHit*.86*display);
      // A closer seating layer on alternate bays rather than a second counter.
      float chairT=.22/max(ray.z,.01);vec2 chair=start.xy+ray.xy*chairT;
      float chairMask=step(chairT,hit)*step(.08,chair.x)*step(chair.x,.92)*step(.10,chair.y)*step(chair.y,.30)*step(.35,fract(chair.x*2.7));
      room=mix(room,vec3(.11,.12,.10),chairMask*(1.-display)*detail*.86);
      tint=profile==4.?vec3(.89,.84,1.):profile==5.?vec3(1.,.90,.72):vec3(1.,.77,.49);
     }else if(profile==8.||profile==9.){
      // Nail salon and barber: lit mirrors, seating and cooler practicals.
      room=mix(room,profile==8.?vec3(.66,.65,.56):vec3(.39,.30,.23),rear*.82);
      vec2 mirror=vec2((fract(rp.x*2.)-.5)*2.,(rp.y-.62)*2.8);
      float mirrored=rear*step(abs(mirror.x),.69)*step(abs(mirror.y),.82);
      room=mix(room,vec3(.24,.33,.40),mirrored*detail*.82);
      float outline=mirrored*(1.-step(abs(mirror.x),.61)*step(abs(mirror.y),.74));
      room=mix(room,vec3(.84,.80,.69),outline*detail);
      float seatT=.28/max(ray.z,.01);vec2 seat=start.xy+ray.xy*seatT;
      float seatMask=step(seatT,hit)*step(.08,seat.x)*step(seat.x,.92)*step(.10,seat.y)*step(seat.y,.36)*step(.4,fract(seat.x*2.));
      room=mix(room,vec3(.17,.14,.13),seatMask*detail);
      tint=profile==8.?vec3(.88,.96,1.):vec3(1.,.83,.58);
     }else if(profile==11.){
      // Corporate lobby, not a grocery display: limestone, timber desk and tall walls.
      room=mix(room,vec3(.58,.55,.49),rear*.8);
      float joint=1.-step(.035,fract(rp.x*3.))*step(.035,fract(rp.y*4.));
      room=mix(room,vec3(.29,.27,.24),rear*joint*.5*detail);
      room=mix(room,vec3(.23,.16,.10),counterHit*.75*display*detail);
      tint=vec3(1.,.88,.70);
     }
    }
    float fixture=ceiling*step(.18,rp.x)*step(rp.x,.82)*step(.38,rp.z)*step(rp.z,.57);
    float blind=rear*(1.-isShop)*step(.70,style)*step(.55,rp.y)*step(.45,fract(rp.y*16.));
    room=mix(room,vec3(.27,.26,.23),blind*.65);
    float mullion=pane*validUV;
    float fresnel=pow(1.-facing,3.);
    float brightness=mix(.63,1.05,isShop)*(.72+.28*fract(seed*31.7));if(profile==8.||profile==11.)brightness*=1.12;
    float lit=occupied*(.08+.92*uRoomNight)*brightness;
    // In daytime shops still show dark interior detail through the reflected sky.
    float ambient=isShop*(1.-uRoomNight)*.22;
    totalEmissiveRadiance+=(room*tint*(lit+ambient)+tint*fixture*lit*1.35)*mullion*(1.-.78*fresnel);
   `);
  };
  a.customProgramCacheKey=()=> 'nyc-room-light-v4';roomMats.set(m,a);return a;
 }
 scene.traverse(o=>{
  if(!o.isMesh||Array.isArray(o.material)||!o.material.isMeshStandardMaterial)return;
  const m=o.material,name=m.name||'';
  if(m.emissiveMap&&m.userData.cityFacade){atlas.add(m);return}
  if(/zone \d|zone_\d/.test(name)||/Interior lamp warm|Interior warm ceiling/.test(name))return;
  if(/IBM limestone|IBM granite|Grey stone|Buff stone|Cream plaster|Terra cotta|Pale limestone|Loft stone|Loft brick|30 brick|30 sandstone/i.test(name)){stoneWash.add(m);return}if(/IBM lamp|Shop warm fixture|Kiosk warm fixture|Park lamp|IBM Quantum Wave/i.test(name)){fixtures.add(m);return}
  if(!/(?:window glass|shop glass|retail glass|warm shop glass|tower glass|tower lobby glass|ibm.*glass|45 glass|^glass[0-3]$|^warm interior$|^window cool$|^window dark$|^city shop glow$)/i.test(name))return;
  if(!prepare(o,/shop glass|lobby glass|warm interior|city shop glow/i.test(name)))return;
  const a=roomMaterial(m);o.material=a;glassMats.add(a);meshes++;
 });
 // Eight architecturally placed light sources on facade bases; shader-only
 // diffuse bounce falls off vertically and sideways, no additional shadow pass.
 const washPositions=Array.from(entrances.values()).filter(q=>q.x>-55&&q.x<42&&q.z>10&&q.z<22).filter((_,i)=>i%3===0).slice(0,6);
 washPositions.push({x:4.7,z:-9.0},{x:12.0,z:-9.0});
 const washUniform={value:washPositions.map(q=>new THREE.Vector3(q.x,1.7,q.z))};
 for(const m of stoneWash){
  const before=m.onBeforeCompile,key=m.customProgramCacheKey();m.onBeforeCompile=function(shader,renderer){
   before.call(this,shader,renderer);shader.uniforms.uWashNight=night;shader.uniforms.uWashPoints=washUniform;
   shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWashWorld;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvWashWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
   shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWashWorld;uniform float uWashNight;uniform vec3 uWashPoints['+washPositions.length+'];');
   shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    float wash=0.;for(int i=0;i<${washPositions.length};i++){
     vec3 d=vWashWorld-uWashPoints[i];float h=abs(d.y)*.65;wash+=exp(-dot(d.xz,d.xz)*.12-h*h*.12);
    }totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.76,.49)*min(wash,.85)*uWashNight*.46;`);
  };m.customProgramCacheKey=()=>key+'|local-facade-wash-v1';m.needsUpdate=true;
 }
 function update(day){
  for(const m of glassMats)m.envMapIntensity=.22+.68*day;
  for(const m of fixtures){const quantum=m.name.includes('Quantum');m.emissive.set(quantum?0x5276ff:0xffd5a2);m.emissiveIntensity=quantum?.9+night.value*1.8:m.name.includes("Kiosk")?.18+night.value*.55:.2+night.value*1.5}
  for(const m of atlas)m.emissiveIntensity=night.value*.85;for(const m of stoneWash){m.emissive.set(0x000000);m.emissiveIntensity=0;}
 }
 return {update,stats:{panes,shopPanes,profiles,facadeWashSources:washPositions.length,facadeWashMaterials:stoneWash.size,meshes,materials:roomMats.size,fixtureMaterials:fixtures.size,atlasMaterials:atlas.size}};
}
// Additive, depth-tested light footprints. One instanced draw per light colour.
function glowTexture(beam=false){
 const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d'),im=ctx.createImageData(128,128);
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){let u=(x+.5)/64-1,v=(y+.5)/64-1;let a;
  if(beam){let t=(v+1)*.5,w=.10+.72*t;a=Math.exp(-Math.pow(u/w,2)*2.5)*Math.pow(Math.max(0,1-t),.9)*Math.min(1,t*18);}
  else{let d=Math.hypot(u,v);a=Math.pow(Math.max(0,1-d),2.1)}
  const i=(y*128+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=255;im.data[i+3]=Math.round(a*255);
 }ctx.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);return t;
}
export function buildLightPools(scene,lamps,vehicles){
 const radial=glowTexture(),beam=glowTexture(true),dummy=new THREE.Object3D();
 function batch(count,color,map,opacity,ground=true){
  const m=new THREE.MeshBasicMaterial({map,color,transparent:true,opacity,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,toneMapped:false,polygonOffset:ground,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const geo=new THREE.PlaneGeometry(1,1);if(ground)geo.rotateX(-Math.PI/2);
  const o=new THREE.InstancedMesh(geo,m,Math.max(1,count));o.count=0;o.frustumCulled=false;o.renderOrder=ground?6:9;scene.add(o);return o;
 }
 const warm=batch(lamps.length,0xffcb8d,radial,.62),halo=batch(lamps.length,0xffdfad,radial,.56,false);
 const fronts=batch(vehicles.length*2,0xd4e7ff,beam,.82),rears=batch(vehicles.length,0xff3528,radial,.34);
 const shopPools=batch(64,0xffb878,radial,.38);
 const frontHalo=batch(vehicles.length*2,0xe3edff,radial,.5,false),rearHalo=batch(vehicles.length*2,0xff321c,radial,.42,false);
 const localLights=[];for(const [x,y,z,c] of [[-19,2.1,14.4,0xffc27d],[-4,6.6,12.0,0xffdbad],[-12,6.8,-5.7,0xffdcaf]]){const l=new THREE.PointLight(c,0,13,2);l.position.set(x,y,z);l.castShadow=false;scene.add(l);localLights.push(l)}let shopCount=0;
 // Shop spill is confined to the actual sidewalks directly in front of reference facades.
 for(const s of [[-37,14.4],[-28,14.4],[-22,14.4],[-15,14.4],[-8,14.4],[0,14.4],[7,14.4],[13,14.4],[20,14.4],[27,14.4]]){
  dummy.position.set(s[0],.395,s[1]);dummy.rotation.set(0,0,0);dummy.scale.set(6.6,1,3.8);dummy.updateMatrix();shopPools.setMatrixAt(shopCount++,dummy.matrix);
 }shopPools.count=shopCount;shopPools.instanceMatrix.needsUpdate=true;
 for(let i=0;i<lamps.length;i++){const a=lamps[i];dummy.position.set(a.x,a.park?.31:.386,a.z);dummy.rotation.set(0,a.angle,0);dummy.scale.set(a.park?7.5:11,1,a.park?7.5:15);dummy.updateMatrix();warm.setMatrixAt(i,dummy.matrix)}warm.count=lamps.length;warm.instanceMatrix.needsUpdate=true;
 function update(n,camera,retail=1){
  const on=n>.015;for(const o of [warm,halo,fronts,rears,shopPools,frontHalo,rearHalo])o.visible=on;for(let i=0;i<localLights.length;i++)localLights[i].intensity=n*(i===0?36:78);
  if(!on)return;
  warm.material.opacity=n*.78;halo.material.opacity=n*.54;fronts.material.opacity=n*.70;rears.material.opacity=n*.28;shopPools.material.opacity=n*retail*.43;frontHalo.material.opacity=n*.51;rearHalo.material.opacity=n*.43;
  for(let i=0;i<lamps.length;i++){const a=lamps[i];dummy.position.set(a.x,a.y,a.z);dummy.quaternion.copy(camera.quaternion);dummy.scale.set(a.park?.95:1.65,a.park?.95:1.65,1);dummy.updateMatrix();halo.setMatrixAt(i,dummy.matrix)}halo.count=lamps.length;halo.instanceMatrix.needsUpdate=true;
  let f=0,r=0,fh=0,rh=0;
  for(const g of vehicles){if(!g.visible)continue;const d=g.userData.dimensions;if(!d)continue;const ang=g.rotation.y,L=d[2]*.85,W=d[0]*.85,fx=Math.sin(ang),fz=Math.cos(ang),rx=Math.cos(ang),rz=-Math.sin(ang);
   for(const s of [-1,1]){const x=g.position.x+fx*(L/2+4.3)+rx*s*W*.27,z=g.position.z+fz*(L/2+4.3)+rz*s*W*.27;dummy.position.set(x,.375,z);dummy.rotation.set(0,ang,0);dummy.scale.set(2.4,1,8.6);dummy.updateMatrix();fronts.setMatrixAt(f++,dummy.matrix);
   const yy=g.position.y+(d[1]>2?.82:.70)*.85;dummy.position.set(g.position.x+fx*L*.5+rx*s*W*.33,yy,g.position.z+fz*L*.5+rz*s*W*.33);dummy.quaternion.copy(camera.quaternion);dummy.scale.set(.74,.74,1);dummy.updateMatrix();frontHalo.setMatrixAt(fh++,dummy.matrix);
   dummy.position.set(g.position.x-fx*L*.5+rx*s*W*.34,yy,g.position.z-fz*L*.5+rz*s*W*.34);dummy.scale.set(.60,.60,1);dummy.updateMatrix();rearHalo.setMatrixAt(rh++,dummy.matrix)}
   dummy.position.set(g.position.x-fx*(L/2+1),.379,g.position.z-fz*(L/2+1));dummy.rotation.set(0,ang,0);dummy.scale.set(W*1.65,1,3.3);dummy.updateMatrix();rears.setMatrixAt(r++,dummy.matrix);
  }fronts.count=f;rears.count=r;frontHalo.count=fh;rearHalo.count=rh;fronts.instanceMatrix.needsUpdate=rears.instanceMatrix.needsUpdate=frontHalo.instanceMatrix.needsUpdate=rearHalo.instanceMatrix.needsUpdate=true;
 }
 return {update,stats:{parkLamps:lamps.filter(a=>a.park).length,streetLamps:lamps.filter(a=>!a.park).length,vehicles:vehicles.length,shopPools:shopCount,batches:7,localLights:localLights.length}};
}

