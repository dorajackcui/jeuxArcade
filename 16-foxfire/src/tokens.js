import { path as p, line as l, group as g, pair, many, disc as c, box, use, grad, paint as u, svg, diamond, blossom } from './drawing.js';

const gold='#f9ce7f', pale='#fff4bc', rust='#a43723', dark='#341722';
const brass=u('bronze'),metal=u('metal'),pearl=u('pearl');
const ring=(x,y,r,fill,edge,w=1)=>c(x,y,r,fill,'stroke="'+edge+'" stroke-width="'+w+'"');
const crest=p('M0 38Q-6 31 -19 23L-33 17L-30 -1L-36 -36Q-23 -34 -10 -18Q-2 -21 10 -18Q23 -34 36 -36L30 -1L33 17L19 23Q6 31 0 38',pearl,'#29182b',2)+
  pair(p('M14 -13L31 -30L25 -5L24 -15Z','#d43120')+
    p('M4 5Q9 -7 23 -6L27 -11Q28 6 4 5Z',rust)+
    p('M6 6Q12 0 23 -1Q19 8 6 6Z','#24131e')+
    p('M5 14Q11 5 28 9Q12 10 5 14M10 16Q12 12 23 13Q16 16 10 16Z','#cc3e25'))+
  p('M0 -16L5 -7L0 -1L-5 -7Z','#d23c25')+
  p('M-5 21Q0 18 5 21L0 26Z','#2a1320')+l('M-5 28L0 26L5 28','#442020',1.4);
function cloud(ink) {
  return p('M-41 13Q-34 6 -27 8Q-24 -1 -19 1Q-13 -7 -6 -3Q1 -17 12 -11Q18 -11 20 -6Q7 -15 0 0Q-11 -2 -12 4Q-22 2 -24 11Z',ink)+
    l('M-35 15H15M-17 19H-1M-16 9Q-10 3 -6 6Q-1 -1 11 1Q18 4 21 -1Q22 4 18 7Q15 10 8 8Q4 6 1 8',ink,1.25);
}

function surface(face,style=0){
  const back=!face, main=back?['back','indigo','plum','lacquer'][style]:face>0?'lucky':'bane';
  const edge=back?'#c78748':face>0?'#9bffe0':'#ffc375';
  const trim=back?'#f4cd81':face>0?'#cdffe3':'#fff0c0';
  const outline='M-49 -91H49L59 -81V81L49 91H-49L-59 81V-81Z';
  const corners=pair(p('M13 -78H45Q45 -72 49 -72V-48L46 -54V-67Q40 -67 40 -74H26Z',trim)+
    l('M49 -73H42V-67H49M43 -68L36 -61H44M39 -76L34 -70H26',edge,1.35)+
    diamond(50,-39,4,trim));
  const border=p('M-43 -85H43L53 -75V75L43 85H-43L-53 75V-75Z','none',trim,1.35);
  const top=diamond(0,-77,8,trim)+pair(l('M7 -77H23M3 -73L16 -73',edge,1.05)+diamond(9,-81,2,trim));
  const motif=back?
    ring(0,0,44,'#071723',edge,1.4)+ring(0,0,40,'none',edge,.85)+
    many(16,i=>g('rotate('+i*22.5+')',diamond(0,-44,i%4===0?5.2:2.8,trim)))+
    p('M-20 42Q-3 46 20 40L0 58Z','#d35425')+diamond(0,51,6,pale)+
    g('translate(0 -55)',blossom(.89,'#f5c363','#c04120'))+g('translate(0 0) scale(.88)',crest)+
    g('translate(0 57) scale(.9 .6)',cloud(trim))+
    g('translate(6 -57) rotate(180) scale(.81 .55)',cloud(edge)):
    ring(0,0,44,face>0?'#075048':'#7c101d',trim,1.5)+
    ring(0,0,40,'none',edge,.9)+
    many(20,i=>g('rotate('+i*18+')',diamond(0,-44,i%5===0?6:2.3,trim)))+
    g('translate(-3 56) scale(.84 .56)',cloud(trim))+
    g('translate(0 -57) scale(.73)',blossom(1.12,trim,face>0?'#26836b':'#cf3f25'))+
    g('translate(0 2)',face>0?
      p('M-6 -28H6V-18L24 -19L23 -12H6L5 -2L19 -4L18 3L-19 4L-18 -2L-4 -2V-11L-25 -10L-24 -16L-5 -17ZM-17 9L-11 10L18 7L15 28L7 29L8 26L-10 27L-10 30H-17ZM-10 15V22L8 20L9 14Z',pale,'none',0,'fill-rule="evenodd"'):
      p('M-29 -17L-22 -14L-21 20L19 16L21 -18L29 -21L26 25L19 28V23L-21 26V30L-28 29ZM8 -29L17 -26Q12 -14 5 -7Q13 0 16 7L13 12Q5 5 -1 0Q-9 10 -20 13L-9 1L-6 -5L-18 -19L-13 -19L-1 -12Z',pale));
  return p(outline,'#301723',dark,2,'transform="translate(0 4)"')+
    p(outline,u(main),edge,3.4)+p(outline,u(back?'lozenge':'wave'),'none',0,'opacity=".17"')+
    border+corners+g('rotate(180)',corners)+top+g('rotate(180)',top)+
    pair(l('M49 -27V27',edge,.7)+diamond(49,0,4,trim))+
    motif+p(outline,u('glass'))+p(outline,'none',trim,.8);
}

function fire(){
  return p('M1 -25C2 -11 -14 -12 -8 1Q-15 -2 -13 -10C-26 1 -18 19 0 22C17 21 24 3 14 -8Q16 -2 10 0Q15 -17 1 -25Z',u('ff'),'#ffbf3b',1.8)+
    p('M2 -13C1 -4 -8 -1 -6 7L-11 4Q-12 17 0 18Q14 16 9 1Q10 8 5 8Q7 -3 2 -13',pale)+
    p('M1 2Q1 7 -4 11Q-3 17 1 18Q6 13 1 2','#fff');
}
function brazier(on){
  return (on?c(0,-4,42,u('warm'))+g('translate(0 -6)',fire(),'class="tongue"'):
    p('M-1 -28Q2 -20 8 -14Q13 -9 11 -3L16 -8Q21 5 1 14Q-18 9 -14 -7Q-13 -1 -9 -1Q-12 -8 0 -18Z','#0a111e','#70644e',1.6))+
    p('M-22 12H22L11 22H-11Z',on?'#ad5025':'#3f2a24',brass,1.6)+
    l('M-21 12Q0 18 21 12M-13 23H13M-8 27H8',on?gold:'#88623e',2.8)+diamond(0,17,5,on?pale:'#816148');
}

const tassel=(x,y)=>g('translate('+x+' '+y+')',p('M0 0Q9 10 8 26L2 21L0 29L-4 20L-7 27Q-9 11 0 0','#ea3c24',dark,1.5)+l('M1 5V22M4 9L6 18','#ff9f43',1.7)+c(0,2,4.2,brass));
function treasures() {
  const mirror=g('rotate(28)',
    p('M-5 6H5L7 33Q0 40 -7 33Z','#c13e21',metal,3)+
    l('M-5 17H5M-6 29H6',pale,2)+
    ring(0,-10,26,'#602a24','#2a101d',3)+
    ring(0,-10,23,brass,pale,2)+ring(0,-10,18,u('water'),'#88431e',2)+
    p('M-15 -6Q-14 -26 2 -25Z','#edffe6')+l('M-7 -2L9 -21','#fcffe8',3)+
    many(12,i=>g('translate(0 -10) rotate('+(i*30)+')',c(0,-21,1.6,pale))))+
    diamond(24,-25,13,'#ffffe0');
  const fan=g('rotate(-16)',
    p('M0 22L-39 -9Q-1 -52 39 -9Z',u('paperFan'),dark,3)+
    p('M0 22L-18 -4Q-38 -4 -39 -9Q-1 -53 39 -9L19 -3Z','#ee4926')+
    p('M-32 -3Q-5 -30 32 -5L18 5Q-2 -3 -18 7Z','#ffd485')+
    many(10,i=>g('translate(0 25) rotate('+(-50+i*11.1)+')',l('M0 7V-50',i%2?'#d18734':'#fce19e',2.7)))+
    l('M-38 -8Q1 -51 38 -8',pale,3)+g('translate(7 -14)',blossom(.78,pale,'#b92d25'))+
    ring(0,23,5,metal,rust,2));
  const bell=ring(0,0,18,u('bellGold'),dark,2)+p('M-17 0Q0 13 17 0L16 5Q0 15 -16 5Z','#a45021')+l('M-18 0Q0 13 18 0',pale,2)+
    l('M0 9V17','#64331b',3)+c(0,10,3,dark)+c(-7,-9,3,pale);
  const bells=tassel(1,5)+g('translate(-17 -3) rotate(25)',bell)+g('translate(14 5) rotate(-20)',bell)+
    pair(p('M0 -17Q-36 -38 -20 -11L-4 -9L-17 1Q-1 2 3 -13Z','#fa4f2a','#842334',1.8)+l('M0 -15L-15 -20','#ffac62',2))+
    ring(0,-14,5,metal,pale,1.5);
  const hook=g('rotate(32)',
    l('M1 -20V6C1 29 -28 29 -26 -2L-18 3','#062b42',14)+
    l('M1 -20V6C1 29 -28 29 -26 -2','#a4f1d5',11)+
    l('M-2 -14L-2 8C-2 19 -18 26 -23 9','#379885',5)+
    p('M-32 -2L-21 4L-22 -15Z','#9cf0c9')+
    ring(1,-20,9,'#218e7a','#ccfabe',5)+
    l('M-5 -9H7M-5 -4H7',gold,3.6)+l('M1 -31Q17 -31 23 -10',rust,4)+tassel(22,-11));
  const brush=g('rotate(43)',
    l('M0 -38V6','#3a1620',14)+l('M0 -38V6','#ee5824',10)+l('M-3 -38V6',pale,2)+
    box(-7,-38,14,7,brass)+box(-7,-6,14,12,brass)+
    p('M-6 5C-18 27 4 28 0 41Q18 28 6 5Z',pearl,dark,2)+
    p('M-8 14Q-1 21 9 17Q12 33 0 41Q4 29 -8 14Z','#e73322')+
    l('M0 21L5 30','#fb8f39',2));
  const candle=c(0,-12,42,u('warm'))+p('M-15 -4H15V24Q0 29 -15 24Z','#e43625',dark,2.6)+
    g('translate(0 -19) scale(.7)',fire())+
    p('M-15 -2C-15 -7 12 -9 15 -4V11Q10 14 9 8V0Q1 5 -5 2V15Q-8 21 -11 14V1Z','#ffa739')+
    p('M-30 20Q0 26 30 20Q22 34 0 31Q-22 32 -30 20Z',brass,dark,2.4)+
    l('M-15 33H15',gold,3);
  const knot=g('translate(0 -5)',tassel(0,13)+many(4,i=>g('rotate('+(i*90)+')',
    p('M-15 -3Q-21 -30 0 -30Q18 -29 15 -2L0 12Z','none',dark,10)+
    p('M-15 -3Q-21 -30 0 -30Q18 -29 15 -2L0 12Z','none','#ef4621',7)+
    l('M-15 -9Q-16 -29 0 -28','#ffa149',1.8)))+ring(0,0,11,'#5dbbae',gold,3)+diamond(0,0,7,pale));
  const comb=g('rotate(-28)',many(10,i=>p('M'+(-29+i*6.4)+' -3l2 28l3 -28Z','#ffe29f','#8b3923',1))+
    p('M-34 8L-35 -12Q-1 -38 34 -12V8L20 0H-20Z','#c84e26',dark,3)+
    p('M-33 -7Q0 -28 32 -7L32 0Q0 -11 -33 1Z','#ec972c')+
    g('translate(-6 -12)',blossom(.93,pale,'#8a212c'))+l('M5 -9L19 -11L28 -7',pale,2));
  const kite=g('rotate(-18)',l('M0 16Q14 14 7 28Q1 41 22 30',gold,2.1)+
    p('M0 -36L31 -8L0 27L-31 -8Z','#ffddd3',dark,2)+
    p('M0 -35L31 -8H0L-30 -7L0 26Z','#f24c28')+
    p('M0 -7H30L0 26Z','#169c95')+l('M0 -35V27M-30 -7H30',gold,2)+
    diamond(0,-6,13,pale)+g('translate(14 30) scale(.52)',blossom()));
  const all={mirror,fan,bell:bells,hook,brush,candle,knot,comb,kite};
  return Object.entries(all).map(([id,content])=>'<g id="tool-'+id+'">'+content+'</g>').join('');
}
export function engravings() {
  return grad('back',['#144454','#0c2433','#142838','#0c3842'],'d')+
    grad('indigo',['#334181','#1c1c51','#272258'],'d')+grad('plum',['#782337','#3a1630','#51203d'],'d')+
    grad('lacquer',['#5c3318','#231821','#753319'],'d')+
    grad('lucky',['#037a65','#14987f','#005649'],'d')+grad('bane',['#a31d1c','#db4620','#8c1827'],'d')+
    grad('glass',['#fff6ca .18','#fff9de .03','#ffb052 0','#130e28 .15'],'d')+
    grad('ff',['#ffff95','#ff9a13','#ff5118','#b52319'])+
    grad('water',['#b2f6da','#43b0b6','#145776'],'d')+
    grad('paperFan',['#fff5c3','#e49647','#f69446'])+
    grad('bellGold',['#fff9a8','#ffcb55','#c87323','#ffe37d'],'d')+
    many(4,i=>'<g id="back'+i+'">'+surface(0,i)+'</g>')+
    '<g id="good">'+surface(1)+'</g><g id="bad">'+surface(-1)+'</g>'+
    '<g id="live">'+brazier(true)+'</g><g id="out">'+brazier(false)+'</g>'+
    '<g id="ember">'+fire()+'</g>'+treasures();
}
export const tileFace=(sign,style=0)=>svg('-64 -96 128 196',use(sign===0?'back'+style:sign>0?'good':'bad'),'face');
export const itemArt=key=>svg('-44 -44 88 88',use('tool-'+key),'jewel');
export const light=(on=true)=>svg('-26 -34 52 65',use(on?'live':'out'),'flame');
