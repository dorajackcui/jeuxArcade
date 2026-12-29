"""Ground, structures, rivers and tree cover in the same local frame."""
from collections import Counter
import re
import numpy as np
from scipy.ndimage import gaussian_filter, maximum_filter, uniform_filter
from scipy.spatial import cKDTree
import rasterio
from rasterio import features as riofeatures, Affine
from rasterio.windows import Window
from shapely.geometry import LineString
from shapely.ops import linemerge
from common import E0,N0,HALF,OUTER,sample,ease,clamp,features,mosaic,world
from route import MAIN,EXTRA,FALL,rows,rounded,chain,at,snap

POSTS=[10533,10599,10000,10790,10535,10010,10011,10084,40193,40886]
ROCK=2
REGIONAL={'Wald':1,'Fels':2,'Geroell':3,'Gletscher':4,'See':5,'Stausee':5,'Siedl':6}


def bare(cache):
    with rasterio.open(mosaic(cache,'dem')) as src:
        h=src.read(1)
        assert h.shape==(4000,4000) and np.min(h)>450
    # Pixel centres of swissALTI3D fall on odd metres. Sample a node grid
    # at even metres to simplify decimation and share tile borders.
    y=uniform_filter(np.pad(h,((0,1),(0,1)),mode='edge'),2,mode='nearest')
    return gaussian_filter(y,.42,mode='nearest')


def regional(cache):
    units=32
    side=2*OUTER//units
    segs=[(r['geometry'],REGIONAL[r['properties']['OBJVAL']])
          for r in features(cache,'LandCover',OUTER) if r['properties']['OBJVAL'] in REGIONAL]
    return riofeatures.rasterize(segs,out_shape=(side,side),dtype='uint8',
       transform=Affine(units,0,E0-OUTER,0,-units,N0+OUTER))


def flatten(p,step=2.5):
    d=chain(p)
    samples=np.linspace(0,d[-1],max(2,1+int(np.ceil(d[-1]/step))))
    return at(p,d,samples)


def lengths(paths):
    return round(sum(chain(row)[-1] for row in paths),2)


def ways(cache):
    roads=[]
    for k,(p,xyz) in rows(cache,'STRASSE').items():
        rating=p['OBJEKTART']
        kind=p['KUNSTBAUTE'] or ''
        m=re.match(r'(\d+)m',rating)
        if not m or kind.startswith(('Tunnel','Unterfuehrung','in/auf')):continue
        width=float(m[1])
        if width<1.5 and (np.min(np.abs(xyz[:,0]))>2180 or np.min(np.abs(xyz[:,2]))>3400):continue
        if 'Kletter' in rating:continue
        hard=p['BELAGSART']=='Hart'
        bridge='Bruecke' in kind
        level=3 if bridge else 2 if hard else 1
        roads.append([k,level,width,xyz])
    water=[]
    falls=[]
    for k,(p,xyz) in rows(cache,'FLIESSGEWAESSER').items():
        if p['OBJEKTART']!='Fliessgewaesser' or p['VERLAUF'].startswith('Unterirdisch'):continue
        name=p['NAME']
        if p['VERLAUF']=='Wasserfall':
            if abs(xyz[0,1]-xyz[-1,1])>18 and np.max(np.abs(xyz[0,::2]))<3900:
                falls.append([k,name or '',rounded(xyz)])
            continue
        if name=='Weisse Lütschine':width=12.4
        elif name=='Staubbach':width=2.5
        elif name in ('Trümmelbach','Sefinenlütschine','Mürrenbach','Mirrenbach','Ägertenbach'):width=4
        elif name:width=1.5
        else:width=1
        if not name and np.min(np.abs(xyz[:,0]))>1240:continue
        water.append([k,4,width,xyz])
    # Ancillary railways are scenery. BLM has its own measured spline.
    return roads,water,falls


def other_lines(cache,route):
    rail=[]
    for k,(q,p) in route.survey.items():
        if k in MAIN or k in EXTRA or q['KUNSTBAUTE'] in ('Tunnel','Unterfuehrung'):continue
        if np.min(np.abs(p[:,0]))>3350:continue
        rail.append([k,1 if q['KUNSTBAUTE']=='Bruecke' else 0,3.2,p])
    secondary=[[k,rounded(p)] for k,(q,p) in rows(cache,'UEBRIGE_BAHN').items()
               if k in (983,984,1052,2735,2736,2796)]
    return rail,secondary


def grade_lots(h,buildings):
    # Local foundations follow the hill. Fall off over three metres.
    for k,x,y,z,w,d,angle,wall,pitch,storeys,typ in buildings:
        if (w*d>1550 or k in [10535,10000,10790,10084,40193] or
            max(abs(x),abs(z))>3920):continue
        side=np.hypot(w,d)*.5+4
        i,j=round((x+4000)/2), round((z+4000)/2)
        m=int(np.ceil(side/2))
        patch=h[j-m:j+m+1,i-m:i+m+1]
        ox=2*np.arange(i-m,i+m+1)-4000-x
        oz=2*np.arange(j-m,j+m+1)[:,None]-4000-z
        a=np.radians(angle)
        u=ox*np.cos(a)-oz*np.sin(a)
        v=ox*np.sin(a)+oz*np.cos(a)
        dist=np.maximum(np.abs(u)-.5*w,np.abs(v)-.5*d)
        f=ease((3.2-dist)/4.4)
        delta=np.clip(y-.10-patch,-2.8,2.8)
        patch+=delta*f


def near(h,points,width,blend):
    """Limit the nearest-point query to a narrow band along paths."""
    data=points
    keep=np.max(np.abs(data[:,::2]),axis=1)<3994
    p=data[keep]
    roots=np.zeros(h.shape,dtype='u1')
    a,b=np.rint((p[:,::2]+4000)/2).astype(int).T
    roots[b,a]=1
    radius=int(np.ceil((np.max(width)+blend)*.5))+1
    z,x=np.nonzero(maximum_filter(roots,2*radius+1))
    distance,index=cKDTree(p[:,::2]).query(np.stack([x*2-4000,z*2-4000],axis=1))
    target=p[index,1]
    if not np.isscalar(width):width=width[keep][index]
    weight=ease((width+blend-distance)/blend)
    return z,x,target,weight


def grade_ways(h,paths,category):
    # Inside a bridge span leave the original ravine alone.
    group=[(w,flatten(points,1.18)) for key,kind,w,points in paths
           if kind!=3 and w>=1.8 and len(points)>1]
    if not group:return
    widths=np.concatenate([np.full(len(p),w*.5) for w,p in group])
    z,x,y,amt=near(h,np.concatenate([p for w,p in group]),widths-.6,2.1)
    old=h[z,x]
    if category=='water':
        below=np.clip(y-.69-old,-4.4,.15)
        h[z,x]=old+below*amt
    elif category=='roads':
        h[z,x]=old+np.clip(y-old,-1.3,1.3)*amt*.82
    else:
        h[z,x]=old+np.clip(y-.25-old,-3.7,3.7)*amt


def grade_rail(h,line):
    s=np.linspace(0,1,len(line.rail))*line.stats['rawPlan']
    keep=np.ones(len(s),dtype=bool)
    for a,b in line.bridges:keep&=~((s>a+1.2)&(s<b-1.2))
    allpoints=np.concatenate([line.rail[keep],*line.branches.values()])
    z,x,y,amt=near(h,allpoints,2.28,3.45)
    # A shallow cut below the rail heads. Ballast has its own mesh.
    h[z,x]+=(y-.43-h[z,x])*amt


def clipped_ways(ways):
    output=[]
    for key,kind,w,points in ways:
        if len(points)<2:continue
        # Heights under ways are still present in the terrain and bridges
        # keep their surveyed grade.
        points=snap(points)
        if len(points)<2:continue
        line=LineString(points[:,::2])
        if line.distance(LineString([(-1000,-1900),(-1000,2280)]))>2700 and w<4:continue
        output.append([key,kind,w,rounded(points.ravel())])
    return output


def tree_cover(cache,h,buildings,region,paths,cable):
    # Recover tree groups and clearings, not individual species.
    with rasterio.open(mosaic(cache,'dsm')) as m:
        assert m.width==10000 and m.height==12000
        surface=np.empty((3000,2500),'f4')
        for j in range(0,3000,250):
            pixels=m.read(1,window=Window(0,j*4,10000,1000))
            surface[j:j+250]=pixels.reshape(250,4,2500,4).max(axis=(1,3))
    # Both are 2 m grids; sampling the average of the 4 corners avoids
    # interpreting the side of a cliff as a 20 m tree.
    floor=h[500:3501,500:3001]
    ground=(floor[:-1,:-1]+floor[:-1,1:]+floor[1:,:-1]+floor[1:,1:])*.25
    top=surface-ground
    top[(top<2.8)|(top>45)]=0
    top[np.hypot(*np.gradient(ground))>3.7]=0
    tr=Affine(2,0,-3000,0,2,-3000)
    shapes=[]
    for k,x,y,z,w,d,angle,*_ in buildings:
        if not -3100<x<2100 or not -3100<z<3100:continue
        # Extend to the real eave and include small rooftop structures.
        a=np.radians(angle)
        r=np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]])
        p=np.array([[1,1],[-1,1],[-1,-1],[1,-1],[1,1]])*[(w*.565+1.8),(d*.565+1.8)]
        shapes.append(({'type':'Polygon','coordinates':[(p@r+[x,z]).tolist()]},1))
    for k,kind,w,p in paths:
        if len(p)<2:continue
        shapes.append((LineString(p[:,::2]).buffer(w*.5+1.65,cap_style=3,join_style=2),1))
    shapes.append((LineString(np.asarray(cable)[:,::2]).buffer(6),1))
    clear=riofeatures.rasterize(shapes,out_shape=top.shape,transform=tr,dtype='uint8')
    top[clear>0]=0
    # Surround the high-resolution patch with the regional forest layer.
    x=np.arange(-4094,4096,4)
    where=(x+OUTER)//32
    forest=(region[np.ix_(where,where)]==1).astype('f4')
    forest=gaussian_filter(forest,1.6)
    m=(top>3).astype('f4').reshape(1500,2,1250,2).mean((1,3))
    local=gaussian_filter(m,1)
    forest[274:1774,274:1524]=local
    # A deterministic local maximum, thinned over a few metres, gives
    # individual offsets while preserving the measured empty glades.
    rng=np.random.default_rng(41917)
    q=gaussian_filter(top,.72)+rng.random(top.shape,dtype='f4')*1.5
    z,x=np.nonzero((top>3.6)&(q==maximum_filter(q,5)))
    alt=np.clip(top[z,x],3.8,33)
    # Two half-metre offsets, height in decimetres and a variation byte.
    trees=np.column_stack([4*x+rng.integers(1,4,len(x)),4*z+rng.integers(1,4,len(z)),
                          np.round(alt*8).clip(1,255),rng.integers(0,256,len(x))]).astype('<u2')
    return np.rint(forest*15).astype('u1')*17,trees


def map_ink(roads,water):
    # At a distance fine roads merge into a 4 m/pixel procedural material.
    # The detailed layer is redrawn from the vector paths in the browser.
    def draw(paths):
        polys=[]
        for k,kind,w,p in paths:
            if len(p)<2 or kind==3:continue
            value=min(255,round(w/4*255))
            polys.append((LineString(p[:,::2]).buffer(max(1.8,w*.5),cap_style=3,join_style=2),value))
        return riofeatures.rasterize(sorted(polys,key=lambda f:f[1]),out_shape=(2048,2048),
           transform=Affine(4,0,-HALF,0,4,-HALF),dtype='uint8')
    return draw(roads),draw(water)
