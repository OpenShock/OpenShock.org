"""Reduce HubBoard's triangle count. Run headless:

  blender -b tools/hub-model/openshock-hub.blend --python tools/hub-model/slim_board.py

1. planar pass: merges coplanar CAD faces (no visible change)
2. collapse pass down to TARGET_TRIS
Saves the .blend in place.
"""
import bpy, math

TARGET_TRIS = 20000

ob = bpy.data.objects["HubBoard"]
def tris(o):
    return sum(len(p.vertices) - 2 for p in o.data.polygons)

before = tris(ob)
view_layer = bpy.context.view_layer
for o in bpy.context.selected_objects:
    o.select_set(False)
ob.select_set(True)
view_layer.objects.active = ob

planar = ob.modifiers.new("planar", 'DECIMATE')
planar.decimate_type = 'DISSOLVE'
planar.angle_limit = math.radians(2)
planar.delimit = {'MATERIAL', 'SHARP'}
bpy.ops.object.modifier_apply(modifier=planar.name)
after_planar = tris(ob)

if after_planar > TARGET_TRIS:
    collapse = ob.modifiers.new("collapse", 'DECIMATE')
    collapse.ratio = TARGET_TRIS / after_planar
    collapse.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier=collapse.name)

# planar dissolve creates n-gons; triangulate so the export is predictable
tri = ob.modifiers.new("tri", 'TRIANGULATE')
bpy.ops.object.modifier_apply(modifier=tri.name)

print(f"HubBoard tris: {before} -> planar {after_planar} -> final {tris(ob)}")
bpy.ops.wm.save_mainfile()
