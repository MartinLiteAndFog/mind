// Planet type "Kristallplanet" – an invented but physically plausible world of crystal (contract: types.ts).
// Layers: large flat facets (3D Voronoi cells on the sphere, each a plane with its own tilted normal → whole facets
// flash in the sun as the planet turns) → smaller crystals inside the large ones when close (druse/geode) →
// refraction-like inclusions (noise sampled with a per-facet offset, so it jumps at the edges) → cyan inner glow
// along the facet edges and from cracks, faintly visible on the night side → colour fringes (dispersion) on bright
// edges → almost no air, only a fine rim shimmer → optional thin ring of crystal splinters in p-space.
import type { PlanetType } from './types.ts';

export const kristall: PlanetType = {
  id: 'kristall', name: 'Kristallplanet',
  description: 'Facettierte Kristallwelt wie eine Amethyst-Druse: einzelne Flächen blitzen im Sonnenlicht auf, Kanten und Risse leuchten von innen – für Ideen, Mind, Netzwerke.',
  nameEn: 'Crystal planet',
  descriptionEn: 'Faceted crystal world like an amethyst geode: single faces flash in the sunlight, edges and cracks glow from within – for ideas, Mind, networks.',
  colors: ['#9b7bff', '#7ff5ff'],
  params: [
    { name: 'facetten', hint: 'Größe der Facetten, 0 fein (viele kleine Kristalle) … 1 groß (wenige mächtige Flächen)', default: 0.5 },
    { name: 'leuchten', hint: 'inneres Leuchten an Kanten und Rissen (auch nachts), 0 aus … 1 hell', default: 0.5 },
    { name: 'ringe', hint: 'Ring aus Kristallsplittern, 0 keiner … 1 dicht', default: 0.3 },
  ],
  glsl: /* glsl */ `
    const float kristall_SPEED = 0.02;
    // inverse of planetFrame: body-fixed direction → view space (same tilt and turn as planetFrame(n, kristall_SPEED))
    vec3 kristall_unframe(vec3 b) {
      float tilt = (vSeed - 0.5) * 0.8, ct = cos(tilt), st = sin(tilt);
      float a = uTime * kristall_SPEED + vSeed * 40.0, c = cos(a), s = sin(a);
      vec3 w1 = vec3(b.x * c - b.z * s, b.y, b.x * s + b.z * c);
      vec3 w = vec3(w1.x, w1.y * ct + w1.z * st, -w1.y * st + w1.z * ct);
      return mat3(viewMatrix) * w;
    }
    // 3D Voronoi: nearest feature point (cell id + centre) and F2 - F1 as distance to the facet edge
    void kristall_vor(vec3 x, out vec3 id, out vec3 ctr, out float edge, out float f1) {
      vec3 i = floor(x), f = fract(x);
      float d1 = 8.0, d2 = 8.0;
      id = i; ctr = x;
      for (int k = 0; k < 27; k++) {
        vec3 g = vec3(float(k - (k / 3) * 3), float((k / 3) - (k / 9) * 3), float(k / 9)) - 1.0;
        vec3 o = g + 0.1 + 0.8 * hash33(i + g);
        float dd = dot(o - f, o - f);
        if (dd < d1) { d2 = d1; d1 = dd; id = i + g; ctr = i + o; }
        else if (dd < d2) { d2 = dd; }
      }
      f1 = sqrt(d1);
      edge = (sqrt(d2) - f1) * 0.5;
    }
    vec3 kristall_rainbow(float t) { return 0.5 + 0.5 * cos(6.2832 * (t + vec3(0.0, 0.33, 0.67))); }

    vec4 planet_kristall(vec2 p, float d, vec3 n, float cover) {
      float kSize = vLook.y, kGlow = vLook.z, kRing = vLook.w;
      vec3 q = planetFrame(n, kristall_SPEED);
      vec3 sd = vec3(vSeed * 37.0, vSeed * 11.0, vSeed * 23.0);
      vec3 view = vec3(0.0, 0.0, 1.0);
      vec3 hv = normalize(vL + view);
      float day = planetDay(n, 0.05);

      // ---- facets: big crystals (S cells across the sphere), only where the screen can show them
      float S = mix(9.0, 3.2, kSize);
      float px1 = vPx / S;                                   // pixels per big facet
      float k1 = smoothstep(2.5, 7.0, px1);
      vec3 nf = n;                                           // facet normal in view space
      vec3 fb = q;                                           // facet normal in body space
      float e1 = 1.0, f1c = 0.5, e2 = 1.0;
      vec3 h1 = vec3(0.5), h2 = vec3(0.5);
      float k2 = 0.0;
      if (k1 > 0.0) {
        vec3 id1, c1; float ed1, ff1;
        kristall_vor(q * S + sd, id1, c1, ed1, ff1);
        h1 = hash33(id1 + 3.7);
        vec3 cdir = normalize(c1 - sd);
        fb = normalize(cdir + (h1 - 0.5) * 0.8);
        e1 = ed1; f1c = ff1;
        // ---- druse: smaller crystals inside the big ones when close
        float S2 = S * 3.4;
        k2 = smoothstep(5.0, 12.0, vPx / S2);
        if (k2 > 0.0) {
          vec3 id2, c2; float ed2, ff2;
          kristall_vor(q * S2 + sd.zxy + id1 * 0.37, id2, c2, ed2, ff2);
          h2 = hash33(id2 + 9.1);
          fb = normalize(fb + (h2 - 0.5) * 0.32 * k2);
          e2 = ed2;
        }
        nf = normalize(mix(n, kristall_unframe(fb), k1));
        if (dot(nf, view) < 0.05) nf = normalize(nf + view * (0.05 - dot(nf, view)));
      }

      // ---- edge lines, antialiased in screen space (fwidth), fading with the facet detail
      float w1 = max(fwidth(e1) * 1.2, 0.012);
      float edge1 = (1.0 - smoothstep(0.0, w1 + 0.018, e1)) * k1;
      float halo1 = exp(-e1 * 10.0) * k1;
      float w2 = max(fwidth(e2) * 1.2, 0.01);
      float edge2 = (1.0 - smoothstep(0.0, w2 + 0.012, e2)) * k2;

      // ---- inclusions seen through the facet: sampled with a per-facet offset → they jump at the edges like refraction
      vec3 off = (fb - q) * 0.9;
      float inner = pfbm(q * 3.5 + off + sd.yzx, min(planetOctaves(3.5), 4.0));
      // ---- cracks: thin ridges of a second noise field, glowing cyan from inside
      float cr = pfbm(q * 2.2 + sd.zxy + vec3(inner * 0.4), min(planetOctaves(2.2), 4.0));
      float ridge = abs(cr - 0.5);
      float cw = max(fwidth(ridge) * 1.3, 0.004);
      float crack = (1.0 - smoothstep(0.006, 0.006 + cw, ridge)) * smoothstep(4.0, 20.0, vPx);
      float crackHalo = exp(-ridge * 55.0);

      // ---- albedo: amethyst, deeper in the middle of a facet, a little hue shift per facet and per bot
      vec3 deep = vPal1 * vec3(0.45, 0.32, 0.75);
      vec3 pale = mix(vPal1, vec3(1.0), 0.25);
      float tone = clamp(0.35 + 0.5 * h1.y + 0.25 * (h2.x - 0.5) + 0.4 * (inner - 0.5), 0.0, 1.0);
      vec3 alb = mix(deep, pale, tone * tone);
      alb = mix(alb, alb * vec3(1.08, 0.9, 1.1), smoothstep(0.4, 0.9, h1.z));
      alb *= 0.75 + 0.45 * smoothstep(0.0, 0.6, f1c);        // facets darker towards the centre: depth of the stone
      alb = mix(alb, mix(alb, vPal2, 0.5), smoothstep(0.62, 0.85, inner) * 0.35);   // cyan cores inside

      // ---- light: diffuse on the flat facet normal, masked by the true terminator (thin air → sharp)
      float lf = max(dot(nf, vL), 0.0);
      vec3 col = alb * (0.025 + 1.05 * lf * day);
      // sharp mirror glint: a whole facet flashes when its normal points between sun and eye (slowly wandering)
      float glint = pow(max(dot(nf, hv), 0.0), 420.0) * smoothstep(0.0, 0.08, lf) * day;
      float sheen = pow(max(dot(nf, hv), 0.0), 30.0) * day * 0.08;
      vec3 sunC = vec3(1.0, 0.97, 0.92);
      col += sunC * (glint * 2.2 * k1 + sheen);
      // fresnel: grazing facets reflect more (pale sky-less sheen near the limb on the day side)
      float fres = pow(1.0 - max(dot(nf, view), 0.0), 4.0);
      col += mix(vPal1, sunC, 0.5) * fres * day * 0.18;

      // ---- bright edges catch the light and split it into colours (dispersion)
      float bev = pow(max(dot(n, hv), 0.0), 6.0) * day;
      vec3 fringe = kristall_rainbow(e1 * 9.0 + h1.x);
      col += mix(sunC, fringe, 0.7) * edge1 * (0.05 + 1.6 * glint + 0.5 * bev) * 0.5;
      col += kristall_rainbow(e1 * 14.0 + 0.3) * halo1 * glint * 0.9 * k1;
      col += sunC * edge2 * bev * 0.25;

      // ---- inner glow (cyan) along edges and from cracks; stays faintly visible on the night side
      vec3 glowC = mix(vPal2, vec3(1.0), 0.15);
      float g = edge1 * 0.25 + halo1 * 0.22 + edge2 * 0.1 + crack * 0.7 + crackHalo * 0.2
              + smoothstep(0.62, 0.85, inner) * 0.1;
      float nightK = 0.4 + 0.4 * (1.0 - day);
      col += glowC * g * kGlow * nightK * 0.7;
      // far away: facets vanish, keep a calm average shimmer instead
      col += glowC * (1.0 - k1) * kGlow * 0.05 * (1.0 - day * 0.5);

      // ---- almost no air: only a fine shimmer on the rim
      vec3 air = mix(vPal2, mix(vPal1, vec3(1.0), 0.5), 0.5);
      vec4 c = planetFinish(col, air, 0.1, p, d, n, cover);

      // ---- ring of crystal splinters (p-space ellipse = projected circle in a tilted plane)
      if (kRing > 0.01) {
        float ra = vSeed * 6.2832 + 0.4, rc = cos(ra), rs = sin(ra);
        vec2 u = vec2(p.x * rc + p.y * rs, -p.x * rs + p.y * rc);
        float ci = 0.2 + 0.18 * hash11(vSeed * 91.0), si = sqrt(1.0 - ci * ci);
        float uy = u.y / ci;
        float r = length(vec2(u.x, uy));
        float band = smoothstep(1.45, 1.55, r) * (1.0 - smoothstep(2.0, 2.15, r));
        if (band > 0.0) {
          float z = -uy * si;                                 // depth towards the camera: front half z > 0
          vec3 P = vec3(p, z);
          float sp = dot(P, vL), perp = length(P - sp * vL);
          float lit = 1.0 - (1.0 - smoothstep(0.92, 1.04, perp)) * step(sp, 0.0);
          float vis = 1.0 - cover * step(z, 0.0);              // behind the planet: hidden
          float front = cover * step(0.0, z);
          float gap = 1.0 - 0.75 * exp(-pow((r - 1.78) * 40.0, 2.0));
          float rad = mix(0.55, 1.0, noise2(vec2(r * 26.0, vSeed * 50.0)));
          float dust = band * gap * rad * kRing * 0.32;
          // splinters: one possible shard per cell in (angle, radius); only from close up, glint pulses slowly
          float th = atan(uy, u.x) + uTime * 0.03;
          vec2 gq = vec2(th / 6.2832 * 240.0, (r - 1.45) * 40.0);
          vec2 gi = floor(gq), gf = fract(gq) - 0.5;
          vec3 hh = hash33(vec3(gi, vSeed * 77.0));
          float shard = (1.0 - smoothstep(0.0, 0.16 * (0.5 + hh.y), length((gf - (hh.yz - 0.5) * 0.6) * vec2(1.0, 0.6))))
                      * step(1.0 - kRing * 0.6, hh.x) * band * smoothstep(50.0, 140.0, vPx);
          float pulse = pow(0.5 + 0.5 * sin(uTime * 0.25 + hh.z * 60.0), 10.0);
          vec3 dustC = mix(vPal1, vec3(1.0), 0.35);
          vec3 shardC = mix(vPal2, vec3(1.0), 0.55);
          vec3 rcol = (dustC * dust * (0.25 + 0.75 * lit) + shardC * shard * (0.35 + 1.6 * pulse) * (0.2 + 0.8 * lit)) * vis;
          float ringA = clamp(dust * 1.3 + shard * 0.6, 0.0, 0.85);
          c.rgb = c.rgb * (1.0 - ringA * front) + rcol * (1.0 - smoothstep(3.2, 3.9, d));
        }
      }
      return c;
    }`,
};
