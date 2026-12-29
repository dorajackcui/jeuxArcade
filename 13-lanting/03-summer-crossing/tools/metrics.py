"""Read untouched 768×480 PNG files in the working directory.

Run with --reference [--software] to render the three offline garden views.
After supplying v1-{home,shop,crop}.png and final-{home,shop,crop}.png,
run again without arguments for the table and style.json. Extra prefixes
can be added with --prefix. Dependencies: numpy, Pillow. Rendering also
requires Playwright and Chromium.
"""
import argparse
import base64
import json
import os
from pathlib import Path
import shutil

import numpy as np
from PIL import Image

GARDEN = Path(__file__).resolve().parents[2] / '01-niwa' / 'index.html'
# Orthographic pivot x,y,z, camera azimuth, elevation, vertical span.
POSES = dict(home=[0, 4.14, 0, 38, 27, 32.6],
             shop=[3.7, 1.6, 6.43, 56, 26, 6.35],
             crop=[6, 1.3, 4.2, 38, 27, 14])
SIZE = (768, 480)
SUN, TIME = .51, 3.25
METHOD = {
    'full': 'Whole frame. Sky and other background included.',
    'center': 'Central 50% of width and height. A fixed window, not a segmentation mask.',
    'y50': 'Median display luma 0.2126R + 0.7152G + 0.0722B, 0–255.',
    'chroma': 'Mean of max(R,G,B) minus min(R,G,B), 0–255.',
    'bright_pct': 'Percentage of pixels with arithmetic RGB mean strictly above 155.',
    'checker': ('Absolute difference of the two checkerboard phase means in luma units. '
                'Only 8×8 tiles with mean luma in (32,188) and standard deviation '
                'under 4 among their sixteen 2×2 means are used. Null if no flat tiles.'),
    'high_mid': ('Median per-tile ratio of within-2×2 RMS luma deviation to standard '
                 'deviation of the sixteen block means plus 1e-6, over all 8×8 tiles.'),
}


def render_reference(software):
    from playwright.sync_api import sync_playwright
    launch = {}
    if software:
        launch = dict(executable_path=shutil.which('chromium'),
                      args=['--no-sandbox', '--ignore-gpu-blocklist', '--enable-gpu',
                            '--use-gl=angle', '--use-angle=gl-egl', '--ozone-platform=headless'],
                      env=dict(os.environ, EGL_PLATFORM='surfaceless', LIBGL_ALWAYS_SOFTWARE='1',
                               GALLIUM_DRIVER='llvmpipe', LP_NUM_THREADS='4'))
    with sync_playwright() as p:
        browser = p.chromium.launch(**launch)
        page = browser.new_page(viewport=dict(width=1280, height=800))
        page.context.set_offline(True)
        page.evaluate('window.__STILL__=true')
        page.set_content(GARDEN.read_text(encoding='utf8'))
        for view, pose in POSES.items():
            png = page.evaluate("""([pose,t,sun,width])=>{
                const g=garden, c=g.renderer.domElement;
                const [x,y,z,yaw,alt,span]=pose;
                Object.assign(g.cameraState,{x,y,z,yaw,alt,span,focus:0});
                g.cfg.sun=sun;
                g.cfg.density*=width/c.width;
                g.resize();
                g.draw(t);
                if(g.renderer.getContext().getError()) throw Error('WebGL error');
                return c.toDataURL().split(',')[1];
            }""", [pose, TIME, SUN, SIZE[0]])
            Path(f'ref-{view}.png').write_bytes(base64.b64decode(png))
        browser.close()


def measure(rgb):
    y = rgb @ [0.2126, 0.7152, 0.0722]
    h, w = y.shape
    # Tile row/column, 2×2 block row/column, intra-block row/column.
    blocks = y.reshape(h//8, 4, 2, w//8, 4, 2).transpose(0, 3, 1, 4, 2, 5)
    means = blocks.mean(axis=(-2, -1))
    mid = means.std(axis=(-2, -1))
    high = np.sqrt(blocks.var(axis=(-2, -1)).mean(axis=(-2, -1)))
    light = means.mean(axis=(-2, -1))
    flat = (light > 32) & (light < 188) & (mid < 4)
    checker = None
    if flat.any():
        (a, b), (c, d) = blocks[flat].mean(axis=(0, 1, 2))
        checker = float(abs(a + d - b - c) * .5)
    return dict(y50=float(np.median(y)), chroma=float(np.ptp(rgb, axis=-1).mean()),
                bright_pct=float((rgb.mean(axis=-1) > 155).mean() * 100),
                high_mid=float(np.median(high / (mid + 1e-6))),
                checker=checker, flat_tiles=int(flat.sum()))


def frame_stats(path):
    with Image.open(path) as im:
        if im.format != 'PNG' or im.size != SIZE or im.mode not in ('RGB', 'RGBA'):
            raise ValueError(f'Expected a native 768×480 RGB(A) PNG for {path}')
        if im.mode == 'RGBA' and im.getextrema()[3][0] != 255:
            raise ValueError(f'Unexpected transparency in {path}')
        rgb = np.asarray(im, dtype=np.float64)[:, :, :3]
    return dict(full=measure(rgb), center=measure(rgb[120:360, 192:576]))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--reference', action='store_true', help='render the reference PNGs first')
    parser.add_argument('--software', action='store_true', help='use Linux Mesa with Chromium')
    parser.add_argument('--prefix', action='append', default=[], help='additional iteration name')
    args = parser.parse_args()
    if args.reference:
        render_reference(args.software)
    groups = {}
    prefixes = list(dict.fromkeys(['ref', 'v1', *args.prefix, 'final']))
    for name in prefixes:
        frames = {v: Path(f'{name}-{v}.png') for v in POSES}
        if name != 'ref' and name not in args.prefix and not any(f.exists() for f in frames.values()):
            continue
        groups[name] = {v: frame_stats(f) for v, f in frames.items()}
    doc = dict(method=METHOD, size=SIZE, reference=dict(poses=POSES, sun=SUN, time=TIME), groups=groups)
    Path('style.json').write_text(json.dumps(doc, indent=2, ensure_ascii=False)+'\n', encoding='utf8')
    print('                              center                         full')
    print('view   group         Y50  chroma checker high/mid   Y50    bright%')
    for v in POSES:
        for name, stats in groups.items():
            c, f = stats[v]['center'], stats[v]['full']
            dots = 'n/a' if c['checker'] is None else f"{c['checker']:.2f}"
            print(f"{v:6} {name:10} {c['y50']:6.2f} {c['chroma']:7.2f} {dots:>7}"
                  f" {c['high_mid']:8.3f} {f['y50']:6.2f} {f['bright_pct']:9.3f}")


if __name__ == '__main__':
    main()
