// Planet type "Lavaplanet" – black basalt crust broken into plates with glowing cracks (contract: types.ts).
// Layers: meandering domain warp; Voronoi crust plates (F2-F1 cracks, widths varying along the crack, pixel-aware
// so far planets show the averaged glow instead of aliasing); fine secondary cracks only from close up; lava lakes
// with floating, slowly drifting cooled skin and an incandescent shore; Io-like volcanic hotspots (bright vent,
// dark fresh flows, sulphur ring deposits); slow pulsing of the glow (no flicker); dusty, sulphur-tinged day side;
// ash veils on their own frame (faster), shading the crust and lit from below by the glow; dark reddish rim.
import type { PlanetType } from './types.ts';

export const lava: PlanetType = {
  id: 'lava', name: 'Lavaplanet',
  description: 'Schwarze Basaltkruste in Schollen, dazwischen glühende Risse, Lavaseen und Vulkane mit Ringablagerungen unter rauchigen Ascheschleiern – für Live-Betrieb, Hitze, Druck.',
  nameEn: 'Lava planet',
  descriptionEn: 'Black basalt crust in floes, glowing cracks between them, lava lakes and volcanoes with ring deposits under smoky veils of ash – for live operation, heat, pressure.',
  colors: ['#2a201c', '#ff6a1a'],
  params: [
    { name: 'glut', hint: 'Helligkeit und Temperatur der Glut, 0 dunkelrot glimmend … 1 weißglühend', default: 0.6 },
    { name: 'risse', hint: 'Breite und Menge der Lavarisse und -seen, 0 wenige feine … 1 breit und überall', default: 0.5 },
    { name: 'asche', hint: 'Ascheschleier über der Kruste, 0 klar … 1 dicht', default: 0.3 },
  ],
  glsl: /* glsl */ `
    // 3D Voronoi: x = F1, y = F2 - F1 (0 on a plate border), z = random id of the nearest plate
    vec3 lava_vor(vec3 x) {
      vec3 i = floor(x), f = fract(x);
      float f1 = 8.0, f2 = 8.0, id = 0.0;
      for (int a = -1; a <= 1; a++)
      for (int b = -1; b <= 1; b++)
      for (int c = -1; c <= 1; c++) {
        vec3 g = vec3(float(a), float(b), float(c));
        vec3 o = hash33(i + g);
        vec3 r = g + 0.05 + 0.9 * o - f;
        float dd = dot(r, r);
        if (dd < f1) { f2 = f1; f1 = dd; id = o.z; } else if (dd < f2) { f2 = dd; }
      }
      f1 = sqrt(f1); f2 = sqrt(f2);
      return vec3(f1, f2 - f1, id);
    }
    // black-body-like ramp tinted by the accent colour: dark red → accent (orange) → yellow-white
    vec3 lava_glow(float t) {
      vec3 deep = vPal2 * vPal2 * vPal2 * 0.55 + vec3(0.04, 0.0, 0.0);
      vec3 hot = mix(vPal2, vec3(1.0, 0.94, 0.78), 0.8);
      vec3 c = mix(deep, vPal2, smoothstep(0.0, 0.55, t));
      c = mix(c, hot, smoothstep(0.6, 1.0, t));
      return c * (0.2 + 0.8 * smoothstep(0.0, 0.5, t));
    }
    // volcanic hotspots on the unit sphere: x = vent glow, y = ring deposit, z = dark fresh flows around the vent
    vec3 lava_spots(vec3 q) {
      vec3 g = q * 2.3, i = floor(g);
      float core = 0.0, ring = 0.0, halo = 0.0;
      for (int a = -1; a <= 1; a++)
      for (int b = -1; b <= 1; b++)
      for (int c = -1; c <= 1; c++) {
        vec3 cc = i + vec3(float(a), float(b), float(c));
        vec3 h = hash33(cc + 71.3 + vSeed * 13.0);
        if (h.x > 0.16 || abs(length(cc + 0.5) - 2.3) > 0.5) continue;   // few vents, one per surface cell
        vec3 pt = normalize(cc + 0.2 + 0.6 * hash33(cc + 5.1));
        float r = length(q - pt);
        float R = 0.06 + 0.1 * h.y;
        core = max(core, exp(-r * r / (0.00025 + 0.0006 * h.z)));
        halo = max(halo, (1.0 - smoothstep(R * 0.15, R * 0.6, r)) * (0.6 + 0.4 * h.z));
        float rr = (r - R) / (R * (0.22 + 0.6 * h.x));
        ring = max(ring, exp(-rr * rr) * (0.5 + 0.5 * h.y) + (1.0 - smoothstep(0.0, R, r)) * 0.25);
      }
      return vec3(core, ring, halo);
    }
    vec4 planet_lava(vec2 p, float d, vec3 n, float cover) {
      // Outside the anti-aliased surface, only the original atmosphere contributes.
      if (cover <= 0.0) return planetFinish(vec3(0.0), mix(vec3(0.42, 0.13, 0.06), vPal2 * 0.45, 0.35), 0.32, p, d, n, cover);
      float glut = vLook.y, risse = vLook.z, asche = vLook.w;
      vec3 sd = vec3(vSeed * 31.7, vSeed * 17.3, vSeed * 7.9);
      vec3 q = planetFrame(n, 0.018);
      float px = max(vPx, 1.0);

      // large-scale warp: plate borders meander, crack width varies along the crack            (6 noise3)
      float wo = min(planetOctaves(3.0), 2.0);
      vec3 w = vec3(pfbm(q * 3.0 + sd, wo), pfbm(q * 3.0 + sd + 19.1, wo), pfbm(q * 3.0 + sd + 37.7, wo)) - 0.5;

      // crust plates and their glowing borders
      float sc = mix(3.4, 5.2, vSeed);
      vec3 v = lava_vor(q * sc + w * 1.3 + sd);
      float aa = sc / px * 1.6;                                   // one pixel in Voronoi units
      float act = smoothstep(-0.16, 0.16, w.x + (risse - 0.5) * 0.25);   // some borders are dead, cooled shut
      float cw = mix(0.02, 0.11, risse) * act * (0.4 + 1.2 * smoothstep(0.0, 0.3, w.x + w.z * 0.5));
      float ce = max(cw, aa) + 1e-4;
      float crack = (1.0 - smoothstep(0.0, ce, v.y)) * (cw / ce);  // keeps the mean glow when far away
      float tc = clamp(1.0 - v.y / ce, 0.0, 1.0);
      tc = tc * (0.55 + 0.45 * smoothstep(0.05, 0.14, cw));          // only wide cracks get a white-hot middle
      float warm = (1.0 - smoothstep(0.0, ce * 2.5 + 0.04, v.y)) * (1.0 - crack) * act;   // heat bleeding into the crust

      // crust texture (also the skin pattern on the lakes)                                       (≤ 6 noise3)
      float ct = pfbm(q * sc * 3.0 + w * 2.0 + sd, min(planetOctaves(sc * 3.0), 6.0));

      // lava lakes                                                                                 (3 + 1 noise3)
      float L = pfbm(q * 1.7 + sd * 0.7 + w * 0.7, min(planetOctaves(1.7), 3.0));
      float lt = 0.645 - risse * 0.07;
      float lake = smoothstep(lt - 0.012, lt + 0.012, L);
      float drift = noise3(q * sc * 2.0 + sd + vec3(uTime * 0.012, 0.0, uTime * 0.008));
      float molten = 1.0 - smoothstep(0.38, 0.55, ct + (drift - 0.5) * 0.35);
      float shore = smoothstep(lt - 0.03, lt, L) * (1.0 - smoothstep(lt + 0.005, lt + 0.035, L));

      // fine secondary cracks, only from close up (pure hashes, no noise3)
      float fine = 0.0;
      float kf = smoothstep(110.0, 380.0, px);
      if (kf > 0.0) {
        float s2 = sc * 4.0;
        vec3 v2 = lava_vor(q * s2 + w * 3.0 + sd * 1.7 + (ct - 0.5) * 0.6);
        float a2 = s2 / px * 1.6, c2 = mix(0.03, 0.08, risse), e2 = max(c2, a2);
        fine = (1.0 - smoothstep(0.0, e2, v2.y)) * (c2 / e2) * kf * smoothstep(0.42, 0.6, ct + w.z);
      }

      // volcanoes
      vec3 sp = lava_spots(q);

      // slow breathing of the glow (no flicker)                                                     (1 noise3)
      float pul = 0.86 + 0.14 * sin(uTime * 0.3 + noise3(q * 2.2 + sd) * 6.2832);

      // ---- day side: dry, dusty basalt with a sulphur tinge
      float plateK = 0.82 + 0.36 * fract(v.z * 13.7);
      vec3 alb = vPal1 * (0.5 + 0.65 * ct) * plateK;
      float dust = smoothstep(0.45, 0.75, ct + w.y * 0.8) * 0.5;
      vec3 sulphur = mix(vPal1 * 1.6, vec3(0.46, 0.41, 0.24), 0.6);
      alb = mix(alb, sulphur, dust);
      alb *= 0.55 + 0.45 * smoothstep(0.0, 0.25, v.y);              // fresh, dark crust next to the cracks
      alb = mix(alb, vPal1 * 0.45, lake);                             // cooled lake skin is very dark
      alb *= 1.0 - sp.z * 0.6;                                        // dark fresh flows around vents
      alb = mix(alb, mix(vec3(0.62, 0.30, 0.12), vec3(0.80, 0.72, 0.42), fract(v.z * 5.1)), sp.y * 0.4);
      vec3 col = planetShade(alb, n, 0.06);

      // ---- own glow, the same on the day and night side
      float tg = (glut - 0.5) * 0.35;
      vec3 em = lava_glow(clamp(0.3 + 0.7 * tc + tg, 0.0, 1.0)) * crack;
      em += lava_glow(clamp(0.12 + tg, 0.0, 1.0)) * warm * 0.2;
      em += lava_glow(clamp(0.25 + tg, 0.0, 1.0)) * fine * 0.8 * (1.0 - lake);
      vec3 lk = lava_glow(clamp(0.45 + 0.45 * molten + tg, 0.0, 1.0)) * (0.25 + 0.75 * molten);
      em = mix(em, lk, lake) + lava_glow(clamp(0.7 + tg, 0.0, 1.0)) * shore * 0.8;
      em += lava_glow(clamp(0.55 + 0.45 * sp.x + tg, 0.0, 1.0)) * sp.x * 1.2;
      em *= pul * (0.45 + 1.1 * glut);

      // ---- ash veils on their own, slightly faster frame                                          (≤ 5 noise3)
      if (asche > 0.001) {
        vec3 qa = planetFrame(n, 0.03);
        float af = pfbm(qa * 4.0 + sd + 3.3 + w * 0.6, min(planetOctaves(4.0), 5.0));
        float ash = smoothstep(0.44, 0.74, af + (asche - 0.5) * 0.4 + sp.z * 0.15) * smoothstep(0.0, 0.2, asche) * (0.35 + 0.6 * asche);
        vec3 ashLit = planetShade(mix(vec3(0.27, 0.25, 0.23), vPal1 * 1.5, 0.3), n, 0.15);
        vec3 under = em * 0.18 + lava_glow(clamp(0.3 + tg, 0.0, 1.0)) * (lake * 0.22 + 0.05) * (0.45 + 1.1 * glut);
        col = mix(col, ashLit, ash * 0.75);
        em = em * (1.0 - ash * 0.75) + under * ash * 0.8;            // glow seen through and lighting the smoke
      }
      col += em;

      // faint red glow at the night limb, from the light of the lava in the air
      float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0);
      col += lava_glow(0.3) * rim * (1.0 - planetDay(n, 0.3)) * 0.12 * (0.45 + 1.1 * glut);
      vec3 air = mix(vec3(0.42, 0.13, 0.06), vPal2 * 0.45, 0.35);
      return planetFinish(col, air, 0.32, p, d, n, cover);
    }`,
};
