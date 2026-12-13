# Hub 3D model pipeline

The web model is `static/models/openshock-hub.glb`. Its Blender source is
[`openshock-hub.blend`](openshock-hub.blend) (in this folder): one scene (`Hub`) with four objects
(`HubBottom`, `HubLid`, `HubButton`, `HubBoard`) and nine `web_*` materials.
The site lifts `HubLid` + `HubButton` off for the "Open" view, so keep those names.

Both files are stored with Git LFS. Open `openshock-hub.blend` in Blender to edit it; scripts run in Blender through the **Blender Lab MCP** extension (it listens on `localhost:9876`).

## Re-export after editing the model

Blender doesn't need to be open; run it headless (adjust the path to your Blender install):

```sh
blender -b tools/hub-model/openshock-hub.blend --python tools/hub-model/export_glb.py
npx @gltf-transform/cli quantize static/models/openshock-hub.glb static/models/openshock-hub.glb
```

With the file open in Blender and the MCP add-on running,
`node tools/hub-model/run-in-blender.mjs tools/hub-model/export_glb.py` does the same.

`slim_board.py` (also run with `blender -b ... --python`) reduces `HubBoard` to ~20k triangles and
saves the .blend in place. It has already been applied; only re-run it after regenerating from the CAD import.

Quantisation needs no decoder at runtime, so the site's CSP stays unchanged (no WebAssembly).

## Regenerate from the original CAD import

Only needed if the CAD model changes. With the original `Hub Web.blend` open, run
`build_web_scene.py`. It builds a `Web Export` scene next to the original objects (which it
leaves untouched), then `export_glb.py` as above. It:

- straightens the tilted assembly and normalises it (longest side = 1, floor at y = 0)
- merges everything into the four objects above
- decimates parts by size (the coil antenna alone was 82k vertices)
- maps the ~30 imported CAD colours onto the `web_*` PBR materials (`MATS` at the top)
- uses smooth shading with sharp edges above 35°
