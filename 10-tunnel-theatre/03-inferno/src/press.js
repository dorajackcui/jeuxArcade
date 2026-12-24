import {c,ink,gold,red,cream,white,rose,box,oval,path,dot,line,inside,at,spark,random,pi,pair,text,slab} from './ink.js';
import {names,numerals,hole,colors} from './circles.js';
import {fire} from './sets.js';
const coal='#1b111b',carmine='#971e1e',bronze='#96391f',light='#ffce77',honey='#e98630';
const font='"Georgia","Times New Roman",serif';
export function skull(x,y,s,col=white){
  at(x,y,0,()=>{
    path('M-29 -6C-29 -40 28 -40 29 -6Q31 7 16 13L12 26Q0 32 -12 26L-16 13Q-31 7 -29 -6Z',col,coal,4)
    for(const j of [-1,1]){
      oval(j*12,-4,9,10,coal,null);dot(j*10,-6,2.7,white);
      line('M'+j*6+' 21v6',coal,3);
    }
    path('M-5 13L0 4L5 13Z',coal,null)
  },s)
}
export function eye(x,y,s,col,look=0){
  at(x,y,0,()=>{
    path('M-72 0Q0 -80 72 0Q0 80 -72 0Z',white,coal,6);
    dot(0,0,34,col,coal,6);dot(look,0,23,coal);dot(look+8,-7,8,white);
    for(let j=-3;j<=3;j++)line('M'+(15*j)+' '+(-42+j*j*1.54)+'l'+(j*4)+' -14',coal,6);
  },s)
}
export function crest(i){
  const [,b,s,d,f,v,k]=colors[i];
  box(0,0,1520,82,0,coal);
  box(0,6,1520,69,0,v,k,3);
  box(0,11,1520,49,0,f,coal,5);
  for(let j=0;j<38;j++){
    const x=20+40*j;
    path('M'+(x-16)+' 36l16 -17 16 17 -16 17Z',v,k,2);
    dot(x,36,6,k,coal,2);dot(x-1,34,1.9,white);
  }
  for(const y of [4,64,74])box(0,y,1520,y===4?4:3,1,k);
  if(!i)return;
  at(760,39,0,()=>{
    for(let j of [1,-1])at(0,0,0,()=>{
      path('M149 -29H524L490 -3L522 36L259 23Z',v,coal,7);
      path('M276 -15H475L449 2L475 17H276',f,k,3);
      for(let h=0;h<4;h++)spark(327+33*h,1,12-h,k);
    },j,1);
  });
}
export function plaque(i){
  const [,b,s,d,f,v,k]=colors[i];
  const title=names[i].toUpperCase();
  at(351,60,0,()=>{
    const p='M-286 -25H-268L-249 -48H-101L-87 -55H87L101 -48H249L268 -25H286L305 0L286 26H268L249 43H106L90 52H-90L-106 43H-249L-268 26H-286L-305 0Z';
    path(p,coal,coal,12);
    path(p,d,k,6);
    at(0,-2,0,()=>path(p,f,coal,4),.963,.85);
    at(0,-2,0,()=>path(p,coal,k,2),.92,.74);
    for(const j of [-1,1]){
      dot(j*303,0,34,v,coal,7);dot(j*303,0,27,f,k,3);
      skull(j*303,0,.65,k);spark(j*228,-1,12,k);
    }
    text(numerals[i],-173,-1,i===8?33:38,k,font,900,1);
    line('M-126 -19V17',k,2.8);
    text(title,46,1,Math.min(44,347/title.length),white,font,900,2.5);
  })
}
export function columns(i){
  const [,b,s,d,f,v,k]=colors[i];
  box(0,0,120,570,2,coal);
  box(7,2,106,565,0,v,k,3);
  box(17,4,86,562,0,f,coal,5);
  for(let x=25;x<100;x+=17){
    box(x,14,15,535,7,v,coal,4);
    box(x+3,17,5,522,3,k);
  }
  for(const y of [2,70,445,506]){
    box(3,y,114,56,3,v,coal,7);box(10,y+8,100,39,1,f,k,3);
    for(const x of [23,60,97])dot(x,y+27,8,k,coal,4);
    box(0,y,120,8,3,k,coal,2); box(0,y+49,120,7,3,k,coal,2)
  }
  at(60,272,0,()=>{
    path('M-52 -95L0 -170L52 -95L31 -35L51 47L0 151L-51 47L-31 -35Z',v,coal,6);
    path('M-44 -88L0 -151L44 -88L22 -15L39 43L0 137L-39 43L-22 -15Z',f,k,3);
    for(let y of [-81,69])spark(0,y,25,k);
    eye(0,-8,.66,k)
  });
}
export function arch(i){
  const [,b,s,d,f,v,k]=colors[i];
  pair(()=>{
    const face='M0 0H850V25Q473 18 272 64Q106 122 47 385L0 392Z';
    path(face,v,coal,9);
    inside(face,()=>{
      for(let j=0;j<19;j++){
        line('M'+(102+j*58)+' -15L'+(298+j*36)+' 437',coal,6);
        line('M'+(109+j*58)+' -15L'+(305+j*36)+' 437',k,2);
      }
    });
    line('M33 303Q100 -11 694 20',coal,13);line('M33 303Q100 -11 694 20',k,5);
    path('M-5 -5H298Q69 36 39 200H-5Z',f,coal,7);
    for(let h=0;h<12;h++){
      const a=h*.116;
      dot(273-Math.sin(a)*229,206-Math.cos(a)*192,5,k,coal,2)
    }
    at(91,74,-.25,()=>{
      path('M-37 5Q-78 -4 -63 -65Q-46 -19 -13 -23H13Q46 -19 63 -65Q78 -4 37 5Z',k,coal,5);
      skull(0,0,1.57,k);
    });
    for(let j=0;j<3;j++){
      const x=153+138*j,y=[152,72,42][j];
      line('M'+x+' 0V'+y,coal,6);
      dot(x,y,10,k,coal,4);
      path('M'+x+' '+(y+6)+'l-12 22 12 33 12 -33Z',k,coal,4);
    }
  },850);
}
function devil(){
  const horn='M-105 -11Q-174 -64 -119 -152Q-113 -84 -57 -80';
  for(const j of [-1,1])at(0,0,0,()=>{
    path(horn,cream,coal,8);
    line('M-120 -95L-138 -91M-112 -85L-138 -72',bronze,3)
    path('M-82 -26Q-127 -50 -169 -25Q-148 25 -77 28Z',red,coal,8)
  },j,1);
  oval(0,-8,101,90,red,coal,8);
  for(let j of [1,-1])at(0,0,0,()=>{
    oval(35,-22,27,39,white,coal,5,.25);
    oval(28,-12,15,25,coal,null);path('M27 -16L16 -27V-12Z',white,null);
    path('M-2 -21Q59 -56 82 -86Q50 -30 -2 -10Z',coal,coal,5);
  },j,1)
  path('M-82 12Q0 56 82 12Q21 110 -41 58Z',coal,coal,7);
  path('M-66 23Q0 53 66 23L50 39Q0 65 -52 38Z',white,null);
  for(let j of [-1,1])at(j*48,30,0,()=>path('M-13 0L-1 29L12 -5Z',white,coal,4));
  oval(0,7,28,19,coal);oval(-6,4,12,5,white,null);
}
// Winged letterpress title board above the mouth of the shaft.
export function marquee(){
  at(904,264,0,()=>{
    pair(()=>{
      path('M-337 -110Q-484 -204 -553 -165L-533 -120Q-689 -204 -852 -91Q-781 -94 -750 -33L-723 -16Q-667 -32 -635 33L-587 17Q-563 12 -511 43L-386 38Z',carmine,coal,10);
      line('M-409 -65Q-664 -137 -827 -91M-756 -39Q-705 -113 -450 -69M-632 18Q-590 -105 -430 -77',coal,9);
      line('M-805 -106Q-619 -152 -449 -76M-619 9Q-579 -77 -444 -67',honey,6);
      fire(-721,47,130,154,red,gold,-.28);
      box(-815,36,187,19,3,bronze,coal,6);
      box(-808,32,174,8,1,gold,coal,3);
      for(let j=0;j<8;j++)spark(-715+j*32,-121-j*5,8+(j%3)*4,light);
    },0);
    at(-541,-16,-.14,devil,.83);
    at(541,-16,.14,devil,-.83,.83);
    let d='M-491 48L-473 -13L-493 -39L-434 -85L-425 -123Q0 -202 425 -123L434 -85L493 -39L473 -13L491 48L241 53L217 68H-217L-241 53Z';
    path(d,coal,coal,17);path(d,carmine,light,7);
    at(0,0,0,()=>path(d,coal,gold,4),.963,.908);
    at(0,0,0,()=>path(d,'#ac231c',honey,4),.94,.826);
    for(let x=-367;x<=372;x+=37){
      dot(x,-142+x*x*.000204,7,light,coal,3);dot(x,39,5,light,coal,1)
    }
    for(let j=-1;j<=1;j+=2){spark(415*j,-24,25,light);spark(369*j,-47,12,light)}
    for(let n=0;n<7;n++){
      const x=[-295,-226,-120,-15,97,208,318][n];
      at(x,-28+x*x*.00012,x*.00024,()=>{
        text('INFERNO'[n],3,6,142,coal,font,900,0,coal,10);
        text('INFERNO'[n],-2,-2,142,'#ffdb85',font,900,0,coal,6);
        text('INFERNO'[n],-2,-5,142,'#fff1bd',font,900);
      },.95,1.07)
    }
    path('M-203 -145L-206 -179Q0 -212 206 -179L203 -145Z',coal,light,4);
    text('D A N T E ’ S',0,-167,30,light,font,800,2);
  })
}
export function bellows(i){
  const [,b,s,d,f,v,k]=colors[i];
  box(0,0,1000,308,1,f);
  for(let j=0;j<15;j++){
    at(32+70*j,0,0,()=>{
      box(-31,0,61,313,0,v,coal,3);line('M-24 0V306M23 0V306',k,2);
      for(let q=0;q<5;q++)path('M0 '+(4+62*q)+'l21 30 -21 30 -21 -30Z',f,k,1.5);
    })
  }
  const a=c.createLinearGradient(0,0,0,308);
  a.addColorStop(0,'#0f0711ad');a.addColorStop(1,'#160c1300');box(0,0,1000,308,0,a)
}
export function leafPrint(i){
  const [,b,s,d,f,v,k]=colors[i],r=hole(i);
  const rim=i===9?187:r;
  at(920,715,0,()=>{
    box(-920,-715,1840,1430,1,v);
    for(let j=0;j<96;j++)at(0,0,j*pi/48,()=>{
      path('M0 0L-44 -1280H44Z',j%2===0?f:v,coal,3);
    });
    for(const x of [695,669,657,rim+128,rim+117,rim+94,rim+21,rim+6])dot(0,0,x,null,k,5);
    dot(0,0,rim+62,null,k,70);dot(0,0,rim+62,null,v,58);
    for(let j=0;j<48;j++)at(0,0,j*pi/24,()=>{
      const n=rim+62;
      if(j===24&&i)return;
      if(j%12===0&&i)text(numerals[i],0,-n,43,white,slab,900,1,coal,4);
      else if(j%6===0)skull(0,-n,.89,k);
      else if(j%3===0)eye(0,-n,.51,k);
      else spark(0,-n,17,k,4,.4)
    });
    for(let j=0;j<52;j++)at(0,0,j*pi/26,()=>dot(0,-rim-14,5,white,coal,2));
    if(i===9){
      dot(0,0,190,f,d,7);
      for(let j=0;j<44;j++)at(0,0,j*pi/22,()=>path('M-6 -95L0 -183L6 -95Z',k,null));
      dot(0,0,96,f);
    }
    for(let j of [1,-1])for(let b of [1,-1]){
      at(610*j,454*b,-j*b*.74,()=>{
        dot(0,0,122,v,coal,9);dot(0,0,103,f,k,6);
        for(let h=0;h<12;h++)at(0,0,h*pi/6,()=>spark(0,-81,15,k));
        skull(0,0,2,k);
      });
    }
  });
}
