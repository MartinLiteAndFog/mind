// The light of the galaxy seen from the side. From above the picture of the Milky Way carries the colour; from the side
// that picture is a flat sheet, so it is faded out there (main.ts) and what remains is the star field with its real
// thickness – and these: a few hundred large, soft clouds of light that stand where the picture is bright and take
// their colour from it. They have depth, so tilting the view never shows an edge.
export const GLOW_COUNT = 420;
/** every n-th star of the disc becomes the place of a cloud: so they follow the arms of the picture */
export function glowPlaces(stars: Float32Array, count = GLOW_COUNT): Float32Array {
  const have = Math.floor(stars.length / 4), n = Math.min(count, have), out = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { const j = Math.floor((i + 0.5) * have / n) * 4; out.set(stars.subarray(j, j + 4), i * 4); }
  return out;
}
export const GLOW_VERT = /* glsl */ `
attribute vec4 iStar;
uniform sampler2D uMap; uniform vec2 uCentre; uniform float uHalf, uGlow;
varying vec2 vP; varying vec3 vCol;
void main() {
  vP = position.xy;
  if (uGlow <= 0.0) { vCol = vec3(0.0); gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec3 c = max(texture2D(uMap, vec2(iStar.x / (2.0 * uHalf) + uCentre.x, 1.0 - (iStar.z / (2.0 * uHalf) + uCentre.y))).rgb - 0.03, 0.0);
  float m = max(c.r, max(c.g, c.b));
  vec3 hue = c / max(0.10, m);                                  // the colour of the picture at this place, without its brightness
  float r = length(iStar.xz) / uHalf;
  vCol = hue * (0.35 + 0.65 * m) * (0.045 + 0.028 * (1.0 - smoothstep(0.0, 0.35, r))) * uGlow;   // the middle glows more
  vec4 mv = viewMatrix * modelMatrix * vec4(iStar.xyz, 1.0);
  mv.xy += position.xy * uHalf * (0.045 + 0.075 * iStar.w);     // always facing the eye
  gl_Position = projectionMatrix * mv;
}`;
export const GLOW_FRAG = /* glsl */ `
varying vec2 vP; varying vec3 vCol;
void main() {
  float a = exp(-dot(vP, vP) * 3.4) - 0.034;                    // soft to the rim, nothing at the corners
  if (a <= 0.0) discard;
  gl_FragColor = vec4(vCol * a, 0.0);
}`;
