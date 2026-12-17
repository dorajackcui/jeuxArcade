// Project the same window stops used by source/office.py onto the tilted
// sheet. Popping a pocket only changes the arc inside its seal.
// Both renderers use the exposure at the crown for the small specular pane.
function castWindowLight(grid, centers, layout, edgeAt) {
  const film = grid.parentElement;
  const mask = document.getElementById('window-light');
  const desk = document.querySelector('.worktop').getBoundingClientRect();
  const portrait = matchMedia('(max-aspect-ratio: 1/1)').matches;
  const slope = portrait ? .405 : .61;
  const scaleX = (portrait ? 11 : 20)/desk.width;
  const scaleY = slope*11/desk.height;
  const [a,b,c,d] = portrait ? [-2.73,-2.19,-1.83,2.18] : [-4.25,-3.41,-2.85,3.05];
  const shadow = q => Math.max(a-q,Math.min(q-b,c-q),q-d);
  const saturate = x => Math.max(0,Math.min(1,x));
  const exposure = centers.map(({x,y,step,depth}) => {
    const q = (x-.16*step-innerWidth/2)*scaleX + (innerHeight/2-y+.24*depth)*scaleY;
    return saturate(.5-shadow(q)*5);
  });
  const rect = film.getBoundingClientRect();
  // Leave the entire projected sheet out of the atmospheric pass.
  // Use the widest edge plus a 2px guard for the anti-aliased perimeter.
  const room=film.closest('main');
  room.style.setProperty('--horizon',Math.max(0,Math.floor(rect.top)-2)+'px');
  room.style.setProperty('--near',Math.max(0,Math.floor(innerHeight-rect.bottom)-2)+'px');
  room.style.setProperty('--side',Math.max(0,Math.floor(Math.min(rect.left,innerWidth-rect.right))-2)+'px');
  const pitch = new DOMMatrix(getComputedStyle(film.parentElement).transform);
  const p = -pitch.m24*film.clientHeight*.5;
  const key = [rect.width,rect.height,rect.top,scaleX,scaleY,p,portrait,
    devicePixelRatio,layout?.width,layout?.height,grid.offsetLeft].join('/');
  if (mask.dataset.projection===key) {
    return layout ? {exposure,update:mask.updateBands} : exposure;
  }
  mask.dataset.projection = key;
  const resolution = Math.min(2,devicePixelRatio,1400/Math.max(rect.width,rect.height));
  const width = mask.width = Math.round(rect.width*resolution);
  const height = mask.height = Math.round(rect.height*resolution);
  const ctx=mask.getContext('2d');
  const image=ctx.createImageData(width,height);
  const rgba=image.data;
  let seed=4011;
  function grain() {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296-.5;
  }
  // The near edge covers more desk space than the far edge. Project the
  // centre of every scan line before evaluating the diagonal penumbra.
  for (let y=0;y<height;y++) {
    const v=(y+.5)/height;
    const w=(1-p)/(1+p-2*p*v);
    const qY=(innerHeight/2-rect.top-v*w*rect.height)*scaleY;
    const dq=rect.width*w*scaleX/width;
    for (let x=0;x<width;x++) {
      const q=qY+(x+.5-width*.5)*dq;
      const distance=shadow(q);
      const i=(y*width+x)*4;
      if (distance<-.145) continue;
      const f=distance>.145 ? 1 : saturate(.5+(distance+grain()*.125)*7.6);
      rgba[i]=23;
      rgba[i+1]=44;
      rgba[i+2]=113;
      // Keep the rectangular shadow buffer inside the die-cut film.
      rgba[i+3]=f*(edgeAt ? 46*edgeAt((x+.5)/width,v) : 59);
    }
  }
  ctx.putImageData(image,0,0);
  if (!layout) return exposure;
  mask.updateBands=curveWindowBands(mask,grid,layout,image);
  return {exposure,update:mask.updateBands};
}

// Bend a straight band of window shadow into a small arc where it crosses
// an inflated bubble. Keep both ends fixed on the seam. Cache the few
// pixels that change so the band can straighten again as the pocket pops.
function curveWindowBands(mask,grid,layout,image) {
  const {width,data}=image;
  const ctx=mask.getContext('2d');
  const border=grid.offsetLeft*width/grid.parentElement.clientWidth;
  const pitch=(width-2*border)/layout.width;
  const radius=.46*pitch;
  const patches=[];
  for(let j=0;j<layout.points.length;j+=2) {
    const cx=border+layout.points[j]*pitch, cy=border+layout.points[j+1]*pitch;
    const x0=Math.floor(cx-radius), y0=Math.floor(cy-radius);
    const pixels=[];
    for(let y=y0;y<=cy+radius;y++) {
      const v=(y-cy)/radius;
      for(let x=x0;x<=cx+radius;x++) {
        const u=(x-cx)/radius, fall=1-u*u-v*v;
        if(fall<=0)continue;
        const sx=Math.round(x+radius*fall*(.15-.29*u));
        const sy=Math.round(y+radius*fall*(-.08-.29*v));
        const k=(y*width+x)*4;
        const a=data[k+3], b=data[(sy*width+sx)*4+3];
        if(a===b)continue;
        if(!a){data[k]=23;data[k+1]=44;data[k+2]=113}
        pixels.push(k+3,a,b-a);
      }
    }
    if(pixels.length) patches.push({index:j/2,x0,y0,pixels:new Int32Array(pixels),last:0});
  }
  return (states,stride)=>{
    for(const patch of patches){
      const {index,x0,y0,pixels}=patch;
      const amount=Math.round(states[index*stride+1]*10)/10;
      if(amount===patch.last)continue;
      patch.last=amount;
      for(let k=0;k<pixels.length;k+=3) data[pixels[k]]=pixels[k+1]+pixels[k+2]*amount;
      const side=Math.ceil(2*radius)+2;
      ctx.putImageData(image,0,0,x0,y0,side,side);
    }
  };
}
