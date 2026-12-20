"""Build the desktop typeface from the plotter's paths. Requires fontTools and Shapely 2."""
import json
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.basePen import BasePen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path
from shapely import LineString, union_all
from shapely.geometry.polygon import orient

ROOT = Path(__file__).parent
source = (ROOT / 'glyphs.js').read_text()
glyphs = json.loads(source[source.index('{'):source.rindex('}')+1])
assert set(glyphs) == {chr(i) for i in range(32, 127)}


class Centerlines(BasePen):
    def __init__(self):
        super().__init__(None)
        self.strokes = []

    def _moveTo(self, p):
        self.strokes.append([p])

    def _lineTo(self, p):
        self.strokes[-1].append(p)

    def _curveToOne(self, a, b, end):
        start = self.strokes[-1][-1]
        for i in range(1, 25):
            t = i / 24
            u = 1 - t
            self._lineTo(tuple(u**3 * x + 3*u*u*t*y + 3*u*t*t*z + t**3*w
                               for x, y, z, w in zip(start, a, b, end)))


def outline(d):
    pen = TTGlyphPen(None)
    if d:
        center = Centerlines()
        parse_path(d, center)
        shape = union_all([LineString(s).buffer(3.5, quad_segs=6)
                           for s in center.strokes]).simplify(.12)
        for part in getattr(shape, 'geoms', [shape]):
            # Flipping the vertical axis also reverses contour winding.
            poly = orient(part, sign=1)
            for ring in (poly.exterior, *poly.interiors):
                points = [(round((x + 13) * 7), round((100 - y) * 7))
                          for x, y in ring.coords[:-1]]
                pen.moveTo(points[0])
                for point in points[1:]:
                    pen.lineTo(point)
                pen.closePath()
    return pen.glyph()


font = FontBuilder(1000, isTTF=True)
cmap = {ord(c): 'space' if c == ' ' else f'uni{ord(c):04X}' for c in sorted(glyphs)}
shapes = {'.notdef': outline('M0 100 V0 H60 V100 H0 L60 0')}
advance = {'.notdef': 600}
for code, name in cmap.items():
    width, path = glyphs[chr(code)]
    shapes[name] = outline(path)
    advance[name] = 330 if name == 'space' else (width + 26) * 7
font.setupGlyphOrder(list(shapes))
font.setupCharacterMap(cmap)
font.setupGlyf(shapes)
font.setupHorizontalMetrics({n: (advance[n], getattr(g, 'xMin', 0)) for n, g in shapes.items()})
font.setupHorizontalHeader(ascent=765, descent=-285)
font.setupNameTable(dict(familyName='Rill', styleName='Regular', fullName='Rill Regular',
                         psName='Rill-Regular', uniqueFontIdentifier='Rill-Regular-1.0',
                         version='Version 1.000'))
font.setupOS2(sTypoAscender=765, sTypoDescender=-285, usWinAscent=775,
              usWinDescent=285, sxHeight=490, sCapHeight=700)
font.setupPost()
font.font.recalcTimestamp = False
font.font['head'].created = font.font['head'].modified = 3849984000
font.save(ROOT / 'Rill-Regular.ttf')
