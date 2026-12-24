import {c,at,actor,pair,path,line,box,oval,dot,spark,text,inside,stripe,pi,
  ink,blue,jade,sea,milk,cream,ochre,gold,red,scarlet,wine,rose,white,slab} from './ink.js';
import {gothic,fastener,brass,spruce,black,copper,mint} from './binding.js';
import {worker} from './staff.js';

export function lamp(x,y,s=1,flip=1){
  at(x,y,0,()=>{
    dot(0,-12,23,brass,ink,4);box(-32,-13,64,15,6,ink);
    line('M0 -17L-15 -119L20 -149',ink,10);line('M0 -17L-15 -119L20 -149',cream,3);
    dot(-15,-119,10,brass,ink,4);
    at(32,-143,-.34,()=>{
      dot(0,11,19,white,ink,4);
      path('M-38 9Q-32 -39 -3 -28Q38 -29 41 9Z',jade,ink,5);
      line('M-30 3Q-24 -19 -6 -19',mint,5);
      box(-45,4,89,12,5,sea,ink,4);
    });
  },flip*s,s);
}
export function pile(x,y,n=4,s=1,flip=1){
  at(x,y,0,()=>{
    for(let k=0;k<n;k++){
      at(k%2*5,-k*15,-.032*k,()=>{
        box(-45,-14,90,17,2,k%2?gold:rose,ink,3);
        box(-37,-11,80,11,1,white,ink,2);
        line('M-30 -6H29',ochre,1.7);
      });
    }
  },s*flip,s);
}
function typewriter(t=0){
  const phase=t*1.08%1,travel=phase<.85?Math.floor(phase*10)*3.2:26*(1-phase)/.15;
  box(-57,-46,109,34,8,blue,ink,4);
  at(travel-13,0,0,()=>{
    const h=78+Math.floor(t*2.16%4)*5;
    path('M-36 -34Q-37 -63 -42 -'+h+'H30L39 -36Z',white,ink,3.5);
    for(let i=0;i<4;i++)box(-28,9-h+i*7,i===3?8+travel:45-i%2*10,2,1,blue);
    box(-65,-48,122,11,3,ink);
    if(phase>.85)line('M-63 -68l-16 -14M-61 -79l-5 -15M-70 -58l-14 -3',scarlet,5);
  });
  path('M-51 -38H49L65 -3L-63 -2Z',sea,ink,4);
  box(-56,-13,116,16,3,blue,ink,3);
  for(let j=0;j<2;j++)for(let k=0;k<7;k++){
    const hit=k===Math.floor(phase*9)%7;
    dot(-36+12*k,-30+j*9+(hit?4:0),3.7,hit?gold:milk,ink,1.5);
  }
}
export function phone(docked=true){
  path('M-47 -4L-28 -48H28L47 -4Z',red,ink,4);box(-49,-10,98,12,4,wine,ink,3);
  dot(0,-24,18,cream,ink,3);dot(0,-24,10,wine,ink,2);
  for(let i=0;i<9;i++)dot(14*Math.cos(pi*2*i/9),-24+14*Math.sin(pi*2*i/9),1.8,ink);
  if(docked){
    path('M-52 -58Q-4 -83 50 -58L54 -39H28L24 -50Q0 -58 -24 -50L-29 -39H-53Z',ink,ink,3);
    line('M-41 -58Q0 -74 39 -58',jade,4);
  }else line('M-26 -55V-47H24V-55',ink,6);
}
function parcel(){
  box(-40,-53,80,54,0,'#cc8448',ink,3);box(-37,-49,74,17,1,cream);
  line('M-40 -26H40 M-5 -50V0',milk,5);line('M-40 -26H40 M-5 -50V0',wine,2);
  box(4,-22,25,14,1,milk);box(9,-18,17,2,1,ink);
}
function plate(){
  oval(0,-8,44,10,milk,ink,3);
  for(const x of [-12,14,0])dot(x,x===0?-30:-18,12,x===0?scarlet:gold,ink,3);
  line('M1 -39Q12 -56 23 -44',jade,5);
}
function rolls(){
  for(let i=0;i<3;i++)at(i*13-17,-30-i*8,i*.3-.32,()=>{
    box(-10,-31,20,76,2,milk,ink,3);oval(0,-32,10,4,mint,ink,3);
  });
  box(-33,-34,66,36,4,jade,ink,3);box(-30,-32,60,6,3,sea);
}
export function plant(x,y,s=1){
  at(x,y,0,()=>{
    for(let i=-3;i<=3;i++)at(0,-66,.42*i,()=>{
      const h=100+17*Math.cos(i*5);
      path('M0 16Q-45 -44 -9 -'+h+' Q30 -97 0 16',i%2?'#25865e':'#71ad68',ink,4);
      line('M0 8L-4 -'+(h-24),spruce,3);
    });
    path('M-43 -67H43L32 3H-32Z',copper,ink,5);box(-49,-76,98,23,4,rose,ink,5);
    line('M-27 -45L-22 -11',cream,4);
  },s);
}
function register(){
  box(-42,-12,84,13,3,copper,ink,3);box(-31,-43,62,33,7,brass,ink,4);
  for(let i=-2;i<3;i++)dot(11*i,-19,4,white,ink,2);
  box(-7,-63,13,20,0,blue,ink,3);box(-32,-83,64,26,5,ink);
  text('$0.00',0,-69,15,milk,slab,800,1);
}
function snacks(){
  box(-34,-47,54,48,8,milk,ink,4);box(-29,-39,39,5,2,red);
  box(20,-40,15,24,7,null,ink,4);
}
export const actions=[
  [],
  ['read','panic','stamp','type','chat','sleep'],
  ['ring','type','ring','panic','coffee','ring','chat','cheer','ring','type'],
  ['count','type','count','cheer','read','panic','stamp','sleep','point','count','stamp'],
  ['draw','chat','point','photo','draw','panic','coffee','read','draw','sleep'],
  ['eat','coffee','eat','cheer','sleep','chat','eat','panic','coffee','eat','point'],
  ['point','sleep','type','chat','read','cheer','panic','count','coffee','point'],
  ['ring','coffee','type','stamp','panic','cheer','type','ring','read','photo','chat']
];
const outfits=[[],[5,3,22,17,8,18],[21,10,22,15,12,9,17,4,8,11],[11,6,19,13,7,12,5,17,8,20,3],[9,7,5,11,14,12,16,13,2,1],[14,17,2,9,20,22,15,12,18,11,4],[13,6,18,3,15,7,12,5,0,9],[21,9,12,6,0,14,17,16,22,11,20]];
const props=[[],[parcel,rolls,pile,typewriter,parcel,phone],[phone,typewriter,phone,rolls,lamp,phone,pile,rolls,phone,typewriter],[pile,register,register,pile,phone,register,pile,typewriter,pile,register,lamp],[rolls,pile,rolls,snacks,rolls,pile,snacks,typewriter,rolls,pile],[plate,snacks,plate,plate,snacks,plate,plate,plate,snacks,plate,rolls],[phone,pile,typewriter,snacks,pile,phone,plate,register,rolls,phone],[phone,pile,typewriter,phone,rolls,pile,typewriter,phone,snacks,rolls,phone]];
export function counter(i,n,x,y,spacing,s=1,flip=1,depth=88){
  const d=spacing*n.length;
  for(const [k,j] of n.entries()){
    const m=flip*(j%4===1||j%6===4?-1:1);
    const act=actions[i][j], id=outfits[i][j]+23*((i+j)%3);
    const prop=props[i][j];
    at(x+(k+.5)*spacing,y-2,0,()=>actor(32*i+j+1,act,[-116,-228,116,4],(t,seed)=>{
      c.beginPath(); c.rect(-116,-228,232,227); c.clip();
      at(0,0,(j%5-2)*.027,()=>{
        worker(id,act,t,seed,act==='type'?()=>at(23,0,0,()=>typewriter(t),.68):undefined);
      });
      if(act==='type')return;
      // Put desk props in front, while leaving the swept area of active hands clear.
      const item=act==='stamp'||act==='draw'||act==='eat'||act==='coffee'||act==='photo'?null:prop;
      if(!item)return;
      const px=(act==='ring'?46:51),size=item===lamp?.52:.68;
      at(px,2,0,()=>{
        if(item===phone)phone(act!=='ring');
        else if(item===pile)pile(0,0,3);
        else if(item===lamp)lamp(0,0,.86);
        else if(item===typewriter)typewriter(0);
        else item();
      },size);
    }),m*s,s);
  }
  at(x,y,0,()=>{
    const col=[null,'#b13b23',jade,'#85412c','#236678','#c94a32','#6b3633',jade][i];
    box(0,0,d,depth+4,1,col,ink,5);
    box(5,11,d-10,8,0,ink);
    for(let k=0;k<n.length;k++){
      const u=k*spacing;
      if(i===1){
        for(let j=0;j<3;j++){
          box(u+6+j*(spacing-12)/3,23,(spacing-14)/3,depth-29,2,brass,ink,3);
          box(u+11+j*(spacing-12)/3,30,(spacing-14)/3-10,depth-41,2,'#8c3d24',ink,2);
          box(u+16+j*(spacing-12)/3,37,(spacing-14)/3-20,8,1,cream);
          dot(u+6+(j+.5)*(spacing-12)/3,depth-19,4,gold,ink,2);
        }
      }else if(i===2){
        box(u+6,23,spacing-12,depth-31,3,spruce,ink,3);
        for(let a=0;a<7;a++)for(let b=0;b<2;b++)dot(u+(a+1)*spacing/8,30+(depth-45)*(.25+b*.5),5,(a+b*3)%5===2?scarlet:cream,ink,2);
        for(let a=0;a<2;a++)line('M'+(u+spacing*(a*3+1)/8)+' 40q28 55 48 -2',a?gold:red,4);
      }else{
        box(u+6,24,spacing-12,depth-32,2,null,brass,3);
        for(let l=0;l<(spacing-22)/13;l++)box(u+14+l*13,28,3,depth-40,1,ink);
        box(u+spacing*.33,29,spacing*.34,17,2,brass,ink,2);
        box(u+spacing*.37,34,spacing*.26,6,1,white);
      }
    }
    box(-8,-4,d+16,18,4,brass,ink,5);
    line('M-2 0h'+(d+4),cream,4);
    box(-5,depth-7,d+10,10,2,brass,ink,4);

  });
}
