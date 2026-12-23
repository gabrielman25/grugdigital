import bpy
bpy.ops.wm.open_mainfile(filepath='/home/claude/out/cheep_clean.blend')
for o in bpy.data.objects: o.select_set(o.type in ('MESH','ARMATURE'))
bpy.ops.export_scene.gltf(filepath='/home/claude/out/cheep.glb', export_format='GLB', use_selection=True,
    export_skins=True, export_morph=True, export_morph_normal=True, export_apply=False,
    export_animations=False, export_yup=True, export_image_format='AUTO')
