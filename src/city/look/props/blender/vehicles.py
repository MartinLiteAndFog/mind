# Look-Paket props: Fahrzeuge (Limousine, Taxi, SUV, Lieferwagen, MTA-Niederflurbus).
# Aufbau über Querschnitt-Lofts, Radkästen per Bool, Materialzuweisung über Flächenlage.
import math
from math import pi, sin, cos, sqrt
from mathutils import Vector, Matrix
from lib import *

def lerp(a, b, t): return a + (b - a) * t
def clamp(x, a=0., b=1.): return max(a, min(b, x))
def smooth(a, b, x):
    t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t)

def pw(pts, y):
    """Stückweise lineare Funktion über y."""
    if y <= pts[0][0]: return pts[0][1]
    for (y0, v0), (y1, v1) in zip(pts, pts[1:]):
        if y <= y1:
            return lerp(v0, v1, (y - y0) / (y1 - y0) if y1 > y0 else 0)
    return pts[-1][1]

# ------------------------------------------------------------------ Rad
def wheel(name, r, width, rim_r, lod, style='alloy'):
    """Ein Rad im Ursprung, Achse entlang X, Außenseite bei +X (Bau-Rahmen)."""
    a = Asset(name)
    seg = [48, 20, 10][lod]
    w = width
    if lod == 2:
        a.add(lathe([(rim_r, -w / 2), (r - .02, -w / 2), (r, -w / 2 + .03), (r, w / 2 - .03), (r - .02, w / 2), (rim_r, w / 2)], 10), 'tire')
        a.add(lathe([(rim_r, w / 2 - .01), (rim_r * .5, w / 2 - .04), (0, w / 2 - .03)], 10), 'rim_steel' if style == 'steel' else 'rim_alloy')
        ob = a.to_object(name, 50)
        ob.data.transform(R('Y', pi / 2))
        return ob
    prof = [(rim_r + .005, -w / 2 + .01), (r - .045, -w / 2 - .004), (r - .012, -w / 2 + .012), (r, -w / 2 + .035)]
    if lod == 0:
        prof += [(r, -w * .17), (r - .009, -w * .15), (r - .009, -w * .10), (r, -w * .08), (r, w * .08), (r - .009, w * .10), (r - .009, w * .15), (r, w * .17)]
    prof += [(r, w / 2 - .035), (r - .012, w / 2 - .012), (r - .045, w / 2 + .004), (rim_r + .005, w / 2 - .01)]
    bm = lathe(prof, seg)
    if lod == 0:
        # Profilblöcke: jeder zweite Umfangsstreifen der Lauffläche liegt 6 mm tiefer
        for v in bm.verts:
            rr = Vector((v.co.x, v.co.y)).length
            if rr > r - .001 and abs(v.co.z) < w / 2 - .03:
                ang = math.atan2(v.co.y, v.co.x)
                k = int(round(ang / (2 * pi / seg)))
                if k % 2 == 0:
                    f = (r - .006) / rr
                    v.co.x *= f; v.co.y *= f
    a.add(bm, 'tire')
    rimmat = {'alloy': 'rim_alloy', 'steel': 'rim_steel', 'dark': 'rim_dark'}[style]
    # Felgenbett, Horn und Schüssel
    rs = [36, 16, 8][lod]
    a.add(lathe([(rim_r - .004, -w / 2 + .02), (rim_r - .004, w / 2 - .03), (rim_r + .012, w / 2 - .012), (rim_r + .006, w / 2 + .002), (rim_r - .012, w / 2 - .004)], rs), rimmat)
    # Bremsscheibe/Rückwand gegen Durchblick
    a.add(cyl(rim_r - .01, rim_r - .01, .01, rs), 'rim_dark', T(0, 0, -.02))
    if style == 'steel':
        # Bus: Aluminium-Scheibenrad mit Handlöchern angedeutet, erhabene Nabe, 10 Radmuttern
        a.add(lathe([(rim_r - .012, w / 2 - .02), (rim_r * .78, w / 2 - .055), (rim_r * .45, w / 2 - .06), (rim_r * .40, w / 2 - .02), (.11, w / 2 - .01), (.08, w / 2 + .03), (.0, w / 2 + .035)], rs), rimmat)
        if lod < 2:
            for i in range(10):
                ang = 2 * pi * i / 10
                a.add(cyl(.013, .011, .025, 6), 'chrome', T(cos(ang) * .145, sin(ang) * .145, w / 2 - .02))
            for i in range(10 if lod == 0 else 0):
                ang = 2 * pi * (i + .5) / 10
                a.add(cyl(.028, .028, .004, 8), 'rim_dark', T(cos(ang) * rim_r * .62, sin(ang) * rim_r * .62, w / 2 - .057))
    else:
        a.add(lathe([(rim_r - .012, w / 2 - .02), (rim_r * .55, w / 2 - .065), (.07, w / 2 - .07), (.0, w / 2 - .07)], rs), 'rim_dark')
        nsp = 5 if lod < 2 else 0
        for i in range(nsp):
            ang = 2 * pi * i / nsp
            for d in ((-.11, 1) if lod == 0 else (0, 1)):
                pass
            for off in ((-.12, .12) if lod == 0 else (0.0,)):
                aa = ang + off
                p0 = Vector((cos(aa) * .055, sin(aa) * .055, w / 2 - .005))
                p1 = Vector((cos(ang + off * .35) * (rim_r - .008), sin(ang + off * .35) * (rim_r - .008), w / 2 - .02))
                bmS, M = rod(p0, p1, .016 if lod == 0 else .024, .011 if lod == 0 else .018, 6, True)
                a.add(bmS, rimmat, M)
        a.add(cyl(.068, .055, .028, [16, 10, 6][lod]), rimmat, T(0, 0, w / 2 - .03))
        if lod == 0:
            for i in range(5):
                ang = 2 * pi * (i + .5) / 5
                a.add(cyl(.009, .008, .02, 6), 'chrome', T(cos(ang) * .045, sin(ang) * .045, w / 2 - .01))
    ob = a.to_object(name, 50)
    ob.data.transform(R('Y', pi / 2))  # lokale Z -> +X
    return ob

# ------------------------------------------------------------------ Karosserie-Loft
class Body:
    def __init__(s, spec):
        s.p = spec
    def B(s, y):
        p = s.p; L = p['L']; W = p['W']
        rf, rr = p['rc_front'], p['rc_rear']
        d = 0
        if y > L / 2 - rf: d = (y - (L / 2 - rf)) / rf; rc = rf
        elif y < -L / 2 + rr: d = ((-L / 2 + rr) - y) / rr; rc = rr
        else: return W / 2
        d = clamp(d, 0, 1)
        return W / 2 - rc + rc * sqrt(max(0, 1 - d * d))
    def ring_half(s, y):
        p = s.p
        sw = s.B(y)
        zb = pw(p['bottom'], y); belt = pw(p['belt'], y); ztop = pw(p['top'], y)
        h = max(0., ztop - belt)
        t = smooth(.05, .32, h)
        G = p['W'] / 2 - p['tumble']
        G = min(G, sw - .06)
        zr = zb + .07
        zlow = zb + .22 * (belt - zb) / .75
        zmid = zb + .62 * (belt - zb)
        zsh = belt - .045
        crown = .015 + .03 * t
        z8 = belt + .02 + max(0., h - .085)
        z9 = belt + .03 + max(0., h - .035)
        pts = [
            (0., zb), (sw - .075, zb), (sw - .028, zr), (sw - .004, zlow), (sw, zmid), (sw - .012, zsh), (sw - .042, belt),
            (sw - .066, belt + .012),
            (lerp(sw - .09, G, t), z8),
            (lerp(sw - .15, G - .065, t), z9),
            (lerp(sw * .55, G * .55, t), max(z9 + .004, ztop + crown * .75)),
            (0., max(z9 + .006, ztop + crown)),
        ]
        # Bugrundung in der Seitenansicht: an den Enden laufen Ober- und Unterkante zusammen
        return pts
    def ring(s, y):
        hp = s.ring_half(y)
        full = [Vector((x, y, z)) for x, z in hp] + [Vector((-x, y, z)) for x, z in reversed(hp[1:-1])]
        return full
    def side_x(s, y, z):
        hp = s.ring_half(y)
        for (x0, z0), (x1, z1) in zip(hp[1:], hp[2:]):
            if z0 <= z <= z1 and z1 > z0:
                return lerp(x0, x1, (z - z0) / (z1 - z0))
        return hp[4][0]

def stations(spec, lod):
    L = spec['L']
    step = [.07, .16, .45][lod]
    ys = set()
    n = int(L / step)
    for i in range(n + 1):
        ys.add(round(-L / 2 + L * i / n, 4))
    # Endrundung dichter
    for side in (1, -1):
        rc = spec['rc_front'] if side > 0 else spec['rc_rear']
        k = [7, 4, 2][lod]
        for i in range(k + 1):
            ang = pi / 2 * i / k
            ys.add(round(side * (L / 2 - rc + rc * sin(ang)), 4))
    for key in ('keys',):
        for y in spec.get(key, []):
            if lod < 2 or abs(y) < L / 2 - .05:
                ys.add(round(y, 4))
    return sorted(y for y in ys if -L / 2 <= y <= L / 2)

def body_mesh(asset, spec, lod):
    b = Body(spec)
    ys = stations(spec, lod)
    rings = [b.ring(y) for y in ys]
    names = ['paint', 'glass', 'trim_black', 'underbody', spec.get('paint', 'paint')]
    P = 4
    def mat(k, i):
        if k < 0:
            return P
        y = (ys[k] + ys[k + 1]) / 2
        n = len(rings[0])
        m = i if i <= 10 else 21 - i
        if m <= 1: return 3
        if spec.get('livery'):
            z = (rings[k][i].z + rings[k][(i + 1) % n].z) / 2
            r = spec['livery'](y, z, m)
            if r: return names.index(r) if r in names else (names.append(r) or len(names) - 1)
        side = 1 if i <= 10 else -1
        for (y0, y1) in spec['side_glass']:
            if y0 <= y <= y1 and m == 7:
                if any(abs(y - pc) < pw_ / 2 for pc, pw_ in spec['pillars']): return 2
                if spec.get('side_glass_right_only') and side < 0 and not (spec['side_glass_right_only'][0] <= y <= spec['side_glass_right_only'][1]):
                    return P
                return 1
        lo, hi = spec['cabin']
        if m == 6 and lo <= y <= hi: return 2
        if m == 7 and lo <= y <= hi: return 2 if spec.get('black_pillars') else P
        if m >= 9:
            ws0, ws1 = spec['windshield']
            if ws0 <= y <= ws1: return 1
            rw = spec.get('rear_window')
            if rw and rw[0] <= y <= rw[1]: return 1
        if m == 8:
            ws0, ws1 = spec['windshield']
            if ws0 <= y <= ws1: return 2
        return P
    bm = loft(rings, True, True, True, mats=mat)
    asset.add(bm, None, mats=names)
    return b, ys

# ------------------------------------------------------------------ Pkw-Bauteile
def car_details(a, b, spec, lod):
    L, W = spec['L'], spec['W']
    yf, yr = L / 2, -L / 2
    paint = spec.get('paint', 'paint')
    zf = spec['head_z']
    # Scheinwerfer: Gehäuse, Linse, Tagfahrlicht-Leiste
    for s in (1, -1):
        x = s * (W / 2 - spec['head_in'])
        ang = -s * math.radians(spec.get('head_wrap', 24))
        M = T(x, yf - spec['head_set'], zf) @ R('Z', ang)
        a.add(cube(spec['head_w'], .14, spec['head_h'], .025 if lod < 2 else 0, 2 if lod == 0 else 1), 'trim_black', M)
        a.add(cube(spec['head_w'] * .92, .14, spec['head_h'] * .78, .02 if lod < 2 else 0, 1), 'headlight', M @ T(0, .012, 0))
        if lod == 0:
            a.add(cube(spec['head_w'] * .8, .14, .018, 0), 'drl', M @ T(0, .016, -spec['head_h'] * .36))
            a.add(cube(.07, .14, spec['head_h'] * .5, .01), 'indicator', M @ T(s * spec['head_w'] * .40, .014, 0))
        # Heckleuchten, um die Ecke gezogen
        x = s * (W / 2 - spec['tail_in'])
        M = T(x, yr + spec['tail_set'], spec['tail_z']) @ R('Z', s * math.radians(spec.get('tail_wrap', 20)))
        a.add(cube(spec['tail_w'], .12, spec['tail_h'], .02 if lod < 2 else 0, 1), 'taillight', M)
        if lod == 0:
            a.add(cube(spec['tail_w'] * .35, .121, spec['tail_h'] * .35, 0), 'reverse', M @ T(-s * spec['tail_w'] * .25, -.002, -spec['tail_h'] * .18))
            a.add(cube(.14, .02, .035, 0), 'reflector', T(s * (W / 2 - .18), yr - .005, spec['bottom'][0][1] + .08))
    # Kühlergrill, untere Öffnung, Kennzeichenflächen (leer)
    gz = spec['grille_z']
    a.add(cube(W * spec.get('grille_w', .40), .06, spec.get('grille_h', .13), .02 if lod < 2 else 0), 'grille', T(0, yf - .01, gz))
    a.add(cube(W * .56, .06, .11, .02 if lod < 2 else 0), 'grille', T(0, yf - .015, spec['bottom'][-1][1] + .12))
    if lod == 0 and spec.get('grille_bars', True):
        for i in range(4):
            a.add(cube(W * spec.get('grille_w', .40) * .96, .065, .008), 'chrome' if spec.get('chrome_bars') else 'trim_black', T(0, yf - .006, gz - .045 + i * .03))
    a.add(cube(.31, .02, .155, .01 if lod < 2 else 0), 'plate', T(0, yf + .012, spec['plate_fz']))
    a.add(cube(.31, .02, .155, .01 if lod < 2 else 0), 'plate', T(0, yr - .012, spec['plate_rz']))
    # Außenspiegel
    ym = spec['windshield'][0] - .02
    zb_ = pw(spec['belt'], ym)
    for s in (1, -1):
        xs = b.side_x(ym, zb_ - .02)
        if lod < 2:
            a.add(cube(.06, .10, .05), 'trim_black', T(s * (xs + .03), ym, zb_ + .03))
        a.add(cube(.13 if lod < 2 else .12, .09, .11, .03 if lod < 2 else 0, 2 if lod == 0 else 1), paint, T(s * (xs + .11), ym - .02, zb_ + .09))
        if lod == 0:
            a.add(cube(.004, .09, .085, 0), 'mirror', T(s * (xs + .11), ym - .066, zb_ + .09) @ R('Z', pi / 2))
            a.add(cube(.10, .02, .014), 'indicator', T(s * (xs + .12), ym + .025, zb_ + .06))
    # Türgriffe, Fugen
    if lod == 0:
        for yd in spec['door_handles']:
            for s in (1, -1):
                zz = pw(spec['belt'], yd) - .07
                a.add(cube(.02, .17, .03, .008), 'chrome' if spec.get('chrome_handles') else spec.get('paint', 'paint'), T(s * (b.side_x(yd, zz) + .006), yd, zz))
        for yd in spec['door_seams']:
            for s in (1, -1):
                hp = b.ring_half(yd)
                path = [Vector((s * (x + .002), yd, z)) for x, z in hp[2:7]]
                a.add(sweep(path, .0045, 4, False), 'trim_black')
        # Scheibenwischer
        y0 = spec['windshield'][1] - .02
        z0 = pw(spec['top'], y0) + .02
        for s in (-.30, .25):
            a.add(cube(.55, .015, .012), 'trim_black', T(s * W * .5, y0, z0 + .01) @ R('Z', .1))
    # Innenraum (nur LOD0/1): Wanne nach innen, Sitze, Armaturenbrett, Lenkrad
    if lod < 2:
        cab0, cab1 = spec['cabin']
        zfloor = spec['bottom'][1][1] + .12
        beltm = min(pw(spec['belt'], cab0), pw(spec['belt'], cab1)) - .02
        iw = W / 2 - .12
        tub = cube(iw * 2, cab1 - cab0, beltm - zfloor)
        bmesh.ops.reverse_faces(tub, faces=tub.faces)
        top = [f for f in tub.faces if f.normal.z < -.5]
        bmesh.ops.delete(tub, geom=top, context='FACES')
        a.add(tub, 'interior', T(0, (cab0 + cab1) / 2, (beltm + zfloor) / 2))
        roofz = pw(spec['top'], (cab0 + cab1) / 2) - .06
        G = W / 2 - spec['tumble'] - .08
        hl = cube(G * 2, (spec['windshield'][0] - (spec['rear_window'] or (cab0, cab0))[1]) * .9, .01)
        bmesh.ops.reverse_faces(hl, faces=[f for f in hl.faces])
        a.add(hl, 'interior_lt', T(0, (spec['windshield'][0] + (spec['rear_window'] or (cab0, cab0))[1]) / 2, pw(spec['top'], (spec['windshield'][0] + (spec['rear_window'] or (cab0, cab0))[1]) / 2) - .06))
        rows = spec['seat_rows']
        for yi, ry in enumerate(rows):
            xs = (-.38, .38) if yi == 0 else (-.40, 0, .40)
            for x in xs:
                sw_ = .48 if yi == 0 else .42
                a.add(cube(sw_, .50, .12, .04 if lod == 0 else 0), 'interior', T(x, ry, zfloor + .26))
                a.add(cube(sw_, .12, .62, .04 if lod == 0 else 0), 'interior', T(x, ry - .28, zfloor + .58) @ R('X', -.18))
                if lod == 0 and yi == 0:
                    a.add(cube(.26, .10, .16, .04), 'interior', T(x, ry - .33, zfloor + .98))
        a.add(cube(W - .22, .45, .20, .05 if lod == 0 else 0), 'interior', T(0, cab1 - .05, beltm - .02))
        if lod == 0:
            a.add(torus(.18, .016, 20, 6), 'interior', T(-.38, rows[0] + .52, beltm + .02) @ R('X', -1.05))

def vehicle(spec, lod, name):
    a = Asset(name + '_shell')
    b, ys = body_mesh(a, spec, lod)
    shell = a.to_object(name + '_shell')
    wheels = []
    for y in spec['axles']:
        for s in (1, -1):
            wheels.append((s * (spec['W'] / 2), y, s))
    cut_wheel_arches(shell, wheels, spec['r'] + spec.get('arch_gap', .045), .30, .2)
    d = Asset(name + '_parts')
    car_details(d, b, spec, lod)
    extra = spec.get('extra')
    if extra: extra(d, b, spec, lod)
    parts = d.to_object(name + '_parts')
    ob = join([shell, parts], name)
    finish(ob, 38)
    return ob

# ------------------------------------------------------------------ Typen (reale Maße, generische Formen)
SEDAN = dict(  # Mittelklasse-Limousine (Camry/Accord-Klasse), generisch
    L=4.88, W=1.84, r=.34, rim_r=.235, tire_w=.235, axles=(1.46, -1.365), tumble=.20, rc_front=.42, rc_rear=.32,
    bottom=[(-2.44, .40), (-2.30, .24), (-1.9, .19), (1.9, .18), (2.30, .26), (2.44, .38)],
    belt=[(-2.44, .80), (-2.36, .97), (-1.6, 1.01), (1.1, .97), (2.1, .84), (2.44, .70)],
    top=[(-2.44, .82), (-2.38, .99), (-2.10, 1.04), (-1.62, 1.08), (-1.48, 1.11), (-.72, 1.40), (-.30, 1.445), (.30, 1.44), (1.12, 1.00), (1.95, .88), (2.30, .80), (2.44, .72)],
    cabin=(-1.45, 1.10), side_glass=[(-1.32, 1.06)], pillars=[(-.05, .11)], windshield=(.34, 1.10), rear_window=(-1.46, -.74),
    keys=[-1.46, -.74, .34, 1.10, -1.32, 1.06, -.105, .005, 1.46, -1.365],
    head_z=.74, head_in=.27, head_set=.135, head_w=.46, head_h=.12, head_wrap=26,
    tail_z=.90, tail_in=.24, tail_set=.10, tail_w=.44, tail_h=.10, tail_wrap=22,
    grille_z=.60, plate_fz=.44, plate_rz=.80, door_handles=(.45, -.55), door_seams=(1.08, -.07, -1.30), seat_rows=(.05, -.85),
    black_pillars=True,
)
TAXI = dict(  # kompaktes Hybrid-SUV, gelb (NYC-Flotte heute überwiegend Hybrid-SUV/-Limousine)
    L=4.60, W=1.86, r=.36, rim_r=.235, tire_w=.225, axles=(1.38, -1.31), tumble=.17, rc_front=.40, rc_rear=.28, paint='paint_taxi',
    bottom=[(-2.30, .46), (-2.12, .26), (-1.7, .21), (1.7, .21), (2.12, .30), (2.30, .44)],
    belt=[(-2.30, .92), (-2.22, 1.05), (-1.4, 1.06), (1.0, 1.02), (1.95, .93), (2.30, .78)],
    top=[(-2.30, 1.02), (-2.24, 1.20), (-2.10, 1.55), (-1.85, 1.66), (-.60, 1.70), (.50, 1.69), (1.08, 1.12), (1.85, .98), (2.18, .90), (2.30, .80)],
    cabin=(-2.05, 1.05), side_glass=[(-1.95, 1.0)], pillars=[(-.12, .10), (-1.25, .14)], windshield=(.52, 1.06), rear_window=(-2.22, -1.90),
    keys=[-2.22, -1.90, .52, 1.06, -1.95, 1.0, -.17, -.07, -1.32, -1.18, 1.38, -1.31],
    head_z=.86, head_in=.25, head_set=.125, head_w=.44, head_h=.11, head_wrap=28,
    tail_z=1.05, tail_in=.20, tail_set=.085, tail_w=.40, tail_h=.12, tail_wrap=30,
    grille_z=.70, grille_h=.16, plate_fz=.50, plate_rz=.78, door_handles=(.40, -.65), door_seams=(1.02, -.12, -1.20), seat_rows=(.0, -.92),
    black_pillars=True,
)
SUV = dict(  # mittelgroßes SUV, generisch
    L=4.86, W=1.93, r=.37, rim_r=.255, tire_w=.245, axles=(1.48, -1.38), tumble=.16, rc_front=.38, rc_rear=.26,
    bottom=[(-2.43, .50), (-2.25, .28), (-1.8, .23), (1.8, .23), (2.25, .32), (2.43, .48)],
    belt=[(-2.43, .98), (-2.36, 1.10), (-1.5, 1.10), (1.05, 1.06), (2.0, 1.00), (2.43, .86)],
    top=[(-2.43, 1.08), (-2.38, 1.30), (-2.28, 1.66), (-2.05, 1.76), (-.5, 1.79), (.55, 1.78), (1.12, 1.18), (1.95, 1.06), (2.30, .98), (2.43, .86)],
    cabin=(-2.25, 1.10), side_glass=[(-2.12, 1.05)], pillars=[(-.10, .11), (-1.30, .16)], windshield=(.58, 1.10), rear_window=(-2.36, -2.06),
    keys=[-2.36, -2.06, .58, 1.10, -2.12, 1.05, -.155, -.045, -1.38, -1.22, 1.48, -1.38],
    head_z=.92, head_in=.26, head_set=.12, head_w=.48, head_h=.11, head_wrap=26,
    tail_z=1.12, tail_in=.20, tail_set=.085, tail_w=.38, tail_h=.14, tail_wrap=34,
    grille_z=.74, grille_w=.50, grille_h=.20, chrome_bars=True, plate_fz=.52, plate_rz=.80, door_handles=(.42, -.62), door_seams=(1.06, -.10, -1.25), seat_rows=(.05, -.85),
    black_pillars=True, chrome_handles=True,
)
VAN = dict(  # Kastenwagen mit Hochdach (Transit/Sprinter-Klasse), generisch, Laderaum ohne Seitenfenster
    L=5.98, W=2.05, r=.36, rim_r=.205, tire_w=.235, axles=(2.04, -1.71), tumble=.07, rc_front=.36, rc_rear=.12,
    bottom=[(-2.99, .48), (-2.90, .34), (-2.5, .30), (2.4, .26), (2.80, .34), (2.99, .44)],
    belt=[(-2.99, 1.20), (-2.95, 1.30), (1.4, 1.22), (2.1, 1.05), (2.75, .96), (2.99, .80)],
    top=[(-2.99, 1.30), (-2.97, 2.30), (-2.80, 2.50), (1.10, 2.50), (1.40, 2.40), (1.95, 1.30), (2.55, 1.10), (2.85, 1.02), (2.99, .86)],
    cabin=(.80, 1.95), side_glass=[(.88, 1.92)], pillars=[], windshield=(1.42, 1.94), rear_window=None,
    keys=[1.42, 1.94, .88, 1.92, .80, 2.04, -1.71],
    head_z=1.00, head_in=.30, head_set=.10, head_w=.42, head_h=.16, head_wrap=30,
    tail_z=1.05, tail_in=.08, tail_set=.04, tail_w=.14, tail_h=.48, tail_wrap=6,
    grille_z=.80, grille_w=.52, grille_h=.22, plate_fz=.50, plate_rz=.56, door_handles=(1.20, .30), door_seams=(1.98, .72, -.80), seat_rows=(1.20,),
    black_pillars=False,
)

def van_extra(a, b, spec, lod):
    L, W = spec['L'], spec['W']
    # Hecktüren: Mittelfuge, Fenster, Griffe; Schiebetürschiene
    a.add(cube(.012, .02, 1.85), 'trim_black', T(0, -L / 2 - .003, 1.35))
    for s in (1, -1):
        a.add(cube(.62, .02, .45, .02), 'glass', T(s * .42, -L / 2 - .004, 1.85))
        if lod == 0:
            a.add(cube(.10, .03, .03, .01), 'trim_black', T(s * .10, -L / 2 - .01, 1.25))
    if lod < 2:
        a.add(cube(.025, 2.3, .035), 'trim_black', T(W / 2 + .004, -.55, 1.18))
        # Stoßfänger vorn/hinten aus schwarzem Kunststoff
        a.add(cube(W * .98, .14, .24, .04), 'trim_black', T(0, L / 2 - .03, .45))
        a.add(cube(W * .96, .12, .20, .03), 'trim_black', T(0, -L / 2 + .02, .42))
        a.add(cube(.05, .40, .30), 'trim_black', T(W / 2 + .004, -1.1, 1.50))

def taxi_extra(a, b, spec, lod):
    # Dachleuchte (neutral, ohne Schrift) auf zwei Füßen
    zt = pw(spec['top'], -.1) + .03
    a.add(cube(.62, .26, .16, .04 if lod < 2 else 0, 2 if lod == 0 else 1), 'taxi_light', T(0, -.05, zt + .13))
    a.add(cube(.66, .30, .03, .01), 'trim_black', T(0, -.05, zt + .04))
    if lod < 2:
        for s in (1, -1):
            a.add(cube(.08, .18, .06), 'trim_black', T(s * .24, -.05, zt + .01))

def suv_extra(a, b, spec, lod):
    if lod < 2:
        for s in (1, -1):
            a.add(cube(.035, 2.6, .035, .01), 'trim_black', T(s * .62, -.55, pw(spec['top'], -.5) + .05))
            a.add(cube(.035, .08, .06), 'trim_black', T(s * .62, .70, pw(spec['top'], -.5) + .03))
            a.add(cube(.035, .08, .06), 'trim_black', T(s * .62, -1.80, pw(spec['top'], -.5) + .03))

TAXI['extra'] = taxi_extra
SUV['extra'] = suv_extra
VAN['extra'] = van_extra
CARS = {'sedan': SEDAN, 'taxi': TAXI, 'suv': SUV, 'van': VAN}
TARGETS_CAR = (18000, 5000, 800)
