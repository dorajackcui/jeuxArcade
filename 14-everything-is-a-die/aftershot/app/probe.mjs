import {pairTurn,pattern,presets,benchSummary,cues,states,scenarioDesc} from '../model/bench.mjs'
import {index,dice,rings,cards,label,titles,text} from '../model/catalogue.mjs'
import {signature,ensure,tableNames,settings} from '../model/rules.mjs'
import {X,Z} from '../geometry/objects.mjs'
import {go,opt} from './config.mjs'
import {ledger} from './description.mjs'
import {$,tip,fmt,num,pct,signed,art,toy,ico,disable,downloadCSV,download,html} from './ui.mjs'

function field(k,options,value,lab=''){
 const opts=Object.entries(options).map(([id,x])=>opt(id,x,''+value)).join('')
 return `<label>${lab}<select data-probe="${k}" aria-label="${lab||k}">${opts}</select></label>`
}
function slot(q,k,i){
 const arr=k==='dice'?dice:k==='rings'?rings:cards
 const id=k==='card'?q[k]:q[k][i]
 const empty=(k==='dice'?'投掷物 ':k==='rings'?'戒指 ':'卡片')+(k==='card'?'':i+1)
 const key=k==='card'?k:k+'-'+i
 const options='<option value="">'+empty+'</option>'+arr.map(d=>`<option value="${d.id}" ${d.id===id?'selected':''} ${k==='rings'&&q.rings.includes(d.id)&&id!==d.id?'disabled':''}>${d.code}　${d.title}</option>`).join('')
 return `<div class="p-slot ${id?'':'vacant'}"><span ${id?tip(id):''}>${id?art(id):ico(k==='card'?'card':k==='rings'?'ring':'roll',16)}</span>
 <select aria-label="${empty}" data-probe="${key}">${options}</select></div>`
}
function opts(q){
 const r={card:'去掉消耗卡',cue:'取消出杆',felt:'换成标准台',rings:'卸下所有戒指',release:'换成发布参数'}
 q.rings.forEach((k,i)=>{if(k)r['ring'+i]='卸下 '+label(k)})
 q.dice.forEach((k,i)=>{if(k)r['dice'+i]='替换第 '+(i+1)+' 槽 '+label(k)})
 return r
}
function miniature(s){
 const {result:r,board:b,original,strike}=s.turn
 const fac=b.factor||1
 const x=v=>160+v*32/fac,y=v=>116+v*32/fac
 const row=i=>r.rows[b.ids[i].owner]
 const line=(p,q,cls)=>`<path class="${cls}" d="M${x(p[0])} ${y(p[2])}L${x(q[0])} ${y(q[2])}"/>`
 const before=original?.board.last
 const motion=before?before.map((p,i)=>line(p,b.last[i],'trace-move')).join(''):''
 const ray=strike&&!strike.protected?b.transfers.map(([,a,c])=>line(before[a],before[c],'trace-hit')).join(''):''
 const pieces=b.last.map((p,i)=>{
  const t=row(i),sz=['cup','pig','stick'].includes(t.k)?26:36
  const obj=toy(t.k,true).replace('<svg ',`<svg x="${-sz/2}" y="${-sz/2}" width="${sz}" height="${sz}" `)
  return `<g transform="translate(${x(p[0])} ${y(p[2])})" ${tip(t.id)}>
  ${t.hit?`<circle r="${sz*.62}" fill="#ffe19426" stroke="${t.start?'#fff':'#ffd064'}" stroke-width="2"/>`:''}${obj}
  ${t.bodies[0]===i?`<circle cx="12" cy="-12" r="9" fill="#161e30"/><text x="12" y="-8.1" font-size="11" font-weight="700" text-anchor="middle" fill="white">${t.i+1}</text>`:''}</g>`
 }).join('')
 return `<svg class="probe-map" role="img" aria-label="物理模拟结束后的俯视位置" viewBox="0 0 320 232">
 <rect x="4" y="4" rx="17" width="312" height="224" fill="#133c43" stroke="#315465" stroke-width="3"/>
 <rect x="${x(-X*fac)}" y="${y(-Z*fac)}" width="${64*X}" height="${64*Z}" rx="8" fill="#14605d" stroke="#39928a" stroke-width="1.3"/>
 <circle cx="160" cy="116" r="${32*1.86/fac}" fill="#1e6965" stroke="#7cbdb0" stroke-dasharray="4 5"/>
 ${motion}${ray}${pieces}</svg>`
}
function outcome(result,i,name){
 const {s,row:r,notes}=result
 const rows=s.turn.result.rows
 return `<article class="sheet p-side"><div class="flex"><h3>${i?'B':'A'}　${name}</h3>${go('pBill:'+i,'逐件算分 '+ico('right',14),'inline')}</div>
 <div class="p-tally"><strong>${fmt(r.score)}</strong><span>初掷 ${fmt(r.initial)}　·　${r.chain?r.chain+' 连 · '+r.flips+' 件翻面':'没出杆'}${r.protected?' · 已保护':''}</span></div>
 <div class="p-stage">${miniature(s)}<div class="p-split">${rows.map((x,j)=>`<div ${tip(x.id)}><small>${j+1}</small><span>${label(x.id)}${x.d.temp?'*':''}</span><b>${fmt(x.score)}</b></div>`).join('')}</div></div>
 ${notes.length?`<p>${notes.join('。')}</p>`:''}
 </article>`
}
function summary(r){
 const d=benchSummary(r.rows)
 const diff=(v,n=1)=>(v>0?'+':'')+num(v,n)
 const cv=(k,f=num)=>`<tr><th>${k[1]}</th><td>${f(d.a[k[0]])}</td><td>${f(d.b[k[0]])}</td></tr>`
 return `<div class="sheet p-evidence"><div class="flex"><h3>${r.busy?'正在计算':'配对结果'}　${d.n} / ${r.q.n} 组</h3><div class="rowbtn">
 ${go('pData','实验 JSON')+go('pCsv','逐投 CSV')+go('pExtreme:up','A 优势最大')+go('pExtreme:down','A 劣势最大')}</div></div>
 <div class="p-insights"><div>
 <strong>${diff(d.average)}</strong><span>平均每投分差 A−B</span>
 <p>配对分差中位数 ${signed(d.median)}。A 更高 ${d.plus} 次，打平 ${d.same} 次，B 更高 ${d.minus} 次。</p>
 <div class="probe-track">${[d.plus,d.same,d.minus].map((v,i)=>`<i style="width:${100*v/d.n}%;background:${['#68e3bf','#7f93b5','#ffa876'][i]}"></i>`).join('')}</div>
 <p>起点 ${r.q.seed}，每对用相同种子和同一投次。更换物件可能影响全桌轨迹。翻面与连碰统计实际试杆，计分采用安全网决定后的结果。</p></div>
 <table><thead><tr><th>单投结果</th><th>A</th><th>B</th></tr></thead><tbody>
 ${cv(['score','平均分'])}${cv(['scores','P10 / P50 / P90'],xs=>xs.map(fmt).join(' / '))}
 ${cv(['long','至少三连'],v=>pct(v))}${cv(['changed','有物件翻面'],v=>pct(v))}
 ${cv(['wall','平均碰边件数'])}${cv(['earn','平均额外筹码'])}${cv(['growth','平均永久加分'])}${cv(['timeout','达到步数上限'],fmt)}
 </tbody></table></div></div>`
}
export function probe({render,navigate,state,modal,notify,code,config,ask}){
 let q=pattern(),run,worker,cache,key='',previewSeed=q.seed,when=0
 const on=()=>state.panel==='probe'
 const stop=()=>{worker?.terminate();worker=null;if(run)run.busy=false}
 function reset(){stop();run=null;cache=null;previewSeed=q.seed}
 function view(){
  const cfg=state.cfg,k=signature(cfg)
  if(key!==k){key=k;reset()}
  const o=opts(q)
  if(!o[q.omit])q.omit='card'
  cache??=pairTurn(q,cfg,previewSeed)
  const delta=cache[0].row.score-cache[1].row.score
  const pre=Object.fromEntries(presets.map((v,i)=>[i,v[0]]))
  const set=`<select aria-label="预置实验" data-probe="case"><option value="">加载示例组合</option>${Object.entries(pre).map(([i,t])=>opt(i,t,'')).join('')}</select>`
  const alt=field('replacement',Object.fromEntries(dice.map(d=>[d.id,d.code+'　'+d.title])),q.replacement,'换成')
  const batch=run?.busy?go('pStop','停止采样','minor'):go('pRun','多投对照','primary')
  const first=run&&previewSeed!==q.seed
  return `<div class="section-head"><div><h2>锁定一手，只改一个条件</h2><p>绕过发牌与价格，直接观察单投的变化。使用草案 ${k}，不影响正在玩的局。</p></div><div class="rowbtn">${set}${go('pLoad','读入配方')}${go('pReset','重置')}</div></div>
   <div class="sheet p-controls">
   <div class="p-objects">${q.dice.map((_,i)=>slot(q,'dice',i)).join('')}${q.rings.map((_,i)=>slot(q,'rings',i)).join('')}</div>
   <div class="p-config">${slot(q,'card')}${field('state',states,q.state,'状态')}${field('table',tableNames,q.table,'桌面')}${field('cue',cues,q.cue,'出杆')}${field('omit',o,q.omit,'B 组')}${q.omit.startsWith('dice')?alt:''}</div>
   <div class="flex"><p>${scenarioDesc[q.state]} 看板从左至右依次出手，忽略空槽。</p>${go('pSave','保存配方','inline')}</div></div>
   <div class="p-run"><div class="flex-wrap"><label>种子 <input data-probe="seed" aria-label="试投种子" type="number" min="0" max="4294967295" value="${q.seed}"></label>${go('pNext','换个落点')}${field('n',{16:'16 对',64:'64 对',256:'256 对'},q.n)}${batch}</div>
   <div class="flex-wrap">${first?go('pReturn','回到起点','inline'):''}<span>种子 ${previewSeed}　A−B</span><b class="${delta<0?'red':'green'}">${signed(delta)}</b></div></div>
   ${run?.rows.length?summary(run):''}
   <div class="p-results">${outcome(cache[0],0,'基准手牌')+outcome(cache[1],1,o[q.omit]+(q.omit.startsWith('dice')?' → '+label(q.replacement):''))}</div>
   <p>白圈是首击件，黄圈是连碰成员。虚线连接出杆前后的位置，金线标出传递双方原位置。图标表示落点，姿势与点数见逐件算分。多刚体仍占一格，星号为临时件。</p>
   <p>这里不会模拟余下几投。抽牌、额外球杆、下投蓄势和购物折扣等效果的长期价值请到“同种子对照”里看。定向试投可构造正常开局无法获得的组合。补齐袋量用四面骰，桌面优先使用上面的选择。</p>`
 }
 function change(t){
  const [k,i]=t.dataset.probe.split('-'),v=t.value
  if(k==='case'){if(v==='')return;q=pattern(+v)}
  else if(k==='dice'||k==='rings'){
   ensure(k!=='dice'||v||q.dice.filter(Boolean).length>1,'至少留一件投掷物')
   q[k][i]=v
  }else if(k==='seed'||k==='n'){
   ensure(v!==''&&Number.isInteger(+v)&&+v>=0&&+v<=4294967295,'种子需为 0 到 4294967295 之间的整数')
   q[k]=+v
  }else q[k]=v
  reset();render()
 }
 function start(){
  stop()
  ensure(q.seed+q.n<=4294967296,'种子范围超出上限')
  const cfg=state.cfg
  run={q:structuredClone(q),cfg,rows:[],busy:true}
  const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
  try{worker=new Worker(url)}catch(e){stop();throw e}finally{URL.revokeObjectURL(url)}
  const me=worker
  const fail=text=>{if(worker!==me)return;stop();if(on())render();notify(text)}
  worker.onerror=e=>fail(e.message||'线程启动失败')
  worker.onmessage=({data:d})=>{
   if(worker!==me)return
   if(d.type==='error')return fail(d.text)
   if(d.type==='finish'){stop();if(on())render();return}
   run.rows.push(d.pair)
   if(on()&&Date.now()>when+320&&document.activeElement?.tagName!=='INPUT'){render();when=Date.now()}
  }
  worker.postMessage({type:'bench',cfg,q,first:q.seed,n:q.n});render()
 }
 function loadFile(){
  const file=document.createElement('input')
  file.type='file';file.accept='.json,application/json'
  file.onchange=async()=>{
   try{
    const f=file.files[0];ensure(f&&f.size<2000000,'文件过大')
    const doc=JSON.parse(await f.text()),h=doc.q
    ensure(doc.kind==='isolated'&&h,'请选择由定向试投保存的 JSON')
    const cfg=settings(doc.config??doc.cfg)
    ensure(doc.signature===signature(cfg),'配置与标记不符')
    for(const [key,type] of [['dice','die'],['rings','ring']]){
     ensure(Array.isArray(h[key])&&h[key].length===6&&h[key].every(k=>typeof k==='string'&&(!k||index[k]?.type===type)),'试投物品有误')
    }
    ensure(typeof h.card==='string'&&(!h.card||index[h.card]?.type==='card')&&typeof h.replacement==='string'&&index[h.replacement]?.type==='die','卡片或替换物有误')
    ensure(['cue','omit','state','table'].every(k=>typeof h[k]==='string')&&Object.hasOwn(opts(h),h.omit),'对照选项错误')
    ensure(Number.isInteger(h.seed)&&h.seed>=0&&h.seed<=4294967295&&[16,64,256].includes(h.n),'试投种子或样本数有误')
    const p=doc.previewSeed??h.seed
    ensure(Number.isInteger(p)&&p>=h.seed&&p<=4294967295&&p<h.seed+h.n,'样例种子有误')
    const test=pairTurn(h,cfg,p)
    const load=()=>{
     q=h;reset();previewSeed=p;key=signature(cfg);cache=test
     config(cfg,'已恢复试投配方。'+(doc.rows?'批量结果请重新运行。':''),'probe')
    }
    if(key!==signature(cfg))ask('将使用保存的参数 '+signature(cfg)+' 更新当前草案，正在游玩的局不会改变。','载入试投配方',load,'保留当前草案')
    else load()
   }catch(err){notify('无法读入。'+err.message)}
  }
  file.click()
 }
 function act(a,p){
  if(a==='pLoad')return loadFile()
  if(a==='pSeed'){
   const type=index[p].type
   if(type==='card'){q.card=p;q.omit='card'}
   if(type==='ring'){
    const i=q.rings.includes(p)?q.rings.indexOf(p):Math.max(0,q.rings.indexOf(''))
    q.rings[i]=p;q.omit='ring'+i
   }
   if(type==='die'){q.dice[0]=p;q.omit='dice0';q.replacement=p==='six'?'four':'six'}
   reset();navigate('probe');return
  }
  if(a==='pReset'){q=pattern();reset();render()}
  if(a==='pNext'){q.seed=(q.seed+1)>>>0;reset();render()}
  if(a==='pBill')modal(ledger(cache[+p].s),'widebox')
  if(a==='pSave')download('hand-'+q.seed+'.json',{kind:'isolated',q,previewSeed,config:state.cfg,signature:key,samples:cache.map(t=>t.row)})
  if(a==='pRun')start()
  if(a==='pStop'){stop();render()}
  if(a==='pReturn'){previewSeed=q.seed;cache=null;render()}
  if(a==='pExtreme'){
   const diff=([a,b])=>(a.score-b.score)*(p==='up'?1:-1)
   const pick=run.rows.reduce((a,b)=>diff(a)>diff(b)?a:b)
   previewSeed=pick[0].seed;cache=null;render()
   $('.p-results').scrollIntoView({block:'nearest'})
  }
  if(a==='pData')download('hand-pairs-'+q.seed+'.json',{kind:'isolated',...run,signature:key,summary:benchSummary(run.rows)})
  if(a==='pCsv')downloadCSV('hand-pairs-'+q.seed,[['组别','种子','实得','初掷','连碰','翻面件数','安全网','碰边件数','全台倍率','永久加分','额外筹码','达步数上限'],...run.rows.flatMap(row=>row.map((a,i)=>[i?'B':'A',a.seed,a.score,a.initial,a.chain,a.flips,a.protected,a.wall,a.global,a.growth,a.earn,a.timeout]))])
 }
 return {change,view,act}
}

