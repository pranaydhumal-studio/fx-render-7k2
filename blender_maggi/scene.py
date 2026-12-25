# Blender pure-3D proof sample: Maggi factory (generic, unbranded)
# Shot A f1-187 rollers/dough/strands, Shot B f188-365 fryer hero.
import bpy, math, random, sys
from mathutils import Vector

random.seed(7)
argv = sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
START = int(argv[0]) if len(argv) > 0 else 1
END = int(argv[1]) if len(argv) > 1 else 365
OUT = argv[2] if len(argv) > 2 else '/tmp/frames/frame_'
SAMPLES = int(argv[3]) if len(argv) > 3 else 48

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.frame_start, sc.frame_end = START, END
sc.render.fps = 30
sc.render.resolution_x, sc.render.resolution_y = 720, 1280
sc.render.resolution_percentage = 100
sc.render.engine = 'CYCLES'
cy = sc.cycles
cy.samples = SAMPLES
cy.use_denoising = True
try: cy.denoiser = 'OPENIMAGEDENOISE'
except Exception: pass
cy.use_adaptive_sampling = True
cy.adaptive_threshold = 0.05
cy.max_bounces = 6; cy.diffuse_bounces = 3; cy.glossy_bounces = 3
cy.transmission_bounces = 2; cy.volume_bounces = 0; cy.transparent_max_bounces = 4
cy.use_light_tree = True
sc.render.image_settings.file_format = 'PNG'
sc.render.filepath = OUT
try:
    sc.view_settings.view_transform = 'AgX'
    sc.view_settings.look = 'Medium Contrast'
except Exception:
    sc.view_settings.view_transform = 'Filmic'
sc.view_settings.exposure = -0.35

# ---------- materials ----------
def principled(mat):
    return next(n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')

def set_in(bsdf, names, val):
    for n in names:
        if n in bsdf.inputs:
            bsdf.inputs[n].default_value = val; return

def mat(name, color, metal=0.0, rough=0.5, noise_scale=0, bump=0.0,
        subsurface=0.0, alpha=1.0, emission=None, emission_strength=0.0,
        clearcoat=0.0, color2=None, stretch=(1,1,1)):
    m = bpy.data.materials.new(name); m.use_nodes = True
    bsdf = principled(m)
    lin = lambda c: tuple(v ** 2.2 for v in c)
    set_in(bsdf, ['Base Color'], (*lin(color), 1))
    set_in(bsdf, ['Metallic'], metal)
    set_in(bsdf, ['Roughness'], rough)
    set_in(bsdf, ['Alpha'], alpha)
    set_in(bsdf, ['Subsurface Weight', 'Subsurface'], subsurface)
    set_in(bsdf, ['Coat Weight', 'Clearcoat'], clearcoat)
    if emission:
        set_in(bsdf, ['Emission Color', 'Emission'], (*emission, 1))
        set_in(bsdf, ['Emission Strength'], emission_strength)
    if alpha < 1:
        try: m.blend_method = 'BLEND'
        except Exception: pass
    if noise_scale:
        nt = m.node_tree
        tex = nt.nodes.new('ShaderNodeTexCoord')
        mp = nt.nodes.new('ShaderNodeMapping')
        mp.inputs['Scale'].default_value = stretch
        nz = nt.nodes.new('ShaderNodeTexNoise')
        nz.inputs['Scale'].default_value = noise_scale
        nz.inputs['Detail'].default_value = 5.0
        nz.inputs['Roughness'].default_value = 0.75
        nt.links.new(tex.outputs['Object'], mp.inputs['Vector'])
        nt.links.new(mp.outputs['Vector'], nz.inputs['Vector'])
        if color2:
            ramp = nt.nodes.new('ShaderNodeValToRGB')
            ramp.color_ramp.elements[0].color = (*lin(color), 1)
            ramp.color_ramp.elements[1].color = (*lin(color2), 1)
            nt.links.new(nz.outputs['Fac'], ramp.inputs['Fac'])
            nt.links.new(ramp.outputs['Color'], bsdf.inputs['Base Color'])
        if bump:
            bp = nt.nodes.new('ShaderNodeBump')
            bp.inputs['Strength'].default_value = bump
            bp.inputs['Distance'].default_value = 0.03
            nt.links.new(nz.outputs['Fac'], bp.inputs['Height'])
            nt.links.new(bp.outputs['Normal'], bsdf.inputs['Normal'])
    return m

STEEL   = mat('steel', (0.8,0.82,0.85), metal=0.88, rough=0.3, noise_scale=14, bump=0.25, stretch=(1,14,1), color2=(0.58,0.6,0.64))
STEEL_D = mat('steel_dark', (0.30,0.32,0.35), metal=0.9, rough=0.45, noise_scale=10, bump=0.3, color2=(0.2,0.21,0.23))
CHROME  = mat('chrome', (0.85,0.87,0.9), metal=1.0, rough=0.12)
DOUGH   = mat('dough', (0.94,0.86,0.68), rough=0.66, subsurface=0.35, noise_scale=4.5, bump=0.9, color2=(0.82,0.7,0.46))
STRAND  = mat('strand', (0.95,0.78,0.42), rough=0.45, subsurface=0.25, noise_scale=18, bump=0.35, color2=(0.85,0.62,0.28))
CAKE    = mat('cake', (0.92,0.64,0.22), rough=0.5, subsurface=0.2, noise_scale=22, bump=0.8, color2=(0.68,0.42,0.14))
OIL     = mat('oil', (0.85,0.42,0.02), rough=0.06, clearcoat=1.0, noise_scale=6, bump=0.6, color2=(0.98,0.6,0.06))
FOAM    = mat('foam', (0.98,0.88,0.62), rough=0.35, subsurface=0.4, noise_scale=30, bump=0.6)
BELT    = mat('belt', (0.07,0.08,0.09), rough=0.85, noise_scale=26, bump=0.5, color2=(0.14,0.15,0.16))
FLOOR   = mat('floor', (0.16,0.17,0.19), rough=0.55, noise_scale=5, bump=0.4, color2=(0.1,0.11,0.12))
WALL    = mat('wall', (0.36,0.42,0.46), rough=0.8, noise_scale=4, bump=0.3, color2=(0.28,0.33,0.37))
YELLOW  = mat('safety_yellow', (0.95,0.72,0.05), rough=0.5, noise_scale=8, bump=0.3, color2=(0.8,0.58,0.04))
RED     = mat('machine_red', (0.62,0.08,0.05), rough=0.4, clearcoat=0.5, noise_scale=8, bump=0.25, color2=(0.45,0.05,0.04))
GLASSW  = mat('window', (0.65,0.8,0.9), rough=0.2, emission=(0.55,0.72,0.85), emission_strength=0.9)
LAMP    = mat('lamp', (1,0.9,0.75), emission=(1,0.85,0.6), emission_strength=3)

# ---------- geometry helpers ----------
def finish(obj, material=None, bevel=0.0, smooth=False):
    if material: obj.data.materials.append(material)
    if bevel:
        mod = obj.modifiers.new('bev', 'BEVEL'); mod.width = bevel; mod.segments = 2
    if smooth:
        for p in obj.data.polygons: p.use_smooth = True
    return obj

def box(name, loc, dims, material, bevel=0.02, rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.active_object; o.name = name; o.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(o, material, bevel)

def cyl_x(name, loc, radius, length, material, verts=48):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=length,
                                        location=loc, rotation=(0, math.pi/2, 0))
    o = bpy.context.active_object; o.name = name
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
    return finish(o, material, smooth=True)

def cyl_z(name, loc, radius, depth, material, verts=32):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=loc)
    o = bpy.context.active_object; o.name = name
    return finish(o, material, smooth=True)

def sphere(name, loc, scale, material):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, location=loc)
    o = bpy.context.active_object; o.name = name; o.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(o, material, smooth=True)

def curve_obj(name, splines, bevel, material):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'
    cu.bevel_depth = bevel; cu.bevel_resolution = 2; cu.resolution_u = 6
    for pts in splines:
        sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts)-1)
        for bp, co in zip(sp.bezier_points, pts):
            bp.co = co; bp.handle_left_type = bp.handle_right_type = 'AUTO'
    o = bpy.data.objects.new(name, cu); sc.collection.objects.link(o)
    cu.materials.append(material)
    return o

def key(obj, frame, loc=None, rot=None, scale=None):
    if loc: obj.location = loc; obj.keyframe_insert('location', frame=frame)
    if rot: obj.rotation_euler = rot; obj.keyframe_insert('rotation_euler', frame=frame)
    if scale: obj.scale = scale; obj.keyframe_insert('scale', frame=frame)

def set_interp(obj, mode='LINEAR'):
    if obj.animation_data and obj.animation_data.action:
        for fc in obj.animation_data.action.fcurves:
            for kp in fc.keyframe_points: kp.interpolation = mode

def room(cx, warm=True):
    box('floor', (cx, 0.5, -0.05), (11, 9, 0.1), FLOOR, bevel=0)
    box('wall', (cx, 3.6, 2.6), (11, 0.2, 5.4), WALL, bevel=0)
    for i in range(-2, 3):  # wall panel seams + windows
        box('seam', (cx + i*2.2, 3.48, 2.6), (0.05, 0.04, 5.4), STEEL_D, bevel=0)
        if i % 2 == 0:
            box('window', (cx + i*2.2, 3.47, 3.9), (1.6, 0.05, 1.1), GLASSW, bevel=0.01)
    for i in range(-1, 2):  # ceiling lamps + pipes
        box('lampbar', (cx + i*3.0, 0.6, 4.9), (1.9, 0.18, 0.08), LAMP, bevel=0.02)
        cyl_x('pipe', (cx + i*3.0, 3.3, 4.55), 0.09, 2.6, STEEL)
    # side crates / barrels for depth
    for dx, dz in [(-3.4, 0.45), (3.5, 0.45), (3.5, 1.32)]:
        box('crate', (cx+dx, 2.6, dz), (0.9, 0.9, 0.85), STEEL_D, bevel=0.03)
    cyl_z('barrel', (cx-3.6, 1.6, 0.55), 0.42, 1.1, RED)
    cyl_z('barrel2', (cx+3.7, 1.4, 0.55), 0.42, 1.1, YELLOW)

def lights(cx, key_color=(1, 0.88, 0.72), key_energy=520):
    def area(name, loc, energy, size, color, target):
        ld = bpy.data.lights.new(name, 'AREA'); ld.energy = energy
        ld.shape = 'RECTANGLE'; ld.size = size; ld.size_y = size*0.5; ld.color = color
        o = bpy.data.objects.new(name, ld); sc.collection.objects.link(o); o.location = loc
        d = Vector(target) - Vector(loc)
        o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        return o
    area('key', (cx-2.6, -3.4, 5.2), key_energy, 3.2, key_color, (cx, 0, 1.2))
    area('fill', (cx+3.2, -3.0, 3.4), 170, 2.6, (0.75, 0.85, 1.0), (cx, 0, 1.2))
    area('rim', (cx+0.6, 3.0, 4.6), 380, 2.4, (1, 0.95, 0.85), (cx, 0, 1.4))
    area('top', (cx, -0.4, 5.6), 220, 3.6, (1, 0.94, 0.84), (cx, 0, 1.0))

# world
world = bpy.data.worlds.new('W'); sc.world = world; world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs['Color'].default_value = (0.10, 0.13, 0.17, 1)
bg.inputs['Strength'].default_value = 0.3

def softbox(cx):
    m = mat('softbox', (1,1,1), emission=(1,0.96,0.9), emission_strength=4)
    for loc, rot, dims in [((cx, -4.5, 5.4), (math.radians(50),0,0), (6,2.2,0.05)),
                           ((cx-5.2, -1.5, 3.2), (0,math.radians(65),0), (0.05,3.4,2.2)),
                           ((cx+5.2, -1.5, 3.2), (0,math.radians(-65),0), (0.05,3.4,2.2))]:
        o = box('softbox', loc, dims, m, bevel=0, rot=rot)
        o.visible_camera = False
        o.visible_shadow = False

# ================= SHOT A: rollers =================
room(0); lights(0); softbox(0)
# machine frame
for sx in (-1.95, 1.95):
    box('frame', (sx, 0, 1.55), (0.34, 1.15, 3.1), RED, bevel=0.04)
    box('foot', (sx, 0, 0.09), (0.7, 1.5, 0.18), STEEL_D, bevel=0.03)
    for bz in (0.5, 1.1, 2.7):
        cyl_x('bolt', (sx + (0.19 if sx > 0 else -0.19), -0.42, bz), 0.055, 0.06, CHROME, verts=6)
box('topbar', (0, 0, 3.18), (4.25, 1.0, 0.3), RED, bevel=0.04)
box('hazard', (0, -0.53, 3.18), (4.25, 0.03, 0.16), YELLOW, bevel=0)
# rollers
roller_top = cyl_x('roller_top', (0, 0.12, 2.28), 0.46, 3.55, STEEL, verts=64)
roller_bot = cyl_x('roller_bot', (0, 0.12, 1.38), 0.46, 3.55, STEEL, verts=64)
for r, z in ((roller_top, 2.28), (roller_bot, 1.38)):
    for sx in (-1.86, 1.86):
        cyl_x('axle', (sx, 0.12, z), 0.13, 0.35, STEEL_D)
# gears on right frame
def gear(cx, cy_, cz, radius):
    g = cyl_x('gear', (cx, cy_, cz), radius, 0.16, STEEL_D, verts=32)
    teeth = []
    for i in range(12):
        a = i / 12 * math.tau
        t = box('tooth', (cx, cy_ + math.cos(a)*(radius+0.05), cz + math.sin(a)*(radius+0.05)),
                (0.16, 0.13, 0.13), STEEL_D, bevel=0.01, rot=(a, 0, 0))
        teeth.append(t)
    bpy.ops.object.select_all(action='DESELECT')
    g.select_set(True)
    for t in teeth: t.select_set(True)
    bpy.context.view_layer.objects.active = g
    bpy.ops.object.join()
    return g
gear1 = gear(2.22, 0.12, 2.28, 0.34)
gear2 = gear(2.22, 0.12, 1.38, 0.34)
# dough lump feeding from top-back + incoming thick slab
sphere('dough_lump', (-0.7, 0.7, 3.28), (0.95, 0.65, 0.5), DOUGH)
sphere('dough_lump2', (0.6, 0.75, 3.22), (0.8, 0.6, 0.45), DOUGH)
box('dough_in', (0, 0.52, 2.62), (3.1, 0.85, 0.34), DOUGH, bevel=0.12, rot=(math.radians(28), 0, 0))
# outgoing thin sheet curving down to belt (subdivided plane shaped by hand)
bpy.ops.mesh.primitive_grid_add(x_subdivisions=24, y_subdivisions=24, size=1,
                                location=(0, -0.18, 1.35))
sheet = bpy.context.active_object; sheet.name = 'sheet'
for v in sheet.data.vertices:
    x, y = v.co.x, v.co.y          # -0.5..0.5
    t = y + 0.5                    # 0 bottom .. 1 top
    v.co.x = x * 3.1
    v.co.y = -0.85 + t * 0.75 + math.sin(t*math.pi) * -0.12
    v.co.z = -0.62 + (t ** 1.6) * 1.15
sol = sheet.modifiers.new('sol', 'SOLIDIFY'); sol.thickness = 0.035
finish(sheet, DOUGH, smooth=True)
# cutter bar where sheet becomes strands
box('cutter', (0, -0.98, 0.82), (3.3, 0.16, 0.16), STEEL_D, bevel=0.03)
for i in range(17):
    box('blade', (-1.5 + i*0.1875, -0.98, 0.68), (0.03, 0.12, 0.16), CHROME, bevel=0.005)
# belt
box('belt', (0, -0.55, 0.52), (3.7, 2.5, 0.14), BELT, bevel=0.03)
for sx in (-1.92, 1.92):
    box('beltrail', (sx, -0.55, 0.66), (0.1, 2.5, 0.22), STEEL, bevel=0.02)
    for ly in (-1.5, 0.4):
        box('beltleg', (sx, ly, 0.24), (0.12, 0.12, 0.5), STEEL_D, bevel=0.01)
# wavy strands on belt (one curve, many splines)
splines = []
for i in range(46):
    x0 = -1.45 + i * 0.064
    pts = []
    for j in range(7):
        yy = -1.55 + j * 0.24
        pts.append((x0 + math.sin(j*2.1 + i*0.7) * 0.045, yy, 0.625 + abs(math.sin(j*1.7+i))*0.02))
    splines.append(pts)
strands = curve_obj('strands', splines, 0.0135, STRAND)
# flour dust particles (small spheres, slow drift via object move)
dust_splines = []
for i in range(40):
    x, y, z = random.uniform(-1.8,1.8), random.uniform(-1.2,0.6), random.uniform(1.2,3.4)
    dust_splines.append([(x,y,z),(x+0.01,y,z+0.01)])
dust = curve_obj('flour_dust', dust_splines, 0.008,
                 mat('dust', (1,0.97,0.9), rough=1, alpha=0.55))

# ================= SHOT B: fryer =================
BX = 14.0
room(BX); lights(BX, key_energy=620); softbox(BX)
# tank
box('tank_body', (BX, 0, 0.62), (4.1, 2.7, 1.24), STEEL, bevel=0.05)
box('tank_rim_f', (BX, -1.38, 1.28), (4.3, 0.16, 0.12), STEEL_D, bevel=0.02)
box('tank_rim_b', (BX, 1.38, 1.28), (4.3, 0.16, 0.12), STEEL_D, bevel=0.02)
box('tank_rim_l', (BX-2.12, 0, 1.28), (0.16, 2.9, 0.12), STEEL_D, bevel=0.02)
box('tank_rim_r', (BX+2.12, 0, 1.28), (0.16, 2.9, 0.12), STEEL_D, bevel=0.02)
box('tank_panel', (BX, -1.37, 0.62), (2.2, 0.04, 0.7), STEEL_D, bevel=0.02)
box('hot_plate', (BX, -1.4, 0.78), (1.15, 0.03, 0.3), YELLOW, bevel=0.01)
for i, gx in enumerate((-0.7, 0.0, 0.7)):  # gauges
    cyl_z('gauge', (BX+gx, -1.42, 0.42), 0.13, 0.05, STEEL_D)
    g = bpy.context.active_object; g.rotation_euler = (math.pi/2, 0, 0)
    cyl_z('gauge_face', (BX+gx, -1.45, 0.42), 0.105, 0.02,
          mat('gauge_face', (0.96,0.95,0.9), rough=0.35))
    g = bpy.context.active_object; g.rotation_euler = (math.pi/2, 0, 0)
for sx in (-1.8, 1.8):
    for sy in (-1.1, 1.1):
        box('tankleg', (BX+sx, sy, 0.06), (0.16, 0.16, 0.14), STEEL_D, bevel=0.01)
# exhaust hood
box('hood', (BX, 0.55, 3.9), (4.4, 2.0, 0.5), STEEL, bevel=0.06)
box('hood_lip', (BX, -0.42, 3.67), (4.4, 0.14, 0.34), STEEL_D, bevel=0.02)
cyl_z('duct', (BX, 0.9, 4.7), 0.42, 1.3, STEEL)
# oil surface (subdivided, displaced by noise texture in shader bump; slight mesh ripple)
bpy.ops.mesh.primitive_grid_add(x_subdivisions=48, y_subdivisions=32, size=1,
                                location=(BX, 0, 1.24))
oil = bpy.context.active_object; oil.name = 'oil'
for v in oil.data.vertices:
    v.co.x *= 3.95; v.co.y *= 2.55
    v.co.z = math.sin(v.co.x*7.0) * math.cos(v.co.y*9.0) * 0.008
finish(oil, OIL, smooth=True)
# bubbles: two joined low-poly sphere clouds, pulsing alternately
def bubble_cloud(name, seed):
    random.seed(seed); objs = []
    for i in range(170):
        x = BX + random.uniform(-1.85, 1.85); y = random.uniform(-1.15, 1.15)
        r = random.uniform(0.02, 0.075)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=r,
                                              location=(x, y, 1.245 + r*0.25))
        o = bpy.context.active_object; o.scale.z = 0.55
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        objs.append(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    joined = bpy.context.active_object; joined.name = name
    finish(joined, FOAM, smooth=True)
    return joined
bub1 = bubble_cloud('bubbles1', 11)
bub2 = bubble_cloud('bubbles2', 23)
# noodle cakes bobbing in oil
def noodle_cake(cx, cy_, cz, rotz):
    bpy.ops.mesh.primitive_cube_add(location=(cx, cy_, cz), rotation=(0, 0, rotz))
    cake = bpy.context.active_object; cake.name = 'cake'
    cake.dimensions = (0.95, 0.78, 0.17)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    finish(cake, CAKE, bevel=0.06)
    spl = []
    for i in range(15):
        yy = cy_ - 0.32 + i * 0.046
        pts = [(cx - 0.42 + j*0.12, yy + math.sin(j*2.4+i*1.3)*0.03, cz + 0.1)
               for j in range(8)]
        # rotate pts around cake centre
        rp = []
        for (px, py, pz) in pts:
            dx, dy = px-cx, py-cy_
            rp.append((cx + dx*math.cos(rotz) - dy*math.sin(rotz),
                       cy_ + dx*math.sin(rotz) + dy*math.cos(rotz), pz))
        spl.append(rp)
    top = curve_obj('cake_strands', spl, 0.016, CAKE)
    top.parent = cake
    top.matrix_parent_inverse = cake.matrix_world.inverted()
    return cake
cakes = [noodle_cake(BX-1.15, -0.45, 1.27, 0.25),
         noodle_cake(BX+0.25, 0.35, 1.27, -0.18),
         noodle_cake(BX+1.35, -0.55, 1.27, 0.5)]
# steam billboards
steam_mat = bpy.data.materials.new('steam'); steam_mat.use_nodes = True
try: steam_mat.blend_method = 'BLEND'
except Exception: pass
_nt = steam_mat.node_tree
_bs = principled(steam_mat)
set_in(_bs, ['Base Color'], (0.9, 0.92, 0.94, 1)); set_in(_bs, ['Roughness'], 1.0)
_tc = _nt.nodes.new('ShaderNodeTexCoord')
_vm = _nt.nodes.new('ShaderNodeVectorMath'); _vm.operation = 'DISTANCE'
_vm.inputs[1].default_value = (0.5, 0.5, 0.0)
_nz = _nt.nodes.new('ShaderNodeTexNoise'); _nz.inputs['Scale'].default_value = 3.5
_nz.inputs['Detail'].default_value = 4.0
_mr = _nt.nodes.new('ShaderNodeMapRange')
_mr.inputs['From Min'].default_value = 0.05; _mr.inputs['From Max'].default_value = 0.52
_mr.inputs['To Min'].default_value = 0.34; _mr.inputs['To Max'].default_value = 0.0
_mt = _nt.nodes.new('ShaderNodeMath'); _mt.operation = 'MULTIPLY'
_nt.links.new(_tc.outputs['UV'], _vm.inputs[0])
_nt.links.new(_tc.outputs['UV'], _nz.inputs['Vector'])
_nt.links.new(_vm.outputs['Value'], _mr.inputs['Value'])
_nt.links.new(_mr.outputs['Result'], _mt.inputs[0])
_nt.links.new(_nz.outputs['Fac'], _mt.inputs[1])
_nt.links.new(_mt.outputs['Value'], _bs.inputs['Alpha'])
steams = []
for i in range(7):
    bpy.ops.mesh.primitive_plane_add(size=1, location=(BX + random.uniform(-1.6,1.6),
                                                       random.uniform(-0.9,0.9), 1.7))
    p = bpy.context.active_object; p.name = 'steam'
    p.scale = (random.uniform(0.5,0.9), random.uniform(0.7,1.1), 1)
    p.rotation_euler = (math.radians(72), 0, random.uniform(-0.3,0.3))
    finish(p, steam_mat)
    steams.append(p)

# ================= animation =================
# rollers/gears spin (axis X after apply)
for obj, speed in ((roller_top, -1), (roller_bot, 1), (gear1, -1.35), (gear2, 1.35)):
    key(obj, 1, rot=(0, 0, 0))
    key(obj, 187, rot=(speed * math.tau * 2.2, 0, 0))
    set_interp(obj)
# sheet gentle vibration, strands drift toward camera (belt motion, small)
key(sheet, 1, loc=(0, -0.18, 1.35)); key(sheet, 94, loc=(0, -0.18, 1.365))
key(sheet, 187, loc=(0, -0.18, 1.35)); set_interp(sheet)
key(strands, 1, loc=(0, 0.12, 0)); key(strands, 187, loc=(0, -0.12, 0)); set_interp(strands)
key(dust, 1, loc=(0, 0, 0.12)); key(dust, 187, loc=(0.15, 0, -0.12)); set_interp(dust)
# bubbles pulse + oil shimmer bob
for obj, phase in ((bub1, 0), (bub2, 15)):
    for f in range(188, 366, 15):
        s = 1.0 + 0.10 * math.sin((f + phase) / 15 * math.pi)
        key(obj, f, scale=(1, 1, s))
    set_interp(obj)
key(oil, 188, loc=(BX, 0, 1.24)); key(oil, 276, loc=(BX, 0, 1.252))
key(oil, 365, loc=(BX, 0, 1.24)); set_interp(oil)
for i, cake in enumerate(cakes):
    base = cake.location.copy()
    for f in range(188, 366, 22):
        dz = 0.035 * math.sin(f / 22 * math.pi + i * 2.1)
        tilt = 0.05 * math.sin(f / 22 * math.pi + i * 1.4)
        key(cake, f, loc=(base.x, base.y, base.z + dz),
            rot=(tilt, tilt*0.6, cake.rotation_euler.z))
    set_interp(cake)
for i, p in enumerate(steams):
    base = p.location.copy()
    key(p, 188, loc=(base.x, base.y, 1.55), scale=(p.scale.x*0.7, p.scale.y*0.7, 1))
    key(p, 365, loc=(base.x + 0.25, base.y, 2.75), scale=(p.scale.x*1.5, p.scale.y*1.5, 1))
    set_interp(p)

# camera with cut at 188
cam_data = bpy.data.cameras.new('cam'); cam_data.lens = 31
cam_data.dof.use_dof = True; cam_data.dof.aperture_fstop = 3.2
cam = bpy.data.objects.new('cam', cam_data); sc.collection.objects.link(cam)
sc.camera = cam
def cam_key(frame, loc, target, focus_dist):
    cam.location = loc
    d = Vector(target) - Vector(loc)
    cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    cam.keyframe_insert('location', frame=frame)
    cam.keyframe_insert('rotation_euler', frame=frame)
    cam_data.dof.focus_distance = focus_dist
    cam_data.keyframe_insert('dof.focus_distance', frame=frame)
cam_key(1,   (-0.9, -8.6, 3.3), (0, 0.1, 1.55), 8.8)
cam_key(94,  (-0.2, -7.4, 3.0), (0, 0.0, 1.5), 7.6)
cam_key(187, (0.45, -6.3, 2.75), (0, -0.1, 1.42), 6.5)
cam_key(188, (BX-1.0, -8.2, 4.1), (BX, 0.1, 1.2), 8.6)
cam_key(276, (BX-0.2, -6.9, 3.6), (BX, 0.0, 1.18), 7.3)
cam_key(365, (BX+0.5, -5.8, 3.25), (BX, -0.1, 1.15), 6.1)
# constant interpolation on the 187 key so cut is instant
for fc in cam.animation_data.action.fcurves:
    for kp in fc.keyframe_points:
        kp.interpolation = 'CONSTANT' if abs(kp.co.x - 187) < 0.01 else 'BEZIER'

print(f'BLENDER_SCENE_OK frames {START}-{END} samples {SAMPLES} objects {len(bpy.data.objects)}')
bpy.ops.render.render(animation=True)
print('BLENDER_RENDER_DONE')
