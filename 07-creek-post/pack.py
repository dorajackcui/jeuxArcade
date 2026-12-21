"""Bundle the village or a location study into a standalone HTML file."""

import base64
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
STUDIES = ("backrooms", "foundry")
PLATES = ("form", "light", "brush", "combined", "simple", "skylight")
SCHOOL_PLATES = ("source", "pixel", "palette", "reuse")
VARIANTS = (*STUDIES, "trail", "school", "backrooms-overhead", "foundry-overhead",
            *(f"foundry-overhead-{art}" for art in PLATES), "foundry-compare",
            *(f"school-{art}" for art in SCHOOL_PLATES), "school-compare")


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def embed(name, mime_type):
    b64 = base64.b64encode((ROOT / name).read_bytes()).decode("ascii")
    return f"data:{mime_type};base64,{b64}"


def inline(html, licenses):
    html = re.sub(
        r'<script src="([^"]+)"></script>',
        lambda match: "<script>" + read(match[1]) + "</script>",
        html,
    )
    return html.replace("</body>", f'<template id="licenses">{licenses}</template>\n</body>')


def study_template(scene):
    def keep(match):
        return match[0] if match[1].startswith(scene) else ""
    return re.sub(r'<script src="((?:foundry|backrooms|school)[^"]*)"></script>', keep, read("studies.html"))


def bundle(scene=None):
    licenses = read("vendor/three.LICENSE")
    if scene and (scene.startswith("school") or scene == "trail"):
        for name in ("glsl-dither.LICENSE", "glsl-blend.LICENSE", "kenney/CC0.txt",
                     "kenney/furniture.txt", "kenney/nature.txt"):
            licenses += "\n" + read("vendor/" + name)
    if scene == "trail":
        css = read("trail.css").replace(
            "vendor/fusion-pixel.woff2", embed("vendor/fusion-pixel.woff2", "font/woff2"))
        html = read("trail.html").replace(
            '<link rel="stylesheet" href="trail.css">', f"<style>{css}</style>")
        return inline(html, licenses + "\n" + read("vendor/fusion-pixel.LICENSE"))
    if scene in ("foundry-compare", "school-compare"):
        target = scene.split("-")[0]
        base, plates = ("school", SCHOOL_PLATES) if target == "school" else ("foundry-overhead", PLATES)
        html = read(scene + ".html")
        html = html.replace('<link rel="stylesheet" href="compare.css">', f'<style>{read("compare.css")}</style>')
        html = html.replace('<script src="compare.js"></script>', f'<script>{read("compare.js")}</script>')
        for name in (base, *(f"{base}-{art}" for art in plates)):
            html = html.replace(f"{name}.webp", embed(f"{name}.webp", "image/webp"))
        # One shared WebGL document. Escape end tags inside the JSON script.
        runtime = json.dumps(inline(study_template(target), licenses)).replace("<", r"\u003c")
        return html.replace(">null</script>", f">{runtime}</script>")
    if scene:
        still = embed(f"{scene}.webp", "image/webp")
        scene, _, view = scene.partition("-")
        if scene == "school":
            art, view = view, "overhead"
        else:
            view, _, art = view.partition("-")
        html = study_template(scene).replace(
            "<body>", f'<body data-scene="{scene}" data-view="{view or "low"}" '
            f'data-art="{art or "original"}" data-still="{still}">'
        )
    else:
        css = read("game.css").replace(
            "vendor/fusion-pixel.woff2", embed("vendor/fusion-pixel.woff2", "font/woff2")
        )
        html = read("index.html").replace(
            '<link rel="stylesheet" href="game.css">', f"<style>{css}</style>"
        )
        licenses += "\n" + read("vendor/fusion-pixel.LICENSE")
    html = inline(html, licenses)
    if not scene:
        html = html.replace("preview.webp", embed("preview.webp", "image/webp"))
    return html


if __name__ == "__main__":
    if len(sys.argv) not in (2, 3) or (len(sys.argv) == 3 and sys.argv[2] not in VARIANTS):
        raise SystemExit(f"Usage: python3 pack.py output.html [{'|'.join(VARIANTS)}]")
    html = bundle(*sys.argv[2:])
    with Path(sys.argv[1]).open("x", encoding="utf-8") as output:
        output.write(html)
