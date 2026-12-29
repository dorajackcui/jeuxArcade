#!/usr/bin/env python3
"""Measure a native PNG or compare two equal-sized frames. Requires NumPy and Pillow.

    python measure.py before.png after.png --roi 0.25 0.1 0.5 0.4

Use the same camera, render size, time and settings except for the change under
review. Y is display luma (0.2126 R + 0.7152 G + 0.0722 B, 0–255). Chroma is
mean(max RGB − min RGB). bright_pct counts pixels with RGB mean strictly above
155. edge_pct counts horizontal and vertical neighbor pairs with |ΔY| ≥ 24 as a
percentage of such pairs within the window. Noise, blur, zoom and object layout
can all affect it. These measurements diagnose changes and cannot judge style
or composition. Deltas are after minus before, in percentage points for *_pct.
"""
import argparse
import json
import math
from pathlib import Path

import numpy as np
from PIL import Image


def _read(path):
    with Image.open(path) as image:
        if image.format != 'PNG' or image.mode not in ('RGB', 'RGBA') or image.is_animated:
            raise ValueError('Expected a single RGB or RGBA PNG')
        if 'transparency' in image.info or (
                image.mode == 'RGBA' and image.getextrema()[3][0] != 255):
            raise ValueError('Use an opaque render so the background is unambiguous')
        return np.asarray(image)[:, :, :3]


def _window(rgb, roi):
    try:
        x, y, w, h = map(float, roi)
    except (TypeError, ValueError) as error:
        raise ValueError('ROI requires four numbers x, y, w, h') from error
    if not (0 <= x < x+w <= 1 and 0 <= y < y+h <= 1):
        raise ValueError('ROI must have positive area within the normalized image bounds')
    height, width = rgb.shape[:2]
    # Outward rounding includes intersecting pixels. Snap tiny binary errors
    # at integral pixel boundaries such as (0.1 + 0.2) * 100.
    left, top = math.floor(round(x*width, 10)), math.floor(round(y*height, 10))
    right, bottom = math.ceil(round((x+w)*width, 10)), math.ceil(round((y+h)*height, 10))
    if left >= right or top >= bottom:
        raise ValueError('ROI is too small to resolve')
    return rgb[top:bottom, left:right]


def _measure(rgb):
    y = rgb @ [0.2126, 0.7152, 0.0722]
    y10, y50, y90 = np.percentile(y, [10, 50, 90])
    edges = pairs = 0
    for axis in (0, 1):
        diff = np.diff(y, axis=axis)
        pairs += diff.size
        # The coefficients resolve 0.0001. Tolerate floating-point error at 24.
        edges += np.count_nonzero(np.abs(diff) >= 24 - 1e-10)
    return dict(y50=float(y50), y10=float(y10), y90=float(y90),
                chroma=float(np.ptp(rgb, axis=-1).mean()),
                bright_pct=float((rgb.mean(axis=-1) > 155).mean() * 100),
                edge_pct=100.0 * edges / pairs if pairs else 0.0)


def _regions(rgb, roi):
    result = dict(full=_measure(rgb), center=_measure(_window(rgb, (.25, .25, .5, .5))))
    if roi is not None:
        result['roi'] = _measure(_window(rgb, roi))
    return result


def analyze(path, roi=None):
    """Return full, central half-width/half-height and optional region metrics.

    ROI = [x, y, width, height], normalized to [0, 1] from the top left.
    A single-pixel window reports 0 for edge_pct as it has no adjacent pair.
    """
    return _regions(_read(path), roi)


def compare(before, after, roi=None):
    """Return per-region changes on the same pixel grid without resampling."""
    a, b = _read(before), _read(after)
    if a.shape != b.shape:
        raise ValueError(f'PNG sizes differ: {a.shape[1]}×{a.shape[0]} vs '
                         f'{b.shape[1]}×{b.shape[0]}. Render both at the same native size.')
    first, last = _regions(a, roi), _regions(b, roi)
    delta = {region: {k: last[region][k] - v for k, v in stats.items()}
             for region, stats in first.items()}
    return dict(before=first, after=last, delta=delta)


def main():
    parser = argparse.ArgumentParser(description=__doc__,
                                     formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('before', type=Path)
    parser.add_argument('after', type=Path, nargs='?')
    parser.add_argument('--roi', type=float, nargs=4, metavar=('X', 'Y', 'W', 'H'),
                        help='Normalized x, y, width, height from the top-left corner')
    args = parser.parse_args()
    try:
        result = (compare(args.before, args.after, args.roi) if args.after
                  else analyze(args.before, args.roi))
    except (ValueError, OSError) as error:
        parser.error(str(error))
    print(json.dumps(result, indent=2, allow_nan=False))


if __name__ == '__main__':
    main()
