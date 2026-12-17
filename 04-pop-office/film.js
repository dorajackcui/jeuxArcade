// The seal and both lighting passes are static until the grid changes.
// The moving pockets, the pressure marks and the window use the same centres.
function makeFilm(grid){
  const canvas=document.getElementById('paper');
  const board=grid.parentElement,room=board.closest('main');
  const ctx=canvas.getContext('2d');
  let cache,coats,shown;
  return function coat(cols,rows,night,layout){
    const gold=room.dataset.film==='gold';
    const scale=Math.min(1440/Math.max(board.clientWidth,board.clientHeight),Math.max(1.4,devicePixelRatio));
    const w=Math.round(board.clientWidth*scale),h=Math.round(board.clientHeight*scale);
    const px=w/board.clientWidth*parseFloat(getComputedStyle(document.documentElement).fontSize);
    const id=[w,h,cols,rows,gold,px,layout?.width,layout?.height].join('/');
    if(cache!==id){
      canvas.width=w;canvas.height=h;
      coats=paintFilm(ctx,w,h,px,cols,rows,gold,layout);
      cache=id;
      shown=null;
    }
    if(shown!==night){
      ctx.putImageData(coats[Number(night)],0,0);
      shown=night;
    }
    return coats.edgeAt;
  };
}

// Each outside pocket pulls the loose edge a little. Sample the four cuts
// once, including the larger webs left by alternate half rows.
function filmCut(w,h,unit,border,layout){
  const {min,max,sin,sqrt}=Math;
  const radius=min(unit*.36,border*2.65);
  function side(n,span,axis,flip){
    const offsets=new Float32Array(n);
    for(let i=0;i<n;i++){
      const t=(i+.5-border)/unit;
      let d2=1.15;
      if(layout) for(let j=0;j<layout.points.length;j+=2){
        const c=layout.points[j+1-axis], v=flip ? span-c : c;
        if(v>1.1)continue;
        const u=t-layout.points[j+axis];
        const q=u*u+v*v;
        const join=max(0,.46-Math.abs(q-d2));
        d2=min(d2,q)-join*join/(4*.46);
      }
      const gap=layout ? max(0,sqrt(d2)-.53) : 0;
      const a=t+axis*2.38+flip*1.7;
      offsets[i]=unit*(.36*gap*gap+.016+.007*sin(6.5*a)+.003*sin(16*a)+.001*sin(39*a));
    }
    return offsets;
  }
  const top=side(w,layout?.height,0,0),bottom=side(w,layout?.height,0,1);
  const left=side(h,layout?.width,1,0),right=side(h,layout?.width,1,1);
  return (x,y)=>{
    const dx=radius-min(x+.5-left[y],w-x-.5-right[y]);
    const dy=radius-min(y+.5-top[x],h-y-.5-bottom[x]);
    return dx>0&&dy>0 ? radius-sqrt(dx*dx+dy*dy) : radius-max(dx,dy);
  };
}

// Heat and pressure leave a shallow channel, a fine lifted lip and a
// broad change of slope between pockets. Only evaluate their neighbourhood.
function weldRelief(w,h,unit,border,layout){
  const relief=new Float32Array(w*h);
  // Keep the old backing under each translucent cap. Only the exposed
  // bridges between welds transmit more of the actual desk colour.
  const backing=new Uint8Array(w*h);
  if(!layout)return {relief,backing};
  const {abs,min,max,sqrt,sin}=Math;
  const dyUnit=(h-2*border)/layout.height;
  const band=max(.013,.94/unit);
  for(let i=0;i<layout.points.length;i+=2){
    const cx=border+unit*layout.points[i], cy=border+dyUnit*layout.points[i+1];
    const x0=max(0,Math.floor(cx-unit*.69)),x1=min(w,cx+unit*.69);
    const y0=max(0,Math.floor(cy-dyUnit*.69)),y1=min(h,cy+dyUnit*.69);
    const phase=i*2.13;
    for(let y=y0;y<y1;y++){
      const v=(y+.5-cy)/dyUnit;
      for(let x=x0;x<x1;x++){
        const u=(x+.5-cx)/unit, r2=u*u+v*v;
        if(r2<.16){backing[y*w+x]=255;continue}
        if(r2>.46)continue;
        const r=sqrt(r2);
        if(r<.50) {
          const t=min(1,(.50-r)/.056);
          backing[y*w+x]=255*t*t*(3-2*t);
        }
        const sun=(.46*u+.89*v)/r;
        const ripple=sin(25*u+15*v+phase)+.5*sin(51*v-17*u-phase);
        const crease=r-.461+.0023*ripple;
        const roll=max(0,1-abs(crease-.039)/.154);
        const channel=max(0,1-abs(crease+.009)/(.018+band*.5));
        const lip=max(0,1-abs(crease-.016)/band);
        const glint=max(0,.25+.46*sun+.43*ripple);
        relief[y*w+x]+=roll*roll*(15*sun+6*ripple+3)
          -channel*(16-10*sun)+lip*(20+88*glint);
      }
    }
  }
  return {relief,backing};
}

function paintFilm(ctx,w,h,px,cols,rows,gold,layout){
  const day=ctx.createImageData(w,h),night=ctx.createImageData(w,h);
  const pixels=day.data,evening=night.data;
  const {min,max,abs,sin,cos}=Math;
  const smooth=x=>{const t=max(0,min(1,x));return t*t*(3-2*t)};
  const blend=(a,b,v)=>a+(b-a)*v;
  let seed=217;
  const grain=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296-.5);
  const upper=gold?[255,243,198]:[173,250,240],lower=gold?[249,181,130]:[96,211,231];
  const duskTop=gold?[195,158,178]:[162,193,246],duskBase=gold?[124,89,141]:[105,126,202];
  const border=2*px,unit=(w-2*border)/(layout?.width||cols);
  const cut=filmCut(w,h,unit,border,layout);
  const {relief,backing}=weldRelief(w,h,unit,border,layout);
  const hem=min(border*.78,unit*.102),line=max(.75,unit*.009);
  const pane=new Float32Array(w);
  for(let x=0;x<w;x++)pane[x]=.22*cos(x/unit);
  for(let y=0;y<h;y++){
    const v=y/h,sy=y/unit;
    const warp=1.9*sy+.55*sin(4.2*sy),drift=.17*sin(3.3*sy);
    for(let x=0;x<w;x++){
      const u=x/w,sx=x/unit,k=y*w+x,j=k*4;
      const n=grain(),edge=cut(x,y)+.31*n;
      if(edge<0)continue;
      const r=relief[k];
      const wash=sin(3.4*sx+warp);
      // Stretched highlights cut across several cells like the panes of
      // the office window. Their edges break up in the frost of the film.
      const ray=sx+.56*sy+.046*wash+.022*n;
      const lane=abs(sin(1.48*ray+drift+pane[x]));
      const spill=1-smooth((lane-.14)*3.2);
      const flare=1-smooth(abs(lane-.37)*17);
      const grainLight=19*n+4*wash+(spill*18+flare*17)*(.8+.3*wash);
      // A translucent margin separates the cut from the inner heat seal.
      let rim=0,shine=0;
      if(edge<hem+3*line) {
        rim=1-smooth(edge/hem);
        const glimmer=.66+.29*sin(9*sx-6*sy)+.15*cos(33*sy+11*sx);
        const seal=1-smooth(abs(edge-.81*hem-.5*wash)/(line*1.7));
        const skim=1-smooth(edge/(line*2.25));
        shine=(skim*119+seal*97)*glimmer+rim*17;
      }
      const f=.19*u+.81*v;
      const well=max(0,1-2.45*(u-.44)**2-1.66*(v-.72)**2);
      const bright=shine+grainLight+r+well*well*11;
      const dim=shine*.78+grainLight*.85+r*.75+well*well*8;
      for(let c=0;c<3;c++){
        pixels[j+c]=blend(upper[c],lower[c],f)+bright;
        evening[j+c]=blend(duskTop[c],duskBase[c],f)+dim;
      }
      const weight=.68-.42*rim+.032*wash+.055*n+.062*spill+.0038*shine+.0031*r;
      // Leave the narrow specular lines in place as the web clears.
      const web=(1-backing[k]/255)*(1-.81*rim)*(1-.32*spill);
      // Clear film picks up warm light from the wood between the seals.
      pixels[j]+=web*42;
      pixels[j+1]+=web*9;
      pixels[j+2]+=web*13;
      pixels[j+3]=255*(weight-.245*web)*smooth(edge);
      evening[j+3]=255*(weight+.043-.23*web)*smooth(edge);
    }
  }
  const coats=[day,night];
  coats.edgeAt=(u,v)=>smooth(cut(Math.floor(u*w),Math.floor(v*h)));
  return coats;
}
