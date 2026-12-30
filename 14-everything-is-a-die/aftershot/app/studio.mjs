import {settings,preset,signature,VERSION,tuningRange,ensure} from '../model/rules.mjs'
import {current} from '../model/current.mjs'
import {list,index,lookup,titles,text,tiers,paths,label,value} from '../model/catalogue.mjs'
import {names,step} from '../model/policy.mjs'
import {newRun,check,move,record,replay} from '../engine/game.mjs'
import {offerChance} from '../model/chances.mjs'
import {summarize,paired} from '../model/metrics.mjs'
import {$,$$,fmt,ico,ac,html,put,btn,art,tip,pad,downloadCSV,download} from './ui.mjs'
import {go,sel,inputs,cfgPanel,updateConfig} from './config.mjs'
import {overview,comparisons,batchPanel,experiments} from './charts.mjs'
import {library,find,probability,report,frame} from './library.mjs'
import {examples,evidence,books,forks} from './cases.mjs'
import {econ} from './experiments.mjs'
import {manual} from './guide.mjs'
import {probe} from './probe.mjs'
import {ledger} from './description.mjs'
import real from '../research/playtest.html'
const code='___WORKER___'
const storage='de-aftershot-studio-v71'
const panels={overview:'全局节奏',manual:'研究手册',cases:'接手样局',items:'物件库',probe:'定向试投',odds:'发牌概率',configure:'参数编辑',batch:'同种子对照',tests:'实验结果',source:'原作实机'}
const views={overview,manual,cases:examples,items:library,odds:probability,configure:cfgPanel,batch:batchPanel,tests:comparisons,source:evidence}
// A change event can fire on pointer-down, before a neighbouring button
// receives its click. Keep the existing controls alive for numeric edits.
function syncElements(old,made){
 const a=Array.from(old.childNodes),b=Array.from(made.childNodes)
 for(const [i,v] of b.entries()){
  const node=a[i]
  if(!node){old.appendChild(v);continue}
  if(v.nodeName!==node.nodeName){node.replaceWith(v);continue}
  if(v.nodeType===3){if(v.data!==node.data)node.data=v.data;continue}
  if(v.nodeType!==1||v.isEqualNode(node))continue
  for(const k of node.getAttributeNames())if(!v.hasAttribute(k))node.removeAttribute(k)
  for(const k of v.getAttributeNames())if(node.getAttribute(k)!==v.getAttribute(k))node.setAttribute(k,v.getAttribute(k))
  if(v.tagName==='INPUT'){node.value=v.value;node.checked=v.checked}
  syncElements(node,v)
 }
 for(const node of a.slice(b.length))node.remove()
}
export function studio(api){
 const {modal,notify,ask,close}=api
 let worker,sourceUrl,root=$('#studio'),lastTime=0,editing=false
 const state={
  panel:'overview',page:0,archive:'release',cfg:settings(current),seed:830000,stage:7,compare:'norings',fork:830000,base:'release',agentA:'mixed',agentB:'mixed',
  batchSeed:950000,n:3,result:null,type:'die',role:'',route:'',rank:'',find:'',focus:'banana',snap:'0',current:api.current,tableType:'die',inspect:'ball',hypothetical:[],drew:8,count:1,size:14
 }
 try{const prev=localStorage.getItem(storage);if(prev)state.cfg=settings(JSON.parse(prev))}catch{}
 function persist(){try{localStorage.setItem(storage,JSON.stringify(state.cfg))}catch{}}
 const single=probe({render,navigate,state,modal,notify,code,config,ask})
 function sidebar(){
  return `<aside class="worknav"><h3>设计台</h3><p>AFTERSHOT　/　7.1</p>
   <div class="sections">${Object.entries(panels).map(([k,t],i)=>go(k,`<span>${pad(i+1)}</span>${t}${k==='batch'&&state.result?.busy?'<i class="point"></i>':''}`,state.panel===k?'active':'')).join('')}</div>
   <div class="run-draft"><label>试玩种子</label>${inputs('seed',state.seed)}
   ${go('launch',ico('play',15)+' 试玩草案','primary wide')}
   <small>草案 ${signature(state.cfg)}</small><small>物理上限 ${state.cfg.solverLimit} 步</small></div></aside>`
 }
 function render(reset=false){
  if(root.hidden)return
  const pos=$('.workbody')?.scrollTop||0,sy=$('.libgrid')?.scrollTop||0,dy=$('.libinfo')?.scrollTop||0,py=$('.odds-scroller')?.scrollTop||0
  const view=state.panel==='probe'?single.view:views[state.panel]
  const content=state.panel==='configure'?cfgPanel(state.cfg,state):view(state,api.current())
  const page=`${sidebar()}<div class="workbody"><div class="workinner">${content}<div class="lab-foot"><span>Dice Everything · Aftershot　/　参数与证据各自保留版本</span><span>发布 ${signature(current)}　基准 ${signature(preset)}</span></div></div></div>`
  if(editing&&!reset){
   const temp=document.createElement('template');temp.innerHTML=page
   syncElements(root,temp.content)
  }else root.innerHTML=page
  if(!reset){
   $('.workbody').scrollTop=pos
   if($('.libgrid'))$('.libgrid').scrollTop=sy
   if($('.libinfo'))$('.libinfo').scrollTop=dy
   if($('.odds-scroller'))$('.odds-scroller').scrollTop=py
  }
 }
 function navigate(key){
  if(!Object.hasOwn(panels,key))return
  state.panel=key;render(true)
 }
 function config(c,note='',next='',stay=false){
  state.cfg=settings(c);persist()
  if(next)navigate(next);else render()
  if(note)notify(note)
 }
 function loadItem(id){
  const d=index[id]
  Object.assign(state,{type:d.type,role:'',rank:'',route:'',find:'',focus:id})
  navigate('items')
  $('.libcard.active')?.scrollIntoView({block:'nearest'})
 }
 function select(field,v){
  const original=state[field]
  if(field==='find'){state.find=v.slice(0,50);return}
  if(typeof original==='number'){
   ensure(v!==''&&Number.isSafeInteger(+v)&&+v>=0&&+v<=4294967295,'请输入有效整数')
   v=+v
   if(field==='n')ensure(v>=1&&v<=384,'样本数范围 1–384')
   if(field==='size'){ensure(v>=2&&v<=120,'袋量范围 2–120');state.drew=Math.min(state.drew,v);state.count=Math.min(state.count,Math.floor(v/2))}
   if(field==='count')ensure(v>=1&&2*v<=state.size,'两类物件数量之和不能大于袋量')
   if(field==='drew')ensure(v>=1&&v<=state.size,'开手数量不能大于袋量')
  }
  state[field]=v
  if(field==='snap')state.hypothetical=[]
  if(field==='seed'||field==='batchSeed')return
  render()
  if(field==='compare')$('.workbody').scrollTop=0
 }
 function saveProb(){
  const s=frame(state,api.current()),r=offerChance(s)
  downloadCSV('offer-'+signature(s.cfg)+'-r'+s.round,[['轮次','类别','编号','名称','限制','第三格是否加权','第一格条件概率','第二格边际','第三格边际','本轮免费','商店','新增后上手'],...list.map(d=>{
   const a=r[d.id]
   return [s.round,titles[d.type],d.code,d.title,a.block,a.linked,a.p1,a.p2,a.p3,a.free,a.shop,a.after]
  })])
 }
 function saveStats(){
  downloadCSV('experiments-'+report.signature,[['策略','配置','起始种子','样本','胜','仅综合胜','仅此方案胜','均胜','对综合差','总分P50','单投峰值P50','用卡投数','总投数','达步数上限'],...Object.values(report.plans).map(t=>[t.title,t.signature,t.first,t.s.n,t.s.won,t.d.a,t.d.b,t.d.both,-t.d.diff,t.s.total,t.s.peak,t.s.sums.cardHands,t.s.shots,t.s.sums.timeout])])
 }
 function savePairs(){
  const r=state.result
  downloadCSV('pairs-'+signature(r.params.b.cfg),[['组别','策略','种子','通过轮数','出手','总分','最高单投','用卡数','出杆','连到三件','花费','删件','戒指'],...['a','b'].flatMap(k=>r[k].map(v=>[k,names[v.p],v.seed,v.pass,v.n,v.total,v.best,v.used,v.calls,v.chain3,v.spent,v.cuts,v.rack.map(label).join(' ')]))])
 }
 function stop(status='stopped',msg=''){
  worker?.terminate();worker=null
  if(!state.result)return
  state.result.status=status;state.result.busy=false;state.result.error=msg
  if(state.panel==='batch')render()
  if(status==='finish')notify('已完成 '+state.result.a.length+' 组配对')
 }
 function startBatch(){
  if(worker)return
  const {cfg,agentA:p,agentB:q,batchSeed:first,n}=state
  ensure(n>=1&&n<=384&&first+n<=4294967296,'种子范围过大')
  const base=({release:current,rated:preset,pilot:report.pilots[0].config,draft:cfg})[state.base]
  const params=structuredClone({a:{cfg:settings(base),p},b:{cfg:settings(cfg),p:q},first,n})
  const r=state.result={params,started:Date.now(),a:[],b:[],busy:true,status:'running'}
  const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
  try{worker=new Worker(url)}catch(e){stop('error',e.message);return}finally{URL.revokeObjectURL(url)}
  const me=worker
  worker.onerror=e=>{if(me===worker)stop('error',e.message||'浏览器未允许后台线程。')}
  worker.onmessage=({data:d})=>{
   if(worker!==me)return
   if(d.type==='error')return stop('error',d.text)
   if(d.type==='finish')return stop('finish')
   r.a.push(d.a);r.b.push(d.b)
   if(d.sample)r.sample=d.sample
   if(state.panel==='batch'&&Date.now()>lastTime+380&&document.activeElement.tagName!=='INPUT'){render();lastTime=Date.now()}
  }
  worker.postMessage(params)
  render()
 }
 function restore(doc,steps=Infinity,label='载入记录'){
  function run(){const s=replay(doc,steps,steps===Infinity);api.load(s)}
  const s=api.current()
  if(!s.notes?.length&&(!s.moves.length||s.phase==='lost'||s.phase==='won'))return run()
  ask('此操作会替换当前第 '+s.round+' 轮进度。请先通过顶栏“记录”保存需要保留的局。',label,run)
 }
 function forkAt(seed){
  const r=forks.rows.find(x=>x.seed===seed),s=newRun(seed,preset)
  ensure(r,'分支不存在')
  while(s.moves.length<r.m)step(s)
  ensure(s.phase==='ring'&&s.round===2&&s.offers.join()===r.offer.join(),'分支复算不一致')
  restore(record(s),Infinity,'接手戒指选择')
 }
 function loadShot(seed,m,preview){
  const d=books[seed]
  if(preview){
   const x=replay(d,m,false)
   modal(ledger(x),'widebox');return
  }
  const at=d.decisions.slice(0,m).findLastIndex(b=>b[0]==='roll')
  const hasCue=d.decisions.slice(at,m).some(b=>b[0]==='cue')
  restore(d,hasCue?at+1:at,'接手这次投掷')
 }
 async function importCfg(){
  const input=document.createElement('input');input.type='file';input.accept='.json,application/json'
  input.onchange=async()=>{
   try{
    const f=input.files[0];ensure(f&&f.size<300000,'配置过大')
    const json=JSON.parse(await f.text())
    config(json.config||json,'已载入配置')
   }catch(e){notify('导入失败。'+e.message)}
  }
  input.click()
 }
 function showSource(anchor){
  sourceUrl??=URL.createObjectURL(new Blob([real],{type:'text/html;charset=utf-8'}))
  modal(`<iframe class="archive" title="原作实机数据" src="${sourceUrl}#${html(anchor)}"></iframe>`,'archive-modal')
 }
 function run(action){
  const [a,p,m]=action.split(':'),cfg=state.cfg
  if(/^p[A-Z]/.test(a))return single.act(a,p)
  if(a==='source'&&p)return showSource(p)
  if(a==='odds'&&state.panel==='items'){
   const d=find(state).find(v=>v.id===state.focus)||find(state)[0]
   if(d){state.tableType=d.type;state.inspect=d.id}
  }
  if(Object.hasOwn(panels,a))return navigate(a)
  switch(a){
   case 'chapter':state.page=+p;render(true);break
   case 'stage':state.stage=+p;render();break
   case 'route':state.route=p;Object.assign(state,{type:'die',role:'',rank:'',find:''});navigate('items');break
   case 'stageOdds':state.snap=String(Math.max(0,report.snapshots.findIndex(r=>r.round===+p+1)));state.hypothetical=[];navigate('odds');break
   case 'economy':{
    const g=econ.groups[+p]
    Object.assign(state,{agentA:'mixed',agentB:g.p,base:'release',batchSeed:econ.first,n:3})
    return config(g.cfg,'已载入 '+g.id+'。默认先跑 3 对，可改为 192 对复核。','batch')
   }
   case 'variant':config(experiments.cases[+p].config,'已载入 B'+p,'batch');break
   case 'launch':return api.start(state.seed,state.cfg,'试玩草案')
   case 'goals90':case 'goals110':config({...cfg,goals:cfg.goals.map(g=>Math.max(1,Math.min(1000000,Math.round(g*(a==='goals90'?.9:1.1))))) });break
   case 'type':Object.assign(state,{type:p,role:'',rank:'',route:'',find:''});render(true);break
   case 'select':state.focus=p;render();$('.libinfo').scrollTop=0;break
   case 'item':return loadItem(p)
   case 'focus':state.inspect=p;render();break
   case 'viewtype':state.tableType=p;state.inspect=list.find(x=>x.type===p&&x.rank).id;render();break
   case 'hypo':state.hypothetical.push(p);render();break
   case 'clearWhat':state.hypothetical=[];render();break
   case 'reset':return config(current,'已还原发布参数')
   case 'copyRun':return config(api.current().cfg,'已抄入当前局规则')
   case 'restoreItem':{const tune={...cfg.tune};delete tune[p];return config({...cfg,tune},'已还原这件物品')}
   case 'test':if(p.startsWith('T'))return config(report.pilots[+p.slice(1)].config,'已载入调参样本 '+p,'batch')
    state.compare=p;render(true);break
   case 'startBatch':return startBatch()
   case 'stop':return stop()
   case 'preset':{
    state.agentA='mixed';state.agentB=p==='same'?'random':'mixed';state.base='release'
    return config({...current,...({zero:{chain:0},flat:{match:'none'},double:{cues:2}}[p]||{})},'已装入示例，点击开始对照')
   }
   case 'saveCase':return download('aftershot-'+p+'.json',books[p])
   case 'trialDownload':return download('aftershot-B-'+state.result.b[0].seed+'.json',state.result.sample)
   case 'trialReplay':return restore(state.result.sample)
   case 'probCsv':return saveProb()
   case 'statsCsv':return saveStats()
   case 'trialCsv':return savePairs()
   case 'branch':return forkAt(+p)
   case 'snapshot':return loadShot(+p,+m,true)
   case 'resumeShot':return loadShot(+p,+m,false)
   case 'flipFork':state.fork=+p;render();break
   case 'forkCsv':return downloadCSV('ring-forks',[['种子','格','选择','脚本原选','通过','总分','第三轮','第四轮'],...forks.rows.flatMap(r=>r.outcomes.map((o,i)=>[r.seed,i+1,i===3?'跳过':label(r.offer[i]),+(i===r.choice),o.pass,o.pts,...o.gain]))])
   case 'exportCfg':return download('config-'+signature(cfg)+'.json',{version:VERSION,signature:signature(cfg),config:cfg})
   case 'importCfg':return importCfg()
   case 'exportResult':{
    const r=state.result;return download('trial-'+r.params.first+'.json',{version:VERSION,...r,stats:{a:summarize(r.a),b:summarize(r.b)},comparison:paired(r.a,r.b)})
   }
  }
 }
 root.addEventListener('click',e=>{
  const b=e.target.closest('[data-lab]');if(!b||b.disabled)return
  try{run(b.dataset.lab)}catch(e){console.error(e);notify(e.message)}
 })
 root.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.target.blur();return}
  if(e.key==='Enter'&&e.target.classList.contains('plot-pick'))run(e.target.dataset.lab)
 })
 root.addEventListener('change',e=>{
  const t=e.target
  try{
   editing=t.type==='number'
   if(t.dataset.probe)return single.change(t)
   if(t.dataset.set)select(t.dataset.set,t.value)
   if(t.dataset.cfg)config(updateConfig(state.cfg,t))
  }catch(e){editing=false;render();notify(e.message)}
  finally{editing=false}
 })
 root.addEventListener('input',e=>{
  if(e.target.dataset.set==='find'){
   const n=e.target.selectionStart,v=e.target.value
   state.find=v.slice(0,50)
   if(e.isComposing)return
   render()
   const t=$('[data-set=find]');t.focus({preventScroll:true});t.setSelectionRange(n,n)
  }
 })
 root.addEventListener('compositionend',e=>{
  if(e.target.dataset.set==='find'){state.find=e.target.value.slice(0,50);render();$('[data-set=find]')?.focus({preventScroll:true})}
 })
 return {cfg:()=>state.cfg,open:()=>render()}
}

