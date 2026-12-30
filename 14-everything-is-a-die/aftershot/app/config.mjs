import {settings,preset,signature,tableNames,stageNames,VERSION,tuningRange} from '../model/rules.mjs'
import {index,dice,rings,cards,lookup,list,tiers,label,text,paths,titles} from '../model/catalogue.mjs'
import {names} from '../model/policy.mjs'
import {fmt,num,pad,signed,html,ico,art,ac,tip,tones,tint,ports,btn,cost,cls,status,faces,disable,pct,fill} from './ui.mjs'
export const opt=(v,t,k)=>`<option value="${html(v)}" ${v===k?'selected':''}>${html(t)}</option>`
export const sel=(key,list,v)=>`<select data-set="${key}">${Object.entries(list).map(([k,title])=>opt(k,title,String(v))).join('')}</select>`
export const go=(a,t,c='minor',extra='')=>`<button data-lab="${a}" class="${c}" ${extra}>${t}</button>`
export const f=(key,n,a,b,step=1,id='')=>`<input aria-label="${id||key}" type="number" data-cfg="${key}" min="${a}" max="${b}" step="${step}" value="${n}">`
const box=(key,on,desc='')=>`<input type="checkbox" data-cfg="${key}" ${on?'checked':''} aria-label="${desc||key}">`
export const clsHelp=`<p>配置修改即时保存在本机，正在游玩的局面会保留原参数。改变参数后可以同种子试打或跑批量对照。</p>`
export function cfgPanel(cfg,state){
 const edits=Object.keys(cfg.tune)
 const prop=(id,label,lo,hi)=>`<label><span>${label}</span>${f(id,cfg[id],lo,hi,1,label)}</label>`
 const group=(title,controls,note='')=>`<div class="config-group"><h3>${title}</h3><div class="field-grid">${controls.map(a=>prop(...a)).join('')}</div>${note?'<p>'+note+'</p>':''}</div>`
 const stages=cfg.goals.map((g,i)=>{
  const n=i+1,ctl=k=>box(k+'/'+n,cfg[k].includes(n),'第 '+n+' 轮 '+k)
  const head=stageNames[i]
  return `<tr class="${i%4===3?'major':''}"><td><b>${pad(n)}</b> ${head}</td><td>${f('goals/'+i,g,1,1000000,1,'第 '+n+' 轮目标')}</td><td>${f('throws/'+i,cfg.throws[i],2,6,1,'第 '+n+' 轮投数')}</td>
  <td>${num(g/cfg.throws[i])}</td><td><select aria-label="第 ${n} 轮桌面" data-cfg="tables/${i}">${Object.entries(tableNames).map(([k,x])=>opt(k,x,cfg.tables[i])).join('')}</select></td>
  ${n===12?'<td>—</td><td>—</td><td>—</td>':'<td>'+ctl('premium')+'</td><td>'+ctl('freeRings')+'</td><td>'+ctl('sellRings')+'</td>'}</tr>`
 }).join('')
 const weight=(type,label)=>`<div><h3>${label} · 每幕相对权重</h3><table class="numbers"><thead><tr><th>幕</th>${tiers.slice(1).map(t=>'<th>'+t+'</th>').join('')}</tr></thead><tbody>
 ${cfg[type].map((a,j)=>`<tr><td>${j+1}</td>${a.map((x,i)=>'<td>'+f(type+'/'+j+'/'+i,x,0,500)+'</td>').join('')}</tr>`).join('')}
 <tr><td>价</td>${cfg[type==='diceWeights'?'costDie':'costRing'].map((v,i)=>'<td>'+f((type==='diceWeights'?'costDie/':'costRing/')+i,v,1,24)+'</td>').join('')}</tr></tbody></table></div>`
 return `<div class="section-head"><div><h2>改一条规则，再打同一局</h2>${clsHelp}</div><div class="rowbtn">${go('exportCfg',ico('download',16)+' 配置')}${go('importCfg','导入')}${go('reset','恢复默认')}</div></div>
 <div class="design-columns">
 <div class="sheet">
  <div class="flex"><h3>轮次与奖励</h3><span class="note">${cfg.throws.reduce((a,b)=>a+b)} 投上限 · ${cfg.freeRings.length} 次免费戒指</span></div>
  <table class="numbers rounds"><thead><tr><th>轮</th><th>目标分</th><th>投数</th><th>均分线</th><th>桌面</th><th>保底</th><th>送戒</th><th>售戒</th></tr></thead>
  <tbody>${stages}</tbody></table>
  <p>均分线是目标除以投数。保底在免费投掷物第一格抽稀有及以上，若两档都无权重则正常抽。送戒和售戒在该轮结束后发生。</p>
  <div class="flex-wrap">${go('goals90','所有目标 −10%')}${go('goals110','所有目标 +10%')}${go('copyRun','抄入当前局配置')}</div>
 </div>
 <div class="sheet controls">
  ${group('开局与容量',[['initial/0','四面骰',1,14],['initial/1','六面骰',1,14],['hand','补手目标',5,13],['limit','常规出手位',3,6],['ringSlots','戒指槽',1,8],['cardSlots','卡槽',1,4]].filter(x=>!x[0].includes('/')))}
  <div class="field-grid starts"><label>开局四面骰 ${f('initial/0',cfg.initial[0],1,14)}</label><label>开局六面骰 ${f('initial/1',cfg.initial[1],1,14)}</label></div>
  ${group('筹码的来源',[['entryCash','初始余额',0,20],['prize','通关固定',0,15],['surplusCap','溢出上限',0,4],['bankRate','省下每投',0,4],['skip','跳过物件',0,6],['ringSkip','跳过戒指',0,6]])}
  ${group('商店与定价',[['costCard','消耗卡价',1,10],['refresh','刷新基价',1,9],['prune','移除基价',1,15]])}
  <div class="checks"><label>${box('shop',cfg.shop)} 开启商店</label><label>${box('doubleCard',cfg.doubleCard)} 非售戒轮卖两张卡</label></div>
  ${group('落地干预',[['cues','每轮杆数',0,2],['strength','出杆力度',6,17],['chain','连碰系数',0,5],['bridge','第三格加权',1,12]],'N 件连碰合计加分为系数 × N × (N−1)，记在每件上。杆数改为 0 仍可从道具取得。')}
  <label class="widefield">第三格规则<select data-cfg="match">${Object.entries({gap:'只补一处缺口',none:'与前格同权',all:'所有已有标签'}).map(([k,x])=>opt(k,x,cfg.match)).join('')}</select></label>
 </div></div>
 <div class="sheet weight-row">${weight('diceWeights','投掷物')}${weight('ringWeights','戒指')}</div>
 <div class="sheet">
 <div class="flex"><h3>单件改动 · ${edits.length}</h3>${go('items','前往 127 件图鉴 '+ico('right',15),'inline')}</div>
 <p>物件的可调数值和效果说明读取同一字段。冷却、条件与对象集合保留在源码的规则表里。</p>
 <div class="edit-pills">${edits.map(k=>go('item:'+k,label(k)+'　'+index[k].n+' → '+cfg.tune[k])).join('')}</div></div>`
}
export const inputs=(id,value,min=0,max=4294967295)=>`<input type="number" min="${min}" max="${max}" value="${value}" data-set="${id}" aria-label="${id}">`
export function updateConfig(config,target){
 const cfg=structuredClone(config),[k,p,q]=target.dataset.cfg.split('/')
 if(target.type==='checkbox'){
  if(p)cfg[k]=(target.checked?[...cfg[k],+p]:cfg[k].filter(v=>v!==+p)).sort((a,b)=>a-b)
  else cfg[k]=target.checked
 }else{
  const v=target.type==='number'?target.valueAsNumber:target.value
  if(k==='tune'&&index[p].n===v)delete cfg[k][p]
  else if(q!=null)cfg[k][p][q]=v
  else if(p!=null)cfg[k][p]=v
  else cfg[k]=v
 }
 return settings(cfg)
}

