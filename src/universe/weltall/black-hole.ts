// Emission/absorption through a turbulent, flattened 3D plasma cloud.
// The lensed far-side image is an artistic approximation, not a GR ray tracer.
export const BLACK_HOLE_GLSL = /* glsl */ `
float bhBand(float x,float w){float q=x/max(w,0.001);return exp(-q*q);}
vec3 bhHeat(float h){
  return mix(vec3(0.92,0.12,0.012),vec3(1.0,0.88,0.62),clamp(h,0.0,1.0));
}
// Three overlapping, co-planar flows, with independent angular speeds and
// optical depths. Vertical structure is a smooth envelope, not separate
// upright noise columns. Each field winds around the same hole.
// Horizontally coherent ribbons in a continuous three-dimensional flow.
// The three independent patterns drift past each other at different rates.
float bhFlow(float r,float angle,float v,float t,float speed,float seed,float frequency){
  float a=angle-t*speed/pow(max(r,1.0),1.18)-0.25*r;
  vec2 dir=vec2(cos(a),sin(a));
  vec3 q=vec3(dir*(1.55+0.22*r),r*frequency)+vec3(seed,seed*0.43,seed*0.81);
  float large=noise3(q*0.72);
  // Bend sheets slowly around the orbit. A height coordinate is essential:
  // a height-independent density makes all knots into vertical stripes.
  float bend=(large-0.5)*0.82;
  // Domain-warped small eddies, stretched by shear in the orbital direction.
  // Counter-rotating local curls live inside the slower global flow.
  vec3 eddyCoord=vec3(q.xy*1.75,q.z*1.4)+vec3(v*0.19,0.0,v*0.55);
  float e1=noise3(eddyCoord+vec3(2.7,seed,t*0.11));
  float e2=noise3(eddyCoord+vec3(13.7,-seed,-t*0.13));
  float twist=(e1-0.5)*1.25;
  float cs=cos(twist),sn=sin(twist);
  vec2 curl=mat2(cs,sn,-sn,cs)*vec2((e2-0.5)*0.65,(e1-0.5)*0.85);
  float height=v+bend+curl.x;
  vec3 fq=vec3(q.xy*1.12,q.z*1.18)+height*vec3(0.19,0.24,2.1)+vec3(curl.y*0.7,-curl.x*0.9,curl.y*0.8);
  float fold=noise3(fq);
  float thread=noise3(vec3(q.xy*2.15,q.z*2.4)+(height+fold*0.35)*vec3(0.28,0.41,5.3)+vec3(curl*2.4,0.7*e2));
  float filament=pow(max(0.0,1.0-abs(thread-0.52)*2.1),5.0);
  return smoothstep(0.23,0.76,large*0.30+fold*0.35+thread*0.24+filament*0.11);
}
vec4 bhGas(vec3 p,float t,float detail){
  float r=length(p.xz);
  if(r<=1.02||r>=5.91)return vec4(0.0);
  float h0=0.075+0.47*exp(-max(0.0,r-1.0)*0.56);
  if(abs(p.y)>0.0375+2.6*h0)return vec4(0.0);
  float a=atan(p.z,p.x+0.00001);
  float inlet=smoothstep(1.02,1.36,r);
  float warp=noise3(vec3(p.x*0.45,0.0,p.z*0.45)+7.1)-0.5;
  float outlet=(1.0-smoothstep(2.85+warp*0.5,5.65+warp*0.5,r))*mix(1.0,0.38,smoothstep(2.65,4.7,r));
  float radial=inlet*outlet*pow(max(1.0,r/1.35),-0.48);
  float h=h0*(0.9+0.2*warp);
  float y=p.y-0.075*warp;
  float v=y/h;
  float envelope=exp(-0.88*v*v);
  if(radial*envelope<0.003)return vec4(0.0);
  float warm=bhFlow(r,a,v,t,1.0,7.3,1.15);
  float bright=bhFlow(r,a,v,t,1.27,19.1,1.8);
  float dark=bhFlow(r,a,v,t,0.74,33.6,0.95);
  // Not three hard disks: their soft vertical profiles interpenetrate.
  float coreHeat=exp(-max(0.0,r-1.18)*1.12);
  float base=radial*envelope*(0.085+1.48*warm*warm)*(1.0+1.7*coreHeat);
  float hot=radial*exp(-1.65*pow(v-0.14,2.0))*(0.018+1.48*pow(bright,3.0))*detail;
  float dust=radial*exp(-0.77*pow(v+0.22,2.0))*(0.04+0.64*dark*dark)*detail;
  float rho=base+hot+dust;
  float innerHeat=exp(-max(0.0,r-1.1)*0.40);
  // The inner flow is dense and nearly white-hot; cooler outer gas is amber/red.
  vec3 warmCol=mix(bhHeat(0.24+0.38*warm+0.22*innerHeat),vec3(1.0,0.985,0.94),coreHeat);
  vec3 hotCol=mix(mix(vec3(1.0,0.48,0.13),vec3(1.0,0.93,0.78),bright),vec3(1.0,0.995,0.975),coreHeat);
  vec3 emiss=base*warmCol*(0.88+0.48*warm+0.42*coreHeat)
           +hot*hotCol*(1.15+0.62*coreHeat)
           +dust*vec3(0.46,0.12,0.024)*(0.26+0.40*dark);
  // Sparse glowing knots carried by the inner orbital flow. Periodic
  // angular coordinate keeps the particles continuous around the seam.
  if(coreHeat>0.15&&detail>0.25){
    float phase=a-t*1.41/pow(max(r,1.0),1.18);
    vec3 grain=vec3(cos(phase)*17.0,sin(phase)*17.0,r*15.0+v*3.0);
    float spark=pow(smoothstep(0.55,0.88,noise3(grain)),2.0);
    float knots=spark*coreHeat*coreHeat*envelope*radial*detail*1.25;
    emiss+=vec3(1.0,0.99,0.96)*knots;
  }
  return vec4(rho,emiss/max(rho,0.0001));
}
vec4 blackHole(vec2 p,float d){
  float aa=clamp(0.85/max(vPx,1.0),0.002,0.28);
  float shadow=1.0-smoothstep(0.985-aa,1.0+aa,d);
  if(d>6.15)return vec4(0.0);
  float inc=clamp(vLook.y,0.055,1.0),side=sqrt(max(0.0,1.0-inc*inc));
  float angle=atan(p.y,p.x+0.00001);
  float t=uTime*0.54;
  float detail=smoothstep(7.0,30.0,vPx);
  float ring=bhBand(d-1.026,max(0.012,aa*0.55));
  vec3 c=vec3(1.0,0.97,0.90)*ring*0.70;
  if(detail<0.001){
    float r=length(vec2(p.x,p.y/max(inc,0.13)));
    float a=smoothstep(1.06,1.4,r)*(1.0-smoothstep(2.0,4.5,r))*0.6;
    return vec4(c+bhHeat(0.6)*a,max(shadow,a*0.5));
  }
  // Integrate front to back inside the bounding sphere and the thick disk slab.
  // Stop at the opaque shadow: nothing behind the black hole shines through.
  float tilt=0.105*(1.0-inc);
  vec2 q=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*p;
  if(shadow>0.999&&q.y>=-0.10)return vec4(0.0,0.0,0.0,1.0);
  float zmax=sqrt(max(0.0,6.0*6.0-d*d));
  float nearZ=min(zmax,(1.02-q.y*side)/inc);
  float farZ=max(-zmax,(-1.02-q.y*side)/inc);
  if(d<1.0)farZ=max(farZ,sqrt(max(0.0,1.0-d*d)));
  vec3 cloud=vec3(0.0);float transmission=1.0;
  if(nearZ>farZ){
    // Fixed upper bound; only the nearby owner executes the expensive path.
    // More samples at shallow viewing angles. The stratified sub-step
    // offset breaks coherent vertical ray-marching bands without temporal noise.
    int steps=int(mix(20.0,inc<0.25?44.0:32.0,detail));
    float ds=(nearZ-farZ)/float(steps);
    float jitter=0.25+0.50*noise2(q*vec2(2.1,0.72)+vec2(13.1,6.2));
    for(int i=0;i<44;i++){
      if(i>=steps)break;
      float z=nearZ-(float(i)+jitter)*ds;
      vec3 gp=vec3(q.x,q.y*side+z*inc,q.y*inc-z*side);
      vec4 gas=bhGas(gp,t,detail);
      float opacity=1.0-exp(-gas.x*ds*1.95);
      float boost=0.82+0.18*gp.x/max(1.0,length(gp.xz))*side;
      cloud+=transmission*opacity*gas.yzw*boost;
      transmission*=1.0-opacity;
      if(transmission<0.015)break;
    }
  }
  // A folded view of the same turbulent material around the photon shadow.
  // Integrate several irregular layers in the lensed upper/lower images.
  float bend=(1.0-inc)*pow(abs(sin(angle)),1.6);
  float inner=1.045+0.085*bend,outer=1.28+0.83*bend;
  float ar=(d-inner)/max(outer-inner,0.09);
  float profile=smoothstep(-aa,0.09,ar)*(1.0-smoothstep(0.45,1.16,ar));
  vec3 folded=vec3(0.0);float tr=1.0;
  if(profile>0.001&&bend>0.001){
    float r=1.20+max(0.0,ar)*3.65;
    r+=0.075*noise2(vec2(cos(angle),sin(angle))*6.0+vec2(ar*3.0,t*0.08));
    for(int j=0;j<5;j++){
      float z=(float(j)-2.0)*0.13;
      vec4 gas=bhGas(vec3(cos(angle+3.14159)*r,z,sin(angle+3.14159)*r),t,detail);
      float a=1.0-exp(-gas.x*0.67);
      folded+=tr*a*gas.yzw;
      tr*=1.0-a;
    }
    float hemisphere=mix(0.57,1.0,smoothstep(-0.15,0.15,q.y));
    folded*=profile*(1.0-inc)*hemisphere*1.12;
  }
  c=cloud+transmission*(c+folded);
  c*=1.0-shadow*(1.0-(1.0-inc)*smoothstep(0.10,0.42,-q.y)*0.85);
  // Leave the central silhouette genuinely black; foreground gas may cross it.
  float alpha=max(shadow,1.0-transmission);
  alpha=max(alpha,(1.0-tr)*profile*(1.0-inc)*0.68);
  float fade=1.0-smoothstep(5.65,6.08,d);
  c=c/(1.0+max(0.0,max(c.r,max(c.g,c.b))-0.84)*0.85);
  return vec4(min(c,vec3(0.995,0.99,0.97))*fade,alpha);
}
`;
