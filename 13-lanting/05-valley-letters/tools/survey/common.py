"""Small shared adapters for the standard GDAL tools. Coordinates in metres.
x=easting-E0, z=N0-northing, y=LN02. See docs/sources.md.
"""
from pathlib import Path
import json
import subprocess
import zipfile
import numpy as np
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[2]
E0, N0 = 2636000, 1159000
HALF = 4096
OUTER = HALF * 6


def mosaic(cache, group):
    """A VRT stores references to source rasters, never duplicates their data."""
    target = cache / f'{group}.vrt'
    paths = sorted(cache.glob(group+'-*.tif'))
    if not paths:
        raise FileNotFoundError(f'No {group} tiles in {cache}')
    if not target.exists() or max(p.stat().st_mtime for p in paths) > target.stat().st_mtime:
        subprocess.run(['gdalbuildvrt','-overwrite','-q',str(target),*(str(p.absolute()) for p in paths)],check=True)
    return target


def features(cache, layer, extent=HALF+104):
    """Clip the lookup window but keep complete source features and record IDs."""
    src = cache/f'{layer}.shp'
    dst = cache/f'crop-{layer}-{extent}.geojson'
    if not dst.exists() or src.stat().st_mtime > dst.stat().st_mtime:
        bounds=map(str,(E0-extent,N0-extent,E0+extent,N0+extent))
        tmp=dst.with_suffix('.part')
        subprocess.run(['ogr2ogr','-overwrite','-f','GeoJSON',str(tmp),
            str(src),'-spat',*bounds,'-preserve_fid','-lco','COORDINATE_PRECISION=3'],check=True)
        tmp.replace(dst)
    return json.loads(dst.read_text())['features']


def world(coords):
    a = np.asarray(coords, dtype='f8')
    return np.stack([a[...,0]-E0,a[...,2],N0-a[...,1]],axis=-1)


def sample(field, x, z, step, x0, z0, order=1):
    i,j=np.broadcast_arrays((np.asarray(z)-z0)/step,(np.asarray(x)-x0)/step)
    return ndimage.map_coordinates(field,[i.ravel(),j.ravel()],order=order,mode='nearest').reshape(i.shape)


def clamp(x):
    return np.clip(x,0,1)


def ease(x):
    v=clamp(x)
    return v*v*(3-2*v)


def compact(data):
    return json.dumps(data, ensure_ascii=False, separators=(',',':'),allow_nan=False)


def pack(name, fields):
    """Deterministic zip, decoded by fflate. Entries are JSON or binary arrays."""
    with zipfile.ZipFile(name,'w') as out:
        for key,value in fields.items():
            if key.endswith('.json'):
                value=compact(value).encode()
            elif isinstance(value,np.ndarray):
                value=value.tobytes()
            info=zipfile.ZipInfo(key)
            info.create_system=3
            out.writestr(info,value,compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
    print(name.name, f'{name.stat().st_size/1048576:.2f} MiB',flush=True)
