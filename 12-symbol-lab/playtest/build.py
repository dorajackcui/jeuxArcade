"""Make an offline study page from the published data. Uses only Python's standard library."""
import base64
import gzip
import json
from verify import HERE, DATA, BOOK, rows, read

def build():
    contents={
        'dice':read(DATA/'dice.json'),
        'land':read(DATA/'landlord.json'),
        'offers':rows(DATA/'offers.csv'),
        'runs':rows(DATA/'landlord-runs.csv'),
        'rents':rows(DATA/'rents.csv'),
        'items':rows(BOOK/'items.csv'),
        'cases':rows(DATA/'cases.csv'),
        'paths':rows(BOOK/'paths.csv'),
        'symbols':rows(HERE.parent/'reference/atlas/symbols.csv'),
        'common':rows(HERE.parent/'reference/common43/common43.csv'),
        'locators':rows(BOOK/'locators.csv'),
    }
    plain=json.dumps(contents,ensure_ascii=False,separators=(',',':')).encode()
    encoded=base64.b64encode(gzip.compress(plain,compresslevel=9,mtime=0)).decode()
    page=(HERE/'replay.html.in').read_text(encoding='utf-8')
    target=HERE/'index.html'
    target.write_text(page.replace('__EMBEDDED__',encoded),encoding='utf-8')
    print('Built',target.name,target.stat().st_size,'bytes')
if __name__=='__main__':
    build()
