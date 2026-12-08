// Lossless predictor and byte-plane shuffle; never quantizes the source geometry.
export function packWords(source,width,stride){
 const n=source.length, out=new Uint8Array(n*width),prev=new Uint32Array(stride);
 for(let i=0;i<n;i++){
  const j=i%stride,v=source[i],d=(v^prev[j])>>>0;prev[j]=v;
  for(let b=0;b<width;b++)out[b*n+i]=(d>>>(8*b))&255;
 }
 return out;
}
export function unpackWords(bytes,width,stride,target){
 const n=bytes.length/width,prev=new Uint32Array(stride);
 if(!Number.isInteger(n)||target.length!==n)throw Error('cache word count');
 for(let i=0;i<n;i++){
  let d=0;for(let b=0;b<width;b++)d|=bytes[b*n+i]<<(8*b);
  const j=i%stride,v=(d^prev[j])>>>0;prev[j]=v;target[i]=v;
 }
 return target;
}
