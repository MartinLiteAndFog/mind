import { CHANCELLOR_ID, CHANCELLOR_NAMES } from '../core/chancellor.ts';
// Universe model: turns the Mind state into celestial bodies on orbits. Read-only – nothing here writes to the state.
//
// Spatial order (same as the 2D overview, plane 4): owner in the centre · work main branches as stars close to him ·
// their bots as planets (bots below bots as moons) · folders without a bot as dust · life branches further out ·
// the network station · contacts in three closeness rings · friends of friends · everyone else as the outer belt.
// Every Mind node is exactly one body. Systems never overlap: each body has a spherical extent (`ext`) that contains
// everything orbiting it, bodies on the same ring share one angular speed, and rings are spaced by their extents.
import type { GraphNode, GraphState } from '../core/model.ts';
import './lang.ts';   // the last known language, before the labels below are made
import { OWNER_ID, tr } from '../core/i18n.ts';
import { closeness, networkDistances, people } from '../core/connections.ts';
import { primarySkill, spectrumSectors } from '../core/skill-spectrum.ts';

export type V3 = [number, number, number];
export type Kind = 'sun' | 'star' | 'planet' | 'moon' | 'dust' | 'person' | 'station';
export type Zone = 'core' | 'work' | 'life' | 'net';
export const KIND_NO: Record<Kind, number> = { sun: 0, star: 1, planet: 2, moon: 3, dust: 4, person: 5, station: 6 };

export interface Body {
  i: number; id: string; node: GraphNode; kind: Kind; zone: Zone;
  radius: number; /** radius of the sphere that contains the body and everything orbiting it */ ext: number;
  /** orbit parent (body index, -1 = centre) and the bodies orbiting this one */ parent: number; children: number[];
  orbit: number; phase: number; /** offsets along the orbit normal / radius (belts) */ dy: number; dr: number;
  /** palette index: main branch for work/life, skill sector for contacts */ region: number;
  /** contacts: 1–3 closeness, 4 friends of friends, 5 everyone else; otherwise 0 */ tier: number;
  seed: number; /** titles from the root down to this node (true Mind hierarchy) */ path: { id: string; title: string }[];
  /** blockers on this body and on everything orbiting it */ blockIn: number; desc: number; norm: string;
}
export interface Orbit { parent: number; radius: number; ax: V3; ay: V3; az: V3; omega: number; draw: boolean }
export interface Region { key: string; label: string; names: string[]; /** body to fly to, or -1 = frame a ring around the centre */ body: number; radius: number; orbit: number }
export interface Universe {
  bodies: Body[]; orbits: Orbit[]; byId: Map<string, number>; regions: Region[];
  /** outer radius of everything / of the inner part (work and life) */ radius: number; coreRadius: number;
  hazes: { body: number; radius: number }[];
}

/** The documented discovery chain, not the administrative folder hierarchy. */
export function contactOriginPath(u:Universe,id:string): {id:string;title:string}[] {
  const out:{id:string;title:string}[]=[];const seen=new Set<string>();let next:string|undefined=id;
  while(next&&!seen.has(next)){seen.add(next);const slot=u.byId.get(next);const b=slot===undefined?undefined:u.bodies[slot];if(!b)break;out.unshift({id:b.id,title:b.node.title});next=b.node.connectionVia;}
  return out;
}
export const TIER_LABELS = ['', tr('Innerster Kreis', 'Inner circle'), tr('Freunde', 'Friends'), tr('Weiterer Freundeskreis', 'Wider circle of friends'), tr('Freunde von Freunden', 'Friends of friends'), tr('Alle anderen', 'Everyone else')];

function hash(str: string, salt = 0): number {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

/** Tolerant comparison form: case, umlauts/diacritics, doubled letters and punctuation do not matter ("Anna" = "Anna"). */
export function norm(t: string): string {
  return t.toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u')
    .replace(/[^a-z0-9]+/g, ' ').replace(/(.)\1+/g, '$1').trim();
}

function lev(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length || !b.length) return Math.max(a.length, b.length);
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

function matchScore(q: string, t: string): number {
  if (!q || !t) return 0;
  if (q === t) return 1;
  if (t.startsWith(q + ' ')) return 0.92;
  if ((' ' + t + ' ').includes(' ' + q + ' ')) return 0.88;
  if (t.startsWith(q)) return 0.84;
  if (t.includes(q)) return 0.78;
  const qt = q.split(' '), tt = t.split(' ');
  const tokenOk = (a: string) => tt.some((b) => a === b || (a.length >= 4 && lev(a, b) <= (a.length >= 8 ? 2 : 1)) || (a.length >= 3 && b.startsWith(a)));
  if (qt.every(tokenOk)) return 0.72 - 0.02 * Math.abs(tt.length - qt.length);
  const sim = 1 - lev(q, t) / Math.max(q.length, t.length);
  return sim >= 0.72 ? sim * 0.8 : 0;
}

/** Best body for a spoken or typed name; -1 when nothing fits. `systems` prefers bodies that have something orbiting them. */
export function findBody(u: Universe, query: string, systems = false): number {
  const q = norm(query);
  if (!q) return -1;
  if (CHANCELLOR_NAMES.some(name => name.toLowerCase() === q) && u.byId.has(CHANCELLOR_ID)) return u.byId.get(CHANCELLOR_ID)!;
  const direct = u.byId.get(query.trim());
  if (direct !== undefined) return direct;
  let best = -1, bestScore = 0.5;
  for (const b of u.bodies) {
    let sc = Math.max(matchScore(q, b.norm), matchScore(q, norm(b.id)) * 0.95);
    if (!sc) continue;
    // ties: systems and bots first, then closer contacts, then shallower nodes
    sc += (b.children.length ? (systems ? 0.06 : 0.015) : 0) + (b.node.isBot ? 0.01 : 0) + (b.kind === 'star' ? 0.01 : 0)
      + (b.tier ? (6 - b.tier) * 0.002 : 0) - b.path.length * 0.0005;
    if (sc > bestScore) { bestScore = sc; best = b.i; }
  }
  return best;
}

/** Named regions first (work, life, contact rings), then any body – preferably one with its own system. */
export function findRegion(u: Universe, query: string): Region | null {
  const q = norm(query);
  if (!q) return null;
  for (const r of u.regions) if (r.names.some((n) => norm(n) === q)) return r;
  const b = findBody(u, query, true);
  if (b >= 0) return { key: 'body:' + u.bodies[b].id, label: u.bodies[b].node.title, names: [], body: b, radius: u.bodies[b].ext, orbit: -1 };
  let best: Region | null = null, bs = 0.7;
  for (const r of u.regions) for (const n of r.names) { const sc = matchScore(q, norm(n)); if (sc > bs) { bs = sc; best = r; } }
  return best;
}

function basis(tilt: number, dir: number): { ax: V3; ay: V3; az: V3 } {
  // rotate the horizontal plane by `tilt` around the horizontal axis pointing in direction `dir` (Rodrigues)
  const k: V3 = [Math.cos(dir), 0, Math.sin(dir)], c = Math.cos(tilt), s = Math.sin(tilt);
  const rot = (v: V3): V3 => {
    const d = k[0] * v[0] + k[1] * v[1] + k[2] * v[2];
    const cx: V3 = [k[1] * v[2] - k[2] * v[1], k[2] * v[0] - k[0] * v[2], k[0] * v[1] - k[1] * v[0]];
    return [v[0] * c + cx[0] * s + k[0] * d * (1 - c), v[1] * c + cx[1] * s + k[1] * d * (1 - c), v[2] * c + cx[2] * s + k[2] * d * (1 - c)];
  };
  return { ax: rot([1, 0, 0]), ay: rot([0, 1, 0]), az: rot([0, 0, 1]) };
}

const omegaFor = (rho: number) => 0.35 / Math.pow(rho + 1, 0.8);
const TAU = Math.PI * 2;
/** angle a sphere of radius e takes up on a ring of radius rho */
const arc = (e: number, rho: number) => 2 * Math.asin(Math.min(1, e / rho));

export function buildUniverse(s: GraphState): Universe {
  const byNode = new Map(s.nodes.map((n) => [n.id, n]));
  const par = new Map<string, string>();
  for (const e of s.edges) if (e.primary && e.from !== e.to && byNode.has(e.from) && byNode.has(e.to) && !par.has(e.to)) par.set(e.to, e.from);
  const rootId = byNode.has(OWNER_ID) ? OWNER_ID : s.nodes.find((n) => !par.has(n.id))?.id;
  const u: Universe = { bodies: [], orbits: [], byId: new Map(), regions: [], radius: 100, coreRadius: 50, hazes: [] };
  if (!rootId) return u;
  par.delete(rootId);
  const kids = new Map<string, string[]>();
  for (const [c, p] of par) { if (!kids.has(p)) kids.set(p, []); kids.get(p)!.push(c); }

  // hierarchy facts: depth-first from the root (cycle-safe), path titles, main branch
  const pathOf = new Map<string, { id: string; title: string }[]>(), topOf = new Map<string, string>();
  const walk: string[] = [rootId];
  pathOf.set(rootId, [{ id: rootId, title: byNode.get(rootId)!.title }]);
  for (let i = 0; i < walk.length; i++) for (const c of kids.get(walk[i]) ?? []) {
    if (pathOf.has(c)) continue;
    pathOf.set(c, [...pathOf.get(walk[i])!, { id: c, title: byNode.get(c)!.title }]);
    topOf.set(c, walk[i] === rootId ? c : topOf.get(walk[i])!);
    walk.push(c);
  }
  const tops = kids.get(rootId) ?? [];
  const zoneOfTop = (id: string): Zone => { const n = byNode.get(id)!; return id === 'netzwerken' || n.plane === 2 ? 'net' : n.plane === 1 ? 'life' : 'work'; };
  const contacts = new Set(people(s).map((n) => n.id).filter((id) => id !== rootId && byNode.has(id)));
  const isTop = new Set(tops.filter((id) => !contacts.has(id)));

  // orbit parent: bots circle the nearest bot (or star) above them, everything else its Mind parent; contacts and stars circle the centre
  const orbitParent = (id: string): string | null => {
    if (id === rootId || isTop.has(id) || contacts.has(id)) return null;
    const p = par.get(id);
    if (!p || !pathOf.has(id)) return rootId;
    if (!byNode.get(id)!.isBot) return p;
    let a = p;
    for (let n = 0; n < 64 && a !== rootId && !isTop.has(a) && !contacts.has(a) && !byNode.get(a)!.isBot; n++) a = par.get(a) ?? rootId;
    return a;
  };
  const sat = new Map<string, string[]>();
  for (const n of s.nodes) { const p = orbitParent(n.id); if (p) { if (!sat.has(p)) sat.set(p, []); sat.get(p)!.push(n.id); } }

  // contact rings exactly like the overview: closeness 1–3, friends of friends (indirect), everyone else
  const dist = networkDistances(s, rootId);
  const tierOf = (id: string): number => {
    const d = dist.get(id), c = closeness(s, id), n = byNode.get(id)!;
    if (d !== undefined && d >= 2 && (n.connectionVia || c >= 4)) return 4;
    if (n.remote?.network && n.remote.origId !== 'netzwerken') return 4;
    return c <= 3 ? c : 5;
  };

  // bodies in parent-before-child order
  const workTops = tops.filter((id) => isTop.has(id) && zoneOfTop(id) === 'work'), lifeTops = tops.filter((id) => isTop.has(id) && zoneOfTop(id) === 'life'), netTops = tops.filter((id) => isTop.has(id) && zoneOfTop(id) === 'net');
  const queue = [rootId, ...workTops, ...lifeTops, ...netTops, ...contacts];
  const seen = new Set<string>();
  for (let qi = 0; qi < queue.length; qi++) {
    const id = queue[qi];
    if (seen.has(id)) continue;
    seen.add(id);
    const node = byNode.get(id)!, op = orbitParent(id), pb = op ? u.bodies[u.byId.get(op)!] : null;
    const top = topOf.get(id), zone: Zone = id === rootId || !top ? 'core' : zoneOfTop(top);
    const tier = contacts.has(id) ? tierOf(id) : 0;
    const kind: Kind = id === rootId ? 'sun' : isTop.has(id) ? (zone === 'net' ? 'station' : 'star') : contacts.has(id) ? 'person'
      : node.isBot ? (pb && (pb.kind === 'star' || pb.kind === 'sun' || pb.kind === 'station') ? 'planet' : 'moon') : 'dust';
    const region = kind === 'person' ? Math.max(0, spectrumSectors.indexOf(primarySkill(node).sector))
      : zone === 'work' ? workTops.indexOf(top!) : zone === 'life' ? lifeTops.indexOf(top!) : 0;
    const b: Body = {
      i: u.bodies.length, id, node, kind, zone, radius: 1, ext: 1, parent: pb ? pb.i : -1, children: [], orbit: -1, phase: 0, dy: 0, dr: 0,
      region: Math.max(0, region), tier, seed: hash(id), path: pathOf.get(id) ?? [{ id, title: node.title }], blockIn: 0, desc: 0, norm: norm(node.title),
    };
    u.bodies.push(b); u.byId.set(id, b.i);
    if (pb) pb.children.push(b.i);
    for (const c of sat.get(id) ?? []) queue.push(c);
  }
  // nodes the walk never reached (cycles without a way to the root) still get a body: dust around the centre
  for (const n of s.nodes) if (!seen.has(n.id)) {
    const b: Body = { i: u.bodies.length, id: n.id, node: n, kind: 'dust', zone: 'core', radius: 1, ext: 1, parent: 0, children: [], orbit: -1, phase: 0, dy: 0, dr: 0, region: 0, tier: 0, seed: hash(n.id), path: [{ id: n.id, title: n.title }], blockIn: 0, desc: 0, norm: norm(n.title) };
    u.bodies.push(b); u.byId.set(n.id, b.i); u.bodies[0].children.push(b.i);
  }
  for (let i = u.bodies.length - 1; i >= 0; i--) {
    const b = u.bodies[i];
    b.blockIn += b.node.blocker ? 1 : 0;
    if (b.parent >= 0) { u.bodies[b.parent].blockIn += b.blockIn; u.bodies[b.parent].desc += b.desc + 1; }
  }
  for (const b of u.bodies) {
    const grow = Math.log2(1 + b.desc);
    b.radius = b.kind === 'sun' ? 7 : b.kind === 'star' ? (b.zone === 'life' ? 2.2 : 2.4) + 0.35 * grow : b.kind === 'station' ? 2.4
      : b.kind === 'planet' ? 1.05 + 0.16 * grow : b.kind === 'moon' ? 0.62 + 0.1 * grow : b.kind === 'person' ? [0.4, 0.8, 0.66, 0.54, 0.42, 0.34][b.tier]
      : 0.42 + (b.children.length ? 0.18 : 0);
  }

  const addOrbit = (parent: number, radius: number, tilt: number, dir: number, draw = true, omega = omegaFor(radius)) => u.orbits.push({ parent, radius, ...basis(tilt, dir), omega, draw }) - 1;
  /** put bodies on one ring; every body gets an arc proportional to its extent, the slack is spread evenly */
  const placeRing = (list: Body[], orbit: number, rho: number, pad: number, phase0: number) => {
    const arcs = list.map((b) => arc(b.ext + pad, rho)), slack = Math.max(0, TAU - arcs.reduce((a, x) => a + x, 0)) / list.length;
    let cur = phase0;
    list.forEach((b, i) => { b.orbit = orbit; b.phase = cur + arcs[i] / 2; cur += arcs[i] + slack; });
  };
  const fits = (list: Body[], rho: number, pad: number) => list.length === 1 || list.reduce((a, b) => a + arc(b.ext + pad, rho), 0) <= TAU * 0.97;

  // systems, innermost first: children on concentric rings around their body
  for (let i = u.bodies.length - 1; i >= 0; i--) {
    const b = u.bodies[i];
    b.ext = b.radius * 1.7;
    if (!b.children.length) continue;
    const ch = b.children.map((c) => u.bodies[c]).sort((x, y) => Number(!!y.node.isBot) - Number(!!x.node.isBot) || y.ext - x.ext || x.seed - y.seed);
    const pad = 0.3 + b.radius * 0.08;
    let inner = b.radius * 1.9 + pad, ring: Body[] = [], n = 0;
    const flush = () => {
      const rho = inner + Math.max(...ring.map((c) => c.ext));
      const o = addOrbit(b.i, rho, (hash(b.id, n + 1) - 0.5) * (b.kind === 'sun' ? 0.1 : 0.5), hash(b.id, n + 77) * TAU);
      placeRing(ring, o, rho, pad, hash(b.id, n + 5) * TAU);
      inner = rho + Math.max(...ring.map((c) => c.ext)) + pad; b.ext = inner; ring = []; n++;
    };
    for (const c of ch) {
      if (ring.length && !fits([...ring, c], inner + Math.max(c.ext, ...ring.map((x) => x.ext)), pad)) flush();
      ring.push(c);
    }
    flush();
  }

  // top rings around the centre: all bodies of a ring on one orbit, the radius grows until they fit
  const sun = u.bodies[0];
  let edge = sun.ext + 6;
  const topRing = (list: Body[], pad: number, tilt: number, key: string): number => {
    if (!list.length) return -1;
    let rho = edge + Math.max(...list.map((b) => b.ext));
    for (let g = 0; g < 400 && !fits(list, rho, pad); g++) rho *= 1.04;
    const o = addOrbit(-1, rho, tilt, hash(key) * TAU);
    placeRing(list, o, rho, pad, hash(key, 3) * TAU);
    edge = rho + Math.max(...list.map((b) => b.ext)) + pad;
    return o;
  };
  const stars = (ids: string[]) => ids.map((id) => u.bodies[u.byId.get(id)!]);
  const workOrbit = topRing(stars(workTops), 5, 0, 'work');
  const workEdge = edge;
  edge += 6;
  const lifeOrbit = topRing(stars(lifeTops), 8, 0.06, 'life');
  u.coreRadius = edge;
  edge += 8;
  const netOrbit = topRing(stars(netTops), 8, -0.05, 'net');
  for (const b of u.bodies) if (b.kind === 'star' || b.kind === 'station') u.hazes.push({ body: b.i, radius: b.ext * 1.25 });
  u.hazes.push({ body: 0, radius: sun.radius * 5 });

  // contacts: rows of one ring share the angular speed; the two outer groups are scattered into belts
  const tierRegions: Region[] = [];
  for (let tier = 1; tier <= 5; tier++) {
    const list = u.bodies.filter((b) => b.tier === tier).sort((x, y) => x.region - y.region || x.seed - y.seed);
    if (!list.length) continue;
    edge += tier === 1 ? 10 : 14;
    const belt = tier >= 4, e = Math.max(...list.map((b) => b.ext)), w = 2 * (e + (belt ? 0.5 : 0.9));
    const first = edge + e, omega = omegaFor(first) * (tier % 2 ? 1 : -1), tilt = (tier % 2 ? 1 : -1) * 0.02 * tier, dir = hash('tier', tier) * TAU;
    const cap = (k: number) => Math.max(1, Math.floor((TAU * (first + k * w) * 0.97) / w));
    let rows = 1;
    for (let c = cap(0); c < list.length; rows++) c += cap(rows);
    if (belt) rows = Math.max(rows, Math.min(9, Math.ceil(list.length / 45)));
    const orbits = Array.from({ length: rows }, (_, k) => addOrbit(-1, first + k * w, tilt, dir, !belt || k === 0 || k === rows - 1, omega));
    const total = Array.from({ length: rows }, (_, k) => cap(k)).reduce((a, x) => a + x, 0);
    let at = 0;
    for (let k = 0; k < rows; k++) {
      const n = k === rows - 1 ? list.length - at : Math.min(list.length - at, Math.round((list.length * cap(k)) / total));
      for (let j = 0; j < n; j++) {
        const b = list[at + j], slot = TAU / Math.max(1, n);
        b.orbit = orbits[k]; b.phase = j * slot + k * 0.37 + (belt ? (hash(b.id, 9) - 0.5) * Math.max(0, slot - arc(b.ext + 0.3, first + k * w)) * 0.8 : 0);
        b.dr = belt ? (hash(b.id, 11) - 0.5) * w * 0.3 : 0; b.dy = belt ? (hash(b.id, 13) - 0.5) * Math.min(14, rows * 2.5) : 0;
      }
      at += n;
    }
    edge = first + (rows - 1) * w + e + (belt ? 8 : 0);
    tierRegions.push({ key: 'tier' + tier, label: TIER_LABELS[tier], names: [[], ['Innerster Kreis', 'Familie', 'Engste'], ['Freunde', 'Freundeskreis'], ['Weiterer Freundeskreis', 'Weitere Freunde', 'Bekannte'], ['Freunde von Freunden', 'Indirekte Kontakte'], ['Alle anderen', 'Gürtel', 'Kontaktgürtel', 'Geschäftskontakte', 'Bekanntschaften']][tier].concat([[], ['Inner circle', 'Family', 'Closest'], ['Friends', 'Circle of friends'], ['Wider circle of friends', 'Acquaintances'], ['Friends of friends', 'Indirect contacts'], ['Everyone else', 'Belt', 'Business contacts']][tier]), body: -1, radius: edge, orbit: orbits[0] });
  }
  u.radius = edge;

  u.regions.push({ key: 'work', label: 'Work', names: ['Work', 'Arbeit', 'Arbeitswelt', 'Hauptäste'], body: -1, radius: workEdge, orbit: workOrbit });
  if (lifeOrbit >= 0) u.regions.push({ key: 'life', label: 'Life', names: ['Life', 'Leben', 'Privat'], body: -1, radius: u.coreRadius, orbit: lifeOrbit });
  u.regions.push(...tierRegions);
  u.regions.push({ key: 'net', label: tr('Netzwerk', 'Network'), names: ['Netzwerk', 'Kontakte', 'Network', 'Connections', 'Kontaktnetz', 'Alle Kontakte', 'Menschen', 'Heringe', 'Schwarm'], body: -1, radius: u.radius, orbit: netOrbit });
  u.regions.push({ key: 'all', label: tr('Universum', 'Universe'), names: ['Universum', 'Alles', 'Gesamtansicht', 'Welt', 'Universe', 'Everything', 'Overview', 'World'], body: -1, radius: u.radius, orbit: -1 });
  return u;
}

/** Positions of all bodies at time t (seconds), written as xyz triples. Parents come before their children. */
export function positions(u: Universe, t: number, out: Float32Array): void {
  for (const b of u.bodies) {
    const j = b.i * 3;
    if (b.orbit < 0) { out[j] = out[j + 1] = out[j + 2] = 0; continue; }
    const o = u.orbits[b.orbit], th = b.phase + o.omega * t, c = Math.cos(th) * (o.radius + b.dr), sn = Math.sin(th) * (o.radius + b.dr), p = o.parent * 3;
    out[j] = (o.parent < 0 ? 0 : out[p]) + o.ax[0] * c + o.az[0] * sn + o.ay[0] * b.dy;
    out[j + 1] = (o.parent < 0 ? 0 : out[p + 1]) + o.ax[1] * c + o.az[1] * sn + o.ay[1] * b.dy;
    out[j + 2] = (o.parent < 0 ? 0 : out[p + 2]) + o.ax[2] * c + o.az[2] * sn + o.ay[2] * b.dy;
  }
}

/** A point on an orbit (for ring labels). */
export function orbitPoint(u: Universe, orbit: number, angle: number, t: number, pos: Float32Array): V3 {
  const o = u.orbits[orbit], th = angle + o.omega * t, c = Math.cos(th) * o.radius, s = Math.sin(th) * o.radius, p = o.parent * 3;
  return [(o.parent < 0 ? 0 : pos[p]) + o.ax[0] * c + o.az[0] * s, (o.parent < 0 ? 0 : pos[p + 1]) + o.ax[1] * c + o.az[1] * s, (o.parent < 0 ? 0 : pos[p + 2]) + o.ax[2] * c + o.az[2] * s];
}

/**
 * How the bodies of a world move. The default is the orbit layout above; a world may bring its own model
 * (worlds.ts → `motion`), e.g. the schooling fish of the ocean (ocean.ts). Navigation only talks to this interface.
 */
export interface Motion {
  /** drawn and clickable radius per body */ size: Float32Array;
  /** radius of everything (overview, zoom limits) and camera distance of the first view */ radius: number; home: number;
  /** advance by dt seconds (t = absolute seconds) and write positions P and velocities V (xyz per body) */
  step(dt: number, t: number, P: Float32Array, V: Float32Array): void;
  /** radius the camera should frame when flying to body i (`wide` = with everything that belongs to it) */
  frame(i: number, wide: boolean): number;
  /** named region → body to follow and radius to frame; null = frame everything */
  region?(key: string): { follow: number; radius: number } | null;
  /** after a rebuild: take over position and velocity (x y z vx vy vz) of bodies that already existed */
  adopt?(prev: (id: string) => number[] | null): void;
  /** orbit lines to draw (default: those of the orbit layout, none for worlds with their own movement) */ orbits?: Orbit[];
  /** show the region clouds around the main branches */ hazes?: boolean;
  /** a picture lying as a disc in the scene (y = 0): half width in world units, centre in the picture (uv) and
   *  embedded stars as x y z brightness */
  disc?: { image: string; half: number; centre: [number, number]; stars: Float32Array; /** turns around the centre, radians per second */ spin: number };
  /** constellation lines between bodies (dependencies); `region` = only visible inside a region with its own picture */
  links?: { a: number; b: number; region: boolean }[];
  /** another Mind's galaxy (galaxy.ts → apart): where its middle lies, the direction one looks there and its radius */
  place?(node: string): { centre: [number, number, number]; look: [number, number, number]; r: number; /** seen from outside: how wide it is */ width: number } | null;
  /** bodies that are looked at from a fixed side (a constellation in front of its picture) instead of being circled */
  view?(i: number): { yaw: number; pitch: number; dist: number } | null;
  /** the camera stays between these heights (e.g. below the water surface) */ yRange?: [number, number];
  /** direction of the first view */ homeView?: { yaw: number; pitch: number };
  /** solid ground: the camera stays above it */ floorAt?(x: number, z: number): number;
}

export function orbitMotion(u: Universe): Motion {
  return {
    size: Float32Array.from(u.bodies, (b) => b.radius), radius: u.radius, home: u.coreRadius * 2.5,
    step(_dt, t, P, V) {
      positions(u, t + 1, V); positions(u, t, P);
      for (let i = 0; i < V.length; i++) V[i] -= P[i];
    },
    frame: (i, wide) => { const b = u.bodies[i]; return wide ? b.ext * 1.15 : b.children.length ? b.ext : b.radius * 5.5; },
  };
}
