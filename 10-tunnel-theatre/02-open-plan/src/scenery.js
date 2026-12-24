import {W,H,c,at,actor,pair,path,line,box,oval,dot,spark,text,cut,inside,random,stripe,pi,
  ink,blue,jade,sea,milk,cream,ochre,gold,red,scarlet,wine,rose,white,slab} from './ink.js';
import {spruce,shale,brass,mint,shell,black,copper,gothic,fastener} from './binding.js';
import {stations,palette,sizes,toLocal,arcade,balcony,facade,column,globe,plaque,paving,girder,windowBay} from './building.js';
import {errand} from './errands.js';
import {plant,pile,counter,phone,lamp,actions} from './furniture.js';
import {chairman} from './chairman.js';
export {stations,sizes};
const totals=actions.map((list,i)=>list.length+[0,2,2,1,2,2,2,2][i]);
export const staffTotal=totals.reduce((a,b)=>a+b);
export const floorY=i=>480+(857-480)*sizes[i];
function messenger(i,id,x,y,s=1,m=1){
  at(x,y,0,()=>actor(32*i+21+id,'errand-'+id,[-155,-320,155,19],(t,seed)=>{
    oval(0,-1,78+7*Math.sin(t*8),10,'#49250a42',null);
    errand(id,t,seed);
  }),s*m,s);
}
function ticker(x,y,flip){
  at(x,y,0,()=>{
    box(0,0,290,89,5,black,brass,5);
    for(let j=0;j<6;j++){
      box(8+46*j,9,43,70,4,shale,ink,4);
      text('000000'[j],30+j*46,45,52,white,gothic,800);
      line('M'+(9+j*46)+' 47 h41',black,3);
    }
  },flip,1);
}
function queue(x,y){
  at(x,y,0,()=>{
    line('M0 -122Q61 -26 125 -122',ink,16);line('M0 -122Q61 -26 125 -122',red,9);
    for(let xx of [0,125]){
      box(xx-7,-133,14,126,2,brass,ink,4);
      dot(xx,-135,17,gold,ink,4);dot(xx-5,-140,5,white);
      box(xx-25,-13,50,19,4,brass,ink,4);
    }
  });
}
function awning(x,y,w,count){
  at(x,y,0,()=>{
    for(let j=0;j<count;j++){
      const b=w/count;
      at(j*b,0,0,()=>{
        path('M0 0H'+b+'V67q-'+b/2+' 45 -'+b+' 0Z',j%2?milk:red,ink,4);
        line('M3 56H'+(b-3),j%2?brass:wine,4);
      });
    }
  });
}
function blueprint(x,y){
  at(x,y,-.04,()=>{
    box(0,0,340,237,3,'#15537c',cream,8);box(14,14,312,209,0,null,white,2);
    for(let j=0;j<16;j++)box(20+20*j,20,1,196,1,sea);
    for(let j=0;j<10;j++)box(20,20+j*21,300,1,1,sea);
    for(let j=-3;j<=3;j++){
      const top=53+Math.abs(j)*30;
      box(152+j*36,top,36,211-top,0,null,milk,3);
      for(let k=0;k<3;k++)box(159+j*36+9*k,top+7,2,201-top,1,mint);
    }
    line('M170 24V60M38 212H308M29 40H110M226 40H308',cream,3);
    for(let u of [0,340])box(u-7,-6,16,248,6,white,ink,3);
  });
}
function chart(){
  box(50,103,457,285,0,milk,black,5);
  for(let j=0;j<8;j++)box(75,140+j*30,404,2,1,brass);
  for(let j=0;j<7;j++)box(76+j*57,297-j*21,39,65+j*21,0,sea,ink,3);
  line('M72 244L167 205L230 231L372 123L473 350M420 321L473 353L482 296',red,14);
  for(const y of [97,380])box(31,y,493,19,5,brass,ink,3);
}
// The architecture above the aisle and the forward fold-out row are two
// different die cuts on every leaf.
export function hall(i,scroll=false){
  const t=palette[i];
  if(i===1){
    pair(()=>{
      for(let k=0;k<8;k++){
        const px=k*26;
        line('M'+(102+px)+' 51L74 '+(389-px),black,6);
        line('M'+(104+px)+' 52L76 '+(389-px),brass,2);
      }
      box(12,445,125,294,3,spruce,ink,5);
      for(let a=0;a<5;a++)for(let b=0;b<2;b++){
        box(16+60*b,456+55*a,56,49,2,brass,black,4);
        box(24+60*b,464+55*a,39,14,1,milk,ink,3);
        dot(44+60*b,490+55*a,6,ink);
      }
      globe(208,47,115,1.15);
    });
  }
  if(i===2){
    balcony(i,413,573);
    pair(()=>{
      for(let k=0;k<4;k++){
        const d='M'+(100+k*37)+' 81Q'+(335+k*15)+' '+(192-k*15)+' '+(585+k*48)+' 56';
        line(d,ink,8);line(d,k%2?copper:gold,3);
      }
      for(let x of [180,280,390])fastener(x,86);
    });
    counter(i,[0,1,2],44,336,162,1.02,1,77);
    counter(i,[3,4,5],1270,336,162,1.04,-1,77);
    plaque(292,434,'LOCAL',207,25);plaque(1507,434,'LONG DISTANCE',300,24);
  }
  if(i===3||i===5||i===7){
    let y=i===3?273:i===5?286:277;
    balcony(i,y,0,true);
    pair(()=>{
      windowBay(120,62,313,y-84,t,i===5);
      column(448,58,44,y-56,t);
      globe(458,y+44,69,.64);
    });
    if(i===3){ticker(128,122,1);ticker(1382,122,1);}
    if(i===5){
      awning(26,41,463,7);awning(1311,41,463,7);
      text('PIE',276,186,68,wine,slab,900,12);
      text('TEA',1522,186,68,wine,slab,900,12);
    }
    if(i===7){plant(205,y,1.03);plant(1595,y,1.03);}
    // A luminous glass bridge over the atrium.
    windowBay(487,54,826,y-61,t,i!==7);
    for(let j=0;j<9;j++)box(498+j*98,65,7,y-75,1,t[1]);
    counter(i,[0,1,2,3,4],505,y-66,158,.88,1,66);
    plaque(900,y+23,i===7?'BY APPOINTMENT':i===5?'FREE LUNCH':'ACCOUNTS',i===7?351:270,26,i===5?wine:black);
  }
  if(i===4||i===6){
    balcony(i,401,481);
    if(i===4){blueprint(42,85);blueprint(1418,85);}
    if(i===6){chart();at(1800,0,0,chart,-1,1);}
    counter(i,[0,1],117,329,163,1,1,73);
    counter(i,[2,3],1357,329,163,1,-1,73);
    plaque(261,427,i===4?'DESIGN':'GROWTH',224,26);
    plaque(1543,427,i===4?'REVISIONS':'CUTS',228,26);
    if(i===4)pair(()=>{
      for(let j=0;j<4;j++){
        const x=508+j*42;
        box(x,58,16,109+j%2*29,2,j%2?gold:sea,black,3);
        path('M'+x+' '+(167+j%2*29)+'l8 23 8 -23Z',cream,ink,3);
      }
    });
  }
  if(scroll){
    pair(()=>{
      column(2,18,50,835,t);
      girder(0,15,900,35,t);
    });
  }
}
export function wall(i,scroll=false){
  if(!scroll)facade(i);
  const paint=()=>{arcade(i,scroll);hall(i,scroll);};
  if(scroll)paint();else toLocal(i,()=>{
    paint();
    paving(i,827);
  });
}
// The plinth is continuous even where the paper between two legs is cut out.
export function desks(i,scroll=false){
  const walker=(...args)=>messenger(i,...args);
  const t=palette[i];
  function paint(){
    paving(i,851);
    if(i===1){
      counter(i,[0,1,2],149,761,138,.99,1,94);
      counter(i,[3,4,5],1237,761,138,.99,-1,94);
      walker(0,679,855,1.02);walker(4,1121,855,1.045,-1);
      lamp(550,754,.83,-1);pile(1244,757,5,.82);
      plaque(351,828,'IN',138,29);plaque(1449,828,'OUT',138,29);
    }else if(i===2){
      counter(i,[6,7],142,622,162,.9,1,98);
      counter(i,[8,9],1332,622,162,.9,-1,98);
      pair(()=>{
      girder(82,718,422,28,t);
      for(let n=0;n<6;n++)box(84+n*17,751+n*20,416-n*17,20,1,t[2],ink,4);
      column(96,720,42,140,t);column(430,720,42,140,t);
    });
    walker(2,560,851,1.22);walker(1,1234,851,1.23,-1);
      plant(139,852,.8);plant(1663,852,.8);
    }else if(i===3){
      counter(i,[5,6,7],139,726,165,1.1,1,130);
      counter(i,[8,9,10],1112,726,180,1.09,-1,130);
      walker(7,717,852,1.06);queue(1084,852);
      pile(422,720,9,.91);lamp(1143,717,.89);
    }else if(i===4){
      walker(3,694,853,1.14);walker(2,1094,853,.99,-1);
      blueprint(100,481);blueprint(1360,492);
      counter(i,[4,5,6],80,735,164,1.03,1,118);
      counter(i,[7,8,9],1226,735,164,1.05,-1,118);
    }else if(i===5){
      counter(i,[5,6,7],65,733,175,1.14,1,122);
      counter(i,[8,9,10],1210,733,175,1.07,-1,122);
      walker(5,706,852,1.08);walker(1,1100,852,1.04,-1);
      awning(30,844,573,9);awning(1197,844,573,9);
    }else if(i===6){
      counter(i,[4,5,6],79,750,170,1.11,1,106);
      counter(i,[7,8,9],1211,750,170,1.06,-1,106);
      walker(6,712,853,1.22);walker(4,1104,853,1.06,-1);
      lamp(245,745,.88);lamp(1545,745,.88);
    }else{
      counter(i,[5,6,7],68,730,162,1.09,1,127);
      counter(i,[8,9,10],1245,730,162,1.04,-1,127);
      walker(0,677,852,1.12);walker(7,1114,852,1.14,-1);
      pile(1288,720,10,.91);pile(483,720,9,.93);
    }
    if(scroll){
      girder(0,926,W,29,t);
      plaque(900,901,'0'+i+'    '+stations[i].toUpperCase(),i===7?429:365,27,t[0]);
    }
  }
  if(scroll)paint();
  else {
    c.save();
    c.beginPath();c.rect(137,0,W-274,H);c.clip();
    toLocal(i,paint);
    c.restore();
  }
}
function skyline(){
  const t=palette[8];
  box(0,0,W,H,0,'#6ebfce');
  box(0,360,W,483,0,'#b3e1d8');
  for(let j=0;j<38;j++){
    const x=random()*W,y=70+random()*350,z=.4+random();
    at(x,y,0,()=>{
      box(-60,-17,145,35,18,white);
      dot(-30,-10,25,white);dot(5,-24,38,white);
    },z);
  }
  for(let j=0;j<20;j++){
    const x=j*95,y=362+random()*186;
    box(x,y,104,422,1,'#5392a0',jade,3);
    for(let k=0;k<4;k++)for(let r=0;r<9;r++)box(x+9+k*23,y+14+30*r,12,20,0,mint);
  }
  pair(()=>{
    for(let k=0;k<4;k++)at(95+175*k,0,0,()=>{
      let y=410+Math.sin(6+k*2)*175;
      box(-2,y-84,5,102,1,ink);
      for(let j=2;j>=0;j--){
        let a=88-j*23;
        box(-a,y-46*j,2*a,78,0,cream,t[0],5);
      }
      box(-88,y,176,462,0,'#d57444',t[0],5);
      for(let j=0;j<5;j++){
        box(-78+32*j,y+12,23,400,1,shale);
        for(let r=0;r<10;r++)box(-74+32*j,y+26+r*38,14,26,1,r%3?gold:mint);
      }
    });
  });
  box(0,712,W,126,0,spruce,ink,6);
  for(let j=0;j<10;j++)box(24+177*j,729,153,93,1,jade,mint,4);
  for(const x of [172,408,610,1190,1392,1628]){
    box(x-10,0,20,710,0,spruce,ink,4);
    box(x-5,0,4,710,0,brass);
  }
  for(let j of [115,661,705]){box(0,j,1800,15,1,shale,ink,3);box(0,j,1800,3,0,brass);}
  paving(8,806);
  for(let j of [0,1]){
    at(j?1800:0,0,0,()=>{
      column(46,0,95,843,t);column(329,0,62,839,t);
      plant(292,832,1.97);
      globe(493,0,183,1.08);
    },1-2*j,1);
  }
  oval(900,843,487,49,'#863625',brass,8);
  at(900,822,0,()=>actor(0,'chairman',[-446,-540,446,25],chairman),1.19);
}
export function corner(scroll=false){
  if(scroll)return skyline();
  facade(8);
  // Extended private suite, seen in full only in the isolated view.
  box(35,90,1730,790,3,'#864c34',ink,6);
  for(let x=0;x<14;x++)windowBay(63+x*121,129,101,557,palette[8]);
  for(let j=0;j<25;j++)box(61+67*j,712,53,128,2,'#b47242',black,4);
  pair(()=>{
    column(380,117,77,730,palette[8]);plant(265,834,2.6);globe(165,89,154,1.6);
  });
  box(500,222,800,531,6,brass,ink,8);box(511,234,778,505,4,spruce,cream,5);
  plaque(900,294,'EXECUTIVE SUITE',387,28);
  toLocal(8,skyline);
  for(const x of [572,1228])column(x,325,45,308,palette[8]);
  girder(580,632,640,25,palette[8]);
  box(520,668,760,54,1,ink,brass,3);
  text('A WINDOW FOR EVERYONE*',900,694,29,cream,gothic,800,5);
  text('* One window. Shared.',900,912,29,cream,slab,700,3);
}
