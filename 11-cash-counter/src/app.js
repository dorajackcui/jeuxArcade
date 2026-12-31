import {decode,cumulative,amount,integer,label,ZERO,ledgerYears,periodPoints} from './ledger.js';
import {counter} from './counter.js';
const $ = id=>document.getElementById(id);
const read = key=>{ try { return localStorage.getItem(key); } catch { return null; } };
const save = (key,value)=>{ try { localStorage.setItem(key,value);return true; } catch {return false;} };
const key='vault.summary.1';
let noticeTimer;
function notice(text,ms=3200){
  clearTimeout(noticeTimer);
  $('notice').textContent=text;
  $('notice').hidden=false;
  noticeTimer=setTimeout(()=>$('notice').hidden=true,ms);
}
function state(button,value,title){
  button.setAttribute('aria-pressed',value);
  button.setAttribute('aria-label',title);
  button.title=title;
}
function parse(raw){
  if(!raw)return null;
  try{
    const {data,date}=JSON.parse(raw);
    const rows=decode(data);
    return {rows,date,data};
  }catch{return null;}
}
async function load() {
  // The downloadable edition always starts with the same fictional ledger.
  if(typeof OFFLINE_DEMO!=='undefined' && OFFLINE_DEMO)return demoLedger();
  const cached=parse(read(key));
  const hash=location.hash;
  if(hash.startsWith('#v1=')) {
    history.replaceState(null,'',location.pathname+location.search);
    try {
      const data=decodeURIComponent(hash.slice(4));
      const rows=decode(data);
      const date=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'});
      const saved=save(key,JSON.stringify({data,date}));
      if(!saved)notice('已读取账本，本次数据仅在当前页面有效');
      return {rows,date,prior:cached?.rows};
    } catch { notice('链接中的汇总有误，未覆盖上次数据。请从账本重新打开。',7500); }
  }
  if(cached)return cached;
  try {
    const response=await fetch('/summary',{cache:'no-store'});
    const first=response.ok && parse(await response.text());
    if(first)return first;
  }catch{}
  return demoLedger();
}
function demoLedger(){
  // A guest arriving at the public root sees an explicitly marked fictional ledger.
  const rows=[9,18,16,25,14,20,28,23,35].map((count,i)=>{
    const words=count*(6200+170*i);
    const total=words*2000;
    const paid=i<6?total:Math.round(total*(9-i)/4);
    return {month:'2026'+String(i+4).padStart(2,'0'),count,words:words*100,total,paid};
  });
  return {rows,demo:true};
}
$('close').onclick=()=>$('book').close();
$('book').onclick=e=>{if(e.target===$('book')&& !e.target.closest('a')){
  const r=e.target.getBoundingClientRect();
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)e.target.close();
}};
if(!document.fullscreenEnabled)$('full').hidden=true;
$('full').onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{notice('请在独立浏览器窗口进入全屏');}
};
document.addEventListener('fullscreenchange',()=>{
  const full=!!document.fullscreenElement;
  state($('full'),full,full?'退出全屏':'全屏显示');
});
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#v1='))location.reload();});
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue)location.reload();});

async function init(){
  const machine=counter(notice);
  const {rows,date,prior,demo}=await load();
  const picker=$('asof'),year=$('year');
  const years=ledgerYears(rows);
  let points=[],selected=ZERO,hidden=read('vault.hidden')==='yes';
  $('demo').hidden=$('infoDemo').hidden=!demo;
  if(demo)$('open').hidden=true;
  $('source').textContent=date?'上次同步 '+date.replaceAll('-','.'):'';
  function option(menu,value,label){
    const el=document.createElement('option');
    el.value=value;el.textContent=label;menu.append(el);
  }
  option(year,'','全部年份');
  for(const key of years)option(year,key,key==='0000'?'未分年':key+' 年');
  function setYear(){
    points=periodPoints(rows,year.value);
    picker.replaceChildren();
    for(let i=points.length-1;i>=0;i--){
      const month=points[i].month;
      const text=month==='000000'?'未分月':year.value?Number(month.slice(4))+' 月':label(month);
      option(picker,i,month==='000000'?text:'截至 '+text);
    }
    if(!points.length)option(picker,'','暂无已交付项目');
    picker.disabled=points.length<=1;
    select(points.at(-1)||ZERO);
  }
  year.onchange=setYear;
  function ledger(){
    const value=n=>hidden?'••••••':'¥'+amount(n);
    $('gross').textContent=value(selected.total);
    $('paid').textContent=value(selected.paid);
    $('due').textContent=value(selected.total-selected.paid);
    $('jobs').textContent=integer(selected.count);
    $('words').textContent=integer(selected.words/100);
    state($('hide'),hidden,hidden?'显示金额':'隐藏金额');
  }
  function select(point){
    selected=point;
    ledger();
    machine.setPeriod(point,points,hidden,year.value);
  }
  picker.onchange=()=>select(points[+picker.value]||ZERO);
  $('sheet').onclick=()=>{
    machine.pause();
    $('book').showModal();
    $('book').scrollTop=0;
  };
  $('hide').onclick=()=>{
    hidden=!hidden;
    if(hidden){
      clearTimeout(noticeTimer);$('notice').hidden=true;$('notice').textContent='';
    }
    save('vault.hidden',hidden?'yes':'no');
    ledger();machine.mask(hidden);
  };
  $('audio').onclick=machine.toggleAudio;
  setYear();
  $('sheet').disabled=$('hide').disabled=false;
  const old=prior&&cumulative(prior).at(-1);
  if(old&&selected.total>old.total&&!hidden)notice('新增 ¥'+amount(selected.total-old.total)+'　·　累计 '+integer(selected.count)+' 个项目');
}
init();
