// Planet type "Story-Planet" – a dreamy, invented world that still reads as a sunlit body (contract: types.ts).
// Layers: marbled pastel bands (domain-warped, combed like Ebru/Suminagashi) → ink seas (vPal2) with bioluminescent
// shores and currents on the night side → calligraphic iso-lines of a stream field (feather strokes when close) →
// sparse gold leaf with a sun glint (glitter only from very close) → slow cloud veils → rosy atmosphere.
import type { PlanetType } from './types.ts';

export const poesie: PlanetType = {
  id: 'poesie', name: 'Story-Planet',
  description: 'Verträumte Marmorpapier-Welt: fließende Pastellbänder, Tintenmeere, die nachts leuchten, Strömungen wie Handschrift und ein Hauch Blattgold – für Texte, Stories, Künstler:innen.',
  nameEn: 'Story planet',
  descriptionEn: 'Dreamy marbled-paper world: flowing pastel bands, ink seas that glow at night, currents like handwriting and a touch of gold leaf – for texts, stories, artists.',
  colors: ['#f3b8d8', '#2b2366'],
  params: [
    { name: 'baender', hint: 'Pastellbänder, 0 sanfte einheitliche Lasur … 1 kräftige, gekämmte Marmorbänder', default: 0.6 },
    { name: 'tinte', hint: 'Tintenmeere und ihr Leuchten auf der Nachtseite, 0 kaum … 1 große, hell leuchtende Buchten', default: 0.6 },
    { name: 'traum', hint: 'Verträumtheit: Schrift, Goldschimmer, Wolkenschleier, Saum, 0 nüchtern … 1 sehr', default: 0.5 },
  ],
  glsl: /* glsl */ `
    // four-colour cyclic watercolour palette, x in any range
    vec3 poesie_pal(float x, vec3 a, vec3 b, vec3 c, vec3 e) {
      float f = fract(x) * 4.0, i = floor(f), t = smoothstep(0.15, 0.85, fract(f));
      vec3 c0 = i < 0.5 ? a : (i < 1.5 ? b : (i < 2.5 ? c : e));
      vec3 c1 = i < 0.5 ? b : (i < 1.5 ? c : (i < 2.5 ? e : a));
      return mix(c0, c1, t);
    }
    // antialiased iso-lines of v (lines where fract(v) = 0.5); fades out when they get denser than the screen can show
    float poesie_lines(float v, float width) {
      float w = fwidth(v), dl = abs(fract(v) - 0.5);
      float l = 1.0 - smoothstep(width, width + max(w * 1.3, 0.01), dl);
      return l * (1.0 - smoothstep(0.12, 0.35, w));
    }

    vec4 planet_poesie(vec2 p, float d, vec3 n, float cover) {
      // Outside the anti-aliased surface, only the original atmosphere contributes.
      if (cover <= 0.0) return planetFinish(vec3(0.0), mix(vec3(1.0, 0.66, 0.82), vPal1, 0.3), 0.45 + 0.25 * vLook.w, p, d, n, cover);
      float kBand = vLook.y, kInk = vLook.z, kDream = vLook.w;
      vec3 q = planetFrame(n, 0.018);
      vec3 sd = vec3(vSeed * 37.0, vSeed * 11.0, vSeed * 23.0);

      // --- marbling: two warp fields push the latitude bands around like paint on water (≤ 3 noise3)
      float ow = min(planetOctaves(1.25), 2.0);
      float wx = pfbm(q * 1.25 + sd, ow) - 0.5;
      float wy = pfbm(q * 1.25 + sd + vec3(5.2, 1.3, 8.4), min(ow, 1.0)) - 0.5;   // one octave is enough for the cross warp
      vec3 qw = q + vec3(wx, wy, -wx) * 1.1;
      float lon = atan(qw.z, qw.x);
      float t = qw.y * (2.0 + kBand * 2.5) + wx * (1.2 + kBand * 1.4) + 0.22 * sin(lon * 2.0 + wy * 6.0) + vSeed * 4.0;
      // Ebru comb: fine teeth drawn through the paint, only where the screen can show them
      float comb = smoothstep(40.0, 120.0, vPx) * (0.3 + 0.7 * kBand);
      t += comb * 0.07 * sin(lon * 22.0 + qw.y * 6.0 + wy * 10.0) * smoothstep(-0.1, 0.25, wy);

      // pastel set, tinted by the bot's main colour (vPal1) and a little by the seed
      vec3 rose = mix(vec3(0.95, 0.60, 0.77), vPal1, 0.45);
      vec3 lav  = mix(vec3(0.68, 0.58, 0.95), vPal1, 0.15);
      vec3 peach= mix(vec3(1.00, 0.70, 0.50), vPal1, 0.15);
      vec3 mint = mix(vec3(0.52, 0.90, 0.78), vPal1, 0.1);
      vec3 band = poesie_pal(t * 0.5, rose, lav, peach, mint);
      vec3 wash = (rose + lav + peach + mint) * 0.25;
      band = mix(wash, band, 0.35 + 0.65 * kBand);
      float lum = dot(band, vec3(0.3, 0.55, 0.15));
      band = clamp(mix(vec3(lum), band, 1.35), 0.0, 1.0) * 0.88;            // keep the pastels clearly coloured
      // watercolour pigment pooling at the edge of each wash, and paper grain from the warp
      float fe = fract(t * 2.0);
      band *= 1.0 - (0.05 + 0.07 * kBand) * smoothstep(0.82, 0.98, fe);
      band *= 0.94 + 0.12 * (wy + 0.5);

      // --- ink seas (≤ 3 noise3), threshold set by the 'tinte' knob
      float inkN = pfbm(q * 1.8 + vec3(wy, wx, wy) * 0.9 + sd.zxy, min(planetOctaves(1.8), 3.0));
      inkN = inkN * 0.75 + 0.25 * (0.5 + 0.5 * cos(t * 3.14159 + 1.0));   // seas follow the currents
      float th = 0.665 - kInk * 0.1;
      float aw = 0.012 + 0.02 * (1.0 - smoothstep(30.0, 200.0, vPx));
      float ink = smoothstep(th - aw, th + aw, inkN);
      float shore = exp(-abs(inkN - th) * 38.0);                     // bright rim like breaking glowing waves
      vec3 inkCol = vPal2 * (0.75 + 0.5 * (inkN - th));

      // --- currents written like handwriting: iso-lines of a stream field (≤ 3 + 2 noise3; total ≤ 15 per pixel)
      float s = pfbm(q * 2.6 + vec3(wx, wy, wx) * 1.6 + sd.yzx, min(planetOctaves(2.6), 2.5));
      float press = 0.5 + 0.5 * sin(lon * 3.0 + s * 18.0 + vSeed * 9.0);          // pen pressure along the stroke
      float script = poesie_lines(s * 16.0, 0.03 + 0.07 * press * press) * smoothstep(0.35, 0.75, press + wx);
      float of = min(planetOctaves(9.0), 2.0);
      float fine = of > 0.0 ? pfbm(q * 9.0 + sd, of) : 0.5;
      float feather = poesie_lines(s * 48.0 + fine * 3.0, 0.04) * smoothstep(0.3, 0.9, press) * smoothstep(0.2, 1.0, of);
      float writing = clamp(script + feather * 0.6, 0.0, 1.0) * (0.35 + 0.65 * kDream);

      // surface albedo: bands, ink seas, ink strokes on the paper / light strokes in the ink
      vec3 alb = mix(band, inkCol, ink);
      vec3 strokeOnPaper = mix(vPal2, band, 0.45);
      vec3 strokeOnInk = mix(inkCol, vec3(0.75, 0.72, 1.0), 0.35);
      alb = mix(alb, mix(strokeOnPaper, strokeOnInk, ink), writing * 0.55);
      alb *= mix(1.0, 0.8 + 0.45 * s, ink);                                       // swirls of thinner ink

      // --- gold leaf: a few flakes, only seen where the sun glints (1 noise3)
      float lit = dot(n, vL);
      float gN = planetOctaves(5.0) > 0.3 && lit > -0.2 ? noise3(q * 5.0 + sd * 1.7 + vec3(wx) * 2.0) : 0.0;
      float gold = smoothstep(0.83 - kDream * 0.05, 0.87 - kDream * 0.05, gN) * (1.0 - ink) * (0.25 + 0.75 * kDream);
      vec3 goldCol = vec3(1.0, 0.80, 0.42);
      gold *= 0.55 + 0.9 * smoothstep(0.35, 0.65, fine);                         // leaf texture: cracked, uneven flakes
      alb = mix(alb, goldCol * 0.72, clamp(gold, 0.0, 1.0) * 0.7);

      // --- clouds: thin veils drifting a little faster than the ground (≤ 3 noise3, skipped deep in the night)
      vec3 qc = planetFrame(n, 0.03);
      float cN = lit < -0.4 ? 0.5 : pfbm(qc * vec3(2.0, 4.5, 2.0) + vec3(wx, 0.0, wy) * 0.6 + sd.zyx, min(planetOctaves(2.2), 2.5));
      float cloud = smoothstep(0.55, 0.82, cN) * (0.25 + 0.45 * kDream);
      alb *= 1.0 - cloud * 0.22;                                       // soft shadow of the veils

      // --- light: sun only, soft dreamy terminator
      float soft = 0.16 + 0.06 * kDream;
      vec3 col = planetShade(alb, n, soft);
      float day = planetDay(n, soft);
      col += vec3(1.0, 0.88, 0.95) * planetSpec(n, 70.0) * ink * 0.35;            // glossy ink
      col += goldCol * planetSpec(n, 24.0) * gold * 0.4;                          // gold glint
      // glitter: tiny static flakes, only from very close (no time term → no flicker)
      float near = smoothstep(260.0, 520.0, vPx);
      if (near > 0.0) {
        vec3 gq = q * 70.0, gi = floor(gq), gf = fract(gq) - 0.5;
        vec3 h = hash33(gi + 7.0);
        float flake = (1.0 - smoothstep(0.0, 0.12, length(gf - (h - 0.5) * 0.6))) * step(0.93 - gold * 0.3, h.x);
        col += goldCol * flake * planetSpec(n, 6.0) * near * (0.4 + 0.6 * kDream) * (0.3 + gold) * (1.0 - ink);
      }
      col = mix(col, planetShade(vec3(1.0, 0.9, 0.95), n, soft), cloud);

      // --- bioluminescent bays: ink glows on the night side, brightest along the shores and the written currents
      vec3 bio = mix(vec3(0.35, 1.0, 0.86), normalize(vPal2 + 0.05) * 1.1, 0.35);
      float night = 1.0 - day;
      float bay = exp(-max(inkN - th, 0.0) * 14.0);                               // shallow bays glow, deep ink stays dark
      float glow = ink * (0.12 + 0.4 * bay + 0.9 * script + 0.5 * feather) + shore * (0.45 + 0.25 * ink);
      col += bio * glow * night * kInk * 0.75 * (1.0 - cloud * 0.6);

      vec3 air = mix(vec3(1.0, 0.66, 0.82), vPal1, 0.3);
      return planetFinish(col, air, 0.45 + 0.25 * kDream, p, d, n, cover);
    }`,
};
