"""Original ten-second sound design. Only generated oscillators, noise and impulses."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io.wavfile import write
from pathlib import Path
sr=48000
rng=np.random.default_rng(782)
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
def underwater(s,f,v,p):
    t=times(.305)
    bend=f*(1-.63*np.exp(-t/.028)+.39*t)
    y=osc(bend)+.18*osc(2.03*bend)+.25*air(t,240,990)*np.exp(-t/.01)
    put(s,v*gate(t,.004,.047)*y,p)
def swell(at,d,f,w,pan):
    t=times(d)
    env=np.sin(np.pi*t/d)**1.54
    y=osc(f*(1+.0025*np.sin(6*t)))+.78*osc(f*(.998+.0011*np.sin(11*t)))
    y+=.29*osc(f*1.9997+.38*np.sin(1.4*t))+.17*osc(f*3.001+.6*np.sin(3*t))
    put(at,w*env*y,pan)
def shuttle(s,d,v):
    t=times(d)
    k=t/d
    vco=1+6*(1-np.exp(-6*k))*(1-k**6)+.28*np.sin(39*t)
    tone=.6*osc(202*vco)+.19*osc(451*vco)+.16*osc(687*vco)
    envelope=np.sin(np.pi*k)**.67
    put(s,v*(tone+.21*air(t,3200,6400))*envelope,-.32)
    put(s+.039,v*(.47*osc(191*vco)+.13*air(t,1620,4814))*envelope,.38)
    for i in range(13):
        tick(s+d*(.14+.79*(i/13)**.73),.033,(-1)**i*.64,1.3)
def pads(at,d,notes,v):
    for j,n in enumerate(notes):
        swell(at+.022*j,d,2**((n-69)/12)*440,v/(1+.41*j),.61*(-1)**j)
def note(s,m,v,tail,pan):
    chime(s,440*2**((m-69)/12.),v,tail,pan,.008)
# Low motor, two slightly offset playback heads and hiss across the stereo image.
tt=times(10)
for i in [-1,1]:
    rumble=air(tt,48,140)+.31*air(tt,203,453)
    hiss=air(tt,3900,9750)
    put(0,.017*(.48+.28*np.cos(4*tt))*rumble+.0035*hiss*np.clip(6.7-tt,0,1),i*.92)
pads(0,3.17,[38,57,65,76],.079)
pads(2.41,2.54,[34,53,60,69],.063)
pads(4.37,2.51,[36,55,62,71],.073)
pads(5.95,4.83,[31,50,58,65,69,74],.066)
pads(7.65,2.55,[38,57,65,72,76],.05)
# Fragments hover. First motif becomes the rewind squeal.
whump(.004,.31,49)
for i,n in enumerate([76,81,84,88]):
    s=.24+i*.477
    note(s,n,.066/(1+.12*i),.62,.41*(-1)**i)
    tick(s,.044,.33*(-1)**i,1.26)
    note(s+.231,n-12,.021,.36,-.46*(-1)**i)
for k in range(5):tick(1.824+k*.058,.067,-.22,.73+k*.075)
passby(1.875,.71,.187,-.28,385)
passby(2.07,.49,.089,.41,941)
for i in range(7):tick(2.16+i*.054,.126,.55*(-1)**i,.65+.12*i)
# Lock, press and reverse. The two triangles light one after the other.
for s,k,v in [(2.436,.79,.19),(2.493,.58,.29),(2.52,.75,.44),(2.563,1.16,.21),(2.769,1.41,.22)]:
    tick(s,v,0,k)
whump(2.504,.52,55)
note(2.531,81,.118,.36,.12)
shuttle(2.715,.831,.108)
passby(2.714,.46,.132,.12,597)
for s,n,p in [(3.084,88,-.5),(3.245,83,.5)]:
    tick(s,.21,p,.82)
    note(s,n,.073,.135,p)
passby(3.19,.48,.151,-.51,414)
whump(3.581,.29,72)
# Tail flicks and three bubbles.
for i in range(2):
    passby(3.54+i*.434,.33,.103,.46,664)
for s,f,v in [(3.845,654,.198),(4.032,987,.171),(4.158,1318,.136)]:
    underwater(s,f,v,-.48)
passby(4.31,.501,.147,-.12,867)
for k in range(5):
    tick(4.526+k*.046,.123,(-1)**k*.36,.98+k*.12)
note(4.717,86,.083,.57,.4)
# The line pulls taut, the shaft locks, then eight ribs snap outwards.
passby(4.905,.403,.131,.23,543)
shuttle(4.995,.262,.047)
for s,k in [(5.204,.87),(5.248,.56),(5.29,1.32),(5.593,.97),(5.636,.69)]:
    tick(s,.209,-.1,k)
note(5.594,93,.065,.31,-.13)
passby(5.592,.54,.24,.05,343)
for j in range(8): tick(5.74+j*.03,.115,(-1)**j*.75,1.3-.061*j)
whump(5.946,.457,49)
for i,n in enumerate([62,69,74,79,83]):
    note(5.936+.037*i,n,.088-.006*i,.68,.59*(-1)**i)
# Damped clicks dissolve into a reverse glass chord and water.
for i in range(14):tick(6.35+.046*i,.077-.003*i,.54*np.sin(i),.7+.09*np.sin(i))
for i in range(28):
    s=6.47+2.87*rng.random()
    underwater(s,304+1320*rng.random(),.019+.035*rng.random(),rng.uniform(-.88,.88))
for p in [-.56,.56]:
    passby(6.386,.985,.178,p,198+p*52)
    passby(6.57,.911,.041,p,1630)
for i,m in enumerate([57,62,69,72,76,81,84,88]):
    t=times(.96)
    w=440*2**((m-69)/12)
    put(6.33+.033*i,.039*np.sin(tau*w*t)*gate(t,.042,.189)[::-1],(-1)**i*.55)
for i,n in enumerate([55,62,69,70,77,81,86]):
    note(7.255+.064*i,n,.089-.004*i,1.15,.52*(-1)**i)
for s,v in [(7.295,.379),(8.48,.259),(9.58,.161)]:
    whump(s,v,49)
    passby(s-.18,.615,.102,0,228)
for s,n,p in [(7.819,88,.5),(8.151,86,-.48),(8.52,81,.55),(8.919,76,-.3),(9.28,81,.23)]:
    note(s,n,.054,.61,p)
tick(9.747,.174,.1,1.28)
note(9.756,88,.085,.27,.03)
# A short synthetic stereo reverb and hard stop with the image.
dry=out.copy()
for channel in [0,1]:
    t=times(1.88)
    ir=air(t,230,4630)*gate(t,.051,.46)
    ir[:round(.021*sr)]=0
    ir/=np.linalg.norm(ir)
    out[:,channel]+=.32*fftconvolve(dry[:,channel],ir)[:len(out)]
    for sec,g in [(.124,.11),(.261,.081),(.491,.061)]:
        n=round((sec+channel*.018)*sr)
        out[n:,channel]+=g*dry[:-n,1-channel]
out=np.tanh(out*1.84)
out*=np.clip((9.989-tt)/.134,0,1)[:,None]
out*=np.clip(tt/.012,0,1)[:,None]
out*=.84/np.max(np.abs(out))
Path('.render').mkdir(exist_ok=True)
write('.render/score.wav',sr,(out*32767).astype(np.int16))
