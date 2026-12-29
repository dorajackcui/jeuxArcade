"""From oriented swissTLM3D polylines to a continuous, graded railway.

The station table, survey centre lines and plotted ground aren't identical.
We keep the measured plan, remove short-wave height noise and grade the
terrain to the result, with exceptions for bridge spans.
"""
from dataclasses import dataclass
import numpy as np
from scipy.interpolate import CubicSpline, PchipInterpolator
from scipy.optimize import isotonic_regression
from scipy.ndimage import gaussian_filter1d
from common import features, world

# Positive chainage always points from Grütschalp to Mürren.
MAIN = [31026,54718,54719,31022,39099,39098,31023,39094,39097,39096,39095,30998,46450,46449,24696,24694]
EXTRA = [31024,24695,31025,31027,31028]
AERIAL = 1028
FALL = 221130


def chain(p):
    return np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]


def rows(cache,name):
    return {r['id']:(r['properties'],world(r['geometry']['coordinates'])) for r in features(cache,name)}


def rounded(a,precision=2):
    return np.round(a,precision).tolist()


def snap(a, gap=0.01):
    return a[np.r_[True, np.linalg.norm(np.diff(a,axis=0),axis=1)>gap]]


def fair_plan(raw):
    points=snap(raw)
    s=chain(points[:,::2])
    keep=np.r_[True,np.diff(s)>0.1]
    s,points=s[keep],points[keep]
    sample=np.linspace(0,s[-1],int(round(s[-1]))+1)
    line=CubicSpline(s,points[:,::2],bc_type='natural')(sample)
    # A little smoothing on sharp survey kinks. Keep the buffer stops
    # and the two common switch endpoints fixed.
    smooth=gaussian_filter1d(line,2.6,axis=0)
    amt=np.minimum(1,np.minimum(sample,sample[-1]-sample)/12)
    line+=(smooth-line)*amt[:,None]
    return sample,line,PchipInterpolator(s,points[:,1])(sample),s


def grade(sample,raw):
    # Project onto the 50 per mille grade constraint before smoothing the
    # slope. The shorter ascending section has very little headroom.
    weight=np.ones_like(raw)
    weight[:34]=15
    weight[np.abs(sample-1930)<40]=15
    weight[-32:]=15
    up=sample*.0498
    level=isotonic_regression(raw-up,weights=weight,increasing=False).x+up
    return gaussian_filter1d(level,8.2,mode='nearest')


def at(points,s,targets):
    return np.stack([np.interp(targets,s,p) for p in points.T],axis=-1)


def key_points(s,points,exact=(),stride=3):
    """Keep the ends of the bridge and switch geometry in the coarser rail export."""
    indices=np.arange(0,len(s),stride)
    wanted=np.r_[np.asarray(exact),s[-1]]
    indices=indices[np.all(np.abs(s[indices,None]-wanted[None,:])>stride*.44,axis=1)]
    return rounded(at(points,s,np.unique(np.r_[s[indices],wanted])),3)


@dataclass
class Route:
    data: dict
    rail: np.ndarray
    branches: dict
    bridges: list
    survey: dict
    stats: dict


def railway(cache):
    links=rows(cache,'EISENBAHN')
    original=[]

    for k in MAIN:
        prop,p=links[k]
        if original:
            assert np.linalg.norm(original[-1][-1]-p[0])<.1, k
        original.append(p)
    p=np.concatenate([q[:-1] for q in original]+[original[-1][-1:]])
    marks=np.r_[0,np.cumsum([len(points)-1 for points in original])]
    s,line,y,control=fair_plan(p)
    ends=control[marks]
    intervals=dict(zip(MAIN,zip(ends[:-1],ends[1:])))
    bridges=[(a,b) for k,(a,b) in intervals.items() if links[k][0]['KUNSTBAUTE']=='Bruecke']
    elev=grade(chain(line),y)
    rail=np.column_stack([line[:,0],elev,line[:,1]])
    chain3d=chain(rail)
    # Distances are exported as 3D metres from the first track end.
    def station(q):
        return round(float(np.interp(q,s,chain3d)),3)
    winter=control[np.argmin(np.linalg.norm(p[:,::2]-[-942.62,-45.54],axis=1))]
    stops=[24.5,station(winter),station(s[-1]-21)]
    data={'main':key_points(s,rail,[*ends,winter]),'stops':stops,
          'bridges':[[station(a),station(b)] for a,b in bridges],
          'cable':rounded(rows(cache,'UEBRIGE_BAHN')[AERIAL][1][::-1],3),
          'passing':[station(v) for v in intervals[31023]]}
    branches={}
    for k in EXTRA:
        aux,xy,h,_=fair_plan(links[k][1])
        if k in (31024,24695):
            a,b=intervals[31023] if k==31024 else (intervals[24696][0],s[-1])
            d=a+(b-a)*aux/aux[-1]
            h=np.interp(d,s,elev)
            xy[0]=at(line,s,a)
            if k==31024:xy[-1]=at(line,s,b)
        if k==31027:
            xy[-1]=at(line,s,ends[1])
            h[-1]=np.interp(ends[1],s,elev)
        branch=branches[k]=np.column_stack([xy[:,0],h,xy[:,1]])
        if k==31024:data['bypass']=key_points(aux,branch)
    data['yard']=[key_points(chain(points),points) for k,points in branches.items() if k!=31024]
    # Horizontal and vertical drift reports use exactly the source vertices.
    actual=at(rail,s,control)
    ydiff=actual[:,1]-p[:,1]
    planar=np.linalg.norm(actual[:,::2]-p[:,::2],axis=1)
    stats={'surveyCount':len(p), 'records':MAIN, 'auxiliary':EXTRA,
        'rawLength':float(chain(p)[-1]),'rawPlan':float(chain(p[:,::2])[-1]),
        'smoothedLength':float(chain3d[-1]), 'cableControlPolygon':float(chain(np.asarray(data['cable']))[-1]),
        'maxGradePerMille':float((1000*np.diff(elev)/np.diff(chain(line))).max()),
        'sampleGradeChanges':rounded(np.quantile(ydiff,[0,.05,.5,.95,1]),3),
        'positionErrorP95Max':rounded(np.quantile(planar,[.95,1]),3),
        'stations':rounded(at(rail,chain3d,stops),3),'bridges':data['bridges'],
        'passing':data['passing'],'stops':stops}
    return Route(data,rail,branches,bridges,links,stats)
