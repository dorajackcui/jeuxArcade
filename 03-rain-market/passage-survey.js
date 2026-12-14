// Vertical registration keeps the uprights vertical. Each row is a reference
// line measured on the unprinted art. Slopes are signed pixels per pixel.
((g)=>{
  if(typeof location!=='undefined' && !g.underground)return;
  const W=1586,H=992,k=1/Math.sqrt(3);
  const ramp=(a,b,x)=>Math.max(0,Math.min(1,(x-a)/(b-a)));
  const mix=(a,b,u)=>a+(b-a)*u;
  function column(x){
    const left=Math.min(0,Math.max(-396,x-555));
    const front=Math.min(349,Math.max(0,x-555));
    const arch=Math.min(300,Math.max(0,x-904));
    const signY=170-.434*left+.366*front-.45*arch;
    const sign=-25+(.438-k)*left+(k-.366)*front+(.45-k)*arch;
    const deskY=406-.476*left+.37*Math.min(front,173)-.452*arch;
    const desk=-26+(.476-k)*left+(k-.368)*Math.min(front,245)+(.452-k)*arch;
    const vending=9+(.422-k)*(x-1350);
    // Two sets of tactile paving meet in the middle of the passage.
    const floorScale=2*k/(.501+.528);
    const aisle=742+.501*(x-656);
    const far=742-.528*(x-656);
    const edge=710-.593*(x-577);
    return v=>{
      let delta=mix(sign,desk,ramp(signY+43,deskY-18,v));
      delta=mix(delta,vending,ramp(1250,1360,x));
      const hall=22+(floorScale-1)*(v-742)+(k-.501*floorScale)*(x-656);
      const start=deskY+6;
      const end=Math.max(start+56,Math.min(aisle,far)-15);
      delta=mix(delta,hall,ramp(start,end,v)*ramp(82,272,x)*ramp(1190,970,x));
      const rightLane=10+(.492-k)*(x-1157);
      delta=mix(delta,rightLane,ramp(364,452,v)*ramp(1090,1190,x));
      const pillar=ramp(915,966,x)*ramp(1168,1102,x);
      delta=mix(delta,7+(v-516)*.02,pillar*ramp(387,460,v)*ramp(851,768,v));
      const escalator=14.2+(.594-k)*(x-410);
      delta=mix(delta,escalator,ramp(edge-55,edge-6,v)*ramp(727,565,x));
      const arcade=(k-.428)*(x-1450);
      delta=mix(delta,arcade,ramp(460,688,v)*ramp(1200,1350,x));
      delta=mix(delta,0,ramp(918,992,v)*ramp(1140,915,x)*ramp(530,697,x));
      return v+delta*(delta>0?ramp(0,220,v):ramp(H,H-113,v));
    };
  }
  g.Survey={W,H,column,y:(x,v)=>column(x)(v)};
})(globalThis);
