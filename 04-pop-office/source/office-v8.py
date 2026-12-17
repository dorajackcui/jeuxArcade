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
scene.cycles.samples=8 if actors or width>1600 else 5
scene.cycles.max_bounces=1
scene.cycles.diffuse_bounces=0
scene.cycles.use_denoising=False
scene.render.resolution_x=round(width*.55) if phone else width
scene.render.resolution_y=round(width*.55)
scene.render.resolution_percentage=100
scene.render.image_settings.file_format='WEBP'
scene.render.image_settings.quality=94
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
light('SUN',sun,2.24 if night else 3.59,'9bcdff' if night else 'ffe0c9',1.02)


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
    noisy=op('ADD',ndl,op('SUBTRACT',broken,.735))
    band=op('GREATER_THAN',noisy,.39)
    brightness=op('ADD',op('MULTIPLY',ndl,.52),.4)
    wash=[lit[0]*.29,lit[1]*.46,lit[2]*.64,1] if night else [
        lit[0]*.34+.046,lit[1]*.34+.016,lit[2]*.45+.04,1]
    color=mix(brightness,shade,wash)
    color=mix(op('MULTIPLY',band,.275),color,lit)
    if night:
        # Magenta bounce around the keyboard and cold light off the window.
        dist=node('VectorMath',operation='DISTANCE')
        feed(dist,0,geo.outputs['Position'])
        feed(dist,1,(5.5,-2.,1.3))
        halo=op('MAXIMUM',op('SUBTRACT',1.,op('MULTIPLY',dist.outputs[1],.179)),0.)
        color=mix(op('MULTIPLY',halo,.073),color,rgb('ad97ff'))
    # Reflected sky on grazing edges of the ceramic and aluminium.
    if main in ('4fb6a2','e25d53','269ba0','f4b671','fca366','c79694'):
        edge=node('VectorMath',operation='DOT_PRODUCT')
        feed(edge,0,normal);feed(edge,1,geo.outputs['Incoming'])
        rim=op('GREATER_THAN',op('ADD',.28,op('MULTIPLY',.18,op('SUBTRACT',broken,.735))),edge.outputs[1])
        tint='66effe' if night else ('9febbe' if main=='4fb6a2' else 'ffc885')
        color=mix(op('MULTIPLY',rim,.22),color,rgb(tint))
    if extra:
        # Stretched ripples in the desktop veneer.
        v=node('VectorMath',operation='MULTIPLY')
        feed(v,0,geo.outputs['Position']);feed(v,1,(.22,1.3,1))
        grain=node('TexNoise')
        feed(grain,0,v.outputs[0]);feed(grain,'Scale',1.3);feed(grain,'Detail',1.35)
        contour=op('SINE',op('MULTIPLY',grain.outputs[0],35))
        amount=op('MULTIPLY',op('GREATER_THAN',contour,.48),.33)
        # Large flat planes use a single coloured fill on the shadow side.
        # The veneer appears in the sun patch, not as a screen texture.
        color=rgb(ambient)
        lit=mix(amount,lit,rgb(extra[0]))
    diffuse=node('BsdfDiffuse')
    feed(diffuse,0,lit)
    occlusion=node('AmbientOcclusion', samples=4)
    feed(occlusion,'Distance',.65)
    color=mix(occlusion.outputs['AO'],mix(.56,color,rgb('19133f' if night else '832948')),color)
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
peach='ffae89/bc4a5c'
pink='e45c5a/982c49'
red='cf4746/852241'
cream='ffdfb4/ba635d'
white='ffeccd/986074'
melon='ffae59/d15c44'
ice='ffdebe/9d5860'
blue='a24656/66223e'
dark='4d263d/291733'
navy='6c334e/461d3e'
purple='6867b7/373065'
lilac='e99783/af495e'
wood='5954bb/373272/474397' if night else 'ecab6e/d66266/e78154'
metal='c79694/75526b'
if night:
    peach=pink='ae749b/4c396e'
    red='ba6b82/461c5d'
    white=cream='b5b7ea/4a4282'
    ice='90bbe3/504b95'
    blue='5769be/292069'
    lilac='7777be/373779'
    melon='ae8aac/583469'
    dark='292250/151039'
    navy='3d3173/251957'
    metal='7878b5/343668'
def front(points,mat,parent,depth=0):
    poly([(x,depth,z) for x,z in points],mat,parent)
def desk():
    # Camera-facing edge of an office beyond the workstation.
    box((0,6.4,.2),(21,.1,7),'!4654a61.06' if night else '!ffce921.28')
    for i in range(-8,9):
        x=i*1.76+.21
        box((x,5.9,.5),(.098,.15,6),purple if night else peach)
        if i%4==2:
            box((x,5.8,.5),(.44,.48,5),navy if night else 'df7968/b9425e')
    box((0,5.9,-.71),(21,.2,.12),purple if night else peach)
    box((0,-1.35,-.17),(21,11.28,.32),wood,None,.055)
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
    # The skyline is an emissive miniature behind the glass.
    walls = (['!3339821','!2831741','!4950951','!252d741'] if night else
             ['!ff9b821.18','!ff8a761.14','!ffa4741.44','!ffab991.03'])
    for i in range(21):
        x=i-10.5+rng.uniform(-.2,.2)
        y=6.29-rng.random()*.13
        z=rng.uniform(-2.28,-.98)
        w=rng.uniform(.44,1.16)
        wall=rng.choice(walls)
        box((x,y,z-1.4),(w,.06,2.8),wall)
        for j in range(3):
            for k in range(2):
                if rng.random()>.76:
                    box((x+w*(k*.39-.195),y-.038,z-.36-j*.56),(w*.183,.02,.26),'!8aa7ed1.48' if night else '!ffdeab1.22')
    for x,z,r in [(-4.35,4.36,.213),(-3.82,4.72,.109),(4.73,4.5,.196)]:
        y=4.81
        h=(z-cos(rad(angle))*y)/sin(rad(angle))
        cyl((x,y,h+1.46),.025,2.89,dark)
        ball((x,y,h),(r,r,r),'!b3edff6.4' if night else '!fff3d45.2')
        cyl((x,y,h+r*.57),r*1.02,r*.89,navy,end=r*.49)
        cyl((x,y,h+r*1.09),r*.22,r*.43,dark)
    # A ceramic flowerpot with a two-colour harlequin print and rounded,
    # blue-shaded foliage. Each diamond follows the wall of the pot.
    planter=place('Cloud plant',(-6.63,1.65,.02),(0,0,-5))
    planter.scale=(.9,)*3
    pot=pink
    cyl((0,0,.535),.65,1.05,pot,planter,end=.875)
    ring((0,0,.095),.641,.048,pink,planter)
    ring((0,0,1.052),.837,.083,peach,planter)
    cyl((0,0,1.054),.8,.045,navy,planter)
    for i in range(12):
        pts=[]
        for j,z in [(0,.13),(-.5,.56),(0,.998),(.5,.56)]:
            a=(i+j)*pi/6
            r=.678+z*.205
            pts.append((r*cos(a),r*sin(a),z))
        poly(pts[:3],melon,planter)
        poly([pts[2],pts[3],pts[0]],melon,planter)
    leaf='269ba0/26396b' if night else '4fb6a2/1c505c'
    for x,y,h,s,rx,ry in [(-.19,.27,2.13,.54,-18,-10),(.34,.28,1.97,.505,-16,24),(-.48,.02,1.75,.55,-7,-44),(.1,0,1.93,.52,0,7),(.49,-.18,1.58,.5,26,55),(-.21,-.37,1.62,.47,41,-21)]:
        ball((x,y,h),(s,s*.89,s*1.83),leaf,planter,(rx,ry,0))
    # Can, rolled lip, drink opening, ring pull, and the citrus bolt decal.
    coaster=place('Fizz',(6.55,1.85,.015),(0,0,-14))
    coaster.scale=(.91,)*3
    cyl((0,0,.06),1.04,.095,pink,coaster,n=48)
    cyl((0,0,.115),1.03,.04,purple if night else lilac,coaster,n=48)
    ring((0,0,.14),.94,.017,ice if night else peach,coaster)
    can=place('Can',(0,0,.15),parent=coaster)
    cyl((0,0,.10),.55,.19,metal,can,end=.64)
    cyl((0,0,1.04),.64,1.78,'8766b3/30245c' if night else 'e25d53/ac2147',can)
    cyl((0,0,.21),.645,.13,melon,can)
    cyl((0,0,1.995),.64,.14,pink,can,end=.56)
    cyl((0,0,2.068),.558,.04,metal,can)
    ring((0,0,2.093),.54,.044,white,can)
    ring((0,0,2.093),.47,.015,ice,can)
    ball((.04,.204,2.094),(.176,.153,.018),dark,can)
    pull=ring((-.004,-.12,2.127),.112,.043,white,can)
    pull.scale.y=1.42
    cyl((.006,.029,2.126),.06,.046,metal,can)
    stamp=place('Label',(0,-.626,1.12),(0,0,0),can)
    ball((0,.012,0),(.459,.09,.72),purple if night else red,stamp,(0,23,0))
    front([(.07,.54),(-.32,-.08),(-.047,-.08),(-.18,-.58),(.32,.13),(.06,.13),(.27,.54)],ice if night else cream,stamp,-.112)
    # A slim overhead reflection on the curved can wall.
    for a,low,high in [(-1.067,.56,1.23),(-1.067,1.35,1.52),(-1.086,1.61,1.67)]:
        sx,sy=.64*sin(a),-.64*cos(a)
        cord([(sx,sy,low),(sx,sy,high)],ice if night else peach,.025,can)
    for i in range(36):
        a=rng.uniform(-pi*.7,pi*.7)
        z=rng.uniform(.3,1.89)
        if abs(a)<.86:continue
        ring((.642*sin(a),-.642*cos(a),z),rng.uniform(.022,.076),.014,peach,can,(90,0,m.degrees(a)))
    # Keyboard on the extreme right edge of the desk, with a looping cable.
    keyb=place('Keyboard',(8.73,-4.82,.115),(0,0,23))
    cord([(-1.42,1.15,.11),(-1.49,2.04,.2),(.03,2.22,.075),(.87,2.78,.075),(1.08,3.55,.045),(1.51,4.05,.052),(3,4.25,-.04)],lilac,.066,keyb)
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
            box((x,y,.45),(.44*size-.046,.394,.255),c,keyb,.06)
            if size==1:
                box((x-.081,y+.075,.58),(.08,.069,.007),lilac,keyb,.003)
    # Small paper clips on the mat. Move the main objects into a tighter
    # composition for the second camera crop.
    def clip(p,rot,mat):
        holder=place('Clip',p,(0,0,rot))
        cord([(.24,.105,0),(-.25,.105,0),(-.348,0,0),(-.252,-.105,0),(.235,-.105,0),(.31,-.027,0),(.239,.048,0),(-.158,.048,0),(-.201,.002,0),(-.149,-.045,0),(.155,-.045,0)],mat,.023,holder)
    clip((-4.16,-4.78,.036),-31,red)
    clip((-3.88,-5.15,.037),-14,peach)
    clip((4.59,-4.85,.035),49,peach)
    if phone:
        planter.location=(-2.25,3.60,.09)
        planter.scale=(.52,)*3
        coaster.location=(2.26,3.65,.09)
        coaster.scale=(.53,)*3
        keyb.location=(4.66,-5.42,.09)
        keyb.scale=(.84,)*3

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
