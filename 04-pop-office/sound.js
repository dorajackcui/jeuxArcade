// All clips are embedded PCM. Prepare the graph and sample buffers before
// input, but only request playback from a user gesture.
function makePopSound() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  const layers = {
    //           snap rate, level, second sample, level, rate, low thump
    classic:  [ .98, .99, 'cork', .21, .79, .23],
    peek:     [1.01, .99, 'cork', .20, .83, .20],
    giant:    [ .74, .97, 'cork', .49, .60, .45],
    mini:     [1.15, .85, 'cork', .15,1.13, .13],
    jelly:    [ .89, .73, 'drop', .48, .81, .15],
    gold:     [1.02, .88, 'drop', .30,1.06, .14],
    overtime: [ .97, .94, 'cup',  .30, .86, .24]
  };
  const buffers = new Map();
  const snaps = Object.keys(popRecordings).filter(id => id.startsWith('snap'));
  const active = new Set();
  let context, output, lastSnap, lastAccent = -1, tail = 0, lastHit = -1, film = 0;
  let bag = [];

  function prepare() {
    if (!Audio || context) return;
    // Some browsers require the constructor itself to run in a gesture.
    // In that case prime() retries on the first press.
    try { context = new Audio({latencyHint:'interactive'}); } catch { return; }
    // Leave room for overlapping hits when several bubbles pop on one frame.
    output = context.createDynamicsCompressor();
    output.threshold.value = -5;
    output.ratio.value = 12;
    output.knee.value = 4;
    output.attack.value = .001;
    output.release.value = .065;
    const master = context.createGain();
    master.gain.value = .77;
    output.connect(master).connect(context.destination);

    for (const [id, data] of Object.entries(popRecordings)) {
      const bytes = atob(data);
      const clip = context.createBuffer(1, bytes.length / 2, 44100);
      const pcm = clip.getChannelData(0);
      for (let i = 0; i < pcm.length; i++) {
        const sample = bytes.charCodeAt(2*i) | (bytes.charCodeAt(2*i+1) << 8);
        pcm[i] = (sample << 16 >> 16) / 32768;
      }
      buffers.set(id, clip);
    }
  }

  function prime() {
    if (!context) prepare();
    if (context?.state === 'suspended' || context?.state === 'interrupted') {
      // Sources can be scheduled immediately on the paused audio clock.
      // A later trusted event can resume it without replaying the same hit.
      context.resume().catch(() => {});
    }
  }

  function nextSnap() {
    if (!bag.length) {
      bag = snaps.slice();
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
      if (bag.at(-1) === lastSnap) [bag[0], bag[bag.length-1]] = [lastSnap, bag[0]];
    }
    lastSnap = bag.pop();
    return lastSnap;
  }

  function playClip(id, when, level, rate = 1, pan = 0) {
    const source = context.createBufferSource();
    source.buffer = buffers.get(id);
    source.playbackRate.value = rate;
    const gain = context.createGain();
    gain.gain.value = level;
    source.connect(gain);
    if (pan && context.createStereoPanner) {
      const stereo = context.createStereoPanner();
      stereo.pan.value = pan;
      gain.connect(stereo).connect(output);
    } else gain.connect(output);
    active.add(source);
    source.onended = () => active.delete(source);
    source.start(when);
  }

  function play(streak, bonus, complete, type = 'classic', pan = 0) {
    if (!context) return;
    const now = context.currentTime;
    const when = Math.max(now, tail);
    const [speed, level, body, weight, pitch, bass] = layers[type];
    const lift = 1 + Math.min(streak-1,30)*.004;
    const rate = lift * (.937 + Math.random()*.126);
    // Keep individual cracks audible within a wave. Never queue a long
    // backlog behind the finger when a drag crosses many rows at once.
    if (when - now < .060) {
      const gap = when-lastHit;
      const headroom = 1 - Math.min(.4, (when-now)*6);
      const rapid = Math.min(1, gap / .092);
      playClip(nextSnap(), when, level*headroom, speed*rate, pan);
      playClip(body, when+.002, weight*headroom*(.26+.74*rapid), pitch*rate, pan);
      playClip('thud', when+.001, bass*headroom*rapid, type==='giant' ? .89 : 1.2, pan);
      if (type === 'jelly') playClip('plip',when+.012,.24*headroom*rapid,.88*rate,pan);
      if (gap > .14) {
        playClip('film'+film,when+.007,type==='giant' ? .16 : .098,rate,pan);
        film = (film+1)%3;
      }
      lastHit = when;
      tail = when + (type === 'giant' ? .031 : .017) + Math.random()*.009;
    }
    if (complete) {
      playClip('clear',when+.068,.29,1);
    } else if (streak === 30) {
      playClip('can',when+.012,.33,.97,.44);
    } else if (streak === 10 || streak === 50) {
      playClip('glass',when+.02,.32,1.12);
      playClip('glass',when+.094,.28,streak === 10 ? 1.4 : 1.68);
    } else if (bonus && when-lastAccent > .11) {
      lastAccent = when;
      playClip(bonus === 'bolt' ? 'cup' : 'glass',when+.014,.37,1.1*lift,pan);
    }
  }

  function mute() {
    for (const source of active) source.stop(context.currentTime);
    active.clear();
    tail = 0;
    lastAccent = lastHit = -1;
  }

  function change() {
    prime();
    if (!context) return;
    mute();
    playClip('flick',context.currentTime,.45,1.13);
  }

  function tap() {
    prime();
    if (!context) return;
    const now = context.currentTime;
    playClip(nextSnap(),now,.50,1.10);
    playClip('drop',now+.003,.26,.94);
  }
  return {prepare, prime, play, mute, change, tap};
}
