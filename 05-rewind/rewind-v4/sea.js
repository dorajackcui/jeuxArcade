// Two inks share a single folding outline. Endpoints follow the approved prints.
// Time in seconds on the master 30 fps timeline.
function sea(t) {
  const M=(a,b)=>smooth(a,b,t), P=(c,w)=>pulse(t,c,w);
  const open=M(5.617,5.99), spring=P(5.97,.097), dive=M(6.438,7.625);
  const slide=M(6.57,7.24), motor=M(6.475,7.055), flash=P(9.773,.092);
  const pull=P(7.32,.239)+P(8.53,.26)+.52*P(9.629,.22);
  const ease=P(7.81,.30)+P(9.064,.33);
  const phase=2.5133*(t-5.57);
  const f=(fold,fan,bell)=>mix(mix(fold,fan,open),bell,dive);
  const settle=M(5.266,5.46);
  // The first shaft continues the folded kite from (396,176) to (315,692).
  const x=mix(349,364+11*sin(phase),settle)*(1-dive)+(355+9*sin(t*2.3))*dive;
  const y=mix(464,465+9*cos(phase),settle)*(1-dive)+(413-13*sin(2.52*t))*dive-13*pull+4*ease+7*spring;
  const roll=f(mix(.155,-.17,settle)+.047*sin(4*(t-5.27)),.103+.054*cos(phase),.045*cos(t*2.52))-.033*pull;
  center(x,y);ctx.rotate(roll);
  // The canopy compresses a moment before the centre of mass lifts.
  ctx.scale(1+.078*spring-.174*pull+.046*ease,1-.045*spring+.09*pull-.026*ease);
  const apex=f(-252,-156,-179);
  const width=f(mix(24,54,M(5.266,5.51)),255,222);
  const swell=(j,rate=1)=>dive*(sin(j+rate*t)*3.2+cos(t*3.55+j*.76)*1.45);
  let rim=f(51,47,86)+swell(2.3,4.4);
  const spar=s=>{
    const right=s>0;
    const pin=[width,f(33,4,right?55:54)+swell(3*s,4.1)];
    const knee=[width*f(.62,149/255,(right?125:123)/222),f(54,36,right?73:72)+swell(5*s,4.1)];
    const p=[width*f(.52,125/255,right?92.5/222:93.5/222),f(-158,-138,right?-177:-174.5)];
    const q=[width*f(.77,170/255,right?148/222:149/222),f(-54,-85,right?-118.5:-116)];
    const r=[width*f(.97,231/255,right?203.5/222:204.5/222),f(12,-34,right?-60:-57.5)];
    const mid=[width*f(.38,95/255,right?104/222:94/222),f(-112,-121,right?-96:-129)];
    const out=[width*f(.8,200/255,right?175/222:171/222),f(21,-45,19)+swell(s,4)];
    const inner=[width*f(.31,76/255,right?58/222:65/222),f(30,-24,right?34:35)+swell(s+1,4)];
    return {s,pin,knee,p,q,r,mid,out,inner};
  };
  const pair=[spar(-1),spar(1)];
  // Back edge of the double print: a dark lining is visible through the scallops.
  const world=(panel,p)=>[panel.s*p[0],p[1]];
  const [L,R]=pair, a=world(L,L.pin), b=world(R,R.pin);
  const colorChange=M(6.62,7.25);
  const backPath='M'+a+'Q'+[-width*.69,f(-23,-68,-50)]+' 0 '+f(-11,-51,-32)
    +'Q'+[width*.74,f(-23,-68,-45)]+' '+b
    +'Q'+[width*.51,f(23,-18,120)]+' -5 '+f(28,3,103)
    +'Q'+[-width*.54,f(26,-19,119)]+' '+a+'Z';
  path(backPath,wine);
  if(colorChange>0){ctx.save();ctx.globalAlpha=colorChange;path(backPath,'#075a64');ctx.restore()}
  // Brass hook and handle retract up into the seam as the longest streamer unrolls.
  if(slide<1){
    const h=mix(mix(226,186,open),rim-21,slide);
    const shrink=1-slide;
    path('M0 '+apex+'L1 '+h,cream,12*shrink);
    ctx.save();ctx.translate(0,h);
    ctx.scale(shrink*mix(.68,1,settle),shrink*mix(.75,1,settle));
    path('M1 -35L1 0C1 61 -82 56 -82 2','#e2a54f',23);
    path('M-5 -35L-5 -1C-9 45 -66 48 -76 6','#f9cc6b',6.3);
    ctx.restore();
  }
  const ferrule=1-M(6.477,6.93);
  if(ferrule>0){
    ctx.save();ctx.translate(0,apex);ctx.scale(ferrule,ferrule);
    path('M-9 4L-5 -27Q0 -34 6 -25L8 3Z',cream);
    ctx.restore();
  }
  // Fine streamers travel at different speeds. Their beads stay attached to material
  // coordinates so they ride the wave rather than sliding along its silhouette.
  const lag=(u,j)=>u*.85*pull*sin(j*1.27+u*5);
  for(let j=0;j<12;j++){
    const born=6.39+.51*((j*.618+.17)%1), u=M(born,born+1.13+.77*((j*.353+.11)%1));
    if(!u)continue;
    const s=-1+2*j/11;
    const len=155+(1-Math.abs(s))*117+43*sin(j*1.7)-12*pull;
    const origin=178*s*motor;
    const drift=r=>{
      let v=r*u;
      const px=origin+(12+v*15)*sin(v*(4.9+j*.57)-2.513*t+7.2*j+lag(v,j))
        +24*s*sin(v*4-1)+24*sin(4*v-2.513*t)*v;
      return [px,35+len*v+6*v*sin(3*t-5*v+j)];
    };
    let p=new Path2D();p.moveTo(...drift(0));
    for(let i=1;i<=48;i++)p.lineTo(...drift(i/48));
    ctx.strokeStyle=j%4===0?'#ffe4af':j%2?'#3baab3':'#24768c';
    ctx.lineWidth=j%4===0?2.4:6.2;ctx.stroke(p);
    if(j%4===0)for(let k=0;k<4;k++){
      let v=.48+.12*k;
      dot(...drift(v),(9-k)*.73*smooth(.16,.84,u),cream);
    }
  }
  // The central strip starts at the shaft. Draw outer strips first so the folds
  // slide in and out of view along the overlapping vermilion silhouettes.
  for(let j of [0,2,1]){
    const u=j===1?M(5.74,6.05):M(6.41+.13*j,7.79+.13*j);
    if(!u)continue;
    const run=M(6.52,7.98);
    const s=j-1, len=(j===1?mix(162,317,run):[259,0,214][j]*u)-10*pull;
    let prev;
    for(let i=0;i<=48;i++){
      const v=i/48;
      const z=7.2*v-2.513*t+j*.85+lag(v,j);
      let xx=s*(49+4.5*cos(t*3))*motor+27*sin(z)+v*24*sin(6*v-2.513*t);
      if(j===1)xx=mix(2+10*v*sin(5*v+4*t),xx,run);
      const yy=mix(28,12,motor)+v*len*u;
      const ww=(13+5*(1-v))*cos(v*8.7+t*2.513+j*.75)*(j===1?mix(.123,1,run):.75+.25*u);
      const now=[[xx-ww,yy],[xx+ww,yy]];
      if(prev)poly([prev[0],prev[1],[xx+ww,yy+1.1],[xx-ww,yy+1.1]],ww>0?red:'#98192a');
      prev=now;
    }
  }
  // Same four gores, same three hem anchors. A wet edge travels down the print,
  // taking the red out of the hood and leaving it in the three fluttering tails.
  const drawCap=(seaInk)=>{
    for(let panel of pair){
      const {s,pin,knee,p,q,r,mid,out,inner}=panel;
      ctx.save();ctx.scale(s,1);
      const shell='M-.5 '+apex+'Q'+p+' '+q+'Q'+r+' '+pin+'Q'+out+' '+knee+'Q'+inner+' -.5 '+rim+'Z';
      const front='M-.5 '+apex+'Q'+mid+' '+knee+'Q'+inner+' -.5 '+rim+'Z';
      const outer='M0 '+apex+'Q'+p+' '+q+'Q'+r+' '+pin+'Q'+out+' '+knee+'Q'+mid+' 0 '+apex+'Z';
      const seam='M0 '+(apex+.5)+'Q'+mid+' '+knee;
      const edge='M'+pin+'Q'+out+' '+knee+'Q'+inner+' 0 '+rim;
      if(!seaInk){
        path(shell,s>0?'#9a1220':'#eb2415');
        path(front,s>0?'#d51c11':'#ff4221');
        path(seam+'Q'+[width*.393,mix(-33,-93,open)]+' 0 '+apex+'Z','#76172a');
        path('M1 '+(apex+5)+'L1 '+(rim-2),'#991825',2.28);
        ctx.save();ctx.clip(new Path2D(shell));
        ctx.translate(0,-11);
        path(edge,s<0?'#ffb161':'#ee7453',2.15);
        ctx.restore();
        if(s<0)path('M'+[.055*width,apex+11]+'Q'+[.388*width,mix(-130,-105,open)]+' '+[.486*width,mix(1,-21,open)]+'Q'+[.29*width,mix(-103,-98,open)]+' '+[.055*width,apex+11],'#ff6937');
      }else{
        path(shell,'#38b4a6da');
        path(outer,s<0?'#7bd4babb':'#117e86ce');
        if(s<0)path('M10 '+(apex+1)+'Q141 -125 167 -16 Q141 -50 116 -61 Q91 -126 10 '+(apex+1),'#b1dfb9');
        path(seam,'#f0e9b386',2.8);
        path(edge,'#caebc5',5.5);
      }
      ctx.restore();
    }
  };
  const wash=M(6.48,7.32);
  if(wash===0)drawCap(false);
  else if(wash===1)drawCap(true);
  else{
    // Complementary masks keep the young translucent bell clear of old red ink.
    const fy=mix(apex-72,rim+78,wash);
    const wet='M-295 -350H295V'+(fy-16)+'Q176 '+(fy+53)+' 101 '+(fy+14)+'T-67 '+(fy-12)+'Q-151 '+(fy-44)+' -295 '+(fy+24)+'Z';
    ctx.save();ctx.clip(new Path2D(wet+'M-340 -370H340V225H-340Z'),'evenodd');
    drawCap(false);ctx.restore();
    ctx.save();ctx.clip(new Path2D(wet));drawCap(true);ctx.restore();
  }
  for(const panel of pair){
    const {s,pin,knee}=panel;
    const anchors=[world(panel,pin),world(panel,knee)];
    for(let k=0;k<2;k++){
      const [xx,yy]=anchors[k];
      const dest=3-k;
      oval(mix(xx,s*dest*62,dive),mix(yy,62-6*dest,dive),4.8,5.8-1.3*dive,cream);
    }
    if(dive>0)dot(62*s,56,4.5*dive,cream);
  }
  dot(0,mix(rim-1,62,dive),5.8-1.3*dive,cream);
  if(ferrule>.01)oval(0,apex+2,11.3*ferrule,8.3*ferrule,red);
  // Two pinpricks ride with the left seam, then become the bell's stars.
  let shine=.83+.17*sin(t*7.4)+.38*P(5.633,.081)+.24*flash;
  star(-width*f(.28,.251,.572),f(-85,-39,-84),10*shine*mix(.64,1,open),milk,1.35);
  star(-width*f(.25,.165,.428),f(-113,-54,-98),4.3*shine,milk,1.13);
  if(dive>0)star(147,-18,6.5*dive*shine,cream);
  const heart=M(6.82,7.53);
  if(heart>.001){
    ctx.save();
    ctx.translate(0,mix(30,-25,motor));
    const beat=1+.101*pull+.037*ease+.105*flash+.024*cos(6*t);
    ctx.scale(heart*beat,heart*beat);
    path('M0 48C-16 24 -60 -4 -45 -28Q-32 -52 1 -34Q25 -49 42 -34C66 -8 23 24 0 48Z','#a71923');
    path('M0 46Q-12 18 -20 2Q-62 -14 -64 -51Q-34 -37 -18 -19Q-16 -45 2 -61Q17 -52 20 -18Q43 -43 64 -47Q61 -14 18 4L0 46Z',red);
    path('M-5 21Q-27 -7 1 -48Q14 -30 7 6Z','#ff7846');
    star(-4,-14,8.6+2.2*pull+6.2*flash,cream,1.52);
    ctx.restore();
  }
  end();
}
