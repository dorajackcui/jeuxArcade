// The poets ride in a little brass birdcage. The guide leans over the rail,
// the passenger grips it. Eye bolts at (-111, -425) and (111, -425).
import {at,box,dot,line,oval,path,ink,cream,milk,white,gold,red,scarlet,rose,wine,sea,jade,blue,ochre} from './ink.js';
import {glove,hose} from './hands.js';
const {sin,cos}=Math;
const brass='#bb6f27', laurel='#498d58',lime='#96be61', doge='#a81726';
function mirror(draw){
  at(0,0,0,draw);
  at(0,0,0,draw,-1,1);
}
function brassRail(d,w){
  line(d,ink,w+9);line(d,brass,w);line(d,gold,.6*w);
}
function face(t,alarm,glance){
  const blink=1-.93*Math.max(0,cos(t*2.28+.7))**76;
  const r=alarm?1.13:.98;
  for(const i of [1,-1]){
    at(16*i,-4,-.018,()=>{
      oval(0,0,17,26*blink,white,ink,3.6);
      at(5+glance,alarm?3+2*sin(4*t):2,0,()=>{
        oval(0,0,10,17,ink,null);
        path('M-11 -9L0 -2L-11 1Z',white,null);
        dot(3,-10,2,white);
      },1,blink);
    },r);
  }
}
function leaves(x,y,angle,green,n=6){
  at(x,y,angle,()=>{
    line('M-32 51Q-49 0 19 -45',ink,7);
    line('M-32 51Q-49 0 19 -45',gold,3);
    for(let j=0;j<n;j++){
      const q=j/(n-1);
      at(43*q*q-32,42-73*q,-.45+q*.92,()=>{
        path('M0 0Q-28 -3 -18 -31Q6 -18 0 0Z',green?laurel:gold,ink,3.5);
        path('M0 0Q23 -1 21 -26Q-2 -16 0 0Z',green?lime:cream,ink,3.5);
      });
    }
  },.93);
}
function dante(t){
  const q=sin(t*3.5),a=cos(t*3.5),nerves=sin(t*16.5);
  const flinch=Math.max(0,cos(t*1.63-1.6))**8;
  at(-82,-144,0,()=>{
    // Hood and pallium.
    path('M-69 74L-64 -12L-68 -83L37 -75Q44 -16 73 43L26 83Z',doge,ink,6);
    path('M-50 -59L12 -87Q57 -30 64 63L6 85Q-6 4 -50 -59Z',scarlet,ink,5);
    line('M14 -44L33 54',wine,6);
    line('M33 8L44 58',gold,4);
    path('M-51 -54Q0 -1 35 -48L27 -3Q-14 5 -51 -54Z',milk,ink,5);
    dot(14,1,10,gold,ink,4);dot(13,-2,4,white);
    at(-4+2*q+1.7*nerves-7*flinch,-98+6*a-11*flinch,.026*nerves+.043*a-.10*flinch,()=>{
      // The white ear tab and vermilion cap identify the Florentine.
      path('M-66 82Q-39 37 -70 -6Q-88 -87 3 -87Q68 -89 65 -13L43 49L10 72L-35 47L-40 93Z',red,ink,6);
      path('M-41 -41Q53 -77 58 -13L64 26L49 32Q60 76 25 68Q-30 63 -44 17Z',cream,ink,5);
      path('M-62 -47Q-34 -70 -12 -50L-28 6L-18 52Q-49 63 -65 34Q-54 3 -62 -47Z',white,ink,5);
      path('M-64 -23Q-40 -54 -27 -30L-31 -19L-40 -7L-53 -17Z',ink,ink,3);
      path('M-68 -43Q-76 -62 -45 -87L-72 -93Q-30 -115 15 -93Q65 -90 68 -58L44 -45Z',red,ink,6);
      line('M-54 -59Q-21 -87 28 -78',scarlet,9);
      path('M-63 -46Q-14 -67 65 -61L75 -41L-63 -29Z',scarlet,ink,5);
      line('M-10 -49L56 -54',rose,4);
      leaves(-33,-9,.15,true,5);
      oval(-14,19,11,7,rose,null);
      at(22,2,0,()=>{
        face(t,true,1.4*sin(3.1*t));
        line('M-36 -33Q-18 -41 -13 -25M9 -29Q16 -43 33 -36',ink,5);
      });
      path('M36 6Q52 6 80 30Q68 44 35 28Z',rose,ink,5);
      line('M52 16L66 26',milk,4);
      at(29,48,-.02,()=>{
        oval(0,0,15,10+4*q+4*flinch,ink,null);
        path('M-10 3Q-3 -2 8 6Q-2 12 -10 3Z',scarlet,null);
      });
      if(flinch>.18)at(-13,-17+32*flinch,.2,()=>{
        path('M0 -16Q18 10 0 12Q-17 9 0 -16Z','#86d5d6',ink,3);
      });
    });
    // The nearest elbow stays high while his hand grips the brass bar.
    hose('M-26 -12Q-71 12 -42 45',24,red);
    hose('M12 2Q47 45 50 20',18,red);
  });
}
function virgil(t){
  const q=sin(t*2.85+.55),a=cos(t*2.85+.55);
  at(75,-144,0,()=>{
    path('M-53 74Q-80 -29 -23 -66L30 -52Q64 -42 68 55Z',milk,ink,6);
    path('M-55 4L35 -53Q51 -39 49 -3L-44 54Z',jade,ink,5);
    line('M-45 33L46 -25',gold,6);
    line('M-57 9Q-43 -3 -28 -35M-4 47Q28 42 59 12M36 41L60 31',ochre,5);
    dot(41,-27,15,gold,ink,4);dot(41,-27,8,scarlet,ink,3);
    at(-4+4*a,-108+5*q,.04*q,()=>{
      for(let j=0;j<11;j++){
        const x=cos(.58*j)*54,y=sin(.58*j)*64;
        dot(x,y-5,22,ink);dot(x,y-9,15,blue);
      }
      oval(5,0,61,67,milk,ink,5);
      path('M-57 -19Q-62 -71 -9 -75Q52 -77 65 -35Q46 -35 33 -46Q17 -31 2 -38Q-13 -17 -24 -25L-31 19L-57 9Z',ink,ink,4);
      line('M-28 -40Q-16 -61 8 -55M-1 -47Q19 -62 41 -45',jade,5);
      oval(-43,13,17,23,cream,ink,5);
      line('M-48 12Q-48 5 -37 7',ochre,4);
      leaves(-24,-31,.52,false);
      at(23,0,.03,()=>{
        face(t+1.62,false,cos(t*2.1));
        line('M-35 -27Q-18 -39 -5 -27M9 -28Q14 -40 34 -34',ink,5);
      });
      oval(48,17,22,12,rose,ink,4,-.04);
      dot(42,12,4,milk);
      path('M-22 21Q1 34 59 32Q51 77 -2 78Q-27 61 -28 17Z',ink,ink,4);
      line('M-12 50L-3 62M-4 55L8 67',jade,5);
      path('M3 31Q31 43 54 27Q43 67 3 31Z',white,ink,3);
      oval(-5,21,13,6,rose,null);
    });
    // A single long indicating gesture anticipates each stop.
    const mark=.5+.5*cos(1.93*t),x=29+6*q+4*mark,h=-4-14*mark+5*q;
    hose('M-39 -4Q-22 47 '+x+' '+h,22);
    path('M-59 -23Q-32 -32 -15 -9L-23 23L-55 31Q-72 19 -59 -23Z',white,ink,5);
    line('M-51 18L-38 4M-56 8L-49 -4',ochre,4);
    glove(x,h,.18+.14*a-.43*mark,.53,'point');
  });
}
function canopy(){
  mirror(()=>{
    // The side ropes meet the upper eyelets exactly.
    oval(111,-425,13,14,null,ink,10);
    oval(111,-425,13,14,null,gold,4);
    brassRail('M110 -412L155 -378Q174 -365 174 -325V-65',14);
    for(const h of [-352,-312,-127,-109])box(158,h-6,30,13,5,gold,ink,4);
    dot(174,-332,10,red,ink,4);
    dot(174,-332,4,milk);
    for(let j=0;j<6;j++)line('M168 '+(-161-25*j)+'l12 -9',ink,3.5);
  });
  path('M-178 -367L-114 -412L-61 -411L0 -434L61 -411L114 -412L178 -367L145 -353Q0 -390 -145 -353Z',red,ink,7);
  mirror(()=>{
    path('M0 -412L66 -394H108L146 -369Q70 -390 0 -391Z',wine,ink,4);
    line('M29 -405L106 -388',gold,4);
    dot(113,-397,7,gold,ink,3);
    dot(150,-369,9,cream,ink,4);
  });
  brassRail('M-175 -352Q0 -397 175 -352',12);
  // Indicator over the cab.
  dot(0,-405,29,gold,ink,5);dot(0,-405,19,red,ink,4);
  line('M-9 -405L0 -393L9 -405M0 -394V-420',cream,6);
}
function grate(t){
  path('M-173 -83H173L152 -18L41 -9L0 -5L-41 -9L-152 -18Z',wine,ink,6);
  mirror(()=>{
    path('M35 -83H171L154 -32L44 -22Z',red,ink,4);
    for(let j=0;j<4;j++){
      const x=49+29*j;
      path('M'+x+' -78h18l-5 33l-13 3Z',ink,ink,3);
      line('M'+(x+2)+' -74v13',rose,4);
    }
    brassRail('M33 -19L157 -29L175 -85',10);
    dot(156,-28,9,milk,ink,4);
  });
  box(-186,-98,372,23,10,brass,ink,6);box(-181,-93,362,8,3,yellow);
  glove(-124,-102,1.14,.37,'fist');
  glove(-32,-112,1.43,.41,'fist');
  // A skull-shaped counterweight fixed to the rail.
  at(0,-57,.035*sin(4*t),()=>{
    dot(0,0,46,gold,ink,6);dot(0,0,36,wine,ink,4);
    path('M-18 11Q-31 8 -31 -7Q-31 -31 1 -30Q31 -30 31 -5Q30 11 18 11L15 29H-15Z',milk,ink,5);
    mirror(()=>oval(13,-5,9,10,ink,null,1,.25));
    path('M-5 12L0 2L5 12Z',ink,null);
    line('M-5 28V19M5 28V19',ink,4);
  });
}
const yellow='#ffe999';
export function lift(t){
  canopy();
  virgil(t);
  dante(t);
  grate(t);
}
