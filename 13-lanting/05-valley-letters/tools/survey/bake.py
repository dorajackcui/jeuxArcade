"""Build the local landscape archive from cached survey products."""
from pathlib import Path
import argparse
import json
import time
import numpy as np
from common import ROOT,pack,compact
from route import railway,rounded
from roofs import lots,buildings
from landscape import (bare,regional,ways,other_lines,grade_lots,grade_ways,grade_rail,
                       clipped_ways,tree_cover,map_ink)


def compile_area(cache):
    start=time.monotonic()
    def note(*a):print(f'{time.monotonic()-start:.1f}s',*a,flush=True)
    line=railway(cache)
    height=bare(cache)
    region=regional(cache)
    houses=lots(cache,height)
    note('buildings',len(houses),'terrain',height.min(),height.max())
    roads,water,falls=ways(cache)
    rail,secondary=other_lines(cache,line)
    grade_lots(height,houses)
    note('pads')
    grade_ways(height,roads,'roads')
    grade_ways(height,water,'water')
    grade_ways(height,[ (a,b*3,w,p) for a,b,w,p in rail ],'rail')
    grade_rail(height,line)
    note('grades')
    forest,trees=tree_cover(cache,height,houses,region,
                     roads+water+rail+[(0,0,7,line.rail)]+[(k,0,5,r) for k,r in line.branches.items()],
                     line.data['cable'])
    note('trees',len(trees))
    road,stream=map_ink(roads,water)
    note('coverage')
    roads=clipped_ways(roads)
    water=clipped_ways(water)
    zone={ 'roads':roads, 'streams':water, 'falls':falls, 'rail':clipped_ways(rail),
           'secondary':secondary, 'lots':houses, 'route':line.data }
    stats={'railway':line.stats,'buildingsMeasured':len(buildings(cache)),'buildingCandidates':len(houses),
           'forestPeaks':len(trees),'ways':len(roads),'streams':len(water),'cascades':len(falls)}
    np.savez(cache/'graded.npz',height=height,forest=forest,road=road,stream=stream,region=region,trees=trees)
    (cache/'zone.json').write_text(compact(zone))
    (cache/'counts.json').write_text(compact(stats))
    note('local data complete')


def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--cache',type=Path,required=True)
    cli.add_argument('--out',type=Path,default=ROOT/'assets')
    cli.add_argument('--reuse',action='store_true',help='reuse a previous local survey, rebuild terrain tiles')
    cli.add_argument('--area-only',action='store_true')
    args=cli.parse_args()
    cache=args.cache.resolve()
    if not args.reuse:compile_area(cache)
    if args.area_only:return
    from tiles import tiles
    args.out.mkdir(parents=True,exist_ok=True)
    local=np.load(cache/'graded.npz')
    zone=json.loads((cache/'zone.json').read_text())
    stats=json.loads((cache/'counts.json').read_text())
    manifest,delta=tiles(cache,local['height'],zone['route'],stats)
    trees=local['trees']
    fields={'grids.json':manifest,'heights':delta,'trees':trees[:,:2].T.copy(),
            'foliage':trees[:,2:].T.astype('u1'),'features.json':zone}
    for k in ['forest','road','stream','region']:fields[k]=local[k]
    pack(args.out/'valley.zip',fields)
    (args.out/'survey.json').write_text(json.dumps(stats,ensure_ascii=False,indent=2)+'\n')
    print(stats)


if __name__=='__main__':main()
