// "Descending Fortunes" — a sixteen-bar two-step in 2/4. The brass band
// loses a semitone or two on each landing. Only its bell survives on the ice.
const roots=[62,62,60,58,57,55,53,52,51,50];
const tempi=[98,108,118,112,129,138,124,141,149,68];
const colours=['reed','reed','celesta','trombone','piano','reed','organ','trombone','piano','bell'];
const hz=n=>440*2**((n-69)/12);
const voices={
  bass:    [1,.66,.38,.25,.09,.055,.028,.01],
  piano:   [1,.49,.27,.115,.14,.09,.036,.024],
  reed:    [1,.12,.42,.11,.18,.05,.095,.02,.04],
  celesta: [1,.24,.03,.24,.03,.012,.06],
  trombone:[1,.78,.42,.3,.14,.12,.08,.04,.02],
  organ:   [1,.58,.03,.47,.01,.13,.02,.13]
};
// Bass pair, chord, tune. A dot sustains through the short part of a swing.
const bar=[
  [[0,-5],[3,7,9],[7,'.',10,9]],
  [[-1,-5],[2,5,8,11],[8,7,5,2]],
  [[0,7],[3,7,9],[3,'.',0,3]],
  [[-2,0],[2,4,7,10],[7,'.',null,9]],
  [[-7,0],[5,8,12],[8,'.',12,11]],
  [[-6,0],[3,6,9,12],[9,8,7,6]],
  [[-5,2],[2,5,7,11],[5,'.',2,-1]],
  [[0,-2],[3,7,9],[0,'.',null,-1]],
  [[0,7],[3,7,12],[0,3,7,'.']],
  [[3,-2],[2,7,10],[10,9,7,'.']],
  [[5,0],[5,8,12],[8,10,12,14]],
  [[-6,0],[3,6,9,12],[15,'.',12,9]],
  [[-5,2],[3,7,12],[7,3,0,3]],
  [[-10,-3],[2,5,8,12],[5,8,12,8]],
  [[-5,-1],[2,5,8,11],[11,7,5,2]],
  [[0,-1],[3,7,12],[0,'.',null,3]]
];

export function orchestra(){
  let ctx,master,echo,brush,waves,timer,next,step=0,target=1,floor=1,on=false;
  let lastBell=-1;
  function create(){
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return false;
    ctx=new Audio();
    master=ctx.createGain();master.gain.value=0;
    master.connect(ctx.destination);
    waves={};
    for(const [name,partials] of Object.entries(voices)){
      const table=Float32Array.from([0,...partials]);
      waves[name]=ctx.createPeriodicWave(new Float32Array(table.length),table);
    }
    // A short stereo reflection. The high frequencies decay first.
    const samples=(seconds,channels=1)=>ctx.createBuffer(channels,Math.ceil(ctx.sampleRate*seconds),ctx.sampleRate);
    echo=ctx.createConvolver();
    const room=samples(1.1,2);
    for(let ch=0;ch<2;ch++){
      const data=room.getChannelData(ch);
      let w=0;
      for(let i=0;i<data.length;i++){
        const t=i/ctx.sampleRate;
        w+=(2*Math.random()-1-w)*(.4-.22*t);
        data[i]=t<.024?0:w*Math.exp(-5.1*t);
      }
    }
    echo.buffer=room;
    const wet=ctx.createGain();wet.gain.value=.24;
    echo.connect(wet).connect(master);
    brush=samples(.11);
    const data=brush.getChannelData(0);
    let last=0;
    for(let i=0;i<data.length;i++){
      const t=i/ctx.sampleRate,v=2*Math.random()-1;
      data[i]=(v-last)*Math.exp(-53*t)*Math.min(1,t*920);
      last=v;
    }
    return true;
  }
  function envelope(source,start,vol,length,attack=.004,tail=.035){
    const amp=ctx.createGain(),g=amp.gain;
    g.setValueAtTime(.00001,start);
    g.exponentialRampToValueAtTime(vol,start+attack);
    g.exponentialRampToValueAtTime(vol*tail,start+length);
    g.exponentialRampToValueAtTime(.00001,start+length+.038);
    source.connect(amp);amp.connect(master);amp.connect(echo);
    source.onended=()=>{source.disconnect();amp.disconnect();};
    source.start(start);source.stop(start+length+.05);
  }
  function tone(time,midi,voice,volume,duration,bend=0){
    const o=ctx.createOscillator();
    if(waves[voice])o.setPeriodicWave(waves[voice]);
    else o.type='sine';
    o.frequency.value=hz(midi);
    if(bend){
      o.detune.setValueAtTime(bend,time);
      o.detune.linearRampToValueAtTime(0,time+Math.min(duration*.5,.08));
    }
    const sustained=voice==='reed'||voice==='organ'||voice==='trombone';
    envelope(o,time,volume,duration,sustained?.019:.005,sustained?.49:.038);
  }
  function peal(at,note,amp){
    for(const [ratio,gain,dur] of [[1,1,1.75],[2.003,.42,1.32],[2.74,.19,.52],[4.12,.095,.41]]){
      tone(at,note+12*Math.log2(ratio),'sine',amp*gain,dur);
    }
  }
  function beat(at){
    const pos=step%4,idx=(step>>2)%bar.length;
    // Change the arrangement only on the next downbeat, even when the
    // reader travels through several floors within the space of one bar.
    if(pos===0)floor=target;
    const root=roots[floor],q=60/tempi[floor],lead=colours[floor];
    const [bass,voicing,melody]=bar[idx];
    const line=melody[pos],swing=pos%2?.375:.625;
    if(floor===9){
      if(pos===0){
        if(idx%2===0)tone(at,root+bass[0]-12,'sine',.097,2.7);
        peal(at,root+12+line,.057);
      }else if(pos===3&&idx%2===1&&typeof line==='number')peal(at,root+24+line,.028);
    }else{
      const intensity=.68+.052*floor;
      if(pos%2===0){
        const low=root+bass[pos/2];
        tone(at,low-(low>=56?24:12),'bass',.158*intensity,q*.68,34);
        if(pos===0&&floor>2)tone(at,37,'sine',.081,.11,790);
      }else{
        for(const [i,n] of voicing.entries())
          tone(at+.008*i,root+n-(root+n>65?12:0),'piano',.054*intensity,q*.41,-7);
      }
      if(floor>1&&(pos===2||floor>=4)){
        const stick=ctx.createBufferSource();stick.buffer=brush;
        stick.playbackRate.value=pos===2?.68:1.12;
        envelope(stick,at,(pos===2?.060:.018)*intensity,.12,.002);
      }
      if(typeof line==='number'){
        const long=melody[pos+1]==='.';
        const note=root+line+(root<56?12:0);
        const len=q*(long?.82:swing*.82);
        tone(at,note,lead,.092*intensity,len,lead==='trombone'?-131:-17);
        if(floor>=4&&pos===0)tone(at+.014,note+12,'celesta',.028,len*.89);
        if(floor===8&&pos===3)tone(at+.081,note+12,'piano',.036,.09);
      }
    }
    step=(step+1)%64;
    next=at+q*swing;
  }
  function pump(){
    if(!on||document.hidden||ctx.state!=='running')return;
    const now=ctx.currentTime;
    if(next<now)next=now+.012;
    while(next<now+.155)beat(next);
  }
  function refresh(){
    clearInterval(timer);
    if(!ctx)return;
    const audible=on&&!document.hidden,now=ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(audible?.63:0,now,audible?.032:.012);
    if(!audible)return;
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    floor=target;next=now+.029;
    pump();timer=setInterval(pump,58);
  }
  document.addEventListener('visibilitychange',refresh);
  return {
    enable(value){
      if(value&&!ctx&&!create())return;
      on=!!value;
      refresh();
    },
    setCircle(n){target=Math.max(0,Math.min(9,Math.round(n)||0));},
    bell(){
      if(!ctx||!on||document.hidden||ctx.currentTime-lastBell<.14)return;
      lastBell=ctx.currentTime;
      peal(lastBell+.01,roots[target]+19,.08);
    }
  };
}
