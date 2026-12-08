import {Color,DynamicDrawUsage} from 'three';
// No geometry, LOD, visibility or pose changes. Avoid re-uploading unchanged
// instance colors and transfer only the live prefix of the matrix buffer.
export function createActorUpload(){
 const palette=new Map(),scratch=new Color();
 let dirty=false,changed=0;
 function begin(){dirty=false;changed=0}
 function color(inst,i,value){
  let rgb=palette.get(value);
  if(!rgb){scratch.set(value);rgb=new Float32Array([scratch.r,scratch.g,scratch.b]);palette.set(value,rgb)}
  if(!inst.instanceColor){scratch.setRGB(...rgb);inst.setColorAt(i,scratch);inst.instanceColor.setUsage(DynamicDrawUsage);dirty=true;changed++;return}
  const a=inst.instanceColor.array,j=i*3;
  if(a[j]===rgb[0]&&a[j+1]===rgb[1]&&a[j+2]===rgb[2])return;
  a[j]=rgb[0];a[j+1]=rgb[1];a[j+2]=rgb[2];dirty=true;changed++;
 }
 function finish(inst,count){
  inst.count=count;
  const a=inst.instanceMatrix;
  a.clearUpdateRanges();
  if(count){a.addUpdateRange(0,count*16);a.needsUpdate=true}
  if(dirty&&inst.instanceColor)inst.instanceColor.needsUpdate=true;
  return {matrixBytes:count*64,colorBytes:dirty?(inst.instanceColor?.array.byteLength||0):0,changed};
 }
 return {begin,color,finish};
}
