// Look-Paket nick: geriggter Nick Cave aus Blender (public/city/look/nick/nick.glb) ersetzt die prozedurale Figur.
// Additiv: die prozedurale Figur bleibt Steuerung, Kamera, Physik und Kontaktschatten; nur ihre Meshes werden versteckt.
// Clips am Ort; Wiedergabe phasengekoppelt an die tatsaechlich zurueckgelegte Strecke (keine rutschenden Fuesse).
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const BASE = '/city/look/nick/';
const ROOT_NAME = 'Nick Cave · playable character';
const GUITAR_NAME = 'Six-string acoustic guitar';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const approach = (v, t, rate, dt) => v + (t - v) * (1 - Math.exp(-rate * dt));
const LOCO = ['Walk', 'Run', 'StrafeLeft', 'StrafeRight'];

// Prozedurale Gitarre zu einem Mesh mit Vertexfarben zusammenfassen (1 Draw Call statt ~40)
function mergeGuitar(group) {
  group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert(), m = new THREE.Matrix4(), parts = [];
  group.traverse(o => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    m.multiplyMatrices(inv, o.matrixWorld);
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    g.applyMatrix4(m);
    const c = (Array.isArray(o.material) ? o.material[0] : o.material)?.color || new THREE.Color(0x777777);
    const n = g.attributes.position.count, col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    parts.push(g);
  });
  const geo = mergeGeometries(parts, false);
  for (const g of parts) g.dispose();
  const mat = new THREE.MeshStandardMaterial({vertexColors: true, roughness: .55, metalness: .05});
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'Look · Nick Gitarre';
  return mesh;
}

// Hoehe der prozeduralen Figur (ohne Gitarre) im Weltmassstab und Lage der Sohlen relativ zum Wurzelpunkt
function measureProcedural(root, guitar) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), m = new THREE.Matrix4(), box = new THREE.Box3(), b = new THREE.Box3();
  root.traverse(o => {
    if (!o.isMesh || !o.geometry) return;
    for (let p = o; p && p !== root; p = p.parent) if (p === guitar) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    m.multiplyMatrices(inv, o.matrixWorld);
    b.copy(o.geometry.boundingBox).applyMatrix4(m);
    box.union(b);
  });
  return {heightLocal: box.max.y - box.min.y, minY: box.min.y, scale: root.scale.y, height: (box.max.y - box.min.y) * root.scale.y};
}

export async function apply(city, options = {}) {
  const {scene, renderer} = city, q = new URLSearchParams(location.search);
  const player = window.__cityNick, root = player && scene.getObjectByName(ROOT_NAME);
  if (!player || !root) return {stats: {error: 'Nick-Figur nicht gefunden'}, setEnabled() {}, dispose() {}};
  const t0 = performance.now();
  const FILE = q.get('nickFile') || 'nick-v17.glb';
  const MANIFEST = {'nick-v17.glb': 'manifest-v17.json', 'nick-meshy.glb': 'manifest-meshy.json'}[FILE] || 'manifest.json';
  const [manifest, gltf] = await Promise.all([
    fetch(BASE + MANIFEST).then(r => r.json()),
    new GLTFLoader().loadAsync(BASE + FILE),
  ]);
  const loadMs = performance.now() - t0;
  const guitarSrc = root.getObjectByName(GUITAR_NAME);
  const proc = measureProcedural(root, guitarSrc);

  // ---------- Modell ----------
  const model = gltf.scene;
  const lods = [[], [], []];
  const tris = [0, 0, 0];
  model.traverse(o => {
    if (!o.isMesh) return;
    const k = Number((/Nick_LOD(\d)/.exec(o.name) || [])[1]);
    if (!(k >= 0 && k <= 2)) return;
    lods[k].push(o);
    tris[k] += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
    o.frustumCulled = false;
    o.castShadow = false;
    o.receiveShadow = true;
  });
  // Haar: anisotrope Glanzlinie entlang der Kaemmrichtung (UV v), gemeinsames Material fuer alle Stufen
  let hairMat = null;
  for (const lst of lods) for (const o of lst) {
    if (!/Hair/.test(o.name)) continue;
    if (!hairMat) {
      const s = o.material;
      hairMat = new THREE.MeshPhysicalMaterial({
        name: 'Nick_Hair_Aniso', map: s.map, normalMap: s.normalMap, normalScale: s.normalScale?.clone() || new THREE.Vector2(1, 1),
        roughnessMap: s.roughnessMap, aoMap: s.aoMap, roughness: 1, metalness: 0, anisotropy: .4, anisotropyRotation: Math.PI / 2,
        specularIntensity: .45, color: new THREE.Color(.8, .8, .8),
      });
      s.dispose();
    }
    o.material = hairMat;
  }
  // Groesse: gemessene Hoehe der heutigen Figur (Sohle bis Scheitel, ohne Gitarre)
  const lod0Box = new THREE.Box3();
  for (const o of lods[0]) lod0Box.union(new THREE.Box3().setFromObject(o));
  const modelHeight = lod0Box.max.y - lod0Box.min.y;
  const scale = (options.height || proc.height) / modelHeight;
  const group = new THREE.Group();
  group.name = 'Look · Nick Cave (Blender-Rig)';
  group.userData.look = 'nick';
  group.add(model);
  group.scale.setScalar(scale);
  group.visible = false;
  scene.add(group);

  // ---------- Stoff matt: kein weisser Sheen aus dem Export, Gesichtsfurchen der Normalmap abmildern ----------
  for (const L of lods) for (const o of L) {
    const m = o.material; if (!m) continue;
    if (manifest.material?.body && /Body/.test(o.name)) { if ('sheen' in m) m.sheen = manifest.material.body.sheen ?? 0; if (manifest.material.body.roughness != null) m.roughness = manifest.material.body.roughness; }
    if (manifest.material?.head && /Head/.test(o.name)) { if (m.normalScale) m.normalScale.setScalar(manifest.material.head.normalScale ?? 1); if (manifest.material.head.roughness != null) m.roughness = manifest.material.head.roughness; }
    m.needsUpdate = true;
  }

  // ---------- Gitarre am Rueckenknochen ----------
  let guitarMesh = null;
  const guitarBone = model.getObjectByName(manifest.bones?.guitar || 'guitar');
  // Neue Fassung: Gitarre und Gurt stecken als Nick_Guitar/Nick_Strap im GLB (am Ruecken geskinnt) -> keine prozedurale Gitarre
  const ownGuitar = ['Nick_Guitar', 'Nick_Strap'].map(n => model.getObjectByName(n)).filter(Boolean);
  for (const o of ownGuitar) o.traverse(m => { if (m.isMesh) { m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; } });
  if (guitarSrc && guitarBone && !ownGuitar.length && manifest.guitar !== false) {
    guitarMesh = mergeGuitar(guitarSrc);
    group.updateMatrixWorld(true);
    const k = modelHeight / proc.heightLocal; // Modellmeter je Einheit der prozeduralen Figur
    // Hoehe/seitlich wie heute, Tiefe am eigenen Ruecken (Knochen liegt 17,5 cm hinter der Mittelachse)
    guitarMesh.position.set(guitarSrc.position.x * k, (guitarSrc.position.y - proc.minY) * k, guitarBone.getWorldPosition(new THREE.Vector3()).applyMatrix4(new THREE.Matrix4().copy(model.matrixWorld).invert()).z + .02);
    guitarMesh.rotation.copy(guitarSrc.rotation);
    guitarMesh.scale.setScalar(k);
    model.add(guitarMesh);
    group.updateMatrixWorld(true);
    if (manifest.guitarOnBack) {
      // Meshy-Skelett: Rueckenknochen liegt mitten im Koerper. Gitarre hinter die gemessene Rueckenflaeche (Brusthoehe) schieben.
      const inv = new THREE.Matrix4().copy(model.matrixWorld).invert(), v = new THREE.Vector3(), M = new THREE.Matrix4();
      const pts = [];
      for (const o of lods[0]) {
        if (!/Body/.test(o.name)) continue;
        // Skinned: Ruhelage-Positionen sind schon Modellmeter (die 0,01-Skalierung des Armatures heben die Bind-Matrizen auf)
        const pos = o.geometry.attributes.position;
        for (let i = 0; i < pos.count; i += 5) pts.push(v.fromBufferAttribute(pos, i).clone());
      }
      let y0 = Infinity, y1 = -Infinity; for (const p of pts) { y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
      let backZ = Infinity;
      for (const p of pts) { const t = (p.y - y0) / (y1 - y0); if (t > .45 && t < .8 && Math.abs(p.x) < .2) backZ = Math.min(backZ, p.z); }
      const gb = new THREE.Box3().setFromObject(guitarMesh).applyMatrix4(inv);
      guitarMesh.position.z += (backZ - .015) - gb.max.z;
      guitarMesh.position.x *= manifest.guitarOnBack.x ?? 1;
      group.updateMatrixWorld(true);
      guitarMesh.userData.backZ = +backZ.toFixed(3);
    }
    guitarBone.attach(guitarMesh);
    guitarMesh.frustumCulled = false;
    guitarMesh.castShadow = false;
    guitarMesh.receiveShadow = true;
  }

  // ---------- Animation ----------
  const mixer = new THREE.AnimationMixer(model);
  const PF = manifest.poseFix;
  // [Knochen, Winkel um Vorwaertsachse Z, Winkel um Seitenachse X (negativ = Arm nach vorn)]
  let poseFix = null;
  function buildPoseFix(F) {
    if (!F) return null;
    const aL = F.armLeft ?? F.arm, aR = F.armRight ?? F.arm, fL = F.forwardLeft ?? F.forward ?? 0, fR = F.forwardRight ?? F.forward ?? 0;
    return [['LeftShoulder', -F.shoulder, 0], ['RightShoulder', F.shoulder, 0], ['LeftArm', -aL, -fL], ['RightArm', aR, -fR]]
      .map(([n, a, f]) => [model.getObjectByName(n), a, f]).filter(([b, a, f]) => b && (a || f));
  }
  poseFix = buildPoseFix(PF);
  // Arme haengen lassen: Ober- und Unterarm auf Zielrichtungen ausrichten (Modellraum: +X links, +Z vorn)
  let AH = manifest.armHang;
  const mkAim = () => AH ? [
    ['LeftArm', 'LeftForeArm', [AH.upperOut, -1, AH.upperFwd]], ['LeftForeArm', 'LeftHand', [AH.foreOut, -1, AH.foreFwd]],
    ['RightArm', 'RightForeArm', [-AH.upperOut, -1, AH.upperFwd]], ['RightForeArm', 'RightHand', [-AH.foreOut, -1, AH.foreFwd]],
  ].map(([b, c, t]) => [model.getObjectByName(b), model.getObjectByName(c), new THREE.Vector3(...t).normalize()]).filter(([b, c]) => b && c) : null;
  let armAim = mkAim();
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _t = new THREE.Vector3(), _qi = new THREE.Quaternion(), _qd = new THREE.Quaternion();
  const _pq = new THREE.Quaternion(), _mq = new THREE.Quaternion(), _qa = new THREE.Quaternion(), _ax = new THREE.Vector3();
  const acts = {};
  for (const clip of gltf.animations) {
    const a = mixer.clipAction(clip);
    a.play(); a.paused = true; a.setEffectiveWeight(0); a.setEffectiveTimeScale(1);
    acts[clip.name] = {action: a, duration: clip.duration, meta: manifest.clips?.[clip.name] || {}, w: 0};
  }
  const has = n => !!acts[n];
  // Mittlere Schulterhaltung aus dem Gehclip; im Stand werden die Schultern dorthin gelegt (Idle zieht sie hoch)
  const shoulderRest = [];
  for (const n of (manifest.idleShoulders ? ['LeftShoulder', 'RightShoulder'] : [])) {
    const bone = model.getObjectByName(n), tr = gltf.animations.find(c => c.name === manifest.idleShoulders.from)?.tracks.find(t => t.name === n + '.quaternion');
    if (!bone || !tr) continue;
    const q = new THREE.Quaternion(), acc = new THREE.Vector4(), first = new THREE.Quaternion().fromArray(tr.values, 0);
    for (let i = 0; i < tr.values.length; i += 4) { q.fromArray(tr.values, i); const sg = q.dot(first) < 0 ? -1 : 1; acc.x += q.x * sg; acc.y += q.y * sg; acc.z += q.z * sg; acc.w += q.w * sg; }
    shoulderRest.push([bone, new THREE.Quaternion(acc.x, acc.y, acc.z, acc.w).normalize()]);
  }
  if (has('Idle')) acts.Idle.w = 1;
  const jumpMeta = manifest.clips?.Jump || {};
  const LE = jumpMeta.launchEnd ?? .08, LS = jumpMeta.landStart ?? .62;
  const AIRTIME = 2 * 3.45 / 9.81; // Sprungimpuls und Schwerkraft der Strassenfigur

  // ---------- Hinsetzen (Taste C an einer Bank, neben jemandem, der dort sitzt) ----------
  const SIT = manifest.sit || {down: 'Stand_to_Sit_Transition_M', idle: 'Chair_Sit_Idle_M', clap: 'Sitting_Clap', up: 'Sit_to_Stand_Transition_M', hips: .65, seatBelowHips: .1, back: .38};
  const ONCE = SIT.mode === 'once'; // ein Clip: vorwaerts hinsetzen, letzte Pose halten, rueckwaerts aufstehen
  const canSit = has(SIT.down) && has(SIT.idle) && has(SIT.up);
  const _ray = new THREE.Raycaster(), _down = new THREE.Vector3(0, -1, 0), _o = new THREE.Vector3();
  // Sitzflaeche unter einem Punkt finden (hoechster Treffer zwischen Knie- und Brusthoehe, ohne Figuren)
  function seatTopAt(x, z, ground) {
    _ray.set(_o.set(x, ground + 1.2, z), _down); _ray.far = 1.2;
    let top = null;
    for (const h of _ray.intersectObjects(scene.children, true)) {
      let fig = false; for (let p = h.object; p; p = p.parent) if (p === group || p === root || p.userData?.look === 'people' || p.userData?.socialFigure) { fig = true; break; }
      if (fig || h.object.isSkinnedMesh || h.object.isSprite) continue;
      const y = h.point.y - ground;
      if (y > .5 && y < .9) return null; // Armlehne oder Bankende: dort nicht hinsetzen
      if (y > .3 && y <= .5) top = top == null ? h.point.y : Math.max(top, h.point.y);
    }
    return top;
  }
  const sit = {state: 'off', t: 0, w: 0, seat: null, anchor: null, blend: 0, clapAt: 0, tried: null};
  function seats() {
    const P = window.__look?.people?.people || [];
    return P.filter(p => p.seated && p.g.visible).map(p => ({
      x: p.g.position.x, z: p.g.position.z, rot: p.g.rotation.y,
      y: p.g.position.y + (p.hipLocal || .88) * p.g.scale.y,
    }));
  }
  function findSeat() {
    const all = seats(); let best = null, bd = 2.6;
    for (const s of all) {
      const c = Math.cos(s.rot), sn = Math.sin(s.rot);
      for (const side of [1, -1]) {
        const x = s.x + c * .62 * side, z = s.z - sn * .62 * side;
        if (all.some(o => o !== s && Math.hypot(o.x - x, o.z - z) < .45)) continue; // Platz schon belegt
        if (ONCE) { // nur dort, wo wirklich Sitzbrett ist (nicht hinter dem Bankende)
          const g0 = root.userData.walkGround != null ? root.userData.walkGround - .006 : root.position.y, e = (SIT.benchFront ?? .2775) - .15;
          if (seatTopAt(x + Math.sin(s.rot) * e, z + Math.cos(s.rot) * e, g0) == null) continue;
        }
        const d = Math.hypot(x - root.position.x, z - root.position.z);
        if (d < bd) { bd = d; best = {hx: x, hz: z, rot: s.rot, y: s.y}; }
      }
    }
    sit.tried = {seats: all.length, found: !!best, dist: best ? +bd.toFixed(2) : null};
    return best;
  }
  // Alle Parkbaenke aus der zusammengefassten Holzgeometrie (park.js: Bretter je Bank 1,88 m, Sitz y .60, Lehne y .82-1,17)
  let benchList = null;
  function benches() {
    if (benchList) return benchList;
    const slats = [], v = new THREE.Vector3(), c = new THREE.Vector3();
    scene.traverse(o => {
      if (!o.isMesh || o.isSkinnedMesh || !o.material?.color || o.material.color.getHex() !== (SIT.woodColor ?? 0x584c39)) return;
      const pos = o.geometry.attributes.position, idx = o.geometry.index; if (!pos) return;
      o.updateWorldMatrix(true, false);
      // zusammenhaengende Teile (je ein Brett) ueber die Dreiecke finden
      const par = new Int32Array(pos.count).map((_, i) => i), find = i => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; };
      const nT = idx ? idx.count : pos.count;
      for (let t = 0; t < nT; t += 3) { const A = idx ? idx.getX(t) : t; for (let k = 1; k < 3; k++) { const B = find(idx ? idx.getX(t + k) : t + k), R = find(A); if (B !== R) par[B] = R; } }
      const weld = new Map(); // Wuerfelflaechen teilen keine Eckpunkte: gleiche Lage verbinden
      for (let i = 0; i < pos.count; i++) { const key = Math.round(pos.getX(i) * 1e4) + ',' + Math.round(pos.getY(i) * 1e4) + ',' + Math.round(pos.getZ(i) * 1e4); const j = weld.get(key); if (j == null) weld.set(key, i); else { const A = find(i), B = find(j); if (A !== B) par[A] = B; } }
      const parts = new Map(); for (let i = 0; i < pos.count; i++) { const r = find(i); if (!parts.has(r)) parts.set(r, []); parts.get(r).push(i); }
      for (const ids of parts.values()) {
        if (ids.length < 8 || ids.length > 48) continue;
        const P = []; c.set(0, 0, 0);
        for (const i of ids) { const q = v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld).clone(); P.push(q); c.add(q); }
        c.multiplyScalar(1 / P.length);
        let far = P[0]; for (const p of P) if (p.distanceToSquared(c) > far.distanceToSquared(c)) far = p;
        const ax = new THREE.Vector3(far.x - c.x, 0, far.z - c.z).normalize();
        let lo = Infinity, hi = -Infinity, top = -Infinity; for (const p of P) { const d = (p.x - c.x) * ax.x + (p.z - c.z) * ax.z; lo = Math.min(lo, d); hi = Math.max(hi, d); top = Math.max(top, p.y); }
        if (Math.abs(hi - lo - 1.88) < .06) slats.push({c: c.clone(), ax, top});
      }
    });
    const seat = slats.filter(q => q.c.y > .5 && q.c.y < .7), back = slats.filter(q => q.c.y > .78 && q.c.y < 1.25), used = new Set(), out = [];
    for (const q of seat) {
      if (used.has(q)) continue;
      const grp = seat.filter(r => !used.has(r) && r.c.distanceTo(q.c) < .5); grp.forEach(r => used.add(r));
      const cs = grp.reduce((a, r) => a.add(r.c), new THREE.Vector3()).multiplyScalar(1 / grp.length);
      const bk = back.filter(r => Math.hypot(r.c.x - cs.x, r.c.z - cs.z) < .6);
      if (grp.length < 3 || !bk.length) continue;
      const cb = bk.reduce((a, r) => a.add(r.c), new THREE.Vector3()).multiplyScalar(1 / bk.length);
      const f = new THREE.Vector3(cs.x - cb.x, 0, cs.z - cb.z).normalize();
      const front = (SIT.benchFront ?? .2775) - .012; // mittlere Brettlage liegt 1,2 cm vor der Bankmitte
      out.push({x: cs.x + f.x * front, z: cs.z + f.z * front, top: Math.max(...grp.map(r => r.top)), rot: Math.atan2(f.x, f.z), ax: q.ax, f});
    }
    benchList = out;
    return out;
  }
  // Freien Platz auf der naechsten Bank (Sitzkante) suchen; belegte Plaetze und Armlehnen meiden
  function findBenchSeat(maxDist = SIT.reach ?? 2.2) {
    const P = window.__look?.people?.people || [], taken = P.filter(p => p.seated && p.g.visible).map(p => p.g.position);
    let best = null, bd = maxDist;
    for (const b of benches()) {
      if (Math.hypot(b.x - root.position.x, b.z - root.position.z) > maxDist + 1) continue;
      for (const t of [-.5, -.25, 0, .25, .5]) {
        const x = b.x + b.ax.x * t, z = b.z + b.ax.z * t;
        if (taken.some(q => Math.hypot(q.x - (x - b.f.x * .27), q.z - (z - b.f.z * .27)) < .5)) continue;
        const d = Math.hypot(x - root.position.x, z - root.position.z);
        if (d < bd) { bd = d; best = {edgeX: x, edgeZ: z, top: b.top, rot: b.rot}; }
      }
    }
    sit.tried = {benches: benches().length, found: !!best, dist: best ? +bd.toFixed(2) : null};
    return best;
  }
  function seatPoseOnce(seat) {
    if (seat.edgeX != null) { // Bank direkt: Ursprung des Clips 0,155 m vor der Sitzkante, Fuesse am Boden
      const ground = root.userData.walkGround != null ? root.userData.walkGround - .006 : root.position.y, fx = Math.sin(seat.rot), fz = Math.cos(seat.rot), d = -SIT.seatFront * scale;
      return {x: seat.edgeX + fx * d, y: ground + .003, z: seat.edgeZ + fz * d, rot: seat.rot, seatTop: +seat.top.toFixed(3), ground: +ground.toFixed(3), gap: +((seat.top - ground) - SIT.seatHeight * scale).toFixed(3)};
    }
    // Bankmasse aus park.js: Sitzbretter reichen bis 0,2775 m vor die Bankmitte (dort sitzen die Stadtfiguren)
    const fx = Math.sin(seat.rot), fz = Math.cos(seat.rot), s = scale;
    const ground = root.userData.walkGround != null ? root.userData.walkGround - .006 : root.position.y;
    const edge = SIT.benchFront ?? .2775;
    const top = seatTopAt(seat.hx + fx * (edge - .15), seat.hz + fz * (edge - .15), ground);
    if (top == null) return null;
    // Clip-Ursprung liegt seatFront (0,155 m) vor der Sitzkante; Sitzhoehe im Clip seatHeight (0,48 m)
    const yFeet = ground + .003, ySeat = top - SIT.seatHeight * s;
    const y = SIT.align === 'seat' ? ySeat : yFeet;
    const d = edge + (-SIT.seatFront) * s;
    return {x: seat.hx + fx * d, y, z: seat.hz + fz * d, rot: seat.rot, seatTop: +top.toFixed(3), ground: +ground.toFixed(3), gap: +((top - ground) - SIT.seatHeight * s).toFixed(3)};
  }
  function seatPose(seat) {
    if (ONCE) return seatPoseOnce(seat);
    // Hueften auf den Sitzpunkt, Fuesse vor der Bank; Hoehe so, dass das Becken auf der Sitzflaeche liegt
    const back = SIT.back * scale, fx = Math.sin(seat.rot), fz = Math.cos(seat.rot);
    const ground = root.userData.walkGround != null ? root.userData.walkGround - .006 : root.position.y;
    const lift = clamp(seat.y - (SIT.hips - SIT.seatBelowHips) * scale - ground, -.05, .2);
    return {x: seat.hx + fx * back, y: ground + lift + .003, z: seat.hz + fz * back, rot: seat.rot};
  }
  function toggleSit(any = false) {
    if (!canSit || !enabled) return false;
    if (sit.state === 'off') {
      const seat = ONCE ? findBenchSeat() : findSeat(); if (!seat) return false;
      const pose = seatPose(seat); if (!pose) { sit.tried = {...sit.tried, noSeatSurface: true}; return; }
      sit.seat = seat; sit.pose = pose; sit.anchor = {x: root.position.x, z: root.position.z};
      sit.from = {x: group.position.x, y: group.position.y, z: group.position.z, rot: group.rotation.y};
      sit.state = 'down'; sit.t = 0;
    } else if (sit.state === 'seated' || sit.state === 'down') { sit.state = 'up'; sit.t = 0; }
    return true;
  }
  // E an einer Bank: hinsetzen bzw. aufstehen (sonst bleibt E die Kontakt-Taste der Stadt). C wie bisher.
  const onKey = e => {
    if ((e.code !== 'KeyC' && e.code !== 'KeyE') || !player.active) return;
    if (/input|textarea|select/i.test(document.activeElement?.tagName || '')) return;
    if (e.code === 'KeyE') {
      if (!ONCE) return;
      if (sit.state === 'off' && !findBenchSeat()) return; // keine Bank in Reichweite: Kontakt-Taste
      e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) toggleSit();
      return;
    }
    if (e.repeat) return;
    e.preventDefault(); toggleSit();
  };
  window.addEventListener('keydown', onKey, true);

  // ---------- Prozedurale Figur verstecken (nur Sichtbarkeit) ----------
  const hidden = [];
  function hideProcedural(on) {
    if (on) {
      root.traverse(o => { if (o.isMesh && o.visible && !hidden.includes(o)) { hidden.push(o); o.visible = false; } });
    } else {
      for (const o of hidden) o.visible = true;
      hidden.length = 0;
    }
  }

  let enabled = true;
  hideProcedural(true);

  // ---------- Pro Bild ----------
  const forced = q.has('nickLod') ? clamp(Number(q.get('nickLod')) | 0, 0, 2) : null;
  let lod = -1, lastPos = null, lastT = 0, vf = 0, vl = 0, phase = 0, idleT = 0;
  let air = false, airT = 0, landing = false, landT = 0, jumpW = 0, tick = 0, lastTick = -1, updMs = 0, pxHeight = 0;
  const sumTime = {n: 0, ms: 0};
  const raf = () => { tick++; rafId = requestAnimationFrame(raf); };
  let rafId = requestAnimationFrame(raf);
  const tmp = new THREE.Vector3();

  function setLod(k) {
    if (k === lod) return;
    lod = k;
    lods.forEach((lst, i) => { for (const o of lst) o.visible = i === k; });
  }

  function chooseLod(camera) {
    if (forced != null) return forced;
    const H = renderer.domElement.height || renderer.getDrawingBufferSize?.(new THREE.Vector2()).y || 800;
    const e5 = camera.projectionMatrix.elements[5];
    const hw = modelHeight * scale;
    if (camera.isPerspectiveCamera) {
      const d = Math.max(.05, tmp.setFromMatrixPosition(group.matrixWorld).addScaledVector(camera.up, hw * .5).distanceTo(camera.getWorldPosition(new THREE.Vector3())));
      pxHeight = hw / d * e5 * .5 * H;
    } else pxHeight = hw * e5 * .5 * H;
    const up0 = 230, dn0 = 205, up1 = 85, dn1 = 74;
    let k = lod < 0 ? 2 : lod;
    if (k === 2 && pxHeight > up1) k = 1;
    if (k === 1 && pxHeight > up0) k = 0;
    if (k === 0 && pxHeight < dn0) k = 1;
    if (k === 1 && pxHeight < dn1) k = 2;
    return k;
  }

  function update(camera) {
    const t1 = performance.now();
    const now = t1 / 1000, dt = lastT ? clamp(now - lastT, 0, .1) : 0;
    lastT = now;
    const show = enabled && root.visible;
    group.visible = show;
    if (!show) { lastPos = null; return; }
    const st = player.stats;
    const ground = root.userData.walkGround != null ? root.userData.walkGround - .006 : root.position.y;
    const jumpH = st.jumpHeight || 0;
    const baseX = root.position.x, baseY = ground + jumpH + .003, baseZ = root.position.z, baseR = root.rotation.y;
    // Sitzen: Zustand fortschreiben, Lage zwischen Spielfigur und Bank mischen
    if (sit.state !== 'off') {
      const moved = sit.anchor ? Math.hypot(root.position.x - sit.anchor.x, root.position.z - sit.anchor.z) : 0;
      if (sit.state === 'seated' && moved > .25) { sit.state = 'up'; sit.t = 0; }
      const ts = SIT.speed ?? 1.5;
      sit.t += dt * ts;
      if (sit.state === 'down') {
        const D = acts[SIT.down].duration; sit.blend = smooth(0, ONCE ? .12 : .45, sit.t / D);
        if (sit.t >= D) { sit.state = 'seated'; sit.t = 0; sit.clapAt = 8 + Math.random() * 10; }
      } else if (sit.state === 'seated') {
        sit.blend = 1;
      } else if (sit.state === 'up') {
        const D = acts[SIT.up].duration; sit.blend = 1 - smooth(ONCE ? .88 : .45, 1, sit.t / D);
        if (sit.t >= D) { sit.state = 'off'; sit.blend = 0; }
      }
    }
    sit.w = approach(sit.w, sit.state === 'off' ? 0 : 1, 10, dt);
    if (sit.state !== 'off' || sit.w > .002) {
      const P = sit.pose, b = sit.blend, dr = Math.atan2(Math.sin(P.rot - baseR), Math.cos(P.rot - baseR));
      group.position.set(baseX + (P.x - baseX) * b, baseY + (P.y - baseY) * b, baseZ + (P.z - baseZ) * b);
      group.rotation.y = baseR + dr * b;
    } else {
      group.position.set(baseX, baseY, baseZ);
      group.rotation.y = baseR;
    }
    // tatsaechliche Bewegung in Figurachsen (Modellmeter pro Sekunde)
    let dist = 0;
    if (lastPos && dt > 0) {
      const dx = root.position.x - lastPos.x, dz = root.position.z - lastPos.z;
      if (Math.hypot(dx, dz) > 2) { vf = vl = 0; }
      else {
        const y = root.rotation.y, s = Math.sin(y), c = Math.cos(y);
        const f = (dx * s + dz * c) / scale, l = (dx * c - dz * s) / scale;
        vf = approach(vf, f / dt, 14, dt); vl = approach(vl, l / dt, 14, dt);
        dist = Math.hypot(f, l);
      }
    }
    lastPos = {x: root.position.x, z: root.position.z};
    const sp = Math.hypot(vf, vl);
    // Zielgewichte
    const T = {Idle: 0, Walk: 0, Run: 0, StrafeLeft: 0, StrafeRight: 0};
    const move = smooth(.06, .45, sp);
    T.Idle = 1 - move;
    const af = Math.abs(vf), al = Math.abs(vl), dirF = af / Math.max(1e-6, af + al);
    const walkStride = acts.Walk?.meta.stride || 1.46, runStride = acts.Run?.meta.stride || 2.4;
    const runF = vf > 0 ? smooth(2.7, 3.7, sp) : 0;
    T.Walk = move * dirF * (1 - runF); T.Run = move * dirF * runF;
    T.StrafeLeft = move * (1 - dirF) * (vl > 0 ? 1 : 0); T.StrafeRight = move * (1 - dirF) * (vl < 0 ? 1 : 0);
    for (const n of Object.keys(T)) if (has(n)) acts[n].w = approach(acts[n].w, T[n], 9, dt);
    // gemeinsame Gangphase: Strecke / gewichtete Schrittlaenge
    let ws = 0, wsum = 0;
    for (const n of LOCO) if (has(n)) { const s = acts[n].meta.stride || walkStride; ws += acts[n].w * s; wsum += acts[n].w; }
    const stride = wsum > 1e-3 ? ws / wsum : walkStride;
    phase = (phase + dist / stride) % 1;
    idleT += dt;
    // Sprung: Start/Flug/Landung aus der Sprunghoehe
    if (jumpH > 0) { if (!air) { air = true; airT = 0; landing = false; } airT += dt; }
    else if (air) { air = false; landing = true; landT = 0; }
    let jt = 0, jTarget = 0;
    if (air && has('Jump')) { jt = LE * .5 + (LS - LE * .5) * clamp(airT / AIRTIME, 0, 1); jTarget = 1; }
    else if (landing) {
      const span = (1 - LS) * (acts.Jump?.duration || 1);
      landT += dt; jt = LS + (1 - LS) * clamp(landT / span, 0, 1); jTarget = landT < span * .55 && has('Jump') ? 1 : 0;
      if (landT > span) landing = false;
    }
    jumpW = approach(jumpW, jTarget, jTarget > jumpW ? 22 : 7, dt);
    // Zeiten setzen und mischen
    const back = vf < -0.05 && dirF > .5;
    const total = Object.keys(T).reduce((s, n) => s + (has(n) ? acts[n].w : 0), 0) || 1;
    const sw = sit.w, sitClip = sit.state === 'down' ? SIT.down : sit.state === 'up' ? SIT.up : SIT.idle;
    for (const [n, A] of Object.entries(acts)) {
      let w = 0, t = 0;
      if (n === SIT.down || n === SIT.up || n === SIT.idle || n === SIT.clap) {
        if (sw > 0 && n === sitClip) {
          w = sw;
          if (ONCE) t = sit.state === 'down' ? Math.min(sit.t, A.duration) : sit.state === 'seated' ? A.duration : Math.max(0, A.duration - sit.t);
          else t = sit.state === 'seated' ? sit.t % A.duration : Math.min(sit.t, A.duration);
        }
        A.action.time = Math.min(t, A.duration - 1e-4); A.action.setEffectiveWeight(w); continue;
      }
      if (n === 'Jump') { w = jumpW; t = jt * A.duration; }
      else if (n === 'Idle') { w = (A.w / total) * (1 - jumpW); t = idleT % A.duration; }
      else { w = (A.w / total) * (1 - jumpW); const p = n === 'Walk' && back ? 1 - phase : phase; t = p * A.duration; }
      A.action.time = Math.min(t, A.duration - 1e-4);
      A.action.setEffectiveWeight(w * (1 - sw));
    }
    mixer.update(0);
    // Haltung: Meshy-Clips ziehen Schultern hoch und spreizen die Arme; um die Vorwaertsachse absenken
    if (poseFix) {
      const k = 1 - .6 * sw;
      model.getWorldQuaternion(_mq);
      for (const [bone, ang, fwd] of poseFix) {
        for (const [x, y, z, w] of [[0, 0, 1, ang], [1, 0, 0, fwd]]) {
          if (!w) continue;
          bone.parent.updateWorldMatrix(true, false); bone.parent.getWorldQuaternion(_pq);
          _ax.set(x, y, z).applyQuaternion(_mq).normalize();
          _qa.setFromAxisAngle(_ax, w * k);
          bone.quaternion.premultiply(_pq.clone().invert().multiply(_qa).multiply(_pq));
        }
      }
    }
    if (shoulderRest.length && acts.Idle) {
      const w = clamp(acts.Idle.action.getEffectiveWeight(), 0, 1) * (manifest.idleShoulders.amount ?? 1);
      if (w > .001) for (const [bone, q] of shoulderRest) bone.quaternion.slerp(q, w);
    }
    if (armAim) {
      const idleW = acts.Idle ? acts.Idle.action.getEffectiveWeight() : 0;
      const w = (1 - sw) * ((AH.walk ?? .35) + (1 - (AH.walk ?? .35)) * idleW);
      if (w > .01) {
        model.getWorldQuaternion(_mq);
        for (const [bone, child, tgt] of armAim) {
          child.updateWorldMatrix(true, false);
          bone.getWorldPosition(_a); child.getWorldPosition(_b);
          _b.sub(_a).normalize(); _t.copy(tgt).applyQuaternion(_mq);
          _qd.setFromUnitVectors(_b, _t); _qi.identity().slerp(_qd, w);
          bone.parent.getWorldQuaternion(_pq);
          bone.quaternion.premultiply(_pq.clone().invert().multiply(_qi).multiply(_pq));
        }
      }
    }
    setLod(chooseLod(camera));
    updMs = performance.now() - t1;
    sumTime.n++; sumTime.ms += updMs;
  }

  const prevBefore = scene.onBeforeRender;
  scene.onBeforeRender = function (r, s, camera, ...rest) {
    if (typeof prevBefore === 'function') prevBefore.call(this, r, s, camera, ...rest);
    if (tick !== lastTick) { lastTick = tick; update(camera); }
  };

  const res = {
    get stats() {
      const st = player.stats || {};
      return {
        loaded: true, loadMs: Math.round(loadMs), glbBytes: manifest.bytes, version: manifest.version,
        lod, pxHeight: Math.round(pxHeight), lodTriangles: tris.map(Math.round), visible: group.visible,
        height: {procedural: +proc.height.toFixed(4), proceduralLocal: +proc.heightLocal.toFixed(4), modelMeters: +modelHeight.toFixed(4), scale: +scale.toFixed(5)},
        meshesVisible: lods[Math.max(0, lod)].length + (guitarMesh ? 1 : 0), hiddenProcedural: hidden.length,
        weights: Object.fromEntries(Object.entries(acts).map(([n, A]) => [n, +A.action.getEffectiveWeight().toFixed(3)])),
        phase: +phase.toFixed(3), speedModel: +Math.hypot(vf, vl).toFixed(3), forward: +vf.toFixed(3), lateral: +vl.toFixed(3),
        jump: {air, landing, weight: +jumpW.toFixed(3)}, updateMs: +updMs.toFixed(3), updateMsAvg: sumTime.n ? +(sumTime.ms / sumTime.n).toFixed(3) : 0,
        playerSpeed: st.speed, playerJump: st.jumpHeight, enabled, file: FILE,
        sit: {can: canSit, mode: ONCE ? 'once' : 'loop', pose: sit.pose || null, state: sit.state, weight: +sit.w.toFixed(3), blend: +sit.blend.toFixed(3), tried: sit.tried, seats: canSit ? seats().length : 0},
      };
    },
    sit: toggleSit,
    benches() { return benches().map(b => ({x: +b.x.toFixed(2), z: +b.z.toFixed(2), top: +b.top.toFixed(3), rot: +b.rot.toFixed(3)})); },
    probe(x, z, g) { _ray.set(_o.set(x, g + 1.2, z), _down); _ray.far = 1.2; return _ray.intersectObjects(scene.children, true).slice(0, 12).map(h => [h.object.name || h.object.type, h.object.type, +h.point.y.toFixed(3), h.object.uuid]); },
    setPoseFix(F) { poseFix = buildPoseFix(F); },
    setArmHang(o) { AH = o ? {...(AH || {}), ...o} : null; armAim = mkAim(); },
    hands() { const inv = model.matrixWorld.clone().invert(), v = new THREE.Vector3(); return ['LeftHand', 'RightHand'].map(n => { model.getObjectByName(n)?.getWorldPosition(v); return v.applyMatrix4(inv).toArray().map(x => +x.toFixed(3)); }); },
    setEnabled(on) { enabled = !!on; hideProcedural(enabled); group.visible = enabled && root.visible; },
    dispose() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKey, true);
      scene.onBeforeRender = prevBefore;
      hideProcedural(false);
      mixer.stopAllAction();
      scene.remove(group);
      const seen = new Set();
      group.traverse(o => {
        if (!o.isMesh) return;
        o.geometry?.dispose();
        for (const m of [].concat(o.material)) {
          if (!m || seen.has(m)) continue; seen.add(m);
          for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap']) if (m[k] && !seen.has(m[k])) { seen.add(m[k]); m[k].dispose(); }
          m.dispose();
        }
      });
    },
  };
  window.__lookNick = res;
  return res;
}
