// All controls use the same pocket, press and release rhythm as the film.
// Handle the click after its action so sparks appear above the active dialog.
function bubbleKeys(still, tap) {
  const caps = document.querySelectorAll('button:not(.bubble)');
  const nodes = new WeakMap();
  caps.forEach(button => {
    button.classList.add('cap');
    const target = button.querySelector('.sample') || button;
    const cancel = () => button.classList.remove('squash');
    const start = () => {
      nodes.get(button)?.cancel();
      button.classList.add('squash');
    };
    button.addEventListener('pointerdown',e => { if (!e.button) start(); });
    button.addEventListener('keydown',e => {
      if (e.key===' ' || e.key==='Enter') start();
    });
    for (const type of ['keyup','blur','pointerup','pointercancel','pointerleave']) {
      button.addEventListener(type,cancel);
    }
    button.addEventListener('click', () => {
      cancel();
      tap();
      if (still.matches) return;
      const visible = button.getBoundingClientRect();
      const from = positions.get(button);
      const rect = visible.width ? target.getBoundingClientRect() : from;
      if (!rect?.width) return;
      const layer = document.querySelector('dialog[open]') || document.body;
      if (visible.width && (!layer.open || layer.contains(button))) {
        nodes.set(button,target.animate([
          {scale:'.83 .75',translate:'0 6%'},
          {scale:'1.07 1.1',translate:'0 -3%',offset:.5},
          {scale:'.98 .98',translate:'0 1%',offset:.77},
          {scale:'1',translate:'0 0'}
        ], {duration:300,easing:'ease-out'}));
      }
      const r=Math.min(36,rect.height*.55);
      const x=rect.left+rect.width/2,y=rect.top+rect.height/2;
      for (let j=0;j<7;j++) {
        const a=j/7*Math.PI*2+.21;
        const f=document.createElement('i');
        f.className=j===0 ? 'release-ring' : 'release-drop';
        const size=j===0 ? 2*r : r*(.16+.2*Math.random());
        f.style.cssText='width:'+size+'px;left:'+(x-size/2)+'px;top:'+(y-size/2)+'px';
        layer.append(f);
        const dx=Math.cos(a)*r*2.05,dy=(Math.sin(a)-.65)*r*1.48;
        const frames=j===0 ? [{scale:.43,opacity:.93},{scale:1.62,opacity:0}] : [
          {transform:'scale(.25)',opacity:.8},
          {transform:'translate('+dx*.73+'px,'+dy*.75+'px) scale(1)',opacity:1,offset:.55},
          {transform:'translate('+dx+'px,'+(dy+r*.25)+'px) scale(.44)',opacity:0}
        ];
        const animation=f.animate(frames,{duration:j===0?255:290+j*19,easing:'ease-out',fill:'forwards'});
        animation.onfinish=animation.oncancel=()=>f.remove();
      }
    });
  });
  // The activated button can have disappeared by the end of the click.
  const positions = new WeakMap();
  document.addEventListener('click',e => {
    const button=e.target.closest('button.cap');
    if (button) positions.set(button,(button.querySelector('.sample')||button).getBoundingClientRect());
  },true);
}
