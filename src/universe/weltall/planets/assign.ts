// Which bot gets which planet. In this order:
//   1. the node's own field `look` (set by the bot itself or the owner: dg set-look <type> …)
//   2. the rules below: first by node id, then by words in the bot's own title, then in the titles above it
//   3. a stable random type from vSeed
// Only bots are planets (planets and moons); the main branches are stars and keep their own drawing.
// THE RULES ARE DATA: change them freely; words are compared in the tolerant form of norm() (case, umlauts, doubles).
import { tr } from '../../../core/i18n.ts';
import { norm, type Body, type Universe, type V3 } from '../../model.ts';
import type { BodyLook } from '../../worlds.ts';
import { PLANETS } from './index.ts';
import type { PlanetType } from './types.ts';

export interface LookRule { type: string; ids?: string[]; words?: string[]; colors?: [string, string]; params?: Record<string, number> }

/** Default planet types by node id and words. */
export const RULES: LookRule[] = [
  { type: 'saturn', ids: [] },
  { type: 'stadt', ids: [], words: ['regierung', 'verwaltung', 'government', 'stadt', 'city'] },
  { type: 'tech', ids: [], words: ['cad', 'prototyp', 'produktion', 'production', 'engine', 'technik', 'maschine', 'roboter', 'modell'] },
  { type: 'tech', ids: [], params: { ringe: 0.9, lichter: 0.8 }, colors: ['#8a8378', '#ffb347'] },
  { type: 'poesie', ids: [], words: ['story', 'stories', 'gedicht', 'poesie', 'poetry', 'artist', 'kunstler', 'roman', 'schreiben', 'text', 'content'] },
  { type: 'venus', ids: [], words: ['kunst', 'art', 'print', 'malerei', 'bild'] },
  { type: 'kristall', ids: [], words: ['mind', 'idee', 'ideen', 'netzwerk', 'ki', 'ai', 'research'] },
  { type: 'gasriese', ids: [], words: ['management', 'kapital', 'finanz', 'quant'] },
  { type: 'lava', ids: [], words: ['live', 'betrieb', 'trading', 'go live'] },
  { type: 'ozean', ids: [], words: ['ozean', 'meer', 'insel', 'japan', 'app'] },
  { type: 'dschungel', ids: [], words: ['cafe', 'restaurant', 'laden', 'europa', 'europe', 'germany', 'geschaft', 'leben', 'startup', 'startups'] },
  { type: 'wueste', ids: [], words: ['werkstatt', 'daten', 'handwerk', 'code'] },
  { type: 'eis', ids: [], words: ['burokratie', 'archiv', 'ablage', 'validierung', 'ordnung', 'business'] },
];

const hex = (h: string): V3 | null => /^#?[0-9a-f]{6}$/i.test(h) ? [parseInt(h.replace('#', '').slice(0, 2), 16) / 255, parseInt(h.replace('#', '').slice(2, 4), 16) / 255, parseInt(h.replace('#', '').slice(4, 6), 16) / 255] : null;
const typeOf = (name: string | undefined) => {
  const raw = (name ?? '').trim().toLowerCase(), k = norm(raw);   // the id exactly first: norm() turns 'poesie' into 'posie'
  return !raw ? undefined : PLANETS.find((t) => t.id === raw) ?? PLANETS.find((t) => norm(t.id) === k || norm(t.name) === k) ?? PLANETS.find((t) => norm(t.name).startsWith(k));
};
const hasWord = (title: string, words: string[]) => { const t = ' ' + norm(title) + ' '; return words.some((w) => t.includes(' ' + norm(w) + ' ')); };

/** The rule for a body (or none): id first, then its own title, then the titles above it, nearest first. */
export function ruleFor(b: Body): LookRule | null {
  const byId = RULES.find((r) => r.ids?.includes(b.id));
  if (byId) return byId;
  const titles = b.path.slice(1).map((p) => p.title).reverse();      // own title first, root (the owner) left out
  for (const t of titles) { const r = RULES.find((x) => x.words && hasWord(t, x.words)); if (r) return r; }
  return null;
}

function toLook(t: PlanetType, params?: Record<string, number>, colors?: string[]): BodyLook {
  const k = t.params.map((p) => { const v = params?.[p.name]; return typeof v === 'number' && v >= 0 && v <= 1 ? v : p.default; });
  const c1 = hex(colors?.[0] ?? '') ?? hex(t.colors[0])!, c2 = hex(colors?.[1] ?? '') ?? hex(t.colors[1])!;
  return { type: PLANETS.indexOf(t), knobs: [k[0] ?? 0.5, k[1] ?? 0.5, k[2] ?? 0.5], colors: [c1, c2] };
}

/** World.look of Weltall: the planet of a bot. */
/** `skip`: nodes whose region is drawn as stars (backdrops). A main branch (a star) only becomes a planet when it was
 *  chosen explicitly – by its own `look` or a rule naming its id (e.g. the government as a city planet). */
export function planetLook(b: Body, skip: string[] = []): BodyLook | null {
  const star = b.kind === 'star';
  if ((b.kind !== 'planet' && b.kind !== 'moon' && !star) || b.path.some((p) => skip.includes(p.id))) return null;
  const own = b.node.look, ot = typeOf(own?.type);
  if (own && ot) return toLook(ot, own.params, own.colors);
  if (star) { const r = RULES.find((x) => x.ids?.includes(b.id)), rt = typeOf(r?.type); return r && rt ? toLook(rt, r.params, r.colors) : null; }
  if (SHOW) return toLook(SHOW.type, SHOW.params, SHOW.colors);
  const r = ruleFor(b), rt = typeOf(r?.type);
  if (r && rt) return toLook(rt, r.params, r.colors);
  return toLook(PLANETS[Math.min(PLANETS.length - 1, Math.floor(b.seed * PLANETS.length))]);
}

// ---------- show case: universe.html#schau=<type id or name>[&p=0.2,0.8,0.5][&c=ffaa00,223344][&zu=<node id>] ----------
// Every bot then carries this one type (only its GLSL is compiled, so a half-finished type elsewhere does not get in
// the way), and the camera flies to the largest planet.
function readShow() {
  if (typeof location === 'undefined') return null;
  let h = location.hash; try { h = decodeURIComponent(h); } catch { /* keep raw */ }
  const m = /schau=([^&]+)/.exec(h), type = m ? typeOf(m[1]) : undefined;
  if (!type) return null;
  const p = /[&#]p=([^&]+)/.exec(h)?.[1].split(',').map(Number) ?? [];
  const params = Object.fromEntries(type.params.map((x, i) => [x.name, p[i]]).filter(([, v]) => Number.isFinite(v)));
  const colors = /[&#]c=([^&]+)/.exec(h)?.[1].split(',').map((x) => '#' + x.replace('#', ''));
  return { type, params, colors, key: h.replace(/[&#]?zu=[^&]*/, '') };
}
export const SHOW = readShow();
if (typeof window !== 'undefined') window.addEventListener('hashchange', () => { if ((readShow()?.key ?? null) !== (SHOW?.key ?? null)) location.reload(); });

/** `skip`: nodes whose region is drawn as stars (backdrops) – their bots are no planets to look at */
export function planetShows(skip: string[] = []) {
  if (!SHOW) return null;
  const t = SHOW.type;
  return {
    title: tr(`Schaukasten: ${t.name} – ${t.description}`, `Show case: ${t.nameEn ?? t.name} – ${t.descriptionEn ?? t.description}`),
    target: (u: Universe) => u.bodies.filter((b) => b.kind === 'planet' && !b.path.some((p) => skip.includes(p.id))).sort((a, b) => b.radius - a.radius)[0]?.i ?? -1,
  };
}
