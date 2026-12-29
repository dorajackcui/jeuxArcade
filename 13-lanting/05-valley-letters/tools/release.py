"""Assemble an offline project, calibration tool and frozen visual controls.

Invoked from a single-project archive or the original checkout. Only
whitelisted production directories are read. No npm cache, home files,
work reels, geodata downloads or dependency trees are copied.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile,ZipInfo,ZIP_DEFLATED,ZIP_STORED
from hashlib import sha256
import argparse
import json
import sys
import subprocess

ROOT=Path(__file__).resolve().parents[1]
WORK='13-lanting/05-valley-letters'
INTRO="""# 岚汀 · 山谷来信

打开 [13-lanting/05-valley-letters/index.html](13-lanting/05-valley-letters/index.html)，用支持 WebGL 2 的桌面浏览器游玩。点右上角的小喇叭听见山谷。点右下角「随信上山」启程。

[一镜上山 · 等比例俯瞰](13-lanting/05-valley-letters/traverse.html) · [操作与路线](13-lanting/05-valley-letters/README.md) · [50 秒短片](13-lanting/05-valley-letters/preview.mp4) · [七封信与一张回信纸](13-lanting/05-valley-letters/letters.pdf)

[53 幅可进入的分镜](13-lanting/05-valley-letters/shots.html) · [21 组美术对照](13-lanting/05-valley-letters/compare.html) · [校样台](13-lanting/05-valley-letters/lab.html) · [验证记录](13-lanting/05-valley-letters/docs/validation.md) · [重新构建](13-lanting/05-valley-letters/docs/workflow.md)

整个目录可移动。单独带走游戏只需复制它的 index.html。分镜册和校样台也各自是单文件。美术对照册依赖相邻的 docs 目录。[等比例俯瞰录像](13-lanting/05-valley-letters/traverse.mp4)可直接观看。八幕叙事影片单独提供，分章信息和字幕在 docs/film。

项目里的 assets/rolling.blend 可以直接编辑。13-lanting/04-murren 是重拍上一作同角度画面用的基准。隐藏目录 .agents/skills/lanting-art 存放可移植校样工具，含《岚汀》《穗町》的基准和模板。地理资料归属和使用条款见 [来源](13-lanting/05-valley-letters/docs/sources.md)。
"""
REF="""# 米伦 · 校样用构建

[打开上一作](index.html) · [机位](art-scene.json) · [小径线形](tools/paths.json) · [资料来源与许可](../05-valley-letters/docs/sources.md)

此处保留《山谷来信》复查村心时使用的版本。完整校样方式见[制作手册](../05-valley-letters/docs/workflow.md)。运行库许可见 [Three.js](THREE.LICENSE)。
"""


def assemble(output,skill,reference):
    checks=ROOT/'docs/checks'
    digest=sha256((ROOT/'index.html').read_bytes()).hexdigest()
    report=json.loads((checks/'report.json').read_text(encoding='utf8'))
    if report['build']!=digest:
        raise ValueError('The calibration is for another build. Refresh the studies or archive the old release first.')
    files={}
    def add(arc,content):
        assert arc not in files and not arc.startswith('/') and '..' not in Path(arc).parts
        files[arc]=content
    add('README.md',INTRO.encode())
    for basename in ['index.html','traverse.html','traverse.mp4','README.md','preview.png','preview.mp4','letters.pdf','lab.html',
                     'compare.html','shots.html','art-scene.json','package-lock.json','package.json',
                     'requirements.txt','THREE.LICENSE','MARTINI.LICENSE','FFLATE.LICENSE']:
        add(WORK+'/'+basename,(ROOT/basename).read_bytes())
    for section in ['src','tools','assets','tests','docs','research']:
        for src in sorted((ROOT/section).rglob('*')):
            rel=src.relative_to(ROOT)
            if not src.is_file() or src.is_symlink() or any(
                    p.startswith('.') or p in ('node_modules','__pycache__') for p in rel.parts):continue
            if src.suffix in ('.pyc','.blend1','.blend2','.tmp') or src.resolve()==output.resolve():continue
            add(WORK+'/'+rel.as_posix(),src.read_bytes())
    add('13-lanting/04-murren/README.md',REF.encode())
    for name in ['index.html','art-scene.json','THREE.LICENSE','tools/paths.json']:
        add('13-lanting/04-murren/'+name,(reference/name).read_bytes())
    with TemporaryDirectory() as tmp:
        target=Path(tmp)/'skill.zip'
        subprocess.run([sys.executable,str(skill/'scripts/art.py'),'pack','-o',str(target)],check=True)
        with ZipFile(target) as bundle:
            for name in sorted(bundle.namelist()):
                add('.agents/skills/'+name,bundle.read(name))
    add('SHA256SUMS',''.join(sha256(data).hexdigest()+'  '+path+'\n'
        for path,data in sorted(files.items())).encode())
    output.parent.mkdir(parents=True,exist_ok=True)
    with ZipFile(output,'x') as archive:
        for name,data in files.items():
            header=ZipInfo(name,date_time=(2026,12,26,0,0,0))
            header.create_system=3
            header.external_attr=0o100644<<16
            compressed=name.endswith(('.pdf','.mp4','.zip','.blend'))
            archive.writestr(header,data,compress_type=ZIP_STORED if compressed else ZIP_DEFLATED,compresslevel=6)
    with ZipFile(output) as check:
        bad=check.testzip()
        if bad:raise ValueError('Invalid entry '+bad)
    print(len(files),'verified files,',round(output.stat().st_size/1e6,1),'MB')


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('-o','--output',type=Path,required=True,help='Choose a new archive filename')
    p.add_argument('--skill',type=Path,default=ROOT.parents[1]/'.agents/skills/lanting-art')
    p.add_argument('--reference',type=Path,default=ROOT.parent/'04-murren')
    args=p.parse_args()
    assemble(**vars(args))
