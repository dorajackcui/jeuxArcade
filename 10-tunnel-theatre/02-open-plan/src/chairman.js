// The only member of the board who has mastered the work-life balance.
import {c,at,path,line,box,oval,dot,spark,pair,inside,stripe,text,ink,blue,jade,sea,
  milk,cream,ochre,gold,red,scarlet,wine,rose,white,slab} from './ink.js';

const ginger='#ff9c35',burnt='#c9551e', peach='#ffab79', blush='#ed7668',
  walnut='#692f28', veneer='#99452c',cherry='#a71f22',mustard='#ed9f27';

function chair(){
  box(-208,-408,417,329,67,walnut,ink,8);
  const back='M-201 -119 L-227 -339Q-245 -429 -175 -438Q-126 -445 -102 -456Q-37 -484 87 -455Q111 -446 156 -443Q239 -444 222 -350L192 -115Z';
  path(back,gold,ink,7);
  line('M-204 -422Q-192 -432 -150 -435L-89 -451M135 -436Q204 -434 212 -397',cream,4);
  const leather='M-186 -127L-214 -352Q-224 -415 -167 -425Q-117 -430 -88 -445Q-36 -469 78 -444Q135 -428 157 -431Q222 -430 209 -345L179 -122Z';
  path(leather,red,ink,5);
  inside(leather,()=>{
    for(let j=0;j<7;j++)for(let i=-5;i<6;i++){
      const x=i*82+(j%2)*41,y=-436+j*46;
      at(x,y,0,()=>{
        path('M0 -1L-41 46L0 92L41 46Z',j%2?cherry:red,wine,3.5);
        path('M-37 48Q0 69 37 48L0 89Z',wine,null);
        line('M-30 36L0 7L26 33',scarlet,4);
        dot(0,1,7,wine,ink,2.2);dot(-1,-1,4,gold);
      });
    }
  });
  pair(()=>{
    for(let i=0;i<8;i++)dot(-204+i*3.3,-354+i*24,4.5,gold,ink,2);
    path('M-232 -114L-246 -201Q-254 -229 -224 -239L-161 -237L-143 -134Z',walnut,ink,6);
    box(-245,-236,86,38,13,red,ink,5);
    box(-244,-204,88,12,6,gold,ink,4);
    line('M-233 -225H-200',rose,4);
  },0);
}

const {sin, cos, PI}=Math;
const ease=(x,a,b)=>{
  const f=Math.max(0,Math.min(1,(x-a)/(b-a)));
  return f*f*(3-2*f);
};
const beat=(t,a,b,c)=>ease(t,a,b)*(1-ease(t,b,c));
function motive(seconds){
  // One full bar of snores, then the winding key wakes the boss on the meow.
  // The film hits this gag at 38.5 s. Every term returns to its starting value.
  const t=((seconds%8)+8)%8, phase=t*PI/4;
  const start=beat(t,6.49,6.63,6.94);
  const alert=ease(t,6.49,6.595)-ease(t,7.16,7.46);
  const stretch=beat(t,6.31,6.49,6.57);
  const flop=beat(t,7.14,7.44,7.80);
  const breath=(.5+.5*sin(3*phase+.70))*(1-alert);
  const puff=beat(t,4.55,6.45,6.58);
  const flick=beat(t,.7,.78,1.0)+beat(t,2.95,3.04,3.21)+beat(t,6.15,6.27,6.46)+start;
  return {t,phase,breath,puff,start,alert,stretch,flop,flick};
}

function tail({phase,start,alert,flop}){
  const wag=sin(phase*4+.2), wave=cos(phase*6-.13);
  const x=300+23*wag+32*alert, y=-290+25*wave-71*start-28*alert+22*flop;
  const curl=43+14*wave+19*start;
  const tip=x-curl, top=y-79+17*wag-16*start;
  const curve='M107 -162 C208 -112 '+(x-6)+' '+(y+81)+' '+x+' '+y+
    ' C'+(x+16)+' '+(top-19)+' '+(tip-38)+' '+top+' '+tip+' '+(y-31);
  line(curve,ink,39);line(curve,ginger,28);
  line('M'+(x+1)+' '+(y-6)+' q1 -55 '+(-curl+12)+' '+(top-y+21),cream,5);
  line('M'+(x-9)+' '+(y+20)+'q-12 49 -56 70',gold,4);
  at(x,y,.08,()=>line('M-11 -23L11 -17M-12 1L12 5',burnt,11));
  at(tip,y-31,-.37,()=>oval(0,-4,13,16,cream,null));
}

function waistcoat({phase,breath,start,flick}){

  const coat='M-159 -114Q-199 -265 -71 -306Q90 -325 157 -234Q189 -193 182 -112Z';
  path(coat,blue,ink,7);
  stripe(coat,jade,11,2,.2);
  path('M-72 -268Q-32 -196 3 -124Q58 -154 102 -254Z',milk,ink,5);
  path('M-99 -258L-97 -230L-64 -229L-76 -203L-8 -138L-55 -264Z',jade,ink,5);
  path('M70 -266L119 -245L95 -221L108 -202L35 -159Z',jade,ink,5);
  line('M-37 -234L-4 -128',cream,5);
  dot(16,-183,7,gold,ink,2.8);
  dot(12,-157,7,gold,ink,2.8);
  // A dangling watch chain across the well-fed middle.
  const swing=11*sin(phase*6)+23*start;
  const chain='M16 -183Q56 '+(-112+swing)+' 110 -206';
  line(chain,ink,10);line(chain,gold,5);
  for(let j=0;j<=12;j++){
    const t=j/12;
    dot(16+80*t+14*t*t,-183+142*t-165*t*t+2*swing*t*(1-t),3.1,cream,ochre,1.4);
  }
  box(92,-211,54,12,3,sea,ink,4);
}
function arm({phase,breath,start,flick}){
  // One paw goes quite limp over the armrest.
  const sleeve='M-122 -222 Q-168 -202 -197 -215';
  line(sleeve,ink,47);line(sleeve,blue,35);
  box(-199,-237,22,50,7,milk,ink,5);
  dot(-188,-199,4,gold,ink,2);
  at(-205,-212,.16+.22*sin(phase*5)+.87*start+.17*flick,()=>{
    path('M15 -19Q-24 -30 -39 -3Q-56 25 -38 29Q-27 49 -14 38Q5 45 10 18L18 2Z',milk,ink,5);
    line('M-38 28Q-39 14 -31 8 M-16 35Q-21 23 -12 13',ink,3.8);
  });
}
function bow({phase,breath,puff,start,alert,flop}){
  at(-20,-223-10*breath-8*puff-19*alert+6*flop,.08+.07*sin(phase*6)+.58*start-.25*flop,()=>{
    path('M0 -5Q-87 -56 -66 -11Q-71 35 -55 30Q-33 29 0 6Q39 34 66 24Q78 11 70 -23Q64 -42 0 -5Z',red,ink,6);
    pair(()=>{
      line('M-50 -1L-12 0L-40 11',wine,5);
      line('M-58 -17L-44 -15',rose,5);
    },0);
    box(-17,-18,38,36,13,cherry,ink,5);
    line('M-8 -8L5 -10',rose,4);
    dot(3,1,6,gold,ink,2);
  });
}
function head(m){
  const {t,phase,breath,puff,stretch,alert,start,flick,flop}=m;
  const x=-38+6*sin(phase*3)+32*alert+13*start;
  const y=-322-14*breath-12*puff-37*start-16*alert+14*flop;
  const a=-.13+.061*sin(phase*3+.45)+.25*alert+.12*start-.105*flop;
  at(x,y,a,()=>{
    const face='M-108 -35Q-133 -103 -108 -112Q-94 -117 -50 -76Q-1 -90 47 -75Q111 -121 119 -102Q127 -80 107 -30Q118 -20 119 -5L133 -9L121 13L136 14Q112 90 10 93Q-99 96 -131 17L-115 18L-136 -7L-116 -4Q-115 -19 -108 -35Z';
    path(face,ginger,ink,7);
    inside(face,()=>{
      path('M-117 27Q-61 63 2 65Q77 63 121 29Q107 89 16 94Q-96 102 -117 27Z',mustard,null);
      for(const x of [-31,1,33])at(x,-84,-x*.009,()=>{
        path('M-12 -3Q-11 23 0 34Q11 26 12 -3Z',burnt,null);
      });
      pair(()=>{
        path('M-125 -17L-90 -9L-126 1ZM-127 9L-97 17L-125 26Z',burnt,null);
        path('M-103 -92Q-91 -89 -69 -66Q-93 -52 -99 -42Q-108 -70 -103 -92Z',blush,wine,3.7);
        line('M-83 -67L-99 -69L-90 -59',peach,4);
        at(0,-18*alert-4*flick,0,()=>path('M-77 -33Q-57 -59 -34 -36Q-57 -46 -77 -33Z',ink,ink,2.2));
        oval(-76,13,15,8,rose,null);
        for(const x of [-84,-77,-70])line('M'+x+' 15l3 -6',burnt,2.2);
      },0);
    });
    line(face,ink,6);
    for(const side of [-1,1]){
      const wake=side<0?alert:alert*(1-ease(t,6.96,7.16));
      if(wake>.10){
        at(side*50,-16,.05*side,()=>{
          oval(0,0,25,29,milk,ink,4);
          oval(9,5,10,18,ink,null);
          path('M8 1L-4 -7L-4 6Z',milk,null);
          dot(12,-3,3.5,white);
        },1,wake+.09*start);
      }else{
        at(0,0,0,()=>{
          path('M-78 -19Q-57 7 -26 -14Q-48 21 -78 -19Z',ink,ink,4);
          line('M-75 -14L-83 -14',ink,3.4);
        },-side,1);
      }
    }
    // Little open smile tucked below the two puffs of moustache.
    at(0,26,0,()=>{
      path('M-54 2 Q-15 69 32 35L59 -3Z',ink,ink,5);
      path('M-24 30Q-1 9 24 35Q2 52 -24 30Z',scarlet,null);
    },1-.52*alert,.85+.17*breath+.49*alert-.19*puff);
    pair(()=>{
      path('M0 13Q-30 -1 -53 13Q-75 33 -93 20Q-86 55 -58 54L-61 61Q-20 63 0 38Z',white,ink,5);
      path('M-75 39Q-40 53 -8 31Q-37 62 -58 50Q-69 48 -75 39Z',cream,null);
      for(const [x,y] of [[-34,20],[-26,31],[-48,27]])dot(x,y,2.6,ochre);
      at(-67,28,.13*sin(phase*6)+.28*flick-.33*start-.15*alert,()=>{
        line('M0 -7Q-33 -19 -78 -23 M-2 1Q-47 0 -78 10 M1 9Q-43 17 -61 32',ink,4.1);
      });
    },0);
    path('M-20 5Q-18 -4 0 -3Q27 -3 22 9L7 22Q-3 29 -20 5Z',red,ink,5);
    oval(-6,4,7,3,rose,null);
    line('M0 23V38',ink,4.2);
    line('M-11 79Q9 86 22 75',burnt,3.6);
    bubble(m);
  },1-.068*start+.073*flop+.023*stretch,1+.105*start-.084*flop-.025*stretch);
}
function paw(){
  path('M-48 39Q-81 -8 -60 -52Q-52 -69 -32 -64Q-14 -88 8 -72Q34 -78 41 -53Q67 -52 66 -19Q69 12 46 38Q43 67 -2 67Q-37 68 -48 39Z',ginger,ink,7);
  path('M-47 32Q-68 1 -48 -37Q-32 -62 0 -54Q53 -57 51 -7Q48 12 37 38Q12 63 -20 54Q-42 47 -47 32Z',milk,null);
  for(const [x,y,a] of [[-42,-24,-.42],[-14,-39,-.12],[16,-37,.17],[42,-16,.38]]){
    oval(x,y,11,16,blush,wine,3.4,a);
    oval(x-3,y-5,3.6,5,peach,null);
  }
  path('M-32 8 Q-27 -3 -14 2Q-4 -19 14 -1 Q36 0 36 19Q36 43 5 39Q-43 45 -32 8Z',blush,wine,4.5);
  line('M-24 19Q-25 9 -16 10',peach,6);
  line('M-32 -63L-30 -58M8 -71L6 -65 M40 -53L38 -47',ink,4);
}

function desk(){
  // Bookmatched hardwood panels with brass flutes and border inlay.
  pair(()=>{
    box(-340,-105,108,107,7,walnut,ink,6);
    box(-344,-17,114,13,4,ochre,ink,3);
    box(-329,-8,84,11,2,blue,ink,3);
  },0);
  box(-346,-105,692,84,10,veneer,ink,7);
  box(-337,-85,674,54,5,walnut,ochre,3.5);
  pair(()=>{
    box(-328,-84,55,52,4,ochre,ink,3);
    for(let j=0;j<5;j++){
      box(-322+10*j,-78,6,41,2,walnut);
      line('M'+(-320+10*j)+' -76v36',gold,1.6);
    }
    for(let y=-75;y<-35;y+=8)line('M-262 '+y+'q25 -4 50 0h51',veneer,2);
    for(let j=0;j<3;j++)line('M-271 '+(-73+15*j)+'h39l10 -7h63',gold,2.9);
    spark(-235,-58,17,cream,4,.35);
  },0);
  path('M-361 -108L-325 -146H325L361 -108Z',veneer,ink,6);
  line('M-333 -120H332 M-318 -137H317',ochre,3.4);
  box(-363,-110,726,23,8,walnut,ink,6);
  box(-362,-110,724,13,6,gold,ink,4);
  line('M-351 -106H351',cream,3.1);
  // Brass desk sign, raised on a dark stepped plinth.
  box(-192,-88,384,64,7,ink,ink,5);
  path('M-184 -88L-172 -98H172L184 -88V-39L172 -28H-172L-184 -39Z',gold,ink,4);
  box(-173,-90,346,54,4,cream,ochre,2.8);
  for(const x of [-161,161])dot(x,-63,4,walnut,ink,2);
  text('CHAIRMAN',0,-61,43,ink,slab,900,2.1);
}

function toy({t,phase,start,alert,flop}){
  // The wheels turn as it inches up to a toe. Launch, skid and back away.
  const run=ease(t,4.9,6.43)-ease(t,6.51,6.91);
  const jolt=beat(t,6.41,6.62,6.85), bounce=beat(t,6.85,6.96,7.14);
  const x=278+9*sin(phase*6)-38*run+34*alert;
  const y=-140-67*jolt-20*bounce-3*Math.abs(sin(phase*10));
  oval(x,-120,41-14*jolt,6,walnut,null);
  at(x,y,-.07+.063*sin(phase*9)+.52*jolt-.37*bounce,()=>{
    const wire='M19 3 C77 -27 80 24 53 10 Q38 -1 66 -7';
    at(19,3,.12*sin(phase*9)+.55*jolt,()=>at(-19,-3,0,()=>{
      line(wire,ink,5.5);line(wire,cream,2.3);
    }));
    for(const x of [-19,14]){
      dot(x,12,9,ink);
      dot(x,12,4,gold);
      dot(x+5*cos(phase*16-6*run),12+5*sin(phase*16-6*run),1.6,cream);
    }
    line('M9 -8L13 -32',ink,5);
    at(13,-38,.16*sin(phase*7),()=>{
      for(const x of [-8,8]){
        oval(x,0,8,8,null,ink,6);
        oval(x,0,8,8,null,gold,3);
      }
    },.23+.77*Math.abs(cos(phase*9+8*run)),1);
    path('M-45 8Q-21 -21 -2 -20Q28 -24 32 4Q18 14 -45 8Z',scarlet,ink,4.3);
    dot(-14,-20,13,red,ink,3.5);dot(-14,-20,7,rose);
    dot(-24,-3,4,ink);dot(-46,7,5,ink);
    line('M1 -11Q11 -15 20 -7',rose,3.4);
  });
}

function bubble({t,phase,puff,stretch}){
  // The bubble is attached to a nostril. Little breaths first, then a pop.
  const small=.46*beat(t,.05,1.23,2.35)+.61*beat(t,2.40,3.63,4.62);
  const size=small+puff;
  if(t<6.5 && size>.025){
    at(13,6,.07*sin(phase*5),()=>{
      const edge='M0 0 C41 -24 20 -72 48 -99 C102 -148 188 -106 174 -34 C165 8 117 29 76 13 Q31 -7 0 0Z';
      path(edge,'#80dfedad',ink,6);
      line('M39 -63C59 -145 196 -117 164 -28Q151 3 120 8',milk,4);
      line('M139 -8Q164 -22 159 -52',sea,7);
      oval(73,-88,24,9,white,null,0,-.39);
      dot(51,-68,7,white);
      spark(127,-94,14,white,4,.33);
    },size*(1+.06*sin(phase*12)),size*(1-.063*sin(phase*12)));
  }
  if(t>=6.50&&t<6.89){
    const p=(t-6.50)/.39;
    at(102,-55,0,()=>{
      for(let i=0;i<10;i++){
        at(0,0,i*PI/5,()=>{
          at(58+73*p,0,0,()=>{
            if(i%3===0)spark(0,0,22,cream,4,.28);
            else oval(0,0,19,7,'#9ce5e8',ink,4);
          },1-p);
        });
      }
    },1,.73);
  }
}

function snores({t,phase}){
  if(t>6.49||t<.04)return;
  const fade=ease(t,.04,.38)*(1-ease(t,6.02,6.49));
  for(let i=0;i<3;i++){
    const p=(t*.52+i/3)%1;
    const s=(.40+.83*p)*Math.min(1,9*p,8*(1-p))*fade;
    if(s>.02)at(-198-126*p+10*sin(phase*6+i),-295-181*p,-.26+.24*sin(phase*4+i),()=>{
      const z='M-17 -15V-23H17L-17 21H17V13';
      line(z,ink,15);line(z,cream,8);
    },s);
  }
}

export function chairman(t=0){
  const m=motive(t);
  const {phase,breath,start,alert,puff,flop}=m;
  tail(m);chair();
  at(0,-114,0,()=>at(0,114,0,()=>waistcoat(m)),
      1+.053*breath+.057*puff-.024*start,1+.087*breath+.08*puff+.12*start);
  arm(m);bow(m);head(m);snores(m);desk();
  oval(-132,-130,82,11,walnut,null);oval(134,-130,78,12,walnut,null);
  at(-138,-183-5*breath-26*start,-.22+.11*sin(phase*3)-.46*start+.24*flop,paw,.98);
  at(137,-192-6*breath-37*start-17*alert,.35+.10*sin(phase*5)+.54*start-.26*flop,paw,-1,1);
  toy(m);
}
