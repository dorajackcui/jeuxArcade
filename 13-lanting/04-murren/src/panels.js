const shapes={
  camera:'M8 6l1.5-2h5L16 6h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0z',
  adjust:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h5m4 0h9 M11 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0M17 12a2 2 0 1 0-4 0 2 2 0 1 0 4 0M12 18a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
  help:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0 M9.3 9a2.8 2.8 0 1 1 4.4 2.4Q12 12.3 12 14m0 2.7v.3',
  x:'M5 5l14 14M19 5 5 19', plus:'M5 12h14M12 5v14',minus:'M5 12h14',
  home:'M2 11.2 12 3l10 8.2M5 10v10h5v-6h4v6h5V10',
  view:'M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4M8 12a4 4 0 1 1 8 0 4 4 0 1 1-8 0',
  orbit:'M12 2v9m-4-4 4 4 4-4M5 9C-.8 12 2.4 17 12 17s12.8-5 7-8M12 14l3 3-3 3',
  pause:'M7.5 5h2v14h-2zm7 0h2v14h-2z',play:'M6.5 4.5 19 12 6.5 19.5z',
  tree:'M12 2 6 10h3l-5 7h16l-5-7h3zM12 17v5'
};
const $=id=>document.getElementById(id);
const openings=Array.from(document.querySelectorAll('[data-open]'));
function icon(el,name){
  const path=shapes[name];
  el.querySelector('svg')?.remove();
  el.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>');
  el.setAttribute('aria-label',el.title);
}
let timer;
export function tip(str,ms=2200) {
  clearTimeout(timer);
  $('tip').textContent=str;
  $('tip').classList.toggle('show',!!str);
  if(str)timer=setTimeout(()=>tip(''),ms);
}

export function panels(g,actions) {
  let panel='';
  const sliders=[];
  const initial={...g.cfg};
  function open(name=''){
    tip('');
    panel=panel===name?'':name;
    document.querySelectorAll('.popup').forEach(el=>el.hidden=el.id!==panel);
    openings.forEach(b=>b.setAttribute('aria-expanded',b.dataset.open===panel));
    g.renderer.domElement.classList.toggle('editing',panel==='edit');
    if(panel==='edit')actions.orbit(false);
  }
  function hide(hide=$('restore').hidden) {
    open();
    $('hud').hidden=hide;
    $('restore').hidden=!hide;
  }
  for(const el of document.querySelectorAll('[data-icon]'))icon(el,el.dataset.icon);
  for(const b of openings){
    b.onclick=()=>open(b.dataset.open);
    b.setAttribute('aria-controls',b.dataset.open);
  }
  document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>open());
  document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{open();actions.view(+b.dataset.view)});
  $('home').onclick=()=>{open();actions.view(0)};
  $('in').onclick=()=>actions.zoom(.8);
  $('out').onclick=()=>actions.zoom(1.25);
  $('time').onclick=()=>actions.pause();
  $('orbit').onclick=()=>{if(panel==='edit')open();actions.orbit()};
  $('hide').onclick=()=>hide(true);
  $('restore').onclick=()=>hide(false);
  $('photo').onclick=()=>{
    g.draw(actions.time());
    const a=document.createElement('a');
    a.href=g.renderer.domElement.toDataURL('image/png');
    a.download='米伦-'+Date.now()+'.png';
    a.click();
  };
  for(const [key,title,min,max] of [
    ['sun','天光',0,1],['wind','风力',0,2],['flow','泉水',0,2],
    ['aperture','虚化',0,1.8],['density','精细度',.5,1.85]
  ]){
    const row=document.createElement('label');
    row.innerHTML='<span>'+title+'</span><input aria-label="'+title+'" type="range" id="'+key+'" min="'+min+'" max="'+max+'" step="0.01"><output></output>';
    const el=row.querySelector('input');
    const refresh=()=>{
      el.value=g.cfg[key];
      row.querySelector('output').value=Math.round(el.value*100)+'%';
    };
    el.oninput=()=>{
      g.cfg[key]=+el.value;
      refresh();
      if(key==='density')actions.resize();
    };
    sliders.push(refresh);
    refresh();
    $('sliders').append(row);
  }
  function setSun(sun){
    g.cfg.sun=sun;
    sliders.forEach(f=>f());
  }
  $('daylight').onclick=()=>setSun(.93);
  $('twilight').onclick=()=>setSun(.51);
  if(new URLSearchParams(location.search).get('sky')==='day')setSun(.93);
  $('defaults').onclick=()=>{
    Object.assign(g.cfg,initial);
    sliders.forEach(f=>f());
    actions.resize();
  };
  open();
  hide(false);
  return {
    open, hide, current:()=>panel,
    pause(paused) {
      const el=$('time');
      el.title=paused?'继续时间（空格）':'暂停时间（空格）';
      el.setAttribute('aria-pressed',paused);
      icon(el,paused?'play':'pause');
    }
  };
}
