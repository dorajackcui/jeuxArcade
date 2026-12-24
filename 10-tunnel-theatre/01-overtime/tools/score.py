"""Overtime Rag, for a slightly out-of-tune upright and the morning shift.
Run with Python 3 and NumPy. No instrument samples, sequencer or soundfonts.
"""
import sys
import wave
import numpy as np

rate = 48000
step = 2.75 / 16  # eight to the bar, two bars per station
mix = np.zeros((30 * rate, 2))
rng = np.random.default_rng(1927)
sin = np.sin
tau = np.pi * 2


def times(duration):
    return np.arange(round(duration * rate)) / rate


def put(at, sig, level, pan=0):
    start = round(at * rate)
    block = mix[start:start + len(sig)]
    block += sig[:len(block), None] * level * np.sqrt([1 - pan, 1 + pan])


def note(at, key, length, level, bass=False):
    # Twin unisons, stretched partials and a felt hammer. The damper leaves
    # a little resonance after the pianist lifts a finger.
    f = 440 * 2 ** ((key - 69) / 12)
    t = times(length + .29)
    phase = tau * f * t
    if bass:
        phase += .22 * (1 - np.exp(-55*t))
        signal = (sin(phase) + .48 * sin(2*phase) * np.exp(-4*t)
                  + .31 * sin(3*phase) * np.exp(-7*t) + .15*sin(5*phase)*np.exp(-17*t))
        signal *= np.exp(-3.1*t)
    else:
        signal = np.zeros_like(t)
        for n, amp in enumerate([1, .61, .29, .16, .11, .06, .035, .022], 1):
            p = phase * n * (1 + n*n*.000066)
            signal += amp * (sin(p) + .65*sin(p*1.0033)) / 1.65 * np.exp(
                -(1.55 + f / 510 + n*n*.43)*t)
    signal += .28 * sin(t * 1300) * np.exp(-88*t) + .065*rng.normal(size=len(t))*np.exp(-110*t)
    signal *= (1 - np.exp(-t * (280 if bass else 720))) * np.exp(-np.maximum(0, t-length)*24)
    put(at, signal, level, -.09 if bass else .013 * (key-62))


def tick(k):
    # Offbeats are a little late. Give the two hands independent timing.
    return 6.5 + step * (k + (.126 if k % 2 else 0)) + rng.uniform(-.005, .005)


def tap(at, amp, pitch=830):
    t = times(.12)
    hit = .47 * rng.normal(size=len(t)) * np.exp(-200*t)
    for ratio, strength in [(1, 1), (2.38, .44), (3.21, .16)]:
        hit += sin(tau*pitch*ratio*t)*strength*np.exp(-67*ratio*t)
    put(at, hit, amp, -.24)


def brush(at, duration, level, pan=0):
    t = times(duration)
    x = rng.normal(size=len(t))
    x = np.diff(np.convolve(x, np.hanning(14), 'same'), prepend=0)
    put(at, x * sin(np.pi*t/duration)**1.5 * (1+.35*sin(79*t)), level, pan)


# Opening flourish fans out with the bellows and tumbles back down.
brush(.16, 1.92, .029)
brush(2.19, 1.35, .034, .2)
brush(4.02, 1.33, .034, -.2)
for k, key, hold in [
    (-37,48,3),(-36,53,2),(-35,57,2),(-34,60,2),(-33,65,3),
    (-32,69,4),(-29,67,1),(-28,65,1),(-26,62,1),(-25,65,1),
    (-24,67,2),(-23,70,2),(-22,74,2),(-21,77,3),(-20,79,3),(-19,82,4),
    (-14,81,1),(-13,79,1),(-12,76,1),(-11,72,1),(-10,70,1),(-9,67,1),
    (-8,64,1),(-6,60,1),(-4,60,1),(-3,62,1),(-2,63,1),(-1,64,1)]:
    note(tick(k), key, hold*step, .28 if k%2 == 0 else .215)
for k, key in [(-37,41),(-32,36),(-26,43),(-18,38),(-14,36),(-8,43)]:
    note(tick(k), key, .47, .31, True)

# (Root, alternating bass, close voicing). F major, with a brief excursion
# into the minor subdominant when the request comes back stamped DENIED.
chords = {
    'F': (41,36,[57,60,65]), 'F6': (41,36,[57,62,65]),
    'F7': (41,36,[57,60,63]), 'Gm': (43,38,[58,62,65]),
    'C7': (36,43,[58,60,64]), 'D7': (38,33,[54,60,62]),
    'Bb': (34,41,[58,62,65]), 'Bbm': (34,41,[58,61,65]),
    'A7': (33,40,[55,61,64]), 'Dm': (38,33,[57,62,65]),
    'G7': (43,38,[55,59,65]), 'Fo': (45,40,[57,60,65])
}
changes = [
    'F F6 D7 D7', 'Gm Gm C7 C7', 'F F A7 A7', 'Dm Dm G7 C7',
    'F F F7 F7', 'Bb Bb Bb Bb', 'Bbm Bbm Fo D7', 'Gm C7 F C7'
]
# Right hand. Each pair is onset (eighths from cue) and note, optionally
# followed by duration and a harmonising lower voice.
tune = [
    [(0,65),(1,69),(3,72,2,65),(5,69),(6,72),(7,74,1.8),
     (9,72),(10,69),(11,66,1.7),(13,64),(14,66),(15,69)],
    [(0,67,2,62),(3,70,1.6),(5,74),(6,77),(7,76,2,70),
     (10,72),(11,70),(12,67,1.6),(14,64),(15,62)],
    [(0,60,2,57),(6,65),(7,69),(9,73,2,67),(11,76),(12,79,1.4),(14,76),(15,73)],
    [(0,74,1,65),(2,69),(3,65,1.6),(5,62),(6,60),(7,59,1.6),
     (9,62),(10,65),(11,67,1.5),(13,70),(14,69),(15,67)],
    [(0,65),(1,69),(3,72,2,65),(5,69),(6,72),(7,75,2,69),
     (10,72),(11,69),(12,67),(13,65),(14,63),(15,60)],
    [(0,62,1.8,58),(3,65,1.8),(5,70),(6,74),(7,77,2.4,70),
     (10,74),(11,70),(12,77,1.4,74),(14,82,1,77)],
    [(0,73,3,65),(5,72),(6,70),(7,69,2,65),(10,65),(11,62),
     (12,60,1.6,54),(14,62),(15,66)],
    [(0,67,1.7,62),(3,70),(4,72),(5,76),(6,79),(7,81,2,72),
     (10,77,1.6,69)]
]

for i, (bars, line) in enumerate(zip(changes, tune)):
    base = i * 16
    for j, name in enumerate(bars.split()):
        if (i == 2 and j == 1) or (i == 6 and j == 1) or (i == 7 and j == 3):
            continue
        k = base + 4*j
        root, fifth, keys = chords[name]
        note(tick(k), fifth if j%2 and name==bars.split()[j-1] else root, .31, .34, True)
        if (i,j) in [(2,0), (6,0)]:
            continue
        for key in keys:
            note(tick(k+2), key, .09, .119 + rng.uniform(-.01, .01))
        tap(tick(k+2), .09 if j%2 else .065, 905 if j%2 else 711)
        brush(tick(k+2)-.047, .11, .041, -.17)
        if i in (1,3,5):
            tap(tick(k+3), .042, 1210)
    for onset, key, *details in line:
        length = (details[0] if details else .78) * step
        at = tick(base + onset)
        note(at, key, length, (.274 if length < step else .322)*rng.uniform(.95,1.05))
        if len(details)>1:
            note(at+.004, details[1], length*.94, .154)


def bell(at, pitch, length, amp):
    t = times(length)
    y = np.zeros_like(t)
    for ratio, loudness in [(1,1),(1.014,.35),(2.36,.28),(3.04,.11)]:
        y += loudness * sin(tau * pitch * ratio * t) * np.exp(-t * ratio * 6.6 / length)
    put(at, y, amp, .16)


# Double gong, flapping mail, two coins, rubber stamp and the final clock.
for offset in [12.045, 12.54]:
    for j in range(7):
        bell(offset + j*.054, 930 if j%2 else 1060, .235, .119)
        tap(offset + j*.054, .066, 487)
for j in range(4):
    brush(14.75 + j*.158, .178, .073, .38-.21*j)
bell(20.27, 1175, .32, .114)
bell(20.43, 1397, .34, .092)
tap(22.944, .135, 463)
tap(23.005, .64, 154)
brush(22.98, .09, .21)
tap(23.099, .23, 338)
for at, pitch in [(27.853,606),(28.007,510),(28.184,651),(28.46,477)]:
    tap(at, .183, pitch)
tap(28.506, .54, 202)
tap(28.571, .31, 730)
bell(28.607, 1046.5, 1.33, .284)
note(28.504,41,.30,.32,True)
for key in (53,57,62,65):
    note(28.5+rng.uniform(0,.018),key,.135,.135)

# A small wooden room and mild tape compression. Keep the bell's entire tail.
dry = mix.copy()
for delay, strength in [(.017,.115),(.029,.093),(.044,.072),(.061,.053),(.082,.035),(.137,.021)]:
    d = round(delay * rate)
    mix[d:] += strength * dry[:-d,::-1]
for channel in range(2):
    mix[:,channel] = np.convolve(mix[:,channel], np.hanning(8)/3.5, 'same')
mix = np.tanh(mix*.88)
mix *= .565 / np.max(np.abs(mix))
mix[-2400:] *= np.linspace(1,0,2400)[:,None]
with wave.open(sys.argv[1] if len(sys.argv)>1 else '/private/tmp/overtime-score.wav', 'wb') as out:
    out.setparams((2,2,rate,0,'NONE','NONE'))
    out.writeframes((mix*32767).round().astype('<i2').tobytes())
