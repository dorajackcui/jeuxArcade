// A flat frosted sheet with scattered light in its welds. The tabletop
// transmits through a narrow lip. All the grain is fixed to the material.
function coatFilm(grid,cols,rows){
  const canvas=document.getElementById('paper');
  const board=grid.parentElement,room=board.closest('main');
  const night=room.classList.contains('night'),gold=room.dataset.film==='gold';
  const scale=Math.min(1440/Math.max(board.clientWidth,board.clientHeight),Math.max(1.4,devicePixelRatio));
  const w=Math.round(board.clientWidth*scale),h=Math.round(board.clientHeight*scale);
  const id=[w,h,cols,rows,night,gold].join('/');
  if(canvas.dataset.coat===id)return;
  canvas.dataset.coat=id;
  canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');
  const img=ctx.createImageData(w,h),pixels=img.data;
  const px=w/board.clientWidth*parseFloat(getComputedStyle(document.documentElement).fontSize);
  const {min,max,abs,hypot,sin,cos}=Math;
  const smooth=x=>{const t=max(0,min(1,x));return t*t*(3-2*t)};
  const blend=(a,b,v)=>a+(b-a)*v;
  let seed=217;
  const grain=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296-.5);
  const upper=gold?[255,243,194]:night?[183,211,245]:[200,247,228];
  const lower=gold?[249,166,115]:night?[113,151,221]:[106,201,213];
  const rad=1.52;
  for(let y=0;y<h;y++){
    const v=y/h,dy=(abs(y-h/2)-h/2)/px+rad;
    for(let x=0;x<w;x++){
      const u=x/w,j=(y*w+x)*4;
      const n=grain();
      const dx=(abs(x-w/2)-w/2)/px+rad;
      const wave=.069*sin(42*u+17*v)+.052*cos(79*v-26*u)+.043*n;
      const edge=rad-min(0,max(dx,dy))-hypot(max(dx,0),max(dy,0))-wave-.27;
      if(edge<0)continue;
      const run=dx>dy?v*rows:u*cols;
      const seal=1-smooth(abs(edge-.76)*7.9);
      const crimp=1-smooth(edge*4.6);
      const thin=1-smooth((edge-.28)/.86);
      const crease=sin(4.6*edge+1.5*sin(run*6));
      const glossy=crimp*.8+seal*(.15+.32*smooth(.8*cos(48*run)+.5))+
        (1-smooth(edge*.51))*.19*max(0,crease);
      const scatter=n*(7+thin*18)+3*cos(21*u+5*v)+2*sin(28*v-14*u);
      const f=.19*u+.81*v;
      const bright=glossy*117+scatter;
      pixels[j]=blend(upper[0],lower[0],f)+bright;
      pixels[j+1]=blend(upper[1],lower[1],f)+bright;
      pixels[j+2]=blend(upper[2],lower[2],f)+bright;
      pixels[j+3]=255*(.847-.38*thin+.1*glossy+.014*n)*smooth(edge*px);
    }
  }
  ctx.putImageData(img,0,0);
}
