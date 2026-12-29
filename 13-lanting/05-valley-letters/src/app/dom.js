import {icon} from './icons.js';

export const $=id=>document.getElementById(id);
export function show(id,flag=true){const node=typeof id==='string'?$(id):id;if(node.hidden===flag)node.hidden=!flag;}
export function text(node,string){
  if(typeof node==='string')node=$(node);
  if(node.textContent!==String(string))node.textContent=String(string);
}
export function setIcon(id,key){
  const node=$(id);
  if(node.dataset.i!==key){node.innerHTML=icon(key);node.dataset.i=key;}
}
export function imageLabel(id,label){
  const node=$(id);
  if(node.title!==label){node.title=label;node.setAttribute('aria-label',label);}
}
export function selected(node,flag){
  if(node.getAttribute('aria-pressed')!==String(flag))node.setAttribute('aria-pressed',flag);
}
export const on=flag=>flag==null?'':' aria-pressed="'+!!flag+'"';
export const keyRange=(act,name,choices,index,cls='')=>'<div class="options '+cls+'" role="group" aria-label="'+name+'">'+
  choices.map(([key,value])=>'<button data-act="'+act+'" data-id="'+key+'"'+on(index===key)+'>'+value+'</button>').join('')+'</div>';
export function button(act,image,label,small='',id='',active=null,tag=''){
  return '<button class="wide '+tag+'" data-act="'+act+'" data-id="'+id+'"'+on(active)+'>'+
    (image?icon(image):'')+label+(small?'<small>'+small+'</small>':'')+'</button>';
}
export const selectedRange=(el,value)=>{
  if(+el.value!==value)el.value=value;
  const u=(+el.value-(+el.min))/(+el.max-(+el.min));
  const progress=(100*u).toFixed(3)+'%';
  if(el.style.getPropertyValue('--u')!==progress)el.style.setProperty('--u',progress);
};
let toastTimer;
export function tip(message,stay=2350){
  clearTimeout(toastTimer);
  text('toast',message);show('toast',!!message);
  if(message&&stay>0)toastTimer=setTimeout(()=>show('toast',false),stay);
}
export function timer(seconds){
  const whole=Math.max(0,Math.floor(seconds));
  return Math.floor(whole/60)+':'+(whole%60+'').padStart(2,'0');
}
export function download(blob,filename){
  const link=document.createElement('a');
  link.href=URL.createObjectURL(blob);
  link.download=filename;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),60000);
}
const prefix='lanting.valley.1.';
export const store={
  read(key,fallback=null){
    try{return JSON.parse(localStorage.getItem(prefix+key))??fallback;}catch{return fallback;}
  },
  write(key,value){
    try{localStorage.setItem(prefix+key,JSON.stringify(value));return true;}catch{return false;}
  }
};
