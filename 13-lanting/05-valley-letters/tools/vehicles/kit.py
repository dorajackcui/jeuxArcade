"""Small, metric vehicle workshop using Blender's native coloured meshes.

The lofting work is done in game coordinates (X right, Y up, Z forward).
One axis conversion at the boundary keeps local origins predictable.
"""
from math import sin, cos, tau, pi, hypot
import bpy
import bmesh
from mathutils import Vector, Matrix

PAIR=(-1,1)
STEEL=0x70787d
ZINC=0x9da6a4
IRON=0x45464b
SEAL=0x252a32
BLACK=0x18212a
OAK=0x905835
LEATHER=0x733e2e
COPPER=0x9b5540
SILVER=0xccc8b6
WHITE=0xeae4d3
IVORY=0xffefc7
GLASS=0x264658
YELLOW=0xffcb10
AMBER=0xffaf13
ORANGE=0xf88615
RED=0xb63d2b
MINT=0x487877
BLUE=0x30536a
BLUEGRAY=0x486272
GOLD=0xc59139

def mix(a,b,t):
    return tuple(u+(v-u)*t for u,v in zip(a,b))

def tint(col,gain):
    return sum(max(0,min(255,round(((col>>s)&255)*gain)))<<s for s in (16,8,0))

def blend(a,b,t):
    t=min(1,max(0,t))
    return sum(round(((a>>s)&255)*(1-t)+((b>>s)&255)*t)<<s for s in (16,8,0))

def stroke(c,tag=14):
    return c,tag

def blender(p):
    x,y,z=p
    return x,-z,y

def srgb(c):
    def linear(v):
        f=v/255
        return f/12.92 if f<=.04045 else ((f+.055)/1.055)**2.4
    return tuple(linear((c>>s)&255) for s in (16,8,0))

def material(col):
    c,fx=col if isinstance(col,tuple) else (col,0)
    name=f'Pigment {c:06x}  ·  {fx:02d}'
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    mat=bpy.data.materials.new(name)
    rgb=srgb(c)
    opacity=.34 if fx==23 else 1.
    mat.diffuse_color=(*rgb,opacity)
    mat.roughness=.62
    mat['ink']=fx
    mat.use_nodes=True
    bsdf=mat.node_tree.nodes.get('Principled BSDF')
    if bsdf:
        bsdf.inputs['Base Color'].default_value=(*rgb,1.)
        bsdf.inputs['Roughness'].default_value=.23 if fx==23 else .62
        if fx==23:
            bsdf.inputs['Alpha'].default_value=opacity
            mat.surface_render_method='BLENDED'
        if fx in (1,2,24,25):
            bsdf.inputs['Emission Color'].default_value=(*rgb,1.)
            bsdf.inputs['Emission Strength'].default_value=.51
    return mat

def rounded(x,y,w,h,r,k=3):
    a=w*.5
    b=h*.5
    r=min(a,b,r)
    if r<.0001:
        return [(x-a,y-b),(x+a,y-b),(x+a,y+b),(x-a,y+b)]
    p=[]
    for i,(u,v) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
        for j in range(k+1):
            t=(i+j/k)*pi*.5
            p.append((x+u*(a-r)+r*cos(t),y+v*(b-r)+r*sin(t)))
    return p

def directed(a,b):
    start=Vector(a)
    end=Vector(b)
    axis=(end-start).normalized()
    up=Vector((0,1,0)) if abs(axis.y)<.986 else Vector((0,0,1))
    side=up.cross(axis).normalized()
    normal=axis.cross(side)
    return start,end,side,normal

def profile(plane,u,v,k):
    if plane=='XY':
        return u,v,k
    if plane=='ZY':
        return k,v,u
    if plane=='XZ':
        return u,k,v
    raise ValueError(plane)

def collection(name):
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    col=bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(col)
    return col

class Piece:
    def __init__(self,name,origin=(0.,0.,0.),group='01 · Triebwagen',bevel=0,shade=True):
        self.name=name
        self.origin=origin
        self.group=group
        self.bevel=bevel
        self.shade=shade
        self.verts=[]
        self.faces=[]
        self.pigments=[]
        self.mats={}

    def skin(self,vertices,faces,colour):
        slot=self.mats.setdefault(colour,len(self.mats))
        start=len(self.verts)
        self.verts.extend(map(blender,vertices))
        for face in faces:
            self.faces.append(tuple(start+i for i in face))
            self.pigments.append(slot)

    def face(self,points,c):
        self.skin(points,[tuple(range(len(points)))],c)

    def quad(self,p,q,r,s,col):
        self.skin([p,q,r,s],[(0,1,2,3)],col)

    def loft(self,rings,col,solid=True,closed=True):
        n=len(rings[0])
        assert all(len(row)==n for row in rings),self.name
        faces=[]
        for j in range(len(rings)-1):
            o=j*n
            for i in range(n if closed else n-1):
                a=o+i
                b=o+(i+1)%n
                faces.append((a,b,b+n,a+n))
        if solid:
            end=n*(len(rings)-1)
            faces.extend([tuple(reversed(range(n))),tuple(range(end,end+n))])
        self.skin([p for row in rings for p in row],faces,col)

    def box(self,x,y,z,w,h,d,c):
        a=w*.5
        b=h*.5
        r=d*.5
        self.loft([[(x+i,y+j,z+k) for i,j in [(-a,-b),(a,-b),(a,b),(-a,b)]]
                    for k in (-r,r)],c)

    def plate(self,xy,k,thickness,c,plane='ZY'):
        if thickness==0:
            self.face([profile(plane,u,v,k) for u,v in xy],c)
        else:
            self.loft([[profile(plane,u,v,k+t*thickness/2) for u,v in xy] for t in PAIR],c)

    def pill(self,x,y,k,w,h,r,d,c,plane='XY',steps=3):
        self.plate(rounded(x,y,w,h,r,steps),k,d,c,plane)

    def ring(self,x,y,k,w,h,r,border,d,c,plane='ZY',steps=3):
        outer=rounded(x,y,w,h,r,steps)
        inner=rounded(x,y,w-border*2,h-border*2,max(.0003,r-border),steps)
        def row(loop,t):
            return [profile(plane,u,v,k+t*d/2) for u,v in loop]
        self.loft([row(outer,1),row(inner,1)],c,False)
        if d:
            self.loft([row(outer,-1),row(outer,1)],c,False)
            self.loft([row(inner,1),row(inner,-1)],c,False)
            self.loft([row(inner,-1),row(outer,-1)],c,False)

    def beam(self,a,b,w,c,h=None):
        if h is None:
            h=w
        start,end,side,up=directed(a,b)
        self.loft([[tuple(p+side*(i*w*.5)+up*(j*h*.5)) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
                   for p in (start,end)],c)

    def tube(self,a,b,r,c,r2=None,n=10,ends=True):
        start,end,side,up=directed(a,b)
        def ring(p,s):
            return [tuple(p+side*(s*cos(i*tau/n))+up*(s*sin(i*tau/n))) for i in range(n)]
        self.loft([ring(start,r),ring(end,r if r2 is None else r2)],c,ends)

    def pipe(self,points,r,c,n=7):
        for a,b in zip(points,points[1:]):
            self.tube(a,b,r,c,n=n)

    def bezier(self,points,r,c):
        # Native Blender interpolation of cubic segments. Rails and
        # hoses use short faceted sweeps, with no per-frame tessellation.
        path=[]
        for i in range(0,len(points)-3,3):
            path.extend(bpy_bezier(points[i:i+4],8)[:-1])
        path.append(points[-1])
        self.pipe(path,r,c)

    def finish(self):
        mesh=bpy.data.meshes.new(self.name)
        mesh.from_pydata(self.verts,[],self.faces)
        for ink in self.mats:
            mesh.materials.append(material(ink))
        mesh.polygons.foreach_set('material_index',self.pigments)
        mesh.validate(verbose=False)
        bm=bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:])
        bm.to_mesh(mesh)
        bm.free()
        mesh.update()
        obj=bpy.data.objects.new(self.name,mesh)
        collection(self.group).objects.link(obj)
        obj.location=blender(self.origin)
        obj['role']=self.name
        obj['shadow']=int(self.shade)
        if self.bevel:
            mod=obj.modifiers.new('Soft edge · millimetres','BEVEL')
            mod.segments=2
            mod.width=self.bevel
            mod.limit_method='ANGLE'
            mod.angle_limit=.64
            mod.use_clamp_overlap=True
        return obj

def bpy_bezier(points,steps):
    from mathutils.geometry import interpolate_bezier
    return list(interpolate_bezier(*map(Vector,points),steps))
