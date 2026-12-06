// Planet type "Eisplanet" – Europa/Enceladus-like ice moon (contract: types.ts).
// Layers: cream/bluish ice crust (pfbm) with brownish regions · great-circle lineae and cycloid chains (no noise)
// · four to five stretched noise-contour crack layers that fade in with vPx · chaos terrain (voronoi plates that
// shift the lines inside) · finest voronoi cracks only up close · double-ridge profile (brown margins, pale core)
// · sharp terminator, Fresnel sheen and sun glint on smooth ice, very thin cold haze.
import type { PlanetType } from './types.ts';

export const eis: PlanetType = {
  id: 'eis', name: 'Eisplanet',
  description: 'Glatte Eiswelt mit rotbraunen Rissen, Chaos-Schollen und Sonnenglanz – für Ordnung, Archiv, kühle Prüfung.',
  nameEn: 'Ice planet',
  descriptionEn: 'Smooth ice world with red-brown cracks, chaos floes and sun glint – for order, archives, cool review.',
  colors: ['#ebe6d9', '#7fb0d8'],
  params: [
    { name: 'risse', hint: 'Netz der Risse und Chaos-Schollen, 0 fast glatt … 1 dicht zerfurcht', default: 0.6 },
    { name: 'glanz', hint: 'Glanz des Eises, 0 matt … 1 spiegelnd (Sonnenreflex, Randschimmer)', default: 0.5 },
    { name: 'dunst', hint: 'kalter Dunst am Rand, 0 klar … 1 dünner Schleier', default: 0.25 },
  ],
  glsl: /* glsl */ `
    // antialiased band |x| < w, aa = size of one pixel in x units; thin lines fade instead of flickering
    float eis_band(float x, float w, float aa) {
      return clamp((w - abs(x)) / aa + 0.5, 0.0, 1.0) * min(1.0, w * 2.0 / aa);
    }
    // double ridge: diffuse brown margins, dark band, pale central ridge
    vec3 eis_ridge(vec3 col, float x, float w, float aa, vec3 lc, float amt, inout float rough) {
      float halo = eis_band(x, w * 2.8, aa), dark = eis_band(x, w, aa), core = eis_band(x, w * 0.28, aa);
      col = mix(col, col * mix(vec3(1.0), lc * 1.6, 0.5), halo * 0.45 * amt);
      col = mix(col, lc, dark * 0.82 * amt);
      col = mix(col, mix(col, vec3(0.9, 0.88, 0.84), 0.55), core * amt * 0.75);
      rough = max(rough, dark * amt);
      return col;
    }
    // 3D voronoi: (F1, F2) and the id of the nearest cell
    vec2 eis_vor(vec3 x, out vec3 cid) {
      vec3 i = floor(x), f = fract(x);
      float f1 = 8.0, f2 = 8.0; cid = i;
      for (int k = 0; k < 27; k++) {
        vec3 o = vec3(float(k % 3), float((k / 3) % 3), float(k / 9)) - 1.0;
        vec3 r = o + hash33(i + o) * 0.8 + 0.1 - f;
        float dd = dot(r, r);
        if (dd < f1) { f2 = f1; f1 = dd; cid = i + o; } else if (dd < f2) { f2 = dd; }
      }
      return sqrt(vec2(f1, f2));
    }

    vec4 planet_eis(vec2 p, float d, vec3 n, float cover) {
      // Outside the anti-aliased surface, only the original atmosphere contributes.
      if (cover <= 0.0) return planetFinish(vec3(0.0), vec3(0.62, 0.78, 1.0), vLook.w * 0.22, p, d, n, cover);
      float rs = vLook.y, gl = vLook.z, du = vLook.w;
      vec3 q = planetFrame(n, 0.02);
      vec3 sd = vec3(vSeed * 17.0, vSeed * 31.0 + 3.0, vSeed * 7.0 + 11.0);
      float px = 1.0 / (max(vPx, 1.0) * max(n.z, 0.2));          // one pixel in planet radii (foreshortened)

      // ice crust: mottled albedo, brownish regions (like Europa's trailing side), bluish patches
      float base = pfbm(q * 2.2 + sd, min(planetOctaves(2.2), 5.0));                  // ≤ 5 noise
      float reg = noise3(q * 1.1 + sd * 0.7);                                          // 1
      vec3 ice = mix(vPal1, vPal1 * vec3(0.9, 0.8, 0.68), smoothstep(0.4, 0.75, reg) * 0.85);
      ice *= 0.86 + 0.28 * base;
      ice = mix(ice, mix(vPal1, vPal2, 0.45), smoothstep(0.52, 0.75, base) * 0.3);
      vec3 brown = vec3(0.5, 0.29, 0.16) * (0.85 + 0.3 * vSeed);
      vec3 fresh = mix(brown, vPal2 * 0.55, 0.75);
      vec3 col = ice;
      float rough = 0.0;

      // gentle warp so no line is perfectly regular
      vec3 wv = vec3(noise3(q * 2.7 + sd.yzx), noise3(q * 2.7 + sd.zxy + 4.1), noise3(q * 2.7 + sd + 8.3)) - 0.5; // 3
      vec3 qw = normalize(q + wv * 0.1);

      // chaos terrain: voronoi plates, shifted against each other, in a lumpy brown matrix
      float cn = noise3(q * 2.3 + sd * 1.3 + 21.0) * 0.75 + base * 0.5;               // 1
      float thr = 0.81 - 0.08 * rs;
      float cm = smoothstep(thr, thr + 0.06, cn) * step(0.02, rs);
      vec3 qL = qw;
      if (cm > 0.001) {
        vec3 cid; vec2 f = eis_vor(qw * 13.0 + sd, cid);
        vec3 h = hash33(cid);
        float e = f.y - f.x, vis = smoothstep(25.0, 80.0, vPx);
        float lump = (noise3(qw * 40.0 + sd.yxz) - 0.5) * smoothstep(120.0, 300.0, vPx);                                    // 1: ragged plate edges
        float plate = smoothstep(0.0, px * 13.0 * 2.5 + 0.03, e - 0.3 * cm + lump * 0.14) * step(0.35, h.y);
        qL += (h - 0.5) * 0.05 * cm * vis;                                              // shifted plates
        vec3 matrixC = mix(brown, ice, 0.3 + 0.3 * lump) * (0.8 + 0.35 * base);
        vec3 plateC = mix(ice, ice * vec3(0.93, 0.85, 0.76), 0.5 * h.z) * (0.88 + 0.22 * h.x);
        vec3 chaosC = mix(matrixC, plateC, mix(0.55, plate, vis));
        col = mix(col, chaosC, cm);
        rough = max(rough, cm * mix(0.6, 1.0 - plate * 0.6, vis));
      }

      // great-circle lineae (the big arcs across the whole planet) and cycloid chains
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        vec3 ax = normalize(hash33(vec3(fi * 7.1, vSeed * 97.0, 3.1)) - 0.5);
        vec3 bx = normalize(cross(ax, normalize(hash33(vec3(fi, 5.0, vSeed * 13.0)) - 0.5)));
        float seg = smoothstep(-0.35, 0.25, dot(qL, bx));                                // arcs, not full circles
        float w = 0.0065 * (0.7 + 0.6 * hash11(fi + vSeed * 9.0));
        float amt = seg * smoothstep(0.1, 0.4, rs + 0.15 * fi / 5.0) * (1.0 - cm * 0.6);
        col = eis_ridge(col, dot(qL, ax), w, px, i == 3 ? fresh : brown, amt, rough);
      }
      for (int i = 0; i < 2; i++) {
        float fi = float(i) + 10.0;
        vec3 ax = normalize(hash33(vec3(fi * 3.3, vSeed * 51.0, 8.7)) - 0.5);
        vec3 t1 = normalize(cross(ax, vec3(0.31, 0.83, 0.46))), t2 = cross(ax, t1);
        float phi = atan(dot(qL, t2), dot(qL, t1));
        float c0 = 0.25 + 0.5 * hash11(fi + vSeed), k = 9.0 + floor(hash11(fi * 2.0 + vSeed) * 6.0);
        float x = dot(qL, ax) - c0 - 0.035 * (1.0 - abs(sin(phi * k * 0.5)));         // chain of cusped arcs
        float seg = smoothstep(0.2, 0.6, sin(phi + hash11(fi) * 6.28) * 0.5 + 0.5);
        col = eis_ridge(col, x, 0.0035, px, brown, seg * smoothstep(0.25, 0.55, rs), rough);
      }

      // crack network on several scales: stretched noise contours, finer ones fade in as the camera nears
      vec3 r = qL;
      for (int j = 0; j < 5; j++) {
        float fj = float(j), s = 4.0 * pow(2.55, fj);
        r = ROT3 * r;
        float vis = smoothstep(5.0, 14.0, vPx / s) * smoothstep(0.05 * fj, 0.2 + 0.15 * fj, rs);
        if (vis > 0.0) {
          float v = noise3(r * vec3(s * 0.08, s * 0.35, s) + sd + fj * 7.3);            // ≤ 5
          float seg = smoothstep(0.38, 0.58, noise3(r * s * 0.35 + sd.zxy + fj * 3.1)); // ≤ 5: lines end somewhere
          bool young = hash11(fj * 3.7 + vSeed * 5.0) > 0.55 || j >= 3;
          col = eis_ridge(col, v - 0.5, 0.016, px * s * 0.6, young ? fresh : brown, vis * seg * (0.9 - 0.08 * fj), rough);
        }
      }
      // finest cracks (voronoi edges, slightly warped by the base noise), only up close
      float fv = smoothstep(4.0, 10.0, vPx / 90.0) * rs;
      if (fv > 0.0) {
        vec3 cid; vec2 f = eis_vor(qL * 90.0 + base * 1.5 + sd, cid);
        float c = eis_band(f.y - f.x, 0.06, px * 90.0 * 1.5) * fv * (0.4 + 0.6 * hash11(cid.x + cid.y * 7.0 + cid.z * 13.0));
        col = mix(col, fresh * 0.9, c * 0.7);
        rough = max(rough, c);
      }

      // light: almost no atmosphere → sharp terminator; glint and Fresnel sheen on the smooth ice
      vec3 lit = planetShade(col, n, 0.03);
      float smooth1 = 1.0 - clamp(rough, 0.0, 1.0);
      float glint = planetSpec(n, mix(60.0, 700.0, gl)) * gl * (0.2 + 0.8 * smooth1) * smoothstep(0.3, 0.75, base + 0.15 * gl);
      float fres = pow(1.0 - clamp(n.z, 0.0, 1.0), 4.0) * gl * 0.3 * planetDay(n, 0.05) * smooth1;
      lit += vec3(1.0, 0.97, 0.92) * glint * 1.2 + mix(vPal2, vec3(1.0), 0.55) * fres;
      return planetFinish(lit, vec3(0.62, 0.78, 1.0), du * 0.22, p, d, n, cover);
    }`,
};
