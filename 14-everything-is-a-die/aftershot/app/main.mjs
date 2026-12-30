import {annotate,at} from '../engine/feedback.mjs'
import {board} from './board.mjs'
import {newRun,select,check,die,hand,move,limit,cardReason,canAim,record,replay,context,shots,goal} from '../engine/game.mjs'
import {lookup,label,text,index,titles} from '../model/catalogue.mjs'
import {current as preset} from '../model/current.mjs'
import {table,signature,ensure,settings} from '../model/rules.mjs'
import {ready,pointAt} from '../engine/table.mjs'
import {aimAt,suggest} from '../model/policy.mjs'
import {bar,scorecard,action,top,foot,bench,market} from './playview.mjs'
import {tags,detail,terms,ledger,bagView,route,chance} from './description.mjs'
import {rules,options,confirmUse,replacement,history,glossary,feedback} from './dialogs.mjs'
import {studio} from './studio.mjs'
import {$,$$,put,fmt,html,ico,btn,ac,art,rngSeed,download} from './ui.mjs'
const storage='de-aftershot-71',get=k=>{try{return localStorage.getItem(storage+k)}catch{}},set=(k,v)=>{try{localStorage.setItem(storage+k,v)}catch{}}
const u={aim:null,undo:null,busy:false,tab:'game',speed:[0,1,2,3].includes(Number(get('speed')))&&get('speed')!==null?Number(get('speed')):1,audio:get('sound')==='on'}
let s,tabletop,lab,fade,confirm,tipItem,shift=false,lock=false,ctx,lastAim=null,cardAim=false
const dlg=$('#dialog'),bubble=$('#bubble')
const onGame=()=>u.tab==='game'&&!dlg.open&&!u.busy
function noise(k){
 if(!u.audio)return
 try{
  ctx??=new AudioContext()
  if(ctx.state==='suspended')ctx.resume()
  const duration=k==='roll'?.36:k==='pay'?.18:.088,n=Math.floor(ctx.sampleRate*duration)
  const buf=ctx.createBuffer(1,n,ctx.sampleRate),d=buf.getChannelData(0)
  for(let i=0;i<n;i++){
   const t=i/ctx.sampleRate
   const hit=k==='roll'?(t*15%1)*.055:k==='pay'?t%.079:t
   d[i]=((Math.random()*2-1)*.36+Math.sin(hit*(k==='pay'?6300:k==='cue'?1920:3120))*.4)*Math.exp(-95*hit)*(1-i/n)*.53
  }
  const node=ctx.createBufferSource();node.buffer=buf;node.connect(ctx.destination);node.start()
 }catch{}
}
function hide(){tipItem=null;bubble.hidden=true}
function notify(m){
 clearTimeout(fade);const el=$('#notice')
 ;(dlg.open?dlg:document.body).appendChild(el);el.textContent=m;el.classList.add('show')
 fade=setTimeout(()=>el.classList.remove('show'),2600)
}
function store(){
 set('',JSON.stringify(record(s)))
}
function close(){
 hide();confirm=null
 if(dlg.open)dlg.close()
 document.body.appendChild(bubble);document.body.appendChild($('#notice'))
}
function modal(body,wide=''){
 close();dlg.className=wide
 dlg.replaceChildren()
 dlg.innerHTML=ac('close','关闭','close')+`<div class="dialog-inside">${body}</div>`
 dlg.appendChild(bubble);dlg.appendChild($('#notice'))
 dlg.showModal();dlg.scrollTop=0;$('.dialog-inside').scrollTop=0
}
function ask(body,yes,resolve,cancel='先保留当前局'){
 modal(`<h2>${yes}</h2><p>${body}</p><div class="dlg-actions">${btn('close',cancel,'minor')}${btn('yes',yes,'primary')}</div>`,'compact')
 confirm=resolve
}
function showTag(target,px,py){
 if(!target||u.busy||!lookup(target.dataset.tip))return hide()
 const k=target.dataset.tip,id=+target.dataset.uid
 tipItem={target,px,py}
 const card=s.cards.includes(k),why=card&&cardReason(s,k)
 const info=target.closest('#studio')?detail(lab.cfg(),k):tags(s,k,id,!!target.closest('#market .offer:not(.sold)'))
 bubble.innerHTML=info+(why&&target.closest('#play')?'<p class="tiny">'+why+'</p>':'')+(shift?terms():'')
 bubble.hidden=false
 const w=bubble.offsetWidth,h=bubble.offsetHeight
 bubble.style.left=Math.min(innerWidth-w-9,Math.max(8,px+(px+w+28>innerWidth?-w-15:15)))+'px'
 bubble.style.top=Math.min(innerHeight-h-8,Math.max(8,py+h+12<innerHeight?py+12:py-h-11))+'px'
}
function choose(body){
 const b=s.turn.board
 const [x,,z]=b.last[body],owner=b.ids[body].owner
 let best=null,d=Infinity
 b.last.forEach(([a,,c],i)=>{
  if(b.ids[i].owner===owner)return
  const v=Math.hypot(a-x,c-z)
  if(v<d){d=v;best=i}
 })
 u.aim={body,target:best,angle:best==null?0:pointAt(b,body,[b.last[best][0],b.last[best][2]]),manual:false}
}
function aim(body=null){
 if(!canAim(s))return
 const b=s.turn.board
 if(body==null){
  const [i,angle,j]=aimAt({rows:s.turn.result.rows,ids:b.ids,framesList:b.last})
  u.aim={body:i,angle,target:j??null,manual:false}
 }else choose(body)
 reAim()
}
function reAim(){
 tabletop.aim(u.aim);put('#play',action(s,u));put('#table-foot',foot(s,u))
 $('#board').classList.toggle('aiming',!!u.aim);hide()
}
function steer(delta){if(!u.aim)return
 u.aim.angle=Math.atan2(Math.sin(u.aim.angle+delta),Math.cos(u.aim.angle+delta));u.aim.target=null;u.aim.manual=true;reAim()
}
function tap(hit,pt,e){
 if(!onGame())return
 if(s.phase==='ready'){
  if(hit<0)return
  const cur=context(s).active[tabletopOwner(hit)]
  if(cur)modal(detail(s.cfg,cur.k,cur),'compact')
  return
 }
 if(s.phase!=='landed')return
 const b=s.turn.board
 if(!u.aim){
  if(hit<0)return
  if(e.target.closest('[data-marker]')||!canAim(s))return modal(ledger(s,b.ids[hit].owner),'widebox')
  aim(hit);return
 }
 if(e.shiftKey&&hit>=0||hit===u.aim.body)return aim(hit)
 if(hit>=0)pt=[b.last[hit][0],b.last[hit][2]]
 u.aim.angle=pointAt(b,u.aim.body,pt);u.aim.target=hit>=0?hit:null;u.aim.manual=true;reAim()
}
import {bodiesFor} from '../geometry/cards.mjs'
const tabletopOwner=hit=>bodiesFor(context(s).keys)[hit]?.owner
function drawHeader(){put('#bar',bar(s,u))}
function paint(show=true){
 hide();drawHeader()
 const shopping=!['landed','ready'].includes(s.phase)
 document.body.classList.toggle('shopping',shopping)
 $('#board').classList.toggle('aiming',!!u.aim)
 put('#score',scorecard(s));put('#play',action(s,u))
 put('#table-head',top(s,u));put('#table-foot',foot(s,u));put('#bench',bench(s,u))
 $('#market').hidden=!shopping;put('#market',market(s))
 if(!show)return
 $('#board').classList.toggle('waiting',s.phase==='ready'&&!s.selected.length)
 if(s.phase==='landed'){
  const t=s.turn
  tabletop.show(t.board,t.ctx.active.map(x=>x.k),table(s),t.result,u.aim)
 }else if(!shopping){
  const active=s.selected.length?context(s).active.map(x=>x.k):[]
  tabletop.stage(active,table(s))
 }else tabletop.stage([],table(s))
}
function refresh(){
 check(s);store();paint()
}
function pick(id){
 if(s.phase!=='ready'){
  if(u.aim&&s.selected.includes(id))return aim(s.turn.board.ids.findIndex(d=>d.owner===s.selected.indexOf(id)))
  if(s.phase==='landed'&&s.selected.includes(id))return modal(ledger(s,s.selected.indexOf(id)),'widebox')
  const d=die(s,id);if(d)modal(detail(s.cfg,d.k,d),'compact')
  return
 }
 u.undo=null
 if(s.selected.includes(id))select(s,s.selected.filter(n=>n!==id))
 else if(s.selected.length<limit(s))select(s,[...s.selected,id])
 else return notify('已满。先点击一件亮起的手牌取消选择。')
 refresh()
}
function unbusy(){
 document.body.classList.remove('busy')
 u.busy=false
}
async function command(arr){
 if(u.busy)return
 hide();close()
 const animate=arr[0]==='roll'||arr[0]==='cue',guard=record(s)
 u.busy=true;u.undo=null
 document.body.classList.add('busy')
 try{
  const out=move(s,arr,animate)
  if(arr[0]!=='card'||!canAim(s))u.aim=null
  check(s);store()
  if(animate){
   $('#board').classList.remove('aiming')
   noise(arr[0])
   await tabletop.animate(out.sim,s.turn.ctx.active.map(d=>d.k),table(s),u.speed)
   if(out.protectedShot)notify('安全网保留了初掷的 '+fmt(s.turn.first)+' 分')
  }else if(arr[0]==='pay'||arr[0]==='buy'||arr[0]==='take')noise('pay')
  else noise('tap')
  if(out?.card)notify(label(out.card)+' 已使用　'+out.extra)
  if(out?.kind==='take'&&out.k)notify('获得 '+label(out.k))
  if(out?.kind==='cut')notify('已移除 '+label(out.k))
  paint()
 }catch(e){
  s=replay(guard);store();u.aim=null;paint();console.warn(e);notify('本操作未执行。'+e.message)
 }finally{unbusy()}
}
function saving(){
 download('aftershot-'+s.seed+'-'+signature(s.cfg)+'-'+s.throws+'.json',record(s))
}
function setTab(tab){
 hide();close()
 u.tab=tab;$('#studio').hidden=tab!=='studio';$('#game').hidden=tab!=='game'
 document.body.classList.toggle('labmode',tab==='studio')
 if(tab==='studio'){drawHeader();lab.open()}else{paint();requestAnimationFrame(tabletop.resize)}
}
function resume(next){
 u.undo=null;u.aim=null;s=next;store();setTab('game')
}
function offerStart(seed,cfg,label='开始新局'){
 const fresh=newRun(seed,cfg)
 if(!s.notes?.length&&(!s.moves.length||['won','lost'].includes(s.phase)))return resume(fresh)
 ask('当前第 '+s.round+' 轮的进度及标记将被替换。新种子 '+seed+'，配置 '+signature(fresh.cfg)+'。',label,()=>resume(fresh))
}
const eventNow=()=>{
 if(u.aim)return 'cue'
 return ({ready:'roll',landed:'pay',shop:'next'})[s.phase]
}
function transit(a){
 if(!a||u.busy)return
 const [k,p,q,r]=a.split('-'),i=Number(p)
 switch(k){
  case 'close':close();break
  case 'yes':{const fn=confirm;close();fn?.();break}
  case 'game':return setTab('game')
  case 'studio':return setTab('studio')
  case 'sound':u.audio=!u.audio;noise('tap');set('sound',u.audio?'on':'off');drawHeader();break
  case 'speed':u.speed=({0:1,1:2,2:3,3:0})[u.speed];set('speed',String(u.speed));drawHeader();notify(u.speed?u.speed+' 倍速度':'跳过动画，物理照常结算');break
  case 'options':modal(options(s),'narrow');break
  case 'rand':$('#newseed').value=rngSeed();break
  case 'manual':{
   const n=$('#newseed').valueAsNumber;ensure(Number.isInteger(n)&&n>=0&&n<4294967296,'请输入 0 到 4294967295 内的整数')
   offerStart(n,s.cfg);break
  }
  case 'restore':offerStart(rngSeed(),preset);break
  case 'repeat':offerStart(s.seed,s.cfg);break
  case 'fresh':offerStart(rngSeed(),s.cfg);break
  case 'save':saving();break
  case 'import':$('#file').value='';$('#file').click();break
  case 'history':modal(history(s),'widebox');break
  case 'note':modal(feedback(s),'narrow');$('#note-body').focus();break
  case 'pin':annotate(s,$('#note-topic').value,$('#note-body').value);store();close();notify('已标记。可从“记录”导出或接手。');break
  case 'dropnote':{
   const item=s.notes[i]
   return ask('移除“'+item.topic+'”这条标记。游戏进度不受影响。','删除标记',()=>{s.notes.splice(i,1);store();modal(history(s),'widebox')},'取消')
  }
  case 'returnnote':{
   const item=s.notes[i],doc=record(s)
   return ask('回到 '+at(item)+'。之后的操作与标记将被替换，想保留完整分支可以先导出。','从标记处继续',()=>{
    const a=replay(doc,item.step,false)
    if(a.phase==='ready'&&item.selected.length<=limit(a))select(a,item.selected)
    resume(a)
   },'取消')
  }
  case 'past':{
   const a=replay(record(s),i,false)
   modal(ledger(a)+`<div class="dlg-actions">${btn('history','返回记录','minor')}${btn('branch-'+i,'从初掷再试','primary')}</div>`,'widebox')
   break
  }
  case 'branch':{
   const doc=record(s),n=doc.decisions.slice(0,i).findLastIndex(d=>d[0]==='roll')
   ensure(n>=0,'没有这次投掷')
   ask('将回到该投首落，重做补杆和之后的选择。当前分支会被替换，请先导出需要保留的记录。','从这里再试',()=>resume(replay(doc,n+1,false)))
   break
  }
  case 'guide':modal(rules(s),'widebox');break
  case 'glossary':modal(glossary(s),'widebox');break
  case 'bag':modal(bagView(s),'widebox');break
  case 'route':modal(route(s),'widebox');break
  case 'odds':modal(chance(s),'standard');break
  case 'see':modal(detail(s.cfg,p)+terms(),'compact');break
  case 'pick':pick(i);break
  case 'card':modal(confirmUse(s,i),'compact');break
  case 'use':return command(['card',i])
  case 'clear':u.undo=null;select(s,s.selected.length?[]:s.hand.slice(0,limit(s)));refresh();break
  case 'undo':select(s,u.undo);u.undo=null;refresh();break
  case 'suggest':u.undo??=s.selected.slice();select(s,suggest(s));refresh();notify('已按手中效果和成长选件，未预演落点');break
  case 'roll':if(!s.selected.length)return notify('先从下方选至少一件');return command(['roll'])
  case 'aim':aim();break
  case 'assist':aim(u.aim.body);break
  case 'turnl':steer(-Math.PI/36);break
  case 'turnr':steer(Math.PI/36);break
  case 'cancel':u.aim=null;reAim();break
  case 'cue':return command(['cue',u.aim.body,u.aim.angle])
  case 'calc':modal(ledger(s),'widebox');break
  case 'pay':case 'bank':{
   const armed=s.used.filter(t=>['power','net','echo'].includes(t))
   const pay=()=>command(['pay',k==='bank'])
   if(!s.turn.strike&&armed.length)return ask(armed.map(label).join('、')+' 只在出杆时生效。直接收分会消耗这些卡片。','仍然收分',pay,'返回瞄准')
   return pay()
  }
  case 'skip':return command(['take',-1])
  case 'take':case 'buy':{
   const id=k==='buy'?s.shop[i].k:s.offers[i],d=index[id]
   if(d.type==='ring'&&s.rings.length>=s.cfg.ringSlots||d.type==='card'&&s.cards.length>=s.cfg.cardSlots)return modal(replacement(s,k,i),'standard')
   return command([k,i])
  }
  case 'swap':return command([p,+q,+r])
  case 'cut':if(!p)return modal(bagView(s,true),'widebox')
   return ask('移除 #'+p+' '+label(die(s,i).k)+'，本局不可取回。','确认移除',()=>command(['cut',i]))
  case 'refresh':case 'next':return command([k])
 }
}

function runAction(a){try{return Promise.resolve(transit(a)).catch(e=>notify(e.message))}catch(e){notify(e.message)}}
function hooks(){
 document.addEventListener('click',e=>{
  if(e.target===dlg){
   const r=dlg.getBoundingClientRect()
   if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)close()
  }
  const b=e.target.closest('[data-a]')
  if(b&&!b.disabled){hide();runAction(b.dataset.a)}
 })
 document.addEventListener('pointerover',e=>{
  const target=e.target.closest('[data-tip]')
  if(!target||!target.isConnected)return hide()
  if(tipItem?.target!==target)showTag(target,e.clientX,e.clientY)
 })
 document.addEventListener('pointerout',e=>{if(tipItem&&!tipItem.target.contains(e.relatedTarget))hide()})
 document.addEventListener('scroll',hide,true)
 dlg.addEventListener('cancel',e=>{e.preventDefault();close()})
 document.addEventListener('keydown',e=>{
  if(e.key==='Shift'&&!shift){shift=true;if(tipItem)showTag(tipItem.target,tipItem.px,tipItem.py)}
  if(!onGame()||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,textarea,select'))return
  if(e.key==='Escape'&&u.aim)return runAction('cancel')
  if(e.code==='Space'){e.preventDefault();return runAction(eventNow())}
  if(e.key==='ArrowLeft'&&u.aim)return steer(-Math.PI/180)
  if(e.key==='ArrowRight'&&u.aim)return steer(Math.PI/180)
  if(/^[1-9]$/.test(e.key)&&s.phase==='ready'&&s.hand[+e.key-1])return pick(s.hand[+e.key-1])
  if(e.key.toLowerCase()==='n'){e.preventDefault();return runAction('note')}
  if(e.key.toLowerCase()==='a'&&canAim(s))return aim()
  if(e.key.toLowerCase()==='s'&&s.phase==='ready')return runAction('suggest')
 })
 document.addEventListener('keyup',e=>{
  if(e.key==='Shift'){shift=false;if(tipItem)showTag(tipItem.target,tipItem.px,tipItem.py)}
 })
 window.addEventListener('blur',()=>{shift=false;hide()})
 $('#file').addEventListener('change',async e=>{
  const f=e.target.files?.[0];if(!f)return
  try{
   ensure(f.size<3000000,'文件超过 3 MB')
   const doc=JSON.parse(await f.text())
   const next=replay(doc)
   const ok=()=>{resume(next);notify('复算一致，已恢复第 '+next.round+' 轮')}
   if(s.moves.length||s.notes?.length)ask('已复算 '+next.throws+' 投，共 '+fmt(next.total)+' 分。导入将替换当前进度。','恢复此记录',ok)
   else ok()
  }catch(e){notify('没有载入。'+e.message)}
 })
}
async function boot(){
 await ready
 let warning=''
 if(get('')){
  try{s=replay(JSON.parse(get('')))}catch(e){warning='存档未能复算，已开启新局。'}
 }
 s??=newRun(rngSeed(),preset)
 tabletop=board($('#board'),{click:tap})
 lab=studio({current:()=>s,start:offerStart,notify,modal,ask,close,view:setTab,load:resume,save:saving})
 hooks();$('#splash').hidden=true
 paint()
 if(location.hash==='#studio'||document.documentElement.dataset.start==='studio')setTab('studio')
 if(warning)notify(warning)
}
boot().catch(e=>{console.error(e);$('#splash').hidden=false;$('#splash').textContent='加载失败。'+e.message})

