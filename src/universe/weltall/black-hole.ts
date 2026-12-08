// Emission/absorption through a turbulent, flattened 3D plasma cloud.
// The lensed far-side image is an artistic approximation, not a GR ray tracer.
export const BLACK_HOLE_GLSL = /* glsl */ `
float bhBand(float x,float w){float q=x/max(w,0.001);return exp(-q*q);}
vec3 bhHeat(float h){
  return mix(vec3(0.92,0.12,0.012),vec3(1.0,0.88,0.62),clamp(h,0.0,1.0));
}
// Differential orbital advection. Finite-lived overlapping turbulent
// fields renew gradually instead of winding into permanent concentric bands.
float bhOmega(float r){return pow(1.15/max(r,1.15),1.5);}
float bhFlowEpoch(float r,float angle,float v,float age,float epoch,float speed,float seed,float frequency){
  float a=angle-bhOmega(r)*speed*(age+1.6)+0.48*log(max(r,1.0));
  vec2 dir=vec2(cos(a),sin(a));
  float id=seed+mod(epoch,64.0)*3.71;
  float warp=noise3(vec3(dir*3.1,r*0.90)+vec3(id*0.7,2.1,5.3))-0.5;
  float breaks=noise3(vec3(dir*6.2,r*1.35)+vec3(id*0.23,9.3,1.8))-0.5;
  vec3 q=vec3(dir*(4.4+0.24*r),(r+warp*0.95+breaks*0.32)*1.95*frequency)+vec3(id,id*0.43,id*0.81);
  float large=noise3(q*0.57);
  float eddy=noise3(q*0.91+vec3(5.2,1.9,v*0.31));
  float eddy2=noise3(q*0.83+vec3(1.8,9.3,-v*0.24));
  // Local curl is limited radially: large eddies are stretched tangentially.
  q.xy+=vec2(eddy-0.5,eddy2-0.5)*0.63;
  q.z+=(eddy-0.5)*0.84+(eddy2-0.5)*0.42;
  float fold=noise3(q+vec3(v*0.13,v*0.16,v*0.78));
  float thread=noise3(q*1.72+vec3(v*0.21,v*0.31,v*1.65));
  float filament=pow(max(0.0,1.0-abs(thread-0.54)*2.1),4.0);
  return smoothstep(0.25,0.75,large*0.24+fold*0.43+thread*0.22+filament*0.11);
}
float bhFlow(float r,float angle,float v,float t,float speed,float seed,float frequency){
  float cycle=t/3.6+seed*0.037;
  float epoch=floor(cycle), f=fract(cycle);
  float w=smoothstep(0.0,1.0,f);
  return mix(bhFlowEpoch(r,angle,v,(f+1.0)*3.6,epoch-1.0,speed,seed,frequency),
             bhFlowEpoch(r,angle,v,f*3.6,epoch,speed,seed,frequency),w);
}
vec4 bhGas(vec3 p,float t,float detail){
  float physicalR=length(p.xz);
  float r=1.02+(physicalR-1.145)*1.13;
  if(r<=1.02||r>=4.25)return vec4(0.0);
  // Tidal compression confines the turbulent material to a thin sheet.
  // Slight outward flaring, rather than a puffy central envelope.
  float h0=0.075+0.040*exp(-max(0.0,r-1.0)*1.1)+0.009*r;
  if(abs(p.y)>0.0375+2.6*h0)return vec4(0.0);
  float a=atan(p.z,p.x+0.00001);
  float inlet=smoothstep(1.02,1.36,r);
  float warp=noise3(vec3(p.x*0.45,0.0,p.z*0.45)+7.1)-0.5;
  float outlet=1.0-smoothstep(3.12+warp*0.30,4.10+warp*0.30,r);
  float radial=inlet*outlet*pow(max(1.0,r/1.35),-0.48);
  float h=h0*(0.9+0.2*warp);
  float y=p.y-0.022*warp;
  float v=y/h;
  float envelope=exp(-0.88*v*v);
  if(radial*envelope<0.003)return vec4(0.0);
  float fieldPhase=a-bhOmega(r)*t;
  float field=noise3(vec3(cos(fieldPhase)*2.2,sin(fieldPhase)*2.2,r*0.78+t*0.045)+vec3(3.1,9.7,1.6));
  float fieldBend=(field-0.5)*0.12;
  float warm=bhFlow(r+fieldBend,a+fieldBend*0.16,v,t,1.0,7.3,1.15);
  float bright=bhFlow(r+fieldBend,a+fieldBend*0.16,v,t,1.06,19.1,1.25);
  float dark=bhFlow(r+fieldBend,a+fieldBend*0.16,v,t,0.94,33.6,0.85);
  // Not three hard disks: their soft vertical profiles interpenetrate.
  float coreHeat=exp(-max(0.0,r-1.18)*1.02);
  float base=radial*envelope*(0.055+1.70*warm*warm)*(1.0+1.7*coreHeat)*mix(0.60,1.40,field);
  float hot=radial*exp(-1.65*pow(v-0.14,2.0))*(0.018+1.48*pow(bright,3.0))*detail;
  float dust=radial*exp(-0.77*pow(v+0.22,2.0))*(0.04+0.83*dark*dark)*detail;
  float rho=base+hot+dust;
  // Temperature varies WITH the advected material, not just with radius.
  // Cool copper/brown troughs, gold fronts and small white-hot shocks.
  float whiteHeat=1.0-smoothstep(1.7,4.15,r);
  float heatContrast=clamp(0.52*bright+0.38*warm-0.30*dark+0.12*field,0.0,1.0);
  float shock=smoothstep(0.40,0.76,heatContrast);
  float hotness=clamp(0.12+0.42*whiteHeat+0.64*shock,0.0,1.0);
  vec3 copper=vec3(0.92,0.43,0.17);
  vec3 amber=vec3(1.0,0.69,0.33);
  vec3 ivory=vec3(1.0,0.985,0.95);
  vec3 warmCol=mix(mix(copper,amber,smoothstep(0.05,0.48,hotness)),ivory,smoothstep(0.40,0.88,hotness));
  vec3 hotCol=mix(vec3(1.0,0.62,0.27),ivory,clamp(0.24+0.36*whiteHeat+0.52*shock,0.0,1.0));
  vec3 dustCol=mix(vec3(0.35,0.105,0.045),vec3(0.66,0.37,0.18),whiteHeat);
  vec3 emiss=base*warmCol*(0.62+0.65*warm+0.42*coreHeat+0.38*shock)
           +hot*hotCol*(0.95+0.85*coreHeat+0.62*shock)
           +dust*dustCol*(0.28+0.24*dark);
  // White emission follows the compression fronts, not a uniform fog.
  float luminous=radial*exp(-1.5*v*v)*(0.65*coreHeat+0.35*whiteHeat)
       *(0.045+0.32*warm*warm+1.25*shock*shock);
  emiss+=luminous*ivory*1.25;
  // Compact overdensities and hot sheared wakes embedded in the disk,
  // with vertical extent: not opaque rocks or screen-space particles.
  if(detail>0.15){
    float epoch=floor(t/3.6), ef=fract(t/3.6);
    float ca=a-bhOmega(r)*ef*3.6;
    vec3 grain=vec3(cos(ca)*7.5,sin(ca)*7.5,r*6.8);
    float oldA=ca-bhOmega(r)*3.6;
    vec3 oldGrain=vec3(cos(oldA)*7.5,sin(oldA)*7.5,r*6.8);
    float c0=noise3(oldGrain+vec3(mod(epoch-1.0,64.0)*2.13,5.1,9.3));
    float c1=noise3(grain+vec3(mod(epoch,64.0)*2.13,5.1,9.3));
    float clump=mix(smoothstep(0.57,0.79,c0),smoothstep(0.57,0.79,c1),smoothstep(0.0,1.0,ef));
    float raised=exp(-pow((abs(v)-0.74)/0.52,2.0));
    float body=clump*raised*radial*detail;
    float wake=noise3(grain+vec3(-sin(ca),cos(ca),0.0)*0.68+vec3(1.3,4.8,2.1));
    float rim=4.0*clump*(1.0-clump);
    float glow=pow(smoothstep(0.38,0.72,wake),1.6)*raised*radial*detail*rim;
    rho+=body*2.7;
    emiss+=body*vec3(0.48,0.22,0.085)*(0.24+0.34*whiteHeat);
    emiss+=glow*mix(vec3(1.0,0.67,0.31),vec3(1.0,0.985,0.95),clamp(0.45+coreHeat,0.0,1.0))*(0.78+1.45*coreHeat);
  }
  // Preserve the luminous column as the vertical profile is compressed.
  float compression=1.45+1.25*coreHeat;
  return vec4(rho*compression,emiss/max(rho,0.0001));
}
vec4 blackHole(vec2 p,float d){
  // Sample the fixed galactic XZ plane, not a camera-facing disk. The ray
  // starts at the real eye; gas patterns retain their world-space azimuth.
  vec3 plane=vPal1*p.x+vPal2*p.y;
  vec3 ray=normalize(vL-plane);
  vec3 closest=plane-ray*dot(plane,ray);
  d=length(closest);
  float aa=clamp(0.85/max(vPx,1.0),0.002,0.28);
  float shadow=1.0-smoothstep(1.105-aa,1.12+aa,d);
  if(d>6.15)return vec4(0.0);
  float inc=abs(ray.y),side=length(ray.xz);
  vec3 rightAxis=side>0.0001?vec3(ray.z,0.0,-ray.x)/side:normalize(vec3(vPal1.x,0.0,vPal1.z));
  vec3 upAxis=cross(ray,rightAxis);
  vec3 horizontalNear=vec3(-rightAxis.z,0.0,rightAxis.x);
  vec2 q=vec2(dot(closest,rightAxis),dot(closest,upAxis));
  float angle=atan(q.y,q.x+0.00001);
  // Slow, monumental motion: a tenth of the previous animation speed.
  float t=uTime*0.32;
  float detail=smoothstep(7.0,30.0,vPx);
  float ring=bhBand(d-1.146,max(0.012,aa*0.55));
  vec3 c=vec3(1.0,0.97,0.90)*ring*0.70;
  if(detail<0.001){
    float r=length(vec2(q.x,q.y/max(inc,0.13)));
    float a=smoothstep(1.18,1.52,r)*(1.0-smoothstep(2.0,4.3,r))*0.6;
    return vec4(c+bhHeat(0.6)*a,max(shadow,a*0.5));
  }
  // Integrate front to back inside the bounding sphere and the thick disk slab.
  // Stop at the opaque shadow: nothing behind the black hole shines through.
  float zmax=sqrt(max(0.0,6.0*6.0-d*d));
  float nearZ=min(zmax,dot(vL-closest,ray)),farZ=-zmax;
  if(inc>0.00001){
    float aZ=(-0.40-closest.y)/ray.y,bZ=(0.40-closest.y)/ray.y;
    nearZ=min(nearZ,max(aZ,bZ));farZ=max(farZ,min(aZ,bZ));
  }else if(abs(closest.y)>0.40){nearZ=farZ;}
  // Integrate foreground and background separately. Changing the entire
  // ray interval at the shadow edge caused a visible sampling seam.
  // The disk's inner cavity is larger than the opaque shadow sphere.
  vec3 cloud=vec3(0.0);float transmission=1.0;
  float jitter=0.25+0.50*noise2(q*vec2(2.1,0.72)+vec2(13.1,6.2));
  for(int pass=0;pass<2;pass++){
    float hi=pass==0?nearZ:min(nearZ,0.0);
    float lo=pass==0?max(farZ,0.0):farZ;
    if(hi<=lo){if(pass==0)transmission*=1.0-shadow;continue;}
    float ds=(hi-lo)/28.0;
    for(int i=0;i<28;i++){
      float z=hi-(float(i)+jitter)*ds;
      vec3 gp=closest+z*ray;
      vec4 gas=bhGas(gp,t,detail);
      float opacity=1.0-exp(-gas.x*ds*1.95);
      float boost=0.82+0.18*dot(gp,rightAxis)/max(1.0,length(gp.xz))*side;
      cloud+=transmission*opacity*gas.yzw*boost;
      transmission*=1.0-opacity;
      if(transmission<0.015)break;
    }
    // Apply the antialiased shadow only behind the foreground. This
    // preserves foreground sampling and luminosity across the limb.
    if(pass==0)transmission*=1.0-shadow;
    if(transmission<0.015)break;
  }
  // Lensed image of the far disk: an arch with a continuously flaring
  // foot, not an annulus around the silhouette. The outer envelope meets
  // the equatorial sheet at a shallow tangent.
  float xLens=abs(q.x),yLens=abs(q.y);
  float tiltFade=1.0-smoothstep(0.43,0.94,inc);
  float innerArg=1.15*1.15-xLens*xLens;
  float innerY=sqrt(0.5*(innerArg+sqrt(innerArg*innerArg+0.0025)));
  float outerY=(1.74-0.18*inc)*exp(-pow(xLens/1.47,2.55));
  float ar=(yLens-innerY)/max(outerY-innerY,0.085);
  float edgeFade=1.0-smoothstep(1.85,2.65,xLens);
  float seam=smoothstep(0.025,0.13,yLens);
  float profile=smoothstep(1.135-aa,1.19+aa,d)
      *smoothstep(-0.15,0.035,ar)*(1.0-smoothstep(0.67,1.03,ar))*edgeFade*seam;
  float bend=tiltFade;
  vec3 folded=vec3(0.0);float tr=1.0;
  if(profile>0.001&&bend>0.001){
    vec3 foldedDir=rightAxis*cos(angle)-horizontalNear*abs(sin(angle));
    float worldAngle=atan(foldedDir.z,foldedDir.x+0.00001);
    float r=1.36+max(0.0,ar)*2.25+0.38*smoothstep(0.9,2.4,xLens);
    r+=0.075*noise2(foldedDir.xz*6.0+vec2(ar*3.0,t*0.08));
    for(int j=0;j<5;j++){
      float z=(float(j)-2.0)*0.044;
      vec4 gas=bhGas(foldedDir*r+vec3(0.0,z,0.0),t,detail);
      float a=1.0-exp(-gas.x*0.32);
      folded+=tr*a*gas.yzw;
      tr*=1.0-a;
    }
    // Contrast comes from the same gas, not a second uniformly glowing ring.
    // Local density and temperature structure reveal gaps and bright fronts.
    float structure=noise3(vec3(cos(worldAngle-t*0.38)*3.1,sin(worldAngle-t*0.38)*3.1,ar*4.8+t*0.048));
    float lanes=mix(0.60,1.25,smoothstep(0.24,0.76,structure));
    float hemisphere=1.0-0.12*inc*smoothstep(-0.15,0.15,-q.y);
    folded*=profile*bend*hemisphere*0.92*lanes;
  }
  // The sphere clips the rays behind it; never darken the actual foreground gas.
  c=cloud+transmission*(c+folded);
  // Leave the central silhouette genuinely black; foreground gas may cross it.
  float alpha=max(shadow,1.0-transmission);
  alpha=max(alpha,(1.0-tr)*profile*bend*0.54);
  float fade=1.0-smoothstep(5.65,6.08,d);
  float peak=max(c.r,max(c.g,c.b));
  float mapped=peak<=0.72?peak:0.72+0.275*(1.0-exp(-(peak-0.72)/0.275));
  c*=mapped/max(peak,0.00001);
  return vec4(min(c,vec3(0.995,0.99,0.97))*fade,alpha);
}
`;
