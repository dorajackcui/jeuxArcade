import { path as p, line as l, group as g, pair, many, disc as c, box, use, grad, paint as u, svg, diamond, blossom, rand, golden } from './drawing.js';
import { foxArt } from './fox.js';
import { engravings } from './tokens.js';

function hills(seed,color,level,span,haze=false){
  const r=rand(seed);
  let d='M-940 540';
  for(let x=-940;x<=970;){
    const y=Math.round(level+(r()-.5)*span);
    const w=Math.ceil(r()*120+20);
    d+='L'+x+' '+y+'l'+(w*.42).toFixed(1)+' '+Math.round(r()*16-4)+'l'+Math.round(r()*19+2)+' '+Math.round(r()*20);
    x+=w;
  }
  return p(d+'V540Z',color,'none',0,haze?'opacity=".78"':'');
}
function cloud() {
  return p('M-157 11Q-98 4 -91 4Q-83 -7 -72 0Q-56 -14 -49 -4Q-40 -26 -23 -12Q-2 -53 30 -22Q54 -34 65 -6Q88 -13 92 0Q103 -1 112 4L195 9Z','#83c7bc')+
    p('M-123 4L-80 1Q-71 -10 -57 -4Q-44 -29 -27 -16Q6 -62 29 -25Q61 -30 69 -8Q88 -10 96 3Q74 -8 65 -5Q57 -23 30 -19Q10 -51 -16 -28Q-2 -30 -2 -21Q-27 -24 -25 -10Q-53 -20 -49 -1Q-65 -6 -62 2Z','#cae0b9')+
    l('M-77 17H78M28 22H130M-220 12H-131','#e0d599',1.8);
}
function pagoda(){
  const roof=t=>g('translate(0 '+t+')',
    p('M-60 24Q-19 20 -3 0H3Q23 17 60 24L53 19Q68 23 69 17Q72 26 33 30V38H31V31H-31V38H-33V30Q-69 26 -69 17Q-64 26 -53 18Z','#0c273a')+
    box(-25,30,50,20,'#102738')+many(8,i=>box(-21+i*5.7,32,2.5,8,i%3?'#ffc476':'#87363b')));
  return l('M0 -22V21','#102838',3)+c(0,-10,4,'#192938')+
    g('scale(.7)',roof(0))+g('translate(0 25) scale(.87)',roof(0))+roof(55)+box(-27,84,54,60,'#0c2433');
}
function night() {
  const r=rand(501);
  const stars=many(132,i=>{
    const x=Math.floor(r()*1800)-900,y=r()*240;
    return i%10?c(x,y,.55+r()*1.1,'#ffe8ad','opacity="'+(.2+r()*.8)+'"'):diamond(x,y,r()*3.5+2,'#ffeca0');
  });
  const lanterns=many(135,()=>{const x=r()*1600-800;return c(x,341-Math.abs(x)*.05+r()*26,r()*1.7+.55,'#ffb157')});
  const cranes=many(7,i=>g('translate('+(272+i*23)+' '+(99+i*6+Math.sin(i*2.2)*17)+') rotate('+(i*7-18)+') scale('+(1.2-i*.09)+')',p('M-14 -7Q-6 -9 0 0Q5 -9 16 -5Q9 -6 0 4Q-8 -6 -14 -7','#102132')));
  const trees=many(56,i=>{
    const x=r()*620+200;
    const length=r()*.82+.23;
    return g('translate('+x+' '+(388-x*.05)+') scale('+length+')',p('M0 -111L-10 -67L-6 -67L-17 -35L-10 -39L-23 -6H23L10 -39L17 -35L6 -67L10 -67Z','#081b2b'));
  });
  return svg('-800 0 1600 436',
    '<defs>'+grad('sky',['#030e21','#132d48','#126076','#50a69c','#f6b978','#803934'])+
    '<g id="haze">'+cloud()+'</g></defs>'+
    box(-810,0,1620,450,u('sky'))+stars+
    '<g class="mist">'+g('translate(-322 120) scale(.86 .68)',use('haze'))+
    g('translate(202 197) scale(1.58 .8)',use('haze'))+
    g('translate(602 118) scale(1.32 .8)',use('haze'))+
    g('translate(-598 161) scale(1.08 .63)',use('haze'))+'</g>'+cranes+
    hills(35,'#317581',228,105,true)+hills(83,'#205467',268,130,true)+
    g('translate(-414 177) scale(.97)',pagoda())+
    g('translate(488 246) scale(.68)',pagoda())+
    hills(91,'#123346',320,130)+
    l('M-639 298H-412M-584 307H-267M368 286H488M272 298H531','#7aa09a',1.2)+lanterns+
    pair(trees)+hills(175,'#091b2a',373,72),'night','none');
}

function moon(){
  const r=rand(272);
  return svg('-286 -286 572 572','<defs>'+
    grad('moonSilk',['#ffedbf','#fff0b5','#f9c76d','#ee8e40'])+
    grad('radiance',['#faaa4b .63','#ffa343 .68','#ffac46 .38','#ff961c 0'],'r')+
    '<clipPath id="lunation">'+c(0,0,165,'#fff')+'</clipPath></defs>'+
    c(0,0,286,u('radiance'))+c(0,0,185,'none','stroke="#fcd677" stroke-opacity=".65" stroke-width="1.2"')+
    c(0,0,173,'none','stroke="#ffec99" stroke-width="2"')+
    c(0,0,165,u('moonSilk'),'stroke="#ffffbf" stroke-width="3"')+
    '<g clip-path="url(#lunation)">'+many(82,()=>box(-190+r()*330,r()*326-165,8+r()*112,r()*3,'#ffffd7','opacity=".27"'))+'</g>'+
    many(24,i=>g('rotate('+i*15+')',diamond(0,184,i%3?4.8:10,'#fff29d'))),'moon');
}
function lamp() {
  const shade=p('M-27 -57C-64 -51 -64 42 -31 55Q0 63 31 55C64 42 64 -51 27 -57Z',u('paperRed'),'#641e22',4);
  return '<g class="sway">'+l('M0 -312V-64','#130f1b',6)+l('M2 -310V-64','#d27634',1.4)+
    c(0,0,158,u('warm'))+c(0,0,111,u('flare'))+
    l('M0 58V96','#dd3020',4)+c(0,80,7,u('metal'))+
    p('M-4 91Q-5 111 -11 144L-3 142L-1 153L2 136L4 145L10 141L5 91Z','#db3523')+
    l('M3 93L6 133M-2 91L-5 138','#ffa834',1.8)+box(-6,89,12,6,'#ffbf47')+
    shade+many(9,i=>{
      const y=(i-4)*10,x=54-Math.pow(i-4,2)*.59;
      return l('M-'+x+' '+y+' q'+x+' 9 '+2*x+' 0','#a7351b',1.8,'opacity=".61"');
    })+pair(l('M22 -53C39 -37 39 43 22 56M9 -54C16 -43 16 44 9 54','#8b211a',1.5,'opacity=".56"'))+
    box(-30,-65,60,11,'#2b1120','rx="4"')+box(-30,54,60,11,'#2b1120','rx="4"')+
    l('M-28 -60H28M-28 59H28','#c78232',3)+c(0,0,71,u('warm'))+
    g('translate(0 3)',blossom(1.65,'#8b2a20','#c84217'))+'</g>';
}

function leaf(color) {
  return p('M0 0L-14 -4L-8 -7L-23 -20L-7 -16L-3 -10L-6 -22L0 -36L4 -23L3 -8L14 -19L22 -20L14 -6L9 -6L14 -4Z',color)+
    l('M0 4L0 -26M0 -3L-12 -13M0 -3L12 -13','#fca948',.88,'opacity=".7"');
}
function bough(seed) {
  const r=rand(seed);
  const branch=p('M-28 -12L45 9L96 51L208 54L267 25L382 17L293 32L235 54L290 64L323 87L354 91L315 96L280 72L212 66L172 70L209 108L250 130L281 122L246 138L202 116L140 71L88 79L22 61L75 118L151 137L89 133L118 176L155 187L110 185L49 131L-20 118Z','#0e101d');
  return branch+many(212,i=>{
    const b=i%4, base=[[128,137],[303,48],[88,46],[226,88]][b];
    const x=base[0]+(r()-.5)*180,y=base[1]+(r()-.5)*106;
    const tone=['#200f1b','#401322','#912123','#ab2620','#e34720','#e56820'][Math.floor(r()*r()*5.99)];
    return g('translate('+Math.round(x)+' '+Math.round(y)+') rotate('+Math.round(r()*330)+') scale('+(r()*.74+.35).toFixed(2)+')',leaf(tone));
  });
}
export function canopy(){
  const side=(flip,seed)=>svg('0 0 430 482',
    '<g class="branch">'+bough(seed)+'</g>'+
    g('translate(184 178) scale(.58)',use('hangingLamp'))+
    g('translate(62 234) scale(1.09)',use('hangingLamp'))+
    g('translate(292 74) scale(.38)',use('hangingLamp'))+
    g('translate(10 -20) rotate(12) scale(.7)',use('maple')),'bough '+flip);
  return '<div class="sky">'+night()+moon()+side('left',34)+side('right',606)+'</div>';
}

function board() {
  const r=rand(416);
  const wood=many(420,i=>{
    const x=Math.round(r()*2000)-1050,y=Math.round(r()*560),w=Math.round(r()*450);
    return l('M'+x+' '+y+'q'+Math.round(w*.5)+' '+Math.round(r()*7-3.5)+' '+w+' 0',i%3?'#030914':'#ff813d',r()*1.4+.3,'opacity="'+(r()*.18).toFixed(2)+'"');
  });
  const slats=many(6,i=>l('M-960 '+(i*114+18)+'H960','#1d1019',4)+l('M-960 '+(i*114+22)+'H960','#ffb644',1,'opacity=".35"'));
  const inlay=p('M-599 30Q-596 62 -640 67L-757 465Q-680 473 -688 514H688Q680 473 757 465L640 67Q596 62 599 30Z',u('felt'),'#241323',13);
  const border=p('M-591 37Q-591 65 -632 72L-743 458Q-684 466 -679 505H679Q684 466 743 458L632 72Q591 65 591 37Z','none','#cf8c48',2.2);
  const needle=p('M-556 47H556Q565 81 616 82L719 451Q662 478 660 495H-660Q-662 478 -719 451L-616 82Q-565 81 -556 47Z','none','#bd8847',1.1);
  const outline=l('M-940 5H940M-940 14H940M-940 534H940','#cf8641',2);
  const moonDial=g('translate(0 258) scale(1 .79)',
    c(0,0,250,'none','stroke="#bb8853"')+
    c(0,0,241,'none','stroke="#dfa755" stroke-dasharray="2 8" stroke-width="6"')+
    c(0,0,227,'none','stroke="#b99449" stroke-width="2"')+
    many(8,i=>g('rotate('+(45*i)+')',p('M0 -206C-42 -211 -81 -180 -60 -151Q-29 -124 0 -151Q29 -124 60 -151C81 -180 42 -211 0 -206Z','none','#cca362',1.35)+diamond(0,-200,10,'#cca362')))+
    c(0,0,149,'none','stroke="#da9852" stroke-width="3"')+blossom(12,'#c88d42','none'),'opacity=".21"');
  const leaves=many(32,i=>{
    const x=635+r()*162, y=58+r()*490;
    return g('translate('+(i%2?-x:x)+' '+y+') rotate('+Math.floor(r()*348)+') scale('+(r()*.8+.32).toFixed(2)+')',leaf(i%3?'#a13820':'#e0752c'));
  });
  return svg('-800 0 1600 560','<defs>'+grad('wood',['#25131b','#703125','#381d21','#642a21','#21141d'],'h')+
    grad('felt',['#174446','#0d353b','#0b222d','#101927'],'r')+
    grad('falloff',['#100911 0','#100911 .02','#0a0714 .75'],'r')+'</defs>'+
    box(-810,0,1620,570,u('wood'))+wood+slats+outline+inlay+border+needle+
    p('M-593 39Q-585 65 -628 70L-737 457Q-675 465 -677 502H677Q675 465 737 457L628 70Q585 65 593 39Z',u('wave'),'none',0,'opacity=".037"')+
    moonDial+pair(g('translate(631 390) scale(.95)',cloud(),'opacity=".14"')+
    g('translate(584 113) rotate(-12)',blossom(2.1,'#b78242','none'),'opacity=".45"'))+
    leaves+box(-810,0,1620,560,u('falloff'))+
    pair(g('translate(736 56) scale(1 .68)',c(0,0,186,u('warm')))),'board-silk','none');
}
export function landscape() {
  const defs=golden()+grad('paperRed',['#93101e','#ef3018','#ff9837','#ff6b22','#a91f1c'],'h')+
    '<g id="hangingLamp">'+lamp()+'</g><g id="maple">'+leaf('#ef7025')+'</g>'+engravings();
  return svg('0 0 1 1','<defs>'+defs+'</defs>','library')+
    canopy()+'<div class="dealer">'+foxArt()+'</div><div class="oak">'+board()+'</div>'+
    '<div class="dust"></div><div class="vignette"></div>';
}
// Scattered paper fibres use an independent seed and never sample gameplay.
export function stipple(el) {
  const w=228,h=191,r=rand(3871);
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d');
  if(!ctx)return;
  const im=ctx.createImageData(w,h);
  for(let i=0;i<im.data.length;i+=4) {
    const v=r()*240;
    im.data[i]=im.data[i+1]=im.data[i+2]=v;
    im.data[i+3]=195;
  }
  ctx.putImageData(im,0,0);
  el.style.setProperty('--grain','url('+c.toDataURL()+')');
}
