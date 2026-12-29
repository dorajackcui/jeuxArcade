#!/usr/bin/env python3
"""Compare the 720×450 PNGs saved by bench.py. Python 3.9+, NumPy, Pillow.

    python measure.py new --json results.json
    python measure.py A B new --times 0 --json -
    python measure.py --dir frames --json report.json

ref, old and dusk are always included. Additional names are filename prefixes.
If none is supplied, new is included when available. By default every group uses
the same time indices, present at all five angles. A partial iteration therefore
uses the corresponding baseline frames. No resizing, matching, video decoding
or image writes. The JSON records all sample windows and measurement units.
"""
import argparse
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

TIMES = (1.34, 3.41, 6.19)
VIEWS = {"far": [0, 4], "middle": [1], "close": [2, 3]}
# Fixed for all renderers and times. Width/height are multiples of eight.
# The subject boxes stay inside the narrower castle silhouette. Outer strips
# sample the setting (which may contain trees, water or grass as well as sky).
SUBJECT = [
    (312, 160, 424, 240), (288, 144, 464, 264), (240, 112, 480, 320),
    (232, 152, 472, 272), (288, 168, 424, 240),
]
MARGINS = [112, 176, 152, 152, 112]
CLOSE_ROI = (200, 72, 520, 392)
LUMA = np.array([.2126, .7152, .0722])
METHOD = {
    "image": "720×450 native display RGB in [0,255]. No transfer function or resampling.",
    "luma": "Y = 0.2126 R + 0.7152 G + 0.0722 B on display codes. Quantiles are pooled over pixels.",
    "color": "mean_rgb is the per-channel mean. chroma is mean(max RGB - min RGB). "
             "saturation is mean((max-min)/max), black set to zero. Fractions in [0,1].",
    "regions": "Boxes use [x0,y0,x1,y1), origin at the top left. Subject is a conservative "
               "fixed central crop, environment is both outer strips. They are proxies, "
               "not segmentation masks. Omitted areas still contribute to full.",
    "texture": "Pool non-overlapping 8×8 tiles. Split each into 16 non-overlapping 2×2 blocks. "
               "L is tile mean, M is population SD of the 16 block means, H is RMS of all "
               "pixels minus their own 2×2 means. Report median H/(M+1e-6), median and "
               "90th percentile of M/max(L,1e-6). tile_y50 is median L.",
    "flat": "Only tiles with 32<L<188 and M<4. For each of four pixel parity classes take "
            "its mean over all flat tiles. checker, rows and columns are absolute differences "
            "between the means of the two checkerboard, row and column parity classes. "
            "residual_rms removes the mean 2×2 parity pattern then each block mean. "
            "All four amplitudes are in Y codes. null means no qualifying tiles.",
    "exposure_control": "Multiply old close-crop Y by ref.tile_y50 / old.tile_y50. "
                        "Keep the original flat-tile selection. Float arithmetic, no clipping "
                        "or requantization. This synthetic control is not a rendered group.",
}


def crop(image, rect):
    x0, y0, x1, y1 = rect
    return image[y0:y1, x0:x1]


def y_codes(rgb):
    return np.einsum("...c,c->...", rgb, LUMA)


def describe(samples):
    """Accumulate colour and luminance over a subset of complete frames or crops."""
    rgb = np.concatenate([a.reshape(-1, 3) for a in samples])
    r, g, b = rgb.T
    hi = np.maximum(np.maximum(r, g), b)
    chroma = hi - np.minimum(np.minimum(r, g), b)
    y = y_codes(rgb)
    q = np.quantile(y, [.1, .5, .9, .99])
    return dict(pixels=len(rgb), mean_rgb=[v.mean() for v in (r, g, b)],
                chroma=chroma.mean(), saturation=(chroma / np.maximum(hi, 1)).mean(),
                y_mean=y.mean(), y10=q[0], y50=q[1], y90=q[2], y99=q[3],
                dark_fraction=(y < 32).mean(), bright_fraction=(y >= 192).mean())


def tiles(rgb):
    """One row per tile, then block y/x and within-block y/x."""
    h, w = rgb.shape[:2]
    y = y_codes(rgb)
    return y.reshape(h//8, 4, 2, w//8, 4, 2).transpose(0, 3, 1, 4, 2, 5).reshape(-1, 4, 4, 2, 2)


def texture(samples, gain=1.0):
    raw = np.concatenate(samples)
    l = raw.mean(axis=(1, 2, 3, 4))
    m = raw.mean(axis=(3, 4)).std(axis=(1, 2))
    h = np.sqrt(raw.var(axis=(3, 4)).mean(axis=(1, 2)))
    mask = (l > 32) & (l < 188) & (m < 4)
    rel = m / np.maximum(l, 1e-6)
    out = dict(tiles=len(l), flat_tiles=int(mask.sum()), tile_y50=np.median(l)*gain,
               high_mid=np.median(h/(m+1e-6)), mid_rel50=np.median(rel),
               mid_rel90=np.quantile(rel, .9), checker=None, rows=None,
               columns=None, residual_rms=None)
    if mask.any():
        flat = raw[mask] * gain
        parity = flat.mean(axis=(0, 1, 2))
        parity -= parity.mean()
        (a, b), (c, d) = parity
        out.update(checker=abs(a+d-b-c)/2, rows=abs(a+b-c-d)/2,
                   columns=abs(a+c-b-d)/2,
                   residual_rms=np.sqrt((flat-parity).var(axis=(3, 4)).mean()))
    return out


def path(root, name, i, k):
    return root / f"{name}{i}_{k}.png"


def read_group(root, name, times):
    frames = {i: [] for i in range(5)}
    for i in frames:
        for k in times:
            filename = path(root, name, i, k)
            with Image.open(filename) as im:
                if im.size != (720, 450) or im.format != "PNG":
                    raise ValueError(f"{filename} requires a native 720×450 PNG")
                if "A" in im.getbands() and im.getextrema()[-1][0] != 255:
                    raise ValueError(f"Unexpected transparency in {filename}")
                frames[i].append(np.asarray(im.convert("RGB")))
    return frames


def group_stats(frames):
    def regions(ids):
        pictures = [(i, frame) for i in ids for frame in frames[i]]
        return dict(
            full=describe([a for _, a in pictures]),
            subject=describe([crop(a, SUBJECT[i]) for i, a in pictures]),
            environment=describe([a[:, cols] for i, a in pictures
                                  for cols in (slice(MARGINS[i]), slice(-MARGINS[i], None))]),
        )

    close = {i: [tiles(crop(a, CLOSE_ROI)) for a in frames[i]] for i in VIEWS["close"]}
    pooled = [p for group in close.values() for p in group]
    views = {str(i): regions([i]) for i in frames}
    return dict(
        by_distance={label: views[str(ids[0])] if len(ids) == 1 else regions(ids)
                     for label, ids in VIEWS.items()},
        by_view=views,
        texture=texture(pooled),
        texture_by_view={str(i): texture(p) for i, p in close.items()},
        texture_subject=texture([tiles(crop(a, SUBJECT[i])) for i in close for a in frames[i]]),
    ), pooled


def summary(result, out):
    def emit(line):
        print(line, file=out)

    def val(x):
        return f"{x:.2f}" if x is not None else "—"

    emit("720×450  5 个机位  " + " / ".join(f"{t}s" for t in result["times_seconds"]))
    emit("近景 2、3 中央 320×320  |  * 为原版按参考亮度等比缩放的数值对照")
    emit("组别           平坦块     Y50    棋盘差    行差    列差    残余RMS    高/中频    相对反差P90")
    rows = {name: item["texture"] for name, item in result["groups"].items()}
    if result["exposure_control"]:
        rows["old*"] = result["exposure_control"]["texture"]
    for name, t in rows.items():
        emit(f"{name:<14} {t['flat_tiles']:6d}  {t['tile_y50']:7.2f}   "
             f"{val(t['checker']):>6}   {val(t['rows']):>5}   {val(t['columns']):>5}   "
             f"{val(t['residual_rms']):>7}     {t['high_mid']:6.3f}      {t['mid_rel90']:6.3f}")
    emit("\n各区域独立统计。Y10/50/90 为亮度分位数，RGB 为通道均值，色差幅度为平均最大通道减最小通道。")
    emit("距离 区域   组别               Y10 / Y50 / Y90        R / G / B       色差幅度  饱和度")
    for distance, zh in (("far", "远"), ("middle", "中"), ("close", "近")):
        for region, caption in (("full", "全幅"), ("subject", "主体"), ("environment", "外围")):
            for name, item in result["groups"].items():
                s = item["by_distance"][distance][region]
                r, g, b = s["mean_rgb"]
                emit(f" {zh}  {caption}   {name:<14} {s['y10']:5.1f}/{s['y50']:5.1f}/{s['y90']:5.1f}   "
                     f"{r:5.1f}/{g:5.1f}/{b:5.1f}    {s['chroma']:5.1f}    {s['saturation']:5.1%}")


def main():
    cli = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    cli.add_argument("groups", nargs="*", help="additional capture prefixes, e.g. new or A B")
    cli.add_argument("--dir", type=Path, default=Path.cwd(), help="folder containing PNGs")
    cli.add_argument("--json", metavar="FILE", help="write JSON to FILE, or - for stdout")
    cli.add_argument("--times", metavar="INDEX", type=int, nargs="+", choices=range(3),
                     help="explicit time indices such as --times 0 or --times 0 1 2")
    args = cli.parse_args()
    names = list(dict.fromkeys(["ref", "old", "dusk", *args.groups]))
    if not args.groups and any(args.dir.glob("new?_?.png")):
        names.append("new")
    available = {g: [k for k in range(3) if all(path(args.dir, g, i, k).is_file()
                                                for i in range(5))] for g in names}
    shared = [k for k in range(3) if all(k in ts for ts in available.values())]
    times = sorted(set(args.times)) if args.times else shared
    if not times or not set(times).issubset(shared):
        cli.error(f"No complete common selection for all five angles. Complete indices: {available}")
    if len(times) < 3:
        print(f"Using matching time indices {times}, available {available}", file=sys.stderr)

    stats = {}
    control = None
    for name in names:
        try:
            stats[name], close_tiles = group_stats(read_group(args.dir, name, times))
        except (ValueError, OSError) as exc:
            cli.error(str(exc))
        if name == "old" and stats[name]["texture"]["tile_y50"] > 0:
            gain = stats["ref"]["texture"]["tile_y50"] / stats[name]["texture"]["tile_y50"]
            control = dict(gain=gain, texture=texture(close_tiles, gain))
    result = dict(method=METHOD, views=VIEWS, subject_boxes=SUBJECT, environment_strip_widths=MARGINS,
                  close_box=CLOSE_ROI, complete_time_indices=available, used_time_indices=times,
                  times_seconds=[TIMES[k] for k in times], groups=stats, exposure_control=control)
    summary(result, sys.stderr if args.json == "-" else sys.stdout)
    if args.json:
        text = json.dumps(result, indent=2, ensure_ascii=False, allow_nan=False, default=float)
        if args.json == "-":
            print(text)
        else:
            with Path(args.json).open("x", encoding="utf8") as f:
                f.write(text+"\n")


if __name__ == "__main__":
    main()
