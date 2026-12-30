import {index,dice,rings,cards,lookup,list,tiers,label,text,paths,titles,value} from '../model/catalogue.mjs'
import {tuningRange,tableNames} from '../model/rules.mjs'
import {odds,access,focus,showRate,prices,offerTypes} from '../engine/supply.mjs'
import {offerChance,exactBoth} from '../model/chances.mjs'
import {capacity} from '../engine/game.mjs'
import {isMetal,highest} from '../engine/table.mjs'
import {fmt,num,pad,signed,html,ico,art,ac,tip,tones,tint,ports,btn,cost,cls,status,faces,disable,pct,fill,variant,family} from './ui.mjs'
import {go,sel,opt,f,inputs} from './config.mjs'
import {detail} from './description.mjs'
import shapes from '../research/shapes.json'
import report from '../research/report.json'
import exposure from '../research/exposure.json'
export {shapes,report}
const role=Object.fromEntries([...new Set(list.map(d=>d.role))].map(k=>[k,k]))
const phases={die:'投入袋中，之后必须上手并投出',ring:'装备后跨轮生效，换下即失效',card:'使用即消耗，每投可连续使用多张'}
const notes={
 die:'同模具的异名物件共享物理分布。图上单字徽章标识变体，数值和职责独立。',
 ring:'同名戒指只能有一枚。替换时旧件移出本局。上手数、出杆次数和折扣属于被动效果。',
 card:'消耗卡从商店购买。投前、初掷落地后是两个不同窗口，部分卡必须有球杆才可使用。'
}
export const choice=(v,t)=>({[v]:t})
export function frame(state,game){
 const n=state.snap
 let src=n==='live'?game:report.snapshots[+n]||report.snapshots[0]
 let s={...src,cfg:state.cfg}
 if(state.hypothetical?.length){
  s={...s,bag:s.bag.map(x=>({...x})),rings:[...s.rings],recent:[...s.recent]}
  for(const k of state.hypothetical){
   if(index[k].type==='ring'){
    if(!s.rings.includes(k))s.rings.push(k)
   }else s.bag.push({k,plus:0})
   s.recent.push(k)
  }
 }
 return s
}
function scenario(state,s){
 const opts={live:'当前局 · 第 '+state.current().round+' 轮'}
 for(const [i,sn] of report.snapshots.entries())opts[i]='样局 · 第 '+sn.round+' 轮 · '+(sn.phase==='gift'?'投掷物前':'戒指前')
 return `<div class="flex-wrap">${sel('snap',opts,state.snap)}<span class="note">${s.bag.length} 件 · ${s.rings.length} 戒　${focus(s)?.name||'不定向'}</span></div>`
}
function tune(state,d){
 const k=d.id,range=tuningRange(k),override=state.cfg.tune[k]!==undefined
 return range?`<div class="tuner"><div><b>主数值</b><small>默认 ${d.n}　范围 ${range.join('–')}</small></div>${f('tune/'+k,value(state.cfg,k),...range)}${go('restoreItem:'+k,'还原','inline',disable(!override))}</div>`:'<p>此物执行固定规则，不设可调主数值。</p>'
}
const freq=(key,stat,n)=>`<div><b>${key}</b><strong>${stat}</strong></div>`
export function shapeCard(k,expand=false){
 const p=shapes.shapes[k],n=shapes.n,rows=Object.keys({...p.solo.points,...p.table.points}).map(Number).sort((a,b)=>a-b)
 const cell=(arr,x,cls)=>`<td><div class="hist ${cls}"><div><i style="width:${(arr[x]||0)/n*100}%"></i></div><b>${pct((arr[x]||0)/n)}</b></div></td>`
 const summary=(label,x)=>`<tr><td>${label}</td><td>${num(x.sum/n,2)}</td><td>${pct(x.wall/n)}</td><td>${pct(x.center/n)}</td><td>${num(x.contacts/n,2)}</td><td>${pct(x.pile/n)}</td></tr>`
 return `<div class="my-table"><div class="flex"><h3>姿势与面值</h3><small>每种场景 ${n} 次</small></div>
 <p>${faces(k)}</p>
 <table><thead><tr><th>初掷</th><th>均值</th><th>碰边</th><th>入圈</th><th>碰件</th><th>叠放</th></tr></thead>
 <tbody>${summary('单投',p.solo)}${summary('混投',p.table)}</tbody></table>
 <details ${expand?'open':''}><summary>面值分布 · ${rows.length} 种实际观测</summary>
 <table><thead><tr><th>分</th><th>单投</th><th>与四颗基础骰同投</th></tr></thead><tbody>
 ${rows.map(x=>`<tr><td>${x}</td>${cell(p.solo.points,x,'')}${cell(p.table.points,x,'aqua')}</tr>`).join('')}</tbody></table>
 <p>统计位置 1。混投另加两颗四面骰、两颗六面骰。不算加分、补杆和封顶贴。表中未观测到的面仍可能出现。碰件是相撞的不同物件平均数。</p></details></div>`
}
function itemInfo(state,s,d,v){
 const k=d.id,profile=report.measure?.items[k],n=report.plans.mixed.s.n,rank=d.rank
 const members=list.filter(x=>x.id!==d.id&&x.links.some(p=>d.links.some(t=>t.tag===p.tag&&(p.out&&t.in||p.in&&t.out))))
 const matches=members.sort((a,b)=>Number(b.type!==d.type)-Number(a.type!==d.type)).slice(0,8)
 const who=v.block?'<p class="warning">准入条件　'+v.block+'</p>':''
 return `<div class="info-head">${art(k)}<div><small style="color:${tones[rank]}">${d.code}　${tiers[rank]} · ${titles[d.type]}${cls(d)!==titles[d.type]?' · '+cls(d):''}</small><h2>${d.title}</h2></div>${rank?cost(prices(s,k)):''}</div>
 <div class="ports"><span>${d.role}</span>${ports(d,true)}</div><p class="statement">${text(state.cfg,k)}</p>
 <p>${variant(d)?'沿用'+label(family[k])+'的物理模型。':''}${phases[d.type]}。</p>
 ${tune(state,d)}
 <div class="flex-wrap">${go('pSeed:'+k,'放入定向试投 '+ico('right',15),'minor')}</div>
 <div class="my-table"><div class="flex"><h3>当前快照 · 供应</h3>${go('odds','展开概率 '+ico('right',14),'inline')}</div>
 <div class="mini-values">${freq('免费三格',pct(v.free,2))}${freq('商店见到',pct(v.shop,2))}${d.type==='die'?freq('再添一件后上手',pct(v.after,1)):freq('买入价',prices(s,k))}</div>
 ${who}</div>
 ${profile?`<div class="my-table"><h3>基准脚本 · ${n} 局实测</h3>
 <div class="mini-values">${freq('展示局数',profile.seenRuns)}${freq('取得局数',profile.takeRuns)}${freq('使用局数',profile.useRuns)}${freq('免费选中 / 展示',profile.free+' / '+profile.offer)}${freq('购买 / 上架',profile.buy+' / '+profile.shop)}${freq(d.type==='ring'?'装备投数':d.type==='card'?'用掉张数':'主动投出',fmt(d.type==='die'?profile.paid:profile.uses))}</div>
 <p>三幕使用　${profile.active.join(' / ')}　·　事件署名 ${profile.write} 投。${!rank?'初始件不进商品和奖励栏。':''}${profile.write===0?'无计分事件也可改变手牌、物理或经济。':''}</p></div>`:''}
 <details><summary>按测试策略查看取得与使用</summary><table><thead><tr><th>策略</th><th>局数</th><th>展示</th><th>拿到</th><th>使用</th><th>署名</th></tr></thead><tbody>${Object.entries(exposure).map(([id,p])=>{
  const [use,write,take,offer]=p.hits[k]
  return `<tr><td>${report.plans[id]?.title||id}</td><td>${p.runs}</td><td>${offer}</td><td>${take}</td><td>${use}</td><td>${write}</td></tr>`
 }).join('')}</tbody></table><p>使用按主动投出、装备投数或卡张数计，不含临时件。署名含临时件或上投延迟的记账。每个测试方案单独统计。</p></details>
 ${d.type==='die'?shapeCard(d.shape):''}
 <div class="my-table"><h3>互补标签的候选搭档</h3><div class="flex-wrap">${matches.map(o=>go('item:'+o.id,o.title,'linkpill',tip(o.id))).join('')}</div>
 <p>这里展示一个方向的候选。实际是否生效还取决于落点、时机和指向条件。</p></div>
 <details><summary>查看这条数据的执行条件</summary><pre>${html(JSON.stringify({id:k,shape:d.shape,role:d.role,links:d.links,n:value(state.cfg,k),ops:d.ops},null,2))}</pre></details>`
}
export function find(state){
 return list.filter(d=>d.type===state.type&&(!state.route||d.links.some(x=>x.tag===state.route))&&(!state.role||d.role===state.role)&&(!state.rank||d.rank===+state.rank)&&(!state.find||[d.title,d.code,d.id,text(state.cfg,d.id),d.role,...d.links.map(x=>paths[x.tag])].join(' ').toLowerCase().includes(state.find.toLowerCase())))
}
export function library(state,game){
 const s=frame(state,game),pool=offerChance(s),items=find(state),d=items.find(o=>o.id===state.focus)||items[0]
 const entries=items.map(x=>go('select:'+x.id,`${art(x.id)}<div><b>${x.title}</b><span>${x.code}　${x.role}</span></div><i style="--tone:${tones[x.rank]}"></i>`,'libcard '+(d===x?'active':''))).join('')
 return `<div class="section-head"><div><h2>物件库</h2><p>69 件投掷物 · 32 种物理模型 · 45 枚戒指 · 13 张卡。初始两种投掷物计入目录。</p></div>${scenario(state,s)}</div>
 <div class="library"><section class="sheet shelf"><div class="libhead">${[dice,rings,cards].map(a=>go('type:'+a[0].type,titles[a[0].type]+' '+a.length,state.type===a[0].type?'pill on':'pill')).join('')}<strong>${items.length} 件</strong></div>
 <div class="filters"><input data-set="find" type="search" autocomplete="off" placeholder="名称、编号或效果" value="${html(state.find)}">
 ${sel('route',{'':'全部方向',...paths},state.route)}${sel('role',{'':'全部职责',...role},state.role)}<select data-set="rank">${opt('','全部稀有度',state.rank)}${tiers.map((t,i)=>opt(String(i),t,state.rank)).join('')}</select></div>
 <p>${notes[state.type]}</p><div class="libgrid">${entries||'<p>没有符合条件的物件。</p>'}</div>
 </section><article class="sheet libinfo">${d?itemInfo(state,s,d,pool[d.id]):go('type:die','清空筛选')}</article></div>`
}



export function probability(state,game){
 const s=frame(state,game),v=offerChance(s),d=lookup(state.inspect||'ball'),x=v[d.id]
 const type=state.tableType,items=list.filter(o=>o.type===type)
 const fct=focus(s),kind=type==='die'?'免费投掷物':type==='ring'?'免费戒指':'商店卡片',relevant=type==='die'&&s.round<12||type==='ring'&&s.cfg.freeRings.includes(s.round)
 const pct2=v=>pct(v,2)
 const counter=state.hypothetical
 const on=Object.values(v).filter(r=>lookup(r.id).type===type&&!r.block&&(r.p||r.shop)).length
 const link=items.filter(o=>v[o.id].linked).reduce((n,o)=>n+v[o.id].p3,0)
 const n=state.size,t=state.count,drew=state.drew
 return `<div class="section-head"><div><h2>新物件进池，搭档会被稀释多少</h2>
 <p>先固定投掷袋和记录，再分别看奖励、商店和下一轮开手。这三个概率各自回答不同的问题。</p></div>
 ${scenario(state,s)}</div>
 <div class="odds-layout"><article class="sheet">
  <div class="libhead">${Object.entries(titles).map(([k,title])=>go('viewtype:'+k,title,type===k?'pill on':'pill')).join('')}
  ${go('probCsv',ico('download',15)+' 当前表','inline')}</div>
  <p>${kind} · ${on} 种有权重　${type==='card'?'每个卡槽等权，同架不重复。':relevant?'表中一至三格是三次不放回抽取的边际概率。':'本轮不发该类免费奖励。前三列为如果发放时的理论值。'}</p>
  <div class="odds-scroller"><table class="odds-table"><thead><tr><th>物件</th><th>权重</th>${type!=='card'?'<th>格 1</th><th>格 2</th><th>格 3</th><th>免费出现</th>':''}<th>商店</th></tr></thead><tbody>
   ${items.slice().sort((a,b)=>((v[b.id].p||0)-(v[a.id].p||0))||v[b.id].shop-v[a.id].shop).map(o=>{
    const y=v[o.id]
    return `<tr class="${o.id===d.id?'selected':''}"><td>${go('focus:'+o.id,o.title,'inline',tip(o.id))}</td><td>${y.block?'<small title="'+y.block+'">未开放</small>':type!=='card'&&y.linked?'<b class="green">×'+s.cfg.bridge+'</b>':'×1'}</td>
     ${type!=='card'?[y.p1,y.p2,y.p3,y.free].map(z=>'<td>'+pct2(z)+'</td>').join(''):''}<td>${pct2(y.shop)}</td></tr>`
   }).join('')}</tbody></table></div>
  <p>权重一列只标第三格的额外倍率。商店按当前持有物冻结计算，不预测尚未作出的免费选择。样局取自种子 830005 的真实程序轨迹，参数用当前草案。</p>
 </article>
 <div class="substack"><article class="sheet">
  <h3>${fct?fct.name:'当前没有定向'}</h3><p>${type==='card'?'消耗卡不参与定向。':'第三格抽中定向子集的边际概率 '+pct(link)+'。'} 设定为 ${s.cfg.match==='none'?'不加权':s.cfg.match==='all'?'全部已有标签':'只补一个方向'}，权重倍率 ${s.cfg.bridge}。</p>
  <div class="pick-strip">${s.bag.filter(x=>lookup(x.k).rank).map(x=>`<span ${tip(x.k)}>${art(x.k)}</span>`).join('')}${s.rings.map(k=>`<span ${tip(k)}>${art(k)}</span>`).join('')||''}</div>
  <div class="flex-wrap">${go('clearWhat','撤销假设（'+counter.length+'）','minor',disable(!counter.length))}${go('configure','编辑权重','inline')}</div>
  <div class="info-head">${art(d.id)}<div><small>${d.code}　${d.role}</small><h3>${d.title}</h3></div>${go('item:'+d.id,'看效果','inline')}</div>
  ${x.block?`<p class="warning">${x.block}</p>`:''}
  <div class="mini-values">${freq('免费',pct2(x.free))}${freq('商店',pct2(x.shop))}${d.type==='die'?freq('新添后首手',pct(x.after)):''}</div>
  ${d.type!=='card'?go('hypo:'+d.id,'假设已获得 '+d.title,'minor wide',disable(counter.length>=16||d.type==='ring'&&(s.rings.includes(d.id)||s.rings.length>=s.cfg.ringSlots))):''}
  <p>假设只改这里的持有物，不改变进度和已发生的局内记录。允许放入稀有奖励来验证后续准入。</p>
 </article>
 <article class="sheet"><h3>开手稀释计算器</h3><p>等权洗袋，无放回。指定搭档和核心分别有 K 件且互不重合。</p>
 <div class="field-grid three"><label>袋量 N ${inputs('size',n,2,120)}</label><label>每类 K ${inputs('count',t,1,Math.floor(n/2))}</label><label>抽取 H ${inputs('drew',drew,1,n)}</label></div>
 <div class="mini-values"><div><b>见至少一件</b><strong>${pct(showRate(n,t,drew))}</strong></div><div><b>两类都见</b><strong>${pct(exactBoth(n,t,t,drew))}</strong></div><div><b>塞两件杂物后</b><strong>${pct(exactBoth(n+2,t,t,drew))}</strong></div></div>
 <p>P(至少一件) = 1 − C(N−K,H) / C(N,H)。两类都见用容斥计算。留手和回收会改变后续各投。</p>
 </article></div></div>`
}

