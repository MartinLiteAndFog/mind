// What a planet type is. ONE TYPE = ONE FILE `planets/<id>.ts` exporting a `PlanetType`, plus one line at the END of
// the list in `planets/index.ts`. A type only decides how the surface of a bot's planet looks – where it flies, how
// big it is, its markers (blocker, running, selection) and its name label are done elsewhere.
//
// THE GLSL CONTRACT – `glsl` must define exactly this function (plus helpers, all named `<id>_…`):
//
//   vec4 planet_<id>(vec2 p, float d, vec3 n, float cover)   → premultiplied rgba
//
//     p      position on the billboard in planet radii: the planet is |p| < 1, room for halo/rings up to uGlow (= 4)
//     d      = |p|
//     n      sphere normal in view space (z towards the camera); for d > 1 it is (p / d, 0)
//     cover  antialiased disc coverage (1 inside, 0 outside) – multiply the surface by it
//   Return rgb premultiplied with alpha. alpha = cover for the solid planet; light outside the disc (halo, rings,
//   glow) is added with alpha 0 (additive). Keep everything inside d < uGlow, fade it out before that.
//
// Available (shaders.ts, planets/common.ts):
//   vL      direction to the sun (the galaxy centre) in view space – the ONLY light; dot(n, vL) > 0 = day side
//   vPx     planet radius in pixels on screen – use it to add detail when close (planetOctaves) and to keep far
//           planets calm (no flicker: never put more frequency on the surface than vPx can show)
//   vSeed   0..1, stable per bot – vary pattern, tilt, hue a little per planet
//   vLook   .y .z .w = the type's three knobs (params below, in that order), 0..1
//   vPal1, vPal2   the two colours (the type's `colors`, or what the bot chose with dg set-look), 0..1 rgb
//   vColor  colour of the main branch the bot belongs to (optional tint)
//   uTime   seconds (slow motion only: clouds drift, the planet turns – nothing should flash)
//   noise:  hash11 hash21 hash31 hash33 noise2 noise3 fbm2 fbm3 (value noise 0..1)
//   planet helpers (common.ts):
//     vec3  planetFrame(vec3 n, float speed)  body-fixed point on the unit sphere (tilted axis, turning at `speed`
//                                              rad/s) – sample all surface noise with it, so the planet turns
//     float planetOctaves(float freq)         how many fbm octaves (0..9, fractional) fit at base frequency `freq`
//     float pfbm(vec3 q, float oct)           fbm with a fractional number of octaves (fades the last one in)
//     float planetDay(vec3 n, float soft)     0 night … 1 day, terminator width `soft` (0.05 rocky … 0.3 thick air)
//     vec3  planetShade(vec3 albedo, vec3 n, float soft)   albedo lit by the sun (lambert + soft terminator)
//     float planetSpec(vec3 n, float power)   sun glint (Blinn-Phong towards the camera), e.g. on water
//     vec4  planetFinish(vec3 col, vec3 air, float thick, vec2 p, float d, vec3 n, float cover)
//           adds the atmosphere (limb glow on the lit rim, thin halo outside the disc on the sun side) to the lit
//           surface colour `col` and returns the premultiplied result – thick 0 = no air … 1 = very dense air
//
// Budget: at most ~24 noise3 calls per pixel at full detail (the planet can fill the screen at 2× pixel density);
// far planets (small vPx) must be cheap – planetOctaves does that if you use it for every layer.
// Look first at the show case: universe.html#schau=<id>  (all bots then carry this type; `&p=0.2,0.8,0.5` sets the
// knobs, `&c=ffaa00,223344` the colours, `&zu=<node id>` picks the bot to look at).

export interface PlanetParam {
  /** name used in `dg set-look … --<name> 0.7` (lower case, no spaces) */ name: string;
  /** what the knob does, and what 0 and 1 mean */ hint: string;
  /** value when the bot chose nothing (0..1) */ default: number;
}

export interface PlanetType {
  /** short lower-case id, a valid GLSL identifier: the function is planet_<id>; used in dg set-look and #schau= */
  id: string;
  /** name shown to people (German) */ name: string;
  /** one sentence: what kind of world it is and which bots it suits */ description: string;
  /** name and sentence in English, for the English universe (the bots keep reading the German ones) */ nameEn?: string; descriptionEn?: string;
  /** default main colour and accent as #rrggbb (a bot can replace them) */ colors: [string, string];
  /** up to three knobs, 0..1, arriving in GLSL as vLook.y, vLook.z, vLook.w in this order */ params: PlanetParam[];
  /** GLSL defining planet_<id>(vec2 p, float d, vec3 n, float cover) and its helpers (all named <id>_…) */ glsl: string;
}
