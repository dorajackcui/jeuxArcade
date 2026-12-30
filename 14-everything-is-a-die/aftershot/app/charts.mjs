import {fmt,num,pad,signed,html,ico,art,ac,tip,tones,tint,ports,btn,cost,cls,status,faces,disable,pct,fill} from './ui.mjs'
import {report} from './library.mjs'
import {go,sel,inputs} from './config.mjs'
import {settings,preset,signature,stageNames,tableNames} from '../model/rules.mjs'
import {current} from '../model/current.mjs'
import {names} from '../model/policy.mjs'
import {summarize,paired} from '../model/metrics.mjs'
import {paths} from '../model/catalogue.mjs'
import mix from '../research/measures-release.json'
import cue from '../research/measures-cue.json'
import {experimentsView} from './experiments.mjs'
export const group=(name,value,note='',tint='')=>`<div><span>${name}</span><strong class="${tint}">${value}</strong>${note?'<small>'+note+'</small>':''}</div>`
const columns=(a,b)=>a.map((v,i)=>v==null?null:[i,b[i]]).filter(Boolean)
const dist=(v,p=1)=>v==null?'—':num(v*100,p)
export const diff=v=>v==null?'—':(v>0?'+':'')+dist(v)+' pp'
export function curve(cfg,s,j=0,alt=null){
 const w=750,h=246,x=i=>55+i*(w-90)/11,ys=cfg.goals
 const top=Math.max(250,...ys,...s.stages.map(p=>p.high||0),...(alt?alt.stages.map(p=>p.med||0):[]))
 const low=Math.min(...ys,...s.stages.filter(p=>p.low).map(p=>p.low))
 const a=Math.max(0,Math.floor(Math.log2(low))-.1),b=Math.ceil(Math.log2(top))+.06
 const y=v=>h-37-(h-60)*(Math.log2(Math.max(1,v))-a)/(b-a)
 const coords=vec=>vec.map((v,i)=>v==null?'':x(i).toFixed(1)+','+y(v).toFixed(2)).filter(Boolean)
 const m=s.stages.map(r=>r.med),hi=coords(s.stages.map(r=>r.high)),lo=coords(s.stages.map(r=>r.low))
 const clr=['#91c2f7','#ffb843','#64e6c2']
 const line=(v,c,dash=false)=>`<polyline fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6" ${dash?'stroke-dasharray="6 7"':''} points="${coords(v).join(' ')}"/>${v.map((n,i)=>n!=null?`<circle cx="${x(i)}" cy="${y(n)}" r="${i===j?5.9:3.25}" fill="${c}" stroke="#152239" stroke-width="1.8"/>`:'').join('')}`
 const ticks=[]
 for(let k=Math.ceil(a);k<=b;k+=Math.max(1,Math.ceil((b-a)/5)))ticks.push(2**k)
 return `<svg class="curve" viewBox="0 0 ${w} ${h}" role="img" aria-label="目标和实际得分曲线，点选轮次查看数字">
 ${ticks.map(v=>`<g><line x1="50" y1="${y(v)}" x2="730" y2="${y(v)}" stroke="#2e415e"/><text x="44" y="${y(v)+4}" text-anchor="end">${v<100000?fmt(v):Math.round(v/1000)+'k'}</text></g>`).join('')}
 <rect x="${x(j)-22}" y="6" width="44" height="217" rx="8" fill="#78beff0f" stroke="#a6caff32"/>
 <polygon points="${hi.concat(lo.reverse()).join(' ')}" fill="#50bdff1c"/>
 ${line(ys,clr[1],true)}${line(m,clr[0])}${alt?line(alt.stages.map(k=>k.med),clr[2]):''}
 ${s.stages.map((r,i)=>`<g class="plot-pick" data-lab="stage:${i}" tabindex="0" role="button" aria-label="第 ${r.j} 轮"><title>第 ${r.j} 轮 · 目标 ${ys[i]}，中位 ${r.med??'—'}，过关 ${r.passed} / ${r.seen}</title><rect x="${x(i)-26}" y="0" width="53" height="246" fill="transparent"/><text text-anchor="middle" x="${x(i)}" y="237">${i+1}</text></g>`).join('')}
 </svg>`
}
export function compareTable(a,b,ca,cb){
 const sa=summarize(a),sb=summarize(b),q=paired(a,b)
 const row=(title,f,t='')=>`<tr><td>${title}</td>${[sa,sb].map(s=>'<td>'+f(s)+t+'</td>').join('')}</tr>`
 return `<div class="compare-columns"><div class="sheet">
 <div class="flex"><h3>逐轮存活 · 全部 ${q.n} 对</h3><div class="legend"><i></i> A <i class="mint"></i> B</div></div>
 <div class="pairbars">${sa.stages.map((r,i)=>`<div title="第 ${i+1} 轮通过人数　A ${r.passed} / B ${sb.stages[i].passed}"><i style="height:${r.passed/q.n*100}%"></i><i style="height:${sb.stages[i].passed/q.n*100}%"></i><b>${r.j}</b></div>`).join('')}</div>
 <div class="mini-values">${group('仅 A 过',q.a)}${group('仅 B 过',q.b)}${group('两边过',q.both)}${group('两边未过',q.neither)}${group('通关率 B−A',diff(-q.diff))}${group('均过且 B 分高',q.both-q.higher-q.equal)}</div>
 <p>${q.n<30?'小样本只用来排查规则，不能据此定平衡。':'配对差近似 95% 区间 '+diff(-q.range[1])+' 到 '+diff(-q.range[0])+'。'}pp 为百分点。</p>
 </div><article class="sheet"><table><thead><tr><th>量</th><th>A · ${signature(ca)}</th><th>B · ${signature(cb)}</th></tr></thead>
 <tbody>${row('通关',s=>s.won+' / '+s.n+' · '+pct(s.won/s.n))}
 ${row('总分中位',s=>fmt(s.total))}${row('总分 P90',s=>fmt(s.every.total[2]))}${row('单局最高投中位',s=>fmt(s.peak))}
 ${row('通关局投数中位',s=>s.wins.n[1]??'—')}${row('通关局用卡中位',s=>s.uses??'—')}
 ${row('用卡投占比',s=>pct(s.sums.cardHands/s.shots))}${row('每局总花费中位',s=>s.every.spent[1])}
 ${row('三连及以上 / 出杆',s=>pct(s.sums.chain3/s.sums.calls))}
 ${row('末帧计分投数',s=>s.sums.timeout)}</tbody></table></article></div>`
}
export function overview(state){
 const cohort=state.archive,base=cohort==='baseline'
 const j=state.stage,m=base?report.measure:cohort==='release'?mix:cue
 const p=base?report.plans.mixed.s:experiments.release[cohort==='release'?'mixed':'cue']
 const r=p.stages[j],k=m?.byStage[j],pocket=report.plans
 const choose=sel('archive',{release:'发布 · 综合',cue:'发布 · 连碰偏好',baseline:'旧基准 · 综合'},cohort)
 return `<div class="section-head"><div><h2>分数为什么会越滚越大</h2><p>配置 ${m.signature} · 种子 ${base?'830000–830383':'930000–930767'}。实测数据固定，修改草案后可另跑一组。</p></div><div class="rowbtn">${choose}${go('batch','自己跑一组 '+ico('right',16),'primary')}</div></div>
 <div class="summary-strip sheet">
 ${group('同版目录','69 / 45 / 13','投掷物 / 戒指 / 卡片')}
 ${group('轮次上限','12 轮','每轮 3–4 投 · 最多 46 投')}
 ${group(cohort==='cue'?'连碰偏好通关':'综合脚本通关',p.won+' / '+p.n,pct(p.won/p.n)+' · 并非真人胜率','green')}
 ${group('用卡的投数占比',pct(p.sums.cardHands/p.shots),fmt(p.sums.cardHands)+' / '+fmt(p.shots))}
 ${group('单投得分中位',m?m.byAct.map(x=>x.score.q[1]).join(' → '):'—','按第一、二、三幕分组','orange')}
 </div>
 <div class="graph-row">
  <div class="sheet graph">
   <div class="flex"><h3>过关压力</h3><div class="legend"><i class="orange"></i>目标<i></i>得分中位 <i class="shade"></i>P10–90</div></div>
   ${curve(preset,p,j)}
   <div class="small-survival">${p.stages.map((t,i)=>go('stage:'+i,`<b>${t.passed}</b><i style="width:${t.passed/p.n*100}%"></i>`,j===i?'on':'')).join('')}</div>
   <p>点一列查看该轮。上图纵轴为对数，下排是通过人数。分位数只统计实际到达该轮的局，包含在该轮失败的局。</p>
  </div>
  <article class="sheet focus-stage"><span>第 ${Math.floor(j/4)+1} 幕　/　${tableNames[preset.tables[j]]}</span>
    <h2><em>${pad(j+1)}</em> ${stageNames[j]}</h2>
    <div class="mini-values">${group('目标',fmt(preset.goals[j]))}${group('投数',preset.throws[j])}${group('本轮流失',pct(1-r.passed/r.seen))}
    ${group('到达',r.seen)}${group('过关',r.passed)}${group('得分中位',fmt(r.med))}</div>
    <p>开局中位　${r.stock} 件 · ${r.gear} 枚戒指 · ${r.cash} 筹码</p>
    ${k?`<p>${fmt(k.n)} 投中，${pct(k.layers[3]/k.n)} 出现全台倍率，${pct(k.layers[2]/k.n)} 有收集收入。</p>`:''}
    ${go('stageOdds:'+j,'看同轮样例供给 '+ico('right',14),'inline',disable(j===11))}
  </article>
 </div>
 ${m?`<article class="sheet"><div class="flex"><h3>同样的面值，哪里多了一层</h3>${go('cases','打开单投明细','inline')}</div>
 <table><thead><tr><th>幕</th><th>投数</th><th>面值中位</th><th>加分后</th><th>件倍率后</th><th>收集后</th><th>全台后</th><th>追记后</th><th>效果来源中位</th><th>四者同投</th></tr></thead>
 <tbody>${m.byAct.map((v,i)=>`<tr><td>第 ${i+1} 幕</td><td>${fmt(v.n)}</td>${['base','additive','local','collect','team','score','src'].map(k=>'<td>'+fmt(v[k].q[1])+'</td>').join('')}<td>${v.four.sum}</td></tr>`).join('')}</tbody></table>
 <p>每列独立取中位数。收集后包含接收者倍率。来源按本投有记录的不同物品 ID 去重，含充能等非得分事件。“四者同投”要求有骰子和戒指两类事件、使用消耗卡且出了杆。不能据此判断四者各贡献了多少分。</p></article>`:''}
 <div class="insights"><article class="sheet"><h3>提前收台还是继续</h3><p>旧基准 384 对。每省一投 +1 筹码，放弃剩余总分。两种策略同赢 ${pocket.thrift.d.both} 局，其中打满总分更高 ${pocket.thrift.d.higher} 局。通关局投数中位 ${pocket.mixed.s.wins.n[1]} 与 ${pocket.thrift.s.wins.n[1]}。</p>${go('tests','对照全部打法','inline')}</article>
 <article class="sheet"><h3>第 2 轮后选第一枚戒指</h3><p>目标 32、50。${p.stages[1].passed} 局走到第一次免费戒指三选一。第 3 轮同时多一投，用立刻看得到的变化检验初期搭配。</p>${go('branch:830000','直接接手第一次选戒指','inline')}</article>
 <article class="sheet"><h3>让选件在后程仍然重要</h3><p>首轮通常 10 件，末轮到达者的袋量中位 ${p.stages[11].stock}。同一颗独有物的首手机会随袋量下降。留手、删弱件和加抽都能改变它。</p>${go('odds','计算稀释','inline')}</article></div>`
}


export const strategyNotes={
 mixed:'按物件估值、持有条件、年龄与蓄力选择。优先买能贴合当前局面的物件，通常打满全轮。瞄准时看当前面值和相对位置，不会提前试射。',
 first:'免费取第一件，依次购买买得起的商品，按手序取件，朝固定方向出杆。是多项行为一起变化的弱基准。',
 draft0:'只把两类免费奖励改为取首件。满戒时仍换下估值最低的一件，购物与手牌策略不变。',
 hand0:'保留购物、用卡与瞄准，把主动件改为按手序取满。这也会改变首位、留手和循环。',
 keep:'普通投刻意空一个出手位，末投恢复。节拍戒的三件准备投仍可触发。',
 mute:'沿用综合选品和投前决策，不出杆、不用杆前卡。仍可能买到相关消耗品和戒指。',
 pass:'不出杆，同时调低多件杆系道具估值，观察能否改走其他方向。',
 random:'首击件和出杆时机沿用同一策略，只把方向改成独立的伪随机角。',
 silent:'放弃买卡，不用卡，省下的钱可另作他用。',free:'跳过整个商店，保留免费物件与免费戒指。金钱还会影响少数物件。',
 norings:'保留商店其他功能，放弃付费戒指。',nodice:'只放弃商店内额外的投掷物，仍领免费奖励。',
 nocut:'保留商品和刷新，不使用移除。',norefresh:'只使用商店第一批货。',
 loose:'不领、不买、不打杆。通常按手序投满开局件，用来确认基础面值在哪轮失效。',
 thrift:'一旦达标就提前收台。换来筹码，同时放弃剩余投数和成长机会。',
 none:'第三个候选不做方向加权。资格、稀有度、保底和其余两格保留。',
 all:'第三格把所有已拥有方向的同标签候选都提高权重。其余同基准。'
}
const desc=k=>strategyNotes[k]||'以综合策略为底，在该方向物件的获取估值上加 6，选件时额外加 2.76。会与其他方向混搭。'
const header=`<tr><th>策略或变更</th><th>通关 / 样本</th><th>第 4 轮过</th><th>第 8 轮过</th><th>通关率</th><th>总分中位</th><th>最高投中位</th><th>耗卡中位¹</th><th>末帧²</th></tr>`
const one=(t,sel)=>`<tr class="${t.id===sel?'selected':''}"><td>${go('test:'+t.id,t.title,'inline')}</td><td>${t.s.won} / ${t.s.n}</td><td>${t.s.stages[3].passed}</td><td>${t.s.stages[7].passed}</td><td>${pct(t.s.won/t.s.n)}</td><td>${fmt(t.s.total)}</td><td>${fmt(t.s.peak)}</td><td>${t.s.uses??'—'}</td><td>${t.s.sums.timeout}</td></tr>`
export function comparisons(state){
 const t=report.plans[state.compare],a=t.d,p=report.plans.mixed.s,b=t.s,m=report.measure,q=report.fork
 const isBase=t.id==='mixed'
 const data=Object.values(report.plans)
 const subtotal=report.pilots.reduce((s,v)=>s+v.s.n,0)
 return `<div class="section-head"><div><h2>哪种决策真的改变结果</h2><p>旧基准 ${report.signature} · ${fmt(report.total)} 局，${fmt(report.shots)} 投。每行从种子 830000 起，策略间复用种子，独立样本数少于 ${fmt(report.total)} 个独立随机世界。</p></div>
 ${go('statsCsv',ico('download',15)+' 对照表')}</div>
 <div class="comparison sheet">
 <div class="flex"><h3>综合脚本 A　/　${t.title} B</h3>${sel('compare',Object.fromEntries(data.map(x=>[x.id,x.title])),t.id)}</div>
 <p>${desc(t.id)}</p>
 <div class="summary-strip">
 ${group('配对数',a.n)}${group('仅 A 通关',a.a,'两者都过 '+a.both)}${group('仅 B 通关',a.b,'两者都败 '+a.neither)}${group('B−A 通关率',diff(-a.diff),'配对差','orange')}${group('总分差中位 B−A',signed(t.medBA),'含提前失败')}
 </div>
 <p>配对通关率差的近似 95% 区间 ${diff(-a.range[1])} 至 ${diff(-a.range[0])}。pp 表示百分点。这里只看单项差异，没有对多重比较做校正。策略分歧后会改变后续经济、供给和局面。</p></div>
 <div class="sheet"><h3>物件、操作与供给</h3><p>点击一行的名称在上方查看同种子配对结果。</p>
 <table><thead>${header}</thead><tbody>${['mixed','draft0','hand0','keep','first','loose','thrift','mute','pass','random','silent','free','norings','nodice','nocut','norefresh','none','all'].filter(k=>report.plans[k]).map(k=>one(report.plans[k],t.id)).join('')}</tbody></table>
 <p>¹ 通关局消耗卡数。² 收分时采用模拟上限末帧的投数。原始计量按 1,200 步截尾。830354 的两碟复测第 1,224 步停稳，仍为 34 分。830051 的日月币案例第 1,208 步停稳，仍为 212 分。新版上限在当前配置中显示。</p></div>
 <div class="sheet"><h3>七种有偏好的脚本</h3>
 <table><thead>${header}</thead><tbody>${data.filter(t=>t.s.n===192).map(t=>one(t,state.compare)).join('')}</tbody></table>
 <p>这些是人为写出的选择偏好，不能当作七条互斥流派的真实强度。每行和前 192 个综合脚本同种子比较。</p></div>
 <div class="sheet"><h3>先设边界，再决定要改什么</h3>
 <p>调参样本与上表分开。${subtotal} 局，每行同一批 96 个种子。首轮通过 ≥95%，第 4 轮通过 ≥70%，第 8 轮通过 ≥45%，通关目标 20%–50%，通关用卡中位 6–12 张。</p>
 <table><thead>${header}</thead><tbody>${report.pilots.map(v=>one(v,'')).join('')}</tbody></table>
 <p>双卡指非售戒轮卖一件投掷物和两张卡，单卡反过来。末行只把第二轮目标从 58 改成 50。第三行已收住卡量，第四行减少第一次选戒指之前的早退。点击试验名称可以将参数装入草案。</p></div>
 ${iteration()}${experimentsView()}<div class="sheet"><h3>一次改变一条物理输入</h3><p>1,024 个落点，固定四面、六面、六面、四面、六面。选最低面的第一件，四次从同一组初掷姿势重新求解。仅面值和基础连碰分，含首击。</p>
 <table><thead><tr><th>输入</th><th>至少三件</th><th>至少一件换面值</th><th>更高</th><th>更低</th><th>平均分差</th><th>模拟上限</th></tr></thead><tbody>
 ${report.cue.map((x,i)=>`<tr><td>${['瞄准最近件','随机方向','同方向重锤杆','零冲量'][i]}</td><td>${x.links}</td><td>${x.changed}</td><td>${x.inc}</td><td>${x.dec}</td><td>${num(x.gain,2)}</td><td>${x.timeout}</td></tr>`).join('')}</tbody></table>
 <p>不同方向会影响翻面和冲击传播。全局比赛另有原始面值触发、持久成长与整台倍率，不能直接套用这里的均值。</p></div>
 ${m?`<div class="sheet"><h3>方向的共现，不叫作独立流派数量</h3>
 <p>同一投里至少两种不同的投掷物、戒指或已用卡分别有同一标签的条件端和收益端，算一次共现。允许跨方向。标签只决定推荐，未必有真实触发。初始件不参与此表。</p>
 <table><thead><tr><th>方向</th><th>上场局</th><th>共现局</th><th>共现投数</th><th>共现且通关局</th></tr></thead><tbody>${Object.entries(m.route).map(([k,r])=>`<tr><td>${go('route:'+k,paths[k],'inline')}</td><td>${r.seen}</td><td>${r.paired}</td><td>${fmt(r.shots)}</td><td>${r.won}</td></tr>`).join('')}</tbody></table>
 <p>活得久就有更多机会完成共现，所以不能用最后一列除以前面某列推断道具强度。</p></div>`:''}`
}
export function batchPanel(state){
 const r=state.result,frozen=r?.params,busy=r?.busy
 const a=r?.a,b=r?.b
 const show=r&&a.length
 const other=state.base
 const summary=show?compareTable(a,b,frozen.a.cfg,frozen.b.cfg):''
 const note=busy?'正在计算':show?r.status==='stopped'?'已中止，保留完成配对':r.status==='error'?'已中断':'已完成':'尚未运行'
 const view=show?`<article class="sheet"><div class="flex"><h3>首对与记录</h3><div class="rowbtn">${go('exportResult','保存整组 JSON')}${go('trialCsv','逐局 CSV')}</div></div>
 <p>种子 ${a[0].seed}。B 组第一局的完整动作已保留。恢复记录后，点记录中的任一得分即可从那一投尝试另一种决策。</p><div class="flex-wrap">${go('trialReplay','载入第一局 B')}${go('trialDownload','导出第一局操作')}</div></article>`:''
 return `<div class="section-head"><div><h2>同种子试验</h2><p>浏览器后台线程调用与试玩相同的物理、抽牌和结算代码。A、B 的每一对用同一个种子。关闭网页会结束计算。</p></div>${go('configure','编辑 B 组规则')}</div>
 <div class="sheet trial-config">
 <div class="config-pair">
 <div><h3><b>A</b> 参照</h3>${sel('base',{release:'当前发布版',rated:'冻结基准',pilot:'调参起点',draft:'同一草案'},state.base)}${sel('agentA',names,state.agentA)}<p>${desc(state.agentA)}</p></div>
 <div><h3><b>B</b> 草案 · ${signature(state.cfg)}</h3>${go('configure','修改规则或单件数值','inline')}${sel('agentB',names,state.agentB)}<p>${desc(state.agentB)}</p></div>
 </div>
 <div class="line-form"><label>起始种子 ${inputs('batchSeed',state.batchSeed)}</label><label>配对数 ${sel('n',Object.fromEntries([1,3,6,12,24,48,96,192,384].map(n=>[n,n+' 对'])),state.n)}</label>
 ${busy?go('stop','停止并保留','minor'):go('startBatch',ico('play',15)+' 开始对照','primary')}</div>
 <div class="jobbar"><i style="width:${r?100*a.length/frozen.n:0}%"></i></div>
 <div class="flex"><small>${note} ${r?a.length+' / '+frozen.n+' 对 · '+names[frozen.a.p]+' 与 '+names[frozen.b.p]:''}</small><small>${r?new Date(r.started).toLocaleTimeString()+' 开始':'建议先跑 3 对确认规则'}</small></div>
 ${r?.error?'<p class="red">'+html(r.error)+'</p>':''}
 </div>${summary}${view}
 <div class="sheet"><h3>第一组可以这样做</h3><p>两边使用“综合”，只把 B 的连碰系数改成 0。出杆仍然会改变朝面和位置，这样能单独观察基础连碰奖励的作用。选“弃杆”则连实际碰撞也取消，回答的是另一个问题。每组开始时冻结参数。</p>
 <div class="flex-wrap">${go('preset:zero','载入无连碰加分的 B 组')}${go('preset:double','每轮两杆')}${go('preset:flat','全随机第三格')}${go('preset:same','同规则，改为随机方向')}</div></div>`
}


import experiments from '../research/iteration.json'
export {experiments}
export function iteration(){
 const chk=experiments.release
 return `<div class="sheet revisions"><h3>第二次迭代 · 连碰偏好为什么落后</h3>
 <p>在 750000–750143 四次重跑同一批种子。候选方案需让连碰脚本提高至少 5 个百分点，综合脚本变化不超过 5 个百分点且保持在 20%–50%。点名称可载入 B 组。</p>
 <table><thead><tr><th>方案</th><th>连碰通过</th><th>相对 B0</th><th>综合通过</th><th>相对 B0</th><th>候选</th></tr></thead><tbody>
 ${experiments.cases.map((c,i)=>`<tr><td>${go('variant:'+i,c.id+' · '+['原版一杆','每轮两杆','提高四件专属效果','连碰系数 3'][i],'inline')}</td><td>${c.cue.won} / ${c.cue.n}</td><td>${diff(-c.cue.difference.diff)}</td><td>${c.mixed.won} / ${c.mixed.n}</td><td>${diff(-c.mixed.difference.diff)}</td><td>${i===0?'参照':c.qualify?'是':'否'}</td></tr>`).join('')}</tbody></table>
 <p>第二套更改同时作用在台呢戒、蓝巧粉、母球和不倒翁，不能单独归因。三个改动均未同时达到要求，继续采用原始评分。模拟上限延至 1,600 步。</p>
 ${chk?`<div class="mini-values">${group('发布版复核',chk.signature)}${group('综合通关',chk.mixed.won+' / '+chk.mixed.n)}${group('连碰偏好通关',chk.cue.won+' / '+chk.cue.n)}</div>
 <p>独立种子 ${chk.first}–${chk.first+chk.mixed.n-1}，两种策略共 ${fmt(chk.mixed.shots+chk.cue.shots)} 投，按末帧计 ${chk.mixed.sums.timeout+chk.cue.sums.timeout} 投。首批数据的局面仍可在基准参数下复算。</p>`:''}</div>`
}

