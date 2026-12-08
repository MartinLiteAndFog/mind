// Experimental Schwarzschild null-geodesic renderer. Independent of the
// existing artistic black hole. Lengths are in apparent owner radii.
// Not the Kerr/DNGR film renderer; no frame dragging or full spectral transfer.
export const GARGANTUA_EXPERIMENT_GLSL = /* glsl */ `
// Front radius, age, residual impulse, Vox type. Uniform is zero at rest.
uniform vec4 uHoleImpulse;
vec3 ggAcceleration(vec3 x,float l2){
  float rr=max(dot(x,x),0.025);
  return -0.735*l2*x/(rr*rr*sqrt(rr));
}
// Finite-lived, differentially advected patches. Short angular
// correlations and warped radial coordinates prevent full annuli.
// Four noise evaluations per epoch instead of seven. Filter the
// compressed far-side image at its source, retaining coarse bright knots.
vec3 ggField(float r,vec2 orbital,float v,float age,float id,float blur){
  float omega=1.2332376*inversesqrt(max(r,1.15))/max(r,1.15);
  float a=-omega*(age+0.65)+0.4*log(max(r,0.9));
  float cs=cos(a),sn=sin(a);
  vec2 dir=mat2(cs,sn,-sn,cs)*orbital;
  vec3 q=vec3(dir*(6.9+r*0.5),r*1.50)+vec3(id*2.17,3.8,8.2);
  float warp=noise3(q*0.53);
  q.z+=(warp-0.5)*2.65;
  q.xy+=vec2(warp-0.5,0.5-warp)*0.8;
  float n=noise3(q*mix(1.0,0.72,blur)+vec3(v*0.14,0.0,v*0.24));
  float f=noise3(q*mix(2.15,1.10,blur)+vec3(2.4,8.3,1.2+v*0.7));
  float c=noise3(vec3(dir*mix(12.0,7.5,blur),r*mix(7.0,3.8,blur))+vec3(id*1.73,3.1,5.2));
  return vec3(n,f,c);
}
vec4 ggMaterial(vec3 x,float t,float blur){
  float r=length(x.xz);
  float torn=0.0;
  // Backtrace material into the disk before the pressure impulse. Thus
  // the lensed image and the direct image show the SAME moving gas.
  if(uHoleImpulse.z>0.001&&r>1.10){
    float age=uHoleImpulse.y;
    float passed=smoothstep(r-0.8,r+0.20,uHoleImpulse.x);
    float a=atan(x.z,x.x)-0.58*age/max(r,1.15);
    float lobes=0.5+0.5*sin(a*7.0+1.6*sin(a*3.0+age*0.9)+r*2.7);
    float fingers=0.5+0.5*sin(a*13.0-r*3.0+age);
    float strand=pow(lobes,3.0)*(0.35+0.65*fingers);
    float shove=uHoleImpulse.z*passed*smoothstep(1.18,2.65,r);
    float drift=min(age*2.3,1.55);
    float displaced=shove*drift*(0.15+1.55*strand);
    x.xz*=max(0.85,r-displaced)/r;
    x.y-=shove*0.045*sin(a*7.0+r*2.0)*strand;
    torn=shove*strand;
    r=length(x.xz);
  }
  if(r<1.04||r>3.45||abs(x.y)>0.22)return vec4(0.0);
  float thickness=0.027+0.010*r;
  float v=x.y/thickness;
  if(abs(v)>3.0)return vec4(0.0);
  vec2 orbital=x.xz/r;
  float age=mod(t,1.8), phase=floor(t/1.8);
  vec3 field=mix(ggField(r,orbital,v,age+1.8,mod(phase-1.0,64.0),blur),ggField(r,orbital,v,age,mod(phase,64.0),blur),smoothstep(0.0,1.8,age));
  float n=mix(field.x,0.52,blur*0.35);
  float f=mix(field.y,0.53,blur*0.48);
  float c=mix(field.z,0.48,blur*0.30);
  float hot=smoothstep(0.31,0.73,n*0.55+f*0.45);
  float clump=smoothstep(0.56,0.82,c);
  float height=0.50+clump*0.55;
  float surface=exp(-v*v);
  float vv=(abs(v)-height)/0.42;
  float raised=exp(-vv*vv);
  float edge=smoothstep(1.04,1.27,r)*(1.0-smoothstep(2.85,3.45,r));
  float heat=1.0-smoothstep(1.35,3.45,r);
  // Dense continuous inner disk; irregular local contrast rather than gaps
  // that project into full concentric dark bands.
  float sheet=edge*surface*(0.43+0.85*n*n)*(1.0+1.25*heat);
  float body=edge*raised*clump*1.25;
  float density=sheet+body;
  vec3 cold=mix(vec3(0.44,0.33,0.25),vec3(0.85,0.83,0.79),heat);
  vec3 amber=vec3(1.0,0.84,0.69);
  vec3 white=vec3(1.0,0.99,0.965);
  vec3 color=mix(mix(cold,amber,smoothstep(0.12,0.65,n)),white,clamp(0.72*heat+0.35*hot,0.0,1.0));
  float rim=4.0*clump*(1.0-clump);
  vec3 emiss=sheet*color*(0.70+0.55*hot+1.25*heat);
  emiss+=body*mix(vec3(0.48,0.32,0.23),vec3(0.79,0.76,0.70),heat)*(0.65+heat*0.45);
  emiss+=edge*raised*rim*white*hot*(0.48+1.85*heat);
  // A faint warm filament carried by the existing turbulent field.
  // Preserve the ivory-white disk and its luminosity, without a dark ring.
  float rribbon=r-2.67+(n-0.5)*0.46+(f-0.5)*0.18;
  float width=0.075+0.07*n;
  float redRibbon=exp(-rribbon*rribbon/(width*width));
  float warmth=redRibbon*(0.15+0.32*smoothstep(0.15,0.82,f));
  emiss*=mix(vec3(1.0),vec3(1.0,0.77,0.64),warmth);
  emiss+=density*redRibbon*vec3(1.0,0.91,0.82)*0.06;
  if(torn>0.001){
    // Expanding filaments thin out, with momentary hot leading edges.
    float stretch=1.0-0.52*torn;
    vec3 flash=uHoleImpulse.w>1.5?vec3(1.0,0.80,0.57):vec3(0.78,0.90,1.0);
    emiss=(emiss+density*flash*torn*0.48)*stretch;
    density*=stretch;
  }
  return vec4(density,emiss/max(density,0.0001));
}
vec4 gargantuaExperiment(vec2 p,float d){
  vec3 plane=vPal1*p.x+vPal2*p.y;
  vec3 vel=normalize(plane-vL);
  float eyeR=length(vL);
  float b=length(cross(vL,vel));
  if(b>4.5+2.0*uHoleImpulse.z&&eyeR>7.5)return vec4(0.0);
  // Start at the outer integration sphere; rays outside it carry no disk light.
  float proj=dot(vL,vel), disc=proj*proj-dot(vL,vL)+56.25;
  if(eyeR>7.5&&disc<=0.0)return vec4(0.0);
  // Advance cheaply across empty space; keep the ray curvature integral.
  float start=eyeR>7.5?max(0.0,-proj-sqrt(max(0.0,disc))):0.0;
  vec3 x=vL+vel*start;
  float l2=dot(cross(x,vel),cross(x,vel));
  float t=uTime*0.58;
  vec3 col=vec3(0.0);float tr=1.0;float captured=0.0;
  float travelledAngle=0.0;
  float l=sqrt(l2);
  for(int j=0;j<240;j++){
    float rr=length(x);
    if(rr<0.50){captured=1.0;break;}
    if(rr>7.55&&dot(x,vel)>0.0)break;
    float stepLen=clamp(rr*0.12,0.022,0.32);
    if(abs(x.y)<0.28+0.20*abs(vel.y)&&rr<3.75+2.0*uHoleImpulse.z)stepLen=min(stepLen,0.090);
    vec3 accel=ggAcceleration(x,l2);
    vec3 nx=x+vel*stepLen+0.5*accel*stepLen*stepLen;
    vec3 nv=vel+0.5*(accel+ggAcceleration(nx,l2))*stepLen;
    // Two-point Gaussian quadrature, with continuously weighted samples.
    // Avoid snapping the sample to the midplane on crossings (banding).
    travelledAngle+=l*stepLen/max(dot(x,x),0.025);
    float yy=0.5*(x.y+nx.y);
    if(abs(yy)<0.23+0.5*abs(nx.y-x.y)&&min(length(x.xz),length(nx.xz))<3.65+2.0*uHoleImpulse.z){
      // The far-side image is compressed by bending. Filter progressively
      // along the ray; direct foreground remains textured.
      float blur=smoothstep(1.05,2.75,travelledAngle)*0.85;
      int samples=abs(nx.y-x.y)>0.055?2:1;
      for(int g=0;g<2;g++){
        if(g>=samples)break;
        float f=samples==1?0.5:(g==0?0.211324865:0.788675135);
        vec4 gas=ggMaterial(mix(x,nx,f),t,blur);
        if(gas.x>0.0001){
          float op=1.0-exp(-gas.x*stepLen*4.8/float(samples));
          col+=tr*op*gas.yzw;
          tr*=1.0-op;
        }
      }
    }
    x=nx;vel=nv;
    if(tr<0.008)break;
  }
  // Camera-like soft highlight rolloff. No painted lens arc.
  float peak=max(col.r,max(col.g,col.b));
  float mapped=1.0-exp(-peak*1.52);
  col*=mapped/max(peak,0.0001);
  return vec4(col,max(1.0-tr,captured));
}
`;
