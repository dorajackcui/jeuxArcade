import {W,H,c,at,pair,path,line,box,oval,dot,spark,text,cut,inside,random,hatch,pi,
  ink,blue,jade,sea,milk,cream,ochre,gold,red,scarlet,wine,white,song,sans,slab} from './ink.js';

const windowShape = 'M60 683 V268 Q59 203 121 177 Q166 155 187 108 C202 77 360 68 600 68 C840 68 998 77 1013 108 Q1034 155 1079 177 Q1141 203 1140 268 V683 Q1140 742 1085 742 H115 Q60 742 60 683Z';

function rosette(x,y,r) {
  at(x,y,0,()=>{
    dot(0,0,45,ink,cream,2);
    for(let i=0;i<24;i++) at(0,0,i*pi/12,()=>box(-1,35,2,7,0,gold));
    dot(0,0,32,wine,ochre,3);
    dot(0,-2,30,red);
    spark(0,0,26,cream,5,.48);
    spark(0,0,16,gold,5,.48);
  },r/45);
}
export function boards() {
  box(0,0,W,H,16,'#bd8442');
  box(4,4,W-8,H-8,13,blue,ink,5);
  box(13,13,W-26,H-26,7,null,ochre,5);
  box(20,20,W-40,H-40,6,null,cream,1.8);
  box(26,26,W-52,H-52,4,null,sea,1.8);
  for(let i=0;i<14000;i++) {
    const x=random()*W, y=random()*H;
    if(x<75||x>1125||y<175||y>720) box(x,y,random()*2+.6,random()*1.6+.35,0,random()>.5?'#ffd79425':'#060a1460');
  }
}
export function cover() {
  boards();
  path(windowShape,null,ink,42);
  path(windowShape,null,ochre,37);
  path(windowShape,null,cream,33);
  path(windowShape,null,blue,29);
  path(windowShape,null,gold,16);
  path(windowShape,null,wine,9);
  path(windowShape,null,cream,5);
  pair(()=>{
    // Art deco sun fans and long ruling on the pillars
    for (let j=0;j<13;j++) {
      const a=pi*j/24, len=126-16*Math.sin(2*a);
      line('M'+(36+Math.cos(a)*39)+' '+(36+Math.sin(a)*39)+'L'+(36+Math.cos(a)*len)+' '+(36+Math.sin(a)*len),j%2?ochre:cream,j%2?1.9:3.5);
    }
    rosette(59,59,40);
    line('M35 171 Q144 166 167 72 L170 38 H417 M41 175 Q149 169 172 74 L175 44 H388',ochre,2.6);
    line('M183 70 Q314 59 449 57',cream,2);
    spark(190,55,8,gold);spark(154,149,10,cream);
    for(let y of [195,679]){
      dot(40,y,9,ink,ochre,2);
      dot(39,y-1,5,cream);
      line('M36 '+(y+2)+' l6 -6',ochre,2);
    }
    for(let flip of [1,-1]) at(34,437,0,()=>{
      line('M0 60V225 M-6 75V216 M6 75V216',ochre,1.8);
      path('M0 82L-8 41L0 22L8 41Z',gold,null);
      path('M0 65L-4 41L0 29L4 41Z',red,null);
      for(let i=0;i<4;i++) dot(0,100+i*27,2,cream);
    },1,flip);
    spark(34,437,14,cream);
    // Cover legend
    line('M45 765 H249 M45 798 H249',ochre,2);
    spark(62,782,12,gold,5,.52);
    spark(234,782,12,gold,5,.52);
    for(let i=0;i<4;i++) spark(451-21*i,41,9-i,cream,4);
    dot(33,806,4,cream);
  });
  text('VOL.   01',148,783,20,cream,slab,700,3);
  text('9 TO 9',1052,783,20,cream,slab,700,4);
  cut(()=>path(windowShape,ink,null));
}

export function wings(){
  pair(()=>{
    path('M584 47 C534 49 506 12 448 20 C465 33 462 39 481 43 Q490 58 501 57 Q520 81 571 75 Z',ochre,ink,6);
    path('M574 42 Q475 8 448 20 Q467 44 524 44 L565 58Z',cream,ink,3.2);
    path('M480 42 Q505 43 567 54 L560 65 Q494 66 480 42Z',gold,ink,3);
    path('M503 58 L560 65 L564 76 Q517 81 503 58Z',cream,ink,3);
    line('M477 28 L538 41 M500 49 L534 55 M518 65 L538 69',ochre,2);
  });
  dot(600,60,55,ink);
  dot(600,58,51,gold);
  dot(600,58,46,wine,cream,2);
  dot(600,58,41,red);
  for(let i=0;i<16;i++) at(600,58,i*pi/8,()=>box(-1.5,26,3,12,1,cream));
  path('M555 58 Q599 12 645 58 Q599 103 555 58Z',milk,ink,4);
  dot(600,58,19,blue,ink,3);
  dot(600,59,13,ink);
  dot(593,52,5,white);
  dot(607,65,2,cream);
}

export function banner(){
  pair(()=>{
    path('M411 773 Q334 755 270 744 L303 782 L270 816 Q342 820 416 808Z',wine,ink,6);
    line('M397 776 L285 753 L311 781 L283 809 L352 810',ochre,2.5);
    path('M353 773 L341 815 L397 798Z',ink,ink);
  });
  const sash='M340 720 Q600 686 860 720 L855 815 Q600 790 345 815Z';
  line(sash,ink,15);line(sash,ochre,10);
  path(sash,red,cream,5);
  path('M342 722 Q600 690 858 722 L858 728 Q600 701 342 728Z',scarlet,null);
  path('M345 804 Q600 773 855 804 L855 812 Q600 787 345 812Z',wine,null);
  line('M355 731 Q600 702 845 731 L841 801 Q600 775 359 801Z',gold,2);
  for(let x of [384,816]) {
    spark(x,763,16,wine,5,.48);
    spark(x,760,15,gold,5,.48);
    spark(x,760,10,cream,5,.48);
  }
  const letters = [...'OVERTIME'];
  letters.forEach((a,i)=>{
    const x=[-153,-107,-62,-16,30,63,101,151][i];
    at(x+600,753+x*x*.00021,x*.00042,()=>{
      text(a,2,4,55,wine,slab,900,0,wine,5);
      text(a,0,-1,55,white,slab,900,0,milk,2.1);
    });
  });
}

export function backCover(){
  boards();
  pair(()=>{
    rosette(86,85,39); rosette(86,755,39);
    line('M86 147V693 M76 156V684 M96 156V684 M153 83H500 M153 755H500',ochre,2);
    spark(526,83,14,cream); spark(526,755,14,cream);
  });
  text('24 H',600,85,23,gold,slab,800,6);
  text('24 H',600,756,23,gold,slab,800,6);
  at(600,418,-.045,()=>{
    box(-416,-263,850,554,15,ink);
    path('M-425 -273 H359 L425 -208 V275 H-425Z',milk,ochre,5);
    box(-395,-183,790,382,0,cream,wine,3);
    text('OVERTIME',-241,-222,42,ink,slab);
    text('TIME  CARD    № 00001',134,-220,22,wine,slab,700,4);
    for(let i=1;i<7;i++) box(-395,-183+54.6*i,790,2,0,wine);
    for(let x of [-188,-2,184]) box(x,-183,2,380,0,wine);
    for(let [i,s] of ['DAY','IN','OUT','REASON'].entries()) text(s,-292+i*191,-153,25,wine,sans,700);
    for(let i=0;i<6;i++){
      const y=-100+54.6*i;
      [['MON','TUE','WED','THU','FRI','SAT'][i],'09 : 00','21 : 00','VOLUNTARY'].forEach((s,k)=>text(s,-292+k*191,y,21,blue,slab,600));
    }
    text('YOUR FREE TIME IS OUR BUSINESS',0,235,23,wine,slab,700,3);
    at(240,91,-.29,()=>{
      c.globalAlpha=.94;
      dot(0,0,110,null,red,7);dot(0,0,101,null,red,3);
      spark(0,-53,26,red,5,.45);text('PAID*',0,6,50,red,slab,900);
      text('9 9 6',0,60,24,red,slab,900,4);
      c.globalAlpha=1;
    });
  });
}

export function foldPaper() {
  box(0,0,80,840,0,'#e9b95e');
  for(let x of [5,11,69,75]) box(x,0,2,840,0,ochre);
  for(let x of [0,77]) box(x,0,3,840,0,cream);
  box(24,0,32,840,0,'#d79541');
  for(let i=0;i<10;i++) {
    at(40,42+i*84,0,()=>{
      path('M0 -42L23 0L0 42L-23 0Z',ink,cream,2);
      spark(0,0,16,red,4);
      dot(0,0,4,cream);
    });
  }
}
