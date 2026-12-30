// Small editable tables for designers. Percentages are supplied as decimals,
 // so spreadsheets can format them without parsing locale-dependent text.
import fs from 'node:fs'
import zlib from 'node:zlib'
import assert from 'node:assert/strict'
import {ready} from '../engine/table.mjs'
import {newRun} from '../engine/game.mjs'
import {offerChance} from '../model/chances.mjs'
import {access,prices} from '../engine/supply.mjs'
import {current} from '../model/current.mjs'
import {signature,VERSION,tuningRange,stageNames,tableNames} from '../model/rules.mjs'
import {list,index,lookup,titles,tiers,paths,text,label,moments} from '../model/catalogue.mjs'
import {faces} from '../app/ui.mjs'
import {pairTurn,pattern,presets,benchSummary} from '../model/bench.mjs'
await ready
const read=n=>JSON.parse(fs.readFileSync('research/'+n+'.json'))
const arch=n=>JSON.parse(zlib.gunzipSync(fs.readFileSync('research/'+n+'.json.gz')))
const write=(name,rows)=>{
 const esc=x=>'"'+String(x??'').replaceAll('"','""')+'"'
 assert.ok(rows.every(r=>r.length===rows[0].length),name)
 const t=rows.map(row=>row.map(esc).join(',')).join('\r\n')
 fs.writeFileSync('research/'+name+'.csv','\uFEFF'+t+'\r\n')
}
const mx=read('measures-release'),cx=read('measures-cue'),data=read('iteration').release,base=read('report')
assert.equal(data.signature,signature(current))
const s=newRun(1,current),snap=base.snapshots.find(p=>p.round===8)
const early=offerChance(s),late=offerChance({...snap,cfg:current})
const cap=type=>type==='die'?'正式主动投出次数':type==='ring'?'带着戒指出手的投数':'消耗的张数'
const hdr=['编号','内部ID','名称','类型','模型或图案','基础读数','稀有度','基础价格','主职责','提供条件','利用条件','生效窗口','效果','主参数','可调范围','开局尚缺资格','首轮免费格1','首轮免费格2','首轮免费格3','首轮免费三选一','首轮商店','样局8轮免费','样局8轮商店','发布综合_展示局','取得局','使用局','免费展示次数','领取次数','商店上架次数','购买次数','使用计数定义','使用次数','产生署名事件的投数','临时副本数','放电次数','发布连碰偏好_展示局','取得局','使用局','操作规则']
const when=d=>d.type==='die'?'出手后'+(d.role==='蓄势'?'影响后续':''):d.type==='ring'?'持有期间':({ready:'初掷前',either:'初掷前或落地后',landed:'初掷落地后，补杆前'})[moments[d.id]]
write('catalogue-release',[hdr,...list.map(d=>{
 const k=d.id,x=mx.items[k],y=cx.items[k],e=early[k],v=late[k]
 const per=d.type==='die'?x.paid:x.uses
 return [d.code,k,d.title,titles[d.type],d.shape,d.type==='die'?faces(d.shape):'',tiers[d.rank],d.rank?prices(s,k):'',d.role,...['out','in'].map(p=>d.links.filter(l=>l[p]).map(l=>paths[l.tag]).join('、')),when(d),text(current,k),tuningRange(k)?d.n:'',tuningRange(k)?.join('–')||'',access(s,k),
 ...[e.p1,e.p2,e.p3].map(v=>d.type==='die'?v:0),e.free,e.shop,v.free,v.shop,x.seenRuns,x.takeRuns,x.useRuns,x.offer,x.free,x.shop,x.buy,cap(d.type),per,x.write,x.copies,x.fire,y.seenRuns,y.takeRuns,y.useRuns,JSON.stringify(d.ops)]
})])
const plans=[['综合',data.mixed,mx],['连碰偏好',data.cue,cx]]
write('rounds-release',[['脚本','轮次','名称','桌面','可投','目标','每投均需','免费戒指','售戒','稀有保底','开局袋中位','开局戒数中位','开局余额中位','到达','通过','本轮流失率','分P10','分P50','分P90','出手次数','面值P50','加法后P50','本地P50','收集后P50','全台后P50','追记后P50','来源P50','出过杆','用过卡','四者同投'],...plans.flatMap(([p,t,m])=>t.stages.map((v,i)=>{
 const a=m.byStage[i],r=i+1
 return [p,r,stageNames[i],tableNames[current.tables[i]],current.throws[i],current.goals[i],current.goals[i]/current.throws[i],...['freeRings','sellRings','premium'].map(k=>+current[k].includes(r)),v.stock,v.gear,v.cash,v.seen,v.passed,1-v.passed/v.seen,v.low,v.med,v.high,a.n,...['base','additive','local','collect','team','score','src'].map(k=>a[k].q[1]),a.hasCue.sum,a.card.pos,a.four.sum]
}))])
write('directions',[['脚本','方向','至少一投有该标签的局数','两个不同ID供需共现的局数','共现投数','共现且通关','可提供条件','可利用条件'],...plans.flatMap(([p,t,m])=>Object.entries(m.route).map(([tag,o])=>[p,paths[tag],o.seen,o.paired,o.shots,o.won,...['out','in'].map(prop=>list.filter(d=>d.links.some(l=>l.tag===tag&&l[prop])).map(d=>d.code+' '+d.title).join('、'))]))])
const releases=arch('iteration-runs')[4].rows
write('release-runs',[['策略','种子','通过轮数','投数','总分','峰值','用卡','耗卡投数','实际出杆','至少三连','杆净分','杆试击失分','购入次数','移除数','刷新数','花费','末余额','采用未停稳末帧','末戒指',...current.goals.map((_,i)=>'第'+(i+1)+'轮')],...releases.map(t=>[t.p,t.seed,t.pass,t.n,t.total,t.best,t.used,t.cardHands,t.calls,t.chain3,t.cueDelta,t.cueLoss,t.purchases,t.cuts,t.refresh,t.spent,t.coins,t.timeout,t.rack.map(label).join('、'),...current.goals.map((_,i)=>t.gain[i])])])
const ec=read('economy')
write('economy',[['组','变化','脚本','配置','免费戒指时点','样本','通过2','通过4','通过8','通过12','相对Y0','配对95%近似下','配对95%近似上','第12轮到达戒指数中位','总投数','采用未停稳末帧'],...ec.groups.map(g=>[g.id,g.name,g.p,g.signature,g.cfg.freeRings.join('/'),ec.n,...[1,3,7,11].map(i=>g.s.stages[i].passed),g.d.diff,...g.d.range,g.s.stages[11].gear,g.s.shots,g.s.sums.timeout])])
const archive=arch('results').trials,sec=arch('iteration-runs')
const out=[['批次','方案','参数','脚本','种子起点','样本量','胜','投数','采用未停稳末帧','局摘要文件']]
function group(t,p,name,rows,file,sig=signature(current)){
 const a=rows.filter(v=>v.p===name||!v.p)
 out.push([t,p,sig,name,a[0].seed,a.length,a.filter(x=>x.pass===12).length,a.reduce((n,v)=>n+v.n,0),a.reduce((n,v)=>n+v.timeout,0),file+'.json.gz'])
}
for(const t of archive)group(t.group,t.plan,t.rows[0].p,t.rows,'results',signature(t.config))
for(const [j,t] of sec.entries())for(const p of ['mixed','cue'])group(j===4?'release':'tuning',j===4?p:'B'+j,p,t.rows,'iteration-runs',t.signature)
for(const f of ['levers','split']){
 const a=arch(f+'-runs')
 for(const m of [...new Set(a.map(r=>r.mask))])group(f,'mask'+m,'flag '+m,a.filter(r=>r.mask===m),f+'-runs')
}
for(const [j,rows] of arch('economy-runs').entries()){
 const info=ec.groups[j];group('timing',info.id,info.p,rows,'economy-runs',info.signature)
}
write('manifest',out)
const q=pattern(),rows=Array.from({length:q.n},(_,i)=>pairTurn(q,current,q.seed+i).map(r=>r.row))
fs.writeFileSync('research/bench.json',JSON.stringify({signature:signature(current),q,rows,summary:benchSummary(rows)}))
const totals=[5,7,8].map(k=>out.slice(1).reduce((a,r)=>a+r[k],0))
console.log('Archived plans, runs, throws, final-board caps',out.length-1,...totals)

