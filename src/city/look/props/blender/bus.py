# Look-Paket props: New Yorker Stadtbus, moderner 40-Fuß-Niederflurbus (XD40-Klasse), MTA-Farbschema blau-weiß,
# ohne Logos und ohne Linientext. Reale Maße: 12,19 x 2,59 x 3,20 m, Radstand ~7,0 m, Reifen 305/70R22.5.
import math
from math import pi, sin, cos, sqrt
from mathutils import Vector
from lib import *
from vehicles import Body, wheel, pw, lerp, clamp, smooth, stations

L, W = 12.19, 2.59
AXF, AXR = L / 2 - 2.27, -L / 2 + 2.95
R_WHEEL, TIRE_W, RIM_R = .50, .30, .286
ZB = .30
SILL, WTOP, HEAD, ROOF = 1.18, 2.30, 2.70, 2.96
FRONT_DOOR = (4.50, 5.70)
REAR_DOOR = (-1.70, -.45)
DRIVER_WIN = (4.55, 5.85)
# Fensterteilung (Mittelpunkte der schwarzen Pfosten) je Seite
POSTS_L = [4.45, 3.15, 1.85, .55, -.75, -2.05, -3.35, -4.62]
POSTS_R = [4.42, 3.15, 1.85, .55, -.38, -1.77, -3.35, -4.62]
GLASS_Y = (-4.62, 5.75)
TARGETS = (30000, 8000, 1500)

class BusBody(Body):
    def __init__(s):
        Body.__init__(s, dict(L=L, W=W, rc_front=.20, rc_rear=.16))
    def ring_half(s, y):
        w = s.B(y)
        # Front leicht nach hinten geneigt: obere Partie zieht an den Enden etwas ein
        zb = ZB + .06 * smooth(L / 2 - .35, L / 2, y) + .10 * smooth(-L / 2 + .5, -L / 2, y)
        return [
            (0., zb), (w - .07, zb), (w - .012, zb + .06), (w, .62), (w, .96), (w, SILL),
            (w - .018, SILL + .03), (w - .032, WTOP), (w - .03, WTOP + .06), (w - .045, HEAD),
            (w - .17, ROOF - .03), (w * .55, ROOF + .02), (0., ROOF + .03),
        ]
    def ring(s, y):
        hp = s.ring_half(y)
        return [Vector((x, y, z)) for x, z in hp] + [Vector((-x, y, z)) for x, z in reversed(hp[1:-1])]

def near(y, posts, w):
    return any(abs(y - p) < w / 2 for p in posts)

def bus_shell(a, lod):
    b = BusBody()
    spec = dict(L=L, rc_front=.20, rc_rear=.16, keys=[FRONT_DOOR[0], FRONT_DOOR[1], REAR_DOOR[0], REAR_DOOR[1], DRIVER_WIN[0], DRIVER_WIN[1], GLASS_Y[0], AXF, AXR]
                + [p + d for p in POSTS_L + POSTS_R for d in (-.06, .06)])
    ys = stations(dict(spec, L=L), lod) if lod < 2 else sorted(set([round(-L / 2 + L * i / 16, 3) for i in range(17)] + [FRONT_DOOR[0], FRONT_DOOR[1], REAR_DOOR[0], REAR_DOOR[1], GLASS_Y[0], L / 2 - .1, -L / 2 + .08]))
    if lod == 0:
        ys = sorted(set(ys) | {round(-L / 2 + i * .06, 4) for i in range(int(L / .06) + 1)})
    rings = [b.ring(y) for y in ys]
    n = len(rings[0])
    names = ['bus_white', 'glass', 'trim_black', 'underbody', 'bus_blue', 'bus_roof']
    def mat(k, i):
        if k < 0:
            return 0
        y = (ys[k] + ys[k + 1]) / 2
        half = (n + 2) // 2 - 1  # Index des Dachmittelpunkts
        m = i if i < half else (n - 1 - i)
        right = i < half
        if m <= 1: return 3
        if m >= 10: return 5
        front_corner = y > L / 2 - .2
        if right and (FRONT_DOOR[0] <= y <= FRONT_DOOR[1] or REAR_DOOR[0] <= y <= REAR_DOOR[1]):
            if 2 <= m <= 6: return 1 if m >= 3 else 2
            if m in (7, 8): return 2
        if m in (2, 3): return 4
        if m == 4: return 0
        if m == 6:
            if front_corner: return 1
            if not right and DRIVER_WIN[0] <= y <= DRIVER_WIN[1]: return 1
            if GLASS_Y[0] <= y <= GLASS_Y[1]:
                return 2 if near(y, POSTS_R if right else POSTS_L, .12) else 1
            return 0
        if m in (5, 7): return 2 if y > GLASS_Y[0] - .06 else 0
        return 0
    a.add(loft(rings, True, True, True, mats=mat), None, mats=names)
    return b

def bus_parts(a, b, lod):
    yf, yr = L / 2, -L / 2
    q = lod
    bev = .02 if lod < 2 else 0
    # ---------- Front: Scheibe, Rahmen, Zielanzeige, Scheinwerfer, Stoßfänger
    # Frontfläche des Lofts ist offen (siehe build): hier Rahmen um die Scheibe, Kopfteil mit Zielanzeige, Brüstung
    a.add(cube(W - .08, .06, .44, bev), 'trim_black', T(0, yf - .01, ROOF - .19))
    for s in (1, -1):
        a.add(cube(.10, .06, 1.62, 0), 'trim_black', T(s * (W / 2 - .09), yf - .01, 1.83))
    a.add(cube(W - .08, .06, .08, 0), 'trim_black', T(0, yf - .01, 1.06))
    a.add(cube(W - .06, .10, .40, bev), 'bus_white', T(0, yf - .03, .92) )
    a.add(cube(W - .26, .03, 1.42, 0), 'glass', T(0, yf + .03, 1.80) @ R('X', math.radians(-3)))
    if lod < 2:
        a.add(cube(.045, .035, 1.42), 'trim_black', T(0, yf + .045, 1.80) @ R('X', math.radians(-3)))
    a.add(cube(1.95, .03, .26, 0), 'dest_sign', T(0, yf + .035, 2.71))
    a.add(cube(W - .06, .10, .32, bev), 'bus_white', T(0, yf - .02, .55))  # Frontmaske unten

    a.add(cube(W - .06, .11, .26, bev), 'bus_blue', T(0, yf - .015, .72))
    for s in (1, -1):
        for k, (dx, mat_, rr) in enumerate([(.88, 'headlight', .085), (1.07, 'headlight', .085)]):
            a.add(cyl(.11, .11, .04, [16, 10, 6][q]), 'trim_black', T(s * dx, yf + .03, .80) @ R('X', -pi / 2))
            a.add(cyl(rr, rr, .02, [16, 10, 6][q]), mat_, T(s * dx, yf + .05, .80) @ R('X', -pi / 2))
        a.add(cube(.14, .03, .07, .01 if lod < 2 else 0), 'indicator', T(s * .98, yf + .045, .64))
        a.add(cube(.10, .03, .05, 0), 'indicator', T(s * (W / 2 - .12), yf + .02, 2.93))   # Umrissleuchten oben
        if lod < 2:
            a.add(cube(.04, .04, .025, 0), 'indicator', T(s * .3, yf + .01, 2.98))
    a.add(cube(W - .02, .22, .28, .04 if lod < 2 else 0), 'trim_black', T(0, yf + .05, .45))
    if lod == 0:
        # eingeklappter Fahrradträger vor dem Stoßfänger
        for s in (1, -1):
            a.add(sweep([(s * .55, yf + .17, .40), (s * .55, yf + .20, .95), (s * .55, yf + .17, 1.05)], .018, 6, True), 'stainless')
        a.add(sweep([(-.55, yf + .17, 1.05), (.55, yf + .17, 1.05)], .018, 6, True), 'stainless')
        a.add(sweep([(-.55, yf + .2, .70), (.55, yf + .2, .70)], .014, 6, True), 'stainless')
        for s in (-.32, .30):
            a.add(cube(.9, .02, .018), 'trim_black', T(s, yf + .06, 1.17) @ R('Y', s * .9))
    # Spiegel an Bügeln ("Widderhorn"), beide Seiten
    for s in (1, -1):
        p0 = Vector((s * (W / 2 - .08), yf - .05, 2.55))
        p1 = Vector((s * (W / 2 + .12), yf + .28, 2.62))
        p2 = Vector((s * (W / 2 + .20), yf + .45, 2.30))
        a.add(sweep([p0, p1, p2], .022, 6, True), 'trim_black')
        a.add(cube(.07, .26, .42, .03 if lod < 2 else 0), 'trim_black', T(s * (W / 2 + .22), yf + .47, 2.05))
        if lod == 0:
            a.add(cube(.01, .22, .36), 'mirror', T(s * (W / 2 + .185), yf + .47, 2.05))
            a.add(cube(.06, .18, .18, .02), 'trim_black', T(s * (W / 2 + .20), yf + .45, 1.70))
    # ---------- Heck: Motorklappe mit Lüftungsgitter, Leuchten, kleine Heckscheibe
    a.add(cube(1.6, .04, .9, bev), 'trim_black', T(0, yr - .005, 1.25))
    if lod < 2:
        for i in range(8 if lod == 0 else 4):
            a.add(cube(1.5, .03, .03), 'grille', T(0, yr - .02, .88 + i * (.75 / (8 if lod == 0 else 4))))
    a.add(cube(1.5, .03, .35, 0), 'glass', T(0, yr - .02, 2.20))
    a.add(cube(W - .04, .20, .30, .04 if lod < 2 else 0), 'trim_black', T(0, yr - .04, .45))
    for s in (1, -1):
        for k, (z, m_) in enumerate([(1.35, 'taillight'), (1.15, 'taillight'), (.95, 'indicator'), (.75, 'reverse')]):
            a.add(cyl(.085, .085, .03, [16, 10, 6][q]), 'trim_black', T(s * (W / 2 - .18), yr - .005, z) @ R('X', pi / 2))
            a.add(cyl(.07, .07, .02, [16, 10, 6][q]), m_, T(s * (W / 2 - .18), yr - .025, z) @ R('X', pi / 2))
        a.add(cube(.10, .03, .05, 0), 'taillight', T(s * (W / 2 - .12), yr - .01, 2.93))
    a.add(cube(.31, .02, .155, .01), 'plate', T(0, yr - .03, .70))
    # ---------- Seite: Türen (Rahmen), Seitenmarkierungen, Motorgitter links
    xr = W / 2
    for (y0, y1) in (FRONT_DOOR, REAR_DOOR):
        yc = (y0 + y1) / 2
        for (a0, a1) in ((y0, yc), (yc, y1)):
            c = (a0 + a1) / 2; ln = a1 - a0
            for zz in (.42, 2.28):
                a.add(cube(.04, ln, .07), 'trim_black', T(xr + .012, c, zz))
            for yy in (a0 + .03, a1 - .03):
                a.add(cube(.04, .07, 1.9), 'trim_black', T(xr + .012, yy, 1.35))
            if lod == 0:
                a.add(cube(.035, ln - .06, .05), 'trim_black', T(xr + .012, c, 1.20))
                a.add(sweep([(xr + .04, a0 + .15, 1.0), (xr + .04, a0 + .15, 1.7)], .012, 6), 'stainless')
        a.add(cube(.06, y1 - y0 + .1, .05), 'stainless', T(xr - .02, yc, .33))
    if lod < 2:
        for y in (3.0, 0.0, -2.5, -5.3):
            for s in (1, -1):
                a.add(cube(.02, .10, .04), 'indicator', T(s * (W / 2 + .004), y, .55))
        # Motorraumgitter (links hinten) und Kühlerklappe (rechts hinten)
        for s in (1, -1):
            a.add(cube(.02, .9, .5, .01), 'grille', T(s * (W / 2 + .002), -5.25, 1.75 if s < 0 else 1.45))
        if lod == 0:
            for s in (1, -1):
                for i in range(8):
                    a.add(cube(.03, .86, .018), 'bus_white', T(s * (W / 2 + .008), -5.25, (1.75 if s < 0 else 1.45) - .21 + i * .06))
    # Seitliche Zielanzeige hinter der ersten Scheibe rechts
    a.add(cube(.02, .95, .20), 'dest_sign', T(W / 2 - .06, 3.80, 2.10))
    # ---------- Dach: Klimaanlage hinten, Batterie-/Gasverkleidung vorn, Notausstiege
    rb = .05 if lod < 2 else 0
    a.add(cube(2.05, 2.7, .26, rb, 2 if lod == 0 else 1), 'bus_roof', T(0, -3.45, ROOF + .11))
    a.add(cube(2.15, 4.6, .19, rb, 2 if lod == 0 else 1), 'bus_roof', T(0, 2.75, ROOF + .07))
    if lod < 2:
        a.add(cube(1.7, .9, .05, .01), 'grille', T(0, -3.45, ROOF + .25))
        for y in (.0, -1.4):
            a.add(cube(.62, .62, .05, .01), 'bus_roof', T(0, y, ROOF + .04))
    # ---------- Innenraum
    if lod < 2:
        iw = W / 2 - .05
        fl = .40
        # Boden, Podest hinten
        a.add(cube(W - .12, 9.4, .02), 'interior', T(0, 1.15, fl))
        a.add(cube(W - .12, 3.6, .38), 'interior', T(0, -4.25, fl + .19))
        # Wände unter dem Fenster und Decke, nach innen gerichtet
        for s in (1, -1):
            wall = cube(.01, L - .3, SILL - fl + .05)
            bmesh.ops.reverse_faces(wall, faces=wall.faces)
            a.add(wall, 'interior_lt', T(s * (iw - .02), 0, (SILL + fl) / 2))
        ce = cube(W - .14, L - .35, .01)
        bmesh.ops.reverse_faces(ce, faces=ce.faces)
        a.add(ce, 'interior_lt', T(0, 0, WTOP + .08))
        for s in (1, -1):
            a.add(cube(.16, L - 1.0, .02), 'interior_light', T(s * (iw - .30), -.2, WTOP + .065))
        # Rückwand hinter dem Fahrer und Fahrerplatz
        a.add(cube(.9, .05, 1.2, .01), 'interior', T(-.75, 4.45, 1.05))
        a.add(cube(.55, .5, .5, .03), 'interior', T(-.80, 5.0, .75))
        a.add(cube(1.2, .55, .45, .03), 'interior', T(-.55, 5.85, 1.05))
        if lod == 0:
            a.add(torus(.24, .02, 20, 6), 'interior', T(-.80, 5.45, 1.35) @ R('X', -1.0))
        # Sitze: links Paare in Fahrtrichtung, rechts hinter der Hintertür Paare, vorn rechts Längssitze
        def seat(x, y, z, rot=0):
            M = T(x, y, z) @ R('Z', rot)
            a.add(cube(.44, .44, .09, .03 if lod == 0 else 0), 'seat_bus', M @ T(0, 0, .44))
            a.add(cube(.44, .06, .48, .03 if lod == 0 else 0), 'seat_bus', M @ T(0, -.24, .72) @ R('X', -.12))
            if lod == 0:
                a.add(cube(.06, .36, .40), 'interior', M @ T(0, -.02, .20))
        step = .78
        y = 3.4
        while y > -5.8:
            zf = fl if y > -2.45 else fl + .38
            if not (AXF - .7 < y < AXF + .7) or True:
                for x in (-.92, -.48):
                    seat(x, y, zf)
                if y < REAR_DOOR[0] - .2 or (REAR_DOOR[1] + .3 < y < 1.6):
                    for x in (.48, .92):
                        seat(x, y, zf)
            y -= step
        for yy in (2.6, 3.1):
            seat(.95, yy, fl, -pi / 2)
        # Haltestangen: senkrecht am Gang, Handläufe unter der Decke
        nr = 12 if lod == 0 else 5
        for i in range(nr):
            yy = 3.6 - i * (9.0 / (nr - 1))
            for x in ((-.24, .24) if lod == 0 else (.24,)):
                if lod == 1 and i % 2: continue
                zf = fl if yy > -2.45 else fl + .38
                a.add(cyl(.018, .018, WTOP + .08 - zf, 8 if lod == 0 else 5), 'stanchion', T(x, yy, zf))
        for x in (-.42, .42):
            a.add(sweep([(x, 4.0, 2.05), (x, -5.6, 2.05)], .017, 8 if lod == 0 else 5, False), 'stanchion')
        for (y0, y1) in (FRONT_DOOR, REAR_DOOR):
            for yy in (y0 + .1, y1 - .1):
                a.add(cyl(.018, .018, WTOP - .35, 8), 'stanchion', T(W / 2 - .25, yy, fl))

def build():
    objs = []
    meta = {'name': 'bus', 'kind': 'vehicle', 'lods': [], 'render_night': True}
    for lod in range(3):
        nm = f'bus_LOD{lod}'
        sa = Asset(nm + '_shell')
        b = bus_shell(sa, lod)
        shell = sa.to_object(nm + '_shell')
        wheels = [(s * W / 2, y, s) for y in (AXF, AXR) for s in (1, -1)]
        cut_wheel_arches(shell, wheels, R_WHEEL + .06, .34, .2)
        # Frontdeckel oberhalb der Brüstung entfernen, damit man durch die Frontscheibe in den Innenraum sieht
        bm = bmesh.new(); bm.from_mesh(shell.data)
        dead = [f for f in bm.faces if f.normal.y > .9 and all(v.co.y > L / 2 - 1e-3 for v in f.verts)]
        cut = []
        for f in dead:
            cut.append(f)
        if cut:
            zs = [v.co.z for f in cut for v in f.verts]
            # Deckel durch eine Ebene bei z=1,02 teilen und nur den oberen Teil löschen
            geom = list(set(e for f in cut for e in f.edges)) + cut
            res = bmesh.ops.bisect_plane(bm, geom=geom, plane_co=(0, L / 2, 1.02), plane_no=(0, 0, 1))
            up = [f for f in bm.faces if f.normal.y > .9 and all(v.co.y > L / 2 - 1e-3 for v in f.verts) and sum(v.co.z for v in f.verts) / len(f.verts) > 1.02]
            bmesh.ops.delete(bm, geom=up, context='FACES')
        bm.to_mesh(shell.data); bm.free()
        pa = Asset(nm + '_parts')
        bus_parts(pa, b, lod)
        parts = pa.to_object(nm + '_parts')
        ob = join([shell, parts], nm)
        finish(ob, 35)
        wt = tris(wheel('tmp', R_WHEEL, TIRE_W, RIM_R, lod, 'steel'))
        decimate_to(ob, TARGETS[lod] - 4 * wt)
        wh = wheel(f'bus_wheel_LOD{lod}', R_WHEEL, TIRE_W, RIM_R, lod, 'steel')
        objs += [ob, wh]
        meta['lods'].append({'body': tris(ob), 'wheel': tris(wh), 'total': tris(ob) + 4 * tris(wh)})
    tmp = bpy.data.objects.get('tmp')
    for o in list(bpy.data.objects):
        if o.name.startswith('tmp'):
            bpy.data.objects.remove(o)
    lo, hi = bbox([objs[0]])
    meta['dimensionsM'] = [round(hi.x - lo.x, 3), round(hi.z, 3), round(hi.y - lo.y, 3)]
    meta['bodyDimensionsM'] = [W, 3.20, L]
    meta['pivot'] = 'ground, vehicle centre; +Z forward, +Y up, -X = right (curb/door) side'
    meta['wheel'] = {'radius': R_WHEEL, 'width': TIRE_W, 'outer': '-X (three) for right wheels; rotate PI about Y for left wheels'}
    meta['axles'] = [to_three((0, y, R_WHEEL)) for y in (AXF, AXR)]
    meta['wheels'] = [to_three((s * (W / 2 - TIRE_W / 2 - .02), y, R_WHEEL)) + [s] for y in (AXF, AXR) for s in (1, -1)]
    meta['lights'] = ['headlight', 'taillight', 'indicator', 'reverse', 'dest_sign', 'interior_light']
    meta['materials'] = sorted({m.name for o in objs for m in o.data.materials})
    meta['headlights'] = [to_three((s * .97, L / 2 + .05, .80)) for s in (1, -1)]
    meta['taillights'] = [to_three((s * (W / 2 - .18), -L / 2 - .03, 1.25)) for s in (1, -1)]
    meta['reference'] = '40-ft low-floor transit bus (New Flyer XD40 class), MTA blue/white scheme approximated, no logos, neutral destination sign'
    return objs, meta
