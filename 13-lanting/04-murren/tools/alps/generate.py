"""Rebuild the compressed terrain. Python 3, NumPy, Rasterio, pyproj.

    python tools/alps/generate.py --cache /path/to/tile-cache

The source DSM and its licence are described in README.md. The client only
reads the precomputed JS data. There is no network access at render time.
"""
import argparse
import base64
from pathlib import Path
from urllib.request import urlretrieve

import numpy as np
import pyproj
import rasterio


ORIGIN = (7.89527, 46.56124)
ELEV = 1651.0
R = 6371000.
SAMPLES = 60
NOTICE = """/*!
 * produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.
 * The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.
 * Further distribution is subject to the same obligations under Article 6.
 * https://doi.org/10.5270/ESA-c5d3d65
 */"""


def open_dem(cache):
    """Mosaic the adjoining 1 arc-second point grids in west/east order."""
    tiles = []
    for lon in (7, 8):
        key = f'Copernicus_DSM_COG_10_N46_00_E00{lon}_00_DEM'
        file = cache / f'{key}.tif'
        if not file.exists():
            urlretrieve(f'https://copernicus-dem-30m.s3.amazonaws.com/{key}/{file.name}', file)
        with rasterio.open(file) as data:
            assert data.shape == (3600, 3600) and data.crs.to_epsg() == 4326
            assert np.allclose(data.xy(0, 0), [lon, 47])
            tiles.append(data.read(1))
    grid = np.hstack(tiles)
    projection = pyproj.Transformer.from_crs(
        f'+proj=aeqd +lon_0={ORIGIN[0]} +lat_0={ORIGIN[1]} +datum=WGS84',
        'EPSG:4326', always_xy=True)

    def sample(east, south):
        lon, lat = projection.transform(east, -south)
        i, j = (lon-7)*3600, (47-lat)*3600
        u, v = np.floor(i).astype('i'), np.floor(j).astype('i')
        assert u.min() >= 0 and v.min() >= 0 and u.max()+1 < 7200 and v.max()+1 < 3600
        x, y = i-u, j-v
        return ((1-x)*grid[v, u] + x*grid[v, u+1])*(1-y) + (
            (1-x)*grid[v+1, u] + x*grid[v+1, u+1])*y
    return sample


def profile(angle, radial):
    """Preserve the skyline, then resolve visible changes in inclination.

    The error space uses apparent angle, with a small extra term for the
    length of long segments on an otherwise unbroken wall. Hidden faces
    are retained at a lower density for movement of the observer.
    """
    steps = np.arange(len(angle))
    visibility = np.maximum.accumulate(angle)-angle
    weight = (.13+.87*np.exp(-visibility*.44)) * (.17+.83*np.clip((angle+34)/19, 0, 1))
    chosen = {0, angle.argmax(), len(angle)-1}
    while len(chosen) < SAMPLES:
        keys = np.array(sorted(chosen))
        right = keys[np.searchsorted(keys, steps)]
        left = keys[np.searchsorted(keys, steps, side='right')-1]
        approx = np.interp(radial, radial[keys], angle[keys])
        dl = np.abs(angle[left]-angle)+.09*(radial-radial[left])
        dr = np.abs(angle[right]-angle)+.09*(radial[right]-radial)
        cost = (np.abs(angle-approx)+.35*np.minimum(dl, dr))*weight
        chosen.add(cost.argmax())
    return sorted(chosen)


def compile_mesh(sample):
    # Additional spokes at the Lauterbrunnen valley and the three peaks.
    sectors = [(0, 55, 95), (55, 145, 360), (145, 230, 190), (230, 360, 170)]
    bearing = np.concatenate([np.linspace(a, b, n, endpoint=False) for a, b, n in sectors])
    a = np.radians(bearing[:, None])
    radii = np.arange(75, 22001, 15)
    height = sample(np.sin(a)*radii, -np.cos(a)*radii)
    # Curl the inner cut down below the diorama. Outside the first 330 m
    # the optical slope is preserved exactly, without vertical exaggeration.
    apron = np.maximum(0, (330-radii)/255)
    angle = np.degrees(np.arctan((height-ELEV-radii**2/(2*R))/radii-.67*apron**2))
    radial = 100+375*np.log1p((radii-330)/1200)/np.log1p((22000-330)/1200)
    indices = np.array([profile(row, radial) for row in angle])
    dist = radii[indices]
    east, south = dist*np.sin(a), -dist*np.cos(a)
    h = np.take_along_axis(height, indices, axis=1)
    max_error = np.abs(angle.max(axis=1) - np.take_along_axis(
        angle, indices, axis=1).max(axis=1)).max()
    assert max_error == 0 and np.all(np.diff(indices) > 0)
    # Compute surface normals on the actual relief before radial compression.
    dx = (sample(east+28, south)-sample(east-28, south))/56
    dz = (sample(east, south+28)-sample(east, south-28))/56
    mag = np.sqrt(1+dx*dx+dz*dz)
    ridge = h - sum(sample(east+u, south+v)
                    for u, v in [(85, 0), (-85, 0), (0, 85), (0, -85)])/4
    # Horizon toward a low west-southwest sun. Storing this term retains
    # the cool shadow of one ridge over the next without a second shadow map.
    horizon = np.full(h.shape, -1.)
    for d in np.geomspace(45, 14000, 31):
        blocker = sample(east-.8988*d, south+.4384*d)
        horizon = np.maximum(horizon, (blocker-h)/d)
    sky = np.clip((.52-horizon)/.34, 0, 1)

    def byte(x):
        return np.clip(np.rint(x), 0, 255).astype('u1')

    # Each angular profile starts with a uint16 bearing in 0.01 degrees.
    cells = np.empty((len(a), SAMPLES, 8), dtype='u1')
    cells[:, :, 0:2] = dist.astype('<u2').view('u1').reshape(*dist.shape, 2)
    quarter_metres = np.rint(h*4).astype('<u2')
    cells[:, :, 2:4] = quarter_metres.view('u1').reshape(*dist.shape, 2)
    # Re-evaluate the skyline after the 25 cm storage quantisation.
    slope = (quarter_metres*.25-ELEV-dist**2/(2*R))/dist-.67*apron[indices]**2
    error = np.abs(np.degrees(np.arctan(slope.max(axis=1))) - angle.max(axis=1))
    print(f'Maximum storage error on the sampled bearings: {error.max():.4f}°')
    assert error.max() < .03
    cells[:, :, 4] = byte(128-127*dx/mag)
    cells[:, :, 5] = byte(128-127*dz/mag)
    cells[:, :, 6] = byte(128+ridge*2)
    cells[:, :, 7] = byte(sky*255)
    az = np.rint(bearing*100).astype('<u2').view('u1').reshape(len(a), 2)
    payload = np.hstack([az, cells.reshape(len(a), -1)]).tobytes()
    print(f'{len(a)} profiles, {len(a)*SAMPLES} samples, {len(payload)} bytes')
    for deg in (77.86, 92.33, 117.71):
        row = np.argmin(abs(bearing-deg))
        key = angle[row].argmax()
        print(f'{bearing[row]:.2f}°: skyline {angle[row,key]:.2f}°, '
              f'{height[row,key]:.0f} m ASL at {radii[key]} m')
    return base64.b64encode(payload).decode('ascii')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cache', type=Path, required=True)
    args = parser.parse_args()
    args.cache.mkdir(parents=True, exist_ok=True)
    encoded = compile_mesh(open_dem(args.cache))
    path = Path(__file__).resolve().parents[2] / 'src' / 'relief.js'
    path.write_text(f"{NOTICE}\n// Generated by tools/alps/generate.py\n"
                    f"export const samples={SAMPLES};\nexport const relief='{encoded}';\n",
                    encoding='utf8')
