"""Run with python -B tests/test_measure.py from the skill directory."""
from io import BytesIO
import json
from pathlib import Path
import sys
import unittest

from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from measure import analyze, compare


def sample(rows):
    """In-memory native PNG fixture. Entries are gray values or RGB(A) tuples."""
    data = [p if isinstance(p, tuple) else (p, p, p) for row in rows for p in row]
    image = Image.new('RGBA' if len(data[0]) == 4 else 'RGB', (len(rows[0]), len(rows)))
    image.putdata(data)
    stream = BytesIO()
    image.save(stream, format='PNG')
    stream.seek(0)
    return stream


class TestMeasure(unittest.TestCase):
    def test_threshold_and_neighbours(self):
        result = analyze(sample([[155, 156], [155, 156]]))
        self.assertEqual(result.keys(), {'full', 'center'})
        self.assertAlmostEqual(result['full']['y50'], 155.5)
        self.assertEqual(result['full']['bright_pct'], 50)
        self.assertEqual(result['full']['chroma'], 0)
        self.assertEqual(result['full']['edge_pct'], 0)
        split = analyze(sample([[201, 225], [201, 225]]))['full']
        self.assertEqual(split['edge_pct'], 50)
        self.assertAlmostEqual(split['y10'], 201)
        self.assertAlmostEqual(split['y90'], 225)

    def test_center_roi_and_deltas(self):
        rows = [[0]*4, [0, 220, 220, 0], [0, 220, 220, 0], [0]*4]
        diff = compare(sample([[0]*4]*4), sample(rows), [.25, .25, .5, .5])
        self.assertEqual(diff['after']['roi'], diff['after']['center'])
        self.assertEqual(diff['delta']['roi']['bright_pct'], 100)
        self.assertEqual(diff['delta']['full']['bright_pct'], 25)
        self.assertEqual(diff['delta']['full']['y50'], 0)
        json.dumps(diff, allow_nan=False)

    def test_roi_origin_and_single_pixel(self):
        result = analyze(sample([[0, (255, 0, 0)], [0, 0]]), [.5, 0, .5, .5])
        self.assertAlmostEqual(result['roi']['y50'], 255*.2126)
        self.assertEqual(result['roi']['edge_pct'], 0)
        self.assertEqual(result['roi']['chroma'], 255)
        self.assertEqual(result['roi']['bright_pct'], 0)

    def test_errors(self):
        with self.assertRaisesRegex(ValueError, 'sizes differ'):
            compare(sample([[0]]), sample([[0, 0]]))
        with self.assertRaisesRegex(ValueError, 'opaque'):
            analyze(sample([[(255, 255, 255, 15)]]))
        for roi in ([0, 0, 0, 1], [-.2, 0, 1, 1], [.99, .3, .1, .4],
                    [0, 0, 1], [float('nan'), 0, 1, 1]):
            with self.subTest(roi=roi), self.assertRaises(ValueError):
                analyze(sample([[0, 0]]), roi)


if __name__ == '__main__':
    unittest.main()
