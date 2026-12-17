async function bakeViews(cap,draw,views){
  const cv=(width,height)=>Object.assign(document.createElement("canvas"),{width,height});
  // Atlas formats match the normal and pressure views in source/bake.cjs
  // and the inflating pockets in source/bake-peek.cjs.
  function bake(press) {
    const cols=press?4:8,rows=2*domeCount,unit=press?144:160;
    cap.width=cols*unit;cap.height=rows*unit;
    const data=new Float32Array(rows*cols*domeStride);
    for(let i=0;i<cols*rows;i++){
      const col=i%cols,k=i*domeStride;
      data[k]=Math.floor(i/cols)%domeCount;
      data[k+1]=col===7?0:col===6?.54:1;
      data[k+2]=col===5?.72:col===6?.84:0;
      if(press)data[k+7]=(1+col%2)*.5;
    }
    draw(data,cols,rows,.38,[-10,-10]);
    return cap.toDataURL('image/webp',press?.92:.96);
  }
  function inflate(refill){
    const cols=peekFrames,rows=2*peekFolds,unit=refill?104:152;
    cap.width=cols*unit;cap.height=rows*unit;
    const atlas=cv(cap.width,cap.height*2),g=atlas.getContext('2d');
    const data=new Float32Array(rows*cols*domeStride);
    for(let i=0;i<cols*rows;i++){
      const col=i%cols,row=Math.floor(i/cols),k=domeStride*i;
      const press=col-peekLevels;
      data[k]=domeNames.indexOf(refill?'overtime':'peek');
      data[k+1]=press<0?col/(peekLevels-1):[1,.82,.49,.17][press];
      data[k+2]=press<0?0:[.56,.96,.96,.61][press];
      data[k+4]=.41+(row%peekFolds)*1.819;
      data[k+6]=Number(row>=peekFolds);
    }
    for(let n=0;n<2;n++){
      draw(data,cols,rows,.36,[-10,-10],!!n,true);
      g.drawImage(cap,0,n*cap.height);
    }
    return atlas.toDataURL('image/webp',.91);
  }
  for(const v of views){
    window.finishID=v;
    await save(v+'-domes.webp',bake(false));
    await save(v+'-press.webp',bake(true));
    await save(v+'-peek.webp',inflate(false));
    await save(v+'-refill.webp',inflate(true));
  }
}
