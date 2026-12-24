// The cast is drawn on each die, including the noodles between the gloves
// and cuffs. Feet, gut and head have deliberately different lines of action.
import {c,at,pair,path,line,box,oval,dot,spark,text,inside,hatch,stripe,pi,
  ink,blue,jade,sea,milk,cream,ochre,gold,red,scarlet,wine,rose,white,slab} from './ink.js';

export function hose(d,w=22,color=ink) {
  line(d,ink,w+6);line(d,color,w);
  c.save();c.translate(-w*.16,-w*.17);
  line(d,color===ink?'#31464b':sea,w*.15);
  c.restore();
}

export function glove(x,y,a=0,s=1,pose='point',flip=1) {
  at(x,y,a,()=>{
    if(pose==='point') {
      path('M-4 -18 Q-1 -51 34 -52 Q48 -51 47 -36 L90 -47 Q118 -53 122 -37 Q126 -23 96 -19 L65 -11 C94 -9 87 11 75 15 C90 27 72 45 55 41 C38 56 8 46 1 29Z',white,ink,6);
      path('M27 -31 Q53 -56 58 -28 Q61 -12 40 -7 Q46 15 33 19',milk,ink,5);
      line('M65 -11Q43 -7 51 7 Q55 17 75 15 M57 15Q40 27 55 41 M13 4L23 0 M14 14L24 10',ink,4);
    }else if(pose==='open'){
      path('M0 21 Q12 45 40 41 L83 56 Q104 62 99 43 L73 26 L111 32 Q134 30 116 11 L77 3 L113 -5 Q136 -17 109 -28 L57 -18 Q41 -21 51 -34 C74 -73 44 -76 19 -42 Q4 -27 0 -17Z',milk,ink,6);
      line('M32 -21Q55 -5 40 17 M16 -5L28 0 M16 7L28 12',ink,4);
      line('M66 -10L110 -18 M70 14L108 20',white,8);
    }else{
      path('M0 -28 Q2 -56 29 -54 Q55 -61 65 -42 Q94 -40 88 -12 Q100 5 82 22 Q73 49 46 43 Q12 51 0 21Z',white,ink,6);
      path('M38 -43 C-1 -14 28 7 49 -9 Q72 -34 42 -38 Q75 -27 60 -7',milk,ink,5);
      line('M60 -7Q46 12 80 14 M63 14 Q53 30 81 30 M14 10L29 13 M9 20L24 23',ink,4);
    }
    box(-17,-29,26,63,13,cream,ink,5);box(-14,-26,14,49,6,white);
  },s*flip,s);
}

export function shoe(x,y,a=0,s=1,flip=1,color=gold) {
  at(x,y,a,()=>{
    path('M-22 -26 Q-33 1 -25 18 Q-19 29 14 25 Q87 43 103 13 Q111 -21 80 -35 Q56 -46 25 -21 L18 -29Z',color,ink,6);
    path('M-27 8 Q-6 1 18 10 Q80 28 102 3 Q111 40 30 31 L-20 25Q-34 23 -27 8Z',cream,ink,5);
    line('M18 -16 L30 -5 M28 -22 L40 -12 M40 -27 L48 -20',ink,4);
    oval(72,-19,15,6,milk,null,0,.19);
    box(-25,-36,48,18,9,white,ink,5);
  },s*flip,s);
}

export function mug(x,y,s=1,happy=true,flip=1) {
  at(x,y,0,()=>{
    for(const u of [-23,23]) {
      oval(u,-14,24,38,white,ink,4,u*.004);
      oval(u+7,-9,15,28,ink,null);
      path('M'+(u+5)+' -10l-18 -14 1 20Z',white,null);
      dot(u+12,-28,4,white);
    }
    if(happy) {
      path('M-44 25 Q4 48 53 11 Q36 84 -13 64 Q-30 56 -44 25Z',ink,ink,5);
      path('M-33 32 Q10 47 45 21 Q8 58 -29 43Z',white,null);
      path('M-10 61 Q0 44 27 56 Q14 69 -10 61',scarlet,null);
      line('M-49 33 Q-48 19 -35 20 M43 9 Q57 4 59 18',ink,4);
    } else {
      oval(-4,49,21,28,ink,ink,3,.24);
      path('M-23 54 Q2 46 9 65 Q-10 82 -23 54',scarlet,null);
      line('M-52 -42L-19 -63 M12 -62L50 -45',ink,7);
    }
    oval(7,17,22,14,scarlet,ink,4,-.14);oval(0,12,7,3,milk,null);
  },s*flip,s);
}
