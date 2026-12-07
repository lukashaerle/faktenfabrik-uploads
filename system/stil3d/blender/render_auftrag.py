# Blender-Brücke, Teil 2: rendert einen Auftrag aus blender_export.py mit EEVEE (auf Lukas' Mac).
#   /Applications/Blender.app/Contents/MacOS/Blender -b -P render_auftrag.py -- <auftragsordner> [--von 0] [--bis N] [--samples 32]
# Erwartet im Auftragsordner: szene.glb, bake.json, auftrag.json. Schreibt bilder/f_00000.png …
# Achsen: three.js (Y oben) -> Blender (Z oben): v_b = C · v_t,  C = [[1,0,0],[0,0,-1],[0,1,0]]; Matrizen: M_b = C · M_t · C⁻¹.
import bpy, json, math, os, sys, time
from mathutils import Matrix

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
DIR = os.path.abspath(argv[0]) if argv else os.path.dirname(os.path.abspath(__file__))
opt = {argv[i][2:]: argv[i + 1] for i in range(1, len(argv) - 1) if argv[i].startswith('--')}
if os.path.exists(os.path.join(DIR, 'optionen.json')): opt = {**json.load(open(os.path.join(DIR, 'optionen.json'))), **opt}
A = json.load(open(os.path.join(DIR, 'auftrag.json'))); B = json.load(open(os.path.join(DIR, 'bake.json')))
N = B['frames']; VON = int(opt.get('von', 0)); BIS = int(opt.get('bis', N)); SAMPLES = int(opt.get('samples', 16)); RT = str(opt.get('rt', '0')) == '1'; PROZENT = int(opt.get('prozent', 100))
OUT = os.path.join(DIR, 'bilder'); os.makedirs(OUT, exist_ok=True)

C = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1))); Ci = C.inverted()
def conv(e):  # three.js matrixWorld (spaltenweise) -> Blender
    m = Matrix([[e[0], e[4], e[8], e[12]], [e[1], e[5], e[9], e[13]], [e[2], e[6], e[10], e[14]], [0, 0, 0, 1]])
    return C @ m @ Ci

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
t0 = time.time()
bpy.ops.import_scene.gltf(filepath=os.path.join(DIR, 'szene.glb'))
print('Import', round(time.time() - t0, 1), 's', flush=True)

# Importierte Lichter weg (wir leuchten selbst), Hierarchie auflösen (jedes Objekt bekommt seine Weltlage direkt)
for o in list(sc.objects):
    if o.type == 'LIGHT': bpy.data.objects.remove(o, do_unlink=True)
objs = {o.name.split('.')[0]: o for o in sc.objects}
for o in sc.objects:
    if o.parent: mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw
for o in sc.objects: o.rotation_mode = 'QUATERNION'

# Bühne: Farbverlauf per Shader, Farben pro Bild aus dem Bake
def buehnen_material(o):
    m = bpy.data.materials.new('buehne'); m.use_nodes = True; nt = m.node_tree; n = nt.nodes; L = nt.links
    bs = n['Principled BSDF']; bs.inputs['Roughness'].default_value = 0.6
    tc = n.new('ShaderNodeTexCoord'); sep = n.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sep.inputs[0])
    h = n.new('ShaderNodeMath'); h.operation = 'DIVIDE'; h.inputs[1].default_value = 1.2; h.use_clamp = True; L.new(sep.outputs['Z'], h.inputs[0])
    hp = n.new('ShaderNodeMath'); hp.operation = 'POWER'; hp.inputs[1].default_value = 0.7; L.new(h.outputs[0], hp.inputs[0])
    ca = n.new('ShaderNodeRGB'); ca.name = 'unten'; cb = n.new('ShaderNodeRGB'); cb.name = 'oben'
    mix = n.new('ShaderNodeMix'); mix.data_type = 'RGBA'; L.new(hp.outputs[0], mix.inputs['Factor']); L.new(ca.outputs[0], mix.inputs[6]); L.new(cb.outputs[0], mix.inputs[7])
    # vorne dunkler: fz = clamp((-y - 0.3)/1.2), Farbe * (1 - 0.55 fz)
    ny = n.new('ShaderNodeMath'); ny.operation = 'MULTIPLY'; ny.inputs[1].default_value = -1; L.new(sep.outputs['Y'], ny.inputs[0])
    fz = n.new('ShaderNodeMapRange'); fz.inputs['From Min'].default_value = 0.3; fz.inputs['From Max'].default_value = 1.5; fz.inputs['To Min'].default_value = 1.0; fz.inputs['To Max'].default_value = 0.45; L.new(ny.outputs[0], fz.inputs['Value'])
    mul = n.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs['Factor'].default_value = 1
    L.new(mix.outputs[2], mul.inputs[6]); L.new(fz.outputs[0], mul.inputs[7]); L.new(mul.outputs[2], bs.inputs['Base Color'])
    o.data.materials.clear(); o.data.materials.append(m); return ca, cb
hexrgb = lambda h: tuple(((h >> s) & 255) / 255 for s in (16, 8, 0))
srgb2lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

pal_nodes = None
for name, spur in B['objekte'].items():
    o = objs.get(name)
    if not o: continue
    if 'buehne' in name and o.type == 'MESH': pal_nodes = buehnen_material(o)
    for ev in spur:
        f, e, v = ev[0], ev[1], ev[2]
        if f < VON - 1 and len(spur) > 1: pass
        o.matrix_world = conv(e); o.hide_render = not v
        o.keyframe_insert('location', frame=f); o.keyframe_insert('rotation_quaternion', frame=f); o.keyframe_insert('scale', frame=f); o.keyframe_insert('hide_render', frame=f)
        if len(ev) > 3 and pal_nodes:
            for node, hx in zip(pal_nodes, ev[3]):
                col = [srgb2lin(c) for c in hexrgb(hx)]; node.outputs[0].default_value = (*col, 1); node.outputs[0].keyframe_insert('default_value', frame=f)
# Sprünge bleiben Sprünge (jedes Bild ist im Bake schon fertig berechnet): Interpolation konstant
for o in sc.objects:
    ad = o.animation_data
    if ad and ad.action:
        for fc in getattr(ad.action, 'fcurves', []):
            for k in fc.keyframe_points: k.interpolation = 'CONSTANT'

# Kamera
cam_d = bpy.data.cameras.new('kamera'); cam = bpy.data.objects.new('kamera', cam_d); sc.collection.objects.link(cam); sc.camera = cam
cam.rotation_mode = 'QUATERNION'; cam_d.sensor_fit = 'VERTICAL'; cam_d.sensor_height = 24; cam_d.clip_start = 0.01; cam_d.clip_end = 30
cam_d.dof.use_dof = str(opt.get('dof', '1')) == '1'; cam_d.dof.aperture_fstop = float(opt.get('blende', 2.2))
for f, k in enumerate(B['kamera']):
    if f < VON or f >= BIS: continue
    e = k[:16]; cam.matrix_world = C @ Matrix([[e[0], e[4], e[8], e[12]], [e[1], e[5], e[9], e[13]], [e[2], e[6], e[10], e[14]], [0, 0, 0, 1]]); cam_d.lens = 12 / math.tan(math.radians(k[16]) / 2); cam_d.dof.focus_distance = k[17]
    cam.keyframe_insert('location', frame=f); cam.keyframe_insert('rotation_quaternion', frame=f); cam_d.keyframe_insert('lens', frame=f); cam_d.dof.keyframe_insert('focus_distance', frame=f)

if str(opt.get('uebersicht', '0')) == '1':   # Fehlersuche: Kamera von schräg oben auf alles, ohne Bake
    if cam.animation_data: cam.animation_data_clear()
    if cam_d.animation_data: cam_d.animation_data_clear()
    cam.rotation_mode = 'XYZ'; cam.location = (1.6, -2.2, 1.4); cam_d.lens = 30; cam_d.dof.use_dof = False
    tz = bpy.data.objects.new('ue_ziel', None); sc.collection.objects.link(tz); tz.location = (0, 0, 0)
    cc = cam.constraints.new('TRACK_TO'); cc.target = tz; cc.track_axis = 'TRACK_NEGATIVE_Z'; cc.up_axis = 'UP_Y'
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03, location=(0, 0, 0))   # Markierung am Ursprung
    print('OBJEKTE', [(o.name, tuple(round(x, 2) for x in o.matrix_world.translation)) for o in sc.objects if o.type == 'MESH'][:25], flush=True)

sc.frame_set(VON); _f = cam.matrix_world.to_3x3() @ __import__('mathutils').Vector((0, 0, -1))
print('KAMERA pos', tuple(round(x, 3) for x in cam.matrix_world.translation), 'blick', tuple(round(x, 3) for x in _f), 'lens', round(cam_d.lens, 1), 'roh', [round(x, 3) for x in B['kamera'][VON][:16]], flush=True)

# Licht wie in buehne(): warme Softbox vorne links oben, türkises Kantenlicht hinten rechts, Deckenstreifen, dunkle Umgebung
def area(name, pos, energy, size, col, ziel=(0, 0, 0.03)):
    typ = 'SPOT' if opt.get('licht') == 'spot' else 'AREA'
    d = bpy.data.lights.new(name, typ); d.energy = energy * (3 if typ == 'SPOT' else 1); d.color = col
    if typ == 'AREA': d.size = size
    else: d.spot_size = 1.2; d.shadow_soft_size = size * 0.15
    o = bpy.data.objects.new(name, d); sc.collection.objects.link(o); o.location = pos
    e = bpy.data.objects.new(name + '_ziel', None); sc.collection.objects.link(e); e.location = ziel
    c = o.constraints.new('TRACK_TO'); c.target = e; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'; return d
L = float(opt.get('licht_k', 0.22))
area('key', (-0.5, -0.9, 0.95), 160 * L, 0.9, (1, 0.93, 0.84))
area('rim', (0.75, 0.5, 0.4), 90 * L * 1.2, 0.35, (0.45, 0.88, 1.0))
area('decke', (0, 0.2, 1.4), 40 * L * 0.5, 2.0, (1, 1, 1))
sc.world = bpy.data.worlds.new('welt'); sc.world.use_nodes = True; sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.03

# EEVEE
engines = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
sc.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in engines else 'BLENDER_EEVEE'
ee = sc.eevee
for k, v in (('taa_render_samples', SAMPLES), ('use_raytracing', RT), ('use_shadows', str(opt.get('schatten', '1')) == '1'), ('shadow_ray_count', 1), ('use_gtao', str(opt.get('ao', '1')) == '1'), ('fast_gi_method', 'GLOBAL_ILLUMINATION')):
    try: setattr(ee, k, v)
    except Exception: pass
try: ee.ray_tracing_options.resolution_scale = '2'
except Exception: pass
vt = [v.identifier for v in type(sc.view_settings).bl_rna.properties['view_transform'].enum_items]
sc.view_settings.view_transform = 'AgX' if 'AgX' in vt else 'Filmic'
try: sc.view_settings.look = opt.get('look', 'AgX - Punchy')
except Exception: pass
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = A['breite'], A['hoehe'], PROZENT
sc.render.fps = A['fps']; FMT = opt.get('format', 'JPEG'); EXT = 'jpg' if FMT == 'JPEG' else 'png'; sc.render.image_settings.file_format = FMT
if FMT == 'JPEG': sc.render.image_settings.quality = 93
sc.render.film_transparent = False

t1 = time.time(); fertig = 0
if str(opt.get('anim', '1')) == '1':
    # Ganze Bildfolge in EINEM Render-Aufruf: Blender behält Shader/Texturen zwischen den Bildern (viel schneller)
    start = VON
    while start < BIS and os.path.exists(os.path.join(OUT, f'f_{start:05d}.{EXT}')): start += 1
    if start < BIS:
        sc.frame_start, sc.frame_end = start, BIS - 1; sc.render.filepath = os.path.join(OUT, 'f_#####')
        def nach_bild(scene, *a):
            print(f'ZEIT Bild {scene.frame_current}: {time.time() - nach_bild.t:.1f} s', flush=True); nach_bild.t = time.time()
        nach_bild.t = time.time(); bpy.app.handlers.render_write.append(nach_bild)
        bpy.ops.render.render(animation=True); fertig = BIS - start
else:
    for f in range(VON, BIS):
        p = os.path.join(OUT, f'f_{f:05d}.png')
        if os.path.exists(p): continue
        tb = time.time(); sc.frame_set(f); sc.render.filepath = p + '.tmp.png'; bpy.ops.render.render(write_still=True); os.replace(p + '.tmp.png', p); fertig += 1
        print(f'ZEIT Bild {f}: {time.time() - tb:.1f} s', flush=True)
open(os.path.join(DIR, 'fertig.txt'), 'w').write(f'{fertig} Bilder, {(time.time() - t1) / max(1, fertig):.2f} s/Bild\n')
print('FERTIG', fertig, 'Bilder', flush=True)
