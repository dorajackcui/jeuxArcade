(() => {
  const byId=id=>document.getElementById(id);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const sound=makePopSound();

  function choices(group, select) {
    const buttons=[...byId(group).querySelectorAll('button')];
    buttons.forEach((button,i)=>button.addEventListener('click',()=>{
      buttons.forEach(b=>b.setAttribute('aria-pressed',b===button));
      select(i);
    }));
    select(0);
  }

  const shots=[...document.querySelectorAll('.shots > *')];
  const film=shots[2];
  const paint=[
    ['木面','ECAB6E'],['阴影','D66266'],['暗裙','173E6E'],['泡顶','51EBD3'],['星星','FFDB75']
  ];
  const blue=[
    ['木面','5954BB'],['阴影','373272'],['深底','7197DD'],['浅底','B7D3F5'],['泡顶','51EBD3']
  ];
  choices('scene',i=>{
    shots.forEach((item,n)=>item.hidden=n!==i);
    if (i!==2) film.pause();
    else if(!motion.matches) film.play().catch(()=>{}); // Native controls remain available.
    const colors=i===1?blue:paint;
    byId('swatches').replaceChildren(...colors.map(([title,rgb])=>{
      const swatch=document.createElement('span');
      swatch.style.setProperty('--color','#'+rgb);
      const code=document.createElement('code');
      code.textContent='#'+rgb;
      swatch.append(title,code);
      return swatch;
    }));
  });

  const pairs=[...document.querySelectorAll('.pairs figure')];
  const notes=[
    '格纸原型让我们试出了连滑的节奏。换成立体工位后，泡顶有了高度。后来又把整圈亮边收成下沿的一小段弧光，保住中间的颜色。',
    '顶部数字一亮，视线就离开了下一颗泡泡。现在，多戳几颗会有一圈反光从指下传开。停一会儿，让办公室安静下来。',
    '贴纸和换肤让同一种膜有了好几张脸。把外观和玩法重新配成一对，选膜时就能猜到哪一颗会弹，哪一颗够厚。',
    '地鼠只是一种节奏。现在 16 颗泡泡始终留在原位，瘪下去的也有浅浅的折痕。错过一次，等它下次鼓起来就好。'
  ];
  choices('compare',i=>{
    pairs.forEach((el,n)=>el.hidden=Math.floor(n/2)!==i);
    byId('decision').textContent=notes[i];
  });

  const poses=byId('poses');
  const slider=byId('lift');
  const caps=document.querySelectorAll('.frames canvas');
  let animation;
  // Source coordinates match source/bake-peek.cjs. Each column is one sealed cap.
  function pose(canvas,frame,fold,level) {
    if (!poses.naturalWidth) return;
    const g=canvas.getContext('2d');
    const tile=poses.naturalWidth/20;
    g.clearRect(0,0,canvas.width,canvas.height);
    const draw=column=>g.drawImage(poses,column*tile,(3+fold)*tile,tile,tile,0,0,canvas.width,canvas.height);
    draw(Math.floor(frame));
    if (frame%1) {
      g.globalAlpha=frame%1;
      draw(Math.ceil(frame));
      g.globalAlpha=1;
    }
    canvas.style.filter='drop-shadow('+(2*level)+'px '+(1+6*level)+'px 2px #16395070)';
  }
  function middle(level,frame=level*15) {
    slider.value=Math.round(level*15);
    pose(caps[1],frame,1,level);
  }
  function loadFrames() {
    pose(caps[0],0,0,0);
    middle(+slider.value/15);
    pose(caps[2],15,2,1);
  }
  if (poses.complete) loadFrames();
  else poses.addEventListener('load',loadFrames,{once:true});
  slider.addEventListener('input',()=>{
    cancelAnimationFrame(animation);
    middle(+slider.value/15);
  });
  function play(mode) {
    cancelAnimationFrame(animation);
    const time={rise:465,rest:620,hit:146}[mode];
    const ease=t=>t*t*(3-2*t);
    if(mode==='hit') {
      sound.prime();
      sound.play(1,null,false,'peek');
    }
    const start=performance.now();
    function tick(now) {
      const t=motion.matches ? 1 : Math.max(0,Math.min(1,(now-start)/time));
      if (mode==='rise') {
        const bounce=t>.76 ? .056*Math.sin((t-.76)/.24*Math.PI)**2 : 0;
        middle(ease(Math.min(1,t/.76))-bounce);
      } else if(mode==='rest') middle(1-ease(t));
      else {
        const height=1-ease(Math.max(0,(t-.12)/.88));
        middle(height,t>=1?0:16+Math.floor(t*4));
      }
      if(t<1) animation=requestAnimationFrame(tick);
    }
    tick(start);
  }
  for(const name of ['rise','rest','hit']) byId(name).addEventListener('click',()=>play(name));

  // Play the actual game's layered samples. The studio never reads or writes progress.
  const profiles=[
    ['classic','解压','软木塞跟在实录后面，留一点松开膜的沙沙声。'],
    ['jelly','果冻','在破裂声后 12 毫秒接一颗水滴。'],
    ['giant','巨型','放慢破裂声，加厚软木塞和低音。'],
    ['mini','迷你','把实录提速，收短、压轻低音。'],
    ['gold','黄金摸鱼','水滴托住脆响。这里单听一颗，游戏里会带起整张。'],
    ['overtime','无限加班','吸盘松开的声音，配一颗会重新充气的泡。'],
    ['finale','下班快乐','软木塞打底。这里试听最后一颗，后面跟着下班铃。']
  ];
  const domes=byId('domes');
  function loadSounds() {
    const unit=domes.naturalWidth/8;
    const bank=byId('bank');
    profiles.forEach(([key,title,note],i)=>{
      const button=document.createElement('button');
      const circle=document.createElement('canvas');
      circle.width=circle.height=176;
      circle.setAttribute('aria-hidden','true');
      const g=circle.getContext('2d');
      const draw=(x,y,d)=>g.drawImage(domes,unit*3,unit*i,unit,unit,x,y,d,d);
      if(key==='mini') for(let j=0;j<4;j++) draw(9+j%2*79,9+Math.floor(j/2)*79,79);
      else if(key==='giant')draw(0,0,176);
      else draw(13,13,150);
      button.append(circle,title);
      button.setAttribute('aria-label','试听'+title);
      button.setAttribute('aria-pressed','false');
      button.addEventListener('click',()=>{
        sound.prime();
        sound.play(1,null,key==='finale',key);
        for(const other of bank.children)other.setAttribute('aria-pressed',other===button);
        byId('hearing').textContent=title+'　/　'+note;
        if(!motion.matches)circle.animate([{scale:'1'},{scale:'1.04 .8'},{scale:'.98 1.05'},{scale:'1'}],{duration:240});
      });
      bank.append(button);
    });
  }
  if(domes.complete)loadSounds();
  else domes.addEventListener('load',loadSounds,{once:true});
})();
