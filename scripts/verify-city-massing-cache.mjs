import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {tileGeometry,groupMassing} from '../src/city/city-massing-geometry.js';
import {groupFarTiles} from '../src/city/city-tile-batches.js';
import {decodeMassingCache} from '../src/city/city-massing-cache.js';
import {CACHE_META as m} from '../src/city/city-massing-cache-meta.js';
const lat=40.7408889,lon=-73.9878889,metric=.85,grid=Math.PI*29/180;
const geoPoint=(x,y)=>{const e=(x-lon)*111320*Math.cos(lat*Math.PI/180),n=(y-lat)*111320;return [metric*(e*Math.cos(grid)-n*Math.sin(grid)),metric*(-e*Math.sin(grid)-n*Math.cos(grid))]};
const grouped=groupMassing(JSON.parse(fs.readFileSync('public/city/madison-footprints.geojson')),JSON.parse(fs.readFileSync('public/city/manhattan-massing.json')),geoPoint);
const v=gunzipSync(fs.readFileSync('public/city/'+m.file)),cache=decodeMassingCache(v.buffer.slice(v.byteOffset,v.byteOffset+v.byteLength),geoPoint);
const records=new Map(cache.records.map(r=>[String(r.far)+':'+r.key,r]));
let count=0,bytes=0;
function verify(key,source,far){
 const record=records.get(String(far)+':'+key);
 if(!record)throw Error('Missing tile '+key);
 const target=cache.geometry(record);
 for(const [a,b] of [[source.attributes.position.array,target.attributes.position.array],[source.attributes.color.array,target.attributes.color.array],[source.index.array,target.index.array]]){
  if(!Buffer.from(a.buffer,a.byteOffset,a.byteLength).equals(Buffer.from(b.buffer,b.byteOffset,b.byteLength)))throw Error('Geometry mismatch '+key);
  bytes+=b.byteLength;
 }
 if(!target.boundingSphere.center.equals(source.boundingSphere.center)||target.boundingSphere.radius!==source.boundingSphere.radius)throw Error('Bounds mismatch '+key);
 count++;
}
const far=[];
for(const [key,rows] of grouped.entries){verify(key,tileGeometry(rows),false);far.push({key,far:tileGeometry(rows,true)})}
for(const {key,geometry} of groupFarTiles(far))verify(key,geometry,true);
if(count!==records.size||grouped.buildings!==cache.buildings||JSON.stringify(grouped.bounds)!==JSON.stringify(cache.bounds))throw Error('Topology mismatch');
console.log(JSON.stringify({records:count,geometryBytes:bytes,exact:true}));
