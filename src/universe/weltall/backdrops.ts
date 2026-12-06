// Backdrops of the world "Weltall": a branch of the Mind gets a famous astronomical sight as its surroundings. Flying
// to the branch, the photograph surrounds the camera and the branch's nodes sit as a constellation on real stars of
// the picture (galaxy.ts). One object = one file in backdrops/ (image ladder, credit, measured stars) and one line
// here; the deepest branch wins, so a sub-branch may have its own picture inside a branch that has one.
//
// New object: put the WebP ladder (2048/4096/… on the long side, together at most about 5 MB) into public/universe/,
// add source, author and licence to public/universe/CREDITS.md, measure the stars like the other files and add a line.
import '../lang.ts';
import { getLang, tr } from '../../core/i18n.ts';
import type { GraphNode, GraphState } from '../../core/model.ts';
import type { Backdrop } from '../worlds.ts';
import type { StarRegion } from './galaxy.ts';
import { CARINA } from './backdrops/carina.ts';
import { HORSEHEAD } from './backdrops/horsehead.ts';
import { PILLARS } from './backdrops/pillars.ts';
import { CRAB } from './backdrops/crab.ts';
import { RING } from './backdrops/ring.ts';
import { ORION } from './backdrops/orion.ts';
import { SOMBRERO } from './backdrops/sombrero.ts';
import { WHIRLPOOL } from './backdrops/whirlpool.ts';

/** a backdrop whose stars were measured, so the branch can sit on them */
export type SkyPicture = Backdrop & StarRegion;

/** Other Minds as far galaxies: the owner is the Milky Way, another Mind is a galaxy far out – seen in the sky in
 *  direction `bearing` (radians in the disc plane) and `height` (radians above it), `size` degrees wide, and through a
 *  wormhole beside the contact `anchor` (the node whose connectionMind is that Mind). The contact stays a star of the
 *  Milky Way; clicking the wormhole flies through it to the galaxy, a place of its own far outside the disc in that
 *  direction, where what that Mind shares over the hub (nodes with `remote`, placed below the contact) sits on the
 *  stars of its picture like a backdrop branch. */
export interface FarMind { anchor: string; name: string; picture: SkyPicture; bearing: number; height: number; size: number;
  /** stand-in branches (topic → sub-topics) while that Mind shares nothing yet, so its galaxy is not empty */
  demo: [string, string[]][] }
export const FAR_MINDS: FarMind[] = [];

const farDir = (m: FarMind): [number, number, number] => [Math.cos(m.bearing) * Math.cos(m.height), Math.sin(m.height), Math.sin(m.bearing) * Math.cos(m.height)];
export const BACKDROPS: SkyPicture[] = [
  CARINA,       // Strategien
  PILLARS,      // Startups
  HORSEHEAD,    // Art
  CRAB,         // Apps
  RING,         // Management
  ORION,        // Quant → Live & Produkt
  ...FAR_MINDS.map((m) => ({ ...m.picture, node: m.anchor, reach: 14, apart: farDir(m) })),   // through the wormhole: the other Mind's galaxy
];

/** the same as the world's far galaxies (worlds.ts → far): smallest picture of the ladder that is sharp enough */
export const FAR_SKY = FAR_MINDS.map((m) => {
  const [sx, sy] = m.picture.span ?? [1, 1];
  return { name: m.name, anchor: m.anchor, image: m.picture.images[0].url, credit: m.picture.credit, size: m.size, aspect: (sx * 360) / (sy * 174.8),
    dir: farDir(m) };
});

/** The state with stand-in branches below each contact whose Mind shares nothing yet (no node with `remote` below it):
 *  marked as a demo, replaced by the real ones as soon as that Mind shares over the hub. Only for drawing. */
export function withDemoShares(s: GraphState): GraphState {
  const nodes = [...s.nodes], edges = [...s.edges], ids = new Set(nodes.map((n) => n.id));
  const below = new Map<string, string[]>();
  for (const e of s.edges) if (e.primary) below.set(e.from, [...(below.get(e.from) ?? []), e.to]);
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const shares = (id: string, seen = new Set<string>()): boolean => (below.get(id) ?? []).some((c) => !seen.has(c) && (seen.add(c), !!byId.get(c)?.remote || shares(c, seen)));
  for (const m of FAR_MINDS) {
    if (!ids.has(m.anchor) || shares(m.anchor)) continue;
    // a node with branches below it is no longer counted as a contact (core/connections.ts → people) unless it is a
    // Person: the contact stays a point of light
    const at = nodes.findIndex((n) => n.id === m.anchor); nodes[at] = { ...nodes[at], type: 'Person' };
    const add = (id: string, title: string, parent: string) => {
      nodes.push({ id, title, type: 'Thema', summary: tr(`Demo – steht hier, bis ${m.name} über den Hub teilt; dann ersetzt durch das, was ${m.name} wirklich teilt.`, `Demo – stands here until ${m.name} shares over the hub; then replaced by what ${m.name} really shares.`),
        remote: { share: 'demo', origin: m.name, origId: id, bot: false, online: false, at: '' } } as GraphNode);
      edges.push({ id: `${parent}>${id}`, from: parent, to: id, type: 'UNTERTHEMA', sourceIds: [], primary: true });
    };
    m.demo.forEach(([topic, subs], k) => {
      const t = `demo-${m.anchor}-${k}`; add(t, topic, m.anchor);
      subs.forEach((x, j) => add(`${t}-${j}`, x, t));
    });
  }
  return { ...s, nodes, edges };
}
