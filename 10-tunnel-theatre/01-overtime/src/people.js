// The cast is drawn on each die, including the noodles between the gloves
// and cuffs. Feet, gut and head have deliberately different lines of action.
import {c,at,pair,path,line,box,oval,dot,spark,text,inside,hatch,stripe,pi,
  ink,blue,jade,sea,milk,cream,ochre,gold,red,scarlet,wine,rose,white,slab} from './ink.js';
import {clockHead,hat} from './director.js';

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

function coat(){
  path('M107 438 Q201 392 231 452 L274 541 Q251 584 170 591 L115 541 L65 590 Q57 485 107 438Z',blue,ink,8);
  stripe('M107 456L183 468L213 574L73 555Z',jade,12,2,.32);
  path('M138 443 L237 459 L239 565Z',white,ink,5);
  path('M137 437 L111 480 L147 475 L124 500 L233 563Z',jade,ink,5);
  path('M178 474 L169 514 L198 502 Q234 553 295 535 L319 522 L283 506 Q244 522 213 487 L217 467Z',red,ink,5);
  dot(191,545,7,gold,ink,3);
}
function boss(){
  hose('M181 565 C129 603 59 570 90 682',32);
  hose('M217 565 C230 655 320 541 313 645',33);
  shoe(92,688,.07,.85,1);shoe(313,661,-.29,.84);
  coat();
  hose('M103 464 C-15 448 54 613 132 564',22);
  glove(126,568,-.63,.54,'fist');
  hose('M218 470 C378 555 207 313 295 293',24);
  glove(292,292,-.19,.74);
  clockHead();
}
export function runner(x,y,s,flip=1){
  at(x,y,0,()=>{
    // Elastic stride and the case being dragged round behind him.
    hose('M-18 -119 C-29 -30 -120 -160 -109 -56',25);
    shoe(-108,-44,.82,.69,-1,scarlet);
    hose('M14 -109 C-2 -11 121 -111 102 -13',26);
    shoe(106,-9,-.23,.71,1,scarlet);
    hose('M4 -191 C24 -156 83 -79 123 -183',20);
    glove(120,-175,-1.25,.51,'fist');
    path('M-36 -211 Q22 -230 46 -149 L49 -95 Q-2 -69 -64 -117 L-93 -153 L-61 -160Z',jade,ink,7);
    path('M-7 -217 L42 -187 L39 -125Z',milk,ink,5);
    path('M-14 -211 Q60 -189 95 -137 L117 -105 L81 -110 Q66 -160 17 -188Z',red,ink,5);
    line('M-25 -201 L-28 -170 L-12 -169 L-24 -149 L27 -121',ink,5);
    dot(12,-113,6,gold,ink,3);
    path('M-93 -177 L-133 -174 L-134 -138 H-92Z',null,ink,9);
    at(-143,-197,.41,()=>{
      box(-51,-36,92,73,9,wine,ink,6);box(-51,-32,92,29,6,red,ink,5);
      box(-14,-14,19,16,3,gold,ink,4);line('M-39 -29 V28M29 -29V28',ochre,4);
    });
    hose('M-30 -185 C-8 -140 -88 -85 -104 -145',24);
    glove(-102,-139,-1.83,.53,'fist');
    at(42,-259,.23,()=>{
      path('M-78 -24 Q-60 -88 15 -79 Q69 -70 72 -16 Q110 66 29 81 Q-62 91 -75 28Z',cream,ink,7);
      path('M-69 14 C-126 -31 -62 -101 5 -83 Q45 -84 62 -65 Q40 -45 5 -45 L-32 -20 L-58 8Z',ink,ink,6);
      line('M-78 -14 Q-74 -60 -30 -65',jade,6);
      dot(-62,18,23,milk,ink,5);line('M-74 16 Q-68 4 -57 21',ink,4);
      at(25,0,-.2,()=>mug(0,0,1.07,false));
      at(-52,-93,-.38,hat,.58);
      path('M-88 -41 Q-145 -38 -120 -64 Q-100 -58 -88 -41M-93 -17 Q-134 17 -133 -14 Q-132 -24 -93 -17Z',white,ink,4);
    });
  },s*flip,s);
}
export function rushHour(){
  boss();
  runner(1033,698,.94,-1);
}

export function telephone(){
  at(939,517,-.12,()=>{
    hose('M12 61 C84 71 101 121 61 167',30);
    hose('M-28 60 C-112 63 -121 124 -95 137',30);
    shoe(62,177,.13,.83,-1);shoe(-95,159,.05,.91,-1);
    hose('M48 -6 Q212 36 143 -115',25);
    glove(145,-108,-1.34,.76,'fist');
    hose('M-64 -17 C-180 8 -88 -130 -187 -139',20);
    glove(-181,-138,.52,.53,'open',-1);
    const body='M-125 68Q-142 41 -98 -6L-87 -134 Q-96 -153 -63 -162 L64 -151L89 -77L127 51Q134 95 85 99L-83 99Z';
    path(body,red,ink,9);
    line('M-113 51L-79 -1L-75 -115 M-80 76H93',rose,7);
    dot(4,24,62,wine,ink,6);dot(4,24,51,gold,ink,4);
    for(let j=0;j<10;j++)dot(4+38*Math.cos(j*pi/5),24+38*Math.sin(j*pi/5),8,ink);
    dot(4,24,23,milk,ink,3);
    text('0',4,25,27,ink);
    mug(-15,-94,.87,true,-1);
    // Headset and its coiled cable
    let wire='M118 -173 q49 13 63 30';
    for(let j=0;j<9;j++) wire+='c78 -39 39 -62 9 -8 q-17 32 -10 36';
    line(wire,ink,11);
    at(0,-179,.16,()=>{
      path('M-121 34L-157 25 C-158 -62 71 -93 153 -35 L153 8 L110 23 Q72 -24 -79 10Z',ink,ink,6);
      line('M-118 -6Q-9 -73 124 -32',jade,8);
      for(let xx of [-121,127]) at(xx,18,xx*.002,()=>{
        box(-36,-32,71,61,18,blue,ink,6);box(-44,5,88,26,9,ink,ink,3);
        line('M-25 -20V1',sea,5);
      });
    });
  });
}

export function mail(){
  at(205,430,-.18,()=>{
    hose('M-32 24 C-83 119 46 128 -51 235 M17 46 C95 165 142 32 140 147',28);
    shoe(-56,245,.11,1);shoe(141,154,-.41,.83);
    hose('M87 20Q176 115 196 3 M-85 15 Q-183 30 -133 -77',21);
    glove(196,9,-1,.65,'open');glove(-135,-70,-1.67,.65,'fist');
    pair(()=>{
      path('M-92 -32 Q-106 -147 -182 -190 Q-197 -140 -154 -110 Q-204 -143 -191 -92 Q-186 -64 -128 -50 Q-183 -61 -165 -25 Q-140 -6 -80 -2Z',white,ink,6);
      line('M-112 -64L-141 -92 M-111 -42L-136 -55',ochre,4);
    },0);
    box(-135,-84,270,172,6,cream,ink,7);
    path('M-132 78L-13 -16Q0 -26 20 -9 L133 82Z',milk,ink,4);
    path('M-133 -82L-11 32Q0 44 14 33L133 -82Z',white,ink,5);
    box(71,-72,47,45,2,scarlet,ink,3);spark(94,-50,16,milk,5,.5);
    mug(4,-5,1.07,false);
    dot(-91,38,41,red,ink,5);text('99+',-91,38,29,milk,slab,900);
  });
}

export function java(){
  at(988,478,.19,()=>{
    hose('M-38 67 Q-127 113 -56 218 M32 71 Q151 62 117 169',26);
    shoe(-48,219,-.22,.92,-1);shoe(115,174,.18,.86,-1);
    hose('M-82 1Q-197 61 -175 -78',20);
    glove(-175,-74,-1.53,.77,'open');
    oval(103,-10,67,73,null,ink,44);
    oval(103,-10,67,73,null,milk,30);
    path('M-125 -98Q-132 103 -11 111 Q119 107 116 -93Z',white,ink,8);
    path('M57 79Q104 37 103 -68L65 -71Q79 35 57 79',cream,null);
    oval(-4,-96,121,32,cream,ink,6);
    oval(-5,-89,108,22,wine,ink,3);
    line('M-87 -92Q-52 -102 19 -104',rose,5);
    mug(-22,2,1.2,true,-1);
    path('M-51 63 Q-74 136 -148 116 Q-85 166 -29 66Z',red,ink,5);
    line('M-62 100Q-103 134 -135 121',rose,4);
    path('M-63 -92C-226 -104 -156 -203 -48 -159 C72 -116 -30 -239 -87 -200 C-85 -267 132 -212 55 -116 Q30 -88 4 -87 C57 -137 -100 -106 -63 -92Z',milk,ink,6);
    line('M-119 -130Q-130 -158 -76 -137 M40 -160 Q54 -207 -27 -213',ochre,5);
  });
}

export function pay(){
  at(224,464,-.23,()=>{
    hose('M-37 85 Q-128 211 -65 229M37 97 C89 217 175 106 154 37',28);
    shoe(-66,232,.15,.94);shoe(153,37,-.8,.93);
    hose('M-96 -14 Q-188 -10 -171 -128M100 -18 Q186 7 163 -100',21);
    glove(-171,-117,-1.72,.7,'open');glove(164,-92,-1.04,.68,'open');
    dot(-12,7,130,ochre,ink,8);dot(0,0,125,gold,ink,6);dot(0,0,106,null,cream,7);
    for(let j=0;j<40;j++)at(0,0,pi*j/20,()=>box(-2,-119,4,8,1,wine));
    mug(7,-19,1.2,true);text('$',0,77,46,ink);
    at(-32,-110,-.22,hat,.53);
  });
}

export function stamp(){
  at(981,436,-.19,()=>{
    hose('M-56 114C-144 196 -51 189 -84 264M71 125Q170 152 133 243',26);
    shoe(-84,261,.04,.97,-1);shoe(131,248,.06,.89,-1);
    hose('M-61 -24 C-191 18 -120 -131 -198 -131 M78 -45 Q179 -65 155 73',24);
    glove(-191,-131,-.11,.74,'point',-1);glove(158,67,1.8,.72,'fist');
    path('M-103 104 Q-31 47 -72 -33 C-212 -157 175 -196 102 -74 Q41 19 123 112Z',red,ink,8);
    line('M-83 -98 Q-46 -142 56 -123 M-58 29L-64 68',rose,8);
    mug(3,-56,1.07,true,-1);
    box(-155,75,310,83,15,ochre,ink,7);
    box(-159,148,318,21,4,ink);
    box(-143,85,286,57,6,milk,ink,4);
    text('DENIED',0,117,46,red,slab,900,4);
  });
}
