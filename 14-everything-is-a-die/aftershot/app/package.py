"""Create a self-contained desk edition with source and ONLY the public trial data."""
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED,ZipInfo
import sys
p=Path(__file__).resolve().parents[1]
name=Path(sys.argv[1]) if len(sys.argv)>1 else p/'local'/'Aftershot.zip'
name.parent.mkdir(exist_ok=True,parents=True)
allowed=['.gitignore','README.md','index.html','studio/index.html','docs/preview.png','docs/studio.png','package.json','package-lock.json']
files=[p/f for f in allowed]
for d in ['app','art','design','engine','experiments','geometry','model','research','tests']:
    files.extend(f for f in (p/d).rglob('*') if f.is_file() and not f.is_symlink() and '__pycache__' not in f.parts and f.suffix in {'.py','.json','.mjs','.cjs','.gz','.html','.md','.css','.csv','.txt','.ttf'})
with ZipFile(name,'w',compression=ZIP_DEFLATED,compresslevel=9) as z:
    for f in sorted(files):
        s=ZipInfo('Aftershot/'+f.relative_to(p).as_posix(),date_time=(2026,12,30,0,0,0))
        s.external_attr=0o100644 <<16
        s.compress_type=ZIP_DEFLATED
        z.writestr(s,f.read_bytes(),compresslevel=9)
with ZipFile(name,'r') as z:
    assert z.testzip() is None
print(name,len(files),'files',name.stat().st_size,'bytes')

