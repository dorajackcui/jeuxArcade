// Project the same window stops used by source/office.py onto the tilted
// sheet. The shadow belongs to the room; it does not move as cells pop.
// Both renderers use the exposure at the crown for the small specular pane.
function castWindowLight(grid, centers) {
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
  const pitch = new DOMMatrix(getComputedStyle(film.parentElement).transform);
  const p = -pitch.m24*film.clientHeight*.5;
  const key = [rect.width,rect.height,rect.top,scaleX,scaleY,p,portrait].join('/');
  if (mask.dataset.projection===key) return exposure;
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
      rgba[i+3]=f*59;
    }
  }
  ctx.putImageData(image,0,0);
  return exposure;
}
