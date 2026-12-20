function skyStock(){
 sheet(back);rect(0,0,W,H,'#04050a');
 let g=ctx.createRadialGradient(366,445,25,366,460,478);
 g.addColorStop(0,'#0b2141');g.addColorStop(.62,'#08152d');g.addColorStop(1,'#05060a');rect(0,0,W,H,g);
 const n=seed(58);
 for(let j=0;j<380;j++){
   const x=n()*W,y=n()*H;
   layer((.23+.63*n())*(1-.8*smooth(305,535,Math.hypot(x-360,y-460))));
   dot(x,y,.3+1.36*n()**3,n()>.4?'#f2dfbd':'#84bfe1');end()
 }
 upload(1,back);backKey='sky'
}
function environment(t){
 if(!backKey)skyStock();
 sheet(front,true);
 let dive=smooth(6.634,7.56,t);
 const f=ctx.createRadialGradient(360,504,0,360,504,480);
 f.addColorStop(0,'#043353');f.addColorStop(.66,'#01435c86');f.addColorStop(1,'#000e1200');
 layer(dive);rect(0,0,W,H,f);end()
 for(let j=0;j<8;j++){
   const x=[97,573,144,637,112,512,241,622][j],y=[285,167,746,693,154,816,899,313][j];
   star(x,y,1.3+1.6*(1+cos(t*2.75+j*2.2))+5*pulse(t,.237+j*.477,.11),j%3?bone:'#80bee9',1.46)
 }
}
function bubbles(t){
 for(let [k,at] of [3.845,4.037,4.155].entries()){
    const q=clamp((t-at)/.45);if(!q||q===1)continue;
    const x=-147-25*q+5*sin(q*6+k*6),y=-4-113*q*q-22*q,r=(8-k*1.3)*smooth(0,.14,q);
    layer(1-smooth(.64,1,q));cutCircle(x,y,r,'#99e5d4',1.7);
    arc(x,y,Math.abs(r-1),-2.45,-1.92,bone,2.3);end()
 }
}
// The canopy is also a lampshade. Its four scallops stay pinned to the
// moving outer ribs even after the stem retracts into the glass.
function shadeSide(s,glass,t){
 local(0,0,0,s,1);
 const edge='M-3 231Q52 143 152 217C211 175 249 185 286 225';
 const dye=glass?'#33c1b0':'#e32923',light=glass?'#8be8d3':'#ff5431',dark=glass?'#096277':'#9e1029';
 path('M0 9Q242 38 288 222L304 250H0Z',dye);
 path('M61 24Q152 82 149 225Q113 206 78 206L124 219Q141 90 61 24Z',dark);
 path('M61 24Q146 57 149 225L163 200Q170 80 61 24Z',light);
 path('M111 27Q235 86 231 188L239 204Q217 72 111 27Z',dark);
 path('M102 36Q219 65 268 167L256 162Q201 84 102 36Z',light);
 path('M230 93L287 213L249 178Z',dark);
 if(!glass){
   path('M0 20L260 124L235 140L16 81Z','#fe8840');
   for(let k=0;k<3;k++){
    local(111+50*k,135+6*k+.9*k*k,.09*k-.31);
    const f=k===0?.97:k===1?.63:.47;
    local(0,0,0,f);rosette(0,0,40,k===0?bone:'#fbaa56','#b11a23',k===0?10:7);
    end();end()
   }
   path('M97 104Q105 97 121 112L105 112Z',bone);
   for(let j=0;j<3;j++)diamond(85+29*j,175-j*2,3,7,wheat);
   path(edge,wineInk,24);path(edge,marigold,15);path(edge,tomato,8);
   for(let k=0;k<4;k++)star(192+13*k,183-k*1.7,2.9,milk);
 }else{
   path('M0 11Q188 34 277 192Q186 105 78 166Q86 119 0 11Z','#76e1bd70');
   path('M33 25Q129 76 130 159L118 135L96 138Q102 95 33 25Z','#d2f8c9ad');
   path('M125 53Q211 74 224 124L201 110Q193 117 180 105Z','#cffbd6af');
   path('M14 204Q68 111 160 174Q210 141 267 190L290 235H0Z','#04687899');
   path('M9 201Q85 119 152 196Q217 142 277 199L261 204Q219 164 155 208Q91 148 9 219Z','#82e7bc');
   path(edge,'#022f4d',24);path(edge,'#42a9ac',16);path(edge,'#ffedab',9);
   for(let k=0;k<8;k++){
      const x=54+k*26,y=144+7*cos(k*2+t*2);
      if(k===2||k===6)star(x,y,4+2*sin(4*t+k),bone);else dot(x,y,1.9,cream)
   }
   star(163,85,7+3*cos(t*4+s),bone);
   oval(185,85,9,2.8,'#fffcc4',.58)
 }
 end()
}
function lamp(i,t){
 rect(-338,-70,695,428,i===3?wineInk:'#d22127');
 for(let s of [-1,1])shadeSide(s,false,t);
 if(i===3){
   rect(-87,171,174,200,'#ab102a');
   path('M-55 204L0 242L55 204L0 293Z','#fa431f');
   diamond(0,250,18,33,marigold);star(0,255,8,bone);
 }else if(i>1){
   path('M-120 43Q0 84 120 43L84 81L0 210L-84 81Z','#b81728');
   for(let s of [-1,1]){
     local(0,0,0,s,1);
     path('M0 22Q-7 123 4 212L25 138L85 62Z','#fa3521');
     path('M6 192Q63 76 109 45Q89 117 6 192Z','#ff7936');
     path('M0 13Q11 23 61 32L40 52Q10 52 0 32Z',wheat);
     path('M6 184Q10 124 36 119Z',marigold);end()
   }
   rosette(0,83,48,wheat,carmine,12);
   diamond(0,148,8,24,sun)
 }
}
function waterGlass(i,t){
 rect(-338,-70,695,428,'#097585');
 for(let s of [-1,1])shadeSide(s,true,t);
 if(i===3){
   rect(-90,161,180,180,'#044558');
   diamond(0,246,55,49,iris);
   diamond(0,242,37,48,'#12ada6');
   diamond(0,243,11,27,bone);
 }else if(i>1){
   const g=linear(0,231,[[0,'#fbf0c2'],[.23,'#6ae5c5'],[.59,'#12a8a6'],[1,'#045069']]);
   rect(-160,-12,320,251,g);
   for(let s of [-1,1]){
     local(0,0,0,s,1);
     path('M0 10Q78 21 117 53Q66 66 58 101L48 130Q56 42 0 10Z','#02788b72');
     path('M0 223Q26 161 83 96L24 148Z','#cefccc9c');
     path('M16 32Q52 47 48 77L40 72L35 82Q35 58 16 32Z','#e7faafbf');
     path('M81 42L113 59L87 67Z',iris);
     star(73,65,4.3,bone);end()
   }
 }
}
function coords(i,x,y,t){
 const [a,b,r]=bell[i],m=place(i,5,t);
 const c=centre(i,bell[i]);
 return transform([100*m[0],100*m[1],m[2]-r],[x-100*c[0],y-100*c[1]])
}
function ribbon(points,color,back,edge){
 for(let j=1;j<points.length;j++){
   let [x0,y0,w0]=points[j-1],[x,y,w]=points[j];
   const a=x0-w0,b=x0+w0,c=x+w,d=x-w;
   poly([[a,y0-.67],[b,y0-.67],[c,y+.67],[d,y+.67]],w>0?color:back);
   if(w>2.7)line(a,y0,d,y,edge,1.25);
 }
}
function drop(x,y,r,clr){
 local(x,y,0,r*.07);
 path('M0 -18C6 -8 14 2 14 9A14 14 0 1 1 -14 9Q-14 1 0 -18Z',clr);
 path('M-3 -6Q-16 5 -6 14L-3 8Z',bone);end()
}
function filaments(t){
 const dive=smooth(6.77,7.587,t),lift=smooth(6.01,6.32,t),flower=smooth(7.38,9.33,t);
 if(!lift)return;
 for(let s of [-1,1]){
   const i=s===1?0:1;
   for(let j=0;j<6;j++){
     const [x0,y0]=coords(i,s*[272,222,151,118,71,30][j],[208,184,209,167,165,186][j],t);
     const seed=j*.47+s*1.8;
     const d=smooth(6.775+.046*j,7.96+.106*j,t);
     const L=lift*((j%2?12:37)+d*([215,254,302,336,398,419][j]+(17+17*cos(t*3+seed))*s+flower*39-23*breath(t-.08)));
     const points=[];
     let strip='';
     const count=84;
     for(let k=0;k<=count;k++){
        const u=k/count,theta=u*(7+j*.63)+1.03*j-3.8*t+.9*s;
        const sway=sin(theta)*(.46+.61*u)+.37*cos(theta*1.61+1.7*t);
        const x=x0+d*(s*(34-13*(j%2))*sway*smooth(0,.28,u)-s*(x0*s-115)*u*.35+24*sin(2.3*t-4*u)*u);
        const y=y0+L*u;
        const w=lift*(.63+.63*sin(pi*u))*mix(1.55,5.5+2*(j===4),d)*cos(theta*.97);
        points.push([x,y,w]);strip+=(k?'L':'M')+x+' '+y
     }
     const gold=!(j%2),braid=(j===1||j===4);
     if(braid){
       path(strip,'#167b8d',2.7);
       ribbon(points,'#5ddbc9','#0b998c','#b5fada')
     }else path(strip,gold?wheat:j===5?iris:'#7dbab0',gold?1.75:2.7);
     if(gold)for(let k=1;k<=8;k++){
        const [x,y]=points[k*9];
        const bead=lift*(.94+2.7*d)*(.78+.3*sin(k*1.1-t*3));
        if(k%4===0)star(x,y,bead*1.9,bone);else dot(x,y,bead,k%2?bone:sun);
     }
     let [x,y]=points[count];
     if(gold){
        const r=lift*(8.9-d*3);
        dot(x,y-7,r*.66,sun);drop(x,y+3,r,j===2?tomato:dive>.8?iris:'#ff763b')
        if(j>0){const bloom=smooth(8.41+.259*(j/2-1)+s*.093,9.48+s*.065,t);if(bloom>0){local(x,y+3,.34*cos(2.7*t+s)+s*1.1*(1-bloom),bloom);rosette(0,0,j===2?18:13,j===2?wheat:bone,j===2?tomato:surf,5);end()}}
     }else if(d>.6)star(x,y,3.6*flower,bone)
   }
 }
}
// The wooden crook winds back through the same axis that holds the spool.
function stem(t){
 const q=smooth(5.90,6.348,t),sub=smooth(6.844,7.669,t);
 if(!q||sub===1)return;
 const h=(304+18*pulse(t,6.364,.108))*q*(1-sub),r=57*(1-sub)*q;
 local(0,212);
 for(let [c,w] of [['#4e1829',19],['#dd7732',14],[wheat,8]]){
   const a=pi+.25+sub*1.75;
   let p=new Path2D();p.moveTo(0,-28);p.lineTo(0,h);
   p.arc(-r,h,r,0,a);ctx.lineCap='round';ctx.strokeStyle=c;ctx.lineWidth=w*(1-sub*.8)*q;ctx.stroke(p)
 }
 local(-r+r*cos(pi+.25+sub*1.75),h+r*sin(pi+.25+sub*1.75),sub*2,q*(1-sub));
 dot(0,0,15,wineInk);dot(0,0,11,tomato);star(0,0,7,wheat);end()
 for(let y of [h-23,h-14,h-6])rect(-8,y,16,4,wine);
 end()
}
function weather(t){
 const rain=smooth(5.764,6.35,t)*(1-smooth(6.79,7.236,t));
 if(rain>0){
  let n=seed(57);
  for(let i=0;i<54;i++){
    let y=-150+(820*n()+431*t)%870,x=-278+614*n()-.12*y;
    const fall=y>55&&Math.abs(x)<245;
    layer(rain*(fall?.13:.6)*smooth(-145,-90,y)*(1-smooth(443,687,y)));
    line(x,y,x-3,y+12+n()*36,i%4?'#bfddeb':wheat,1+n()*1.5);end()
  }
 }
 if(t<=6.71)return;
 const dive=smooth(6.71,7.61,t);
 const n=seed(441);for(let i=0;i<39;i++){
   const y=855-((t-6.17)*(85+101*n())+970*n())%975;
   let x=(n()-.5)*607+16*sin(i*.31+t*3.1);
   const r=2+8*n()**3;
   layer(.67*dive*smooth(-100,0,y)*(1-smooth(577,832,y)));
   if(i%4===0){star(x,y,r,cream,1.5)}
   else{cutCircle(x,y,r,'#57bfb9',1.37);arc(x,y,r,-2.62,-2.12,bone,2.55)}
   end()
 }
}
function under(t){
 if(t<5.5)return;
 weather(t);
 const a=smooth(6.076,6.24,t),d=smooth(6.78,7.45,t);
 if(a){
   layer(a);path('M-232 174Q-85 230 0 260Q160 218 231 174L41 39H-71Z','#911939');
   if(d){layer(d);path('M-232 174Q-85 230 0 260Q160 218 231 174L41 39H-71Z','#0a5367');end()}
   end()
 }
 filaments(t);stem(t);wind(t,false)
}
function over(t){
 bubbles(t);
 if(t<5.73)return;
 let u=smooth(5.948,6.16,t)*(1-smooth(6.922,7.538,t));
 if(u>0){
   local(0,8,0,u);rect(-6,-35,12,39,wheat,3);dot(0,-42,13,sun);
   path('M0 -20Q-48 -43 -27 -66Q-7 -58 0 -31Q9 -66 32 -68Q46 -36 0 -20Z',tomato);
   diamond(0,-51,13,31,'#f4571c');star(0,-49,7,bone);end()
 }
 wind(t,true)
}
// Red magnetic tape: two spools pay out a single folded contour. The heart
// is written from the crossing up and around, the two ends keep travelling.
function wind(t,frontSide){
 const spin=smooth(7.13,7.764,t),e=smooth(7.12,8.84,t),loosen=smooth(7.65,9.41,t);
 if(!spin)return;
 const flash=pulse(t,9.625,.083),b=breath(t);
 const r=spin*(1+.105*b+.033*flash);
 if(!frontSide){
   for(let s of [-1,1]){
    let age=smooth(7.404+.055*s,9.01+.11*s,t);
    if(!age)continue;
    const pts=[];
    for(let j=0;j<=105;j++){
     const u=j/105*age;
     const y=228+u*(428+33*s+14*cos(t*3+s)-b*12);
     const x=(46+16*loosen)*s*(sin(2.85*pi*u+.70*sin(t*4-u*3.3)*u)+.13*sin(u*13+s))+15*u*cos(t*2.97-u*4.6);
     const w=(10.5+12.5*sin(pi*u))*(.49+.65*sin(pi*u)**.4)*cos(u*9.3+.17*s+.44*sin(3.02*t-u*2));
     pts.push([x,y,w])
    }
    ribbon(pts,s>0?'#ff2516':'#fc4722',s>0?'#af1230':'#d71231','#ff8542');
    const [x,y,w]=pts.at(-1);
    poly([[x-w,y-1],[x+w,y-1],[x+w+s*3,y+18],[x,y+9],[x-w+s*3,y+18]],w>0?tomato:carmine);
   }
   return
 }
 // Heart floats over the glass. Scale and tension are tied to the closing bell.
 local(0,147,0,r);
 if(e>0){
   const f=smooth(7.382,8.504,t),g=smooth(7.389,9.077,t);
   for(let s of [-1,1]){
     const pts=[];
     for(let j=0;j<=129;j++){
       const a=pi*j/129*f;
       const x=s*93.28* Math.pow(sin(a),3),y=-5.45*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a));
       pts.push([x,y,a])
     }
     const scale=.34+.66*g;local(0,4,0,scale,scale);
     for(let j=1;j<pts.length;j++){
       let sides=[];
       for(let k of [j-1,j]){
         const [x,y,a]=pts[k],[x0,y0]=pts[Math.max(k-1,0)],[x1,y1]=pts[Math.min(k+1,129)];
         const l=Math.max(.001,Math.hypot(x1-x0,y1-y0)),dx=(y1-y0)/l,dy=(x0-x1)/l;
         const w=(14+6*sin(2*a+.9))*(.68+.32*Math.abs(cos(2*a)));
         sides.push([x,y,w,dx,dy])
       }
       const [x,y,w,h,l]=sides[0],[X,Y,V,H,L]=sides[1];
       const c=j/129*f;
       let col=c<.22?'#bd1028':c<.56?'#ff361b':s<0?'#ff2212':'#d61528';
       poly([[x-h*w,y-l*w],[x+h*w,y+l*w],[X+H*V,Y+L*V],[X-H*V,Y-L*V]],col);
       line(x-h*w,y-l*w,X-H*V,Y-L*V,c<.47?'#ff9060':'#ff5f20',3.0)
     }
     end()
   }
   for(let s of [-1,1]){
    local(0,0,0,s*g,g);
    path('M0 83Q26 119 24 152L7 146L-13 96Z',s<0?'#b21528':tomato);
    end()
   }
 }
 const turn=t*3.42+TAU*e;
 const rim=32+9*girth(t);
 dot(0,0,rim+3,'#251526');dot(0,0,rim,'#f32817');
 cutCircle(0,0,rim-4,'#ff8d45',2.5);
 reel(0,0,rim-8,turn,b*3);
 if(t>8.808){
   layer(smooth(8.81,9.25,t));star(-69,-71,9+flash*14,bone);star(-86,-52,4+flash*6,wheat);end()
 }
 end()
}
function girth(t){return smooth(7.395,7.771,t)-smooth(7.829,8.398,t)}
