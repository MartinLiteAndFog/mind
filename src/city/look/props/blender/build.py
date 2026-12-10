# Look-Paket props: Baut, exportiert und rendert Assets.
# Aufruf: Blender -b -P build.py -- [asset ...] [--no-render] [--views 34,side]
import sys, os, json, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib, lib, vehicles
importlib.reload(lib); importlib.reload(vehicles)
from lib import *
import vehicles as VH

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
render_on = '--no-render' not in argv
views = ['34']
if '--views' in argv:
    views = argv[argv.index('--views') + 1].split(',')
names = [a for a in argv if not a.startswith('--') and (argv.index(a) == 0 or argv[argv.index(a) - 1] != '--views')]

def build_car(kind):
    spec = VH.CARS[kind]
    meta = {'name': kind, 'kind': 'vehicle', 'lods': [], 'wheel': {}}
    objs = []
    for lod in range(3):
        ob = VH.vehicle(spec, lod, f'{kind}_LOD{lod}')
        decimate_to(ob, VH.TARGETS_CAR[lod] - [2400, 2200, 220][lod], 1.0)
        wh = VH.wheel(f'{kind}_wheel_LOD{lod}', spec['r'], spec['tire_w'], spec['rim_r'], lod, 'alloy')
        objs += [ob, wh]
        meta['lods'].append({'body': tris(ob), 'wheel': tris(wh), 'total': tris(ob) + 4 * tris(wh)})
    lo, hi = bbox([objs[0]])
    meta['dimensionsM'] = [round(hi.x - lo.x, 3), round(hi.z, 3), round(hi.y - lo.y, 3)]  # W,H,L (three-Reihenfolge wie vehicles.js)
    meta['pivot'] = 'ground, vehicle centre; +Z forward, +Y up, -X = right (curb) side'
    meta['wheel'] = {'radius': spec['r'], 'width': spec['tire_w'], 'outer': '-X (three) for right wheels; rotate PI about Y for left wheels'}
    meta['axles'] = [to_three((0, y, spec['r'])) for y in spec['axles']]
    meta['wheels'] = [to_three((s * (spec['W'] / 2 - spec['tire_w'] / 2 - .01), y, spec['r'])) + [s] for y in spec['axles'] for s in (1, -1)]
    meta['lights'] = sorted({m for o in objs for m in [s.name for s in o.data.materials] if m in ('headlight', 'drl', 'taillight', 'indicator', 'reverse', 'taxi_light')})
    meta['materials'] = sorted({m.name for o in objs for m in o.data.materials})
    meta['headlights'] = [to_three((s * (spec['W'] / 2 - spec['head_in']), spec['L'] / 2 - spec['head_set'] + .06, spec['head_z'])) for s in (1, -1)]
    meta['taillights'] = [to_three((s * (spec['W'] / 2 - spec['tail_in']), -spec['L'] / 2 + spec['tail_set'] - .06, spec['tail_z'])) for s in (1, -1)]
    return objs, meta

BUILDERS = {k: (lambda k=k: build_car(k)) for k in VH.CARS}
try:
    import bus as BUS; importlib.reload(BUS); BUILDERS['bus'] = BUS.build
except ImportError as e:
    print('no bus module', e)
try:
    import furniture as FU; importlib.reload(FU)
    for k in FU.ASSETS: BUILDERS[k] = (lambda k=k: FU.build(k))
except ImportError as e:
    print('no furniture module', e)

def place_wheels_for_render(objs, meta):
    """Für das Kontrollbild: LOD0-Körper + 4 Räder an den Achsen."""
    body = objs[0]; wh = objs[1]
    shown = [body]
    for (x, y, z, s) in meta.get('wheels', []):
        o = bpy.data.objects.new('rw', wh.data)
        bpy.context.scene.collection.objects.link(o)
        # three (x,y,z) -> Bau-Rahmen (-x, z, y)
        o.location = (-x, z, y)
        o.rotation_euler = (0, 0, 0 if s > 0 else pi)
        shown.append(o)
    return shown

todo = names or list(BUILDERS)
for n in todo:
    t0 = time.time()
    reset_scene()
    objs, meta = BUILDERS[n]()
    export_asset(n, objs, meta)
    print('ASSET', n, json.dumps(meta['lods']), meta['bytes'], 'bytes', round(time.time() - t0, 1), 's', flush=True)
    if render_on:
        shown = place_wheels_for_render(objs, meta) if meta['kind'] == 'vehicle' else [objs[0]]
        hide_all_but(shown)
        for v in views:
            render(n, shown, v)
        if meta.get('render_night'):
            render(n, shown, '34', night=True)
# Manifest aus Teilen zusammensetzen
mp = os.path.join(HERE, 'manifest.parts')
man = {'version': 1, 'units': 'metres (multiply by cityScale 0.85 in the scene)', 'generator': 'src/city/look/props/blender/build.py', 'assets': {}}
for fn in sorted(os.listdir(mp)):
    if fn.endswith('.json'):
        man['assets'][fn[:-5]] = json.load(open(os.path.join(mp, fn)))
for d in (OUT_PUBLIC, OUT_DIST):
    json.dump(man, open(os.path.join(d, 'manifest.json'), 'w'), indent=1)
print('MANIFEST', len(man['assets']))
