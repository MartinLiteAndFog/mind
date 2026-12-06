# Backdrop pictures for the world "Weltall" (src/universe/weltall/backdrops/): WebP ladder + measured bright stars.
# usage: python3 -I scripts/measure-backdrop-stars.py <source.jpg> <name> public/universe <widths, e.g. 2048,4096> <webp quality> [<max stars>]
# Widths larger than the long side are skipped (99999 = only measure). Prints JSON {size, files, window, stars} on stdout.
import json, os, subprocess, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

Image.MAX_IMAGE_PIXELS = None
src, name, out, widths, q = sys.argv[1], sys.argv[2], sys.argv[3], [int(w) for w in sys.argv[4].split(',')], int(sys.argv[5])
nmax = int(sys.argv[6]) if len(sys.argv) > 6 else 260
im = Image.open(src).convert('RGB')
W, H = im.size
files = []
for w in widths:
    long = max(W, H)
    if w > long: continue
    k = w / long
    sm = im.resize((max(1, round(W * k)), max(1, round(H * k))), Image.LANCZOS) if k < 1 else im
    tmp = os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])), f'_{name}.png')
    sm.save(tmp)
    dst = os.path.join(out, f'{name}-{w}.webp')
    subprocess.run(['cwebp', '-quiet', '-q', str(q), '-m', '6', '-mt', tmp, '-o', dst], check=True)
    os.remove(tmp)
    files.append({'width': w, 'w': sm.size[0], 'h': sm.size[1], 'bytes': os.path.getsize(dst)})

# stars: measured on a 3072 px version (long side). A star is a local peak whose radial profile falls off like a
# point of light (half brightness within a few pixels, near background a little further out); bright stars with
# saturated cores count by their width. Gas knots and filaments fall off slowly or not in all directions.
def detect(M):
    k = min(1, M / max(W, H))
    a = np.asarray(im.resize((round(W * k), round(H * k)), Image.LANCZOS) if k < 1 else im, dtype=np.float32) / 255
    L = a.max(axis=2)
    h, w = L.shape
    bg = nd.median_filter(nd.zoom(L, 64 / max(h, w) * 1.0, order=1), size=5)
    bg = nd.zoom(bg, (h / bg.shape[0], w / bg.shape[1]), order=1)[:h, :w]
    sm = nd.gaussian_filter(L, 1.2)
    peak = (sm == nd.maximum_filter(sm, size=7)) & (sm - bg > 0.1)
    yy, xx = np.mgrid[-24:25, -24:25]; rr = np.hypot(yy, xx)
    rings = [(rr >= r - 0.5) & (rr < r + 0.5) for r in range(1, 25)]
    ys, xs = np.nonzero(peak)
    out = []
    for y, x in zip(ys, xs):
        if x < 25 or y < 25 or x >= w - 25 or y >= h - 25: continue
        patch = sm[y - 24:y + 25, x - 24:x + 25] - bg[y, x]
        c = patch[24, 24]
        prof = [patch[m] for m in rings]
        mean = np.array([q.mean() for q in prof])
        half = next((r for r in range(24) if mean[r] < c * 0.5), 99) + 1
        if half > 10: continue
        o = min(24, half * 2 + 2) - 1
        if mean[o] > c * 0.2: continue                       # still bright further out: gas
        q = prof[half - 1]
        if q.min() < 0.25 * q.max(): continue                # not round: edge or end of a filament
        q = prof[min(23, half)]
        if q.min() < 0.12 * q.max() and q.max() > 0.5 * c: continue
        f = max(W, H) / max(h, w)                             # size in pixels of the original
        out.append([float(c * (half * f) ** 2), x / w, y / h, float(sm[y, x])])
    return out
cands = detect(3072) + detect(1024) + detect(400)
cands.sort(reverse=True)
stars = []
for s in cands:                                            # one entry per star (saturated cores have several peaks)
    if all(np.hypot((s[1] - t[1]), (s[2] - t[2])) > 0.004 for t in stars): stars.append(s)
    if len(stars) >= nmax: break
# window: the middle of the 0.3 × 0.3 part that holds the most of these stars (prefers the middle of the picture)
best, win = -1, (0.5, 0.5)
for cx in np.linspace(0.2, 0.8, 25):
    for cy in np.linspace(0.2, 0.8, 25):
        n = sum(1 for s in stars[:80] if abs(s[1] - cx) < 0.15 and abs(s[2] - cy) < 0.15) - 10 * np.hypot(cx - 0.5, cy - 0.5)
        if n > best: best, win = n, (float(cx), float(cy))
print(json.dumps({'size': [W, H], 'files': files, 'window': [round(win[0], 5), round(win[1], 5)],
                  'stars': [[round(s[1], 5), round(s[2], 5), round(min(1, s[3]), 3)] for s in stars]}))
