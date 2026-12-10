// Look-Paket props: modellierte Fahrzeuge und Straßenmöbel (Blender-GLB, 3 LOD-Stufen) zur Laufzeit.
// Ersetzt die prozeduralen Fahrzeuge und Masten optisch (Originale nur unsichtbar), übernimmt Lage und Bewegung,
// alles in zwei BatchedMesh-Zeichenaufrufen (opak, Glas). Lichter emissiv über Kanäle; Lichtkegel liefert lighting.js weiter.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const S = .85; // Meter -> Szene
const BASE = new URL('/city/look/props/', location.href).href;
// Emissive Kanäle: Index = Kanal-ID im Vertex-Attribut emi.w
const CH = {none:0, headlight:1, drl:2, taillight:3, indicator:4, reverse:5, interior_light:6, dest_sign:7, lamp_emitter:8, taxi_light:9, screen:10,
 sx_red:11, sx_amber:12, sx_green:13, sz_red:14, sz_amber:15, sz_green:16, px_hand:17, px_walk:18, pz_hand:19, pz_walk:20, interior_glow:21};
const VEHICLE_CH = [1,2,3,4,5,6,7,9];
const GLASS = new Set(['glass', 'glass_light']);
// Fahrzeugtypen der Szene -> Asset
const KIND = {'sedan':'sedan', 'suv':'suv', 'taxi-suv':'taxi', 'taxi-sedan':'taxi', 'MCI D4500CL #3417':'bus'};
// Geparkte Fahrzeuge in prototype.js (Position -> Farbe); eines davon als Lieferwagen.
const PARKED = [[-46,8.5,0x647784],[-32,-8.6,0xc5c0b1],[21,8.7,0x9a4840],[39,8.5,0xd9d9d2,'van'],[-8.5,-25,0xf2ba27],[8.6,44,0xd4d0c3]];
const TAXI = 0xf2b51d;

function patchMaterial(mat, chan){
 mat.onBeforeCompile = sh => {
  sh.uniforms.uChan = chan;
  sh.vertexShader = sh.vertexShader
   .replace('#include <common>', `#include <common>
attribute vec2 pbr; attribute vec4 emi; attribute float paint;
varying vec2 vPbr; varying vec4 vEmi; varying float vInst;`)
   .replace('#include <color_vertex>', `
vColor = vec4(color, 1.0); vInst = 1.0;
#ifdef USE_BATCHING_COLOR
 vec4 bcol = getBatchingColor(getIndirectIndex(gl_DrawID));
 vColor.rgb = mix(color, bcol.rgb, paint); vInst = bcol.a;
#endif
vPbr = pbr; vEmi = emi;`);
  sh.fragmentShader = sh.fragmentShader
   .replace('#include <common>', `#include <common>
uniform float uChan[24]; varying vec2 vPbr; varying vec4 vEmi; varying float vInst;
float propChan(){ int c = int(vEmi.w + .5); float v = uChan[c];
 bool veh = c==1||c==2||c==3||c==4||c==5||c==6||c==7||c==9||c==21;
 if(veh){ v *= clamp(vInst, 0., 1.); if(c==3) v += max(0., vInst-1.) * 1.4; }
 return v; }`)
   .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = vPbr.x;')
   .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = vPbr.y;')
   .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance = vEmi.rgb * propChan();');
 };
 mat.customProgramCacheKey = () => 'look-props-v1' + (mat.transparent ? 'g' : 'o');
 return mat;
}

// Ein GLTF-Knoten (mit Teilnetzen je Material) -> {opaque, glass} Geometrien mit Material-Attributen
function bakeNode(node, opts){
 node.updateWorldMatrix(true, true);
 const inv = new THREE.Matrix4().copy(node.matrixWorld).invert();
 const op = [], gl = [];
 node.traverse(o => {
  if(!o.isMesh) return;
  const m = o.material, name = (m.name || '').replace(/\.\d+$/, '');
  let g = o.geometry.clone();
  g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
  for(const k of Object.keys(g.attributes)) if(k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  if(!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
  const n = g.attributes.position.count;
  const col = new Float32Array(n*3), pbr = new Float32Array(n*2), emi = new Float32Array(n*4), paint = new Float32Array(n);
  let c = m.color.clone(), rough = m.roughness ?? .5, metal = m.metalness ?? 0, isGlass = GLASS.has(name);
  let ch = CH[name] ?? 0;
  if(ch && opts.remap && opts.remap[name]) ch = CH[opts.remap[name]];
  if(!ch && opts.glow && opts.glow.includes(name)) ch = CH.interior_glow; // Bus: beleuchteter Innenraum bei Nacht
  const e = ch ? (m.emissive && m.emissive.getHex() ? m.emissive.clone() : c.clone()) : new THREE.Color(0, 0, 0);
  if(isGlass && opts.opaqueGlass){ isGlass = false; rough = .12; metal = .55; c = c.clone().multiplyScalar(.9); }
  if(isGlass){ rough = .04; metal = .0; }
  const isPaint = name === 'paint' || name === 'paint_taxi' ? 1 : 0;
  for(let i=0;i<n;i++){ col[i*3]=c.r; col[i*3+1]=c.g; col[i*3+2]=c.b; pbr[i*2]=rough; pbr[i*2+1]=metal; emi[i*4]=e.r; emi[i*4+1]=e.g; emi[i*4+2]=e.b; emi[i*4+3]=ch; paint[i]=isPaint; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('pbr', new THREE.BufferAttribute(pbr, 2));
  g.setAttribute('emi', new THREE.BufferAttribute(emi, 4));
  g.setAttribute('paint', new THREE.BufferAttribute(paint, 1));
  (isGlass ? gl : op).push(g);
 });
 const merge = a => { if(!a.length) return null; const r = mergeGeometries(a, false); for(const x of a) x.dispose(); r.computeBoundingSphere(); r.computeBoundingBox(); return r; };
 return {opaque: merge(op), glass: merge(gl)};
}

export async function apply(city){
 const t0 = performance.now();
 const {scene} = city;
 const manifest = await fetch(BASE + 'manifest.json').then(r => r.json());
 const loader = new GLTFLoader();
 const names = Object.keys(manifest.assets).filter(n => n !== 'tree_guard');
 const gltfs = {};
 await Promise.all(names.map(async n => { gltfs[n] = await loader.loadAsync(BASE + manifest.assets[n].file); }));

 // ---------- Geometrien je Asset/LOD (Signalgeber zweifach: Achse x und z)
 const variants = [];
 for(const n of names){
  const a = manifest.assets[n];
  const list = n === 'signal_head' ? [['signal_head_x', {signal_red:'sx_red', signal_amber:'sx_amber', signal_green:'sx_green'}], ['signal_head_z', {signal_red:'sz_red', signal_amber:'sz_amber', signal_green:'sz_green'}]]
   : n === 'ped_signal' ? [['ped_signal_x', {ped_hand:'px_hand', ped_walk:'px_walk'}], ['ped_signal_z', {ped_hand:'pz_hand', ped_walk:'pz_walk'}]]
   : [[n, null]];
  for(const [vn, remap] of list){
   const v = {name: vn, asset: n, meta: a, lods: [], wheels: []};
   for(let l=0;l<3;l++){
    const node = gltfs[n].scene.getObjectByName(`${n}_LOD${l}`);
    v.lods.push(bakeNode(node, {remap, opaqueGlass: l >= 1, glow: n === 'bus' ? ['interior_lt', 'seat_bus', 'stanchion', 'interior'] : null}));
    if(a.kind === 'vehicle'){
     const w = gltfs[n].scene.getObjectByName(`${n}_wheel_LOD${l}`);
     v.wheels.push(bakeNode(w, {}).opaque);
    }
   }
   variants.push(v);
  }
 }
 const sum = (k, f) => variants.reduce((s, v) => s + v.lods.concat(v.wheels.map(w => ({opaque: w}))).reduce((t, L) => t + (L[k] ? f(L[k]) : 0), 0), 0);
 const vtx = g => g.attributes.position.count, idx = g => g.index.count;

 // ---------- Materialien und Batches
 const chan = {value: new Float32Array(24)};
 const env = scene.environment || null;
 const opaqueMat = patchMaterial(new THREE.MeshStandardMaterial({vertexColors: true, roughness: .5, metalness: 0, envMap: null}), chan);
 const glassMat = patchMaterial(new THREE.MeshStandardMaterial({vertexColors: true, roughness: .04, metalness: 0, transparent: true, opacity: .58, envMapIntensity: 1.6, depthWrite: false}), chan);

 // ---------- Instanzen sammeln
 const ground = (x, z) => { const h = window.__cityPaving?.heightAt?.(x, z); return h == null ? null : h; };
 const furniture = []; // {variant, matrix, r, color}
 const vehicles = [];   // {g, variant, color, lights, wheelIds, prev}
 const hidden = [];
 const hide = o => { if(o.visible){ o.visible = false; hidden.push(o); } };
 const zeroed = [], ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
 const setZeroed = on => { for(const o of zeroed){ if(on){ o.matrixAutoUpdate = false; o.matrix.copy(ZERO); } else { o.matrixAutoUpdate = true; o.updateMatrix(); } } };
 const vMap = Object.fromEntries(variants.map(v => [v.name, v]));
 const tmpM = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
 const place = (vn, x, y, z, ang, scale = S, color = 0xffffff) => {
  if(!vMap[vn]) return;
  q.setFromAxisAngle(up, ang);
  furniture.push({variant: vMap[vn], matrix: new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q.clone(), new THREE.Vector3(scale, scale, scale)), color});
 };

 // Fahrzeuge: fahrende aus city.cars, geparkte über userData in der Szene
 const groups = [];
 scene.traverse(o => { if(o.isGroup && o.userData.dimensions && o.userData.kind) groups.push(o); });
 const moving = new Map((city.cars || []).map((c, i) => [c.g, {c, i}]));
 for(const g of groups){
  let asset = KIND[g.userData.kind];
  if(!asset) continue;
  let color = 0xc9ccce, lights = 1;
  const mv = moving.get(g);
  if(mv){
   const i = mv.i;
   if(asset === 'taxi') color = TAXI;
   else if(asset !== 'bus') color = [0x303b42, 0x9ca5aa, 0xd9d8ce][i % 3];
  } else {
   const p = PARKED.find(([x, z]) => Math.abs(g.position.x - x) < .6 && Math.abs(g.position.z - z) < .6);
   if(p){ color = p[2]; if(p[3]) asset = p[3]; }
   lights = 0;
  }
  const variant = vMap[asset];
  if(!variant) continue;
  vehicles.push({g, variant, color, lights, moving: !!mv, roll: 0, prev: g.position.clone(), lod: -1, brake: 0, speed: 0});
  // prototype.js instanziert die Fahrzeugteile (InstancedMesh über o.matrixWorld). Gruppe bleibt sichtbar,
  // damit Lichtkegel (lighting.js) und Kontaktschatten weiterlaufen; die Teile werden auf Maßstab 0 gesetzt.
  g.traverse(o => { if(o.isMesh) zeroed.push(o); });
 }

 // Ergänzt: ein geparkter Lieferwagen am Bordstein der Madison Ave (Standort gesetzt, nicht kartiert)
 if(vMap.van){
  const g = new THREE.Object3D(); g.position.set(-5.69 + 5.95, .31, -64); g.rotation.y = Math.PI; g.scale.setScalar(S);
  vehicles.push({g, variant: vMap.van, color: 0xd9dad5, lights: 0, moving: false, roll: 0, prev: g.position.clone(), lod: -1, brake: 0, speed: 0, extra: true});
 }
 // Straßenmöbel an den vorhandenen Standorten
 const streets = window.__cityStreets;
 const sg = scene.getObjectByName('NYC signals and curved street lamps');
 const lenses = [];
 if(sg){
  for(const ch of sg.children){
   if(!ch.isMesh) continue;
   const e = ch.material.emissive?.getHex();
   if([0xc5251c, 0xe4ad1b, 0x11af65].includes(e)) lenses.push(ch.material);
   if(ch.geometry.type !== 'PlaneGeometry') hide(ch);
  }
 }
 const base = .40, bx = -5.69, bz = 3.99;
 const lamps = (streets?.lampPoints || []).filter(p => !p.park);
 const poles = new Map();
 for(const p of lamps){
  const dx = Math.sin(p.angle), dz = Math.cos(p.angle);
  const x = p.x - dx * 3.07 * S, z = p.z - dz * 3.07 * S;
  const key = Math.round(x * 4) + ':' + Math.round(z * 4);
  const dup = poles.has(key); poles.set(key, 1);
  place('streetlight', x, p.y - 8.64 * S, z, p.angle, dup ? S * 1.002 : S);
 }
 if(sg){
  for(const sx of [-1, 1]) for(const sz of [-1, 1]){
   const x = bx + sx * 8.15, z = bz + sz * 9.85;
   const ax = -sx * 4.8, az = -sz * 3.8;
   place('signal_mast', x, base, z, Math.atan2(ax, az));
   place('signal_head_x', x + ax * S, base + 5.42 * S, z + az * S, sx > 0 ? Math.PI / 2 : -Math.PI / 2);
   const fz = sz > 0 ? 1 : -1, fx = sx > 0 ? 1 : -1;
   place('signal_head_z', x, base + 4.65 * S, z + fz * .27, sz > 0 ? 0 : Math.PI);
   place('ped_signal_z', x, base + 2.6 * S, z + fz * .24, sz > 0 ? 0 : Math.PI);
   place('ped_signal_x', x + fx * .24, base + 2.6 * S, z, sx > 0 ? Math.PI / 2 : -Math.PI / 2);
  }
  const fur = (vn, x, z, ang, color) => { const y = ground(x, z); if(y != null) place(vn, x, y, z, ang, S, color); };
  for(const [x, side] of [[-54, -1], [27, 1], [-28, 1], [57, -1]]) fur('hydrant', x, bz + side * 9.72, side > 0 ? Math.PI : 0);
  for(const [x, side] of [[-62, 1], [-31, -1], [20, -1], [44, 1]]) fur('litter_basket', x, bz + side * 9.86, 0);
  for(const [z, side] of [[-30, -1], [-55, 1]]) fur('litter_basket', bx + side * 7.85, z, 0);
  // Ergänzt (Standorte gesetzt, nicht kartiert): Haltestelle am Busstreifen, Parkautomaten, Zeitungsboxen, Poller, Fahrradbügel
  fur('bus_stop_sign', 16, bz + 9.9, -Math.PI / 2);
  for(const [x, side] of [[-47, 1], [34, 1], [-21, -1], [51, -1], [-80, -1], [80, 1]]) fur('muni_meter', x, bz + side * 9.95, side > 0 ? 0 : Math.PI);
  [[0xa8342b], [0x2b4f8f], [0xc49a2a]].forEach(([c], i) => fur('newsbox', bx + 10.6 + i * .5, bz - 10.7, Math.PI, c));
  for(let i = 0; i < 5; i++) fur('bollard', 60 + i * 1.15, bz - 10.6, 0);
  for(let i = 0; i < 3; i++) fur('bike_rack', 28 + i * 1.5, bz - 10.55, 0);
 }

 // Parkleuchten (park.js): Glas ausblenden, die Leuchten-Dreiecke aus dem zusammengefassten Gusseisen-Netz per Index ausmaskieren
 const swapped = [];
 {
  let pg = null; const irons = [];
  scene.traverse(o => { if(!o.isMesh || !o.userData.parkAsset) return; if(o.material.name === 'Park lamp') pg = o; else if(o.material.color?.getHex() === 0x303b36) irons.push(o); });
  if(pg){
   const p = pg.geometry.attributes.position, cl = new Map();
   for(let i = 0; i < p.count; i++){ const k = Math.round(p.getX(i) / 2) + ':' + Math.round(p.getZ(i) / 2); let c = cl.get(k); if(!c) cl.set(k, c = {x: 0, z: 0, n: 0, y: 1e9}); c.x += p.getX(i); c.z += p.getZ(i); c.n++; c.y = Math.min(c.y, p.getY(i)); }
   const lampsP = [...cl.values()].map(c => ({x: c.x / c.n, z: c.z / c.n, y: c.y - 3.19}));
   for(const l of lampsP) place('ped_lamp', l.x, l.y, l.z, 0, S);
   hide(pg);
   for(const o of irons){
    const g = o.geometry, q = g.attributes.position; if(g.index) continue;
    const keep = [];
    for(let t = 0; t < q.count; t += 3){
     let lamp = true;
     for(let k = 0; k < 3 && lamp; k++){ const x = q.getX(t + k), y = q.getY(t + k), z = q.getZ(t + k); lamp = y > .2 && lampsP.some(l => (x - l.x) ** 2 + (z - l.z) ** 2 < .1); }
     if(!lamp) keep.push(t, t + 1, t + 2);
    }
    if(keep.length === q.count) continue;
    const m = new THREE.BufferGeometry(); for(const k in g.attributes) m.setAttribute(k, g.attributes[k]); m.setIndex(keep); m.boundingSphere = g.boundingSphere; m.boundingBox = g.boundingBox;
    swapped.push({o, orig: g, masked: m}); o.geometry = m;
   }
  }
 }

 // ---------- Batches anlegen
 const nVehInst = vehicles.length, nWheel = vehicles.reduce((s, v) => s + v.variant.meta.wheels.length, 0);
 const maxInst = furniture.length + nVehInst + nWheel + 4;
 const ov = sum('opaque', vtx), oi = sum('opaque', idx), gv = sum('glass', vtx), gi = sum('glass', idx);
 const opaque = new THREE.BatchedMesh(maxInst, ov, oi, opaqueMat);
 const glass = new THREE.BatchedMesh(maxInst, Math.max(3, gv), Math.max(3, gi), glassMat);
 // Kein Culling/Sortieren je Instanz: das lädt in three 0.187 jedes Bild die Indirekt-Textur neu und kostete gemessen ~1 ms GPU (Übersicht, DPR 2);
 // die LOD-Wahl hält die Dreieckszahl klein, auch ohne Culling.
 for(const b of [opaque, glass]){ b.frustumCulled = false; b.perObjectFrustumCulled = false; b.sortObjects = false; b.raycast = () => {}; b.name = 'look-props-' + (b === glass ? 'glass' : 'opaque'); b.userData.lookProps = true; }
 opaque.castShadow = true; opaque.receiveShadow = true; glass.receiveShadow = false;
 for(const v of variants){
  v.gid = v.lods.map(L => ({o: L.opaque ? opaque.addGeometry(L.opaque) : -1, g: L.glass ? glass.addGeometry(L.glass) : -1}));
  v.wid = v.wheels.map(w => opaque.addGeometry(w));
  v.radius = v.lods[0].opaque.boundingSphere.radius;
 }
 const col = new THREE.Color();
 const setCol = (b, id, hex, a = 1) => { col.setHex(hex); b.setColorAt(id, new THREE.Vector4(col.r, col.g, col.b, a)); };
 const addInst = (v, lod, m, hex, a) => {
  const ids = {o: -1, g: -1};
  for(const k of ['o', 'g']){
   const b = k === 'o' ? opaque : glass;
   // Instanz in jedem Batch anlegen, in dem irgendeine LOD-Stufe Geometrie hat
   const any = v.gid.find(x => x[k] >= 0);
   if(!any) continue;
   ids[k] = b.addInstance(v.gid[lod][k] >= 0 ? v.gid[lod][k] : any[k]);
   b.setMatrixAt(ids[k], m); setCol(b, ids[k], hex, a);
   if(v.gid[lod][k] < 0) b.setVisibleAt(ids[k], false);
  }
  return ids;
 };
 for(const f of furniture){ f.ids = addInst(f.variant, 1, f.matrix, f.color, 1); f.lod = 1; f.center = new THREE.Vector3().setFromMatrixPosition(f.matrix); f.r = f.variant.radius * S; }
 for(const v of vehicles){
  v.g.updateMatrixWorld(true);
  v.ids = addInst(v.variant, 2, v.g.matrixWorld, v.color, v.lights); v.lod = 2;
  v.wheelIds = v.variant.meta.wheels.map(() => { const id = opaque.addInstance(v.variant.wid[2]); setCol(opaque, id, 0xffffff, 1); return id; });
  v.r = v.variant.radius * S;
 }
 scene.add(opaque, glass);
 setZeroed(true);

 // ---------- Laufzeit: LOD nach Bildgröße, Fahrzeuglage, Räder, Lichter
 const wm = new THREE.Matrix4(), rx = new THREE.Matrix4(), flip = new THREE.Matrix4().makeRotationY(Math.PI), tr = new THREE.Matrix4(), fwd = new THREE.Vector3(), d = new THREE.Vector3(), cp = new THREE.Vector3();
 let lastFrame = -1, enabled = true, lodCounts = [0, 0, 0];
 const pxSize = (cam, center, r, H) => {
  if(cam.isOrthographicCamera) return r * H / ((cam.top - cam.bottom) / cam.zoom);
  const dist = Math.max(.1, cp.distanceTo(center));
  return r / (dist * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2)) * H / 2;
 };
 // Schwellen in CSS-Pixeln (Bildradius), unabhängig von der Pixeldichte
 const pickLod = px => px > 170 ? 0 : px > 48 ? 1 : 2;
 const setLod = (v, ids, lod) => {
  for(const k of ['o', 'g']){
   if(ids[k] < 0) continue;
   const b = k === 'o' ? opaque : glass, gid = v.gid[lod][k];
   if(gid >= 0){ b.setGeometryIdAt(ids[k], gid); b.setVisibleAt(ids[k], true); } else b.setVisibleAt(ids[k], false);
  }
 };
 const H = () => city.renderer.domElement.height / city.renderer.getPixelRatio();
 function update(cam){
  const night = window.__cityTime?.night ?? 0;
  const c = chan.value;
  c[CH.headlight] = .25 + night * 5.5; c[CH.drl] = .9 + night * 1.5; c[CH.taillight] = .15 + night * 1.25; c[CH.indicator] = .02 + night * .18;
  c[CH.reverse] = 0; c[CH.interior_light] = .05 + night * 1.6; c[CH.dest_sign] = 1.1 + night * 1.0; c[CH.lamp_emitter] = .03 + night * 7;
  c[CH.taxi_light] = .35 + night * 2.2; c[CH.screen] = .5 + night * .6; c[CH.interior_glow] = night * .75;
  glassMat.opacity = .58 - night * .22;
  if(lenses.length >= 6){
   for(let i = 0; i < 6; i++){ const on = lenses[i].emissiveIntensity > .5; c[CH.sx_red + i] = on ? 3.2 + night * 1.5 : .02; }
   const xg = lenses[2].emissiveIntensity > .5, zg = lenses[5].emissiveIntensity > .5;
   c[CH.px_hand] = xg ? .02 : 2.4; c[CH.px_walk] = xg ? 2.6 : .02; c[CH.pz_hand] = zg ? .02 : 2.4; c[CH.pz_walk] = zg ? 2.6 : .02;
  } else { c[CH.sx_green] = c[CH.sz_red] = 3; c[CH.px_hand] = c[CH.pz_hand] = 2.4; }
  cam.getWorldPosition(cp);
  const h = H();
  lodCounts = [0, 0, 0];
  for(const f of furniture){
   const lod = pickLod(pxSize(cam, f.center, f.r, h));
   if(lod !== f.lod){ setLod(f.variant, f.ids, lod); f.lod = lod; }
   lodCounts[lod]++;
  }
  for(const v of vehicles){
   const g = v.g;
   g.updateMatrix(); if(g.parent && g.parent !== scene) g.updateMatrixWorld(true); const M = g.parent && g.parent !== scene ? g.matrixWorld : g.matrix;
   const vis = g.visible;
   const lod = pickLod(pxSize(cam, g.position, v.r, h));
   if(lod !== v.lod){ setLod(v.variant, v.ids, lod); for(const id of v.wheelIds) opaque.setGeometryIdAt(id, v.variant.wid[lod]); v.lod = lod; }
   lodCounts[lod]++;
   // Rollen: Strecke entlang der Fahrzeugachse
   fwd.set(0, 0, 1).applyQuaternion(g.quaternion);
   d.subVectors(g.position, v.prev);
   const step = d.dot(fwd);
   if(Math.abs(step) < 20){ v.roll += step / (v.variant.meta.wheel.radius * S); v.speed = v.speed * .8 + Math.abs(step) * .2; }
   v.prev.copy(g.position);
   const brake = v.moving && v.speed < .004 ? 2 : 1;
   if(brake !== v.brake){ v.brake = brake; const a = v.lights ? brake : 0; for(const k of ['o', 'g']) if(v.ids[k] >= 0){ const b = k === 'o' ? opaque : glass; setCol(b, v.ids[k], v.color, a); } }
   for(const k of ['o', 'g']) if(v.ids[k] >= 0){ const b = k === 'o' ? opaque : glass; b.setMatrixAt(v.ids[k], M); if(!vis) b.setVisibleAt(v.ids[k], false); }
   rx.makeRotationX(v.roll);
   v.variant.meta.wheels.forEach((w, i) => {
    tr.makeTranslation(w[0], w[1], w[2]);
    wm.multiplyMatrices(M, tr).multiply(rx); if(w[3] < 0) wm.multiply(flip);
    opaque.setMatrixAt(v.wheelIds[i], wm);
   });
  }
 }
 const prevHook = scene.onBeforeRender;
 scene.onBeforeRender = function(renderer, sc, cam, ...rest){
  if(prevHook) prevHook.call(this, renderer, sc, cam, ...rest);
  if(!enabled) return;
  const fr = renderer.info.render.frame;
  if(fr === lastFrame) return; lastFrame = fr;
  try{ update(cam); }catch(e){ console.error('[look:props]', e); enabled = false; }
 };

 const tri = L => (L.opaque ? L.opaque.index.count / 3 : 0) + (L.glass ? L.glass.index.count / 3 : 0);
 const stats = {
  loadMs: Math.round(performance.now() - t0),
  assets: Object.fromEntries(variants.map(v => [v.name, v.lods.map((L, i) => tri(L) + (v.wheels[i] ? v.meta.wheels.length * v.wheels[i].index.count / 3 : 0))])),
  instances: {vehicles: vehicles.length, wheels: nWheel, furniture: furniture.length,
   byAsset: [...vehicles.map(v => v.variant.name), ...furniture.map(f => f.variant.name)].reduce((o, n) => (o[n] = (o[n] || 0) + 1, o), {})},
  hiddenOriginals: hidden.length, zeroedVehicleParts: zeroed.length, parkLampMasks: swapped.length, signalLenses: lenses.length, drawCalls: 2, envMap: !!env,
  get lod(){ return lodCounts.slice(); },
  bytes: Object.values(manifest.assets).reduce((s, a) => s + (a.bytes || 0), 0),
 };
 window.__lookProps = {stats, opaque, glass, vehicles, furniture};
 function setEnabled(on){
  enabled = !!on; opaque.visible = glass.visible = enabled;
  for(const o of hidden) o.visible = !enabled;
  setZeroed(enabled);
  for(const w of swapped) w.o.geometry = enabled ? w.masked : w.orig;
 }
 function dispose(){
  setEnabled(false);
  scene.onBeforeRender = prevHook || function(){};
  for(const w of swapped) w.masked.setIndex(null);
  scene.remove(opaque, glass); opaque.dispose(); glass.dispose(); opaqueMat.dispose(); glassMat.dispose();
  for(const v of variants){ for(const L of v.lods){ L.opaque?.dispose(); L.glass?.dispose(); } for(const w of v.wheels) w.dispose(); }
 }
 return {stats, setEnabled, dispose};
}
