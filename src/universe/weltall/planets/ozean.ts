// Planet type "Ozeanplanet": deep ocean with shallows around a few islands and atolls, sun glint roughened by waves,
// slower cloud deck with cyclone spirals, mid-latitude fronts and trade-wind cumulus, ice caps, thin blue limb.
// Contract: types.ts. Noise budget at full detail: land 6 + reef 1 + waves 2 + clouds 1+6+2 + shadow 1+3 + ice 1 = 23.
import type { PlanetType } from './types.ts';

export const ozean: PlanetType = {
  id: 'ozean', name: 'Ozeanplanet',
  description: 'Fast nur Wasser: tiefe Ozeane mit Sonnenglanz, wenige Inseln und Atolle, Wolkenwirbel, Polkappen – für fließende, verbindende Bots.',
  nameEn: 'Ocean planet',
  descriptionEn: 'Almost only water: deep oceans with sun glint, few islands and atolls, cloud swirls, polar caps – for flowing, connecting bots.',
  colors: ['#1f5fa8', '#f2f5f7'],
  params: [
    { name: 'wolken', hint: 'Wolkenbedeckung, 0 klar … 1 dicht', default: 0.5 },
    { name: 'inseln', hint: 'Anteil Land, 0 nur Wasser … 1 viele Inseln', default: 0.25 },
    { name: 'eis', hint: 'Größe der Polkappen, 0 keine … 1 groß', default: 0.4 },
  ],
  glsl: /* glsl */ `
    const float ozean_GROUND = 0.02;   // rad/s, surface
    const float ozean_SKY = 0.012;     // rad/s, cloud deck (slower than the ground)

    // rotate q about the unit axis c by angle a (Rodrigues)
    vec3 ozean_rot(vec3 q, vec3 c, float a) {
      float co = cos(a), si = sin(a);
      return q * co + cross(c, q) * si + c * dot(c, q) * (1.0 - co);
    }
    // centre of cyclone i in the cloud frame (stable per bot), latitude 0.3..0.6 either hemisphere
    vec3 ozean_eye(float i) {
      float h1 = hash11(vSeed * 91.7 + i * 13.3), h2 = hash11(vSeed * 37.1 + i * 7.9);
      float lat = (0.3 + 0.3 * h2) * (h1 > 0.5 ? 1.0 : -1.0);
      float lon = h1 * 6.2832 + i * 2.1;
      float r = sqrt(1.0 - lat * lat);
      return vec3(cos(lon) * r, lat, sin(lon) * r);
    }
    // cloud density 0..1 at cloud-frame point cq; spiral twist + bands + coverage. eye ring returned in boost.
    float ozean_cloud(vec3 cq, float oct, float cumOn) {
      vec3 t = cq; float boost = 0.0;
      for (int i = 0; i < 3; i++) {
        vec3 c = ozean_eye(float(i));
        float r = acos(clamp(dot(normalize(t), c), -1.0, 1.0));
        float rad = 0.16 + 0.06 * hash11(vSeed * 5.3 + float(i));
        float k = exp(-r / rad);
        t = ozean_rot(t, c, 7.0 * k * sign(c.y));      // Coriolis: spin sense by hemisphere
        boost += 0.32 * k * smoothstep(0.012, 0.05, r); // dense spiral, clear eye
      }
      float lat = abs(cq.y);
      float mid = smoothstep(0.35, 0.55, lat) * (1.0 - smoothstep(0.8, 0.95, lat));
      vec3 s = t * vec3(3.2, 3.2 * (1.0 + 1.6 * mid), 3.2) + vSeed * 23.0;  // fronts: stretched east-west
      float w = noise3(t * 1.4 + vSeed * 11.0);
      s += (w - 0.5) * 1.6;
      float f = pfbm(s, oct);
      float trop = 1.0 - smoothstep(0.15, 0.42, lat);
      float itcz = exp(-lat * lat / 0.004) * 0.08;
      f += boost + itcz + mid * 0.06 - trop * 0.07;
      float thr = mix(0.74, 0.40, vLook.y);
      // soft body, but with a crisp brighter core so systems read as white swirls, not grey blobs
      float c = smoothstep(thr, thr + 0.22, f);
      c = c * c * (3.0 - 2.0 * c);
      // trade-wind cumulus fields: small broken cells over the tropics
      if (cumOn > 0.0) {
        vec3 tc = t * 24.0 + vec3(f * 4.0) + vSeed * 3.0;
        float cu = noise3(tc) * noise3(tc * 2.1 + 5.0);
        c = max(c, smoothstep(0.30, 0.55, cu) * trop * smoothstep(thr - 0.22, thr, f) * cumOn * 0.7);
      }
      return clamp(c, 0.0, 1.0);
    }

    vec4 planet_ozean(vec2 p, float d, vec3 n, float cover) {
      // Outside the anti-aliased surface, only the original atmosphere contributes.
      if (cover <= 0.0) return planetFinish(vec3(0.0), vec3(0.42, 0.66, 1.0), 0.32, p, d, n, cover);
      vec3 q = planetFrame(n, ozean_GROUND);
      float l = dot(n, vL);
      float tint = hash11(vSeed * 71.3) - 0.5;
      vec3 sea = vPal1 * vec3(1.0 - tint * 0.12, 1.0, 1.0 + tint * 0.12);

      // ---- sea floor / islands
      float oL = min(planetOctaves(2.2), 6.0);
      float h = pfbm(q * 2.2 + vSeed * 17.0, oL);
      float thr = mix(0.80, 0.60, vLook.z);
      float land = smoothstep(thr, thr + 0.006 + 0.02 / max(vPx, 1.0) * 30.0, h);
      float shelf = smoothstep(thr - 0.09, thr, h);
      // atolls: thin reef rings where the field just misses the surface
      float oR = clamp(planetOctaves(18.0), 0.0, 1.0);
      float reefN = 0.5;
      if (oR > 0.0 && abs(h - (thr - 0.025)) < 0.015) reefN = mix(0.5, noise3(q * 18.0 + vSeed * 5.0), oR);
      float reef = (1.0 - smoothstep(0.0, 0.012, abs(h - (thr - 0.025)))) * smoothstep(0.45, 0.7, reefN) * oR;
      float deep = 1.0 - smoothstep(0.30, 0.52, h);

      vec3 col = mix(sea * 0.85, sea * 0.38, deep);
      vec3 turq = mix(sea, vec3(0.22, 0.82, 0.80), 0.65) * 1.25;
      col = mix(col, turq, shelf * shelf * 0.9);
      col = mix(col, vec3(0.55, 0.92, 0.85), reef * 0.8);
      vec3 sand = vec3(0.78, 0.72, 0.55), green = vec3(0.16, 0.34, 0.14);
      vec3 ground = mix(sand, green, smoothstep(thr + 0.01, thr + 0.06, h));
      col = mix(col, ground, land);

      // ---- ice caps
      float lat = abs(q.y);
      float iceBase = mix(1.02, 0.72, vLook.w), iceN = 0.5;
      if (lat > iceBase - 0.08) iceN = mix(0.5, noise3(q * 7.0 + vSeed * 9.0), clamp(planetOctaves(7.0), 0.0, 1.0));
      float iceLim = iceBase + (iceN - 0.5) * 0.12;
      float ice = smoothstep(iceLim, iceLim + 0.025, lat);
      col = mix(col, vec3(0.92, 0.95, 0.98), ice);

      // ---- clouds (own, slower frame) and their shadow
      vec3 cq = planetFrame(n, ozean_SKY);
      float oC = min(planetOctaves(3.2), 6.0);
      float cumOn = smoothstep(60.0, 160.0, vPx);
      float cl = ozean_cloud(cq, oC, cumOn);
      vec3 ls = planetFrame(vL, ozean_SKY);
      vec3 sq = normalize(cq + (ls - cq * dot(ls, cq)) * 0.018);
      float shK = smoothstep(20.0, 60.0, vPx) * (1.0 - cl) * step(0.0, l);
      float sh = shK > 0.01 ? ozean_cloud(sq, min(oC, 3.0), 0.0) * shK : 0.0;

      float water = (1.0 - land) * (1.0 - ice);
      vec3 surf = planetShade(col, n, 0.12) * (1.0 - 0.45 * sh);

      // ---- sun glint on the water, roughened by waves, hidden by clouds
      float oW = clamp(planetOctaves(40.0), 0.0, 1.0);
      vec2 wv = vec2(0.0);
      if (oW > 0.0 && water * (1.0 - cl) > 0.02 && planetSpec(n, 14.0) > 0.02)
        wv = vec2(noise3(q * 40.0 + 3.1), noise3(q * 40.0 + 17.7)) - 0.5;
      vec3 nw = normalize(n + vec3(wv * 0.08 * oW, 0.0));
      float glint = planetSpec(nw, 110.0) * 0.9 + planetSpec(n, 14.0) * 0.10;
      surf += vec3(1.0, 0.96, 0.86) * glint * water * (1.0 - sh * 0.7);

      vec3 cloudCol = planetShade(mix(vPal2, vec3(1.0), 0.3), n, 0.16);
      col = mix(surf, cloudCol, cl);

      // ---- dusk reddening near the terminator
      float dusk = smoothstep(-0.12, 0.05, l) * (1.0 - smoothstep(0.05, 0.3, l));
      col *= mix(vec3(1.0), vec3(1.25, 0.72, 0.5), dusk * 0.6);

      return planetFinish(col, vec3(0.42, 0.66, 1.0), 0.32, p, d, n, cover);
    }`,
};
