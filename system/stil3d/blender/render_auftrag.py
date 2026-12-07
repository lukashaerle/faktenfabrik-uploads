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

# ============ AUFWERTEN (Lukas 07.12.: Spielzeug-Look, flau, zu unscharf, Fabrik leer) ============
import random
rnd = random.Random(7)
def nodes_of(m): return m.node_tree.nodes, m.node_tree.links
# 1) Formen: weiche Kanten (Bevel fängt Licht) + glatte Schattierung
meshes = [o for o in sc.objects if o.type == 'MESH' and 'buehne' not in o.name]
for o in meshes:
    if len(o.data.vertices) > 60000: continue
    bv = o.modifiers.new('kante', 'BEVEL'); bv.width = float(opt.get('bevel', 0.0012)); bv.segments = 2; bv.limit_method = 'ANGLE'; bv.angle_limit = math.radians(35); bv.affect = 'EDGES'
    o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons))
    try:
        if hasattr(o.data, 'set_sharp_from_angle'): o.data.set_sharp_from_angle(angle=math.radians(40))
    except Exception: pass
# 2) Materialien: Mikro-Unruhe in Rauheit + feine Beule, Schokolade glänzend, Metall gebürstet, Papier matt
done = set()
for o in meshes:
    for slot in o.material_slots:
        m = slot.material
        if not m or m.name in done or not m.use_nodes: continue
        done.add(m.name); n, L = nodes_of(m); b = n.get('Principled BSDF')
        if not b: continue
        bc = b.inputs['Base Color'].default_value; r, g, bb = bc[0], bc[1], bc[2]
        rough = b.inputs['Roughness'].default_value; met = b.inputs['Metallic'].default_value
        noise = n.new('ShaderNodeTexNoise'); noise.inputs['Scale'].default_value = 900; noise.inputs['Detail'].default_value = 6
        bump = n.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.04; bump.inputs['Distance'].default_value = 0.0004
        L.new(noise.outputs['Fac'], bump.inputs['Height'])
        if not b.inputs['Normal'].is_linked: L.new(bump.outputs['Normal'], b.inputs['Normal'])
        if not b.inputs['Roughness'].is_linked:
            mr = n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = max(0.05, rough - 0.08); mr.inputs['To Max'].default_value = min(1, rough + 0.08)
            sm = n.new('ShaderNodeTexNoise'); sm.inputs['Scale'].default_value = 60; L.new(sm.outputs['Fac'], mr.inputs['Value']); L.new(mr.outputs['Result'], b.inputs['Roughness'])
        braun = r > g > bb and r < 0.5 and r > 0.05 and (r - bb) > 0.03
        if braun and met < 0.3 and not b.inputs['Base Color'].is_linked or (braun and met < 0.3):
            if 'Coat Weight' in b.inputs: b.inputs['Coat Weight'].default_value = 0.35; b.inputs['Coat Roughness'].default_value = 0.18
            if 'Subsurface Weight' in b.inputs: b.inputs['Subsurface Weight'].default_value = 0.08
        if met > 0.5:
            bump.inputs['Strength'].default_value = 0.08
            if 'Anisotropic' in b.inputs: b.inputs['Anisotropic'].default_value = 0.4
# 3) Unschärfe weniger
B0 = float(opt.get('blende', 4.0))
for f, k in enumerate(B['kamera']):
    if f < VON or f >= BIS: continue
    cam_d.dof.aperture_fstop = max(B0, B0 * 0.6 / max(0.05, k[17])); cam_d.dof.keyframe_insert('aperture_fstop', frame=f)
# 4) Fabrikhalle statt Farbwand: Betonboden, Ziegelwand mit Fenstern weit hinten, Säulen, Träger, Rohre, Kisten, Dunst
buehne = [o for o in sc.objects if 'buehne' in o.name]
for o in buehne: o.hide_render = True; o.hide_viewport = True
    # (Keyframes auf hide_render der Bühne überschreiben)
for o in buehne:
    if o.animation_data: o.animation_data_clear()
    o.hide_render = True
def mat_p(name, col, rough=0.6, met=0.0, emit=None, es=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = met
    if emit: b.inputs['Emission Color'].default_value = (*emit, 1); b.inputs['Emission Strength'].default_value = es
    return m
def box(name, loc, dim, m):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = name; o.scale = dim; o.data.materials.append(m); return o
Z0 = -0.32
beton = mat_p('beton', (0.16, 0.16, 0.17), 0.85)
n, L = nodes_of(beton); b = n['Principled BSDF']; nz = n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 8; nz.inputs['Detail'].default_value = 10
cr = n.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color = (0.09, 0.09, 0.1, 1); cr.color_ramp.elements[1].color = (0.14, 0.135, 0.13, 1); L.new(nz.outputs['Fac'], cr.inputs['Fac']); L.new(cr.outputs['Color'], b.inputs['Base Color'])
box('boden', (0, 2.0, Z0 - 0.01), (8, 8, 0.02), beton)
ziegel = mat_p('ziegel', (0.3, 0.12, 0.08), 0.9); n, L = nodes_of(ziegel); b = n['Principled BSDF']
br = n.new('ShaderNodeTexBrick'); br.inputs['Scale'].default_value = 6; br.inputs['Color1'].default_value = (0.32, 0.11, 0.07, 1); br.inputs['Color2'].default_value = (0.22, 0.08, 0.05, 1); br.inputs['Mortar'].default_value = (0.35, 0.33, 0.3, 1)
tcz = n.new('ShaderNodeTexCoord'); L.new(tcz.outputs['Object'], br.inputs['Vector']); L.new(br.outputs['Color'], b.inputs['Base Color'])
wand = box('wand', (0, 3.2, 1.0), (8, 0.1, 2.8), ziegel); wand.rotation_euler = (0, 0, 0)
fenster = mat_p('fenster', (0.8, 0.9, 1.0), 0.2, emit=(0.75, 0.88, 1.0), es=3.0)
for i in range(7):
    box(f'fenster{i}', (-3 + i * 1.0, 3.14, 1.35), (0.55, 0.02, 0.9), fenster)
    for k in range(3): box(f'sprosse{i}_{k}', (-3 + i * 1.0, 3.12, 1.05 + k * 0.3), (0.56, 0.01, 0.015), mat_p('sprosse', (0.05, 0.05, 0.05), 0.5, 0.8))
stahl = mat_p('stahl', (0.35, 0.37, 0.4), 0.45, 0.8); gelb = mat_p('gelbstahl', (0.85, 0.55, 0.02), 0.45, 0.2)
for x in (-2.2, -0.9, 0.9, 2.2):
    for y in (1.3, 2.6):
        box('saeule', (x, y, 0.8), (0.12, 0.12, 2.3), gelb if y < 2 else stahl)
box('traeger', (0, 1.3, 1.9), (6, 0.1, 0.16), stahl); box('traeger2', (0, 2.6, 1.9), (6, 0.1, 0.16), stahl)
for i in range(3):
    bpy.ops.mesh.primitive_cylinder_add(radius=0.03, depth=7, location=(0, 1.0 + i * 0.15, 1.6 + i * 0.07), rotation=(0, math.radians(90), 0)); c = bpy.context.object; c.data.materials.append(stahl)
karton = mat_p('karton', (0.28, 0.19, 0.1), 0.85)
for i in range(14):
    x = rnd.uniform(-2.8, 2.8); y = rnd.uniform(1.0, 2.9)
    if abs(x) < 0.5 and y < 1.4: continue
    hgt = rnd.choice([0.25, 0.35, 0.5]); box('kiste', (x, y, Z0 + hgt / 2), (rnd.uniform(0.3, 0.5), rnd.uniform(0.3, 0.5), hgt), karton)
# zweites Fließband hinten (Fabrik lebt)
box('band2', (0, 1.8, -0.05), (6, 0.35, 0.05), mat_p('gummi2', (0.03, 0.03, 0.035), 0.7)); box('band2w', (0, 1.6, -0.05), (6, 0.03, 0.08), gelb)
# Hängelampen mit echtem Licht + Akzentlicht in Kapitelfarbe (aus der Palette)
for x in (-1.5, 0.0, 1.5):
    bpy.ops.mesh.primitive_cone_add(radius1=0.18, radius2=0.05, depth=0.12, location=(x, 1.0, 1.25)); sch = bpy.context.object; sch.data.materials.append(mat_p('schirm', (0.05, 0.05, 0.05), 0.4, 0.8))
    d = bpy.data.lights.new('lampe', 'SPOT'); d.energy = float(opt.get('lampe', 60)); d.spot_size = math.radians(70); d.color = (1, 0.82, 0.6); d.shadow_soft_size = 0.05
    lo = bpy.data.objects.new('lampe', d); sc.collection.objects.link(lo); lo.location = (x, 1.0, 1.17)
akzent_d = bpy.data.lights.new('akzent', 'AREA'); akzent_d.energy = float(opt.get('akzent', 35)); akzent_d.size = 3
ak = bpy.data.objects.new('akzent', akzent_d); sc.collection.objects.link(ak); ak.location = (0, 2.2, 0.6); ak.rotation_euler = (math.radians(-90), 0, 0)
if pal_nodes:
    an = pal_nodes[0].outputs[0]
    for name, spur in B['objekte'].items():
        if 'buehne' in name:
            for ev in spur:
                if len(ev) > 3:
                    col = [srgb2lin(c) for c in hexrgb(ev[3][0])]; akzent_d.color = col; akzent_d.keyframe_insert('color', frame=ev[0])
# Dunst im Raum (Lichtkegel sichtbar)
sc.world = bpy.data.worlds.new('welt'); sc.world.use_nodes = True; sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.02
if str(opt.get('dunst', '1')) == '1':
    wn = sc.world.node_tree.nodes; vs = wn.new('ShaderNodeVolumeScatter'); vs.inputs['Density'].default_value = float(opt.get('dichte', 0.012)); sc.world.node_tree.links.new(vs.outputs[0], wn['World Output'].inputs['Volume'])
    try: sc.eevee.volumetric_tile_size = '8'; sc.eevee.volumetric_samples = 32; sc.eevee.volumetric_end = 6
    except Exception: pass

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

# Farbe/Kontrast nachschärfen (Compositor)
try:
    sc.use_nodes = True; tree = sc.node_tree if hasattr(sc, 'node_tree') and sc.node_tree else None
    if tree is None and hasattr(sc, 'compositing_node_group'):
        tree = bpy.data.node_groups.new('ff_comp', 'CompositorNodeTree'); sc.compositing_node_group = tree
        gi = tree.nodes.new('NodeGroupInput'); go = tree.nodes.new('NodeGroupOutput'); tree.interface.new_socket('Image', in_out='INPUT', socket_type='NodeSocketColor'); tree.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
        rl = tree.nodes.new('CompositorNodeRLayers'); src = rl.outputs['Image']; out_in = go.inputs[0]
    else:
        rl = tree.nodes.get('Render Layers') or tree.nodes.new('CompositorNodeRLayers'); comp = tree.nodes.get('Composite') or tree.nodes.new('CompositorNodeComposite'); src = rl.outputs['Image']; out_in = comp.inputs['Image']
    tree.links.new(src, out_in)   # erst direkt verbinden, dann Farbe einschieben, wenn es klappt
    try:
        hs = tree.nodes.new('CompositorNodeHueSat')
        sat = float(opt.get('saett', 1.18))
        if 'Saturation' in hs.inputs: hs.inputs['Saturation'].default_value = sat
        else: hs.color_saturation = sat
        tree.links.new(src, hs.inputs['Image']); tree.links.new(hs.outputs['Image'], out_in)
    except Exception as e: print('Sättigung übersprungen:', e, flush=True)
    print('Compositor ok', flush=True)
except Exception as e:
    print('Compositor übersprungen:', e, flush=True)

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
