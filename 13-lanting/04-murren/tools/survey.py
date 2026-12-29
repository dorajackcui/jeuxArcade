"""Extract the Gruebi field and nearby roofs from open LV95 survey products.
Run python tools/survey.py --cache /path/to/downloads from the project folder.
Uses rasterio and shapely. Metric distances. Source ©swisstopo.
"""
from pathlib import Path
import argparse, re, urllib.request, zipfile, math,json
import numpy as np
from shapely.geometry import Polygon
from shapely.ops import unary_union
import rasterio
ROOT=Path(__file__).resolve().parent.parent
X,Y,Z=2635014,1156764,1651
urls=['https://data.geo.admin.ch/ch.swisstopo.swissalti3d/swissalti3d_2025_{0}-1156/swissalti3d_2025_{0}-1156_2_2056_5728.tif'.format(t) for t in [2634,2635]]
urls.append('https://data.geo.admin.ch/ch.swisstopo.swissbuildings3d_3_0/swissbuildings3d_3_0_2021_1248-22/swissbuildings3d_3_0_2021_1248-22_2056_5728.citygml.zip')
# The distance-sorted rank is stable for this frozen edition of the tile.
def survey(f):
    data=[]
    with zipfile.ZipFile(f) as z:
        txt=z.read(z.namelist()[0]).decode()
    for b in txt.split('<bldg:Building ')[1:]:
        vs=re.findall('<gml:posList>([^<]+)</gml:posList>',b)
        if not vs:continue
        x,y,_=map(float,vs[0].split()[:3])
        if abs(x-X)>148 or abs(y-Y)>148:continue
        p=[(np.fromstring(v,sep=' ').reshape(-1,3)[:3]-[X,Y,0])*[1,-1,1] for v in vs]
        poly=unary_union([Polygon(t[:,:2]) for t in p])
        if poly.area<=3:continue
        q=np.vstack(p); a=poly.centroid
        data.append([round(a.x,2),round(a.y,2),round(float(q[:,2].max()),2)])
    data.sort(key=lambda f:math.hypot(*f[:2]))
    return data[:24]

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--cache',type=Path,default=ROOT/'.cache')
    cache=parser.parse_args().cache
    cache.mkdir(exist_ok=True,parents=True)
    fs=[]
    for url in urls:
        f=cache/url.split('/')[-1]
        if not f.exists():urllib.request.urlretrieve(url,f)
        fs.append(f)
    # The native grid has its pixel centres on odd metre coordinates.
    with rasterio.open(fs[0]) as a,rasterio.open(fs[1]) as b:
        grids=[f.read(1) for f in (a,b)]
        samples=[]
        for z in range(-99,100,2):
            for x in range(-99,100,2):
                n=int(x>=-14)
                h=grids[n][(a,b)[n].index(X+x,Y-z)]
                samples.append(round(float(h-Z)*100))
    rows=survey(fs[-1])
    assert len(samples)==10000 and len(rows)==24
    assert rows[0]==[-.86,-1.18,1666.25]
    dest=ROOT/'src'/'survey.js'
    dest.write_text('/*! Swiss terrain and building measurements ©swisstopo. LV95 2635014,1156764. */\n'
      +'export const dem='+json.dumps(samples,separators=(',',':'))+';\n'
      +'export const sites='+json.dumps(rows,indent=1)+';\n')
    print(rows[:3],len(samples))
if __name__=='__main__':main()
