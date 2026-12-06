// Planet type "Dschungelplanet" – an Earth-like living world (contract: types.ts).
// Layers: continents (warped fbm) → climate belts by latitude + moisture → jungle / savanna / desert / mountains with
// snow → rivers (only from close up) → oceans with shelf and sun glint → polar ice → cloud layer (own speed, climate
// belts, two cyclones, thunderstorm towers over the jungle) with cloud shadows → sparse warm city lights on coasts and
// rivers at night → warm dusk at the terminator → blue atmosphere (planetFinish).
import type { PlanetType } from './types.ts';

export const dschungel: PlanetType = {
  id: 'dschungel', name: 'Dschungelplanet',
  description: 'Erdähnlich: Kontinente mit dichtem Regenwald, Savannen, Gebirgen und Flüssen, blaue Meere, Wolken mit Gewittertürmen und Zyklonen, spärliche Lichter an Küsten bei Nacht – für Leben, lokale Geschäfte, Menschen.',
  nameEn: 'Jungle planet',
  descriptionEn: 'Earth-like: continents with dense rainforest, savannas, mountains and rivers, blue seas, clouds with thunderheads and cyclones, sparse lights along the coasts at night – for life, local businesses, people.',
  colors: ['#2a6e30', '#1d4f8f'],
  params: [
    { name: 'wald', hint: 'Anteil Wald gegenüber Savanne/Wüste, 0 karg … 1 üppiger Regenwald', default: 0.65 },
    { name: 'wasser', hint: 'Anteil Meer, 0 viel Land … 1 fast nur Inseln', default: 0.55 },
    { name: 'wolken', hint: 'Wolkenbedeckung, 0 klar … 1 dicht', default: 0.5 },
  ],
  glsl: /* glsl */ `
    // ridged fbm (mountain chains), fractional octaves like pfbm, at most 3 noise3
    float dschungel_ridge(vec3 q, float oct) {
      float a = 0.5, s = 0.0;
      for (int i = 0; i < 3; i++) {
        float w = clamp(oct - float(i), 0.0, 1.0);
        if (w <= 0.0) { s += a * 0.66; break; }
        float r = 1.0 - abs(2.0 * noise3(q) - 1.0);
        s += a * mix(0.33, r * r, w);
        q = ROT3 * q * 2.07 + vec3(5.3, 1.7, 9.1); a *= 0.5;
      }
      return s;
    }
    // rotate c around the axis ax, strongly near the axis (spiral of a cyclone)
    vec3 dschungel_swirl(vec3 c, vec3 ax, float amt, float sharp) {
      float k = dot(c, ax), t = amt * exp(-(1.0 - k) * sharp), ct = cos(t), st = sin(t);
      return c * ct + cross(ax, c) * st + ax * k * (1.0 - ct);
    }
    vec3 dschungel_cyc(float i) {
      float a = vSeed * 37.0 + i * 2.7;
      float y = (i < 0.5 ? 1.0 : -1.0) * (0.24 + 0.14 * hash11(vSeed * 91.0 + i * 7.0));
      return normalize(vec3(cos(a), y, sin(a)));
    }
    // spiral rain bands and the clear eye of a cyclone around the axis ax (dir = turning sense), extra cover
    float dschungel_spiral(vec3 c, vec3 ax, float dir) {
      vec3 t1 = normalize(cross(ax, vec3(0.0, 1.0, 0.0))), t2 = cross(ax, t1);
      vec2 l = vec2(dot(c, t1), dot(c, t2));
      float r = length(l) + 1e-4;
      float arms = 0.5 + 0.5 * sin(2.0 * atan(l.y, l.x) + dir * log(r) * 6.0);
      float env = exp(-r / 0.11) * smoothstep(0.004, 0.03, r) * step(0.0, dot(c, ax));
      float wall = smoothstep(0.008, 0.02, r) * exp(-r / 0.03);
      return (arms * arms * 1.1 - 0.25) * env * 0.5 + wall * 0.25;
    }
    // cloud cover 0..1 at the point c of the cloud frame
    float dschungel_cloud(vec3 c, float oct, float thr) {
      float on2 = step(0.45, hash11(vSeed * 53.0));          // second cyclone only on some planets
      vec3 a1 = dschungel_cyc(0.0), a2 = dschungel_cyc(1.0);
      float k1 = 1.0 - dot(c, a1), k2 = 1.0 - dot(c, a2);
      float cy = dschungel_spiral(c, a1, 1.0) + dschungel_spiral(c, a2, -1.0) * on2;
      c = dschungel_swirl(c, a1, 2.4, 110.0);                 // north: counter-clockwise
      c = dschungel_swirl(c, a2, -2.4 * on2, 110.0);          // south: clockwise
      float lat = abs(c.y);
      vec3 cw = c * vec3(2.4, 3.8, 2.4) + vSeed * 23.0;       // stretched east-west
      cw += (noise3(c * 1.7 + 4.0) - 0.5) * vec3(0.9, 0.3, 0.9);
      float f = pfbm(cw, oct);
      // wet equator, dry subtropics, stormy mid latitudes
      float belt = 0.07 * (1.0 - smoothstep(0.04, 0.2, lat))
                 - 0.07 * smoothstep(0.24, 0.36, lat) * (1.0 - smoothstep(0.46, 0.58, lat))
                 + 0.05 * smoothstep(0.55, 0.75, lat);
      float eye = (1.0 - exp(-k1 * 12000.0)) * (1.0 - exp(-k2 * 12000.0 * on2));
      float v = smoothstep(thr, thr + 0.26, f + belt + cy);
      return v * v * (3.0 - 2.0 * v) * eye;
    }
    vec4 planet_dschungel(vec2 p, float d, vec3 n, float cover) {
      // Outside the anti-aliased surface, only the original atmosphere contributes.
      if (cover <= 0.0) return planetFinish(vec3(0.0), vec3(0.30, 0.55, 1.0), 0.6, p, d, n, cover);
      float wald = vLook.y, wasser = vLook.z, wolken = vLook.w;
      vec3 sd = vec3(17.0, 29.0, 11.0) * vSeed;
      vec3 tint = vec3(1.0 + (vSeed - 0.5) * 0.16, 1.0, 1.0 - (vSeed - 0.5) * 0.16);   // a little hue per bot
      float l = dot(n, vL);

      // ---- continents ----
      vec3 q = planetFrame(n, 0.02);
      float lat = abs(q.y);
      vec3 qw = q + (noise3(q * 1.1 + sd + 3.0) - 0.5) * vec3(0.55, -0.4, 0.45);
      float h = pfbm(qw * 1.4 + sd, min(planetOctaves(1.4), 6.0));
      float sea = mix(0.38, 0.56, wasser);
      float coast = h - sea;                                    // > 0 land
      float aa = max(0.003, 0.6 / max(vPx, 1.0));
      float land = smoothstep(-aa, aa, coast);

      // ---- ocean ----
      float depth = -coast;
      vec3 deep = vPal2 * 0.26, mid = vPal2 * 0.62;
      vec3 shelf = mix(vPal2, vec3(0.12, 0.66, 0.66), 0.62) * 0.95;
      vec3 water = mix(mid, deep, smoothstep(0.0, 0.11, depth));
      water = mix(water, shelf, 1.0 - smoothstep(0.0, 0.03, depth));

      // ---- land ----
      vec3 ground = vec3(0.0);
      float forest = 0.0, mtn = 0.0, tropic = 1.0 - smoothstep(0.16, 0.42, lat), river = 0.0, rNear = 0.0;
      if (coast > -aa) {
        float m = pfbm(qw * 2.6 + sd * 1.3 + 5.0, min(planetOctaves(2.6), 3.0));
        float rg = dschungel_ridge(qw * 3.6 + sd + 9.0, min(planetOctaves(3.6), 3.0));
        mtn = smoothstep(0.36, 0.56, rg + (m - 0.5) * 0.15) * smoothstep(0.02, 0.12, coast);
        float dry = smoothstep(0.28, 0.40, lat) * (1.0 - smoothstep(0.5, 0.64, lat));
        float wet = m + tropic * 0.16 - dry * 0.18 + (wald - 0.5) * 0.45 - mtn * 0.15 + (1.0 - smoothstep(0.0, 0.06, coast)) * 0.05;
        forest = smoothstep(0.47, 0.57, wet);
        float sav = smoothstep(0.30, 0.44, wet);
        vec3 jungle = vPal1 * tint * mix(0.42, 0.68, m);
        vec3 temperate = mix(vPal1 * tint, vec3(0.30, 0.36, 0.20), 0.45) * 0.78;
        vec3 grass = vec3(0.50, 0.46, 0.25), desert = vec3(0.76, 0.63, 0.44), rock = vec3(0.38, 0.30, 0.23);
        ground = mix(desert, grass, sav);
        ground = mix(ground, mix(temperate, jungle, tropic), forest);
        ground = mix(ground, rock * (0.75 + 0.5 * rg), mtn);
        float snow = smoothstep(0.66, 0.74, rg + lat * 0.35) * smoothstep(0.3, 0.7, mtn);
        ground = mix(ground, vec3(0.92, 0.93, 0.95), snow);
        // rivers: contour lines of a two-octave noise, wider towards the coast, only from close up and where wet
        float rk = smoothstep(110.0, 380.0, vPx) * smoothstep(0.36, 0.5, wet) * (1.0 - mtn) * smoothstep(0.004, 0.02, coast);
        if (rk > 0.0) {
          float rv = noise3(qw * 7.0 + sd * 2.0) * 0.7 + noise3(qw * 17.0 + sd + 1.7) * 0.3;
          float rw = mix(0.006, 0.015, 1.0 - smoothstep(0.0, 0.12, coast));
          float dv = abs(rv - 0.5);
          river = (1.0 - smoothstep(rw * 0.45, rw, dv)) * rk;
          rNear = (1.0 - smoothstep(rw, rw * 5.0, dv)) * rk;
          ground = mix(ground, jungle * 0.85, rNear * 0.45);   // dark gallery forest along the banks
          ground = mix(ground, mid * 1.1, river);
        }
      }
      float polar = smoothstep(0.84, 0.9, lat + (h - 0.5) * 0.25);
      vec3 alb = mix(water, ground, land);
      alb = mix(alb, mix(vec3(0.80, 0.85, 0.90), vec3(0.95), land), polar);
      float wm = ((1.0 - land) + river * land * 0.7) * (1.0 - polar);

      // ---- clouds (own, slightly faster frame), thunderstorm towers over the jungle, shadows ----
      float thr = mix(0.60, 0.36, wolken);
      float oC = min(planetOctaves(2.6), 5.0);
      float cl = dschungel_cloud(planetFrame(n, 0.028), oC, thr);
      float tw = 0.0;
      float twK = land * tropic * forest * smoothstep(0.0, 0.5, wolken + 0.15);
      if (twK > 0.02) tw = smoothstep(0.74, 0.88, noise3(q * 11.0 + sd * 3.0)) * twK;
      cl = max(cl, tw);
      float sh = 0.0;                                          // cloud shadows, only where the sun shines
      if (l > -0.12) sh = dschungel_cloud(planetFrame(normalize(n + vL * 0.022), 0.028), min(oC, 2.0), thr);

      // ---- light ----
      vec3 gcol = planetShade(alb, n, 0.1) * (1.0 - sh * 0.5 * (1.0 - cl));
      gcol += vec3(1.0, 0.95, 0.85) * (planetSpec(n, 140.0) * 0.45 + planetSpec(n, 14.0) * 0.035) * wm * (1.0 - cl);
      gcol += vec3(0.10, 0.17, 0.32) * 0.18 * smoothstep(-0.1, 0.4, l);            // blue haze of the air
      vec3 ccol = planetShade(vec3(0.93, 0.95, 0.98) * (0.86 + 0.14 * cl) + tw * 0.1, n, 0.16);
      vec3 col = mix(gcol, ccol, cl);
      float dusk = exp(-pow((l - 0.03) / 0.1, 2.0));
      col *= mix(vec3(1.0), vec3(1.3, 0.82, 0.55), dusk * 0.6);
      col += vec3(1.0, 0.45, 0.18) * dusk * 0.035 * (0.5 + cl);

      // ---- sparse warm city lights on the night side, only on coasts and along rivers ----
      float night = smoothstep(0.04, -0.14, l);
      if (night > 0.01 && land > 0.0 && vPx > 20.0) {
        float near = max(1.0 - smoothstep(0.0, 0.03, coast), rNear);
        float sites = smoothstep(0.5, 0.78, noise3(q * 9.0 + sd * 4.0));
        float spark = smoothstep(0.6, 0.9, noise3(q * 46.0 + sd + 8.0));
        float lt = sites * mix(0.25, spark * 1.3 + 0.08, smoothstep(80.0, 260.0, vPx)) * near * land * (1.0 - mtn) * (1.0 - polar);
        col += vec3(1.0, 0.68, 0.32) * lt * night * (1.0 - cl * 0.85) * smoothstep(20.0, 70.0, vPx) * 1.3;
      }
      return planetFinish(col, vec3(0.30, 0.55, 1.0), 0.6, p, d, n, cover);
    }`,
};
