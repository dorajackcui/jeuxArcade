"""Read the CityGML roof planes once, then work in local metric coordinates.

Building ids are stable indices within the frozen 2021 tiles, for art overrides.
For complex plans we fill only a fraction of the bounding rectangle. The
silhouettes of landmarks are authored separately against the survey records.
"""
import json
import re
import zipfile
import numpy as np
import shapely
from sources import BUILDINGS
from common import E0,N0,HALF,compact,sample
from route import rounded

SURFACE=re.compile(rb'<bldg:RoofSurface [^>]*>(.*?)</bldg:RoofSurface>',re.S)
POINTS=re.compile(rb'<gml:posList>([^<]+)</gml:posList>')
CLASS=re.compile(rb'name="OBJEKTART">\s*<gen:value>([^<]+)')
CACHE_VERSION=2


def roofs_in_tile(file,tile):
    with zipfile.ZipFile(file) as z:
        text=z.read(next(name for name in z.namelist() if name.endswith(('.gml','.xml'))))
    for index,b in enumerate(text.split(b'<bldg:Building ')[1:]):
        faces=[]
        for surface in SURFACE.finditer(b):
            vals=POINTS.findall(surface.group(1))
            # In swissBUILDINGS3D v3 each sub-polygon is a single triangle
            # with a repeated last point. Retain the complete point set.
            if not vals:continue
            data=np.fromstring(b' '.join(vals),sep=' ')
            assert data.size==len(vals)*12
            faces.append(data.reshape(-1,4,3)[:,:3])
        if not faces:continue
        pts=(np.concatenate(faces)-[E0,N0,0])*[1,-1,1]
        attr=CLASS.search(b)
        yield tile*10000+index,attr.group(1).decode() if attr else '',pts


def fit(t):
    pts=t.reshape(-1,3)
    if np.max(np.abs(pts[0,:2]))>HALF-44:return
    outline=shapely.minimum_rotated_rectangle(shapely.multipoints(pts[:,:2]))
    if outline.area<5:return
    box=shapely.get_coordinates(outline)
    axis=np.diff(box[:3],axis=0)
    size=np.linalg.norm(axis,axis=1)
    if min(size)<1.45:return
    axis/=size[:,None]
    normal=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0])
    projected=np.abs(normal[:,2]).sum()/2
    if projected<4:return
    # On the main roof, the ridge direction is perpendicular to the
    # horizontal projection of both large roof-plane normals.
    weights=np.abs(normal[:,:2]@axis.T).sum(axis=0)
    depth=int(np.argmin(weights)) if weights.max()>.12*projected else int(np.argmax(size))
    direction=axis[depth]
    x,z=(box[0]+box[2])/2
    factor=np.clip(projected/outline.area,.42,1)**.44
    w,d=size[1-depth]*factor,size[depth]*factor
    # A lower percentile suppresses tiny eave decorations.
    lo=np.quantile(pts[:,2],.08)
    peak=pts[:,2].max()
    pitched=weights.max()>.076*projected
    a=np.arctan2(direction[0],direction[1])
    return rounded(np.array([x,z,w,d,a*180/np.pi,peak,peak-lo if pitched else 0,projected]),3)


def buildings(cache):
    paths=[cache/f'city-{name}.zip' for name in BUILDINGS]
    dto=cache/f'roofs-{CACHE_VERSION}.json'
    if dto.exists() and dto.stat().st_mtime>max(p.stat().st_mtime for p in paths):
        return json.loads(dto.read_text())
    data=[]
    for tile,file in enumerate(paths):
        for key,label,faces in roofs_in_tile(file,tile):
            row=fit(faces)
            if row:data.append([key,*row,label])
    dto.write_text(compact(data))
    return data


def lots(cache,ground):
    raw=buildings(cache)
    key,x,z,w,d,yaw,peak,rise,area=np.array([row[:-1] for row in raw]).T
    y=sample(ground,x,z,2,-4000,-4000)
    a=np.radians(yaw)
    sx,sz=np.sin(a),np.cos(a)
    xfar,zfar=x+sx*d*.44,z+sz*d*.44
    xback,zback=x-sx*d*.44,z-sz*d*.44
    front=sample(ground,xfar,zfar,2,-4000,-4000)
    back=sample(ground,xback,zback,2,-4000,-4000)
    # Valley-facing gables. Houses on shallow slopes face the river.
    towards=np.where(x>450,-1,1)
    reverse=np.where(np.abs(front-back)>.8,front>back,sx*towards<0)
    angle=(np.where(reverse,yaw+180,yaw)+180)%360-180
    # The class is an art recipe, not an assertion of building use.
    usable=peak-y
    count=np.clip(np.rint((usable-np.minimum(rise,w*.21))/2.95),1,8).astype(int)
    arch=np.where(usable<4.45,3,np.where(usable>13,2,key.astype(int)%4))
    arch=np.where((arch==3)&(usable>5.5),4,arch)
    pitched=np.minimum(np.maximum(rise,w*.09),np.minimum(w*.29,usable*.37))
    pitch=np.where(rise<.35,.18,pitched)
    results=[]
    for i,r in enumerate(raw):
        if usable[i]<1.55 or usable[i]>65:continue
        if r[-1]=='Sakrales Gebaeude':arch[i]=5
        pad=.89 if w[i]>5.5 else .93
        width=max(1.85,w[i]*pad)
        depth=max(1.85,d[i]*pad)
        wall=max(1.72,usable[i]-pitch[i])
        results.append([int(key[i]),*rounded(np.array([x[i],y[i],z[i],width,depth,angle[i],wall,pitch[i]])),
                        int(count[i]),int(arch[i])])
    return results
