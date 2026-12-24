// Table-height figures. The wrists follow the props and the elbows follow
// the wrists. Each clerk uses one local clock for all facial and hand poses.
import {at,pair,path,line,box,oval,dot,spark,pi,ink,blue,jade,sea,milk,cream,
  ochre,gold,red,scarlet,wine,rose,white} from './ink.js';
import {glove} from './hands.js';

const peach='#ffbb7a', russet='#b86842', cocoa='#7b422f', mint='#95cfc0',
  slate='#395262', silver='#aebeb3', plum='#753c55', orange='#e36831';
const skins=[peach,'#dd8b53',cream,russet,peach,cocoa,cream,'#f5a365'];
const coats=[jade,red,milk,ochre,sea,blue,gold,plum,scarlet,slate,mint];
const locks=[ink,wine,ink,cocoa,ink,ochre,ink];
const colors=[scarlet,gold,red,jade,milk,sea,gold];
const pick=(xs,i)=>xs[i%xs.length];
const loop=(d,w=12,col=ink)=>{
  line(d,ink,w+5);line(d,col,w);
  if(col===ink)line(d,slate,1.6);
};
const palm=(x,y,a,p='fist',f=1,s=.29)=>glove(x,y,a,s,p,f);
const both=fn=>pair(fn,0);

function shoulders(x,y,id,coat,trim,f){
  const w=[41,34,46,39,36,41,32,46][id%8];
  at(x*.36,0,x*.002,()=>{
    const shirt=id%3===2?white:coat;
    at(0,0,0,()=>{
      path('M-43 12L-44 -25Q-45 -56 -17 -66L17 -66Q44 -61 45 -25L42 12Z',shirt,ink,5);
      if(id%3!==2) {
        path('M-23 -62L1 2L23 -62Z',white,ink,3);
        path('M-31 -58L-35 -36L-25 -33L-28 -22L1 2L-22 -60Z',shirt,ink,3);
        path('M32 -59L35 -38L25 -34L28 -23L1 2L22 -62Z',shirt,ink,3);
        dot(-8,3,3,gold,ink,1);
      }else {
        both(()=>{line('M19 -21v24M31 -22v24',cream,3);box(22,-60,8,70,1,coat,ink,2);});
      }
      path('M-22 -64L-12 -37L0 -49L12 -37L22 -64Z',white,ink,3);
      if(id%4===2||id%4===1) {
        both(()=>path('M0 -42Q31 -61 24 -37Q24 -19 0 -36Z',trim,ink,3));
        dot(0,-40,7,trim,ink,3);
      }else {
        at(0,-44,f.sway,()=>{
          path('M-9 -5H9L5 9L13 39L3 49L-7 40L-4 11Z',trim,ink,3);
          line('M-4 10H5',ink,3);
        });
      }
    },w/42,Math.min(1.10,Math.max(.82,-y/100)));
  });
  // A leaning clerk needs a slanted collar.
  line('M0 -48L'+x+' '+y,ink,23);
}

function hairBehind(style,hair,trim,skin){
  switch(style){
    case 1:
      dot(-33,-44,22,hair,ink,5);
      line('M-48 -46q1 -12 15 -12',sea,3);
      path('M-60 -29L-28 -45L-21 -31Z',trim,ink,3);
      break;
    case 4:
      both(()=>{
        path('M17 -35Q40 -72 44 -54L46 -4Z',hair,ink,5);
        path('M26 -35L39 -50L40 -16Z',rose,null);
      });break;
    case 5:
      for(let j=0;j<8;j++){
        const a=(j/7-.5)*3.7;
        dot(39*Math.sin(a),-38*Math.cos(a),23,hair,ink,5);
      }
      dot(0,-15,50,hair);
      break;
    case 6:
      for(let j=0;j<6;j++)dot(-50+j*9,-30+j*11,17,hair,ink,4);
      break;
    case 8:
      path('M-64 33Q-49 15 -49 -14Q-50 -57 4 -57Q54 -54 52 -7Q52 19 63 27Q-4 54 -64 33Z',hair,ink,5);
      line('M-49 21q8 -8 7 -24',sea,4);
      break;
    case 9:
      both(()=>path('M33 -34C75 -52 53 -11 66 6C82 40 38 47 44 13Q48 0 33 -34',cocoa,ink,5));
      break;
    case 12:
      path('M-38 -24Q-68 -52 -72 -23L-59 -17L-71 -3Q-55 3 -38 -24Z',trim,ink,4);break;
    case 13:
      oval(-13,-34,37,33,hair,ink,5);
      line('M-42 -40q9 -21 33 -20',sea,3);
      line('M-46 -35Q-16 -52 25 -37',trim,6);break;
    case 16:
      path('M-29 -26C-72 -72 -86 -20 -64 0Q-48 16 -73 22Q-35 47 -40 -9Z',hair,ink,5);
      line('M-61 -29Q-71 -10 -53 0',ochre,3);
      box(-52,-38,16,31,6,trim,ink,4);break;
    case 17:
      both(()=>{dot(-43,-17,19,silver,ink,4);dot(-46,0,12,silver,ink,4);});break;
    case 20:
      path('M-27 -31Q-37 -63 -15 -46Q0 -71 1 -40Q29 -59 9 -29',white,ink,4);break;
    case 22:
      for(let j=0;j<5;j++) {
        const x=-53+j*6;
        loop('M'+x+' -26q-7 42 6 51',10,hair);
        box(x+1,17,10,8,3,trim,ink,2);
      }break;
  }
}

function fringe(style,hair,trim){
  switch(style){
    case 0: case 1: case 7: case 13: case 16:
      path('M-45 4Q-62 -37 -21 -49Q14 -62 43 -31Q15 -12 -12 -27L-33 -7L-34 6Z',hair,ink,4);
      if(style===0||style===7)path('M-31 -38Q-6 -71 32 -58L24 -49Q65 -55 45 -34Q34 -24 14 -25Q17 -42 -31 -38Z',hair,ink,4);
      line('M-38 -18Q-31 -41 -10 -41',hair===ink?jade:ochre,3);break;
    case 2:
      line('M-15 -40Q-24 -65 -41 -48M-16 -40Q-9 -60 4 -57',ink,4);
      path('M-48 -6Q-51 -28 -29 -27L-35 -17L-37 3Z',hair,ink,3);break;
    case 3:
      path('M-52 -17Q-57 -53 -19 -56Q25 -66 42 -39L32 -33Z',trim,ink,5);
      line('M-31 -27Q-30 -50 -13 -56',ink,3);
      dot(-10,-57,5,gold,ink,3);
      path('M-30 -23Q11 -46 62 -38Q57 -23 0 -26Z',ochre,ink,4);break;
    case 4:
      line('M-14 -38l6 9M-1 -42l4 11M14 -39l-1 8',ink,3.5);break;
    case 5:
      path('M-45 0Q-60 -25 -37 -30Q-7 -61 40 -34Q61 -34 44 0Q31 -9 30 -23Q22 -18 10 -27Q-10 -18 -22 -28Z',hair,ink,4);
      dot(-42,-27,10,trim,ink,3);spark(-42,-27,8,milk,5,.48);break;
    case 6:
      path('M-41 1Q-55 -9 -41 -39Q-25 -68 25 -44Q52 -43 44 -16Q35 -23 23 -25Q-11 -8 -18 -31Z',hair,ink,4);
      line('M-14 -32q12 -20 23 -4q-4 12 -14 6',ink,3);
      at(-37,-40,-.39,()=>{
        both(()=>path('M0 0Q7 -12 19 -13Q25 0 19 12Z',trim,ink,3));
        dot(0,0,6,gold,ink,3);
      });break;
    case 8: case 22:
      path('M-46 5Q-55 -46 -13 -52Q41 -61 49 -26L23 -22L19 -32L13 -23L-21 -21L-36 6Z',hair,ink,4);
      line('M-35 -28q9 -16 20 -16M-7 -41l-2 11',hair===ink?jade:ochre,3);
      break;
    case 9:
      line('M-5 -37q-12 -16 -29 -13M-4 -39q6 -15 16 -13',ink,4);break;
    case 10:
      path('M-51 -4L-54 -30L28 -43L43 -29Z',jade,ink,4);
      path('M-18 -22Q31 -40 61 -29Q37 -17 -18 -22Z',sea,ink,4);
      line('M-45 -19L-28 -24',gold,3);break;
    case 11:
      path('M-44 -23Q-42 -60 0 -60Q40 -59 44 -23Z',gold,ink,5);
      box(-6,-65,12,40,5,gold,ink,4);
      box(-52,-31,105,11,5,gold,ink,4);
      line('M-32 -39q5 -10 13 -11',white,4);break;
    case 12:
      path('M-46 1Q-66 -63 -1 -58Q30 -57 42 -32Q-11 -41 -46 1Z',trim,ink,4);
      for(const [x,y] of [[-41,-18],[-33,-39],[-14,-49],[8,-42]])dot(x,y,4,milk);
      break;
    case 14: case 21:
      at(-11,-28,style===14?-.17:.16,()=>{
        if(style===14)path('M-35 0Q-35 -37 0 -36Q36 -34 34 0Z',ink,ink,4);
        else path('M-38 -1L-31 -33L1 -26L26 -34L36 0Z',ochre,ink,4);
        box(-35,-15,69,11,3,trim);
        box(-48,-5,100,10,5,style===14?blue:gold,ink,4);
        line('M-25 -20L-20 -25',cream,3);
      });break;
    case 17:
      line('M-22 -34Q-7 -52 19 -34',silver,6);
      break;
    case 18:
      path('M-46 2L-58 -38L-39 -34L-39 -60L-22 -49L0 -63L11 -51L46 -57L43 -42L55 -38L28 -19L29 -32L1 -9L-6 -29L-32 -7L-30 -18Z',hair,ink,4);
      line('M-31 -35L-14 -43M6 -34L27 -43',hair===ink?jade:ochre,3);
      break;
    case 19:
      path('M-44 8Q-79 -45 -29 -39Q-32 -58 -16 -54Q15 -76 46 -25Q24 -21 12 -32Q-11 -21 -21 -30Z',hair,ink,4);
      path('M-26 5L-58 -41L-62 -52L-51 -47L-19 1Z',gold,ink,3);break;
  }
}

function eyes(style,id,action,expr,f){
  const specs=[2,5,10,13,17,21].includes(style)||(id%7===0&&style!==15);
  const closed=f.blink>.73||action==='sleep'||(action==='cheer'&&f.lift>.46);
  if(specs)line('M-39 -8H30',ink,5);
  for(const side of [-1,1]){
    const frog=style===15;
    at(5+side*(frog?22:14),frog?-25:-5,0,()=>{
      if(specs) {
        if(style===13||style===10)at(0,0,0,()=>path('M-16 -12L21 -18L15 7Q-4 27 -15 8Z',white,ink,4),side,1);
        else dot(0,0,17,white,ink,4);
      }else if(!closed||frog)oval(0,0,frog?18:14,frog?20:18,white,ink,3.4,.04*side);
      if(closed){
        at(0,2,0,()=>line(action==='sleep'?'M-9 0Q2 10 10 -2':'M-9 2Q2 -9 9 2',ink,4));
      }else {
        let [dx,dy]=({read:[3,6],draw:[2,6],type:[4,5],panic:[2,-4],cheer:[5,-4],ring:[-2,-2],count:[0,6],eat:[4,4]})[action]||[4,1];
        if(!frog&&expr===3)dy+=2;
        dx=Math.max(-7,Math.min(7,dx+f.look));
        dy=Math.max(-6,Math.min(7,dy+f.gaze));
        at(dx,dy,0,()=>{
          oval(0,0,7.9,11.7,ink,null);
          path('M-10 -8L-1 -2L-11 1Z',white,null);
          dot(2,-6,1.8,white);
        });
        if(expr===3&&!frog)at(0,0,0,()=>path('M-13 -3Q-10 -29 9 -16L14 -7Z',cream,ink,3));
        if(!frog)at(0,-f.brow*(side===1?1:.7),0,()=>line(expr===1?'M-14 -19L9 -23':'M-10 -20Q0 -24 10 -18',ink,3.2),side,1);
        if([1,6,8,12,16,22].includes(style)&&!specs){
          at(0,0,0,()=>line('M13 -6L18 -11M10 -11L14 -18',ink,3),side,1);
        }
      }
    },1,specs||frog||closed?1:1-.7*f.blink);
  }
}

function mouth(style,id,action,expr,skin,f){
  if(style===9)oval(11,22,32,19,milk,ink,3);
  if(style===4){
    both(()=>{
      line('M26 12L57 5M28 16L61 21',ink,3.4);
      oval(10,16,13,8,milk,null);
    });
  }
  at(10,22,0,()=>{
    if(action==='sleep') {
      oval(3,0,6,4,ink,null);
      line('M-4 11q5 4 11 -2',ochre,2);
    }else if(action==='eat'||action==='coffee'){
      oval(3,1,9,8,ink,null);
      path('M-1 6Q0 -2 8 3L6 7Z',scarlet,null);
    }else if(expr===2){
      path('M-22 -4Q-12 0 2 -3L18 -5Q17 11 4 10Q-18 13 -22 -4Z',white,ink,3);
      line('M-13 0l3 6M-3 -1l1 9M8 -3v10',ink,2.3);
    }else if(expr===1){
      oval(0,5,13,14,ink,null);
      path('M-10 12Q-2 4 8 12Q1 20 -10 12Z',scarlet,null);
      path('M-8 -4Q-4 -10 5 -6L5 -2Z',white,null);
    }else if(expr===3){
      line('M-9 7Q-4 1 12 6',ink,4);
    }else {
      path('M-24 -7Q-8 1 19 -9Q18 11 -1 15Q-16 14 -24 -7Z',ink,ink,3);
      path('M-18 -3Q-9 3 17 -6Q10 2 -7 4Z',white,null);
      path('M-10 11Q-5 4 8 10Q0 16 -10 11Z',scarlet,null);
      line('M-26 -4l3 -6',ink,2.5);
    }
  },1.09-.09*f.talk,f.talk);
  if(style===20) {
    path('M-15 8Q0 0 31 9Q60 -2 57 10Q49 21 33 21Q12 43 -9 25Z',gold,ink,4);
    line('M-4 17Q18 27 37 18',ink,3);
  }else if(style===15){
    dot(-2,0,2.2,ink);dot(10,0,2.2,ink);
  }else{
    if([2,7,14,17].includes(style))at(9,14,0,()=>both(()=>path('M0 -3Q-10 -7 -15 1Q-25 8 -31 1Q-16 22 0 7Z',style===17?silver:ink,ink,2.7)));
    const bulb=style===9||style===4;
    const width=bulb?11:8+(id%3)*2;
    oval(11,8,width,bulb?8:7,bulb?ink:scarlet,ink,3,-.11);
    oval(8,5,3,1.8,milk,null);
  }
  if([1,6,8,12,16,22].includes(style))oval(-23,14,8,4,rose,null,0,-.17);
}

function portrait(id,action,expr,trim,f){
  const style=id%23;
  let skin=pick(skins,id+Math.floor(id/23));
  const hair=style===6?red:style===4?orange:pick(locks,id+Math.floor(id/11));
  if(style===4)skin=peach;
  if(style===9)skin=cream;
  if(style===15)skin=mint;
  if(style===20)skin=white;
  hairBehind(style,hair,trim,skin);
  const animal=style===4||style===9||style===15||style===20;
  if(style===15) {
    oval(2,3,55,35,mint,ink,5);
    both(()=>dot(21,-24,23,mint,ink,4));
    oval(2,15,43,20,'#c6e5b9',null);
  }else if([2,7,11,14,17].includes(style)){
    path('M-42 -3 Q-50 -44 -7 -46Q40 -49 44 -10L49 20Q50 47 22 47H-5Q-41 44 -42 -3Z',skin,ink,5);
  }else if(style===0||style===16||style===8||style===3){
    path('M-45 0Q-51 -44 -2 -46Q47 -45 43 -5Q66 25 22 42Q-18 54 -45 0Z',skin,ink,5);
  }else oval(0,0,id%2?45:48,id%3===0?45:43,skin,ink,5);
  at(0,-25,f.sway*.23,()=>at(0,25,0,()=>fringe(style,hair,trim)));
  if(!animal) {
    dot(-39,7,12,skin,ink,3.5);
    line('M-46 8Q-42 1 -36 8',ink,2.5);
    if([1,5,6,8,12,13,16,22].includes(style))dot(-40,17,6,gold,ink,3);
  }
  eyes(style,id,action,expr,f);
  mouth(style,id,action,expr,skin,f);
}

// Action-specific anticipation, hit and recovery. The time passed in is
// already locally paced. A short held beat lets the eye find a single desk.
const {sin,cos,abs,floor}=Math;
const cycle=(t,period)=>t/period-floor(t/period);
const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const beat=(p,a,b,c,d)=>ease((p-a)/(b-a))*ease((d-p)/(d-c));
const hit=(p,c,w)=>ease(1-abs(p-c)/w);
function acting(action,t,seed){
  const wave=sin(4.7*t+.3),slow=sin(2.36*t+.8),phase=cycle(t+.11,2.6);
  const twitch=sin(t*17+seed*.73);
  const lid=cycle(t+.211*seed,2.75+.13*(seed%7));
  const f={x:0,y:-104,a:.09,squeeze:0,expr:0,look:0,gaze:0,talk:1,lift:0,
    blink:beat(lid,.42,.438,.459,.492),brow:1+2*wave,wave,slow,twitch,
    sway:.15*sin(4.7*t-.45),game:(seed%3===1),t};
  switch(action){
    case 'ring':{
      const p=cycle(t+.38,3.25),listen=beat(p,.03,.225,.68,.91);
      const exclaim=hit(p,.73,.09),speech=sin(18*t)*.41+.61;
      Object.assign(f,{lift:listen,x:12-16*listen+5*wave,y:-94-18*listen-9*exclaim+4*speech,
        a:.13-.38*listen+.07*wave,look:6*listen-5,gaze:3-7*exclaim,expr:1,
        talk:listen>.2?speech+.25*exclaim:.15,brow:2+5*exclaim,
        squeeze:.13*exclaim-.04*speech,sway:.35*wave});break;
    }
    case 'coffee':{
      const p=cycle(t+.55,3.1),sip=beat(p,.08,.32,.56,.78),gulp=hit(p,.46,.062);
      Object.assign(f,{lift:sip,x:-6+12*sip,y:-94-16*sip-7*gulp+4*slow,a:.19-.49*sip,
        squeeze:.08*gulp,look:2-10*beat(p,.76,.81,.89,.96),expr:sip>.45?0:3,
        talk:.43+.6*gulp,blink:Math.max(f.blink,beat(p,.34,.39,.55,.6))});break;
    }
    case 'count':{
      const p=cycle(t+.21,2.3),snap=beat(p,.08,.34,.71,.91),flip=sin(17*t);
      Object.assign(f,{lift:snap,x:8*flip,y:-91-17*snap+4*flip,a:.25*wave,
        look:6*flip,expr:2,talk:.8+.26*flip,squeeze:.05*flip});break;
    }
    case 'sleep':{
      const p=cycle(t+.47,2.94),breath=beat(p,.03,.68,.76,.86),pop=hit(p,.86,.08);
      Object.assign(f,{lift:breath,pop,x:5+6*breath,y:-55-13*breath-12*pop,a:.67-.24*breath+.21*pop,
        squeeze:.08*breath+.12*pop-.08,talk:.6+breath});break;
    }
    case 'point':{
      const p=cycle(t+.32,2.02),jab=beat(p,.11,.25,.55,.77),again=hit(p,.46,.11);
      Object.assign(f,{lift:jab,again,x:-11+13*jab+3*wave,y:-92-17*jab+4*twitch,
        a:.2-.35*jab+.11*wave,expr:jab>.4?1:2,talk:.88+.32*twitch,brow:4*jab,
        look:4,gaze:-3*jab,squeeze:.07*jab-.03*twitch});break;
    }
    case 'read':{
      const p=cycle(t+.14,3.57),peek=beat(p,.39,.51,.7,.83),dodge=hit(p,.84,.1);
      Object.assign(f,{lift:peek,duck:dodge,x:4*wave-16*peek,y:-87-29*peek+6*dodge,
        a:.16-.46*peek+.06*wave,look:4*wave-12*peek,gaze:-7*peek,expr:peek>.4?1:3,
        squeeze:.13*peek-.17*dodge,brow:5*peek});break;
    }
    case 'eat':{
      const p=cycle(t+.42,1.96),lift=beat(p,.08,.38,.58,.8),gulp=hit(p,.67,.09);
      Object.assign(f,{lift,x:7-9*lift,y:-82-28*lift-10*gulp+3*wave,
        a:.19-.29*lift,squeeze:.11*gulp-.07*(1-lift),talk:.7+.27*twitch,
        blink:Math.max(f.blink,hit(p,.67,.12))});break;
    }
    case 'panic':{
      const p=cycle(t+.21,2.12),alarm=beat(p,.15,.24,.71,.89),shake=sin(t*12)*alarm;
      Object.assign(f,{lift:alarm,x:10*shake,y:-86-33*alarm+4*shake,a:.26*shake-.15*wave,
        expr:1,look:6*shake,squeeze:.16*alarm-.09,talk:.52+.59*alarm+.18*twitch,
        brow:6*alarm,sway:.37*shake});break;
    }
    case 'draw':{
      const p=cycle(t+.23,2.46),lift=beat(p,.64,.75,.85,.96),sketch=sin(t*8.3+.4);
      Object.assign(f,{lift,sketch,x:10+10*sketch-20*lift,y:-91-19*lift+3*wave,
        a:.27-.46*lift+.08*sketch,expr:lift>.62?0:3,look:4*sketch-7*lift,
        gaze:-9*lift,squeeze:.1*lift});break;
    }
    case 'chat':{
      const talk=beat(phase,.04,.15,.48,.72),laugh=hit(phase,.81,.13);
      Object.assign(f,{lift:talk,laugh,x:-7+16*talk+4*wave,y:-92-11*talk-17*laugh+5*wave,
        a:.19-.32*talk-.48*laugh+.07*twitch,expr:talk>.86?1:0,talk:.92+.42*twitch,
        look:3-11*laugh,squeeze:.1*laugh-.05*wave,brow:4*laugh+2*twitch});break;
    }
    case 'cheer':{
      const p=cycle(t+.36,2.15),raise=beat(p,.08,.25,.62,.84),bounce=hit(p,.3,.13)+hit(p,.54,.10);
      Object.assign(f,{lift:raise,bounce,x:9*wave,y:-87-26*raise-10*bounce,
        a:.28*wave-.15*raise,squeeze:.09*bounce-.08*(1-raise),talk:.74+.49*raise,
        gaze:-6*raise,sway:.32*wave});break;
    }
    case 'stamp':{
      const p=cycle(t+.16,1.43),lift=beat(p,.04,.4,.51,.597),slam=hit(p,.616,.091),
        spring=hit(p,.72,.103);
      Object.assign(f,{lift,slam,spring,x:-13-5*lift+17*slam,y:-98-16*lift+18*slam-6*spring,
        a:.17-.4*lift+.2*slam,expr:2,look:5*lift,gaze:-4*lift+4*slam,squeeze:.08*lift-.19*slam+.09*spring,
        blink:Math.max(f.blink,slam),sway:.38*slam-.3*spring});break;
    }
    case 'photo':{
      const p=cycle(t+.65,3.22),lift=beat(p,.22,.42,.68,.82),flash=hit(p,.57,.054);
      Object.assign(f,{lift,flash,x:-13+8*lift,y:-95-11*lift-7*flash,a:.26-.39*lift,
        squeeze:.06*lift-.09*flash,look:-5+8*lift,blink:Math.max(f.blink,flash)});break;
    }
    default:{
      const p=cycle(t+.01,2.61),strike=cos(11.9*t),pause=beat(p,.69,.77,.9,.99);
      Object.assign(f,{lift:pause,strike,x:7+8*wave-14*pause,y:-95+5*cos(23.8*t-.19)-18*pause,
        a:.24+.11*wave-.52*pause,expr:pause>.6?1:2,look:5*wave-11*pause,gaze:-9*pause,
        squeeze:.08*cos(23.8*t+.5)+.04*pause,sway:.21*strike});
    }
  }
  return f;
}

function gestures(action,f){
  const {x,y,a,lift:l,t,wave:w,slow:v,twitch:k}=f;
  const arm=d=>loop(d,12);
  const reach=(s,u,h,bend,elbow)=>arm('M'+(30*s+x*.21)+' -38C'+s*bend+' '+elbow+
    ' '+(u+s*16)+' '+(h+31)+' '+u+' '+h);
  const lean=()=>{
    reach(-1,-32,-13,89,-4+7*w);
    palm(-32,-13,.04+.11*v);
  };
  switch(action){
    case 'ring':{
      // Catch the receiver, let the rubber cord drag behind the wrist.
      const u=-60+17*l,h=-49-31*l+3*k,r=-1.17+.84*l+.08*w;
      const px=u+8*cos(r)-31*sin(r),py=h+8*sin(r)+31*cos(r);
      line('M'+px+' '+py+'C-54 '+(py+6)+' -89 -63 -74 -30',ink,5);
      for(let i=0;i<6;i++)oval(-74+i*.65,-30+i*6,7+1.6*w,4,null,ink,2.7);
      line('M-69 -3Q-16 -8 20 -3',ink,4);
      const ry=-30-24*l-9*k;
      reach(1,39,ry,88,-8);
      palm(39,ry,-.89+.46*w,'point');
      at(u,h,r,()=>{
        path('M-5 -47H14V-27H0Q-9 -8 1 22H16V42H-8Q-29 6 -5 -47Z',red,ink,4);
        line('M-10 -32Q-16 0 -9 30',rose,3);
        for(const j of [-36,31])box(6,j-15,14,31,4,ink,ink,2);
      });
      const gx=u-11*cos(r),gy=h-11*sin(r);
      reach(-1,gx-7,gy+13,91,-8);
      palm(gx-7,gy+13,-1.12);break;
    }
    case 'coffee':{
      lean();
      const u=47-12*l,h=-24-45*l+2*w,r=-.05-.78*l;
      const px=u+24*cos(r),py=h+24*sin(r);
      reach(1,px,py+13,93,-3);
      at(u,h,r,()=>{
        dot(22,-3,12,null,ink,10);dot(22,-3,12,null,milk,4);
        path('M-19 -20H19V7Q19 22 0 22Q-17 22 -17 7Z',red,ink,4);
        oval(0,-19,19,6,milk,ink,3);oval(0,-17,14,3,cocoa,null);
        spark(0,1,10,cream,5,.54);
        line('M-9 -19q'+(-11+6*w)+' -12 0 -22t'+(4+4*v)+' -11',white,4);
      });
      palm(px,py+13,-1.56,'fist',1,.26);break;
    }
    case 'count':{
      const u=8*w,h=-7-12*l,span=.17+.29*l;
      const rx=u+39+13*k,ry=h-21-10*k;
      reach(-1,u-24,h-13,73,-8);
      reach(1,rx,ry,84,-16);
      at(u,h,.15*w,()=>{
        for(let j=-2;j<=2;j++)at(0,0,j*span+(j===2?.33*k:0),()=>{
          box(-13,-57,26,57,2,mint,ink,3);
          box(-8,-51,16,44,1,null,jade,1.8);
          dot(0,-37,6,jade);dot(0,-47,2,jade);
        });
      });
      palm(u-24,h-13,-.4);palm(rx,ry,.2-.45*k,'fist',-1);break;
    }
    case 'sleep':{
      arm('M-28 -22Q-72 3 -3 -9L37 -12M26 -21L-39 -9');
      palm(-34,-12,-.1-.2*l);palm(30,-11,-.14+.1*l);
      const u=x+11*cos(a)-8*sin(a),h=y+11*sin(a)+8*cos(a);
      at(u+4,h+1,-.17-.26*l,()=>{
        path('M0 0Q12 0 18 -11C45 -41 80 9 45 18Q25 26 0 0Z','#b5eaeaed',ink,3.7);
        oval(37,-10,9,4,white,null,0,-.29);
        dot(48,-6,3,white);
      },.14+.94*l,.14+1.13*l);
      break;
    }
    case 'point':{
      lean();
      const h=-45-l*61+14*f.again,u=46+12*l+7*f.again;
      reach(1,u,h,95,-5+13*w);
      palm(u,h,-.91+.8*f.again-.23*l,'point');break;
    }
    case 'read':{
      const h=-12+8*l-29*f.duck+2*w,wide=f.game?39:59;
      const u=4*v;
      for(const s of [-1,1])reach(s,u+s*wide,h-19+s*3*w,79,-5);
      at(u,h,.067*w+.1*l,()=>{
        if(f.game){
          box(-47,-50,94,50,8,red,ink,4);
          box(-34,-45,66,40,4,ink);
          box(-30,-41,58,32,1,jade);
          for(let j=0;j<7;j++)box(-29+8*j,-13,7,4,0,gold);
          box(-24,-24-11*abs(w),8,12,1,scarlet,cream,1.5);
          dot(22-33*cycle(t,.7),-19,3,gold);
          dot(-41,-24,5,milk,ink,2);
          path('M35 -23h9m-4 -5v10',null,white,2);
        }else{
          path('M-66 -69L1 -51L62 -70L54 -5L2 7L-53 -2Z',milk,ink,4);
          line('M0 -51L3 7M-55 -55L-9 -44M11 -44L52 -56',ink,4);
          for(let j=0;j<4;j++)line('M-49 '+(-41+8*j)+'l38 10M29 '+(-38+8*j)+'l18 -4',slate,2.6);
          path('M12 -36L25 -39L24 -11L13 -8Z',red,ink,2);
        }
        palm(-wide,-20+4*k,-.99-.28*k,'fist',1,.25);
        palm(wide,-20-4*k,1.02-.28*k,'fist',-1,.25);
      });
      break;
    }
    case 'eat':{
      const cy=-8-11*l,h=-50-32*l,rx=60+7*w;
      reach(-1,-33,cy-17,83,-2);
      reach(1,rx,h-8,87,-19);
      at(0,cy,0,()=>{
        path('M-33 -30Q-27 1 0 2Q28 2 36 -30Z',white,ink,4);
        oval(1,-31,35,8,gold,ink,3);
        line('M-27 -22Q1 -8 31 -22',jade,4);
      });
      for(let j=0;j<3;j++){
        const d='M'+(x+9+j*4)+' '+(y+22)+'Q'+(3+7*w+j*4)+' '+h+' '+(15+j*4)+' '+h+
          'Q'+(26-13*k-j*6)+' '+(cy-38)+' '+(1+j*5)+' '+(cy-31);
        line(d,ink,5);line(d,gold,2.5);
      }
      line('M17 '+h+'l58 -17M16 '+(h-5)+'l53 -24',ink,4);
      palm(rx,h,-1.43);palm(-33,cy-17,.2,'fist',1,.23);break;
    }
    case 'panic':case 'cheer':{
      const cheer=action==='cheer';
      for(const s of [-1,1]){
        const q=sin(t*10+s*.72),u=61+9*q+5*l;
        const h=cheer?-42-79*l-25*f.bounce+9*q:-53-45*l+21*q*l;
        reach(s,s*u,h,98,-15-l*43);
        at(s*u,h,0,()=>palm(0,0,-1.5+(cheer?.46*w:-.27+.41*q),l>.32?'open':'fist'),s,1);
      }break;
    }
    case 'draw':{
      lean();
      const u=15+22*f.sketch+6*k,h=-3-26*l+3*k,r=.51+.27*w-.42*l;
      const px=u+31*sin(r),py=h-31*cos(r);
      reach(1,px+14,py+6,78,-2-15*w);
      at(u,h,r,()=>{
        path('M0 1L-6 -17V-83H6V-17Z',gold,ink,3.5);
        box(-6,-87,12,12,1,scarlet,ink,3);
        line('M-5 -18H6',ink,3);
      });
      palm(px+14,py+6,.36,'fist',-1);break;
    }
    case 'chat':{
      lean();
      const u=46+9*w+9*l,h=-31-36*l-19*f.laugh+11*w;
      reach(1,u,h,94,-18+11*v);
      palm(u,h,-1.18+.57*w,l>.14?'open':'point');break;
    }
    case 'stamp':{
      lean();
      const u=30+17*l,h=-2-56*l-8*f.spring+4*f.slam;
      reach(1,u+25,h-43,87,-14-l*47);
      at(u,h,.14*l,()=>{
        box(-23,-20,46,18,3,red,ink,4);
        box(-27,-7,54,7,2,ink);
        path('M-15 -21Q-1 -29 -11 -51Q-17 -68 0 -69Q18 -67 12 -50Q3 -30 16 -21Z',ochre,ink,4);
        dot(0,-56,12,red,ink,3);
      },1+f.slam*.21,1-f.slam*.15);
      palm(u+25,h-43,-.12,'fist',-1);
      if(f.slam>.3)at(u,-1,0,()=>{
        both(()=>line('M28 -4l19 -19M32 0l29 -5',gold,5));
      },1+f.slam*.15,f.slam);
      break;
    }
    case 'photo':{
      const h=-35-l*71-6*f.flash,u=5*w;
      for(const s of [-1,1])reach(s,u+43*s,h+6,91,-9-21*l);
      at(u,h,.14*w*(1-l),()=>{
        box(-35,-26,76,51,7,slate,ink,4);
        box(-17,-36,32,13,3,ink);box(-29,-23,17,8,2,cream);
        dot(4,0,23,milk,ink,4);dot(4,0,17,ink);dot(4,0,11,jade);
        dot(0,-5,5,milk);dot(10,4,3,white);
        dot(37,-34,15,cream,ink,4);spark(37,-34,13+50*f.flash,white,10,.5);
        palm(-43,4,-1.02,'fist',1,.24);palm(42,4,.97,'fist',-1,.24);
      });break;
    }
    default:{
      // Raise one wrist as the other index finger hits the key at -17.
      for(const s of [-1,1]){
        const up=(1+s*f.strike)*.5*(1-l)+.25*l;
        const u=23+s*(15+32+5*up)+4*w,h=-39-22*up;
        reach(s,u,h,s<0?98:89,-3-19*up);
        at(u,h,-s*.09*up,()=>{
          const end=22-11*up;
          path('M-6 -7Q2 -21 21 -10Q35 -7 36 '+(end-3)+'Q30 '+(end+6)+' 25 '+end+
            'L20 8Q10 15 -1 7Z',white,ink,3);
          line('M6 -5Q14 -6 15 7M13 -8Q25 -3 23 8',ink,2.4);
          box(-9,-10,8,21,4,milk,ink,3);
        },-s,1);
      }
    }
  }
}

export function worker(id,action='type',t=0,seed=id,beforeHands){
  const coat=pick(coats,id*5+2),trim=pick(colors,id*3);
  const f=acting(action,t,seed);
  const {x,y,a,squeeze,expr}=f;
  shoulders(x,y,id,coat,trim,f);
  at(x,y,a+((id%5)-2)*.03,()=>portrait(id,action,expr,trim,f),
    [.96,1.02,.98,1.04,1][id%5]*(1-squeeze*.62),1+squeeze);
  beforeHands?.();
  gestures(action,f);
}
