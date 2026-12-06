// Galaxy: the layout of the world "Weltall". The picture of the Milky Way (public/universe/milkyway.jpg) lies as a
// disc in the scene and the Mind bodies live inside it:
//   owner            → the bright centre
//   main branches    → bright knots in the spiral arms (measured from the picture, galaxy-data.ts); their bots and
//                      folders keep orbiting them as before, so flying to a main branch is a flight into an arm
//   contacts         → single stars scattered where the picture is bright, closer circles nearer to the centre
// Nothing overlaps: main branches keep at least the sum of their system radii apart, contacts stay out of the systems.
import { positions, type Body, type Motion, type Orbit, type Universe } from '../model.ts';
import { ARM_KNOTS, GALAXY_CENTRE, GALAXY_MAP, GALAXY_MAP_SIZE } from './galaxy-data.ts';

export const GALAXY_IMAGE = '/universe/milkyway.jpg';
/** the whole galaxy turns slowly (radians per second); everything in the disc turns with it */
const SPIN = 0.01;
/** A region shown as a constellation: the node and everything below it sit on real stars of the region's picture
 *  (stars = [u, v, brightness] in the picture, window = middle of the part that is used) and are joined by lines. */
export interface StarRegion { node: string; stars: number[][]; window: number[]; span?: [number, number];
  /** a region whose picture is a 3D gas cloud: its stars lie at different distances (factor of the radius, lo..hi) */
  depth?: [number, number];
  /** at least this far from the middle (a contact is a small body: its galaxy needs room) */
  reach?: number;
  /** another Mind's galaxy: the node itself (the contact) stays a star on its orbit, and what lies below it sits around
   *  a place of its own far outside the disc, in this direction (where that galaxy shows in the sky) */
  apart?: [number, number, number] }
const dirOf = (u: number, v: number, span = [1, 1]): [number, number, number] => {     // same mapping as the backdrop in shaders.ts
  const a = (u - 0.5) * Math.PI * 2 * span[0], e = ((0.5 - v) / 1.03) * Math.PI * span[1];
  return [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)];
};
const words = (t: string) => new Set(t.toLowerCase().split(/[^a-z0-9äöüß]+/).filter((w) => w.length > 2));
const alike = (a: Set<string>, b: Set<string>) => { let n = 0; for (const w of a) if (b.has(w)) n++; return n / Math.max(1, Math.min(a.size, b.size)); };

let map: Uint8Array | null = null;
function brightness(x: number, z: number): number {       // x, z relative to the centre in half picture widths → 0..1
  if (!map) { const bin = atob(GALAXY_MAP); map = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) map[i] = bin.charCodeAt(i); }
  const N = GALAXY_MAP_SIZE, px = Math.floor((x / 2 + GALAXY_CENTRE[0]) * N), py = Math.floor((z / 2 + GALAXY_CENTRE[1]) * N);
  return px < 0 || py < 0 || px >= N || py >= N ? 0 : map[py * N + px] / 255;
}
function hash(str: string, salt: number): number {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

// Decorative stars are separate from Mind bodies and generated only once per density.
let denseCache: { half: number; count: number; data: Float32Array } | undefined;
export function denseGalaxyStars(half: number, count: number): Float32Array {
  if (denseCache?.half === half && denseCache.count === count) return denseCache.data;
  const data = new Float32Array(count * 4);
  let seed = 984321; const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  // Measure spiral-arm contrast against the mean brightness at the same radius.
  // No uniform floor: gaps in the source image stay gaps in the 3D star field.
  const N = 256, R = 64, sum = new Float64Array(R), samples = new Uint32Array(R);
  const bins: { x: number; z: number; r: number; v: number }[] = [];
  for (let iz=0;iz<N;iz++) for (let ix=0;ix<N;ix++) {
    const x=(ix+0.5)*2/N-1, z=(iz+0.5)*2/N-1, r=Math.hypot(x,z);
    if(r>=1) continue;
    const v=brightness(x,z), k=Math.min(R-1,Math.floor(r*R));
    sum[k]+=v; samples[k]++; bins.push({x,z,r,v});
  }
  const cdf = new Float64Array(bins.length); let total=0;
  bins.forEach(({r,v},i)=>{
    const k=Math.min(R-1,Math.floor(r*R)), mean=sum[k]/Math.max(1,samples[k]);
    const rel=v/Math.max(0.025,mean), contrast=Math.min(3.2,Math.max(0,rel-0.42));
    const arm=Math.pow(contrast,1.8)*Math.pow(v,1.2);
    const bulge=0.025*Math.exp(-r*r/0.018)*Math.min(1,v*3);
    total+=arm+bulge; cdf[i]=total;
  });
  // Binary search only once when constructing each static point; no CPU work per star per frame.
  for(let i=0;i<count;i++){
    const u=rand()*total; let lo=0,hi=cdf.length-1;
    while(lo<hi){const m=(lo+hi)>>>1;if(cdf[m]<u)lo=m+1;else hi=m;}
    const b=bins[lo], x=b.x+(rand()-0.5)*2/N, z=b.z+(rand()-0.5)*2/N;
    const h=(0.026+0.095*Math.exp(-b.r/0.22))*half;
    const y=(rand()+rand()+rand()-1.5)*h;
    data.set([x*half,y,z*half,rand()],i*4);
  }
  denseCache = { half, count, data }; return data;
}

export interface DenseSector { data: Float32Array; ranks: Float32Array; min: [number,number,number]; max: [number,number,number] }
let sectorCache: {half:number;count:number;sectors:DenseSector[]} | undefined;
export function denseGalaxySectors(half:number,count:number): DenseSector[] {
  if(sectorCache?.half===half&&sectorCache.count===count)return sectorCache.sectors;
  const all=denseGalaxyStars(half,count), N=10, counts=new Uint32Array(N*N);
  const key=(x:number,z:number)=>Math.min(N-1,Math.max(0,Math.floor((z/half+1)*N/2)))*N+Math.min(N-1,Math.max(0,Math.floor((x/half+1)*N/2)));
  for(let i=0;i<all.length;i+=4)counts[key(all[i],all[i+2])]++;
  const cells=Array.from(counts,n=>({data:new Float32Array(n*4),ranks:new Float32Array(n),min:[Infinity,Infinity,Infinity] as [number,number,number],max:[-Infinity,-Infinity,-Infinity] as [number,number,number]}));
  const offsets=new Uint32Array(N*N);
  for(let i=0;i<all.length;i+=4){const k=key(all[i],all[i+2]),c=cells[k],j=offsets[k];for(let q=0;q<4;q++){const v=all[i+q];c.data[j+q]=v;if(q<3){c.min[q]=Math.min(c.min[q],v);c.max[q]=Math.max(c.max[q],v);}}c.ranks[j/4]=(i/4+0.5)/count;offsets[k]+=4;}
  const sectors=cells.filter(c=>c.data.length>0);sectorCache={half,count,sectors};return sectors;
}

export function galaxyMotion(u: Universe, regions: StarRegion[] = []): Motion {
  const bodies: Body[] = u.bodies.map((b) => ({ ...b })), orbits: Orbit[] = u.orbits.map((o) => ({ ...o, draw: o.draw && o.parent >= 0 }));
  const g: Universe = { ...u, bodies, orbits };
  const tops = bodies.filter((b) => b.kind === 'star' || b.kind === 'station').sort((a, b) => b.ext - a.ext);
  const maxExt = Math.max(30, ...tops.map((b) => b.ext));
  /** half the width of the picture in world units: large enough that the biggest system fits between two arms */
  const half = Math.max(900, maxExt * 11);
  const pin = (b: Body, x: number, y: number, z: number) => {
    b.orbit = orbits.push({ parent: -1, radius: Math.hypot(x, z), ax: [1, 0, 0], ay: [0, 1, 0], az: [0, 0, 1], omega: SPIN, draw: false }) - 1;
    b.phase = Math.atan2(z, x); b.dr = 0; b.dy = y;
  };

  // main branches: the biggest system takes the brightest knot that is free
  const placed: { x: number; z: number; r: number }[] = [{ x: 0, z: 0, r: (bodies[0]?.ext ?? 10) + 40 }];
  const free = (x: number, z: number, r: number, pad: number) => placed.every((p) => Math.hypot(p.x - x, p.z - z) > p.r + r + pad);
  for (const b of tops) {
    let spot = ARM_KNOTS.map(([x, z]) => [x * half, z * half]).find(([x, z]) => free(x, z, b.ext, 12));
    for (let k = 0; !spot && k < 400; k++) {                // more systems than knots: any bright free place
      const a = hash(b.id, k) * Math.PI * 2, r = (0.3 + 0.5 * hash(b.id, k + 999)) * half, x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (brightness(x / half, z / half) > 0.2 && free(x, z, b.ext, 12)) spot = [x, z];
    }
    spot ??= [Math.cos(b.seed * 6.283) * half * 0.8, Math.sin(b.seed * 6.283) * half * 0.8];
    pin(b, spot[0], (b.seed - 0.5) * 8, spot[1]);
    placed.push({ x: spot[0], z: spot[1], r: b.ext });
  }

  // contacts: stars of the disc – drawn from the brightness of the picture inside the annulus of their circle
  const RINGS = [[0, 0], [0.13, 0.22], [0.2, 0.3], [0.28, 0.4], [0.36, 0.62], [0.5, 0.86]];
  const CELL = 6, taken = new Map<number, number[]>();
  const cell = (x: number, z: number) => Math.floor(x / CELL) * 100003 + Math.floor(z / CELL);
  for (const b of bodies) {
    if (b.kind !== 'person') continue;
    const [r0, r1] = RINGS[b.tier] ?? RINGS[5];
    let best: [number, number] | null = null;
    for (let k = 0; k < 60; k++) {
      const a = hash(b.id, k * 3) * Math.PI * 2, r = Math.sqrt(r0 * r0 + (r1 * r1 - r0 * r0) * hash(b.id, k * 3 + 1)), x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (Math.pow(brightness(x, z), 1.6) * 3.2 < hash(b.id, k * 3 + 2) && k < 50) continue;
      const wx = x * half, wz = z * half;
      if (!free(wx, wz, b.ext, 3)) continue;
      let ok = true;
      for (let gx = -1; gx <= 1 && ok; gx++) for (let gz = -1; gz <= 1 && ok; gz++) for (const o of taken.get(cell(wx + gx * CELL, wz + gz * CELL)) ?? []) if (Math.hypot(bodies[o].dr - wx, bodies[o].phase - wz) < b.ext + bodies[o].ext + 1.2) { ok = false; break; }
      if (!ok) continue;
      best = [wx, wz]; break;
    }
    best ??= [Math.cos(b.seed * 6.283) * r1 * half, Math.sin(b.seed * 6.283) * r1 * half];
    const c = cell(best[0], best[1]); if (!taken.has(c)) taken.set(c, []); taken.get(c)!.push(b.i);
    b.dr = best[0]; b.phase = best[1];                      // parked here for the neighbour test, pinned below
  }
  for (const b of bodies) if (b.kind === 'person') { const x = b.dr, z = b.phase; pin(b, x, (hash(b.id, 7) - 0.5) * (10 + 30 * Math.exp(-Math.hypot(x, z) / (half * 0.25))), z); }

  // embedded stars that give the disc depth: placed by the brightness of the picture, thicker towards the bulge
  const COUNT = 26000, stars = new Float32Array(COUNT * 4);
  let seed = 12345; const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  for (let n = 0; n < COUNT;) {
    const x = rnd() * 2 - 1, z = rnd() * 2 - 1, v = brightness(x, z);
    if (Math.pow(v, 1.5) * 1.6 < rnd()) continue;
    const r = Math.hypot(x, z), thick = (0.012 + 0.06 * Math.exp(-r / 0.14)) * half;
    stars.set([x * half + (rnd() - 0.5) * half * 0.011, (rnd() + rnd() + rnd() - 1.5) * thick, z * half + (rnd() - 0.5) * half * 0.011, rnd()], n * 4); n++;
  }

  // constellations: a region's node and everything below it leave their orbits and sit on real stars of the picture,
  // as seen from the middle of the region. Children take the free stars nearest to their parent's star, siblings
  // with similar titles next to each other; the lines follow the branches of the Mind tree.
  const size = Float32Array.from(bodies, (b) => b.radius);
  const links: { a: number; b: number; region: boolean }[] = tops.map((b) => ({ a: 0, b: b.i, region: false }));
  const seat = new Map<number, { hub: number; dir: [number, number, number]; r: number; at?: number[] }>();
  const places = new Map<string, { centre: [number, number, number]; look: [number, number, number]; r: number; width: number }>(), apartHubs = new Set<number>();
  for (const reg of regions) {
    const hub = u.byId.get(reg.node); if (hub === undefined) continue;
    const away = reg.apart ? reg.apart.map((x) => x * half * 1.7) : undefined;
    const members = bodies.filter((b) => b.kind !== 'person' && b.path.some((p) => p.id === reg.node));
    const kids = new Map<number, Body[]>();
    for (const b of members) { const p = u.byId.get(b.path[b.path.length - 2]?.id ?? ''); if (b.i !== hub && p !== undefined) { if (!kids.has(p)) kids.set(p, []); kids.get(p)!.push(b); if (!(reg.apart && p === hub)) links.push({ a: p, b: b.i, region: true }); } }   // no line back to a contact far away
    const cand = reg.stars.map(([su, sv, br]) => ({ d: dirOf(su, sv, reg.span), br, used: false, off: Math.hypot(su - reg.window[0], (sv - reg.window[1]) * 0.5) }));
    const ang = (a: number[], b: number[]) => Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) * 57.2958;
    const R = Math.max(away ? 0 : bodies[hub].ext * 0.85, reg.reach ?? 0);
    // a region inside a system stands still; a main branch keeps turning with the disc so that it stays in its arm
    if (!away && orbits[bodies[hub].orbit].parent >= 0) orbits[bodies[hub].orbit] = { ...orbits[bodies[hub].orbit], omega: 0 };
    const sit = (b: Body, s: typeof cand[number]) => { s.used = true; seat.set(b.i, { hub, at: away, dir: s.d, r: b.i === hub || !reg.depth ? R : R * (reg.depth[0] + (reg.depth[1] - reg.depth[0]) * hash(b.id, 77)) }); size[b.i] = b.i === hub ? 0.3 : kids.has(b.i) ? 0.2 : 0.13; };   // small: the real star behind stays visible
    const first = cand.filter((s) => s.off < 0.035).sort((a, b) => b.br - a.br)[0] ?? cand[0];
    if (!first) continue;
    if (away) { first.used = true; places.set(reg.node, { centre: away as [number, number, number], look: first.d, r: R, width: half * 0.5 }); apartHubs.add(hub); }   // the contact keeps its normal star; main.ts replaces it with a portal when selected
    else sit(bodies[hub], first);
    const queue = [hub];
    for (let q = 0; q < queue.length; q++) {
      const p = queue[q], at = p === hub && apartHubs.has(hub) ? first.d : seat.get(p)!.dir;
      let list = (kids.get(p) ?? []).sort((a, b) => Number(!!b.node.isBot) - Number(!!a.node.isBot) || b.desc - a.desc || a.seed - b.seed);
      if (!list.length) continue;
      const chain = [list[0]], rest = list.slice(1), w = new Map(list.map((b) => [b.i, words(b.node.title)]));
      while (rest.length) { const last = w.get(chain[chain.length - 1].i)!; rest.sort((a, b) => alike(w.get(b.i)!, last) - alike(w.get(a.i)!, last)); chain.push(rest.shift()!); }
      const taken: typeof cand = [];
      for (const b of chain) {                              // nearest free star with room; among near ones the brightest
        const room = kids.has(b.i) ? 11 : p === hub ? 7 : 3.5;
        const free = cand.filter((s) => !s.used && !taken.includes(s) && ang(s.d, at) > room && [...seat.values()].every((o) => ang(o.dir, s.d) > 3.2) && taken.every((o) => ang(o.d, s.d) > 3.2));
        if (!free.length) break;
        const near = Math.min(...free.map((s) => ang(s.d, at)));
        taken.push(free.filter((s) => ang(s.d, at) < near + 3).sort((a, b) => b.br - a.br)[0]);
      }
      // around the parent in order of bearing, so that neighbours in the chain are neighbours in the sky
      const bearing = (s: typeof cand[number]) => Math.atan2(s.d[1] - at[1], Math.atan2(s.d[2], s.d[0]) - Math.atan2(at[2], at[0]));
      taken.sort((a, b) => bearing(a) - bearing(b));
      chain.slice(0, taken.length).forEach((b, k) => { sit(b, taken[k]); queue.push(b.i); });
      for (const b of chain.slice(taken.length)) { const s = cand.find((x) => !x.used); if (s) { sit(b, s); queue.push(b.i); } }   // out of room: any free star
    }
  }
  for (let k = 0; k < orbits.length; k++) if (seat.has(orbits[k].parent) || apartHubs.has(orbits[k].parent)) orbits[k] = { ...orbits[k], draw: false };
  const settle = (t: number, A: Float32Array) => {
    for (const [i, s] of seat) {
      if (i === s.hub) continue;
      const h = s.hub * 3, k = bodies[i].seed * 40, o = s.at ?? [A[h], A[h + 1], A[h + 2]];
      A[i * 3] = o[0] + s.dir[0] * s.r + Math.sin(t * 0.21 + k) * 0.12; A[i * 3 + 1] = o[1] + s.dir[1] * s.r + Math.sin(t * 0.17 + k * 1.7) * 0.15; A[i * 3 + 2] = o[2] + s.dir[2] * s.r + Math.cos(t * 0.19 + k) * 0.12;
    }
    for (const [i, s] of seat) if (i === s.hub) { A[i * 3] += s.dir[0] * s.r; A[i * 3 + 1] += s.dir[1] * s.r; A[i * 3 + 2] += s.dir[2] * s.r; }
  };

  return {
    size, radius: half * 0.9, home: half * 2.3, orbits, hazes: true, links,
    disc: { image: GALAXY_IMAGE, half, centre: [GALAXY_CENTRE[0], GALAXY_CENTRE[1]], stars, spin: SPIN },
    step(_dt, t, P, V) {
      positions(g, t + 1, V); settle(t + 1, V); positions(g, t, P); settle(t, P);
      for (let i = 0; i < V.length; i++) V[i] -= P[i];
    },
    // seen from the middle of the region, the star of the picture stands exactly behind the body
    place: (id) => places.get(id) ?? null,
    view: (i) => { const s = seat.get(i); return s ? { yaw: Math.atan2(-s.dir[0], -s.dir[2]), pitch: Math.asin(-s.dir[1]), dist: i === s.hub ? s.r : s.r * 0.42 } : null; },
    frame: (i, wide) => { const b = bodies[i], s = seat.get(i); return s ? (i === s.hub ? s.r * 2.2 : s.r * 0.3) : i === 0 && wide ? half * 0.9 : wide ? b.ext * 1.15 : b.children.length ? b.ext : b.radius * 5.5; },
    region: (k) => (k.startsWith('tier') ? { follow: 0, radius: (RINGS[Number(k.slice(4))] ?? RINGS[5])[1] * half } : k === 'work' || k === 'life' ? { follow: 0, radius: half * 0.6 } : { follow: 0, radius: half * 0.9 }),
  };
}
