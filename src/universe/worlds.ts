// Worlds: interchangeable skins for the universe. Layout, orbits, camera and commands stay the same – a world only
// decides how everything LOOKS.
//
// A NEW WORLD (e.g. "Restaurant") IS ONE NEW FOLDER WITH A `world.ts` PLUS ONE LINE IN `WORLDS` BELOW – no change in
// main.ts or model.ts. Every world lives in its own folder (e.g. weltall/). A world consists of:
//   id / name / aliases   name for the switcher and for the command "Welt <name>"
//   kinds                 what the seven body kinds are called in this world (shown on the info card)
//   palette               colours: background (bg), centre (sun), main branches (regions/life), contacts by skill
//                         sector (sectors), folders (dust), network (station), and the markers blocker/active/select
//   background            GLSL: vec3 worldBackground(vec3 rd, vec2 uv, float warp)
//                           rd = view ray (world space), uv = screen (-aspect..aspect, -1..1), warp = 0..1 during a jump
//   body                  GLSL: vec4 worldBody(vec2 p, float d, vec3 n, float cover)   → premultiplied rgba
//                           p = position on the billboard in body radii (the body is |p| < 1, glow room up to uGlow),
//                           d = |p|, n = sphere normal (view space), cover = antialiased disc coverage
//   haze                  GLSL: vec4 worldHaze(vec2 p, float d)   → additive rgb; one cloud per main branch (p in -1..1)
//   look (optional)       each body's own look (BodyLook: type number, three knobs, two colours) → vLook, vPal1, vPal2
//                         (Weltall: the planet type of a bot, weltall/planets/)
//   shows (optional)      true when the current show case (#schau=…) belongs to this world
//   orbit / labels / ui   line style of the orbits, typography of the names, colours of the panels
//   motion (optional)     own movement instead of the orbits: positions, velocities, sizes and framing per body
//                         (interface Motion in model.ts) – orbit lines and region clouds are then switched off
//   embed (optional)      a whole other app instead of the sky
//
// Available inside the GLSL (declared by shaders.ts):
//   uniforms  uTime (seconds), uBgA / uBgB / uBgC (palette.bg), uGlow (billboard half size in body radii),
//             uCam (camera position, background only)
//   per body  vColor, vKind (0 centre, 1 main branch, 2 bot, 3 bot below a bot, 4 folder, 5 contact, 6 network),
//             vSeed (0..1, stable per node), vL (direction to the centre, view space), vPx (body radius in pixels)
//             vDir (direction of travel on screen, unit vector – lets fish swim head first), vFore (1 = moving
//             across the screen, 0 = straight towards or away from the camera), vDist (distance to the camera)
//             vLook (x = look type, -1 = none; y z w = knobs 0..1), vPal1 / vPal2 (colours of the look)
//   helpers   hash11 hash21 hash31 hash33 noise2 noise3 fbm2 fbm3 specks(rd, scale, density)
// Blocker (red), running bot (rotating arcs) and selection are drawn on top by shaders.ts in every world, so a new
// skin cannot lose them.
import type { Body, Kind, Motion, Universe, V3 } from './model.ts';
import type { SceneCtx, WorldScene } from './scene-types.ts';
import { weltall } from './weltall/world.ts';

/** A region with its own picture: near this node (and everything below it) the photograph surrounds the camera and
 *  the bodies of the region shine as stars. Sizes are loaded smallest first, the largest the graphics card allows. */
/** span = part of the sky the picture covers: [fraction of the full turn, fraction of top-to-bottom]; default [1, 1] =
 *  all around (only for pictures about twice as wide as high). Outside a smaller picture the normal sky shows. */
export interface Backdrop { node: string; images: { width: number; url: string }[]; credit: string; span?: [number, number];
  /** the picture as a 3D gas cloud (e.g. weltall/volume.ts): built once from the smallest picture of the ladder */
  volume?: (photo: HTMLImageElement) => Promise<GasCloud> }
/** a gas cloud as an atlas picture: tiles.x × tiles.y slices of res² for the glow, as many for the dust below them and
 *  a last strip with the cloud as seen from the middle; dust and glow scale the stored values; shell = inner and
 *  outer radius as factors of the region's radius */
export interface GasCloud { image: HTMLImageElement; tiles: [number, number]; res: number; dust: number; glow: number; shell: [number, number] }

/** A body's own look, handed to the shader as vLook (type, knobs) and vPal1 / vPal2 (colours 0..1). */
export interface BodyLook { type: number; knobs: [number, number, number]; colors: [V3, V3] }

export interface World {
  id: string; name: string; aliases: string[];
  kinds: Record<Kind, string>;
  palette: {
    bg: [string, string, string]; sun: string; regions: string[]; life: string[]; sectors: string[]; dust: string; station: string;
    blocker: string; active: string; select: string;
  };
  background: string; body: string; haze: string;
  /** own movement of the bodies; without it they follow the orbit layout (model.ts → orbitMotion) */
  motion?: (u: Universe) => Motion;
  /** own 3D scenery and models (e.g. the reef and its animals); the billboards of the bodies are then switched off
   *  by returning nothing from `body` */
  scene?: (ctx: SceneCtx) => WorldScene;
  /** 'near' = blocker and working markers stay quiet and only show from close up (the models carry them) */
  markers?: 'near';
  /** regions with their own picture (e.g. the Carina Nebula around the strategies); more can simply be added */
  backdrops?: Backdrop[];
  /** another Mind as a far galaxy in the sky (picture on black, added on top): direction from the centre, width in
   *  degrees, width / height of the picture; anchor = the contact node with a wormhole to it */
  far?: { name: string; anchor?: string; image: string; credit: string; dir: [number, number, number]; size: number; aspect: number }[];
  /** source of the pictures of this world, shown small in the corner */ credit?: string;
  /** each body's own look (e.g. planet type in Weltall); null = the world's default drawing */
  look?: (b: Body) => BodyLook | null;
  /** the current show case (#schau=…) belongs to this world; `target` picks the body to look at first */
  shows?: () => { title: string; target: (u: Universe) => number } | null;
  /** not a skin but another app shown instead of the sky (same origin, e.g. a folder under public/) */
  embed?: string;
  orbit: { color: string; alpha: number; /** 0 = solid line, otherwise share of the gap in a dashed line (0..1) */ dash: number; width: number };
  labels: { font: string; color: string; shadow: string; transform: 'none' | 'uppercase'; spacing: string };
  ui: { accent: string; panel: string; text: string; page: string };
}

export const WORLDS: World[] = [weltall];
