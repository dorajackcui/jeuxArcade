import { $, drawCards, showTally, clearTally, cardArt } from './display.js';
import { observe, positions } from './game.js';
import { powerOf, tools } from './items.js';
import { itemArt } from './tokens.js';
import { svg, diamond } from './drawing.js';

const center=el=>{
  const b=el.getBoundingClientRect();
  return {x:b.x+b.width/2,y:b.y+b.height/2};
};
const at=(x,y,rest='')=>'translate('+x+'px,'+y+'px) '+rest;
const face=(el,sign,style)=>{el.querySelector('.carving').outerHTML=cardArt(sign,style);};
const card=id=>[...$('cards').children].find(el=>el.dataset.card===id);
const rects=()=>new Map([...$('cards').children].map(el=>[el.dataset.card,center(el)]));
const later=ms=>new Promise(ok=>setTimeout(ok,ms));
const awaitVisible=async()=>{
  if(document.hidden)await new Promise(done=>{
    const resume=()=>{if(!document.hidden){document.removeEventListener('visibilitychange',resume);done();}};
    document.addEventListener('visibilitychange',resume);
  });
};
export function performances({prefs,audio,burst,style,say,markSeen}){
  const app=$('app');
  let fast=false;
  const beat=ms=>fast?Promise.resolve():later(Math.round(ms/prefs.speed));
  const active=new Set();
  const anim=(el,keys,ms,opts={})=>{
    if(fast||prefs.reduce||!el)return Promise.resolve();
    const a=el.animate(keys,{duration:ms/prefs.speed,easing:'cubic-bezier(.2,.72,.29,1)',...opts});
    active.add(a);
    return a.finished.catch(()=>{}).finally(()=>active.delete(a));
  };
  const flash=(el,good=true)=>anim(el,[
    {filter:'brightness(1.1)'},{filter:'brightness(1.8) drop-shadow(0 0 18px '+(good?'#ffd056':'#ff3825')+')'},
    {filter:'brightness(1)'}],410);
  function ghost(cls,body,x,y,width) {
    const el=document.createElement('i');
    el.className='wisp '+cls;el.innerHTML=body;
    Object.assign(el.style,{left:x+'px',top:y+'px',width:width+'px'});
    $('effects').append(el);
    return el;
  }
  let next=null;
  function shorten(){if(next)next();}
  function remember(){
    if(fast)return Promise.resolve();
    // Even fast play gets time to read the composition. The clock only
    // runs in a visible tab and no copy of the total survives on screen.
    return new Promise(resolve=>{
      let start=performance.now(),left=prefs.reduce?3000:2350,timer;
      const done=()=>{
        clearTimeout(timer);next=null;
        document.removeEventListener('visibilitychange',update);
        resolve();
      };
      const update=()=>{
        clearTimeout(timer);
        if(document.hidden)left-=performance.now()-start;
        else{start=performance.now();timer=setTimeout(done,Math.max(0,left));}
      };
      next=done;
      document.addEventListener('visibilitychange',update);
      if(!document.hidden)update();
    });
  }
  async function flip(el,sign){
    const body=el.querySelector('.carving');
    await anim(body,[{transform:'rotateY(0)'},{transform:'rotateY(90deg)'}],130,{easing:'ease-in'});
    face(el,sign,style());
    await anim(el.querySelector('.carving'),[{transform:'rotateY(-90deg)'},{transform:'rotateY(0)'}],155);
  }
  async function deal(state) {
    if(state.mode==='puzzle')return;
    await awaitVisible();
    app.dataset.dealing='show';
    const tiles=[...$('cards').children];
    const size=tiles.length, tally=state.last;
    const batch=Array.from({length:size},(_,i)=>i<tally.green?1:-1);
    const middle=center($('cards'));
    const width=tiles[0].offsetWidth;
    const coords=tiles.map(t=>center(t));
    for(const [i,t] of tiles.entries()){
      t.classList.add('counting');face(t,batch[i],style());
      t.setAttribute('aria-label',batch[i]>0?'吉牌':'凶牌');
    }
    if(state.deal===1){
      for(const side of [0,1]){
        const nodes=[...$(side?'rival':'own').children];
        nodes.forEach((el,i)=>{
          if(!state.carry[side].includes(el.dataset.key)){
            anim(el,[{opacity:0,transform:'scale(.2) translateY(-120%) rotate(-72deg)'},{opacity:1,transform:'scale(1.2) rotate(7deg)'},{transform:'none'}],480,{delay:i*85/prefs.speed,fill:'backwards'});
          }else flash(el);
        });
      }
    }
    audio.play('deal',.78,.99);
    await Promise.all(tiles.map((el,i)=>anim(el,[
      {transform:at(middle.x-coords[i].x,-width*.4,'scale(.78) rotate(-9deg)'),opacity:0},
      {transform:at(0,-4,'scale(1.03) rotate(0)'),opacity:1,offset:.79},{transform:'none'}
    ],425,{delay:i*44/prefs.speed,fill:'backwards'})));
    markSeen();
    showTally(state);
    say('吉牌'+tally.green+'张，凶牌'+tally.red+'张');
    await remember();
    clearTally();say('');
    app.dataset.dealing='mix';
    audio.play('deal',.69,1.27);
    await Promise.all(tiles.map(async(el,i)=>{
      el.setAttribute('aria-label','暗牌');
      await flip(el,0);
      el.classList.remove('counting');
    }));
    // Into the stack in viewing order. Split the face-down halves twice,
    // interleave, cut, then fan out independently of the actual layout.
    const step=tiles.map((el,i)=>at(middle.x-coords[i].x,-1.7*i,'rotate('+((i-2)*.8)+'deg)'));
    tiles.forEach((el,i)=>{el.style.transform=step[i];});
    await Promise.all(tiles.map((el,i)=>anim(el,[{transform:'none'},{transform:step[i]}],280)));
    for(let j=0;j<2;j++){
      audio.play('knock',.35,1.36+j*.15);audio.play('deal',.6,1.1-j*.13);
      await Promise.all(tiles.map((el,i)=>{
        const dir=(i+j)%2?1:-1;
        const dx=middle.x-coords[i].x;
        el.style.zIndex=String(1+(i*3+j)%size);
        return anim(el,[
          {transform:step[i]},{transform:at(dx+dir*width*.72,(dir>0?-1:.15)*width*.26,'rotate('+dir*12+'deg)'),offset:.43},
          {transform:at(dx-dir*width*.065,(i-size)*2,'rotate('+dir*-3+'deg)'),offset:.86},{transform:step[i]}
        ],315,{easing:'ease-in-out'});
      }));
    }
    app.dataset.dealing='spread';
    audio.play('deal',.86,1.08);
    await Promise.all(tiles.map((el,i)=>{
      el.style.zIndex='';el.style.transform='';
      return anim(el,[{transform:step[i]},{transform:at(0,-4,'rotate(1deg)'),offset:.8},{transform:'none'}],
        325,{delay:i*30/prefs.speed,fill:'backwards'});
    }));
    audio.play('tap');
    await Promise.all(tiles.map((el,i)=>state.tiles[i].open?flip(el,state.tiles[i].sign):null));
    delete app.dataset.dealing;
    await beat(110);
  }

  async function item(state,move) {
    const key=powerOf(move);
    if(!key)return;
    const el=$(state.turn?'rival':'own').querySelector('[data-key="'+key+'"]');
    if(!el)return;
    const i=positions(state.tiles,move)[0];
    const first=$('cards').children[i],from=center(el),to=key==='bell'||key==='kite'?center($('cards')):center(first);
    el.classList.add('aim');
    say((state.turn?'狐狸':'你')+'用'+tools[key].name);
    audio.play('charm',.64,key==='mirror'?1.22:.94);
    const token=ghost('fly-token',itemArt(key),from.x,from.y,Math.min(first.offsetWidth*1.1,104));
    const dx=to.x-from.x,dy=to.y-from.y;
    const twist=key==='fan'?-105:key==='brush'?60:28;
    await anim(token,[{transform:'scale(.64)',opacity:0},{transform:at(dx*.6,dy*.55-42,'rotate('+twist+'deg) scale(1.22)'),opacity:1,offset:.48},
      {transform:at(dx,dy,'scale(1.13) rotate(-10deg)')},{transform:at(dx,dy,'scale(1) rotate(0deg)')}],430);
    token.style.transform=at(dx,dy);
    burst(first);
    await beat(140);
    await anim(token,[{opacity:1},{opacity:0,transform:at(dx,dy,'scale(1.52) rotate('+(-twist)+'deg)')}],165);
    token.remove();el.classList.remove('aim');el.style.visibility='hidden';
  }
  async function rearrange(state,ui,arc=false){
    const old=rects();
    drawCards(state,{...ui,free:false});
    const after=rects();
    const len=$('cards').offsetWidth;
    await Promise.all([...$('cards').children].map(el=>{
      const id=el.dataset.card;
      if(!old.has(id))return;
      const dx=old.get(id).x-after.get(id).x;
      const lift=arc&&Math.abs(dx)>len*.24;
      if(lift)el.style.zIndex=6;
      const extra=lift?[{transform:at(dx*.52,-el.offsetHeight*.48,'scale(1.14) rotate('+Math.sign(dx)*-13+'deg)'),offset:.52}]:[];
      return anim(el,[{transform:at(dx,0)},...extra,{transform:'none'}],arc?470:245,{easing:'cubic-bezier(.45,.03,.2,1)'});
    }));
  }
  async function toolAction(before,after,ui){
    const e=after.last;
    if(e.type==='mirror'||e.type==='kite'){
      const v=observe(after,0);
      const indices=positions(before.tiles,e);
      await Promise.all(indices.map(i=>{
        const el=$('cards').children[i];
        if(!v.cards[i])return anim(el,[{transform:'none'},{transform:'perspective(400px) rotateX(-36deg) translateY(-9%)'},{transform:'none'}],500);
        return flip(el,v.cards[i]);
      }));
      await beat(210);return;
    }
    audio.play('deal',.76,1.13);
    await rearrange(after,ui,true);
  }

  async function draw(before,after,ui){
    const e=after.last;
    const target=$(e.target?'spirit':'human');
    const pile=e.ids.map(card);
    const shift=center($('cards'));
    const dir=e.target?-1:1;
    const edge=target.querySelectorAll('.wick')[Math.max(0,Math.min(5,before.lamps[e.target]+(e.delta<0?-1:0)))];
    const receiver=center(e.delta?edge:target);
    const starts=pile.map(center);
    const floats=starts.map((f,i)=>{
      const el=pile[i];
      el.style.opacity='.08';el.style.transition='none';
      const sign=observe(before,0).cards[before.tiles.findIndex(t=>t.id===el.dataset.card)];
      return ghost('pick',cardArt(sign,style()),f.x,f.y,el.offsetWidth);
    });
    const width=pile[0].offsetWidth;
    const centerX=i=>shift.x+(i-(pile.length-1)/2)*width*.66;
    audio.play('deal',.82,1.12);
    await Promise.all(floats.map(async(node,i)=>{
      const dx=centerX(i)-starts[i].x;
      const mid=at(dx,0,'scale(1.17)');
      node.style.transform=mid;
      await Promise.all([anim(node,[
        {transform:'scale(1)'},{transform:at(dx*.42,dir*16,'rotate('+Math.sign(dx)*7+'deg) scale(1.15)')},
        {transform:mid}],320),flip(node,e.raw[i])]);
    }));
    audio.play('knock',.65);
    await beat(prefs.reduce?420:240);
    if(e.skill==='brush'){
      audio.play('tap');burst(floats[0]);
      await flip(floats[0],e.signs[0]);
      await beat(225);
    }
    const changes=e.signs.map(v=>v>0?'吉':'凶').join('、');
    say((e.actor?'狐狸':'你')+'把'+changes+'给了'+(e.target?'狐狸':'你')+(e.repeat?'，再抽一次':''));
    const who=e.target?'fox':'you';
    app.dataset.receive=who;
    if(!e.delta&&e.double){audio.play('tap');burst(floats[0]);}
    await Promise.all(floats.map(async(node,i)=>{
      const start=starts[i], mid=centerX(i);
      const dx=receiver.x-start.x,dy=receiver.y-start.y;
      const glow=e.signs[i]>0?'#68ecb9':'#ff7542';
      if(!prefs.reduce)for(let k=0;k<9;k++){
        const dot=ghost('fleck',svg('-8 -8 16 16',diamond(0,0,7,k%2?glow:'#ffd977')),mid+(k-4)*4,start.y,5+2*(k%5));
        const destx=receiver.x-mid+(k-4)*6;
        anim(dot,[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:at(destx*.4+(4-k)*11,dy*.38,'scale(1.4)')},{opacity:0,transform:at(destx,dy,'scale(.6)')}],400+k*18,{easing:'ease-out'}).then(()=>dot.remove());
      }
      await anim(node,[{transform:node.style.transform},{transform:at(dx,dy,'scale(.18) rotate('+dir*26+'deg)'),opacity:.08}],335,{easing:'cubic-bezier(.35,0,.7,.65)'});
      node.remove();
    }));
    for(const el of pile)el.style.opacity='0';
    audio.play(e.delta>0?'kindle':e.delta<0?'ember':'knock',.81);
    const group=target.querySelectorAll('.wick');
    const nextCount=after.lamps[e.target];
    for(let i=Math.min(nextCount,before.lamps[e.target]);i<Math.max(nextCount,before.lamps[e.target]);i++){
      const wick=group[i];
      wick.classList.toggle('lit',e.delta>0);
      wick.querySelector('use').setAttribute('href',e.delta>0?'#live':'#out');
      burst(wick,Math.sign(e.delta));flash(wick,e.delta>0);
    }
    if(e.target){
      anim(document.querySelector('.dealer .fox'),e.delta<0?
        [{transform:'none'},{transform:'translateY(-5%) rotate(2deg)'},{transform:'translateY(-1%) rotate(-2deg)'},{transform:'none'}]:
        [{transform:'none'},{transform:'translateY(3%)'},{transform:'none'}],430);
    }
    if(!e.target&&e.delta<0)anim($('human'),[{marginLeft:'-6px'},{marginLeft:'6px'},{marginLeft:'-4px'},{marginLeft:'0px'}],240);
    if(!e.delta)flash(target);
    await rearrange(after,ui,!!(before.rule==='tide'||before.rule==='summit'));
    delete app.dataset.receive;
    await beat(e.repeat?290:150);
  }
  return {deal,shorten,rush(){fast=true;shorten();for(const a of active){try{a.finish();}catch{a.cancel();}}},reset(){fast=false;},beat,awaitVisible, anim,async play(before,after,ui){
    const e=after.last;
    app.dataset.edge=e.end;
    await item(before,e);
    if(e.type==='draw')await draw(before,after,ui);else await toolAction(before,after,ui);
  },stop(){
    shorten();
    for(const a of active)a.cancel();
    $('effects').replaceChildren();delete app.dataset.dealing;delete app.dataset.receive;clearTally();
  }};
}
