import {c,ink,gold,red,cream,white,rose,box,oval,path,dot,line,inside,at,spark,random,pi,pair,text} from './ink.js';
import {colors} from './circles.js';
const tau=2*pi;
function battlement(x,y,w,h,b,trim,teeth=4){
  at(x,y,0,()=>{
    box(0,0,w,h,0,b,ink,3);
    box(w*.69,0,w*.31,h,0,'#3216244d');
    const d=w/(teeth*2-1);
    for(let j=0;j<teeth;j++)box(2*d*j,-15,d,20,1,b,ink,2);
    box(-6,5,w+12,12,2,b,ink,3);
    box(-5,6,w+9,3,1,trim);
    for(let a=0;a<3;a++)for(let j=0;j<2;j++){
      const X=w*(1+j)/3,Y=32+a*61;
      box(X-7,Y,14,39,7,ink);box(X-4,Y+4,5,21,2,trim);
    }
    for(let j=0;j<14;j++){
      let xx=random()*(w-23),yy=30+random()*225;
      box(xx,yy,22,7,1,'#42172948');
    }
  })
}
function spire(x,y,w,h,d,k){
  at(x,y,0,()=>{
    path('M0 '+(-h)+'L'+(-w*.5)+' 0H'+w*.5+'Z',d,ink,3);
    path('M0 '+(-h)+'L'+(-w*.5)+' 0H0Z','#f25c213d',null);
    line('M0 '+(-h)+'v-26',ink,4);dot(0,-h-24,5,k,ink,2);
    for(const j of [-1,1])line('M0 '+(-h+14)+'L'+w*j*.3+' 0',ink,2);
  })
}
function city(i,cl){
  const [a,b,s,d,f]=cl;
  for(let j=0;j<30;j++){
    let x=j*61,y=175+random()*93;
    box(x,y,76,400,1,d);if(j%2===0)path('M'+x+' '+y+'l38 -61 35 61Z',d,null);
    for(let k=0;k<6;k++)box(x+random()*57,y+random()*99,6,16,1,s);
  }
  for(let j=0;j<7;j++){
    const xx=117+j*229,yy=[141,99,176,94,165,92,141][j];
    battlement(xx-59,yy,118,455,d,s);
    if(i>1||j%2)spire(xx,yy-12,120,63+Math.min(yy-70,27),f,s);
    else{
      box(xx-2,yy-75,4,76,1,ink);
      path('M'+xx+' '+(yy-75)+'q33 -21 71 0q-23 5 -29 17q-23 -10 -42 0Z',red,ink,2);
    }
  }
  for(let j=0;j<17;j++)battlement(j*106,256+13*Math.cos(j),109,360,f,b);
}
function scrollCloud(x,y,s,d,f){
  at(x,y,0,()=>{
    const p='M-202 21Q-209 -2 -179 -1Q-158 -42 -107 -31C-89 -98 43 -94 48 -40Q88 -64 119 -20Q178 -30 180 6L233 15L74 33L-165 31Z';
    path(p,d,f,3);
    line('M-151 20H120M-75 9H74M-91 -26C-67 -64 14 -73 19 -32C20 4 -56 4 -56 -23Q-55 -44 -25 -32M-146 2Q-121 -27 -92 -7M50 -17Q81 -38 94 -9',f,4)
  },s);
}
function whirl(x,y,s,cl){
  at(x,y,-.24,()=>{
    path('M-583 -137Q-272 -181 -184 -100C-52 47 106 7 106 -89C106 -154 3 -146 3 -98Q-12 -127 28 -151C129 -222 223 -79 133 4C24 108 -80 83 -253 -29Q-419 -133 -583 -137Z',cl[3],cl[4],4);
    line('M-452 -133C-268 -161 -91 143 104 -1Q216 -87 110 -145M-117 -11Q-18 49 82 -7M-372 -130L-300 -98',cl[2],5);
  },s);
}
function lanternRays(x,y,w,i){
  at(x,y,0,()=>{
    for(let j=0;j<44;j++)at(0,0,tau*j/44,()=>path('M0 0L-47 -1080H48Z','#fff2c11b',null));
    dot(0,0,w+26,null,'#fff2ca55',5);dot(0,0,w+14,null,'#fff2ca66',3);
    dot(0,0,w,colors[i][2],cream,4);
    for(let j=0;j<8;j++)box(-w,22+j*15,w*2,2+j*.4,1,colors[i][1]);
  });
}
export function fire(x,y,w,h,co=red,glow=gold,phase=0){
  at(x,y,phase,()=>{
    const d='M0 0 Q-74 0 -61 -40 Q-50 -86 -89 -103Q-35 -98 -34 -58C-12 -83 -33 -99 -14 -126Q-17 -90 12 -84Q40 -76 35 -40Q66 -59 57 -94C118 -52 52 1 0 0Z';
    path(d,co,ink,3);
    at(0,0,.06,()=>path(d,glow,null),.7,.67);
    path('M-19 0Q-41 -15 -13 -28L0 -53Q0 -36 15 -27Q33 -10 21 0Z',cream,null);
  },w/160,h/126);
}
function thorn(x,y,s,col){
  at(x,y,0,()=>{
    const d='M-62 60C-16 -120 -97 -172 5 -296Q40 -335 23 -450Q74 -430 55 -324L128 -386L142 -495L149 -399L188 -439Q179 -365 77 -294Q-8 -188 64 -222L101 -279L110 -239L211 -284Q205 -242 123 -202Q16 -168 33 56Z';
    path(d,col,ink,4);
    line('M-29 14Q-50 -161 35 -269M14 -145Q46 -202 91 -202','#de6238',5);
    path('M-35 -170L-120 -320L-80 -239L-111 -411L-65 -342L-24 -391L-51 -270L-8 -224Z',col,ink,4);
    for(let j=0;j<3;j++)path('M'+(-43+j*7)+' '+(-40-j*50)+'l-43 -31 50 12',col,ink,3);
    for(let j of [-1,1])oval(3+j*14,-115,5,14,gold,ink,3,j*.48);
  },s);
}
function vault(x,y,s,cl){
  at(x,y,0,()=>{
    for(let j=0;j<36;j++)at(0,0,tau*j/36,()=>box(-17,-175,34,38,3,cl[4],ink,3));
    dot(0,0,153,cl[3],ink,5);dot(0,0,137,cl[4],cl[2],3);
    for(let j=0;j<18;j++)at(0,0,tau*j/18,()=>dot(0,-120,8,gold,ink,4));
    dot(0,0,97,cl[3],ink,6);
    for(let j=0;j<6;j++)at(0,0,tau*j/6,()=>box(-8,-100,16,100,5,gold,ink,4));
    dot(0,0,30,cl[1],ink,4);
  },s);
}
// A separate print at the rear of every bay. Nothing from the cast is baked in.
export function mural(i){
  const cl=colors[i],[a,b,s,d,f]=cl;
  const g=c.createLinearGradient(0,0,0,530);
  g.addColorStop(0,a);g.addColorStop(.5,b);g.addColorStop(1,s);
  box(0,0,1700,600,0,g);
  if(i!==3)lanternRays(850,225,167,i);
  for(let j=0;j<51;j++)spark(random()*1700,random()*228,3+random()*8,cream);
  if([1,5,6].includes(i)){
    for(let j=0;j<7;j++)scrollCloud(50+j*285,92+random()*131,.91,i===1?'#fce5a5':d,i===1?'#d37a48':f);
    city(i,cl);
  }
  if(i===2){
    for(let j=0;j<4;j++)for(let k=0;k<5;k++)whirl(k*456+40,j*150+60,.63+random()*.42,cl);
    for(let j=0;j<17;j++){
      const x=random()*1700,y=random()*382;
      line('M'+x+' '+y+'q115 -4 235 -55',rose,3);
    }
  }
  if(i===3){
    for(let j=0;j<7;j++)scrollCloud(j*334,50+random()*65,1.38,f,d);
    for(let j=0;j<184;j++)line('M'+random()*1800+' '+random()*551+'l-21 49','#c3daf05a',3);
    for(let j=0;j<12;j++)at(5+j*149,250+80*Math.sin(j),Math.sin(j)*.2,()=>{
      box(-8,-90,18,458,9,f,ink,3);
      if(j%2===0)oval(0,-73,44,68,d,ink,4);
      else{
        box(-38,-76,76,62,17,d,ink,4);
        for(let k=-1;k<=1;k++)box(k*31-7,-159,14,102,7,d,ink,4);
      }
    })
  }
  if(i===4){
    for(let j=0;j<5;j++)vault(90+374*j,212,1.1,cl);
    for(let j=0;j<25;j++){
      let x=j*69;
      for(let k=0;k<10+random()*8;k++)box(x,460-k*12,78,18,6,gold,ink,3);
    }
  }
  if(i===5){
    box(0,340,1700,270,0,'#16585a',ink);
    for(let j=0;j<116;j++)box(random()*1700,342+random()*220,random()*150,random()*6+1,2,random()<.4?'#f88042':'#89cda3');
  }
  if(i===6){
    for(let j=0;j<26;j++)fire(j*70,417,154,70+random()*267,red,gold,.26);
    for(let j=0;j<18;j++)at(j*103,355+random()*80,random()*.5-.25,()=>{
      box(-42,-96,90,210,45,f,ink,4);box(-5,-77,10,63,1,b);box(-22,-59,44,9,1,b)
    });
  }
  if(i===7){
    for(let j=0;j<19;j++)thorn(j*108,353,.8+random()*.29,d);
    for(let j=0;j<10;j++)thorn(j*187,439,.85+random()*.34,f);
    box(0,428,1700,172,1,red,ink,6);
    for(let j=0;j<66;j++)oval(random()*1700,436+random()*150,20+random()*84,4,gold,null);
  }
  if(i===8){
    for(let j=0;j<6;j++)spire(129+j*286,293,256,191+random()*58,d,s);
    for(let k=0;k<2;k++)at(k*-82,124+k*185,0,()=>{
      box(0,-40,1800,52,2,d,ink,3);
      for(let j=0;j<11;j++)at(j*174,0,0,()=>{
        path('M0 290V0H174V290H148V126Q90 -30 25 126V290Z',k?f:d,ink,4);
        box(0,-27,174,20,2,cl[4],ink,3);
        for(let x=0;x<5;x++)box(35*x,-43,33,13,2,cl[2],ink,3);
        dot(86,21,13,gold,ink,4)
      })
    });
  }
  if(i===9){
    for(let j=0;j<29;j++){
      const x=j*60,y=180+random()*120;
      at(x,y,0,()=>{
        path('M-160 264L-120 100L-18 0L0 -64L52 57L147 140L171 279Z',d,a,3);
        path('M0 -62L24 94L-127 224L-12 37L-51 71Z','#98ebeb',null)
      })
    }
    for(let j=0;j<58;j++)at(j*30,0,0,()=>{
      path('M-28 0L8 '+(28+random()*158)+'L34 0Z',j%2===0?d:s,a,3);
    });
    box(0,423,1700,170,1,d,a,4);
    for(let j=0;j<80;j++)box(random()*1700,427+random()*148,31+random()*142,3,1,s);
  }
  const v=c.createRadialGradient(850,230,360,850,239,920);
  v.addColorStop(0,'#17061100');v.addColorStop(1,'#130918ca');box(0,0,1700,590,0,v);
  const sh=c.createLinearGradient(0,0,0,137);sh.addColorStop(0,'#130512a8');sh.addColorStop(1,'#14050f00');box(0,0,1700,138,0,sh);
}
// Air currents pass between the audience and the players.
export function weather(i,t){
  const p=colors[i];
  const fract=x=>x-Math.floor(x);
  for(let n=0;n<(i===3?104:36);n++){
    const f=fract(n*.618035),g=fract(n*.247753),speed=.7+.5*fract(n*1.3254);
    const x=f*1580-790,y=fract(g+t*speed*.17)*510;
    if(i===3){
      let v=fract(g+t*1.55*speed)*545;
      line('M'+(x-143*v/545)+' '+(v-60)+'l-13 45','#dffdf585',3);
    }else if(i===2){
      const u=fract(t*speed*.34+g)*2110-1160;
      line('M'+u+' '+(485*f+12)+'q93 22 194 -22','#ffe7cc80',3);
      if(n%6===1)at(u,g*360+50,t*speed*6,()=>path('M-19 -26L19 -14L19 19L-16 18Z',cream,ink,2));
    }else if(i===5||i===1){
      spark(x,y,3+3*Math.sin(t*4+n),p[2]);
    }else if(i===4){
      if(n%3===1)oval(x,y,Math.abs(10*Math.cos(t*7+x))+1,14,gold,ink,2);
    }else if(i===9){
      spark(x+12*Math.cos(t+x),y,5+3*g,white,6,.22,t*.6+x);
    }else{
      const r=7*fract(n*.157);
      oval(x+18*Math.sin(y*.02+t),510-y,r*.6,r*1.5,p[6],null,1,.42);
    }
  }
}
