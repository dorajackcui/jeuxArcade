// IV–VI. The wheel spins, the oar dips, the tombs won't stay shut.
import {c,at,path,line,box,oval,dot,spark,pi,inside,
  ink,blue,jade,sea,milk,cream,ochre,gold,red,scarlet,wine,rose,white} from './ink.js';
import {hose,glove,shoe} from './hands.js';
const {sin,cos,abs,max,min,pow}=Math;
const mint='#96d6c2',copper='#af5324',coal='#322735',slate='#425260',
  spice='#df8551',pale='#ffd199',brick='#922631',dust='#a78765',aqua='#57b2ac',
  brass='#f79324',lemon='#ffe66c',peach='#ffa66b',lapis='#233954';
const mirror=draw=>{for(const f of [-1,1])at(0,0,0,()=>draw(f),f,1)};
const pulse=(a,d=7)=>pow(.5+.5*cos(a),d);
const spin=(t,d=1)=>((t/d)%1+1)%1;

function eyes(t,angry=false,dx=0,closed=false){
  for(const s of [-1,1]){
    const x=17*s;
    oval(x,-6,17,24,white,ink,3.5,.115*s);
    if(closed||sin(t*2.51)>.996) {
      line('M'+(x-9)+' -5q7 -8 18 0',ink,4);
    }else at(x+dx+3*sin(3*t),-3+3*cos(t*3.4),-.04*s,()=>{
      oval(0,0,10,16,ink,null);
      path('M-11 -8L1 -4L-12 0Z',white,null);dot(4,-9,2.8,white);
    });
  }
  if(angry)mirror(()=>path('M1 -22 Q13 -23 40 -40 Q42 -25 2 -15Z',ink,ink,2));
}
function face(id,t,state=0){
  const hair=[ink,ink,ochre,slate,milk,wine,ink,cream][id%8];
  const skin=[peach,pale,spice,scarlet,pale,peach,peach,spice][id%8];
  mirror(()=>{
    if(id===4||id===7||id===5){
      for(let a=0;a<4;a++)dot(42+5*sin(a),-31+14*a,17,hair,ink,4);
    }
    dot(46,6,13,skin,ink,4);
    line('M44 8q8-11 10-2',wine,3);
  });
  path('M-44 7C-57 -28 -36 -55 -6 -56Q51 -60 46 5C66 52 -40 77 -44 7Z',skin,ink,5);
  // caps, clerical fringe, and the boxers' forelocks
  if(id===0){
    path('M-36-28Q-15 -66 35-36Q7 -49 -13-39Q-29-14-44-2L-49-28Z',hair);
    path('M-65 -25Q-44-58 17-56Q38-59 54-37Q33-31-65-25',red);
    path('M-68-23Q-57 -50-20-53L-5-82L27-83L35-51Z',scarlet);
    line('M-58-27Q-16-44 50-37',gold,5);
    path('M-50-24L-47 13L-28-31Z',wine,ink,3);
  }else if(id===1||id===6){
    path('M-50 1Q-69-48-34-50Q-52-65-56-65Q-30-68-15-51Q-15-76 16-74Q11-66 11-55Q47-66 46-28L29-39Q6-40-15-23L-17-39Q-32-16-50 1Z',hair);
    line('M-45-28q4-12 18-14M4-49l9-3',slate,4);
    if(id===1){
      path('M-56-43L-48-83L29-89L38-51Z',jade);
      line('M-49-58L34-66M-48-66L33-74',gold,5);
      box(-61,-53,117,13,6,ink,ink,4);
    }
  }else if(id===2||id===3){
    path(id===2?'M-45-8C-66-30-64-48-35-41Q-53-83-7-64Q7-85 34-62Q58-42 42 -19Q1 -60-45 -8Z':
      'M-44-9L-55-31L-41-26L-56-52L-26-42L-32-70L-4-53L1-69L20-49L46-58L42-34Q-16-44-44-9Z',hair);
    line('M-41-27q12-13 23-15',id===2?gold:mint,3);
    if(id===3)box(-46,-42,95,11,4,white,ink,3.5);
  }else if(id===4){
    path('M-48-22L-62-86L-22-68L2-105L24-68L61-91L48-22Z',gold);
    for(const [x,y] of [[-62,-86],[2,-105],[61,-91]])dot(x,y,7,lemon,ink,3);
    box(-54,-49,109,22,5,brass,ink,4);
    for(let n=-2;n<=2;n++)dot(20*n,-38,6,n%2?cream:red,ink,2);
  }else if(id===5){
    path('M-50-21Q-54-58-23-58L-9-72Q29-58 58-59L48-26Q2-36-50-21Z',red);
    line('M-42-31Q7-42 46-36',lemon,5);
  }else{
    box(-50,-46,101,14,6,milk,ink,4);
    if(id===7)line('M-24 -52Q-22-75-37-74 M-20 -55q6-18 17-12',ink,4);
  }
  at(4,0,0,()=>eyes(t,state===1,3,state===3));
  if(id===5||id===7) {
    for(const s of [-1,1])oval(4+18*s,-4,19,17,null,ink,4);
    line('M-15-12L-42-20',ink,4);
  }
  if(state===2||state===3){
    oval(6,30,13,10+5*cos(t*9),ink,ink,3,-.2);
    oval(4,34,8,3,scarlet,null);
  }else{
    const snarls=state===1;
    path(snarls?'M-24 39Q-13 15 7 23Q20 27 37 23Q26 46-24 39Z':
      'M-28 17Q3 28 33 14Q36 37 12 41Q-19 44-28 17Z',white,ink,3.5);
    line(snarls?'M-12 29L-13 38M1 23L1 38M18 25L16 36':'M-14 23L-11 32M-1 26L1 40M17 21L20 36',ink,2.7);
  }
  oval(13,13,17,10,id===3?red:scarlet,ink,3.8,-.18);
  oval(17,9,6,2.8,white,null);
}
function coin(r,turn=0){
  at(0,0,turn,()=>{
    dot(0,0,46,copper,ink,4);
    dot(-2,-4,44,gold,ink,4);
    dot(-2,-4,35,brass,ochre,3);
    line('M-39 0A37 37 0 0 1-7-40M15 27Q29 20 30 12',lemon,5);
    path('M-2 -34L5 -13L25 -5L6 3L-2 26L-10 4L-28 -5L-9 -12Z',lemon,ochre,2);
    spark(-13,-27,10,white);
  },r/50);
}

// A pair of labourers pushing one giant coin each. Their palms stay on the
// milled rim. The clerics and dandies on the two sides trade the same load.
function weights(part,t){
  const clerks=part<0;
  const a=(clerks?4.52:4.13)*t+(clerks?0:1.6);
  const x=101+15*sin(a*.56);
  at(-14*part,0,0,()=>{
    for(let j=0;j<2;j++){
      const p=a+j*1.4,hop=abs(sin(p))*10;
      const X=x-243+103*j,Y=-101-9*j-hop;
      at(X,Y,.05*sin(p),()=>{
        for(const s of [-1,1]){
          const u=-23+40*s*cos(p),v=-15-Y-19*max(0,s*sin(p));
          hose('M0-12Q'+(u+45)+' 10 '+u+' '+v,16);
          shoe(u,v-6,-.18-.15*max(0,s*sin(p)),.49,1,clerks?brass:scarlet);
        }
        hose('M25-54L31-109',16);
        path('M-32 -5Q-23 -67 26 -78L62 -59Q77 -35 39 -1Q12 21-32 -5Z',clerks?(j?wine:red):(j?jade:blue));
        line('M-22-9L12 1M-21-20L18-9',gold,4);
        path('M18-68L62-45L32-35Z',milk);
        at(30+6*sin(p),-117-10*j+7*cos(p),.2+.08*cos(p),()=>face(j?(clerks?0:1):(clerks?5:6),t+.4*j,j?1:2),.95);
        const reach=j?49:94;
        if(!j){
          hose('M18 -47 Q'+(60+17*sin(p))+' -5 '+reach+' -50',15);
          glove(reach,-50,-.23,.36,'open');
        }
      });
      if(j)for(let n=0;n<2;n++)
        hose('M'+(X+21)+' '+(Y-42)+'Q'+(X+42)+' '+(Y+4)+' '+(x-77-9*n)+' '+(-149+38*n),15);
    }
    at(x,-97,-.3*sin(a*.56),()=>{
      coin(92);
      for(let j=0;j<24;j++)at(0,0,pi*j/12,()=>line('M77 0h6',wine,2.5));
      dot(0,0,42,jade,ink,4);
      path(clerks?'M-5 -33H6V-7H32V5H6V31H-5V5H-32V-7H-5Z':'M-32-7H32V7H-32Z',lemon);
    });
    for(let j=0;j<2;j++)at(x-73-j*9,-149+38*j,.03,()=>glove(-21,1,-.52,.45,'fist'));
    const drag=sin(a*.56);
    for(let j=0;j<3;j++){
      const h=spin(t+j/3,1.76);
      at(x-34+78*j/2+14*sin(6*h),-197-96*sin(h*pi)-j*13,.26*j,()=>coin(18+j*2,a),.25+.73*abs(sin(7*t+j)),1);
    }
    at(x+57,-223,0,()=>spark(0,0,12+9*drag,lemon));
  },-part*.935,1);
}

function plutus(t){
  const a=t*3.75,rock=sin(a),laugh=pulse(a*.5,3);
  // Fortune's wheel
  at(0,-200,0,()=>{
    dot(0,0,197,wine,ink,6);dot(0,0,188,gold,ink,4);
    dot(0,0,176,red,ink,4);dot(0,0,144,blue,ink,5);
    for(let i=0;i<24;i++)at(0,0,pi*i/12+.405*t+.16*sin(a*.6),()=>{
      if(i%3===0){
        box(-11,0,22,143,4,ochre,ink,4);
        line('M-6 0V139',gold,4);
        dot(0,161,13,milk,ink,3);
        dot(0,161,6,red);
      }else{
        line('M-17 148L-21 171',gold,4);
        spark(0,161,11,gold);
      }
      if(i%2===0)dot(0,190,5,white,ink,2);
    });
  });
  // A pair of arms pitching the treasury into the air.
  mirror(f=>{
    const k=a+f*1.57,dx=211+17*sin(k),dy=-171-42*cos(k);
    hose('M51 -150Q222 3 '+dx+' '+dy,25);
    glove(dx,dy,-.68+.3*cos(k),.62,'open');
    for(let i=0;i<4;i++){
      const p=spin(t+i*.3+f*.12,1.24);
      at(222+38*sin(pi*p)+i*3,-225-(89+22*i)*sin(pi*p),0,()=>coin(23-i*1.5,k),.2+.8*abs(cos(k*2+i)),1);
    }
    spark(202,-329,11+7*sin(k),white);
  });
  at(0,-25,.03*rock,()=>{
    path('M-89-7Q-119-98-64-151L59-161Q111-118 89-7Z',jade);
    path('M-48 -140L0 -24L58-144Z',cream);
    mirror(()=>path('M5 -28L63-65L42-78L72-91L61-144L48-136Z',blue));
    mirror(()=>path('M0-109Q72-145 42-77Q27-78 0-100Z',red));
    dot(0,-101,15,gold,ink,4);
    for(let i=0;i<2;i++)dot(31,-48+24*i,7,gold,ink,3);
    // The wolf in a financier's clothes.
    at(7*rock,-202-14*laugh,.07*rock,()=>{
      mirror(()=>{
        path('M53 -47Q112-131 117-115Q117-70 86-23Z',ink);
        path('M71 -53L107 -97L93 -52Z',rose);
      });
      path('M-106 -12C-110-142 107-135 105-11L126-24L108 6L123 9L93 33Q81 83 2 88Q-80 86-101 38L-123 17L-104 14L-129-15Z',coal,ink,7);
      path('M0 -54C-39-105-94-46-73-3Q-120-10-94 35Q-78 74 1 87Q80 80 93 44Q117 -5 72-5Q82-93 0-54Z',peach);
      at(0,-27,.06*rock,()=>eyes(t,true,0),1.63,1.5);
      // Gold monocle with chain
      dot(28,-32,39,null,gold,6);
      line('M63 -14Q113 126 140 -16',ink,7);
      line('M63 -14Q113 126 140 -16',gold,4);
      at(0,13,0,()=>{
        path('M-76-6Q-8 17 74-4Q57 68-4 62Q-48 60-76-6Z',ink);
        path('M-65 1Q-12 18 63 2L50 21Q-16 36-58 14Z',milk,null);
        for(const x of [-42,-22,1,22,43])line('M'+x+' 7v17',ink,3);
        mirror(()=>path('M40 7L57 3L48 38Z',white,ink,3));
        path('M-31 50Q-20 31-6 42Q15 36 21 51Q-10 62-31 50',scarlet,null);
      },1,.8+.14*sin(11*t)+.32*laugh);
      oval(0,-4,44,21,milk,ink,5);
      oval(-1,-11,30,16,ink);
      oval(-9,-17,11,4,milk,null);
      at(-6,-94,-.1-.06*rock,()=>{
        path('M-54-55L45-55L42-4H-43Z',ink);
        box(-53,-61,100,13,6,slate,ink,4);
        path('M-48-30H44V-8H-46Z',scarlet);
        box(-77,-12,156,19,7,ink,ink,4);
        line('M-68-6L65-6',slate,4);
        coin(17);
      });
    },1+.06*rock,1-.047*rock);
  });
  for(const f of [-1,1])at(0,0,0,()=>{
    for(let i=0;i<3;i++){
      const x=86+63*i;
      for(let n=0;n<8-2*i;n++)oval(x,-12-8*n,34,9,n%2?gold:brass,ink,3);
      oval(x,-68+16*i,24,4,lemon,null);
    }
    at(256,-26,.1,()=>coin(22));
  },f,1);
  at(0,-40,-.08*rock,()=>coin(40));
}

// V. A current of jade mud ties the little proscenia together.
function foam(t,wide=false){
  const n=wide?7:5;
  at(0,-23+2*sin(4*t),0,()=>{
    for(let j=0;j<n;j++){
      const k=4*t+2*j;
      at((j-(n-1)/2)*74,0,0,()=>{
        path('M-56 9Q-30-2-30-12Q-20-41 6-26Q-11-24-7-13Q11 2 28-8Q30-25 53-28Q35-9 53 13Q0 22-56 9Z',jade,ink,4);
        path('M-47 5Q-28-2-26-15Q-24-26-3-26Q-27-6 7 2Q29 6 37-12Q31 15 8 10Q-19 9-26 1Z',mint,null);
        line('M-24-11Q-27-21-16-23',white,3);
      },1,.96+.16*sin(k));
    }
  });
}
function splash(t){
  for(let j=0;j<5;j++){
    const p=spin(.93*t+j/5),wind=j%2?1:-1;
    const h=(70+14*j)*4*p*(1-p);
    at(wind*(17+30*p),-h,wind*(p-.4)*2.8,()=>{
      path('M0 -15Q-15 0-3 7Q14 10 0-15Z',mint,ink,3);
      dot(0,1,2,white);
    },.68+.3*sin(p*pi));
  }
}
function wrath(t){
  const p=4.3*t;
  for(const f of [-1,1])at(0,0,0,()=>{
    const attack=pulse(p+(f===1?pi:0)),hit=pulse(p+(f===-1?pi:0)-.47);
    const X=-108+20*attack-12*hit,Y=-123+9*sin(p+f)-12*hit;
    const trim=f<0?lapis:scarlet;
    splash(t+.31*f);
    // A parry, then a haymaker
    at(X,Y,.12+attack*.16-hit*.27,()=>{
      hose('M-5-7L-2-59',21);
      path('M-62 93Q-34-3 -14-17Q30 -21 48 23L61 95Z',trim);
      for(let i=0;i<3;i++)line('M-36 '+(29+i*21)+'h76',f<0?mint:gold,8);
      hose('M-22 22Q-86-24-34-45',15);
      glove(-32,-44,-.86,.49,'fist');
      at(2,-78-9*sin(p*f),-.04+.26*attack-.18*hit,()=>face(f<0?2:3,t+.18*f,hit>.52?3:1),1.19+.1*hit,1.21-.13*hit);
    });
    const dx=X+47+119*attack,dy=Y+5-70*attack+12*sin(2*p+f);
    hose('M'+(X+20)+' '+(Y+32)+' Q'+(X+66)+' '+(Y+69)+' '+dx+' '+dy,19);
    glove(dx,dy,-.38+.22*attack,.51+.06*attack,'fist');
    if(hit>.07){
      at(-107,-292,-.15,()=>{
        spark(0,0,46,ink,8,.4);spark(0,0,39,lemon,8,.36);
        spark(0,0,17,scarlet,5,.6);
        spark(74,4,16,gold,5,.44);spark(-57,23,12,white,4,.38);
      },hit);
    }
    at(-146,-35,0,()=>splash(t+.23*f));
  },f,1);
  foam(t);
}
function sullens(t){
  for(let j=0;j<3;j++){
    const k=2.71*t+.62+2.1*j;
    const v=(1+sin(k))*.5;
    const h=40+85*v;
    at(116*(j-1),-11,.04*cos(k),()=>{
      if(j!==0)at(49,-8,0,()=>splash(t+j*.26));
      hose('M-22-11Q-68 '+(-h-15)+' -30 '+(-h-32),16);
      if(j===1)glove(-28,-h-32,-1.66+.3*sin(k),.41,'open');
      inside('M-160 -341H160V-7H-160Z',()=>{
        at(-12,-h,.17*sin(k),()=>face([7,1,5][j],t+.3*j,v>.66?2:1),j===0?-1.07:1.05,1.06);
      });
      for(let n=0;n<3;n++){
        const g=spin(t+n*.72+j*.2,2.13);
        if(g>.965)continue;
        const r=(5+7*g)*(j===1?1.56:1);
        const x=18*sin(g*8+n)+50,y=-79-221*g;
        dot(x,y,r,jade,ink,3);dot(x+.2*r,y-.3*r,r*.32,white);
        oval(x-3,y+4,r*.4,r*.2,aqua,null);
      }
    });
  }
  at(-144,-36,.17+.25*cos(t*5),()=>{
    hose('M0 5Q-44 -40-27-108',18);
    glove(-27,-108,-1.45,.49,'open');
  });
  foam(t+4);
}
function ferryman(t){
  const a=t*3.36,u=sin(a),v=cos(a);
  at(0,-34+5*u,.034*u,()=>{
    // Warped prow and gold-painted eye
    path('M-262-130Q-200-70-70-74L134-69Q215-76 245-162L284-176Q277-25 181-8H-196Q-256-46-262-130Z',copper,ink,7);
    path('M-241-105Q-28-7 196-93Q157-45-77-41Q-192-42-241-105Z',coal);
    at(-37-41*u,-142-8*v,.14-.18*u,()=>{
      path('M-97 99Q-114-31-50-63Q25-111 80-4L93 97Z',brick,ink,7);
      for(const y of [-9,24,56]){
        line('M-87 '+y+'q81 37 163 1',scarlet,17);
        line('M-84 '+(y-5)+'q81 38 163 2',rose,4);
      }
      path('M-72 -56L19 -25L69 -53L49 9L18-14L-26 15Z',gold);
      at(0,-114+10*sin(2*a),-.04+.12*sin(a+.8),()=>{
        path('M-63 19C-106-39-88-103-16-102Q69-111 91-45Q92 59 1 63Q-45 63-63 19Z',spice,ink,7);
        path('M-76-12Q-130 -59 -111-12Q-98 5-75 19',scarlet);
        path('M-91-42Q-126-83-47-116Q-4-142 50-103Q84-91 87-67L16-66L-34-6L-68 6Z',red);
        path('M-101-38Q-15-108 94-76L89-43Q-7-59-78-9Z',brass,ink,6);
        line('M-93 -32Q4 -92 86-63',lemon,6);
        dot(-87,-18,12,gold,ink,4);oval(61,-65,13,11,red,ink,4);
        at(29,-8,.19,()=>eyes(t,true,5),1.51,1.39);
        // Moustaches blow back with every stroke
        path('M-71 -2L-45 28L14 12L83 22Q84 81 31 106L33 89Q-18 136 -100 103L-72 89Q-124 80 -141 37L-93 50Q-114 16 -98-5L-68 29Z',lapis,ink,7);
        line('M-101 62Q-82 77 -53 74M-68 103Q-47 105-28 95',sea,5);
        path('M-11 54Q28 36 63 46Q57 82 10 80Z',ink);
        path('M3 55Q28 42 59 49L51 60L6 69Z',milk,null);
        line('M18 52l3 14M35 50l5 13',ink,3);
        at(27,21,.17*sin(2*a),()=>{
          path('M5 0C-46-22-66 64-108-9Q-97 70-34 32L-7 18L31 33Q88 64 99-2Q80 28 54 16Q14-21 5 0Z',ink);
          line('M-67 29Q-44 27-31 12M33 10Q57 34 76 24',slate,5);
        },1+.06*u,1);
        oval(52,16,37,19,scarlet,ink,5,.19);
        oval(62,9,13,5,milk,null,.21);
        line('M-140 -19l-31-16M-137 -40l-22-25',milk,7);
      });
    });
    path('M-265-143Q-139 -57 147-90Q188-101 230-147Q212-16 151-9H-188Q-259-51-265-143Z',jade,ink,6);
    line('M-256-127Q-161-43 162-80Q210-98 222-128',gold,11);
    line('M-212-47Q-99-19 140-47',ochre,9);
    for(let i=0;i<9;i++)dot(-187+43*i,-66+11*sin(pi*i/8),6,cream,ink,3);
    path('M175 -47Q185-153 252-185Q312-210 276-151Q242-140 247-104Q240-26 175-47Z',brass);
    oval(220,-106,27,16,white,ink,5,-.67);
    dot(222,-108,12,ink);dot(226,-111,3,white);
    line('M192-86q18 19 38 18',ink,4);
    line('M229-157Q267-192 276-173',lemon,6);
    // Both hands follow a single rigid sweep.
    const ox=2+24*sin(a-.5),oy=-133+13*cos(a),theta=.425+.056*v;
    const along=d=>[ox+d*cos(theta),oy+d*sin(theta)];
    for(const f of [-1,1]){
      const [x,y]=along(f*114);
      hose('M'+(f*69-37-41*u)+' -140Q'+(f*165-53-22*u)+' '+(f===1?-146:-78)+' '+x+' '+y,24);
    }
    at(ox,oy,theta,()=>{
      box(-245,-11,484,22,8,gold,ink,5);
      line('M-238-4H204',milk,4);
      path('M164 -10L199-27H264Q284-4 264 28H199L164 10Z',copper,ink,5);
      line('M184 0H253M214-14H261M214 13H255',brass,5);
      for(const s of [-1,1])glove(s*114,23,-1.57,.585,'fist');
    });
  });
  at(225,-39,0,()=>splash(t));
  at(-238,-35,0,()=>splash(t+.33));
  foam(t,true);
}

// VI. Three lots in the cemetery of Dis. Fire tongues on several different
// clocks, a pillar of spectral smoke, and a set of opposable coffin lids.
function fire(t,x,y,w,h){
  const a=sin(t*8.6+x),b=sin(t*10+x*.1);
  at(x,y,.13*a,()=>{
    path('M-29 -3C-59 -36 -14 -57 -39 -95Q-17 -87 -12 -70C14 -108 -13 -103 -8 -136Q18 -116 22 -78Q31 -90 29 -102C62 -71 17 -60 42 -57Q47 -64 52 -69Q59 -13 29 -3Z',scarlet,ink,4);
    path('M-15 -3Q-41 -29 -23 -62Q-19 -43 -11 -46Q4-72-1-98C25 -87 7 -48 21 -52L34 -71Q12 -32 39-45Q34-10 22 -3Z',gold,null);
    path('M-7 -3Q-21-26 5 -54Q-1-29 15-29L22-33Q22 -11 10 -3Z',lemon,null);
  },w*.0105,h*.007*(1+.12*b));
}
function embers(t,x,y,w=40){
  for(let j=0;j<4;j++){
    const u=spin(t+j*.344,1.62);
    at(x+w*cos(5*u+j),y-77*u,.6*sin(5*u),()=>{
      path('M0-15Q-17 1 -7 8Q8 15 0-15Z',j%2?gold:scarlet,ink,2);
    },(1-u)*.81+.22);
  }
}
function lid(x,y,a,s=1){
  at(x,y,a,()=>{
    path('M-12 14L-17-4L-2-26H163L170-2L156 14Z',dust,ink,4);
    box(-17,-3,190,21,5,cream,ink,5);
    line('M5 5H136',copper,4);
    for(const x of [-3,159])dot(x,8,5,gold,ink,3);
    for(const x of [12,19,47,110,115,122])line('M'+x+'-20l-9 13',milk,3);
  },s,abs(s));
}
function tomb(t){
  // Recessed arches on an antique marble chest
  path('M-222 -78H222L205-12H-205Z',brick,ink,6);
  for(let i=-3;i<=3;i++)at(56*i,-40,0,()=>{
    path('M-22 26V-5Q-2-49 22-5V26Z',ink,brass,4);
    line('M-12 14V-4L-3-13M9 14V-4L3-13',red,4);
    spark(0,0,10,lemon);
  });
  box(-212,-26,424,18,5,copper,ink,5);
  line('M-207-19H202',brass,4);
  box(-230,-96,460,28,6,brass,ink,5);
  box(-223,-90,446,11,3,cream,ink,3);
  for(let i=-5;i<=5;i++)dot(i*40,-82,5,ochre,ink,2);
  mirror(f=>{
    at(188,-60,.075*f,()=>{
      path('M-18-18L-33 40H-4L10 24L29 33L17-21Z',gold);
      line('M-9-8L-18 22M5-5L9 12',ochre,4);
      dot(0,-14,22,cream,ink,4);dot(0,-14,14,brass,ink,4);
      spark(0,-14,12,milk);
    });
  });
  // A cracked skull with its own opinion
  at(0,-63,.04*sin(t*3),()=>{
    mirror(()=>{
      path('M-3 -7L-47-27Q-47-46-62-42Q-70-39-64-30Q-83-20-70-13Q-61-8-54-15L-22 1L-56 17Q-66 6-73 15Q-82 25-66 31Q-66 49-53 42Q-48 40-47 31L-3 9Z',milk,ink,4);
    });
    path('M-19 15Q-40 12-33-3Q-42-47 0-44Q42-44 33-4Q38 12 19 15V27H-19Z',white,ink,5);
    mirror(()=>{
      oval(16,-7,11,15,ink,null,0,.28);
      line('M6 25V17',ink,3);
      dot(15+sin(6*t)*3,-6,3,gold);
    });
    path('M0 -1L-6 10H6Z',ink,null);
    line('M0-41l-6 10 7 5-5 8',dust,3);
  });
}
function farina(t){
  const a=t*2.7,u=sin(a),v=cos(a);
  for(let i=0;i<8;i++)fire(t,-209+60*i,-66,98,159+68*abs(cos(i)));
  mirror(f=>{
    lid(12,-116,-.52+.13*sin(a+f),1.32);
    embers(t+f*.25,233,-238);
    fire(t,223,-42,89,141);
  });
  at(6*u,-127-9*u,.06*v,()=>{
    // Brocaded scarlet tunic and heraldic clasp
    path('M-119 41Q-79-93-37-105Q72-132 106-14L118 37Z',red,ink,6);
    path('M-68 -76L-7 -5L67-85L51 43H-38Z',gold);
    path('M-55 -54L-9 3L55-67L38 43H-26Z',ink);
    mirror(()=>{
      path('M12-95Q76-134 110-60L63-37L4-81Z',cream);
      path('M17-99Q74-122 90-75L69-56Z',milk,ink,3);
      path('M19-100Q65-104 80-76L68-67Z',brass,ink,4);
      dot(61,-73,9,red,ink,4);
      line('M88-37L107 23M80-29L95 23',gold,4);
    });
    dot(-2,-52,26,gold,ink,6);dot(-2,-52,19,scarlet,ink,4);spark(-2,-52,15,milk,5,.44);
    at(-3,-165+4*cos(2*a),-.13-.11*v,()=>{
      path('M-72-19Q-103-115-12-99Q68-120 73-49L85 17L57 46H-61L-79 23Z',copper);
      for(const s of [-1,1]){
        dot(s*66,7,19,spice,ink,5);
        line('M'+(s*64)+' 10q7-16 12-1',wine);
      }
      path('M-67-6Q-68-95 7-84Q83-72 61-6Q75 31 40 50L-19 63L-52 46Q-78 35 -67-6Z',peach,ink,6);
      path('M-75 -52Q-89-98-51-103Q12-124 64-80L63-55Z',wine);
      path('M-87-26Q-108-106-2-96Q70-118 85-44C53-58 22-62-7-41Q-52-64-87-26Z',jade,ink,6);
      line('M-79-47Q-46-73-8-54Q13-73 75-57',mint,5);
      mirror(()=>{
        path('M53 -51Q76-56 93-9L79-9L92 35L49 14Z',jade);
        line('M69-41L76-20',gold);
        path('M27-78L45-68L45-90Z',gold,ink,3);
      });
      path('M-26-64L-6-84L11-65L-7-41Z',gold);
      dot(-7,-65,8,red,ink,3);
      at(-9,-9,.07,()=>eyes(t,true,-5),1.42);
      path('M-59 12Q-43 59 2 59Q47 53 56 10Q71 67 30 78L34 93Q-24 92-46 65L-45 82Q-70 65-59 12Z',copper);
      line('M-49 49L-32 66M31 62L16 73M42 55L33 64',brass,4);
      at(-7,43,.18,()=>{
        oval(0,0,29,19,ink,ink,3);
        path('M-23-10Q-4-20 24-11L18-1L-20-2Z',milk,null);
        oval(0,9,11,5,scarlet,null);
      },1,.91+.34*sin(9*t));
      path('M-50 30L-62 22Q-43 27-38 18Q-24 3-8 15Q4 8 20 19Q34 28 50 11Q41 46 13 30L-8 17L-38 37Z',copper,ink,4);
      path('M-7-7Q-57 4-49 19Q-44 30 -5 19L4 12Z',rose,ink,5);
    });
    const x=-162-14*cos(a+.7),y=-131-42*sin(a+.1);
    hose('M-78-54Q-173 43 '+x+' '+y,22);
    glove(x,y,-1.73-.09*cos(a),.68,'point');
    hose('M80 -48Q177-10 80 5',24);
    glove(83,2,-.51+.09*sin(2*a),.62,'open',-1);
  });
  tomb(t);
  mirror(f=>{
    fire(t+f*.4,241,-25,92,128);
    fire(t-f*.23,207,-10,51,85);
    embers(t+.56*f,187,-224);
  });
}
function heretics(part,t){
  for(const s of [-1,1]){
    const fast=s===part;
    const a=t*(fast?3.05:2.37)+s*1.6+pulse(t+part);
    const jump=pulse(a,2);
    const v=sin(2*a);
    at(101*s,-3,.016*s*v,()=>{
      const id=part<0?(fast?5:7):(fast?4:6);
      const trim=[blue,scarlet,jade,red][id-4];
      for(let i=-1;i<=1;i++)fire(t+s,-60*i,-22,67,i===0?138:99);
      embers(t,0,-228,61);
      lid(75*s,-75,(.39+.84*jump)*s,-s*.86);
      // The lids fall just late enough to catch the caps.
      at(0,-121-jump*78,.17*v,()=>{
        path('M-50 69Q-45 32-31 21L31 24Q49 34 54 69Z',trim);
        path('M-26 27L5 70L32 30Z',milk);
        at(0,-9,.05*sin(3*a),()=>face(id,t+.1*id,fast?2:(jump>.32?0:3)),fast?1.05:-1.03,1+.07*v);
        for(const f of [-1,1])at(0,0,0,()=>{
          const x=61+4*f*cos(2*a),y=23-76*jump;
          hose('M24 45Q86 72 '+x+' '+y,14);
          glove(x,y,-1.44+.21*sin(a+f),.36,fast?'open':'fist');
        },f,1);
      });
      at(0,-1,0,()=>tomb(t),.425,.78);
      fire(t+part,59,-13,45,62);fire(t+s,-62,-13,50,70);
    });
  }
}

export function middle(i,part,t){
  if(i===4){
    if(part)weights(part,t);else plutus(t);
  }else if(i===5){
    if(!part)at(0,-1,0,()=>ferryman(t),1,.973);
    else at(0,-8,0,()=>part<0?wrath(t):sullens(t),.945,.975);
  }else if(i===6){
    if(part)heretics(part,t);else farina(t);
  }
}
