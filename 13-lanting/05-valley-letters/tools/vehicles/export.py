"""Export the edited Blender meshes and their evaluated modifiers.

Run directly with blender -b assets/rolling.blend -P tools/vehicles/export.py.
No image maps and no material graph interpreter are needed by the game.
"""
import bpy
from pathlib import Path
import zipfile
import json
import struct
from array import array

OUT=Path(__file__).resolve().parents[2]/'assets'

def byte(c):
    q=12.92*c if c<.0031308 else 1.055*max(0,c)**(1/2.4)-.055
    return max(0,min(255,round(q*255)))

def runtime(scene,verbose=True):
    dg=bpy.context.evaluated_depsgraph_get()
    meta={}
    binary=bytearray()
    bpy.context.view_layer.update()
    for obj in sorted(scene.objects,key=lambda o:o.name):
        if 'role' not in obj or obj.get('showroom',False):continue
        name=obj['role']
        evaluated=obj.evaluated_get(dg)
        mesh=evaluated.to_mesh()
        mesh.calc_loop_triangles()
        swatches=[tuple(map(byte,m.diffuse_color[:3]))+(m.get('ink',0),) for m in mesh.materials]
        lookup={}
        positions=array('h')
        paint=bytearray()
        index=array('H')
        for triangle in mesh.loop_triangles:
            ink=swatches[triangle.material_index]
            for i in triangle.vertices:
                x,y,z=mesh.vertices[i].co
                p=round(1000*x),round(1000*z),round(-1000*y)
                key=(p,ink)
                if key not in lookup:
                    lookup[key]=len(lookup)
                    positions.extend(p)
                    paint.extend(ink)
                index.append(lookup[key])
        assert name not in meta and len(index)>0,name
        n=len(lookup)
        meta[name]=[len(binary),n,len(index),int(obj.get('shadow',1))]
        # int16[x,y,z], uint8[r,g,b,material], uint16[indices].
        binary+=positions.tobytes()+paint+index.tobytes()
        if verbose:print(f'  {name:22s}{n:6d} points {len(index)//3:6d} triangles')
        evaluated.to_mesh_clear()
    with zipfile.ZipFile(OUT/'rolling.zip','w') as z:
        for name,data in [('parts',json.dumps(meta,separators=(',',':'))),('data',binary)]:
            z.writestr(zipfile.ZipInfo(name,(2024,6,1,0,0,0)),data,zipfile.ZIP_DEFLATED,9)
    print('Vehicle workshop:',len(meta),'parts,',sum(i[2] for i in meta.values())//3,'triangles,',
        int((OUT/'rolling.zip').stat().st_size/1024),'KiB')

def export(glb=True):
    runtime(bpy.context.scene)
    if glb:
        bpy.ops.export_scene.gltf(filepath=str(OUT/'rolling.glb'),export_format='GLB',
            export_apply=True,export_yup=True,export_texcoords=False,export_extras=True,
            export_animations=False,export_cameras=False,export_lights=False,export_normals=True)

if __name__=='__main__':
    export()
