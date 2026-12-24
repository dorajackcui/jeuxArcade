// Inferno XII–XIII, XVII, XXI, XXIV–XXV, XXXII–XXXIV.
// The keeper on each leaf is drawn separately from the two forward slips.
import {at,path as p,line as l,box as b,oval as o,dot as d,spark,inside,ink as k,
  milk as m,white as w,cream as y,scarlet as r,red,wine,gold as g,rose,blue,jade,sea} from './ink.js';
import {hose,glove,shoe} from './hands.js';
const {sin:s,cos:c,PI}=Math;
const mint='#9ce8bf',sky='#a1e3f1',ice='#e4ffff',steel='#397896',navy='#224258',plum='#553549',ash='#b76540',pine='#15555d',moss='#3aab89';
const both=fn=>{for(const side of [-1,1])at(0,0,0,()=>fn(side),side,1)};
function gaze(x,h,size,t,u=4,v=0,angry=false){
  at(x,h,0,()=>{
    const blink=1-.93*Math.max(0,c(t*(2.1+.04*size)+size*.93+x*.013))**88;
    both(i=>at(14,0,.08,()=>{
      o(0,0,14.5,21,w,k,3);
      at(i*u,v,0,()=>{
        o(0,0,9,15,k,null);
        p('M-11 -11 L0 -2L-11 1',w,null);
        d(3,-7,2,w);
      });
    },1,blink));
    if(angry) both(()=>l('M1 -9Q13 -22 32 -21',k,7));
  },size);
}
function grin(x,h,size=1){
  at(x,h,0,()=>{
    p('M-34 -11Q-9 0 33 -18C15 31 -19 27 -34 -11Z',w,k,4);
    l('M-26 -8L-20 10M-9 -5L-6 16M9 -8L7 14M22 -11L18 6 M-38 -5Q-37 -12 -30 -15 M29 -21L37 -16',k,2.6);
  },size);
}
function gasp(x,h,t,size=1){
  at(x,h,0,()=>{
    o(0,0,16,21,k,null);
    p('M-12 8Q-4 -3 12 9Q1 27 -12 8',r,null);
    p('M-9 -15 Q0 -22 9 -15L7 -10H-7Z',w,null);
  },size,size*(.76+.23*s(9*t)));
}
function horn(x,h,a,size=1){
  at(x,h,a,()=>{
    p('M-17 0Q-3 -19 0 -55Q30 -30 17 0Z',g,k,5);
    p('M0 -47Q9 -33 -2 -8L-10 -7Z',w,null);
    l('M-8 -16Q4 -19 17 -11',k,3);
  },size);
}
function flash(x,h,a,size=1,col=g){
  at(x,h,a,()=>{
    p('M-6 12L-18 -19L-3 -12L-5 -45L13 -13L1 -16Z',col,k,3);
  },size);
}
function trident(h,t){
  b(-6,-h+55,12,h,6,ash,k,4);
  p('M-6 59Q-45 58 -38 15L-52 22L-40 -12L-20 17L-29 14Q-35 46 -6 47L-6 8L-17 14L0 -24L17 14L6 8V47Q35 46 29 14L20 17L40 -12L52 22L38 15Q45 58 6 59Z',g,k,4);
  b(-13,57,26,10,4,r,k,3);
}
// VII. The Minotaur winds himself up like a heavyweight and stamps the dais.
function mitt(x,h,a,t){
  at(x,h,a,()=>{
    p('M-35 7Q-65 -41 -36 -61C-9 -87 56 -62 51 -23Q49 14 31 25H-31Z',red,k,6);
    p('M-33 -30Q-41 -56 -17 -63Q19 -74 40 -43Q-5 -58 -33 -30',r,null);
    o(-15,-54,15,6,m,null,1,-.31);
    p('M-33 19Q-66 3 -50 -31Q-37 -48 -26 -28Q-23 -15 -10 -16',r,k,5);
    b(-36,12,75,29,7,y,k,6);b(-26,17,56,19,4,m);
    l('M-15 15L-7 35M-6 15L3 35M3 15L12 35M12 15L21 35',wine,3);
  },1+.07*t,1-.06*t);
}
function bull(t){
  const u=s(5*t),push=c(5*t),step=14*c(10*t),dx=u*24;
  at(-65,-106,.27*u,()=>{
    hose('M0 0C-206 151 -208 -19 -148 -39',9);
    p('M-169 -34 Q-118 -75 -121 -20Q-133 -39 -149 -20Z',r,k,5);
  });
  both(i=>{
    const lift=Math.max(0,i*push),fy=-30-lift*42;
    hose('M'+(51+dx*i)+' -112Q'+(136+23*i*u)+' -101 103 '+fy,42);
    at(105,fy,-.12*lift,()=>{
      p('M-22 -25L18 -19Q45 -22 64 17L43 15L52 26H-27Z',plum,k,6);
      l('M-19 -6Q2 -10 31 -4',rose,5);
      b(-30,-30,54,17,6,g,k,5);
    });
    if(lift<.28)l('M169 -18q20 -8 25 -20M174 -8l26 -4',m,6);
  });
  at(dx,-171+step*.65,-.09*u,()=>{
    p('M-64 93C-80 28 -105 21 -143 -6Q-188 -79 -103 -98Q-25 -120 93 -99Q179 -101 158 -31Q134 4 100 -1L64 93Z',plum,k,7);
    p('M-124 -72Q-95 13 0 -6Q89 14 121 -72L82 38H-81Z',ash,k,6);
    p('M-101 25Q4 54 102 25L82 77L37 98L0 69L-44 98L-95 77Z',r,k,6);
    b(-96,24,192,29,10,m,k,5);b(-38,21,76,35,9,g,k,5);
    l('M-21 28L-10 49L0 30L10 49L21 28',wine,6);
    both(i=>{
      const a=t*6.4+i*1.57, x=184+27*c(a),h=-33+48*s(a);
      hose('M118 -57C237 36 234 122 '+x+' '+(h+21),32);
      mitt(x,h,.25+.24*c(a),s(a));
    });
    at(6*u,-103+10*push,.10*s(5*t-.6),()=>{
      both(()=>{
        p('M56 -51Q128 -28 152 -97Q169 -11 87 -8Z',g,k,6);
        p('M74 -40Q116 -27 148 -76Q130 -21 86 -26Z',w,null);
        p('M63 -4Q91 -40 134 -19Q117 21 76 20Z',plum,k,6);
        l('M87 1L114 -10',rose,5);
      });
      p('M-77 -28Q-106 -94 -34 -86L-48 -110L-7 -87L25 -116L28 -90Q97 -100 87 -31L75 40H-72Z',k,k,7);
      l('M-65 -55Q-54 -78 -22 -73M-62 -45L-47 -60',jade,6);
      gaze(0,-16,2,t,7*push,3,true);
      o(0,55,69,47,ash,k,6);
      grin(0,73+.8*step,1.42);
      o(0,31,76,39,rose,k,6);
      both(i=>{
        o(35,26,13,10,k,null,1,-.5);
        const v=(t*1.6+(i+1)*.08)%1;
        if(v<.82){
          l('M53 36q28 3 48 29',m,6);
          at(93+41*v,60+55*v,-.3,()=>{
            p('M-25 8Q-34 -28 -7 -23Q18 -41 22 -14Q43 4 19 17Q1 35 -6 19Q-27 24 -25 8Z',m,k,4);
          },s(v*3.8)*.8);
        }
      });
      o(0,62,22,23,null,k,13);o(0,62,22,23,null,g,7);
      o(-27,8,18,5,m,null,2,-.17);
    });
  });
}
function centaur(t){
  const v=s(6*t), bob=6*c(12*t);
  for(let i=0;i<4;i++){
    const z=6*t+i*2.45,X=i<2?-118:12,x=X+36*c(z),h=-20-36*Math.max(0,s(z));
    hose('M'+X+' -102Q'+(x+31)+' -71 '+x+' '+h,17);
    at(x,h,-.3*c(z),()=>{
      p('M-9 -9L10 -9L23 10H-11Z',k,k,4);l('M-7 8L19 8',g,4);
    });
  }
  at(0,bob,0,()=>{
    at(-124,-129,.12*v,()=>{
      p('M0 0C-57 -61 -64 29 -77 45Q-14 47 -26 8L-10 21Z',wine,k,5);
      l('M-10 -8Q-44 -24 -55 26',r,6);
    });
    p('M-148 -93Q-162 -156 -112 -147C-29 -130 -17 -157 -20 -199Q-8 -235 39 -210Q70 -55 8 -68Q-76 -55 -101 -74Q-144 -52 -148 -93Z',ash,k,6);
    p('M-80 -76Q14 -81 18 -141Q46 -61 -80 -76',y,null);
    for(const [x,h,rad] of [[-116,-113,8],[-99,-123,4],[-118,-131,5],[-91,-106,7]])d(x,h,rad,rose);
    p('M-75 -139L-62 -97Q-21 -84 -6 -145Z',red,k,4);
    p('M-61 -132L-51 -105L-30 -107L-21 -132Z',g,k,3);
    d(-41,-120,6,wine);
    l('M-24 -148L27 -147M-25 -139L27 -138',g,5);
    // Release the bow string on the upbeat.
    const draw=Math.max(0,s(3*t))*53;
    at(113,-188,.045*v,()=>{
      p('M-3 -94Q108 7 -3 92Q73 2 -3 -94Z',g,k,4);
      l('M0 -92L'+(-108-draw)+' 0L0 90',m,3);
      l('M'+(-136-draw)+' 0H64',k,8);l('M'+(-136-draw)+' 0H64',y,4);
      p('M51 -12L83 0L51 12Z',r,k,4);
    });
    hose('M19 -193Q76 -199 145 -191',12);
    glove(139,-191,0,.32,'fist');
    at(-2,-250+.08*draw,-.06*v,()=>{
      p('M-38 -22Q-79 -3 -53 28L-78 52Q-17 54 -19 28Z',wine,k,5);
      o(9,0,45,44,y,k,5);
      p('M-39 9Q-31 84 42 58L57 20Q4 31 -16 1Z',k,k,3);
      gaze(26,-2,.91,t,5,2,true);
      o(52,10,15,9,rose,k,3);
      l('M16 27Q28 19 43 26',w,4);
      p('M-48 4Q-95 -86 25 -78L32 -46Q-28 -63 -48 4',r,k,5);
      p('M-34 23Q-68 -47 7 -57Q48 -53 55 -29L-13 -15V29Z',g,k,5);
      l('M-29 -13L54 -29',wine,5);
      d(-23,-6,7,m,k,3);
    });
    hose('M-8 -174Q-110 -128 '+(-12-draw)+' -186',16);
    glove(-11-draw,-186,0,.37,'fist');
  });
  // A little tyrant dives for cover whenever the archer takes aim.
  const dip=20*Math.max(0,s(3*t));
  at(-122,-155+bob,0,()=>{
    p('M-48 20L-44 -38Q0 -64 45 -38L51 21Q-8 56 -48 20Z',wine,k,5);
    p('M-46 12Q2 30 49 12L46 24Q-7 54 -46 24Z',g,k,4);
    at(0,-61+dip,.12*v,()=>{
      o(0,0,38,40,y,k,4);
      p('M-30 -24L-44 -64L-13 -51L0 -77L12 -54L46 -69L29 -21Z',g,k,5);
      b(-32,-39,66,16,5,y,k,4);d(1,-31,6,r,k,3);
      gaze(-2,-6,.88,t+1,3,-2);gasp(2,24,t,.67);
    });
    both(()=>glove(41,-21,1.22,.29,'fist'));
    d(0,1,9,g,k,3);
  });
}
function wood(t){
  const q=s(4*t);
  both(i=>at(124,-1,.015*i*q,()=>{
    const h=i===1?0:32;
    p('M-70 -2Q-39 -41 -53 -141L-104 -201L-72 -199L-66 -231L-31 -172L-11 -170L-26 -241L0 -215L25 -255L21 -186L55 -222L46 -176L67 -174L38 -144Q21 -22 70 -2Z',ash,k,6);
    l('M-51 -4Q-14 -32 -32 -90M-25 -2Q-5 -23 -8 -51M35 -21Q19 -51 19 -82',wine,6);
    at(-10,-132+h,-.13,()=>{
      gaze(0,-5,.97,t+i,-4,-3);
      gasp(0,33,t+i,.99);
      l('M-28 -34L-11 -28M6 -33L28 -41',k,5);
    });
  }));
  // Harpy poised over the speaking wood.
  at(0,-177+19*q,-.1*q,()=>{
    p('M-36 34Q-3 117 29 127L21 83L52 96L34 38Z',pine,k,5);
    both(i=>at(18,-13,-.16+.46*c(4*t),()=>{
      p('M0 9Q42 -65 147 -69L116 -38L143 -39Q121 -2 91 -4L107 6Q63 45 0 41Z',moss,k,6);
      l('M7 13Q54 -22 99 -25M15 25Q51 6 79 4',pine,6);
      l('M19 -8Q61 -48 113 -55',mint,5);
    }));
    o(0,18,51,60,mint,k,5);
    both(i=>{
      l('M18 59Q6 101 41 85',g,10);
      p('M29 94Q45 63 61 94Q43 82 46 105Q41 86 29 94Z',g,k,4);
    });
    p('M-61 9Q-132 -101 -61 -89L-94 -117Q-34 -129 11 -102Q105 -132 77 -36L95 -29Q84 3 36 0Z',k,k,5);
    o(0,-46,62,53,y,k,6);
    p('M-65 -65Q-39 -118 39 -93L68 -81L34 -70L20 -88Q-21 -67 -65 -65',k);
    gaze(-4,-53,1.22,t,-3,2,true);
    l('M-39 -67L-48 -71M31 -70L41 -76',k,5);
    p('M-22 -22Q-11 -50 18 -26Q-2 -23 -17 2Z',g,k,4);
    both(()=>d(60,-31,10,g,k,4));
  });
}

// VIII. Geryon. A picture of good faith, at least from the neck up.
function braid(d0,width,color,pattern){
  l(d0,k,width+11);l(d0,color,width);
  // Crocheted markings follow the same Bézier as the singing tail.
  const [A,B,C,D]=pattern;
  for(let i=0;i<10;i++){
    const u=(i+.5)/10,v=1-u;
    const xy=A.map((a,j)=>a*v*v*v+3*B[j]*u*v*v+3*C[j]*u*u*v+D[j]*u*u*u);
    const [dx,dy]=A.map((a,j)=>(B[j]-a)*v*v+2*(C[j]-B[j])*u*v+(D[j]-C[j])*u*u);
    at(...xy,Math.atan2(dy,dx),()=>{
      if(i%2===0){
        p('M-18 -6L0 -27L18 -6L0 12Z',g,k,4);
        d(0,-7,5,wine);
      }else{
        d(0,-7,13,r,k,4);d(0,-7,6,m);
      }
      l('M-12 25L12 25',mint,6);
    },width/76);
  }
}
function geryon(t){
  const q=s(3.2*t),a=c(3.2*t),dip=9*s(6.4*t);
  // Hooked tail, banded like a wasp. Adjacent joints share a pivot.
  let tx=110,ty=-93;
  for(let j=0;j<11;j++){
    const angle=.26-.264*j+.09*s(3.2*t+j*.19);
    const nx=tx+34*c(angle),ny=ty+34*s(angle);
    const u=1-.035*j;
    at(tx,ty,angle,()=>{
      p('M-4 -32Q31 -34 47 0Q31 34 -4 32Q-23 1 -4 -32Z',j%2?g:wine,k,5);
      p('M1 -23Q21 -22 33 -9L1 -10Z',j%2?m:r,null);
    },1,u);
    tx=nx;ty=ny;
  }
  at(tx,ty,.24*a,()=>{
    p('M-11 6C-89 -40 -23 -93 -135 -69Q-42 -132 0 -65Q57 -28 12 4Z',k,k,5);
    p('M-10 -15Q-38 -111 -115 -79Q-48 -122 1 -62Q32 -40 16 -20Z',r,null);
    l('M-28 -76Q-1 -62 6 -47',g,5);
    b(-20,-19,46,20,8,g,k,5);
    if(q>.03)spark(-126,-72,16*q,m);
  });
  at(-7,-76+4*q,0,()=>{
    braid('M-179 -9C-239 -140 182 -177 154 -49',76,pine,[[-179,-9],[-239,-140],[182,-177],[154,-49]]);
    braid('M-201 -55C-318 22 200 92 170 -33',68,moss,[[-201,-55],[-318,22],[200,92],[170,-33]]);
  });
  at(-42+12*q,-186+dip,.07*q,()=>{
    const pot='M-40 -52Q-74 35 96 42Q228 54 179 111Q150 157 8 109Q-162 54 -89 -62Z';
    p(pot,pine,k,8);
    inside(pot,()=>{
      for(let j=0;j<3;j++)for(let n=-3;n<5;n++)at(53*n+19*(j%2),25+48*j,.24,()=>{
        p('M-24 0L0 -21L24 0L0 21Z',g,k,4);
        o(0,0,10,13,r,k,3);d(0,-3,4,m);
      });
    });
    p('M-38 -37Q-45 43 69 56Q142 70 171 128Q246 69 122 44Q-38 12 -20 -44Z',y,k,5);
    l('M-25 6L-6 1M-8 27L7 18M18 42L33 31M56 52L68 36M95 66L103 44M129 85L142 53M153 104L176 71',ash,4);
    // Hairy cat paws, as in XVII. The nearest paw tips the bowler.
    at(0,0,0,()=>{
      const X=91-9*q,Y=-153-41*Math.max(0,q);
      hose('M-19 -31C139 34 162 -53 '+X+' '+Y,27);
      p('M32 -34Q91 -11 113 -59L136 -66L130 -34L149 -32L120 -8L131 -1Q94 31 37 10Z',ash,k,5);
      l('M66 -14Q79 -8 95 -17M82 -1L107 -11',g,4);
      glove(X,Y,-1.71,.57,'fist');
    });
    at(-49,-94-.5*dip,-.08+.075*a,()=>{
      const tip=Math.max(0,q);
      // Pomaded curls, fine eyebrows, carnation-red cheeks.
      for(let j=0;j<8;j++){
        d(80*c(.77*j),63*s(.77*j)-12,26,k);
        d(80*c(.77*j),63*s(.77*j)-14,15,pine);
      }
      o(0,0,89,80,y,k,7);
      both(()=>{o(88,7,16,22,y,k,4);o(54,24,20,11,rose,null);});
      p('M-84 -28Q-83 -92 2 -81Q98 -90 88 -19Q66 -29 49 -61Q-34 -37 -26 -58Q-49 -25 -84 -28Z',k,k,5);
      l('M-23 -60Q1 -71 40 -64M-65 -33Q-55 -56 -41 -59',jade,7);
      at(5+23*tip,-60-25*tip,.085+.34*tip,()=>{
        p('M-71 -13Q-88 -83 2 -79Q74 -76 65 -11Z',blue,k,6);
        p('M-69 -37Q-5 -20 66 -32V-4H-69Z',r,k,4);
        o(-1,-6,94,13,k,k,5);
        l('M-46 -49Q-20 -77 9 -64',sea,6);
        d(35,-24,12,g,k,4);spark(35,-24,9,m,5,.45);
      });
      gaze(-4,-11,1.65,t,-6,3);
      both(()=>l('M10 -46Q28 -60 50 -42',k,5));
      grin(1,46,1.38);
      both(i=>at(0,22,.05*a,()=>{
        p('M0 1C38 -27 47 17 76 -13C83 21 29 29 0 10Z',k,k,4);
        l('M13 4 Q41 16 54 7',jade,5);
      }));
      o(-5,15,24,15,rose,k,5);o(-11,11,9,4,m,null);
      at(-6,77,.11*a,()=>{
        p('M0 0Q-68 -47 -51 -5Q-69 51 0 12Q62 51 57 9Q76 -47 0 0Z',r,k,5);
        l('M-34 4L-11 5M34 4L10 5',wine,5);
        d(0,7,15,g,k,4);
      });
    });
    const x=-141+21*a,h=12+19*q;
    hose('M-40 0C-57 82 -120 98 '+x+' '+h,34);
    at(x,h,-.21+.22*a,()=>{
      p('M-17 0L-27 33L-14 30L-13 45L3 33L14 44L22 5Z',ash,k,5);
      l('M-3 22L-4 8M6 18L6 5',g,4);
      glove(0,-3,1.13,.62,'open',-1);
    });
  });
}
function fiends(t){
  const jump=25*s(4*t);
  // Two contract lawyers fishing a bribe out of boiling pitch.
  for(const j of [1,-1])at(105*j,j===1?-16:-1,0,()=>{
    const v=t*4+2.1*j,q=s(v);
    both(()=>{hose('M22 -87Q75 -43 39 -22',15);shoe(39,-22,.08*q,.48,1,k);});
    at(0,-137+13*q,-.05*q,()=>{
      p('M-26 -51Q-99 9 -42 62Q21 83 43 25L30 -33Z',j===1?r:wine,k,6);
      p('M-17 -36Q-73 2 -33 53Q-11 70 5 39Q-17 22 -17 -36Z',rose,k,4);
      l('M-55 28Q-11 55 36 24',k,14);
      b(-32,26,25,19,2,g,k,4);
      at(-6,-85+7*c(v),-.24+.11*q,()=>{
        both(()=>{horn(36,-27,.29,.89);p('M33 -14L80 -31Q68 6 36 10Z',red,k,4);});
        p('M-53 -6Q-59 -54 3 -53Q58 -52 48 7L16 55L0 69L-28 36Z',j===1?r:red,k,6);
        gaze(-14,-9,1.13,t+.21*j,-3,4,true);
        p('M-14 2L-65 20L-14 16Z',y,k,4);
        grin(-5,29,.84);
      });
      const X=59,H=-24+19*s(v+1);
      hose('M31 -32Q109 -11 '+X+' '+H,17);
      // Devils face the centre, spading the pitch.
      at(-65,H,.15+.09*q,()=>{
        b(-5,-18,11,117,5,ash,k,4);
        at(0,108,PI,()=>trident(60,t),.71);
      });
      hose('M17 -25Q0 66 -47 '+(H+16),15);
      glove(-45,H+16,.07,.43,'fist',-1);
      glove(X,H,-1.12+.49*q,.38,'point');
    });
  },j,1);
  at(0,-84+jump,.12*s(7*t),()=>{
    o(0,0,46,49,y,k,5);gaze(5,-3,1.05,t,4,-4);gasp(9,30,t,.72);
    b(-52,-43,103,12,4,k,k);
    b(-30,-89,59,44,6,blue,k,5);b(-29,-61,58,17,1,g,k,3);
  });
  p('M-202 -5Q-184 -37 -142 -19Q-78 -58 -47 -31Q-21 -45 0 -30Q38 -57 54 -25Q93 -46 151 -27Q183 -37 204 -5Z',k,k,5);
  for(let j=-3;j<4;j++){
    const v=s(j+5*t);o(47*j,-21+5*v,13,5,plum,null);
    d(44*j+19,-34-29*v*v,5+v,navy,k,3);
  }
}
function thief(t){
  const q=s(t*5),a=c(t*5),dy=12*s(t*10);
  both(i=>{
    const h=-23+15*Math.min(0,q*i);
    hose('M24 -104Q103 -82 74 '+h,19);shoe(74,h,.08*q*i,.53,1,red);
  });
  at(0,-134+dy,.06*q,()=>{
    both(i=>{
      const X=101+6*q*i,h=-42-29*a*i;
      hose('M35 -38Q161 22 '+X+' '+h,15);
      glove(X,h,-1.27+.34*q*i,.43,'open');
    });
    const shirt='M-44 -54Q-96 -1 -65 53Q0 79 65 53Q96 -2 44 -54Z';
    p(shirt,m,k,6);
    inside(shirt,()=>{for(let j=-3;j<=3;j++)b(-118,j*21,236,11,0,blue);});
    at(0,-93+.6*dy,.16*q,()=>{
      o(0,0,67,64,y,k,6);
      b(-75,-26,149,45,21,k,k,4);
      gaze(0,-6,1.38,t,6*q,-3);
      gasp(0,42,t,1.05);
      o(2,15,21,11,rose,k,4);
      p('M-55 -54Q-68 -109 0 -105Q67 -106 61 -45Z',red,k,6);
      b(-72,-58,141,26,11,r,k,6);
      for(let n=-2;n<=2;n++)l('M'+n*24+' -49l-5 10',wine,4);
      flash(89,-49,.85,.73);
    });
  });
  // A thief changes into a snake. The other snake takes his purse.
  both(i=>{
    const a=4*t+i*2.5,x=140+12*s(a),h=-175+37*c(a);
    const chain='M-92 '+(-91+i*10)+'C-32 '+(-73+i*53)+' 63 '+(-151+i*24)+' 132 -80Q197 -53 '+x+' '+h;
    l(chain,k,33);l(chain,i===1?moss:g,24);
    l(chain,i===1?mint:w,5);
    at(x,h,-.32*s(a),()=>{
      p('M-31 21Q-52 -8 -34 -30Q12 -51 34 -18Q53 4 11 15Z',i===1?moss:g,k,5);
      o(-22,-21,11,15,m,k,3);o(-26,-22,5,11,k,null);
      l('M-37 6L-12 1',k,3);
      if(i===-1){
        at(-32,61,.22*s(a),()=>{
          p('M-12 -31L-21 -56L4 -47L21 -54L12 -31Q72 35 0 30Q-62 35 -12 -31Z',g,k,5);
          b(-20,-35,39,11,5,red,k,3);d(0,4,16,m,k,3);spark(0,4,11,wine);
        });
      }else l('M-37 6l-20 2l-9 -4m9 4l-7 9',r,5);
    });
  });
}

// IX. Three winds. The mechanism that keeps Cocytus frozen is itself a prisoner.
function bat(t,j,side){
  const beat=s(t*4.1-.54*j+side*.11);
  const bend=c(t*4.1-.54*j+side*.11);
  at(68,-163+38*j,-.56+.48*j+.135*beat,()=>{
    p('M-3 3Q35 -126 162 -145L166 -179L181 -151Q229 -159 279 -199Q234 -135 233 -65Q194 -108 158 -19Q124 -64 91 27Q60 -9 12 33Z',navy,k,7);
    p('M-2 4Q42 -166 175 -154Q211 -150 273 -194Q228 -145 175 -133Q62 -100 -2 4Z',red,k,6);
    p('M162 -152Q141 -194 182 -192L174 -166L186 -154Z',g,k,5);
    l('M173 -134Q152 -113 157 -26M168 -136Q105 -108 91 17M177 -135Q224 -123 232 -70',k,13);
    l('M173 -134Q152 -113 157 -26M168 -136Q105 -108 91 17M177 -135Q224 -123 232 -70',r,6);
    l('M198 -142L240 -159M73 -103Q116 -142 148 -138',y,4);
    p('M186 -117Q180 -85 175 -57L195 -76Z M132 -81L141 -44L115 -56Z',steel,null);
  },.73+.045*bend,.82+.105*beat);
}
function frost(x,h,width,height,side=1,pale=false){
  at(x,h,0,()=>{
    p('M-39 -4L-47 -53L-12 -100L21 -89L42 -51L36 -5Z',pale?ice:sky,navy,4);
    p('M-45 -53L-13 -98L-5 -57Z M-41 -43L-14 -47L-26 -14Z',ice,null);
    p('M-5 -57L21 -88L40 -51L12 -9Z',pale?sky:steel,null);
    l('M-45 -53L-4 -57L40 -51 M-5 -57L-8 -95M-5 -57L-17 -11',navy,2.8);
  },side*width/86,height/100);
}
function crackle(width,t){
  for(let j=-3;j<=3;j++){
    const x=j*width*.14,y=-39-12*c(j*4.1);
    frost(x,0,.195*width,50+14*c(j*4.1),j%2===0?1:-1,j%3===1);
    spark(x+13,y,9+8*s(5*t+j*2),w);
  }
}
function devilHead(t,kind){
  const big=kind===0, f=big?r:kind===-1?g:plum;
  const jaw=s(8.1*t+kind),sway=c(5*t+kind);
  both(i=>{
    horn(48,-49,.36,1.05);
    p('M46 -4Q70 -35 98 -37Q83 -2 53 14Z',f,k,6);
    p('M56 -4Q65 -21 86 -28L63 -5Z',k,null);
  });
  p('M-57 43Q-65 -4 -64 -22Q-70 -88 0 -72Q75 -81 65 -13L54 50Q29 93 0 99Q-31 89 -57 43Z',f,k,7);
  p('M-58 -34L-43 -53L-52 -68L-15 -68L-28 -93L1 -80L18 -101L16 -70L40 -80L28 -68L49 -57L45 -34Q17 -58 0 -33Q-24 -58 -58 -34Z',k,k,5);
  if(big){
    // The emperor's crown lists to one side as the wings buffet it.
    at(0,-78,.07+.11*s(t*4),()=>{
      p('M-35 7L-52 -52L-21 -31L0 -63L21 -31L52 -52L36 7Z',g,k,5);
      b(-40,-11,81,19,6,y,k,4);d(0,-29,9,red,k,4);
      both(()=>{d(51,-52,7,m,k,4);d(22,-2,4,ash);});
      d(0,-63,8,m,k,4);
    });
  }
  const eye=big?1.65:1.62;
  gaze(0,-11,eye,t+kind,kind*4+3*sway,4,true);
  // Tears turn to ice while still on his cheeks.
  both(i=>{
    const len=14+16*(1+s(t*6+kind+i));
    p('M32 19Q38 11 46 13L43 '+(11+len)+'L37 21L34 33Z',ice,navy,3);
  });
  at(0,48+.64*jaw,0,()=>{
    o(0,0,39,22,k,null);
    p('M-32 -9L-24 5L-16 -13Q1 -9 16 -13L23 5L32 -9Q0 -26 -32 -9Z',w,null);
    l('M-4 -14V-10 M5 -14V-10',k,2);
    p('M-19 13Q0 6 19 13Q0 31 -19 13',r,null);
  },1,1+.24*jaw);
  if(big){
    // A pair of kicking boots marks the worst traitor.
    both(i=>{
      const x=21+9*i*sway,h=87+10*i*c(t*9);
      hose('M'+(9+3*i)+' 49Q26 63 '+x+' '+h,10);
      shoe(x,h,.36+.45*i*c(t*9),.31,1,y);
    });
  }
  o(0,17,22,13,big?red:kind===1?rose:r,k,5);
  o(-5,14,8,4,m,null);
  both(i=>{
    l('M4 27Q24 37 34 17',k,6);
    if(!big)l('M-10 72Q8 73 17 67',kind===1?sky:k,5);
  });
}
function emperor(t){
  const q=s(t*4.1),a=c(t*4.1);
  at(0,0,0,()=>both(i=>{for(let j=0;j<3;j++)bat(t,j,i);}),.85,.99);
  p('M-162 -22Q-206 -108 -105 -155L-20 -196L86 -169Q180 -159 163 -28Z',wine,k,8);
  p('M-123 -132L-53 -101L-67 -156L-18 -145L7 -118L66 -148L43 -98L127 -128L114 -81L33 -44L-87 -48Z',r,k,7);
  both(i=>{
    at(100,-188+15*s(4.1*t+i),.36+.09*a,()=>devilHead(t,i),.91);
  });
  at(0,-225+12*q,.055*a,()=>devilHead(t,0),1.25,1.24-.052*q);
  both(i=>{
    at(103,-60+7*s(3*t+i),.26+.12*q*i,()=>{
      p('M-38 -10Q-50 -44 -22 -42Q-16 -60 6 -51Q29 -52 31 -28Q49 -32 53 1L29 24L-34 12Z',r,k,6);
      for(let j=-1;j<=1;j++)at(j*24,0,.05*j,()=>{
        p('M-14 -14Q-2 -38 11 -18L7 12H-11Z',red,k,4);
        p('M-10 0Q-4 -9 9 -3L0 24Z',m,k,4);
      });
    });
    frost(182,0,110,101,i);
    frost(229,0,77,64,i,true);
  });
  crackle(384,t);
}
function popsicle(t,kind){
  const q=s(t*4+kind), shiver=3*s(t*29);
  // A traitor is preserved in the glassy lake right down to the suspenders.
  at(0,-124,-.08,()=>{
    both(i=>{
      hose('M29 -18Q63 7 54 56',17);
      glove(54,54,1.4,.33,'fist');
      hose('M20 37Q35 62 18 84',16);shoe(18,84,0,.35,1,red);
    });
    p('M-40 -38H40L38 51Q-7 69 -49 45Z',plum,k,5);
    both(()=>{l('M30 -32L14 35',g,9);d(14,34,6,g,k,3);});
    b(-46,22,85,12,4,k);
    at(shiver,-80,.05*q,()=>{
      o(0,0,66,62,y,k,6);
      both(()=>d(61,8,14,rose,k,4));
      if(kind){
        p('M-67 -9Q-99 -43 -69 -72Q-26 -116 24 -81Q91 -83 69 -10L42 -38L34 -23L9 -43Q-2 -26 -52 -29Z',ash,k,6);
        l('M-53 -57Q-17 -91 11 -68M26 -59L45 -51',g,6);
      }else{
        p('M-60 -24Q-69 -85 4 -78Q50 -78 63 -30Z',k,k,5);
        b(-91,-47,180,16,8,red,k,5);
        p('M-50 -55L-78 -116L-29 -91L-2 -129L33 -90L77 -117L48 -54Z',g,k,6);
        b(-55,-72,106,22,4,y,k,4);
        d(0,-90,11,red,k,4);
      }
      gaze(0,-6,1.58,t+kind,5*q,-2);
      o(-1,15,21,14,rose,k,5);
      at(0,40+.9*shiver,.08*q,()=>{
        b(-35,-10,70,20,7,w,k,4);
        l('M-33 0H32 M-20 -8V9M-6 -8V9M7 -8V9M20 -8V9',navy,3);
      });
      both(i=>p('M32 16L41 8L40 65L36 44L33 50Z',ice,navy,3));
    });
  });
}
function prison(t,side){
  // Vary the angle and the depth. Reflections are clipped to the cut glass.
  const plane='M-73 -12L-97 -148L-80 -241L-20 -264L63 -244L95 -191L86 -9Z';
  p(plane,steel,navy,6);
  inside(plane,()=>at(-3,-274,PI,()=>popsicle(t,side),.9,.87));
  p(plane,'#64ceea96',navy,6);
  p('M-91 -149L-76 -237L-23 -259L-54 -198L-60 -33Z M-58 -15L82 -136L83 -102L-12 -16Z M-53 -53L80 -156L85 -150Z',ice,null);
  p('M51 -235L89 -192L83 -20L59 -30Z',sky,null);
  l('M-59 -91L-27 -156L4 -149L29 -187M-27 -155L-37 -184',navy,4);
  spark(-58,-219,22+7*s(5*t),w);
  spark(66,-100,16+10*c(5*t),w);
}
function traitors(t){
  // One of the pair landed crown-first.
  at(-81,-2,-.055,()=>popsicle(t,0));
  at(86,-8,.04,()=>{
    prison(t,1);
    both(i=>{
      const a=s(6*t+i*2);
      hose('M11 -240Q47 -262 '+(38+16*a)+' -289',19);
      shoe(38+16*a,-289,-.51+.25*a,.45,1,g);
    });
  });
  crackle(383,t);
}
function prelate(t){
  // Count Ugolino has mistaken the archbishop's mitre for a cone of gelato.
  const q=s(4*t), chomp=c(7*t);
  p('M-166 -30Q-160 -149 -97 -143Q-13 -124 -26 -19Z',wine,k,6);
  l('M-66 -78L-58 -34 M-49 -82L-39 -29',g,6);
  at(-76,-142+18*q,.21+.16*q,()=>{
    p('M-29 -64L-90 -27Q-130 55 -87 85L-46 56L-28 87L-16 61L45 58L62 1Z',wine,k,6);
    o(0,-15,71,71,y,k,6);
    p('M-70 -3C-138 -98 -4 -151 46 -90Q79 -90 85 -58L34 -68L30 -49L3 -75Q-16 -58 -28 -71Q-51 -58 -42 -6Z',k,k,5);
    l('M-54 -70Q-33 -102 17 -91',steel,6);
    p('M-52 -14L-36 9Q0 36 54 9L66 34L23 82L-15 64L-63 60L-76 12Z',k);
    gaze(25,-23,1.28,t,4,-4,true);
    o(58,1,17,11,rose,k,5);
    at(40,25,-.22,()=>{
      o(0,0,31,11+6*chomp,w,k,4);l('M-25 0L26 0',k,3);
    });
    at(3,-92,-.2,()=>{
      p('M-41 5L-57 -38L-17 -21L0 -52L17 -26L46 -42L36 4Z',g,k,5);
      d(0,-22,8,r,k,3);
    });
  });
  at(86,-125,0,()=>{
    at(3*s(t*25),0,.055*q,()=>{
      o(0,0,70,63,y,k,6);
      p('M-62 -26Q-76 -88 -14 -154Q50 -127 63 -32Z',g,k,6);
      p('M-12 -140L-2 -131L9 -46H-11Z',r,k,4);
      l('M-37 -93L21 -97',r,11);
      b(-76,-49,145,23,7,r,k,5);
      d(-19,-37,10,m,k,4);
      gaze(-6,-2,1.48,t,-6,-2);
      o(-16,15,21,11,rose,k,4);
      gasp(-10,43,t,.94);
      flash(-89,-57,-.63,.92);
    });
    p('M-67 28L-3 68L67 26L96 108H-84Z',r,k,6);
    p('M-51 40L-4 60L53 34L13 87L-23 86Z',m,k,3);
    l('M1 64V102M-15 81H15',g,8);
  });
  // A spoonful of ice.
  const h=-82+19*q, X=-24+17*q;
  hose('M-134 -71Q-92 -16 '+(X-17)+' '+h,15);
  at(X,h,.33+.26*q,()=>{
    b(-6,-82,12,97,3,sky,k,4);
    o(0,-95,17,25,ice,k,5);o(0,-98,9,16,sky,null);
  });
  glove(X-17,h,0,.43,'fist');
  crackle(382,t);
}
const table=[[centaur,bull,wood],[fiends,geryon,thief],[traitors,emperor,prelate]];
export function lower(i,part,t){
  const performer=table[i-7][part+1];
  if(performer===geryon)at(-18,-5,0,()=>geryon(t),.96,.92);
  else if(performer===thief)at(0,0,0,()=>thief(t),1,.96);
  else performer(t);
}
