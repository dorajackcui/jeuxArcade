// Estimate both axes on the EMPTY tiled floor. Summing the darkness along
// parallel lines produces narrow, repeatable peaks at the correct angle.
// Nobody has to mark a corner of an individual cabinet or an animation frame.
function slopes(gray,w,h){
  function solve(direction){
    let best=-1,slope;
    for(let i=455;i<=655;i++){
      const k=i*.001*direction;
      const bins=new Float64Array(h*3);
      for(let x=270;x<w-270;x+=2){
        const dx=x-w/2,shift=h-k*dx;
        const a=Math.floor(shift),t=shift-a;
        for(let y=Math.ceil(300+Math.abs(dx)*.59);y<h-40;y+=1){
          let dark=Math.max(0,155-gray[y*w+x]);
          if(!dark)continue;
          bins[a+y]+=dark*(1-t);bins[a+y+1]+=dark*t;
        }
      }
      let score=0;
      for(let j=3;j<bins.length-3;j++)score+=(2*bins[j]-bins[j-3]-bins[j+3])**2;
      if(score>best){slope=k;best=score}
    }
    if(Math.abs(slope)<=.455||Math.abs(slope)>=.655)throw Error('No stable gallery axes');
    return slope;
  }
  return [solve(-1),solve(1)];
}
function register(gray,w,h){
  const [left,right]=slopes(gray,w,h);
  const k=1/Math.sqrt(3),scale=2*k/(right-left),shear=k-right*scale;
  console.log('Empty gallery slopes',left,right,'vertical scale',scale,'shear',shear);
  // Keep the suspended skeleton in the frame. The floor and walls share a
  // single affine registration below the cornice. Vertical lines stay vertical.
  return x=>y=>{
    const d=(y-408)*(scale-1)+shear*(x-w/2);
    return y+Math.min(1,y/207)*d;
  }
}
module.exports={slopes,register};
