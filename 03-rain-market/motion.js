// Each joint is registered on the final print, in half-resolution world units.
// The map never changes. A moving part owns its old footprint, the visible
// surface beneath it, and the piece of the print that moves out of the way.
(() => {
  'use strict';
  const {sin,cos,PI}=Math;
  const clamp=n=>Math.max(0,Math.min(1,n));
  const phase=(s,at,duration,period)=>clamp(((s-at+period)%period)/duration);
  const cycle=(s,range)=>{
    const t=phase(s,...range);
    return t>0&&t<1?t:0;
  };

  // Resolve once per part per frame. A held or collected target cannot start a
  // hint. Continuous motions (e.g. a clock) get a single phase plus a boost.
  function timeline(places,cues){
    const tracks=places.map((p,i)=>({i,id:p.id,place:p,active:false,idle:false,t:0}));
    let previous;
    return (state,now)=>{
      const sec=now/1000;
      for(const a of tracks){
        const i=a.i,isTarget=i<state.open.length,started=state.fx.get(i);
        if(started!=null&&(now-started>=a.place.ms||state.still))state.fx.delete(i);
        const active=isTarget?state.open[i]>0:state.fx.has(i);
        if(previous!==state){a.lead=0;a.lastAction=-Infinity}
        if(active){
          // Carry the current pose into a click. Never resume an idle animation
          // half way through the cycle that overlapped a gesture.
          if(!a.active||previous!==state)a.lead=previous===state&&a.idle?a.t:0;
          if(isTarget&&state.open[i]===1)a.lead=0;
          a.lastAction=sec;
        }
        const cue=cues[a.id];
        const idle=cue&&!state.still&&!active&&!state.found.has(i)?cycle(sec,cue):0;
        a.idle=idle>0&&sec-idle*cue[1]>a.lastAction;
        a.active=active;
        a.t=active?(isTarget?state.open[i]:clamp((now-started)/a.place.ms)):a.idle?idle:0;
      }
      previous=state;
      return tracks;
    };
  }

  function layers(c){
    const map=document.getElementById('map');
    const paths=new Map(),tones=new Map();
    function contour(d){
      if(typeof d!=='string')return d;
      if(!paths.has(d))paths.set(d,new Path2D(d));
      return paths.get(d);
    }
    function mask(d,draw){
      c.save();c.clip(contour(d));draw();c.restore();
    }
    function fill(d,color){
      c.fillStyle=color;c.fill(contour(d));
    }
    function print(){
      if(map.naturalWidth)c.drawImage(map,0,0,Survey.W,Survey.H);
    }
    // Restore a hand, frame or rim crossing in front of a moving element.
    function front(d){mask(d,print)}
    function hinge(x,y,angle,draw,dx=0,dy=0){
      c.save();c.translate(x+dx,y+dy);c.rotate(angle);c.translate(-x,-y);
      draw();c.restore();
    }
    function lift(d,back,x,y,angle,dx=0,dy=0,clearance=d){
      if(Math.abs(angle)+Math.abs(dx)+Math.abs(dy)<.0001)return;
      if(typeof back==='function')mask(clearance,back);
      else fill(clearance,back);
      hinge(x,y,angle,()=>front(d),dx,dy);
    }
    // Map a printed ellipse to a unit disk, rotate it and map it back.
    // sx and sy encode the tilt of the actual rim. The casing stays fixed.
    function spin([x,y,rx,ry,sy=0,sx=0],angle,hub=0){
      if(!angle)return;
      const det=rx*ry-sx*sy;
      c.save();c.transform(rx,sy,sx,ry,x,y);
      c.beginPath();c.arc(0,0,1,0,PI*2);
      if(hub){c.moveTo(hub,0);c.arc(0,0,hub,0,PI*2)}
      c.clip('evenodd');c.rotate(angle);
      c.transform(ry/det,-sy/det,-sx/det,rx/det,0,0);
      c.translate(-x,-y);c.imageSmoothingEnabled=false;print();c.restore();
    }
    // 4x4 screen at the same pitch and origin as source/print.cjs.
    function tone(black){
      if(tones.has(black))return tones.get(black);
      const tile=document.createElement('canvas');tile.width=tile.height=4;
      const k=tile.getContext('2d');
      [0,10,2,8,12,5,14,7,3,9,1,11,15,6,13,4].forEach((v,i)=>{
        k.fillStyle=v>=16-black?'#000':'#fff';k.fillRect(i%4,i>>2,1,1);
      });
      const pattern=c.createPattern(tile,'repeat');
      pattern.setTransform(new DOMMatrix().scale(.5));tones.set(black,pattern);return pattern;
    }
    // Sample a repeating section in the local axes of a belt. Nearest
    // sampling retains the ink dots before the whole world is downscaled.
    function belt(d,x,y,run,slope,depth,rise){
      let pattern;
      return offset=>{
        if(!map.naturalWidth)return;
        if(!pattern){
          const tile=document.createElement('canvas');
          tile.width=Math.round(run*2);tile.height=Math.round(depth*2);
          const ctx=tile.getContext('2d');
          ctx.imageSmoothingEnabled=false;
          ctx.setTransform(new DOMMatrix([run/tile.width,slope*run/tile.width,
            depth/tile.height,rise*depth/tile.height,x,y]).inverse());
          ctx.drawImage(map,0,0,Survey.W,Survey.H);
          pattern=c.createPattern(tile,'repeat');
        }
        pattern.setTransform(new DOMMatrix([.5,slope*.5,.5,rise*.5,x+offset,y+slope*offset]));
        c.save();c.imageSmoothingEnabled=false;fill(d,pattern);c.restore();
      };
    }
    return {mask,fill,front,print,hinge,lift,spin,tone,belt};
  }
  // Keep the editor and the playable map on the same hit test.
  function nearest(places,x,y,pad=0){
    let best=1.08,result=null;
    for(const [i,a] of places.entries()){
      const dx=(x-a.x)/Math.max(a.w/2,pad),dy=(y-a.y)/Math.max(a.h/2,pad);
      const d=Math.hypot(dx,dy);
      if(d<best){best=d;result={i}}
    }
    return result;
  }
  window.Motion={layers,timeline,cycle,nearest};
})();
