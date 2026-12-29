"""Flat truck, removable freight bin and a slim under-cabin carrier."""
from kit import *
SHADOW=0x3f4349
PAPER=0xf2e5c9

def wagon():
    origin=(0,0,-18.61)
    b=Piece('Wagon',origin,'02 · Güterwagen')
    t=Piece('WagonTools',origin,'02 · Güterwagen',shade=False)
    # Coupler centres +/−3.65. The low platform and its end handrail
    # should read independently of the crates and postal sack on board.
    b.box(0,.627,0,2.447,.167,6.416,0x54585b)
    b.box(0,.731,0,2.453,.091,6.4,ZINC)
    for i in range(18):
        b.box(0,.784,(i-8.5)*.352,2.157,.031,.34,tint(0xac8156,.878+.094*(i%2)+.054*(i%3)))
    for s in PAIR:
        b.box(1.174*s,.551,0,.141,.301,6.427,STEEL)
        b.box(.691*s,.457,0,.267,.199,6.41,IRON)
        for j in PAIR:
            b.box(.788*s,.336,j*2.2,.181,.207,.41,IRON)
            t.tube((s*.81,.338,j*2.2),(s*.89,.338,j*2.2),.147,STEEL,n=10)
            t.tube((s*.88,.338,j*2.2),(s*.92,.338,j*2.2),.066,IRON,n=8)
        for z in (-2.989,-1.96,-1.512,1.512,1.96,2.989):
            t.box(1.221*s,.576,z,.057,.335,.131,SHADOW)
            t.box(1.222*s,.72,z,.06,.049,.133,WHITE)
        b.box(0,.586,3.082*s,2.396,.264,.25,IRON)
        if s<0:
            b.box(0,.586,3.332*s,.292,.252,.478,SEAL)
            b.box(0,.567,3.578*s,.566,.296,.141,IRON)
        else:
            b.tube((0,.471,3.15),(0,.751,3.15),.133,STEEL,n=9)
        b.box(1.161*s,.704,0,.137,.287,3.09,IRON)
        t.box(1.242*s,.576,-2.388,.027,.115,.362,0xffc338)
        b.box(1.211*s,.579,1.097,.08,.143,.274,PAPER)
    # The high rail is only at the cab end.
    b.pipe([(-1.153,.732,2.977),(-1.153,1.762,2.977),(-1.058,1.872,2.977),
            (1.058,1.872,2.977),(1.153,1.762,2.977),(1.153,.732,2.977)],.038,stroke(YELLOW),8)
    b.beam((-1.147,1.321,2.977),(1.147,1.321,2.977),.047,STEEL)
    t.beam((0,.779,2.976),(0,1.856,2.976),.046,STEEL)
    for d in PAIR:
        b.box(.811*d,.608,-3.227,.311,.098,.033,stroke(RED))
    b.finish()
    t.finish()

def bin():
    b=Piece('Basket',(0,.807,-18.32),'02 · Güterwagen')
    b.box(0,.096,0,2.176,.193,3.225,0x53575b)
    b.box(0,.211,0,2.082,.037,3.077,0xba9566)
    for s in PAIR:
        b.box(1.047*s,.523,0,.087,.751,3.211,SILVER)
        b.box(0,.523,1.563*s,2.104,.752,.081,0x969e9c)
        for y in (.324,.621,.919):
            b.box(1.069*s,y,0,.069,.061,3.24,ZINC)
            b.box(0,y,1.603*s,2.233,.059,.055,STEEL)
        for z in (-1.563,-.631,.634,1.563):
            b.box(1.078*s,.58,z,.088,.932,.09,STEEL)
        for z in (-1.289,1.29):
            b.box(1.093*s,.459,z,.125,.28,.137,stroke(AMBER))
        b.box(1.115*s,.58,0,.018,.431,.992,stroke(0xf6bb1c))
        b.box(1.129*s,.594,0,.023,.256,.424,stroke(IVORY))
        for d in PAIR:
            b.beam((1.15*s,.697,d*.193),(1.15*s,.553,0),.028,0x935125)
        for x in (-.814,.784):
            b.box(x,.573,1.597*s,.099,.837,.085,STEEL)
            b.box(x,.938,1.597*s,.138,.142,.112,stroke(AMBER))
    b.finish()

def coupler():
    # Pin to pin, 1.29 m. Two cloth air hoses underneath the drawbar.
    b=Piece('Drawbar',(0,.639,-14.17),'02 · Güterwagen',shade=False)
    b.box(0,-.014,.645,.221,.19,1.29,IRON)
    b.box(0,-.018,.691,.468,.249,.229,SEAL)
    b.box(0,-.018,.498,.327,.185,.182,0x5e6363)
    for s in PAIR:
        b.tube((s*.164,-.028,.869),(s*.164,-.028,.576),.065,STEEL,n=7)
        b.tube((s*.166,-.021,.707),(s*.166,-.021,.753),.08,RED if s>0 else AMBER,n=7)
        b.bezier([(.273*s,.024,.011),(.573*s,-.412,.373),(.348*s,-.24,1.092),
                  (.224*s,.021,1.288)],.032,BLACK)
    b.finish().rotation_euler.z=pi
    n=Piece('Buffer',(0,0,0),'01 · Triebwagen',bevel=.014,shade=False)
    n.box(0,.639,14.536,.247,.249,.789,IRON)
    n.box(0,.618,14.839,.538,.324,.218,BLACK)
    n.box(0,.618,14.937,.289,.135,.019,STEEL)
    n.finish()

def build():
    coupler()
    wagon()
    bin()
