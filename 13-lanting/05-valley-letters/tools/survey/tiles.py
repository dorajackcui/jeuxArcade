"""Nested survey resolutions. Every node is at its actual LV95 position.

Geodata ©swisstopo and Copernicus WorldDEM-30. See docs/sources.md. The
far-field grid covers both Swiss raster tiles, not a radial projection.
"""
from collections import Counter
from pathlib import Path
import numpy as np
import rasterio
from rasterio.enums import Resampling
from rasterio.warp import reproject
from rasterio import Affine
from scipy.spatial import cKDTree
from common import sample,ease,HALF,OUTER,E0,N0,mosaic


def alps(cache):
    step=32
    n=OUTER*2//step+1
    result=np.zeros((n,n),dtype='f4')
    with rasterio.open(mosaic(cache,'glo')) as ds:
        reproject(rasterio.band(ds,1),result,dst_crs='EPSG:2056',
                  dst_transform=Affine(step,0,E0-OUTER-step/2,0,-step,N0+OUTER+step/2),
                  resampling=Resampling.bilinear)
    assert result.min()>200 and result.max()>3930, (result.min(),result.max())
    return result


def pitch(cx,cz,distance):
    corridor=distance.query([cx,cz])[0]
    village=min(max(abs(cx+24),abs(cz+1420)-600),max(abs(cx+960),abs(cz-2270)-320))
    wengen=max(abs(cx-930),abs(cz+2750)-420)
    if corridor<315 or village<526 or wengen<285:return 2
    if corridor<760 or village<980 or wengen<575:return 4
    if corridor<2000 or village<1900 or wengen<1750:return 8
    return 16


def cells(route):
    coords=np.asarray(route['main'])[:,::2]
    distance=cKDTree(coords)
    for span,limit in [(256,HALF),(2048,OUTER)]:
        for z in range(-limit,limit,span):
            for x in range(-limit,limit,span):
                cx=x+span/2
                cz=z+span/2
                radius=max(abs(cx),abs(cz))
                if span==256:
                    step=pitch(cx,cz,distance)
                else:
                    if radius<HALF:continue
                    step=32 if radius<=10240 else 64 if radius<=16384 else 128
                yield (x,z,span,step)


def tiles(cache,local,route,stats):
    reg=alps(cache)
    specs=list(cells(route))
    def heights(x,z,span,step):
        if span==256 and max(abs(x+128),abs(z+128))<3584:
            i=(x+4000)//2
            j=(z+4000)//2
            return local[j:j+129:step//2,i:i+129:step//2].copy()
        a=np.arange(0,span+1,step)
        u=x+a
        v=(z+a)[:,None]
        coarse=sample(reg,u,v,32,-OUTER,-OUTER)
        if span>256:return coarse
        weight=ease((np.maximum(abs(u),abs(v))-3610)/350)
        return sample(local,u,v,2,-4000,-4000)*(1-weight)+coarse*weight

    allh={p[:2]:heights(*p) for p in specs}
    sizes={(x,z):step for x,z,span,step in specs}
    def neighbor(x,z):
        span=256 if max(abs(x),abs(z))<HALF else 2048
        return sizes.get((x//span*span,z//span*span),0)

    # Snap finer source borders to the coarser edge before building RTINs.
    # Shared positions remain available to both tiles even at full detail.
    meta=[]
    planes=[]
    for x,z,span,step in specs:
        a=allh[x,z]
        for edge,inc in [(a[0],neighbor(x+1,z-1)),(a[-1],neighbor(x+1,z+span+1)),
                         (a[:,0],neighbor(x-1,z+1)),(a[:,-1],neighbor(x+span+1,z+1))]:
            if inc<=step:continue
            i=np.arange(len(edge))
            edge[:]=np.interp(i,i[::inc//step],edge[::inc//step])
        scale={2:32,4:16,8:8,16:4,32:4,64:2,128:2}[step]
        start=int(np.floor(a.min()))
        assert a.shape==(span//step+1,span//step+1) and np.isfinite(a).all()
        assert (a.max()-start)*scale<65535
        meta.append([x,z,span,step,start,scale])
        raw=np.rint((a.ravel()-start)*scale).astype('<u2')
        # A row predictor would need another reset value. A single delta
        # across the grid is as compact here and easy to decode in JS.
        planes.append(np.diff(raw,prepend=np.uint16(0)).astype('<u2'))
    total=np.concatenate(planes)
    # Separate the high byte. Zigzag helps DEFLATE with smooth plateaux.
    zigzag=(total<<1) ^ (-(total>>15))
    result=zigzag.view('u1').reshape(-1,2).T.copy()
    stats.update({'gridCount':len(specs),'pitchHistogram':dict(Counter(p[3] for p in specs)),
                   'heightSamples':int(total.size),'halfExtent':OUTER})
    return meta,result
