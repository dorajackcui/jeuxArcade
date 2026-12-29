"""Check the series against its four archived studies. No browser needed by default."""
from argparse import ArgumentParser
from hashlib import sha256
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parent
ART = ROOT.parent / '.agents/skills/lanting-art/scripts/art.py'
PROJECTS = ['--project', ROOT/'04-murren', '--project', ROOT/'05-valley-letters']


def art(*args):
    result = subprocess.run([sys.executable, ART, *PROJECTS, *args], check=True,
                            stdout=subprocess.PIPE, encoding='utf-8')
    return result.stdout


def load(path):
    return json.loads(path.read_text(encoding='utf-8'))


def require(ok, message):
    if not ok:
        raise ValueError(message)


def verify(case):
    """Check what the reader sees, including the exact selection rectangle."""
    recipe = ROOT/case['recipe']
    report = load(ROOT/case['report'])
    r = load(recipe)
    changes = json.loads(art('check', recipe))  # validates build, controls and ranges
    for key in ('scene', 'view', 'roi'):
        require(case[key] == r[key], 'recipe mismatch: '+key)
    require(r['time'] == 3.25 and r['size'] == [768, 480], 'unexpected time or resolution')
    require(changes == report['changes'] == {case['parameter']: case['values']},
            'expected a single parameter change')
    require(report['resetVerified'], 'A was not restored')
    require(len(case['images']) == 2, 'expected a pair')
    for i, side in enumerate(('before', 'after')):
        png = ROOT/case['images'][i]
        key = ('A.png', 'B.png')[i]
        require(sha256(png.read_bytes()).hexdigest() == report['images'][key],
                'wrong image: '+str(png))
        for field, metric in [('y', 'y50'), ('pct', case['metric'])]:
            require(case[field][i] == round(report[side]['roi'][metric], 2),
                    'wrong value: '+side+' '+metric)
    print(case['scene'], case['view'], case['parameter'], 'OK', flush=True)
    return report


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--render', type=Path, help='Render new pairs to a new directory')
    parser.add_argument('--software', action='store_true', help='Use Chromium with Mesa for --render')
    options = parser.parse_args()
    html = (ROOT/'index.html').read_text(encoding='utf-8')

    def data(key):
        return json.loads(html.split('<script type="application/json" id="'+key+'">', 1)[1]
                          .split('</script>', 1)[0])

    scenes, cases = data('scenes'), data('cases')
    require(len({c['path'] for c in scenes}) == 5, 'incomplete gallery')
    for item in scenes:
        folder = ROOT/item['path']
        for name in ('README.md', 'index.html', item['cover'], item['movie'], item['compare']):
            require((folder/name).is_file(), 'missing '+str(folder/name))
    require({c['scene'] for c in cases} == {'niwa', 'murren', 'suimachi', 'valley'},
            'incomplete study set')
    reports = [verify(c) for c in cases]
    with TemporaryDirectory() as tmp:
        new = Path(tmp)/'studio.html'
        art('studio', '-o', new)
        require(new.read_text(encoding='utf-8') == (ROOT/'lab.html').read_text(encoding='utf-8'),
                'rebuild lab.html after changing a scene or the studio')
    print('Five chapters and the four-scene studio OK', flush=True)
    if options.render:
        options.render.mkdir(parents=True, exist_ok=False)
        for case, report in zip(cases, reports):
            out = options.render/case['scene']
            flags = ['--software'] if options.software else []
            art('render', ROOT/case['recipe'], *flags, '-o', out)
            fresh = load(out/'report.json')
            same = fresh['images'] == report['images']
            print(case['scene'], 'exact match' if same else 'different pixels, compare reports',
                  'A restored:', fresh['resetVerified'], flush=True)


if __name__ == '__main__':
    main()
