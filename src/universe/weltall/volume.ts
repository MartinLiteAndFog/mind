// A backdrop photo as a 3D gas cloud you can fly through (inspired by the photo, not a scientific model).
// Seen from the middle of the region (where the camera looks at the branch) the cloud reproduces the photo; from
// anywhere else it has real depth. The photo is read as two layers:
//   glowing gas  – the bright emission behind (estimated as the upper envelope of the photo without its stars),
//                  a wavy sheet towards the back of the shell
//   dark dust    – what dims that glow (photo / envelope = transmission); the darker, the thicker and denser the
//                  dust, a lumpy slab in front of the glow
// The stars stay in the photo (shaders.ts draws them far behind); the bots are bodies at their own depths.
//
// Coordinates: u, v as in the photo (v from the top) around the direction of the picture, w = 0..1 from the inner
// to the outer radius of the shell (shell = [r0, r1] times the radius of the region). The volume is stored as a 2D
// atlas of TILES.x × TILES.y slices (each RES × RES), so both renderers can sample it as an ordinary picture: the
// upper rows hold the glow (colour), the next ones the dust density (grey), every pixel fully opaque. A last strip
// holds, at its left, what the cloud looks like from the middle (the base): the shader divides the photo by it, so the
// cloud brings the depth and the photo its fine structure and colour – from the middle exactly the photo.
export const RES = 128, TILES: [number, number] = [8, 4], SLICES = TILES[0] * TILES[1];

import type { GasCloud } from '../worlds.ts';

function lattice(seed: number) {
  const p = new Uint8Array(512); let s = seed >>> 0;
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 256; i++) p[i + 256] = p[i];
  return p;
}
const P = lattice(7);
const fade = (t: number) => t * t * (3 - 2 * t);
function vnoise(x: number, y: number, z: number): number {          // value noise 0..1
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = fade(x - xi), yf = fade(y - yi), zf = fade(z - zi);
  const h = (a: number, b: number, c: number) => P[(P[(P[(xi + a) & 255] + yi + b) & 255] + zi + c) & 255] / 255;
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  return l(l(l(h(0, 0, 0), h(1, 0, 0), xf), l(h(0, 1, 0), h(1, 1, 0), xf), yf), l(l(h(0, 0, 1), h(1, 0, 1), xf), l(h(0, 1, 1), h(1, 1, 1), xf), yf), zf);
}
const fbm = (x: number, y: number, z: number) => vnoise(x, y, z) * 0.55 + vnoise(x * 2.1, y * 2.1, z * 2.1) * 0.3 + vnoise(x * 4.3, y * 4.3, z * 4.3) * 0.15;

function blur(a: Float32Array, n: number, r: number) {             // box blur, twice ≈ gaussian
  const t = new Float32Array(a.length);
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let s = 0, c = 0; for (let k = -r; k <= r; k++) { const xx = x + k; if (xx >= 0 && xx < n) { s += a[y * n + xx]; c++; } } t[y * n + x] = s / c; }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let s = 0, c = 0; for (let k = -r; k <= r; k++) { const yy = y + k; if (yy >= 0 && yy < n) { s += t[yy * n + x]; c++; } } a[y * n + x] = s / c; }
  }
}

/** Build the cloud from the (already loaded) photo. Runs once on the CPU (about a million voxels). */
export async function buildGasVolume(photo: HTMLImageElement | ImageBitmap, shell: [number, number] = [0.5, 1.7]): Promise<GasCloud> {
  const n = RES * 2;                                               // analysis at 256², volume at 128²
  const cv = document.createElement('canvas'); cv.width = cv.height = n;
  const cx = cv.getContext('2d', { willReadFrequently: true })!;
  cx.drawImage(photo, 0, 0, n, n);
  const px = cx.getImageData(0, 0, n, n).data;   // display values, like the photo in the shader
  const ch = [0, 1, 2].map((c) => { const a = new Float32Array(n * n); for (let i = 0; i < n * n; i++) a[i] = px[i * 4 + c] / 255; return a; });
  // without stars: median of 3×3 per channel
  const clean = ch.map((a) => {
    const o = new Float32Array(a.length), w: number[] = [];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      w.length = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) w.push(a[Math.min(n - 1, Math.max(0, y + dy)) * n + Math.min(n - 1, Math.max(0, x + dx))]);
      w.sort((p, q) => p - q); o[y * n + x] = w[4];
    }
    return o;
  });
  const lum = (i: number) => clean[0][i] * 0.3 + clean[1][i] * 0.55 + clean[2][i] * 0.15;
  // glow envelope: the brightest of a wide neighbourhood, smoothed – the light before the dust took its share
  const L = Float32Array.from({ length: n * n }, (_, i) => lum(i));
  const env = new Float32Array(n * n), R = 14;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let m = 0;
    for (let dy = -R; dy <= R; dy += 2) for (let dx = -R; dx <= R; dx += 2) { const yy = y + dy, xx = x + dx; if (yy >= 0 && xx >= 0 && yy < n && xx < n && dx * dx + dy * dy <= R * R) m = Math.max(m, L[yy * n + xx]); }
    env[y * n + x] = m;
  }
  blur(env, n, 6);
  const colour = clean.map((a) => { const b = Float32Array.from(a); blur(b, n, 8); return b; });   // hue of the glow
  // per column of the volume: glow colour, depth of the glow sheet, optical depth and place of the dust
  const at = (a: Float32Array, u: number, v: number) => a[Math.min(n - 1, Math.floor(v * n)) * n + Math.min(n - 1, Math.floor(u * n))];
  const atlas = document.createElement('canvas'); atlas.width = RES * TILES[0]; atlas.height = RES * (TILES[1] * 2 + 1);
  const out = atlas.getContext('2d')!.createImageData(atlas.width, atlas.height);
  const GLOW_W = 0.06, DUST = 140, GLOW = 7;                      // per-unit-w scales: density up to DUST, emission up to GLOW
  for (let y = 0; y < RES; y++) for (let x = 0; x < RES; x++) {
    const u = (x + 0.5) / RES, v = (y + 0.5) / RES;
    const e = Math.max(1e-4, at(env, u, v)), seen = at(L, u, v);
    const T = Math.min(1, Math.max(0.015, seen / e)), tau = -Math.log(T);          // dust between us and the glow
    const cl = colour.map((a) => at(a, u, v)), cm = Math.max(1e-4, cl[0] * 0.3 + cl[1] * 0.55 + cl[2] * 0.15);
    const glow = cl.map((c) => (c / cm) * e);                                       // envelope brightness, glow hue
    const wGlow = 0.8 + 0.06 * (fbm(u * 3, v * 3, 1.7) - 0.5) * 2;                // wavy sheet at the back
    const thick = Math.min(1, tau / 4);
    const wDust = 0.34 + 0.08 * (fbm(u * 2.2 + 5, v * 2.2, 3.1) - 0.5) * 2;
    // denser dust is also deeper, but it always ends before the glow begins (else the glow shines through it)
    const half = Math.min(0.08 + 0.14 * Math.sqrt(thick), wGlow - 3 * GLOW_W - wDust);
    let T0 = 1; const base = [0, 0, 0];
    for (let k = 0; k < SLICES; k++) {
      const w = (k + 0.5) / SLICES;
      const g = Math.exp(-0.5 * ((w - wGlow) / GLOW_W) ** 2) / (GLOW_W * Math.sqrt(2 * Math.PI));   // ∫ g dw = 1
      const lump = 0.35 + 1.3 * fbm(u * 9, v * 9, w * 6);
      const d = Math.max(0, 1 - Math.abs(w - wDust) / half);
      const rho = tau * (d * d * (3 - 2 * d)) / (half * 1.0) * lump;            // ∫ rho dw ≈ tau
      const i = ((Math.floor(k / TILES[0]) * RES + y) * atlas.width + (k % TILES[0]) * RES + x) * 4, j = i + RES * TILES[1] * atlas.width * 4;
      const em = (c: number) => Math.min(255, Math.round(255 * Math.min(1, (c * g) / GLOW)));
      out.data[i] = em(glow[0]); out.data[i + 1] = em(glow[1]); out.data[i + 2] = em(glow[2]); out.data[i + 3] = 255;
      const dn = Math.min(255, Math.round(255 * Math.sqrt(Math.min(1, rho / DUST))));
      out.data[j] = out.data[j + 1] = out.data[j + 2] = dn; out.data[j + 3] = 255;
      for (let c = 0; c < 3; c++) base[c] += T0 * (out.data[i + c] / 255) * GLOW / SLICES;   // as the shader adds it up
      T0 *= Math.exp(-((dn / 255) ** 2) * DUST / SLICES);
    }
    const b = ((RES * TILES[1] * 2 + y) * atlas.width + x) * 4;
    for (let c = 0; c < 3; c++) out.data[b + c] = Math.min(255, Math.round(255 * base[c]));
    out.data[b + 3] = 255;
  }
  atlas.getContext('2d')!.putImageData(out, 0, 0);
  // an <img> (not the canvas): both renderers take pictures that way; PNG keeps the alpha channel exact
  const blob = await new Promise<Blob>((res, rej) => atlas.toBlob((b) => (b ? res(b) : rej(new Error('toBlob'))), 'image/png'));
  const image = new Image(); image.src = URL.createObjectURL(blob); await image.decode();
  return { image, tiles: TILES, res: RES, dust: DUST, glow: GLOW, shell };
}
