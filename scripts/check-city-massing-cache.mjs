import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {CACHE_META as m} from '../src/city/city-massing-cache-meta.js';
const sha=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
for(const [i,name] of ['madison-footprints.geojson','manhattan-massing.json'].entries()){
 if(sha('public/city/'+name)!==m.inputHashes[i])throw Error('Stale cache: '+name+' changed; regenerate');
}
const asset='public/city/'+m.file;
if(fs.statSync(asset).size!==m.bytes||sha(asset)!==m.sha256)throw Error('Cache asset checksum mismatch');
const prototype=fs.readFileSync('src/city/prototype.js','utf8');
if(!prototype.includes('const DATA_CENTER={lat:40.7408889,lon:-73.9878889},METRIC=.85,GRID=Math.PI*29/180;'))throw Error('Coordinate system changed; update generator');
console.log('Manhattan cache source hashes and asset checksum OK: '+m.file);
