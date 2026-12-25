import { emailCard } from './email-card.ts';
import { createMessageMarkers } from './message-markers.ts';
import { messageCount,startEmailStatus } from './message-status.ts';
import { GARGANTUA_EXPERIMENT_GLSL } from './weltall/gargantua-experiment.ts';
import { GARGANTUA_V3_GLSL } from './weltall/gargantua-v3.ts';
import { CHANCELLOR_ID } from '../core/chancellor.ts';
import { tr, getLang } from '../core/i18n.ts';
import { nodeCard } from './node-card.ts';
import { applyStateLang, takePrefetched, locale } from './lang.ts';
import {placeOrbitLabel,labelRect,overlaps,type LabelRect,type OrbitLeader} from './orbit-labels.ts';
import {activityLabel,activityPrompt} from '../core/activity-label.ts';
import { personBio, personFriends } from './person-card.ts';
import { startWhatsAppStatus, waChatCard, clearWaChatCard } from './whatsapp.ts';
import { denseGalaxyStars, denseGalaxySectors } from './weltall/galaxy.ts';
import { DENSE_VERT, DENSE_FRAG } from './shaders.ts';
// Universe: the Mind state as a shader-drawn world you can fly through. Reads /api/state and /api/bot/runs and never
// writes the state itself; talking to Mind or to a body's bot (talk.ts) goes through the same endpoints as in the 2D map.
// Independent module: nothing from src/map or src/ui, from src/core only pure data functions.
import { spaceRenderer } from './renderer.ts';
import * as THREE from 'three';
import { normalize } from '../core/io.ts';
import type { GraphState } from '../core/model.ts';
import { KIND_NO, TIER_LABELS, contactOriginPath, buildUniverse, findBody, findRegion, norm, orbitMotion, orbitPoint, type Body, type Motion, type Region, type Universe, type V3 } from './model.ts';
import { WORLDS, type Backdrop, type GasCloud, type World } from './worlds.ts';
import { withDemoShares } from './weltall/backdrops.ts';
import type { WorldScene } from './scene-types.ts';
import { installTalk, type TalkTarget } from './talk.ts';
import { installPing } from './ping.ts';
import { updateMusicLocation } from './music-location.ts';
import { installAudienz } from './audienz.ts';
import { installOwnerCockpit } from './owner-cockpit.ts';
import { GLOW_FRAG, GLOW_VERT, glowPlaces } from './weltall/glow.ts';
import { installMark } from './mark.ts';
import './fps.ts';
import { BG_VERT, BODY_VERT, DISC_FRAG, DISC_VERT, DSTAR_FRAG, DSTAR_VERT, HAZE_VERT, LINK_FRAG, LINK_VERT, ORBIT_FRAG, ORBIT_VERT, bgFrag, bodyFrag, hazeFrag } from './shaders.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const canvas = $<HTMLCanvasElement>('sky'), labelsEl = $('labels'), card = $('card'), say = $('say'), input = $<HTMLInputElement>('q'), mic = $<HTMLButtonElement>('mic'), worldsEl = $('worlds');

// static texts of universe.html in the current language (entry.ts has set it before this module runs)
function staticTexts() {
  document.title = tr('Mind · Universum', 'Mind · Universe');
  const toMap = $('to-map'); toMap.textContent = tr('← Karte', '← Map'); toMap.title = tr('Zurück zur 2D-Karte – der gewählte Körper bleibt ausgewählt', 'Back to the 2D map – the chosen body stays selected');
  worldsEl.title = tr('Welt wechseln', 'Change world');
  $('offline').textContent = tr('keine Verbindung', 'no connection');
  $('talk').setAttribute('aria-label', tr('Gespräch', 'Conversation'));
  input.placeholder = tr('Bring mich zu … · Zeig mir meine … · Enterprise · Bring mich zurück', 'Take me to … · Show me my … · Enterprise · Take me back');
  input.setAttribute('aria-label', tr('Befehl', 'Command'));
  mic.title = tr('Befehl sprechen', 'Speak a command'); mic.setAttribute('aria-label', mic.title);
  const hint = document.querySelector('#cmd .hint'); if (hint) hint.textContent = tr('Ziehen dreht · Rad zoomt · W A S D bewegt · Klick fliegt an · / schreibt · ⌫ zurück', 'Drag rotates · wheel zooms · W A S D moves · click flies there · / types · ⌫ back');
}
staticTexts();

const hex = (h: string): V3 => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
const mix3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const v3 = (a: V3) => new THREE.Vector3(a[0], a[1], a[2]);
const GLOW = 4, FOV = 50;

// ---------- renderer and the four shader layers ----------
const renderer = spaceRenderer ?? new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
const mobileUniverse = matchMedia("(max-width: 700px) and (pointer: coarse)").matches;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobileUniverse ? 1.25 : 2));
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 1e6);
const starQuery = new URLSearchParams(location.search);
const blackHoleEnabled = starQuery.get('centre') !== 'sun';
const photoStars = !['aus', 'off', '0'].includes(starQuery.get('stars') ?? '');   // the dense star field is the standard; ?stars=aus turns it off
const artGrade=photoStars&&starQuery.get('grade')!=='classic';
const densityParam = Number(starQuery.get('density') ?? (mobileUniverse ? '80000' : '500000'));
// Older million-star links remain usable, but never exceed the proven 500k budget.
const denseCount = photoStars ? Math.min(500000, Math.max(0, Number.isFinite(densityParam) ? Math.floor(densityParam) : 500000)) : 0;
const localBudget = Math.floor(denseCount*0.10), globalBudget = denseCount-localBudget;
const previousViewProjection = new THREE.Matrix4(), currentViewProjection = new THREE.Matrix4();
const shared = { uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uWarp: { value: 0 }, uStarStyle: { value: photoStars ? 1 : 0 }, uArtGrade:{value:artGrade?1:0}, uStarNear: { value: 0 }, uPrevVP: { value: previousViewProjection }, uMotionScale: { value: 1 } };
let havePreviousView = false;

const quad = () => {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.instanceCount = 0;
  return g;
};
const inst = (g: THREE.InstancedBufferGeometry, name: string, n: number, size: number) => {
  const a = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, n) * size), size);
  a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(name, a); return a;
};
const material = (vertexShader: string, fragmentShader: string, uniforms: Record<string, THREE.IUniform>, blend: 'none' | 'add' | 'over') => new THREE.ShaderMaterial({
  vertexShader, fragmentShader, uniforms: { ...shared, ...uniforms }, depthTest: false, depthWrite: false, transparent: blend !== 'none',
  blending: blend === 'none' ? THREE.NoBlending : THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor,
  blendDst: blend === 'add' ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor,
});
const layer = (g: THREE.BufferGeometry, order: number) => { const m = new THREE.Mesh<THREE.BufferGeometry, THREE.Material>(g, new THREE.MeshBasicMaterial()); m.frustumCulled = false; m.renderOrder = order; scene.add(m); return m; };

const bgGeo = new THREE.BufferGeometry();
bgGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
const bgMesh = layer(bgGeo, 0);
let hazeGeo = quad(), orbitGeo = quad(), bodyGeo = quad();
const hazeMesh = layer(hazeGeo, 1), orbitMesh = layer(orbitGeo, 2), bodyMesh = layer(bodyGeo, 3);
const blackTex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); blackTex.needsUpdate = true;
const bgU = { uCentreHole:{value:new THREE.Vector2(1,0)}, uArtMap:{value:blackTex as THREE.Texture},uArtCentre:{value:new THREE.Vector2(0.5,0.5)},uArtHalf:{value:1},uArtAngle:{value:0},uArtGas:{value:0}, uNeb: { value: blackTex as THREE.Texture }, uNebK: { value: 0 }, uNebOff: { value: new THREE.Vector2() }, uNebSpan: { value: new THREE.Vector2(1, 1) }, uFar: { value: blackTex as THREE.Texture }, uFarK: { value: 0 }, uFarDir: { value: new THREE.Vector3(1, 0, 0) }, uFarSize: { value: new THREE.Vector2(0.1, 0.1) }, uFar2: { value: blackTex as THREE.Texture }, uFarK2: { value: 0 }, uFarDir2: { value: new THREE.Vector3(1, 0, 0) }, uFarSize2: { value: new THREE.Vector2(0.1, 0.1) }, uHoleTex: { value: blackTex as THREE.Texture }, uHoleSize: { value: new THREE.Vector2(1, 1) }, uVol: { value: blackTex as THREE.Texture }, uVolK: { value: 0 }, uVolC: { value: new THREE.Vector3() }, uVolR: { value: new THREE.Vector2(1, 2) }, uVolS: { value: new THREE.Vector2() }, uVolP: { value: new THREE.Vector3(1, 1, 1) }, uHole: { value: new THREE.Vector3() }, uHoleAxis: { value: new THREE.Vector3(0, -1, 0) }, uHoleR: { value: new THREE.Vector2() }, uCam: { value: new THREE.Vector3() }, uTan: { value: 1 }, uRight: { value: new THREE.Vector3() }, uUp: { value: new THREE.Vector3() }, uFwd: { value: new THREE.Vector3() }, uBgA: { value: new THREE.Vector3() }, uBgB: { value: new THREE.Vector3() }, uBgC: { value: new THREE.Vector3() } };
const bodyU = { uHoleImpulse:{value:new THREE.Vector4()}, uVoiceRim: { value: 0 }, uNear: { value: 0 }, uGlow: { value: GLOW }, uMinPx: { value: 1.3 }, uBlocker: { value: new THREE.Vector3() }, uActive: { value: new THREE.Vector3() }, uSelect: { value: new THREE.Vector3() }, uBgA: bgU.uBgA, uBgB: bgU.uBgB, uBgC: bgU.uBgC };
const orbitU = { uColor: { value: new THREE.Vector3() }, uDash: { value: 0 }, uWidth: { value: 1 } };

// ---------- state ----------
let u: Universe = buildUniverse({ nodes: [], edges: [] } as unknown as GraphState), revision = -1;
let motion: Motion = orbitMotion(u);
let P = new Float32Array(3), P2 = new Float32Array(3), depth = new Float32Array(1), order: number[] = [], colors = new Float32Array(3), looks = new Float32Array(10), screen = new Float32Array(4);
let attr: Record<string, THREE.InstancedBufferAttribute> = {};
const savedWorld = new URLSearchParams(location.search).get('welt') ?? localStorage.getItem('mind-universe-world') ?? '';
let world: World = WORLDS.find((w) => w.id === savedWorld) ?? WORLDS.find((w) => w.aliases.some((a) => a.toLowerCase() === savedWorld)) ?? WORLDS[0];
let running = new Set<string>();
type ActivityRun = { id: string; nodeId: string; from: string; status: string; startedAt: string; steps: {at: string; text: string}[] };
let activityRuns: ActivityRun[] = [];
let lastState: GraphState | null = null;
const typing = () => { const a = document.activeElement; return a instanceof HTMLInputElement || a instanceof HTMLTextAreaElement || a instanceof HTMLSelectElement; };
let selected = -1, hover = -1, follow = 0, auto = true, worldPulse = 0;
const swims = () => !!motion.yRange;   // bounded water: flat views instead of looking down on a plane
const cam = { target: new THREE.Vector3(), dist: 400, yaw: 0.6, pitch: 0.55 };
interface View { follow: string | null; selected: string | null; target: V3; dist: number; yaw: number; pitch: number }
interface Flight { t0: number; dur: number; fTarget: THREE.Vector3; fDist: number; fYaw: number; fPitch: number; toFollow: number; toTarget: THREE.Vector3; toDist: number; toYaw: number; toPitch: number; warp: number }
let flight: Flight | null = null;
let showAim = -1;   // show case: once positions are known, the camera comes close with the sun from the side
const history: View[] = [];
const keys = new Set<string>();
const compare = new URLSearchParams(location.search).get("vergleich") === "1";
const orbitT0 = compare ? 1000 : (Date.now() / 1000) % 100000, clock0 = performance.now();

// ---------- world (skin) ----------
function bodyColor(b: Body): V3 {
  const p = world.palette, white: V3 = [1, 1, 1], pick = (l: string[], i: number) => hex(l[i % l.length]);
  if (b.kind === 'sun') return hex(p.sun);
  if (b.kind === 'person') { const c = pick(p.sectors, b.region), k = [1, 1, 0.94, 0.86, 0.74, 0.62][b.tier] ?? 0.6; return [c[0] * k, c[1] * k, c[2] * k]; }
  const base = b.zone === 'work' ? pick(p.regions, b.region) : b.zone === 'life' ? pick(p.life, b.region) : b.zone === 'net' ? hex(p.station) : hex(p.dust);
  return b.kind === 'planet' ? mix3(base, white, 0.12) : b.kind === 'moon' ? mix3(base, white, 0.3) : b.kind === 'dust' ? mix3(base, hex(p.dust), 0.55) : base;
}

function applyWorld(w: World, pulse = true) {
  const q = new URLSearchParams(location.search);
  const ordinary = [...q.keys()].every((key) => ['welt', 'renderer', 'vergleich', 'stars', 'density', 'cull', 'grade', 'gas', 'cloud', 'utm_source'].includes(key));
  if (w.id !== 'weltall' && (spaceRenderer || (pulse && ordinary && q.get('renderer') !== 'webgl' && !location.hash.includes('schau=')))) {
    location.href = '/universe.html?welt=' + w.id + location.hash; return;
  }
  world = w;
  bgU.uCentreHole.value.y=0;
  shared.uArtGrade.value=artGrade&&w.id==='weltall'?1:0;
  shared.uStarStyle.value = photoStars && w.id === 'weltall' ? 1 : 0;
  havePreviousView = false;
  if (!w.embed) try { localStorage.setItem('mind-universe-world', w.id); } catch { /* private mode */ }   // an embedded app is a visit, not the new home
  const p = w.palette;
  bgU.uBgA.value.copy(v3(hex(p.bg[0]))); bgU.uBgB.value.copy(v3(hex(p.bg[1]))); bgU.uBgC.value.copy(v3(hex(p.bg[2])));
  bodyU.uBlocker.value.copy(v3(hex(p.blocker))); bodyU.uActive.value.copy(v3(hex(p.active))); bodyU.uSelect.value.copy(v3(hex(p.select)));
  orbitU.uColor.value.copy(v3(hex(w.orbit.color))); orbitU.uDash.value = w.orbit.dash; orbitU.uWidth.value = w.orbit.width;
  for (const m of [bgMesh, hazeMesh, orbitMesh, bodyMesh]) (m.material as THREE.Material).dispose();
  bgMesh.material = material(BG_VERT, bgFrag(w.background), bgU, 'none');
  hazeMesh.material = material(HAZE_VERT, hazeFrag(w.haze), {}, 'add');
  orbitMesh.material = material(ORBIT_VERT, ORBIT_FRAG, orbitU, 'add');
  const gargantuaTest = w.id === 'weltall' && !spaceRenderer && ['gargantua','gargantua-v3'].includes(q.get('hole') ?? 'gargantua');
  const bodySource = gargantuaTest ? w.body.replace('vec4 worldBody(', (q.get('hole') === 'gargantua-v3' ? GARGANTUA_V3_GLSL : GARGANTUA_EXPERIMENT_GLSL) + '\nvec4 worldBody(').replace('vec4 fullHole=blackHole(p,d);','vec4 fullHole=gargantuaExperiment(p,d);') : w.body;
  bodyMesh.material = material(BODY_VERT, bodyFrag(bodySource), bodyU, 'over');
  recolor();
  motion = (w.motion ?? orbitMotion)(u);
  hazeMesh.visible = motion.hazes ?? !w.motion;
  allocOrbits(); setupDisc(); setupLinks(); markStars(); setupScene();
  bodyU.uNear.value = w.markers === 'near' ? 1 : 0;
  if (u.bodies.length) { flight = null; cam.dist = follow >= 0 && u.bodies[follow] && selected >= 0 ? frameDist(motion.frame(follow, false)) : motion.home; if (motion.homeView) { cam.yaw = motion.homeView.yaw; cam.pitch = motion.homeView.pitch; } }
  showEmbed(w.embed);
  const st = document.documentElement.style;
  document.documentElement.dataset.world = w.id;
  st.setProperty('--accent', w.ui.accent); st.setProperty('--panel', w.ui.panel); st.setProperty('--text', w.ui.text); st.setProperty('--page', w.ui.page);
  st.setProperty('--label-font', w.labels.font); st.setProperty('--label-color', w.labels.color); st.setProperty('--label-shadow', w.labels.shadow);
  st.setProperty('--label-transform', w.labels.transform); st.setProperty('--label-spacing', w.labels.spacing);
  st.setProperty('--blocker', p.blocker); st.setProperty('--active', p.active);
  worldsEl.replaceChildren(...WORLDS.map((x) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = x.name; b.className = x.id === w.id ? 'on' : ''; b.onclick = () => { applyWorld(x); note(tr(`Welt: ${x.name}`, `World: ${x.name}`)); };
    return b;
  }));
  if (pulse) worldPulse = 1;
  renderCard();
}

/** A world can be a whole other app: it is shown in a frame instead of the sky. */
let embedEl: HTMLIFrameElement | null = null;
function showEmbed(src?: string) {
  document.body.classList.toggle('embedded', !!src);
  if (!src) { embedEl?.remove(); embedEl = null; return; }
  if (embedEl?.getAttribute('src') === src) return;
  embedEl?.remove();
  embedEl = document.createElement('iframe'); embedEl.id = 'embed'; embedEl.src = src; embedEl.title = world.name;
  document.body.append(embedEl);
}

/** orbit lines of the current movement model */
const drawnOrbits = () => motion.orbits ?? (world.motion ? [] : u.orbits);
let visibleOrbits: { orbit: ReturnType<typeof drawnOrbits>[number]; originalIndex: number }[] = [];
function allocOrbits() {
  const list = visibleOrbits = drawnOrbits().map((orbit, originalIndex) => ({ orbit, originalIndex })).filter(({ orbit }) => orbit.draw);
  orbitGeo.dispose(); orbitGeo = quad();
  attr.oC = inst(orbitGeo, 'iC', list.length, 3); attr.oAx = inst(orbitGeo, 'iAx', list.length, 3); attr.oAz = inst(orbitGeo, 'iAz', list.length, 3); attr.oRA = inst(orbitGeo, 'iRA', list.length, 2);
  list.forEach(({ orbit: o }, i) => { attr.oAx.array.set(o.ax, i * 3); attr.oAz.array.set(o.az, i * 3); });
  orbitGeo.instanceCount = list.length; orbitMesh.geometry = orbitGeo; orbitMesh.visible = list.length > 0;
}

// A picture as a disc in the scene with stars embedded in it (the Milky Way of the world "Weltall").
const textures = new Map<string, THREE.Texture>();
const texture = (url: string, done?: (t: THREE.Texture) => void) => {
  let t = textures.get(url);
  if (!t) { t = new THREE.TextureLoader().load(url, (x) => { x.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); x.needsUpdate = true; done?.(x); }); t.wrapS = THREE.RepeatWrapping; textures.set(url, t); }
  else if (t.image) done?.(t);
  return t;
};
const softGasEnabled=artGrade&&starQuery.get("gas")!=="0";
const softGas={value:0};
const discU = {uCentreHole:bgU.uCentreHole,uNucleus:{value:0}, uSoftGas:{value:0}, uCloudOrganic:{value:starQuery.get("cloud")==="round"?0:1}, uMap: { value: blackTex as THREE.Texture }, uFade: { value: 1 }, uCentre: { value: new THREE.Vector2(0.5, 0.5) }, uHalf: { value: 1 } };
let discMesh: THREE.Mesh | null = null, dstarMesh: THREE.Mesh | null = null;
let softGasMesh:THREE.Mesh|null=null;
let glowMesh: THREE.Mesh | null = null; const glow = { value: 0 };   // the soft clouds of light that stand for the picture when it is seen from the side (weltall/glow.ts)
let denseMeshes: {mesh:THREE.Mesh; bounds:THREE.Box3}[] = [], denseFull: THREE.Mesh | null = null, denseVisible=0, denseVisibleSectors=0;
const denseLight={value:1}, denseCutoff={value:1};
let nucleusStars:THREE.Mesh|null=null;const nucleusLight={value:0},nucleusCutoff={value:1};
let localStars:THREE.Mesh|null=null, localAnchor=-1, localVisible=0, localFade=0;
const localLight={value:0}, localCutoff={value:1}, localPos=new THREE.Vector3();
function starRanks(n:number){const a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=(i+0.5)/Math.max(1,n);return new THREE.InstancedBufferAttribute(a,1);}
function denseGeometry(data:Float32Array,ranks?:Float32Array){const g=quad(), n=data.length/4;g.setAttribute('iStar',new THREE.InstancedBufferAttribute(data,4));g.setAttribute('iRank',ranks?new THREE.InstancedBufferAttribute(ranks,1):starRanks(n));g.instanceCount=n;return g;}
function rankCount(g:THREE.InstancedBufferGeometry,cutoff:number){const a=g.getAttribute('iRank').array;let lo=0,hi=a.length;while(lo<hi){const m=(lo+hi)>>>1;if(a[m]<cutoff)lo=m+1;else hi=m;}return lo;}
function localStarData(n:number){
  const a=new Float32Array(n*4);let seed=77321;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  for(let i=0;i<n;i++){
    const phi=rnd()*Math.PI*2,y=rnd()*2-1,r=Math.sqrt(1-y*y),d=0.16+0.84*Math.cbrt(rnd());
    const thick=0.65+0.35*rnd();a.set([Math.cos(phi)*r*d,y*d*thick,Math.sin(phi)*r*d,rnd()],i*4);
  }
  return a;
}
function updateLocalStars(dt:number){
  if(!localStars)return;
  const target=selected>0?selected:follow>0?follow:-1;
  const wanted=target>0&&cam.dist<230;
  if(localAnchor!==target&&localFade>0.005)localFade=Math.max(0,localFade-dt*3);
  else {
    if(localAnchor!==target)localAnchor=target;
    if(localAnchor>0&&u.bodies[localAnchor]){
      bodyPos(localAnchor,localPos);localStars.position.copy(localPos);
      const radius=Math.max(35,Math.min(160,(motion.size[localAnchor]??1)*18));localStars.scale.setScalar(radius);localStars.rotation.y=u.bodies[localAnchor].seed*Math.PI*2;
    }
    const range=localAnchor>0?camera.position.distanceTo(localStars.position):Infinity;
    const goal=wanted&&localAnchor===target?1-THREE.MathUtils.smoothstep(range,28,155):0;
    localFade+=(goal-localFade)*Math.min(1,dt*4);
  }
  localLight.value=(artGrade?0.28:0.36)*localFade;
  localCutoff.value=Math.max(0.01,Math.min(1,localFade*1.35));
  const geo=localStars.geometry as THREE.InstancedBufferGeometry;geo.instanceCount=rankCount(geo,localCutoff.value);
  localStars.visible=localFade>0.005&&localAnchor>0;
  localVisible=localStars.visible?geo.instanceCount:0;
}
const denseFrustum=new THREE.Frustum(), denseClip=new THREE.Matrix4(), denseRotation=new THREE.Matrix4(), denseProjection=new THREE.Matrix4();
const denseCulling=starQuery.get('cull')!=='0';
function updateDenseVisibility(angle:number,warp:number){
  if(!denseFull)return;
  denseFull.rotation.y=angle;
  // Smooth distance LOD. The same deterministic prefix stays alive as detail grows.
  const ratio=cam.dist/Math.max(1,motion.disc?.half??1);
  const near=1-THREE.MathUtils.smoothstep(ratio,0.10,1.0);
  denseCutoff.value=0.018+0.982*near;
  denseLight.value=artGrade?0.10+0.30*near:0.18+0.62*near;
  // Expand the frustum for all possible 75-pixel warp tails plus the point radius.
  const pad=warp>0.001?80:4;
  denseProjection.copy(camera.projectionMatrix);
  denseProjection.elements[0]/=1+2*pad/Math.max(1,shared.uRes.value.x);
  denseProjection.elements[5]/=1+2*pad/Math.max(1,shared.uRes.value.y);
  denseRotation.makeRotationY(angle);
  denseClip.multiplyMatrices(denseProjection,camera.matrixWorldInverse).multiply(denseRotation);
  denseFrustum.setFromProjectionMatrix(denseClip);
  denseVisible=0;denseVisibleSectors=0;
  let visibleCapacity=0;
  for(const {mesh,bounds} of denseMeshes){
    mesh.rotation.y=angle;mesh.visible=denseFrustum.intersectsBox(bounds);
    const g=mesh.geometry as THREE.InstancedBufferGeometry,n=g.getAttribute('iStar').count;
    g.instanceCount=rankCount(g,denseCutoff.value);
    if(mesh.visible){visibleCapacity+=n;denseVisible+=g.instanceCount;denseVisibleSectors++;}
  }
  // At a distance, a single draw and a tiny stable subset beats lots of sector draws.
  denseFull.visible=!denseCulling||ratio>0.65||visibleCapacity>globalBudget*0.78;
  const full=denseFull.geometry as THREE.InstancedBufferGeometry;full.instanceCount=rankCount(full,denseCutoff.value);
  if(denseFull.visible){for(const {mesh} of denseMeshes)mesh.visible=false;denseVisible=full.instanceCount;denseVisibleSectors=1;}
}
function nucleusStarData(n:number){
  const a=new Float32Array(n*4);let seed=918273;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  for(let i=0;i<n;i++){
    const phi=rnd()*Math.PI*2,y=rnd()*2-1,s=Math.sqrt(1-y*y),r=7+100*Math.pow(rnd(),2.3);
    a.set([Math.cos(phi)*s*r,y*r*0.78,Math.sin(phi)*s*r,rnd()],i*4);
  }
  return a;
}
function setupDisc() {
  if (glowMesh) { scene.remove(glowMesh); glowMesh.geometry.dispose(); (glowMesh.material as THREE.Material).dispose(); glowMesh = null; }
  for (const m of [discMesh, dstarMesh, softGasMesh, denseFull, localStars,nucleusStars, ...denseMeshes.map(x=>x.mesh)]) if (m) { scene.remove(m); m.geometry.dispose(); (m.material as THREE.Material).dispose(); }
  discMesh = dstarMesh = softGasMesh = denseFull = localStars = nucleusStars = null; localFade=0;localAnchor=-1;localVisible=0; denseMeshes=[]; denseVisible=0; denseVisibleSectors=0;
  const d = motion.disc; if (!d) return;
  discU.uMap.value = texture(d.image); discU.uCentre.value.set(d.centre[0], d.centre[1]); discU.uHalf.value = d.half;
  bgU.uArtMap.value=discU.uMap.value;bgU.uArtCentre.value.copy(discU.uCentre.value);bgU.uArtHalf.value=d.half;
  const x0 = -d.centre[0] * 2 * d.half, x1 = (1 - d.centre[0]) * 2 * d.half, z0 = -d.centre[1] * 2 * d.half, z1 = (1 - d.centre[1]) * 2 * d.half;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([x0, 0, z0, x1, 0, z0, x1, 0, z1, x0, 0, z1]), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 1, 1, 1, 1, 0, 0, 0]), 2));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  discMesh = new THREE.Mesh(g, material(DISC_VERT, DISC_FRAG, discU, 'add'));
  (discMesh.material as THREE.ShaderMaterial).side = THREE.DoubleSide;
  const sg = quad(), sa = new THREE.InstancedBufferAttribute(d.stars, 4); sg.setAttribute('iStar', sa); sg.instanceCount = d.stars.length / 4;
  dstarMesh = new THREE.Mesh(sg, material(DSTAR_VERT, DSTAR_FRAG, discU, 'add'));
  discMesh.renderOrder = 0.4; dstarMesh.renderOrder = 0.6;
  for (const m of [discMesh, dstarMesh]) { m.frustumCulled = false; scene.add(m); }
  if (photoStars && world.id === 'weltall') {
    const places = glowPlaces(d.stars), gg = quad(); gg.setAttribute('iStar', new THREE.InstancedBufferAttribute(places, 4)); gg.instanceCount = places.length / 4;
    glowMesh = new THREE.Mesh(gg, material(GLOW_VERT, GLOW_FRAG, { ...discU, uGlow: glow }, 'add'));
    glowMesh.frustumCulled = false; glowMesh.renderOrder = 0.45; glowMesh.visible = false; scene.add(glowMesh);
  }
  if(softGasEnabled&&world.id==='weltall'){
    // Sparse colored clouds reuse the actual spiral-arm positions. No extra Mind objects.
    const n=Math.min(1600,Math.floor(d.stars.length/4/12)),data=new Float32Array(n*4);
    for(let i=0;i<n;i++){const j=Math.floor(i*d.stars.length/4/n)*4;data.set(d.stars.subarray(j,j+4),i*4);}
    const g=quad();g.setAttribute('iStar',new THREE.InstancedBufferAttribute(data,4));g.instanceCount=n;
    softGasMesh=new THREE.Mesh(g,material(DSTAR_VERT,DSTAR_FRAG,{...discU,uSoftGas:softGas},'add'));
    softGasMesh.frustumCulled=false;softGasMesh.renderOrder=0.48;softGasMesh.visible=false;scene.add(softGasMesh);
  }
  if(blackHoleEnabled&&world.id==='weltall'&&photoStars){
    nucleusStars=new THREE.Mesh(denseGeometry(nucleusStarData(Math.min(22000,Math.max(4500,Math.floor(denseCount*0.045))))),material(DENSE_VERT,DENSE_FRAG,{...discU,uDenseLight:nucleusLight,uDenseCutoff:nucleusCutoff,uDenseLocal:{value:1},uNucleus:{value:1}},'add'));
    nucleusStars.frustumCulled=false;nucleusStars.visible=false;nucleusStars.renderOrder=0.58;scene.add(nucleusStars);
  }
  if (denseCount > 0 && world.id === 'weltall') {
    const full=denseGeometry(denseGalaxyStars(d.half,globalBudget));
    denseFull=new THREE.Mesh(full,material(DENSE_VERT,DENSE_FRAG,{...discU,uDenseLight:denseLight,uDenseCutoff:denseCutoff,uDenseLocal:{value:0}},'add'));denseFull.frustumCulled=false;denseFull.renderOrder=0.55;scene.add(denseFull);
    const sectors=denseCulling?denseGalaxySectors(d.half,globalBudget):[];
    for(const sector of sectors){
      const dg=denseGeometry(sector.data,sector.ranks);
      const mesh=new THREE.Mesh(dg,material(DENSE_VERT,DENSE_FRAG,{...discU,uDenseLight:denseLight,uDenseCutoff:denseCutoff,uDenseLocal:{value:0}},'add'));mesh.frustumCulled=false;mesh.renderOrder=0.55;scene.add(mesh);
      denseMeshes.push({mesh,bounds:new THREE.Box3(new THREE.Vector3(...sector.min as [number,number,number]),new THREE.Vector3(...sector.max as [number,number,number]))});
    }
    denseVisible=globalBudget;denseVisibleSectors=denseMeshes.length;
    if(localBudget>0){localStars=new THREE.Mesh(denseGeometry(localStarData(localBudget)),material(DENSE_VERT,DENSE_FRAG,{...discU,uDenseLight:localLight,uDenseCutoff:localCutoff,uDenseLocal:{value:1}},'add'));localStars.frustumCulled=false;localStars.visible=false;localStars.renderOrder=0.57;scene.add(localStars);}
  }
}

// A world's own scenery and models (world.scene), e.g. the reef with its animals.
let worldScene: WorldScene | null = null;
function setupScene() {
  if (worldScene) { scene.remove(worldScene.object); worldScene.dispose(); worldScene = null; }
  if (!world.scene || !u.bodies.length) return;
  worldScene = world.scene({ u, size: motion.size, uniforms: { uTime: shared.uTime, uCam: bgU.uCam, uBgA: bgU.uBgA, uBgB: bgU.uBgB, uBgC: bgU.uBgC }, state: (i) => (running.has(u.bodies[i].id) ? 2 : u.bodies[i].node.blocker ? 1 : 0) });
  scene.add(worldScene.object);
}

// Constellation lines (motion.links): the branches between bodies, like the lines of a star sign.
let linkMesh: THREE.LineSegments | null = null;
function setupLinks() {
  if (linkMesh) { scene.remove(linkMesh); linkMesh.geometry.dispose(); (linkMesh.material as THREE.Material).dispose(); linkMesh = null; }
  const l = motion.links; if (!l?.length) return;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(l.length * 6), 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('aAlpha', new THREE.BufferAttribute(new Float32Array(l.length * 2), 1).setUsage(THREE.DynamicDrawUsage));
  linkMesh = new THREE.LineSegments(g, material(LINK_VERT, LINK_FRAG, orbitU, 'add'));
  linkMesh.frustumCulled = false; linkMesh.renderOrder = 2.5; scene.add(linkMesh);
}
function updateLinks() {
  const l = motion.links; if (!linkMesh || !l) return;
  const pos = linkMesh.geometry.getAttribute('position') as THREE.BufferAttribute, al = linkMesh.geometry.getAttribute('aAlpha') as THREE.BufferAttribute, k = bgU.uNebK.value;
  l.forEach((x, n) => {
    pos.array.set([P[x.a * 3], P[x.a * 3 + 1], P[x.a * 3 + 2], P[x.b * 3], P[x.b * 3 + 1], P[x.b * 3 + 2]], n * 6);
    const lit = selected === x.a || selected === x.b ? 1.8 : 1, a = (x.region ? 0.5 * k : 0.22 * (1 - k)) * lit;
    al.array[n * 2] = a; al.array[n * 2 + 1] = a;
  });
  pos.needsUpdate = al.needsUpdate = true;
}

// Regions with their own picture (world.backdrops): the photograph surrounds the camera near that node.
let starLike = new Set<number>(), nebula = 0, nebulaOf: Backdrop | null = null;
const loading = new Set<Backdrop>();
function markStars() {
  starLike = new Set();
  for (const bd of world.backdrops ?? []) for (const b of u.bodies) if (b.kind !== 'person' && b.path.some((p) => p.id === bd.node) && !(b.id === bd.node && motion.place?.(bd.node))) starLike.add(b.i);
}
function loadBackdrop(bd: Backdrop) {
  if (loading.has(bd)) return;
  loading.add(bd);
  const fit = bd.images.filter((i) => i.width <= renderer.capabilities.maxTextureSize).sort((a, b) => a.width - b.width);
  const use = (t: THREE.Texture) => { if (nebulaOf === bd || !nebulaOf) { bgU.uNeb.value = t; nebulaOf = bd; } };
  if (!fit.length) return;
  texture(fit[0].url, (t) => {
    use(t); if (fit.length > 1) texture(fit[fit.length - 1].url, use);   // small one first, then the sharp one
    // a picture that is a 3D gas cloud: built once from the small picture
    if (bd.volume) void bd.volume(t.image as HTMLImageElement).then((g) => { const x = new THREE.Texture(g.image); x.generateMipmaps = false; x.minFilter = x.magFilter = THREE.LinearFilter; x.needsUpdate = true; clouds.set(bd, { tex: x, g }); }).catch((e) => console.warn('Gaswolke:', e));
  });
}
const clouds = new Map<Backdrop, { tex: THREE.Texture; g: GasCloud }>();
function updateBackdrop(dt: number) {
  if (through && !flight) { const h = through; through = null; arrive(h); }
  else if (through && flight && through.anchor >= 0) flight.toTarget.copy(holeBeside(through.far, through.anchor).pos);   // the contact moves on its orbit
  const at = flight ? flight.toFollow : follow, body = u.bodies[at];
  // in another Mind's galaxy (its place far outside the disc, galaxy.ts → apart) its picture surrounds the camera;
  // its contact in the Milky Way is an ordinary body. Elsewhere the deepest branch with a picture wins (a sub-branch
  // may have its own inside a branch that has one).
  const mind = mindAround(); mindNow = mind;
  if (mind && follow < 0 && !flight) auto = false;      // in the galaxy one stands in its middle: no circling
  const bd = mind?.bd ?? (body ? [...body.path].reverse().map((p) => world.backdrops?.find((b) => b.node === p.id && !(p.id === body.id && motion.place?.(b.node)))).find((b) => !!b) ?? null : null);
  let want = 0;
  if (bd) {
    loadBackdrop(bd);
    const i = u.byId.get(bd.node) ?? at, R = motion.frame(i, true), pl = motion.place?.(bd.node);
    if (nebulaOf !== bd && nebula < 0.02) { nebulaOf = bd; const t = bd.images.map((x) => textures.get(x.url)).filter((x) => x?.image).pop(); if (t) bgU.uNeb.value = t; }
    if (nebulaOf === bd && bgU.uNeb.value !== blackTex) want = pl ? 1 - Math.min(1, Math.max(0, (camera.position.distanceTo(v3(pl.centre)) - pl.r * 2.5) / (pl.r * 2.5))) : 1 - Math.min(1, Math.max(0, (cam.dist - R * 1.3) / (R * 3)));
    // a constellation sits exactly on the stars of its picture, so there the picture must not shift with the camera
    if (pl || motion.view?.(i)) bgU.uNebOff.value.set(0, 0);
    else bgU.uNebOff.value.set((camera.position.x - P[i * 3] + camera.position.z - P[i * 3 + 2]) / R * 0.0035, (camera.position.y - P[i * 3 + 1]) / R * 0.0035);
  }
  nebula += (want - nebula) * Math.min(1, dt * 1.6);
  bgU.uNebSpan.value.set(nebulaOf?.span?.[0] ?? 1, nebulaOf?.span?.[1] ?? 1);
  bgU.uNebK.value = nebula * nebula * (3 - 2 * nebula);
  // the gas cloud sits around the middle of the region: where the camera stands when it looks at the region's root
  const cloud = nebulaOf ? clouds.get(nebulaOf) : undefined, hub = nebulaOf ? u.byId.get(nebulaOf.node) : undefined, hv = hub !== undefined ? motion.view?.(hub) : null;
  if (cloud && hub !== undefined && hv) {
    const cp = Math.cos(hv.pitch);
    bgU.uVol.value = cloud.tex; bgU.uVolK.value = bgU.uNebK.value;
    bgU.uVolC.value.set(P[hub * 3] + hv.dist * cp * Math.sin(hv.yaw), P[hub * 3 + 1] + hv.dist * Math.sin(hv.pitch), P[hub * 3 + 2] + hv.dist * cp * Math.cos(hv.yaw));
    bgU.uVolR.value.set(cloud.g.shell[0] * hv.dist, cloud.g.shell[1] * hv.dist); bgU.uVolS.value.set(cloud.g.dust, cloud.g.glow); bgU.uVolP.value.set(cloud.g.tiles[0], cloud.g.tiles[1], cloud.g.res);
  } else bgU.uVolK.value = 0;
  if (motion.disc) discU.uFade.value = (1 - 0.9 * bgU.uNebK.value) * (0.3 + 0.7 * Math.min(1, Math.max(0, (cam.dist / motion.disc.half - 0.04) / 0.55)));
  // the galaxies of other Minds (world.far) stand fixed in the sky, always (only the one around the camera is not
  // drawn). Beside the selected contact a wormhole opens with that galaxy in its throat; a click flies through it
  // (enterHole). In the galaxy a wormhole back shows the Milky Way.
  let hd = Infinity, near: Far | null = null;
  // Render the expensive portal only for the chosen contact, during passage, or as the way home.
  hole = null;
  if (through) hole = through.anchor >= 0 ? holeBeside(through.far, through.anchor) : through;
  else if (mind) hole = mind.back;
  else if (selected >= 0) {
    const f = world.far?.find((x) => x.anchor === u.bodies[selected]?.id);
    if (f) { near = f; hole = holeBeside(f, selected); hd = camera.position.distanceTo(hole.pos); }
  }
  const seen: Far[] = [];
  const slots = [[bgU.uFar, bgU.uFarK, bgU.uFarDir, bgU.uFarSize], [bgU.uFar2, bgU.uFarK2, bgU.uFarDir2, bgU.uFarSize2]] as const;
  slots.forEach(([tex, k, dir, size], n) => {
    const f = world.far?.[n];
    if (!f) { k.value = 0; return; }
    tex.value = loaded(f.image);
    // where its place is (galaxy.ts → apart) it stands in space and grows as one comes nearer; else far off in the sky
    const pl = f.anchor ? motion.place?.(f.anchor) : null, d = pl ? camera.position.distanceTo(v3(pl.centre)) : 0;
    const w = pl ? Math.min(3, pl.width / Math.max(d, 1e-3)) : Math.tan((f.size * Math.PI) / 360) * 2;
    if (pl) dir.value.copy(v3(pl.centre)).sub(camera.position).normalize(); else dir.value.set(...f.dir).normalize();
    size.value.set(w, w / f.aspect);
    k.value = tex.value === blackTex || mind?.far === f ? 0 : 1;
    if (k.value > 0 && bgU.uFwd.value.dot(dir.value) > Math.cos(((camera.fov * 0.9) * Math.PI) / 180)) seen.push(f);
  });
  if (hole) {
    const img = hole.home ? motion.disc?.image ?? hole.far.image : hole.far.image;
    bgU.uHoleTex.value = loaded(img); bgU.uHoleSize.value.set(1, hole.home ? 1 : 1 / hole.far.aspect);
  }
  if (hole && bgU.uHoleTex.value !== blackTex) {
    bgU.uHole.value.copy(hole.pos); bgU.uHoleR.value.set(hole.r, 1);
    // its tube points where it leads: at its galaxy, or back home at the contact
    const pl = hole.far.anchor ? motion.place?.(hole.far.anchor) : null, a = hole.far.anchor ? u.byId.get(hole.far.anchor) : undefined;
    const to = hole.home ? (a !== undefined ? bodyPos(a) : new THREE.Vector3()) : pl ? v3(pl.centre) : null;
    if (to && to.distanceToSquared(hole.pos) > 1e-6) bgU.uHoleAxis.value.copy(to).sub(hole.pos).normalize();
    if (near && hd < hole.r * 40 && !seen.includes(near)) seen.push(near);
  } else bgU.uHoleR.value.y = 0;
  const text = [world.credit, bd && nebula > 0.3 ? bd.credit : '', ...seen.map((f) => f.credit)].filter(Boolean).join(' · ');
  if (creditEl.textContent !== text) creditEl.textContent = text;
}
const creditEl = $('credit');
/** a picture once it has loaded (black until then) */
const loaded = (url: string) => { const t = texture(url); return t.image ? t : blackTex; };
// ---------- wormholes to the galaxies of other Minds ----------
type Far = NonNullable<World['far']>[number];
interface Hole { pos: THREE.Vector3; r: number; far: Far; home: boolean; /** the contact it sits beside (-1 = the way back) */ anchor: number }
let hole: Hole | null = null, through: Hole | null = null, holeHover = false, mindNow: ReturnType<typeof mindAround> = null;
/** the selected contact becomes a wormhole; otherwise it is a normal star */
const holeBeside = (far: Far, a: number): Hole => ({ pos: bodyPos(a), r: (u.bodies[a]?.radius ?? 1) * 3 + 1.2, far, home: false, anchor: a });
/** the galaxy of another Mind the camera is in, with its wormhole back (left of where one looks) */
function mindAround(): { bd: Backdrop; far: Far; back: Hole } | null {
  for (const f of world.far ?? []) {
    const pl = f.anchor ? motion.place?.(f.anchor) : null, bd = pl && world.backdrops?.find((b) => b.node === f.anchor);
    if (!pl || !bd || camera.position.distanceTo(v3(pl.centre)) > pl.r * 5) continue;
    const look = v3(pl.look), side = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), look).normalize();
    return { bd, far: f, back: { pos: v3(pl.centre).addScaledVector(look, pl.r * 0.62).addScaledVector(side, pl.r * 0.1).add(new THREE.Vector3(0, -pl.r * 0.1, 0)), r: pl.r * 0.06, far: f, home: true, anchor: -1 } };
  }
  return null;
}
/** right in front of the hole, looking into it along the current line of sight (its throat then fills the view) */
const intoHole = (h: Hole) => ({ follow: -1, target: h.pos.clone(), dist: h.r * 0.7, yaw: cam.yaw, pitch: cam.pitch });
function enterHole(h: Hole) {
  history.push(viewOf()); selected = -1; hover = -1; renderCard();
  if (!h.home) { const bd = world.backdrops?.find((b) => b.node === h.far.anchor); if (bd) loadBackdrop(bd); }
  fly({ ...intoHole(h), warp: 1 }); through = h;
  note(h.home ? tr('Durchs Wurmloch zurück in die Milchstraße.', 'Through the wormhole back to the Milky Way.') : tr(`Durchs Wurmloch zu ${h.far.name}s Mind.`, `Through the wormhole to ${h.far.name}'s Mind.`));
}
/** out of the throat on the other side */
function arrive(h: Hole) {
  const a = h.far.anchor ? u.byId.get(h.far.anchor) : undefined;
  if (a === undefined) return;
  if (h.home) {                                           // out of the wormhole beside the contact, then to the contact
    const o = holeBeside(h.far, a);
    follow = -1; cam.target.copy(o.pos); cam.dist = o.r * 0.7;
    nebula = 0; bgU.uNebK.value = 0;
    goTo(a, false, false);
    return;
  }
  const pl = motion.place?.(h.far.anchor!), bd = world.backdrops?.find((b) => b.node === h.far.anchor);
  if (!pl || !bd) return;
  const look = v3(pl.look), yaw = Math.atan2(-look.x, -look.z), pitch = Math.asin(-look.y);
  follow = -1; auto = false; cam.target.copy(v3(pl.centre)).addScaledVector(look, pl.r); cam.dist = pl.r * 2.4; cam.yaw = yaw; cam.pitch = pitch;
  const t = bd.images.map((x) => textures.get(x.url)).filter((x) => x?.image).pop();
  if (t) { nebulaOf = bd; bgU.uNeb.value = t; nebula = 1; }  // the galaxy around you at once: you come out of its throat
  fly({ follow: -1, target: cam.target.clone(), dist: pl.r, yaw, pitch, warp: 0.35 });
  const shared = u.bodies.filter((b) => b.id !== h.far.anchor && b.path.some((p) => p.id === h.far.anchor)).length;
  note(shared ? tr(`${h.far.name}s Mind: ${shared} geteilte Knoten.`, `${h.far.name}'s Mind: ${shared} shared nodes.`) : tr(`${h.far.name}s Galaxie – noch hat ${h.far.name} nichts mit dir geteilt.`, `${h.far.name}'s galaxy – ${h.far.name} has not shared anything with you yet.`));
}
/** first click: to the contact (its card, its buttons); once there, the next one goes through */
function holeClick(h: Hole) {
  if (h.home || (selected === h.anchor && follow === h.anchor && !flight)) { enterHole(h); return; }
  goTo(h.anchor); note(tr(`Kurs auf ${u.bodies[h.anchor].node.title} – noch ein Klick, und es geht durchs Wurmloch.`, `Heading for ${u.bodies[h.anchor].node.title} – one more click and you go through the wormhole.`));
}
/** is the screen point (css px) on the wormhole? */
function onHole(x: number, y: number): boolean {
  if (!hole || bgU.uHoleR.value.y <= 0) return false;
  const c = hole.pos.clone(), e = hole.pos.clone().addScaledVector(new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion), hole.r);
  if (c.clone().sub(camera.position).dot(fwdV) <= camera.near) return false;
  c.project(camera); e.project(camera);
  const px = (v: THREE.Vector3) => [(v.x * 0.5 + 0.5) * cssW, (0.5 - v.y * 0.5) * cssH];
  const [cx, cy] = px(c), [ex, ey] = px(e);
  return Math.hypot(x - cx, y - cy) < Math.max(14, Math.hypot(ex - cx, ey - cy) * 1.1);
}

function recolor() {
  colors = new Float32Array(Math.max(1, u.bodies.length) * 3);
  for (const b of u.bodies) colors.set(bodyColor(b), b.i * 3);
  // the body's own look (World.look): type, three knobs, two colours – 10 numbers per body, type -1 = none
  looks = new Float32Array(Math.max(1, u.bodies.length) * 10);
  for (const b of u.bodies) { const l = world.look?.(b); if (l) looks.set([l.type, ...l.knobs, ...l.colors[0], ...l.colors[1]], b.i * 10); else looks[b.i * 10] = -1; }
  if (attr.hColor) { u.hazes.forEach((h, i) => attr.hColor.array.set(bodyColor(u.bodies[h.body]), i * 3)); attr.hColor.needsUpdate = true; }
}

// ---------- data ----------
function rebuild(s: GraphState) {
  const keep = { sel: u.bodies[selected]?.id, fol: u.bodies[follow]?.id }, first = revision < 0;
  const old = new Map(u.bodies.map((b) => [b.id, b.i])), oldP = P, oldV = P2;
  // the galaxies of other Minds: stand-ins until they share
  u = buildUniverse(world.far ? withDemoShares(s) : s); revision = s.revision; lastState = s; talk.refreshed();
  ownerCockpit.setOwner(u.bodies[0]?.node.title);
  motion = (world.motion ?? orbitMotion)(u);
  // a changed state must not throw swimming fish back to the start: bodies that existed keep place and course
  motion.adopt?.((id) => { const i = old.get(id); return i === undefined ? null : [oldP[i * 3], oldP[i * 3 + 1], oldP[i * 3 + 2], oldV[i * 3], oldV[i * 3 + 1], oldV[i * 3 + 2]]; });
  const n = u.bodies.length;
  P = new Float32Array(Math.max(1, n) * 3); P2 = new Float32Array(Math.max(1, n) * 3); depth = new Float32Array(Math.max(1, n)); screen = new Float32Array(Math.max(1, n) * 4); order = u.bodies.map((b) => b.i);
  for (const g of [hazeGeo, bodyGeo]) g.dispose();
  bodyGeo = quad(); hazeGeo = quad();
  attr = {
    pos: inst(bodyGeo, 'iPos', n, 3), vel: inst(bodyGeo, 'iVel', n, 3), a: inst(bodyGeo, 'iA', n, 4), color: inst(bodyGeo, 'iColor', n, 3), state: inst(bodyGeo, 'iState', n, 4),
    look: inst(bodyGeo, 'iLook', n, 4), pal1: inst(bodyGeo, 'iPal1', n, 3), pal2: inst(bodyGeo, 'iPal2', n, 3),
    hPos: inst(hazeGeo, 'iPos', u.hazes.length, 3), hRS: inst(hazeGeo, 'iRS', u.hazes.length, 2), hColor: inst(hazeGeo, 'iColor', u.hazes.length, 3),
  };
  bodyGeo.instanceCount = n; hazeGeo.instanceCount = u.hazes.length;
  bodyMesh.geometry = bodyGeo; hazeMesh.geometry = hazeGeo;
  allocOrbits(); setupDisc(); setupLinks(); markStars(); setupScene();
  u.hazes.forEach((h, i) => { attr.hRS.array[i * 2] = h.radius; attr.hRS.array[i * 2 + 1] = u.bodies[h.body].seed; });
  recolor();
  selected = keep.sel ? u.byId.get(keep.sel) ?? -1 : -1;
  follow = keep.fol ? u.byId.get(keep.fol) ?? 0 : 0;
  if (first) { cam.dist = motion.home; if (motion.homeView) cam.yaw = motion.homeView.yaw; cam.pitch = motion.homeView ? motion.homeView.pitch : swims() ? 0.42 : motion.disc ? 0.8 : cam.pitch; const id = hashTarget(), sc = world.shows?.(); if (id) goTo(u.byId.get(id) ?? findBody(u, id), false, false); else if (sc) { showAim = sc.target(u); goTo(showAim, false, false); } if (sc) note(sc.title); }
  if (first && worldScene?.view) { const v = worldScene.view; flight = null; follow = -1; auto = false; selected = -1; cam.target.set(v[0], v[1], v[2]); cam.dist = v[3]; cam.yaw = Math.PI + 0.25; cam.pitch = 0.3; }
  renderCard();
}

async function loadState() {
  try {
    const pre = takePrefetched();
    let raw: unknown = pre;
    if (!raw) { const r = await fetch('/api/state'); if (!r.ok) throw new Error(String(r.status)); raw = await r.json(); }
    applyStateLang(raw as GraphState);
    const s = normalize(raw as GraphState);
    direct.sync(s);
    if (s.revision !== revision || !u.bodies.length) rebuild(s);
    document.body.classList.remove('offline');
  } catch { document.body.classList.add('offline'); if (revision < 0) note(tr('Keine Verbindung zum Mind-Server.', 'No connection to the Mind server.')); }
}
async function loadRuns() {
  try {
    const runs = await (await fetch('/api/bot/runs')).json() as ActivityRun[];
    const active = runs.filter(r => r.status === "läuft");
    const detailChanged = JSON.stringify(active) !== JSON.stringify(activityRuns);
    activityRuns = active;
    const next = new Set(runs.filter((r) => r.status === 'läuft').map((r) => r.nodeId));
    const changed = next.size !== running.size || [...next].some((id) => !running.has(id));
    running = next;
    if (changed || detailChanged) renderCard();
  } catch { /* server away: keep the last known runs */ }
}

// ---------- camera ----------
const bodyPos = (i: number, out = new THREE.Vector3()) => out.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]);
const viewOf = (): View => ({ follow: u.bodies[follow]?.id ?? null, selected: u.bodies[selected]?.id ?? null, target: [cam.target.x, cam.target.y, cam.target.z], dist: cam.dist, yaw: cam.yaw, pitch: cam.pitch });
const frameDist = (radius: number) => radius / Math.sin((FOV * Math.PI) / 360) * 1.08;
const bodyDist = (b: Body, wide: boolean) => frameDist(motion.frame(b.i, wide));

function fly(to: { follow: number; target?: THREE.Vector3; dist: number; yaw?: number; pitch?: number; warp?: number }) {
  through = null;                                     // a new course cancels a flight through a wormhole
  const dest = to.follow >= 0 ? bodyPos(to.follow) : to.target!.clone();
  const travel = dest.distanceTo(cam.target), big = Math.max(cam.dist, to.dist), ratio = Math.max(cam.dist / to.dist, to.dist / cam.dist);
  const warp = to.warp ?? (travel > 40 && travel > big * 1.2 ? 1 : ratio > 6 ? 0.6 : travel > big * 0.5 || ratio > 2.5 ? 0.25 : 0);
  flight = {
    t0: performance.now(), dur: warp >= 1 ? 2600 : warp > 0.4 ? 2000 : 1300, fTarget: cam.target.clone(), fDist: cam.dist, fYaw: cam.yaw, fPitch: cam.pitch,
    toFollow: to.follow, toTarget: dest, toDist: to.dist, toYaw: to.yaw ?? cam.yaw + (warp >= 1 ? 0.5 : 0.15), toPitch: to.pitch ?? cam.pitch, warp,
  };
}

/** Select a body and fly to it. `wide` frames its whole system (regions). */
function goTo(i: number, wide = false, remember = true): boolean {
  if (i < 0 || !u.bodies[i]) return false;
  if (remember) history.push(viewOf());
  selected = i; hover = -1;
  const b = u.bodies[i];
  const fixed = motion.view?.(i);                       // a constellation is looked at from its own side
  if (fixed) fly({ follow: i, dist: fixed.dist, yaw: fixed.yaw, pitch: fixed.pitch });
  else if (world.id==='weltall' && blackHoleEnabled && b.id==='owner' && !wide) fly({follow:i,dist:frameDist(motion.size[i]*5.05),pitch:0.23});
  else if (world.far?.some((f) => f.anchor === b.id)) fly({ follow: i, dist: frameDist(b.radius * 9), pitch: 0.32 });   // a contact that is a wormhole: with the bent space around it
  else fly({ follow: i, dist: bodyDist(b, wide), pitch: swims() ? 0.2 : b.children.length || wide ? 0.5 : 0.22 });
  // stay in the show case (with its knobs and colours) while looking around in it
  const show = /schau=/.test(location.hash) ? location.hash.slice(1).split('&').filter((x) => x && !x.startsWith('zu=')).join('&') : '';
  try { window.history.replaceState(null, '', '#' + (show ? show + '&' : '') + 'zu=' + encodeURIComponent(b.id)); } catch { /* ignore */ }
  renderCard();
  return true;
}
function goRegion(r: Region) {
  if (r.body >= 0) { goTo(r.body, true); return; }
  history.push(viewOf());
  selected = -1; renderCard();
  const own = motion.region?.(r.key);
  if (own) fly({ follow: own.follow, dist: frameDist(own.radius), pitch: swims() ? 0.2 : 0.95 });
  else fly({ follow: 0, dist: frameDist(world.motion ? motion.radius : r.radius), pitch: swims() ? 0.25 : 0.95 });
}
function overview() {
  history.push(viewOf());
  selected = -1; renderCard();
  const f = follow >= 0 ? follow : 0;
  fly({ follow: f, dist: frameDist(swims() ? motion.radius : bodyPos(f).length() + motion.radius), pitch: swims() ? 0.42 : 0.9, warp: 0.6 });
}
function back(): boolean {
  const v = history.pop();
  if (!v) return false;
  const f = v.follow ? u.byId.get(v.follow) ?? -1 : -1;
  selected = v.selected ? u.byId.get(v.selected) ?? -1 : -1;
  fly({ follow: f, target: v3(v.target), dist: v.dist, yaw: v.yaw, pitch: v.pitch });
  renderCard();
  return true;
}

function updateCamera(now: number, dt: number): number {
  let warp = 0;
  if (flight) {
    const f = flight, s = Math.min(1, (now - f.t0) / f.dur), e = s < 0.5 ? 4 * s * s * s : 1 - Math.pow(-2 * s + 2, 3) / 2;
    const dest = f.toFollow >= 0 ? bodyPos(f.toFollow) : f.toTarget;
    cam.target.lerpVectors(f.fTarget, dest, e);
    cam.dist = Math.exp(Math.log(f.fDist) + (Math.log(f.toDist) - Math.log(f.fDist)) * e);
    let dy = (f.toYaw - f.fYaw) % (Math.PI * 2); if (dy > Math.PI) dy -= Math.PI * 2; if (dy < -Math.PI) dy += Math.PI * 2;
    cam.yaw = f.fYaw + dy * e; cam.pitch = f.fPitch + (f.toPitch - f.fPitch) * e;
    warp = f.warp * Math.pow(Math.sin(Math.PI * s), 0.9);
    if (s >= 1) { follow = f.toFollow; flight = null; auto = !motion.view?.(follow); renderCard(); }   // no circling in front of a constellation: it just floats
  } else {
    if (follow >= 0 && u.bodies[follow]) bodyPos(follow, cam.target);
    if (keys.size && !typing()) {
      const fwd = new THREE.Vector3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)), right = new THREE.Vector3(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw)), move = new THREE.Vector3();
      const has = (...k: string[]) => k.some((x) => keys.has(x));
      if (has('w', 'arrowup')) move.add(fwd); if (has('s', 'arrowdown')) move.sub(fwd);
      if (has('d', 'arrowright')) move.add(right); if (has('a', 'arrowleft')) move.sub(right);
      if (has('e', ' ')) move.y += 1; if (has('q', 'c')) move.y -= 1;
      if (move.lengthSq()) { follow = -1; auto = false; cam.target.addScaledVector(move.normalize(), cam.dist * 0.9 * dt); }
    }
    if (auto && !compare) cam.yaw += dt * 0.035;
  }
  cam.pitch = Math.max(-1.5, Math.min(1.5, cam.pitch));
  const cp = Math.cos(cam.pitch);
  camera.position.set(cam.target.x + cam.dist * cp * Math.sin(cam.yaw), cam.target.y + cam.dist * Math.sin(cam.pitch), cam.target.z + cam.dist * cp * Math.cos(cam.yaw));
  camera.fov = FOV + 26 * warp;
  if (motion.yRange) camera.position.y = Math.max(motion.yRange[0], Math.min(motion.yRange[1], camera.position.y));
  if (motion.floorAt) camera.position.y = Math.max(camera.position.y, motion.floorAt(camera.position.x, camera.position.z) + 4);
  camera.near = Math.max(0.02, cam.dist * 0.01); camera.far = cam.dist + motion.radius * 4 + 1000;
  camera.lookAt(cam.target); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  return warp;
}

// ---------- labels ----------
interface Lbl { el: HTMLDivElement; text: string }
const labels = new Map<string, Lbl>();
startWhatsAppStatus();startEmailStatus();
import {directChat} from './direct.ts';
const direct=directChat(()=>renderCard());   // redraw so the message button at the contact is up to date
const messageMarkers=createMessageMarkers(labelsEl,id=>{const i=u.byId.get(id);if(i!==undefined)goTo(i);});
const PRIO: Record<string, number> = { focus: 0, hover: 1, star: 2, child: 3, region: 4 };
let focusAt: [number, number] | null = null;
// Screen-space targets use the same visible labels as the user, never transient hover labels.
let labelHits: {body:number; x:number; y:number; lx:number; by:number; width:number; radius:number}[] = [];
let orbitLeaders:OrbitLeader[]=[];
const orbitLabelChoices=new Map<string,number>();
let orbitLabelOwner='';

function updateLabels(w: number, h: number, pxPerUnit: (z: number) => number) {
  focusAt = null; labelHits=[]; orbitLeaders=[];
  direct.place(id=>u.byId.get(id),screen,w,h,camera.near,selected);
  messageMarkers(u.bodies.filter(b=>b.node.type==='Person'&&messageCount(b.id)).map(b=>{
    const j=b.i*4,x=screen[j],y=screen[j+1],radius=screen[j+3];
    return {id:b.id,name:b.node.title,x,y,radius,visible:screen[j+2]>camera.near&&x>=0&&x<=w&&y>=0&&y<=h};
  }));
  const expanded=selected>=0&&!flight&&mark.state.open&&mark.state.forId===u.bodies[selected]?.id;
  const childIds=new Set(expanded?u.bodies[selected].children:[]);
  const owner=expanded?u.bodies[selected].id:'';if(owner!==orbitLabelOwner){orbitLabelOwner=owner;orbitLabelChoices.clear();}
  const obstacles:LabelRect[]=[];
  if(expanded){
    for(const node of [card,$('dock'),$('top'),document.querySelector<HTMLElement>('.vox-ui .vox-side.r'),document.querySelector<HTMLElement>('.vox-ui .vox-side.l')]){
      if(!node||node.hidden)continue;const r=node.getBoundingClientRect();if(r.width&&r.height)obstacles.push({left:r.left-8,top:r.top-8,right:r.right+8,bottom:r.bottom+8});
    }
    obstacles.push({left:w/2-165,top:0,right:w/2+165,bottom:112});
  }
  const want = new Map<string, { cls: string; body: number; pos?: V3; text: string; extra: string }>();
  const add = (i: number, cls: string) => {
    const b = u.bodies[i]; if (!b) return;
    const cur = want.get(b.id); if (cur && PRIO[cur.cls] <= PRIO[cls]) return;
    const extra = (b.node.blocker ? ' blocked' : '') + (running.has(b.id) ? ' running' : '');
    want.set(b.id, { cls, body: i, text: b.node.title + (cls === 'star' && b.blockIn ? `  ● ${b.blockIn}` : ''), extra: extra + (cls === 'star' && b.blockIn ? ' has-block' : '') });
  };
  if (!world.motion) for (const r of u.regions) if (r.key.startsWith('tier') && r.orbit >= 0) want.set('region:' + r.key, { cls: 'region', body: -1, pos: orbitPoint(u, r.orbit, 0.9, tOrbit, P), text: r.label, extra: '' });
  for (const b of u.bodies) if (b.kind === 'sun' || b.kind === 'star' || b.kind === 'station') add(b.i, 'star');
  if (selected >= 0 && u.bodies[selected]) {
    const kids = u.bodies[selected].children.map((c) => u.bodies[c]).sort((a, b) => Number(!!b.node.isBot) - Number(!!a.node.isBot) || b.ext - a.ext).slice(0, 28);
    for (const k of kids) add(k.i, 'child');
    add(selected, 'focus');
  }
  for (const b of u.bodies) if (b.kind === 'person' && messageCount(b.id)) add(b.i, 'child');
  if (hover >= 0 && !want.has(u.bodies[hover]?.id)) add(hover, 'hover');
  if (mindNow) for (const b of u.bodies) if (b.id !== mindNow.bd.node && b.path.some((p) => p.id === mindNow!.bd.node)) add(b.i, b.children.length ? 'star' : 'child');   // in another Mind's galaxy: its branches by name
  if (hole?.home && holeHover && bgU.uHoleR.value.y > 0) want.set('hole', { cls: 'hover', body: -1, pos: [hole.pos.x, hole.pos.y - hole.r * 1.1, hole.pos.z], text: hole.home ? tr('Wurmloch · zurück zur Milchstraße', 'Wormhole · back to the Milky Way') : tr(`Wurmloch · ${hole.far.name}s Mind`, `Wormhole · ${hole.far.name}'s Mind`), extra: ' hole' });
  for (const [k, l] of labels) if (!want.has(k)) { l.el.remove(); labels.delete(k); }
  const placed: [number, number, number, number][] = [], v = new THREE.Vector3();
  const priority=(x:{cls:string;body:number})=>x.cls==='focus'?0:expanded&&childIds.has(x.body)?0.5:PRIO[x.cls];
  for (const [k, x] of [...want].sort((a, b) => priority(a[1])-priority(b[1]))) {
    const callout=expanded&&childIds.has(x.body);
    let l = labels.get(k);
    if (!l) { l = { el: document.createElement('div'), text: '' }; labelsEl.append(l.el); labels.set(k, l); }
    const sig=x.text+'|unread:'+messageCount(k);
    if (l.text !== sig) {
      const [title, badge] = x.text.split('  ● ');
      l.el.textContent = title; l.text = sig;
      if (badge) { const sp = document.createElement('span'); sp.className = 'badge'; sp.textContent = ' ● ' + badge; l.el.append(sp); }

    }
    l.el.className = `lbl ${x.cls}${x.extra}${callout?' orbit-callout':''}`;
    if (x.pos) v.set(x.pos[0], x.pos[1], x.pos[2]); else bodyPos(x.body, v);
    const z = v.clone().sub(camera.position).dot(fwdV);
    v.project(camera);
    const sx = (v.x * 0.5 + 0.5) * w, sy = (0.5 - v.y * 0.5) * h, pr = x.body >= 0 ? Math.max(3, (hole && hole.anchor === x.body ? hole.r * 1.05 : motion.size[x.body]) * pxPerUnit(z)) : 0;
    const bw = x.text.length * (x.cls === 'focus' ? 9 : callout?7.8:7) + 14 + (messageCount(k)?35:0);
    let by = sy + Math.min(pr, h) + 6, lx=sx;
    let show = z > camera.near && sx > -40 && sx < w + 40 && by > 0 && by < h + 10;
    if(callout){
      show=z>camera.near&&sx>=0&&sx<=w&&sy>=0&&sy<=h;
      if(show){
        const p=placeOrbitLabel(sx,sy,pr,bw,w,h,obstacles,screen[selected*4],screen[selected*4+1],orbitLabelChoices.get(k));
        if(p){lx=p.x;by=p.y;obstacles.push({...p.rect,left:p.rect.left-4,right:p.rect.right+4,top:p.rect.top-3,bottom:p.rect.bottom+3});orbitLeaders.push(p.leader);orbitLabelChoices.set(k,p.choice);}else show=false;
      }
    } else if (show && x.cls !== 'focus' && x.cls !== 'hover') {
      if (x.cls === 'child' && pr < 3.2 && selected >= 0 && cam.dist > motion.frame(selected, true) * 6) show = false;
      else show = !placed.some((p) => Math.abs(p[0] - sx) < (p[2] + bw) / 2 && Math.abs(p[1] - by) < 17) && (!expanded || !obstacles.some(p=>overlaps(labelRect(sx,by,bw),p)));
    }
    l.el.style.display = show ? '' : 'none';
    if (show) { l.el.style.transform = `translate(${lx.toFixed(1)}px, ${by.toFixed(1)}px) translateX(-50%)`; placed.push([lx, by, bw, 0]); }
    if(show && x.body>=0 && (x.cls!=='hover' || ['sun','star','station'].includes(u.bodies[x.body].kind) || (selected>=0&&u.bodies[selected]?.children.includes(x.body)))) labelHits.push({body:x.body,x:sx,y:sy,lx,by,width:bw,radius:pr});
    if (x.cls === 'focus') { focusAt = show ? [sx, by + 26] : null;
      if(expanded){
        const aw=Math.max(200,acts.offsetWidth+28,bw+20), ah=Math.max(110,acts.offsetHeight+38);
        obstacles.push({left:sx-aw/2,top:by-8,right:sx+aw/2,bottom:by+26+ah});
        const sr=Math.min(90,pr+12);obstacles.push({left:sx-sr,top:sy-sr,right:sx+sr,bottom:sy+sr});
      }
    }
  }
  const on = !!focusAt && !flight && [...acts.children].some((c) => !(c as HTMLElement).hidden);
  acts.style.display = on ? 'flex' : 'none';   // not '': that would drop the flex of the column, and the round talk button would stand at its left edge instead of in the middle
  if (on) acts.style.transform = `translate(${focusAt![0].toFixed(1)}px, ${focusAt![1].toFixed(1)}px) translateX(-50%)`;
}

// ---------- talking (talk.ts): Mind about everything, or the selected body's own bot ----------
function talkTarget(b: Body): TalkTarget {
  // a contact is never spoken for: the talk goes to the network bot, ABOUT the person (also where the contact has a bot of its own)
  const net = b.kind === 'person' ? u.bodies[u.byId.get('netzwerken') ?? -1] : undefined;
  const bot = net?.node.isBot ? net : b.node.isBot ? b : [...b.path].reverse().map((p) => u.bodies[u.byId.get(p.id) ?? -1]).find((x) => x && x.node.isBot);
  return { id: b.id, title: b.node.title, botId: bot?.id ?? null, botTitle: (bot?.id === CHANCELLOR_ID ? bot.node.agentProfile?.name : undefined) || bot?.node.title || '' };
}
function screenNote(): string {
  const b = u.bodies[selected];
  const kids = b ? b.children.slice(0, 12).map((c) => `${u.bodies[c].node.title} [${u.bodies[c].id}]`).join(', ') : '';
  if (getLang() !== 'de') return `View "Universe" (3D picture of the same Mind data, world ${world.name}; instead of the 2D map). `
    + (b ? `Selected and in view: ${world.kinds[b.kind]} "${b.node.title}" [${b.id}], path ${b.path.map((p) => p.title).join(' › ')}${b.node.blocker ? ', has a blocker' : ''}${kids ? `. In orbit: ${kids}` : ''}. ` : 'Nothing selected, looking at the centre. ')
    + `Camera distance ${cam.dist.toFixed(0)} of ${motion.radius.toFixed(0)} (radius of the whole). Controllable here: fly to nodes (ui_anzeigen node or camera.fly_to), zoom out (zoom fit).`;
  return `Ansicht „Universum“ (3D-Darstellung derselben Mind-Daten, Welt ${world.name}; statt der 2D-Karte). `
    + (b ? `Ausgewählt und im Blick: ${world.kinds[b.kind]} „${b.node.title}“ [${b.id}], Pfad ${b.path.map((p) => p.title).join(' › ')}${b.node.blocker ? ', hat einen Blocker' : ''}${kids ? `. Im Orbit: ${kids}` : ''}. ` : 'Nichts ausgewählt, Blick auf das Zentrum. ')
    + `Kamera-Abstand ${cam.dist.toFixed(0)} von ${motion.radius.toFixed(0)} (Radius des Ganzen). Steuerbar hier: Knoten anfliegen (ui_anzeigen node oder camera.fly_to), herauszoomen (zoom fit).`;
}
const talk = installTalk({
    chancellor: () => {
      const i = u.byId.get(CHANCELLOR_ID);
      const n = i === undefined ? undefined : u.bodies[i]?.node;
      return n?.isBot ? { id:n.id, title:n.agentProfile?.name || n.title, botId:n.id, botTitle:n.agentProfile?.name || n.title } : null;
    },
  screen: screenNote,
  fly: (id) => goTo(u.byId.get(id) ?? findBody(u, id)),
  overview,
  shot: () => { try { renderer.render(scene, camera); return canvas.toDataURL('image/jpeg', 0.7).split(',')[1] ?? null; } catch { return null; } },
  changed: () => { void loadRuns(); void loadState(); },
  thread: (botId, about) => {
    const owner = u.bodies[0]?.id, ms = (lastState?.botMessages ?? []).filter((m) => ((m.from === owner && m.to === botId) || (m.from === botId && m.to === owner)) && (!about || m.about === about) && (m.kind === 'frage' || m.kind === 'antwort'));
    return { threadId: ms.length ? ms[ms.length - 1].threadId : null, msgs: ms.slice(-8).map((m) => ({ role: m.from === owner ? 'user' as const : 'assistant' as const, content: m.text })) };
  },
});

// ---------- cockpit and info card ----------
const ownerCockpit = installOwnerCockpit(
  (id) => goTo(u.byId.get(id) ?? -1),
  () => { keys.clear(); void loadState(); void loadRuns(); },
);

function renderCard() {
  const b = u.bodies[selected];
  const isOwner = b !== undefined && b === u.bodies[0];
  card.hidden = !b || isOwner;
  ($('to-map') as HTMLAnchorElement).href = b ? '/?focus=' + encodeURIComponent(b.id) : '/';
  talk.setBody(b && !isOwner && !flight ? talkTarget(b) : null);   // talking works from afar: a marked body can be spoken to without flying there
  if (!b || isOwner) { clearWaChatCard(); acts.replaceChildren(); return; }
  const el = (tag: string, cls: string, text?: string) => { const e = document.createElement(tag); e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  const kind = [world.id==='weltall'&&b.kind==='sun'&&!blackHoleEnabled?tr('Zentralgestirn','Central star'):world.kinds[b.kind], b.node.type, b.node.isBot ? 'Bot' : '', b.tier ? TIER_LABELS[b.tier] : '', running.has(b.id) ? tr('läuft gerade','running now') : ''].filter(Boolean).join(' · ');
  const isPerson = b.kind === 'person' || b.node.type === 'Person';if(!isPerson)clearWaChatCard();
  const route = isPerson ? contactOriginPath(u,b.id) : b.path.slice(0,-1);
  const path = el('div', isPerson ? 'path contact-route' : 'path');

  route.forEach((p, i) => {
    if(isPerson && route.length<2) return;
    if (i) path.append(' › ');
    if(isPerson && p.id===b.id){path.append(el('span','route-current',p.title));return;}
    const a = el('button', '', p.title) as HTMLButtonElement; a.type = 'button'; a.onclick = () => goTo(u.byId.get(p.id) ?? -1); path.append(a);
  });
  const link = el('a', 'tomap', '2D') as HTMLAnchorElement; link.href = '/?focus=' + encodeURIComponent(b.id);
  const close = el('button', 'close', '×') as HTMLButtonElement; close.type = 'button'; close.title = tr('Auswahl aufheben', 'Clear selection'); close.onclick = () => { selected = -1; renderCard(); };
  // Show the actual question, not a count or a location. A click is an optional shortcut to its source.
  const blockers: Node[] = [];
  const pending: Body[] = [b];
  const visited = new Set<string>();
  for (let next = pending.shift(); next; next = pending.shift()) {
    if (visited.has(next.id)) continue;
    visited.add(next.id);
    const issue = next.node.blocker;
    if (issue) {
      const question = issue.question?.trim() || issue.text;
      if (next.id === b.id) {
        blockers.push(el('div', 'blocker', question));
      } else {
        const btn = el('button', 'blocker soft blocker-jump', question) as HTMLButtonElement;
        btn.type = 'button';
        btn.title = tr('Zum Blocker: ', 'To the blocker: ') + next.node.title;
        const targetId = next.id;
        btn.onclick = () => goTo(u.byId.get(targetId) ?? -1);
        blockers.push(btn);
      }
    }
    for (const i of next.children) {
      const child = u.bodies[i];
      if (child && child.blockIn) pending.push(child);
    }
  }
  const parts: (Node | null)[] = [close, el('h2', '', b.node.title), isPerson ? (route.length>1?path:null) : el('div', 'kind' + (running.has(b.id) ? ' running' : ''), kind), !isPerson && b.path.length > 1 ? path : null,
    ...blockers,
    isPerson ? emailCard(b.node) : null,
    isPerson ? waChatCard(b.node.connectionContact?.phone,b.id,b.node.title) : null,
    isPerson ? personBio(b.node) : (b.node.summary ? el('p', 'sum', b.node.summary.length > 220 ? b.node.summary.slice(0, 220).trimEnd() + ' …' : b.node.summary) : null),
    isPerson ? personFriends(lastState,b.id,id=>goTo(u.byId.get(id)??-1)) : (b.children.length ? el('div','kids',tr(`${b.children.length} im Orbit · ${b.desc} insgesamt`, `${b.children.length} in orbit · ${b.desc} in total`)) : null), link];
  const active = activityRuns.filter(r => r.nodeId === b.id);
  for (const r of active) {
    const message = (lastState?.botMessages ?? []).find(m => m.runId === r.id && m.kind === 'frage');
    const panel = el('div', 'run-detail');
    const source = u.bodies[u.byId.get(r.from) ?? -1]?.node.title ?? r.from;
    panel.append(el('strong', '', tr('Aktueller Auftrag', 'Current task')), el('div', 'run-task', activityPrompt(message?.text) || tr('Auftrag noch nicht verfügbar', 'Task not available yet')), el('div', 'run-meta', tr('Von ', 'From ') + source + tr(' · seit ', ' · since ') + new Date(r.startedAt).toLocaleTimeString(locale(), {hour:'2-digit', minute:'2-digit'})), el('div', 'run-step', activityLabel(r.steps.at(-1)?.text, getLang())), el('div', 'run-meta', tr('Letzte Aktivität: ', 'Last activity: ') + (r.steps.at(-1) ? new Date(r.steps.at(-1)!.at).toLocaleTimeString(locale()) : tr('nicht bestätigt', 'not confirmed'))));
    parts.splice(4, 0, panel);
  }
  if (!isPerson) {
    // topic nodes: one statement on first sight, the rest behind Details (node-card.ts)
    const runs = parts.filter((x): x is HTMLElement => x instanceof HTMLElement && x.classList.contains('run-detail'));
    card.classList.add('nc'); if (card.dataset.for !== b.id) { card.dataset.for = b.id; card.scrollTop = 0; }
    card.replaceChildren(...nodeCard({ u, b, kind, running: running.has(b.id), path: b.path.length > 1 ? path : null, blockers, runs, link, close, go: (id) => goTo(u.byId.get(id) ?? -1),
      openCard: () => ownerCockpit.showNode(b.id, b.node.title),
      files: fileCount(b.id) ? { count: fileCount(b.id), open: () => ownerCockpit.showNode(b.id, b.node.title, { files: true }) } : null,
      shown: b.node.shownFile && !b.node.remote ? { path: b.node.shownFile.path, note: b.node.shownFile.note, raw: `/api/node-raw?id=${encodeURIComponent(b.id)}&path=${encodeURIComponent(b.node.shownFile.path)}`, view: () => ownerCockpit.showNode(b.id, b.node.title, { file: b.node.shownFile!.path }), hide: () => void hideShown(b.id) } : null,
      ok: b.node.isBot && b.node.okNext?.text && !/^(nichts|nothing|-|–|keine?)\.?$/i.test(b.node.okNext.text.trim()) ? () => void giveOk(b.id) : null }));
  } else { card.classList.remove('nc'); card.replaceChildren(...parts.filter((x): x is Node => !!x)); }
  acts.replaceChildren(...[mark.buttons(b,throughBtn(b)), b.kind === 'person' ? null : (talk as { directButton?: HTMLElement }).directButton].filter((x): x is HTMLElement => !!x));   // talk to it, go through it
}
const ping = installPing();   // the ping wave through the galaxy (ping.ts)
const audienz = installAudienz();   // the planets come to the owner (audienz.ts)
const mark = installMark({ fly: (i) => { goTo(i); note(tr(`Kurs auf ${u.bodies[i].node.title}.`, `Heading for ${u.bodies[i].node.title}.`)); }, about: (i) => { if (selected !== i) { selected = i; renderCard(); } talk.setBody(talkTarget(u.bodies[i])); (talk as { directButton?: HTMLElement }).directButton?.click(); }, note });   // one click marks, the double click flies (mark.ts)
let lastClick = { i: -1, t: 0 };
/** buttons right under the selected body (updateLabels places them below its name) */
const acts = document.createElement('div');
acts.style.cssText = 'position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:auto;will-change:transform';
labelsEl.append(acts);
/** a contact that is a wormhole: the way through */
function throughBtn(b: Body): HTMLButtonElement | null {
  const f = world.far?.find((x) => x.anchor === b.id);
  if (!f) return null;
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'mark-b mark-wormhole'; btn.innerHTML='<svg viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="8" ry="4" transform="rotate(-35 10 10)"/><ellipse cx="10" cy="10" rx="4" ry="2" transform="rotate(-35 10 10)"/></svg>'; const tip=document.createElement('span');tip.textContent=tr(`Durchs Wurmloch zu ${f.name}s Mind`, `Through the wormhole to ${f.name}'s Mind`);btn.append(tip);btn.setAttribute('aria-label',tip.textContent);
  btn.onclick = (e) => {e.stopPropagation();enterHole(holeBeside(f,b.i));};
  return btn;
}

// ---------- commands (text and voice) ----------
let noteTimer = 0;
/** files per node folder, fetched once per card (CLAUDE.md / AGENTS.md are the bot's own) */
const fileCounts = new Map<string, number>();
function fileCount(id: string): number {
  if (!fileCounts.has(id)) {
    fileCounts.set(id, 0);
    void fetch(`/api/node-files?id=${encodeURIComponent(id)}`).then((r) => r.ok ? r.json() : []).then((f: { path: string }[]) => { const n = f.filter((x) => !/^(CLAUDE|AGENTS)\.md$/.test(x.path)).length; if (n) { fileCounts.set(id, n); renderCard(); } }).catch(() => { /* no folder */ });
  }
  return fileCounts.get(id) ?? 0;
}
/** Dismiss the file a bot shows – same rule as dg hide-file, on the owner's behalf */
async function hideShown(id: string) {
  try { await fetch('/api/dg', { method: 'POST', body: JSON.stringify({ cmd: 'hide-file', args: [], node: id, actor: 'owner', as: 'owner', mandate: 'owner', thread: '', depth: 0 }) }); } catch { /* offline */ }
  void loadState();
}
/** OK for one bot from the universe card – same call as the map's OK button */
async function giveOk(id: string) {
  const t = u.bodies[u.byId.get(id) ?? -1]?.node.title ?? id;
  try {
    const r = await fetch('/api/ok', { method: 'POST', body: JSON.stringify({ nodeId: id, scope: 'self' }) });
    const j = r.ok ? await r.json() as { started?: string[] } : null;
    note(j?.started?.length ? tr(`${t}: OK gegeben – arbeitet.`, `${t}: OK given – working.`) : tr(`${t}: kein Lauf gestartet.`, `${t}: no run started.`));
    void loadRuns();
  } catch { note(tr('OK konnte nicht gesendet werden.', 'Could not send the OK.')); }
}
function note(text: string) { say.textContent = text; say.classList.add('show'); clearTimeout(noteTimer); noteTimer = window.setTimeout(() => say.classList.remove('show'), 5000); }
function findWorld(name: string): World | undefined { const q = norm(name); return WORLDS.find((w) => [w.id, w.name, ...w.aliases].some((n) => norm(n) === q)) ?? WORLDS.find((w) => [w.name, ...w.aliases].some((n) => norm(n).startsWith(q) && q.length >= 3)); }

function command(raw: string): string {
  const text = raw.trim().replace(/[.!?…]+$/, '').trim(), l = text.toLowerCase();
  if (!text) return '';
  let m: RegExpMatchArray | null;
  if ((m = l.match(/^(?:welt|world|wechsle? (?:zur|in die) welt)\s+(.+)$/))) {
    const w = findWorld(m[1]);
    if (!w) return tr(`Die Welt „${m[1]}“ ist noch nicht freigeschaltet. Verfügbar: ${WORLDS.map((x) => x.name).join(', ')}.`, `The world "${m[1]}" is not unlocked yet. Available: ${WORLDS.map((x) => x.name).join(', ')}.`);
    applyWorld(w); return tr(`Welt: ${w.name}.`, `World: ${w.name}.`);
  }
  if (/zur(?:ü|ue)ck\b|^back$|go back/.test(l)) return back() ? tr('Zurück zur vorherigen Ansicht.', 'Back to the previous view.') : tr('Es gibt keine frühere Ansicht.', 'There is no earlier view.');
  if (/\benterprise\b|ins (?:welt)?all\b|herauszoomen|rauszoomen|(?:ü|ue)bersicht|gesamtansicht|zoom out|auftauchen/.test(l)) { overview(); return u.bodies[selected] ? tr(`Weit hinaus – Fokus bleibt auf ${u.bodies[selected].node.title}.`, `Far out – focus stays on ${u.bodies[selected].node.title}.`) : tr('Weit hinaus.', 'Far out.'); }
  if ((m = text.match(/^(?:zeige?(?: mir)?|show(?: me)?)\s+(?:(?:meine[nr]?|mein|die|den|das|der|my|the)\s+)?(.+)$/i))) {
    const r = findRegion(u, m[1]);
    if (!r) return tr(`Keine Region „${m[1]}“ gefunden.`, `No region "${m[1]}" found.`);
    goRegion(r); return tr(`Kurs auf ${r.label}.`, `Heading for ${r.label}.`);
  }
  const name = (text.match(/^(?:bringe? mich (?:zu[rm]?|nach)|warp (?:zu[rm]?|nach|to)|fliege? (?:zu[rm]?|nach)|gehe? zu[rm]?|take me to|go to|warp|zu[rm]?)\s+(.+)$/i)?.[1] ?? text).trim();
  const i = findBody(u, name);
  if (i >= 0) { goTo(i); return tr(`Kurs auf ${u.bodies[i].node.title}.`, `Heading for ${u.bodies[i].node.title}.`); }
  const w = findWorld(name);
  if (w) { applyWorld(w); return tr(`Welt: ${w.name}.`, `World: ${w.name}.`); }
  const r = findRegion(u, name);
  if (r) { goRegion(r); return tr(`Kurs auf ${r.label}.`, `Heading for ${r.label}.`); }
  return tr(`Kein Ziel gefunden für „${name}“.`, `No destination found for "${name}".`);
}

$<HTMLFormElement>('cmd').addEventListener('submit', (e) => { e.preventDefault(); const t = input.value; if (!t.trim()) return; note(command(t)); input.value = ''; input.blur(); });
type Recognition = { lang: string; interimResults: boolean; start(): void; stop(): void; onresult: ((e: { results: { 0: { transcript: string } }[] }) => void) | null; onend: (() => void) | null; onerror: ((e: { error: string }) => void) | null };
const SR = (window as unknown as Record<string, (new () => Recognition) | undefined>).SpeechRecognition ?? (window as unknown as Record<string, (new () => Recognition) | undefined>).webkitSpeechRecognition;
if (SR) {
  const rec = new SR(); let listening = false;
  rec.lang = locale(); rec.interimResults = false;
  rec.onresult = (e) => { const t = e.results[0][0].transcript; input.value = t; note(tr(`„${t}“ – ${command(t)}`, `"${t}" – ${command(t)}`)); input.value = ''; };
  rec.onend = () => { listening = false; mic.classList.remove('on'); };
  rec.onerror = (e) => note(e.error === 'not-allowed' ? tr('Mikrofon ist nicht freigegeben.', 'The microphone is not allowed.') : tr('Nichts verstanden.', 'Did not catch that.'));
  mic.onclick = () => { if (listening) { rec.stop(); return; } try { rec.start(); listening = true; mic.classList.add('on'); note(tr('Ich höre …', 'Listening …')); } catch { /* already started */ } };
} else mic.hidden = true;

// ---------- pointer, wheel, keys ----------
function pick(x: number, y: number): number {
  // Clicking the visible name is always intentional, even in a dense star field.
  let named=-1, ns=Infinity;
  for(const l of labelHits){
    const dx=Math.abs(x-l.lx),dy=Math.abs(y-l.by-7);
    if(dx<=l.width/2+5&&dy<=13){const score=dy+dx/Math.max(1,l.width);if(score<ns){ns=score;named=l.body;}}
  }
  if(named>=0)return named;
  // A labeled object owns a generous local halo. Tiny unlabeled stars cannot steal it.
  // After zooming in, neighbors separate in screen space and are independently selectable.
  for(const l of labelHits){
    const zone=Math.max(26,Math.min(64,l.radius+18)),d=Math.hypot(x-l.x,y-l.y);
    if(d<=zone){const score=d/zone;if(score<ns){ns=score;named=l.body;}}
  }
  if(named>=0)return named;
  let best = -1, bs = 1e9;
  for (const b of u.bodies) {
    const j = b.i * 4; if (screen[j + 2] <= 0) continue;
    const hit = Math.max(screen[j + 3], 12), d = Math.hypot(screen[j] - x, screen[j + 1] - y);
    if (d > hit) continue;
    const sc = d / hit + screen[j + 2] * 1e-6;
    if (sc < bs) { bs = sc; best = b.i; }
  }
  return best;
}
const pointers = new Map<number, { x: number; y: number }>();
let down: { x: number; y: number; moved: boolean } | null = null, pinch = 0;
canvas.addEventListener('pointerdown', (e) => {
  try { canvas.setPointerCapture(e.pointerId); } catch { /* synthetic pointer */ }
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  down = { x: e.clientX, y: e.clientY, moved: false }; pinch = 0; input.blur();
});
canvas.addEventListener('pointermove', (e) => {
  const p = pointers.get(e.pointerId);
  if (!p) { const h = pick(e.clientX, e.clientY); holeHover = h < 0 && onHole(e.clientX, e.clientY); if (h !== hover) hover = h; canvas.style.cursor = h >= 0 || holeHover ? 'pointer' : 'grab'; return; }
  const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinch && !flight) cam.dist = Math.max(minDist(), Math.min(motion.radius * 8, cam.dist * (pinch / d)));
    pinch = d; if (down) down.moved = true; return;
  }
  if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) down.moved = true;
  if (down?.moved && !flight) {
    auto = false;
    if (e.shiftKey) {
      // Pan in the camera's screen plane, so the scene follows the pointer.
      // Detach the camera from the followed body; otherwise the next frame resets the translation.
      follow = -1;
      const scale = 2 * cam.dist * Math.tan(camera.fov * Math.PI / 360) / Math.max(1, cssH);
      const m = camera.matrixWorld.elements;
      cam.target.x += scale * (-dx * m[0] + dy * m[4]);
      cam.target.y += scale * (-dx * m[1] + dy * m[5]);
      cam.target.z += scale * (-dx * m[2] + dy * m[6]);
      canvas.style.cursor = 'grabbing';
    } else { cam.yaw -= dx * 0.005; cam.pitch += dy * 0.005; }
  }
});
const release = (e: PointerEvent) => {
  const was = down; pointers.delete(e.pointerId); if (!pointers.size) down = null;
  if (was && !was.moved && e.type === 'pointerup') { const i = pick(e.clientX, e.clientY), h = hole && ((!hole.home && i === hole.anchor) || (i < 0 && onHole(e.clientX, e.clientY))) ? hole : null; if (h) holeClick(h); else if (i >= 0) {
    if (u.bodies[i] === u.bodies[0]) {
      selected = i; hover = -1; lastClick = { i: -1, t: 0 }; keys.clear();
      renderCard();
      ownerCockpit.show();
      return;
    }
    // one click marks the body and shows the way to it; only the double click flies there
    const t = performance.now(), twice = i === lastClick.i && t - lastClick.t < 420; lastClick = { i, t };
    if (twice) { goTo(i); note(tr(`Kurs auf ${u.bodies[i].node.title}.`, `Heading for ${u.bodies[i].node.title}.`)); } else { selected = i; hover = -1; renderCard(); note(tr(`${u.bodies[i].node.title} markiert – Doppelklick fliegt hin.`, `${u.bodies[i].node.title} marked – double-click flies there.`)); }
  } }
};
canvas.addEventListener('pointerup', release); canvas.addEventListener('pointercancel', release);
canvas.addEventListener('pointerleave', () => { hover = -1; });
const minDist = () => (follow >= 0 && u.bodies[follow] ? motion.size[follow] * 2.4 : 0.5);
canvas.addEventListener('wheel', (e) => { e.preventDefault(); if (flight) return; cam.dist = Math.max(minDist(), Math.min(motion.radius * 8, cam.dist * Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0014)))); }, { passive: false });
window.addEventListener('keydown', (e) => {
  if (ownerCockpit.open) return;
  if (typing()) { if (e.key === 'Escape' && document.activeElement === input) input.blur(); return; }
  if (e.metaKey || e.ctrlKey || e.altKey || (e.key === 'Enter' && e.target instanceof HTMLButtonElement)) return;
  if (e.key === '/' || e.key === 'Enter') { e.preventDefault(); if ($('talk').hidden) document.querySelector<HTMLButtonElement>('.tb.mind')?.click(); else talk.focusText(); return; }
  if (e.key === 'Escape') { selected = -1; renderCard(); return; }
  if (e.key === 'Backspace') { note(back() ? tr('Zurück zur vorherigen Ansicht.', 'Back to the previous view.') : tr('Es gibt keine frühere Ansicht.', 'There is no earlier view.')); return; }
  keys.add(e.key.toLowerCase());
  if (e.key.startsWith('Arrow') || e.key === ' ') e.preventDefault();
});
window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
window.addEventListener('blur', () => keys.clear());
const hashTarget = () => { const m = location.hash.match(/zu=([^&]+)/); try { return m ? decodeURIComponent(m[1]) : ''; } catch { return ''; } };
window.addEventListener('hashchange', () => { const id = hashTarget(), i = id ? u.byId.get(id) ?? findBody(u, id) : -1; if (i >= 0 && i !== selected) goTo(i); });

// ---------- frame ----------
const fwdV = new THREE.Vector3();
let last = performance.now(), tOrbit = orbitT0, cssW = 0, cssH = 0, cpuMs = 0;
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  if (w === cssW && h === cssH) return;
  cssW = w; cssH = h;
  renderer.setSize(w, h, false); camera.aspect = w / Math.max(1, h);
  renderer.getDrawingBufferSize(shared.uRes.value);
  bodyU.uMinPx.value = 1.3 * renderer.getPixelRatio();
}
function frame(now: number) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (world.embed) return;          // another app is on screen
  resize();
  tOrbit = orbitT0 + (compare ? 0 : (now - clock0) / 1000);
  shared.uTime.value = compare ? 1 : (now - clock0) / 1000;
  bodyU.uVoiceRim.value = world.id === 'weltall' ? talk.voiceRim : 0;
  motion.step(dt, tOrbit, P, P2);   // P2 = velocities: direction of travel
  if (showAim >= 0 && flight) { const i = showAim; showAim = -1; flight.toYaw = Math.atan2(-P[i * 3], -P[i * 3 + 2]) + 0.65; flight.toPitch = 0.2; flight.toDist = frameDist(motion.size[i] * 1.45); }
  worldPulse = Math.max(0, worldPulse - dt * 1.6);
  const warp = Math.max(updateCamera(now, dt), Math.sin(worldPulse * Math.PI) * 0.45);
  shared.uWarp.value = warp;
  audienz.place({ now, dt, u, P, size: motion.size, camera, on: !swims(), looks });
  // One previous camera matrix for all stars, not a CPU position history per star.
  currentViewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  if (!havePreviousView) { previousViewProjection.copy(currentViewProjection); havePreviousView = true; }
  shared.uMotionScale.value = Math.min(2, 1 / Math.max(0.5, dt * 60));
  const ratio = cam.dist / Math.max(1, motion.disc?.half ?? 1);
  const close = THREE.MathUtils.smoothstep(ratio, 0.12, 0.55);
  // From the side the picture is a flat sheet with a hard edge and a bright line. So it is only shown as far as one looks
  // down on it: the flatter the view, the more it gives way to the star field with its real thickness and the soft clouds.
  const seen = THREE.MathUtils.smoothstep(Math.max(Math.abs(camera.matrixWorld.elements[9]), Math.abs(camera.position.y) / Math.max(1e-6, camera.position.length())), 0.10, 0.42);
  shared.uStarNear.value = photoStars && world.id === 'weltall' ? 1 - close * seen : 0;
  // exactly edge-on the clouds all lie behind one another: dimmer there, or the middle burns out to a white line
  if (glowMesh && motion.disc) { glow.value = close * (1 - seen) * (1 - 0.6 * warp) * (0.3 + 0.7 * THREE.MathUtils.smoothstep(Math.abs(camera.matrixWorld.elements[9]), 0.02, 0.22)); glowMesh.visible = glow.value > 0.004; glowMesh.rotation.y = -motion.disc.spin * tOrbit; }
  bgU.uArtGas.value=artGrade&&world.id==='weltall'&&motion.disc?shared.uStarNear.value*(1-0.65*localFade):0;
  bgU.uArtAngle.value=motion.disc?motion.disc.spin*tOrbit:0;
  updateBackdrop(dt); updateLinks();
  // The photograph is a distant integrated light field, not a nearby flat fog sheet.
  if (discMesh) discMesh.visible = !photoStars || shared.uStarNear.value < 0.999;
  if (world.id === 'weltall' && photoStars) hazeMesh.visible = shared.uStarNear.value < 0.999 && (motion.hazes ?? !world.motion);
  if (discMesh && dstarMesh && motion.disc) discMesh.rotation.y = dstarMesh.rotation.y = -motion.disc.spin * tOrbit;
  if(softGasMesh&&motion.disc){
    softGas.value=THREE.MathUtils.smoothstep(shared.uStarNear.value,0.12,0.70)*(1-0.55*localFade)*(1-0.55*warp);
    softGasMesh.visible=softGas.value>0.005;softGasMesh.rotation.y=-motion.disc.spin*tOrbit;
  }
  if (denseFull && motion.disc) {updateDenseVisibility(-motion.disc.spin * tOrbit,warp);updateLocalStars(dt);}
  const m = camera.matrixWorld.elements;
  const centreActive=world.id==='weltall'&&blackHoleEnabled&&u.bodies[0]?.id==='owner';
  const centreRadius=centreActive?motion.size[0]:1;
  const musicRadius=Math.max(centreRadius,0.001);
  const mx=P[0]??0,my=P[1]??0,mz=P[2]??0;
  updateMusicLocation(centreActive&&(!flight||flight.toFollow===0),
    Math.hypot(camera.position.x-mx,camera.position.y-my,camera.position.z-mz)/musicRadius,
    Math.hypot(cam.target.x-mx,cam.target.y-my,cam.target.z-mz)/musicRadius,
    localStorage.getItem('mind-universe-ping-sound')!=='aus');

  bgU.uCentreHole.value.set(centreRadius,centreActive?1-THREE.MathUtils.smoothstep(camera.position.length()/Math.max(centreRadius,0.001),45,80):0);
  if(nucleusStars){
    const range=camera.position.length()/Math.max(centreRadius,0.001);
    const strength=centreActive?1-THREE.MathUtils.smoothstep(range,28,65):0;
    nucleusLight.value=0.67*strength;nucleusCutoff.value=Math.max(0.01,strength);
    nucleusStars.visible=strength>0.008;
    nucleusStars.scale.setScalar(centreRadius*0.8);
    (nucleusStars.geometry as THREE.InstancedBufferGeometry).instanceCount=rankCount(nucleusStars.geometry as THREE.InstancedBufferGeometry,nucleusCutoff.value);
  }
  bgU.uRight.value.set(m[0], m[1], m[2]); bgU.uUp.value.set(m[4], m[5], m[6]); fwdV.set(-m[8], -m[9], -m[10]); bgU.uFwd.value.copy(fwdV);
  bgU.uTan.value = Math.tan((camera.fov * Math.PI) / 360); bgU.uCam.value.copy(camera.position);

  const n = u.bodies.length;
  if (n && attr.pos) {
    const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z, f = cssH / 2 / bgU.uTan.value, v = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], d = (x - cx) * fwdV.x + (y - cy) * fwdV.y + (z - cz) * fwdV.z;
      depth[i] = d;
      if (d > camera.near) { v.set(x, y, z).project(camera); screen[i * 4] = (v.x * 0.5 + 0.5) * cssW; screen[i * 4 + 1] = (0.5 - v.y * 0.5) * cssH; screen[i * 4 + 2] = d; screen[i * 4 + 3] = (motion.size[i] * f) / d; }
      else screen[i * 4 + 2] = -1;
    }
    order.sort((a, b) => depth[b] - depth[a]);        // far to near: glows blend over what lies behind
    const pos = attr.pos.array, vel = attr.vel.array, a = attr.a.array, col = attr.color.array, st = attr.state.array;
    for (let k = 0; k < n; k++) {
      const i = order[k], b = u.bodies[i];
      pos[k * 3] = P[i * 3]; pos[k * 3 + 1] = P[i * 3 + 1]; pos[k * 3 + 2] = P[i * 3 + 2];
      const dress = audienz.guest(i);   // in the audience: the body whose surface it wears, else -1
      vel[k * 3] = P2[i * 3]; vel[k * 3 + 1] = P2[i * 3 + 1]; vel[k * 3 + 2] = P2[i * 3 + 2];
      a[k * 4] = hole && !hole.home && hole.anchor === i ? 0.001 : motion.size[i]; a[k * 4 + 1] = dress >= 0 ? KIND_NO.planet : starLike.has(i) ? 1 : KIND_NO[b.kind]; a[k * 4 + 2] = b.seed; a[k * 4 + 3] = b.tier;
      col[k * 3] = colors[i * 3]; col[k * 3 + 1] = colors[i * 3 + 1]; col[k * 3 + 2] = colors[i * 3 + 2];
      const lk = attr.look.array, l1 = attr.pal1.array, l2 = attr.pal2.array, j = (dress >= 0 ? dress : i) * 10;
      lk[k * 4] = looks[j]; lk[k * 4 + 1] = looks[j + 1]; lk[k * 4 + 2] = looks[j + 2]; lk[k * 4 + 3] = looks[j + 3];
      if(centreActive&&b.id==='owner'&&dress<0){lk[k*4]=-2;lk[k*4+1]=Math.abs(camera.position.y-P[i*3+1])/Math.max(0.001,Math.hypot(camera.position.x-P[i*3],camera.position.y-P[i*3+1],camera.position.z-P[i*3+2]));}
      l1[k * 3] = looks[j + 4]; l1[k * 3 + 1] = looks[j + 5]; l1[k * 3 + 2] = looks[j + 6]; l2[k * 3] = looks[j + 7]; l2[k * 3 + 1] = looks[j + 8]; l2[k * 3 + 2] = looks[j + 9];
      st[k * 4] = b.node.blocker && dress < 0 ? 1 : 0; st[k * 4 + 1] = running.has(b.id) ? 1 : 0; st[k * 4 + 2] = i === selected ? 1 : 0; st[k * 4 + 3] = i === hover && i !== selected ? 1 : 0;
    }
    attr.pos.needsUpdate = attr.vel.needsUpdate = attr.a.needsUpdate = attr.color.needsUpdate = attr.state.needsUpdate = attr.look.needsUpdate = attr.pal1.needsUpdate = attr.pal2.needsUpdate = true;
    const sel = u.bodies[selected];
    visibleOrbits.forEach(({ orbit: o, originalIndex }, i) => {
      const p = o.parent * 3;
      attr.oC.array[i * 3] = o.parent < 0 ? 0 : P[p]; attr.oC.array[i * 3 + 1] = o.parent < 0 ? 0 : P[p + 1]; attr.oC.array[i * 3 + 2] = o.parent < 0 ? 0 : P[p + 2];
      attr.oRA.array[i * 2] = o.radius;
      attr.oRA.array[i * 2 + 1] = !o.draw ? 0 : world.orbit.alpha * (sel && (sel.orbit === originalIndex || o.parent === selected) ? 2.6 : o.parent < 0 ? 1 : 0.7);
    });
    attr.oC.needsUpdate = attr.oRA.needsUpdate = true;
    u.hazes.forEach((h, i) => { attr.hPos.array[i * 3] = P[h.body * 3]; attr.hPos.array[i * 3 + 1] = P[h.body * 3 + 1]; attr.hPos.array[i * 3 + 2] = P[h.body * 3 + 2]; });
    attr.hPos.needsUpdate = true;
    worldScene?.update(P, P2, dt, camera);
    updateLabels(cssW, cssH, (z) => f / Math.max(z, 1e-3));
    mark.frame({ now, u, screen, w: cssW, h: cssH, selected, on: !swims(),leaders:orbitLeaders,blackHole:centreActive });
    ping.frame({ now, dt, u, P, screen, camera, w: cssW, h: cssH, reach: motion.disc ? motion.disc.half * 0.8 : motion.radius, on: !swims(), blackHole:centreActive, centreSize: motion.size[0] });
    if(centreActive)ping.holeImpulse(now,motion.disc?motion.disc.half*0.8:motion.radius,motion.size[0],bodyU.uHoleImpulse.value);
    else bodyU.uHoleImpulse.value.set(0,0,0,0);
  }
  renderer.render(scene, camera);
  ping.after();
  previousViewProjection.copy(currentViewProjection);
  cpuMs += (performance.now() - now - cpuMs) * 0.05;     // time this frame took on the CPU, smoothed (for performance checks)
}

// the show case (#schau=<name>) lives in the world that knows the name (a planet type), else in the world that has models
if (/schau=/.test(location.hash)) world = WORLDS.find((w) => w.shows?.()) ?? WORLDS.find((w) => w.scene) ?? world;
applyWorld(world, false);
requestAnimationFrame(frame);
void loadState(); void loadRuns();
setInterval(() => { if (!document.hidden) void loadRuns(); }, 4000);
setInterval(() => { if (!document.hidden) void loadState(); }, 120000);
// for checks from the console: window.universe.command('Bring mich zu …')
(window as unknown as Record<string, unknown>).universe = {
  /** look at a point from a distance (for checks and for looking at single models) */
  look: (x: number, y: number, z: number, dist = 60, yaw = Math.PI, pitch = 0.1) => { flight = null; follow = -1; auto = false; cam.target.set(x, y, z); cam.dist = dist; cam.yaw = yaw; cam.pitch = pitch; },
  command: (t: string) => { const r = command(t); note(r); return r; }, get state() { return { renderer: spaceRenderer ? "webgpu" : "webgl", bodies: u.bodies.length, selected: u.bodies[selected]?.id ?? null, follow: u.bodies[follow]?.id ?? null, dist: cam.dist, yaw: cam.yaw, pitch: cam.pitch, world: world.id, flying: !!flight, history: history.length, running: [...running], cpuMs: Math.round(cpuMs * 100) / 100, starStyle: photoStars ? "photo" : "classic", artGrade, softGas:softGasMesh?.visible?softGas.value:0, denseStars: denseFull ? denseCount : 0, denseVisible, localVisible, localFade:Math.round(localFade*100)/100, denseVisibleSectors, denseSectors:denseMeshes.length, warp: shared.uWarp.value, starNear: shared.uStarNear.value, wormhole: bgU.uHoleR.value.y > 0 ? hole?.home ? 'home' : hole?.far.anchor ?? null : null, triangles: renderer.info.render.triangles, calls: renderer.info.render.calls, scene: worldScene?.stats?.() ?? null }; } };
