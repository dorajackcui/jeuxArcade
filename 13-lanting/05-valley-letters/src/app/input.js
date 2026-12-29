import {$,show} from './dom.js';

function delta(event){
  const unit=event.deltaMode===1?17:event.deltaMode===2?innerHeight:1;
  return Math.min(.29,Math.max(-.29,event.deltaY*unit*.00131));
}
export function gestures(p,ui){
  const {state:s}=p;
  const canvas=$('land'),pointers=new Map(),held=new Set();
  let contact,last,tapTimer,ringTimer;
  const coords=({clientX:x,clientY:y})=>({x,y});
  const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const pair=()=>{
    const [a,b]=[...pointers.values()];
    return b?{x:(a.x+b.x)*.5,y:(a.y+b.y)*.5,span:gap(a,b)}:a;
  };
  const around=(factor,{x,y})=>p.zoom(factor,(x-innerWidth*.5)/innerHeight,y/innerHeight-.5);
  function tap(q){
    if(ui.hidden){ui.toggleHud(false);return;}
    if(ui.panel){ui.close();return;}
    if(ui.action==='edit'){ui.place?.(q);return;}
    if(s.mode==='film'){ui.togglePlayBar();return;}
    if(s.mode==='ride'){ui.togglePlayBar();return;}
    if(last&&gap(last,q)<28&&performance.now()-last.t<365){
      last=null;clearTimeout(tapTimer);
      const hit=p.g.pick(q.x,q.y);
      if(p.focus(hit)){
        const a=$('sight');
        a.style.left=q.x+'px';a.style.top=q.y+'px';show(a);
        clearTimeout(ringTimer);ringTimer=setTimeout(()=>show(a,false),318);
      }
    }else{
      last={...q,t:performance.now()};clearTimeout(tapTimer);
      const inspect=ui.touch?.(q.x,q.y);
      if(inspect)tapTimer=setTimeout(()=>{if(last&&pointers.size===0)inspect();},366);
    }
  }
  canvas.addEventListener('pointerdown',e=>{
    if(ui.modal)return;
    clearTimeout(tapTimer);
    canvas.setPointerCapture(e.pointerId);
    const pos=coords(e);pointers.set(e.pointerId,pos);
    if(pointers.size===1)contact={pos,move:e.button===2||e.button===1||e.shiftKey,
      invert:e.altKey,drag:false,multi:false,button:e.button};
    else if(contact)contact.multi=true;
  });
  canvas.addEventListener('pointermove',e=>{
    const prev=pointers.get(e.pointerId);
    if(!prev||!contact||ui.modal)return;
    const a=pair(),pt=coords(e);
    pointers.set(e.pointerId,pt);
    if(!contact.multi&&!contact.drag&&gap(contact.pos,pt)<4.4)return;
    const b=pair();
    const start=contact.drag||contact.multi?a:contact.pos;
    if(!contact.drag){
      last=null;ui.beginDrag();
      contact.drag=true;
    }
    if(a.span>5&&b.span>5)around(a.span/b.span,b);
    const w=Math.min(innerHeight,innerWidth*1.31);
    const u=contact.move||pointers.size>1?innerHeight:w;
    p.turn((b.x-start.x)/u,(b.y-start.y)/u,contact.move||pointers.size>1,contact.invert);
  });
  function end(e){
    if(!pointers.delete(e.pointerId))return;
    if(!pointers.size){
      if(contact&&!contact.multi&&!contact.drag&&contact.button===0&&e.type==='pointerup'&&!ui.modal)tap(coords(e));
      contact=null;
    }
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,end);
  canvas.addEventListener('contextmenu',e=>e.preventDefault());
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    if(ui.modal)return;
    clearTimeout(tapTimer);last=null;
    ui.beginDrag();
    around(Math.exp(delta(e)),coords(e));
  },{passive:false});
  document.addEventListener('pointermove',e=>{
    if(!pointers.size&&e.pointerType==='mouse')ui.activity();
  });
  const action={
    Space:'pause',KeyH:'hide',KeyM:'places',KeyP:'photo',
    KeyB:'edit',KeyR:'reset',KeyV:'lens',KeyO:'spin',KeyL:'look',
    KeyF:'start',KeyT:'tickets',KeyC:'letters',KeyN:'sound',
    BracketLeft:'view-',BracketRight:'view+',Digit0:'home',Slash:'help'
  };
  const movement=new Set(['KeyW','KeyS','KeyA','KeyD','KeyE','KeyQ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Equal','Minus','NumpadAdd','NumpadSubtract']);
  window.addEventListener('keydown',e=>{
    clearTimeout(tapTimer);last=null;
    const code=e.code;
    if(e.isComposing)return;
    if(e.target instanceof HTMLInputElement&&e.target.type==='text'){
      if(code==='Escape'||code==='Enter'){e.preventDefault();e.target.blur();}
      return;
    }
    if(code==='Escape'){e.preventDefault();ui.escape();return;}
    if(ui.modal){
      if(code==='ArrowLeft'||code==='ArrowRight')ui.act(code==='ArrowLeft'?'letter-':'letter+');
      return;
    }
    if(e.metaKey||e.ctrlKey){
      if(ui.action==='edit'&&['KeyZ','KeyY'].includes(code)){
        e.preventDefault();ui.act(code==='KeyY'||e.shiftKey?'redo':'undo');
      }
      return;
    }
    if(e.target instanceof HTMLInputElement&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(code))return;
    if(e.target instanceof HTMLButtonElement&&code==='Space'&&e.target.matches(':focus-visible')&&ui.keyboard)return;
    if(code==='Tab')ui.keyboard=true;
    if(movement.has(code)){
      e.preventDefault();held.add(code);if(!e.repeat)ui.beginDrag();return;
    }
    if(e.repeat)return;
    if(/^Digit[1-8]$/.test(code)){e.preventDefault();ui.act('place',code.slice(-1)-1);return;}
    if(action[code]){e.preventDefault();ui.act(action[code]);}
  });
  document.addEventListener('pointerdown',e=>{
    ui.keyboard=false;clearTimeout(tapTimer);
    if(e.target!==canvas)last=null;
  },{capture:true});
  window.addEventListener('keyup',e=>held.delete(e.code));
  window.addEventListener('blur',()=>{held.clear();pointers.clear();contact=null;});
  const down=x=>held.has(x)?1:0;
  return dt=>{
    if(!held.size||ui.modal)return;
    const t=Math.min(.115,dt);
    const x=down('KeyD')-down('KeyA'),y=down('KeyE')-down('KeyQ'),z=down('KeyW')-down('KeyS');
    if(x||y||z)p.move(x,y,z,t*.738);
    const yaw=down('ArrowRight')-down('ArrowLeft'),pitch=down('ArrowUp')-down('ArrowDown');
    if(yaw||pitch){
      const head=(s.ride&&s.ride.seat!=='chase')||s.lookMode;
      p.turn((head?-1:1)*yaw*t*.427,(head?1:-1)*pitch*t*.358);
    }
    const zoom=down('Minus')-down('Equal')+down('NumpadSubtract')-down('NumpadAdd');
    if(zoom)p.zoom(Math.exp(zoom*t*1.15));
  };
}
