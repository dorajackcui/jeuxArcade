import {c,at,pair,path,line,box,oval,dot,spark,text,cut,inside,hatch,stripe,pi,random,cog,
  ink,blue,jade,sea,milk,cream,ochre,gold,red,scarlet,wine,rose,white,slab} from './ink.js';
import {rushHour,telephone,mail,java,pay,stamp,runner,glove,hose,mug,shoe} from './people.js';

// Each opening has an independent skyline, street frontage and curb. The
// arched streets are plotted about a shared horizon at (600,420).
export const stations=['Overtime','Rush Hour','On Hold','Inbox','Coffee Break','Payday','Out of Office','The Exit','Monday'];
export const sizes=[1,1,.84,.705,.58,.475,.386,.31,.24];
const deep='#122532', petrol='#174552', aqua='#62a8a1', sky='#91cec2', sun='#ffdd72';
const tones=[
  null,
  [deep,blue,jade,sea,milk],
  [blue,jade,sea,aqua,cream],
  ['#275260','#367181','#78a4a2',sky,white],
  ['#266c74','#469282','#96bab0','#f7d591',milk],
  ['#854428','#c57234',gold,sun,white],
  ['#884132','#bc5839','#e89556',cream,milk],
  ['#97372d','#d95e32','#faa83e','#ffda6f',white],
  ['#854429','#db6032',gold,sun,milk]
];
const cuts=[
  '',
  'M109 662L129 333Q100 278 181 261L177 199L224 198L224 161L242 162Q259 118 301 137Q332 92 401 128Q447 91 494 122Q537 97 573 120Q632 90 673 126Q708 95 756 115Q816 98 849 145Q921 126 930 174L991 174V210L1039 210V276L1084 300L1098 644Q866 715 600 708Q345 711 109 662Z',
  'M151 653V349L203 319Q231 207 363 166Q590 112 837 166Q989 212 1005 320L1049 348V667L927 687Q614 711 309 692Z',
  'M141 646L166 331L138 289L224 242V214L343 214L393 164L454 164V138L748 138V163L830 166L857 211L982 211V249L1052 283L1033 326L1057 654Q636 745 141 646Z',
  'M118 648L143 279Q140 232 221 226Q255 173 313 194Q325 154 395 176Q439 136 503 165Q571 136 616 169Q685 119 742 169Q798 143 846 190Q911 158 946 219Q1016 195 1057 258L1089 646L834 713L620 716L372 697Z',
  'M145 655V305L211 292Q226 226 305 205L327 168L357 176Q593 62 846 184L857 165L898 210Q969 227 988 294L1056 306V661Q610 742 145 655Z',
  'M122 662L132 353L199 311L198 247L251 250L257 201L315 207L343 156L413 167L448 118L507 139L551 109L624 127L690 104L733 153L822 144L862 192L928 195L954 251L1019 254V315L1072 346L1073 640L814 695Q510 724 122 662Z',
  'M198 667L204 404C216 98 967 95 995 392L1005 663Q613 723 198 667Z'
];
function tower(x,y,w,a,tint,i) {
  const [shadow,mid,body,light,lit]=tint;
  at(x,y,a,()=>{
    const d=.66*w;
    if(i%2===0){
      box(.12*w,-30,.52*w,50,1,mid,shadow,4);
      line('M'+.36*w+' -25v-79',shadow,6);
      dot(.36*w,-104,7,scarlet,shadow,3);
    }
    path('M0 8L'+d+' -14 L'+w+' 10V780H0Z',mid,shadow,5);
    path('M0 8L'+d+' -14V776H0Z',body,shadow,4);
    for(let j=0;j<18;j++){
      const yy=22+36*j;
      for(let k=0;k<3;k++){
        box(w*(.06+k*.2),yy-k*5,w*.11,19,1,random()<.25?lit:shadow);
      }
      box(.78*w,yy,w*.13,21,0,shadow);
    }
    line('M-6 8L'+d+' -14L'+w+' 9',light,6);
    line('M'+d+' -6V681',shadow,4);
  });
}
function skyline(i){
  const t=tones[i],r=random;
  box(0,0,1200,840,8,t[0]);
  // The visible field grows on the later, smaller apertures.
  at(600,409,0,()=>{
    for(let j=0;j<56;j++)at(0,0,(j+.4*i)*pi/28,()=>path('M0 0L-21 -795L32 -795Z',t[1],null));
  });
  for(let k=0;k<138;k++){
    const x=r()*1200,y=r()*420;
    if(k%4===0)spark(x,y,4+r()*9,t[3],4,.19,.25);
    else dot(x,y,r()*2.9,t[3]);
  }
  pair(()=>{
    for(let j=0;j<6;j++)tower(j*73-35,160+r()*173+j*12,90+r()*75,.02+r()*.17,t,j);
    box(0,691,601,149,1,t[1]);
    for(let j=0;j<8;j++){
      const dx=j*14;
      line('M'+dx+' 744L'+(342+dx*.4)+' 500',t[0],6);
    }
  });
  if(i>1) {
    box(12,12,1176,816,5,null,cream,3);
    box(19,19,1162,802,5,null,t[3],2);
    const sz=Math.min(50,42+(i-3)*5);
    text(stations[i].toUpperCase(),600,i===2?32:60,i===2?23:sz,cream,slab,900,7,t[0],8);
    text('THE OVERTIME CO.     /     '+String(i).padStart(2,'0'),600,786,25,milk,slab,800,6);
  }
}

// The paint on successive disconnected floor strips lines up along rays.
// This alignment survives any choice of distance along the centreline.
function road(i){
  const [shade,mid,body,light,lit]=tones[i];
  const X=(u,r)=>600+u*r,Y=r=>420+r;
  function lane(x0,x1,z0,z1,col){
    path('M'+X(x0,z0)+' '+Y(z0)+' L'+X(x1,z0)+' '+Y(z0)+' L'+X(x1,z1)+' '+Y(z1)+' L'+X(x0,z1)+' '+Y(z1)+'Z',col,null);
  }
  lane(-14,14,141,1850,shade);
  for(let y=211,k=0;y<1960;y*=1.173,k++){
    for(let j=-15;j<15;j++){
      lane(j*.23,(j+1)*.23,y,y*1.173+1,(j+k)%2===0?shade:light);
    }
  }
  lane(-.545,.545,100,1890,shade);
  lane(-.524,.524,100,1890,lit);
  lane(-.485,.485,100,1890,i>4?'#e56337':'#c63b2a');
  pair(()=>{
    lane(-.448,-.425,120,1890,gold);
    lane(-1.53,-1.49,120,1890,lit);
    lane(-1.48,-1.39,120,1890,ochre);
    lane(-1.39,-1.34,120,1890,shade);
    for(let j=0;j<10;j++){
      const d=304+j*76;
      dot(600-d*.375,420+d,d*.013,milk);
    }
  });
  for(let y of [292,449,663,1000,1440]){
    at(600,420+y,0,()=>path('M-68 39L0 11L68 39L68 55L0 32L-68 55Z',gold,null),y/315);
  }
}
function arch(i){
  const [shade,mid,body,light,lit]=tones[i],d=cuts[i];
  // Independent masonry and mirrors on the far side of the opening.
  if(i===1||i===4) {
    line(d,shade,54);line(d,body,44);line(d,light,24);line(d,lit,13);
  }else{
    line(d,shade,144);line(d,body,123);
    line(d,mid,98);line(d,shade,76);line(d,light,61);line(d,shade,45);
    c.save(); c.setLineDash([8,26]);line(d,mid,113);c.restore();
    line(d,shade,38);line(d,light,24);line(d,lit,9);
  }
  pair(()=>{
    // Cornices recede into the saw-cut edge.
    if(i>1){
      box(24,298,144,365,10,mid,shade,6);
      for(let k=0;k<5;k++)box(34+k*26,332,12,265,4,k%2?shade:body);
      for(let y of [297,316,604,636])box(11,y,177,19,5,body,shade,5);
      if(i===6||i===7)for(let y of [281,647])cog(148,y,93,15,gold,shade,.11);
    }
  });
  // Keep the vanishing lines uninterrupted across the lower lip.
  c.save();c.beginPath();c.rect(93,623,1014,510);c.clip();
  road(i);
  c.restore();
  line(d,shade,17);
  line(d,lit,6);
  cut(()=>path(d,ink,null));
}

function bracket(x,y,a,word,col,w=223,size=37){
  at(x,y,a,()=>{
    box(-w*.5,-38,w,76,14,col,ink,7);
    box(-w*.5+7,-31,w-14,62,9,null,cream,2);
    text(word,0,3,size,white,slab,900,3,ink,3);
    for(let xx of [14-w/2,w/2-14])dot(xx,0,3.7,cream);
  });
}

function wires(){
  line('M114 223 Q389 411 569 133 M674 124 Q867 318 1072 229 M26 177Q358 306 506 112',ink,8);
  for(let i=0;i<3;i++){
    let x=[274,363,438][i];
    line('M'+x+' 202v98',ink,7);
    dot(x,302,14,cream,ink,5);
  }
  bracket(394,231,-.08,'RING!',red,193,37);
  for(let x of [148,252]) {
    line('M'+x+' 653V496',ink,15);dot(x,496,22,cream,ink,6);
    box(x-21,595,42,86,8,blue,ink,5);
  }
  line('M147 554Q190 623 252 554',ink,9);
}
function post(){
  for(let i=0;i<5;i++){
    at(972,668-i*82,(i%2?.048:-.052),()=>{
      box(-89,-26,190,71,6,cream,ink,6);
      path('M-81 -21 L0 20 L94 -22',milk,ink,3);
      box(51,-13,28,21,0,red);
    });
  }
  bracket(882,211,.13,'RE:',jade,147,42);
  line('M397 144 Q529 248 796 151',blue,7);
  for(let x of [422,523,656,749]){
    at(x,x===422?162:x===749?169:193,(596-x)*.001,()=>{
      box(-38,-7,76,46,2,milk,ink,4);
      path('M-36 -5L0 23L36 -6',white,ink,3);
      box(20,-2,11,11,0,scarlet);
    });
  }
}
function beans(){
  for(let i=0;i<12;i++) {
    const x=120+i*80, y=138+16*Math.cos(i*.7);
    at(x,y,0,()=>{
      path('M-33 -97H33L40 68Q4 119 -40 68Z',i%2?red:milk,ink,4);
      line('M-35 56H35',i%2?gold:ochre,4);
    });
  }
  path('M122 608V360 Q125 319 156 300 V264H297V301Q342 304 348 358V615Z',jade,ink,9);
  box(96,596,284,102,22,blue,ink,7);
  box(112,362,252,175,15,cream,ink,8);
  oval(232,390,47,30,gold,ink,5);
  line('M232 390L248 368 M231 539V573H308',ink,14);
  text('DECAF',233,473,43,ink,slab);
  dot(231,630,22,scarlet,ink,5);
  line('M254 296V201',ink,14);
  bracket(240,278,-.1,'$ 9.99',wine,225);
}
function coins(){
  at(944,613,-.09,()=>{
    for(let j=0;j<11;j++){
      at((j%3)*13,61-j*33,j%2?-.025:.025,()=>{
        box(-114,-26,222,32,9,ochre,ink,6);
        for(let x=-102;x<98;x+=18)line('M'+x+' -13v16',ink,3);
        oval(-3,-23,112,15,gold,ink,4);
      });
    }
  });
  bracket(943,243,.08,'TAX',wine,198,50);
  pair(()=>{for(let j=0;j<4;j++)dot(340+70*j,148-12*j,10,milk,ink,4);});
  dot(600,147,62,gold,ink,6);
  dot(600,147,51,ochre,cream,5);text('$',600,151,67,milk,slab);
}
function mill(){
  at(152,330,.11,()=>cog(0,0,135,15,gold,blue));
  at(260,491,.11,()=>cog(0,0,97,11,cream,blue));
  at(140,667,.11,()=>cog(0,0,129,13,red,blue));
  line('M600 104 v85 M460 133v45M740 139v39',ink,12);
  bracket(600,190,0,'APPLY AGAIN',blue,395,39);
}
function gate(){
  pair(()=>{
    line('M351 185V302',ink,11);
    box(210,538,72,128,9,red,ink,7);
    box(193,523,106,36,8,gold,ink,7);
    line('M247 527V393',ink,19);
    dot(247,389,41,milk,ink,7);
    spark(247,389,29,scarlet,5,.44);
    hose('M160 519Q355 528 323 372',25);
    glove(322,381,-.34,.89,'point');
  });
  box(367,154,466,150,22,red,ink,10);
  box(382,168,436,122,15,ink,cream,5);
  text('EXIT',600,235,112,white,slab,900,15);
  for(let x of [403,797])dot(x,232,9,gold);
}
const props=[null,null,wires,post,beans,coins,mill,gate];
const cast=[null,rushHour,telephone,mail,java,pay,stamp,null];
export function street(i){
  skyline(i);
  at(600,420,0,()=>{
    c.translate(-600,-420);
    road(i);
    arch(i);
    props[i]?.();
    cast[i]?.();
  },sizes[i]);
}

function sunburst(){
  box(0,0,1200,840,9,sun);
  at(600,419,0,()=>{
    for(let j=0;j<44;j++)at(0,0,j*pi/22,()=>path('M0 0 L-38 -836 H45Z','#ffa04b',null));
    dot(0,0,102,cream);dot(0,0,66,white);
  });
  pair(()=>{
    for(let j=0;j<7;j++){
      tower(j*75-18,202+(j%3)*52+j*25,85,.08,tones[8],j);
    }
  });
  for(let i=0;i<80;i++){
    const x=random()*1200,y=random()*520;
    spark(x,y,4+random()*12,milk,4,.26,.18);
  }
}
export function monday(){
  sunburst();
  at(600,420,0,()=>{
    c.translate(-600,-420);
    road(8);
    // A second punch clock waits at the end of the trip.
    for(let j=0;j<34;j++)at(600,427,j*pi/17,()=>path('M0 0 L-26 -472 H25Z','#ffd065',null));
    dot(600,417,293,null,ochre,5);
    dot(600,417,288,null,white,8);
    dot(600,417,229,white);
    pair(()=>{
      hose('M487 491 C346 628 264 472 315 383',31);
      glove(313,395,-1.29,.97,'open',-1);
      hose('M525 586 Q478 602 501 685',29);
      shoe(492,685,0,.97,-1);
    });
    box(418,244,364,354,42,wine,ink,10);box(418,222,364,352,42,red,ink,10);
    box(441,243,318,302,31,cream,ink,6);
    box(462,264,276,190,60,milk,ochre,4);
    mug(600,353,1.45,true);
    box(479,466,242,65,8,ink,ink,3);
    text('09:00',600,504,57,gold,'monospace',900,4);
    box(460,208,280,23,8,ink);
    path('M474 215V58H694L726 82V215Z',milk,ink,6);
    line('M490 85H691M490 158H710',ochre,3);
    text('MONDAY',600,124,44,ink,slab,900,2);
    text('WELCOME BACK',600,187,23,red,slab,900,2);
  },.25);
}
