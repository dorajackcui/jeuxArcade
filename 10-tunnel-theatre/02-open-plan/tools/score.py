"""Window Seat, a 40-second hot jazz chart for the Open Plan tunnel book.
Render with python3 score.py path/to/score.wav. Requires only NumPy.
All notes, clacks, gongs and voices are synthesized here.
"""
from pathlib import Path
import sys
import wave
import numpy as np

rate = 48000
mix = np.zeros((40 * rate, 2))
rng = np.random.default_rng(1931)
pi = np.pi
sin, exp = np.sin, np.exp


def clock(seconds):
    return np.arange(round(seconds * rate)) / rate


def mix_in(at, signal, gain, pan=0):
    start = round(at * rate)
    if start < 0:
        signal = signal[-start:]
        start = 0
    block = mix[start:start + len(signal)]
    block += signal[:len(block), None] * gain * np.sqrt([1-pan, 1+pan])


def hz(midi):
    return 440 * 2**((midi-69)/12)


def noise(t, width):
    w = np.hanning(width)
    return np.convolve(rng.normal(size=len(t)), w / np.linalg.norm(w), 'same')


def breath(t, width=22):
    return np.diff(noise(t, width), prepend=0) * width / 4


def piano(at, n, hold, gain):
    t = clock(hold+.24)
    freq = hz(n)
    y = np.zeros_like(t)
    for h, amp in enumerate([.88, .56, .27, .23, .11, .08, .06, .033, .02], 1):
        # Two gently detuned strings. High partials go sharp and decay first.
        a = 2*pi*h*(1+.00009*h*h)*freq*t
        y += amp * exp(-t*(2.9+.23*h*h)) * (.53*sin(a) + .47*sin(a*1.0024))
    y += exp(-t*90)*(.30*noise(t, 32)+.14*sin(2*pi*147*t))
    y *= (1-exp(-t*1250))*exp(-38*np.maximum(t-hold, 0))
    mix_in(at, y, gain, -.30 + .009*(n-57))


def upright(at, n, hold=.195, gain=.295):
    t = clock(hold+.17)
    a = 2*pi*hz(n)*t + .26*(1-exp(-72*t))
    y = sin(a)+.56*sin(2*a)*exp(-t*4)+.28*sin(3*a)*exp(-7*t)
    y += .135*sin(4*a+.2)*exp(-t*15)+.09*sin(7*a)*exp(-t*21)
    y += (.26*noise(t, 41)+.30*sin(2*pi*126*t))*exp(-t*130)
    y *= (1-exp(-370*t))*exp(-4.8*t-48*np.maximum(t-hold, 0))
    mix_in(at, y, gain, -.055)


def horn(at, n, hold, gain, kind='reed', scoop=.17, fall=0):
    """Vary the tone with the breath envelope and the position of a plunger."""
    t = clock(hold+.074)
    attack = (1-exp(-180*t)) * (.9+.18*exp(-t*32))
    env = attack * exp(-53*np.maximum(0, t-hold))
    vib = sin(2*pi*rng.uniform(5,6.3)*t) * np.minimum(1, t*3.4)
    pitch = n + .13*vib + rng.uniform(-.03,.03) - scoop*exp(-36*t)
    pitch -= fall*np.minimum(1, np.maximum(0, (t-hold+.19)/.22))**2
    a = np.cumsum(2*pi/rate*hz(pitch))
    y = np.zeros_like(t)
    if kind == 'reed':
        # Chalumeau with quiet even harmonics. A small puff precedes the tone.
        for h, amp in enumerate([.94,.155,.45,.084,.185,.073,.085,.033,.029], 1):
            y += amp * sin(h*a-.21*h) * env**(.083*h) * exp(-((h*hz(n))/4450)**2)
        y += (.064*exp(-26*t)+.013)*breath(t, 24)
        pan = .235
    else:
        vowel = 790+600*sin(pi*np.minimum(1, t/(hold+.015)))
        for h in range(1, 13):
            formant = .72+1.36*exp(-((h*hz(n)-vowel)/440)**2)
            y += (.80/h**.96)*formant*sin(h*a)*env**(.14*h)*exp(-((h*hz(n))/3540)**2)
        y += (.056*exp(-48*t)+.012)*breath(t, 35)
        pan = -.22
    mix_in(at, y*env*(1+.04*vib), gain, pan)


def wood(at, gain, pitch=610, pan=.14):
    t = clock(.095)
    y = .50*breath(t,13)*exp(-193*t)
    for r, strength in [(1,1), (1.89,.54), (3.18,.40), (4.11,.14)]:
        y += strength*sin(2*pi*r*pitch*t)*exp(-87*t*r**.55)
    mix_in(at, y, gain, pan)


def swish(at, length, gain, pan=0, width=13):
    t = clock(length)
    y = breath(t,width)*sin(pi*t/length)**1.7
    mix_in(at, y, gain, pan)


def gong(at, pitch, length, gain, pan=.12):
    t = clock(length)
    y = np.zeros_like(t)
    for r, strength in ((1, .85),(1.013,.44),(2.38,.32),(3.71,.11)):
        y += strength*sin(2*pi*pitch*r*t)*exp(-t*r*5.4/length)
    mix_in(at, y, gain, pan)


def kit(at, beat, gain):
    t = clock(.166)
    # Feathered kick with wire brushes and a closing hi-hat.
    kick = sin(2*pi*65*t + 3.8*(1-exp(-74*t)))*exp(-29*t)
    mix_in(at, kick, gain * (.10 if beat%2 else .14))
    if beat%2:
        wire = (.55*breath(t,9)+.45*breath(t,25))*exp(-42*t)
        shell = .56*sin(2*pi*203*t)*exp(-38*t)
        mix_in(at, wire + shell, .105*gain, .23)
        swish(at-.047,.106,.028*gain,.23)
    ride = (.68*breath(t,9)+.32*breath(t,6))*exp(-t*25)
    mix_in(at, ride, .043*gain, -.18)
    if beat%2 and beat != 7:
        mix_in(at+.163, ride, .022*gain, -.18)


# 32 bars in B flat. Time is written in eighth notes with the second of
# each pair laid back. The web camera starts exactly on bar zero.
def beat(bar, eighth=0):
    return 6.5+bar+.125*(eighth+.255*(eighth%2))+rng.uniform(-.004,.004)


# Left hand and muted upper extensions. The clarinet and muted brass
# take turns on the lead. A second voice enters for the last chorus.
chords = {
  'B': (50,55,57,62), 'B6': (53,55,58,62), 'B7': (50,56,60,65),
  'G': (53,59,62,64), 'Gm': (53,58,62,65), 'D': (54,60,62,69),
  'Cm': (51,58,62,67), 'F': (51,57,60,67), 'Eb': (55,58,60,63),
  'Ed': (52,58,61,67), 'C': (52,58,62,67), 'A': (55,61,64,69),
  'Fm': (51,56,60,65), 'Dm': (53,57,60,65), 'Em': (55,58,62,64),
  'Ebm': (54,58,61,65), 'F9': (51,55,57,62)
}
# Chord per half bar, walking bass per beat.
changes = [
 ('B6','B6',34,38,41,42), ('G','G',43,41,38,37),
 ('Cm','Cm',36,39,43,42), ('F','F9',41,39,36,35),
 ('B','B7',34,38,41,40), ('Eb','Ed',39,43,40,37),
 ('B6','G',34,41,43,37), ('Cm','F',36,43,41,35),
 ('B6','B6',34,38,41,42), ('G','G',43,38,35,37),
 ('Cm','Cm',36,39,43,42), ('F','F9',41,43,45,47),
 ('Fm','B7',41,36,34,38), ('Eb','Ebm',39,46,42,40),
 ('B','F9',38,36,41,33), ('B6','B6',34,41,38,37),
 ('D','D',38,42,45,43), ('D','D',42,40,38,44),
 ('G','G',43,38,35,34), ('G','G',35,38,41,37),
 ('C','C',36,40,43,46), ('C','C',48,46,43,42),
 ('F','F',41,36,33,36), ('F9','F9',41,39,36,35),
 ('B6','B6',34,38,41,42), ('G','G',43,38,35,37),
 ('Cm','Cm',36,39,43,42), ('F','F9',41,48,45,41),
 ('B','B7',34,41,44,40), ('Eb','Ed',39,43,40,37),
 ('B6','G',34,38,43,35), ('Cm','F',36,43,41,33)
]

# Melody cells are (onset, pitch[, duration in eighths, harmony]).
a = [(0,74,1.5),(2,70),(3,67,1.8),(6,65),(7,67)]
b = [(0,71,1.5),(3,74),(4,77,1.75),(7,76)]
c = [(0,75,1.45),(3,72),(4,67),(5,70,1.3),(7,72)]
tune = [
 a, b, c, [(0,69,2),(3,65),(4,63),(6,60),(7,61)],
 [(0,62,1.5),(2,65),(3,68,2),(6,70),(7,72)],
 [(0,74),(1,75,1.6),(4,73,1.8),(7,70)],
 [(0,67,1.4),(2,65),(3,62),(4,59,2.2)],
 [(0,60),(1,63),(2,67),(3,70,1.7),(6,69),(7,72)],
 [(0,74,1.1),(6,65),(7,67)], b,
 [(0,75,1.7),(2,74),(3,72,1.8),(6,67),(7,63)],
 [(0,60,1.5),(3,63),(4,65,2.7)],
 [(0,68,1.6),(3,72),(4,74),(5,77,1.5),(7,74)],
 [(0,75,2.5),(4,73,1.8),(6,70),(7,66)],
 [(0,65),(1,67),(2,70),(3,74,1.6),(6,72),(7,69)],
 [(0,70,2.8)],
 [(0,66,1.4),(3,69),(4,72,1.8),(7,76)],
 [(0,74,3.5),(5,69),(6,66),(7,62)],
 [(0,59,1.6),(3,62),(4,65,1.8),(7,69)],
 [(0,67,3.7),(6,62),(7,59)],
 [(0,60,1.6),(3,64),(4,67,1.8),(7,70)],
 [(0,74,2.1),(3,72),(4,70),(5,67,1.6),(7,64)],
 [(0,65,1.5),(2,69),(3,72,1.65),(6,75),(7,74)],
 [(0,72,1.2),(2,69,1.3),(4,65,1.25),(6,60),(7,61)],
 [(0,74,1.5,65),(2,70,.7,62),(3,67,1.8,58),(6,65),(7,67)],
 [(0,71,1.5,62),(3,74),(4,77,1.75,71),(7,76)], c,
 [(0,69,1.8),(3,72),(4,75,1.6),(7,72)],
 [(0,74,1.55,65),(2,70),(3,68,1.9,62),(6,65),(7,68)],
 [(0,67,1.8,63),(3,70),(4,73,1.8,67),(7,76)],
 [(0,77,1.5,74),(2,74),(3,70,1.5),(5,71),(6,69),(7,67)],
 [(0,63,1.3),(2,60),(3,57,1.55)]
]


def comp(at, name, gain=.088, hold=.091):
    for i,n in enumerate(chords[name]):
        piano(at+.0025*i, n, hold, gain*rng.uniform(.87,1.10))


# Let the cover open to an ascending piano run, with an answering growl.
for t,d,p in [(.10,1.8,-.10),(2.22,1.32,.27),(4.03,1.28,-.27)]:
    swish(t,d,.026,p,32)
for k,n in enumerate([46,50,53,55,58,62,65,67,70,74,77,79]):
    piano(beat(-6.5,k), n, .31, .205)
for j,n in enumerate([34,41,39,40,41,36]):
    upright(beat(-6.5+j), n, .42)
for k,n,d in [(0,77,2.7),(3,74,1.6),(5,70,1.2),(7,67,2.6),
              (12,63,1.4),(14,67,1.6),(16,70,2.4),(19,73,2.8),
              (23,76,1.4),(24,75,3.8),(28,72,1.7),(30,69,1.7)]:
    horn(beat(-5,k),n-12,d*.125,.24,'brass',.63,1.6 if k==24 else 0)
for j,name in enumerate(['B6','B7','Eb','Ed','F9']):
    comp(beat(-6+j,2),name,.103,.22)
    comp(beat(-6+j,6),name,.078)
    wood(beat(-6+j,6),.083,450)
for k,n in enumerate([60,63,65,67,69,72]):
    piano(beat(-1,k+2),n,.124,.205)
    wood(beat(-1,k+2),.075,432+45*k)

for bar, (first,second,*bass) in enumerate(changes):
    for j,n in enumerate(bass):
        if ((bar in (8,15) and j>0) or (bar==31 and j>1)):
            continue
        at = beat(bar,2*j)
        if bar==23 and j%2:
            wood(at,.22,370)
            continue
        upright(at,n,rng.uniform(.167,.209),rng.uniform(.266,.318))
        kit(at,j,.80 if 16<=bar<20 else 1.0)
        chord=first if j<2 else second
        if j%2:
            comp(at+.006,chord,.092 if j==1 else .08)
        elif bar%4==2 or j==0 and bar%4==0:
            piano(at,n+12,.137,.117)
        if j==2 and bar%4==1:
            comp(beat(bar,5),chord,.064,.07)
    if bar in (3,7,11,19,27):
        swish(beat(bar,6)-.05,.258,.048,.33)
    for k,n,*opts in tune[bar]:
        hold = (opts[0] if opts else (.69 if k%2 else .94))*.125
        at = beat(bar,k)
        peak = (.203 if hold<.16 else .237)*rng.uniform(.94,1.06)
        if 4<=bar<8 or 16<=bar<20:
            horn(at,n-12 if bar>=16 else n,hold,peak,'brass',
                 .86 if k==0 else .18, 1.7 if bar==19 and k==0 else 0)
        elif 12<=bar<16:
            piano(at,n,hold+.047,.244)
            piano(at+.012,n-12,hold,.141)
        else:
            horn(at,n,hold,peak,'reed',.6 if k==0 else .16)
        if len(opts)>1:
            horn(at+.007,opts[1],hold*.92,.145,'brass')

# Offices in counterpoint. A sorter, two telephone gongs, a cash drawer,
# pencil strokes, dishes, a gavel and the last line of a stenographer.
for k in range(5):
    swish(10.46+.155*k,.146,.042,.3-.14*k,22)
    wood(10.54+.155*k,.095,400+42*k)
for start in (14.66,15.00):
    for k in range(5):
        gong(start+.043*k,930 if k%2 else 1038,.209,.110,-.14)
        wood(start+.043*k,.073,388)
wood(18.48,.23,210)
gong(18.54,1174,.52,.176)
gong(18.71,1397,.35,.104)
for k,n in enumerate([58,62,65,67,70]):
    piano(beat(15,k+3),n,.091,.169)
    wood(beat(15,k+3),.128,432+45*k)
for k in range(5):
    swish(22.49+.173*k,.139,.042,.36,17)
for k in range(3):
    gong(26.41+.146*k,[787,1176,932][k],.22,.094,-.30)
    wood(26.42+.146*k,.079,636)
wood(30.51,.33,189)
wood(30.58,.142,356)
for j in range(12):
    wood(34.6+.128*j+rng.uniform(-.016,.016),.13,rng.uniform(508,775),.17)
gong(36.23,1175,.45,.108)
swish(36.28,.22,.055)
wood(36.47,.18,229)

# A lazy downwards meow and a little B-flat sixth, just as the boss wakes.
t = clock(1.012)
pitch = np.interp(t,[0,.085,.177,.305,.474,.714,1.02],
                  [351,505,559,547,448,319,293])
a = np.cumsum(2*pi/rate*pitch*(1+.008*sin(2*pi*7*t)))
y = np.zeros_like(t)
for h in range(1,9):
    formant = 1050+290*sin(2*pi*t)
    tone = .24+.9*exp(-((h*pitch-formant)/563)**2)
    y += tone/h**.65*sin(h*a)
y += .021*breath(t,19)
mix_in(38.535,y*(1-exp(-22*t))*exp(-4*np.maximum(0,t-.34)),.305,.09)
upright(38.50,34,.28,.34)
comp(38.50,'B6',.137,.14)
wood(38.50,.29,221)
for n in [46,53,58,62,67,70]:
    piano(39.53+rng.uniform(0,.022),n,.151,.123)
upright(39.53,34,.18)
wood(39.52,.183,423)

# A short room tail with reflections from the opposite wall.
dry = mix.copy()
for delay,strength in [(.011,.102),(.023,.086),(.038,.068),(.063,.049),
                       (.089,.036),(.117,.027),(.148,.019),(.202,.014)]:
    k = round(delay*rate)
    mix[k:] += strength*dry[:-k,::-1]
mix = np.tanh(mix*.93)
mix *= .67 / np.abs(mix).max()
mix[-3600:] *= np.linspace(1,0,3600)[:,None]
out = Path(sys.argv[1]) if len(sys.argv)>1 else Path('open-score.wav')
with wave.open(str(out),'wb') as f:
    f.setparams((2,2,rate,0,'NONE','NONE'))
    f.writeframes((mix*32767).round().astype('<i2').tobytes())
