function starDisk(x,y,r,c,alpha){
    local(x,y,alpha);dot(0,0,r,c);
    for(let k=0;k<12;k++){ctx.rotate(TAU/12);poly([[-.08*r,-r*1.16],[0,-r*1.45],[.09*r,-1.16*r]],c)}
    end();
}
function spool(x,y,r,t,gain=0){
    local(x,y,0,r/36);
    dot(0,0,36,navy);dot(0,0,32,claret);dot(0,0,29.6,red);
    arc(0,0,26.3,.91,3.52,'#ff7960',1.3);
    arc(0,0,23,-.8,.79,wine,1.8);
    dot(0,0,19.4,'#ffc250');dot(0,0,17.3,cream);dot(0,0,7.3,navy);
    ctx.rotate(t);
    for(let j=0;j<6;j++){
      ctx.rotate(TAU/6);rect(-2.2,-19,4.4,7.2,navy,1);
    }
    dot(0,-27,1.8,milk);star(0,0,3.4+gain*3,milk,1.05);end();
}
function moon(x,y,r,angle=0){
    local(x,y,angle,r/20);
    path('M12 -16C-17 -26 -33 10 -7 19C4 23 15 17 19 6C1 15 -12 -8 12 -16Z',cream);
    end();
}
function waveBand(x,y,w,h,t,c,width=1.8) {
    ctx.beginPath();
    for(let i=0;i<=60;i++){let u=i/60;ctx.lineTo(x+u*w,y+h*sin(u*w*.128-t))}
    ctx.lineWidth=width;ctx.strokeStyle=c;ctx.stroke();
}
function ribbon(get,len,r,twist,phase){
  let last;
  for(let j=0;j<=38;j++){
    let u=j/38*len,[x,y]=get(u),a=twist*u+phase,w=r*cos(a);
    let now=[[x-w,y],[x+w,y]];
    if(j)poly([last[0],last[1],[x+w,y+.37],[x-w,y+.37]],w<0?claret:red);
    last=now
  }
}
