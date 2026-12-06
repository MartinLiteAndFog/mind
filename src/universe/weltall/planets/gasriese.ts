// Planet type "Gasriese" – Jupiter/Saturn-like gas giant (contract: types.ts).
// Layers: zonal bands with irregular widths per bot (1D noise over latitude), two-stage domain warp that is strongest
// at band borders (Kelvin-Helmholtz curls, festoons), fine zonal streaks, storm ovals that swirl the sample point (the
// bands flow around them), slight counter-flow of neighbouring bands, bluish poles, limb darkening, and a Saturn-like
// ring system in the equatorial plane (C/B/A rings, Cassini division, Encke gap, F ring, ringlets) that is hidden
// behind the planet, darkened by the planet's shadow and casts its own shadow on the cloud tops.
import type { PlanetType } from './types.ts';

export const gasriese: PlanetType = {
  id: 'gasriese', name: 'Gasriese',
  description: 'Gasriese mit Wolkenbändern, turbulenten Bandgrenzen, großen Sturmovalen und Saturnringen – für große, bündelnde Bots (management, finance).',
  nameEn: 'Gas giant',
  descriptionEn: 'Gas giant with cloud bands, turbulent band edges, large storm ovals and Saturn rings – for large bots that bring things together (management, finance).',
  colors: ['#e2c59a', '#9a5a36'],
  params: [
    { name: 'baender', hint: 'Zahl und Kontrast der Bänder, 0 wenige und sanft … 1 viele und kräftig', default: 0.5 },
    { name: 'stuerme', hint: 'Sturmovale und Wirbel, 0 keine … 1 viele', default: 0.5 },
    { name: 'ringe', hint: 'Ringsystem, 0 keins … 1 breit und hell', default: 0.6 },
  ],
  glsl: /* glsl */ `
    float gasriese_n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash11(i), hash11(i + 1.0), f); }
    // own axis tilt (stronger than planetFrame's, so the rings open up): about z by tB, then about x by tA
    float gasriese_tA() { return (0.32 + 0.3 * hash11(vSeed * 91.7 + 3.1)) * (hash11(vSeed * 13.3 + 0.7) > 0.5 ? 1.0 : -1.0); }
    float gasriese_tB() { return (hash11(vSeed * 57.1 + 1.3) - 0.5) * 1.4; }
    vec3 gasriese_frame(vec3 n, float speed) {
      vec3 w = n * mat3(viewMatrix);
      float t = gasriese_tA(), ct = cos(t), st = sin(t), u = gasriese_tB(), cu = cos(u), su = sin(u);
      w = vec3(w.x * cu - w.y * su, w.x * su + w.y * cu, w.z);
      w = vec3(w.x, w.y * ct - w.z * st, w.y * st + w.z * ct);
      float a = uTime * speed + vSeed * 40.0, c = cos(a), s = sin(a);
      return vec3(w.x * c + w.z * s, w.y, w.z * c - w.x * s);
    }
    // spin axis in view space (= normal of the ring plane)
    vec3 gasriese_axis() {
      float t = gasriese_tA(), u = gasriese_tB();
      return normalize(mat3(viewMatrix) * vec3(cos(t) * sin(u), cos(t) * cos(u), -sin(t)));
    }
    float gasriese_band(float a, float b, float x, float h) { return smoothstep(a - h, a + h, x) - smoothstep(b - h, b + h, x); }
    // ring opacity at radius r (planet radii); fw = pixel footprint in r; rc = ring colour
    float gasriese_ring(float r, float fw, out vec3 rc) {
      float k = vLook.w;
      float s = mix(0.6, 1.05, k) * (0.92 + 0.16 * hash11(vSeed * 33.0 + 2.0));
      float x = (r - 1.22) / s, fx = fw / s, h = 0.003 + fx;
      float C = gasriese_band(0.02, 0.30, x, h + 0.015) * 0.16;
      float B = gasriese_band(0.30, 0.73, x, h) * mix(0.55, 0.95, smoothstep(0.30, 0.62, x));
      float A = gasriese_band(0.80, 1.05, x, h) * 0.62 * (1.0 - 0.9 * gasriese_band(0.985, 0.996, x, h * 0.5));
      float F = gasriese_band(1.105, 1.113, x, h) * 0.45;
      float r1 = gasriese_n1(x * 60.0 + vSeed * 50.0), r2 = gasriese_n1(x * 230.0 + 17.0), r3 = gasriese_n1(x * 900.0 + 5.0);
      float g = 1.0 + 0.6 * (r1 - 0.5) * clamp(1.0 - fx * 90.0, 0.0, 1.0)
                    + 0.55 * (r2 - 0.5) * clamp(1.0 - fx * 345.0, 0.0, 1.0)
                    + 0.45 * (r3 - 0.5) * clamp(1.0 - fx * 1350.0, 0.0, 1.0);
      vec3 cream = mix(vPal1, vec3(0.93, 0.87, 0.76), 0.6);
      rc = mix(vec3(0.5, 0.48, 0.45), cream, smoothstep(0.22, 0.42, x)) * mix(1.0, 0.88, smoothstep(0.78, 0.85, x)) * (0.92 + 0.16 * r1);
      return clamp((C + B + A + F) * g, 0.0, 0.97) * smoothstep(0.0, 0.12, k);
    }
    float gasriese_bands(float z) { return mix(0.5 + 0.5 * sin(z * 1.7 + vSeed * 9.0), gasriese_n1(z + vSeed * 31.0), 0.55); }
    vec3 gasriese_surface(vec3 n) {
      float kb = vLook.y, ks = vLook.z;
      vec3 qs = gasriese_frame(n, 0.035);
      // storms: rotate the sample point around each vortex centre, so the bands curl around the oval
      float grsM = 0.0, grsR = 1.0, whiteM = 0.0, collar = 0.0;
      for (int i = 0; i < 5; i++) {
        float fi = float(i), on = clamp(ks * 6.0 - fi * 1.1, 0.0, 1.0);
        if (on <= 0.0) break;
        float h1 = hash11(vSeed * 71.3 + fi * 7.1), h2 = hash11(vSeed * 19.9 + fi * 3.3);
        float sl = i == 0 ? -0.36 + 0.1 * (h1 - 0.5) : (h1 > 0.5 ? 1.0 : -1.0) * (0.28 + 0.4 * h2);
        vec2 sz = i == 0 ? vec2(0.21, 0.12) * mix(0.8, 1.1, ks) : vec2(0.075, 0.05) * (0.7 + 0.6 * h2);
        float lo = h1 * 37.0 + fi * 2.1, rxz = sqrt(1.0 - sl * sl);
        vec3 c = vec3(rxz * cos(lo), sl, rxz * sin(lo));
        vec3 e = normalize(vec3(-c.z, 0.0, c.x)), nn = cross(e, c);
        float u = dot(qs, e) / sz.x, v = dot(qs, nn) / sz.y, cd = dot(qs, c);
        float rr = u * u + v * v, front = step(0.0, cd);
        float th = on * front * exp(-rr * 1.3) * (2.3 + 0.3 * sin(uTime * 0.03 + fi)) * (sl < 0.0 ? 1.0 : -1.0);
        float ct = cos(th), st = sin(th), u2 = u * ct - v * st, v2 = u * st + v * ct;
        qs = c * cd + e * (u2 * sz.x) + nn * (v2 * sz.y);
        float rad = sqrt(rr), m = on * front * (1.0 - smoothstep(0.72, 1.0, rad));
        collar = max(collar, on * front * exp(-pow((rad - 1.08) / 0.14, 2.0)));
        if (i == 0) { grsM = m; grsR = rad; } else whiteM = max(whiteM, m);
      }
      float lat = qs.y;
      float bandN = mix(7.0, 17.0, kb) + floor(vSeed * 4.0);
      float z0 = lat * bandN;
      // neighbouring bands drift slightly against each other (slow oscillation, so nothing winds up)
      float flow = (gasriese_n1(z0 + vSeed * 31.0) - 0.5) * 0.16 * sin(uTime * 0.013 + vSeed * 6.0);
      float cf = cos(flow), sf = sin(flow);
      qs = vec3(qs.x * cf + qs.z * sf, qs.y, qs.z * cf - qs.x * sf);
      float e0 = 1.0 - abs(gasriese_bands(z0) - 0.5) * 2.0;
      // two-stage domain warp, strongest at band borders: shear curls and festoons
      float wA = pfbm(vec3(qs.x * 3.0, qs.y * 9.0, qs.z * 3.0) + vSeed * 17.0, min(planetOctaves(9.0), 5.0));
      float z1 = z0 + (wA - 0.5) * (0.35 + 1.6 * e0);
      float e1 = 1.0 - abs(gasriese_bands(z1) - 0.5) * 2.0;
      float wB = pfbm(vec3(qs.x * 6.0, qs.y * 6.0 + z1 * 0.35, qs.z * 6.0) + 5.3, min(planetOctaves(8.0), 7.0));
      float z2 = z1 + (wB - 0.5) * (0.25 + 1.4 * e1);
      float s = gasriese_bands(z2), e2 = 1.0 - abs(s - 0.5) * 2.0;
      float zone = smoothstep(0.38, 0.62, s);
      float D = pfbm(vec3(qs.x * 10.0, qs.y * 34.0 + z2 * 0.5, qs.z * 10.0) + 9.1, min(planetOctaves(22.0), 7.0));
      // colours: light zones (beige … white), dark belts (ochre … rust brown)
      float tone = gasriese_n1(z2 * 0.5 + 7.0 + vSeed * 13.0);
      vec3 zoneC = mix(vPal1, vec3(0.97, 0.94, 0.88), 0.3 + 0.45 * tone);
      vec3 beltC = mix(vPal2, vPal2 * vec3(1.2, 0.85, 0.68), tone);
      vec3 ochre = mix(vPal1, vPal2, 0.5) * vec3(1.08, 1.0, 0.82);
      vec3 alb = mix(beltC, zoneC, zone);
      alb = mix(mix(zoneC, beltC, 0.45), alb, 0.5 + 0.5 * kb);
      alb = mix(alb, ochre, e2 * 0.4 * wB);
      alb = mix(alb, vec3(0.95, 0.93, 0.9), smoothstep(0.58, 0.8, wB) * e2 * 0.45);
      alb *= 0.74 + 0.52 * D;
      alb *= 1.0 + 0.08 * (hash33(vec3(vSeed * 7.0, 1.0, 3.0)) - 0.5);
      // storm ovals
      vec3 red = mix(vPal2, vec3(0.8, 0.36, 0.2), 0.6);
      vec3 grsC = mix(red * 1.12, red * 0.78, smoothstep(0.0, 0.75, grsR)) * (0.85 + 0.3 * wB) * (0.9 + 0.2 * D);
      alb = mix(alb, zoneC * 1.05, collar * 0.5);
      alb = mix(alb, grsC, grsM);
      alb = mix(alb, vec3(0.96, 0.95, 0.92) * (0.9 + 0.15 * D), whiteM);
      // bluish, mottled poles with fading bands
      float pol = smoothstep(0.62, 0.9, abs(lat));
      float lum = mix(dot(alb, vec3(0.3, 0.5, 0.2)), dot(mix(zoneC, beltC, 0.5), vec3(0.3, 0.5, 0.2)) * (0.8 + 0.4 * D), 0.6);
      alb = mix(alb, vec3(0.62, 0.68, 0.8) * lum * (0.75 + 0.5 * wA) * (0.85 + 0.3 * D), pol * 0.75);
      alb *= 0.55 + 0.45 * pow(max(n.z, 0.0), 0.4);           // limb darkening
      return planetShade(alb, n, 0.12);
    }
    vec4 planet_gasriese(vec2 p, float d, vec3 n, float cover) {
      float kr = vLook.w;
      vec3 A = gasriese_axis();
      float az = abs(A.z) < 0.015 ? (A.z < 0.0 ? -0.015 : 0.015) : A.z;
      vec3 air = mix(vec3(0.75, 0.82, 0.95), vPal1, 0.3);
      vec3 col = vec3(0.0);
      if (cover > 0.0) {
        col = gasriese_surface(n);
        // ring shadow on the cloud tops: from the surface point towards the sun, through the ring plane
        float la = dot(vL, A);
        if (kr > 0.01 && abs(la) > 0.01) {
          float t = -dot(n, A) / la;
          if (t > 0.0) {
            vec3 R = n + t * vL; vec3 tmp;
            col *= 1.0 - 0.85 * gasriese_ring(length(R), 2.0 / max(vPx, 1.0), tmp);
          }
        }
      }
      vec4 o = planetFinish(col, air, 0.3, p, d, n, cover);
      if (kr <= 0.01) return o;
      // ring: point of the ring plane on this pixel's line of sight
      vec3 X = vec3(p, -(p.x * A.x + p.y * A.y) / az);
      float r = length(X);
      if (r < 1.15 || r > 2.6) return o;
      float fw = length(p - X.z * A.xy / az) / max(r, 1e-3) / max(vPx, 1.0);
      vec3 rc; float ro = gasriese_ring(r, fw, rc);
      float la = dot(A, vL);
      float ss = smoothstep(-0.04, 0.04, la * sign(az));         // camera sees the lit side
      float lit = (0.3 + 0.7 * smoothstep(0.0, 0.3, abs(la))) * (1.0 + 0.6 * kr);
      float tl = dot(X, vL);
      float sh = tl < 0.0 ? smoothstep(0.96, 1.04, length(X - tl * vL)) : 1.0;   // planet's shadow on the rings
      vec3 ring = rc * lit * sh * ro * mix(0.35 * (1.0 - ro), 1.0, ss);
      if (X.z > 0.0) o.rgb = ring + o.rgb * (1.0 - ro);
      else o.rgb += ring * (1.0 - cover);
      return o;
    }`,
};
