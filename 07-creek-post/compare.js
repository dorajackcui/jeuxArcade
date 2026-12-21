'use strict';

const runtime=JSON.parse(document.querySelector('#runtime').textContent);
const stage=document.querySelector('figure'),play=document.querySelector('#play');
const images=[...stage.querySelectorAll('img')],tabs=[...document.querySelectorAll('nav button')];
const hint=document.querySelector('footer span');
const locationName=document.body.dataset.scene;
let active=tabs.length-1;
function stop(){
  stage.querySelector('iframe')?.remove();
  play.textContent='播放 3D';
  play.setAttribute('aria-pressed','false');
}
function select(i){
  stop();
  active=i;
  const reference=Number(tabs[i].dataset.ref || 0);
  hint.textContent='按住画面看'+images[reference].alt+'，松开恢复当前版本';
  images.forEach((img,j)=>{
    img.hidden=i!==j;
    img.classList.toggle('reference',j===reference);
  });
  tabs.forEach((tab,j)=>tab.setAttribute('aria-pressed',String(i===j)));
}
play.onclick=()=>{
  if(stage.querySelector('iframe')){stop();return;}
  const art=tabs[active].dataset.art;
  const frame=document.createElement('iframe');
  frame.title=images[active].alt+'实时画面';
  frame.tabIndex=-1;
  if(runtime) {
    frame.srcdoc=runtime.replace('<body>', '<body data-scene="'+locationName+'" data-view="overhead" data-art="'+art+'" data-still="'+images[active].src+'">');
  } else {
    frame.src='studies.html?scene='+locationName+'&view=overhead&art='+art;
  }
  stage.append(frame);
  play.textContent='回到定帧';
  play.setAttribute('aria-pressed','true');
};
tabs.forEach((tab,i)=>tab.onclick=()=>select(i));
addEventListener('keydown',e=>{
  if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&/^[1-9]$/.test(e.key)&&Number(e.key)<=tabs.length) select(Number(e.key)-1);
});
stage.onpointerdown=e=>{
  stage.setPointerCapture(e.pointerId);
  stage.classList.add('peek');
};
stage.onlostpointercapture=()=>stage.classList.remove('peek');
stage.oncontextmenu=e=>e.preventDefault();
select(active);
