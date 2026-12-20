// Original seven cuts in a four-unit square, in order around the pin.
const cuts=[
  [[-2,-2],[2,-2],[0,0]],[[2,-2],[2,2],[0,0]],
  [[-2,0],[0,2],[-2,2]],[[0,0],[1,1],[-1,1]], [[-2,-2],[-1,-1],[-2,0]],
  [[-2,0],[-1,-1],[0,0],[-1,1]],[[-1,1],[1,1],[2,2],[0,2]]
].map(ps=>ps.map(([a,b])=>[(a-b)/4,(a+b)/4]));
const lift=[.010,.050,.111,.122,.078,.141,.060];
function outline(i,disc){
 // The unfolded reverse has a circular selvage. Extend the masks a fraction
 // beyond the print on the external edges to clear the knife line.
 const v=cuts[i],h=[];
 for(let j=0;j<v.length;j++){
    const a=v[j], b=v[(j+1)%v.length];
    for(let k=0;k<32;k++){
      const x=mix(a[0],b[0],k/32),y=mix(a[1],b[1],k/32);
      let r=Math.abs(x)+Math.abs(y);
      if(disc){
        const d=r*235/Math.max(1e-6,Math.hypot(x,y));
        h.push([x*d,y*d]);
      }else h.push([210*x,(y<0?228:257)*y])
    }
 }
 return h
}
const cutsA=cuts.map((_,i)=>outline(i,false)), cutsB=cuts.map((_,i)=>outline(i,true));
function pin(t){return 1.86*(t-5.50)}
// The brass eyelet travels with the kite's crossing, never with an individual
// tile. Its opening widens just enough to become the central hole in the LP.
function eyelet(t){
 const r=smooth(4.898,5.035,t), open=smooth(5.014,5.23,t);
 if(r<=0)return;
 local(0,0,0,r);
 const grip=sin(pi*r)*.4+1-smooth(5.17,5.293,t);
 dot(0,0,12+14*grip,'#ef2514');
 dot(0,0,12+6*grip,'#ffb441');
 dot(0,0,7.5*open,'#0b1425');
 if(open<1)star(0,0,10*(1-open),milk,1.45);
 end()
}
function paper(t){
 const u=smooth(4.93,5.30,t), flutter=(1-u)*sin((t-4.9)*7);
 const turn=.133+1.39*u+.098*flutter;
 const dy=5.5*flutter, x=mix(360+12*flutter+12*sin(turn),360,u),y=mix(395-12*cos(turn)+dy,451,u);
 center(x,y);ctx.rotate(turn);
 const click=pulse(t,5.291,.072);ctx.scale(1+.024*click,1+.024*click);
 const tug=1-smooth(4.893,5.047,t);
 if(tug>0){
   local(0,213,-1.5*(1-tug)-.12*flutter,Math.sqrt(tug),tug);
   ctx.transform(1,0,.135*flutter,1,0,0);ctx.translate(0,-225);mothTail();end()
 }
 const f=1-smooth(4.90,4.976,t);
 // While the wings are intact they visibly bank against the line.
 if(t<=4.95){local(0,12,0,1+.062*flutter,1);mothWings(f);end();eyelet(t);end();return}
 const plates=cuts.map((cut,i)=>{
    let q=smooth(4.936+lift[i],5.158+lift[i],t);
    return {i,q,alt:sin(pi*q),a:cut.reduce((r,[x,y])=>[r[0]+x/cut.length,r[1]+y/cut.length],[0,0])}
 }).sort((a,b)=>a.alt-b.alt)
 // The two inks switch only while a piece is edge-on to the viewer.
 for(let {i,q,alt,a} of plates){
   const side=q>.5, pts=side?cutsB[i]:cutsA[i];
   let dx=a[0],dy=a[1], dir=Math.atan2(dy,dx);
   let X=dx*224,Y=dy*231, roll=dir+(.17+.25*cos(i*2.1));
   let k=Math.abs(cos(pi*q)), scale=1+.075*alt;
   ctx.save();
   ctx.translate(X+alt*(cos(dir-.25)*(21+i%3*4)),Y+alt*sin(dir-.25)*26);
   ctx.rotate(alt*(.32+.132*sin(2*i)));
   ctx.scale(scale,scale);
   ctx.rotate(roll);ctx.scale(1,Math.max(.018,k));ctx.rotate(-roll);
   ctx.translate(-X,-Y);
   const contour=new Path2D();for(let [x0,y0] of pts)contour.lineTo(x0,y0);contour.closePath();
   if(alt>.02){
      ctx.save();ctx.translate(2*alt,4.7*alt/Math.max(.1,k));ctx.fillStyle=i%2?'#783621':'#03505a';ctx.fill(contour);ctx.restore()
   }
   ctx.save();ctx.clip(contour);
   if(side){
     ctx.rotate(-1.523);
     record(pin(t),1+click)
   }else {
     local(0,12,0,1+.062*flutter*(1-smooth(4.93,5,t)),1);mothWings(f);end();
   }
   if(alt>.01){
     layer(alt*alt*.18);ctx.fillStyle=i%2?'#150c0a':'#ffcb77';ctx.fill(contour);end();
   }
   ctx.restore();
   if(alt>.05){
     layer(.93*alt);ctx.lineWidth=1.6;ctx.strokeStyle=cream;ctx.stroke(contour);end()
   }
   end()
 }
 eyelet(t);end()
}
function drawAt(t){
 night(t);
 if(t<5.302)paper(t);
 else if(t<5.575){
   const hit=pulse(t,5.291,.072);
   center(360,451);ctx.scale(1+.024*hit,1+.024*hit);record(pin(t),1+hit);end()
 }else canopy(t);
 upload(0,front);
 gl.uniform2f(gl.getUniformLocation(program,'origin'),originX,originY);
 gl.uniform1i(gl.getUniformLocation(program,'pass'),3);
 for(const [k,v] of Object.entries(opts))gl.uniform1f(gl.getUniformLocation(program,k),v);
 gl.drawArrays(gl.TRIANGLES,0,3);return screenCanvas;
}

// A crown of eight ribs seen from above, then from the side. For every
// control point, z is the distance below the centre when the rod is vertical.
// Top view (x,d) and side view (x,z) share a hinge along the disc diameter.
function flowerSurface(k,d,tilt,clock,fold){
 const sw=mix(229/276,1,k),rise=smooth(.16,1,tilt);
 const r=276*sw,top=-162*k;
 const loc=(x,y,X,Y)=>[mix(x,X,k),y*d+Y*k];
 const make=(one,two)=>{
   const rx=/-?(?:[0-9]+(?:[.][0-9]+)?|[.][0-9]+)/g;
   const flat=one.match(rx).map(Number);let n=0;
   const res=two.replace(rx,token=>{const a=flat[n],b=Number(token),x=n%2===0;n++;return ' '+(x?mix(a,b,k):d*a+k*b)+' '});
   if(n!==flat.length)throw Error('Invalid surface: '+two);return res;
 };
 const draw=(one,two,c,w=0)=>path(make(one,two),c,w);
 // Under petals, clapper and curled stem, all hanging from the spindle.
 local(0,0,0,sw,k);
    // Back whorl in shadow.
    path('M-259 7Q-137 -155 -17 -144Q149 -154 262 5Q226 1 212 53Q168 32 119 66Q86 42 47 61L-2 47L-77 68Q-98 36 -144 59Q-192 30 -219 53Q-232 9 -259 7Z','#8f1230');
    path('M-229 -7Q-163 -38 -126 -15Q-64 -44 -7 -19Q77 -51 163 -6L225 8Q201 10 188 39Q100 11 77 46Q5 15 -58 44Q-135 10 -199 38Z','#541029');
    end();
    // The shaft is occluded by the front rim until the canopy lifts.
    if(rise>0.001){
      const y1=-162*k;
      const y2=mix(y1,210,rise);
      path('M0 '+y1+'V'+(y2+5),ochre,15*rise);
      path('M-2 '+y1+'V'+y2,cream,10.7*rise);
      crook(y2,rise);
    }
    local(0,0,0,sw,rise);
    // Six anthers. All six thread through the sides of the bell later.
    for(let s of [-1,1]){
      local(0,0,0,s,1);
      for(let [xx,yy,bow,a] of [[144,90,201,-.52],[98,126,137,.79],[39,150,20,.51]]){
        if(s>0)yy-=13;
        path('M'+(.37*xx)+' -52 Q'+(.71*xx)+' 14 '+(.80*xx)+' 45 T'+xx+' '+yy, '#ee8628',4.1);
        path('M'+(.42*xx)+' -40 Q'+(.71*xx-3)+' 15 '+(.81*xx-1)+' 46 T'+(xx-2)+' '+(yy-2),cream,2.4);
        pollen(xx,yy,8.2,a);
      }
      end()
    }
 end()
 const cap=Math.hypot(229*d,162*k);
 for(const s of [-1,1]){
   local(0,0,0,s,1);
   // The back set of spokes disappears behind the crown at a grazing angle.
   const arcTop='M-1 '+-cap+' C'+mix(126.46,116,k)+' '+(-cap+13*k)+' '+mix(229,193,k)+' '+(-cap*mix(.5523,.673,k))+' '+r+' 0';
   const silhouette=arcTop+' L0 '+(20+32*k)+'Z';
   path(silhouette,s<0?'#f63b17':'#ce1c19');
   ctx.save();ctx.clip(new Path2D(silhouette));
   const endX=.707*r,endY=-.707*cap;
   layer(d);
   path('M0 '+top+'L'+(endX+1)+' '+(endY-1)+' Q'+(.439*r)+' '+(-cap-6)+' 0 '+(-cap-2)+'Z',s<0?'#ff5622':'#ec2f13');
   path('M0 '+top+'L'+(endX-4)+' '+(endY-3)+'Q'+(.53*r)+' '+(-cap*.58)+' 0 '+top+'Z',oxblood);
   end();ctx.restore();
   if(d>.03){layer(d*d);path(arcTop,'#ffca70',4);end()}
   const side=s;
   draw('M0 0C96 -1 172 0 229 0Q229 42 211 88Q194 133 161 164L49 61Z','M0 -162C116 -149 193 -109 276 0Q245 6 232 32Q191 6 151 56L72 8Z',side<0?poppy:'#bd1428');
   draw('M0 0Q149 -1 229 0Q228 71 187 122Q118 70 0 0Z','M0 -162Q153 -155 276 0Q197 -53 164 8Q124 -100 0 -162Z',side<0?'#ff4d1d':'#ec2814');
   draw('M45 7Q138 18 184 53Q130 27 45 7Z','M60 -139Q145 -115 206 -45Q151 -96 60 -139Z',side<0?'#ff9933':'#ff5628');
   draw('M0 0C61 46 135 130 162 162Q124 198 80 215Q40 230 0 229Z','M0 -162C106 -144 152 -21 166 64Q124 28 82 38Q34 42 0 85Z',side<0?'#ff431c':'#f21e14');
   draw('M0 0Q83 68 131 143Q98 85 0 0Z','M0 -162Q94 -125 148 18Q123 -98 0 -162Z',side<0?'#ff8a3e':'#ff5725');
   draw('M162 162Q143 155 113 174Q56 200 0 214L0 230Q95 230 162 162Z','M164 60Q142 25 110 16Q59 -1 0 78L0 88Q67 7 164 60Z',side<0?poppy:'#bf0f23');
   draw('M0 5Q91 91 162 162Q93 95 0 5Z','M0 -154Q112 -99 165 62Q126 -62 0 -154Z',oxblood);
   draw('M0 16Q33 69 53 176Q36 103 0 32Z','M0 -133Q42 -77 58 6Q41 -55 0 -108Z',side<0?'#ff7f35':'#ffc260');
   draw('M28 61Q63 105 88 155Q67 114 28 61Z','M32 -101Q81 -56 96 -10Q69 -63 32 -101Z',side<0?'#ffad48':'#ff6741');
   draw('M0 225Q93 225 162 160Q95 230 0 230Z','M0 86Q64 5 165 62Q72 15 0 90Z','#ffc259');
   draw('M158 161Q225 93 225 0Q231 94 162 162Z','M164 58Q201 -11 275 0Q215 -3 164 62Z','#ffbf4d');
   dot(...loc(162,162,165,61),5.3,cream);dot(r,0,5.3,cream);
   end()
 }
 draw('M0 0 Q9 124 -1 228Q-10 124 0 0Z','M0 -162 Q10 -54 -1 87Q-10 -60 0 -162Z','#b11127');
 dot(0,229*d+88*k,5.4,cream);
 // The spindle is the flower's green calyx seen end-on.
 if(d>.02){
   layer(Math.min(1,1.6*d));local(0,top,clock,.9,Math.max(.1,d));
   for(let i=0;i<8;i++){
     ctx.rotate(pi/4);
     path('M-20 -8Q-17 -52 0 -73Q5 -36 20 -11L0 15Z',i%2?leaf:leafDark);
   }
   dot(0,0,13,'#8dc485');end();end()
 }
 if(k>.01)calyx(top,k,.93*k);
 star(...loc(-97,83,-78,-47),9,milk,1.4);star(...loc(-89,67,-62,-62),4,cream);
}
function canopy(t){
 const spread=smooth(5.575,5.795,t),tilt=smooth(5.713,5.995,t);
 const angle=pi*.5*tilt,d=cos(angle),k=sin(angle);
 const spring=pulse(t,5.98,.069);
 const clock=pin(t)*(1-smooth(5.72,5.95,t));
 const float=t<=6.045?0:smooth(6.045,6.2,t);
 center(360+7*float*sin((t-6.2)*8),mix(451,432,tilt)+4*spring-6*float*sin((t-6.2)*10));
 ctx.rotate(.112*k+(1-k)*.28*spread+float*.049*sin((t-6.2)*6.1));
 ctx.scale(1+.058*spring,1-.037*spring);
 if(spread<1){
    // Clip both surfaces to complementary regions as the membrane curls up.

    // Eight offset ribs unwind outwards, keeping the centre aperture fixed.
    let clip=new Path2D();
    for(let i=0;i<=280;i++){
      const a=i*TAU/280;
      const f=sin(8*(a-1.10*spread));
      const r=mix(.1,287,spread)+Math.min(1,spread*3)*(21*f+11*sin(3*a+1.5));
      const b=Math.max(0,r);
      clip.lineTo(cos(a)*b,sin(a)*b*d-162*k);
    }
    clip.closePath();
    ctx.save();
    const negative=new Path2D(clip);negative.rect(-390,-390,780,780);ctx.clip(negative,'evenodd');
    local(0,0,-(1-k)*.28*spread,1,d);record(pin(t));end();
    ctx.restore();ctx.clip(clip)
 }
 flowerSurface(k,d,tilt,clock,spread);end();
}
