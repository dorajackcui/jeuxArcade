import {at,path,line,box,oval,dot,spark,stripe,ink,blue,jade,sea,milk,cream,ochre,
  gold,red,scarlet,wine,rose,white} from './ink.js';
import {hose,shoe,glove} from './hands.js';

const bisque='#ffcb88',mint='#8bc6ad',lapis='#376694',silver='#b5d1c3',coffee='#b05d39';
let blink=1;
function eyes(x,y,s=1,dx=3,dy=0,lash=false){
  at(x,y,0,()=>{
    for (const i of [-12,12]){
      oval(i,0,12.6,18,white,ink,2.8,-.12);
      const u=i+dx;
      oval(u,dy,8,13,ink,null);
      at(u,dy,0,()=>path('M-10 -9 L0 -2 L-10 1Z',white,null));
      dot(u+2,dy-7,2,white);
    }
    if(lash)line('M-22 -9l-7 -5 M-18 -15l-4 -7 M17 -17l3 -6 M22 -12l7 -4',ink,3.6);
  },s,s*blink);
}
function grin(x,y,s=1){
  at(x,y,0,()=>{
    path('M-24 -5Q-3 4 20 -14Q16 13 -3 13Q-15 13 -24 -5Z',ink,ink,2.5);
    path('M-19 -1Q0 4 16 -9L11 0Q1 6 -14 4Z',white,null);
    path('M-11 9Q-6 2 6 7Q-1 13 -11 9',scarlet,null);
    line('M-25 0Q-27 -5 -21 -8',ink,2.7);
  },s);
}
function bow(x,y,color=red){
  at(x,y,-.09,()=>{
    path('M0 0Q-31 -25 -20 12L0 5Q24 19 20 -12Z',color,ink,3.2);
    dot(-1,1,6,gold,ink,2.7);
  });
}
// One stride per cycle. The pusher rolls from heel to toe on the
// ground plane, while the other leg whips forward in a bent arc.
const {sin,cos,PI}=Math;
const gaits=[
  // hip centre, hip height, stride radius, foot clearance, steps / second, bounce
  [-20,71,55,39,2.2,10],[-13,79,51,49,2.52,11],[-23,72,48,29,1.8,7],
  [-16,71,51,35,2.01,8],[-14,83,72,62,3.45,19],[-20,74,60,50,2.85,14],
  [-6,73,58,42,1.53,9],[-22,67,33,21,1.39,5]
];
function motion(id,time,seed) {
  const [x,h,r,lift,hz,jump]=gaits[id];
  const p=PI*hz*time;
  const s=sin(p),c=cos(p),beat=sin(p*2-.4),up=sin(2*p+.34);
  const dx=(id===7?13:4)*s,dy=-3-jump*up*.7;
  const slow=sin(p*.52+seed);
  return {x,h,r,lift,p,s,c,beat,up,dx,dy,slow};
}
function shoes(id,{x,h,r,lift,p,dx,dy}){
  const color=[gold,red,ochre,scarlet,rose,gold,wine,red][id];
  for(const side of [-1,1]){
    const cycle=p/(PI*2)+(side<0?.5:0), u=cycle-Math.floor(cycle);
    const v=Math.max(0,2*u-1), w=2*u;
    const flying=u>.5, raised=sin(v*PI);
    const stride=flying?-cos(v*PI):1-2*w;
    const angle=flying?raised*(1.36*cos(v*PI)+.17):0;
    const footX=x-dx+r*stride+side*5;
    const footY=-15-dy-lift*raised-13*Math.max(0,angle);
    const hipX=x+side*12;
    const kneeX=(footX+hipX)*.5+8+raised*(id===4?68:47);
    const kneeY=(-h+footY)*.5-raised*24;
    hose('M'+hipX+' '+(-h)+' Q'+kneeX+' '+kneeY+' '+footX+' '+(footY-1),12);
    shoe(footX,footY,angle,.51,1,color);
  }
}
// Transform an attachment point with its rotating prop. Draw the sleeve
// to that exact point so that a swinging tool stays in its hand.
function grip(x,y,a,u,v){
  return [x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a)];
}
function arm(x,y,bx,by,cx,cy,hand,w=10){
  hose('M'+x+' '+y+' C'+bx+' '+by+' '+cx+' '+cy+' '+hand.join(' '),w);
}
function parcel(x,y,a,w,h,color){
  at(x,y,a,()=>{
    box(-w/2,-h,w,h,3,color,ink,4);
    box(-w/2+2,-h+2,6,h-4,1,ochre);
    box(-5,-h+2,11,h-4,1,cream,ink,1.8);
    box(10,-h+6,14,10,1,white,ink,1.5);
    line('M12 '+(10-h)+'h8',blue,1.5);
  });
}
function porter({p,s,c,beat,up,slow,dx,dy}){
  const X=54+6*c,Y=-84-9*beat,A=.053+.124*s;
  const hand=grip(X,Y,A,-38,-10);
  arm(-12,-131,5,-83,40,-67,grip(X,Y,A,23,-24));
  path('M-51 -147 L-12 -151Q4 -121 12 -71Q-7 -47 -62 -71Q-48 -94 -51 -147Z',lapis);
  path('M-50 -146L-18 -125L-13 -149Z',cream,ink,3);
  line('M-16 -126L-6 -67 M-50 -83Q-24 -73 7 -82',blue,3);
  dot(-7,-91,4,gold,ink,2);
  // The mail hound can't quite see the road over the parcels.
  at(-40-6*s,-174-3*up,-.23+.11*c,()=>{
    oval(0,0,39,34,ochre,ink,4);
    at(-37,-20,.61*s-.24,()=>at(37,20,0,()=>{
    path('M-24 -20Q-40 -38 -54 10C-74 67 -18 51 -29 18Q-34 -2 -24 -20Z',ink,ink,4);
    line('M-45 0Q-57 25 -45 31',jade,3);
    }));
    oval(23,15,31,21,milk,ink,3.7);
    eyes(14,-7,.92,3,-4);
    oval(48,9,12,8,ink,ink,3,-.32);
    dot(44,6,2.6,white);
    path('M3 19 Q9 29 31 27 C15 46 -1 31 3 19Z',ink,ink,2);
    path('M5 25C'+(-10+16*c)+' 57 '+(15+16*c)+' 59 17 30Z',scarlet,ink,2.5);
    dot(29,16,1.8,ink);dot(22,19,1.7,ink);
    at(-6,-33-4*up,.08-.12*s,()=>{
      box(-29,-16,61,23,9,lapis,ink,4);
      box(-32,-3,66,10,2,gold,ink,3);
      path('M-1 6H52Q43 20 -1 6Z',ink,ink,3);
      dot(5,-10,7,gold,ink,2);spark(5,-10,5,red,5,.5);
    });
  });
  at(X,Y,A,()=>{
    parcel(0,0,0,81,50,rose);
    parcel(3,-49,-.055+.04*c,79,38,gold);
    parcel(-3+7*s,-85,-.045+.1*s,62,29,scarlet);
    const leap=Math.max(0,sin(2*p-1.32))**2;
    at(7+11*c,-113-leap*29,.13+.23*c+.19*leap,()=>{
      parcel(0,0,0,70,42,cream);
      box(-9,-27,38,23,1,milk,ink,2.6);
      line('M-8 -26L9 -12L27 -26',ink,2.4);
    });
  });
  arm(-53,-127,-95+12*s,-53+14*c,-26,-47+8*c,hand,11);
  glove(...hand,A-.35,.38,'fist');
}
function server({p,s,c,beat,up,slow,dx,dy}){
  const X=72+12*c,Y=-154-10*s,A=.12*s-.04;
  const hand=grip(X,Y,A,-11,26);
  const free=[-63-24*s,-94+23*c];
  arm(-25,-128,-67,-155,-105-10*s,-88+18*c,free,9);
  glove(...free,.5*s,.33,'fist');
  path('M-36 -145Q-7 -160 4 -135 Q-10 -99 28 -80 Q-5 -42 -68 -80Q-34 -109 -36 -145Z',red);
  path('M-26 -139L0 -133 Q-7 -98 18 -81 Q-10 -65 -41 -82Q-23 -109 -26 -139Z',milk,ink,3);
  line('M-42 -111Q-24 -102 -2 -109',ink,6);
  path('M-40 -109 Q-70 -119 -54 -101 Q-72 -84 -40 -105',milk,ink,3);
  at(-23+4*s,-177-3*beat,-.15+.15*c,()=>{
    for(const [x,y,r] of [[-44,-18,24],[-55,-37,13],[-22,-19,25],[-33,9,24],[1,-24,26],[24,-10,20]])dot(x,y,r,ink);
    oval(0,1,34,37,bisque,ink,4);
    path('M-40 4 Q-9 -4 -5 -31Q10 -9 36 -21Q15 -53 -5 -42Q-48 -53 -40 4Z',ink,ink,3);
    line('M-35 -18Q-28 -35 -15 -33 M5 -34Q16 -29 22 -29',jade,4);
    dot(-31,10,10,bisque,ink,3);dot(-31,21,6,gold,ink,2.5);
    eyes(9,-1,.8,4,-4*up,true);
    oval(19,10,8,5,rose,ink,2.5);oval(-12,14,6,3,rose,null);
    grin(6,24,.73);
    at(-10,-39,-.22,()=>{
      path('M-24 2 Q-34 -21 -15 -15 Q-3 -28 4 -15Q20 -19 21 -3Z',milk,ink,3);
      line('M-20 -6L15 -8',red,3);
    });
  });
  bow(-14,-140,jade);
  arm(-5,-129,40+25*s,-42+12*c,53,-76,hand);
  glove(...hand,A-1.12,.34,'open');
  at(X,Y,A,()=>{
    box(-36,-6,80,10,5,gold,ink,3.6);
    for(let i=0;i<3;i++){
      const leap=Math.max(0,sin(p*2-.6-i*.32))**2;
      const tilt=(i+1)*.098*cos(p*2-.2*i);
      at((i+1)*4.5*sin(p+.8*i),-8-i*21-leap*(6+i*13),tilt,()=>{
        dot(16,-16,10,null,ink,6);dot(16,-16,10,null,milk,2);
        path('M-18 -22H17Q19 1 0 1Q-16 1 -18 -22Z',i%2?mint:milk,ink,3);
        oval(0,-22,17,4,wine,ink,2.5);
        line('M-13 -15Q0 -10 14 -15',red,3);
        if(i===2)at(1,-21,.39*sin(3*p),()=>{
          path('M1 0Q25 -11 6 -24 Q13 -13 1 -13Q-9 -11 1 0Z',cream,ink,2.3);
        });
      });
    }
  });
}
function mechanic({p,s,c,beat,up,slow,dx,dy}){
  const X=49+5*s,Y=-60-9*c,A=.224+.18*sin(p+.42);
  const hand=grip(X,Y,A,-14,-38);
  arm(-5,-116,8,-69,40,-82,grip(X,Y,A,0,-70),12);
  path('M-62 -122 Q-39 -158 -15 -140 Q12 -127 20 -87 Q-8 -46 -64 -74Z',red);
  path('M-58 -136L-26 -118L-22 -138L-8 -136L-10 -119 Q19 -118 24 -85Q-8 -44 -67 -66L-66 -92L-43 -107L-63 -123Z',jade,ink,4);
  box(-27,-100,33,19,4,blue,ink,2.7);
  dot(-26,-111,4,gold,ink,2);dot(-3,-112,4,gold,ink,2);
  at(-34+3*c,-167-3*beat,-.13+.14*s,()=>{
    oval(0,0,41,37,rose,ink,4);
    dot(-35,0,11,bisque,ink,3);
    eyes(10,-9,.88,3,1);
    path('M20 9 Q5 44 -30 14Q-7 20 10 3 Q29 -4 49 14 Q60 16 59 11 Q47 34 20 9Z',ink,ink,4);
    oval(25,5,16,10,scarlet,ink,3.4);
    oval(19,2,6,2.8,rose,null);
    path('M-46 -22 Q-46 -64 6 -60 Q39 -58 44 -23Z',gold,ink,4);
    box(-9,-65,21,42,7,ochre,ink,3);
    line('M-27 -33Q-25 -45 -19 -49 M0 -53V-35',cream,4);
    box(-49,-28,104,12,6,gold,ink,4);
  });
  at(X,Y,A,()=>{
    box(-11,-116,22,126,10,silver,ink,4);
    line('M0 -110V-25',jade,5);
    dot(0,-4,5,blue,ink,2);
    path('M-12 -104Q-44 -129 -19 -161L-12 -136L9 -131L18 -149L11 -167Q50 -143 12 -105Z',silver,ink,4.4);
    line('M-23 -132L-19 -122L-6 -115',white,3.2);
  });
  arm(-57,-123,-119+12*c,-39+17*s,9,-43+9*c,hand,13);
  glove(...hand,A-.72,.41,'fist');
}
function architect({p,s,c,beat,up,slow,dx,dy}){
  const X=56+8*s,Y=-115+11*c,A=-.11+.17*beat;
  const spread=.53+.55*(.5+.5*sin(p*.75));
  const hand=grip(X,Y,A,-31*spread-9,10);
  hose('M-28 -81Q-7 -80 3 -61',10);
  path('M-53 -68 Q-31 -103 -42 -147L8 -145Q0 -106 22 -72Q-12 -53 -53 -68Z',blue);
  stripe('M-47 -70Q-31 -101 -40 -119L6 -119L20 -74Q-10 -57 -47 -70Z',jade,9,2,.11);
  box(-42,-151,51,18,9,scarlet,ink,3);
  at(-15-6*slow,-176+3*up,.065+.19*slow,()=>{
    dot(-39,-14,27,coffee,ink,4);dot(-55,1,22,coffee,ink,4);
    path('M-36 13Q-42 -40 0 -39Q22 -39 33 -6L50 8L34 12Q17 57 -23 25Z','#d98c57',ink,4);
    path('M-36 16Q-5 4 -9 -28 Q5 -8 24 -26 Q-20 -57 -41 -19Z',wine,ink,3);
    dot(-27,7,10,bisque,ink,3);
    dot(-26,19,6,mint,ink,2);
    for(const x of [0,28]){
      dot(x,0,15,white,ink,4);
      oval(x+2+4*c,4*slow,6,10*blink,ink,null);
      at(x+3+4*c,4*slow,0,()=>path('M-8 -7L0 -2L-7 0Z',white,null),1,blink);
    }
    line('M-14 -4L-32 -2M-4 19Q11 28 22 15',ink,3);
    path('M-48 -22Q-59 -52 -7 -49Q57 -51 33 -27L-32 -17Z',scarlet,ink,4);
    line('M-4 -49Q-8 -56 -3 -59',ink,6);
    line('M-35 -34Q-27 -39 -16 -40',rose,4);
  });
  arm(-9,-132,13,-82,41,-97,grip(X,Y,A,36*spread,11));
  at(X,Y,A,()=>{
    at(0,0,0,()=>{
    box(-32,-37,69,78,1,lapis,ink,3.6);
    line('M-20 -22H26V23H-20ZM1 -20V8H24M-20 -6H-8M-2 9V23',white,2.8);
    },spread,1);
    for(const x of [-28*spread,36*spread]){
      box(x-7,-46,14,93,7,mint,ink,3.2);
      oval(x,-44,7,4,white,ink,2);
    }
  });
  arm(-46,-124,-99+23*c,-64+13*s,-22,-70+12*s,hand);
  glove(...hand,A-.32,.36,'fist');
}
function runner({p,s,c,beat,up,slow,dx,dy}){
  const hand=[74+24*s,-119-29*c];
  arm(20,-116,52+25*s,-51,116+13*s,-71-20*c,hand,9);
  glove(...hand,-1.33+.7*s,.35,'open');
  path('M-43 -117 Q-5 -160 30 -145L16 -80 Q-8 -69 -45 -86 L-69 -75 L-50 -104Z',jade);
  path('M-8 -143L24 -135 L16 -88Z',milk,ink,3);
  line('M-29 -127L-25 -111L-16 -115L-20 -98L9 -89',ink,2.7);
  const left=[-60-26*s,-105+26*c];
  arm(-22,-121,-68,-151,-96-26*s,-148-31*c,left);
  glove(...left,2.31-.68*c,.35,'fist');
  at(20+6*s,-170-7*beat,.29+.19*c,()=>{
    path('M-30 -28 Q12 -60 37 -19 Q50 18 20 38 Q0 44 -32 23Z',bisque,ink,4);
    path('M-29 6 Q-77 -13 -89 -39L-49 -30 Q-65 -39 -57 -50L-39 -39 Q30 -62 38 -28 Q-3 -10 -12 -22Z',ink,ink,4);
    line('M-47 -21 Q-34 -16 -19 -28 M-16 -31 Q-3 -40 10 -36',jade,4);
    dot(-25,7,11,bisque,ink,3.8);
    eyes(15,-5,.96,-4,1);
    oval(35,7,11,6,red,ink,3);
    oval(11,21,15,11,ink,ink,2,-.25);
    oval(8,27,9,4,scarlet,null);
    path('M-22 -6 Q-49 -17 -44 -2Q-41 9 -22 -6Z',mint,ink,2.6);
  });
  // The escaped tie has grown a pair of eyes and a forked tongue.
  const x=-57+23*sin(2*p+.4),y=-171+25*cos(2*p);
  const knot='M11 -131 C'+(56+25*c)+' -119 58 '+(-51+20*s)+' 4 '+(-49-7*c)+' C-27 -51 '+(-108+12*s)+' '+(-45+20*c)+' -94 -131Q-84 '+y+' '+(x-8)+' '+y;
  line(knot,ink,15);line(knot,red,8);
  at(x,y,.35*c,()=>at(46,167,0,()=>{
  path('M-71 -164L-45 -183L-24 -163L-44 -145Z',scarlet,ink,3.6);
  eyes(-46,-167,.49);
  line('M-29 -161L-18 -155L-12 -161 M-18 -155L-13 -151',wine,3.5);
  }));
  dot(9,-133,8,red,ink,3.3);
}
function chef({p,s,c,beat,up,slow,dx,dy}){
  const X=72+17*c,Y=-128-19*s,A=-.09+.13*c;
  const hand=grip(X,Y,A,-8,31);
  arm(-13,-127,30,-45+23*s,66,-82+13*c,hand,11);
  glove(...hand,A-1.24,.31,'open');
  path('M-43 -144Q-13 -153 12 -122Q50 -55 -21 -57L-58 -66Q-65 -113 -43 -144Z',white);
  line('M-37 -134Q-5 -119 -12 -64',ochre,3);
  for(const x of [-26,-6]) for(const y of [-101,-82])dot(x,y,4,ink);
  path('M-29 -139Q-68 -173 -91 -126L-69 -136L-64 -122Z',red,ink,3.5);
  at(-31+4*beat,-168-6*s,-.16+.14*beat,()=>{
    path('M-34 -22L-53 -29Q-54 -10 -34 4Q-35 40 13 37Q51 34 36 -5L45 -31L20 -25Z',rose,ink,4);
    eyes(5,-5,.89,4,-1);
    grin(3,23,.76);
    oval(29,10,20,13,scarlet,ink,3.6);
    for(const x of [24,36])oval(x,10,2.6,5,wine,null);
    path('M-34 -20L-38 -37C-78 -66 -33 -85 -18 -70Q4 -97 21 -72Q61 -81 40 -44L34 -23Z',white,ink,4.5);
    line('M-19 -40L-25 -54 M12 -44L18 -58 M-35 -31L33 -35',cream,4);
  });
  bow(-19,-133,red);
  const left=[-40+37*s,-89+16*c];
  arm(-43,-120,-71,-124,-95+22*s,-61+10*c,left);
  glove(...left,-.4-1.07*c,.36,'fist');
  at(X,Y,A,()=>{
    box(-45,-4,88,10,4,gold,ink,3);
    const hop=Math.max(0,sin(2*p-1.4))**2;
    at(6*hop,-33*hop,.42*hop,()=>{
    dot(0,-38,8,scarlet,ink,3.6);
    path('M-38 -1Q-33 -38 1 -35Q37 -32 38 0Z',silver,ink,4);
    line('M-23 -10 Q-21 -19 -12 -22',white,5);
    path('M-5 -32Q-16 -60 -2 -70 Q-6 -55 1 -49Q8 -42 4 -34Z',milk,ink,2.8);
    });
  });
}
function executive({p,s,c,beat,up,slow,dx,dy}){
  const X=77+8*c,A=-.12+.57*c;
  const Y=-89-dy-17*(1+sin(p-.47));
  const hand=grip(X,Y,A,-5,-7);
  arm(24,-142,50,-143,61,-105+24*s,hand);
  at(X,Y,A,()=>{
    line('M-2 88V-12C-1 -36 24 -31 19 -16',ink,12);
    line('M-2 88V-12C-1 -36 24 -31 19 -16',gold,5);
  });
  glove(...hand,A+1.61,.36,'fist');
  path('M-39 -147Q0 -159 16 -141Q66 -117 48 -77Q19 -50 -21 -67L-76 -53L-55 -71L-90 -70Q-43 -98 -39 -147Z',blue);
  path('M-25 -151L20 -140Q51 -111 41 -83Q5 -106 -25 -151Z',cream,ink,3.5);
  path('M-23 -143L-37 -121L-17 -123L-30 -108L25 -82Z',jade,ink,3);
  dot(-9,-83,5,gold,ink,2.6);
  line('M-9 -82Q11 -58 36 -96',gold,2.6);
  at(-7+5*s,-173-3*beat,-.28+.14*s,()=>{
    oval(0,0,43,38,cream,ink,4);
    path('M-30 -21Q-51 -37 -55 -1Q-39 -5 -38 11L-27 20Z',white,ink,3);
    dot(-33,11,9,cream,ink,2.7);
    eyes(16,-2,.84,4,-4);
    dot(5,-1,17,null,ink,6);dot(5,-1,17,null,gold,3.1);
    line('M-12 1C-36 24 -7 49 12 21',ink,2.5);
    path('M22 0L62 12L20 15Z',rose,ink,3);
    line('M21 24Q27 19 38 21',ink,3.2);
    const hop=Math.max(0,cos(2*p+.5))**4;
    at(0,-25*hop,.16*hop,()=>{
    path('M-31 -29L-39 -72Q-7 -80 23 -73L21 -26Z',ink,ink,4);
    line('M-23 -65V-53',jade,5);
    line('M-30 -40L19 -40',red,10);
    oval(-5,-27,51,9,blue,ink,4);
    });
  });
  bow(8,-135,scarlet);
  const left=[-55+37*c,-99+16*s];
  arm(-30,-119,-68,-134,-118+47*c,-83+14*s,left,12);
  glove(...left,1.25-1.07*c,.4,'fist');
}
function janitor({p,s,c,beat,up,slow,dx,dy}){
  const X=49+28*s,Y=-46-dy,A=-.18-.29*s;
  const hand=grip(X,Y,A,-11,-61);
  const tail='M-42 -74 Q'+(-115+9*c)+' -89 -95 '+(-47-20*s)+' C-82 '+(-21+10*s)+' -43 '+(-49+11*s)+' -82 '+(-47+11*c);
  line(tail,ink,10);line(tail,rose,5);
  arm(-7,-134,21,-72,19,-78,grip(X,Y,A,0,-81),9);
  path('M-46 -147L-6 -148Q13 -111 0 -64L-54 -64Z',gold);
  path('M-54 -131L-27 -108L-13 -139L-5 -131L-16 -105Q11 -99 0 -64L-56 -63L-52 -101L-37 -100L-55 -118Z',lapis,ink,3);
  box(-32,-92,24,15,4,jade,ink,2.7);
  dot(-24,-101,4,cream,ink,2.3);
  at(-27+5*s,-177+6*beat,.18+.17*c,()=>{
    dot(-36,-19,27,sea,ink,4);dot(-36,-19,17,rose,ink,3);
    path('M-31 4Q-34 -49 9 -38Q31 -28 57 5Q19 52 -18 30Z',mint,ink,4);
    eyes(11,-5,.88,3,6);
    path('M-10 -5Q-17 -27 10 -24Q32 -25 33 -7Z',sea,ink,3);
    oval(53,6,10,8,ink,null);dot(50,4,2.6,white);
    line('M26 14L57 25M23 4L51 -10M23 13L52 15 M0 22Q5 15 18 23',ink,2.5);
    path('M-19 -25Q-24 -57 11 -51Q31 -53 36 -27Z',red,ink,3.8);
    path('M-15 -32Q56 -39 51 -21Q24 -18 -15 -25Z',scarlet,ink,3.8);
  });
  at(X,Y,A,()=>{
    box(-5,-147,10,159,5,ochre,ink,3.7);
    at(0,0,-A,()=>{
    path('M-16 5Q-20 25 -40 36L-25 37Q-13 53 4 43Q42 55 42 39Q21 39 16 4Z',milk,ink,4);
    line('M-11 20 Q-12 32 -21 36 M-3 16 Q-5 33 -9 37M5 17L9 36M13 24L20 37',ochre,3.2);
    });
    box(-16,-3,32,14,6,red,ink,3.3);
  });
  arm(-43,-117,-87+28*s,-84,-2+22*s,-34,hand);
  glove(...hand,A-.87,.37,'fist');
}
const cast=[porter,server,mechanic,architect,runner,chef,executive,janitor];
export function errand(id,t=0,seed=id){
  id%=cast.length;
  const g=motion(id,t,seed);
  // Lids close for a pair of frames, with a different beat for each face.
  blink=1-.9*Math.max(0,cos(2.7*t+seed*1.764+2.4))**39;
  at(g.dx,g.dy,0,()=>{
    shoes(id,g);
    cast[id](g);
  });
}
