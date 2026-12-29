"""Render the diegetic sound field without playing or recording desktop audio."""
from pathlib import Path
import argparse
import wave
import time
from base64 import b64decode
from study import launch, load, ROOT, sync_playwright


def render(output, project=ROOT/'index.html', start=0, end=None, rate=44100):
    output=Path(output)
    output.parent.mkdir(parents=True,exist_ok=True)
    init=time.monotonic()
    with sync_playwright() as pw:
        browser=launch(pw)
        page=load(browser,project)
        data=dict(start=start,rate=rate)
        if end is not None:data['end']=end
        print('Sound stage ready in',round(time.monotonic()-init,2),'s',flush=True)
        stats=page.evaluate('''async opts=>{
          window.tape=await window.garden.printSound(opts);return tape.info;
        }''',data)
        print('Rendered in',round(time.monotonic()-init,2),'s',stats,flush=True)
        with wave.open(str(output),'wb') as stream:
            stream.setnchannels(2)
            stream.setsampwidth(2)
            stream.setframerate(rate)
            for i in range(0,stats['n'],rate*3):
                count=min(rate*3,stats['n']-i)
                raw=page.evaluate('([i,n])=>tape.read(i,n)',[i,count])
                stream.writeframesraw(b64decode(raw))
        browser.close()
    print('Written',output,'in',round(time.monotonic()-init,2),'s',flush=True)


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('-o','--output',type=Path,required=True)
    p.add_argument('--start',type=float,default=0)
    p.add_argument('--end',type=float)
    p.add_argument('--rate',type=int,default=44100)
    p.add_argument('--project',type=Path,default=ROOT/'index.html')
    render(**vars(p.parse_args()))
