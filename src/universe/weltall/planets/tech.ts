// Planet type "Tech-Planet": a machine world built like a circuit board (contract: types.ts).
// Layers: cube-sphere chart → machine plates (cube faces) → districts → blocks (rect or hex) → lots → close up
// Manhattan traces with solder pads. Day: weathered metal panels, gloss on single plates. Night: cyan traces and
// plate seams, a few amber work lights. Thin cool air, sparse haze clouds, one or two real 3D orbital rings with
// station lights (hidden behind the planet, shadowed by it, casting a shadow on the surface).
import type { PlanetType } from './types.ts';

export const tech: PlanetType = {
  id: 'tech', name: 'Tech-Planet',
  description: 'Maschinenwelt wie eine Platine: Metallplatten, Leiterbahnen mit Lötpunkten, nachts cyanfarben leuchtend, Orbitalringe mit Stationen – für Produktion, CAD, Prototypen, Code.',
  nameEn: 'Tech planet',
  descriptionEn: 'Machine world like a circuit board: metal plates, traces with solder points glowing cyan at night, orbital rings with stations – for production, CAD, prototypes, code.',
  colors: ['#7a8698', '#3fe0ff'],
  params: [
    { name: 'lichter', hint: 'Leuchten der Leiterbahnen und Werklichter auf der Nachtseite, 0 dunkel … 1 hell und dicht', default: 0.6 },
    { name: 'raster', hint: 'Anteil der Fläche mit Leiterbahn-Raster, 0 kaum … 1 überall', default: 0.5 },
    { name: 'ringe', hint: 'Orbitalringe und Stationen, 0 keine … 0.5 ein Ring … 1 zwei dichte Ringe', default: 0.5 },
  ],
  glsl: /* glsl */ `
    const vec3 tech_AMBER = vec3(1.0, 0.62, 0.28);

    // cube-sphere chart: equal-angle coordinates 0..1 on one of six faces (the faces are the machine plates)
    vec3 tech_chart(vec3 q) {
      vec3 a = abs(q); vec2 uv; float f;
      if (a.x >= a.y && a.x >= a.z) { uv = q.zy / a.x; f = q.x > 0.0 ? 0.0 : 1.0; }
      else if (a.y >= a.z) { uv = q.xz / a.y; f = q.y > 0.0 ? 2.0 : 3.0; }
      else { uv = q.xy / a.z; f = q.z > 0.0 ? 4.0 : 5.0; }
      uv = atan(uv) * 1.2732395;
      return vec3(uv * 0.5 + 0.5, f);
    }
    float tech_hexd(vec2 p) { p = abs(p); return max(dot(p, vec2(0.5, 0.8660254)), p.x); }
    // line of half width w at edge distance e; fades to its mean coverage when the level is not resolvable (k)
    float tech_line(float e, float w, float px, float k, float mean) {
      return mix(mean, 1.0 - smoothstep(w - px * 0.5, w + px * 0.5, e), k);
    }
    // one Manhattan trace run with pads at both ends; coordinate along the run a, across b (cell units)
    vec2 tech_run(float a, float b, float lane, float sd, float pxc) {
      float ox = hash21(vec2(lane, sd)) * 6.0;
      float s = floor((a + ox) / 5.0);
      float h = hash21(vec2(s, lane + sd * 3.1));
      if (h > 0.42) return vec2(0.0);
      float x0 = s * 5.0 - ox + 0.5, x1 = x0 + 2.0 + floor(fract(h * 13.7) * 2.99);
      float dx = max(max(x0 - a, a - x1), 0.0);
      float line = 1.0 - smoothstep(0.11 - pxc * 0.5, 0.11 + pxc * 0.5, length(vec2(dx, b)));
      float pd = min(length(vec2(a - x0, b)), length(vec2(a - x1, b)));
      float pad = (1.0 - smoothstep(0.30 - pxc * 0.5, 0.30 + pxc * 0.5, pd)) * mix(1.0, 0.35, 1.0 - smoothstep(0.1 - pxc * 0.5, 0.1 + pxc * 0.5, pd));
      return vec2(line, pad);
    }
    // ring plane hit (orthographic along view z): world normal Nw → point P in view space on the plane
    vec3 tech_ringP(vec2 p, vec3 N) {
      float nz = (N.z < 0.0 ? -1.0 : 1.0) * max(abs(N.z), 0.002);
      return vec3(p, -(N.x * p.x + N.y * p.y) / nz);
    }
    float tech_ringShadow(vec3 n, vec3 N, float R, float W) {
      float den = dot(N, vL);
      den = (den < 0.0 ? -1.0 : 1.0) * max(abs(den), 0.002);
      float t = -dot(N, n) / den;
      float s = length(n + t * vL) - R;
      return t > 0.0 ? 1.0 - smoothstep(W * 0.7, W * 1.3, abs(s)) : 0.0;
    }
    // orbital ring with station lights: rgb premultiplied, a = band coverage (both already hidden behind the disc)
    vec4 tech_ring(vec2 p, float cover, vec3 Nw, float R, float W, float rot, float dens, float seed) {
      vec3 N = normalize(mat3(viewMatrix) * Nw);
      vec3 P = tech_ringP(p, N);
      float r = length(P), s = r - R, aa = max(fwidth(r), 1e-4);
      float band = clamp((min(s + aa * 0.5, W) - max(s - aa * 0.5, -W)) / aa, 0.0, 1.0);
      float tone = mix(0.8, 0.62 + 0.38 * smoothstep(-0.3, 0.3, cos(s / W * 7.0 + seed * 9.0)), clamp(W * vPx / 5.0, 0.0, 1.0));
      float vis = mix(1.0 - cover, 1.0, step(0.0, P.z));
      float sl = dot(P, vL);
      float sh = sl < 0.0 ? smoothstep(0.95, 1.05, length(P - sl * vL)) : 1.0;
      vec3 alb = mix(vec3(0.55, 0.6, 0.68), vPal1, 0.4);
      // lit by the sun on its faces plus light scattered along the thin structure (never fully black on the day side)
      float sunK = (0.25 + 0.75 * abs(dot(N, vL))) * sh;
      vec3 col = alb * (0.04 + 0.95 * sunK) * tone * band;
      vec3 Pw = P * mat3(viewMatrix);
      vec3 e1 = normalize(cross(Nw, vec3(1.0, 0.0, 0.0))), e2 = cross(Nw, e1);
      float ang = atan(dot(Pw, e2), dot(Pw, e1)) - rot;
      float M = 28.0, sec = floor(ang / 6.2831853 * M);
      float hs = hash21(vec2(sec, seed * 71.0));
      float th = (sec + 0.5) / M * 6.2831853 + rot;
      vec3 S = R * (cos(th) * e1 + sin(th) * e2), dv = Pw - S;
      float rs = max(0.016, 1.3 / max(vPx, 1.0));
      float st = exp(-dot(dv, dv) / (rs * rs)) * step(hs, dens) * (0.55 + 0.45 * fract(hs * 5.3));
      vec3 lc = mix(tech_AMBER, mix(vPal2, vec3(1.0), 0.5), step(0.4, fract(hs * 7.3)));
      col += lc * st * 1.5 * mix(0.5, 1.0, smoothstep(6.0, 30.0, vPx));
      return vec4(col, band) * vis;
    }

    vec4 planet_tech(vec2 p, float d, vec3 n, float cover) {
      float lichter = vLook.y, raster = vLook.z, ringe = vLook.w;
      float l = dot(n, vL);
      vec3 q = planetFrame(n, 0.02);
      float px = max(length(fwidth(q)) * 0.64, 1e-5);          // one screen pixel in chart units

      // rings: world normals near the planet's equator plane (axis = body y, see planetFrame)
      float tilt = (vSeed - 0.5) * 0.8;
      vec3 axis = vec3(0.0, cos(tilt), -sin(tilt));
      vec3 hr = hash33(vec3(vSeed * 113.0, 5.0, 9.0));
      vec3 Nw1 = normalize(axis + vec3(0.3 * (hr.x - 0.5), 0.0, 0.3 * (hr.y - 0.5)));
      vec3 Nw2 = normalize(axis + vec3(0.9 * (hr.y - 0.5), 0.0, 0.9 * (0.5 - hr.z)));
      float R1 = 1.55 + 0.15 * hr.z, R2 = 2.0 + 0.2 * hr.x;
      float k1r = smoothstep(0.02, 0.25, ringe), k2r = smoothstep(0.5, 0.8, ringe);

      vec4 c = vec4(0.0);
      if (cover > 0.0) {
        vec3 ch = tech_chart(q);
        vec2 t = ch.xy;
        float sd = ch.z * 7.13 + vSeed * 91.7;

        float popR = pfbm(q * 2.3 + vSeed * 13.0, min(planetOctaves(2.3), 4.0));
        float built = smoothstep(0.38, 0.6, popR), core = smoothstep(0.55, 0.75, popR);

        // districts
        float N1 = 3.0 + floor(vSeed * 2.99), c1 = 1.0 / N1;
        vec2 g1 = t * N1, i1 = floor(g1), f1 = fract(g1), m1 = min(f1, 1.0 - f1);
        vec3 h1 = hash33(vec3(i1, sd));
        float hx = hash31(vec3(i1, sd + 4.1));
        float k1 = smoothstep(1.5, 5.0, c1 / px), w1 = c1 * 0.028;
        float s1 = tech_line(min(m1.x, m1.y) * c1, w1, px, k1, 1.0 - pow(1.0 - 2.0 * w1 / c1, 2.0));

        // blocks: rectangular or hexagonal machine halls
        bool hexD = hx < 0.25;
        vec2 i2, f2, cc;
        float e2, c2, hd = 0.0;
        if (hexD) {
          float hn = 3.0 + floor(h1.x * 2.99);
          vec2 u = f1 * hn;
          const vec2 hs = vec2(1.0, 1.7320508);
          vec4 hc = floor(vec4(u, u - vec2(0.5, 0.8660254)) / hs.xyxy) + 0.5;
          vec2 ha = u - hc.xy * hs, hb = u - (hc.zw + 0.5) * hs;
          bool A = dot(ha, ha) < dot(hb, hb);
          vec2 hl = A ? ha : hb;
          i2 = A ? hc.xy : hc.zw + 9.43;
          hd = tech_hexd(hl);
          c2 = c1 / hn; cc = vec2(c2); e2 = (0.5 - hd) * c2; f2 = hl + 0.5;
        } else {
          vec2 n2 = 2.0 + floor(h1.xy * 3.99), g2 = f1 * n2;
          i2 = floor(g2); f2 = fract(g2); cc = c1 / n2;
          vec2 m2 = min(f2, 1.0 - f2) * cc;
          e2 = min(m2.x, m2.y); c2 = min(cc.x, cc.y);
        }
        vec3 h2 = hash33(vec3(i2 + i1 * 17.0, sd + 1.3));
        float k2 = smoothstep(1.5, 5.0, c2 / px), w2 = c2 * 0.06;
        float s2 = tech_line(e2, w2, px, k2, min(4.0 * w2 / c2, 1.0));

        // lots (in hex halls: a courtyard ring instead)
        vec3 h3; float c3, s3;
        if (hexD) {
          h3 = h2; c3 = c2;
          float w3 = c2 * 0.03;
          s3 = tech_line(abs(hd - 0.27) * c2, w3, px, k2, 0.2);
        } else {
          vec2 n3 = 1.0 + floor(h2.xy * 2.99), g3 = f2 * n3, i3 = floor(g3), f3 = fract(g3);
          vec2 cc3 = cc / n3, m3 = min(f3, 1.0 - f3) * cc3;
          c3 = min(cc3.x, cc3.y);
          h3 = hash33(vec3(i3 + i2 * 5.0 + i1 * 37.0, sd + 2.7));
          float k3a = smoothstep(1.5, 5.0, c3 / px), w3 = c3 * 0.07;
          s3 = tech_line(min(m3.x, m3.y), w3, px, k3a, min(4.0 * w3 / c3, 1.0)) * built;
        }
        float k3 = smoothstep(1.5, 5.0, c3 / px);
        float hq = hash31(h3 * 91.0 + 3.3), hg = fract(hq * 17.3), hw = fract(hq * 41.7);

        // circuit traces in some lots (Manhattan runs + solder pads), resolvable only from close up
        float circ = mix(raster * 0.75, step(hq, raster * 0.75), k3);
        float T = 150.0, kT = smoothstep(2.0, 5.0, (1.0 / T) / px);
        float tr = 0.0, pad = 0.0;
        if (kT > 0.0 && circ > 0.0) {
          vec2 gT = t * T, fT = fract(gT) - 0.5;
          float pxc = px * T;
          vec2 rh = tech_run(gT.x, fT.y, floor(gT.y), sd, pxc);
          vec2 rv = tech_run(gT.y, fT.x, floor(gT.x) + 517.0, sd + 2.0, pxc);
          tr = max(rh.x, rv.x); pad = max(rh.y, rv.y);
        }
        float trace = circ * mix(0.11, max(tr, pad), kT);
        float padG = circ * mix(0.03, pad, kT);

        // day albedo: metal plates and concrete halls, weathered
        float tone = mix(0.7, 0.55 + 0.3 * h1.z, k1) * mix(1.0, 0.8 + 0.4 * h2.z, k2) * mix(1.0, 0.86 + 0.28 * h3.z, k3);
        vec3 alb = vPal1 * tone;
        alb = mix(alb, alb * vec3(1.1, 0.98, 0.86), 0.45 * k2 * step(0.75, h2.y));
        alb = mix(alb, alb * (0.75 + 0.5 * vPal2), 0.3 * k2 * step(h2.y, 0.18));
        float wth = pfbm(q * 22.0 + vSeed * 31.0, min(planetOctaves(22.0), 5.0));
        alb *= (0.75 + 0.5 * wth) * mix(0.82, 1.0, built);
        alb *= (1.0 - 0.6 * s1) * (1.0 - 0.45 * max(s2, s3));
        alb = mix(alb, vPal1 * 1.45 + 0.05, trace * 0.55);

        float rsh = 1.0 - 0.75 * (tech_ringShadow(n, normalize(mat3(viewMatrix) * Nw1), R1, 0.05) * k1r
                                + tech_ringShadow(n, normalize(mat3(viewMatrix) * Nw2), R2, 0.03) * k2r);
        rsh = max(rsh, 0.2);
        float gloss = mix(0.16, step(0.84, hg), k3);
        vec3 col = planetShade(alb, n, 0.12) * rsh;
        vec3 spec = vec3(0.85, 0.92, 1.0) * (planetSpec(n, 80.0) * 0.9 * gloss + planetSpec(n, 10.0) * 0.05) * rsh;

        // night: cyan plate seams and traces, dim cyan streets, a few amber work lights (not a city)
        float vis = 1.0 - smoothstep(-0.12, 0.28, l);
        float work = mix(0.12 * built * (0.3 + core), step(hw, 0.12 * built * (0.3 + core)), k3);
        vec3 cy = vPal2;
        float cyan = s1 * 0.8 + s2 * built * 0.22 + s3 * 0.1 + trace * 1.1 + padG * 0.8;
        vec3 em = cy * cyan * (0.35 + 0.65 * raster) + tech_AMBER * work * 0.45 * (0.6 + 0.8 * h3.y);
        em *= lichter * 1.6 * vis * (0.6 + 0.6 * popR);

        // thin haze clouds, drifting a little faster than the ground, shading it slightly
        vec3 qc = planetFrame(n, 0.032);
        float oc = min(planetOctaves(3.1), 5.0);
        float cl = smoothstep(0.56, 0.8, pfbm(qc * 3.1 + vSeed * 7.0, oc)) * 0.5;
        vec3 Lb = planetFrame(vL, 0.032);
        float cs = smoothstep(0.56, 0.8, pfbm((qc + Lb * 0.02) * 3.1 + vSeed * 7.0, min(oc, 3.0))) * 0.5;
        vec3 cloudC = planetShade(mix(vec3(0.78, 0.82, 0.88), vPal2, 0.08), n, 0.15) * rsh;
        col = (col + spec) * (1.0 - 0.45 * cs) + em * (1.0 - 0.6 * cl);
        col = mix(col, cloudC + em * 0.15, cl);

        c = planetFinish(col, mix(vec3(0.55, 0.72, 0.98), vPal2, 0.25), 0.32, p, d, n, cover);
      } else {
        c = planetFinish(vec3(0.0), mix(vec3(0.55, 0.72, 0.98), vPal2, 0.25), 0.32, p, d, n, cover);
      }

      // orbital rings over everything (the hidden back half is removed inside tech_ring)
      if (k1r > 0.0) {
        vec4 r1 = tech_ring(p, cover, Nw1, R1, 0.05, uTime * 0.02, 0.25 + 0.55 * ringe, vSeed);
        float a = r1.a * 0.85 * k1r;
        c = vec4(c.rgb * (1.0 - a) + r1.rgb * k1r, max(c.a, a));
      }
      if (k2r > 0.0) {
        vec4 r2 = tech_ring(p, cover, Nw2, R2, 0.03, -uTime * 0.014, 0.2 + 0.6 * ringe, vSeed + 0.37);
        float a = r2.a * 0.8 * k2r;
        c = vec4(c.rgb * (1.0 - a) + r2.rgb * k2r, max(c.a, a));
      }
      return c;
    }`,
};
