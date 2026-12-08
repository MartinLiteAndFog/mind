import assert from 'node:assert/strict';
import * as THREE from 'three';
import {readFileSync} from 'node:fs';
import {pilotSpaces,PILOT_BIN} from '../src/city/city-spaces.js';
import {createSpaceNavigation} from '../src/city/city-space-navigation.js';
const f=JSON.parse(readFileSync(new URL('../public/city/madison-footprints.geojson',import.meta.url))).features.find(f=>String(f.properties.BIN)===PILOT_BIN);
const lat0=40.7408889,lon0=-73.9878889,A=29*Math.PI/180;
const ring=f.geometry.coordinates[0].slice(0,-1).map(([lon,lat])=>{const e=(lon-lon0)*111320*Math.cos(lat0*Math.PI/180),n=(lat-lat0)*111320;return [.85*(e*Math.cos(A)-n*Math.sin(A)),.85*(-e*Math.sin(A)-n*Math.cos(A))]});
const rooms=pilotSpaces({props:f.properties,ring}).slice(1,3).map(r=>({...r,openable:true}));
const ortho=new THREE.OrthographicCamera(-120,120,80,-80,5,6000);
const controls={target:new THREE.Vector3(-31.5,20,-22.5),enabled:true};
ortho.position.set(-170,120,-210);ortho.zoom=2.4;ortho.lookAt(controls.target);
const snap=()=>JSON.stringify([ortho.position.toArray(),ortho.quaternion.toArray(),ortho.zoom,ortho.near,ortho.far,controls.target.toArray(),controls.enabled]);
const original=snap();let current=null,opens=0,closes=0,allowed=true;
const geometry={supportedIds:new Set(rooms.map(r=>r.id)),open(id){assert.equal(current,null);current=id;opens++;return true},close(){current=null;closes++}};
const nav=createSpaceNavigation({ortho,controls,canEnter:()=>allowed,duration:.8});
assert.equal(nav.begin({...rooms[0],id:'invalid'},geometry),false);assert.equal(snap(),original);
allowed=false;assert.equal(nav.begin(rooms[0],geometry),false);allowed=true;
assert.equal(nav.begin({...rooms[0],openable:false},geometry),false);
assert.equal(nav.begin(rooms[0],geometry),true);nav.update(.25);assert.equal(current,null);assert.equal(nav.state,'approaching');assert.equal(nav.begin(rooms[1],geometry),false);nav.close();assert.equal(snap(),original);assert.equal(opens,0);
for(let i=0;i<100;i++){
 const r=rooms[i%2];assert.ok(nav.begin(r,geometry));nav.resize(1280,720);
 for(let j=0;j<20;j++)nav.update(.05);
 assert.equal(nav.state,'inside');assert.equal(current,r.id);assert.ok(nav.camera.isPerspectiveCamera);assert.equal(nav.camera.aspect,1280/720);
 assert.deepEqual(nav.camera.position.toArray(),r.camera.position);assert.equal(controls.enabled,false);
 const expected=new THREE.Vector3().fromArray(r.camera.target).sub(nav.camera.position).normalize(),actual=nav.camera.getWorldDirection(new THREE.Vector3());assert.ok(expected.distanceTo(actual)<1e-10);
 nav.resize(900,900);assert.equal(nav.camera.aspect,1);assert.ok(nav.close());assert.equal(nav.active,false);assert.equal(current,null);assert.equal(snap(),original);assert.equal(nav.camera,ortho);assert.equal(nav.close(),false);
}
assert.equal(opens,100);assert.equal(closes,100);
let rollback=0;const bad={supportedIds:[rooms[0].id],open(){throw Error('test geometry failure')},close(){rollback++}};
assert.ok(nav.begin(rooms[0],bad));nav.update(1);assert.equal(nav.state,'idle');assert.equal(snap(),original);assert.equal(rollback,1);assert.match(nav.error,/test geometry failure/);
const refused={...bad,open(){return false}};assert.ok(nav.begin(rooms[0],refused));nav.update(1);assert.equal(snap(),original);assert.equal(rollback,2);assert.equal(nav.active,false);
console.log(JSON.stringify({modeledFloors:rooms.length,completedCycles:100,exactCameraRestores:100,abortBeforeOpen:true,invalidIdSafe:true,busyGuard:true,failedOpenRollback:true,resize:true,errors:[]}));

