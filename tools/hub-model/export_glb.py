"""Export the Hub scene to static/models/openshock-hub.glb.

Works both headless (`blender -b openshock-hub.blend --python export_glb.py`) and through the
Blender Lab MCP add-on (`node run-in-blender.mjs export_glb.py`).
Run `npx @gltf-transform/cli quantize` on the result afterwards (see README).
"""
import bpy, os

if not bpy.data.filepath:
    raise RuntimeError("open tools/hub-model/openshock-hub.blend first (the output path is relative to it)")
OUT = os.path.abspath(os.path.join(
    os.path.dirname(bpy.data.filepath), "..", "..", "static", "models", "openshock-hub.glb"
))
os.makedirs(os.path.dirname(OUT), exist_ok=True)

scene = bpy.data.scenes.get("Hub") or bpy.data.scenes["Web Export"]
win = bpy.context.window_manager.windows[0] if bpy.context.window_manager.windows else None
prev = win.scene if win else None
if win:
    win.scene = scene
try:
    for o in scene.objects:
        o.hide_set(False)
    override = {"scene": scene}
    if win:
        override["window"] = win
    with bpy.context.temp_override(**override):
        bpy.ops.export_scene.gltf(
            filepath=OUT,
            export_format='GLB',
            use_active_scene=True,
            use_selection=False,
            export_apply=True,
            export_yup=True,
            export_normals=True,
            export_texcoords=False,
            export_materials='EXPORT',
            export_cameras=False,
            export_lights=False,
            export_extras=False,
            export_animations=False,
        )
finally:
    if win:
        win.scene = prev
print("exported", OUT, os.path.getsize(OUT) // 1024, "KiB")
