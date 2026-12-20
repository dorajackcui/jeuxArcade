"""Original ten-second sound design. Only generated oscillators, noise and impulses."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io.wavfile import write
from pathlib import Path
sr=48000
rng=np.random.default_rng(64)
out=np.zeros((sr*10,2))
tau=2*np.pi
def times(d):
    return np.arange(round(sr*d))/sr
def band(y,lo,hi):
    return sosfilt(butter(2,(lo,hi),btype='bandpass',fs=sr,output='sos'),y)
def air(t,lo,hi):
    y=band(rng.normal(size=len(t)),lo,hi)
    return y/np.std(y)
def gate(t,rise,decay):
    return (1-np.exp(-t/rise))*np.exp(-t/decay)*np.clip((t[-1]-t)/.012,0,1)
def osc(f):
    return np.sin(tau/sr*np.cumsum(f))
def put(sec,y,pan=0):
    i=round(sec*sr)
    n=min(len(out)-i,len(y))
    if n>0:out[i:i+n]+=np.outer(y[:n],np.sqrt([1-pan,1+pan]))
def chime(sec,f,amp,decay,pan=0,atk=.003):
    t=times(min(5,decay*6))
    s=np.zeros_like(t)
    for k,g in [(1,1),(2.003,.34),(3.013,.068),(4.13,.125),(6.57,.043)]:
        s+=g*gate(t,atk,decay/(k**.68))*np.sin(tau*f*k*t+.19*np.sin(t*18))
    put(sec,amp*s,pan)
def whump(sec,amp,f=56):
    t=times(1.37)
    put(sec,amp*(osc(f+109*np.exp(-t/.029)+13*np.exp(-t/.14))
                  +.07*air(t,50,176))*gate(t,.003,.24))
def tick(sec,amp,pan=0,k=1):
    t=times(.12)
    y=air(t,2300*k,8170*k)*gate(t,.00035,.004)
    y+=.46*air(t,405*k,1170*k)*gate(t,.0008,.017)
    for f,g in [(614,.45),(1638,.25),(4133,.22)]:
        y+=g*np.sin(tau*f*k*t)*gate(t,.00035,.016)
    put(sec,y*amp,pan)
def passby(start,d,vol,pan,base):
    t=times(d)
    u=t/d
    wind=air(t,base*1.1,base*3.7)*.16+air(t,base*.38,base*1.33)*.62
    wind+=.12*air(t,base*3.1,base*6.4)
    sig=(wind+.45*osc(base*(1.25-.9*u)))*np.sin(u*np.pi)**2.6
    put(start,sig*vol,pan)
# A quiet motor swell and a suspended chord, with space for the dry clicks.
t=times(10)
for k,f in enumerate([73.416,110,146.83,220,329.63,440,659.26]):
    env=(.7+.29*np.sin(3.4*t+k))*(.65+.35*np.cos((t-1)*1.92))
    env+=.68*np.exp(-((t-7.91)/1.15)**2)
    y=osc(f+.14*np.cos(4*t+k))+.51*osc(1.002*f+.34*np.sin(6*t))
    put(0,.051*y*env*(1-.1*k)*(1-np.exp(-t/.32)),.45*(-1)**k)
put(0,.012*air(t,135,410)*(1+.38*np.sin(t*4)))
whump(.016,.31,49)
for a,f,p in [(.57,880,-.36),(1.34,1108.73,.36),(1.94,1318.51,0)]:
    chime(a,f,.065,.36,p)
    tick(a,.087,p,1.12)
# Seven contacts, the deep snap and the spinning ring.
passby(1.86,.76,.12,-.15,440)
for k in range(7):
    tick(2.055+.073*k,.117+.013*k,(-1)**k*.58,.84+.063*k)
for a,amp,k in [(2.487,.25,.66),(2.545,.34,.88),(2.577,.57,.48),(2.612,.24,.73)]:
    tick(a,amp,0,k)
whump(2.564,.49,55)
chime(2.585,587.33,.138,.49,0)
passby(2.945,.49,.13,.1,530)
t=times(.93)
for k in [1,2.01,4.06]:
    put(3.07,.042*osc((190+685*(1-np.exp(-t*6)))*k)*np.sin(t/.93*np.pi)**1.6/k)
for k in range(12):
    tick(3.225+.036*k,.047,.66*np.sin(k*.63),1.52)
chime(3.443,1760,.064,.46,-.32)
# Aperture, saccades, star.
passby(3.62,.48,.126,-.2,680)
tick(3.897,.24,.2,.71)
for a,p in [(4.075,.47),(4.412,-.47),(4.765,0)]:
    tick(a,.19,p,1.02)
    tick(a+.026,.125,p,.73)
    chime(a,1174.66,.062,.12,p)
passby(4.58,.63,.14,0,890)
whump(4.98,.32,73.416)
for k,f in enumerate([880,1318.51,1760,2217.46]):
    chime(4.955+k*.046,f,.103-.013*k,.75,.46*(-1)**k)
passby(5.2,.68,.106,-.3,327)
tick(5.57,.17,0,.57)
# Cable movement and the delayed second opening of the wings.
for i in range(32):
    a=5.6+rng.uniform(0,1.72)
    tick(a,.042*rng.uniform(.5,1.4),rng.uniform(-.75,.75),rng.uniform(.83,1.76))
whump(5.62,.235,44)
chime(6.27,440,.065,.69,.05)
for p in [-.67,.67]:
    passby(6.48+.07*p,1.13,.099,p,340)
    passby(6.75-.06*p,.84,.082,p,1610)
    passby(7.58+.034*p,.52,.095,p,610)
    passby(8.27+.03*p,.38,.056,p,760)
    passby(9.01+.02*p,.58,.037,p,730)
whump(7.49,.34,55)
for k,f in enumerate([293.66,440,659.26,880,1174.66]):
    chime(7.60+.052*k,f,.127-.014*k,1.25,.51*(-1)**k,.016)
for p in [-.56,.56]:
    chime(7.817+p*.045,1318.51,.066,.85,p)
    chime(8.864+p*.052,1760,.043,.64,p)
chime(9.712,880,.051,.32)
# Early reflections and a short filtered stereo decay
dry=out.copy()
for channel in (0,1):
    t=times(1.74)
    ir=air(t,430,6800)*gate(t,.036,.38)
    ir[:round(.018*sr)]=0
    ir/=np.linalg.norm(ir)
    out[:,channel]+=.27*fftconvolve(dry[:,channel],ir)[:len(out)]
    for sec,g in [(.104,.114),(.309,.105),(.466,.078)]:
        n=round((sec+channel*.016)*sr)
        out[n:,channel]+=g*dry[:-n,1-channel]
out=np.tanh(out*1.78)
out*=np.clip((10-times(10))/.32,0,1)[:,None]
out*=np.clip(times(10)/.018,0,1)[:,None]
out*=.89/np.max(np.abs(out))
Path('.render').mkdir(exist_ok=True)
write('.render/score.wav',sr,(out*32767).astype(np.int16))
