// Experimental Schwarzschild null-geodesic renderer. Independent of the
// existing artistic black hole. Lengths are in apparent owner radii.
// Not the Kerr/DNGR film renderer; no frame dragging or full spectral transfer.
export const GARGANTUA_V3_GLSL = /* glsl */ `
vec3 ggAcceleration(vec3 x,float l2){
  float rr=max(dot(x,x),0.025);
  return -0.645*l2*x/(rr*rr*sqrt(rr));
}
// Finite-lived, differentially advected patches. Short angular
// correlations and warped radial coordinates prevent full annuli.
vec3 ggField(float r,float angle,float v,float age,float id){
  float omega=pow(1.15/max(r,1.15),1.5);
  float a=angle-omega*(age+0.65)+0.4*log(max(r,0.9));
  vec2 dir=vec2(cos(a),sin(a));
  vec3 q=vec3(dir*(5.8+r*0.4),r*2.15)+vec3(id*2.17,3.8,8.2);
  float warp=noise3(q*0.53);
  q.z+=(warp-0.5)*2.0+0.38*(noise3(q*1.35+7.1)-0.5);
  q.xy+=vec2(noise3(q*0.72+3.1),noise3(q*0.74+9.3))*0.85;
  float n=noise3(q+vec3(v*0.14,0.0,v*0.24));
  float f=noise3(q*2.15+vec3(2.4,8.3,1.2+v*0.7));
  float c=noise3(vec3(dir*12.0,r*7.0)+vec3(id*1.73,3.1,5.2));
  return vec3(n,f,c);
}
vec4 ggMaterial(vec3 x,float t,float blur){
  float r=length(x.xz);
  if(r<0.92||r>4.5||abs(x.y)>0.26)return vec4(0.0);
  float thickness=0.025+0.013*r;
  float a=atan(x.z,x.x);
  float v=x.y/thickness;
  float age=mod(t,1.8), phase=floor(t/1.8);
  vec3 field=mix(ggField(r,a,v,age+1.8,mod(phase-1.0,64.0)),ggField(r,a,v,age,mod(phase,64.0)),smoothstep(0.0,1.8,age));
  // Filter high-frequency density where the curved image compresses it
  // below a pixel. Same plasma, different effective ray footprint.
  float n=mix(field.x,0.52,blur*0.68);
  float f=mix(field.y,0.53,blur*0.88);
  float c=mix(field.z,0.48,blur*0.72);
  float hot=smoothstep(0.31,0.73,n*0.55+f*0.45);
  float clump=smoothstep(0.56,0.82,c);
  float height=0.50+clump*0.55;
  float surface=exp(-v*v);
  float raised=exp(-pow((abs(v)-height)/0.42,2.0));
  float edge=smoothstep(0.92,1.13,r)*(1.0-smoothstep(3.55,4.5,r));
  float heat=exp(-max(0.0,r-1.0)*0.82);
  float sheet=edge*surface*(0.15+1.35*n*n)*(1.0+0.85*heat);
  float body=edge*raised*clump*1.25;
  float density=sheet+body;
  vec3 cold=mix(vec3(0.39,0.23,0.15),vec3(0.76,0.61,0.48),heat);
  vec3 amber=vec3(1.0,0.84,0.69);
  vec3 white=vec3(1.0,0.99,0.965);
  vec3 color=mix(mix(cold,amber,smoothstep(0.12,0.65,n)),white,smoothstep(0.20,0.79,hot+heat*0.48));
  float rim=4.0*clump*(1.0-clump);
  vec3 emiss=sheet*color*(0.76+0.90*hot+0.85*heat);
  emiss+=body*vec3(0.48,0.32,0.23)*(0.55+heat*0.45);
  emiss+=edge*raised*rim*white*hot*(0.48+1.85*heat);
  return vec4(density,emiss/max(density,0.0001));
}
vec4 gargantuaExperiment(vec2 p,float d){
  vec3 plane=vPal1*p.x+vPal2*p.y;
  vec3 vel=normalize(plane-vL);
  float eyeR=length(vL);
  float b=length(cross(vL,vel));
  if(b>6.8&&eyeR>7.5)return vec4(0.0);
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
  for(int j=0;j<240;j++){
    float rr=length(x);
    if(rr<0.44){captured=1.0;break;}
    if(rr>7.55&&dot(x,vel)>0.0)break;
    float stepLen=clamp(rr*0.12,0.022,0.32);
    if(abs(x.y)<0.34+0.20*abs(vel.y)&&rr<4.8)stepLen=min(stepLen,0.090);
    vec3 accel=ggAcceleration(x,l2);
    vec3 nx=x+vel*stepLen+0.5*accel*stepLen*stepLen;
    vec3 nv=vel+0.5*(accel+ggAcceleration(nx,l2))*stepLen;
    // Two-point Gaussian quadrature, with continuously weighted samples.
    // Avoid snapping the sample to the midplane on crossings (banding).
    travelledAngle+=length(cross(x,vel))*stepLen/max(dot(x,x),0.025);
    float yy=0.5*(x.y+nx.y);
    if(abs(yy)<0.27+0.5*abs(nx.y-x.y)){
      // The far-side image is compressed by bending. Filter progressively
      // along the ray; direct foreground remains textured.
      float blur=smoothstep(1.05,2.75,travelledAngle)*0.95;
      int samples=abs(nx.y-x.y)>0.035?2:1;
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
