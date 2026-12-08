import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// Group immutable far LOD geometry without changing any vertices, colors or triangles.
// Core proxies and outer island remain separate; coordinates are already world-local.
export function groupFarTiles(tiles, size=4){
 const groups=new Map();
 for(const t of tiles){
  const [kind,x,z]=t.key.split(':');
  const key=kind+':'+Math.floor(Number(x)/size)+':'+Math.floor(Number(z)/size);
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(t.far);
 }
 const result=[];
 for(const [key,geometries] of groups){
  const geometry=geometries.length===1?geometries[0]:mergeGeometries(geometries);
  if(!geometry)throw Error('Incompatible Manhattan tile '+key);
  geometry.computeBoundingSphere();
  result.push({key,geometry});
 }
 return result;
}
