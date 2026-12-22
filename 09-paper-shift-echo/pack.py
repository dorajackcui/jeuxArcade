"""Build the portable illustration + text edition without external resources."""
from base64 import b64encode
from pathlib import Path
from sys import argv

base = Path(__file__).resolve().parent
vendor = base.parent / '07-creek-post/vendor'
html = (base / 'index.html').read_text()
css = (base / 'scene.css').read_text().replace('../07-creek-post/vendor/fusion-pixel.woff2',
    'data:font/woff2;base64,' + b64encode((vendor / 'fusion-pixel.woff2').read_bytes()).decode())
html = html.replace('<link rel="stylesheet" href="scene.css">', '<style>' + css + '</style>')
for src in ['game.js','../07-creek-post/vendor/three.min.js','woodland.js','sound.js','scene.js']:
    html = html.replace(f'<script src="{src}"></script>', '<script>\n' + (base/src).read_text().replace('</script>',r'<\/script>') + '\n</script>')
html = html.replace("get('view') === 'scene'", "get('view') !== 'text'")
for name in ('fusion-pixel.LICENSE', 'three.LICENSE'):
    html += '\n<!--\n' + (vendor/name).read_text() + '\n-->'
Path(argv[1]).write_text(html)
