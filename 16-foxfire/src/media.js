// All sound comes from local recordings. Web Audio allows a single gapless
// loop and precise timing even when several short foley clips overlap.
const clips = ['temple','road','tap','deal','knock','ember','kindle','charm','gong'];
const gains = { tap: .73, deal: .77, knock: .58, ember: .65, kindle: .64, charm: .62, gong: .85 };
export function createAudio(getPrefs) {
  let ctx, master, music, sounds, playing, loading, track='temple';
  const buffers = new Map();
  function update() {
    if (!ctx) return;
    const settings = getPrefs();
    const ramp = (param,v) => param.setTargetAtTime(v, ctx.currentTime, .045);
    ramp(master.gain, settings.muted || document.hidden ? 0 : .8);
    ramp(music.gain, .68 * settings.music/100);
    ramp(sounds.gain, settings.effects/100);
  }
  function loop() {
    if (!ctx || playing?.name===track || !buffers.has(track)) return;
    const now=ctx.currentTime;
    if(playing){
      playing.gain.gain.setTargetAtTime(0,now,.21);
      playing.source.stop(now+1.2);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffers.get(track);
    src.loop=true;
    const gain=ctx.createGain();
    src.connect(gain);gain.connect(music);
    gain.gain.setValueAtTime(0,now);
    gain.gain.setTargetAtTime(1,now,.26);
    src.onended=()=>{src.disconnect();gain.disconnect();};
    src.start();
    playing = {name:track,source:src,gain};
    update();
  }
  async function load(clip) {
    try {
      const path='assets/sound/'+clip+'.mp3';
      const data = await (await fetch(window.__localSound?.[path] || path)).arrayBuffer();
      buffers.set(clip,await ctx.decodeAudioData(data));
      if (clip===track) loop();
    } catch { /* Gameplay remains available if audio is unavailable. */ }
  }
  function wake() {
    if (getPrefs().muted) return;
    try {
      if (!ctx) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        ctx = new Audio();
        master=ctx.createGain(); music=ctx.createGain(); sounds=ctx.createGain();
        master.connect(ctx.destination);music.connect(master);sounds.connect(master);
        update();
      }
      if (ctx.state!=='running') ctx.resume().catch(()=>{});
      if (!loading) loading=Promise.all(clips.map(load));
    } catch { /* Some embedded browsers disable sound. */ }
  }
  function play(name, volume = 1, rate = 1) {
    if (!ctx || !buffers.has(name) || getPrefs().muted || document.hidden) return;
    const src = ctx.createBufferSource();
    src.buffer = buffers.get(name);
    src.playbackRate.value = rate;
    const gain=ctx.createGain();
    gain.gain.value = (gains[name] ?? 1) * volume;
    src.connect(gain);gain.connect(sounds);
    src.onended=()=>{src.disconnect();gain.disconnect();};
    src.start();
  }
  for (const action of ['pointerdown','keydown']) {
    document.addEventListener(action,wake,{capture:true,passive:true});
  }
  document.addEventListener('visibilitychange',()=>{
    update();
    if (ctx) (document.hidden ? ctx.suspend() : ctx.resume()).catch(()=>{});
  });
  return {wake, play, update, scene:on=>{track=on?'road':'temple';loop();}};
}

export function embers(canvas,getPrefs) {
  const context=canvas.getContext('2d');
  if (!context) return ()=>{};
  const motes=[];
  const glows=[];
  let w=0,h=0, frame=0, last=0;
  function fit() {
    const rect=canvas.getBoundingClientRect();
    const ratio = Math.min(1.5, window.devicePixelRatio || 1);
    w=rect.width;h=rect.height;
    canvas.width=Math.floor(w*ratio);canvas.height=Math.floor(h*ratio);
    context.setTransform(ratio,0,0,ratio,0,0);
    motes.length=0;
    const count=Math.min(62,Math.floor(w*h/16000));
    for(let i=0;i<count;i++) {
      const side=Math.random()<.5 ? 0:1;
      motes.push({x: Math.abs(side-Math.random()*.39)*w, y:Math.random()*h*.75,
        d:Math.random(), t:Math.random()*6,s:Math.random()*1.3+.37});
    }
  }
  function tick(now) {
    frame = 0;
    if (getPrefs().reduce || document.hidden || document.querySelector('dialog[open]')) {
      context.clearRect(0,0,w,h);
      last=0;
      return;
    }
    request();
    if (now-last<(glows.length ? 29 : 48)) return;
    const dt=Math.min(.08,(now-last)/1e3);
    last=now;
    context.clearRect(0,0,w,h);
    context.globalCompositeOperation='lighter';
    for(const p of motes) {
      p.y-=dt*(6+13*p.d);
      p.x+=dt*(Math.cos(p.t)*11+3);
      p.t+=dt*(.7+p.d);
      if(p.y < -4 || p.x<0 || p.x>w) {p.y=h*.65;p.x=(Math.random()<.5?.03:.97)*w;}
      const opacity=(.56+Math.sin(p.t*2)*.41)*Math.min(1,(.75-p.y/h)*7);
      context.fillStyle='rgba(246,125,38,'+opacity+')';
      context.beginPath();
      context.ellipse(p.x,p.y,p.s*.65,p.s*1.5,p.t,0,Math.PI*2);
      context.fill();
      context.fillStyle='rgba(248,86,19,'+opacity*.09+')';
      context.beginPath();context.arc(p.x,p.y,p.s*3.1,0,Math.PI*2);context.fill();
    }
    for(let i=glows.length-1;i>=0;i--) {
      const p=glows[i];p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=60*dt;
      if(p.life<0){glows.splice(i,1);continue;}
      context.fillStyle='rgba('+p.color+','+Math.min(p.life*1.65,1)+')';
      context.beginPath();context.arc(p.x,p.y,p.size*p.life,0,Math.PI*2);context.fill();
    }
  }
  function request(){if(!frame) frame=requestAnimationFrame(tick);}
  fit();request();
  window.addEventListener('resize',()=>{fit();request();});
  document.addEventListener('visibilitychange',request);
  return (elem,kind=0)=>{
    request();
    if(!elem || getPrefs().reduce) return;
    const rect=elem.getBoundingClientRect(), root=canvas.getBoundingClientRect();
    for(let i=0;i<38;i++) {
      glows.push({
        x:rect.x+rect.width*(.2+.6*Math.random())-root.x,y:rect.y+rect.height*.6-root.y,
        vx:(Math.random()-.5)*180,vy:-Math.random()*160+22,
        life:Math.random()*.66+.34,size:Math.random()*2+.95,
        color:kind===1?'82,255,206':kind===-1?'255,78,25':'255,197,92'
      });
    }
  };
}
