import baseUrlModule from './e2e/base-url.cjs';const {baseUrl}=baseUrlModule;
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pilotSpaces,assignSpaces,validateSpaces,PILOT_BIN} from '../src/city/city-spaces.js';
const geo=JSON.parse(readFileSync(new URL('../public/city/madison-footprints.geojson',import.meta.url)));
const f=geo.features.find(f=>String(f.properties.BIN)===PILOT_BIN);
assert.ok(f);const A=29*Math.PI/180,lat0=40.7408889,lon0=-73.9878889;
const ring=f.geometry.coordinates[0].slice(0,-1).map(([lon,lat])=>{const e=(lon-lon0)*111320*Math.cos(lat0*Math.PI/180),n=(lat-lat0)*111320;return [.85*(e*Math.cos(A)-n*Math.sin(A)),.85*(-e*Math.sin(A)-n*Math.cos(A))]});
const rooms=pilotSpaces({props:f.properties,ring});assert.equal(rooms.length,5);assert.deepEqual(validateSpaces(rooms),[]);
for(let i=1;i<rooms.length;i++)assert.ok(Math.abs(rooms[i].envelope.min[1]-rooms[i-1].envelope.max[1])<1e-8);
assert.ok(rooms.every(r=>r.camera.position[2]<r.facade.planeZ&&r.camera.target[2]>r.facade.planeZ));
assert.ok(rooms.every(r=>!r.openable));assert.deepEqual(pilotSpaces({props:{BIN:'wrong'},ring}),[]);
const state=await fetch(baseUrl()+'/api/state').then(r=>{assert.ok(r.ok);return r.json()});
// Use existing actual node IDs only; this read-only test supplies a sample pool,
// not the production building assignment. No titles/IDs written to disk or log.
const candidates=state.nodes.filter(n=>n.type!=='Person'&&n.id!=='owner'&&typeof n.title==='string').slice(0,12);
assert.ok(candidates.length>=5);const assigned=assignSpaces(rooms,candidates);assert.deepEqual(validateSpaces(assigned),[]);
assert.equal(new Set(assigned.map(r=>r.assignment.nodeId)).size,5);assert.ok(assigned.every(r=>candidates.some(n=>n.id===r.assignment.nodeId)));
const reversed=assignSpaces(rooms,[...candidates].reverse());assert.deepEqual(assigned,reversed);
const previous=new Map(assigned.map(r=>[r.id,r.assignment]));const refreshed=assignSpaces(rooms,[...candidates].reverse(),previous);assert.deepEqual(assigned,refreshed);
const missing=assignSpaces(rooms,candidates.filter(n=>n.id!==assigned[0].assignment.nodeId),previous);assert.ok(!missing.some(r=>r.assignment.nodeId===assigned[0].assignment.nodeId));assert.deepEqual(validateSpaces(missing),[]);
assert.equal(assignSpaces(rooms,[]).filter(r=>r.assignment.nodeId===null).length,5);
console.log(JSON.stringify({rooms:rooms.length,actualNodeAssignments:assigned.filter(r=>r.assignment.nodeId).length,distinct:true,reorderedStable:true,missingNodeReassigned:true,emptyPoolSafe:true,openable:0,levels:rooms.map(r=>({level:r.level,bottom:+r.envelope.min[1].toFixed(3),top:+r.envelope.max[1].toFixed(3)})),errors:[]}));
