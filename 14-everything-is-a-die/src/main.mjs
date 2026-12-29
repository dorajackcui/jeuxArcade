import {ready,simulate} from './sim.mjs'
import {icon} from './icons.mjs'
import {initBoard} from './view.mjs'
import {keys,group,describe,name,maxCopy,detail,goal,turns,deal,nextLots,canAdd,settle,count,bodiesFor} from './cards.mjs'
const $=s=>document.getElementById(s)
const paths={grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',mix:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h5m4 0h9M7 4h4v4H7zM13 10h4v4h-4zM8 16h4v4H8z',question:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4.4 2.7Q12 12.5 12 14M12 17h.01',reload:'M3 10a9 9 0 1 1 1.5 7M3 4v6h6',shuffle:'M3 6h2q3 0 6 5l2 3q2 4 5 4h3M3 18h2q2 0 4-3m5-7q2-2 4-2h3M18 3l3 3-3 3m0 6 3 3-3 3'}
const glyph=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'
document.querySelectorAll('[data-symbol]').forEach(el=>el.innerHTML=glyph(el.dataset.symbol))
let bag,signs,offers,last,log,phase,total,refresh,free=false,view,visible=false,activeFilter='全部',draft=[],editing=false,shrink=window.matchMedia('(prefers-reduced-motion: reduce)').matches
let msgTimer
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('in');clearTimeout(msgTimer);msgTimer=setTimeout(()=>$('toast').classList.remove('in'),2300)}
const button=(id,txt,cls='',disabled=false)=>`<button type="button" data-action="${id}" class="${cls}" ${disabled?'disabled':''}>${txt}</button>`
const tile=(k,txt='')=>`<span class="pic">${icon(k)}</span><span>${txt||name[k]}</span>`
const label=(k,i)=>k==='cup'?['朱红筊','青绿筊','靛蓝筊'][count(bag.slice(0,i),'cup')]:name[k]
const explanation=()=>`<div class="callout"><div class="cup-pic">${icon('cup')}</div><div><h2>先掷一对杯筊</h2><p>一平一凸是圣筊。掷完从三件里选一件，下一掷一起上盘。</p></div></div>
<ul class="legend">${[['平','凸','圣筊',3],['平','平','笑筊',1],['凸','凸','阴筊',0]].map(([a,b,n,v])=>`<li><span class="faces"><i class="${a==='平'?'light':''}">${a}</i><i class="${b==='平'?'light':''}">${b}</i></span><span>${n}</span><b>+${v}</b></li>`).join('')}</ul>`
function init(custom){
 free=!!custom;bag=custom||['cup'];phase='ready';signs=nextLots(bag,null)
 total=0;log=[];refresh=2;offers=[];last=null
 view.start(free?bag:null)
 draw()
}
function resultRows(rows){
 return rows.map(r=>`<button class="result" data-info="${r.k}">${icon(r.k)}<span class="what"><b>${label(r.k,r.owner)}</b><small>${r.msg}</small></span><b>+${r.score}</b></button>`).join('')
}
function draw(){
 const busy=phase==='busy'||phase==='replay',wait=phase==='pick',over=phase==='over',n=log.length,q=log.at(-1)
 const show=wait||over||(free&&q&&!busy)
 $('scorelabel').textContent=free?'本次得分':'累计得分'
 $('score').textContent=free?q?.points||0:total
 $('round').textContent=free?'不限次数':(over?'已完成':`第 ${Math.min(n+(wait||phase==='replay'?0:1),turns)} / ${turns} 掷`)
 $('phase').textContent=free?'自由配盘':'八掷挑战'
 $('pips').innerHTML=free?'':Array.from({length:turns},(_,i)=>'<i class="'+(i<n?'done':i===n?'up':'')+'"></i>').join('')
 $('target').textContent=free?' 分':' / '+goal
 $('plus').hidden=!(show&&!free);$('plus').textContent='+'+(q?.points||0)
 $('bar').parentElement.hidden=free;$('bar').style.width=Math.min(100,total/goal*100)+'%'
 const tip=busy?(phase==='replay'?'慢放回看 · 不会重复计分':'正在投掷…'):show?(last.settled?'拖动投盘，换个角度看落点':'模拟满 8 秒，按最后一帧封盘'):n?'盘上保留上一掷的落点':'拖动投盘可以旋转视角'
 $('tip').textContent=tip
 $('replay').hidden=!show
 for(let id of ['custom','reset','library','rules'])$(id).disabled=busy
 let panel='',go=''
 if(busy){
  panel='<div class="waiting">'+icon('d6')+'<b>'+(phase==='replay'?'慢放回看':'等物件落稳')+'</b></div>';go='看落点'
 }else if(show){
  const title=free?'本掷明细':over?(total>=goal?'挑战成功！':'还差 '+(goal-total)+' 分'):total>=goal?'已达标，继续冲高分':'还差 '+(goal-total)+' 分'
  panel=`<div class="subline"><h2>${title}</h2>${!free?button('history','明细','plain'):''}</div><div class="rows">${resultRows(q.rows)}</div>`
  if(over)go='再玩一局'
  else if(free)go='再掷一次'
  else go='选一件加入下次投掷'
 }else if(!n&&!free){
  panel=explanation();go='掷出杯筊'
 }else{
  const k=q?.choice||bag.at(-1)
  panel=free?`<h2>${bag.length} 组物件已就位</h2><p>自由试掷，随时更换物件。只计算本掷得分。</p>`:`<div class="callout">${icon(k)}<div><p>${q.choice?'已加入':'已跳过 · 保留原盘'}</p><h2>${name[k]}</h2></div></div><p>${describe[k]}</p>`
  if(signs.length)panel+=`<div class="signs">本掷签分 <span>${signs.map(v=>'<i>'+v+'</i>').join('')}</span></div><p>任一对掷出圣筊，收下全部 ${signs.reduce((a,b)=>a+b)} 分。</p>`
  else panel+='<div class="lineNote">'+(free?'加入签筒或道具，试试不同的组合。':'本掷共 '+bag.length+' 组，全部一起投掷。')+'</div>'
  go='一起掷出'
 }
 $('panel').innerHTML=panel;$('panel').scrollTop=0
 $('go').className=wait?'choicehint':'primary'
 $('go').innerHTML=wait?go:(!busy?'<img src="dice.svg" alt="">':'')+go
 $('go').disabled=wait||!visible
 $('rack').classList.toggle('choose',wait)
 $('racktitle').textContent=wait?'三选一，下一掷生效':'我的物件'
 $('racktools').innerHTML=wait?button('reroll',glyph('shuffle')+'换一批 · '+refresh,'lite',!refresh)+button('skip','跳过','plain'):free?button('edit','调整配盘','lite',busy)+button('normal','回到挑战','plain',busy):'<span class="meta">'+bag.length+' / '+turns+' 组</span>'
 if(wait){
  $('items').innerHTML=offers.map(({k,sign},i)=>button('pick'+i,`<span class="pic">${icon(k)}</span><span class="cardtext"><span class="cname">${name[k]}<small class="tag ${sign?"sign":""}">${sign?'首签 '+sign+' 分':group(k)}</small></span><span>${describe[k]}</span></span>`,'offer type'+group(k))).join('')
 }else{
  $('items').innerHTML=bag.map((k,i)=>`<button class="owned" data-info="${k}" ${busy?'disabled':''}>${tile(k,label(k,i))}</button>`).join('')+(n===0&&!free?'<div class="bagintro"><b>每掷后添一件</b><span>获得的物件会保留到本局结束</span></div>':'')
 }
}
function start(replay=false){
 if(phase==='busy'||phase==='replay'){view.stop();return}
 if(phase==='over'&&!replay){init();return}
 if(phase==='pick'&&!replay)return
 const before=phase
 phase=replay?'replay':'busy';draw()
 try{
  if(!replay){
   if(free&&log.length)signs=nextLots(bag,null)
   last=simulate(bag,Math.floor(Math.random()*4294967296))
  }
  view.play(last,replay,()=>{
   if(replay){phase=before;draw();return}
   const v=settle(bag,signs,last)
   total+=v.points
   if(free)log=[]
   log.push(v)
   phase=free?'ready':log.length===turns?'over':'pick'
   if(phase==='pick')offers=deal(bag,[],Math.random,log.length===1)
   draw()
  })
  if(shrink&&!replay)view.stop()
 }catch(e){console.error(e);phase=before;draw();toast('这次投掷没有完成，再试一次。')}
}
function pick(i){
 if(phase!=='pick')return
 const card=offers[i]
 if(card)bag.push(card.k)
 log.at(-1).choice=card?.k
 signs=nextLots(bag,card)
 phase='ready';offers=[];draw()
 if(window.innerWidth<=760)$('play').scrollIntoView({block:'start'})
}
const modal=$('modal')
function open(title,html,foot='',wide=false){
 $('title').textContent=title;$('inset').innerHTML=html;$('modfoot').innerHTML=foot;$('modfoot').hidden=!foot
 modal.classList.toggle('wide',wide)
 if(!modal.open)modal.showModal()
 $('inset').scrollTop=0
}
function cardInfo(k){
 const fromList=modal.open&&$('catalog')
 open(name[k],`<div class="enlarge">${icon(k)}</div><h3>${describe[k]}</h3><p>${detail(k)}</p><p>${group(k)} · 每局最多 ${maxCopy(k)} 组</p>`,fromList?button('back','返回卡池','dark'):button('close','知道了','dark'))
}
function library(edit=false){
 editing=edit;draft=bag.slice();activeFilter='全部'
 open(edit?'自由配盘':'全部 24 种物件','<div id="filters"></div><div id="catalog"></div>',edit?'<div id="editrow"></div>':'',true)
 redrawLibrary()
}
function redrawLibrary(){
 $('filters').innerHTML=['全部','骰具','奇物','道具'].map(k=>button('filter'+k,k,activeFilter===k?'dark':'')).join('')+(editing?button('empty','清空','plain'):'')
 $('catalog').innerHTML=keys.filter(k=>activeFilter==='全部'||group(k)===activeFilter).map(k=>{
  const n=count(draft,k)
  return `<div class="libentry type${group(k)}"><button class="libitem" ${editing?'data-change':'data-info'}="${k}"><span class="pic">${icon(k)}</span><span><b>${name[k]}</b><small>${describe[k]}</small></span></button>${editing?'<div class="qty">'+button('minus'+k,'−','',n<1)+'<strong>'+n+'</strong>'+button('add'+k,'+','',!canAdd(draft,k))+'</div>':''}</div>`
 }).join('')
 if(editing){
  let invalid=!bodiesFor(draft).length?'至少选一件能投的物品':draft.includes('lot')&&!draft.includes('cup')?'签筒需要配一对杯筊':''
  $('editrow').innerHTML=`<div><b>已选 ${draft.length} / ${turns} 组</b><small>${invalid||(!free&&log.length?'开始试掷会结束当前挑战':'点击物件添加，点减号移除')}</small></div>${button('use','开始试掷','dark',!!invalid)}`
 }
}
function change(k,d){
 if(d===1&&canAdd(draft,k))draft.push(k)
 else if(d===-1&&draft.includes(k))draft.splice(draft.lastIndexOf(k),1)
 else {toast(draft.length===turns?'已经选满 8 组':'这种物件已达上限');return}
 const scroll=$('inset').scrollTop;redrawLibrary();$('inset').scrollTop=scroll
}
function help(){
 open('八掷挑战',`<h3>八掷累计 ${goal} 分就过关</h3><p>每次把所有投掷物一起掷出，按最后的落姿计分。首掷只有一对杯筊。每掷后有三件可选，选中的从下一掷加入，整局保留。也可跳过，每局有两次换牌机会。</p>
 <h3>怎样抽卡？</h3><p>第一手有一筒签和两件简单物品。之后每手优先各抽一种骰具、奇物和道具。组内等概率，满额的牌不再出现，类别抽空就从其余可用牌补位。换牌避开当前三个选项。</p>
 <h3>签筒和叠放</h3><p>每筒抽 1、4 或 9 分，首签选牌前就亮出。任意一对掷出一平一凸的圣筊，全部签分兑现一次。筊两平得 1 分，两凸或斜立得 0 分。</p><p>物件被另一件托起且没碰盘底，上方每件加 2 分。小盘子把这项奖励提到 4 分。单纯遮挡与靠墙不算。</p>
 <h3>看清落点</h3><p>拖动投盘旋转，点「俯视」切换角度。投掷使用刚体模拟，满 8 秒仍未停稳时按最后一帧计分。慢放不会重复计分。点背包和得分条目可看详细规则。</p><p>想测试指定组合，打开「自由配盘」自行挑选。空格键可以投掷或看落点。</p>`,button('close','明白了','dark'))
}
function history(){
 open('本局明细',log.map((q,i)=>`<div class="hist"><b>第 ${i+1} 掷</b><span>${q.choice?'添了'+name[q.choice]:i===turns-1?'结束':i===log.length-1?'选物中':'跳过'}</span><b>+${q.points}</b></div>`).join(''),button('close','回到投盘','dark'))
}
function reset(){
 if(!log.length&&!free){init();return}
 open('重新开始挑战？','<p>当前物件和分数会清空，重新从一对杯筊开始。</p>',button('close','继续玩')+button('restart','重新开始','dark'))
}
function bind(){
 $('go').onclick=()=>start()
 $('replay').onclick=()=>start(true)
 $('rules').onclick=help;$('reset').onclick=reset
 $('library').onclick=()=>library();$('custom').onclick=()=>library(true)
 $('close').onclick=()=>modal.close()
 modal.addEventListener('click',e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()})
 document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b||b.disabled)return
  if(b.dataset.info){cardInfo(b.dataset.info);return}
  if(b.dataset.change){change(b.dataset.change,1);return}
  const a=b.dataset.action
  if(!a)return
  if(a==='reroll'&&phase==='pick'&&refresh>0){offers=deal(bag,offers.map(x=>x.k),Math.random,log.length===1);refresh--;draw()}
  if(a==='skip')pick(-1)
  if(a.startsWith('pick'))pick(+a.slice(4))
  if(a==='history')history()
  if(a==='close')modal.close()
  if(a==='back'){const filter=activeFilter;library();activeFilter=filter;redrawLibrary()}
  if(a==='restart'||a==='normal'){modal.close();init()}
  if(a==='edit')library(true)
  if(a==='empty'){draft=[];redrawLibrary()}
  if(a==='use'){modal.close();init(draft.slice());window.scrollTo(0,0)}
  if(a.startsWith('filter')){activeFilter=a.slice(6);redrawLibrary();$('inset').scrollTop=0}
  if(a.startsWith('add'))change(a.slice(3),1)
  if(a.startsWith('minus'))change(a.slice(5),-1)
 })
 window.addEventListener('keydown',e=>{
  if(e.repeat||modal.open)return
  if(phase==='pick'&&['1','2','3'].includes(e.key))pick(Number(e.key)-1)
  else if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();start()}
 })
}
ready.then(()=>{
 view=initBoard($('board'),$('view'));$('loading')?.remove()
 visible=true;init();bind()
}).catch(e=>{console.error(e);$('tip').textContent='请启用 WebAssembly，刷新后重试。'})

