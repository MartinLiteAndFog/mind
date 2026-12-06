// Planet type "Venus" – closed sulphuric-acid cloud deck, no ground visible (contract: types.ts).
// Layers: lower cloud deck (bands along latitude, large Y/C-shaped dark feature, sheared filaments, mottling,
// polar vortex) turning at 0.03 rad/s; upper haze turning faster (0.045 rad/s, super-rotation) with thin strands
// that shade the deck below; soft wide terminator with warm twilight; haze washes out contrast and brightens the
// lit limb; dense atmosphere rim via planetFinish.
import type { PlanetType } from './types.ts';

export const venus: PlanetType = {
  id: 'venus', name: 'Venus',
  description: 'Geschlossene, blassgoldene Wolkendecke ohne Blick auf den Boden, zarte Bänder, Y-förmige Strukturen und Polarwirbel unter dichtem Dunst – für Kunst, Ästhetik, Wärme.',
  nameEn: 'Venus',
  descriptionEn: 'Closed, pale golden cloud deck with no view of the ground, delicate bands, Y-shaped features and polar vortices under dense haze – for art, aesthetics, warmth.',
  colors: ['#ecd9a8', '#b8873f'],
  params: [
    { name: 'baender', hint: 'Kontrast der Wolkenbänder und Fäden, 0 glatt … 1 stark gebändert', default: 0.45 },
    { name: 'wirbel', hint: 'Y-/C-Strukturen, Scherung und Polarwirbel, 0 ruhig … 1 stürmisch', default: 0.45 },
    { name: 'dunst', hint: 'Dicke des Dunsts am Rand und Weichheit des Bilds, 0 dünn … 1 dicht', default: 0.65 },
  ],
  glsl: /* glsl */ `
    // rotate q around the body axis (y) by angle a
    vec3 venus_rotY(vec3 q, float a) {
      float c = cos(a), s = sin(a);
      return vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s);
    }
    vec4 planet_venus(vec2 p, float d, vec3 n, float cover) {
      // Outside the anti-aliased surface, only the original atmosphere contributes.
      if (cover <= 0.0) return planetFinish(vec3(0.0), mix(vPal1, vec3(1.0, 0.92, 0.75), 0.5), 0.45 + 0.5 * vLook.w, p, d, n, cover);
      float bands = vLook.y, swirl = vLook.z, haze = vLook.w;
      vec3 sd = vec3(vSeed * 31.7, vSeed * 17.3, vSeed * 7.9);
      vec3 q = planetFrame(n, 0.03);            // lower cloud deck
      vec3 u = planetFrame(n, 0.045);           // upper haze, super-rotating a little faster
      float lat = q.y, alat = abs(lat);
      float near = smoothstep(6.0, 40.0, vPx);  // analytic bands fade in only when the disc is big enough

      // large-scale warp (domain distortion of everything below)
      float wo = min(planetOctaves(1.6), 3.0);
      float w1 = pfbm(q * 1.6 + sd, wo) - 0.5;
      float w2 = pfbm(q * 1.6 + sd + 5.3, min(wo, 2.0)) - 0.5;

      // Y / C feature: dark equatorial stem on one side, arms opening poleward on the other
      float phi = vSeed * 6.2832;
      vec2 dir = vec2(cos(phi), sin(phi));
      float cl = dot(q.xz, dir) / max(length(q.xz), 1e-3);       // cos(longitude - phi)
      float arm = 0.42 * smoothstep(0.6, -0.8, cl);              // latitude of the arms
      float yy = exp(-pow((alat - arm + w1 * 0.18) / (0.09 + 0.05 * (1.0 - swirl)), 2.0));
      yy *= 1.0 - smoothstep(0.55, 0.75, alat);

      // bands parallel to the equator, bent by the warp
      float bf = 8.0 + vSeed * 5.0;
      float bnd = sin(asin(clamp(lat, -1.0, 1.0)) * bf + w1 * (2.0 + 4.0 * swirl) + w2 * 2.0);
      bnd = (bnd * 0.5 + 0.25 * sin(lat * bf * 2.3 + w2 * 3.0)) * near;

      // sheared filaments: differential rotation by latitude, then noise stretched along longitude
      vec3 qs = venus_rotY(q, (lat * lat * 2.5 + w2 * 0.8) * (0.4 + swirl));
      float fo = min(planetOctaves(12.0), 5.0);
      float fil = pfbm(vec3(qs.x * 3.5, qs.y * 16.0, qs.z * 3.5) + sd + vec3(w1, 0.0, w2) * 2.0, fo) - 0.5;
      fil *= 1.0 - smoothstep(0.7, 0.9, alat);

      // fine mottling of the deck (convective cells)
      float mo = pfbm(q * 7.0 + sd + vec3(w2, w1, 0.0), min(planetOctaves(7.0), 4.0)) - 0.5;

      // polar vortex: spiral by rotating with distance to the pole
      float pm = smoothstep(0.72, 0.93, alat);
      float vort = 0.0;
      if (pm > 0.0) {
        float r = length(q.xz);
        vec3 qv = venus_rotY(q, r * (8.0 + 6.0 * swirl) * sign(lat) - uTime * 0.01);
        vort = (pfbm(vec3(qv.x * 6.0, qv.y * 2.0, qv.z * 2.5) + sd, min(planetOctaves(6.0), 3.0)) - 0.5) * pm;
        vort += (0.12 - 0.35 * smoothstep(0.0, 0.18, r) * (1.0 - smoothstep(0.18, 0.4, r))) * pm * swirl; // collar
      }

      // upper haze strands, moving faster; they shade the deck below a little
      float hz = pfbm(vec3(u.x * 3.0, u.y * 11.0, u.z * 3.0) + sd + 9.1, min(planetOctaves(8.0), 4.0));

      // albedo: pale cream with low contrast (visible light shows Venus only softly)
      float t = 0.62
        + bnd * (0.05 + 0.13 * bands)
        + fil * (0.10 + 0.30 * bands)
        - yy * (0.06 + 0.16 * swirl) * near
        + mo * 0.12
        + vort * (0.25 + 0.35 * swirl);
      t -= smoothstep(0.55, 0.8, hz) * 0.05;                     // shadow of the upper strands
      vec3 light = mix(vPal1, vec3(1.0, 0.97, 0.88), 0.35);
      vec3 alb = mix(vPal2, light, clamp(t, 0.0, 1.0));
      alb = mix(alb, light, smoothstep(0.45, 0.75, hz) * 0.22);  // bright haze strands on top

      // haze: towards the limb the deck washes out into bright haze (limb brightening, hardly any darkening)
      float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.0);
      vec3 hazeCol = mix(light, vec3(1.0, 0.93, 0.78), 0.4);
      alb = mix(alb, hazeCol, rim * (0.35 + 0.45 * haze));

      // light: very soft terminator of the thick air, warm twilight band, night almost dark
      float soft = 0.22 + 0.16 * haze;
      vec3 col = planetShade(alb, n, soft);
      float l = dot(n, vL);
      float twi = exp(-pow((l - 0.02) / (0.12 + 0.08 * haze), 2.0));
      col *= mix(vec3(1.0), vec3(1.15, 0.85, 0.55), twi * 0.45);
      float day = planetDay(n, soft);
      col += hazeCol * rim * day * haze * 0.18 * smoothstep(-0.1, 0.5, l);

      vec3 air = mix(vPal1, vec3(1.0, 0.92, 0.75), 0.5);
      return planetFinish(col, air, 0.45 + 0.5 * haze, p, d, n, cover);
    }`,
};
