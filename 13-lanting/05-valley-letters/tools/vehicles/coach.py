"""Two short coaches coupled over a Jacobs bogie. This file draws the
forward half; the second comes from a half turn about its own pivot.
Lengths are relative to the centre of the bellows, rail head at y = 0.
"""
from math import copysign,atan2,cos,sin,pi,hypot
from kit import *

PANE=stroke(GLASS,23)
LIGHT=stroke(0xffe7aa,2)
MARKER=stroke(0xffda86,24)
TAIL=stroke(0xe43625,25)
VARNISH=0x98673e
FLOOR=0x675349
SHADOW=0x3f4349
SKIRT=0x8a8878
PEARL=0xd4d0c2
PAPER=0xf2e5c9
SUN=0xffd31c
BODY=12.116
DOOR=5.072
FIRST=.356
SLAB=1.294
# Lower the two bay sills beside the accessible vestibule.
BAYS=[(.612,2.167,1.589),(2.399,3.823,1.195),
      (4.093,6.051,.534),(6.315,7.951,1.195),
      (8.151,9.585,1.589),(9.802,11.308,1.589)]

def paint(z):
    c=blend(0xf58724,0xffce17,(z-3.81)/5.471)
    return stroke(c)

def shell(b,edges,panes):
    # A short angled skirt, folded roof shoulders and an end hoop leave
    # real holes in all ten side windows. The vestibule has its own doors.
    b.box(0,.443,(FIRST+BODY)*.5,2.557,.186,BODY-FIRST,IRON)
    b.box(0,.561,(FIRST+BODY)*.5,2.521,.086,BODY-FIRST,tint(FLOOR,1.24))
    b.box(0,3.223,(FIRST+BODY)*.5,2.59,.167,BODY-FIRST,PAPER)
    b.box(0,3.512,(FIRST+BODY)*.5,2.013,.214,BODY-FIRST,STEEL)
    for s in PAIR:
        x=s*SLAB
        def side(a,z,lo,hi,c):
            b.box(x,(hi+lo)/2,(a+z)/2,.062,hi-lo,z-a,c)
        shoulder=[(1.325,3.012),(1.309,3.343),(1.222,3.539),
                  (1.083,3.661),(.821,3.755),(.451,3.783),(0,3.786)]
        for i,(p,q) in enumerate(zip(shoulder,shoulder[1:])):
            b.quad((s*p[0],p[1],FIRST),(s*p[0],p[1],BODY),
                   (s*q[0],q[1],BODY),(s*q[0],q[1],FIRST),
                   [PEARL,0xe1dbca,WHITE,0xd6d7c9,0xb3b8b5,0xb1b6b0][i])
        b.beam((1.283*s,3.37,FIRST),(1.283*s,3.37,BODY),.046,STEEL)
        b.beam((1.317*s,3.107,FIRST),(1.317*s,3.107,BODY),.042,WHITE)
        b.box(s*1.275,.38,(FIRST+BODY)*.5,.072,.109,BODY-FIRST,STEEL)
        b.box(s*1.276,.52,(FIRST+BODY)*.5,.041,.131,BODY-FIRST,AMBER)
        for i in range(14):
            a=FIRST+(BODY-FIRST)*i/14
            z=FIRST+(BODY-FIRST)*(i+1)/14
            side(a,z,2.866,3.057,paint((a+z)*.5))
        previous=FIRST
        for j,(a,z,lo) in enumerate(BAYS):
            c=paint(.5*(a+z))
            side(previous,a,.455,2.868,paint((a+previous)*.5))
            side(a,z,.454,lo,c)
            if j==2:
                # The polished threshold remains in the coach.
                b.box(1.301*s,.548,DOOR,.18,.078,2.033,ZINC)
                for u in [a,z]:
                    b.box(1.301*s,1.686,u,.091,2.47,.088,BLACK)
                b.box(1.323*s,2.842,DOOR,.087,.117,2.019,BLACK)
                b.box(1.34*s,2.981,DOOR,.122,.055,2.13,SILVER)
            else:
                w=z-a
                h=2.867-lo
                u=(a+z)*.5
                y=(lo+2.867)*.5
                # The gasket bridges the shell thickness. Fine reveals
                # and cream-coloured inner sills stay visible from inside.
                b.ring(u,y,s*1.294,w+.117,h+.109,.113,.094,.112,BLACK)
                panes.pill(u,y,1.297*s,w,h,.092,0,PANE,'ZY')
                edges.box(1.249*s,lo-.029,u,.099,.071,w+.068,VARNISH)
                edges.box(1.333*s,lo+.005,u,.027,.032,w-.053,SHADOW)
                if j in (0,1):
                    edges.box(1.348*s,2.549,u,.017,.049,w-.038,STEEL)
            previous=z
        side(previous,BODY,.455,2.867,paint(previous))
        b.plate([(11.931,.423),(BODY,.423),(BODY,3.083),(11.353,3.083)],
                1.332*s,.012,PEARL)
        # The silver tongue beside the cab and a narrow orange waist
        # pull the objects together when seen at postage-stamp scale.
        b.plate([(11.391,2.974),(11.492,2.974),(12.065,.449),(11.952,.449)],
                1.341*s,.012,0xaba99f)
        for a,z in [(.378,4.03),(6.11,11.755)]:
            edges.box(1.33*s,.627,(a+z)*.5,.018,.043,z-a,stroke(0xe76e1d))
            edges.box(1.332*s,.696,(a+z)*.5,.02,.021,z-a,stroke(0xffdf7b))
        # Low windows have dark aprons broad enough to carry a line name.
        for i in (1,3):
            a,z,lo=BAYS[i]
            b.pill((a+z)*.5,1.159,1.332*s,z-a+.107,.391,.052,.035,SEAL,'ZY')
            edges.box(1.359*s,1.049,(a+z)*.5,.016,.043,z-a-.211,tint(STEEL,1.2))
        # Continuous bottom step, black below the sill.
        b.box(1.119*s,.312,5.72,.314,.156,5.41,SEAL)
        b.box(1.112*s,.44,11.05,.366,.162,2.41,BLACK)
        # The passage through the end is intentionally open.
        b.box(.988*s,1.865,FIRST,.657,2.892,.131,STEEL)
        b.box(.711*s,1.841,FIRST+.076,.073,2.71,.142,BLACK)
    b.box(0,3.315,FIRST,2.294,.715,.111,STEEL)
    b.box(0,2.842,FIRST,1.511,.299,.125,BLACK)
    b.box(0,.72,FIRST,1.541,.343,.126,FLOOR)


# height, half breadth, nose projection, rounded corner depth
PROFILE=[
    (.333,1.109,13.97,.376),(.598,1.238,14.241,.489),
    (.839,1.285,14.355,.51),(1.221,1.321,14.399,.551),
    (1.421,1.325,14.398,.554),(1.794,1.325,14.371,.566),
    (2.196,1.324,14.273,.571),(2.579,1.32,14.099,.591),
    (2.893,1.304,13.879,.612),(3.106,1.277,13.676,.576),
    (3.297,1.229,13.466,.55),(3.473,1.145,13.204,.48),
    (3.613,1.013,12.941,.38),(3.719,.791,12.623,.287),
    (3.786,.494,12.351,.146)
]

def nose(b,edges,panes):
    def face(row,t):
        y,w,z,f=row
        return (t*w*.756,y,z-f*.128*t*t)
    def arc(row,s):
        y,w,z,f=row
        return [face(row,s),(.881*w*s,y,z-.259*f),
                (.969*w*s,y,z-.553*f),(s*w,y,z-f)]
    def wall(row,s,which):
        y,w,z,f=row
        if which==-1:
            return (1.324*s if y<3.1 else s*w,y,BODY)
        if which==0:
            return (s*w,y,min(BODY+.259,z-f-.081))
        if which==1:
            return (s*w,y,z-f-.094)
        return (s*w,y,z-f)
    for i,(a,d) in enumerate(zip(PROFILE,PROFILE[1:])):
        window=i in (4,5,6,7)
        glass=4<=i<=8
        c=[SKIRT,0xbcbab0,PEARL,SILVER,PEARL,PEARL,PEARL,PEARL,
           PEARL,0xd2d2c8,0xe6dfcd,0xeee7d7,0xc7c8bb,SILVER][i]
        for j in range(8):
            u=j*.25-1
            v=u+.25
            t=panes if glass else b
            t.quad(face(a,u),face(a,v),face(d,v),face(d,u),
                   PANE if glass else BLACK if i in [9,10] else c)
            if i in (4,9):
                edges.beam(face(a,u),face(a,v),.059,BLACK)
        for s in PAIR:
            ca=arc(a,s)
            cd=arc(d,s)
            for u in range(3):
                b.quad(ca[u],ca[u+1],cd[u+1],cd[u],c)
            if glass:
                b.beam(ca[0],cd[0],.063,BLACK)
            if i<=10:
                for j in (-1,0,1):
                    win=window and j==0
                    obj=panes if win else b
                    v0=wall(a,s,j)
                    v1=wall(a,s,j+1)
                    v2=wall(d,s,j+1)
                    v3=wall(d,s,j)
                    obj.quad(v0,v1,v2,v3,PANE if win else c)
                    if win:
                        b.beam(v0,v3,.077,BLACK)
                        b.beam(v1,v2,.077,BLACK)
                        if i==4:b.beam(v0,v1,.088,BLACK)
                        if i==7:b.beam(v3,v2,.093,BLACK)
            else:
                b.quad(ca[-1],(a[1]*s,a[0],BODY),
                       (d[1]*s,d[0],BODY),cd[-1],c)
            if i in (1,2,3,4,5,6,7,8):
                edges.beam(wall(a,s,-1),wall(d,s,-1),.025,0x695f53)
    q=PROFILE[-1]
    b.quad((-q[1],q[0],BODY),(q[1],q[0],BODY),face(q,1),face(q,-1),STEEL)
    # The forward view clears a shallow dashboard and two wipers.
    b.box(0,1.344,13.626,2.414,.211,1.177,SEAL)
    b.box(0,1.062,13.181,2.49,.603,1.938,SHADOW)
    b.box(0,.57,12.92,2.361,.471,1.658,IRON)
    b.box(0,2.954,12.097,2.531,.316,.072,IRON)
    for s in PAIR:
        b.box(.914*s,1.863,12.096,.811,2.569,.064,SHADOW)
        edges.box(.532*s,1.879,12.043,.04,2.504,.039,GOLD)
        # Silver inset whiskers and the two headlights.
        b.pill(.68*s,1.136,14.385,.616,.341,.137,.112,0xa49e91)
        for x,r,tag in [(.806,.142,MARKER),(.558,.086,TAIL)]:
            edges.tube((s*x,1.154,14.357),(s*x,1.154,14.455),r,SEAL,n=13)
            b.tube((s*x,1.154,14.446),(s*x,1.154,14.493),r*.721,tag,n=12)
        # A pair of linked arms holds each blade upright as it sweeps.
        # Pigment tags 29 and 30 keep the deployed rig editable in Trim.
        for u in (-.027,.027):
            edges.tube((s*(.454+u),1.403,14.349),(s*(.454+u),1.403,14.47),.033,SEAL,n=9)
            edges.beam((s*(.454+u),1.403,14.461),(s*(.831+u),2.051,14.376),
                       .022,stroke(IRON,30))
        edges.box(.831*s,2.051,14.357,.088,.075,.091,stroke(IRON,29))
        edge=[(s*x,y,z) for x,y,z in [(.789,1.579,14.368),(.807,1.794,14.355),
              (.831,2.051,14.299),(.845,2.196,14.251),(.867,2.421,14.149),
              (.881,2.583,14.072)]]
        for a,d in zip(edge,edge[1:]):
            edges.beam(a,d,.036,stroke(BLACK,29),.051)
        edges.box(.911*s,.456,13.927,.375,.284,.821,0x545554)
        edges.beam((s*1.212,.923,13.826),(s*.947,.923,14.326),.031,0xb1a99b)
    b.pill(0,3.186,13.597,1.613,.271,.057,.184,BLACK)
    edges.box(0,3.493,13.174,.217,.046,.202,SILVER)
    edges.tube((0,3.482,13.203),(0,3.471,13.291),.109,BLACK,n=12)
    b.tube((0,3.482,13.247),(0,3.466,13.322),.077,MARKER,n=12)
    # A round enamel badge: a little folded letter below the windscreen.
    b.tube((0,1.149,14.369),(0,1.149,14.483),.211,0x7d725a,n=16)
    b.tube((0,1.149,14.471),(0,1.149,14.492),.18,stroke(RED),n=16)
    b.box(0,1.149,14.5,.252,.174,.018,stroke(IVORY))
    for s in PAIR:
        edges.beam((.122*s,1.224,14.517),(0,1.135,14.517),.021,RED)
    b.box(0,.639,14.136,.428,.249,.29,IRON)
    b.tube((0,.487,14.17),(0,.765,14.17),.132,STEEL,n=9)

def door(s,d):
    # Each leaf has a true frame and a separate piece of glass.
    code=('R' if s>0 else 'L')+('a' if d<0 else 'b')
    x=s*1.348
    z=DOOR+d*.494
    b=Piece('Door'+code,(x,0,z))
    panes=Piece('Pane'+code,(x,0,z),shade=False)
    b.box(0,.919,0,.062,.648,.971,stroke(AMBER))
    b.box(0,2.688,0,.062,.205,.971,stroke(SUN))
    b.box(0,1.887,-.403,.061,1.409,.165,stroke(AMBER))
    b.box(0,1.887,.403,.061,1.409,.165,stroke(AMBER))
    b.ring(0,1.906,0,.691,1.43,.104,.061,.084,BLACK)
    panes.pill(0,1.906,0,.653,1.409,.071,0,PANE,'ZY')
    b.box(0,1.686,-d*.474,.088,2.229,.039,BLACK)
    b.box(0,.659,0,.083,.066,.919,IRON)
    b.box(-s*.093,1.476,0,.057,.057,.814,GOLD)
    b.tube((0,1.105,-d*.345),(.062*s,1.105,-d*.345),.078,BLUE,n=8)
    b.tube((.05*s,1.105,-d*.345),(.075*s,1.105,-d*.345),.044,stroke(0xfce4a4),n=8)
    b.finish()
    panes.finish()

def interior(b):
    # Ramp up over the power bogie; lower vestibule abuts the platform.
    b.box(0,.738,10.27,2.493,.296,3.545,FLOOR)
    b.box(0,.681,8.254,2.439,.131,.504,VARNISH)
    b.box(0,.691,1.542,2.427,.237,2.118,FLOOR)
    b.box(0,.789,8.343,2.344,.126,.272,VARNISH)
    b.box(0,1.756,12.114,.926,2.494,.056,VARNISH)
    b.pill(0,2.078,12.049,.67,.925,.064,.088,BLUE)
    b.box(0,1.67,13.298,.528,.115,.204,0x596e70)
    for s in PAIR:
        # Interior wainscot and two brass rails.
        for x0,z0 in [(.518,4.012),(6.121,11.927)]:
            b.box(1.249*s,.886,(x0+z0)*.5,.053,.589,z0-x0,VARNISH)
            b.box(1.218*s,1.092,(x0+z0)*.5,.043,.049,z0-x0,GOLD)
            b.box(1.215*s,.701,(x0+z0)*.5,.051,.037,z0-x0,LEATHER)
        # Tables, benches, luggage racks, book pockets and overhead strips.
        x=s*.754
        b.box(x,2.996,6.128,.088,.046,11.118,LIGHT)
        b.box(s*.957,2.79,10.07,.517,.042,3.76,VARNISH)
        b.tube((x,2.876,8.16),(x,2.876,11.91),.025,STEEL,n=6)
        for z in [8.211,10.1,11.852]:
            b.beam((x,2.78,z),(s*.989,3.176,z),.05,STEEL)
        b.box(.889*s,2.938,10.918,.299,.242,.497,LEATHER if s>0 else BLUE)
        for z in (4.033,6.123):
            b.tube((s*.947,.602,z),(s*.947,3.154,z),.034,GOLD,n=8)
            b.box(s*1.064,1.095,z,.353,.928,.047,MINT)
        b.tube((s*.947,2.674,4.024),(s*.947,2.674,6.134),.043,GOLD,n=8)
        for z in (4.628,5.088,5.547):
            b.box(s*.941,2.553,z,.047,.243,.059,LEATHER)
            b.pipe([(s*.941,2.431,z-.094),(s*.941,2.31,z-.094),
                    (s*.941,2.31,z+.094),(s*.941,2.431,z+.094),
                    (s*.941,2.431,z-.094)],.018,IVORY,5)
        for i,(z,d,base) in enumerate([(1.121,1,.81),(2.19,-1,.81),(3.221,1,.596),
            (6.744,1,.596),(7.763,-1,.596),(8.857,1,.891),(9.774,-1,.891),
            (10.712,1,.891),(11.697,-1,.891)]):
            x=s*.779
            y=base+.424
            b.box(x,y-.232,z,.25,.392,.303,IRON)
            b.box(x,y,z,.837,.115,.481,VARNISH)
            b.box(x,y+.075,z,.814,.091,.477,MINT if i%2 else BLUEGRAY)
            b.box(x,y+.531,z-d*.238,.833,.948,.086,LEATHER)
            b.box(x,y+.547,z-d*.169,.787,.921,.089,BLUEGRAY if i%2 else MINT)
            b.box(x,y+.996,z-d*.159,.791,.176,.092,tint(PAPER,.918))
            b.box(x,y+.514,z-d*.18,.026,1.01,.141,LEATHER)
            b.box(x*.463,y+.304,z,.083,.06,.377,VARNISH)
            if z in (1.121,6.744,8.857,10.712):
                b.box(s*.994,y+.394,z+d*.508,.487,.068,.391,0xe1c588)
        # A folded postcard is just visible on the valley-facing table.
        if s>0:
            b.box(.994,1.751,9.366,.274,.013,.171,PAPER)
            b.box(1.071,1.763,9.327,.055,.014,.046,RED)
            for i in range(3):
                b.box(.928,1.764,9.32+.043*i,.076+.011*i,.009,.007,0x6d5842)
    for s in PAIR:
        b.box(s*.71,1.116,13.118,.478,.743,.462,IRON)
        b.box(s*.71,1.714,12.876,.446,.796,.126,BLUEGRAY)
    # Driver's console, a few analogue dials and a split copper lever.
    b.box(0,1.447,13.74,2.301,.215,.518,SHADOW)
    for i in range(9):
        x=(i-4)*.199
        b.box(x,1.564,13.674,.127,.031,.142,[RED,GOLD,IVORY,SEAL][i%4])
    b.tube((-.624,1.573,13.828),(-.624,1.813,13.696),.026,BLACK,n=6)
    b.box(-.624,1.813,13.696,.132,.076,.074,RED)

def equipment(b):
    for s in PAIR:
        # Roof louvres follow the spring line of the arch.
        for z in [1.317,2.727,4.156,7.83,9.816,11.261]:
            b.box(s*1.303,3.272,z,.046,.161,.966,SHADOW)
            for i in range(8):
                b.box(s*1.335,3.277,z+(i-3.5)*.117,.026,.156,.032,ZINC)
        b.beam((s*.596,3.76,.56),(s*.596,3.78,11.86),.048,ZINC)
        for z in [2.59,6.78,9.95]:
            b.box(s*.661,3.774,z,.082,.064,.263,IRON)
            b.tube((s*.67,3.765,z),(s*.695,3.921,z+.1),.039,STEEL,n=6)
    b.box(0,3.783,2.66,1.514,.119,3.124,ZINC)
    for z in (1.942,3.428):
        b.tube((0,3.816,z),(0,3.874,z),.472,IRON,n=14)
        b.tube((0,3.874,z),(0,3.911,z),.11,STEEL,n=9)
        for j in range(-4,5):
            r=(.492**2-(j*.103)**2)**.5
            b.box(0,3.885,z+.103*j,2*r,.029,.045,0xaba99b)
    for s in PAIR:b.box(.36*s,3.851,6.273,.657,.147,2.195,ZINC)
    b.box(0,3.821,8.116,1.52,.126,.99,STEEL)
    for j in range(14):
        b.box(0,3.896,7.668+.067*j,1.386,.031,.039,SILVER)
    for a,z in [(3.42,3.02),(7.5,2.2)]:
        b.box(0,.343,a,1.859,.214,z,0x33333a)
        for s in PAIR:b.box(.948*s,.347,a,.066,.118,z,STEEL)

def bogie(part,wheelbase):
    a=wheelbase*.5
    part.box(0,.514,0,1.558,.189,2*a+.377,BLACK)
    for s in PAIR:
        part.box(.796*s,.482,0,.199,.217,2*a+.359,SHADOW)
        for j in PAIR:
            part.box(.801*s,.371,j*a,.227,.274,.364,IRON)
            part.tube((.872*s,.369,j*a),(.972*s,.369,j*a),.112,STEEL,n=8)
            x=.782*s
            z=.591*j
            for k in range(4):
                part.tube((x,.295+k*.079,z),(x,.329+k*.079,z),.146,STEEL,n=6)
        part.beam((s*.832,.274,-a-.153),(s*.832,.274,a+.153),.074,IRON)
        part.box(0,.184,s*(a+.147),1.402,.062,.126,IRON)
    part.tube((0,.531,0),(0,.718,0),.516,IRON,n=10)

def wheel(part):
    part.tube((-.769,0,0),(.769,0,0),.098,IRON,n=8)
    for s in PAIR:
        def hub(x,v,r,c,n=14):
            part.tube((x*s,0,0),(v*s,0,0),r,c,n=n)
        hub(.449,.481,.37,IRON)
        hub(.48,.591,.347,0x696b6b)
        hub(.586,.605,.313,SEAL)
        hub(.603,.619,.254,0x505357)
        hub(.618,.644,.119,STEEL,8)
        part.box(.621*s,0,.19,.009,.042,.116,IRON)

def pantograph(b):
    # The contact bow gets a small live correction at runtime.
    b.box(0,3.843,10.736,1.362,.124,2.16,STEEL)
    for s in PAIR:
        for z in (10.179,11.316):
            for k in range(3):
                a=(s*.514,3.846+k*.069,z)
                x,y,z1=a
                b.tube(a,(x,y+.064,z1),.131,LEATHER,.072,n=7)
        b.box(.525*s,4.049,10.761,.096,.086,1.576,BLACK)
        b.beam((.512*s,4.046,11.302),(.369*s,4.759,9.561),.104,IRON)
        b.beam((.368*s,4.741,9.546),(.354*s,5.41,11.037),.061,SEAL)
        b.beam((.443*s,4.084,10.834),(.295*s,4.963,10.027),.032,IRON)
        b.beam((.323*s,4.689,9.568),(.286*s,5.337,11.047),.037,STEEL)
        b.tube((.354*s,5.411,11.047),(.379*s,5.497,11.047),.062,STEEL,n=6)
    for y,z in [(4.065,11.316),(4.763,9.566),(5.413,11.052)]:
        b.tube((-.474,y,z),(.474,y,z),.043,STEEL,n=8)
    for i in PAIR:
        z=11.048+i*.115
        b.beam((-.86,5.491,z),(.86,5.491,z),.054,COPPER)
        for s in PAIR:
            b.beam((.838*s,5.494,z),(1.121*s,5.312,11.046),.05,IRON)

def bellows(b):
    # The inner skin bridges the small gap when a car negotiates a curve.
    b.box(0,.694,0,2.21,.465,1.176,SHADOW)
    b.box(0,3.169,0,2.152,.699,1.165,SEAL)
    b.box(0,.913,0,1.183,.103,1.051,FLOOR)
    for s in PAIR:
        b.box(.916*s,1.987,0,.492,2.612,1.176,BLACK)
        for j in range(-5,6):
            z=.082*j
            b.box(1.18*s,1.975,z,.201,2.81,.045,SHADOW if j%3 else IRON)
            b.box(0,3.485,z,2.354,.183,.045,IRON)
    for j in (-1,1):
        b.bezier([(.46*j,3.651,-.846),(.942*j,3.906,-.192),
                  (.829*j,3.981,.464),(.469*j,3.614,.846)],.042,BLACK)

def build():
    b=Piece('Body')
    edges=Piece('Trim',shade=False)
    panes=Piece('SaloonGlass',shade=False)
    shell(b,edges,panes)
    nose(b,edges,panes)
    for g in b,edges,panes:g.finish()
    for s in PAIR:
        for d in PAIR:door(s,d)
    inside=Piece('Saloon',shade=False)
    interior(inside)
    inside.finish()
    kit=Piece('Roof')
    equipment(kit)
    kit.finish()
    p=Piece('Collector')
    pantograph(p)
    p.finish()
    flex=Piece('Bellows')
    bellows(flex)
    flex.finish()
    for name,offset,a in [('Powered',10.74,2),('Jacobs',0,2.15)]:
        unit=Piece(name,(0,0,offset))
        bogie(unit,a)
        unit.finish()
    pair=Piece('Axle',(0,.347,11.74))
    wheel(pair)
    pair.finish()
