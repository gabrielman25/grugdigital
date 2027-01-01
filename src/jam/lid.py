import sys; sys.path.insert(0,'/tmp/w'); import lib; from lib import *
a,b=int(sys.argv[1]),int(sys.argv[2])
for i in range(a,b):
    s=reset(640,640,24); lib.P.clear(); s.render.film_transparent=True; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.35,.36,.5,1); w.node_tree.nodes['Background'].inputs[1].default_value=.9
    put(f'lid-{i}',0,0,0,yaw=math.radians(-24),scale=1,lift=.25)
    light('AREA',(-1.6,-2.2,2.6),(1,.93,.8),70,1.2,look=(0,0,.3)); light('AREA',(2,-.6,1.2),(.62,.5,1),35,1,look=(0,0,.3))
    cam((0,-3.1,1.55),(0,0,.36),75); shot(f'/tmp/w/u/lid{i:02d}.png')
