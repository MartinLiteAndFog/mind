// Planet type "Saturn" – the real planet as closely as a shader on a billboard allows (contract: types.ts).
// Measured values: oblate body (polar / equatorial radius 0.902), axis tilt 26.7°, always leaning towards the sun (as at
// Saturn's northern solstice), so from the usual view from above the lit north and the lit face of the rings show), ring radii in equatorial radii (D 1.11–1.236, C 1.239–1.527,
// B 1.527–1.951, Cassini Division 1.951–2.025, A 2.025–2.270 with the Encke Gap at 2.214, F ring at 2.326).
// Layers: zonal bands by latitude (broad belts after the Cassini/Voyager profiles, finer bands appearing as you come
// close), slight turbulence at the band edges, zonal streaks, the hexagon around the north pole with its polar vortex,
// a quieter, hazier south, limb darkening and haze. Rings: optical depth per radius with ringlets that are filtered
// by the pixel footprint, brightness from single scattering in a slab (lit face reflects, unlit face lets light
// through – there the B ring goes dark and the C ring and Cassini Division glow), the planet's shadow on the rings and
// the rings' shadow on the clouds, and the planet hiding the far side of the rings.
import type { PlanetType } from './types.ts';

export const saturn: PlanetType = {
  id: 'saturn', name: 'Saturn',
  description: 'Saturn nach Messwerten: abgeplatteter, blassgoldener Gasriese mit feinen Bändern, Sechseck am Nordpol und dem Ringsystem mit Cassini-Teilung, Schatten in beide Richtungen.',
  nameEn: 'Saturn',
  descriptionEn: 'Saturn by the measurements: a flattened, pale golden gas giant with fine bands, a hexagon at the north pole and the ring system with the Cassini Division, shadows in both directions.',
  colors: ['#e7d3a8', '#a9875c'],
  params: [
    { name: 'baender', hint: 'Kontrast der Wolkenbänder, 0 fast glatt … 1 kräftig (0.5 wie in echt)', default: 0.5 },
    { name: 'ringe', hint: 'Dichte der Ringe, 0 keine … 0.6 wie in echt … 1 dichter', default: 0.6 },
    { name: 'sturm', hint: 'weiße Sturmflecken in der Sturmallee, 0 ruhig … 1 viele', default: 0.25 },
  ],
  glsl: /* glsl */ `
    const float saturn_F = 0.902;                                   // polar / equatorial radius
    float saturn_g(float x, float c, float w) { float t = (x - c) / w; return exp(-t * t); }
    float saturn_n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash11(i), hash11(i + 1.0), f); }
    float saturn_band(float a, float b, float x, float e) { return smoothstep(a - e, a + e, x) - smoothstep(b - e, b + e, x); }
    // a narrow gap or ringlet of width w at c: when it is thinner than a pixel it fades to its mean instead of shimmering
    float saturn_gap(float c, float w, float x, float e) { return saturn_band(c - w * 0.5, c + w * 0.5, x, e) * min(1.0, w / max(2.0 * e, w)); }

    // optical depth of the rings at radius r (equatorial radii); fw = pixel footprint in r; col = particle colour
    float saturn_tau(float r, float fw, out vec3 col) {
      float e = max(fw * 0.7, 0.0015);
      float D = saturn_band(1.11, 1.236, r, e) * 0.012;
      // C ring: faint, with the bright plateaus of its outer half, the Colombo and Maxwell gaps and their ringlets
      float plat = saturn_gap(1.352, 0.008, r, e) + saturn_gap(1.387, 0.010, r, e) + saturn_gap(1.411, 0.006, r, e)
                 + saturn_gap(1.473, 0.012, r, e) + saturn_gap(1.491, 0.009, r, e) + saturn_gap(1.508, 0.008, r, e);
      float C = saturn_band(1.239, 1.527, r, e) * (0.07 + 0.09 * smoothstep(1.43, 1.5, r) + 0.3 * plat)
              * (1.0 - saturn_gap(1.2915, 0.0025, r, e) - saturn_gap(1.4505, 0.0045, r, e))
              + saturn_gap(1.2903, 0.0006, r, e) * 2.0 + saturn_gap(1.4507, 0.0010, r, e) * 1.5;
      float B = saturn_band(1.527, 1.951, r, e) * mix(1.1, 2.8, smoothstep(1.53, 1.74, r)) * (1.0 - 0.25 * smoothstep(1.85, 1.95, r));
      // B ring: the opaque core B2/B3 and the irregular density bands of the whole ring
      B *= 1.0 + 0.7 * saturn_band(1.65, 1.76, r, e) + 0.25 * sin(r * 310.0) * (1.0 - smoothstep(0.15, 0.45, fw * 50.0));
      // Cassini Division: Huygens gap with its ringlet at the inner edge, a few faint ringlets and plateaus
      float CD = saturn_band(1.951, 2.025, r, e) * (0.09 + 0.06 * saturn_g(r, 1.99, 0.008) + 0.12 * (saturn_gap(1.999, 0.006, r, e) + saturn_gap(2.012, 0.005, r, e)))
               * (1.0 - saturn_gap(1.9555, 0.0050, r, e)) + saturn_gap(1.9540, 0.0010, r, e) * 1.2;
      float A = saturn_band(2.025, 2.270, r, e) * mix(0.62, 0.45, smoothstep(2.05, 2.25, r));
      // density waves of moon resonances in the outer A ring: trains of fine ripples, only drawn while a pixel resolves them
      float wv = 0.0;
      for (int i = 0; i < 4; i++) {
        float c0 = 2.105 + 0.042 * float(i) + 0.006 * hash11(float(i) + 3.0), x = r - c0;
        wv += step(0.0, x) * exp(-x * 90.0) * sin(x * x * 2.6e5 + x * 900.0) * (1.0 - smoothstep(0.1, 0.4, fw * (900.0 + x * 5.2e5) / 6.2832));
      }
      A *= max(0.3, 1.0 + 0.35 * wv);
      float gaps = 1.0 - saturn_band(2.2115, 2.2165, r, e) * min(1.0, 0.005 / max(2.0 * e, 0.005))
                       - saturn_band(2.2640, 2.2650, r, e) * min(1.0, 0.001 / max(2.0 * e, 0.001));
      float Fr = saturn_g(r, 2.326, max(0.0025, e)) * 0.35 * 0.0025 / max(0.0025, e);
      // ringlets: three scales, each faded out before it is finer than a pixel (no shimmer)
      float rl = 0.0;
      rl += (saturn_n1(r * 70.0 + 3.7) - 0.5) * (1.0 - smoothstep(0.15, 0.45, fw * 70.0));
      rl += (saturn_n1(r * 260.0 + 11.0) - 0.5) * 0.8 * (1.0 - smoothstep(0.15, 0.45, fw * 260.0));
      rl += (saturn_n1(r * 1100.0 + 5.0) - 0.5) * 0.6 * (1.0 - smoothstep(0.15, 0.45, fw * 1100.0));
      rl += (saturn_n1(r * 4200.0 + 9.0) - 0.5) * 0.45 * (1.0 - smoothstep(0.15, 0.45, fw * 4200.0));
      float tau = D + C * max(0.1, 1.0 + rl * 1.1) + B * max(0.15, 1.0 + rl * 0.9) + CD * max(0.1, 1.0 + rl * 0.8) + A * gaps * max(0.2, 1.0 + rl * 0.5) + Fr;
      col = mix(vec3(0.56, 0.51, 0.46), vec3(0.86, 0.78, 0.64), smoothstep(1.50, 1.60, r));     // C ring grey-brown → B ring cream
      col = mix(col, vec3(0.60, 0.57, 0.53), saturn_band(1.951, 2.025, r, e));                  // Cassini Division greyer
      col = mix(col, vec3(0.70, 0.67, 0.62), smoothstep(2.0, 2.06, r));
      col *= 0.92 + 0.16 * clamp(rl + 0.5, 0.0, 1.0);                                            // opaque ringlets still differ in brightness                          // A ring cooler
      return max(tau, 0.0) * vLook.z / 0.6;
    }

    vec4 planet_saturn(vec2 p, float d, vec3 n0, float cover0) {
      mat3 V = mat3(viewMatrix);
      // spin axis in world space: 26.7° from the galaxy's up, leaning towards the sun, so the north and the top face of
      // the rings are lit (the sun lies in the galaxy plane, so without the lean the rings would be lit edge-on)
      // light: from the sun's side, but never more than 55° away from the camera – the view (usually from above, often
      // with the sun behind the planet) then always shows the day side with a crescent of night, like the best photos
      vec3 L = vL;
      if (L.z < 0.574) { vec3 t = L - vec3(0.0, 0.0, L.z); t = dot(t, t) > 1e-6 ? normalize(t) : vec3(0.0, 1.0, 0.0); L = vec3(0.0, 0.0, 0.574) + t * 0.819; }
      vec3 Lw = L * V, hz = vec3(Lw.x, 0.0, Lw.z);
      hz = dot(hz, hz) > 1e-6 ? normalize(hz) : vec3(1.0, 0.0, 0.0);
      vec3 AXW = vec3(0.0, 0.8934, 0.0) + hz * 0.4493, BW = vec3(-hz.z, 0.0, hz.x), CW = cross(AXW, BW);
      vec3 A = normalize(V * AXW), Bv = V * BW, Cv = V * CW;
      // ---- the oblate body: outline as an ellipse on screen, front surface by ray against the spheroid ----
      float axy = length(A.xy);
      vec2 u = axy > 1e-4 ? A.xy / axy : vec2(0.0, 1.0);
      float bmin = sqrt(1.0 - (1.0 - saturn_F * saturn_F) * axy * axy);
      float el = length(vec2(dot(p, u) / bmin, dot(p, vec2(-u.y, u.x))));
      float aa = clamp(1.5 / max(vPx, 0.5), 0.002, 0.9);
      float coverP = 1.0 - smoothstep(1.0 - aa, 1.0 + aa * 0.2, el);
      float k = 1.0 / (saturn_F * saturn_F) - 1.0, s0 = dot(p, A.xy);
      float qa = 1.0 + k * A.z * A.z, qb = 2.0 * k * s0 * A.z, qc = dot(p, p) + k * s0 * s0 - 1.0;
      float zP = (-qb + sqrt(max(qb * qb - 4.0 * qa * qc, 0.0))) / (2.0 * qa);
      vec3 q = vec3(p, zP);
      vec3 nrm = normalize(q + k * dot(q, A) * A);

      // ---- rings: where the view ray crosses the ring plane ----
      float fwr = 0.0, aR = 0.0, zR = -1e4; vec3 ringC = vec3(0.0);
      if (abs(A.z) > 1e-3 && vLook.z > 0.001) {
        zR = -s0 / A.z;
        vec3 R = vec3(p, zR);
        float r = length(R);
        fwr = max(fwidth(r), 1e-4);
        if (r > 1.08 && r < 2.36) {
          vec3 rc; float tau = saturn_tau(r, fwr, rc);
          float mu = max(abs(A.z), 0.02), mu0 = max(abs(dot(L, A)), 0.02);
          aR = 1.0 - exp(-tau / mu);
          // single scattering in a slab: lit face reflects, the face away from the sun glows by transmitted light
          float I;
          if (sign(dot(L, A)) == sign(A.z)) I = mu0 / (mu0 + mu) * (1.0 - exp(-tau * (1.0 / mu + 1.0 / mu0)));
          else I = abs(mu0 - mu) < 0.01 ? tau / mu * exp(-tau / mu) : mu0 / (mu0 - mu) * (exp(-tau / mu0) - exp(-tau / mu));
          // the planet's shadow on the rings (the sun on the far side of the planet)
          float along = dot(R, L), miss = sqrt(max(dot(R, R) - along * along, 0.0));
          float shadow = along < 0.0 ? smoothstep(0.9, 0.97, miss) : 1.0;
          ringC = rc * I * 1.8 * shadow + rc * aR * 0.012;           // a little light from the planet on every ring
        }
      }

      // ---- clouds ----
      vec3 surf = vec3(0.0);
      if (coverP > 0.0) {
        float sl = clamp(dot(nrm, A), -1.0, 1.0), lat = degrees(asin(sl)), cl = sqrt(1.0 - sl * sl);
        float lon = atan(dot(nrm, Cv), dot(nrm, Bv)) - uTime * 0.015 - vSeed * 30.0;
        vec3 sp = vec3(cl * cos(lon), sl, cl * sin(lon));
        float pxDeg = 57.3 / max(vPx, 1.0);                          // degrees of latitude per pixel (centre)
        float oct = planetOctaves(6.0);
        // band edges wander a little (turbulence), more where belts meet zones
        float wob = (pfbm(vec3(sp.x * 4.0, sp.y * 14.0, sp.z * 4.0) + vSeed * 7.0, oct) - 0.5) * 3.0;
        float la = lat + wob, ab = abs(la), south = step(la, 0.0);
        float c1 = mix(1.0, 1.03, south);
        float belt = 0.9 * saturn_g(ab, 21.0 * c1, 4.5) + 0.45 * saturn_g(ab, 29.5 * c1, 2.2) + 0.55 * saturn_g(ab, 36.0 * c1, 2.5)
                   + 0.4 * saturn_g(ab, 43.5 * c1, 2.0) + 0.5 * saturn_g(ab, 50.5 * c1, 2.3) + 0.35 * saturn_g(ab, 57.0 * c1, 2.0)
                   + 0.45 * saturn_g(ab, 63.5 * c1, 2.4) + 0.3 * saturn_g(ab, 70.0 * c1, 1.8) + 0.22 * saturn_g(ab, 3.0, 2.0);
        // finer bands that only appear when they are wider than a pixel
        float fine = (saturn_n1(la * 1.7 + vSeed * 50.0) - 0.5) * smoothstep(0.5, 1.0, 1.0 / (pxDeg * 1.7 * 2.0))
                   + (saturn_n1(la * 4.3 + 17.0) - 0.5) * 0.7 * smoothstep(0.5, 1.0, 1.0 / (pxDeg * 4.3 * 2.0))
                   + (saturn_n1(la * 11.0 + 41.0) - 0.5) * 0.5 * smoothstep(0.5, 1.0, 1.0 / (pxDeg * 11.0 * 2.0));
        float contrast = vLook.y * 2.0 * mix(1.0, 0.7, south);       // the south is hazier
        vec3 alb = mix(vPal1, vPal2, clamp(belt * contrast * 0.75 + fine * 0.22 * contrast + 0.04, 0.0, 1.0));
        alb = mix(alb, vPal1 * vec3(1.05, 1.03, 0.96), saturn_g(lat, 0.0, 9.0) * 0.45);   // bright, yellowish equatorial zone
        // zonal streaks along the flow
        float st = pfbm(vec3(sp.x * 5.0, sp.y * 45.0, sp.z * 5.0) + vSeed * 3.0, planetOctaves(22.0));
        alb *= 0.93 + 0.14 * st;
        // north pole: hexagon with blue-grey inside, a dark jet at its edge, and the polar vortex
        if (lat > 60.0) {
          float co = 90.0 - lat, ph = lon * 1.0 + 0.3;
          float hx = co * cos(mod(ph, 1.0472) - 0.5236) / (13.5 * 0.8660);
          float inside = 1.0 - smoothstep(0.85, 1.12, hx);
          alb = mix(alb, alb * vec3(0.86, 0.92, 0.98), inside * 0.4);   // hexagon: only a cooler tint, bands go on inside
          alb *= 1.0 - 0.10 * saturn_g(hx, 1.0, 0.07);
          alb *= 1.0 - 0.18 * saturn_g(co, 0.0, 1.3) + 0.08 * saturn_g(co, 2.6, 0.9);
        }
        alb = mix(alb, vec3(0.62, 0.64, 0.66), smoothstep(-66.0, -82.0, lat) * 0.4);     // south polar haze
        // white storm spots in the storm alley near 40° N
        float cw = 6.2832 / 14.0, ci = floor(lon / cw), h = hash11(ci * 7.3 + vSeed * 91.0), h2 = hash11(ci * 3.1 + 5.0);
        float sx = (fract(lon / cw) - 0.5 - (h - 0.5) * 0.5) * cw * cl * 57.3, sy = lat - (39.0 + (h2 - 0.5) * 4.0);
        float spot = exp(-dot(vec2(sx / 2.6, sy / 1.2), vec2(sx / 2.6, sy / 1.2))) * step(1.0 - vLook.w, h);
        alb = mix(alb, vec3(0.97, 0.94, 0.86), spot * 0.8);
        // light: soft terminator, limb darkening, haze at the limb, the rings' shadow on the clouds
        float mu = max(nrm.z, 0.0);
        float wl = clamp((dot(nrm, L) + 0.08) / 1.08, 0.0, 1.0);
        surf = alb * (0.035 + wl * wl * (3.0 - 2.0 * wl) * 1.05);     // planetShade with the light above
        surf *= mix(0.68, 1.0, pow(mu, 0.35));
        float dl = dot(nrm, L), lA = dot(L, A);
        if (abs(lA) > 1e-3 && vLook.z > 0.001) {
          float t = -dot(q, A) / lA;
          if (t > 0.0) { vec3 rc; float rr = length(q + t * L); float ts = saturn_tau(rr, 0.004, rc); surf *= mix(1.0, exp(-ts / max(abs(lA), 0.03)), smoothstep(-0.05, 0.1, dl)); }
        }
        surf += vec3(0.88, 0.88, 0.84) * pow(1.0 - mu, 5.0) * 0.1 * smoothstep(-0.1, 0.3, dl);
        surf += vPal1 * 0.018 * (1.0 - smoothstep(-0.2, 0.1, dl));                       // ringshine on the night side
      }

      // ---- put together: rings behind the planet are hidden, rings in front cover it ----
      vec3 colP = surf * coverP;
      if (zR > zP && coverP > 0.0) return vec4(ringC + colP * (1.0 - aR), aR + coverP * (1.0 - aR));
      return vec4(colP + ringC * (1.0 - coverP), coverP + aR * (1.0 - coverP));
    }`,
};
