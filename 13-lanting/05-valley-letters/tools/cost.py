"""Sample CPU submission and graphics readback separately, including cuts.
These are deliberately synchronized frames, never a GPU frame rate claim.
"""
import argparse
import json
from pathlib import Path
from statistics import median
from study import launch, load, sync_playwright, ROOT

TRACKS=['source','horizon','out','trestle','rain','fold','arrival','handover','village','windows']

def sample(page,names,repeat):
    summary=[]
    for shot in names:
        costs=page.evaluate("""async ([name,repeat])=>{
          const g=garden;
          const gl=g.renderer.getContext();
          const pixel=new Uint8Array(4);
          const track=g.film.track;
          const pose=track.find(q=>q.id===name);
          if(!pose)throw Error('Unknown shot '+name);
          const mid=(pose.start+pose.end)*.5;
          const timer=()=>performance.now();
          let part={};
          const keys=Object.keys(g.duration);
          const first=keys.indexOf('villageCore');
          const names=keys.slice(first).filter(s=>s!=='settle');
          const functions=g.systems.map(sys=>sys.draw);
          const tally=(k,dt)=>part[k]=(part[k]||0)+dt;
          const hook=(fn,title,bind)=>function(...args){
            const start=timer();
            const result=fn.apply(bind,args);
            tally(title,timer()-start);
            return result;
          };
          for(const [i,sys] of g.systems.entries())sys.draw=hook(sys.draw,names[i],sys);
          const render=g.renderer.render;
          g.renderer.render=hook(render,'submit',g.renderer);
          const totals=[];
          try{
            for(let i=0;i<=repeat;i++){
              part={};
              const begin=timer();
              g.film.draw(mid+i/24);
              const sent=timer();
              gl.readPixels(2,2,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
              const end=timer();
              if(gl.isContextLost()||gl.getError())throw Error('WebGL failure');
              const {calls,triangles,geometries}=g.stats;
              totals.push({cpu:sent-begin,readback:end-sent,calls,triangles,geometries,part});
              await new Promise(resolve=>requestAnimationFrame(resolve));
            }
          }finally{
            for(const [i,sys] of g.systems.entries())sys.draw=functions[i];
            g.renderer.render=render;
          }
          return totals;
        }""",[shot,repeat])
        typical=costs[1:]
        rows=sorted(((round(median(a['part'][k] for a in typical),2),k)
                     for k in typical[0]['part']),reverse=True)[:4]
        print(shot,'first CPU',round(costs[0]['cpu'],1),'median CPU',
              round(median(a['cpu'] for a in typical),1),'median readback',
              round(median(a['readback'] for a in typical),1),rows,flush=True)
        summary.append(dict(id=shot,frames=costs))
    return summary


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('-o','--out',type=Path,required=True)
    parser.add_argument('--size',default='768x432')
    parser.add_argument('--tracks',default=','.join(TRACKS))
    parser.add_argument('--detail',type=float,default=1)
    parser.add_argument('--repeat',type=int,default=6)
    parser.add_argument('--threads',type=int,default=3)
    parser.add_argument('--hardware',action='store_true')
    parser.add_argument('--project',type=Path,default=ROOT/'index.html')
    args=parser.parse_args()
    with sync_playwright() as pw:
        b=launch(pw,not args.hardware,args.threads)
        page=load(b,args.project)
        w,h=map(int,args.size.split('x'))
        init=page.evaluate('([w,h,d])=>{garden.setFrameSize(w,h);garden.cfg.detail=d;return garden.duration}',
                           [w,h,args.detail])
        frames=sample(page,args.tracks.split(','),args.repeat)
        args.out.parent.mkdir(parents=True,exist_ok=True)
        args.out.write_text(json.dumps(dict(host='hardware requested' if args.hardware else 'software',
          chromium=b.version,size=args.size,detail=args.detail,init=init,samples=frames),indent=2))
        b.close()
