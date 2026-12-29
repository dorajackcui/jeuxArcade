"""Offline stereo field recording for a moving orthographic shot in 山谷来信.

Example (from the project directory):
  python cruise_audio.py path.json -o field.wav --project .
Use the project's tools/study.py and the compiled game beside it.
No sounds are loaded, embedded or captured from outside the game.
"""
from argparse import ArgumentParser
from base64 import b64decode
import json
import math
from pathlib import Path
import sys
import wave

DEFAULTS = {'yaw':43., 'alt':31., 'span':161., 'lens':0., 'focus':0., 'hour':8.45}

def prepare(src):
    data = json.loads(src.read_text())
    duration = float(data['duration'])
    if not 0 < duration < 1200:
        raise ValueError('Expected duration in seconds')
    rows = []
    for i, r in enumerate(data['frames']):
        a = {**r, **r.get('camera', {})}
        t = float(r['t'])
        f = {k:float(a.get(k, data.get(k,default))) for k,default in DEFAULTS.items()}
        f.update({k:float(a[k]) for k in ['x','y','z','phase']})
        f.update(t=t, clock=float(r.get('clock',t+3.25)))
        if not all(map(math.isfinite, f.values())) or (rows and t <= rows[-1]['t']):
            raise ValueError(f'Invalid sample at row {i}')
        f.update(weather=r.get('weather',data.get('weather','clear')),
                 season=r.get('season',data.get('season','grass')))
        rows.append(f)
    if len(rows)<2 or rows[0]['t']>.001 or rows[-1]['t']<duration-.5:
        raise ValueError('Camera samples must span the entire sequence')
    # Reuse a single soft chime from the closing scene when the audience
    # passes under each tower. Leave enough space to hear the tail.
    cues = []
    for x,z,lo,hi in [(10.26,-1273,1.28,duration*.35),(-987,2235,duration*.65,duration-4.71)]:
        nearest = min(((math.hypot(r['x']-x,r['z']-z),r['t'])
                       for r in rows if lo <= r['t'] <= hi),default=(1e6,0))
        if nearest[0]<111:
            cues.append(nearest[1])
    return dict(duration=duration,rows=rows,cues=cues)

# The game exports printSound() via __STILL__. Feed native engine the
# moving camera in the same format as the old shot list. Keep the route
# phase distinct from wind/animal time. No scene rendering is needed.
PATCH = """
async ({duration,rows,cues,rate,step})=>{
  const g=window.garden, p=g.controller(), previous=g.film.prepare;
  p.release();
  let k=0,n=0,distances={};
  function probe(id,d,t,velocity){
    if(!(d>=0))throw Error('Invalid distance to '+id+' at '+t);
    if(!distances[id]||d<distances[id].meters)
      distances[id]={meters:d,t,velocity};
  }
  g.film.prepare=(t)=>{
    while(k+1<rows.length&&rows[k+1].t<=t) k++;
    const a=rows[k], b=rows[k+1]||a;
    const u=b===a?0:(t-a.t)/(b.t-a.t);
    const at=name=>a[name]+u*(b[name]-a[name]);
    p.environment({weather:a.weather,season:a.season,hour:at('hour')});
    p.prepare();
    const cam=g.cameraState;
    for(const key of ['x','y','z','span','focus','lens','alt'])cam[key]=at(key);
    const delta=((b.yaw-a.yaw+540)%360)-180;
    cam.yaw=a.yaw+delta*u;
    const phase=at('phase'),clock=at('clock');
    g.serviceTime=phase;
    if((n++%Math.max(1,Math.round(step/8)))===0){
      const {x,y,z}=cam;
      const distance=(a,b,c)=>Math.hypot(x-a,y+Math.min(18,cam.span*.093)-b,z-c);
      const {cars,lift}=g.service.at(phase,clock,g.cfg.wind);
      probe('cabin',distance(...lift.pose.local(0,2.11,0)),t,lift.speed);
      for(const c of cars){
        const m=c.pose.center;
        probe('car'+c.id,distance(m.x,m.y+1.85,m.z),t,c.speed)
      }
      probe('river',distance(29,785,-1349),t);
      probe('falls',distance(-223,918,-938),t);
      probe('brook',distance(-1208,1545,-482),t);
      probe('arch',distance(-860,1589,314),t);
      for(const c of g.herd)probe('cow',distance(c.x,c.y+1,c.z),t);
    }
    const bell=cues.find(q=>t>=q-.64&&t<q+1);
    return {phase,clock,shot:bell!==undefined?{id:'close',start:bell-.64}:{id:'cruise',start:0}};
  };
  try{
    window.tape=await g.printSound({start:0,end:duration,rate,step});
    return {...tape.info,duration,samples:rows.length,step,cues,distances};
  }finally{g.film.prepare=previous}
}"""

def render(args):
    sys.path.insert(0,str(args.project.resolve()/'tools'))
    from study import launch,load,sync_playwright
    spec=prepare(args.path)
    if args.no_bells:spec['cues']=[]
    opts=dict(**spec,rate=args.rate,step=args.step)
    with sync_playwright() as pw:
        browser=launch(pw,threads=1)
        try:
            page=load(browser,args.project/'index.html',w=320,h=180)
            print('Rendering',len(spec['rows']),'camera samples in',spec['duration'],'s',flush=True)
            stats=page.evaluate(PATCH, opts)
            if stats['peak']>=1 or not stats['rms']>0:raise ValueError(stats)
            print(json.dumps(stats,ensure_ascii=False,indent=2),flush=True)
            with wave.open(str(args.output),'wb') as f:
                f.setparams((2,2,args.rate,stats['n'],'NONE','not compressed'))
                for i in range(0,stats['n'],3*args.rate):
                    count=min(3*args.rate,stats['n']-i)
                    raw=b64decode(page.evaluate('([i,n])=>tape.read(i,n)',[i,count]))
                    if len(raw)!=count*4:raise ValueError('Incomplete channel data')
                    f.writeframesraw(raw)
            args.output.with_suffix('.stats.json').write_text(json.dumps(stats,indent=2)+'\n')
        finally:
            browser.close()
    with wave.open(str(args.output),'rb') as f:
        assert abs(f.getnframes()/args.rate-spec['duration'])<1/args.rate
        assert f.getnchannels()==2
    print('Written',args.output,flush=True)

if __name__=='__main__':
    p=ArgumentParser(description=__doc__)
    p.add_argument('path',type=Path)
    p.add_argument('-o','--output',type=Path,default=Path('field.wav'))
    p.add_argument('--project',type=Path,default=Path.cwd())
    p.add_argument('--rate',type=int,default=48000)
    p.add_argument('--step',type=int,default=24)
    p.add_argument('--no-bells',action='store_true')
    render(p.parse_args())
