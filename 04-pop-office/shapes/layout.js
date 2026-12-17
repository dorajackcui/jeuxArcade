// A single pattern in sheet coordinates for the webgl mesh, fallback canvas,
// pressure targets, keyboard cells, light projection and particle origins.
// Turning the sheet on a phone also turns the direction of the stagger.
let wrapLayout;
function makePattern(columns,rows,offset) {
  const vertical=rows>columns;
  const shift=offset && columns!==rows ? .50 : 0;
  const cross=Math.sqrt(1-shift*shift);
  const width=vertical ? 1+cross*(columns-1) : columns+shift;
  const height=vertical ? rows+shift : 1+cross*(rows-1);
  const points=new Float32Array(columns*rows*2);
  for(let i=0;i<columns*rows;i++){
    const col=i%columns,row=Math.floor(i/columns);
    points[2*i]=.5+(vertical?col*cross:col+(row&1)*shift);
    points[2*i+1]=.5+(vertical?row+(col&1)*shift:row*cross);
  }
  function nearest(x,y){
    let which=-1,best=.25;
    for(let j=0;j<points.length;j+=2){
      const d=(x-points[j])**2+(y-points[j+1])**2;
      if(d<best){which=j/2;best=d}
    }
    return which;
  }
  return {width,height,points,nearest};
}
function mountPattern(grid,cells,columns,rows,base){
  wrapLayout=makePattern(columns,rows,window.arrangement===2);
  const {width,height,points}=wrapLayout;
  const unit=base*Math.min(columns/width,rows/height);
  const board=grid.closest('.board');
  board.style.width=(width*unit+4)+'rem';
  board.style.height=(height*unit+4)+'rem';
  board.classList.toggle('welded',window.arrangement!==0);
  for(let i=0;i<cells.length;i++){
    const style=cells[i].style;
    style.position='absolute';
    style.left=(points[2*i]-.5)*100/width+'%';
    style.top=(points[2*i+1]-.5)*100/height+'%';
    style.width=100/width+'%';
    style.height=100/height+'%';
  }
}
function projectPattern(bounds,perspective){
  const {width,height,points}=wrapLayout;
  const centers=[];
  for(let i=0;i<points.length;i+=2){
    const v=points[i+1]/height;
    const divisor=1+perspective-2*perspective*v;
    const w=(1-perspective)/divisor;
    const step=bounds.width*w/width;
    centers.push({
      x:bounds.left+bounds.width*.5+(points[i]-width*.5)*step,
      y:bounds.top+v*w*bounds.height,
      depth:bounds.height*(1-perspective**2)/(height*divisor**2),step
    });
  }
  return centers;
}
// Deliver the local contact to the existing spring in its original cell space.
function rollHover(surface,x,y,cols){
  const i=wrapLayout.nearest(x,y);
  if(i<0){surface.release();return}
  surface.reflect(i%cols+.5+x-wrapLayout.points[2*i],
    Math.floor(i/cols)+.5+y-wrapLayout.points[2*i+1]);
}
