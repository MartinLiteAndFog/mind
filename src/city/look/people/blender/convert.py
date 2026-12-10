# Rocketbox-Figur (MIT, Microsoft) -> GLB fuer die City: Texturen verkleinert, Clips Walk/Idle (am Ort), ohne Gesichtsknochen-Animation.
# Aufruf: Blender -b --python convert.py -- <rocketbox-raw-dir> <Name> <m|f> <anim-dir> <out.glb> [preview.png]
import bpy, sys, os, glob, math
a=sys.argv[sys.argv.index('--')+1:]
RAW,NAME,SEX,ANIM,OUT=a[:5]; PREV=a[5] if len(a)>5 else None
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=f"{RAW}/{NAME}/Export/{NAME}.fbx")
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
mesh=[o for o in bpy.data.objects if o.type=='MESH'][0]
for o in list(bpy.data.objects):
    if o.type=='EMPTY': bpy.data.objects.remove(o)
for ac in list(bpy.data.actions): bpy.data.actions.remove(ac)
print("ARM",arm.rotation_euler[:],arm.scale[:],"MESH",len(mesh.data.polygons))
TEX=f"{RAW}/{NAME}/Textures"
def img(path,size,noncolor=False):
    if not os.path.exists(path): return None
    im=bpy.data.images.load(path); im.scale(size,size)
    if noncolor: im.colorspace_settings.name='Non-Color'
    return im
for i,m in enumerate(mesh.data.materials):
    part=m.name.split('_')[-1]  # body / head / opacity
    pre=m.name.rsplit('_',1)[0]
    nm=bpy.data.materials.new(f"{NAME}_{part}"); nm.use_nodes=True; nt=nm.node_tree; b=nt.nodes["Principled BSDF"]
    b.inputs["Roughness"].default_value=0.8; b.inputs["Specular IOR Level"].default_value=0.25
    size={'body':1024,'head':512,'opacity':512}.get(part,512)
    c=img(f"{TEX}/{pre}_{part}_color.tga",size)
    if c:
        t=nt.nodes.new("ShaderNodeTexImage"); t.image=c; nt.links.new(t.outputs[0],b.inputs["Base Color"])
        if part=='opacity':
            nt.links.new(t.outputs[1],b.inputs["Alpha"]); nm.blend_method='CLIP' if hasattr(nm,'blend_method') else None
            try: nm.alpha_threshold=0.5
            except Exception: pass
    n=img(f"{TEX}/{pre}_{part}_normal.tga",size,True)
    if n:
        t=nt.nodes.new("ShaderNodeTexImage"); t.image=n; nm_=nt.nodes.new("ShaderNodeNormalMap")
        nt.links.new(t.outputs[0],nm_.inputs["Color"]); nt.links.new(nm_.outputs[0],b.inputs["Normal"])
    mesh.data.materials[i]=nm
# Clips Walk/Stroll/Idle/Sit: Weltlage jedes Knochens vom Clip-Skelett uebernehmen und auf das Figurenskelett backen
sc0=bpy.context.scene
for clip,fn in (("Walk",f"{SEX}_walk_neutral.fbx"),("Stroll",f"{SEX}_walk_stroll_01.fbx"),("Idle",f"{SEX}_idle_neutral_01.fbx"),("Sit",f"{SEX}_sit_chair_idle_neutral_01.fbx")):
    before=set(bpy.data.objects)
    bpy.ops.import_scene.fbx(filepath=f"{ANIM}/{fn}")
    new=[o for o in bpy.data.objects if o not in before]
    src=[o for o in new if o.type=='ARMATURE'][0]
    sa=src.animation_data.action; f0,f1=int(sa.frame_range[0]),int(sa.frame_range[1])
    names={b.name for b in src.data.bones}
    for pb in arm.pose.bones:
        if pb.name not in names: continue
        c=pb.constraints.new('COPY_ROTATION'); c.target=src; c.subtarget=pb.name; c.name="rt"
        if pb.name=="Bip01" or pb.name=="Bip01 Pelvis":
            l=pb.constraints.new('COPY_LOCATION'); l.target=src; l.subtarget=pb.name; l.name="rtl"
    for o in sc0.objects: o.select_set(False)
    arm.select_set(True); bpy.context.view_layer.objects.active=arm
    bpy.ops.object.mode_set(mode='POSE'); bpy.ops.pose.select_all(action='SELECT')
    bpy.ops.nla.bake(frame_start=f0,frame_end=f1,only_selected=True,visual_keying=True,clear_constraints=True,use_current_action=False,bake_types={'POSE'})
    bpy.ops.object.mode_set(mode='OBJECT')
    act=arm.animation_data.action; act.name=clip; act.use_fake_user=True; arm.animation_data.action=None
    for o in new: bpy.data.objects.remove(o)
    for pb in arm.pose.bones: pb.matrix_basis.identity()
for ac in list(bpy.data.actions):
    if ac.name not in ("Walk","Stroll","Idle","Sit"): bpy.data.actions.remove(ac)
if arm.animation_data:
    for t in list(arm.animation_data.nla_tracks): arm.animation_data.nla_tracks.remove(t)
print("ACTIONS",[(x.name,x.frame_range[:]) for x in bpy.data.actions])
sc=bpy.context.scene
if PREV:
    arm.animation_data.action=bpy.data.actions["Walk"]; sc.frame_set(8)
    sc.render.engine='BLENDER_WORKBENCH'; sc.display.shading.light='STUDIO'; sc.display.shading.color_type='TEXTURE'
    sc.render.resolution_x=500; sc.render.resolution_y=700
    cam=bpy.data.cameras.new("c"); cam.type='ORTHO'; cam.ortho_scale=2.2; co=bpy.data.objects.new("c",cam); sc.collection.objects.link(co); sc.camera=co
    from mathutils import Vector
    co.location=(2.5,-6,1.0); d=Vector((0,0,0.95))-co.location; co.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
    sc.render.filepath=PREV; bpy.ops.render.render(write_still=True)
    arm.animation_data.action=None
for o in sc.objects: o.select_set(o in (arm,mesh))
bpy.context.view_layer.objects.active=arm
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', use_selection=True, export_animations=True, export_animation_mode='ACTIONS',
    export_skins=True, export_all_influences=False, export_yup=True, export_apply=False, export_force_sampling=True,
    export_optimize_animation_size=True, export_reset_pose_bones=True, export_image_format='WEBP', export_image_quality=82,
    export_tangents=False, export_cameras=False, export_lights=False, export_extras=False)
print("GLB",OUT,os.path.getsize(OUT))
