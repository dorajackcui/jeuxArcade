import {lookup,index,label,text,titles,tiers,paths,moments} from '../model/catalogue.mjs'
import {goal,shots,prize,canAim,cardReason,capacity,die,hand,limit,bagCount} from '../engine/game.mjs'
import {current as preset} from '../model/current.mjs'
import {table,tableNames,stageNames,chapter,signature} from '../model/rules.mjs'
import {focus,prunePrice,refreshPrice} from '../engine/supply.mjs'
import {envDesc,timeline,later} from './description.mjs'
import {fmt,pad,signed,ico,ac,art,ports,btn,cost,tint,cls,tones,status,pct,tip,disable,fill,emblem,html} from './ui.mjs'
const labels={gift:'局间补给',ring:'免费戒指',shop:'道具商店',won:'挑战完成',lost:'挑战结束'}
const coinPlus=r=>r.base+r.extra+r.fast
export function bar(s,ui){
 return `<div class="brand">${emblem}<div>Dice <em>Everything</em><small>补一杆</small></div></div>
 <nav class="tabs">${btn('game',ico('play',15)+' 游玩',ui.tab==='game'?'active':'')}${btn('studio',ico('lab',17)+' 设计台',ui.tab==='studio'?'active':'')}</nav>
 <nav class="utilities">${btn('history',ico('hist',16)+' 记录')}${btn('guide',ico('help',17)+' 玩法')}<i></i>
 ${ac('sound',ui.audio?'关闭音效':'开启音效',ui.audio?'volume':'quiet')}
 ${btn('speed',ico('ff',16)+' '+(ui.speed?ui.speed+'×':'瞬时'),'speed',`title="切换投掷回放速度"`)}
 ${btn('options',ico('new',17)+' 新局','new')}</nav>`
}
export function scorecard(s){
 const g=goal(s),t=shots(s),money=s.coins,extra=s.turn?.result.points||0
 const p=Math.min(1,s.earned/g),q=Math.min(1,(s.earned+extra)/g),done=s.earned>=g
 const playing=['ready','landed'].includes(s.phase)
 const last=s.report||s.logs.findLast(x=>x.kind==='score')
 const rack=fill(s.cfg.ringSlots,i=>s.rings[i]?btn('see-'+s.rings[i],art(s.rings[i]),'socket filled',tip(s.rings[i])):`<div class="socket" title="空戒指槽">${ico('ring',21)}</div>`)
 return `<div class="scorebox panel">
  <div class="flex eyebrow"><span><i class="point"></i> 第 ${chapter(s)} 幕</span>${btn('route','赛程 '+ico('right',14),'inline')}</div>
  <h2>第 <strong>${pad(s.round)}</strong> 轮 <span>/ 12</span></h2>
  ${timeline(s)}
  <div class="rule"></div>
  <div class="flex"><label>本轮得分</label>${done?'<small class="green">已达标</small>':q===1?'<small class="green">可达标</small>':''}</div>
  <div class="digits ${s.earned>99999?'slim':''}">${fmt(s.earned)}</div>
  <div class="target">目标 <strong>${fmt(g)}</strong> 分</div>
  <div class="track"><i style="width:${q*100}%"></i><b style="width:${p*100}%"></b></div>
  <div class="flex counter"><label>本轮投掷</label><b>${playing?s.t:t===s.t?t:s.t} <span>/ ${t}</span></b></div>
  <div class="shot-bar">${fill(t,j=>`<i class="${j<s.t-1||!playing?'used':j===s.t-1?'now':''}"></i>`)}</div>
 </div>
 <div class="ledger panel"><div class="flex"><label>累计总分</label><b class="smallfig">${fmt(s.total)}</b></div><div class="flex"><label>筹码</label>${cost(money)}</div></div>
 <div class="rack panel"><div class="flex"><label>${ico('ring')} 戒指</label><small>${s.rings.length} / ${s.cfg.ringSlots}</small></div><div class="sockets" style="--columns:${s.cfg.ringSlots>6?4:3}">${rack}</div>
  ${s.rings.length?'':`<small>${s.cfg.freeRings.find(r=>r>=s.round)?'第 '+s.cfg.freeRings.find(r=>r>=s.round)+' 轮后可选一枚':'在补给中获得'}</small>`}
 </div>`
}
const newgame=s=>btn('fresh','再玩一局 '+ico('right'),'primary')
export function top(s,ui){
 let phase=labels[s.phase]||({ready:'选件',landed:s.turn?.strike?'出杆后':'落地'})[s.phase]
 const env=table(s)
 return `<div class="place"><b>${stageNames[s.round-1]}</b><span>/</span><span title="${envDesc[env]}">${tableNames[env]}</span></div><div class="state">${['选件','落地','收分'].map((a,i)=>{
 const q=phase==='选件'?0:phase==='落地'||phase==='出杆后'?1:2
 return `<span class="${q===i?'active':q>i?'past':''}"><i>${q>i?'✓':i+1}</i>${a}</span>`
 }).join('<s></s>')}</div><span class="seed" title="种子 ${s.seed} · 配置 ${signature(s.cfg)}">${signature(s.cfg)===signature(preset)?'SEED':'LAB'} ${s.seed}</span>`
}
export function foot(s,ui){
 const env=table(s)
 let msg=envDesc[env],last=s.logs.findLast(x=>x.kind==='score')
 if(s.phase==='ready'){
  if(s.prep.length||s.used.length)msg=[...s.prep.map(later),...s.used.map(k=>label(k)+' 生效')].join('　')
  else if(s.round===1&&s.t===1)msg='桌上是待投的物件。落地后才读点数。'
  else if(env!=='felt'&&s.t===1)msg=envDesc[env]
  else if(last&&s.t>1)msg='上投 +'+fmt(last.points)+' 分　·　留手 '+(last.after.length-last.draw.length)+' 件，补了 '+last.draw.length+' 件'
  else msg='先选的先结算首位效果。双猪或四根棒合占一格。'
 }else if(s.phase==='landed'){
  msg=ui.aim?'点物件或空处瞄准，Shift 点选更换首击。← → 微调 1°。':s.turn.strike?.protected?'安全网生效，已恢复初掷结果。':s.turn.strike?'亮色标记表示参与连碰。点击分数看明细。':'桌上标的是每件得分，已经算入加分和倍率。'
  const armed=s.used.filter(k=>moments[k]==='landed')
  if(!s.turn.strike&&!ui.aim&&armed.length)msg=armed.map(label).join('、')+' 已就绪。点「瞄准补一杆」让卡片生效。'
 }else if(s.phase==='shop'){
  const next=s.cfg.sellRings.filter(j=>j>s.round).sort((a,b)=>a-b)[0]
  msg=next?'第 '+next+' 轮后有戒指上架。建议预留 '+Math.min(...s.cfg.costRing)+'–'+Math.max(...s.cfg.costRing)+' 筹码。':'本店关闭后商品不保留。'
 }
 else if(s.phase==='ring')msg='戒指会持续生效，直到换下。'
 else if(s.phase==='gift')msg='领到的新物件加入袋中，下轮重新洗袋，不保证首投抽到。'
 else msg='结束后可以导出全部操作，用同一参数和种子复算。'
 return `<span class="table-hint">${ico('help',15)} ${msg}</span>${s.phase==='landed'?btn('calc','逐件算分 '+ico('right',14),'inline'):['gift','ring'].includes(s.phase)?btn('odds','发牌概率 '+ico('right',14),'inline'):btn('bag','查看袋子 '+ico('right',14),'inline')}`
}
function cards(s){
 return `<div class="card-rack panel"><div class="flex"><label>${ico('card')} 消耗卡</label><small>${s.cards.length} / ${s.cfg.cardSlots}</small></div>
  <div class="card-list" style="--columns:${s.cfg.cardSlots}">${fill(s.cfg.cardSlots,i=>{
   const k=s.cards[i],why=cardReason(s,k)
   return k?btn('card-'+i,art(k)+'<b>'+label(k)+'</b><small>'+cls(index[k])+'</small>','cslot '+(why?'off':''),tip(k)+` aria-label="${why||'使用'} ${label(k)}"`):`<div class="cslot empty" title="空消耗卡槽">${ico('card',24)}</div>`
  })}</div>
  ${s.cards.length?'':`<small>${s.cfg.shop?'过关后可在商店购买':'本配置已关闭商店'}</small>`}</div>`
}
export function action(s,u){
 const ready=s.phase==='ready',land=s.phase==='landed'
 const stick=`<div class="flex cue-count"><label>${ico('stick')} 本轮可用球杆</label><b>${s.cues} <small>杆</small></b></div>`
 const big=(a,x,k='Space',extra='')=>btn(a,`<span>${x}</span><kbd>${k}</kbd>`,'primary',extra)
 const need=goal(s)-s.earned,n=s.selected.length,won=s.phase==='won',last=s.t===shots(s)
 let x
 if(ready){
  x=`<div class="play-prompt"><div class="eyebrow"><i class="point"></i> 准备投掷</div>
  <h2>已选 <b>${n}</b> / ${limit(s)} 件</h2>
  <p>${s.t===1&&s.round===1?'可以直接投，也可以在下方换一换。未投的留到下一手。':need>0?'还差 <strong>'+fmt(need)+'</strong> 分。'+(last?'这是本轮最后一投。':'没投出的物件会留在手中。'):'已过线。继续投掷可以刷新总分。'}</p></div>
  <div class="flex picker">${btn('suggest',ico('bolt',16)+' 建议选件','minor',`title="按已公开的搭配估值，不预演落点"`)}${btn('clear',n?'清空':'选满','minor')}</div>
  <div class="push-bottom">${stick}${big('roll',ico('roll',22)+' 投掷','Space',disable(!n))}</div>`
 }else if(land){
  const turn=s.turn,r=turn.result,remain=Math.max(0,need-r.points),may=canAim(s),hit=turn.strike,cross=remain===0
  const bonus=prize(s,s.earned+r.points)
  const label=hit?hit.protected?'安全网保底':'出杆结果':'本投得分'
  const display=`<div class="flex"><label>${label}</label>${btn('calc','明细 '+ico('right',14),'inline')}</div><div class="gain ${r.points>999999?'slim':''}">+${fmt(r.points)}</div>
  <div class="delta">${hit?`<strong class="${turn.first>r.points?'red':'green'}">${signed(r.points-turn.first)} 分</strong>　连碰 ${r.chain} 件`:cross?'<span class="green">收分即可过关</span>':'收分后还差 '+fmt(remain)+' 分'}</div>`
  if(u.aim){
   x=display+`<div class="aim-box"><div class="flex"><label>击打 ${lookup(r.rows[turn.board.ids[u.aim.body].owner].id).title}</label><b>${Math.round((u.aim.angle*180/Math.PI+360)%360)}°</b></div>
    <div class="rowbtn">${btn('turnl','−5°','minor')}${btn('assist','瞄近邻','minor')}${btn('turnr','+5°','minor')}</div>
    <small>连碰 N 件，每件 +${s.cfg.chain} × (N−1)。</small></div>
    <div class="push-bottom">${btn('cancel','取消瞄准','minor wide')}${big('cue',ico('stick',20)+' 出杆','Space')}</div>`
  }else{
   x=display+`<div class="cue-act">${may?btn('aim',ico('stick',19)+' 瞄准补一杆 <small>余 '+s.cues+'</small>','outline wide')+`<small>${s.cues===1?'本轮仅剩一杆。': '每投至多一杆。'}可留到后面，翻面有风险。</small>`:hit?`<small>${hit.protected?'试杆 '+fmt(hit.trial)+' 分，已撤回。':'初掷 '+fmt(turn.first)+' 分，当前 '+fmt(r.points)+' 分。'}本轮余 ${s.cues} 杆。</small>`:stick}</div>
    <div class="push-bottom">${cross&&!last?btn('bank','提前收台　+'+cost(coinPlus(bonus)),'minor wide',`title="放弃本轮剩余投数，获得含提前奖励的筹码总额"`):''}
    ${big('pay',last?'收分结算':cross?'收分继续':'收分', 'Space')}</div>`
  }
 }else if(s.phase==='shop'){
  const costP=prunePrice(s),costR=refreshPrice(s)
  x=`<div class="play-prompt"><div class="eyebrow">${ico('shop')} 补给站</div><h2>余额 ${cost(s.coins)}</h2><p>下一轮要在 ${s.cfg.throws[s.round]} 投内拿到 ${fmt(s.cfg.goals[s.round])} 分。</p></div>
   <div class="shop-ops">${btn('refresh',s.refresh>=2?'刷新用尽':ico('new',15)+' 刷新 '+cost(costR),'minor wide',disable(s.refresh>=2||s.coins<costR))}
   ${btn('cut',s.pruned?'已移除一件':ico('cut',15)+' 精简骰袋 '+cost(costP),'minor wide',disable(s.pruned||s.coins<costP||s.bag.length<=8&&s.bag.length===bagCount(s)))}</div>
   <div class="push-bottom">${big('next','进入第 '+(s.round+1)+' 轮')}</div>`
 }else if(s.phase==='gift'||s.phase==='ring'){
  const ring=s.phase==='ring',bonus=s.report.earn
  x=`<div class="play-prompt"><div class="eyebrow green">${ico('check')} 第 ${s.round} 轮通过</div><h2>奖励 ${cost(coinPlus(bonus))}</h2>
   <p>过关 +${bonus.base}　超额 +${bonus.extra}<br>提前收台 +${bonus.fast}</p></div>
   <p>${ring?'装备后每轮都能生效。':s.cfg.freeRings.includes(s.round)?'选完后还有一次免费戒指三选一。':'不需要的物件可以跳过，避免稀释骰袋。'}</p>
   <div class="push-bottom">${btn('skip','跳过　+'+cost(ring?s.cfg.ringSkip:s.cfg.skip),'minor wide')}</div>`
 }else{
  x=`<div class="play-prompt"><div class="eyebrow">本局完成 ${won?12:s.round-1} 轮</div><h2>${fmt(s.total)} 分</h2><p>单投最高 ${fmt(s.best)} 分<br>总计投掷 ${s.throws} 次</p></div>
   <div class="shop-ops">${btn('save',ico('download',16)+' 导出记录','minor wide')}${btn('repeat',ico('new',16)+' 同种子再来','minor wide')}</div><div class="push-bottom">${newgame(s)}</div>`
 }
 return `<div class="panel control ${land?'landed':''}">${x}</div>${cards(s)}`
}

export function market(s){
 if(['ready','landed'].includes(s.phase))return ''
 const won=s.phase==='won'
 if(won||s.phase==='lost'){
  const num=s.logs.filter(x=>x.kind==='score'&&x.strike).length
  return `<section class="gameover ${won?'victory':''}"><div class="win-icon">${ico(won?'trophy':'roll',54)}</div>
    <small>${won?'ALL CLEAR':'GAME OVER'}　/　${s.throws} 投 · ${num} 杆</small><h1>${won?'短台夺冠':'差 '+fmt(goal(s)-s.earned)+' 分过关'}</h1>
    <p>第 ${s.round} 轮　${fmt(s.earned)} / ${fmt(goal(s))} 分</p>
    <div class="mini-bars">${s.logs.filter(x=>x.kind==='close').map(r=>`<i class="${r.passed?'good':''}" style="height:${Math.min(100,Math.max(6,r.earned/r.goal*50))}%" title="第 ${r.round} 轮　${r.earned} / ${r.goal}"></i>`).join('')}</div>
    ${btn('history','回看整局 '+ico('right',16),'minor')}</section>`
 }
 const shop=s.phase==='shop',ring=s.phase==='ring'
 const header=shop?'逛逛商店':ring?'选一枚戒指':'选一件加入骰袋'
 const choices=shop?s.shop:s.offers.map(k=>({k,cost:0}))
 const premium=s.cfg.premium.includes(s.round)&&s.phase==='gift'&&s.cfg.diceWeights[chapter(s)-1].slice(2).some(Boolean)
 return `<div class="draft-header"><h2>${header}</h2><span>${shop?'购买后下轮可用':premium?'首格保底稀有及以上':ring?'常驻 · 最多 '+s.cfg.ringSlots+' 枚':'免费三选一'}</span></div>
 <div class="offers">${choices.map(({k,cost:cash,sold},i)=>{
  const d=index[k],denied=shop&&(sold||cash>s.coins)
  const descr=shop?sold?'已购买':cash>s.coins?'差 '+cost(cash-s.coins):'购买 '+cost(cash):'选择 '+ico('right',15)
  return btn((shop?'buy-':'take-')+i,`<div class="flex"><small>${titles[d.type]} · ${d.role}</small><span>${d.type==='card'?cls(d):tiers[d.rank]}</span></div>
   ${art(k)}<h3>${d.title}</h3><div class="ports">${ports(d)}</div><p>${text(s.cfg,k)}</p><div class="pick-btn">${descr}</div>`,'offer '+(sold?'sold':''),`style="--tone:${tones[d.rank]}" ${disable(denied)} ${tip(k)}`)
 }).join('')}</div>`
}
function objectCard(s,id){
 const d=die(s,id),k=d.k,it=lookup(k),p=s.selected.indexOf(id),r=s.turn?.result.rows.find(x=>x.d.uid===id),t=status(d)
 const n=p>=0?p+1:0
 const title=s.phase==='ready'?(n?'取消选择':'选择'):'查看'
 return btn('pick-'+id,`<span class="index">${n||''}</span><i>${it.rank?it.role:'#'+id}</i>${art(k)}<b>${it.title}</b>
   <small>${r?'+'+fmt(r.score)+' 分':t||(s.phase==='landed'?'留手':k==='four'?'1 – 4 点':k==='six'?'1 – 6 点':it.links.map(l=>paths[l.tag]).slice(0,2).join(' · '))}</small>`,
   'hand-card '+(n?'chosen ':'')+(it.rank?'nonbase ':'')+(r?.hit?'hot':''),`style="--tone:${tones[it.rank]}" aria-label="${title} ${it.title} #${id}" aria-pressed="${!!n}" ${tip(k,id)}`)
}
export function bench(s,u){
 const show=['ready','landed'].includes(s.phase),count=s.hand.length
 const ids=show?s.hand:s.bag.map(d=>d.uid)
 const rack=show?ids.map(id=>objectCard(s,id)).join(''):ids.map(id=>{
  const d=die(s,id)
  return btn('see-'+d.k,art(d.k)+'<small>'+label(d.k)+'</small>','packed',tip(d.k,d.uid))
 }).join('')
 return `<div class="flex bench-head"><div><label>${ico(show?'grid':'bag',18)} ${show?'手牌':'投掷袋'} <strong>${ids.length}</strong></label>
   ${show?`<i></i><span>${s.phase==='ready'?'点选调整出手顺序，最多 '+limit(s)+' 件':'亮起的物件参与本投'}</span>`:''}</div>
   <div>${show&&u.undo&&s.phase==='ready'?btn('undo',ico('new',14)+' 撤回建议','inline'):''}
   ${show?`<span>抽堆 <b>${s.draw.length}</b>　弃堆 <b>${s.discard.length}</b></span><i></i>`:''}
   ${btn('bag',ico('bag',17)+' 袋中 '+s.bag.length+' 件 '+ico('right',13),'inline')}</div></div>
  <div class="handbar ${show?'':'collection'} ${count>=11?'tight':''} ${count>=15?'tinyhand':''}" style="--n:${ids.length}">${rack}</div>`
}

