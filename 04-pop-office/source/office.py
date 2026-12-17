"""Blender 4.3. The camera spans 20 desk units. The game uses 10 rem per unit."""
import bpy as b
import math as m
import sys, random
from mathutils import Vector
from math import sin, cos, pi, radians as rad, sqrt
from functools import lru_cache

args = sys.argv[sys.argv.index('--')+1:]
out, width = args[0], int(args[1])
actors = 'actors' in args
phone = 'phone' in args
night = 'night' in args
rng = random.Random(66)
b.ops.wm.read_factory_settings(use_empty=True)
scene = b.context.scene
scene.render.engine='CYCLES'
scene.cycles.samples=8 if width>1600 else 5
scene.cycles.max_bounces=1
scene.cycles.diffuse_bounces=0
scene.cycles.use_denoising=False
scene.render.resolution_x=round(width*.55) if phone else width
scene.render.resolution_y=round(width*.55)
scene.render.resolution_percentage=100
scene.render.image_settings.file_format='WEBP'
scene.render.image_settings.quality=93
scene.render.filepath=out
scene.view_settings.view_transform='Standard'
scene.world=b.data.worlds.new('Overtime' if night else 'Daylight')
scene.world.color=(.008,.006,.035) if night else (.028,.014,.022)
scene.eevee.use_raytracing=False
scene.use_nodes=True
nodes=scene.node_tree.nodes
nodes.clear()
source=nodes.new('CompositorNodeRLayers')
glare=nodes.new('CompositorNodeGlare')
glare.glare_type='FOG_GLOW'
glare.quality='HIGH'
glare.threshold=1.39
glare.size=8 if width>1600 else 7
dest=nodes.new('CompositorNodeComposite')
scene.node_tree.links.new(source.outputs[0],glare.inputs[0])
scene.node_tree.links.new(glare.outputs[0],dest.inputs[0])

def rgb(c):
    return [(int(c[i:i+2],16)/255)**2.2 for i in (0,2,4)]+[1]
def assign(o,loc,rot,parent):
    o.parent=parent
    o.location=loc
    o.rotation_euler=tuple(rad(v) for v in rot)
    return o
def place(name,loc=(0,0,0),rot=(0,0,0),parent=None):
    o=b.data.objects.new(name,None)
    scene.collection.objects.link(o)
    return assign(o,loc,rot,parent)
def light(kind,loc,energy,color,size):
    b.ops.object.light_add(type=kind, location=loc)
    o=b.context.object
    o.data.energy=energy
    o.data.color=rgb(color)[:3]
    if kind=='SUN':
        o.data.angle=rad(size)
        o.rotation_euler=Vector(loc).to_track_quat('Z','Y').to_euler()
    else:
        o.data.shadow_soft_size=size
    return o

angle=32
b.ops.object.camera_add(location=(0,-30*sin(rad(angle)),30*cos(rad(angle))),rotation=(rad(angle),0,0))
scene.camera=b.context.object
scene.camera.data.type='ORTHO'
scene.camera.data.ortho_scale=11 if phone else 20
sun=(-.82,.26,1.05) if night else (-.72,.64,1.)
light('SUN',sun,2.24 if night else 3.4,'9bcdff' if night else 'ffe0c9',1.02)


# Three values per material: the sunlit surface, the blue-violet ambient
# shadow, and a short broken ramp on the light-facing side of the form.
@lru_cache(None)
def material(code):
    mat=b.data.materials.new(code)
    mat.use_nodes=True
    n=mat.node_tree.nodes
    n.clear()
    links=mat.node_tree.links
    def node(name,**props):
        o=n.new('ShaderNode'+name)
        for k,v in props.items():setattr(o,k,v)
        return o
    def feed(o,i,v):
        if isinstance(v,b.types.NodeSocket): links.new(v,o.inputs[i])
        else: o.inputs[i].default_value=v
    def op(kind,a,c=0):
        o=node('Math',operation=kind)
        feed(o,0,a);feed(o,1,c)
        return o.outputs[0]
    def mix(t,a,c):
        o=node('MixRGB')
        feed(o,0,t);feed(o,1,a);feed(o,2,c)
        return o.outputs[0]
    out=node('OutputMaterial')
    emissive=node('Emission')
    if code[0]=='!':
        feed(emissive,0,rgb(code[1:7]))
        feed(emissive,1,float(code[7:]))
        feed(out,'Surface',emissive.outputs[0])
        return mat
    main,ambient,*extra=code.split('/')
    lit=rgb(main)
    shade=rgb(ambient)
    if night:
        shade=[shade[0]*.35+.009,shade[1]*.44+.014,shade[2]*.70+.058,1]
        lit=[lit[0]*.68+.039,lit[1]*.83+.026,lit[2]*.89+.10,1]
    geo=node('NewGeometry')
    normal=geo.outputs['Normal']
    dot=node('VectorMath',operation='DOT_PRODUCT')
    feed(dot,0,normal);feed(dot,1,tuple(Vector(sun).normalized()))
    ndl=dot.outputs[1]
    noise=node('TexNoise')
    feed(noise,'Vector',geo.outputs['Position'])
    feed(noise,'Scale',31.)
    feed(noise,'Detail',2.)
    # A broad dry-brush edge, with finer stippling only along the ramp.
    grain=node('TexNoise')
    feed(grain,0,geo.outputs['Position']);feed(grain,'Scale',8.2)
    broken=op('ADD',op('MULTIPLY',noise.outputs[0],1.05),op('MULTIPLY',grain.outputs[0],.42))
    # The room's shadow family is tuned per material. The cel break
    # sits on the turning edge, with stipple only where the two meet.
    noisy=op('ADD',ndl,op('MULTIPLY',op('SUBTRACT',broken,.735),.76))
    band=op('GREATER_THAN',noisy,.18)
    brightness=op('ADD',op('MULTIPLY',ndl,.43),.38)
    color=mix(op('MULTIPLY',brightness,.35),shade,lit)
    color=mix(op('MULTIPLY',band,.63),color,lit)
    lit=[c*.44 for c in lit[:3]]+[1]
    if main in ('28cc98','62efa3','29d6a5','48b5e7','59d4fc'):
        lime='7cfaee' if night else 'd3f35a'
        color=mix(op('MULTIPLY',op('GREATER_THAN',noisy,.74),.86),color,rgb(lime))
    if main in ('fff4cf','ccdbff','fc6061','ff725b','6770e7','4a41b5'):
        edge=node('VectorMath',operation='DOT_PRODUCT')
        feed(edge,0,normal);feed(edge,1,geo.outputs['Incoming'])
        rim=op('GREATER_THAN',op('ADD',.245,op('MULTIPLY',.27,op('SUBTRACT',broken,.735))),edge.outputs[1])
        color=mix(op('MULTIPLY',rim,.54),color,rgb('a1e4fe' if night else 'ffdfa1'))
    if extra:
        # Sparse broken lines along the grain; leave the large desktop calm.
        v=node('VectorMath',operation='MULTIPLY')
        feed(v,0,geo.outputs['Position']);feed(v,1,(.17,1.65,1))
        pulp=node('TexNoise')
        feed(pulp,0,v.outputs[0]);feed(pulp,'Scale',.89);feed(pulp,'Detail',.9)
        contour=op('SINE',op('MULTIPLY',pulp.outputs[0],36))
        amount=op('MULTIPLY',op('GREATER_THAN',contour,.58),.28)
        color=mix(op('MULTIPLY',amount,.23),rgb(ambient),rgb('36206c' if night else 'ac294f'))
        lit=mix(amount,rgb(main),rgb(extra[0]))
        # The high edge of the desk catches light reflected from the windows.
        xyz=node('SeparateXYZ');feed(xyz,0,geo.outputs['Position'])
        y=xyz.outputs[1]
        edge=op('ADD',op('MULTIPLY',op('SUBTRACT',y,1.45),.126),0.)
        color=mix(edge,color,rgb('7459c5' if night else 'ff9569'))
    diffuse=node('BsdfDiffuse')
    feed(diffuse,0,lit)
    occlusion=node('AmbientOcclusion', samples=4)
    feed(occlusion,'Distance',.37)
    color=mix(occlusion.outputs['AO'],mix(.44,color,rgb('211342' if night else '4b1e56')),color)
    feed(emissive,0,color)
    add=node('AddShader')
    feed(add,0,diffuse.outputs[0]);feed(add,1,emissive.outputs[0])
    feed(out,'Surface',add.outputs[0])
    return mat

def finish(o,mat,p,r,parent):
    o.data.materials.append(material(mat))
    return assign(o,p,r,parent)
def box(p,d,mat,parent=None,bevel=0,r=(0,0,0)):
    b.ops.mesh.primitive_cube_add(size=1)
    o=b.context.object
    for pt in o.data.vertices:
        pt.co.x*=d[0];pt.co.y*=d[1];pt.co.z*=d[2]
    if bevel:
        mod=o.modifiers.new('soft edges','BEVEL')
        mod.width=bevel;mod.segments=3
        o.modifiers.new('face normals','WEIGHTED_NORMAL')
    return finish(o,mat,p,r,parent)
def ball(p,scale,mat,parent=None,r=(0,0,0),cuts=3):
    b.ops.mesh.primitive_ico_sphere_add(subdivisions=cuts,radius=1)
    o=b.context.object
    o.scale=scale if isinstance(scale,tuple) else (scale,)*3
    for f in o.data.polygons:f.use_smooth=True
    return finish(o,mat,p,r,parent)
def cyl(p,radius,h,mat,parent=None,r=(0,0,0),end=None,n=36):
    b.ops.mesh.primitive_cone_add(vertices=n,radius1=radius,radius2=end or radius,depth=h)
    o=b.context.object
    for f in o.data.polygons:
        if len(f.vertices)==4:f.use_smooth=True
    return finish(o,mat,p,r,parent)
def ring(p,rad,thick,mat,parent=None,r=(0,0,0)):
    b.ops.mesh.primitive_torus_add(major_radius=rad,minor_radius=thick,major_segments=40,minor_segments=8)
    return finish(b.context.object,mat,p,r,parent)
def cord(nodes,mat,thick,parent=None):
    line=b.data.curves.new('tube','CURVE')
    line.dimensions='3D'
    line.bevel_depth=thick;line.bevel_resolution=3
    spline=line.splines.new('BEZIER')
    spline.bezier_points.add(len(nodes)-1)
    for pt,q in zip(spline.bezier_points,nodes):
        pt.co=q;pt.handle_left_type='AUTO';pt.handle_right_type='AUTO'
    o=b.data.objects.new('tube',line)
    scene.collection.objects.link(o)
    return finish(o,mat,(0,0,0),(0,0,0),parent)
def poly(verts,mat,parent=None):
    mesh=b.data.meshes.new('decal')
    mesh.from_pydata(verts,[],[list(range(len(verts)))])
    o=b.data.objects.new('decal',mesh)
    scene.collection.objects.link(o)
    return finish(o,mat,(0,0,0),(0,0,0),parent)

# The ink in shadow belongs to the room. The plastic film is the only
# highly saturated cool surface at sunset, and the lightest one at night.
# Screen-print palette in the cel terminators
peach='ff9c71/c84463'
pink='fc4362/b4194a'
red='ec2b48/9a1749'
cream='ffedb7/f69e81'
white='fff4cf/cc8b9b'
melon='ffbd34/e85a38'
ice='fff5d5/eab3a0'
blue='6741a8/312154'
dark='361943/281439'
navy='69356b/311d50'
purple='5132ae/29165e'
lilac='ff9674/b6436a'
wood='665dcb/373176/4a4797' if night else 'fdb355/d95970/fc8b43'
metal='fff4cf/a4658c'
if night:
    peach=pink='ae749b/463475'
    red='ce4482/581c5d'
    white=cream='b5b7ea/6757a2'
    ice='90bbe3/504b95'
    blue='5769be/292069'
    lilac='7777be/373779'
    melon='ae8aac/583469'
    dark='292250/151039'
    navy='3d3173/251957'
    metal='ccdbff/574f9d'
def front(points,mat,parent,depth=0):
    poly([(x,depth,z) for x,z in points],mat,parent)
def outlook():
    # A miniature city stage behind the tabletop. Heights measured on screen,
    # so the mobile composition keeps the same silhouettes.
    street=place('Above the street',(0,sin(rad(angle))*5,-cos(rad(angle))*5),(angle,0,0))
    def color(am,pm,p=1):
        return '!'+(pm if night else am)+str(p)
    def face(ps,layer,ink):
        return poly([(x,y,layer) for x,y in ps],ink,street)
    def quad(x,y,w,h,z,ink):
        return face([(x,y),(x+w,y),(x+w,y+h),(x,y+h)],z,ink)
    quad(-11,2,22,5,0,color('ffcf80','4a53a1',1.38))
    # Clouds and distant roofline
    for x,y,r in [(-7,4.6,.7),(-6.2,4.4,.6),(-3.1,4.37,.56),(-2.7,4.19,.56),(2.95,4.2,.52),(3.55,4.32,.68),(4.2,4.05,.7),(7.5,4.31,.65),(8.2,4.41,.47)]:
        cyl((x,y,.028),r,.012,color('fff3aa','7479ca'),street)
    for i in range(31):
        x=-11+i*.73
        quad(x,2,.46+rng.random()*.47,rng.uniform(1.92,2.27),.055+i*.002,color('ffb697','6767bb'))
    # Uneven silhouettes and deliberately oversize windows.
    def tower(x,y,w,cols,style,tilt=.2):
        inks=[('ff926f','ed6470','ffe9a8'),('ee839f','a55989','ffca90'),('ffbf62','fa6560','fffbad'),('ffa5a2','e25977','ffeaa4')]
        late=[('393985','282884','7ca7ff'),('4842ad','34238c','67e2f8'),('322671','232559','ffad82'),('413392','2d2369','c884d8')]
        a,b,c=(late if night else inks)[style]
        dy=-.6*tilt
        face([(x,2),(x+w,2),(x+w,y+dy),(x,y)],.17,'!'+a+'1')
        face([(x+w,2),(x+w+tilt,2),(x+w+tilt,y),(x+w,y+dy)],.18,'!'+b+'1')
        for j in range(cols):
            for k in range(3):
                if rng.random() < .38:continue
                sx=x+w*(j+.29)/cols
                sy=y-.32+dy*(j+.3)/cols-.38*k
                if sy<3.48: continue
                quad(sx,sy,.38*w/cols,.217,.2,'!'+c+'1.15')
    for specs in [(-8.6,5.38,1.34,3,1),(-6.99,4.68,.76,2,0),(-5.9,4.23,.99,2,1),(-4.58,5.23,1.0,3,2),(-2.86,4.45,.84,2,3),(-1.96,4.02,.81,2,0),(1.75,4.37,.65,2,0),(2.64,4.1,.7,2,3),(3.76,5.21,.96,2,1),(5.19,4.4,1.44,3,2),(7.25,4.67,.67,2,1),(8.13,5.31,1.42,3,0)]:
        tower(*specs)
    sill=color('ff8e88','7c6ad0')
    frame=color('f76778','524399')
    for x in (-7.28,-3.08,3.21,6.94):
        quad(x-.054,3,.108,4,.27,frame)
        quad(x-.05,3,.037,4,.28,sill)
    quad(-11,4.87,22,.083,.3,sill)
    quad(-11,3.47,22,.31,.36,sill)
    quad(-11,3.738,22,.044,.37,color('ffd888','b19dee',1.22))
    # Solid pillars break up the backlight. The middle pier carries the brand.
    for x,w in [(-8.98,1.1),(-5.51,1.22),(0,2.86),(5.34,.76),(8.8,1.24)]:
        col='5d46a5/262059' if night else 'c5395c/832549'
        box((x,4.73,.5),(w,2.62,.22),col,street)
        quad(x+w*.5-.058,3.51,.058,2.52,.62,frame)
        quad(x-w*.5,3.49,.085,2.56,.623,color('9e274c','30266f'))
        # Subtle staggered breaks in the paint instead of uniform grain.
        for j in range(18):
            xx=x+rng.uniform(-.4,.4)*w
            yy=rng.uniform(3.69,5.56)
            quad(xx,yy,.012,rng.uniform(.08,.32),.65,color('ab345a','412e78'))
    # The clock and pendant lights occupy different planes.
    def clock(x,y,r):
        chassis=color('35183e','19124a')
        cyl((x+.045,y-.048,.71),r+.014,.035,color('841640','181248'),street,n=64)
        cyl((x,y,.81),r,.085,chassis,street,n=64)
        cyl((x,y,.858),r*.78,.023,color('fff8a2','86ccff',1.06),street,n=64)
        cyl((x,y,.91),r*.085,.049,chassis,street,n=20)
        for alpha,prop in [(0,.708),(150,.507)]:
            a=rad(alpha)
            box((x+.48*prop*r*sin(a),y+.48*prop*r*cos(a),.894),(.042,prop*r,.023),chassis,street,.011,(0,0,-alpha))
    if not phone: clock(-5.51,4.29,.398)
    lamps=[(-3.8,4.23,.19),(-3.3,4.52,.114),(4.24,4.35,.203)] if not phone else [(-1.08,4.56,.112),(1.11,4.62,.125)]
    for x,y,r in lamps:
        cord([(x,y,1.1),(x+.023,6.45,1.1)],dark,.026,street)
        ball((x,y,1.13),r,color('fff8c9','bafaff',7.6),street)
        # Truncated shade with a flat lower edge over the globe
        hood=color('68234a','261947')
        ball((x,y+r*.428,1.29),(r*1.029,.53*r,.43*r),hood,street)
        quad(x-1.033*r,y-.004,r*2.07,.052,1.4,hood)
        cyl((x,y+r*.74,1.16),r*.2,r*.51,navy,street,(90,0,0))

def desk():
    outlook()
    # Leave the front of the desk clear for the larger portrait sheet.
    extra=.79 if phone else 0
    box((0,-1.35+extra/2,-.17),(21,11.28+extra,.32),wood,None,.055)
    box((0,4.263+extra,.022),(21,.097,.059),lilac,None,.025)
    # The same two window jambs and one mullion light the raised film
    # (see light.js). q is measured at z=0 along x + slope * projected y.
    limits=(-2.73,-2.19,-1.83,2.18) if phone else (-4.25,-3.41,-2.85,3.05)
    k=(.405 if phone else .61)*cos(rad(angle))
    theta=m.atan(k)
    a,c,d,e=limits
    for lo,hi in [(-20,a),(c,d),(e,20)]:
        z=4.55
        center=((lo+hi)/2+z*sun[0]/sun[2],z*sun[1]/sun[2],z)
        shade=box(center,((hi-lo)*cos(theta),32,.025),navy,None,0,(0,0,m.degrees(theta)))
        shade.visible_camera=False
    # A tapered ceramic pot, with a continuous print conformed to the clay.
    planter=place('Rubber plant',(-6.63,1.57,.03))
    planter.scale=(.947,)*3
    pot=place('Clay',parent=planter)
    pot.scale.y=.785
    clay=purple if night else 'ff7357/b32050'
    cyl((0,0,.55),.613,1.04,clay,pot,end=.775,n=64)
    ring((0,0,.1),.575,.058,clay,pot)
    ring((0,0,1.084),.742,.071,lilac,pot)
    cyl((0,0,1.064),.709,.039,'39295f/221b48' if night else '88404c/532141',pot,n=52)
    def band(a,z):
        r=.623+.158*(z-.03)
        return (r*sin(a),-r*cos(a),z)
    enamel='!999cd11' if night else '!ffbc851'
    for i in range(80):
        a=(i-40)*pi/40
        b=a+pi/40
        h1,h2=[.444+.267*abs(1-2*(j%10)/10) for j in (i,i+1)]
        poly([band(a,h1-.114),band(b,h2-.114),band(b,h2+.114),band(a,h1+.114)],enamel,pot)
    for sx,sy,sz in ((-.36,-.06,.071),(.39,.14,.092),(.215,-.31,.053),(-.42,.196,.045)):
        ball((sx,sy,1.095),(sz,sz*.76,sz*.6),'894357/634262' if night else 'bd6c5a/84324d',pot,cuts=2)
    # Leaf geometry is built along an arched midrib. Separate the five tips
    # in camera space, then fold each blade in depth around its central vein.
    bush=place('Foliage',rot=(angle,0,0),parent=planter)
    stems='4270ba/253671' if night else '559a41/185948'
    bark='!4887ae1' if night else '!2e714c1'
    vein='!6dcad61' if night else '!a3df761'
    faceA='59d4fc/34418a' if night else '3fbe69/055d60'
    faceB='418ccc/292967' if night else '15976c/013e53'
    high='65d2e6/3942a0' if night else '95d84c/258451'
    cord([(0,.48,.92),(-.05,.83,1.04),(.02,1.42,1.13)],bark,.056,bush)
    def blade(start,tip,span,curve,warm,shade,depth,turn):
        ax,ay=start
        dx,dy=tip[0]-ax,tip[1]-ay
        arc=m.hypot(dx,dy);px=-dy/arc;py=dx/arc
        def point(u,t,level=0.):
            puff=sin(u*pi)
            size=span*(puff**.74)*(1.29-.58*u)
            k=t*size+curve*puff
            return (ax+dx*u+px*k,ay+dy*u+py*k,
                    depth+(.21+turn*u)*u+.18*puff+size*(.27*t*t+.16*t)+level)
        cord([(-.022,max(.53,ay-.34),.984), (ax*.58,ay-.049,depth-.058), point(.13,0)],stems,.042,bush)
        rib=[]
        for j in range(16):
            u,v=j/16,(j+1)/16
            for k in range(-3,3):
                p,q=k/3,(k+1)/3
                coords=[point(u,p),point(v,p),point(v,q),point(u,q)]
                mat=warm if k<0 else shade
                if dx>.17:mat=shade if k<0 else warm
                poly(coords,mat,bush)
            if j<=12:rib.append(point(u,0,.018))
        cord(rib,vein if warm==high else '!5fb9851' if not night else '!559ac51',.013,bush)
    blade((-.273,1.11),(-1.148,1.693),.312,-.117,faceA,faceB,1.11,-.18)
    blade((.054,1.27),(-.165,2.119),.302,-.047,high,faceA,1.19,-.16)
    blade((.257,1.137),(1.008,1.958),.343,.029,faceA,faceB,1.32,.02)
    blade((-.251,.823),(-1.104,.422),.317,-.174,faceA,faceB,1.39,.065)
    blade((.235,.89),(1.206,.54),.346,.124,faceA,faceB,1.53,.028)
    # The can's front and the pull-tab share the same axis.
    coaster=place('Fizz',(6.55,1.85,.015))
    coaster.scale=(.91,)*3
    bottom=purple if night else 'd33561/8d2252'
    paper=ice if night else 'ffc690/ed7f6b'
    cyl((0,0,.06),.993,.092,bottom,coaster,n=64)
    cyl((0,0,.115),.984,.039,paper,coaster,n=64)
    ring((0,0,.14),.859,.016,lilac,coaster)
    can=place('Can',(0,0,.15),parent=coaster)
    syrup='4a41b5/30245c' if night else 'fa464c/a81652'
    lightedge='!a4ceff1' if night else '!ffeac61'
    aluminum='a2b0e7/594f9d' if night else 'ffdda9/b86a8a'
    cyl((0,0,.078),.552,.121,aluminum,can,end=.608,n=64)
    cyl((0,0,.161),.605,.072,syrup,can,end=.64,n=64)
    cyl((0,0,1.054),.64,1.731,syrup,can,n=80)
    cyl((0,0,1.977),.64,.133,syrup,can,end=.557,n=64)
    cyl((0,0,2.044),.559,.039,aluminum,can,n=64)
    ring((0,0,2.075),.545,.043,white,can)
    ring((0,0,2.093),.55,.022,lightedge,can)
    ring((0,0,2.063),.459,.015,ice,can)
    ball((0,.197,2.071),(.183,.151,.018),dark,can)
    pull=ring((0,-.122,2.119),.106,.042,white,can)
    pull.scale.y=1.395
    cyl((0,.027,2.12),.056,.037,metal,can)
    # Wrap a roundel and its bolt back around the cylinder from the camera's
    # projection. A flat disc would lean and float above the shoulder.
    def label(x,y,delta=.006):
        r=.64+delta
        t=-sqrt(r*r-x*x)
        return x,t,1.091+(y-(t+.64)*cos(rad(angle)))/sin(rad(angle))
    mark='!3a215e1' if night else '!8619471'
    flash='!c5fafe1' if night else '!ffe6b21'
    for i in range(42):
        u,v=[pi*(j/42-.5) for j in (i,i+1)]
        pts=[label(.368*sin(a),s*.37*cos(a)) for a,s in [(u,1),(v,1),(v,-1),(u,-1)]]
        poly(pts,mark,can)
    # Horizontal strips keep opposite edges on the curved red foil.
    for top,bottomrow in [((-.044,.179,.257),(-.204,.012,.022)),((-.204,.207,.022),(-.204,.135,-.033)),((-.017,.135,-.033),(-.147,-.146,-.274))]:
        for j in range(18):
            def strip(u,v):
                a,c,z=[s*(1-v)+t*v for s,t in zip(top,bottomrow)]
                return label(a+(c-a)*u,z,.023)
            poly([strip(j/18,0),strip((j+1)/18,0),strip((j+1)/18,1),strip(j/18,1)],flash,can)
    for x,y,n in ((-.562,.031,.116),(-.562,.213,.04),(-.505,.188,.059)):
        cord([label(x,y),label(x,y+n)],lightedge if night else '!ffae851',.017,can)
    for x,y,rad0 in ((.495,.191,.044),(.541,.042,.025),(-.46,-.194,.029)):
        ring(label(x,y,.026),rad0,.011,peach,can,(angle,0,0))
    # Keyboard on the extreme right edge of the desk, with a looping cable.
    keyb=place('Keyboard',(8.73,-4.82,.115),(0,0,23))
    cord([(-1.42,1.15,.11),(-1.49,2.04,.2),(.03,2.22,.075),(.87,2.78,.075),(1.08,3.55,.045),(1.51,4.05,.052),(3.9,4.31,.074)],lilac,.066,keyb)
    box((0,0,.118),(5.67,2.64,.23),navy,keyb,.114)
    box((0,0,.24),(5.67,2.64,.19),lilac,keyb,.094)
    box((0,0,.32),(5.38,2.36,.075),navy,keyb,.033)
    for row in range(5):
        for col in range(12):
            if row==0 and 3<col<9:continue
            size=6 if row==0 and col==3 else 1
            x=(col-5.5+(size-1)*.5)*.44
            y=(row-2)*.45
            c=cream if row<4 and col else lilac
            if (row,col) in [(4,0),(2,7),(1,2)] or size>1:c=pink
            if row==4 and col>2:c=ice
            box((x,y,.45),(.44*size-.036,.415,.237),c,keyb,.06)
            if size==1:
                box((x-.081,y+.075,.58),(.137,.064,.007),lilac,keyb,.003)
    # Small paper clips on the mat. Move the main objects into a tighter
    # composition for the second camera crop.
    def clip(p,rot,mat):
        holder=place('Clip',p,(0,0,rot))
        cord([(.24,.105,0),(-.25,.105,0),(-.348,0,0),(-.252,-.105,0),(.235,-.105,0),(.31,-.027,0),(.239,.048,0),(-.158,.048,0),(-.201,.002,0),(-.149,-.045,0),(.155,-.045,0)],mat,.023,holder)
    clip((-4.16,-4.78,.036),-31,red)
    clip((-3.88,-5.15,.037),-14,peach)
    clip((4.59,-4.85,.035),49,peach)
    if phone:
        planter.location=(-1.672,4.831,.01)
        planter.scale=(.314,)*3
        coaster.location=(1.682,4.844,.01)
        coaster.scale=(.322,)*3
        keyb.location=(4.66,-5.42,.09)
        keyb.scale=(.84,)*3
    # Separate geometric contact footprints from the large window cast.
    # Their hue ties the cel shadows to the same room as the tabletop.
    ink='!2d1c601' if night else '!ac35601'
    tight='!231a561' if night else '!8e28501'
    # The narrower camera already puts the leaves in the direct beam.
    for ob in ((coaster,) if phone else (planter,coaster)):
        base=place('Cast shadow',(ob.location.x,ob.location.y,-.003))
        base.scale=(ob.scale[0],)*3
        if ob==planter:
            ball((.273,-.217,.0),(.779,.64,.002),ink,base)
            # Project the five blades as pointed shadows with a central stalk.
            def blade_shadow(tip,half,sw):
                sx,sy=.804,-.808
                dx,dy=tip[0]-sx,tip[1]-sy
                length=m.hypot(dx,dy)
                def point(i,side):
                    u=i/12
                    g=sin(pi*u)**.86*(sw+side*half)
                    return sx+u*dx-dy*g/length,sy+u*dy+dx*g/length,0.
                poly([point(i,1) for i in range(12)]+[point(i,-1) for i in range(12,0,-1)],ink,base)
            for tip,span,bend in [((.15,-1.32),.18,.035),((.7,-1.69),.19,-.03),((1.45,-1.53),.229,-.054),((1.85,-.878),.257,-.055),((1.56,-.314),.212,.013)]:
                blade_shadow(tip,span,bend)
            poly([(.272,-.44,0),(.441,-.346,0),(.94,-.92,0),(.721,-.94,0)],ink,base)
            ball((.106,-.096,.004),(.696,.535,.002),tight,base)
        else:
            ball((.135,-.114,0.),(1.075,1.003,.002),ink,base)
            ball((.745,-.578,0.),(1.087,.635,.002),ink,base,(0,0,-36))
            ball((.08,-.072,.004),(1.014,1.018,.002),tight,base)


# Stationery.
def pencil(p,r,color):
    pen=place('Pencil',p,(0,0,r))
    cyl((0,0,0),.105,2.55,color,pen,(0,90,0),n=8)
    cyl((1.45,0,0),.106,.355,cream,pen,(0,90,0),.016,n=8)
    cyl((1.595,0,0),.037,.125,navy,pen,(0,90,0),.005,n=8)
    cyl((-1.315,0,0),.11,.175,metal,pen,(0,90,0))
    cyl((-1.52,0,0),.105,.256,pink,pen,(0,90,0))

def actor_sheet():
    # Sixteen transparent 3.85 x 3.85 tiles. Keep feet on the same projected
    # floor in idle, blink, sleep, recoil, eight steps, and the two jump poses.
    scene.render.resolution_x=scene.render.resolution_y=width
    scene.render.image_settings.color_mode='RGBA'
    scene.render.film_transparent=True
    scene.use_nodes=False
    size=3.85
    scene.camera.data.ortho_scale=4*size
    for i in range(16):
        x=(i%4-1.5)*size
        y=(1.5-i//4)*size
        if i==15:
            y=y/cos(rad(angle))
            pencil((x-.2,y-.025,0),-51,melon)
            pencil((x+.2,y+.025,.02),-55,cream)
        else:
            draw_parcel(i,x,(y-.92)/cos(rad(angle)))

def draw_parcel(i,x,y):
    fig=place('Parcel',(x,y,0),(0,0,17))
    cyl((0,0,.085),1.02,.16,navy,fig,n=48)
    cyl((0,0,.172),.995,.024,purple if night else red,fig,n=48)
    ring((0,0,.169),.949,.02,pink,fig)
    # Shoes and jacket
    dance=5<=i<=12
    joy=i>=13
    nap=i==2
    phase=(i-5)*pi/4
    sway=sin(phase) if dance else 0
    jump=[0,0,-.15,-.12,.12][i] if i<5 else (.28 if i==14 else .08 if joy else .17*sway**2)
    turn=8*sway
    for s in [-1,1]:
        lift=.23*max(0,s*sway) if dance else jump if joy else 0
        step=.26*s*abs(sway) if s*sway>0 else 0
        foot=place('Shoe',(step,-lift,lift),(0,0,turn),fig)
        cord([(.285*s+step,-lift,.32+lift),(.21*s+step*.7,-lift,.54+jump),(.185*s,0,.72+jump)],navy,.083,fig)
        ball((.285*s,-.075,.315),(.21,.256,.154),red,foot)
        ball((.285*s,-.088,.242),(.211,.27,.07),white,foot)
        ball((.285*s,-.26,.305),(.163,.124,.1),white,foot)
    torso=place('Suit',(.092*sway,0,jump),(0,turn*.3,-turn),fig)
    cyl((0,0,.978),.423,.695,white,torso,end=.3)
    front([(-.057,1.23),(-.12,.715),(0,.577),(.12,.715),(.057,1.23)],pink,torso,-.43)
    ball((0,-.44,1.18),(.136,.072,.099),red,torso)
    for s in [-1,1]:
        ball((s*.346,-.026,1.109),(.213,.23,.239),blue,torso)
    for s in [-1,1]:
        up=(.38+.45*s*sway if dance else .9 if joy else -.22 if nap else .33 if s>0 else -.28)
        arm_x=s*(1.19-.22*abs(up)) if dance or joy else (1.06 if s>0 and not nap else .69)*s
        end=(arm_x,-.33,1.118+up)
        cord([(.375*s,0,1.158),(.76*s,-.14,1.015+up*.42),end],navy,.093,torso)
        hand=place('Wave',end,(-15,s*(-15+up*35),-12*s),torso)
        ball((0,0,0),(.197,.114,.192),white,hand)
        for finger in [-1,0,1]:
            ball((finger*.121,0,.151-abs(finger)*.022),(.069,.076,.17),white,hand,(0,16*finger,0))
        ball((-.163*s,-.01,.014),(.094,.078,.146),white,hand,(0,-43*s,0))
    head=place('Carton',(0,.05,2.01),(-17 if nap else -36+turn*.6,
        -12 if nap else 11*sway if dance else -8,-4-turn),torso)
    kraft='efb875/ac6556' if night else 'f4b671/c85e43'
    tape='ffedbd/e28668'
    box((0,0,0),(1.565,1.18,1.176),kraft,head,.077)
    box((0,0,.588),(1.54,1.17,.032),'e59852/c84545',head,.014)
    box((0,0,.613),(.283,1.21,.028),tape,head,.012)
    front([(-.14,.619),(-.14,.326),(-.075,.372),(-.01,.312),(.05,.348),(.14,.295),(.14,.619)],tape,head,-.607)
    for s in [-1,1]:
        box((s*1.015,.056,.45),(.577,.989,.045),'fca366/cc4d37',head,.02,(0,27*s,0))
        box((s*.49,.707,.742),(.584,.469,.052),kraft,head,.023,(55,0,0))
        if nap or i==1 or dance or joy:
            bend=.052 if dance or joy else -.028
            cord([(s*.401-.095,-.607,0),(s*.401,-.607,bend),(s*.401+.095,-.607,0)],dark,.027,head)
        else:
            ball((s*.401,-.593,.011),(.072,.038,.135),dark,head)
            ball((s*.389,-.625,.061),(.023,.014,.031),'!fffded1.2',head)
        ball((s*.484,-.595,-.155),(.112,.02,.059),pink,head)
    if nap:
        ball((0,-.606,-.178),(.045,.02,.044),dark,head)
    elif dance or joy:
        ball((0,-.606,-.17),(.155,.02,.135),dark,head)
        ball((0,-.624,-.237),(.103,.02,.058),pink,head)
    else:
        cord([(-.14,-.605,-.09),(-.082,-.618,-.176),(0,-.622,-.197),(.082,-.618,-.176),(.143,-.605,-.09)],dark,.025,head)
    # Short strips of tape with arrows on the side of the box.
    for s in [-1,1]:
        box((-.786,s*.156,-.159),(.01,.038,.259),red,head)
        poly([(-.795,s*.156+a,h) for a,h in [(-.077,-.034),(.077,-.034),(0,.078)]],red,head)
    box((-.786,0,-.334),(.01,.495,.043),red,head)
if actors:
    actor_sheet()
else:
    desk()
b.ops.render.render(write_still=True)
