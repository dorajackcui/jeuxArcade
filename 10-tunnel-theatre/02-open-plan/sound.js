// The book is silent until enable(true) is called from a user gesture.
(() => {
  'use strict';
  let context, clips, rustle;
  const rate = 24000;
  const noise = () => Math.random() * 2 - 1;

  function bake(seconds, sample) {
    const clip = context.createBuffer(1, Math.ceil(rate * seconds), rate);
    const data = clip.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = sample(i / rate);
    return clip;
  }

  // Short impacts excite several resonances in the casing and bell.
  function mode(t, hz, decay) {
    return t > 0 ? Math.sin(2 * Math.PI * hz * t) * Math.exp(-t / decay) : 0;
  }

  function knock(t, pitch) {
    if (t < 0 || t > .12) return 0;
    return .36 * mode(t, pitch, .016) + .22 * mode(t, pitch * 2.71, .007)
      + .38 * noise() * Math.exp(-t / .003);
  }

  function makeClips() {
    let soft = 0, body = 0, crease = 0, next = 0;
    return {
      click: bake(.15, t => knock(t, 710) + .58 * knock(t - .024, 432)),
      punch: bake(1.05, t => {
        const bell = t - .093;
        return .38 * knock(t, 807) + knock(t - .057, 168) + .48 * knock(t - .074, 376)
          + .32 * knock(t - .157, 552) + .25 * mode(bell, 1190, .155)
          + .105 * mode(bell, 1202, .11) + .09 * mode(bell, 2757, .065)
          + .06 * mode(bell, 4085, .036);
      }),
      // Band-limited friction with irregular, much shorter fibre snaps.
      paper: bake(1.6, t => {
        if (t >= next) {
          crease = .18 + Math.random() ** 2 * .82;
          next = t + .009 + .069 * Math.random();
        }
        crease *= .994;
        const n = noise();
        soft += .65 * (n - soft);
        body += .16 * (soft - body);
        return ((soft - body) * (.23 + .09 * Math.sin(34 * t) + .07 * Math.sin(73 * t))
          + (n - body) * crease * .58) * Math.min(1, t * 160, (1.6 - t) * 160);
      })
    };
  }

  function enable(on) {
    if (!on) {
      context?.close();
      context = rustle = null;
      return;
    }
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    context ??= new Audio();
    if (context.state !== 'running') context.resume().catch(() => {});
    clips ??= makeClips();
  }

  function play(name, volume) {
    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = clips[name];
    source.loop = name === 'paper';
    gain.gain.value = volume;
    source.connect(gain).connect(context.destination);
    source.start(0, source.loop ? Math.random() * source.buffer.duration : 0);
    return { source, level: gain.gain };
  }

  function paper(speed) {
    if (!context) return;
    const t = context.currentTime;
    const amount = Math.sqrt(Math.max(0, Math.min(1, speed || 0)));
    if (!amount && (!rustle || rustle.fading)) return;
    if (rustle && t >= rustle.end) rustle = null;
    if (!rustle && !amount) return;
    rustle ??= play('paper', 0);
    const { source, level } = rustle;
    level.cancelScheduledValues(t);
    level.setTargetAtTime(.28 * amount, t, .014);
    if (amount) {
      source.playbackRate.setTargetAtTime(.68 + .55 * amount, t, .035);
      level.setTargetAtTime(0, t + .055, .023);
    }
    // Each motion sample renews the stop time. No timer or idle loop is needed.
    rustle.fading = !amount;
    rustle.end = t + (amount ? .19 : .085);
    source.stop(rustle.end);
  }

  window.Foley = {
    enable, paper,
    click() { if (context) play('click', .18); },
    punch() { if (context) play('punch', .32); }
  };
})();
