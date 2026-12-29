"""Single reversible cabin with double sliding doors and a freight deck.

The suspension hook reaches the rope from its free side. The upright
clears both main ropes and the pylon saddle can pass behind it. Lengths
are metres, passenger floor at y = 0, z positive uphill.
"""
from kit import *
GROUP='03 · Pendelbahn'
BASE=(-14.18,4.61,-5.73)
TOP=9.62
PIN=.941
ARM=1.653
PANE=stroke(GLASS,23)
PEARL=0xddd9ce
BRASS=0xd4a354
INK=0x31404a
SUN=0xffd312
LAMP=stroke(0xffdea1,2)
HONEY=0xaf773b
DECK=0x63514a
COLD=0x86979a
RUBBER=0x142433
END=5.292
WIDTH=2.096

def unit(name,offset=(0,0,0),**kw):
    return Piece(name,tuple(a+b for a,b in zip(BASE,offset)),GROUP,**kw)

def colour(z):
    return stroke(blend(0xff8017,0xffd715,(abs(z)-.84)/3.16))

def shell(b,r,glass):
    # Perimeter fascia, rail and sill. Save a large, clear opening for the
    # sliding leaves, and wrap the end glazing around the corners.
    for edge in PAIR:
        x=edge*WIDTH
        for d in PAIR:
            for i in range(5):
                z=d*(1.574+.358+i*.716)
                c=colour(z)
                if i==4:c=PEARL
                b.box(x,.156,z,.102,.513,.719,c)
                b.box(x,2.62,z,.104,.244,.719,c)
            for z in (1.572,3.336):
                b.box(x,1.432,z*d,.143,2.681,.129,INK)
                b.box((WIDTH+.069)*edge,1.431,z*d,.037,2.694,
                      .087,colour(z) if z<1.6 else SILVER)
                b.box((WIDTH-.096)*edge,1.431,z*d,.062,2.398,.093,PEARL)
            b.box(x,1.447,1.58*d,.094,2.309,.149,RUBBER)
            for a,v in [(1.59,3.344),(3.372,5.129)]:
                m=d*.5*(a+v)
                glass.pill(m,1.466,x,v-a,2.134,.059,0,PANE,'ZY')
                b.ring(m,1.47,x,v-a+.08,2.199,.067,.052,.129,RUBBER)
                r.box(x,2.141,m,.041,.038,v-a,COLD)
                r.box(edge*2.009,.473,m,.109,.043,v-a,BRASS)
            r.box(x,.034,d*3.403,.155,.052,3.596,SILVER)
            b.plate([(d*4.313,-.065),(d*4.516,.419),(d*4.861,.419),(d*4.927,-.065)],
                    edge*2.151,.016,stroke(SUN))
        # Door runner and lower, charcoal-coloured bumper.
        b.box(edge*2.104,-.152,0,.143,.151,10.16,INK)
        b.box(edge*2.117,2.828,0,.132,.134,10.239,RUBBER)
        b.box(edge*2.179,2.726,0,.158,.114,6.563,SILVER)
        b.box(edge*2.141,-.061,0,.195,.071,3.394,SILVER)
        b.box(edge*2.094,2.586,0,.116,.189,3.112,ORANGE)
        r.box(edge*2.093,.019,0,.128,.019,3.037,BRASS)
    # A shallow barrel curve along each end, with a chamfered reveal.
    rows=[(-.227,4.966),(-.131,5.248),(.082,5.489),(.448,5.686),
          (.938,5.747),(1.418,5.75),(1.933,5.694),(2.391,5.538),
          (2.545,5.418),(2.759,5.197),(2.869,4.949)]
    for d in PAIR:
        def section(y,z):
            def half(s):
                return [(s*u,y,d*(z-v)) for u,v in [(2.147,z-5.098),(2.126,.258),
                                                     (2.056,.104),(1.913,.026),(1.762,0)]]
            return [*half(-1),*reversed(half(1))]
        # In the last rows the side of the curve folds into the roof.
        blocks=[section(y,z) for y,z in rows]
        for i,(a,z) in enumerate(zip(blocks,blocks[1:])):
            pane=3<=i<=7
            c=[INK,STEEL,PEARL,*([PANE]*5),SILVER,PEARL][i]
            for j in range(len(a)-1):
                material=RUBBER if j in (0,8) else c
                unit=glass if pane and j not in (0,8) else b
                unit.quad(a[j],a[j+1],z[j+1],z[j],material)
            for k in (1,-2):
                b.beam(a[k],z[k],.133,PEARL)
            if pane:
                for x in (-1.877,0,1.877):
                    u=(x,rows[i][0],d*(rows[i][1]-.014))
                    v=(x,rows[i+1][0],d*(rows[i+1][1]-.014))
                    b.beam(u,v,.074 if x else .054,RUBBER)
        for n in (3,7,8):
            r.pipe(blocks[n][1:-1],.028 if n==7 else .042,INK if n!=7 else ZINC)
        b.box(0,.127,d*5.31,3.823,.507,.241,STEEL)
        b.box(0,.384,d*5.472,3.891,.091,.393,PEARL)
        b.box(0,2.6,d*5.074,4.102,.178,.477,STEEL)
        b.box(0,2.786,d*5.064,3.979,.124,.217,PEARL)
        b.box(0,2.674,d*5.424,1.012,.083,.059,LAMP)
        for s in PAIR:
            b.box(1.392*s,.184,d*5.623,.199,.076,.05,LAMP)
    b.pill(0,0,-.149,4.233,10.486,.371,.204,INK,'XZ')
    b.pill(0,0,-.243,4.108,10.132,.323,.125,stroke(0xf3ac22),'XZ')
    b.pill(0,0,-.052,4.126,10.635,.258,.105,DECK,'XZ')
    b.pill(0,0,2.732,4.111,10.423,.282,.178,0xe3dcc4,'XZ')
    b.pill(0,0,2.856,4.188,10.327,.337,.157,PEARL,'XZ')

def doors(s,d):
    code=('S' if s==1 else 'N')+('a' if d<0 else 'b')
    offset=(2.157*s,0,.772*d)
    a=unit('Gate'+code,offset,shade=False)
    pane=unit('Leaf'+code,offset,shade=False)
    a.box(0,.199,0,.084,.416,1.523,colour(1.097))
    a.box(0,2.551,0,.092,.214,1.523,colour(1.097))
    a.ring(0,1.421,0,1.547,2.158,.113,.079,.092,RUBBER)
    pane.pill(0,1.421,0,1.461,2.067,.057,0,PANE,'ZY')
    for q in PAIR:
        a.box(.04*s,1.316,.741*q,.066,2.65,.044,colour(.774+.689*d*q))
    a.box(.043*s,1.311,-.763*d,.039,2.641,.027,INK)
    for u in (.426,1.097):
        a.box(-s*.056,u,0,.076,.073,1.405,SILVER if u==.426 else BRASS)
    a.box(s*.048,.048,0,.042,.069,1.508,STEEL)
    a.box(0,2.129,0,.054,.049,1.409,STEEL)
    a.finish()
    pane.finish()


def saloon(b):
    for i in range(18):
        x=(i-8.5)*.221
        b.box(x,.002,0,.214,.019,10.473,tint(0x815d40,.872+.064*(i%3)))
    for d in PAIR:
        # Padded half benches and a warm railing around the viewing bay.
        for s in PAIR:
            b.box(1.773*s,.215,d*2.412,.327,.416,1.493,LEATHER)
            b.pill(1.79*s,d*2.412,.466,.473,1.579,.062,.126,MINT,'XZ')
            b.box(1.997*s,.679,d*2.412,.066,.422,1.553,BLUE)
            b.box(1.954*s,.718,d*2.412,.087,.273,1.471,BLUEGRAY)
            for z in (1.589,3.337,5.024):
                b.tube((1.917*s,.01,d*z),(1.917*s,2.672,d*z),.042,GOLD,n=7)
            b.pipe([(1.916*s,1.021,1.574*d),(1.916*s,1.021,4.859*d),
                    (1.768*s,1.021,5.129*d),(1.157*s,1.021,5.129*d)],.044,HONEY)
            b.beam((1.616*s,2.344,.632*d),(1.616*s,2.344,4.823*d),.049,BRASS)
            for z in (1.11,2.533,4.752):
                b.beam((1.616*s,2.314,d*z),(1.633*s,2.677,d*z),.039,ZINC)
            for z in (1.105,1.758,2.497,3.131):
                b.box(1.601*s,2.208,z*d,.036,.251,.056,LEATHER)
                b.pipe([(1.601*s,2.125,(z-.073)*d),(1.601*s,2.125,(z+.073)*d),
                        (1.601*s,1.981,(z+.109)*d),(1.601*s,1.981,(z-.109)*d),
                        (1.601*s,2.125,(z-.073)*d)],.016,IVORY,n=5)
        b.tube((-1.198,1.021,5.129*d),(1.198,1.021,5.129*d),.044,HONEY,n=8)
        for x in (-1.302,1.302):
            b.beam((x,.024,d*5.108),(x,1.016,5.125*d),.033,BRASS)
        b.box(1.014*d,2.621,0,.091,.078,9.88,LAMP)
        b.box(.996*d,2.612,0,.257,.071,2.227,PEARL)
        b.box(.807*d,2.625,0,.042,.064,10.129,BRASS)
        b.box(1.319*d,2.615,0,.041,.065,10.124,BRASS)
        b.box(1.874*d,2.608,0,.044,.116,3.162,INK)
        for i in range(18):
            b.box(1.867*d,2.603,(i-8.5)*.173,.086,.051,.068,ZINC)
    # Operator's key switch, emergency handset and a small route board.
    b.box(-1.852,1.286,1.672,.124,.519,.213,COLD)
    b.box(-1.768,1.372,1.672,.046,.252,.147,INK)
    b.box(-1.763,1.431,1.678,.057,.106,.159,BLUE)
    b.box(-1.75,1.143,1.659,.087,.064,.084,stroke(RED))
    b.box(0,2.604,0,1.409,.106,1.017,PEARL)
    for d in PAIR:
        b.box(0,2.474,.546*d,1.261,.307,.057,INK)
        b.box(0,2.474,.578*d,1.133,.023,.023,IVORY)
        for i in range(4):
            b.tube(((i-1.5)*.352,2.475,.581*d),((i-1.5)*.352,2.475,.595*d),.049,
                   stroke(YELLOW) if i<2 else SILVER,n=9)

def belly(b):
    # Open on two sides to receive the same pallet as the train.
    for d in PAIR:
        z=1.855*d
        b.box(0,-.37,z,3.741,.184,.316,IRON)
        b.box(0,-.546,z,2.899,.179,.263,STEEL)
        b.box(0,-3.555,z,2.84,.192,.17,SEAL)
        b.box(0,-3.314,z,2.731,.198,.136,COLD)
        b.box(0,-3.188,z,2.677,.057,.141,stroke(AMBER))
        for s in PAIR:
            x=1.238*s
            b.box(x,-1.849,z,.161,3.079,.176,STEEL)
            b.box(x,-2.209,z,.226,1.776,.224,IRON)
            b.box(x,-3.486,0,.224,.222,3.849,STEEL)
            b.box(x,-3.468,0,.232,.052,3.652,stroke(SUN))
            b.box(x,-1.371,z,.248,.179,.243,COLD)
            b.beam((x,-2.843,z),(.047*s,-1.664,z),.071,ZINC)
            b.beam((x,-.582,z),(.047*s,-1.664,z),.071,ZINC)
            b.box(1.304*s,-3.251,z,.07,.238,.201,stroke(RED))
    b.box(0,-3.469,0,2.435,.15,3.627,IRON)
    for k in range(5):
        b.box((k-2)*.484,-3.606,0,.103,.135,3.459,INK)
        b.box((k-2)*.484,-3.389,0,.094,.055,3.473,ZINC)

def hook(b):
    # The long curved plate and its brake cylinder are one swinging part.
    for s in PAIR:
        b.box(s*.933,3.04,0,.179,.314,3.984,ZINC)
        b.box(s*.941,3.177,0,.153,.073,3.486,STEEL)
        b.box(0,3.186,s*.76,3.382,.261,.179,PEARL)
        b.beam((1.653,3.874,s*.486),(.033,3.248,s*.778),.188,PEARL)
        b.tube((.246*s,2.981,1.828),(.246*s,3.493,1.828),.036,STEEL,n=6)
        b.box(1.281*s,3.097,.334,.219,.288,2.433,COLD)
    b.box(-.889,3.229,-1.421,1.372,.338,1.154,SILVER)
    for j in range(8):
        b.box(-.889,3.444,-1.883+j*.129,1.289,.081,.083,COLD)
    # The z-width grows toward the roof, leaving a narrow neck.
    y=TOP+PIN
    shape=[(-1.336,3.093),(1.648,3.093),(1.544,3.458),(1.036,3.728),
           (.636,4.066),(.355,4.795),(.269,6.483),(.332,y),(.286,y+.259),
           (.114,y+.36),(-.184,y+.354),(-.354,y+.234),(-.378,y-.017),
           (-.356,6.533),(-.495,5.147),(-.68,4.341),(-1.281,3.702)]
    b.plate(shape,ARM,.367,PEARL)
    b.plate([(z*.842,3.117+(h-3.117)*.932) for z,h in shape],ARM+.186,.023,0xc5c6bf)
    b.tube((ARM-.861,y,0),(ARM+.301,y,0),.234,STEEL,n=14)
    b.tube((ARM+.292,y,0),(ARM+.342,y,0),.139,IRON,n=10)
    for d in PAIR:
        b.beam((ARM+.098,3.289,1.521*d),(ARM+.079,4.732,.431*d),.089,STEEL)
        b.tube((ARM+.031,4.16,.682*d),(ARM+.027,5.091,.368*d),.077,IRON,n=7)
        b.pipe([(ARM+.04,4.961,.396*d),(ARM+.038,y-.591,.407*d),
                (ARM-.431,y+.063,.412*d)],.022,INK,n=6)

def carriage(b,t):
    # Riding gear sits astride two fixed ropes. Along +Z the local
    # horizontal is the tangent of the line at the crosshead.
    b.box(0,.954,0,2.761,.496,2.814,BLUEGRAY)
    b.box(0,1.253,0,2.477,.247,1.395,STEEL)
    b.box(.823,.966,0,1.148,.513,.972,BLUE)
    b.box(0,.487,0,.323,.412,10.16,INK)
    for s in PAIR:
        x=s*.768
        b.box(x,.769,0,.243,.542,9.376,0x3e596b)
        b.box(x,.956,0,.326,.198,9.527,BLUEGRAY)
        b.box(x,.469,0,.334,.168,9.88,STEEL)
        b.box(x,.554,0,.313,.081,10.006,ZINC)
        for d in PAIR:
            b.plate([(d*3.73,.418),(d*5.847,.387),(d*5.624,.667),(d*4.667,1.072),(d*3.344,1.082)],
                    x,.282,0x526f7a)
            b.box(x,.334,d*5.294,.304,.181,1.107,STEEL)
            b.beam((x,.913,d*4.967),(x,1.451,d*1.402),.127,INK)
            b.tube((0,.372,5.83*d),(0,.173,6.139*d),.149,SILVER,.087,n=9)
            b.beam((x,.877,d*4.192),(0,.379,d*5.409),.127,INK)
        # Four easily legible groups of four wheels on each side.
        t.box(x,.386,0,.273,.136,2.16,PEARL)
        for k in range(4):
            z=(k-1.5)*.514
            t.tube((x-.118,.253,z),(x+.118,.253,z),.204,COLD,n=10)
            t.tube((x-.153,.253,z),(x+.153,.253,z),.126,IRON,n=8)
            t.tube((x-.17,.253,z),(x+.17,.253,z),.065,PEARL,n=6)
        for d in PAIR:
            b.box(0,.959,d*3.86,1.611,.117,.215,STEEL)
            b.beam((x,.626,d*3.312),(x,1.576,d*.982),.112,BLUE)
            b.beam((x,1.023,d*3.085),(x,1.761,d*.413),.076,STEEL)
            b.box(x,1.223,d*.594,.273,.47,.469,INK)
        b.box(.904*s,.768,3.14,.043,.149,.537,stroke(YELLOW))

def build():
    shellPart=unit('Cabin')
    trim=unit('CabinTrim',shade=False)
    glass=unit('CabinGlass',shade=False)
    shell(shellPart,trim,glass)
    for p in (shellPart,trim,glass):p.finish()
    for s in PAIR:
        for d in PAIR:doors(s,d)
    for name,fn in [('CabinInside',saloon),('Cradle',belly),('Pendant',hook)]:
        b=unit(name,bevel=.016 if name=='Pendant' else 0,shade=name!='CabinInside')
        fn(b)
        b.finish()
    b=unit('Trolley',(0,TOP,0))
    t=unit('TrolleyWheels',(0,TOP,0),shade=False)
    carriage(b,t)
    for piece,offset in [(b,0),(t,-4.114)]:
        obj=piece.finish()
        obj.location=blender(bearing(offset))
        obj.rotation_euler.x=-.466

def bearing(z):
    x,h,a=BASE
    return (x,h+TOP+PIN*(1-cos(.466))+sin(.466)*z,a-PIN*sin(.466)+cos(.466)*z)
