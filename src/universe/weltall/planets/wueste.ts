// Planet type "Wüstenplanet" – a Mars-like desert world (contract: types.ts).
// Layers: large dark albedo regions + bright dust plains (pfbm), fine mottling, a Valles-Marineris-like canyon with
// a parallel chasma, crater fields on five scales (gnomonic cube grid, one crater per cell), dune fields that appear
// only close up, frayed polar caps, a thin butterscotch dust veil and limb. Craters, canyon walls and dunes perturb
// the normal in the body frame, and the sun is turned into the same frame, so sun-facing walls are lit correctly.
import type { PlanetType } from './types.ts';

export const wueste: PlanetType = {
  id: 'wueste', name: 'Wüstenplanet',
  description: 'Rostroter Wüsten-/Marsplanet mit dunklen Ebenen, Kratern, Canyon, Dünen und Polkappen – für Werkstatt, Handwerk, Grundlagenarbeit.',
  nameEn: 'Desert planet',
  descriptionEn: 'Rust-red desert/Mars planet with dark plains, craters, a canyon, dunes and polar caps – for workshop, craft, groundwork.',
  colors: ['#b8613a', '#f2ece4'],
  params: [
    { name: 'krater', hint: 'Kraterdichte, 0 glatt … 1 übersät', default: 0.5 },
    { name: 'polkappen', hint: 'Größe der Polkappen, 0 keine … 1 groß', default: 0.4 },
    { name: 'staub', hint: 'Staubschleier in der Luft, 0 klar … 1 Staubsturm', default: 0.3 },
  ],
  glsl: /* glsl */ `
    const float wueste_SPIN = 0.025;

    // point on the unit sphere for cube face (axis 0/1/2, sign) and face coordinates uv
    vec3 wueste_face(vec2 uv, float axis, float sgn) {
      if (axis < 0.5) return normalize(vec3(sgn, uv.x, uv.y));
      if (axis < 1.5) return normalize(vec3(uv.x, sgn, uv.y));
      return normalize(vec3(uv.x, uv.y, sgn));
    }

    // trough profile: 1 on the floor, 0 outside |s| > w; dg = d g / d s
    float wueste_trough(float s, float w, out float dg) {
      float t = clamp((w - abs(s)) / (0.55 * w), 0.0, 1.0);
      dg = 6.0 * t * (1.0 - t) * (-sign(s)) / (0.55 * w);
      return t * t * (3.0 - 2.0 * t);
    }

    // craters on five scales: adds the height gradient (body frame) and albedo terms (rim brightness, floor)
    void wueste_craters(vec3 q, float dens, inout vec3 grad, inout float rimB, inout float floorD) {
      vec3 a = abs(q);
      float axis, sgn; vec2 uv;
      if (a.x >= a.y && a.x >= a.z) { axis = 0.0; sgn = sign(q.x); uv = q.yz / a.x; }
      else if (a.y >= a.z)          { axis = 1.0; sgn = sign(q.y); uv = q.xz / a.y; }
      else                          { axis = 2.0; sgn = sign(q.z); uv = q.xy / a.z; }
      float F = 3.0;
      for (int i = 0; i < 5; i++) {
        float vis = smoothstep(2.5, 7.0, vPx * 0.2 / F);
        if (vis <= 0.0) break;
        vec2 cell = floor(uv * F);
        vec3 h = hash33(vec3(cell, axis * 7.0 + sgn * 3.0 + float(i) * 31.0) + vSeed * 41.0);
        float live = step(fract(h.x * 13.7 + h.y * 7.3), dens * (0.3 + 0.1 * float(i)));
        vec2 cuv = (cell + 0.25 + 0.5 * h.xy) / F;
        float R = (0.05 + 0.15 * h.z * h.z) / F;
        float m = R * (1.0 + dot(cuv, cuv)) * F * 1.15;           // uv margin so the crater stays in its cell
        vec2 fr = cuv * F - cell;
        live *= step(m, min(min(fr.x, fr.y), min(1.0 - fr.x, 1.0 - fr.y)));
        if (live > 0.0) {
          vec3 c = wueste_face(cuv, axis, sgn);
          vec3 dv = q - c;
          float dist = length(dv), r = dist / R;
          if (r < 1.8) {
            float fade = vis * (1.0 - smoothstep(1.4, 1.8, r));
            float dep = 0.38, rimH = 0.09;
            float x = r - 1.0, ex = exp(-x * x / 0.07);
            float dh = (r < 1.0 ? 2.0 * dep * r : 0.0) + rimH * ex * (-2.0 * x / 0.07);
            grad += dh * dv / max(dist, 1e-6) * fade;
            rimB += ex * fade * (0.6 + 0.4 * h.y);
            floorD += (1.0 - smoothstep(0.35, 0.95, r)) * fade;
          }
        }
        F *= 2.2;
      }
    }

    vec4 planet_wueste(vec2 p, float d, vec3 n, float cover) {
      float kr = vLook.y, pk = vLook.z, st = vLook.w;
      vec3 haze = mix(vec3(0.88, 0.66, 0.47), vPal1, 0.25);           // butterscotch / pink dust
      vec3 col = vec3(0.0);
      if (cover > 0.0) {
        vec3 q = planetFrame(n, wueste_SPIN);
        vec3 Lb = planetFrame(vL, wueste_SPIN);                       // the sun in the body frame
        vec3 s = q + vec3(vSeed * 17.0, vSeed * 5.0, -vSeed * 11.0);

        // albedo: big dark regions, bright dust plains, fine mottling
        float A = pfbm(s * 1.8, min(planetOctaves(1.8), 5.0));
        float D = pfbm(s * 7.0 + A * 1.5, min(planetOctaves(7.0), 8.0));
        float dark = smoothstep(0.52, 0.4, A + (D - 0.5) * 0.45);
        float bright = smoothstep(0.55, 0.64, A - (D - 0.5) * 0.15);
        vec3 dust = mix(vPal1, vec3(0.97, 0.78, 0.58), 0.38) * 1.12;
        vec3 darkC = mix(vPal1 * vec3(0.42, 0.36, 0.33), vec3(0.17, 0.13, 0.11), 0.35);
        vec3 alb = mix(vPal1, dust, bright);
        alb = mix(alb, darkC, dark);
        alb *= 0.84 + 0.32 * D;

        vec3 grad = vec3(0.0);

        // canyon (Valles-Marineris-like) along a band south of the equator, with a parallel chasma
        float lon = atan(q.z, q.x);
        float dl = mod(lon - vSeed * 6.2832 + 3.14159, 6.28318) - 3.14159;
        float along = dl / 0.85;
        float span = 1.0 - smoothstep(0.7, 1.0, abs(along));
        float cw = noise3(s * 4.0);
        float y0 = -0.13 + 0.05 * sin(dl * 2.3 + vSeed * 9.0) + (cw - 0.5) * 0.06;
        float sy = q.y - y0;
        float w = 0.03 * (0.55 + 0.45 * span) * (0.8 + 0.4 * D);
        float dg1, dg2;
        float g1 = wueste_trough(sy, w, dg1);
        float span2 = 1.0 - smoothstep(0.35, 0.65, abs(along + 0.15));
        float g2 = wueste_trough(sy - 0.06, w * 0.6, dg2);
        float gc = (g1 + 0.7 * g2 * span2) * span;
        float cvis = smoothstep(30.0, 110.0, vPx);
        grad += -0.012 * (dg1 + 0.7 * dg2 * span2) * span * cvis * (vec3(0.0, 1.0, 0.0) - q * q.y);
        alb = mix(alb, alb * vec3(0.66, 0.6, 0.58), gc * 0.85);

        // craters
        float rimB = 0.0, floorD = 0.0;
        wueste_craters(q, kr * (1.0 - 0.4 * st), grad, rimB, floorD);
        alb *= 1.0 + 0.09 * clamp(rimB, 0.0, 1.5) - 0.06 * clamp(floorD, 0.0, 1.0);

        // dune fields (only close up), mostly in dark lowlands, crater floors and the canyon
        float dv = smoothstep(380.0, 1100.0, vPx);
        if (dv > 0.0) {
          float dn = noise3(s * 26.0);
          vec3 dir = normalize(vec3(cos(vSeed * 6.3), 0.35, sin(vSeed * 6.3)));
          float ph = dot(q, dir) * 430.0 + dn * 14.0;
          float dm = dv * smoothstep(0.35, 0.65, dn) * clamp(dark + floorD * 0.6 + gc * 0.6, 0.0, 1.0);
          float dh = cos(ph) + 0.6 * cos(2.0 * ph);
          grad += 0.0007 * 430.0 * dh * dm * (dir - q * dot(q, dir));
          alb *= 1.0 - 0.12 * dm * (0.5 + 0.5 * sin(ph));
        }

        // polar caps with frayed edges (south a little smaller)
        float edge = mix(1.06, 0.6, pk) + (q.y < 0.0 ? 0.05 : 0.0);
        float lat = abs(q.y) + (D - 0.5) * 0.18 + (A - 0.5) * 0.12;
        float cap = smoothstep(edge - 0.012, edge + 0.012, lat) * step(0.01, pk);
        float frost = smoothstep(edge - 0.07, edge, lat) * (1.0 - cap) * step(0.01, pk);
        alb = mix(alb, mix(alb, vPal2, 0.35), frost * 0.6);
        alb = mix(alb, vPal2 * (0.92 + 0.12 * D), cap);
        grad *= 1.0 - 0.6 * cap;

        // a little hue variation per bot
        alb *= 1.0 + (hash11(vSeed * 91.7) - 0.5) * vec3(0.08, 0.0, -0.08);

        // lighting with the perturbed normal, thin air → narrow terminator
        vec3 nb = normalize(q - grad);
        float l0 = dot(q, Lb), l = dot(nb, Lb);
        float soft = 0.06 + 0.12 * st;
        float wr = clamp((l + soft) / (1.0 + soft), 0.0, 1.0);
        float lit = wr * wr * (3.0 - 2.0 * wr) * smoothstep(-0.14, 0.0, l0);
        col = alb * (0.03 + lit * 1.05);

        // dust veil: softens contrast, stronger towards the limb
        float wm = clamp((l0 + soft * 2.0) / (1.0 + soft * 2.0), 0.0, 1.0);
        float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.0);
        float veil = st * (0.25 + 0.55 * rim) * 0.6 + 0.08 * rim;
        col = mix(col, haze * (0.03 + wm * wm * (3.0 - 2.0 * wm)), clamp(veil, 0.0, 0.8));
      }
      return planetFinish(col, haze * 1.1, 0.2 + 0.45 * st, p, d, n, cover);
    }`,
};
