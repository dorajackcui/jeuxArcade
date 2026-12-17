// The fingertip follows the primary pointer. All motion is relative to the
// contact shadow, so recoil never moves the point used for hit testing.
function makeGlove(grid, still) {
  const art=document.getElementById('glove-art');
  const canvas=document.getElementById('glove');
  const ctx=canvas.getContext('2d');
  const width=86, height=86, x=21.5, y=21.5;
  let scale, frame, dismiss, start=-Infinity;

  function draw() {
    cancelAnimationFrame(frame);
    if(canvas.hidden)return;
    const t=still.matches ? Infinity : performance.now()-start;
    const part=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
    const press=Math.sin(Math.PI*.5*part(0,40))*(1-part(40,115))**2;
    const bounce=Math.sin(Math.PI*part(42,215))*(1-part(42,215))**1.4;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.save();
    ctx.scale(canvas.width/width,canvas.height/height);
    ctx.translate(x,y);
    ctx.save();
    ctx.scale(1,.52);
    const shadow=ctx.createRadialGradient(0,0,0,0,0,9);
    shadow.addColorStop(0,'rgba(53,21,82,'+(.5+.19*press-.25*bounce)+')');
    shadow.addColorStop(1,'rgba(40,21,81,0)');
    ctx.fillStyle=shadow;
    ctx.fillRect(-9,-9,18,18);
    ctx.restore();

    // The index points up-left. Compress along it while keeping the
    // contact shadow fixed on the actual pointer coordinates.
    ctx.translate(2.6-3.6*press+6*bounce,2.8-4*press+6*bounce);
    ctx.rotate(-.12*press+.16*bounce);
    ctx.rotate(Math.PI/4);
    ctx.scale(1-.08*press,1+.065*press);
    ctx.rotate(-Math.PI/4);
    ctx.imageSmoothingQuality='high';
    const pixelScale=canvas.width/width;
    ctx.shadowOffsetY=2*pixelScale;
    ctx.shadowBlur=(1.55+1.2*bounce)*pixelScale;
    ctx.shadowColor='#30165187';
    // Pad just inside the tip of the 448 px sprite.
    ctx.drawImage(art,-47*46/448,-47*49/448,47,47);
    ctx.restore();
    if(t<215)frame=requestAnimationFrame(draw);
  }

  function press() {
    if(canvas.hidden || still.matches)return;
    start=performance.now();
    draw();
  }

  function hide() {
    clearTimeout(dismiss);
    cancelAnimationFrame(frame);
    start=-Infinity;
    canvas.hidden=true;
    grid.classList.remove('gloved');
  }

  function resize() {
    hide();
    scale=Math.min(48,Math.max(33,parseFloat(getComputedStyle(document.documentElement).fontSize)*5.3))/46;
    const dpr=Math.min(3,devicePixelRatio||1);
    canvas.width=Math.round(width*scale*dpr);
    canvas.height=Math.round(height*scale*dpr);
    canvas.style.width=width*scale+'px';
    canvas.style.height=height*scale+'px';
  }

  function follow(e) {
    if(!e.isPrimary || !art.naturalWidth || !ctx)return;
    clearTimeout(dismiss);
    canvas.style.transform='translate3d('+(e.clientX-x*scale)+'px,'+(e.clientY-y*scale)+'px,0)';
    if(canvas.hidden){
      canvas.hidden=false;
      draw();
      grid.classList.add('gloved');
    }
  }

  function leave(e) {
    if(!e.isPrimary)return;
    if(e.pointerType!=='touch')return hide();
    // Finish the short recoil even when the tap has already ended.
    clearTimeout(dismiss);
    dismiss=setTimeout(hide,235);
  }

  resize();
  window.addEventListener('resize',resize);
  grid.addEventListener('pointerenter',follow);
  grid.addEventListener('pointerdown',follow);
  grid.addEventListener('pointermove',follow);
  grid.addEventListener('pointerleave',leave);
  grid.addEventListener('pointerup',e=>{if(e.pointerType==='touch')leave(e)});
  grid.addEventListener('pointercancel',e=>{if(e.isPrimary)hide()});
  return {press,hide};
}
