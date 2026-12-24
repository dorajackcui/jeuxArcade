// Vol. II — lacquered brass elevator doors and a paper station clock
import {W,H,c,at,pair,path,line,box,oval,dot,spark,text,cut,inside,random,stripe,pi,
  ink,blue,jade,sea,milk,cream,ochre,gold,red,scarlet,wine,white,slab} from './ink.js';
export const spruce='#153535',shale='#204646',brass='#dc9b42',mint='#95cebb',shell='#ffdfa3',black='#10272b',copper='#b04429';
export const labelFont='Georgia,"Times New Roman",serif';
export const gothic='Futura,"Trebuchet MS",Arial,sans-serif';
export const pivot=[900,72];
export function fastener(x,y,r=4){
  dot(x,y,r+1,black);dot(x,y-1,r,brass);line('M'+(x-r*.46)+' '+(y+r*.32)+'l'+(r*.92)+' '+(-r*.92),black,r/3);
}
export function face(){
  box(0,0,W,H,16,'#c08946');
  box(6,6,W-12,H-12,11,spruce,black,5);
  box(15,14,W-30,H-28,6,null,brass,5);
  box(23,22,W-46,H-44,3,null,cream,1.6);
  for(let i=0;i<11000;i++){
    const x=random()*W,y=random()*H;
    if(x<70||x>1730||y<110||y>840)box(x,y,random()*3,.8,0,random()>.5?'#ffdb913d':'#06181a78');
  }
}
function tower(x,y){
  at(x,y,0,()=>{
    for(let i=-2;i<3;i++){
      let a=25-Math.abs(i)*7;
      box(i*9-3,-a,6,a+17,0,i===0?cream:brass);
    }
    line('M0 -25V-33M-18 22H18',cream,2.4);
  });
}
export function cover(){
  face();
  const arch='M65 865V160L92 159V121H128V89H247V68H1553V89H1672V121H1708V159H1735V865Z';
  for(const [w,col] of [[36,black],[29,ochre],[22,cream],[16,copper],[9,black],[4,gold]])line(arch,col,w);
  pair(()=>{
    line('M34 151V33H215M42 148V41H190 M50 140V50H158',brass,3.6);
    line('M81 48V103H155M64 127H77M32 838V182 M44 838V182',gold,2);
    tower(79,79);
    for(let u of [170,841])fastener(40,u,6);
    for(let y of [235,435,636,800]){path('M39 '+y+'l7 13 -7 13 -7 -13Z',brass,cream,1);}
    for(let j=0;j<3;j++)line('M'+(269+j*28)+' '+(34+j*7)+' H796',j===1?cream:brass,2.8);
    for(let x of [78,278,562])fastener(x,904,6);
    for(const y of [883,922])line('M104 '+y+'H556',brass,2);
    for(let x of [121,139,157,480,498,516])path('M'+x+' 892 l7 11 -7 10 -7 -10Z',gold,null);
  });
  box(252,896,48,15,0,spruce);
  box(1500,896,48,15,0,spruce);
  text('VOL.   02',320,903,25,cream,gothic,800,6);
  text('9   TO   5',1480,903,25,cream,gothic,800,6);
  cut(()=>path(arch,ink,null));
}
export function clock(){
  pair(()=>{
    path('M713 30H900V113H808L796 94H764L751 77H727Z',brass,ink,5);
    path('M735 40H900V105H812L800 84H775L760 67H748Z',spruce,ink,3);
    for(let j=0;j<3;j++)line('M'+(754+24*j)+' '+(50+j*15)+'h100',gold,5);
  });
  at(...pivot,0,()=>{
    dot(0,0,71,black,brass,5);dot(0,0,61,brass,cream,3);dot(0,0,54,white,black,6);
    for(let i=0;i<60;i++)at(0,0,pi*i/30,()=>box(-1.5,-50,i%5?1.8:4.5,i%5?4:10,1,black));
    line('M0 0L-31 0M0 0V-36',ink,7);
    dot(0,0,6,black);
  });
}
export function secondHand(){
  at(...pivot,.27,()=>{path('M-3 15L-1 -46L2 -39L3 15Z',scarlet,wine,1.5);dot(0,0,5,scarlet,ink,1.5);});
}
export function banner(){
  const d='M542 860H582V844H636V828H1164V844H1218V860H1258V931H542Z';
  path(d,brass,ink,6);line(d,cream,2);
  path('M557 870H595V854H647V839H1153V854H1205V870H1243V921H557Z',copper,ink,5);
  pair(()=>{
    for(let j=0;j<3;j++)box(568+j*18,884+j*10,66-j*18,5,1,cream);
    fastener(608,869,5);
  });
  text('OPEN  PLAN',901,886,70,wine,labelFont,900,7,wine,4);
  text('OPEN  PLAN',900,882,70,white,labelFont,900,7);
}
export function backCover(){
  face();
  // A leasing advertisement on the reverse.
  box(235,86,1330,785,2,null,brass,4);
  box(248,99,1304,759,0,null,brass,2);
  for(let j=0;j<26;j++)at(775,760,(j-12.5)*.082,()=>line('M0 0V-521','#365852',4));
  for(let j=0;j<18;j++){
    const h=random()*240+85;
    box(277+j*69,826-h,71,h,0,j%2?blue:shale,black,4);
    for(let u=0;u<3;u++)for(let i=0;i<(h-28)/25;i++)box(290+j*69+u*19,842-h+i*25,8,13,0,random()>.68?gold:sea);
  }
  at(699,822,0,()=>{
    for(let i=-3;i<=3;i++){
      let a=510-Math.abs(i)*82;
      box(i*79-39,-a,78,a,1,brass,black,6);
      for(let k=0;k<3;k++){
        box(i*79-30+k*21,9-a,16,a-11,0,spruce);
        for(let u=19-a;u<-22;u+=28)box(i*79-28+k*21,u,12,19,0,random()>.53?cream:'#3d6962');
      }
    }
    line('M0 -510V-564',gold,5);dot(0,-564,7,red);
  });
  text('OPEN  PLAN',900,191,112,cream,slab,900,20);
  at(1235,433,0,()=>{
    box(-249,-123,498,246,8,ink,brass,6);
    text('A WINDOW',0,-60,49,white,gothic,800,3);
    text('FOR EVERYONE',0,2,45,gold,gothic,800,3);
    text('* One window. Shared.',0,75,28,cream,slab,600,1);
  });
  text('TUNNEL THEATRE    •    BOOK TWO    •    THE OFFICE COLLECTION',900,912,21,cream,gothic,600,6);
}
export function foldPaper(){
  box(0,0,80,H,0,'#dfae68');
  for(const x of [0,7,70,77])box(x,0,3,H,0,ochre);
  for(let j=0;j<8;j++)at(40,120*j+60,0,()=>{
    box(-23,-55,46,110,20,shale,ink,2);
    for(let k=0;k<4;k++)box(-13,-40+22*k,26,14,2,(j+k)%4?mint:cream);
    box(-2,-44,4,90,1,spruce);
  });
}
