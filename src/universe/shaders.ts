// Shader frames of the universe. Everything on screen is drawn by these four programs; a world (worlds.ts) only
// supplies the functions worldBackground / worldBody / worldHaze that are pasted into the frames.

export const NOISE = /* glsl */ `
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash31(vec3 p3) { p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
vec3 hash33(vec3 p3) { p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yxx) * p3.zyx); }
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float noise3(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash31(i), hash31(i + vec3(1.0, 0.0, 0.0)), f.x), mix(hash31(i + vec3(0.0, 1.0, 0.0)), hash31(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(hash31(i + vec3(0.0, 0.0, 1.0)), hash31(i + vec3(1.0, 0.0, 1.0)), f.x), mix(hash31(i + vec3(0.0, 1.0, 1.0)), hash31(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
}
// octaves are rotated against each other, otherwise the grid of the value noise shows through
const mat2 ROT2 = mat2(0.8, 0.6, -0.6, 0.8);
const mat3 ROT3 = mat3(0.0, 0.8, 0.6, -0.8, 0.36, -0.48, -0.6, -0.48, 0.64);
float fbm2(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise2(p); p = ROT2 * p * 2.03 + vec2(13.1, 7.7); a *= 0.5; } return s; }
float fbm3(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * noise3(p); p = ROT3 * p * 2.02 + vec3(13.1, 7.7, 3.3); a *= 0.5; } return s; }
// scattered points on the sky sphere (stars, marine snow …): one possible point per cell of a 3D grid
float specks(vec3 rd, float scale, float density) {
  vec3 q = ROT3 * rd * scale + scale * 0.37, id = floor(q), f = fract(q) - 0.5;
  vec3 h = hash33(id);
  float d = length(f - (hash33(id + 17.0) - 0.5) * 0.8);
  return (1.0 - smoothstep(0.0, 0.09 * (0.4 + h.y), d)) * step(1.0 - density, h.x);
}
`;

export const BG_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

export const bgFrag = (world: string) => /* glsl */ `
uniform vec2 uRes; uniform float uTime, uWarp, uTan, uNebK, uStarStyle, uArtGrade, uArtGas, uArtHalf, uArtAngle; uniform sampler2D uArtMap; uniform vec2 uArtCentre; uniform vec3 uRight, uUp, uFwd, uCam, uBgA, uBgB, uBgC;
uniform sampler2D uNeb, uFar, uFar2, uHoleTex; uniform vec2 uNebOff, uNebSpan, uFarSize, uFarSize2, uHoleSize; uniform float uFarK, uFarK2; uniform vec3 uFarDir, uFarDir2;
uniform sampler2D uVol; uniform float uVolK; uniform vec3 uVolC; uniform vec2 uVolR, uVolS; uniform vec3 uVolP;
uniform vec3 uHole, uHoleAxis; uniform vec2 uHoleR; uniform vec2 uCentreHole;
varying vec2 vUv;
${NOISE}
${world}
// A backdrop as a 3D gas cloud (worlds.ts → Backdrop.volume, built by weltall/volume.ts): a shell [uVolR] around
// the middle of the region uVolC, mapped like the picture (u, v around +x) times depth w. The atlas uVol holds
// uVolP.x × uVolP.y slices of uVolP.z², glow in the upper rows, dust in the next, the cloud as seen from the middle in
// a last strip (volume.ts); uVolS scales dust and glow.
vec2 gasUV(vec3 p) {                                                // u, v of the picture (v from the top) at p
  vec3 n = normalize(p - uVolC);
  float az = atan(n.z, n.x) / 6.28318 + 0.5, el = asin(clamp(n.y, -1.0, 1.0)) / 3.14159;
  return vec2(0.5 + (az - 0.5) / uNebSpan.x, 0.5 - el * 1.03 / uNebSpan.y);
}
vec4 gasAt(vec3 p) {
  vec3 q = p - uVolC; float d = length(q);
  float w = (d - uVolR.x) / (uVolR.y - uVolR.x);
  if (w <= 0.0 || w >= 1.0) return vec4(0.0);
  vec3 n = q / d;
  float az = atan(n.z, n.x) / 6.28318 + 0.5, el = asin(clamp(n.y, -1.0, 1.0)) / 3.14159;
  vec2 pu = vec2(0.5 + (az - 0.5) / uNebSpan.x, 0.5 - el * 1.03 / uNebSpan.y);      // v from the top, as in the photo
  vec2 e2 = min(pu, 1.0 - pu);
  if (min(e2.x, e2.y) <= 0.0 || abs(az - 0.5) > 0.25) return vec4(0.0);
  float edge = smoothstep(0.0, 0.08, min(e2.x, e2.y)) * smoothstep(0.0, 0.12, min(w, 1.0 - w));
  float S = uVolP.x * uVolP.y, f = clamp(w * S - 0.5, 0.0, S - 1.0), k0 = floor(f), k1 = min(k0 + 1.0, S - 1.0), fk = f - k0;
  vec2 inTile = clamp(pu * uVolP.z, vec2(0.5), vec2(uVolP.z - 0.5)) / uVolP.z;
  vec2 t0 = vec2(mod(k0, uVolP.x), floor(k0 / uVolP.x)), t1 = vec2(mod(k1, uVolP.x), floor(k1 / uVolP.x));
  vec2 sz = vec2(uVolP.x, uVolP.y * 2.0 + 1.0), a0 = (t0 + inTile) / sz, a1 = (t1 + inTile) / sz, dy = vec2(0.0, uVolP.y / sz.y);
  vec3 glow = mix(textureLod(uVol, vec2(a0.x, 1.0 - a0.y), 0.0).rgb, textureLod(uVol, vec2(a1.x, 1.0 - a1.y), 0.0).rgb, fk);
  float dust = mix(textureLod(uVol, vec2(a0.x, 1.0 - a0.y - dy.y), 0.0).r, textureLod(uVol, vec2(a1.x, 1.0 - a1.y - dy.y), 0.0).r, fk);
  return vec4(glow * uVolS.y, dust * dust * uVolS.x) * edge;
}
// another Mind as a far galaxy (worlds.ts → far): where direction rd falls on its picture (flat in the sky around dir,
// size = width, height in tangent units); z = 0 outside
vec3 farUV(vec3 rd, vec3 dir, vec2 size) {
  float fd = dot(rd, dir);
  if (fd <= 0.0) return vec3(0.0);
  vec3 fr = normalize(cross(dir, abs(dir.y) > 0.99 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0))), fu = cross(fr, dir);
  vec2 fp = vec2(dot(rd, fr), dot(rd, fu)) / fd / size + 0.5, fe = min(fp, 1.0 - fp);
  return vec3(fp, min(fe.x, fe.y) > 0.0 ? smoothstep(0.0, 0.25, min(fe.x, fe.y)) : 0.0);
}
void main() {
  vec2 uv = vUv * vec2(uRes.x / uRes.y, 1.0);
  vec3 rd = normalize(uFwd + (uRight * uv.x + uUp * uv.y) * uTan);
  // A local, bounded lens approximation for the central black hole.
  // Only the background ray bends; labelled foreground bodies stay navigable.
  if(uCentreHole.y>0.001){
    vec3 toCentre=-uCam;float tC=dot(toCentre,rd);
    if(tC>uCentreHole.x*2.0){
      vec3 off=rd*tC-toCentre;float r=length(off)/uCentreHole.x;
      if(r>0.85&&r<8.5){
        float bend=uCentreHole.y*1.8/max(r,0.85)*(1.0-smoothstep(4.5,8.5,r));
        rd=normalize(rd-off/max(length(off),0.0001)*bend*uCentreHole.x/tC);
      }
    }
  }
  // a wormhole to another Mind's galaxy beside its contact (main.ts → Hole): uHole = middle, uHoleR = radius and
  // strength. It is a sphere that lenses: light passing it is bent around it (the sky behind is pushed outwards and
  // shows a second, mirrored image in a thin ring at its edge); through it one looks into the other side.
  float hb = 99.0, tHole = 1e9; vec2 hp = vec2(0.0); vec3 rd0 = rd;
  if (uHoleR.y > 0.002) {
    vec3 toH = uHole - uCam; float tH = dot(toH, rd);
    if (tH > uHoleR.x * 0.5) {
      tHole = tH;
      vec3 dv = rd * tH - toH; float dl = max(length(dv), 1e-4);
      hb = dl / uHoleR.x; hp = vec2(dot(dv, uRight), dot(dv, uUp)) / uHoleR.x;
      float bend = hb > 1.0 ? 1.6 / hb : 3.2 * (1.0 - hb) + 1.6;   // inside the edge: light bent right round it
      rd = normalize(rd - dv / dl * uHoleR.y * bend * uHoleR.x / tH);
    }
  }
  vec3 c = worldBackground(rd, uv, uWarp), sky = c;
  if (uNebK > 0.002) {
    // Inside a region with its own picture (worlds.ts → backdrops): the photograph surrounds the camera. A wide one
    // (uNebSpan = 1, 1) spans the full turn once, the two ends blended into each other so there is no seam; a smaller
    // one covers uNebSpan of the turn and of top-to-bottom around the direction +x and fades out at its edges into
    // the sky. It shifts slightly with the camera (parallax), with a second, closer veil of its bright parts.
    float az = atan(rd.z, rd.x) / 6.28318 + 0.5, el = asin(clamp(rd.y, -1.0, 1.0)) / 3.14159;
    bool full = uNebSpan.x > 0.999;
    vec2 nuv = vec2(0.5 + (az - 0.5) / uNebSpan.x, 0.5 + el * 1.03 / uNebSpan.y) + uNebOff;
    float u1 = full ? fract(nuv.x) : nuv.x, seam = full ? smoothstep(0.9, 1.0, u1) : 0.0, v1 = clamp(nuv.y, 0.002, 0.998);
    vec3 neb = mix(texture2D(uNeb, vec2(clamp(u1, 0.0, 1.0), v1)).rgb, texture2D(uNeb, vec2(1.0 - u1, v1)).rgb, seam);
    vec2 vuv = vec2(0.5 + (az - 0.5) / uNebSpan.x * (full ? 1.0 : 0.85) + (full ? 0.31 : 0.0), 0.5 + el * 0.8 / uNebSpan.y) + uNebOff * 3.5;
    float u2 = full ? fract(vuv.x) : vuv.x, seam2 = full ? smoothstep(0.9, 1.0, u2) : 0.0, v2 = clamp(vuv.y, 0.002, 0.998);
    vec3 veil = mix(texture2D(uNeb, vec2(clamp(u2, 0.0, 1.0), v2), 2.5).rgb, texture2D(uNeb, vec2(1.0 - u2, v2), 2.5).rgb, seam2);
    neb += veil * smoothstep(0.35, 0.8, dot(veil, vec3(0.33))) * 0.22;
    float inside = 1.0;
    if (full) neb *= 1.0 - 0.75 * smoothstep(0.38, 0.5, abs(el));  // the picture is pinched at the poles: let it fade there
    else {                                                            // a smaller picture: soft edge, nothing behind it
      vec2 e = min(nuv, 1.0 - nuv);
      inside = smoothstep(0.0, 0.07, min(e.x, e.y)) * step(0.0, cos((az - 0.5) * 6.28318));
    }
    c = mix(c, neb + c * 0.25, uNebK * inside * (1.0 - uWarp * 0.6));
    if (uVolK > 0.002) {
      // the cloud: marched front to back through the shell; the stars of the photo stay far behind it
      vec3 ro = uCam - uVolC; float b = dot(ro, rd), cc = dot(ro, ro) - uVolR.y * uVolR.y, h = b * b - cc;
      vec3 col = vec3(0.0); float T = 1.0, tW = 0.0, sW = 0.0;
      if (h > 0.0) {
        float t0 = max(0.0, -b - sqrt(h)), t1 = -b + sqrt(h), hi = b * b - dot(ro, ro) + uVolR.x * uVolR.x;
        if (hi > 0.0 && -b + sqrt(hi) > t0 && -b - sqrt(hi) < 0.0) t0 = -b + sqrt(hi);   // inside the hollow middle: start at its wall
        vec2 pe = gasUV(uCam + rd * t1), pn = gasUV(uCam + rd * t0);      // rays that miss the picture skip the march
        vec2 lo = min(pe, pn), hi2 = max(pe, pn);
        bool hits = lo.x < 1.1 && lo.y < 1.1 && hi2.x > -0.1 && hi2.y > -0.1 && dot(normalize(uCam + rd * t1 - uVolC).xz, vec2(1.0, 0.0)) > 0.0;
        if (t1 > t0 && hits) {
          const int N = 48;
          float dt = (t1 - t0) / float(N), dw = dt / (uVolR.y - uVolR.x), j = 0.5;
          for (int i = 0; i < N; i++) {
            float t = t0 + (float(i) + j) * dt;
            vec4 g = gasAt(uCam + rd * t);
            float a = 1.0 - exp(-g.a * dw), wt = T * (dot(g.rgb, vec3(0.33)) * dw + a);
            col += T * g.rgb * dw; T *= 1.0 - a; tW += t * wt; sW += wt;
            if (T < 0.01) break;
          }
        }
      }
      // the cloud is coarse (128² per slice): its fine structure and colour come from the photo, taken where the gas
      // that is seen sits and divided by the cloud as seen from the middle there – so from the middle of the region it
      // is exactly the photo, from elsewhere the photo moves, thins and thickens with the gas
      if (sW > 1e-4) {
        float tm = tW / sW; vec3 pm = uCam + rd * tm;
        vec2 pu = gasUV(pm), duv = vec2(clamp(pu.x, 0.0, 1.0), clamp(1.0 - pu.y, 0.002, 0.998));
        vec2 bt = vec2(clamp(pu.x * uVolP.z, 0.5, uVolP.z - 0.5) / uVolP.z / uVolP.x, (clamp(pu.y * uVolP.z, 0.5, uVolP.z - 0.5) / uVolP.z + uVolP.y * 2.0) / (uVolP.y * 2.0 + 1.0));
        vec3 base = textureLod(uVol, vec2(bt.x, 1.0 - bt.y), 0.0).rgb;
        // the level of the photo as seen from the middle (about 4000 pixels wide), one level softer per halving or
        // doubling of the distance to the gas: close up the photo is soft instead of grainy
        float lod0 = log2(4000.0 / (uNebSpan.x * 6.28318) * 2.0 * uTan / uRes.y), mag = length(pm - uVolC) / max(tm, 1e-3);
        vec3 ratio = clamp((textureLod(uNeb, duv, max(0.0, lod0 + abs(log2(mag)) * 1.2 + 0.3)).rgb + 0.04) / (base + 0.04), 0.2, 3.0);
        col *= mix(vec3(1.0), ratio, smoothstep(0.02, 0.1, dot(base, vec3(0.33))));   // the dark parts of the photo are mostly noise
      }
      c = mix(c, col + T * sky * 0.25, uVolK * (1.0 - uWarp * 0.6));
    }
  }
  // the galaxies of other Minds stay in the sky (their pictures on black, added on top; the black of a photo is not
  // quite black: subtract it)
  vec3 fa = farUV(rd, uFarDir, uFarSize), fb = farUV(rd, uFarDir2, uFarSize2);
  if (fa.z * uFarK > 0.002) c += max(texture2D(uFar, fa.xy).rgb - 0.05, 0.0) * 1.05 * fa.z * uFarK * (1.0 - uWarp * 0.6);
  if (fb.z * uFarK2 > 0.002) c += max(texture2D(uFar2, fb.xy).rgb - 0.05, 0.0) * 1.05 * fb.z * uFarK2 * (1.0 - uWarp * 0.6);
  if (hb < 1.0) {
    // the throat: the other side seen through a sphere – its galaxy in the middle, ever more of its dark sky towards
    // the edge (fish-eye), turning faster at the edge; in a thin outer band our own sky, bent right round
    float z = sqrt(max(0.0, 1.0 - hb * hb));
    float sw = 2.4 * hb * hb * hb + uTime * 0.05, cs = cos(sw), sn = sin(sw);
    vec2 q = mat2(cs, sn, -sn, cs) * hp * (0.95 + 1.8 * (1.0 - z) / (z + 0.2));
    vec2 fuv = 0.5 + vec2(q.x, q.y * uHoleSize.x / max(uHoleSize.y, 1e-4)) * 0.5, fe = min(fuv, 1.0 - fuv);
    vec3 other = texture2D(uHoleTex, clamp(fuv, 0.0, 1.0)).rgb * smoothstep(0.0, 0.12, min(fe.x, fe.y));
    vec2 sp = floor(q * 140.0);                                         // its sky: stars beyond the picture
    other += vec3(0.75, 0.82, 1.0) * step(0.975, hash21(sp)) * (0.3 + hash21(sp + 7.1)) * (1.0 - smoothstep(0.0, 0.12, min(fe.x, fe.y))) + vec3(0.006, 0.008, 0.02);
    other *= mix(vec3(1.0), vec3(0.65, 0.8, 1.25), pow(hb, 6.0));      // light from the edge comes blue-shifted
    // light falling in: spiral arms of light streaming towards the middle, faster the further in
    float arm = sin(atan(hp.y, hp.x) * 3.0 + log(max(1.0 - hb, 1e-3)) * 5.0 + uTime * 1.4);
    other += vec3(0.5, 0.68, 1.0) * smoothstep(0.55, 1.0, arm) * smoothstep(0.25, 0.8, hb) * 0.22;
    other *= 0.55 + 0.45 * smoothstep(0.85, 0.35, hb);                  // depth: darker towards the edge of the throat
    float edge = smoothstep(0.86, 0.97, hb);
    c = mix(c, other * 1.2, uHoleR.y * (1.0 - edge));
    c *= 1.0 - 0.55 * uHoleR.y * exp(-pow((hb - 0.86) / 0.025, 2.0));   // the dark line where the two meet
  }
  if (uHoleR.y > 0.002) {
    // the space around it, sucked in: a grid that is flat far off, opens into a funnel towards the wormhole (which
    // sits in its mouth) and behind it runs on as an ever thinner tube – height k R (1 - R / ρ) over the distance ρ
    // the tube points at the galaxy on the other side (uHoleAxis); x, y, z below are in the frame of that axis
    float R = uHoleR.x, Rm = R * 7.0;
    vec3 ax = -uHoleAxis, e1 = normalize(cross(ax, abs(ax.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0))), e2 = cross(ax, e1);
    vec3 oc = uCam - uHole, o = vec3(dot(oc, e1), dot(oc, ax), dot(oc, e2)), rdA = vec3(dot(rd0, e1), dot(rd0, ax), dot(rd0, e2));
    float bq = dot(o, rdA), dq = bq * bq - dot(o, o) + Rm * Rm * 1.4;
    if (dq > 0.0) {
      float t0 = max(-bq - sqrt(dq), 0.0), t1 = -bq + sqrt(dq), dt = (t1 - t0) / 40.0, fp = 0.0, tp = t0;
      vec3 grid = vec3(0.0);
      for (int i = 0; i <= 40; i++) {
        float t = t0 + dt * float(i);
        vec3 p = o + rdA * t; float rho = length(p.xz);
        float f = p.y - 1.3 * R * (1.0 - R / max(rho, R * 0.04));
        if (i > 0 && f * fp < 0.0 && rho > R * 0.06 && rho < Rm) {
          float th = tp + dt * fp / (fp - f); vec3 h = o + rdA * th; float hr = length(h.xz);
          float px = 2.0 * th * uTan / uRes.y * 1.3;                     // a line about one pixel wide
          float rr = hr > R ? (hr - R) / (R * 0.55) : -h.y / (R * 0.55);      // rings: evenly out on the sheet, evenly down the tube
          float ring = abs(fract(rr + 0.5) - 0.5) * R * 0.55 * (hr > R ? 1.0 : hr / R);
          float spoke = abs(fract(atan(h.z, h.x) * 24.0 / 6.28318 + 0.5) - 0.5) * 6.28318 / 24.0 * hr;
          float line = max(smoothstep(px * 1.8, 0.0, ring), smoothstep(px * 1.8, 0.0, spoke) * 0.8);
          float fade = smoothstep(Rm, Rm * 0.55, hr) * smoothstep(-Rm * 0.9, -R, h.y) * (hb < 1.0 && th > tHole ? 0.0 : 1.0);   // thins out down the tube
          grid += vec3(0.42, 0.62, 1.0) * line * fade;
        }
        fp = f; tp = t;
      }
      c += min(grid, vec3(1.2)) * 0.45 * uHoleR.y * (1.0 - uWarp * 0.7);
    }
  }
  if (hb < 1.4) c += vec3(0.62, 0.78, 1.0) * (exp(-pow((hb - 1.0) / 0.03, 2.0)) * 0.8 + exp(-pow((hb - 1.0) / 0.14, 2.0)) * 0.15) * uHoleR.y;   // the ring of light
  c += (hash21(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;
  gl_FragColor = vec4(max(c, 0.0), 1.0);
}
`;

// Bodies: one camera-facing quad per node. Far bodies keep a minimum size in pixels (marked ones a larger one),
// so belts stay visible as dust and blockers can be seen from far away. vLook / vPal1 / vPal2 carry the body's own
// look (World.look, e.g. the planet type in Weltall): x = type number (-1 = none), y z w = knobs 0..1, two colours.
export const BODY_VERT = /* glsl */ `
attribute vec3 iPos, iVel; attribute vec4 iA; attribute vec3 iColor; attribute vec4 iState; attribute vec4 iLook; attribute vec3 iPal1, iPal2;
uniform vec2 uRes; uniform float uGlow, uMinPx, uNear, uStarStyle, uWarp, uMotionScale; uniform mat4 uPrevVP;
varying float vStarTrail;
varying vec2 vP, vDir; varying vec3 vColor, vL, vPal1, vPal2; varying vec4 vLook; varying float vKind, vSeed, vPx, vFade, vBlock, vRun, vSel, vHover, vFore, vDist;
void main() {
  vLook = iLook; vPal1 = iPal1; vPal2 = iPal2; vStarTrail = 0.0;
  vec4 mv = viewMatrix * vec4(iPos, 1.0);
  vec3 vel = (viewMatrix * vec4(iVel, 0.0)).xyz;
  float across = length(vel.xy), sp = length(vel);
  vDir = across > 1e-5 ? vel.xy / across : vec2(1.0, 0.0);
  vFore = sp > 1e-5 ? across / sp : 1.0; vDist = length(mv.xyz);
  float z = -mv.z;
  float extentScale=(iA.y<0.5&&iLook.x< -1.5)?2.0:1.0;
  vP = position.xy * uGlow * extentScale; vColor = iColor; vKind = iA.y; vSeed = iA.z;
  vBlock = iState.x; vRun = iState.y; vSel = iState.z; vHover = iState.w;
  vec3 centre = (viewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vL = normalize(centre - mv.xyz + vec3(0.0, 0.0, 1e-4));
  if (z < 0.02) { vPx = 1.0; vFade = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float pr = iA.x * projectionMatrix[1][1] * uRes.y * 0.5 / z;
  float mark = max(max(iState.x, iState.y), max(iState.z, iState.w));
  float minPx = uMinPx * (1.0 + 1.8 * mark * (1.0 - uNear));
  // The central hole is not a giant permanent selection icon.
  if(iA.y<0.5 && iLook.x< -1.5)minPx=uMinPx;

  float k = max(1.0, minPx / pr);
  vPx = pr * k;
  // The hole's quad only bounds a world-space volume. For this body, pass
  // the camera basis and eye relative to the centre, in apparent body radii.
  if(iA.y<0.5 && iLook.x< -1.5){
    vLook.z=pr;
    vPal1=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x);
    vPal2=vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y);
    vec3 back=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
    vL=-(mv.x*vPal1+mv.y*vPal2+mv.z*back)/max(iA.x*k,0.00001);
  }
  vFade = mark > 0.5 ? 1.0 : clamp(0.3 + 0.7 * pr / minPx, 0.3, 1.0);
  // Only decorative/unmarked star nodes stretch: planets, bot status rings and labels remain readable.
  bool star = (iA.y > 4.5 && iA.y < 5.5) || (iA.y < 1.5 && iLook.x < -0.5 && vPx < 14.0);
  if (uStarStyle > 0.5 && star && mark < 0.5 && uWarp > 0.001) {
    vec4 clip = projectionMatrix * mv, prev = uPrevVP * vec4(iPos,1.0);
    vec2 delta = prev.w > 0.05 ? (clip.xy/clip.w - prev.xy/prev.w)*uRes*0.5 : clip.xy/clip.w*uRes*0.03;
    float speed = length(delta), extent = vPx * uGlow;
    vec2 dir = speed > 0.05 ? delta/speed : vec2(1.0,0.0);
    float trail = min(95.0,speed*3.2*uMotionScale)*uWarp;
    vStarTrail = trail / (trail + extent*2.0);
    vec2 offset = dir*(position.x*(extent+trail*0.5)-trail*0.5)+vec2(-dir.y,dir.x)*position.y*extent;
    clip.xy += offset*2.0/uRes*clip.w;
    gl_Position = clip; return;
  }
  mv.xy += position.xy * iA.x * k * uGlow * extentScale;
  gl_Position = projectionMatrix * mv;
}
`;

export const bodyFrag = (world: string) => /* glsl */ `
uniform float uTime, uGlow, uNear, uVoiceRim, uStarStyle; varying float vStarTrail; uniform vec3 uBlocker, uActive, uSelect, uBgA, uBgB, uBgC;
varying vec2 vP, vDir; varying vec3 vColor, vL, vPal1, vPal2; varying vec4 vLook; varying float vKind, vSeed, vPx, vFade, vBlock, vRun, vSel, vHover, vFore, vDist;
${NOISE}
${world}
void main() {
  float d = length(vP);
  float aa = clamp(1.5 / max(vPx, 0.5), 0.002, 0.9);
  float cover = 1.0 - smoothstep(1.0 - aa, 1.0 + aa * 0.2, d);
  vec3 n = vec3(vP, sqrt(max(0.0, 1.0 - d * d)));
  if (d > 1.0) n = vec3(vP / d, 0.0);
  vec4 c = worldBody(vP, d, n, cover) * vFade;
  // The hole is not a luminous surface. Status UI stays outside its shadow.
  if(vKind<0.5 && vLook.x< -1.5){gl_FragColor=c;return;}
  // markers that must survive every skin: blocker, running bot, selection, hover
  float w = max(1.3 / max(vPx, 0.5), 0.045), out1 = max(d - 1.0, 0.0), edge = 1.0 - smoothstep(uGlow * 0.7, uGlow, d);
  // worlds with real models (uNear): the animals carry the marker themselves, the rings only appear from close up
  float ringK = mix(1.0, smoothstep(9.0, 26.0, vPx) * 0.55, uNear);
  if (vBlock > 0.5 && ringK > 0.0) {
    float pulse = 0.55 + 0.45 * sin(uTime * 3.2 + vSeed * 20.0);
    c.rgb = mix(c.rgb, uBlocker * (0.45 + dot(c.rgb, vec3(0.3, 0.5, 0.2))) * c.a, 0.7);
    c.rgb += uBlocker * (exp(-out1 * 1.8) * 0.55 * pulse * (1.0 - cover) * (1.0 - uNear) + (1.0 - smoothstep(0.0, w, abs(d - 1.6))) * 0.9) * edge * ringK;
  }
  if (vRun > 0.5 && ringK > 0.0) {
    float ang = atan(vP.y, vP.x) - uTime * 2.4;
    float ring = 1.0 - smoothstep(0.0, w * 1.3, abs(d - 1.32));
    c.rgb += uActive * (ring * smoothstep(-0.2, 0.6, sin(ang * 2.0)) * 1.2 + exp(-out1 * 2.5) * 0.3 * (1.0 - cover) * (0.6 + 0.4 * sin(uTime * 5.0)) * (1.0 - uNear)) * edge * ringK;
  }
  if (vSel > 0.5 && uVoiceRim > 0.0) {
    // Surface silhouette, with a soft falloff measured in screen pixels.
    float pixel = 1.0 / max(vPx, 1.0);
    float width = max(pixel * (1.1 + 1.5 * uVoiceRim), 0.012);
    float rim = 1.0 - smoothstep(0.0, width, abs(d - 1.0));
    float glow = exp(-abs(d - 1.0) / (width * 2.2));
    c.rgb += mix(vColor, vec3(0.86, 0.94, 1.0), 0.78) * uVoiceRim * (rim + 0.38 * glow);
  } else if (vSel > 0.5 && !(vKind < 0.5 && vLook.x < -1.5)) {
    float ang = atan(vP.y, vP.x) + uTime * 0.4;
    c.rgb += uSelect * (1.0 - smoothstep(0.0, w, abs(d - 2.05))) * (0.55 + 0.45 * sin(ang * 8.0)) * 0.9;
  }
  if (vHover > 0.5 && !(vKind < 0.5 && vLook.x < -1.5)) c.rgb += uSelect * (1.0 - smoothstep(0.0, w, abs(d - 1.85))) * 0.45;
  gl_FragColor = c;
}
`;

// Region clouds: one billboard per main branch, visible from far away and fading out when the camera comes close.
export const HAZE_VERT = /* glsl */ `
attribute vec3 iPos; attribute vec2 iRS; attribute vec3 iColor;
varying vec2 vP; varying vec3 vColor; varying float vSeed, vFade;
void main() {
  vec4 mv = viewMatrix * vec4(iPos, 1.0);
  vP = position.xy; vColor = iColor; vSeed = iRS.y;
  vFade = smoothstep(0.9, 3.0, length(mv.xyz) / iRS.x);
  if (vFade <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  mv.xy += position.xy * iRS.x;
  gl_Position = projectionMatrix * mv;
}
`;

export const hazeFrag = (world: string) => /* glsl */ `
uniform float uTime, uStarNear;
varying vec2 vP; varying vec3 vColor; varying float vSeed, vFade;
${NOISE}
${world}
void main() { gl_FragColor = vec4(worldHaze(vP, length(vP)).rgb * vFade * (1.0 - uStarNear), 0.0); }
`;

// Orbits: a quad in the plane of each ring, the line itself is cut out in the fragment shader.
export const ORBIT_VERT = /* glsl */ `
attribute vec3 iC, iAx, iAz; attribute vec2 iRA;
uniform vec2 uRes;
varying vec2 vP; varying float vAlpha, vN;
void main() {
  vP = position.xy * 1.04;
  vec3 wp = iC + (iAx * vP.x + iAz * vP.y) * iRA.x;
  float dist = max(length((viewMatrix * vec4(iC, 1.0)).xyz), iRA.x * 0.3);
  float px = iRA.x * projectionMatrix[1][1] * uRes.y * 0.5 / dist;
  vAlpha = iRA.y * smoothstep(10.0, 46.0, px);
  vN = floor(clamp(px * 0.22, 8.0, 420.0));
  // A fully transparent orbit must never rasterize its entire bounding quad.
  if (vAlpha <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`;

export const ORBIT_FRAG = /* glsl */ `
uniform vec3 uColor; uniform float uDash, uWidth;
varying vec2 vP; varying float vAlpha, vN;
void main() {
  float d = length(vP), w = fwidth(d) * uWidth;
  float line = 1.0 - smoothstep(w * 0.5, w * 1.5, abs(d - 1.0));
  float dash = uDash > 0.0 ? smoothstep(uDash - 0.12, uDash + 0.12, 0.5 + 0.5 * sin(atan(vP.y, vP.x) * vN)) : 1.0;
  gl_FragColor = vec4(uColor * line * dash * vAlpha, 0.0);
}
`;

// A picture lying as a disc in the scene (the Milky Way): its black becomes transparent, the rim fades out.
export const DISC_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }
`;
export const DISC_FRAG = /* glsl */ `
uniform sampler2D uMap; uniform float uFade, uStarNear; uniform vec2 uCentre;
varying vec2 vUv;
void main() {
  vec3 c = max(texture2D(uMap, vUv).rgb - 0.035, 0.0) * 1.04;
  c *= 1.0 - smoothstep(0.84, 0.99, length(vUv - vec2(uCentre.x, 1.0 - uCentre.y)) * 2.0);
  gl_FragColor = vec4(c * uFade * (1.0 - uStarNear), 0.0);
}
`;
// Stars embedded in the disc: they take their colour from the picture below them and give it depth when you tilt.
export const DSTAR_VERT = /* glsl */ `
attribute vec4 iStar;
uniform sampler2D uMap; uniform vec2 uRes, uCentre, uCentreHole; uniform float uHalf, uFade, uTime, uWarp, uStarStyle, uStarNear, uMotionScale, uArtGrade, uSoftGas, uCloudOrganic;
uniform mat4 uPrevVP;
varying vec2 vP; varying vec3 vCol; varying float vBright, vTrail;
void main() {
  vec4 wp = modelMatrix * vec4(iStar.xyz, 1.0);
  vec4 mv = viewMatrix * wp;
  vBright = iStar.w; vTrail = 0.0;
  float z = -mv.z;
  vP = position.xy;
  if (z < 0.05) { vCol = vec3(0.0); gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec3 c = texture2D(uMap, vec2(iStar.x / (2.0 * uHalf) + uCentre.x, 1.0 - (iStar.z / (2.0 * uHalf) + uCentre.y))).rgb;
  if(uSoftGas>0.0){
    float r=length(iStar.xz)/uHalf, gold=1.0-smoothstep(0.06,0.30,r);
    vec3 hue=max(c-0.025,vec3(0.0));hue/=max(0.08,max(hue.r,max(hue.g,hue.b)));
    hue=mix(hue*vec3(0.80,0.68,1.0),vec3(1.0,0.48,0.13),gold*0.68);
    float size=uHalf*(0.003+0.009*iStar.w);
    float px=clamp(size*projectionMatrix[1][1]*uRes.y*0.5/z,4.0,36.0);
    vCol=hue*(0.025+0.055*iStar.w)*uSoftGas;
    vec4 clip=projectionMatrix*mv;
    vec2 off=position.xy;
    if(uCloudOrganic>0.5){
      float a=atan(iStar.z,iStar.x)+0.8+iStar.w*1.6;
      float c=cos(a),s=sin(a);
      off=mat2(c,s,-s,c)*(off*vec2(1.0,0.42+0.38*iStar.w));
      vCol*=0.86;
    }
    clip.xy+=off*px*2.0/uRes*clip.w;
    gl_Position=clip;return;
  }
  float size = uHalf * 0.0017 * (0.4 + 1.8 * iStar.w * iStar.w);
  float px = size * projectionMatrix[1][1] * uRes.y * 0.5 / z, k = px < 1.4 ? 1.4 / px : min(1.0, 7.0 / px);       // never smaller than a point, never a big blob
  vCol = mix(c, vec3(1.0), 0.2) * (0.2 + 0.6 * iStar.w * iStar.w) * uFade * clamp(px / 1.4, 0.25, 1.0);
  if (uStarStyle < 0.5) {
    mv.xy += position.xy * size * k;
    gl_Position = projectionMatrix * mv;
    return;
  }
  float bright = pow(iStar.w, 4.0);
  float extent = mix(1.7, 5.2, bright) * clamp(uRes.y / 1600.0, 0.75, 1.3);
  float twinkle = 0.88 + 0.12 * sin(uTime * (1.1 + 2.4 * iStar.w) + iStar.w * 173.0);
  vec3 temperature = mix(vec3(0.72, 0.83, 1.0), vec3(1.0, 0.78, 0.56), fract(iStar.w * 47.31));
  vCol = mix(temperature, max(c, vec3(0.12)), 0.32) * mix(0.24, 1.18, bright) * twinkle * mix(uFade, 0.95, uStarNear);
  if(uArtGrade>0.5){
    vec3 hue=max(c-0.025,vec3(0.0));hue/=max(0.08,max(hue.r,max(hue.g,hue.b)));
    float gold=1.0-smoothstep(0.08,0.27,length(iStar.xz)/uHalf);
    vCol=mix(vCol,mix(mix(temperature,hue,0.78),vec3(1.0,0.64,0.26),gold*0.85)*mix(0.12,0.80,bright)*twinkle*mix(uFade,0.95,uStarNear),0.90);
  }
  vec4 clip = projectionMatrix * mv;

  vec2 lensRadial=vec2(1.0,0.0); float lensStretch=1.0;
  if(uCentreHole.y>0.001){
    vec4 hc=viewMatrix*vec4(0.0,0.0,0.0,1.0);
    float hz=-hc.z;
    if(hz>uCentreHole.x*2.0&&-mv.z>hz+uCentreHole.x){
      vec4 hclip=projectionMatrix*hc;
      vec2 rel=(clip.xy/clip.w-hclip.xy/hclip.w)*vec2(uRes.x/uRes.y,1.0);
      float hr=uCentreHole.x*projectionMatrix[1][1]/hz;
      float rr=length(rel)/max(hr,0.0001);
      if(rr<8.5){
        float lensWeight=uCentreHole.y*(1.0-smoothstep(5.0,8.5,rr));
        float beta=rr;
        float theta=0.5*(beta+sqrt(beta*beta+5.0));
        lensRadial=normalize(rel+vec2(0.000001,0.0));
        lensStretch=mix(1.0,clamp(theta/max(beta,0.12),1.0,5.5),lensWeight);
        vCol*=mix(1.0,sqrt(lensStretch),0.42);
        vec2 shift=normalize(rel+vec2(0.000001,0.0))*hr*(theta-beta)*lensWeight;
        clip.xy+=shift/vec2(uRes.x/uRes.y,1.0)*clip.w;
      }
    }
  }

  vec2 curr = clip.xy / clip.w;
  vec2 direction = vec2(1.0, 0.0); float trail = 0.0;
  if (uWarp > 0.001) {
    vec4 prev = uPrevVP * wp;
    vec2 delta = prev.w > 0.05 ? (curr - prev.xy / prev.w) * uRes * 0.5 : curr * uRes * 0.03;
    float speed = length(delta);
    if (speed > 0.05) direction = delta / speed;
    trail = min(95.0, speed * 3.2 * uMotionScale) * uWarp;
  }
  vTrail = trail / (trail + extent * 2.0);
  vec2 perp = vec2(-direction.y, direction.x);
  // Current star stays the head; the tail extends backwards along its measured screen motion.
  vec2 offset = direction * (position.x * (extent + trail * 0.5) - trail * 0.5) + perp * position.y * extent;
  vec2 tangent=vec2(-lensRadial.y,lensRadial.x);
  offset+=tangent*dot(offset,tangent)*(lensStretch-1.0);
  clip.xy += offset * 2.0 / uRes * clip.w;
  gl_Position = clip;
}
`;
export const DSTAR_FRAG = /* glsl */ `
uniform float uStarStyle, uSoftGas, uCloudOrganic;
varying vec2 vP; varying vec3 vCol; varying float vBright, vTrail;
void main() {
  if(uSoftGas>0.0){
    float q=max(0.0,1.0-dot(vP,vP));
    if(uCloudOrganic>0.5){
      // Offset, unequal lobes and a soft, broken edge instead of circular light blobs.
      vec2 p=vP;float seed=vBright*43.7;
      float wave=sin(p.x*7.0+p.y*4.0+seed)*sin(p.y*6.0-p.x*3.0+seed*1.7);
      float edge=1.0-smoothstep(0.63,1.0,length(p));
      float a=max(0.0,1.0-dot((p-vec2(-0.25,0.12))*vec2(1.1,1.8),(p-vec2(-0.25,0.12))*vec2(1.1,1.8)));
      float b=max(0.0,1.0-dot((p-vec2(0.31,-0.16))*vec2(1.7,1.4),(p-vec2(0.31,-0.16))*vec2(1.7,1.4)));
      q=edge*(0.62*a*a+0.38*b*b+0.12*q*q)*(0.72+0.28*wave);
    }else q=q*q*q;
    gl_FragColor=vec4(vCol*q,0.0);return;
  }
  if (uStarStyle < 0.5) { float d = dot(vP, vP); gl_FragColor = vec4(vCol * exp(-d * 4.5), 0.0); return; }
  vec2 p = vP;
  float bright = pow(vBright, 4.0);
  float r2 = dot(p,p);
  float core = max(0.0,1.0-r2*5.0); core *= core*core;
  float halo = max(0.0,1.0-r2*1.6); halo *= halo*0.10;
  vec2 ap = abs(p);
  float spikes = 0.0;
  if (vBright > 0.65) spikes = (exp(-ap.x * 23.0 - ap.y * 2.4) + exp(-ap.y * 23.0 - ap.x * 2.4)) * bright * 1.05;
  float shape = (core + halo + spikes) * (1.0 - smoothstep(0.78, 1.0, max(ap.x,ap.y)));
  if (vTrail > 0.001) {
    float head = vTrail;
    float endFade = smoothstep(-1.0, -0.75, p.x) * (1.0 - smoothstep(head, 1.0, p.x));
    float streak = exp(-p.y * p.y * 21.0) * endFade * mix(0.18, 1.0, smoothstep(-1.0, head, p.x));
    float headCore = exp(-pow((p.x-head)/max(1.0-vTrail,0.06),2.0)*24.0-p.y*p.y*24.0);
    shape = mix(shape, max(streak,headCore), smoothstep(0.0,0.45,vTrail));
  }
  gl_FragColor = vec4(vCol * shape, 0.0);
}
`;

// Low-cost field: no texture lookups, procedural noise, or per-star CPU work.
export const DENSE_VERT = /* glsl */ `
attribute vec4 iStar; attribute float iRank;
uniform vec2 uRes, uCentre, uCentreHole; uniform float uWarp, uMotionScale, uStarNear, uDenseLight, uDenseCutoff, uArtGrade, uDenseLocal, uHalf, uNucleus; uniform sampler2D uMap;
uniform mat4 uPrevVP;
varying vec2 vP; varying vec3 vCol; varying float vTrail;
void main() {
  vec4 wp = modelMatrix * vec4(iStar.xyz,1.0), mv = viewMatrix * wp;
  vec4 clip = projectionMatrix * mv;
  vP = position.xy; vTrail = 0.0;
  float seed = iStar.w, b = seed*seed;
  float lodFade=1.0-smoothstep(max(0.0,uDenseCutoff-0.045),uDenseCutoff,iRank);
  float intensity = (0.10 + 0.58*b*b) * mix(0.30,1.0,uStarNear) * uDenseLight * lodFade;
  vCol = mix(vec3(0.70,0.82,1.0),vec3(1.0,0.84,0.65),fract(seed*17.31))*intensity;
  if(uArtGrade>0.5){
    vec3 hue=vec3(0.68,0.80,1.0);
    if(uDenseLocal<0.5){
      vec3 c=max(texture2D(uMap,vec2(iStar.x/(2.0*uHalf)+uCentre.x,1.0-(iStar.z/(2.0*uHalf)+uCentre.y))).rgb-0.025,vec3(0.0));
      hue=c/max(0.08,max(c.r,max(c.g,c.b)));
      float gold=1.0-smoothstep(0.07,0.24,length(iStar.xz)/uHalf);
      hue=mix(hue,vec3(1.0,0.60,0.23),gold*0.85);
    }
    vCol=mix(hue,vec3(0.82,0.86,1.0),0.12+0.16*b)*intensity;
  }
  if (clip.w < 0.05) { gl_Position = vec4(2.0,2.0,2.0,1.0); return; }
  if(uNucleus>0.5) vCol=mix(vec3(0.82,0.88,1.0),vec3(1.0,0.94,0.82),fract(seed*11.7))*intensity*1.6;

  vec2 lensRadial=vec2(1.0,0.0); float lensStretch=1.0;
  if(uCentreHole.y>0.001){
    vec4 hc=viewMatrix*vec4(0.0,0.0,0.0,1.0);
    float hz=-hc.z;
    if(hz>uCentreHole.x*2.0&&-mv.z>hz+uCentreHole.x){
      vec4 hclip=projectionMatrix*hc;
      vec2 rel=(clip.xy/clip.w-hclip.xy/hclip.w)*vec2(uRes.x/uRes.y,1.0);
      float hr=uCentreHole.x*projectionMatrix[1][1]/hz;
      float rr=length(rel)/max(hr,0.0001);
      if(rr<8.5){
        float lensWeight=uCentreHole.y*(1.0-smoothstep(5.0,8.5,rr));
        float beta=rr;
        float theta=0.5*(beta+sqrt(beta*beta+5.0));
        lensRadial=normalize(rel+vec2(0.000001,0.0));
        lensStretch=mix(1.0,clamp(theta/max(beta,0.12),1.0,5.5),lensWeight);
        vCol*=mix(1.0,sqrt(lensStretch),0.42);
        vec2 shift=normalize(rel+vec2(0.000001,0.0))*hr*(theta-beta)*lensWeight;
        clip.xy+=shift/vec2(uRes.x/uRes.y,1.0)*clip.w;
      }
    }
  }
  float extent = mix(0.95+1.15*b,0.84+0.92*b,uArtGrade)*clamp(uRes.y/1600.0,0.8,1.3);
  vec2 curr = clip.xy/clip.w, dir = vec2(1.0,0.0);
  float trail = 0.0;
  if (uWarp > 0.001) {
    vec4 prev = uPrevVP*wp;
    vec2 delta = prev.w > 0.05 ? (curr-prev.xy/prev.w)*uRes*0.5 : curr*uRes*0.03;
    float speed = length(delta);
    if (speed > 0.05) dir = delta/speed;
    trail = min(75.0,speed*3.2*uMotionScale)*uWarp;
  }
  vTrail = trail/(trail+extent*2.0);
  vec2 off = dir*(position.x*(extent+trail*0.5)-trail*0.5)+vec2(-dir.y,dir.x)*position.y*extent;
  vec2 tangent=vec2(-lensRadial.y,lensRadial.x);
  off+=tangent*dot(off,tangent)*(lensStretch-1.0);
  clip.xy += off*2.0/uRes*clip.w;
  gl_Position = clip;
}
`;
export const DENSE_FRAG = /* glsl */ `
varying vec2 vP; varying vec3 vCol; varying float vTrail;
void main() {
  float shape;
  if (vTrail > 0.01) {
    float y = max(0.0,1.0-vP.y*vP.y*2.5);
    float x = smoothstep(-1.0,-0.7,vP.x)*(1.0-smoothstep(vTrail,1.0,vP.x));
    shape = y*y*x*mix(0.15,1.0,smoothstep(-1.0,vTrail,vP.x));
  } else {
    float q = max(0.0,1.0-dot(vP,vP)); shape = q*q;
  }
  gl_FragColor = vec4(vCol*shape,0.0);
}
`;

// Constellation lines between bodies.
export const LINK_VERT = /* glsl */ `
attribute float aAlpha;
varying float vAlpha;
void main() { vAlpha = aAlpha; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }
`;
export const LINK_FRAG = /* glsl */ `
uniform vec3 uColor;
varying float vAlpha;
void main() { gl_FragColor = vec4(uColor * vAlpha, 0.0); }
`;
