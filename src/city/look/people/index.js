// Look-Paket people: Microsoft-Rocketbox-Figuren (MIT, public/city/look/people/ROCKETBOX-LICENSE.md)
// ersetzen die prozeduralen Stadtfiguren. Additiv: die prozedurale Figur bleibt Weg, Logik und Kontaktschatten;
// ihr Koerper wird nur auf Nullgroesse geschrumpft (Sichtbarkeit, Klicks und Namen der Stadt bleiben unberuehrt),
// das Modell folgt ihrer Weltlage. Clips Walk/Idle am Ort, Gehgeschwindigkeit aus der zurueckgelegten Strecke.
// Kontakte: liegt g.userData.resident ({id,title}) vor, waehlt das Paket eine Figur passend zum Vornamen (gender.js).
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {clone as skClone} from 'three/examples/jsm/utils/SkeletonUtils.js';
import {genderOf, hash} from './gender.js';

const BASE = '/city/look/people/';
const FILES = ['Business_Male_02', 'Business_Female_04', 'Business_Male_06', 'Female_Adult_01', 'Male_Adult_01', 'Female_Adult_02', 'Male_Adult_02', 'Female_Adult_03', 'Male_Adult_04', 'Female_Adult_04', 'Male_Adult_05', 'Female_Adult_05', 'Male_Adult_08', 'Female_Adult_08', 'Male_Adult_09', 'Female_Adult_09', 'Male_Adult_10', 'Female_Adult_12', 'Male_Adult_12', 'Female_Adult_13', 'Male_Adult_13', 'Female_Adult_14', 'Male_Adult_14', 'Female_Adult_15', 'Male_Adult_16'];
const NICK_ROOT = 'Nick Cave · playable character';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const approach = (v, t, rate, dt) => v + (t - v) * (1 - Math.exp(-rate * dt));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// Rocketbox-Walk traegt die Vorwaertsbewegung im Wurzel-/Beckenknochen (rund 1,5 m je Zyklus).
// Auf der Stelle machen: lineare Drift in x/z abziehen; die Drift je Sekunde ist die natuerliche Gehgeschwindigkeit.
function inPlace(clip, root) {
  root.updateMatrixWorld(true);
  const ws = new THREE.Vector3();
  let speed = 0;
  for (const tr of clip.tracks) {
    if (!tr.name.endsWith('.position')) continue;
    const v = tr.values, n = tr.times.length; if (n < 2) continue;
    const dur = tr.times[n - 1] - tr.times[0] || 1;
    const dx = v[(n - 1) * 3] - v[0], dz = v[(n - 1) * 3 + 2] - v[2];
    if (Math.hypot(dx, dz) < .2) continue;
    for (let i = 0; i < n; i++) { const f = (tr.times[i] - tr.times[0]) / dur; v[i * 3] -= dx * f; v[i * 3 + 2] -= dz * f; }
    const node = root.getObjectByName(tr.name.slice(0, tr.name.lastIndexOf('.')));
    const sc = node?.parent ? node.parent.getWorldScale(ws).z : 1; // Knochen rechnen in Zentimetern (Armature 0,01)
    speed = Math.max(speed, Math.hypot(dx, dz) / dur * sc);
  }
  return speed; // Modelleinheiten je Sekunde bei timeScale 1
}

function localBox(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), m = new THREE.Matrix4(), box = new THREE.Box3(), b = new THREE.Box3();
  root.traverse(o => {
    if (!o.isMesh || !o.geometry) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    m.multiplyMatrices(inv, o.matrixWorld);
    b.copy(o.geometry.boundingBox).applyMatrix4(m);
    box.union(b);
  });
  return box;
}
const COLLAPSED = 1e-4;
const SIT_UP = Number(new URLSearchParams(location.search).get('sitUp') ?? .15), SIT_BACK = Number(new URLSearchParams(location.search).get('sitBack') ?? .2);
const shown = o => { for (let a = o; a; a = a.parent) if (!a.visible) return false; return true; };

// Leistung (17.12.2026): Skelette je Figur teilen, Knochen nur nach einer neuen Pose hochladen, Posen nach Bildgroesse takten.
// Die Szene laeuft nicht mehr jedes Bild durch alle Knochen: der Halter meldet sich ab und wird nur in update() gerechnet.
const skip = () => {};
const pushMatrices = o => THREE.Object3D.prototype.updateMatrixWorld.call(o, true);
function shareSkeletons(model) {
  const byInverses = new Map();
  model.traverse(o => {
    if (!o.isSkinnedMesh) return;
    const have = byInverses.get(o.skeleton.boneInverses);
    if (have && have.bones.length === o.skeleton.bones.length && have.bones.every((b, i) => b === o.skeleton.bones[i])) { o.skeleton = have; return; }
    const sk = o.skeleton; byInverses.set(sk.boneInverses, sk);
    sk.userDirty = true; sk.update = function () { if (!this.userDirty) return; this.userDirty = false; THREE.Skeleton.prototype.update.call(this); };
  });
  return [...byInverses.values()];
}
// Bilder zwischen zwei Posen, je nach Hoehe der Figur auf dem Bildschirm
const poseEvery = px => px > 80 ? 1 : px > 40 ? 2 : px > 20 ? 3 : 5;

export async function apply(city) {
  const {scene} = city, q = new URLSearchParams(location.search);
  const t0 = performance.now();
  const loader = new GLTFLoader();
  const gltfs = await Promise.all(FILES.map(f => loader.loadAsync(BASE + f + '.glb')));
  const loadMs = performance.now() - t0;
  const yaw = Number(q.get('peopleYaw') || 0) * Math.PI / 180;
  const limit = Number(q.get('people') || 1e9);

  // Quellen: Modellhoehe (Sohle bis Scheitel) einmal je Datei
  const src = gltfs.map((g, i) => {
    g.scene.traverse(o => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = false; o.receiveShadow = true; } });
    g.scene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(g.scene);
    const clip = n => g.animations.find(c => c.name === n);
    const stride = clip('Walk') ? inPlace(clip('Walk'), g.scene) : 1.3;
    const strollStride = clip('Stroll') ? inPlace(clip('Stroll'), g.scene) : stride * .7;
    if (clip('Sit')) inPlace(clip('Sit'), g.scene);
    // Beckenlage stehend und sitzend (Modellraum), fuer Massstab und Sitzhoehe
    const pelvis = g.scene.getObjectByName('Bip01_Pelvis') || g.scene.getObjectByName('Bip01 Pelvis');
    const pelvisAt = name => {
      const c = clip(name); if (!c || !pelvis) return null;
      const m = new THREE.AnimationMixer(g.scene), a = m.clipAction(c); a.play(); m.update(0);
      g.scene.updateMatrixWorld(true); const v = pelvis.getWorldPosition(new THREE.Vector3());
      a.stop(); m.uncacheRoot(g.scene); g.scene.updateMatrixWorld(true); return v;
    };
    const sitPelvis = pelvisAt('Sit'), standPelvis = pelvisAt('Idle');
    return {name: FILES[i], stride, strollStride, sitPelvis, standPelvis, sex: /Female/.test(FILES[i]) ? 'f' : 'm', scene: g.scene, clips: g.animations, height: box.max.y - box.min.y, minY: box.min.y,
      tris: (() => { let n = 0; g.scene.traverse(o => { if (o.isMesh) n += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; }); return n; })()};
  });

  const group = new THREE.Group();
  group.name = 'Look · Rocketbox-Passanten';
  group.userData.look = 'people';
  scene.add(group);
  const people = [], known = new Set();
  let enabled = true;
  const pools = {m: src.filter(x => x.sex === 'm'), f: src.filter(x => x.sex === 'f')};
  const pick = (g, i) => {
    const r = g.userData.resident;
    if (!r) return src[i % src.length];
    const sex = genderOf(r.title) || (hash(r.id || r.title) % 2 ? 'f' : 'm');
    const pool = pools[sex].length ? pools[sex] : src;
    return pool[hash(r.id || r.title) % pool.length];
  };
  const build = (P, s) => {
    if (P.model) { P.mixer.stopAllAction(); P.holder.remove(P.model); for (const k of P.skeletons || []) k.dispose(); }
    const model = skClone(s.scene);
    P.skeletons = shareSkeletons(model); P.fresh = true;
    model.rotation.y = yaw;
    P.holder.add(model);
    const mixer = new THREE.AnimationMixer(model);
    const act = n => { const c = s.clips.find(x => x.name === n); if (!c) return null; const a = mixer.clipAction(c); a.play(); a.setEffectiveWeight(0); return a; };
    let k;
    if (P.seated && s.sitPelvis && s.standPelvis) {
      // Groesse aus der Hueftgelenkhoehe der Stadtfigur; Becken des Sitz-Clips auf ihr Hueftgelenk (= Sitzflaeche)
      k = P.hipLocal / s.standPelvis.y;
      model.scale.setScalar(k);
      // Hueftgelenk liegt rund 12 cm ueber der Sitzflaeche und hinter der Sitzkante
      model.position.set(P.hipX - s.sitPelvis.x * k, P.hipLocal - s.sitPelvis.y * k + P.sitDrop + SIT_UP, P.hipZ - s.sitPelvis.z * k - SIT_BACK);
      const sit = act('Sit'); sit.setEffectiveWeight(1); sit.time = (P.i * 7.3) % sit.getClip().duration;
      Object.assign(P, {model, mixer, sit, walk: null, stroll: null, idle: null});
    } else {
      k = P.hLocal / s.height; // Modell auf lokale Figurenhoehe
      model.scale.setScalar(k);
      model.position.y = P.minY - s.minY * k;
      const walk = act('Walk'), stroll = act('Stroll'), idle = act('Idle');
      idle.time = (P.i * 3.7) % idle.getClip().duration;
      Object.assign(P, {model, mixer, walk, stroll, idle, sit: null, phase: (P.i * .37) % 1});
    }
    Object.assign(P, {file: s.name, src: s, cycleSpeed: s.stride * k * P.g.scale.x, strollSpeed: s.strollStride * k * P.g.scale.x});
  };
  const adopt = (g, i) => {
    const box = localBox(g);
    // Koerper der Stadtfigur unter einen geschrumpften Zwischenknoten haengen: Gelenke bleiben ansprechbar,
    // die Instanzen der Stadt werden unsichtbar klein, g.visible behaelt seine Bedeutung.
    const body = new THREE.Group(); body.name = 'Look · Stadtfigur-Koerper';
    for (const c of [...g.children]) body.add(c);
    g.add(body); g.userData.lookBody = body;
    body.scale.setScalar(enabled ? COLLAPSED : 1);
    const holder = new THREE.Group();
    holder.matrixAutoUpdate = false; holder.updateMatrixWorld = skip;
    group.add(holder);
    const legs = (body.children.filter(c => c.isGroup && Math.abs(c.position.y - .88) < .2));
    const isSeated = legs.some(c => c.rotation.x < -1);
    const P = {g, body, holder, i, seated: isSeated, hipLocal: legs.length ? legs[0].position.y : .88,
      hipX: legs.length ? legs.reduce((a, c) => a + c.position.x, 0) / legs.length : 0, hipZ: 0,
      sitDrop: g.position.y > .3 ? 0 : -.06, // Cafestuehle (g.y .2) liegen tiefer als Parkbaenke
      hLocal: box.max.y - box.min.y, minY: box.min.y, last: g.getWorldPosition(new THREE.Vector3()), speed: 0, w: 0,
      heightWorld: (box.max.y - box.min.y) * g.scale.y, rid: g.userData.resident?.id ?? null};
    build(P, pick(g, i));
    return P;
  };
  // Erstbestand und spaeter erscheinende Figuren (z. B. Kontakte, die erst nach dem Laden auftauchen)
  const scan = () => {
    const found = [];
    scene.traverse(o => { if (o.userData?.figure && !known.has(o) && o.name !== NICK_ROOT) found.push(o); });
    for (const g of found) {
      if (people.length >= limit) break;
      known.add(g);
      people.push(adopt(g, people.length));
    }
    return found.length;
  };
  const hide = on => { for (const P of people) P.body.scale.setScalar(on ? COLLAPSED : 1); };
  scan();

  const frustum = new THREE.Frustum(), pm = new THREE.Matrix4(), sphere = new THREE.Sphere(new THREE.Vector3(), 1.2), tmp = new THREE.Vector3(), camPos = new THREE.Vector3();
  let lastT = performance.now(), updMs = 0, visibleCount = 0, posed = 0, frameNo = 0;
  const update = camera => {
    const now = performance.now(), dt = clamp((now - lastT) / 1000, 0, .1); lastT = now;
    const t1 = performance.now();
    if (++frameNo % 180 === 0) scan();
    pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); frustum.setFromProjectionMatrix(pm);
    camPos.setFromMatrixPosition(camera.matrixWorld);
    const screenH = window.innerHeight, unit = camera.projectionMatrix.elements[5] * screenH / 2, ortho = camera.isOrthographicCamera;
    visibleCount = 0; posed = 0;
    for (const P of people) {
      P.dt = (P.dt || 0) + dt;
      sphere.center.copy(P.last); sphere.center.y += .8;
      const vis = enabled && shown(P.g) && frustum.intersectsSphere(sphere), appeared = vis && !P.holder.visible;
      P.holder.visible = vis;
      if (vis) visibleCount++;
      const px = P.heightWorld * (ortho ? unit : unit / Math.max(1, camPos.distanceTo(P.last)));
      if (!(P.fresh || appeared) && (frameNo + P.i) % (vis ? poseEvery(px) : 6)) continue;
      const step = Math.min(P.dt, .25); P.dt = 0;
      const rid = P.g.userData.resident?.id ?? null;
      if (rid !== P.rid) { P.rid = rid; const s = pick(P.g, P.i); if (s !== P.src) build(P, s); }
      P.g.updateWorldMatrix(true, false);
      tmp.setFromMatrixPosition(P.g.matrixWorld);
      const d = Math.hypot(tmp.x - P.last.x, tmp.z - P.last.z);
      P.last.copy(tmp);
      if (step > 0) P.speed = approach(P.speed, d > 2 ? 0 : d / step, 8, step);
      if (!vis) continue;
      P.fresh = false; posed++;
      P.holder.matrix.copy(P.g.matrixWorld);
      if (!P.sit) {
        // Gemeinsame Schrittphase fuer Schlendern und Gehen: Fortschritt = Tempo / Weg je Zyklus, also keine rutschenden Fuesse.
        // Langsam -> Schlender-Clip (kuerzere Schritte), zuegig -> Geh-Clip, fast stehend -> Stehen.
        P.w = approach(P.w, smooth(.05, .2, P.speed), 7, step);
        P.ws = approach(P.ws ?? 0, smooth(P.strollSpeed * .85, P.cycleSpeed * .95, P.speed), 5, step);
        const cyc = P.strollSpeed + (P.cycleSpeed - P.strollSpeed) * P.ws;
        P.phase = (P.phase + step * clamp(P.speed / cyc, .2, 2.4)) % 1;
        P.walk.time = P.phase * P.walk.getClip().duration;
        P.stroll.time = P.phase * P.stroll.getClip().duration;
        P.walk.setEffectiveWeight(P.w * P.ws); P.stroll.setEffectiveWeight(P.w * (1 - P.ws)); P.idle.setEffectiveWeight(1 - P.w);
        P.walk.setEffectiveTimeScale(0); P.stroll.setEffectiveTimeScale(0);
      }
      P.mixer.update(step);
      pushMatrices(P.holder);
      for (const k of P.skeletons) k.userDirty = true;
    }
    updMs = performance.now() - t1;
  };

  const prevBefore = scene.onBeforeRender;
  let lastFrame = -1;
  scene.onBeforeRender = function (r, s, camera, ...rest) {
    if (typeof prevBefore === 'function') prevBefore.call(this, r, s, camera, ...rest);
    const f = r.info.render.frame;
    if (f !== lastFrame) { lastFrame = f; update(camera); }
  };

  return {
    get stats() {
      return {loaded: true, loadMs: Math.round(loadMs), files: src.map(s => ({name: s.name, tris: s.tris, height: +s.height.toFixed(3)})),
        people: people.length, visible: visibleCount, posed, updateMs: +updMs.toFixed(2), enabled,
        residents: people.filter(P => P.rid).length, strides: src.map(x => +x.stride.toFixed(3)), seated: people.filter(P => P.seated).length, sample: people.slice(0, 3).map(P => ({file: P.file, speed: +P.speed.toFixed(2), walk: +P.w.toFixed(2), h: +P.heightWorld.toFixed(2)}))};
    },
    people,
    setEnabled(on) { enabled = !!on; hide(enabled); group.visible = enabled; },
    genderOf,
    dispose() {
      scene.onBeforeRender = prevBefore;
      hide(false);
      for (const P of people) P.mixer.stopAllAction();
      scene.remove(group);
    },
  };
}
