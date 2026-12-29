"""Reproduce the preproduction mesh experiment with raw 2 m elevation samples."""
from pathlib import Path
import sys
import tempfile
import argparse
import subprocess
import rasterio
import rasterio.windows
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'survey'))
from common import mosaic

cli=argparse.ArgumentParser(description=__doc__)
cli.add_argument('--cache',type=Path,required=True)
cli.add_argument('--out',type=Path,default=Path('methods.json'))
args=cli.parse_args()
areas=[('station',-1024,-128),('village',-1120,2176),('falls',-384,-1056),
       ('pasture',160,-384),('forest',-896,832),('track',-1280,-640)]
with tempfile.TemporaryDirectory() as tmp, rasterio.open(mosaic(args.cache,'dem')) as d:
    for k,x,z in areas:
        window=rasterio.windows.Window((x+4000)//2,(z+4000)//2,129,129)
        d.read(1,window=window).astype('f4').tofile(Path(tmp)/(k+'.f32'))
    subprocess.run(['node',Path(__file__).resolve().with_suffix('.mjs')],cwd=tmp,check=True)
    args.out.write_bytes((Path(tmp)/'methods.json').read_bytes())
