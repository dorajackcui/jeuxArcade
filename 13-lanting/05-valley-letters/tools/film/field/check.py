"""Inspect a long stereo wave for clipping, clicks and missing segments."""
import sys
from pathlib import Path
import wave
import numpy as np

def analyze(src):
    with wave.open(str(src),'rb') as f:
        rate,n=f.getframerate(),f.getnframes()
        assert f.getsampwidth()==2 and f.getnchannels()==2
        levels=[]
        changes=[]
        rms=lambda v:np.mean(v*v)**.5
        peak=lambda v:np.max(np.abs(v))
        db=lambda v:20*np.log10(max(1e-12,v))
        start=np.zeros(2,dtype='float32')
        while f.tell()<n:
            sec=f.tell()/rate
            block=np.frombuffer(f.readframes(rate),dtype='<i2').astype('float32').reshape(-1,2)/32768
            levels.append((sec,db(rms(block)),db(peak(block)),db(rms(block[:,0]-block[:,1]))))
            delta=np.diff(block,axis=0,prepend=start.reshape(1,2))
            changes.append((db(peak(delta)),sec+np.argmax(np.abs(delta))//2/rate))
            start=block[-1]
        arr=np.array(levels)
        assert np.all(arr[:,2]<0)
        print(n/rate,'s',n,'frames')
        for i in range(0,len(arr),18):
            seg=arr[i:i+18,1:]
            print(f"{i:3d}-{i+len(seg):3d} | min {min(seg[:,0]):.1f} mean {np.mean(seg[:,0]):.1f} dB | peak {max(seg[:,1]):.1f} | side {np.mean(seg[:,2]):.1f}")
        print('Largest sample deltas:',[(round(d,3),round(t,5)) for d,t in sorted(changes,reverse=True)[:5]])
        print('Lowest level seconds:',sorted(levels,key=lambda x:x[1])[:4])

if __name__=='__main__':
    analyze(sys.argv[1])
