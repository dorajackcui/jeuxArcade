import {clamp,smooth,min,max,mod,hash2} from '../core/math.js';
import {library} from './samples.js';

// One small echo from across the valley and one, duller, over the roofs.
// Both the web experience and the offline film use this same graph.
function reflection(ac,bus,to,sec,gain,hz,pan){
  const lag=ac.createDelay(1),tone=ac.createBiquadFilter(),a=ac.createGain(),s=ac.createStereoPanner();
  lag.delayTime.value=sec;tone.type='lowpass';tone.frequency.value=hz;s.pan.value=pan;
  a.gain.value=gain;bus.connect(lag).connect(tone).connect(a).connect(s).connect(to);
}
export function mixer(ac){
  const bank=library(ac);
  const listen=ac.createGain(),world=ac.createGain(),master=ac.createGain(),hp=ac.createBiquadFilter();
  hp.type='highpass';hp.frequency.value=35;
  const limiter=ac.createDynamicsCompressor();
  limiter.threshold.value=-13;limiter.knee.value=10;limiter.ratio.value=3.48;
  limiter.attack.value=.005;limiter.release.value=.189;
  listen.connect(world).connect(hp).connect(limiter).connect(master).connect(ac.destination);
  reflection(ac,listen,world,.219,.166,2480,-.543);
  reflection(ac,listen,world,.442,.102,1368,.692);
  reflection(ac,listen,world,.063,.148,4160,.24);
  master.gain.value=.83;world.gain.value=.79;
  function sound(id,when,amp,pan=0,shift=1,echo=true){
    if(amp<.0018)return;
    const a=ac.createGain(),s=ac.createStereoPanner(),source=ac.createBufferSource();
    source.buffer=bank[id];source.playbackRate.value=clamp(shift,.47,1.97);
    a.gain.value=amp;
    s.pan.value=clamp(pan,-1,1);
    source.connect(a).connect(s).connect(echo?listen:world);source.start(max(ac.currentTime,when));
  }
  function wash(id,detune=0){
    const a=ac.createGain(),s=ac.createStereoPanner(),source=ac.createBufferSource();
    source.buffer=bank[id];source.loop=true;a.gain.value=0;
    source.connect(a).connect(s).connect(world);
    source.start(0,source.buffer.duration*detune);
    return (q,level,pan=0,rate=1)=>{
      a.gain.setTargetAtTime(max(0,level),q,.114);
      s.pan.setTargetAtTime(clamp(pan,-1,1),q,.135);
      source.playbackRate.setTargetAtTime(clamp(rate,.5,1.76),q,.134);
    };
  }
  const wind=wash('breeze'),rain=wash('shower'),water=wash('rush'),midnight=wash('night');
  const taps=wash('patina');
  const motor=wash('wire'),traction=[wash('rolling'),wash('rolling',.54)];
  const staff=wash('wire',.191);
  let last,events=0;
  function hear(m,when){
    const {cars,lift,inside,daylight,bell,cow,sheep,animals,descriptor:d}=m;
    const damp=inside?.533:1;
    const previous=last;
    const step=(id,a,b=0,c=1,t=0,echo=true)=>{
      if(a>.0018){sound(id,when+t,a,b,c,echo);events++;}
    };
    const delta=m.phase-(previous?.phase??m.phase);
    const running=previous&&delta>0&&delta<1.33&&previous.descriptor?.id===d?.id;
    const time=m.t,prev=previous?.t??time;
    const pulse=(x,period,seed=0)=>Math.floor((x+seed)/period);
    const crossing=(period,seed=0)=>time-prev<.85&&pulse(time,period,seed)>pulse(prev,period,seed);
    const rand=(id,frequency=.71)=>hash2(id,Math.floor(time*frequency));
    wind(when,(.069+.055*m.wind)*m.wind,-.06,.796+m.wind*.149);
    water(when,.189*m.water,m.pan*.73,1.03);
    midnight(when,.095*m.night,.115,.962);
    const roof=inside?1:.675+.259*m.terrace;
    rain(when,(inside?.118:.148)*m.rain,0,inside?.757:1);
    taps(when,m.rain*(inside?.158:.083),0,inside?1.17:.861);
    if(m.rain>.2&&crossing(.174,.126)){
      const q=rand(92,11.7),f=rand(3,13);
      if(q<.79)step('patter',m.rain*roof*(.02+.063*q),2*f-1,.738+.595*f,.03,false);
    }
    if(m.rain>.15&&crossing(.371,.205)){
      const k=rand(71,8.1);
      step('wheel',m.rain*(.008+k*.012),k*2-1,1.388+rand(56)*.531,.001,false);
    }
    const cable=smooth(0,5,lift.v);
    motor(when,lift.level*(.048+.231*cable),lift.pan,.692+.55*cable);
    const handling=d&&['sack','freight','dock','chairs'].includes(d.id);
    staff(when,handling?.153:.021*m.city,.173,.613);
    if(lift.level>.036&&running){
      if(lift.tower<3.7&&previous.lift.tower>=3.7){
        for(let i=0;i<6;i++)step('wheel',.184*lift.level,lift.pan,.628+.071*(i%2),i*.085);
      }
      if(lift.open<.021&&previous.lift.open>=.021)step('clasp',.242*lift.level,lift.pan,.946);
    }
    for(const [i,c] of cars.entries()){
      const other=inside&&!c.inside;
      const rolling=smooth(.04,6.82,c.v);
      const load=c.level*(other?.66:1);
      const pitch=.69+.614*rolling;
      traction[i](when,load*(.021+.353*rolling*(c.bridge?1.18:1)),c.pan,pitch*(i?1.042:.986));
      if(!running||load<.024)continue;
      const before=previous.cars[i];
      if(pulse(c.s,12.54,2.4)!==pulse(before.s,12.54,2.4)&&c.v>1.17){
        const j=load*(c.bridge?.43:.305)*(.279+.721*rolling);
        const d=min(.493,1.86/c.v);
        step('wheel',j,c.pan,.863+.182*rand(811));
        step('wheel',j*.763,c.pan,.774+.117*rand(511),d);
        if(c.bridge)step('clasp',j*.36,c.pan,1.04,d*.45);
      }
      if(c.v<.46&&before.v>=.46)step('brake',load*.16,c.pan,1.057);
      if(c.open>.056&&before.open<=.056)step('wire',.021*load,c.pan,1.78);
      if(c.open<.046&&before.open>=.046)step('clasp',.24*load,c.pan,.764);
    }
    if(inside===2&&m.rain>.25&&(crossing(3.927,-.054)||crossing(3.927,-1.32)))
      step('cloth',.12*m.rain,-.429,.728,0,false);
    if(daylight>.1&&((crossing(6.142,-.337)&&rand(88)>.132)||(crossing(15.291,4.864)&&rand(353)>.314))){
      const n=rand(51),q=rand(37);
      const pan=1.66*(n-.5),amp=(.031+.071*q)*daylight;
      step('call'+Math.floor(n*4),amp,pan,.8+n*.32);
      if(n>.57)step('call'+Math.floor(q*4),amp*.681,pan+.031,.732+n*.38,.33+n*.3);
    }
    if(animals&&cow.level>.008&&crossing(1.942,.277)){
      const k=rand(61),d=cow.level*damp;
      step('brass',d*(.337+k*.109),cow.pan,.79+.119*k);
      step('brass',d*.152,cow.pan,.857+.063*k,.195);
      if(k>.64)step('brass',d*.153,-cow.pan,1.254,.694);
    }
    if(animals&&sheep.level>.033&&crossing(11.376,-2.329))
      step('lamb',.239*sheep.level*damp,sheep.pan,.962);
    if(!d&&bell.level>.11&&crossing(55.416,-5.11)){
      step('tower',bell.level*.28*damp,bell.pan,.997);
      step('tower',bell.level*.204*damp,bell.pan,.998,2.146);
    }
    if(!d&&m.terrace>.095&&running){
      const a=mod(m.phase,900);
      if(a>640.5&&a<647.5&&crossing(.733))step('clasp',m.terrace*.09,.16,1.539);
    }
    if(d){
      const a=d.local;
      const cue=(moment,...params)=>{
        if(a>=moment&&(previous?.descriptor?.id!==d.id?a-moment<.532:previous.descriptor.local<moment))
          step(...params);
      };
      for(const event of details[d.id]||[])cue(...event);
      if(footsteps[d.id]){
        const [begin,end,period,x]=footsteps[d.id];
        for(let k=begin,i=0;k<end;k+=period,i++)
          cue(k,'boot',.106+.024*(i%2),x,.975+.111*(i%2),0,false);
      }
    }
    last=m;
  }
  return {
    hear,sound,master,events:()=>events,
    volume(value,when=ac.currentTime){master.gain.setTargetAtTime(value,when,.056);}
  };
}
const footsteps={
  post:[.14,1.16,.48,.37],boarding:[.23,3.4,.433,-.1],passage:[.24,3.75,.445,.27],
  arrival:[.21,4.22,.417,-.084],walk:[.11,3.75,.494,.2],stairs:[.3,4.43,.43,-.07],village:[1,5,.447,-.47]
};
const details={
  source:[[.38,'tower',.342,-.235],[2.111,'tower',.331,-.229],[3.984,'tower',.322,-.225],[5.863,'tower',.216,-.215]],
  post:[[1.752,'tower',.207,-.276],[3.548,'tower',.18,-.276],[1.796,'paper',.106,.211,.93]],
  stamp:[[.14,'paper',.13],[1.664,'paper',.154,-.17,1.184],[2.852,'clasp',.12,-.42,.759]],
  departure:[[2.583,'bell',.114,.53,.826]],sack:[[1.135,'wheel',.189,-.07],[2.787,'clasp',.221,.156,.76]],
  guard:[[.183,'bell',.191,-.331],[1.75,'cloth',.161,.277,.638]],
  freight:[[1.811,'wheel',.17,-.11],[2.975,'clasp',.237,.46,.796]],
  chairs:[[.814,'bell',.086,-.38,.889]],out:[[.297,'brake',.125,.07,1.184]],
  fold:[[.611,'cloth',.146],[1.657,'clasp',.083,-.1,1.4],[2.442,'cloth',.147],[3.237,'clasp',.119,.16]],
  rain:[[1.842,'boot',.134,-.2,.762]],grass:[[.73,'call1',.114,-.62,.731]],
  dock:[[1.162,'wheel',.183,.233,.72],[3.243,'clasp',.118,.247]],
  pickup:[[1.19,'cloth',.139,-.229]],porch:[[1.954,'boot',.166],[2.219,'cloth',.063]],
  handover:[[.442,'clasp',.093],[1.321,'paper',.166],[3.19,'paper',.143,.154,1.062]],
  read:[[.492,'paper',.156,.157,.749]],village:[[.71,'tower',.181,-.32,1.126]],
  cat:[[.53,'cloth',.091,.042,1.17]],close:[[.64,'tower',.136,-.226,.998]]
};
