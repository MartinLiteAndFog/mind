// GLSL helpers shared by all planet types (contract in types.ts). Pasted once before the types' own code.
export const PLANET_COMMON = /* glsl */ `
// body-fixed point on the unit sphere: view space → world space, tilted axis (per bot), turning at speed rad/s
vec3 planetFrame(vec3 n, float speed) {
  vec3 w = n * mat3(viewMatrix);                       // view → world (transpose of the camera rotation)
  float tilt = (vSeed - 0.5) * 0.8, ct = cos(tilt), st = sin(tilt);
  w = vec3(w.x, w.y * ct - w.z * st, w.y * st + w.z * ct);
  float a = uTime * speed + vSeed * 40.0, c = cos(a), s = sin(a);
  return vec3(w.x * c + w.z * s, w.y, w.z * c - w.x * s);
}
// octaves that the screen can still show at base frequency freq (no flicker far away, detail when close)
float planetOctaves(float freq) { return clamp(log2(max(vPx, 1.0) / (2.0 * freq)), 0.0, 9.0); }
// fbm with a fractional number of octaves; missing octaves count with their mean, so brightness stays the same
float pfbm(vec3 q, float oct) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 9; i++) {
    float w = clamp(oct - float(i), 0.0, 1.0);
    if (w <= 0.0) { s += a; break; }
    s += a * mix(0.5, noise3(q), w);
    q = ROT3 * q * 2.02 + vec3(13.1, 7.7, 3.3); a *= 0.5;
  }
  return s;
}
float planetDay(vec3 n, float soft) { return smoothstep(-soft, soft, dot(n, vL)); }
vec3 planetShade(vec3 albedo, vec3 n, float soft) {
  float l = dot(n, vL), wrap = clamp((l + soft) / (1.0 + soft), 0.0, 1.0);
  return albedo * (0.035 + wrap * wrap * (3.0 - 2.0 * wrap) * 1.05);
}
float planetSpec(vec3 n, float power) {
  vec3 h = normalize(vL + vec3(0.0, 0.0, 1.0));
  return pow(max(dot(n, h), 0.0), power) * smoothstep(0.0, 0.1, dot(n, vL));
}
vec4 planetFinish(vec3 col, vec3 air, float thick, vec2 p, float d, vec3 n, float cover) {
  float l = dot(n, vL);
  float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0), lit = smoothstep(-0.3, 0.4, l);
  vec3 c = (col + air * rim * lit * thick * 1.3) * cover;
  float out1 = max(d - 1.0, 0.0), edge = 1.0 - smoothstep(uGlow * 0.5, uGlow, d);
  vec2 dir = p / max(d, 1e-4);
  float side = smoothstep(-0.5, 0.7, dot(dir, vL.xy) + vL.z * 0.35);
  float halo = exp(-out1 / (0.012 + 0.05 * thick)) * thick;
  float far = (1.0 - smoothstep(3.0, 24.0, vPx)) * exp(-out1 * 9.0) * 0.35;   // far planets keep a faint glow
  c += (air * halo * side * 0.9 + mix(vPal1, air, 0.5) * far) * (1.0 - cover) * edge;
  return vec4(c, cover);
}
`;
