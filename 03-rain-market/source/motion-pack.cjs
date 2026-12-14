// Build offline HTML viewers and two independent archives. The archiver
// copies GIF bytes verbatim and verifies the paths and contents on readback.
const fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const {plates,names}=require('./motion-shots.cjs');
const out=path.join(__dirname,'../motion-set');
const albums=plates.map(p=>({
  no:p.no,title:p.title,file:p.file,shots:p.shots.map(a=>({
    no:a.key,title:a.name,scene:names[a.level],file:a.file
  }))
}));
const html=fs.readFileSync(path.join(__dirname,'motion-browser.html'),'utf8');
for(const [mode,name] of [['all','index.html'],['four','四格/预览.html'],['one','单格/预览.html']]){
  fs.writeFileSync(path.join(out,name),html.replace('/*CONFIG*/null',JSON.stringify({albums,mode})));
}
const files=[['四格','四宫格-GIF',plates.map(p=>p.file)],['单格','单张-GIF',plates.flatMap(p=>p.shots.map(s=>s.file))]];
execFileSync('python3',['-c',`
import json, pathlib, sys, zipfile
from pathlib import Path
for directory,label,paths in json.load(sys.stdin):
    files=[Path(directory)/'预览.html']+[Path(f) for f in paths]
    target=Path(label+'.zip')
    with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
        for f in files:
            z.write(f,label+'/'+f.name)
    with zipfile.ZipFile(target) as z:
        assert len(z.namelist())==len(files) and not z.testzip()
        for f in files:
            assert z.read(label+'/'+f.name)==f.read_bytes()
    print(target, len(paths),target.stat().st_size)
`],{cwd:out,stdio:['pipe','inherit','inherit'],input:JSON.stringify(files)});
