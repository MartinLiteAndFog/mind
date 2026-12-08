import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {inspectCharacter,createRiggedCharacter,REQUIRED_CHARACTER_CLIPS} from '../src/city/rigged-character.js';
const file=process.argv[2]||'public/city/models/characters/a-pilot-v1.glb',bytes=readFileSync(file);
const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const stats=inspectCharacter(gltf);assert.ok(stats.ok,JSON.stringify(stats.errors));const rig=createRiggedCharacter(gltf);for(const n of REQUIRED_CHARACTER_CLIPS){rig.setMotion(n);for(let i=0;i<30;i++)rig.update(.033);assert.equal(rig.motion,n)}
console.log(JSON.stringify({...rig.stats,file,bytes:bytes.length}));rig.dispose();
