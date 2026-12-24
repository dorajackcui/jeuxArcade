// The upper circles. Each group has a separate footprint on the theatre floor.
import {at,box,dot,ink,cream,white,milk,gold,scarlet,rose,red,wine,blue,jade,ochre,pi,
  path,line,oval,pair,spark} from './ink.js';
import {hose,glove,shoe} from './hands.js';

const {sin,cos,abs,pow}=Math;
const mint='#8cd7bc',lapis='#375c8b',plum='#573554',black='#171922',
  peach='#ffbd80',copper='#c4653f',lemon='#ffe683',pink='#ff8281';
const mirror=fn=>pair(fn,0);
const beat=t=>.5+.5*cos(t);
const wink=t=>1-.94*beat(2.3*t+1.2)**95;
function eyes(x,y,s,t,gaze=0,up=0,lashes=false){
  at(x,y,0,()=>{
    for(const sign of [-1,1]){
      const q=sign*14;
      oval(q,0,14.4,21,white,ink,3,sign*.09);
      at(q+gaze,up,-.07,()=>{
        oval(0,0,8.6,13,black,null);
        path('M-10 -8L1 -2L-10 2Z',white,null);
        dot(2,-8,2.4,white);
      });
      if(lashes)at(q,0,0,()=>line('M5 -20l4 -8 M10 -16l7 -6 M13 -11l8 -3',ink,3.8),sign,1);
    }
  },s,s*wink(t+.01*x));
}
function mouth(x,y,a=0,s=1,t=0){
  at(x,y,a,()=>{
    path('M-25 -9 Q0 0 26 -15 C23 18 -14 26 -25 -9Z',black,ink,3);
    path('M-20 -6 Q2 1 22 -11 L19 -3 Q0 6 -16 1Z',white,null);
    path('M-11 10Q-1 1 11 9Q0 16 -11 10Z',scarlet,null);
    line('M-28 -5Q-26 -13 -20 -12',ink,3);
  },s,s*(.81+.19*sin(t)));
}
function ooh(x,y,s,t){
  at(x,y,.08,()=>{
    oval(0,0,9,14,black,ink,3);
    path('M-7 6Q0 -1 6 7Q-1 17 -7 6Z',scarlet,null);
  },s,s*(1+.3*sin(t)));
}
function ruby(x,y,r,col=red){
  dot(x,y,r,gold,ink,3.5);dot(x,y,r*.7,col,ink,2.5);dot(x-r*.22,y-r*.25,r*.2,white);
}
function heart(x,y,s=1,a=0,col=scarlet){
  at(x,y,a,()=>{
    path('M0 24C-52 -10 -13 -34 0 -11C16 -37 49 -10 0 24Z',col,ink,3.6);
    line('M-18 -5Q-16 -12 -10 -10',milk,4);
  },s);
}
function twinkle(x,y,r,t){
  at(x,y,.4*sin(t),()=>{spark(0,0,r+4,ink);spark(0,0,r,lemon);},.25+.75*beat(t));
}
function page(x,y,s,a,col=red,mark=true){
  at(x,y,a,()=>{
    box(-74,-11,148,22,6,col,ink,4);
    box(-53,-7,128,14,4,milk,ink,3);
    line('M-40 0H69',ochre,2);
    line('M-64 -8V8 M-59 -8V8',gold,2);
    if(mark)path('M36 0l-4 25 8 -6 7 6 1 -25Z',scarlet,ink,2);
  },s);
}
function tower(x,y,n,s,t){
  at(x,y,0,()=>{for(let i=0;i<n;i++)
    page(6*sin(i*3+t),-12-22*i,1+.1*sin(i*5),.03*cos(i*2+t),[red,jade,gold,lapis][i%4],i>0);
  },s);
}
function book(x,y,s,a,t,col=red){
  const flip=cos(t*6);
  at(x,y,a,()=>{
    mirror(()=>{
      path('M0 -18Q48 -48 99 -30L95 41Q54 28 0 54Z',col,ink,5);
      path('M0 -22Q42 -54 90 -37L86 31Q49 20 0 46Z',milk,ink,3.5);
      line('M14 -19Q43 -40 80 -30 M13 -9Q43 -29 66 -23M13 2Q45 -18 80 -9M13 14Q43 -6 69 1M13 25Q45 6 80 14',ochre,3);
    });
    if(abs(flip)>.035)at(0,1,0,()=>{
      path('M0 -24 Q43 -69 88 -56L82 12Q35 13 0 44Z',white,ink,3.5);
      line('M13 -25Q36 -47 71 -49M13 -14Q35 -36 67 -38M13 -2Q34 -26 77 -28M13 12Q35 -13 63 -13',ochre,3);
    },flip,1);
    path('M-4 45L-3 69 3 63 11 68 6 45Z',col,ink,3);
  },s);
}
function wreath(x,y,s,a){
  at(x,y,a,()=>{
    mirror(()=>{
      for(let i=0;i<7;i++)at(55-1.35*i*i,16-16*i+.58*i*i,1.15-.18*i,()=>{
        path('M0 0Q-22 -13 2 -35Q16 -12 0 0Z',i%2?gold:lemon,ink,3);
        line('M0 -1L1 -23',ochre,2);
      });
      line('M56 18Q54 -38 0 -59',ink,7);
      line('M56 18Q54 -38 0 -59',gold,3);
    });
  },s);
}
function sword(t){
  box(-10,-36,20,86,7,wine,ink,4);
  for(let j=0;j<5;j++)line('M-9 '+(j*12-24)+'l18 7',gold,3.5);
  path('M-18 -42V-211L0 -257L18 -211V-42Z',mint,ink,6);
  path('M-15 -51V-209L0 -247V-51Z',white,null);
  line('M0 -225V-56',blue,3);
  path('M-57 -21L-53 -46L-15 -49L0 -66L16 -49L54 -46L60 -21L43 -33L0 -26L-43 -33Z',gold);
  ruby(0,-39,13);ruby(0,47,14);twinkle(15,-81-100*beat(3*t),21,t*4);
}
function curls(x,y,r,col=white){
  dot(x,y,r,col,ink,3.6);
  at(x,y,0,()=>line('M-11 4Q-16 -8 -4 -10Q8 -11 7 0Q6 8 -2 4',col===white?'#b5997f':gold,2.5),r/18);
}
function homer(t){
  const a=sin(t*3.3),s=cos(t*3.3),b=sin(t*5.6);
  tower(180,-5,3,1.14,t);
  tower(-190,-5,2,1,t+1);
  hose('M-35 -114Q-110 -91 -105 -24',23);
  hose('M28 -110Q111 -175 136 -89',23);
  shoe(-105,-25,0,.65,-1,scarlet);
  shoe(138,-95,-.055,.66,1,red);
  const x=-183+8*a,y=-167+14*s;
  hose('M-62 -177 Q-145 -45 '+x+' '+y,21);
  at(x,y,-.19-.12*s,()=>sword(t),.93);
  glove(x+25,y+7,.35,.58,'fist',-1);
  const scroll=-151+10*b;
  hose('M44 -188 Q135 -85 196 '+scroll,22);
  at(0,0,0,()=>{
    path('M-61 -217Q-36 -241 55 -206L107 -83Q29 -33 -86 -81Q-57 -124 -61 -217Z',lapis,ink,7);
    path('M-67 -218Q-60 -153 -111 -86Q-44 -26 55 -68L109 -82L70 -112Q24 -105 -25 -129Q24 -145 45 -190Z',milk,ink,6);
    line('M-82 -87Q-11 -51 73 -81M-88 -96Q-22 -65 65 -90',ochre,5);
    line('M-24 -129Q-46 -119 -61 -115M-63 -106Q-49 -96 -8 -98',ink,4);
    path('M-86 -202 Q-114 -190 -111 -147L-64 -130L-52 -203Z',red);
    ruby(-72,-190,19,jade);
  },1-.04*a,1+.052*a);
  at(-11+9*s,-273-9*a,.09*a-.09,()=>{
    for(let i=0;i<11;i++)curls(-79*cos(i*.315),-17-61*sin(i*.315),25);
    oval(3,-2,79,69,peach,ink,6);
    dot(-68,12,20,peach,ink,4);line('M-78 10Q-67 1 -66 18',copper,5);
    path('M-55 4Q-23 47 5 19 Q39 7 73 3Q96 79 25 117Q-38 126 -59 44Z',milk,ink,6);
    for(let i=0;i<8;i++)curls(11-58*cos(i*.45),32+64*sin(i*.45),22);
    oval(11,54,45,33,white,null);
    oval(17,59,19,13+9*beat(t*4),black,ink,4);
    oval(19,68,12,5,scarlet,null);
    at(14,22,0,()=>mirror(()=>path('M0 0Q16 -9 31 5Q42 14 51 2Q49 36 7 21Q2 17 0 0Z',white,ink,3)));
    line('M-37 -4Q-19 14 -5 -4 M21 -4Q36 12 50 -6',ink,6);
    line('M-43 -16Q-34 -16 -15 -30 M16 -31Q24 -18 50 -21',ink,13);
    line('M-43 -16Q-34 -16 -15 -30 M16 -31Q24 -18 50 -21',milk,7);
    oval(14,16,25,18,rose,ink,4);oval(8,10,10,4,milk,null);
    for(let k=0;k<5;k++)curls(k*26-61,-57+abs(2-k)*3,19);
    wreath(0,-4,1.46,-.04);
  });
  at(194,scroll,.105+.1*s,()=>{
    path('M-58 -106H68Q29 -95 58 59Q62 93 31 93H-91Q-55 81 -63 47Q-83 -72 -58 -106Z',cream,ink,5);
    box(-70,-108,148,27,12,milk,ink,4);
    box(-103,64,142,29,14,cream,ink,4);oval(-91,78,11,14,ochre,ink,4);
    for(let k=0;k<8;k++)line('M-44 '+(-64+14*k)+' h'+(k%3===0?51:75),wine,4);
    line('M-41 -62v14',scarlet,12);ruby(26,36,17);
  });
  glove(218,scroll+11,.3,.51,'fist');
  twinkle(-127,-289,22,5*t);twinkle(138,-323,29,4*t);
}
function scholar(id,t){
  const b=sin(3*t),s=cos(3*t);
  const col=[jade,wine,red,blue][id];
  hose('M11 -62Q43 -38 31 -13',15);
  shoe(31,-12,0,.36,1,col);
  at(0,0,0,()=>{
    path('M-45 -165 Q-56 -86 -83 -37 L68 -29Q74 -95 45 -168Z',col);
    line('M-67 -47L66 -39',gold,5);
    path('M-39 -166Q-59 -122 40 -73L67 -107Q-11 -135 -13 -176Z',cream);
    ruby(28,-148,12);
    at(2+s*5,-213-7*b,.12*b,()=>{
      const hair=[copper,ink,white,plum][id];
      for(let j=0;j<9;j++)dot(-64*cos(j*pi/8),-13-43*sin(j*pi/8),20,hair,ink,4);
      oval(0,-3,65,59,id===1?'#d99261':peach,ink,6);
      if(id===2||id===0){
        path('M-55 13Q-23 27 13 19L48 18L65 5Q68 60 26 85Q-39 65 -55 13Z',hair,ink,4);
        line('M-30 37Q-29 53 6 62 M34 59L43 42',id===2?ochre:wine,4);
      }
      eyes(8,-6,1.25,t,id===3?4:id===0?2:-3,id===3?-5:5);
      if(id===0||id===3)ooh(20,34,.83,t*3);else mouth(13,34,0,.8,4*t);
      oval(21,14,20,12,rose,ink,4);
      if(id===3){
        path('M-55 -37Q-18 -93 16 -92Q62 -79 72 -41Z',scarlet);
        box(-60,-50,134,22,8,wine,ink,4);ruby(15,-39,13);
      }else if(id===0||id===1)wreath(-5,-7,1.05,-.1);
      else{
        for(let j=0;j<4;j++)curls(-44+j*22,-47,16);
        for(let q of [-11,27])dot(q,-2,19,null,ink,3);
      }
    });
  },1-.035*s,1+.035*s);
}
function feather(t){
  at(0,0,.18+.25*sin(8*t),()=>{
    path('M2 -15Q-10 -59 4 -102L13 -92L10 -114Q23 -146 55 -154L58 -112L43 -98L57 -100Q48 -41 2 -15Z',mint,ink,4);
    line('M-5 20 Q6 -37 42 -126',ink,5);line('M11 -39L35 -68M22 -80L34 -93',jade,3);
  });
}
function library(t,right){
  const p=right?1:0,s=sin(t*5+p),b=cos(t*7);
  at(-86,-7,0,()=>{
    scholar(p+1,t+1);
    tower(-46,0,4,.91,t+3);
    const x=-45+10*b;
    hose('M27 -150Q94 -115 '+x+' -102',15);
    at(x,-108,right?-.61:-.79,()=>feather(t),right?.73:.81);
    glove(x+15,-111,.35,.37,'fist',-1);
    page(-27,-89,.96,.06,milk);
  },.98);
  at(84,-6,0,()=>{
    scholar(right?3:0,t+.6);
    if(!right){
      tower(13,0,2,1.06,t);
      book(-4,-100+7*s,.95,.065*s,t+.5,jade);
      for(let f of [-1,1])glove(72*f,-87+9*s,.42*f,.37,'fist',f);
    }else{
      box(-72,-26,139,25,8,ochre,ink,5);
      box(-56,-42,111,19,6,gold,ink,5);
      const a=.24*sin(t*4);
      at(16,-108,a,()=>{
        dot(0,0,70,lapis,ink,5);
        for(let j=0;j<3;j++)oval(0,0,67,67*abs(sin(j*1.04+t))+.1,null,mint,2.6,1.23);
        oval(0,0,69,16,null,gold,5,.33);
        dot(0,0,18,gold,ink,4);spark(0,0,14,white);
        mirror(()=>{ruby(21,-63,9);spark(32,33,9,lemon);});
      });
      hose('M37 -156 Q104 -130 70 -63',15);glove(70,-63,2.5,.38,'point');
    }
  },1.015);
  const p1=beat(2.8*t+p);
  at(-5,-268-52*p1,.21*s,()=>{
    path('M-30 3Q-46 -17 -22 -15Q-9 -40 13 -23Q37 -21 33 0Q43 22 14 18Q-4 23 -14 11Z',milk,ink,4);
    for(let j of [-1,0,1])dot(13*j,-4,3.4,ink);
  },.77*p1+.04);
}

// Canto V. Wind steals the page just before the two readers meet.
function ribbon(x,y,a,s,t,col){
  const h=42*sin(t),g=36*cos(t);
  at(x,y,a,()=>{
    path(`M0 0 C-95 -130 -109 ${48+h} -223 ${-39+g} L-192 ${-2+g} L-226 ${19+g} C-116 ${92+h} -78 -79 -13 33Z`,col,ink,5);
    line(`M-6 14 C-84 -100 -113 ${70+h} -188 ${-1+g}`,gold,4);
  },s);
}
function reader(t,female,id){
  const p=sin(4*t),q=cos(4*t),col=id?scarlet:lapis;
  for(let j of [1,-1]){
    const x=-115+27*q*j,dy=93-p*32*j-27*j;
    hose(`M-4 6 Q-21 ${105+21*q*j} ${x} ${dy}`,17);
    shoe(x,dy,-.42-.26*p*j,.52,-1,female?scarlet:gold);
  }
  if(!id)ribbon(-12,-75,.35+.12*q,.89,4*t,female?scarlet:mint);
  if(female){
    path('M32 -87Q56 37 -53 62L-99 13Q-29 4 -36 -87Z',id?jade:red,ink,5);
    line('M-86 16L-47 51Q-14 39 7 15',gold,6);
    line('M-57 20Q-24 12 -13 -15M-64 11Q-23 -13 -27 -25',id?mint:wine,5);
    path('M-32 -73Q12 -30 36 -76L27 -92L-27 -94Z',cream,ink,5);
    ruby(11,-41,13,mint);
    at(-19,-80,0,()=>{
      for(let i=0;i<7;i++)dot(-8*i,-10+i*3+7*sin(4*t+i),4+i*.34,lemon,ink,2.4);
    });
  }else{
    path('M-54 -79L41 -83Q58 -5 -11 34L-72 9Z',col);
    path('M-46 -77L21 -45L37 -85Z',milk);
    for(let i=0;i<3;i++)dot(17-i*7,-37+i*18,5,gold,ink,2.5);
    path('M-57 -14L21 12L7 27L-65 5Z',wine);
    ruby(1,14,9);
    if(id){
      path('M-54 -36L31 -14L44 -59L-31 -77Z',gold,ink,4);
      line('M-26 -71L-34 -35M-7 -65L-15 -29M11 -60L3 -24M29 -55L21 -20',ochre,6);
    }
  }
  // The arm arcs away from a shoulder to the silk blowing behind it.
  const u=-128-20*sin(2.5*t),v=-34+25*q;
  hose(`M-42 -61 Q-108 ${-98+30*q} ${u} ${v}`,16);
  if(!id||female)glove(u,v,.19*p,.45,'open',-1);
  if(id&&!female)at(u+4,v+13,.3*q,()=>{
    dot(0,0,55,wine,ink,6);dot(0,0,45,gold,ink,4);dot(0,0,34,red,ink,5);
    spark(0,0,30,lemon,6,.48);ruby(0,0,11,mint);
  });
  at(11,-136+6*p,-.14+.1*q,()=>{
    const hair=female?(id?black:copper):black;
    if(female&&!id){
      for(let k=0;k<6;k++){
        const u=sin(k*.78-4*t);
        dot(-40-k*21,-33+21*u,42-4*k,hair,ink,5);
        line(`M${-47-k*21} ${-38+21*u}l12 -7`,rose,5);
      }
    }
    const skin=id&&!female?'#ca794a':peach;
    oval(-9,-11,67,64,hair,ink,5);
    dot(-50,20,19,skin,ink,5);
    oval(7,7,61,55,skin,ink,5);
    eyes(30,2,1.23,t,4,female?2:-2,female);
    oval(59,18,16,10,rose,ink,4);
    oval(1,25,11,7,female?pink:rose,null);
    if(female){
      path('M22 37Q32 28 40 36Q48 43 55 36Q50 56 25 46Z',red,ink,3);
      dot(-48,37,9,gold,ink,3);
      if(id){
        path('M-58 56Q-75 3 -66 -32Q-27 -100 57 -46L61 -22Q-20 -33 -16 55Z',black,ink,5);
        for(let i=0;i<5;i++)line(`M-57 ${7*i+10}L-23 ${7*i+9}`,i%2?lapis:gold,4);
        box(-63,-50,129,18,4,gold,ink,4);ruby(37,-41,16,mint);
        line('M37 -58Q21 -83 43 -88L52 -76',ink,16);
        line('M37 -58Q21 -83 43 -88L52 -76',gold,8);
      }else{
        path('M-50 -44 Q-42 7 -20 -6Q3 -15 10 -48Q28 -22 53 -25Q69 -45 42 -59Q-34 -89 -50 -44Z',hair);
        curls(-39,-5,18,hair);curls(-52,12,15,hair);
        line('M-60 -28 Q-7 -55 52 -48',ink,12);
        line('M-60 -28 Q-7 -55 52 -48',gold,6);
        ruby(4,-44,11,mint);
      }
    }else{
      mouth(29,38,.03,.83,t*4);
      path('M-56 14Q-63 -64 -1 -63Q47 -82 60 -26L-1 -22Q-5 -2 -35 -9L-39 13Z',hair,ink,4);
      if(!id){
        path('M-67 -30 Q-112 -58 -80 -84Q-52 -103 -27 -89Q46 -94 65 -42Z',red);
        box(-66,-51,132,16,4,wine,ink,4);
        line('M-71 -55Q-72 -81 -44 -78',rose,5);
        ruby(-51,-42,12);
        at(-52,-51,-1.65+.08*sin(4*t),()=>feather(1.13),.67);
      }else{
        path('M-78 14L-66 -46L-89 -75Q-18 -145 35 -84L13 -62Q56 -55 67 -17L-26 -20L-44 35Z',gold,ink,6);
        path('M-71 -46L-96 -78Q-16 -147 46 -83L25 -60Q-15 -101 -71 -46Z',red);
        line('M-61 -14Q-29 -29 47 -28',milk,6);
        ruby(-46,-19,14);
      }
    }
  },1+.04*q,1-.05*q);
}
function lovers(t,id=false){
  const a=sin(t*3),b=cos(t*3);
  at(0,-194+15*a,.09*b,()=>{
    for(let f of [1,-1]){
      const x=-f*(89+12*b);
      at(x,-8-19*f*a,-.12*f+(id?.26:0),()=>reader(t+(f===-1?.74:0),f===-1,id),f*.935,.935);
      hose(`M${x+f*20+(id?14:0)} ${-69-20*a*f}Q${-32*f} ${18+f*12*b} ${-26*f} ${-44+f*7*a}`,16);
      glove(-27*f,-44+7*f*a,.23,.43,'fist',f);
    }
    const trail=id?34:0;
    heart(trail,-131+8*a,.8+.16*b,-.05+.16*b);
    for(let j=0;j<3;j++){
      const p=(t*.6+j/3)%1;
      heart(trail+19*sin(t*4+j),-145-64*p,.57*sin(p*pi),.4*b);
    }
    if(!id)book(-12+18*b,100+16*a,1.1,.2*b,t);
    else at(-4,98+20*b,.4*sin(t*3),()=>{
      heart(0,0,1.9);
      line('M-72 42L62 -33',ink,12);line('M-72 42L62 -33',gold,6);
      path('M53 -19L79 -43L41 -41Z',gold,ink,4);
    });
  });
}
function minos(t){
  const s=sin(t*4),q=cos(t*4),p=sin(t*5);
  // The judge sentences the pair with two coils.
  path('M-127 -161 Q-155 -26 -67 -24 L73 -37 Q105 -98 12 -179Z',wine,ink,6);
  for(let j=0;j<2;j++){
    const y=-98+j*47;
    const d=`M-112 ${y-37} Q-177 ${y+27} -48 ${y+34}Q119 ${y+33} 87 ${y-24+15*s}`;
    line(d,ink,44);line(d,scarlet,34);line(d,red,14);
    for(let k=0;k<7;k++)at(-116+32*k,y+33-(k-3)**2*2.2,.18*(3-k),()=>{
      line('M0 -15 Q-9 0 1 12',wine,4);
      dot(-9,-8,3,rose);
    });
  }
  const end=148+14*s,h=-185+17*p;
  const d=`M39 -24 Q184 28 ${end} ${h}`;
  line(d,ink,35);line(d,red,24);line(d,rose,6);
  at(end,h,.1+.2*s,()=>path('M-11 11L-41 19L4 -58L39 23L10 11Z',scarlet,ink,5));
  const hx=53+14*q,hy=-115+23*s;
  hose(`M-21 -161Q29 -78 ${hx} ${hy}`,22);
  glove(hx,hy,.36*s,.59,'point');
  hose('M-86 -163Q-180 -187 -161 -97',20);
  glove(-161,-97,.72,.53,'fist');
  at(-47,-211+9*p,.08*s,()=>{
    mirror(()=>{
      path('M47 -43Q98 -45 119 -101Q140 -4 74 6Z',gold,ink,6);
      line('M110 -63Q106 -26 86 -20',cream,6);
      path('M61 -10 L122 -20Q120 24 70 34Z',scarlet);
    });
    oval(2,-7,85,79,red,ink,6);
    path('M-58 11Q-67 59 -30 68L-24 58L-11 86L2 77L22 98Q35 58 53 68Q92 33 69 0Z',black);
    path('M-57 3Q4 39 67 -2Q65 78 -40 38Z',milk,ink,4);
    for(let k=0;k<6;k++)line(`M${-36+k*17} ${15-abs(3-k)*2}l4 ${25+4*sin(k)}`,ink,3);
    eyes(14,-10,1.51,t,4,3);
    line('M-43 -51L14 -25 56 -52',ink,13);
    oval(29,11,24,15,scarlet,ink,5);
    path('M-55 -57L-68 -97L-28 -77L-5 -115L18 -77L51 -101L40 -58Z',gold,ink,5);
    box(-56,-71,99,18,6,lemon,ink,4);ruby(-4,-68,14);
    for(let j=0;j<3;j++)curls(-66,-31+j*26,19);
  });
  twinkle(117,-270,29,t*6);twinkle(-173,-64,21,t*7);
}

// Canto VI. All three heads have their eye on the same bone.
function bone(){
  path('M-42 -12Q-61 -38 -77 -26Q-94 -16 -79 2Q-91 23 -71 28Q-53 33 -45 12L42 12Q65 39 77 22Q87 9 75 -2Q88 -20 69 -28Q52 -34 39 -12Z',milk,ink,5);
  line('M-73 -17Q-66 -24 -59 -16M-32 -4H35',white,6);
}
function hound(t,id){
  const s=sin(t*5),q=cos(t*5),p=sin(t*8);
  const col=[plum,copper,'#a54139'][id],shade=[black,'#8e3d2e',wine][id];
  const jump=pow(beat(t*3.6),3);
  for(let f of [-1,1])at(f*59,-36,.12*q,()=>{
    if(id===0){
      path('M-11 10Q35 -3 28 -63Q63 -4 19 45Z',col,ink,6);
      path('M8 10Q31 1 33 -19Q40 4 25 20Z',rose,ink,3);
    }else if(id===1){
      at(0,0,.17*s,()=>{
        path('M-12 27C4 -2 44 25 46 -35Q41 -96 7 -90Q-36 -84 -12 27Z',shade,ink,5);
        path('M2 -9Q-22 -86 13 -73Q48 -63 30 -14Z',pink,ink,4);
      });
    }else{
      path('M-15 2Q39 -31 59 19C68 87 21 101 15 44L14 27Z',shade,ink,6);
      line('M36 17Q49 34 35 55',rose,6);
    }
    // Horn ridges.
    path('M-23 1Q-24 -27 -10 -50Q-10 -67 -6 -72Q-2 -41 18 -14L0 9Z',gold,ink,5);
    line('M-13 -38L2 -38M-21 -14L12 -19',ochre,5);
  },f,1);
  path('M-80 -7 L-94 -16L-78 -43Q-39 -90 -12 -72L-20 -92L5 -82L20 -93L29 -71Q69 -67 83 -24L98 -7L82 -7L94 34L76 27L67 54Q42 72 0 77Q-45 76 -74 43L-84 57L-86 24L-100 30Z',col,ink,6);
  // Hinged lower jaw, panting tongue and ivory teeth.
  at(0,41,0,()=>{
    path('M-64 -19C-67 88 52 113 65 -18Z',shade,ink,5);
    path('M-56 -14Q-57 55 -3 59Q50 60 57 -18Z',black,ink,5);
    mirror(()=>path('M29 46L40 14L47 31Z',milk,ink,3));
    const x=13*q,y=103+11*p;
    path(`M-27 37Q-31 78 ${x-31} ${y}Q${x} ${y+31} ${x+31} ${y}Q31 63 27 37Q-3 21 -27 37Z`,pink,ink,5);
    line(`M-2 41Q-4 67 ${x} ${y-11}`,red,4);
    line(`M${x+16} ${y}l6 -10`,milk,5);
    mirror(()=>path('M-5 -2L8 24L19 0Z',white,ink,3));
  },1,.67+.12*s+.17*jump);
  at(0,.9*p,0,()=>{
    eyes(1,-7,1.74,t,(id?6:0),-5);
    if(id===0)line('M-50 -53Q-23 -48 0 -30Q19 -46 54 -54',black,11);
    if(id===1)line('M-55 -36Q-35 -60 -17 -56 M3 -54Q19 -65 39 -49',ink,7);
    if(id===2)line('M-66 -37Q-23 -38 -5 -27 M13 -23L46 -52',ink,8);
    mirror(()=>{
      path('M25 28L36 72Q52 62 54 21Z',white,ink,4);
    });
    path('M2 10 C-76 -23 -99 64 -19 45L-1 37Q22 54 54 37C85 8 40 -18 2 10Z',milk,ink,5);
    for(let f of [-1,1]){for(let [x,y] of [[23,24],[32,30],[41,21]])dot(f*x,y,3,ink);}
    oval(0,5,32,21,black,ink,5);oval(-6,-3,13,6,white,null,0,-.3);
    line('M0 24L-1 37',black,5);
  });
  // Loose foam flung by each bark.
  for(let f of [-1,1]){
    const u=(t*1.81+(f<0?.5:0))%1;
    oval(f*(60+57*u),52+97*u*u,6*(1-u)+1,14*(1-u)+2,mint,ink,2,-.7*f);
  }
}
function paw(){
  path('M-38 -86Q-13 -107 31 -80L75 -28Q84 -2 47 0H-43Q-72 -13 -54 -52Z',plum,ink,6);
  for(let i=0;i<3;i++)at(-43+i*35,-13,0,()=>{
    oval(0,-20,22,28,plum,ink,4);
    path('M-7 -19Q10 -28 13 5L-11 3Z',milk,ink,4);
  });
}
function cerberus(t){
  const s=sin(t*4),b=cos(t*5);
  mirror(()=>path('M13 -38C97 -271 290 -151 282 -29L265 -46L271 -13L139 -39Z',plum,ink,6));
  oval(0,-128,209,113,plum,ink,6);
  for(let f of [-1,1]){
    const q=sin(t*4+f);
    at(f*163,-195+19*q,.25*f+.085*s,()=>hound(t+f*1.3,f<0?1:2),-.94*f,.94);
  }
  // The three necks end in one vast collar.
  path('M-139 -173Q-6 -103 137 -175L153 -98Q15 6 -152 -103Z',plum,ink,6);
  path('M-141 -130Q-16 -70 143 -138L150 -83Q4 -6 -149 -86Z',red,ink,6);
  for(let f of [-1,1]){
    at(f*(164+10*s),-8,-.03*f,()=>paw(),f,1);
    for(let j=0;j<3;j++)at(f*(48+33*j),-71-4*j-5*j*j,-.8*f,()=>{
      dot(0,0,12,gold,ink,4);dot(-3,-2,4,lemon);
    });
  }
  at(s*10,-245-24*beat(3.6*t)**3,.08*b,()=>hound(t,0),1.1,1.08+.075*s);
  at(0,-54,.12*s,()=>{
    ruby(0,0,43,wine);at(0,1,0,bone,.385);
  });
  at(47*cos(t*3.6),-376-12*sin(t*3.6),.2*sin(t*5),bone,.84);
  twinkle(-134,-369,23,t*5);twinkle(154,-336,29,t*6);
}
function spaghetti(t){
  const lift=beat(4*t),swirl=sin(t*8),y=-181+20*swirl;
  const x=151-75*lift;
  path('M-135 -150Q-208 -102 -156 -7L47 -9Q72 -64 26 -150Z',wine,ink,6);
  path('M-130 -138L-66 -33L10 -142Z',milk,ink,5);
  // A pasta fork and a forearm turning together.
  hose(`M3 -119Q122 -2 ${x+7} ${y+52}`,19);
  at(-66,-194-7*swirl,.03+.09*lift,()=>{
    const col=peach;
    for(let j=0;j<5;j++)curls(-89+j*37,-65+12*sin(j*2),28,copper);
    oval(0,0,110,86,col,ink,6);
    dot(-90,18,25,col,ink,5);
    line('M-102 17Q-90 -2 -87 24',red,5);
    path('M-105 -29Q-113 -84 -76 -72Q-65 -110 -7 -97L37 -90Q51 -54 -9 -60Q-39 -30 -63 -48L-80 -14Z',copper,ink,5);
    line('M-77 -58Q-41 -83 1 -79',rose,6);
    eyes(29,-15,1.59,t,5,1);
    line('M-10 -49Q-2 -70 16 -64M49 -58L74 -55',ink,6);
    oval(62,10,26,17,rose,ink,4);
    ooh(76,43,1.46,6*t);
    oval(-12,24,26,13,rose,null);
    for(let j=0;j<4;j++)dot(6+j*10,49+cos(j*3)*4,2.4,ink);
  });
  // One impossible noodle winds all the way back to the plate.
  const noodle=`M11 -153Q${x-43} ${y+47} ${x} ${y} Q${x+26} -128 80 -57`;
  line(noodle,ink,17);line(noodle,lemon,10);
  at(x,y,.12*swirl,()=>{
    path('M-5 83L-5 5Q-26 -4 -23 -47L-14 -46L-11 -21L-6 -21L-5 -51L3 -51L6 -21L12 -22L16 -47H24Q28 -3 6 5L6 83Z',white,ink,4);
    for(let j=0;j<4;j++)box(-27,-21+j*9,56,10,5,j===3?gold:lemon,ink,2);
  });
  glove(x+14,y+64,.59,.5,'fist',-1);
  path('M-112 -46H147Q136 -2 70 -5H-59Q-96 -6 -112 -46Z',jade);
  for(let j=0;j<14;j++)at(-65+13*j,-44-20*sin(pi*j/13),.35*sin(j),()=>{
    oval(0,0,23,13,j%2?gold:lemon,ink,3.5);
    line('M-13 3Q-14 -10 11 -5',ochre,3);
  });
  for(let j=0;j<4;j++)ruby(-55+j*48,-65-7*sin(j),13);
  box(-113,-51,268,16,7,white,ink,4);
  // Little hungry tomato.
  at(-133,-65+6*swirl,.1*swirl,()=>{
    dot(0,0,50,scarlet,ink,5);eyes(2,-1,1.08,t+1,4,-3);ooh(14,26,.75,t*4);
    path('M-2 -42L-40 -54L-15 -57L-15 -77L0 -57L28 -69L18 -54L41 -47Z',mint,ink,4);
    hose('M-42 -1Q-79 24 -52 41',9);glove(-55,36,.17,.27,'open');
    hose('M39 3Q88 5 72 -40',9);glove(72,-40,-.97,.28,'open');
  },.86);
}
function pie(x,y,s,a,t){
  at(x,y,a,()=>{
    path('M-56 -5Q-50 -40 -3 -38Q46 -36 61 -1Z',gold,ink,4);
    for(let j=0;j<3;j++)line(`M${-10+16*j} -31l-6 13`,ochre,5);
    path('M-62 -2H62L45 21H-44Z',red,ink,4);
    for(let j=0;j<7;j++)line(`M${-39+13*j} 4l-2 10`,rose,4);
    box(-65,-9,130,13,6,milk,ink,4);
    dot(-3,-40,10,scarlet,ink,3);line('M-3 -49Q-3 -59 9 -56',jade,4);
  },s);
}
function baker(t){
  const p=sin(4*t),q=cos(4*t),rise=beat(4*t);
  const x=38+8*p;
  for(let f of [-1,1]){
    hose(`M${43*f+35} -79Q${50*f+31} -27 ${53*f+41} -24`,17);
    shoe(45+f*53,-21,0,.53,f,scarlet);
  }
  path('M-14 -176Q-68 -99 -42 -46Q53 -27 119 -53L83 -164Z',milk,ink,5);
  line('M-5 -141L32 -121V-49M103 -70Q79 -45 -45 -66',ink,4);
  for(let k=0;k<3;k++)dot(45,-120+k*21,4.8,ink);
  at(x,-199-8*q,.14*p,()=>{
    for(let j=0;j<5;j++)dot(-47+j*23,3-32*sin(j),25,black,ink,4);
    oval(-7,-4,60,54,copper,ink,5);
    path('M-57 -42L-58 -69C-93 -69 -93 -111 -49 -101Q-26 -145 -5 -111Q15 -131 29 -108Q69 -123 67 -83L48 -69L47 -39Z',white,ink,5);
    box(-61,-66,112,23,8,cream,ink,4);
    line('M-31 -69L-38 -86 M-13 -68L-11 -87 M13 -70L20 -89',ochre,4);
    eyes(-26,-2,1.19,t,-4,0,true);
    oval(-54,16,15,10,rose,ink,4);
    dot(30,29,9,gold,ink,3);
    ooh(-31,31,.82,5*t);
    for(let j=0;j<3;j++){
      const u=(t*1.5+j*.33)%1;
      oval(59+28*u,-24+j*23+33*u*u,5*(1-u)+.5,13*(1-u)+.5,mint,ink,2,-1);
    }
  });
  hose(`M-16 -126Q-37 -59 -115 ${-83+10*p}`,14);
  glove(-66,-72+9*p,.4,.4,'open',-1);
  at(-120,-106+9*p,.045*p,()=>{
    box(-82,-6,168,14,6,milk,ink,5);
    for(let j=0;j<3;j++)pie(-3+j*3*p,-24-j*38,.91,.05*p,t);
    pie(21*p,-145-36*rise,.86,.2*p,t);
  });
  hose(`M88 -127 Q156 -50 151 ${-137+13*p}`,14);
  glove(151,-137+13*p,-1.5,.33,'open');
  pie(147,-184-51*(1-rise),.71,.17*q,t);
  at(-115,-49,0,()=>{
    path('M-47 -21Q-42 -66 0 -62Q52 -63 50 -20Z',cream);
    path('M-52 -21L-38 17H42L52 -21Z',pink);
    dot(0,-63,9,red,ink,3);
    eyes(0,-32,.83,t+1,2,-2);mouth(0,-9,0,.63,t*8);
    for(let f of [-1,1]){
      hose(`M${20*f} 11Q${32*f} 19 ${36*f} 32`,8);
      shoe(38*f,35,.05,.26,f,gold);
      hose(`M${45*f} -8Q${86*f} -2 ${75*f} ${-29-14*q*f}`,7);
      glove(75*f,-29-14*q*f,-1.15*f,.21,'open',f);
    }
  },.92);
}
export function upper(i,part,t){
  if(i===1){
    if(part===0)homer(t);
    else library(t+(part===1?1:0),part===1);
  }else if(i===2){
    if(part===0)at(-6,-22,0,()=>lovers(t),.92);
    else if(part===-1)at(0,-8,0,()=>minos(t));
    else at(10,-29,-.12,()=>lovers(t+3.1,true),.655);
  }else{
    if(part===0)cerberus(t);
    else if(part===-1)spaghetti(t);
    else baker(t);
  }
}
