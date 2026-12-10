# Look-Paket props: gemeinsame Blender-Helfer (headless, Blender 5.3).
# Bau-Rahmen: Meter, +Y = vorn, +X = rechts (Bordsteinseite), +Z = oben, Boden z=0.
# Vor dem Export wird alles 180° um Z gedreht -> glTF/three: +Z vorn, -X rechts, +Y oben.
import bpy, bmesh, math, json, os
from mathutils import Vector, Matrix
from math import sin, cos, pi

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..', '..'))
OUT_PUBLIC = os.path.join(ROOT, 'public', 'city', 'look', 'props')
OUT_DIST = os.path.join(ROOT, 'dist', 'city', 'look', 'props')
BLEND_DIR = os.path.join(HERE, 'blend')
RENDERS = '/tmp/city-look/props-renders'
for d in (OUT_PUBLIC, OUT_DIST, BLEND_DIR, RENDERS):
    os.makedirs(d, exist_ok=True)

def srgb(h):
    c = [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255]
    return tuple((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)

# Name -> (Farbe sRGB, Rauheit, Metall, Emission sRGB oder None, Glas)
# Albedo bleibt im Bereich 0,04..0,80 (DIRECTION.md).
PALETTE = {
    'paint':        (0xc9ccce, .30, .55, None, False),   # Lack, zur Laufzeit je Instanz eingefärbt
    'paint_taxi':   (0xf2b51d, .32, .35, None, False),
    'bus_white':    (0xd8dadb, .38, .25, None, False),
    'bus_blue':     (0x1f4f9c, .40, .30, None, False),
    'bus_roof':     (0xb9bcbd, .55, .30, None, False),
    'trim_black':   (0x16181a, .55, .10, None, False),
    'rubber':       (0x121314, .85, .00, None, False),
    'underbody':    (0x1b1c1d, .90, .05, None, False),
    'grille':       (0x101112, .45, .40, None, False),
    'chrome':       (0xc9cdd0, .18, 1.0, None, False),
    'tire':         (0x141516, .92, .00, None, False),
    'rim_alloy':    (0xaeb2b5, .32, .90, None, False),
    'rim_steel':    (0xc2c5c6, .28, .95, None, False),
    'rim_dark':     (0x2c2f31, .45, .70, None, False),
    'plate':        (0xd9d7cc, .60, .10, None, False),   # leere Kennzeichenfläche
    'interior':     (0x2a2b2d, .85, .00, None, False),
    'interior_lt':  (0x7c7e80, .80, .00, None, False),
    'seat_bus':     (0x2f4a78, .75, .00, None, False),
    'stanchion':    (0xd9a514, .35, .60, None, False),
    'wheelwell':    (0x0f1011, .95, .00, None, False),
    'galvanized':   (0x8e9497, .55, .80, None, False),
    'pole_grey':    (0x6f777b, .52, .70, None, False),
    'pole_dark':    (0x2b3033, .55, .55, None, False),
    'cast_iron':    (0x24292a, .60, .55, None, False),
    'concrete':     (0x8d8b84, .92, .00, None, False),
    'signal_yellow':(0xc89a2a, .50, .15, None, False),
    'signal_black': (0x24282a, .55, .30, None, False),
    'hydrant_body': (0xb5b8b8, .48, .65, None, False),
    'hydrant_cap':  (0x2a2c2e, .55, .55, None, False),
    'basket_green': (0x2e4a3a, .60, .45, None, False),
    'liner_black':  (0x0f1010, .70, .00, None, False),
    'newsbox':      (0xb03a2e, .40, .45, None, False),
    'sign_blue':    (0x1f4fa0, .45, .20, None, False),
    'sign_white':   (0xdedfdc, .50, .10, None, False),
    'meter_body':   (0x3b4145, .45, .60, None, False),
    'soil':         (0x3d3326, .95, .00, None, False),
    'stainless':    (0xa8adb0, .25, .95, None, False),
    'reflector':    (0x8a2a20, .30, .10, None, False),
    'mirror':       (0x8d969c, .05, 1.0, None, False),
    'glass':        (0x1c2730, .04, .00, None, True),
    'glass_light':  (0x6c7880, .04, .00, None, True),
    # Lichter: eigene emissive Materialien mit sprechenden Namen
    'headlight':    (0xd6dadc, .10, .30, 0xfff3e0, False),
    'drl':          (0xd6dadc, .10, .30, 0xf2f6ff, False),
    'taillight':    (0x7a0d0f, .15, .10, 0xff0603, False),
    'indicator':    (0xb86a10, .20, .10, 0xff9a1a, False),
    'reverse':      (0xc8cacc, .15, .10, 0xfff8ee, False),
    'interior_light':(0xc9ccc8, .40, .00, 0xf4f6ff, False),
    'dest_sign':    (0x15140f, .40, .00, 0xffb43a, False),
    'lamp_emitter': (0xd8d2c4, .30, .00, 0xffd9a0, False),
    'signal_red':   (0x3a0d0a, .20, .00, 0xff2a14, False),
    'signal_amber': (0x3a2a08, .20, .00, 0xffa41a, False),
    'signal_green': (0x08301f, .20, .00, 0x19ffa0, False),
    'ped_hand':     (0x2a1408, .30, .00, 0xff6a20, False),
    'ped_walk':     (0x22231f, .30, .00, 0xf4f4e6, False),
    'screen':       (0x0e1a1c, .20, .00, 0x7fd6ff, False),
    'taxi_light':   (0xd8d4c4, .30, .00, 0xfff0c8, False),
}

def material(name):
    m = bpy.data.materials.get(name)
    if m:
        return m
    col, rough, metal, emi, glass = PALETTE[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value = (*srgb(col), 1)
    p.inputs['Roughness'].default_value = rough
    p.inputs['Metallic'].default_value = metal
    if emi is not None:
        p.inputs['Emission Color'].default_value = (*srgb(emi), 1)
        p.inputs['Emission Strength'].default_value = 2.0
    if glass:
        p.inputs['Transmission Weight'].default_value = .85
        p.inputs['IOR'].default_value = 1.5
        p.inputs['Alpha'].default_value = 1
    m.diffuse_color = (*srgb(col), 1)
    return m

# ---------------------------------------------------------------- Netz-Aufbau
class Asset:
    """Sammelt Teile in einem bmesh mit Material-Indizes."""
    def __init__(self, name):
        self.name = name
        self.bm = bmesh.new()
        self.mats = []
    def mi(self, mat):
        if mat not in self.mats:
            self.mats.append(mat)
        return self.mats.index(mat)
    def add(self, src, mat=None, M=None, smooth=True, mats=None):
        """src: bmesh. mat: Materialname für alle Flächen, oder None -> src-Flächenindizes über mats-Liste."""
        dst = self.bm
        M = M or Matrix.Identity(4)
        vm = {}
        for v in src.verts:
            vm[v] = dst.verts.new(M @ v.co)
        idx = self.mi(mat) if mat else None
        flip = M.to_3x3().determinant() < 0
        for f in src.faces:
            vs = [vm[v] for v in f.verts]
            if flip:
                vs.reverse()
            try:
                nf = dst.faces.new(vs)
            except ValueError:
                continue
            nf.material_index = idx if idx is not None else self.mi(mats[f.material_index])
            nf.smooth = smooth
        src.free()
    def to_object(self, objname, sharp_angle=40):
        me = bpy.data.meshes.new(objname)
        bmesh.ops.remove_doubles(self.bm, verts=self.bm.verts, dist=1e-6)
        self.bm.to_mesh(me)
        self.bm.free()
        for m in self.mats:
            me.materials.append(material(m))
        me.set_sharp_from_angle(angle=math.radians(sharp_angle))
        ob = bpy.data.objects.new(objname, me)
        bpy.context.scene.collection.objects.link(ob)
        return ob

def V(*a):
    return Vector(a if len(a) == 3 else a[0])

def T(x=0, y=0, z=0):
    return Matrix.Translation((x, y, z))

def R(axis, ang):
    return Matrix.Rotation(ang, 4, axis)

def S(x, y=None, z=None):
    y = x if y is None else y
    z = x if z is None else z
    return Matrix.Diagonal((x, y, z, 1))

def align_z(a, b):
    """Matrix, die die lokale Z-Achse von a nach b legt (Länge nicht skaliert)."""
    a, b = Vector(a), Vector(b)
    d = (b - a)
    q = Vector((0, 0, 1)).rotation_difference(d.normalized())
    return Matrix.Translation(a) @ q.to_matrix().to_4x4()

# ---------------------------------------------------------------- Grundkörper (geben bmesh zurück)
def cube(w, d, h, bevel=0.0, seg=1):
    """Quader, Mitte im Ursprung, w=x d=y h=z, optional abgefaste Kanten."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        v.co = Vector((v.co.x * w, v.co.y * d, v.co.z * h))
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges) + list(bm.verts), offset=min(bevel, w * .45, d * .45, h * .45),
                        segments=seg, profile=.5, affect='EDGES', clamp_overlap=True)
    return bm

def cyl(r1, r2, h, seg=16, caps=True):
    """Kegelstumpf entlang Z von 0 bis h."""
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=caps, cap_tris=False, segments=max(3, seg), radius1=r1, radius2=r2, depth=h)
    bmesh.ops.translate(bm, verts=bm.verts, vec=(0, 0, h / 2))
    return bm

def rod(a, b, r1, r2=None, seg=10, caps=True):
    """Stab von Punkt a nach b. Liefert (bmesh, Matrix)."""
    a, b = Vector(a), Vector(b)
    return cyl(r1, r1 if r2 is None else r2, (b - a).length, seg, caps), align_z(a, b)

def sphere(r, seg=12, rings=8):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=max(3, seg), v_segments=max(2, rings), radius=r)
    return bm

def lathe(profile, seg=16, cap0=False, cap1=False, arc=2 * pi, phase=0.0):
    """profile: [(r, z)] von unten nach oben; dreht um Z."""
    bm = bmesh.new()
    full = abs(arc - 2 * pi) < 1e-6
    n = seg if full else seg + 1
    rings = []
    for (r, z) in profile:
        ring = []
        for i in range(n):
            a = phase + arc * i / seg
            ring.append(bm.verts.new((r * cos(a), r * sin(a), z)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        A, B = rings[k], rings[k + 1]
        for i in range(seg):
            j = (i + 1) % n
            if not full and i == seg:
                continue
            try:
                bm.faces.new((A[i], A[j], B[j], B[i]))
            except ValueError:
                pass
    if full:
        if cap0 and profile[0][0] > 1e-6:
            bm.faces.new(list(reversed(rings[0])))
        if cap1 and profile[-1][0] > 1e-6:
            bm.faces.new(rings[-1])
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    return bm

def loft(rings, closed=True, cap0=True, cap1=True, mats=None):
    """rings: Liste von Punktlisten gleicher Länge. mats(k, i) -> Materialindex für Fläche zwischen Ring k/k+1, Punkt i/i+1."""
    bm = bmesh.new()
    vs = [[bm.verts.new(p) for p in ring] for ring in rings]
    n = len(rings[0])
    for k in range(len(vs) - 1):
        for i in range(n if closed else n - 1):
            j = (i + 1) % n
            q = (vs[k][i], vs[k][j], vs[k + 1][j], vs[k + 1][i])
            try:
                f = bm.faces.new(q)
            except ValueError:
                continue
            if mats:
                f.material_index = mats(k, i)
    if cap0:
        try:
            f = bm.faces.new(list(reversed(vs[0])))
            if mats: f.material_index = mats(-1, -1)
        except ValueError:
            pass
    if cap1:
        try:
            f = bm.faces.new(vs[-1])
            if mats: f.material_index = mats(-2, -2)
        except ValueError:
            pass
    return bm

def sweep(path, r, seg=8, caps=True, r_end=None):
    """Rohr entlang einer Punktliste (Paralleltransport-Rahmen)."""
    P = [Vector(p) for p in path]
    tang = []
    for i in range(len(P)):
        a = P[max(0, i - 1)]
        b = P[min(len(P) - 1, i + 1)]
        tang.append((b - a).normalized())
    up = Vector((0, 0, 1)) if abs(tang[0].z) < .9 else Vector((1, 0, 0))
    nrm = tang[0].cross(up).normalized()
    rings = []
    for i, p in enumerate(P):
        if i > 0:
            q = tang[i - 1].rotation_difference(tang[i])
            nrm = (q @ nrm).normalized()
        bi = tang[i].cross(nrm).normalized()
        rr = r if r_end is None else r + (r_end - r) * i / (len(P) - 1)
        rings.append([p + (nrm * cos(2 * pi * j / seg) + bi * sin(2 * pi * j / seg)) * rr for j in range(seg)])
    return loft(rings, True, caps, caps)

def torus(R_, r, segR=24, segr=8, arc=2 * pi):
    bm = bmesh.new()
    full = abs(arc - 2 * pi) < 1e-6
    n = segR if full else segR + 1
    rings = []
    for i in range(n):
        a = arc * i / segR
        c = Vector((R_ * cos(a), R_ * sin(a), 0))
        out = Vector((cos(a), sin(a), 0))
        rings.append([bm.verts.new(c + out * (r * cos(2 * pi * j / segr)) + Vector((0, 0, r * sin(2 * pi * j / segr)))) for j in range(segr)])
    for i in range(segR):
        A, B = rings[i], rings[(i + 1) % n]
        for j in range(segr):
            k = (j + 1) % segr
            bm.faces.new((A[j], B[j], B[k], A[k]))
    return bm

def prism(pts2d, z0, z1):
    """Extrudiert ein 2D-Polygon (x,y) von z0 bis z1."""
    bot = [Vector((x, y, z0)) for x, y in pts2d]
    top = [Vector((x, y, z1)) for x, y in pts2d]
    return loft([bot, top], True, True, True)

def plate(w, h, t=.004):
    return cube(w, t, h)

# ---------------------------------------------------------------- LOD, Zählen, Export
def tris(ob):
    return sum(len(p.vertices) - 2 for p in ob.data.polygons)

def bake_object(ob):
    """Modifikatoren anwenden (über Depsgraph), Objekt ersetzen."""
    dg = bpy.context.evaluated_depsgraph_get()
    ev = ob.evaluated_get(dg)
    me = bpy.data.meshes.new_from_object(ev, preserve_all_data_layers=True, depsgraph=dg)
    old = ob.data
    ob.modifiers.clear()
    ob.data = me
    bpy.data.meshes.remove(old)
    return ob

def decimate_to(ob, target, keep_ratio=1.12):
    t = tris(ob)
    if t <= target * keep_ratio:
        return ob
    m = ob.modifiers.new('dec', 'DECIMATE')
    m.decimate_type = 'COLLAPSE'
    m.ratio = max(.02, target / t)
    m.use_collapse_triangulate = True
    bake_object(ob)
    return ob

def cut_wheel_arches(ob, wheels, radius, depth, width):
    """Radkästen mit Bool-Differenz; Schnittflächen bekommen das Material 'wheelwell'."""
    cutters = []
    for (x, y, side) in wheels:
        a = Asset('cut')
        bm, M = rod((side * (abs(x) + width), y, radius * .98), (side * (abs(x) - depth), y, radius * .98), radius, seg=40)
        a.add(bm, 'wheelwell', M)
        c = a.to_object('cutter')
        cutters.append(c)
    for c in cutters:
        m = ob.modifiers.new('arch', 'BOOLEAN')
        m.operation = 'DIFFERENCE'
        m.object = c
        m.solver = 'EXACT'
        m.material_mode = 'TRANSFER'
    bake_object(ob)
    for c in cutters:
        me = c.data
        bpy.data.objects.remove(c)
        bpy.data.meshes.remove(me)
    return ob

def join(obs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
    bpy.ops.object.join()
    ob = bpy.context.view_layer.objects.active
    ob.name = name; ob.data.name = name
    return ob

def finish(ob, sharp=40):
    ob.data.set_sharp_from_angle(angle=math.radians(sharp))
    return ob

def to_three(v):
    """Bau-Rahmen -> three/glTF-Koordinaten (nach 180°-Drehung und Y-oben)."""
    x, y, z = v
    return [round(-x, 4), round(z, 4), round(y, 4)]

def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def export_asset(name, objects, meta):
    """objects: Liste von Objekten (Namen werden zu glTF-Knoten). Dreht 180° um Z, exportiert GLB."""
    rot = R('Z', pi)
    for ob in objects:
        ob.data.transform(rot)
        ob.data.update()
    bpy.ops.object.select_all(action='DESELECT')
    for ob in objects:
        ob.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    path = os.path.join(OUT_PUBLIC, name + '.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=True,
                              export_apply=True, export_normals=True, export_tangents=False,
                              export_vertex_color='NONE', export_materials='EXPORT', export_extras=False)
    for ob in objects:
        ob.data.transform(rot.inverted())
        ob.data.update()
    import shutil
    shutil.copy(path, os.path.join(OUT_DIST, name + '.glb'))
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(BLEND_DIR, name + '.blend'), compress=True)
    meta['file'] = name + '.glb'
    meta['bytes'] = os.path.getsize(path)
    mp = os.path.join(BLEND_DIR, '..', 'manifest.parts')
    os.makedirs(mp, exist_ok=True)
    with open(os.path.join(mp, name + '.json'), 'w') as f:
        json.dump(meta, f, indent=1)
    return meta

def bbox(objs):
    lo = Vector((1e9, 1e9, 1e9)); hi = -lo
    for ob in objs:
        for v in ob.data.vertices:
            for i in range(3):
                lo[i] = min(lo[i], v.co[i]); hi[i] = max(hi[i], v.co[i])
    return lo, hi

# ---------------------------------------------------------------- Kontrollbild
def render(name, objs, view='34', extra=None, size=(1000, 700), samples=24, night=False):
    sc = bpy.context.scene
    lo, hi = bbox(objs)
    c = (lo + hi) / 2
    dim = hi - lo
    rad = dim.length / 2
    # Boden
    gm = bpy.data.meshes.new('ground')
    bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=max(8, rad * 6)); bm.to_mesh(gm); bm.free()
    g = bpy.data.objects.new('ground', gm); sc.collection.objects.link(g); g.location.z = min(0, lo.z)
    gmat = bpy.data.materials.new('ground_mat'); gmat.use_nodes = True
    gp = gmat.node_tree.nodes['Principled BSDF']; gp.inputs['Base Color'].default_value = (*srgb(0x5a5a57), 1); gp.inputs['Roughness'].default_value = .9
    gm.materials.append(gmat)
    # Licht
    sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 0.25 if night else 4.0; sun.angle = math.radians(2)
    so = bpy.data.objects.new('sun', sun); sc.collection.objects.link(so)
    so.rotation_euler = (math.radians(50), 0, math.radians(-35))
    world = bpy.data.worlds.new('w'); sc.world = world; world.use_nodes = True
    bg = world.node_tree.nodes['Background']
    bg.inputs['Color'].default_value = (*srgb(0x1a2030 if night else 0xa9bfd6), 1); bg.inputs['Strength'].default_value = .15 if night else 1.0
    # Kamera
    cam = bpy.data.cameras.new('cam'); cam.lens = 50
    co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
    dirs = {'34': Vector((1.0, 1.25, .55)), 'side': Vector((1, .0001, .12)), 'rear': Vector((-.9, -1.3, .5)), 'front': Vector((.25, 1, .25))}
    d = dirs.get(view, dirs['34']).normalized()
    dist = rad / math.sin(math.radians(13.5))
    co.location = c + d * dist
    co.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler()
    cam.clip_end = dist * 10
    sc.render.resolution_x, sc.render.resolution_y = size
    try:
        sc.render.engine = 'CYCLES'
        sc.cycles.samples = samples
        sc.cycles.use_denoising = True
        try:
            prefs = bpy.context.preferences.addons['cycles'].preferences
            prefs.compute_device_type = 'METAL'; prefs.get_devices()
            for dv in prefs.devices: dv.use = dv.type == 'METAL'
            if any(dv.use for dv in prefs.devices): sc.cycles.device = 'GPU'
        except Exception:
            pass
    except Exception:
        sc.render.engine = 'BLENDER_EEVEE'
    sc.view_settings.view_transform = 'AgX'
    # Emission im Kontrollbild sichtbar machen
    for m in bpy.data.materials:
        if m.name in PALETTE and PALETTE[m.name][3] is not None:
            m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 6.0 if night else 0.6
    sc.render.filepath = os.path.join(RENDERS, name + ('-' + view if view != '34' else '') + ('-night' if night else '') + '.png')
    bpy.ops.render.render(write_still=True)
    for o in (g, so, co):
        bpy.data.objects.remove(o)
    return sc.render.filepath

def hide_all_but(objs):
    for ob in bpy.context.scene.objects:
        ob.hide_render = ob not in objs
