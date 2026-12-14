/* The market is drawn in parallel projection. Register the painted surfaces to
   the roofline, shop front, platform and track before placing any actor. */
(function (g) {
  g.underground=typeof location!=='undefined' && new URLSearchParams(location.search).get('level')==='2';
  g.museum=typeof location!=='undefined' && new URLSearchParams(location.search).get('level')==='3';
  if(g.museum){g.Survey={W:1586,H:992};return}
  if(g.underground)return;
  const W = 1586, H = 992, k = 1 / Math.sqrt(3);
  const clamp = (t, a, b) => Math.min(b, Math.max(a, t));
  const mix = (a,b,t) => a+(b-a)*clamp(t,0,1);
  const xyz = (x,y,z=0) => [(x-y)*Math.sqrt(3)/2, (x+y)*.5-z];
  function column(x) {
    const corner=x-768, far=x-1227, x0=Math.max(-420,corner);
    const roof = 12+x0*(x0<0?k-.554:.446-k);
    const curb = 5+x0*(x0<0?k-.542:.47-k);
    const wall = 11+far*(far<0?k-.454:.506-k);
    const doors = 11+far*(far<0?k-.426:.52-k);
    const track = 1.4+(.56-k)*(x-408);
    const rails = 844-.56*(x-408);
    const roofY = 239+x0*(x0<0 ? .554:-.446);
    const curbY = 520+x0*(x0<0 ? .542:-.47);
    const top = 364+far*(far<0 ? .454:-.506);
    const base = 474+far*(far<0 ? .426:-.52);
    const shopToCar = (x-1033)/31;
    const low = x<215?.018*(215-x):(.56-k)*(x-215)*clamp((545-x)/110,0,1);
    return y => {
      let street=mix(roof,curb,(y-roofY-10)/(curbY-roofY-32));
      street=mix(street,track,(y-curbY-5)/Math.max(34,rails-curbY-81));
      if (x<540) street=mix(street,low,clamp((y-(400+.33*x))/155,0,1)*clamp((540-x)/160,0,1));
      street=mix(street,low,(y-rails-53)/115);
      let tram=mix(wall,doors,(y-top-20)/(base-top-37));
      const canopy=mix(-4,(k-.504)*(x-1472),(x-1270)/85);
      tram=mix(tram,canopy,(y-base-61)/156);
      let d=mix(street,tram,shopToCar);
      const topFade=clamp(y/78,0,1), bottomFade=clamp((H-y)/80,0,1);
      if(d>0)d*=topFade;else d*=bottomFade;
      return y+d;
    };
  }
  const y = (x,v) => column(x)(v);
  g.Survey = {W, H, xyz, y, column};
})(globalThis);
