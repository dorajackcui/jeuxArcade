// Synthesized on the first gesture. No network, timers or game actions.
function createSoundscape(button, status) {
  let ctx, master, air, rain, motor, chime, swirl, enabled=false, snapshot, view

  function bus(dest){
    const gain=ctx.createGain()
    gain.gain.value=0
    gain.connect(dest)
    return gain
  }
  function tone(hz,dest,amount=1){
    const wave=ctx.createOscillator(), gain=ctx.createGain()
    gain.gain.value=amount
    wave.frequency.value=hz
    wave.connect(gain).connect(dest)
    wave.start()
  }
  function noise(dest,cutoff,seconds,drips=false){
    const n=ctx.createBuffer(2,Math.floor(ctx.sampleRate*seconds),ctx.sampleRate)
    for(let channel=0;channel<2;channel++){
      const samples=n.getChannelData(channel)
      let envelope=0
      for(let i=0;i<samples.length;i++){
        if(drips&&Math.random()<26/ctx.sampleRate)envelope=Math.random()**2
        samples[i]=(Math.random()*2-1)*(drips ? 0.3+envelope:.78)
        envelope*=.997
      }
    }
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
    source.buffer=n
    source.loop=true
    filter.type='lowpass'
    filter.frequency.value=cutoff
    source.connect(filter).connect(dest)
    source.start()
  }
  function build(){
    master=bus(ctx.destination)
    air=bus(master);rain=bus(master);motor=bus(master);chime=bus(master);swirl=bus(master)
    noise(air,920,5.7)
    noise(rain,4600,8.3,true)
    const blades=bus(swirl)
    blades.gain.value=1
    noise(blades,1540,3.4)
    for(const hz of [60,120,121.1,179.7])tone(hz,motor)
    // Slow beating tones heard through the walls and across the water.
    for(const hz of [146.83,147.17,220,293.4])tone(hz,chime,.58)
    tone(.21,air.gain,.004)
    tone(2.1,blades.gain,.26)
  }
  function mix(){
    if(!ctx || !snapshot)return
    const {here,power}=snapshot
    const inside=here==='press'||here==='lab'
    const set=(node,x,time=.28)=>node.gain.setTargetAtTime(x,ctx.currentTime,time)
    set(master,enabled&&!document.hidden ? 0.8:0,.06)
    set(air,inside ? 0.01:here==='bank' ? 0.074:.041)
    set(rain,view.weather==='雨夜'?(inside ? 0.033:.18):0)
    set(motor,power?({press:.048,yard:.039,other:.012}[here]||.026):0,.15)
    set(swirl,power&&(here==='bank'||here==='lab') ? 0.093:0)
    set(chime,here==='other' ? 0.033:inside ? 0.011:0,.7)
  }
  async function toggle(){
    try{
      if(!ctx){
        ctx=new (window.AudioContext||window.webkitAudioContext)()
        build()
      }
      if(ctx.state==='suspended')await ctx.resume()
      enabled=!enabled
      button.setAttribute('aria-pressed',String(enabled))
      button.textContent=enabled?'关闭声音':'开启声音'
      mix()
    }catch{
      status.textContent='浏览器未能开启音频。静音也能完整游玩。'
    }
  }
  document.addEventListener('visibilitychange',mix)
  button.onclick=toggle
  return {toggle,update(s,v){snapshot=s;view=v;mix()}}
}
