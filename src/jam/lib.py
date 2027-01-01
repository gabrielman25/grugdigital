import bpy,math,os,random,json
from mathutils import Vector,Matrix,Euler
def reset(w,h,spp=32):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=True; c.adaptive_threshold=.04; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'
    c.max_bounces=3; c.diffuse_bounces=2; c.glossy_bounces=1; c.transparent_max_bounces=8; c.transmission_bounces=1; c.caustics_reflective=c.caustics_refractive=False; c.sample_clamp_indirect=4
    s.render.resolution_x=w; s.render.resolution_y=h; s.view_settings.view_transform='Standard'; s.render.use_persistent_data=True
    return s
P={}
def proto(name,lift=.0,gem=False):
    if name in P: return P[name]
    b=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f'/tmp/w/glb/{name}.glb'); new=[o for o in bpy.data.objects if o not in b]; ms=[o for o in new if o.type=='MESH' and not o.name.startswith('Icosphere')]
    dg=bpy.context.evaluated_depsgraph_get(); parts=[]
    lo=Vector((9e9,)*3); hi=-lo
    for o in ms:
        for m in o.data.materials:
            if not m: continue
            m.use_backface_culling=False
            for n in m.node_tree.nodes:
                if n.type=='TEX_IMAGE': n.interpolation='Closest'
                if n.type=='BSDF_PRINCIPLED':
                    n.inputs['Specular IOR Level'].default_value=0
                    tx=next((x for x in m.node_tree.nodes if x.type=='TEX_IMAGE'),None)
                    if tx: m.node_tree.links.new(tx.outputs[0],n.inputs['Emission Color']); n.inputs['Emission Strength'].default_value=lift
        mw=o.matrix_world.copy(); parts.append((o.data,mw))
        for v in o.data.vertices: q=mw@v.co; lo=Vector(map(min,lo,q)); hi=Vector(map(max,hi,q))
    for o in new: bpy.data.objects.remove(o)
    P[name]=(parts,lo,hi); return P[name]
def put(name,x,y,z=0,yaw=0,size=None,scale=1,tilt=(0,0),center=False,lift=.0):
    """size: how big the widest side should be"""
    parts,lo,hi=proto(name,lift); d=hi-lo
    if size: scale=size/max(d)
    e=bpy.data.objects.new(name,None); bpy.context.scene.collection.objects.link(e); e.location=(x,y,z); e.rotation_euler=(tilt[0],tilt[1],yaw); e.scale=(scale,)*3
    base=Vector(((lo.x+hi.x)/2,(lo.y+hi.y)/2,(lo.z+hi.z)/2 if center else lo.z))
    for me,mw in parts:
        o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); o.parent=e; o.matrix_local=Matrix.Translation(-base)@mw
    return e
def light(kind,loc,col,e,size=.5,look=None):
    l=bpy.data.lights.new('l',kind); l.color=col; l.energy=e
    if kind=='AREA': l.size=size
    elif kind=='POINT': l.shadow_soft_size=size
    o=bpy.data.objects.new('l',l); bpy.context.scene.collection.objects.link(o); o.location=loc
    if look: o.rotation_euler=(Vector(loc)-Vector(look)).to_track_quat('Z','Y').to_euler()
    return o
def cam(loc,look,lens=35,shift=(0,0)):
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera=o; c.lens=lens; c.shift_x,c.shift_y=shift; o.location=loc; o.rotation_euler=(Vector(loc)-Vector(look)).to_track_quat('Z','Y').to_euler(); return o
def shot(p): bpy.context.scene.render.filepath=p; bpy.ops.render.render(write_still=True)
