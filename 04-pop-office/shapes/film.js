// Shallow seam and uninflated plastic between pockets. The same creases
// are visible above and below the shadow of the window. Rebuilt on resize.
function makeWrapFilm(grid){
  const canvas=document.getElementById('paper');
  const board=grid.closest('.board');
  const ctx=canvas.getContext('2d');
  let cache,coats,shown;
  return (cols,rows,night)=>{
    const gold=board.closest('main').dataset.film==='gold';
    const scale=Math.min(1720/Math.max(board.clientWidth,board.clientHeight),Math.max(1.65,devicePixelRatio));
    const w=Math.round(board.clientWidth*scale),h=Math.round(board.clientHeight*scale);
    const px=scale*parseFloat(getComputedStyle(document.documentElement).fontSize);
    const id=[w,h,cols,rows,gold,window.arrangement,px].join('/');
    if(cache!==id){
      canvas.width=w;
      canvas.height=h;
      coats=window.arrangement===0 ? paintFilm(ctx,w,h,px,cols,rows,gold)
        : drawWeb(ctx,w,h,px,cols,rows,gold,wrapLayout);
      cache=id;
      shown=null;
    }
    if(shown===night)return;
    ctx.putImageData(coats[Number(night)],0,0);
    shown=night;
  };
}
function drawWeb(ctx,w,h,px,cols,rows,gold,layout){
  const films=paintFilm(ctx,w,h,px*.61,cols,rows,gold);
  const {width,height,points}=layout;
  const unit=(w-4*px)/width,stepY=(h-4*px)/height;
  const tmp=document.createElement('canvas');
  tmp.width=w;tmp.height=h;
  const g=tmp.getContext('2d');
  const tau=2*Math.PI;
  return films.map((coat,dusk)=>{
    const data=coat.data;
    let seed=13021;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
    for(let y=0;y<h;y++){
      const across=2.3*Math.sin(y/41)+Math.cos(y/79);
      for(let x=0;x<w;x++){
        const k=4*(y*w+x);
        // Long, sparse tension marks. They pass under the clear parts of
        // the roof, and remain stationary when a pocket crumples.
        const u=(x+.57*y+across)/unit;
        const line=Math.sin(6*u+.44*Math.sin(17*u));
        const flare=Math.max(0,1-Math.abs(line)*9);
        const grain=2.2*Math.sin(22*u)+1.6*Math.sin(74*u)+flare*8;
        const border=Math.min(x,y,w-x,h-y);
        const rough=border<px*1.05 ? .19*Math.sin(.029*(x+y))+.21*Math.sin(.044*(x-y))+.16*Math.cos(.085*y+.196*x) : 0;
        const edge=Math.min(1,Math.max(0,.75*border-.65*px+.39*px*rough));
        data[k]+=grain*.87+3;
        data[k+1]+=grain*.94+5;
        data[k+2]+=grain+6;
        data[k+3]*=(.891+.03*flare)*(.76+.24*edge);
      }
    }
    g.putImageData(coat,0,0);
    g.save();
    g.globalCompositeOperation='source-atop';
    g.lineCap='round';
    for(let i=0;i<points.length;i+=2){
      g.save();
      g.translate(2*px+points[i]*unit,2*px+points[i+1]*stepY);
      g.scale(unit,stepY);
      // Narrow overpress left by the weld, including short broken glints.
      const arc=(radius,start,span,weight,style)=>{
        g.beginPath();g.arc(0,0,radius,start,start+span);
        g.lineWidth=weight;g.strokeStyle=style;g.stroke();
      };
      arc(.455,0,tau,.024,dusk?'#30256330':'#19638123');
      arc(.472,0,tau,.009,'#f8fff693');
      arc(.469,1.1+random(),.32+random()*.88,.012,'#fcfff4a3');
      arc(.474,3.5+random(),.18+random()*.55,.014,'#fcfff4c0');
      arc(.478,.02+random(),.21+random()*.72,.005,'#22648b5a');
      // Short angular folds leaving the seal bridge the negative space.
      for(let j=0;j<7;j++){
        g.save();g.rotate((j+random())*tau/7);
        const len=.503+.129*random(),bend=.115*(random()-.5);
        g.beginPath();g.moveTo(.404,-.012);g.lineTo(.46,0);
        g.lineTo(len,bend);g.lineTo(.465,.009);g.closePath();
        g.fillStyle=random()<.48?'#f3fffa80':'#f8ffff45';g.fill();
        g.beginPath();g.moveTo(.456,-.005);g.lineTo(len,bend);
        g.strokeStyle='#3473904a';g.lineWidth=.006;g.stroke();
        g.restore();
      }
      g.restore();
    }
    g.restore();
    return g.getImageData(0,0,w,h);
  });
}
