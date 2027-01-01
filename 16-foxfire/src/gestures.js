// Pull a physical end sign to either player. The normal two-click route stays
// available for precise play, keyboard controls and assistive technologies.
import { YOU, FOX } from './game.js';
import { $ } from './display.js';

export function enableDrag({ free, paired, select, act, audio, hint, reduce }) {
  const table=$('app'), cards=$('cards');
  let drag=null, suppressClick=false;
  const lane=side=>$(side===YOU?'keep':'give');
  const meter=side=>$(side===YOU?'human':'spirit');
  const hit=(rect,x,y,pad)=>x>rect.left-pad && x<rect.right+pad && y>rect.top-pad && y<rect.bottom+pad;
  const targetAt=(x,y)=>{
    for(const side of [YOU,FOX]) {
      if(hit(lane(side).getBoundingClientRect(),x,y,6) || hit(meter(side).getBoundingClientRect(),x,y,9)) return side;
    }
    const row=cards.getBoundingClientRect();
    if(x>0&&x<innerWidth&&y>0&&y<innerHeight){
      if(y<row.top-6)return FOX;
      if(y>row.bottom+6)return YOU;
    }
    return null;
  };
  function highlight(side,flag) {
    for(const el of [lane(side),meter(side)])el.classList.toggle('drop-now',flag);
  }
  function cleanup(cancelled=false) {
    if(!drag)return;
    const {ghost,tile,active,pointer}=drag;
    drag=null;
    if(cards.hasPointerCapture(pointer))cards.releasePointerCapture(pointer);
    if(!active)return;
    ghost.remove();tile.classList.remove('lifted');table.classList.remove('dragging');
    highlight(YOU,false);highlight(FOX,false);
    if(cancelled)hint(null);
    // A pointer-up may generate a click on the capture owner.
    suppressClick=true;
    setTimeout(()=>{suppressClick=false;},0);
  }
  cards.addEventListener('pointerdown',e=>{
    const tile=e.target.closest('button.edge');
    if(!e.isPrimary || e.button!==0 || !free() || paired() || !tile || tile.disabled || drag)return;
    drag={tile,side:tile.dataset.end,pointer:e.pointerId,x:e.clientX,y:e.clientY,active:false,target:null,ghost:null};
  });
  window.addEventListener('pointermove',e=>{
    if(!drag || drag.pointer!==e.pointerId)return;
    if(!free() || paired()){cleanup(true);return;}
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.active) {
      if(Math.hypot(dx,dy)<9)return;
      drag.active=true;
      cards.setPointerCapture(e.pointerId);
      select(drag.side);
      const tile=drag.tile;
      const ghost=tile.cloneNode(true);
      ghost.className='drag-ghost';
      ghost.disabled=true;
      ghost.removeAttribute('data-card');ghost.removeAttribute('data-act');
      ghost.removeAttribute('aria-label');ghost.inert=true;
      const r=tile.getBoundingClientRect();
      ghost.style.width=r.width+'px';ghost.style.height=r.height+'px';
      ghost.style.left=r.left+'px';ghost.style.top=r.top+'px';
      $('effects').append(ghost);
      drag.ghost=ghost;
      tile.classList.add('lifted');
      table.classList.add('dragging');
      hint('');
    }
    const target=targetAt(e.clientX,e.clientY);
    if(drag.target!==target) {
      drag.target=target;
      highlight(YOU,target===YOU);highlight(FOX,target===FOX);
      if(target===null)hint('');
      else{audio.play('tap',.52,1.08);hint('');}
    }
    const tilt=reduce()?0:Math.max(-10,Math.min(10,dx*.035));
    drag.ghost.style.transform='translate('+dx+'px,'+dy+'px) rotate('+tilt+'deg) scale('+(reduce()?1:1.07)+')';
  });
  cards.addEventListener('pointerup',e=>{
    if(!drag || drag.pointer!==e.pointerId)return;
    if(!drag.active){cleanup();return;}
    e.preventDefault();
    const target=targetAt(e.clientX,e.clientY);
    cleanup(target===null);
    if(free() && target!==null)act(target);
  });
  window.addEventListener('pointerup',e=>{if(drag?.pointer===e.pointerId)cleanup(true);});
  window.addEventListener('pointercancel',()=>cleanup(true));
  cards.addEventListener('lostpointercapture',ev=>{
    // Touch first captures on the tile itself. That capture is handed to the
    // row on drag start, so only release when the row loses capture.
    if(ev.target===cards && ev.pointerId===drag?.pointer)cleanup(true);
  });
  window.addEventListener('blur',()=>cleanup(true));
  window.addEventListener('resize',()=>cleanup(true));
  document.addEventListener('keydown',()=>cleanup(true),{capture:true});
  document.addEventListener('click',e=>{
    if(suppressClick && e.detail>0) {e.preventDefault();e.stopImmediatePropagation();return;}
    if(drag?.active)cleanup(true);
  },{capture:true});
}
