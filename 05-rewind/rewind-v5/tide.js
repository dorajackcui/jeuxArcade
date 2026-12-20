// The fuchsia turns inside the travelling wet edge. The five hem points,
// anthers and shaft stay in the same local space all the way to the last beat.
function tide(t){
  if(t<=6.31){canopy(t);return}
  const M=(a,b)=>smooth(a,b,t), P=(c,w)=>pulse(t,c,w);
  const dive=M(6.31,6.74), wash=M(6.345,6.8);
  const open=M(6.82,7.82), unfurl=M(7.87,9.24);
  const phase=open+unfurl, hook=M(6.34,6.76), wind=M(6.79,7.36);
  const pull=q=>pulse(q,7.32,.21)+pulse(q,8.53,.232)+.64*pulse(q,9.63,.163);
  const ease=q=>pulse(q,7.81,.274)+pulse(q,9.06,.294);
  const squeeze=pull(t), release=ease(t), flash=P(9.773,.095);
  const sway=(t-6.7)*2.54, b=M(6.62,6.92);
  const x=mix(360+7*sin((t-6.2)*8),361+9.2*sin(sway),dive);
  const y=mix(432-6*sin((t-6.2)*10),441-30*phase+7.4*sin(sway*2.01)-18*pull(t-.107)+6*release,dive)+10*P(6.548,.1);
  const roll=mix(.112+.049*sin((t-6.2)*6.1),.054-.049*phase+.034*sin(sway*1.68)-.027*squeeze,dive);
  const wide=1-.069*phase-.152*squeeze+.029*release+.036*P(6.41,.083);
  const tall=1+.029*phase+.071*squeeze-.018*release-.024*P(6.41,.083);
  center(x,y);ctx.rotate(roll);ctx.scale(wide,tall);
  const number=/-?(?:[0-9]+(?:[.][0-9]+)?|[.][0-9]+)/g;
  // The same commands at either end permit interpolation of control points.
  function bend(a,z,u=dive){
    if(u<=0)return a;if(u>=1)return z;
    const pts=a.match(number);let i=0;
    return z.replace(number,v=>' '+mix(+pts[i++],+v,u)+' ');
  }
  const top=mix(-162,-188,dive);
  const wet=new Path2D();
  const depth=mix(-244,158,wash);
  wet.moveTo(-305,-250);
  for(let i=0;i<=112;i++){
    const v=-305+i*610/112;
    wet.lineTo(v,depth+18*sin(v*.019-t*13)+6*sin(v*.038+t*11)-.08*v);
  }
  wet.lineTo(305,-250);wet.closePath();
  function print(damp,draw){
    if(wash===(damp?0:1))return;
    ctx.save();
    if(wash>0 && wash<1){
      const p=new Path2D(wet);
      if(!damp)p.rect(-325,-270,650,450);
      ctx.clip(p,'evenodd');
    }
    draw();end();
  }
  print(false,()=>{
    path(bend('M-259 7Q-137 -155 -17 -144Q149 -154 262 5Q226 1 212 53Q168 32 119 66Q86 42 47 61L-2 47L-77 68Q-98 36 -144 59Q-192 30 -219 53Q-232 9 -259 7Z',
      'M-236 46Q-161 -189 0 -188Q165 -181 235 46Q205 24 164 73Q114 58 45 91Q24 95 7 105L-32 93L-48 86Q-85 65 -153 74Q-174 53 -190 50Q-214 41 -236 46Z'),'#8f1230');
    path(bend('M-229 -7Q-163 -38 -126 -15Q-64 -44 -7 -19Q77 -51 163 -6L225 8Q201 10 188 39Q100 11 77 46Q5 15 -58 44Q-135 10 -199 38Z',
      'M-230 39Q-181 32 -147 70Q-57 38 0 99Q39 49 153 68L219 45Q166 18 147 61Q88 16 0 84Q-55 26 -133 60Q-172 15 -199 38Z'),'#541029');
  });
  print(true,()=>{
    local(0,top,0,mix(276/236,1,dive),(mix(0,46,dive)-top)/234);
    ctx.translate(0,188);
    glassBell(1);
    layer(1-M(6.945,7.45));
    path('M-230 39Q-181 32 -147 70Q-57 38 0 99Q39 49 153 68Q191 25 219 45Q152 -9 0 54Q-172 -10 -230 39Z','#9d1a29');
    end();end()
  });

  // Each short anther lengthens at its own speed. The pressure pulse takes
  // about a third of a second to travel from a root to its trailing tip.
  for(const s of [-1,1]){
    for(let k=0;k<3;k++){
      const stem=[39,98,144][k], height=[150,126,90][k]-(s>0?13:0);
      const root=[48,114,187][k],az=[49,40,33][k];
      const d=M(6.331+.025*k,6.705+.021*k);
      const freq=(k===1?7:10)-s*.68, phi=1.13+k*1.7+s*1.66;
      const points=u=>{
        const q=t-u*(.148+.028*k);
        const a=smooth(6.72,7.7,q),z=smooth(7.70,9.125,q),stage=a+z;
        const L=mix(mix([112,97,78][k],[225,196,146][k],a),[302,253,203][k],z)+s*[8,-7,13][k];
        const lag=sway*2.04+.28*k*sin(3.1*t)+.8*pull(t-u*.4);
        const px=root-(17+stage*6)*u+(13+stage*13)*sin(u*freq+phi-lag)*sin(u*2.5)
              +s*stage*11*sin(u*6-lag*.53)*u;
        const py=az+L*u+u*b*(6*sin(t*4+u*3.9+k+s)-17*pull(q-.08));
        const a0=1-u;
        return [s*mix(stem*(.8*a0*a0+1.78*u*a0+u*u),px,d),
          mix(45*a0*a0+152*u*a0+height*u*u,py,d)];
      };
      function trace(c,width,offset){
        ctx.beginPath();
        for(let j=0;j<=55;j++){const [xx,yy]=points(j/55);ctx.lineTo(xx-offset*s,yy-offset)}
        ctx.lineWidth=width;ctx.strokeStyle=c;ctx.stroke();
      }
      trace(inkColor('#ee8628',['#37aeab','#ffe39e','#72dfc9'][k],d),mix(4.1,k===1?2.7:5.4,d),0);
      if(d<1)trace(cream,2.4*(1-d),2*(1-d));
      if(k===1)for(let j=1;j<8;j++){
        const v=(j-.2)/9;
        dot(...points(v),(2.8+j%3*.78)*M(6.9+.51*v,7.22+.51*v),'#ffe5a3');
      }
      const [xx,yy]=points(1);
      const angle=s*mix([.51,.79,-.52][k],.32+.61*k+.3*sin(t*5.2+s*3+k),d);
      const shrink=k===1?0:M(8.55,9.16);
      if(shrink<1)pollen(xx,yy,(8.2-1.8*phase)*(1-shrink),angle);
      if(shrink>0)oval(xx,yy,3*shrink,6*shrink,cream,angle);
    }
    // The outer threads unravel from the old two side seams.
    for(const j of [0,1]){
      const n=M(7.817+j*.16,9.04+j*.16);
      if(!n)continue;
      const p=new Path2D();
      for(let i=0;i<=72;i++){
        const u=n*i/72;
        const r=(t-9.3)*3.75+s*.35;
        const xx=j?89+39*sin(6.18*u-r)*sin(u*2.2):211-46*u-46*sin(7.28*u-r)*sin(u*2.61);
        p.lineTo(s*xx,(j?44:25)+(j?279:263)*u-13*u*pull(t-u*.36)+7*u*cos(r+u*9));
      }
      ctx.strokeStyle=j?'#268890':s===1?'#1c999b':'#5bc7b6';ctx.lineWidth=4.1*Math.sqrt(n);ctx.stroke(p);
    }
  }

  // The hook rolls inwards. Its orange tip is pulled into the reel.
  if(wind<1){
    local(0,-27,0,1-wind,1-wind);
    ctx.translate(0,27);
    const Y=mix(210,110,hook);
    path('M0 '+mix(-162,-106,hook)+'V'+(Y+5),inkColor(ochre,'#f6b846',hook),15+4*hook);
    path('M-2 '+mix(-162,-101,hook)+'V'+Y,cream,10.7-4.7*hook);
    local(0,Y);
    const head=bend('M0 -65L1 0C2 60 -65 72 -87 38Q-95 25 -95 10',
                    'M0 -65L0 0C0 63 -80 55 -71 8Q-66 -11 -46 -4',hook);
    path(head,inkColor('#b17333','#f6b846',hook),24-5*hook);
    path(head,inkColor('#ffbb41','#f6b846',hook),21-2*hook);
    path(bend('M-6 -55L-4 1Q-9 45 -48 46Q-13 48 -2 21Q7 2 3 -54Z',
              'M-5 -65L-5 2Q-4 31 -38 39Q-10 43 0 18Q1 0 0 -65Z',hook),cream);
    path(bend('M-87 10Q-77 44 -50 47Q-88 46 -87 10Z','M-76 11Q-69 42 -37 43Q-78 47 -76 11Z',hook),cream);
    oval(mix(-97,-46,hook),mix(8,-4,hook),12.8-2.8*hook,15-5*hook,cream,-.15+.15*hook);
    end();end()
  }
  // Continuous folds. Each pair of inks shares a moving point at its tip.
  for(const s of [-1,1]){
    const feed=M(s<0?6.941:7.03,s<0?7.69:7.75);
    if(!feed)continue;
    const f=M(7.84,9.18);
    local(0,8*f,0,feed,feed*(1-.114*f));
    function ribbon(a,z,c,h){
      const d=bend(a,z,f);
      const points=d.match(number).map(Number);
      let j=0;
      const shape=d.replace(number,v=>{
        const i=j++, r=clamp(points[i-(i%2)+1]/310), q=t-.32*r;
        const dx=r*(10+15*f)*sin(4*(t-9.3)-r*5.9+s*.27)+7*s*sin(3.18*t-r*7)*r;
        const dy=r*(5*cos(3.13*t-r*4)-17*pull(q)+6*ease(q));
        return ' '+(+v+(i%2?dy:dx))+' ';
      });
      path(shape,inkColor(c,h,f));
    }
    if(s<0){
      ribbon('M-7 3C-38 18 -54 79 -34 113Q-37 46 8 28Z','M3 14C-28 68 -120 98 -60 195Q-59 130 20 39Z','#a31327','#a90d2c');
      ribbon('M-34 111Q-48 144 4 191Q11 157 -34 109Z','M-62 189Q-58 211 35 291Q15 218 -65 185Z',red,'#fb2611');
      ribbon('M4 191Q2 218 -35 248Q4 233 4 191Z','M35 291Q31 339 2 378Q53 336 35 291Z',claret,'#99192a');
      ribbon('M-35 248Q-35 248 -35 248L-35 248Z','M2 376Q-17 400 -7 411L12 408Z',red,'#ff3823');
    }else{
      ribbon('M7 3C38 18 54 79 34 113Q37 46 -8 28Z','M-4 16C25 57 101 128 63 180Q48 119 -22 38Z','#a31327','#ef2216');
      ribbon('M34 111Q48 144 -4 191C-11 157 12 127 34 109Z','M63 180Q44 200 -34 310C92 221 67 188 63 180Z',red,'#97132a');
      ribbon('M-4 191Q-2 218 35 248Q-4 233 -4 191Z','M-33 308Q-49 343 -73 363Q-15 342 -34 310Z',claret,'#ff3719');
    }
    end()
  }
  const warm=1-M(6.88,7.44);
  const mid=mix(88,91,dive), knee=[mix(165,129,dive),mix(61,74,dive)], edge=[mix(276,236,dive),46*dive];
  // Complementary masks use one and the same contour.
  function panels(glass){
    for(const s of [-1,1]){
      local(0,0,0,s,1);
      const crown=bend('M0 -162C116 -149 193 -109 276 0','M0 -188C119 -185 205 -104 236 46');
      const outside=bend('Q245 6 232 32Q191 6 165 61','Q205 27 179 36Q152 44 129 74');
      const inside=bend('Q124 28 82 38Q34 42 0 88','Q97 42 65 47Q32 52 0 91');
      const skin=crown+outside+inside+'Z';
      if(glass){
        path(skin,s<0?'#47cab3cc':'#17aea9bf');
        path(bend('M0 -162C116 -149 193 -109 276 0','M0 -188C130 -170 224 -92 236 46')+outside+
             bend('Q145 -90 0 -162Z','Q128 -134 0 -188Z'),s<0?'#88debfda':'#087f84d4');
        path(bend('M0 -162Q138 -96 165 61Q134 -68 0 -162Z','M0 -188Q135 -146 128 74Q114 -118 0 -188Z'),'#e2f6b994');
        if(s<0){
          path(bend('M1 -161Q149 -157 212 -23Q178 -51 165 -29Q125 -131 1 -161Z','M1 -187Q149 -182 196 -32Q159 -69 154 -42Q126 -147 1 -187Z'),'#b6e5ae');
          path(bend('M11 -154Q124 -95 104 -59L87 -78Q83 -109 11 -154Z','M11 -180Q124 -109 94 -79L86 -96Q85 -128 11 -180Z'),'#a8efd2');
          oval(mix(196,181,dive),mix(-53,-60,dive),5,11,cream,-.58);
        }
        const hem='M'+edge+outside+inside;
        path(hem,inkColor('#fff2b9','#ffae64',warm),5.6);
        ctx.translate(0,-4);path(hem,inkColor('#6ec19f','#ff6136',warm),3);ctx.translate(0,4);
        path(bend('M0 76Q82 -8 162 51Q111 20 74 26Q35 24 0 76Z','M0 76Q67 -3 128 62Q99 24 74 26Q35 24 0 76Z'),inkColor('#9beac3','#ff9357',warm));
      }else{
        path(skin,s<0?'#f63b17':'#ce1c19');
        path(crown+outside+'L72 8Z',s<0?poppy:'#bd1428');
        path(bend('M0 -162Q153 -155 276 0Q197 -53 164 8Q124 -100 0 -162Z','M0 -188Q210 -146 236 46Q177 0 127 26Q111 -98 0 -188Z'),s<0?'#ff4d1d':'#ec2814');
        path(bend('M60 -139Q145 -115 206 -45Q151 -96 60 -139Z','M60 -167Q145 -128 176 -49Q138 -100 60 -167Z'),s<0?'#ff9933':'#ff5628');
        path(bend('M0 -162C106 -144 152 -21 166 64','M0 -188C99 -142 124 -84 129 74')+inside+'Z',s<0?'#ff431c':'#f21e14');
        path(bend('M0 -162Q94 -125 148 18Q123 -98 0 -162Z','M0 -188Q94 -125 119 18Q99 -116 0 -188Z'),s<0?'#ff8a3e':'#ff5725');
        path(bend('M164 60Q142 25 110 16Q59 -1 0 78L0 88Q67 7 164 60Z','M129 74Q114 38 89 24Q45 9 0 81L0 91Q65 9 129 74Z'),s<0?poppy:'#bf0f23');
        path(bend('M0 -154Q112 -99 165 62Q126 -62 0 -154Z','M0 -180Q135 -146 129 74Q114 -118 0 -180Z'),oxblood);
        path('M0 -133Q42 -77 58 6Q41 -55 0 -108Z',s<0?'#ff7f35':'#ffc260');
        path('M32 -101Q81 -56 96 -10Q69 -63 32 -101Z',s<0?'#ffad48':'#ff6741');
        path(bend('M0 86Q64 5 165 62Q72 15 0 90Z','M0 88Q65 4 129 72Q65 13 0 93Z'),'#ffc259');
        path(bend('M164 58Q201 -11 275 0Q215 -3 164 62Z','M129 71Q179 6 236 44Q179 14 129 76Z'),'#ffbf4d');
      }
      end()
    }
    path(bend('M0 -162Q-10 -60 -3 34L0 87Q10 -54 0 -162Z','M0 -188Q-18 -89 -5 40L0 89Q10 -150 0 -188Z'),glass?'#beebac66':'#b11127');
  }
  print(false,()=>panels(false));print(true,()=>panels(true));
  for(const s of [-1,1]){
    dot(s*knee[0],knee[1],5.3-.5*dive,cream);
    dot(s*edge[0],edge[1],5.3-.6*dive,cream);
  }
  dot(0,mid,5.4-.4*dive,cream);
  const cal=1-M(6.8,7.32);
  if(cal)calyx(top,cal*(1-.38*dive),cal*(.93-.38*dive));
  const glint=1+dive*(.23*sin(6.52*t)+.56*P(6.72,.084)+.35*flash);
  star(mix(-78,-123,dive),mix(-47,-52,dive),9*glint,milk,1.4);
  star(mix(-62,-140,dive),mix(-62,-38,dive),4*glint,cream);
  star(155,8,5.1*glint*dive,cream);
  // The calyx's star is now the pin around which the two tape loops turn.
  const reel=M(6.834,7.367), loop=M(7.043,7.77), petal=M(7.872,9.117);
  const beat=1+.119*squeeze+.045*release+.11*flash;
  local(0,-17,0,(.92+.22*petal)*beat,(.866+.109*petal)*beat);
  if(loop>0){
    local(0,-12,0,loop);ctx.translate(0,12);
    for(const s of [-1,1]){
      local(0,0,0,s,1);
      const heart=(a,z,color)=>path(bend(a,z,petal),color);
      heart('M0 -15Q26 -40 43 -30Q36 -55 0 -24L-4 -18Z','M0 -14Q41 -71 68 -48Q47 -103 0 -55L-18 -22Z','#95162a');
      heart('M0 -24Q28 -58 42 -34Q54 -13 18 4Q40 -11 33 -25Q26 -34 4 -14Z','M0 -52Q37 -104 67 -61Q91 -34 41 12Q58 -32 44 -42Q28 -53 7 -28Z',red);
      heart('M0 -24Q29 -58 42 -34Q29 -53 8 -24L3 -18Z','M0 -52Q42 -104 68 -59Q53 -74 30 -61L7 -28Z','#ff6931');
      heart('M42 -34Q49 -12 18 4L14 6Q52 -11 44 -29Q44 -32 42 -34Z','M61 -65Q73 -23 29 -2L-20 49Q77 -3 74 -38Q74 -52 61 -65Z',s<0?'#cb1225':'#fc3715');
      end()
    }
    path(bend('M-13 -15Q-55 30 -41 107Q-29 36 6 18Z','M52 7Q2 48 -43 107Q-2 22 30 0Z',petal),'#b11426bb');
    path(bend('M13 -15Q55 30 41 107Q29 36 -6 18Z','M-48 10Q-23 33 43 112Q35 60 -4 35Z',petal),'#f82613b5');
    path(bend('M-42 -24Q-41 -15 -27 -6Q-1 9 3 10Q-2 7 -27 -6Z','M-74 -42Q-67 -21 -43 -7Q15 49 52 85Q12 26 -38 -16Z',petal),'#ff491e');
    end()
  }
  if(reel){
    local(0,-12,0,reel);
    dot(0,0,30,'#a91426');dot(0,0,25,red);dot(0,0,20,'#ffc256');
    ctx.rotate(.13+TAU*(.55*wind+.45*loop+petal)-.33*squeeze);
    for(let k=0;k<6;k++){ctx.rotate(TAU/6);rect(-2.2,-19,4.4,6,'#85152a',1.5)}
    dot(0,0,11,'#911222');end()
  }
  star(0,-12,M(6.486,6.727)*(14-3*reel+9*flash+2*squeeze),milk,1.35);
  end();end()
}
