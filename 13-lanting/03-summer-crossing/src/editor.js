import {Raycaster} from 'three';
import {props} from './world.js';
import {ground} from './terrain.js';

const key='suimachi-crossing-1', limit=28;
const size={pine:.92,maple:.85,sakura:.77,bush:1.21,lantern:.95};
const clearance={pine:.83,maple:.81,sakura:.78,bush:.43,lantern:.28};
const $=id=>document.getElementById(id);
const choices=Array.from(document.querySelectorAll('[data-item]'));
const empty=()=>({extras:[],hidden:[]});
function recover(){
  if(window.__STILL__)return empty();
  try {
    const state=JSON.parse(localStorage.getItem(key));
    if(state?.extras?.length<=limit && state.extras.every(([type,x,z,s,r])=>
      Object.hasOwn(size,type) && [x,z,s,r].every(Number.isFinite) &&
      Math.abs(x)<17 && Math.abs(z)<17 && s>.1 && s<2 && ground(x,z)?.wet===false) &&
      state.hidden.every(i=>Number.isInteger(i)&&i>=0&&i<props.length)) return state;
  } catch {}
  return empty();
}

export function editor(g,tip) {
  const ray=new Raycaster();
  const stack=[];
  let tool='pine', data=recover();
  function update(){
    g.rebuild(data.extras,data.hidden);
    $('counter').textContent='已添 '+data.extras.length+' / '+limit;
    $('undo').disabled=stack.length===0;
    $('clear').disabled=!(data.extras.length||data.hidden.length);
  }
  function apply(next,undo=false){
    if(!undo){
      stack.push(data);
      if(stack.length>60)stack.shift();
    }
    data=next;
    update();
    try {localStorage.setItem(key,JSON.stringify(data))}
    catch {tip('浏览器未开放本地存储，本次改动仅在当前页面有效')}
  }
  function choose(type){
    tool=type;
    for(const btn of choices)btn.setAttribute('aria-pressed',type===btn.dataset.item);
    $('advice').textContent=tool==='erase'?'点选植被或石灯移除':'点击草地放置';
  }
  function hit(x,y,includeTrees=true) {
    ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},g.camera);
    return ray.intersectObjects(includeTrees?[g.base,g.grove]:[g.base],false)[0];
  }
  function place(x,y){
    const h=hit(x,y,tool==='erase');
    if(tool==='erase') {
      const entry=h?.object===g.grove&&g.ranges.find(v=>v.end>h.faceIndex);
      if(!entry)return tip('请点选树木、灌木或石灯');
      if(entry.custom)apply({...data,extras:data.extras.filter((_,i)=>i!==entry.i)});
      else apply({...data,hidden:[...data.hidden,entry.i]});
      return;
    }
    if(data.extras.length>=limit)return tip('已添满 28 件，移除一件即可继续');
    if(!h)return tip('请点岛上的草地');
    const {x:u,y:v,z:w}=h.point, c=ground(u,w);
    if(!c || c.wet || v<c.y-.02 || v>c.y+.5)return tip('请选一块平坦的草地');
    const margin=clearance[tool];
    const occupied=[
      [1,-6.85,8.53,2.34],[.6,-2.87,11.91,1.39],[6,5.42,2.54,7.04],
      [-1.49,3.51,4.98,4.9],[-7.57,3.6,.54,4.62],[9.81,3.5,1.24,2.56],[-10,3.27,1.88,1.63]
    ].some(([cx,cz,rx,rz])=>Math.abs(u-cx)<rx+margin*.6&&Math.abs(w-cz)<rz+margin*.6);
    const near=([type,x,z])=>Math.hypot(u-x,w-z)<(margin+clearance[type])*.76;
    if(occupied || props.some((p,i)=>!data.hidden.includes(i)&&near(p)) || data.extras.some(near))
      return tip('这里太挤了，试试旁边');
    const s=size[tool]*(.88+.22*Math.random());
    const item=[tool,u,w,s,tool==='lantern'?0:Math.random()*Math.PI*2];
    apply({...data,extras:[...data.extras,item]});
  }
  $('clear').onclick=()=>apply(empty());
  $('undo').onclick=()=>{if(stack.length)apply(stack.pop(),true)};
  choices.forEach(b=>b.onclick=()=>choose(b.dataset.item));
  choose(tool);
  update();
  return {hit,place,restore:update};
}
