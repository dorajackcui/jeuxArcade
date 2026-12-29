"""Assemble the modular workshop, save the editable scene, export glTF."""
import sys
from pathlib import Path
import math
import bpy
from mathutils import Vector,Matrix
here=Path(__file__).resolve().parent
sys.path.insert(0,str(here))
sys.dont_write_bytecode=True
import coach,freight,gondola
from kit import blender,collection
from export import OUT,export

def linked(obj,x,y,z,angle=0):
    # Linked instances make both coaches editable from a single shell.
    # Only the prototype is packed. Runtime suspension places each copy.
    t=obj.copy()
    t.data=obj.data
    t['showroom']=True
    t.name='Fit · '+obj.name
    collection('07 · Assembly').objects.link(t)
    t.location=blender((x,y,z))
    t.rotation_euler.z=angle
    return t

def layout():
    objects=bpy.data.objects
    for o in list(objects):
        if o.type!='MESH' or o.get('showroom',False):continue
        name=o.get('role')
        if name in ['Body','Trim','SaloonGlass','Saloon','Roof','Powered'] or name.startswith(('Door','Pane')):
            x,y,z=o.location
            linked(o,-x,z,y,math.pi)
    linked(objects['Basket'],gondola.BASE[0],gondola.BASE[1]-3.361,gondola.BASE[2])
    for offset in (-1.381,1.381,4.114):
        linked(objects['TrolleyWheels'],*gondola.bearing(offset))
    wheel=objects['Axle']
    for offset in (9.74,-9.74,-11.74,-1.075,1.075,-20.81,-16.41):
        linked(wheel,0,.347,offset)

def studio():
    bpy.ops.object.camera_add(location=blender((42,34,-18)))
    camera=bpy.context.object
    camera.name='Workshop · overview'
    camera.rotation_euler=(Vector(blender((-4,3,-1.5)))-camera.location).to_track_quat('-Z','Y').to_euler()
    camera.data.type='ORTHO'
    bpy.context.view_layer.update()
    inverse=camera.matrix_world.inverted()
    points=[inverse@obj.matrix_world@v.co for obj in bpy.context.scene.objects if obj.type=='MESH'
            for v in obj.data.vertices]
    x0,y0=[min(p[k] for p in points) for k in range(2)]
    x1,y1=[max(p[k] for p in points) for k in range(2)]
    camera.location+=camera.rotation_euler.to_matrix()@Vector(((x0+x1)*.5,(y0+y1)*.5,0))
    camera.data.ortho_scale=max(x1-x0,(y1-y0)*1.39)*1.089
    scene=bpy.context.scene
    scene.camera=camera
    scene.render.resolution_x=1668
    scene.render.resolution_y=1200
    scene.render.resolution_percentage=100
    scene.unit_settings.system='METRIC'
    scene.unit_settings.length_unit='METERS'
    scene.world=bpy.data.worlds.new('Workshop')
    scene.world.color=(.367,.435,.47)
    bpy.ops.object.light_add(type='SUN',location=(0,1,10))
    sun=bpy.context.object
    sun.data.energy=2.74
    sun.rotation_euler=(.52,-.415,-.61)
    sun.name='Afternoon'
    scene.view_settings.view_transform='Standard'
    bpy.ops.object.select_all(action='DESELECT')
    for area in bpy.context.screen.areas:
        if area.type!='VIEW_3D':continue
        space=area.spaces.active
        space.overlay.show_overlays=False
        space.shading.color_type='MATERIAL'
        space.shading.show_cavity=True
        space.shading.light='STUDIO'
        space.region_3d.view_distance=39.7
        space.region_3d.view_location=camera.location+camera.rotation_euler.to_matrix()@Vector((0,0,-51.9))
        space.region_3d.view_rotation=camera.rotation_euler.to_quaternion()
        space.region_3d.view_perspective='ORTHO'

bpy.ops.wm.read_factory_settings(use_empty=True)
coach.build()
freight.build()
gondola.build()
layout()
studio()
quick='--quick' in sys.argv
if not quick:
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'rolling.blend'),compress=True)
export(not quick)
