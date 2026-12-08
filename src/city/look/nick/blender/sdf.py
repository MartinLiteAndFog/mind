# Nick (Look-Paket): kleine SDF-Bibliothek in numpy plus Surface Nets.
# Modelliert wird wie mit Ton: weiche Vereinigung (smin), weiches Abziehen (smax), Verschiebung (Falten).
# Ergebnis sind geschlossene, nahtlose Viereck-Netze ohne Primitiv-Kanten. Keine externen Pakete ausser numpy.
import numpy as np

F = np.float32


def V(*a):
    return np.array(a, dtype=F)


def length(v):
    return np.sqrt(np.sum(v * v, axis=-1))


def clamp(x, a, b):
    return np.minimum(np.maximum(x, a), b)


def smoothstep(e0, e1, x):
    t = clamp((x - e0) / (e1 - e0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def normalize(v):
    v = np.asarray(v, dtype=F)
    return v / np.linalg.norm(v)


# ---------- Primitive ----------
def sphere(p, c, r):
    return length(p - np.asarray(c, F)) - F(r)


def ellipsoid(p, c, r):
    q = p - np.asarray(c, F)
    r = np.asarray(r, F)
    k0 = length(q / r)
    k1 = length(q / (r * r))
    return k0 * (k0 - 1.0) / np.maximum(k1, 1e-9)


def capsule(p, a, b, r):
    a = np.asarray(a, F); b = np.asarray(b, F)
    pa = p - a; ba = b - a
    h = clamp((pa @ ba) / (ba @ ba), 0.0, 1.0)
    return length(pa - h[:, None] * ba) - F(r)


def round_cone(p, a, b, r1, r2):
    """Exakte SDF eines Kegelstumpfs mit Kugelenden (iq)."""
    a = np.asarray(a, F); b = np.asarray(b, F)
    ba = b - a
    l2 = float(ba @ ba)
    rr = r1 - r2
    a2 = l2 - rr * rr
    il2 = 1.0 / l2
    pa = p - a
    y = pa @ ba
    z = y - l2
    xv = pa * l2 - y[:, None] * ba
    x2 = np.sum(xv * xv, axis=-1)
    y2 = y * y * l2
    z2 = z * z * l2
    k = np.sign(rr) * rr * rr * x2
    d3 = (np.sqrt(np.maximum(x2 * a2 * il2, 0)) + y * rr) * il2 - r1
    d1 = np.sqrt(x2 + z2) * il2 - r2
    d2 = np.sqrt(x2 + y2) * il2 - r1
    out = np.where(np.sign(z) * a2 * z2 > k, d1, np.where(np.sign(y) * a2 * y2 < k, d2, d3))
    return out.astype(F)


def chain(p, pts, radii, k=0.0):
    """Glieder als Kette von Kegelstuempfen."""
    d = None
    for i in range(len(pts) - 1):
        di = round_cone(p, pts[i], pts[i + 1], radii[i], radii[i + 1])
        d = di if d is None else (smin(d, di, k) if k > 0 else np.minimum(d, di))
    return d


def frame(c, ax, ay, az):
    """Lokales Koordinatensystem: gibt Funktion p->lokal zurueck."""
    R = np.stack([normalize(ax), normalize(ay), normalize(az)]).astype(F)
    c = np.asarray(c, F)
    return lambda p: (p - c) @ R.T


def round_box_local(q, b, r):
    b = np.asarray(b, F)
    qq = np.abs(q) - b + r
    return length(np.maximum(qq, 0)) + np.minimum(np.max(qq, axis=-1), 0) - F(r)


def round_box(p, c, b, r, ax=(1, 0, 0), ay=(0, 1, 0), az=(0, 0, 1)):
    return round_box_local(frame(c, ax, ay, az)(p), b, r)


def tri_dist(p, a, b, c):
    """Ungerichteter Abstand zu einem Dreieck (iq)."""
    a = np.asarray(a, F); b = np.asarray(b, F); c = np.asarray(c, F)
    ba = b - a; pa = p - a
    cb = c - b; pb = p - b
    ac = a - c; pc = p - c
    nor = np.cross(ba, ac)

    def dot2(v):
        return np.sum(v * v, axis=-1)
    s = (np.sign(pa @ np.cross(ba, nor)) + np.sign(pb @ np.cross(cb, nor)) + np.sign(pc @ np.cross(ac, nor)))
    e1 = dot2(ba * clamp((pa @ ba) / (ba @ ba), 0, 1)[:, None] - pa)
    e2 = dot2(cb * clamp((pb @ cb) / (cb @ cb), 0, 1)[:, None] - pb)
    e3 = dot2(ac * clamp((pc @ ac) / (ac @ ac), 0, 1)[:, None] - pc)
    inside = (pa @ nor) ** 2 / (nor @ nor)
    return np.sqrt(np.where(s < 2.0, np.minimum(np.minimum(e1, e2), e3), inside)).astype(F)


# ---------- Verknuepfungen ----------
def smin(a, b, k):
    if k <= 0:
        return np.minimum(a, b)
    h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0)
    return (b * (1 - h) + a * h - k * h * (1 - h)).astype(F)


def smax(a, b, k):
    return -smin(-a, -b, k)


# ---------- Rauschen ----------
def _hash(ix, iy, iz, seed):
    h = (ix * np.int64(73856093)) ^ (iy * np.int64(19349663)) ^ (iz * np.int64(83492791)) ^ np.int64(seed * 2654435 + 977)
    h = (h ^ (h >> np.int64(13))) * np.int64(1274126177)
    h = h ^ (h >> np.int64(16))
    return (h & np.int64(0xFFFF)).astype(F) / F(65535.0)


def vnoise(p, freq, seed=0):
    """Wertrauschen in [-1,1], glatt, deterministisch."""
    q = p * F(freq)
    i = np.floor(q)
    f = q - i
    i = i.astype(np.int64)
    u = f * f * (3 - 2 * f)
    acc = np.zeros(len(p), F)
    for dx in (0, 1):
        wx = u[:, 0] if dx else 1 - u[:, 0]
        for dy in (0, 1):
            wy = u[:, 1] if dy else 1 - u[:, 1]
            for dz in (0, 1):
                wz = u[:, 2] if dz else 1 - u[:, 2]
                acc += wx * wy * wz * _hash(i[:, 0] + dx, i[:, 1] + dy, i[:, 2] + dz, seed)
    return acc * 2 - 1


def fbm(p, freq, octaves=3, seed=0, gain=0.5):
    s = np.zeros(len(p), F); a = 1.0; f = freq; n = 0.0
    for o in range(octaves):
        s += F(a) * vnoise(p, f, seed + 17 * o)
        n += a; a *= gain; f *= 2.03
    return s / F(n)


# ---------- Surface Nets ----------
def sample_grid(sdf, lo, hi, h, chunk=600000):
    lo = np.asarray(lo, F); hi = np.asarray(hi, F)
    n = (np.ceil((hi - lo) / h).astype(int) + 1)
    xs = lo[0] + h * np.arange(n[0], dtype=F)
    ys = lo[1] + h * np.arange(n[1], dtype=F)
    zs = lo[2] + h * np.arange(n[2], dtype=F)
    vals = np.empty((n[0], n[1], n[2]), F)
    per = max(1, chunk // (n[1] * n[2]))
    Y, Z = np.meshgrid(ys, zs, indexing='ij')
    for i0 in range(0, n[0], per):
        i1 = min(n[0], i0 + per)
        X = np.repeat(xs[i0:i1], n[1] * n[2])
        P = np.stack([X, np.tile(Y.ravel(), i1 - i0), np.tile(Z.ravel(), i1 - i0)], 1).astype(F)
        vals[i0:i1] = sdf(P).reshape(i1 - i0, n[1], n[2])
    return vals, lo


def surface_nets(vals, lo, h):
    ins = vals < 0
    nx, ny, nz = vals.shape
    c_any = np.zeros((nx - 1, ny - 1, nz - 1), bool)
    c_all = np.ones((nx - 1, ny - 1, nz - 1), bool)
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                c = ins[dx:nx - 1 + dx, dy:ny - 1 + dy, dz:nz - 1 + dz]
                c_any |= c; c_all &= c
    act = c_any & ~c_all
    M = int(act.sum())
    cid = np.full(act.shape, -1, np.int64)
    cid[act] = np.arange(M)
    sx = np.zeros(M); sy = np.zeros(M); sz = np.zeros(M); cnt = np.zeros(M)
    quads = []
    shape = np.array(act.shape)
    for axis in range(3):
        sa = [slice(None)] * 3; sb = [slice(None)] * 3
        sa[axis] = slice(0, -1); sb[axis] = slice(1, None)
        a = vals[tuple(sa)]; b = vals[tuple(sb)]
        cross = (a < 0) != (b < 0)
        ii = np.argwhere(cross)
        av = a[cross]; bv = b[cross]
        t = av / (av - bv)
        pts = ii.astype(F)
        pts[:, axis] += t
        pts = np.asarray(lo, F) + pts * F(h)
        u, v = [(1, 2), (2, 0), (0, 1)][axis]
        cells = []
        for du, dv in [(-1, -1), (0, -1), (0, 0), (-1, 0)]:
            c = ii.copy(); c[:, u] += du; c[:, v] += dv
            valid = (c[:, u] >= 0) & (c[:, u] < shape[u]) & (c[:, v] >= 0) & (c[:, v] < shape[v]) & (c[:, axis] < shape[axis])
            idx = np.full(len(c), -1, np.int64)
            cv = c[valid]
            idx[valid] = cid[cv[:, 0], cv[:, 1], cv[:, 2]]
            m = idx >= 0
            sx += np.bincount(idx[m], weights=pts[m, 0], minlength=M)
            sy += np.bincount(idx[m], weights=pts[m, 1], minlength=M)
            sz += np.bincount(idx[m], weights=pts[m, 2], minlength=M)
            cnt += np.bincount(idx[m], minlength=M)
            cells.append(idx)
        cells = np.stack(cells, 1)
        ok = (cells >= 0).all(1)
        q = cells[ok]
        flip = av[ok] >= 0
        q[flip] = q[flip][:, ::-1]
        quads.append(q)
    verts = np.stack([sx, sy, sz], 1) / np.maximum(cnt, 1)[:, None]
    quads = np.concatenate(quads, 0)
    return verts.astype(F), quads


def gradient(sdf, P, eps):
    g = np.zeros_like(P)
    for k in range(3):
        e = np.zeros(3, F); e[k] = eps
        g[:, k] = (sdf(P + e) - sdf(P - e)) / (2 * eps)
    return g


def project(sdf, P, eps, iters=2):
    for _ in range(iters):
        d = sdf(P)
        g = gradient(sdf, P, eps)
        P = P - (d / np.maximum(np.sum(g * g, 1), 1e-10))[:, None] * g
    return P


def relax(P, quads, sdf, eps, iters=2, lam=0.6):
    n = len(P)
    e = np.concatenate([quads[:, [0, 1]], quads[:, [1, 2]], quads[:, [2, 3]], quads[:, [3, 0]]], 0)
    for _ in range(iters):
        acc = np.zeros_like(P, dtype=np.float64); cnt = np.zeros(n)
        for a, b in ((0, 1), (1, 0)):
            for k in range(3):
                acc[:, k] += np.bincount(e[:, a], weights=P[e[:, b], k], minlength=n)
            cnt += np.bincount(e[:, a], minlength=n)
        avg = (acc / np.maximum(cnt, 1)[:, None]).astype(F)
        P = P + F(lam) * (avg - P)
        P = project(sdf, P, eps, 1)
    return P


def mesh_sdf(sdf, lo, hi, h, smooth=2):
    vals, lo = sample_grid(sdf, lo, hi, h)
    P, Q = surface_nets(vals, lo, h)
    if len(P) == 0:
        raise RuntimeError('leere Flaeche')
    P = project(sdf, P, h * 0.5, 2)
    if smooth:
        P = relax(P, Q, sdf, h * 0.5, smooth)
    return P, Q
