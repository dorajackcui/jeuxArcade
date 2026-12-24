// A continuous cutaway elevation. The same drawn cast, counters and upper
// galleries become a frieze, with the back walls filled in under each arch.
import {W,H,c,at,pair,path,line,box,oval,dot,spark,text,inside,random,pi,printPlate,
  ink,blue,jade,sea,milk,cream,ochre,gold,red,scarlet,wine,rose,white,slab} from './ink.js';
import {spruce,shale,brass,mint,shell,black,copper,gothic,fastener} from './binding.js';
import {palette,girder,plaque,column,globe} from './building.js';
import {wall,desks,corner} from './scenery.js';
import {plant} from './furniture.js';

function consoleWall(i){
  const t=palette[i];
  const green='#174943';
  const heading=['','INTERNAL MAIL','CALLS WAITING','CASH RESERVE','FLOOR PLAN','TODAY’S SPECIAL','PRODUCTIVITY','GOING UP'][i];
  if(i===1){
    box(-492,-258,984,530,4,'#88462a',ink,8);
    for(let j=0;j<11;j++)for(let k=0;k<7;k++){
      at((j-5)*87,k*68-192,0,()=>{
        box(-40,-30,80,64,3,brass,ink,4);
        box(-33,-25,66,53,2,'#63321f',ink,4);
        for(let a=0;a<random()*3;a++)box(-25,-a*8+16,50,7,2,cream,ink,1.8);
        if(random()>.48)at(0,7,random()*.31-.15,()=>{
          box(-26,-17,52,34,1,white,ink,3);
          line('M-26 -17L0 3L26 -17',wine,2);
          box(14,-14,8,9,1,scarlet);
        });
      });
    }
    for(const x of [-333,333])globe(x,-536,194,1.1);
  }else if(i===2){
    box(-265,-215,530,489,5,'#774a36',ink,8);
    for(let j=0;j<11;j++)for(let k=0;k<9;k++){
      const x=(j-5)*44,y=k*44-175;
      dot(x,y,14,black,ochre,5);dot(x,y,5,random()>.5?red:cream);
    }
    for(const [j,k,a,b,col] of [[-3,1,5,0,red],[1,1,-4,2,gold],[5,4,1,6,sea],[2,2,-3,5,scarlet],[-3,4,-4,6,cream],[0,6,5,6,gold]]){
      const d='M'+j*44+' '+(k*44-175)+' Q'+(a+j)*22+' '+(310+22*j)+' '+a*44+' '+(b*44-175);
      line(d,ink,14);line(d,col,8);
    }
    box(-86,-179,177,72,1,black,brass,3);
    text('99+',0,-139,61,red,gothic,900,6);
  }else if(i===3){
    dot(0,86,227,ink,brass,9);dot(0,86,204,jade,mint,6);dot(0,86,162,sea,ink,9);
    for(let j=0;j<32;j++)at(0,86,j*pi/16,()=>fastener(0,184,8));
    dot(0,86,107,brass,ink,8);dot(0,86,81,jade,ink,7);
    for(let j=0;j<5;j++)at(0,86,j*pi*.4,()=>box(-9,7,18,94,7,brass,ink,4));
    dot(0,86,34,gold,ink,6);text('$',0,88,49,ink);
    for(const x of [-252,252])for(let j=0;j<10;j++)box(x-(j%2)*9-63,257-j*17,127,16,1,'#60a678',ink,3);
  }else if(i===4){
    box(-306,-220,612,502,5,'#24577d',cream,8);
    for(let i=0;i<19;i++)box(-290+i*32,-205,1,475,0,mint);
    for(let i=0;i<15;i++)box(-290,-195+32*i,577,1,0,mint);
    for(let j=0;j<6;j++)for(let k=0;k<4;k++){
      const x=j*87-258,y=k*100-167;
      box(x,y,86,98,0,null,milk,3);
      box(x+8,y+5,70,34,1,null,milk,3);
      box(x+24,y+42,37,32,14,null,milk,3);
    }
    at(57,90,-.22,()=>{dot(0,0,88,null,scarlet,9);dot(7,5,85,null,red,3);line('M53 -33L167 -140l-8 38M165 -138H122',red,9);});
  }else if(i===5){
    box(-284,-143,568,342,4,green,ink,8);
    box(-273,-133,546,320,0,null,brass,6);
    for(const [j,[a,b]] of [['SOUP','5.00'],['SANDWICH','7.00'],['COFFEE','4.00'],['WATER','0.00']].entries()){
      text(a,-114,j*69-80,34,milk,slab,900,2);text(b,155,j*69-80,35,cream,slab,900,2);
      line('M34 '+(j*69-80)+'h38',mint,3);
    }
    for(let j=0;j<12;j++)box(-236,276-7*j,125,7,3,milk,blue,2);
    for(let x of [0,94,188]){box(x-33,213,69,65,8,cream,ink,4);box(x-39,207,81,13,3,red,ink,3);}
  }else if(i===6){
    box(-283,-201,566,449,1,milk,ink,6);
    for(let j=0;j<12;j++)box(-233,-153+j*31,466,2,1,brass);
    for(let j=0;j<9;j++)box(-212+j*50,166-j*34,35,42+j*34,2,sea,shale,4);
    line('M-228 124L-151 87L-137 136L-30 -87L7 13L80 -117L136 56L212 -139M151 -110L218 -146L227 -75',red,13);
    for(const y of [-215,239])box(-300,y,600,23,3,brass,ink,4);
  }else{
    box(-258,-151,516,466,2,brass,ink,8);
    box(-225,-121,450,435,1,black,ink,6);
    for(const f of [-1,1])at(0,0,0,()=>{
      box(4,-110,211,420,1,t[1],black,6);
      for(let i=0;i<6;i++)box(22+i*31,-89,17,330,7,t[2],ink,3);
      line('M34 -60L112 50L194 -60M34 188L112 50L194 188',brass,9);
    },f,1);
    dot(0,-133,49,ink,brass,6);path('M-21 -123L0 -149L21 -123Z',gold,null);
    for(let i=0;i<2;i++)dot(242,51+36*i,13,i?red:gold,ink,4);
  }
  const h=[0,-266,-222,-149,-226,-146,-221,-188][i];
  plaque(0,h,heading,361,26,t[0]);
  if(i!==1)for(let f of [-1,1])plant(f*335,296,.95);
}
export function section(i){
  const t=palette[i];
  c.save();c.beginPath();c.rect(0,0,W,H);c.clip();
  if(i===8){
    corner(true);girder(0,926,W,29,t);
    plaque(900,901,'08    CORNER OFFICE',401,27,t[0]);
  }else{
    wall(i,true);
    at(900,547,0,()=>consoleWall(i));
    desks(i,true);
  }
  // Shared red conduit, with parcels in glass inspection chambers.
  box(0,0,W,41,0,spruce);
  for(let j=0;j<2;j++)box(0,6+j*21,W,5,1,j?brass:cream);
  box(0,12,W,14,2,red,ink,3);box(0,15,W,3,1,rose);
  for(let j=0;j<29;j++)box(14+j*63,8,7,22,1,brass,ink,2);
  for(let f of [0,1])at(f*W,0,0,()=>{
    column(-32,39,65,891,t);
    for(const y of [153,526,798])fastener(19,y,6);
  },f?-1:1,1);
  c.restore();
}
export function panorama(scale=1){
  return printPlate(()=>{
    for(let i=1;i<=8;i++)at(W*(i-1),0,0,()=>section(i));
    // The floor and lintel are common to all eight bays.
    for(let x=0;x<W*8;x+=124)box(x,946,120,7,1,brass,ink,2);
    box(0,955,W*8,5,1,black);
  },scale,W*8,H);
}
