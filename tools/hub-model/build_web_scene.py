import bpy, bmesh, re, math
from mathutils import Matrix, Vector

SCENE = "Web Export"
OUT = "F:/Dev/Git/OpenShock/LandingPage/static/models/openshock-hub.glb"

def srgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [((v / 12.92) if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4) for v in c] + [1.0]

MATS = {  # key: (hex, metallic, roughness, emission strength)
    "case":    ("#141112", 0.0, 0.62, 0.0),
    "estop":   ("#e53935", 0.0, 0.45, 0.0),
    "logo":    ("#e14a6d", 0.0, 0.45, 0.6),
    "pcb":     ("#1f3b33", 0.0, 0.38, 0.0),
    "gold":    ("#d4a64a", 1.0, 0.32, 0.0),
    "metal":   ("#b8bcc2", 1.0, 0.30, 0.0),
    "ceramic": ("#cfc8b8", 0.0, 0.55, 0.0),
    "plastic": ("#202022", 0.0, 0.50, 0.0),
    "white":   ("#f2f2f2", 0.0, 0.40, 0.0),
}

def make_mats():
    out = {}
    for key, (hx, met, rough, em) in MATS.items():
        name = "web_" + key
        m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
        m.use_nodes = True
        b = m.node_tree.nodes.get("Principled BSDF")
        col = srgb(hx)
        b.inputs["Base Color"].default_value = col
        b.inputs["Metallic"].default_value = met
        b.inputs["Roughness"].default_value = rough
        b.inputs["Emission Color"].default_value = col
        b.inputs["Emission Strength"].default_value = em
        m.diffuse_color = col
        out[key] = m
    return out

def classify(name):
    if name is None: return "plastic"
    if name == "OpenShock Core Case": return "case"
    if name.startswith("EStop"): return "estop"
    if name == "OpenShock Logo": return "logo"
    mm = re.match(r"Opaque\((\d+),(\d+),(\d+)\)", name)
    if not mm: return "plastic"
    rgb = tuple(map(int, mm.groups()))
    if rgb == (80, 124, 105): return "pcb"
    if rgb in [(211, 175, 56), (165, 132, 0), (219, 188, 126)]: return "gold"
    if rgb in [(160, 160, 160), (192, 192, 192), (165, 158, 150)]: return "metal"
    if rgb == (255, 255, 255): return "white"
    if max(rgb) < 90: return "plastic"
    return "ceramic"

src = bpy.data.objects
root = src["Core V2 and Case v2 realgined v2"]
Rinv = root.matrix_world.to_3x3().normalized().to_4x4().inverted()
def meshes_under(n): return [o for o in src[n].children_recursive if o.type == 'MESH']
groups = {
    "HubBottom": meshes_under("Bottom:1"),
    "HubLid": meshes_under("Top:1"),
    "HubButton": meshes_under("EStop Button Extension:1"),
    "HubBoard": meshes_under("Core v2.2L v1:1"),
}

old = bpy.data.scenes.get(SCENE)
if old:
    for o in list(old.objects): bpy.data.objects.remove(o, do_unlink=True)
    bpy.data.scenes.remove(old)
for n in ("Bottom", "Lid", "Button", "Board", "HubBottom", "HubLid", "HubButton", "HubBoard"):
    for o in [o for o in bpy.data.objects if o.name == n or o.name.startswith(n + '.')]:
        if not o.users_scene: bpy.data.objects.remove(o, do_unlink=True)
for me_ in [m for m in bpy.data.meshes if m.users == 0]: bpy.data.meshes.remove(me_)
scene = bpy.data.scenes.new(SCENE)
win = bpy.context.window_manager.windows[0]
prev_scene = win.scene
win.scene = scene
mats = make_mats()
keys = list(MATS)

# 1) copy every source mesh into a temp mesh in normalised-orientation space, with remapped materials
temp = {}
for g, objs in groups.items():
    lst = []
    for o in objs:
        me = o.data.copy()
        me.transform(Rinv @ o.matrix_world)
        slotmap = [keys.index(classify(s.material.name if s.material else None)) for s in o.material_slots] or [keys.index("plastic")]
        orig = [p.material_index for p in me.polygons]
        me.materials.clear()  # NOTE: resets material_index, so read it first
        for k in keys: me.materials.append(mats[k])
        for p, i in zip(me.polygons, orig):
            p.material_index = slotmap[min(i, len(slotmap) - 1)]
        lst.append(me)
    temp[g] = lst

# 2) normalise: centre XY on the case, floor at z=0, longest horizontal side = 1
cs = [v.co for me in temp["HubBottom"] + temp["HubLid"] for v in me.vertices]
lo = Vector([min(c[i] for c in cs) for i in range(3)]); hi = Vector([max(c[i] for c in cs) for i in range(3)])
size = hi - lo; s = 1.0 / max(size.x, size.y)
N = Matrix.Scale(s, 4) @ Matrix.Translation(Vector((-(lo.x + hi.x) / 2, -(lo.y + hi.y) / 2, -lo.z)))
for lst in temp.values():
    for me in lst: me.transform(N)
print("normalised case size:", tuple(round(v * s, 3) for v in size))

# 3) per-part weld + decimate (budget by part size), then 4) merge per group
before = sum(len(me.vertices) for l in temp.values() for me in l)
tmpcol = bpy.data.collections.new("_tmp"); scene.collection.children.link(tmpcol)
final = {}
for g, lst in temp.items():
    bm_all = bmesh.new()
    for me in lst:
        bm = bmesh.new(); bm.from_mesh(me)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
        bm.to_mesh(me); bm.free()
        dims = [max(v.co[i] for v in me.vertices) - min(v.co[i] for v in me.vertices) for i in range(3)] if me.vertices else [0, 0, 0]
        budget = 120 + 2500 * max(dims)
        if g in ("HubBottom", "HubLid", "HubButton"): budget = 200 + 9000 * max(dims)  # hero surfaces keep detail
        if len(me.vertices) > budget:
            ob = bpy.data.objects.new("_d", me); tmpcol.objects.link(ob)
            mod = ob.modifiers.new("dec", 'DECIMATE'); mod.ratio = max(0.015, budget / len(me.vertices)); mod.use_collapse_triangulate = True
            dg = bpy.context.evaluated_depsgraph_get(); dg.update()
            ev = ob.evaluated_get(dg)
            me2 = bpy.data.meshes.new_from_object(ev)
            bpy.data.objects.remove(ob, do_unlink=True)
            bm_all.from_mesh(me2); bpy.data.meshes.remove(me2)
        else:
            bm_all.from_mesh(me)
        bpy.data.meshes.remove(me)
    # smooth shading with sharp edges above 35 degrees
    for f in bm_all.faces: f.smooth = True
    lim = math.radians(35)
    for e in bm_all.edges:
        if len(e.link_faces) != 2 or e.calc_face_angle(math.pi) > lim: e.smooth = False
    me = bpy.data.meshes.new(g)
    bm_all.to_mesh(me); bm_all.free()
    for k in keys: me.materials.append(mats[k])
    ob = bpy.data.objects.new(g, me); scene.collection.objects.link(ob)
    final[g] = ob
bpy.data.collections.remove(tmpcol)

# drop unused material slots per object
for ob in final.values():
    idx = [p.material_index for p in ob.data.polygons]
    used = sorted(set(idx))
    remap = {old: new for new, old in enumerate(used)}
    keep = [ob.data.materials[i] for i in used]
    ob.data.materials.clear()  # NOTE: resets material_index, so re-assign afterwards
    for m in keep: ob.data.materials.append(m)
    for p, i in zip(ob.data.polygons, idx): p.material_index = remap[i]
    if "custom_normal" in ob.data.attributes:
        ob.data.attributes.remove(ob.data.attributes["custom_normal"])

win.scene = prev_scene
after = sum(len(o.data.vertices) for o in final.values())
print("verts before", before, "after", after)
for g, o in final.items():
    d = o.dimensions
    print(f"{g:7s} verts={len(o.data.vertices):6d} tris~{sum(len(p.vertices)-2 for p in o.data.polygons):6d} dims={tuple(round(v,3) for v in d)} zmin={round(min(v.co.z for v in o.data.vertices),3)} mats={[m.name for m in o.data.materials]}")
