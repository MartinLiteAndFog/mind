import * as THREE from 'three';
// Kachelbare Rauschtextur (256², RGBA, linear, mit Mipmaps). Vier unabhängige fBm-Kanäle mit
// verschiedenen Grundfrequenzen; jeder Kanal ist histogramm-entzerrt (gleichverteilt 0..1), damit
// Schwellen im Shader direkt Flächenanteilen entsprechen. Wird im Shader in Weltkoordinaten mit
// unterschiedlichen Maßstäben und Drehungen gelesen; die Mipmaps übernehmen das Ausblenden in der Ferne.
export function makeGroundNoise(size=256){
 let seed=90517;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const chans=[[4,5],[16,3],[64,2],[8,4]];
 const data=new Uint8Array(size*size*4),tmp=new Float32Array(size*size);
 for(let c=0;c<4;c++){
  const [f0,oct]=chans[c];tmp.fill(0);
  for(let o=0;o<oct;o++){
   const f=f0<<o,amp=Math.pow(.55,o),lat=new Float32Array(f*f);for(let i=0;i<lat.length;i++)lat[i]=rnd();
   for(let y=0;y<size;y++){const gy=y*f/size,iy=Math.floor(gy),ty=gy-iy,sy=ty*ty*(3-2*ty),y0=iy%f,y1=(iy+1)%f;
    for(let x=0;x<size;x++){const gx=x*f/size,ix=Math.floor(gx),tx=gx-ix,sx=tx*tx*(3-2*tx),x0=ix%f,x1=(ix+1)%f;
     const a=lat[y0*f+x0],b=lat[y0*f+x1],d=lat[y1*f+x0],e=lat[y1*f+x1];
     tmp[y*size+x]+=amp*((a+(b-a)*sx)*(1-sy)+(d+(e-d)*sx)*sy)}}
  }
  const order=Array.from(tmp.keys()).sort((i,j)=>tmp[i]-tmp[j]);
  for(let r=0;r<order.length;r++)data[order[r]*4+c]=Math.round(r/(order.length-1)*255);
 }
 const t=new THREE.DataTexture(data,size,size,THREE.RGBAFormat,THREE.UnsignedByteType);
 t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;
 t.generateMipmaps=true;t.anisotropy=8;t.colorSpace=THREE.NoColorSpace;t.name='look-ground-noise';t.needsUpdate=true;
 return t;
}
