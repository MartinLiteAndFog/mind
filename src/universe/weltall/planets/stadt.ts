// Planet type "Stadtplanet": the whole surface is one city (contract: types.ts).
// Layers: districts with main roads (cube-face grid) → quarters → blocks (turned per district) → single buildings with
// sun shadows when close; several centres with ring roads and radial axes (geodesic polar coordinates on the sphere);
// warm light network on the night side (dense at the centres, faint at the terminator); thin smog layer drifting
// slower than the ground; traffic bands in orbit (circles in world space projected to ellipses, hidden behind the disc).
import type { PlanetType } from './types.ts';

export const stadt: PlanetType = {
  id: 'stadt', name: 'Stadtplanet',
  description: 'Eine Stadt über den ganzen Planeten: metallgraue Bezirke und Blöcke bei Tag, warmes Lichternetz aus Ringstraßen und strahlenförmigen Achsen bei Nacht, Verkehrsbänder in der Umlaufbahn – für Regierung, Verwaltung, Zentren.',
  nameEn: 'City planet',
  descriptionEn: 'One city over the whole planet: metal-grey districts and blocks by day, a warm web of lights from ring roads and radial axes by night, traffic bands in orbit – for government, administration, centres.',
  colors: ['#8c9098', '#ffbe6e'],
  params: [
    { name: 'lichter', hint: 'Lichter der Stadt auf der Nachtseite, 0 dunkel … 1 dicht und hell', default: 0.6 },
    { name: 'achsen', hint: 'Ringstraßen und strahlenförmige Achsen um die Zentren, 0 kaum … 1 deutlich', default: 0.55 },
    { name: 'verkehr', hint: 'Verkehrsbänder in der Umlaufbahn, 0 keine … 1 vier dichte Bänder', default: 0.5 },
  ],
  glsl: /* glsl */ `
    const float stadt_PI2 = 6.2831853;

    // antialiased line: dist to the line, half width hw, pixel size px, spacing between parallel lines; when the
    // lines are closer than a few pixels it turns into their mean coverage (no moire, same brightness)
    float stadt_line(float dist, float hw, float px, float spacing) {
      float w = max(hw, px);
      float m = (1.0 - smoothstep(w - px * 0.5, w + px * 0.5, dist)) * (hw / w);
      float avg = clamp(2.0 * hw / max(spacing, 1e-5), 0.0, 1.0);
      return mix(avg, m, smoothstep(2.0, 5.0, spacing / px));
    }

    // street grid at frequency f (cells per uv unit); segments are dropped at random (keep) → irregular blocks
    float stadt_grid(vec2 uv, float f, float hw, float keep, float px, float sd, out vec2 cell, out vec2 loc) {
      vec2 g = uv * f;
      cell = floor(g); loc = fract(g);
      vec2 ix = floor(g + 0.5);
      vec2 dd = abs(g - ix) / f;
      float sp = 1.0 / f, res = smoothstep(2.0, 5.0, sp / px);
      float kx = mix(keep, step(1.0 - keep, hash21(vec2(ix.x, cell.y) + sd)), res);
      float ky = mix(keep, step(1.0 - keep, hash21(vec2(cell.x, ix.y) + sd + 71.3)), res);
      float mx = stadt_line(dd.x, hw, px, sp) * kx;
      float my = stadt_line(dd.y, hw, px, sp) * ky;
      return 1.0 - (1.0 - mx) * (1.0 - my);
    }

    // footprint of one building in its cell (loc 0..1), margin m, edge softness s
    float stadt_foot(vec2 loc, float m, float s) {
      vec2 a = smoothstep(vec2(m - s), vec2(m), loc) * (1.0 - smoothstep(vec2(1.0 - m), vec2(1.0 - m + s), loc));
      return a.x * a.y;
    }

    // traffic bands: circles in world space around the planet, projected to ellipses; tiny moving lights
    vec3 stadt_bands(vec2 p, float d, float kV, float sd) {
      vec3 acc = vec3(0.0);
      float px = 1.0 / max(vPx, 1.0);
      for (int i = 0; i < 4; i++) {
        float fi = float(i);
        float on = smoothstep(fi * 0.22, fi * 0.22 + 0.14, kV);
        if (on <= 0.0) continue;
        vec3 h = hash33(vec3(fi * 3.7 + 1.0, sd, 5.0));
        vec3 nw = normalize(vec3((h.x - 0.5) * 1.1, 1.0, (h.y - 0.5) * 1.1));
        vec3 nv = mat3(viewMatrix) * nw;
        float R = 1.2 + fi * 0.19 + h.z * 0.1;
        vec2 u = length(nv.xy) > 1e-3 ? normalize(vec2(-nv.y, nv.x)) : vec2(1.0, 0.0);
        vec2 v2 = vec2(-u.y, u.x);
        vec3 V3 = cross(nv, vec3(u, 0.0));
        float B = R * dot(V3.xy, v2);
        B = B < 0.0 ? min(B, -0.015) : max(B, 0.015);
        vec2 pr = vec2(dot(p, u), dot(p, v2));
        vec2 e2 = pr / vec2(R, B);
        float e = length(e2);
        vec2 gr = vec2(pr.x / (R * R), pr.y / (B * B)) / max(e, 1e-4);
        float dist = abs(e - 1.0) / max(length(gr), 1e-4);
        if (dist > 0.05) continue;
        float behind = step(e2.y * V3.z, 0.0) * (1.0 - smoothstep(0.985, 1.005, d));
        float t = atan(e2.y, e2.x);
        float N = floor(110.0 + 80.0 * h.x);
        float dir = h.y > 0.5 ? 1.0 : -1.0;
        float k = t / stadt_PI2 * N - uTime * (0.35 + 0.4 * h.z) * dir;
        float sp = stadt_PI2 * length(vec2(R * sin(t), B * cos(t))) / N;
        float kc = floor(k + 0.5);
        float res = smoothstep(2.0, 5.0, sp / px);
        float pres = mix(0.6, step(0.4, hash21(vec2(kc, fi * 17.0 + sd))), res);
        float lights = stadt_line(abs(k - kc) * sp, 0.0035, px, sp) * pres;
        float stream = stadt_line(dist, 0.0015, px, 1.0);
        float core = stadt_line(dist, 0.0035, px, 1.0);
        vec3 lc = mix(vec3(1.0, 0.96, 0.88), vPal2, 0.35 + 0.5 * h.x);
        acc += lc * (0.22 * stream + 1.3 * core * lights) * (1.0 - behind) * on;
      }
      return acc * (1.0 - smoothstep(uGlow * 0.6, uGlow, d));
    }

    vec4 planet_stadt(vec2 p, float d, vec3 n, float cover) {
      float sd = vSeed * 91.7;
      float kL = vLook.y, kA = vLook.z, kV = vLook.w;
      vec3 air = mix(vec3(0.8, 0.72, 0.62), vPal2, 0.2);
      vec3 col = vec3(0.0);
      if (cover > 0.0) {
        float spd = 0.02;
        vec3 q = planetFrame(n, spd);
        vec3 sb = planetFrame(vL, spd);                      // sun in the body frame
        float l = dot(n, vL);
        float pxs = 1.0 / (max(vPx, 1.0) * max(n.z, 0.2));   // one pixel on the surface, in planet radii

        // --- centres: ring roads and radial axes in geodesic polar coordinates
        float cen = 0.0, axes = 0.0, core = 0.0;
        for (int i = 0; i < 7; i++) {
          float fi = float(i);
          vec3 h = hash33(vec3(fi * 7.3 + 0.5, sd, fi + 3.1));
          vec3 c = normalize(h * 2.0 - 1.0 + 1e-3);
          float big = (0.45 + 0.55 * fract(h.x * 7.1 + h.y)) * (i < 4 ? 1.0 : 0.55);
          float g = acos(clamp(dot(q, c), -1.0, 1.0));
          float R = 0.4 + 0.4 * big;
          cen += exp(-g * g / (R * R * 0.3)) * big;
          core += exp(-g * g / (0.003 + 0.008 * big)) * big;
          if (g < R * 1.6) {
            vec3 t1 = normalize(cross(c, abs(c.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
            vec3 t2 = cross(c, t1);
            float nr = 4.0 + 3.0 * h.y;                        // ring roads, spacing grows outwards
            float u = sqrt(g / R) * nr;
            float dudg = nr / (2.0 * sqrt(max(g, 1e-3) * R));
            float ring = stadt_line(abs(u - floor(u + 0.5)) / dudg, 0.0052, pxs, 1.0 / dudg) * smoothstep(R, R * 0.7, g);
            float m = floor(6.0 + 7.0 * h.z);                  // radial axes, slightly curved
            float az = atan(dot(q, t2), dot(q, t1)) + 0.16 * sin(g * 9.0 + fi * 2.0);
            float spR = max(sin(g), 1e-4) * stadt_PI2 / m;
            float daz = abs(fract(az * m / stadt_PI2 + 0.5) - 0.5) * spR;
            float rad = stadt_line(daz, 0.0035, pxs, spR) * smoothstep(R * 1.6, R * 0.8, g);
            axes = max(axes, max(ring, rad) * (0.55 + 0.45 * big));
          }
        }
        cen = clamp(cen, 0.0, 1.5);

        // --- cube-face coordinates for the street grid
        vec3 a = abs(q);
        vec3 stv = sb - q * dot(sb, q);                        // sun direction along the ground
        vec2 uv; vec2 su; float fc;
        if (a.x >= a.y && a.x >= a.z) { uv = q.yz / a.x; su = stv.yz; fc = 1.0 + sign(q.x); }
        else if (a.y >= a.z) { uv = q.xz / a.y; su = stv.xz; fc = 4.0 + sign(q.y); }
        else { uv = q.xy / a.z; su = stv.xy; fc = 7.0 + sign(q.z); }
        float adom = max(a.x, max(a.y, a.z));
        float pxu = pxs / (adom * adom);
        float fsd = sd + fc * 13.7;
        float nD = pfbm(q * 3.0 + sd, min(planetOctaves(3.0), 5.0));
        float nU = pfbm(q * 7.0 + sd + 40.0, min(planetOctaves(7.0), 4.0));
        uv += (vec2(nD, nU) - 0.5) * 0.07;                                          // streets bend a little

        float f1 = 2.5;
        vec2 c1, l1, c2, l2, c3, l3;
        float st1 = stadt_grid(uv, f1, 0.009, 0.8, pxu, fsd, c1, l1);               // main roads between districts
        float hr = hash21(c1 + fsd + 3.0);
        float ang = (hr - 0.5) * 1.5 * step(0.4, hr);                               // some districts turned
        float ca = cos(ang), sa = sin(ang);
        mat2 R2 = mat2(ca, sa, -sa, ca);
        vec2 dc = (c1 + 0.5) / f1;
        vec2 uvr = R2 * (uv - dc) + dc;
        vec2 sur = R2 * su;
        float st2 = stadt_grid(uvr, f1 * 4.0, 0.0038, 0.85, pxu, fsd + 5.0, c2, l2); // quarters
        float st3 = stadt_grid(uvr, f1 * 16.0, 0.0014, 0.75, pxu, fsd + 9.0, c3, l3); // blocks
        float fade1 = smoothstep(1.5, 4.0, (1.0 / f1) / pxu);
        float fade2 = smoothstep(1.5, 4.0, (0.25 / f1) / pxu);
        float fade3 = smoothstep(2.0, 6.0, (0.0625 / f1) / pxu);

        // buildings inside a block
        float hb = hash21(c3 + fsd + 1.0);
        hb = pow(hb, mix(3.0, 0.8, clamp(cen, 0.0, 1.0)));                          // towers near the centres
        float kb = floor(2.0 + 3.0 * hash21(c3 + fsd + 2.0));
        vec2 lbp = l3 * kb, cb = floor(lbp), lb = fract(lbp);
        float hbld = hash21(cb + c3 * 7.0 + fsd + 4.0) * (0.3 + 0.7 * hb);
        float mg = 0.08 + 0.12 * hash21(cb + c3 * 3.0 + fsd + 6.0);
        float cellB = 0.0625 / (f1 * kb);
        float fadeB = smoothstep(3.0, 7.0, cellB / pxu);
        float soft = clamp(pxu / cellB, 0.03, 0.5);
        float foot = stadt_foot(lb, mg, soft);
        float lc = max(l, 0.0);
        float slope = clamp(sqrt(max(1.0 - lc * lc, 0.0)) / max(lc, 0.06), 0.0, 4.0);
        float slen = hbld * 0.4 * slope;
        vec2 sdir = sur / max(length(sur), 1e-5);
        float shd = max(stadt_foot(lb + sdir * slen * 0.5, mg, soft), stadt_foot(lb + sdir * slen, mg, soft)) * (1.0 - foot);

        // --- day side: metallic grey
        vec3 tint = 1.0 + (hash33(vec3(sd, 1.0, 2.0)) - 0.5) * 0.12;
        vec3 base = vPal1 * tint * (0.5 + 0.95 * nD) * (0.9 + 0.2 * min(cen, 1.0));
        base *= mix(1.0, 0.92 + 0.16 * hash21(c1 + fsd + 8.0), fade1);
        base *= mix(1.0, 0.93 + 0.14 * hash21(c2 + fsd + 12.0), fade2);
        vec3 roof = base * mix(1.0, 0.8 + 0.4 * hb, fade3) * mix(1.0, 0.72 + 0.55 * hbld, fadeB);
        vec3 ground = base * 0.6;
        vec3 asph = base * 0.62;
        float street = 1.0 - (1.0 - st1 * 0.8) * (1.0 - st2 * 0.7) * (1.0 - st3 * 0.8);
        vec3 alb = mix(roof, ground, (1.0 - foot) * fadeB);
        alb = mix(alb, asph, street);
        alb = mix(alb, asph * 1.15, axes * kA * 0.8);
        alb *= 1.0 - 0.6 * shd * fadeB;
        alb *= mix(1.0 - 0.1 * clamp(slope * 0.5, 0.0, 1.0) * hb, 1.0, fadeB);     // unresolved towers: mean shadow
        float roofK = (1.0 - street) * mix(1.0, foot * (0.4 + hbld * 1.4), fadeB);
        col = planetShade(alb, n, 0.12);
        col += (vPal1 * 0.5 + 0.5) * (planetSpec(n, 40.0) * 0.3 * roofK + planetSpec(n, 6.0) * 0.05);

        // --- smog layer, drifts a little faster than the ground
        vec3 q2 = planetFrame(n, spd * 1.7);
        float sm = pfbm(q2 * 4.0 + sd + 20.0, min(planetOctaves(4.0), 4.0));
        float smog = smoothstep(0.48, 0.78, sm) * 0.4;
        vec3 smogCol = mix(vPal1, vec3(0.78, 0.7, 0.6), 0.6);
        col = mix(col * (1.0 - smog * 0.3), planetShade(smogCol, n, 0.15), smog);

        // --- night side: warm light network
        float dens = (0.12 + cen) * mix(0.3, 1.0, smoothstep(0.3, 0.62, nU + cen * 0.2));
        dens *= mix(1.0, 0.45 + 1.1 * hash21(c2 + fsd + 11.0), fade2);
        float lit = step(0.45, hash21(cb + c3 * 5.0 + fsd + 9.0));
        float Lnet = st1 * 0.9 + st2 * 0.65 + st3 * 0.45 + axes * kA * 1.8;
        float Lwin = 0.3 * mix(0.3, lit * foot, fadeB);
        float L = dens * (0.14 + Lnet * 0.8 + Lwin * 1.5) + core * 1.4 + cen * cen * 0.22;
        float nk = smoothstep(0.12, -0.25, l);
        vec3 lightCol = mix(vPal2, vec3(1.0, 0.96, 0.88), clamp(core + cen * 0.25, 0.0, 1.0) * 0.6);
        col += lightCol * L * nk * kL * 1.5 * (1.0 - smog * 0.45);
        col += lightCol * smog * (0.06 + cen * 0.12) * nk * kL;                    // smog lit from below
      }
      vec4 r = planetFinish(col, air, 0.35, p, d, n, cover);
      r.rgb += stadt_bands(p, d, kV, sd);
      return r;
    }`,
};
