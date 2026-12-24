import {c,at,pair,path,line,box,oval,dot,spark,text,inside,hatch,stripe,pi,rim,
  ink,blue,jade,sea,milk,cream,ochre,gold,red,scarlet,wine,rose,white,slab} from './ink.js';

export const pivot = [178,361];
const tweak = .155;
function face() {
  // Rolled brass rim, tick marks and timepiece numerals.
  dot(0,8,219,ochre,ink,10);
  dot(0,-1,217,gold,ink,6);
  dot(0,-1,211,null,cream,4);
  dot(0,-1,199,ochre,ink,5);
  dot(0,1,193,'#ffc66b',ink,5);
  dot(3,7,185,milk);
  for(let i=0;i<60;i++) at(0,0,i*pi/30,()=>{
    if(i%5===0) box(-3.5,-187,7,14,2,ink);
    else box(-1.65,-187,3.3,8,1,ink);
  });
  for(let i=1;i<=12;i++){
    const a=i*pi/6;
    text(String(i),155*Math.sin(a),-155*Math.cos(a)+2,36,ink,slab,900,0,ink,.9);
  }
  pair(()=>{
    oval(-116,26,27,22,rose,null);
    for(let x=-133;x<-100;x+=9) line('M'+x+' 35 l7 -17',red,3);
  },0);
  const mouth='M-114 39 Q-10 89 115 30 C105 55 79 134 8 136 C-65 138 -98 76 -114 39Z';
  path(mouth,ink,ink,6);
  inside(mouth,()=>{
    oval(23,139,84,35,scarlet,wine,4);
    line('M-3 113 Q12 104 30 111',rose,5);
    path('M-140 19 Q-4 49 140 10 L119 45 Q18 144 -119 68Z',white,ink,5);
    for(let i=-4;i<5;i++){
      const x=i*25;
      line('M'+x+' 43l'+(3-x*.064)+' 61',ink,3.6);
    }
  });
  line(mouth,ink,6);
  line('M-123 52 Q-121 32 -101 31 M99 23 Q115 19 124 38',ink,6);
  line('M-22 143 Q2 148 25 141',ochre,3);
  pair(()=>{
    path('M-94 -29 C-92 -87 -26 -112 -7 -30 C-4 -8 -11 15 -24 25 Q-52 43 -83 26 Q-99 12 -94 -29Z',white,ink,6);
  },0);
  for(let x of [-38,58]) {
    oval(x,-11,26,39,ink,ink,2,.12);
    path('M'+(x+1)+' -15l-32 -6 10 -21Z',white,null);
    dot(x+9,-34,5,white);
  }
  // The two hands also act as his eyebrows.
  path('M-14 7L-37 -40L-114 -86L-117 -105L-92 -105L-27 -51L-4 -12Z',ink,ink,3);
  path('M-6 -10L18 -76L89 -112L102 -110L92 -92L37 -57L10 2Z',ink,ink,3);
  path('M-109 -92 Q-76 -113 -41 -85 Q-76 -105 -109 -92 M23 -91 Q55 -123 84 -115 Q44 -111 23 -91',ink,ink,2);
  nose();
}
function nose(){
  oval(3,21,38,28,wine,ink,6,-.09);
  oval(0,16,35,23,red,null);
  oval(-9,9,13,7,rose,null,0,-.29);
  oval(-15,8,6,4,white,null);
}
export function hat() {
  path('M-87 3 L-100 -54 Q-112 -112 -11 -106 Q77 -109 84 -59 L86 -4Z',ink,ink,6);
  path('M-81 -23 Q-97 -91 -33 -94 Q-83 -76 -60 -25Z',jade,null);
  path('M-85 -35 Q0 -18 82 -35 L83 -14 Q-7 3 -85 -13Z',red,null);
  path('M-78 -33 L-60 -29 L-57 -10 L-75 -13Z',scarlet,null);
  path('M-130 -24 Q-130 -41 -86 -17 Q-22 5 85 -18 Q131 -44 126 -23 C101 35 -96 44 -130 -24Z',ink,ink,5);
  line('M-109 -9 Q-61 24 52 9',jade,4);
}
export function clockHead(){
  at(...pivot,tweak,()=>{
    pair(()=>{
      box(-243,-18,44,65,14,ochre,ink,7);
      box(-241,-14,27,48,10,gold,ink,3);
      for(let i=0;i<4;i++) box(-241,-7+i*10,12,3,0,ink);
    },0);
    face();
    at(-95,-178,-.45,hat,.94);
  },.54);
}
export function secondHand(){
  at(...pivot,0,()=>{
    path('M-5 -99L0 -125L6 -99L4 1H-4Z',red,wine,2);
    dot(0,-94,9,cream,red,4);
    dot(0,0,8,gold,ink,2);
  },.54);
}
