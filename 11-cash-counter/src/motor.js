// The feed rollers and paper run on separate, unequal loops. Only the
// occasional wrapping and landing sounds are triggered by the animation.
const hz = 24000, tau = Math.PI*2;
const clamp = (v,lo,hi) => Math.max(lo,Math.min(hi,v));

function recording(ctx, seconds, gain, render) {
  const n = Math.round(hz*seconds);
  const buf = ctx.createBuffer(2,n,hz);
  const l = buf.getChannelData(0), r = buf.getChannelData(1);
  const range = (a,b) => a+(b-a)*Math.random();

  // Short strikes of the plastic shell and the spring-loaded feed clutch.
  function knock(at,f,level,decay) {
    let j=Math.floor(at*hz), a=level, d=Math.exp(-1/(hz*decay)), phase=0;
    for(let i=0; i<hz*decay*6; i++,j=(j+1)%n) {
      phase+=tau*f/hz*(1+.15*a/level);
      const x=a*Math.min(1,i/23)*Math.sin(phase);
      l[j]+=x; r[j]+=x*.95;
      a*=d;
    }
  }

  // Band-limited friction. A small uncorrelated component conveys the paper
  // spreading over the tray without pulling the sound to alternating sides.
  function rub(at,f,q,level,decay,attack=.0009) {
    const w=tau*f/hz, pole=Math.exp(-w/(2*q)), p2=pole*pole;
    const p1=2*pole*Math.cos(w), k=.69*Math.sqrt(1-p2);
    const fall=Math.exp(-1/(hz*decay));
    let a=level, j=Math.floor(at*hz), u=0,v=0,x1=0,x2=0,y1=0,y2=0;
    for(let i=0; i<hz*decay*6; i++,j=(j+1)%n) {
      const left=k*(2*Math.random()-1), right=left*.81+k*.55*(2*Math.random()-1);
      const x=p1*x1-p2*x2+left-v, y=p1*y1-p2*y2+right-u;
      const amp=a*Math.min(1,i/(hz*attack));
      l[j]+=amp*x; r[j]+=amp*y;
      v=left; u=right;
      x2=x1; x1=x; y2=y1; y1=y;
      a*=fall;
    }
  }
  render({l,r,n,knock,rub,range});
  // Roll off the top octave before resampling in fast-forward.
  for (const samples of [l,r]) {
    let low=samples[n-1];
    for(let i=0;i<n;i++) {
      low+=.68*(samples[i]-low);
      samples[i]=gain*low;
    }
  }
  return buf;
}

function build(ctx) {
  const feed=recording(ctx,83/20,2.65,({knock,rub,range})=>{
    for(let i=0;i<83;i++) {
      const t=i/20+range(.0003,.0026), pressure=range(.78,1.17);
      const slap=t+range(.014,.022);
      knock(t,range(158,222),.048*pressure,.006);
      rub(t,range(370,590),2,.085,.006);
      rub(t+.002,range(1400,2100),.85,.052*pressure,.012,.0035);
      rub(t+.004,range(2600,3650),1.2,.041,.004);
      rub(slap,range(610,930),1.3,.116*pressure,.008);
      rub(slap+.0005,range(1800,2800),.95,.083,.004,.00045);
      rub(slap+.008,range(950,1600),.9,.038,.012,.006);
      if(i%9===3) knock(slap+.006,385,.029,.006);
    }
  });
  const drive=recording(ctx,5.5,1.35,({l,r,n,rub})=>{
    for(let i=0;i<n;i++) {
      // Whole revolutions over the loop. A slightly eccentric shaft varies
      // the motor speed and brush pressure without a seam at the join.
      const t=tau*i/n, shaft=486*t+.12*Math.sin(9*t)+.22*Math.sin(2*t);
      const hum=.017*Math.sin(shaft)+.010*Math.sin(2*shaft+.7)
               +.005*Math.sin(3*shaft)+.004*Math.sin(1807*t+.37*Math.sin(shaft));
      l[i]=r[i]=hum*(1+.10*Math.sin(37*t));
    }
    for(let i=0;i<36;i++) {
      rub(i*5.5/36,284,1.7,.016,.18,.08);
      rub(i*5.5/36,1210,.6,.007,.16,.09);
    }
  });
  const lock = release => recording(ctx,release ? .65 : .29,1.72,({l,r,knock,rub})=>{
    const t=release ? .074 : 0;
    knock(t,118,.13,.021);
    rub(t,560,1.7,.17,.014);
    rub(t,2130,1.3,.074,.005);
    knock(t+.038,227,.082,.012);
    rub(t+.038,940,1,.074,.008);
    if(release) for(const at of [.248,.356]){
      for(let i=0;i<.062*hz;i++){
        const j=Math.round(at*hz)+i;
        const a=Math.min(1,i/130,(.062*hz-i)/305);
        const x=.041*a*Math.sin(tau*1335*i/hz);
        l[j]+=x; r[j]+=x;
      }
    }
  });
  // A band slips over the corners, snaps taut, and squeezes the paper.
  const band=recording(ctx,.22,1,({l,r,rub,knock})=>{
    rub(0,2900,1.1,.145,.014,.007);
    rub(.016,4200,1.6,.21,.003,.0003);
    knock(.016,380,.107,.009);
    rub(.024,1060,1.25,.22,.011,.0005);
    knock(.026,166,.19,.017);
    let phase=0;
    for(let i=0;i<.18*hz;i++){
      const t=i/hz, j=i+Math.round(.017*hz);
      phase+=tau*(315+710*Math.exp(-96*t))/hz;
      const x=Math.min(1,i/18)*Math.exp(-39*t)*(.128*Math.sin(phase)+.035*Math.sin(2.31*phase));
      l[j]+=x; r[j]+=x;
    }
  });
  // Soft contact, with a lighter second tap as the far edge settles.
  const land=recording(ctx,.27,1,({rub,knock})=>{
    knock(0,99,.215,.033);
    knock(.003,203,.083,.019);
    rub(.001,490,1.15,.17,.014);
    rub(.012,1370,.95,.085,.016,.005);
    knock(.06,131,.069,.02);
    rub(.061,740,1.1,.085,.014);
  });
  return {feed,drive,on:lock(false),off:lock(true),band,land};
}

export function motor() {
  let ctx, master, clips, loops, latch, closed=false, level=.75, speed=20;
  const voices=new Set();

  function play(buffer,loop=false,at=0) {
    const source=ctx.createBufferSource(), gain=ctx.createGain();
    source.buffer=buffer;
    source.loop=loop;
    source.connect(gain).connect(master);
    const voice={source,gain};
    voices.add(voice);
    source.onended=()=>{
      source.disconnect();
      gain.disconnect();
      voices.delete(voice);
      if(voice===latch) latch=null;
    };
    if(loop) {
      gain.gain.value=.001;
      gain.gain.setTargetAtTime(1,ctx.currentTime,.032);
      source.playbackRate.value=.48;
    }
    source.start(at);
    return voice;
  }

  function rate(n) {
    if(Number.isFinite(n)) speed=clamp(n,1,1000);
    if(!loops) return;
    // Fast-forward changes timbre without turning the tray into a whistle.
    const x=speed/20, faster=Math.max(0,1-1/x);
    const feed=Math.min(x,1)+.69*faster;
    const drive=Math.max(.66,Math.min(Math.sqrt(x),1))+.42*faster;
    loops[0].source.playbackRate.setTargetAtTime(feed,ctx.currentTime,.045);
    loops[1].source.playbackRate.setTargetAtTime(drive,ctx.currentTime,.068);
  }
  function volume(v) {
    if(Number.isFinite(v)) level=clamp(v,0,1);
    if(master) master.gain.setTargetAtTime(level,ctx.currentTime,.012);
  }
  function wake(v) {
    if(!ctx){
      ctx=new AudioContext();
      master=ctx.createGain();
      master.gain.value=0;
      master.connect(ctx.destination);
    }
    const ready=ctx.resume();
    clips ||= build(ctx);
    volume(v);
    return ready;
  }
  function hush() {
    // Cancel the old clutch tail, pending chime or scheduled rewind latch.
    for(const {source,gain} of voices) {
      gain.gain.setTargetAtTime(0,ctx.currentTime,.004);
      source.stop(ctx.currentTime+.025);
    }
    loops=latch=null;
  }
  async function rewind(seconds,v) {
    if(closed) return;
    const ready=wake(v);
    hush();
    // Cache a reverse copy. Forward playback can reuse the original unchanged.
    if(!clips.back) {
      clips.back=ctx.createBuffer(2,clips.feed.length,hz);
      for(let i=0;i<2;i++) {
        const channel=clips.back.getChannelData(i);
        channel.set(clips.feed.getChannelData(i));
        channel.reverse();
      }
    }
    const span=Number.isFinite(seconds)?clamp(seconds,.55,4.5):.55;
    const t=ctx.currentTime,end=t+span,coast=Math.min(.66,span*.34);
    for(const [clip,peak] of [[clips.back,2.12],[clips.drive,2.54]]) {
      const {source,gain}=play(clip,true);
      source.playbackRate.setTargetAtTime(peak,t,span*.105);
      source.playbackRate.setTargetAtTime(.22,end-coast,coast*.31);
      gain.gain.setTargetAtTime(0,end-.098,.016);
      source.stop(end);
    }
    latch=play(clips.on,false,end-.083);
    latch.gain.gain.value=.65;
    latch.gain.gain.setTargetAtTime(0,end-.016,.003);
    latch.source.stop(end);
    return ready;
  }
  async function start(n,v) {
    if(closed) return;
    const ready=wake(v);
    if(!loops) {
      hush();
      play(clips.on);
      loops=[play(clips.feed,true),play(clips.drive,true)];
    }
    rate(n);
    return ready;
  }
  function stop(done=false) {
    if(latch) return hush();
    if(!loops) return;
    const t=ctx.currentTime;
    for(const {source,gain} of loops) {
      source.playbackRate.setTargetAtTime(.13,t,.084);
      gain.gain.setTargetAtTime(0,t,.049);
      source.stop(t+.29);
    }
    loops=null;
    if(done) play(clips.off);
  }
  function dispose() {
    closed=true;
    loops=latch=null;
    if(!ctx) return;
    for(const {source,gain} of voices) {
      source.stop();
      source.disconnect();
      gain.disconnect();
    }
    voices.clear();
    master.disconnect();
    const closing=ctx.close();
    ctx=master=clips=null;
    return closing;
  }
  // The last bundle can land after the feed has already stopped.
  function band(){if(clips && level>0) play(clips.band);}
  function land(){if(clips && level>0) play(clips.land);}
  return {start,rate,volume,stop,dispose,band,land,rewind};
}
