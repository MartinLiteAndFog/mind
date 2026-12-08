import * as THREE from 'three';
import {unpackWords} from './city-massing-codec.js';
import {CACHE_META} from './city-massing-cache-meta.js';
export const MASSING_CACHE_URL='/city/'+CACHE_META.file;
// The asset is larger than source JSON: prefer it only on local loopback.
// Verify compressed bytes before decoding; any error uses existing JSON path.
export async function loadMassingCache(geoPoint){
 if(!['localhost','127.0.0.1','[::1]'].includes(location.hostname)||!globalThis.DecompressionStream||!globalThis.crypto?.subtle)return null;
 try{
  const response=await fetch(MASSING_CACHE_URL,{signal:AbortSignal.timeout(8000)});if(!response.ok)return null;
  const compressed=await response.arrayBuffer();
  if(compressed.byteLength!==CACHE_META.bytes)throw Error('cache compressed size');
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',compressed)),x=>x.toString(16).padStart(2,'0')).join('');
  if(hash!==CACHE_META.sha256)throw Error('cache checksum');
  const buffer=await new Response(new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  return decodeMassingCache(buffer,geoPoint);
 }catch(e){console.warn('Manhattan cache unavailable; using source data',e);return null}
}
export function decodeMassingCache(buffer,geoPoint){
  if(buffer.byteLength!==CACHE_META.rawBytes)throw Error('cache size');
  const view=new DataView(buffer);if(view.getUint32(0,false)!==0x4d435432)throw Error('cache magic');
  const len=view.getUint32(4,true),start=8+Math.ceil(len/4)*4;
  if(len>1_000_000||start>buffer.byteLength)throw Error('cache header');
  const h=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,8,len)));
  if(h.version!==2||h.buildings!==CACHE_META.buildings||h.records.length!==CACHE_META.near+CACHE_META.far||JSON.stringify(h.inputHashes)!==JSON.stringify(CACHE_META.inputHashes))throw Error('cache version');
  const [lat,lon,metric,grid]=h.coordinate;
  const e=.001*111320*Math.cos(lat*Math.PI/180),n=.001*111320;
  const p=geoPoint(lon+.001,lat+.001);
  if(Math.abs(p[0]-metric*(e*Math.cos(grid)-n*Math.sin(grid)))>.0001||Math.abs(p[1]-metric*(-e*Math.sin(grid)-n*Math.cos(grid)))>.0001)throw Error('coordinate mismatch');
  const seen=new Set();let near=0,far=0;
  // Validate all ranges before attaching any geometry.
  for(const r of h.records){
   const key=String(r.far)+':'+r.key;
   if(!/^[co]:-?\d+:-?\d+$/.test(r.key)||seen.has(key)||!Number.isInteger(r.n)||r.n<=0||!Number.isInteger(r.i)||r.i<=0||r.i%3||!Array.isArray(r.sphere)||r.sphere.length!==4||!r.sphere.every(Number.isFinite)||r.sphere[3]<0)throw Error('cache record');
   seen.add(key);r.far?far++:near++;
   for(const [j,bytes] of [r.n*12,r.n*4,r.i*(r.u32?4:2)].entries()){
    const o=r.offsets[j];if(!Number.isInteger(o)||o<0||o%4||start+o+bytes>buffer.byteLength)throw Error('cache bounds');
   }
  }
  if(near!==CACHE_META.near||far!==CACHE_META.far||!Array.isArray(h.bounds)||h.bounds.length<3||!h.bounds.every(p=>p.length===2&&p.every(Number.isFinite)))throw Error('cache topology');
  return {bounds:h.bounds,buildings:h.buildings,records:h.records,geometry(r){
   const bytes=(j,n)=>new Uint8Array(buffer,start+r.offsets[j],n);
   const p=new Float32Array(r.n*3),gray=new Float32Array(r.n),idx=new (r.u32?Uint32Array:Uint16Array)(r.i);
   unpackWords(bytes(0,r.n*12),4,3,new Uint32Array(p.buffer));
   unpackWords(bytes(1,r.n*4),4,1,new Uint32Array(gray.buffer));
   unpackWords(bytes(2,r.i*idx.BYTES_PER_ELEMENT),idx.BYTES_PER_ELEMENT,1,idx);
   const color=new Float32Array(r.n*3);for(let i=0;i<r.n;i++)color[3*i]=color[3*i+1]=color[3*i+2]=gray[i];
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(color,3));g.setIndex(new THREE.BufferAttribute(idx,1));g.boundingSphere=new THREE.Sphere(new THREE.Vector3(...r.sphere.slice(0,3)),r.sphere[3]);return g;
  }};
}
