import {$,show,store} from './dom.js';
import {icon,tool} from './icons.js';

export const notes=[
  {
    title:'桥的这一头',from:'莉娜',to:'外婆',place:0,view:'postLT',icon:'chapel',color:'#a34e37',
    location:'Lauterbrunnen',date:'7 月 16 日　清晨',
    lines:['外婆，','我把你画的那座桥找到了。站在第三根栏杆旁，能从钟楼和瀑布中间，看见那么小的一块雪。','今天钟敲了六下。我数到第四下就跑了，怕赶不上车。你在山上听得见吗？']
  },
  {
    title:'货架上的花',from:'早班索道员',to:'晚班',place:1,view:'lowerLift',icon:'lift',color:'#527366',
    location:'Talstation',date:'7 月 16 日　交班簿',
    lines:['最靠门的那只木箱里装的是花。收件的姑娘说，花在半路上看一次山谷，就能开得久一点。','我把箱子挪到了外边。今天风小，过一号塔的时候，连花头都没晃。']
  },
  {
    title:'一杯凉了的咖啡',from:'列车长',to:'山下的弟弟',place:2,view:'terraceGr',icon:'train',color:'#4b6c79',
    location:'Grütschalp',date:'7 月 16 日　车票背面',
    lines:['你上次坐过的那张桌子，今天又空着。只要把杯子放在窗沿上，索道一到，咖啡就起一圈涟漪。','我想数清一早上能来几趟。等到第四趟，轮到我发车了。']
  },
  {
    title:'两次遇见一条溪',from:'红帽子和妈妈',to:'爸爸',place:3,view:'counterstream',icon:'brook',color:'#3e747c',
    location:'Staubbach',date:'7 月 16 日　明信片',
    lines:['爸爸，','早上在桥头，你让我猜瀑布从哪儿来。刚刚车过铁桥，我低头看见了一条很窄很窄的小溪。','要是这时候放一只纸船下去，你在山下帮我接住它吧。']
  },
  {
    title:'等两辆车',from:'露台的阿诺',to:'常坐靠栏那桌的客人',place:4,view:'folding',icon:'parasol',color:'#ae5438',
    location:'Winteregg',date:'7 月 16 日　午间',
    lines:['你猜，今天是谁先到？往米伦的车，往山林的车，还是雨？','我慢了一步，第一把伞收起来的时候，两辆车都在窗下。雨珠一颗一颗，从红布滚到白布上。','下次来，还是给你留这张桌子。']
  },
  {
    title:'写在信封背面',from:'外婆',to:'莉娜',place:6,view:'letter',icon:'envelope',color:'#835571',
    location:'Pension Erika',date:'7 月 16 日　傍晚',
    lines:['莉娜，','这里听不到山下的钟。可是每次起风，露台的两只花盆就轻轻碰在一起。','我拿你那把旧尺子，把它们挪近了一点。今天早上，也正好响了六下。']
  },
  {
    title:'明早再寄',from:'米伦的邮递员',to:'第一班下山的车',place:7,view:'alongside',icon:'mountains',color:'#426353',
    location:'Mürren',date:'7 月 16 日　灯下',
    lines:['最后一封回信还放在口袋里。我走到黄路牌下面，花猫跟了两步，就去找戴红帽子的孩子了。','要是明早我来得早，麻烦等一等。我想在桥头站一会儿，听完六声钟。']
  }
];
function postmark(note){
  return `<div class="postage" aria-hidden="true" style="--dye:${note.color}">
    <div class="printed">${icon(note.icon)}<small>HELVETIA</small></div>
    <svg viewBox="0 0 132 62" fill="none" stroke="currentColor" stroke-width="1.25">
      <g transform="translate(35 30) rotate(-11)">
        <circle r="26"/><circle r="23"/>
        <path d="M-21 8H21m-42-16H21M-12 15l5-3 3 5 8-7 9 6m-23-30h20"/>
        <text text-anchor="middle" stroke="none" fill="currentColor" y="3" style="font:10px Georgia,serif">16 · VII</text>
      </g>
      <path d="M62 22q10-6 20-1t18 0 18 1M62 28q10-6 20-1t18 0 18 1M62 34q10-6 20-1t18 0 18 1"/>
    </svg>
    </div>`;
}
export function correspondence(p,ui){
  const {state:s}=p,root=$('mail');
  let index=0,paused=false,back;
  const marks=store.read('notes',[]);
  const read=new Set(Array.isArray(marks)?marks.filter(i=>Number.isInteger(i)&&notes[i]):[]);
  function present(){
    const n=notes[index];
    const before=index>0?tool('letter-','left','上一封'):'';
    const after=index+1<notes.length?tool('letter+','right','下一封'):'';
    root.innerHTML=`<article role="dialog" aria-modal="true" aria-labelledby="letterTitle">
      <div class="paper">
        <div class="posthead"><div><small>${n.date}</small><h2 id="letterTitle">${n.title}</h2></div>${postmark(n)}</div>
        <div class="writing">${n.lines.map(x=>'<p>'+x+'</p>').join('')}</div>
        <footer><span>${n.location}</span><em>${n.from}</em></footer>
      </div>
      <div class="paperbar"><span>${before}<small>${index+1} / ${notes.length}</small>${after}</span>
        <button data-act="gotoLetter">${icon('pin')}去信里的地方</button>
        ${tool('fold','close','收起信笺')}
      </div></article>`;
    show(root);read.add(index);store.write('notes',[...read]);
    if(ui.keyboard)root.querySelector('[data-act="fold"]').focus({preventScroll:true});
    ui.draw();
  }
  function open(i){
    if(!ui.modal){
      paused=s.paused;back=document.activeElement;
      p.pause(true);ui.modal=true;
    }
    index=i;present();
  }
  function close(){
    if(!ui.modal)return;
    ui.modal=false;show(root,false);p.pause(paused);ui.activity();ui.draw();
    if(ui.keyboard)(back?.isConnected?back:$('land')).focus({preventScroll:true});
  }
  ui.dismiss=close;
  root.addEventListener('click',e=>{if(e.target===root)close();});
  ui.sections.letters=['沿途信笺','bottom',()=>notes.map((n,i)=>
    '<button data-act="mail" data-id="'+i+'" class="wide major postrow" style="--dye:'+n.color+'">'+
    icon(n.icon)+'<span class="item">'+n.title+'<small>'+n.from+'　致　'+n.to+'</small></span>'+
    '<small>'+(read.has(i)?'已读':String(i+1).padStart(2,'0'))+'</small></button>').join('')];
  Object.assign(ui.handlers,{
    mail:i=>open(+i),
    'letter-':()=>open(Math.max(0,index-1)),
    'letter+':()=>open(Math.min(notes.length-1,index+1)),
    fold:close,
    gotoLetter(){
      close();
      const n=notes[index];
      p.visit(n.place,n.view);
      if(index===4)p.environment({weather:'rain'});
      else if(index===6)p.environment({hour:19.53});
      if(s.paused)p.pause(false);
    }
  });
}
