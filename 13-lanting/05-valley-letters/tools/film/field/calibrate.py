"""Measure EBU R128 and apply a constant gain without changing the mix's dynamics."""
from pathlib import Path
import argparse
import subprocess
import json
import math
import re
import wave

def sound(path,*args):
    return subprocess.run(['ffmpeg','-nostdin','-hide_banner','-threads','1','-filter_threads','1','-nostats','-i',str(path),*args],check=True,capture_output=True,text=True).stderr

def scan(path):
    details=sound(path,'-af','ebur128=peak=true:framelog=verbose','-f','null','-').split('Summary:')[-1]
    def read(key):
        return float(re.search(key+r':\s*([-0-9.]+)',details)[1])
    return dict(lufs=read('I'),lra=read('LRA'),peak=read('Peak'))

def info(path):
    with wave.open(str(path),'rb') as f:
        assert f.getnchannels()==2
        assert f.getsampwidth()==2
        return (f.getframerate(),f.getnframes())

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('source',type=Path)
    p.add_argument('-o','--output',type=Path,required=True)
    p.add_argument('--target',type=float,default=-21)
    p.add_argument('--peak',type=float,default=-2.3)
    a=p.parse_args()
    if a.source.resolve()==a.output.resolve():raise ValueError('Please use separate output path')
    before=scan(a.source)
    gain=round(min(a.target-before['lufs'],a.peak-before['peak']),2)
    print('Source levels',before,'gain',gain,flush=True)
    sound(a.source,'-af',f'volume={gain}dB:precision=double','-c:a','pcm_s16le','-y',str(a.output))
    after=scan(a.output)
    rate,n=info(a.source)
    assert info(a.output)==(rate,n)
    assert after['peak']<=a.peak+.11 and abs(after['lufs']-before['lufs']-gain)<.4,(before,gain,after)
    measurements=dict(duration=n/rate,sample_rate=rate,samples=n,channels=2,source=before,gain_db=gain,output=after)
    a.output.with_suffix('.levels.json').write_text(json.dumps(measurements,indent=2)+'\n')
    print('Output levels',after,'duration',n/rate,flush=True)

if __name__=='__main__':main()
