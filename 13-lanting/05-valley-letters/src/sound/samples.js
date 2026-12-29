// Field sounds are made on the device: filtered noise, short impulses,
// resonating metal / wood and irregular calls. No recordings or soundtrack.
import {sin,cos,tau,abs,max,min,smooth} from '../core/math.js';

const hz=32000;
function noise(seed){
  let k=seed|0;
  return ()=>{
    k^=k<<13;k^=k>>>17;k^=k<<5;
    return k/2147483648;
  };
}
function low(h){
  const a=1-Math.exp(-tau*h/hz);
  let y=0;
  return x=>(y+=a*(x-y));
}
function band(f,q){
  const a=Math.exp(-Math.PI*f/(q*hz)),b=2*a*cos(tau*f/hz),c=a*a;
  const boost=Math.sqrt(1-a)*sin(tau*f/hz);
  let y=0,z=0;
  return x=>{
    const t=boost*x+b*y-c*z;
    z=y;y=t;return t;
  };
}
function normalize(target,rms){
  let sum=0,peak=0;
  for(const x of target){sum+=x*x;peak=max(peak,abs(x));}
  const g=min(.88/max(.001,peak),rms/Math.sqrt(sum/target.length+.0000001));
  for(let i=0;i<target.length;i++)target[i]*=g;
}
const length=t=>Math.round(t*hz);
function envelope(t,rate=.002,decay=.1){return min(1,t/rate)*Math.exp(-t/decay);}
export function library(ac){
  const bank={};
  let seed=0x3541;
  // A short equal-power overlap erases the wrap in the continuous beds.
  function make(name,time,init,rms=.147,loop=false,stereo=false){
    const n=length(time),fade=loop?length(min(.147,time*.126)):0;
    const buffer=bank[name]=ac.createBuffer(stereo?2:1,n,hz);
    for(let side=0;side<buffer.numberOfChannels;side++){
      const wave=new Float32Array(n+fade);
      const fn=init(noise(seed+=113791),side);
      for(let i=0;i<wave.length;i++)wave[i]=fn(i/hz,i);
      for(let i=0;i<fade;i++){
        const a=i/fade*Math.PI/2;
        wave[i]=wave[i+n]*cos(a)+wave[i]*sin(a);
      }
      const channel=buffer.getChannelData(side);
      channel.set(wave.subarray(0,n));
      if(!fade){
        const end=min(893,Math.floor(n/4));
        for(let i=1;i<=end;i++)channel[n-i]*=smooth(0,end,i);
      }
      normalize(channel,rms);
    }
  }
  make('breeze',11.758,(rng,c)=>{
    const base=low(171),dc=low(58),air=low(494),twig=band(927+47*c,2.42);
    const slope=low(2216),soft=low(478);
    return t=>{
      const a=rng(),b=base(a);
      const puff=.67+.149*sin(1.77*t+.267*c)+.17*sin(2.347*t)+.072*sin(5.113*t+.8*c);
      return soft((b-dc(b))*2.21+1.127*(air(a)-b))*(.623+.486*puff)+.061*puff*(slope(a)-b)+.059*puff*puff*twig(a);
    };
  },.15,true,true);
  make('rush',7.654,rng=>{
    const eddy=low(327),wash=low(2101),froth=low(6784);
    const tick=band(1327,9),mist=low(3051);
    const gurgle=band(657,8),hollow=band(805,7);let gulp=0,small=0;
    return t=>{
      const a=rng(),d=eddy(a);
      gulp=a>.9992?1:gulp*.99811;
      small=a<-.9995?1:small*.9993;
      const surge=.81+.109*sin(3.33*t)+.074*cos(t*5.2)+.048*sin(t*11.2);
      return mist(1.26*wash(a)+.332*froth(a)-.614*d)*surge+.094*tick(a)+.683*gurgle(a)*gulp+.692*hollow(a)*small;
    };
  },.168,true,true);
  make('patina',8.8,(rng,c)=>{
    const glass=band(c?1731:2108,23),tin=band(908,14),hiss=band(c?4103:4459,5);
    let water=0;
    return t=>{
      const x=rng(),magnitude=abs(x);
      if(magnitude>.99945)water=.7+.3*cos(t*35.67);
      water*=.972;
      const poke=x>.999556?.5+.33*sin(t*112):0;
      return (x>0?.173:.31)*water*hiss(x)+glass(poke)*.55+tin(x<-.999451?.56+sin(t*85)*.431:0)*.47;
    };
  },.108,true,true);
  make('patter',.112,rng=>{
    const first=band(2031,23),next=band(3374,25),roof=band(852,15);
    return (t,i)=>{
      const force=(i===1||i===12?1:0)+rng()*envelope(t,.00003,.00127);
      return .827*first(force)+.39*next(force)+.774*roof(force);
    };
  });
  make('shower',6.813,rng=>{
    const soft=low(405),hiss=low(5074);
    const roof=band(1561,3),tack=band(2844,5);
    let drop=0;
    return t=>{
      const x=rng();
      drop=abs(x)>.9977?(x*.57):drop*.983;
      return (.267+.029*cos(t*3.7))*(hiss(x)-soft(x))+drop*(.714*tack(x)+roof(x)*1.391);
    };
  },.16,true,true);
  make('night',9.421,(rng,c)=>{
    const reed=band(c?3526:3982,19),air=low(5643);
    return t=>{
      const a=rng();
      const rhythm=max(0,sin(t*14.4+c*2))**1.2*max(.013,cos(t*1.237+3*c))**.44;
      return .082*air(a)+reed(a)*(.16+.81*rhythm*(.62+.33*sin(235*t)));
    };
  },.112,true,true);
  make('rolling',5.77,rng=>{
    const rail=band(241,4.85),bearing=band(83,4.73),stone=band(855,2.3),bleed=low(70);
    return t=>{
      const a=rng();
      return bearing(a)*.95+.56*rail(a)+stone(a)*(.163+.047*sin(t*67.06))+.172*a-bleed(a)*.417;
    };
  },.174,true);
  make('wire',4.57,rng=>{
    const gasket=band(289,5.85),hiss=band(522,4.8),air=low(286);
    return t=>{
      const x=rng();
      return .31*gasket(x)+.127*hiss(x)+air(x)*1.21+.12*sin(603*t+.487*sin(15.37*t));
    };
  },.163,true);
  make('wheel',.287,rng=>{
    const sound=band(139,6),box=band(561,7),iron=band(1637,11);
    return t=>{
      const x=rng();
      const strike=t>.031?.23*envelope(t-.031,.001,.032):0;
      return (sound(x)*.66+.485*box(x)+.195*iron(x)+.184*x)*(envelope(t,.0015,.028)+strike);
    };
  });
  make('brake',1.767,rng=>{
    const valve=band(2272,2),edge=band(4120,13);
    return t=>{
      const x=rng();
      return (.66*valve(x)+.118*edge(x)+.31*x)*envelope(t,.087,.417)*(1-.42*smooth(.45,.51,t));
    };
  });
  make('clasp',.371,rng=>{
    const lid=band(354,13),key=band(1348,9);
    return t=>{
      const x=rng(),tail=t>.077?envelope(t-.077,.002,.043):0;
      return (lid(x)+.45*key(x))*(.431*envelope(t,.002,.019)+tail);
    };
  });
  make('cloth',.822,rng=>{
    const a=low(2816),b=low(470);
    return t=>{const x=rng();return (a(x)-b(x))*(.51+.43*cos(13*t+.28*sin(t*261)))*envelope(t,.089,.167);};
  });
  make('paper',.986,rng=>{
    const fold=band(2878,5),rub=band(973,2.1);
    return t=>{
      const x=rng(),q=.5+.41*cos(24.2*t+sin(46.3*t));
      return (.243*fold(x)+.26*rub(x)+.28*x)*(.39+.57*q)*smooth(0,.071,t)*smooth(.856,.091,t);
    };
  });
  make('boot',.287,rng=>{
    const heel=band(103,4),sole=band(210,4),sand=band(1674,1.257);
    return t=>{
      const a=rng();
      return (heel(a)+.531*sole(a))*envelope(t,.004,.045)+sand(a)*.183*envelope(t,.022,.055);
    };
  });
  // A single struck bell has several inharmonic partials. Couples with a
  // slight split die at different rates. The clapper strike is separate.
  const bronze=(name,sec,f0,modes)=>make(name,sec,rng=>{
    const hammer=low(2077);
    const h=modes.map(([r,g,d])=>[r*tau*f0,g,1/d,rng()*.71]);
    return t=>{
      let v=hammer(rng())*.58*envelope(t,.003,.022);
      for(let i=0;i<h.length;i++){
        const k=h[i];v+=k[1]*sin(t*k[0]+k[3])*Math.exp(-t*k[2]);
      }
      return v*smooth(0,.004,t);
    };
  });
  bronze('tower',5.802,231.67,[
    [.503,.317,1.67],[1,.598,1.62],[1.006,.52,.84],[1.189,.286,1.483],
    [1.495,.339,1.109],[2.021,.845,1.18],[2.034,.396,.623],[2.627,.401,.539],
    [3.174,.219,.236],[4.145,.281,.223],[6.47,.065,.064]
  ]);
  bronze('brass',1.316,474.23,[
    [.921,.381,.194],[1,.813,.23],[1.384,.509,.149],[1.824,.643,.126],
    [2.075,.191,.083],[2.719,.422,.103],[3.328,.316,.058],[5.872,.119,.043]
  ]);
  bronze('bell',1.91,752.84,[[1,.754,.42],[1.004,.22,.39],[2.672,.375,.131],[4.761,.119,.072]]);
  // Bird whistles with a soft breath attack and a falling, fluttering end.
  for(let n=0;n<4;n++)make('call'+n,.716,rng=>{
    const wind=band(3839,9);
    let angle=0;
    return t=>{
      const s=n%2?-1:1;
      const base=2673+n*187+862*s*sin(14.91*t+.31*n)+183*sin(t*126);
      angle+=tau*base/hz;
      const wave=sin(angle+.04*rng())+.137*sin(angle*2.038)+.119*wind(rng());
      return wave*(.748*envelope(t,.041,.075)+(t>.174?.581*envelope(t-.174,.036,.056):0));
    };
  });
  make('lamb',.862,rng=>{
    const form1=band(945,4.81),form2=band(1515,4.4);
    let p=0;
    return t=>{
      const a=355+68*sin(t*4.981)+14*sin(t*67.28)+rng()*11;
      p+=a/hz;
      const g=2*(p-Math.floor(p))-.942+ .29*rng();
      const nasal=.093*form1(g)+.245*form2(g)+g*.125;
      return nasal*smooth(0,.072,t)*smooth(.783,.519,t)*(.88+.11*sin(61.3*t));
    };
  });
  return bank;
}
