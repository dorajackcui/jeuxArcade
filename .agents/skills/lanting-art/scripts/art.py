#!/usr/bin/env python3
"""Portable paired art studies. Run with --help or read SKILL.md."""
import argparse
import base64
import hashlib
import json
import math
import os
from pathlib import Path
import re
import shutil
import sys
from zipfile import ZipFile, ZIP_DEFLATED

SKILL = Path(__file__).resolve().parent.parent
ASSETS = SKILL/'assets'
P = json.loads((ASSETS/'profile.json').read_text(encoding='utf8'))
CAPTURE = (ASSETS/'capture.js').read_text(encoding='utf8')
ROOT = SKILL.parent.parent.parent
BUILTIN = tuple(P['scenes'])


def attach(project):
    """Register a trusted sibling build only for this invocation."""
    cfg = json.loads((project/'art-scene.json').read_text(encoding='utf8'))
    key = cfg['id']
    ensure(re.fullmatch('[a-z][a-z0-9-]{1,47}',key) and key not in P['scenes'],'请为新场景设置唯一英文 id')
    ensure(cfg['template'] in BUILTIN,'未知场景模板')
    template=P['scenes'][cfg['template']]
    ensure(cfg['views'],'至少需要一个取景点')
    for view in cfg['views'].values():
        w,h=view['size']
        ensure(all(isinstance(n,int) and 64<=n<=4096 for n in (w,h)),'取景尺寸超出范围')
        ensure(view['camera'].keys()==next(iter(template['views'].values()))['camera'].keys(),'相机字段不匹配')
        ensure(all(finite(x) for x in view['camera'].values()) and view['camera']['span']>0,'镜头无效')
    # Resolve overrides locally. Built-in control names and saved recipes stay intact.
    base=params(cfg['template'])
    overrides=cfg.get('controls',{})
    ensure(isinstance(overrides,dict) and overrides.keys()<=base.keys(),'controls 只能覆盖模板已有的参数')
    resolved,aliases={},{}
    for name,spec in base.items():
        change=overrides.get(name,{})
        ensure(isinstance(change,dict) and change.keys()<={'key','label','hint'}
               and all(isinstance(v,str) and v.strip() for v in change.values()),'参数覆盖无效 '+name)
        target=change.get('key',name)
        ensure(re.fullmatch('[a-z][A-Za-z0-9_]*',target) and target not in ('constructor','density')
               and (target==name or target not in P['params']) and target not in resolved,
               '参数名无效或重复 '+target)
        aliases[name]=target
        resolved[target]={**spec,**{k:v for k,v in change.items() if k!='key'}}
    trials={tid:[label,aliases[name],value,note] for tid,(label,name,value,note) in P['trials'].items()
            if name in aliases}
    if overrides and 'road' in trials:
        trials['road'][3]='先压低路面的固有色，检查路面、建筑立面和窗光的明暗关系。'
    P['scenes'][key]=dict(name=cfg['name'],folder=str(project.resolve()),views=cfg['views'],
                          params=resolved,trials=trials)
    P['project']=key


def template_files(scene):
    base=ASSETS/'sources'/scene
    if not base.is_dir():base=ROOT/P['scenes'][scene]['folder']
    for path in ['package.json','package-lock.json','tools/build.mjs','tools/check.mjs','THREE.LICENSE']:
        yield base/path,path
    for f in sorted((base/'src').iterdir()):
        if f.is_file():yield f,'src/'+f.name


def seed(scene,key,name,target):
    ensure(re.fullmatch('[a-z][a-z0-9-]{1,47}',key) and key not in BUILTIN,'使用唯一的英文 id')
    target.mkdir(parents=True,exist_ok=False)
    for f,path in template_files(scene):
        (target/path).parent.mkdir(exist_ok=True)
        shutil.copyfile(f,target/path)
    save(target/'art-scene.json',dict(id=key,name=name,template=scene,views=P['scenes'][scene]['views']))
    edit=target/'src/editor.js'
    code=edit.read_text(encoding='utf8')
    edit.write_text(re.sub("const key='[^']+'","const key='lanting-"+key+"-1'",code,count=1),encoding='utf8')
    print('已创建建模起点。请重建新空间、调整取景，再构建并用 --project 接入。')


def encode(obj):
    return json.dumps(obj,ensure_ascii=False,allow_nan=False,indent=2)


def save(path, obj):
    Path(path).write_text(encode(obj)+'\n',encoding='utf8')


def source(scene):
    frozen = ASSETS/'frozen'/(scene+'.html')
    path = frozen if scene in BUILTIN and frozen.is_file() else ROOT/P['scenes'][scene]['folder']/'index.html'
    return path.read_bytes()


def revision(scene):
    return hashlib.sha256(source(scene)).hexdigest()


def params(scene):
    spec=P['scenes'][scene]
    if 'params' in spec:return spec['params']
    return {k:v for k,v in P['params'].items() if k not in spec['exclude']}


def trials(scene):
    spec=P['scenes'][scene]
    if 'trials' in spec:return spec['trials']
    return {k:v for k,v in P['trials'].items() if v[1] not in spec['exclude']}


def defaults(scene):
    return {k:v['value'] for k,v in params(scene).items()}


def default_view(scene):
    views=P['scenes'][scene]['views']
    return 'street' if 'street' in views else next(iter(views))


def fresh(scene, view=None):
    views = P['scenes'][scene]['views']
    view = view or default_view(scene)
    pose = views[view]
    return dict(format=P['format'],version=P['version'],scene=scene,view=view,build=revision(scene),
        size=pose['size'],camera=pose['camera'],time=P['time'],roi=pose['roi'],
        baseline=defaults(scene),candidate=defaults(scene),feedback='',decision='pending')


def ensure(ok,message):
    if not ok:raise ValueError(message)


def finite(x):
    return type(x) in (int,float) and math.isfinite(x)


def validate(r):
    ensure(isinstance(r,dict) and isinstance(r.get('scene'),str) and r['scene'] in P['scenes'],'未知场景')
    scene=r['scene']
    ensure(isinstance(r.get('view'),str) and r['view'] in P['scenes'][scene]['views'],'未知机位')
    base=fresh(scene,r['view'])
    ensure(r.keys()==base.keys(),'配方字段不匹配 '+str(r.keys() ^ base.keys()))
    for k in ['format','version','build','size','camera']:
        ensure(r[k]==base[k],k+' 与基准不符。请用配套构建或创建新实验。')
    ensure(all(finite(v) for v in r['camera'].values()),'镜头参数无效')
    ensure(finite(r['time']) and 0<=r['time']<=3600,'时间需要在 0–3600 秒内')
    ensure(type(r['feedback'])==str and len(r['feedback'])<=2000,'反馈需为 2000 字内的文本')
    ensure(r['decision'] in ('pending','A','B','revise'),'未知选择')
    ensure(isinstance(r['roi'],list) and len(r['roi'])==4 and all(map(finite,r['roi'])),'关注区需四个数')
    x,y,w,h=r['roi']
    ensure(0<=x<x+w<=1 and 0<=y<y+h<=1,'关注区超出画面')
    controls=params(scene)
    for side in ('baseline','candidate'):
        values=r[side]
        ensure(isinstance(values,dict) and values.keys()==base[side].keys(),side+' 参数缺失或多余')
        for name,value in values.items():
            spec=controls[name]
            ensure(finite(value) and spec['min']<=value<=spec['max'],name+' 超出范围')
            n=(value-spec['min'])/spec['step']
            ensure(abs(n-round(n))<1e-6,name+' 不符合步长')
    return r


def changes(r):
    return {k:[v,r['candidate'][k]] for k,v in r['baseline'].items() if v!=r['candidate'][k]}


def transfer(prev,scene,view,names):
    ensure(prev['decision'] in ('A','B'),'请使用已选择 A 或 B 的配方')
    values=prev['candidate' if prev['decision']=='B' else 'baseline']
    r=fresh(scene,view)
    for name in names:
        ensure(name in values and name in r['candidate'],'两景没有共用 '+name)
        r['candidate'][name]=values[name]
    r['feedback']='跨景复核 '+prev['scene']+' 的 '+', '.join(names)+'，保留目标场景的机位。'
    return validate(r)


def write_recipe(args):
    if args.cmd=='new':
        r=fresh(args.scene,args.view)
    else:
        prev=read(args.recipe)
        ensure(prev['decision'] in ('A','B'),'上一轮尚未选择 A 或 B，不能自动采纳')
        r=fresh(prev['scene'],args.view or prev['view'])
        r['baseline']=prev['candidate' if prev['decision']=='B' else 'baseline']
        r['candidate']=r['baseline'].copy()
        r['time']=prev['time']
        if prev['view']==r['view']:r['roi']=prev['roi']
    if args.trial:
        available=trials(r['scene'])
        ensure(args.trial in available,'当前场景不支持 '+args.trial)
        label,key,val,note=available[args.trial]
        r['candidate'][key]=val
        r['feedback']=label+'。'+note
    for text in args.set:
        key,value=text.split('=',1)
        ensure(key in r['candidate'],'未知参数 '+key)
        v=float(value)
        r['candidate'][key]=int(v) if v.is_integer() else v
    if args.roi is not None:r['roi']=args.roi
    if args.time is not None:r['time']=args.time
    if args.feedback is not None:r['feedback']=args.feedback
    ensure(not args.out.exists(),'目标已存在，请换一个文件名保留前一版')
    save(args.out,validate(r))
    print(encode(changes(r)))


def read(path):
    return validate(json.loads(path.read_text(encoding='utf8')))


def publish(r,side,path):
    opts=dict(camera=r['camera'],time=r['time'],values=r[side])
    # Only validated numbers are inserted. No notes, user HTML or paths.
    head='<head><script>window.__LANTING_ART__='+encode(opts)+'</script>'
    html=source(r['scene']).decode('utf8')
    path.write_text(html.replace('<head>',head,1),encoding='utf8')


def render(r,target,software=False):
    from playwright.sync_api import sync_playwright
    from measure import compare
    options={}
    if software:
        chrome=shutil.which('chromium') or shutil.which('chromium-browser')
        ensure(chrome,'需要系统 Chromium')
        options=dict(executable_path=chrome,
            args=['--ignore-gpu-blocklist','--enable-gpu','--use-gl=angle','--use-angle=gl-egl','--ozone-platform=headless'],
            env=dict(os.environ,EGL_PLATFORM='surfaceless',LIBGL_ALWAYS_SOFTWARE='1',GALLIUM_DRIVER='llvmpipe',LP_NUM_THREADS='4'))
    target.mkdir(parents=True,exist_ok=False)
    save(target/'recipe.json',r)
    with sync_playwright() as playwright:
        browser=playwright.chromium.launch(**options)
        page=browser.new_page(viewport=dict(zip(['width','height'],r['size'])))
        page.context.set_offline(True)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('console',lambda m:errors.append(m.text[:1000]) if m.type=='error' else None)
        page.evaluate('window.__STILL__=true')
        page.set_content(source(r['scene']).decode('utf8'),timeout=90000)
        page.evaluate(CAPTURE+'\nwindow.take=capture;void 0')
        triangles={}
        for label,side in [('A','baseline'),('B','candidate'),('reset','baseline')]:
            data=page.evaluate('([r,side])=>window.take(window.garden,r,r[side])',[r,side])
            raw=base64.b64decode(data['url'].split(',')[1])
            if label=='reset':
                ensure(raw==(target/'A.png').read_bytes(),'A→B→A 复现失败')
            else:
                (target/(label+'.png')).write_bytes(raw)
                triangles[label]=data['triangles']
        ensure(not errors,str(errors[:2]))
        version=browser.version
        device=page.evaluate("""()=>{const gl=garden.renderer.getContext(),e=gl.getExtension('WEBGL_debug_renderer_info');
          return gl.getParameter(e?e.UNMASKED_RENDERER_WEBGL:gl.RENDERER)}""")
        browser.close()
    measured=compare(target/'A.png',target/'B.png',r['roi'])
    manifest=dict(changes=changes(r),staticTriangles=triangles,chromium=version,device=device,
                  resetVerified=True,images={f:hashlib.sha256((target/f).read_bytes()).hexdigest() for f in ['A.png','B.png']},
                  **measured)
    if data.get('frame'):
        manifest['frameTriangles']=manifest.pop('staticTriangles')
    save(target/'report.json',manifest)
    print(encode(dict(changes=changes(r),triangles=triangles,delta=measured['delta']['roi'],resetVerified=True)))


def studio(target):
    builds={s:dict(build=revision(s),html=base64.b64encode(source(s)).decode('ascii')) for s in P['scenes']}
    page=(ASSETS/'studio.html').read_text(encoding='utf8')
    # The CLI and browser use the same resolved names, limits and available trials.
    profile={k:P[k] for k in ('format','version','time','groups')}
    profile['start']=P.get('project','suimachi')
    profile['scenes']={s:dict(name=v['name'],views=v['views'],defaultView=default_view(s),
                              params=params(s),trials=trials(s)) for s,v in P['scenes'].items()}
    for key,val in [('PROFILE',encode(profile).replace('<',r'\u003c')),('BUILDS',encode(builds)),('CAPTURE',CAPTURE)]:
        page=page.replace('/*'+key+'*/',val)
    target.write_text(page,encoding='utf8')


def pack(path):
    with ZipFile(path,'w',compression=ZIP_DEFLATED) as archive:
        for f in sorted(SKILL.rglob('*')):
            if not f.is_file() or {'__pycache__','frozen','sources'}.intersection(f.relative_to(SKILL).parts) or f.suffix=='.zip':continue
            archive.write(f,'lanting-art/'+f.relative_to(SKILL).as_posix())
        for s in BUILTIN:
            archive.writestr('lanting-art/assets/frozen/'+s+'.html',source(s))
            for f,rel in template_files(s):
                archive.write(f,'lanting-art/assets/sources/'+s+'/'+rel)


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--project',type=Path,action='append',
                        help='Trusted project with art-scene.json and a built index.html. Repeat to include multiple scenes.')
    pre=argparse.ArgumentParser(add_help=False)
    pre.add_argument('--project',type=Path,action='append',default=[])
    partial,_=pre.parse_known_args()
    for project in partial.project:
        try:attach(project)
        except (KeyError,ValueError,OSError,TypeError) as ex:parser.error(str(ex))
    commands=parser.add_subparsers(dest='cmd',required=True)
    commands.add_parser('list')
    sub=commands.add_parser('seed')
    sub.add_argument('template',choices=BUILTIN)
    sub.add_argument('id')
    sub.add_argument('name')
    sub.add_argument('-o','--out',type=Path,required=True)
    sub=commands.add_parser('transfer')
    sub.add_argument('recipe',type=Path)
    sub.add_argument('scene',choices=P['scenes'].keys())
    sub.add_argument('--view')
    sub.add_argument('--key',action='append',required=True)
    sub.add_argument('-o','--out',type=Path,required=True)
    for cmd in ['new','next']:
        sub=commands.add_parser(cmd)
        if cmd=='new':sub.add_argument('scene',choices=P['scenes'].keys())
        else:sub.add_argument('recipe',type=Path)
        sub.add_argument('--view')
        sub.add_argument('--feedback')
        sub.add_argument('--time',type=float)
        sub.add_argument('--roi',nargs=4,type=float)
        sub.add_argument('--set',action='append',default=[],metavar='KEY=VALUE')
        sub.add_argument('--trial',choices=P['trials'].keys())
        sub.add_argument('-o','--out',type=Path,required=True)
    for cmd in ['check','render','play','studio','pack']:
        sub=commands.add_parser(cmd)
        if cmd in ('check','render','play'):sub.add_argument('recipe',type=Path)
        if cmd!='check':sub.add_argument('-o','--out',type=Path,required=True)
        if cmd=='render':sub.add_argument('--software',action='store_true')
        if cmd=='play':sub.add_argument('--side',choices=['A','B'],default='B')
    args=parser.parse_args()
    try:
        if args.cmd in ('new','next'):write_recipe(args)
        if args.cmd=='seed':seed(args.template,args.id,args.name,args.out)
        if args.cmd=='transfer':
            ensure(not args.out.exists(),'目标已存在，请换一个文件名')
            save(args.out,transfer(read(args.recipe),args.scene,args.view,args.key))
        if args.cmd=='list':
            for key,scene in P['scenes'].items():print(key,scene['name'],*scene['views'],defaults(key))
        if args.cmd=='check':print(encode(changes(read(args.recipe))))
        if args.cmd=='render':render(read(args.recipe),args.out,args.software)
        if args.cmd=='play':publish(read(args.recipe),'baseline' if args.side=='A' else 'candidate',args.out)
        if args.cmd=='studio':studio(args.out)
        if args.cmd=='pack':pack(args.out)
    except (KeyError,ValueError,OSError,ImportError) as ex:
        parser.error(str(ex))


if __name__=='__main__':main()
