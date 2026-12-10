# Look-Paket props: New Yorker Straßenmöbel. Reale Maße in Metern; Pivot am Boden (Masten) bzw. Gehäusemitte (Signalgeber).
# "Vorn" = +Y im Bau-Rahmen = +Z in three.
import math
from math import pi, sin, cos
from mathutils import Vector
from lib import *

TARG = (6000, 800, 150)

def seg(n, lod, lo=4):
    return max(lo, int(round(n * [1, .5, .25][lod])))

def octa(r0, r1, z0, z1):
    return lathe([(r0, z0), (r1, z1)], 8, False, False, phase=pi / 8)

# --------------------------------------------------------------- Cobra-Head-Laterne am Oktagonalmast
def streetlight(a, lod):
    # Fuß: achteckig, ausgestellt, mit Revisionsklappe
    a.add(lathe([(.25, 0), (.25, .07), (.21, .11), (.165, .42), (.15, .50), (.125, .56)], 8, True, True, phase=pi / 8), 'pole_grey')
    if lod < 2:
        a.add(cube(.10, .02, .18, .005), 'pole_grey', T(0, .19, .26) @ R('X', -.08))
    # Schaft: achteckig, verjüngt
    a.add(octa(.118, .072, .56, 7.15), 'pole_grey')
    if lod < 2:
        a.add(octa(.09, .09, 6.80, 6.92), 'pole_grey')
        a.add(sphere(.075, 8, 4), 'pole_grey', T(0, 0, 7.15))
    # Ausleger (aufsteigender Bogen)
    path = [(0, 0, 6.86), (0, .12, 7.30), (0, .45, 7.92), (0, 1.05, 8.42), (0, 1.85, 8.70), (0, 2.72, 8.79)]
    if lod == 0:
        from mathutils import geometry
        pts = [Vector(p) for p in path]
        dense = []
        for i in range(len(pts) - 1):
            for k in range(6):
                t = k / 6
                dense.append(pts[i].lerp(pts[i + 1], t))
        dense.append(pts[-1])
        # Glätten
        for _ in range(3):
            dense = [dense[0]] + [(dense[i - 1] + dense[i] * 2 + dense[i + 1]) / 4 for i in range(1, len(dense) - 1)] + [dense[-1]]
        path = dense
    a.add(sweep(path, .052, seg(10, lod), True, .040), 'pole_grey')
    if lod < 2:
        # Stützstrebe unter dem Bogen
        a.add(sweep([(0, 0, 6.35), (0, .5, 7.35), (0, 1.0, 8.05)], .022, seg(6, lod), True), 'pole_grey')
    # Leuchtenkopf: Tropfenform, oben gewölbt, unten flache Wanne mit Glas
    n = seg(16, lod, 6)
    ys = [2.62, 2.70, 2.82, 3.00, 3.20, 3.36, 3.46, 3.50] if lod < 2 else [2.62, 2.9, 3.3, 3.5]
    rings = []
    for y in ys:
        t = (y - 2.62) / .88
        w = .07 + .14 * sin(min(1, t * 1.25) * pi * .62) * (1 - .55 * max(0, t - .7) / .3)
        h = .06 + .10 * sin(min(1, t * 1.15) * pi * .70)
        zc = 8.76 - .02 * t
        ring = []
        for i in range(n):
            ang = pi * i / (n - 1)
            ring.append(Vector((w * cos(ang), y, zc + h * sin(ang) * .9)))
        rings.append(ring)
    a.add(loft(rings, True, True, True), 'pole_grey')
    # Wanne mit Lichtaustritt (lamp_emitter)
    a.add(cube(.30, .58, .035, .015 if lod < 2 else 0), 'lamp_emitter', T(0, 3.07, 8.66))
    a.add(cube(.34, .64, .02, .01 if lod < 2 else 0), 'pole_grey', T(0, 3.06, 8.69))
    if lod == 0:
        a.add(cyl(.03, .03, .05, 8), 'pole_dark', T(0, 2.95, 8.86))  # Fotozelle
    return {'emitters': [to_three((0, 3.07, 8.64))], 'lights': ['lamp_emitter']}

# --------------------------------------------------------------- Fußgängerleuchte (Park, gusseiserner Mast mit Glaskugel)
def ped_lamp(a, lod):
    s = seg(16, lod, 6)
    a.add(lathe([(.20, 0), (.20, .06), (.17, .10), (.15, .30), (.12, .34), (.13, .42), (.09, .55), (.075, .66), (.085, .72)], s, True, True), 'cast_iron')
    # kannelierter Schaft
    sh = lathe([(.075, .72), (.058, 3.20)], seg(24, lod, 6))
    if lod == 0:
        for v in sh.verts:
            ang = math.atan2(v.co.y, v.co.x)
            f = 1 - .07 * (cos(ang * 12) > .3)
            v.co.x *= f; v.co.y *= f
    a.add(sh, 'cast_iron')
    a.add(lathe([(.058, 3.20), (.09, 3.26), (.11, 3.32), (.14, 3.36), (.10, 3.40)], s, False, True), 'cast_iron')
    # Glaskugel (Leuchtkörper), Kappe, Spitze
    gl = [(.10, 3.40), (.17, 3.48), (.205, 3.62), (.20, 3.80), (.16, 3.95), (.11, 4.02)]
    a.add(lathe(gl, s, True, True), 'lamp_emitter')
    a.add(lathe([(.12, 4.01), (.17, 4.05), (.15, 4.09), (.07, 4.14), (.03, 4.22), (.0, 4.30)], s, True, False), 'cast_iron')
    return {'emitters': [to_three((0, 0, 3.73))], 'lights': ['lamp_emitter']}

# --------------------------------------------------------------- Ampelmast mit Auslegerarm (Signalgeber separat)
def signal_mast(a, lod):
    s = seg(16, lod, 6)
    a.add(lathe([(.30, 0), (.30, .05), (.20, .08), (.18, .26)], 8, True, True, phase=pi / 8), 'galvanized')
    if lod < 2:
        for i in range(4):
            ang = pi / 4 + i * pi / 2
            a.add(cyl(.035, .03, .06, 6), 'galvanized', T(.22 * cos(ang), .22 * sin(ang), .05))
    a.add(lathe([(.15, .26), (.105, 6.55)], s), 'galvanized')
    a.add(sphere(.11, s, 4), 'galvanized', T(0, 0, 6.55))
    # Arm: verjüngtes Rohr, leicht steigend, mit Anschlussplatte
    arm = [(0, .06, 5.55), (0, 2.0, 5.88), (0, 4.0, 6.15), (0, 6.12, 6.42)]
    a.add(sweep(arm, .095, seg(12, lod, 6), True, .055), 'galvanized')
    if lod < 2:
        a.add(cube(.30, .05, .40, .01), 'galvanized', T(0, .13, 5.58))
        a.add(sweep([(0, .10, 6.25), (0, 1.6, 6.05)], .025, 6), 'galvanized')  # Zugstange
    # Hänger zum Signalgeber am Armende
    a.add(cyl(.04, .04, .48, seg(8, lod, 4)), 'galvanized', T(0, 6.12, 5.94))
    # Taster für Fußgänger, Schalt-Kasten
    a.add(cube(.10, .08, .16, .01 if lod < 2 else 0), 'galvanized', T(0, .17, 1.08))
    if lod == 0:
        a.add(cyl(.025, .025, .02, 10), 'signal_black', T(0, .215, 1.10) @ R('X', -pi / 2))
    return {'armTip': to_three((0, 6.12, 5.94)), 'lights': []}

# --------------------------------------------------------------- Signalgeber 3-feldrig (30 cm), Pivot = Gehäusemitte
def signal_head(a, lod):
    s = seg(16, lod, 6)
    for i, m in enumerate(('signal_red', 'signal_amber', 'signal_green')):
        z = .34 - i * .34
        a.add(cube(.36, .24, .34, .02 if lod < 2 else 0, 1), 'signal_yellow', T(0, 0, z))
        a.add(cyl(.148, .148, .02, s), 'signal_black', T(0, .12, z) @ R('X', -pi / 2))
        a.add(cyl(.132, .132, .02, s), m, T(0, .13, z) @ R('X', -pi / 2))
        if lod < 2:
            # Schute: oben geschlossene Röhre, unten offen
            v = lathe([(.165, 0), (.165, .25)], s, arc=pi * 1.25, phase=-pi / 2 - pi * .625)
            bmesh.ops.reverse_faces(v, faces=v.faces)
            v2 = lathe([(.172, 0), (.172, .25)], s, arc=pi * 1.25, phase=-pi / 2 - pi * .625)
            a.add(v, 'signal_black', T(0, .12, z) @ R('X', -pi / 2) @ R('Z', 0))
            a.add(v2, 'signal_yellow', T(0, .12, z) @ R('X', -pi / 2))
    a.add(cyl(.05, .05, .08, 8), 'signal_yellow', T(0, 0, .51))
    a.add(cyl(.05, .05, .06, 8), 'signal_yellow', T(0, 0, -.57))
    return {'pivot': 'housing centre; lenses face +Z', 'lights': ['signal_red', 'signal_amber', 'signal_green']}

# --------------------------------------------------------------- Fußgängersignal (Hand / Person), Pivot = Gehäusemitte
def ped_signal(a, lod):
    a.add(cube(.42, .20, .42, .02 if lod < 2 else 0, 1), 'signal_black', T(0, 0, 0))
    a.add(cube(.38, .01, .36), 'trim_black', T(0, .101, 0))
    # Haube (Schirm) oben und seitlich
    if lod < 2:
        a.add(cube(.44, .11, .015), 'signal_black', T(0, .155, .215) @ R('X', .12))
        for sx in (1, -1):
            a.add(cube(.015, .10, .36), 'signal_black', T(sx * .213, .15, .02))
    # Hand (links)
    hx = -.09
    if lod == 0:
        a.add(cube(.075, .004, .085), 'ped_hand', T(hx, .107, -.02))
        for k in range(4):
            a.add(cube(.014, .004, .065), 'ped_hand', T(hx - .03 + k * .02, .107, .05))
        a.add(cube(.014, .004, .045, 0), 'ped_hand', T(hx + .048, .107, .0) @ R('Y', -.6))
    else:
        a.add(cube(.09, .004, .14), 'ped_hand', T(hx, .107, 0))
    # Gehende Person (rechts)
    px = .09
    if lod == 0:
        a.add(cyl(.016, .016, .004, 8), 'ped_walk', T(px + .005, .107, .085) @ R('X', -pi / 2))
        for (p0, p1) in [((.005, .06), (-.005, -.01)), ((-.005, -.01), (-.03, -.09)), ((-.005, -.01), (.03, -.09)), ((0, .045), (-.035, .0)), ((0, .045), (.04, .01))]:
            bm, M = rod((px + p0[0], .107, p0[1]), (px + p1[0], .107, p1[1]), .009, None, 4)
            a.add(bm, 'ped_walk', M)
    else:
        a.add(cube(.06, .004, .16), 'ped_walk', T(px, .107, 0))
    # Rückseite: Versteifungsrippen, Mastschelle
    if lod < 2:
        for zz in (-.12, 0, .12):
            a.add(cube(.36, .02, .025), 'signal_black', T(0, -.105, zz))
    # Halter zur Mastschelle (hinten)
    a.add(cube(.06, .14, .06), 'signal_black', T(0, -.16, .12))
    a.add(cube(.06, .14, .06), 'signal_black', T(0, -.16, -.12))
    return {'pivot': 'housing centre; face +Z; clamp bracket at -Z', 'lights': ['ped_hand', 'ped_walk']}

# --------------------------------------------------------------- Hydrant (NYC, Standrohr mit drei Abgängen)
def hydrant(a, lod):
    s = seg(20, lod, 6)
    a.add(lathe([(.17, 0), (.17, .05), (.14, .07), (.125, .10)], s, True, False), 'hydrant_body')
    if lod < 2:
        for i in range(8 if lod == 0 else 4):
            ang = 2 * pi * i / (8 if lod == 0 else 4)
            a.add(cyl(.014, .014, .025, 6), 'hydrant_cap', T(.15 * cos(ang), .15 * sin(ang), .05))
    a.add(lathe([(.125, .10), (.115, .14), (.112, .50), (.122, .53), (.128, .56)], s), 'hydrant_body')
    # Haube
    a.add(lathe([(.135, .56), (.135, .59), (.12, .63), (.09, .68), (.055, .71), (.04, .72)], s, False, True), 'hydrant_cap')
    a.add(prism([(.028 * cos(2 * pi * k / 5 + pi / 2), .028 * sin(2 * pi * k / 5 + pi / 2)) for k in range(5)], .71, .77), 'hydrant_cap')
    # Abgänge: zwei seitliche Schlauchkupplungen, vorn der große Pumpenstutzen
    for sx in (1, -1):
        a.add(cyl(.045, .045, .07, seg(12, lod, 6)), 'hydrant_body', T(sx * .10, 0, .38) @ R('Y', sx * pi / 2))
        a.add(cyl(.052, .052, .045, 6), 'hydrant_cap', T(sx * .17, 0, .38) @ R('Y', sx * pi / 2))
        if lod == 0:
            a.add(cyl(.016, .016, .02, 5), 'hydrant_cap', T(sx * .214, 0, .38) @ R('Y', sx * pi / 2))
    a.add(cyl(.065, .065, .07, seg(14, lod, 6)), 'hydrant_body', T(0, .10, .40) @ R('X', -pi / 2))
    a.add(cyl(.074, .074, .05, 6), 'hydrant_cap', T(0, .17, .40) @ R('X', -pi / 2))
    if lod == 0:
        a.add(torus(.11, .008, 16, 4), 'hydrant_cap', T(0, 0, .56))
    return {'lights': []}

# --------------------------------------------------------------- Drahtkorb-Mülleimer (NYC)
def litter_basket(a, lod):
    H, r0, r1 = .86, .24, .29
    if lod == 2:
        a.add(lathe([(r0 * .95, .03), (r1, H)], 8, True, False), 'basket_green')
        a.add(lathe([(r1 * .92, H - .02), (r1 * .3, H - .12)], 8, False, True), 'liner_black')
        return {'lights': []}
    nw = 32 if lod == 0 else 14
    nr = 6 if lod == 0 else 3
    sg = 32 if lod == 0 else 14
    # Ringe (Flachstahl), Rand oben als breites Band
    for k in range(nr + 1):
        z = .08 + (H - .14) * k / nr
        rr = r0 + (r1 - r0) * z / H
        a.add(torus(rr, .006, sg, 4), 'basket_green', T(0, 0, z))
    a.add(lathe([(r1 + .005, H - .06), (r1 + .012, H - .055), (r1 + .012, H), (r1 - .01, H + .005), (r1 - .012, H - .06)], sg, False, False), 'basket_green')
    a.add(lathe([(r0 + .006, .0), (r0 + .008, .07), (r0 - .006, .07), (r0 - .006, .0)], sg, False, False), 'basket_green')
    a.add(cyl(r0 - .006, r0 - .006, .012, sg), 'basket_green', T(0, 0, .03))
    for i in range(nw):
        ang = 2 * pi * i / nw
        p0 = (r0 * cos(ang), r0 * sin(ang), .02)
        p1 = (r1 * cos(ang), r1 * sin(ang), H - .03)
        bm, M = rod(p0, p1, .0055, None, 4, False)
        a.add(bm, 'basket_green', M)
    # Sack innen, oben über den Rand geschlagen
    a.add(lathe([(r0 - .02, .05), (r1 - .02, H - .05), (r1 + .006, H + .01), (r1 + .02, H - .07)], sg), 'liner_black')
    a.add(lathe([(r1 - .03, H - .14), (r1 * .5, H - .17), (.0, H - .15)], sg, False, False), 'liner_black')
    return {'lights': []}

# --------------------------------------------------------------- Zeitungsbox (ohne Aufschrift; Lack je Instanz)
def newsbox(a, lod):
    bv = .015 if lod < 2 else 0
    for sx in (1, -1):
        for sy in (1, -1):
            a.add(cube(.03, .03, .40), 'pole_dark', T(sx * .17, sy * .15, .20))
    a.add(cube(.40, .34, .02), 'pole_dark', T(0, 0, .12))
    a.add(cube(.44, .40, .58, bv, 1), 'paint', T(0, 0, .70))
    a.add(cube(.46, .44, .06, bv), 'paint', T(0, -.01, 1.02) @ R('X', .12))
    a.add(cube(.34, .02, .26, .005), 'glass_light', T(0, .202, .78))
    a.add(cube(.30, .01, .22), 'sign_white', T(0, .19, .78))
    a.add(cube(.38, .03, .05, .01), 'pole_dark', T(0, .21, .62))
    a.add(cube(.12, .10, .14, .01), 'stainless', T(.13, .02, 1.11))
    if lod == 0:
        a.add(cube(.03, .02, .06), 'pole_dark', T(.13, .08, 1.13))
        a.add(cube(.10, .02, .12), 'sign_white', T(-.10, .205, .55))
    return {'paintable': True, 'lights': []}

# --------------------------------------------------------------- Bushaltestellenschild (neutral, Piktogramm statt Schrift)
def bus_stop_sign(a, lod):
    s = seg(12, lod, 6)
    a.add(cyl(.05, .045, 3.05, s), 'galvanized', T(0, 0, 0))
    a.add(sphere(.05, s, 4), 'galvanized', T(0, 0, 3.05))
    # Schild oben, zweiseitig, mit Rand
    for sy in (1, -1):
        a.add(cube(.48, .012, 1.0, .01 if lod < 2 else 0), 'sign_blue', T(0, sy * .06, 2.45))
        if lod < 2:
            # Bus-Piktogramm
            a.add(cube(.30, .004, .15, .02), 'sign_white', T(0, sy * .068, 2.62))
            for wx in (-.09, .09):
                a.add(cyl(.026, .026, .004, 10), 'sign_white', T(wx, sy * .068, 2.53) @ R('X', pi / 2))
            for k in range(3):
                a.add(cube(.36, .004, .03), 'sign_white', T(0, sy * .068, 2.30 - k * .09))
    a.add(cube(.50, .14, .04), 'galvanized', T(0, 0, 2.96))
    a.add(cube(.50, .14, .04), 'galvanized', T(0, 0, 1.94))
    # Fahrplankasten (Edelstahl, Glasfront)
    a.add(cube(.36, .10, .85, .015 if lod < 2 else 0), 'stainless', T(0, .09, 1.40))
    a.add(cube(.30, .01, .74), 'sign_white', T(0, .141, 1.40))
    a.add(cube(.31, .006, .76), 'glass_light', T(0, .147, 1.40))
    return {'lights': []}

# --------------------------------------------------------------- Muni-Meter / Parkscheinautomat
def muni_meter(a, lod):
    bv = .02 if lod < 2 else 0
    a.add(cube(.36, .30, .06, bv), 'meter_body', T(0, 0, .03))
    a.add(cube(.24, .20, .90, bv), 'meter_body', T(0, 0, .51))
    a.add(cube(.36, .30, .58, bv, 1), 'meter_body', T(0, .02, 1.24))
    a.add(cube(.38, .34, .05, bv), 'meter_body', T(0, .03, 1.555) @ R('X', .15))
    a.add(cube(.18, .01, .10), 'screen', T(0, .175, 1.38))
    if lod < 2:
        for i in range(3):
            for j in range(3):
                a.add(cube(.025, .012, .018), 'stainless', T(-.04 + i * .04, .176, 1.24 - j * .03))
        a.add(cube(.10, .02, .03), 'trim_black', T(.08, .176, 1.10))
        a.add(cube(.20, .02, .08), 'stainless', T(0, .176, .98))
    # Mast mit Hinweisschild oben (ohne Schrift)
    a.add(cyl(.02, .02, .55, seg(8, lod, 4)), 'galvanized', T(-.12, -.06, 1.58))
    a.add(cube(.28, .015, .22, .005), 'sign_blue', T(-.12, -.06, 2.0))
    if lod < 2:
        a.add(cube(.24, .017, .18), 'sign_white', T(-.12, -.06, 2.0))
        a.add(cube(.20, .019, .14), 'sign_blue', T(-.12, -.06, 2.0))
    return {'lights': ['screen']}

# --------------------------------------------------------------- Poller
def bollard(a, lod):
    s = seg(16, lod, 6)
    a.add(lathe([(.14, 0), (.14, .03), (.11, .05), (.105, .90), (.10, .93), (.075, .98), (.03, 1.0), (.0, 1.0)], s, True, False), 'pole_dark')
    if lod < 2:
        a.add(lathe([(.108, .80), (.108, .86)], s), 'sign_white')
    return {'lights': []}

# --------------------------------------------------------------- Fahrradständer ("Hump"-Bügel)
def bike_rack(a, lod):
    n = [24, 10, 6][lod]
    pts = []
    for i in range(n + 1):
        t = i / n
        x = -.45 + .9 * t
        u = abs(x) / .45
        z = .02 + .78 * (1 - u ** 6) ** .5 + .035 * (cos(pi * min(1, abs(x) / .2)) + 1) / 2
        pts.append((x, 0, z))
    pts[0] = (-.45, 0, 0); pts[-1] = (.45, 0, 0)
    a.add(sweep(pts, .03, seg(10, lod, 4), True), 'pole_dark')
    for x in (-.45, .45):
        a.add(cube(.12, .12, .012), 'pole_dark', T(x, 0, .006))
    return {'lights': []}

# --------------------------------------------------------------- Baumschutzgitter (ohne Baum; nicht platziert)
def tree_guard(a, lod):
    Lx, Ly, H = 1.2, 2.4, .46
    a.add(cube(Lx - .04, Ly - .04, .02), 'soil', T(0, 0, .01))
    posts = [(sx * Lx / 2, sy * Ly / 2) for sx in (1, -1) for sy in (1, -1)] + [(sx * Lx / 2, 0) for sx in (1, -1)]
    for (x, y) in posts:
        a.add(cube(.04, .04, H), 'basket_green', T(x, y, H / 2))
        if lod < 2:
            a.add(sphere(.03, 6, 3), 'basket_green', T(x, y, H))
    for z in ((.12, H - .04) if lod < 2 else (H - .04,)):
        for sx in (1, -1):
            a.add(cube(.025, Ly, .025), 'basket_green', T(sx * Lx / 2, 0, z))
        for sy in (1, -1):
            a.add(cube(Lx, .025, .025), 'basket_green', T(0, sy * Ly / 2, z))
    if lod == 0:
        for sx in (1, -1):
            for k in range(9):
                y = -Ly / 2 + Ly * (k + .5) / 9
                a.add(cube(.012, .012, H - .16), 'basket_green', T(sx * Lx / 2, y, .12 + (H - .16) / 2))
        for sy in (1, -1):
            for k in range(4):
                x = -Lx / 2 + Lx * (k + .5) / 4
                a.add(cube(.012, .012, H - .16), 'basket_green', T(x, sy * Ly / 2, .12 + (H - .16) / 2))
    return {'lights': []}

ASSETS = {
    'streetlight': (streetlight, 'Cobra-Head-Leuchte am Oktagonalmast (NYC DOT), Kopf ~8,6 m'),
    'ped_lamp': (ped_lamp, 'Fußgänger-/Parkleuchte, gusseiserner kannelierter Mast mit Glaskugel'),
    'signal_mast': (signal_mast, 'Ampelmast mit 6,1-m-Auslegerarm, verzinkt'),
    'signal_head': (signal_head, 'Signalgeber 3x30 cm mit Schuten'),
    'ped_signal': (ped_signal, 'Fußgängersignal Hand/Person mit Haube'),
    'hydrant': (hydrant, 'NYC-Hydrant, Standrohr mit zwei Schlauch- und einem Pumpenabgang'),
    'litter_basket': (litter_basket, 'NYC-Drahtkorb, grün, mit Sack'),
    'newsbox': (newsbox, 'Zeitungsbox ohne Aufschrift (Lack je Instanz)'),
    'bus_stop_sign': (bus_stop_sign, 'Bushaltestellenschild mit Fahrplankasten, Piktogramm statt Schrift'),
    'muni_meter': (muni_meter, 'Parkscheinautomat (Muni-Meter) mit Hinweisschild ohne Schrift'),
    'bollard': (bollard, 'Stahlpoller mit Reflexring'),
    'bike_rack': (bike_rack, 'Fahrradbügel (Hump-Form)'),
    'tree_guard': (tree_guard, 'Baumschutzgitter 1,2 x 2,4 m mit Erdfläche'),
}

def build(name):
    fn, desc = ASSETS[name]
    objs = []
    meta = {'name': name, 'kind': 'furniture', 'description': desc, 'lods': []}
    for lod in range(3):
        a = Asset(f'{name}_LOD{lod}')
        info = fn(a, lod)
        ob = a.to_object(f'{name}_LOD{lod}', 40)
        decimate_to(ob, TARG[lod], 1.25)
        objs.append(ob)
        meta['lods'].append({'total': tris(ob)})
    meta.update(info)
    lo, hi = bbox([objs[0]])
    lo3, hi3 = to_three(lo), to_three(hi)
    meta['boundsM'] = {'min': [min(lo3[i], hi3[i]) for i in range(3)], 'max': [max(lo3[i], hi3[i]) for i in range(3)]}
    meta['materials'] = sorted({m.name for o in objs for m in o.data.materials})
    meta.setdefault('pivot', 'ground, base centre; front faces +Z')
    if name in ('streetlight', 'ped_lamp'):
        meta['render_night'] = True
    return objs, meta
