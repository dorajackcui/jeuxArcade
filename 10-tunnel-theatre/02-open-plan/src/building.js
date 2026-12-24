import {W,H,c,at,pair,path,line,box,oval,dot,spark,text,cut,inside,random,stripe,pi,
  ink,blue,jade,sea,milk,cream,ochre,gold,red,scarlet,wine,rose,white,slab} from './ink.js';
import {spruce,shale,brass,mint,shell,black,copper,gothic,fastener} from './binding.js';
export const stations=['Open Plan','Mailroom','Switchboard','Accounts','Drafting','Canteen','Boardroom','The Assistants','Corner Office'];
export const sizes=[1,1,.935,.807,.68,.566,.46,.375,.30];
export const palette=[null,
  [black,'#215353','#4e9491','#abdace',brass],
  ['#342b29','#874434','#d07547','#ffcc7d','#fedd9f'],
  ['#152f34','#31635c','#639583','#bed69e',gold],
  ['#132b43','#255677','#527f91','#95d1d6','#fbc55f'],
  ['#6e2825','#b9402b','#ed7941','#ffcb85',cream],
  ['#2b3338','#286257','#5aa37f','#c7dec0',brass],
  ['#51282d','#873a34','#d57041','#ffbc70',cream],
  [black,spruce,jade,sea,brass]];
export const toLocal=(i,fn)=>at(900,480,0,()=>{c.translate(-900,-480);fn();},sizes[i]);
function brace(x,y,w,h,t){
  at(x,y,0,()=>{
    path('M0 0H'+w+'L0 '+h+'Z',t[0],ink,4);
    for(let i=0;i<5;i++){
      const v=12+(w-26)*i/5;
      box(v,9,7,(1-v/w)*h-8,2,t[2]);
    }
    line('M0 '+h+'L'+w+' 0',brass,6);
    line('M0 '+(h-11)+'L'+(w-14)+' 0',cream,2);
  });
}
export function girder(x,y,w,h,t,ornate=true){
  at(x,y,0,()=>{
    box(0,0,w,h,1,t[0],ink,4);
    const n=Math.floor(w/72), d=w/n;
    for(let i=0;i<n;i++){
      const left=d*i;
      if(ornate){
        const a='M'+(left+2)+' '+(h-5)+'l'+(d/2-2)+' '+(10-h)+'l'+(d/2-2)+' '+(h-10);
        line(a,t[2],7);line(a,t[3],1.3);
      }else box(left+7,6,d-14,h-12,3,t[1],t[2],2);
      dot(left+d*.5,6,3.2,cream);dot(left+3,h-5,3,t[4]);
    }
    box(-3,-6,w+6,10,0,t[2],ink,3);box(-3,h-4,w+6,9,0,t[1],ink,3);
    box(-2,-5,w+4,3,1,cream);box(-2,h-4,w+4,2,1,brass);
  });
}
export function column(x,y,w,h,t){
  at(x,y,0,()=>{
    box(0,0,w,h,0,t[0],black,4);box(2,0,w*.73,h,1,t[1]);
    for(let j=0;j<3;j++){
      const u=w*.09+j*w*.238;
      box(u,32,w*.152,h-71,4,t[0],ink,2);
      box(u+2,34,w*.078,h-78,2,t[2]);
    }
    box(w*.8,0,w*.05,h,1,t[4]);
    for(let b of [0,1])at(0,b*h,0,()=>{
      box(-6,23,w+12,14,2,t[1],black,3);
      box(-10,0,w+20,25,2,t[2],ink,4);
      box(-12,-2,w+24,8,2,t[4],black,2);
      for(let i=0;i<3;i++)dot((i+.5)*w/3,15,3.2,milk,ink,1.3);
    },1,1-2*b);
  });
}
export function windowBay(x,y,w,h,t,twilight=false){
  at(x,y,0,()=>{
    box(-8,-8,w+16,h+16,6,t[0],black,4);
    box(0,0,w,h,5,twilight?'#ffc76d':'#a6dedb',t[3],4);
    c.save();c.beginPath();c.rect(0,0,w,h);c.clip();
    box(0,h*.44,w,h*.56,0,twilight?'#ffdfa2':'#d9f0d5');
    for(let i=0;i<6;i++){
      let d=w/5,y0=h*(.52+random()*.31);
      box(i*d,y0,d+2,h,0,twilight?'#d9905d':'#75adb3');
      for(let k=0;k<5;k++) box(i*d+4,y0+6+14*k,d*.36,7,1,cream);
    }
    for(const b of [w*.33,w*.48,w*1.18])line('M'+b+' 0l-'+h*.54+' '+h,'#fffcec74',w*.084);
    c.restore();
    const n=Math.max(2,Math.round(w/68));
    for(let j=1;j<n;j++)box(w*j/n-4,0,8,h,0,t[0]);
    for(let j of [.23,.67])box(0,j*h,w,7,0,t[0]);
    box(-13,h,w+26,14,1,t[2],t[0],4);
  });
}
export function globe(x,y,len,s=1){
  at(x,y,0,()=>{
    line('M0 -5V'+len,ink,8);line('M0 0V'+len,brass,3);
    at(0,len,0,()=>{
      dot(0,9,30,'#ffdb83',ink,5);
      dot(-3,7,25,white);
      path('M-60 5L-46 -12L-21 -19L-13 -34H13L21 -19L46 -12L60 5Z',jade,ink,5);
      line('M-49 -2L0 -13L49 -2',mint,4);
      box(-65,0,130,10,3,brass,ink,4);
    });
  },s);
}
export function plaque(x,y,s,w=286,sz=31,col=spruce){
  at(x,y,0,()=>{
    box(-w/2,-28,w,56,5,brass,black,5);
    box(5-w/2,-23,w-10,46,4,col,cream,2);
    text(s,0,0,sz,white,gothic,800,2);
    for(const u of [-1,1])dot((w/2-16)*u,0,4,gold);
  });
}
// Outside the main aperture, each leaf continues the building to its corners.
export function facade(i){
  const t=palette[i];
  box(0,0,W,H,9,t[1]);
  for(let y=0;y<956;y+=30){
    box(0,y,W,2,0,t[0]);
    for(let x=(y%60)*1.6;x<W;x+=108)box(x,y,3,31,0,t[0]);
  }
  for(let y=110;y<850;y+=254){
    for(let k=0;k<9;k++)windowBay(26+k*197,y,166,203,t,i%2===0);
    girder(0,y+213,W,27,t,false);
  }
  girder(0,18,W,54,t);
  for(let j=0;j<10;j++)column(197*j-2,69,31,814,t);
  box(0,847,W,113,0,t[0]);girder(0,862,W,54,t);
  box(8,7,1784,944,4,null,t[4],4);
  if(i>1)plaque(900,46,'0'+i+'   /   '+stations[i].toUpperCase(),445,29,t[0]);
}
export function paving(i,y=811){
  const t=palette[i];
  const fill=(u,v,a,b,col)=>{
    const d=v=>v-480;
    path('M'+(900+d(a)*u)+' '+a+'L'+(900+d(a)*v)+' '+a+'L'+(900+d(b)*v)+' '+b+'L'+(900+d(b)*u)+' '+b+'Z',col,null);
  };
  box(-1900,y,5600,1400,0,t[1]);
  let k=0;
  for(let a=y;a<2170;a=480+(a-480)*1.13,k++){
    for(let j=-40;j<40;j++)fill(j*.222,(j+1)*.222,a,480+(a-480)*1.13+1,(j+k)%2?t[3]:milk);
  }
  for(const f of [-1,1]){
    fill(f*.294,f*.32,y,2200,ink);
    fill(f*.32,f*.36,y,2200,brass);
    fill(f*.36,f*.38,y,2200,t[0]);
  }
  fill(-.294,.294,y,2200,'#bb4028');
  for(let yy=y+18;yy<2100;yy=480+(yy-480)*1.23)at(900,yy,0,()=>{
    path('M-70 5L0 -9L70 5L0 18Z',null,gold,3);
    path('M-24 4L0 0L24 4L0 9Z',gold,null);
  },(yy-480)/420);
}
export function arcade(i,scroll){
  const t=palette[i],offset=[0,56,115,187,136,132,164,122][i];
  const k=[0,175,92,171,115,220,99,202][i],level=[0,21,65,54,72,47,61,56][i];
  const d='M'+offset+' 830V'+(level+k)+'Q'+offset+' '+level+' '+(offset+k)+' '+level+'H'+(W-offset-k)+'Q'+(W-offset)+' '+level+' '+(W-offset)+' '+(level+k)+'V830Z';
  box(-30,-18,1860,931,0,t[1]);
  for(let j=0;j<7;j++)line(d,[t[0],t[2],t[3],t[0],t[1],t[4],t[0]][j],[162,141,129,106,87,32,20][j]);
  c.save();c.setLineDash([7,23]);line(d,t[3],72);c.restore();
  line(d,t[1],53);line(d,t[4],29);line(d,black,14);
  if(!scroll)cut(()=>path(d,ink,null));
  else inside(d,()=>{
    box(0,0,W,H,0,t[2]);
    for(let v of [124,446])for(let j=0;j<8;j++)windowBay(69+207*j,v,175,278,t,i%3===0);
    girder(0,414,W,32,t);
    box(0,733,1800,112,0,t[0]);
    for(let x=0;x<1800;x+=70)box(x+12,748,52,74,2,t[1],t[2],3);
  });
  pair(()=>{
    const w=i===1?66:78;
    column(offset-w+6,level+k,w,848-level-k,t);
    brace(offset+3,level+k,98,92,t);
    for(let j=0;j<5;j++){
      const a=pi*j/10,u=offset+k-(k+40)*Math.cos(a),v=level+k-(k+40)*Math.sin(a);
      dot(u,v,5,milk,black,2);
    }
  });
  if(i!==3&&i!==5&&i!==7){
    girder(194,level+4,1412,30,t);
    for(const x of [441,1359])globe(x,level+25,95,.94);
  }
}
export function balcony(i,y,d,through=false){
  const t=palette[i];
  pair(()=>{
    const end=through?491:d;
    brace(end-62,y+28,108,100,t);
    column(end-132,y+25,66,835-y,t);
    for(let j=0;j<2;j++)windowBay(49+j*(end-80)/2,y+86,(end-80)/2-37,635-y*.76,t,true);
    if(!through){
      box(-8,59,d+13,y-71,0,t[1],ink,4);
      for(let j=0;j<3;j++)windowBay(18+j*(d-20)/3,85,(d-20)/3-30,y-135,t,i===2);
      column(d-28,51,44,y-58,t);
      girder(-9,y,d+36,40,t);
    }
  });
  if(through)girder(0,y,1800,42,t);
}
