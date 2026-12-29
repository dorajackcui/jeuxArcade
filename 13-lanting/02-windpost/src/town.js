import {random,tint,tau} from './geometry.js';

const cream=0xffdfa3, ivory=0xffedbd, ochre=0xe9a455, plaster=0xf1bd87;
const wood=0x65372a, walnut=0x452928, oak=0x9f5631, iron=0x293238;
const brass=0xf8b646, brassDark=0xa05d26, roof=0xd74b24, claret=0xac2f22;
const copper=0x378d83, verdigris=0x61b49a, green=0x18544f, ink=0x12383c;
const pi=Math.PI, signs=[-1,1], {sin,cos}=Math;

// All façades are drawn in a local xy plane with +z looking outside.
export function town(b) {
  const rnd=random(729054);
  const box=(...args)=>b.box(...args);
  const beam=(...args)=>b.beam(...args);
  const at=(x,y,z,angle,f)=>b.at(x,y,z,angle,1,f);
  const drum=(y,h,r,R,c,n=12,x=0,z=0)=>b.cylinder([x,y,z],[x,y+h,z],r,R,n,c);
  const disk=(x,y,z,r,h,color,n=16,kind=0)=>b.cylinder([x,y,z],[x,y,z+h],r,r,n,color,kind);
  const paint=(color,k=.2)=>tint(color,1+(rnd()-.5)*k);
  const panel=(x,y,z,w,h,c,kind=0)=>b.quad(
    [x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z],c,kind);

  function window(x,y,z,w,h,shutters=false,arch=false) {
    const r=w*.5, rise=arch?r*.85:0, top=y+h*.5-rise, bot=y-h*.5;
    const glass=rnd()<.27 ? 0xf89c3c : 0xffd276;
    box(x,y-rise*.5,z+.012,w+.091,h-rise+.087,.069,walnut);
    panel(x,(top+bot)/2,z+.05,w,top-bot,glass,1);
    if(arch) {
      const p=(angle,k)=>[x+r*cos(angle)*k,top+rise*sin(angle)*k,z+.053];
      for(let i=0;i<8;i++) {
        const a=i*pi/8, d=a+pi/8;
        b.tri([x,top,z+.053],p(a,1),p(d,1),glass,1);
        b.quad(p(a,1),p(a,1.26),p(d,1.26),p(d,1),wood);
      }
    } else box(x,top+.04,z+.064,w+.145,.066,.132,wood);
    panel(x,y,z+.056,.037,h+.018,wood);
    panel(x,y+.07,z+.058,w,.033,wood);
    box(x,bot-.036,z+.077,w+.152,.079,.181,oak);
    if(shutters) for(const s of signs){
      const sx=x+s*(r+.138);
      box(sx,(bot+top)/2,z+.074,.161,top-bot,.062,green);
      for(let k=0;k<5;k++)panel(sx,bot+(top-bot)*(k+.5)/5,z+.11,.147,.035,copper);
    }
  }

  function rail(w,h=.442,c=wood) {
    box(0,h,0,w+.06,.061,.072,c);
    box(0,.086,0,w,.049,.062,walnut);
    const count=Math.ceil(w/.25);
    for(let i=0;i<=count;i++) {
      box(w*(i/count-.5),h*.5,0,.042,h,.042,c);
      if(i%3===0)box(w*(i/count-.5),h+.058,0,.06,.065,.06,brass);
    }
  }

  function planter(x,y,z,w) {
    box(x,y,z,w,.154,.21,oak);
    box(x,y+.071,z,w+.041,.048,.248,brassDark);
    const n=Math.ceil(w/.087);
    for(let j=0;j<n;j++){
      const u=x+w*(j+.5)/n-w/2;
      const h=.13+.18*rnd();
      box(u,y+h*.74,z+.044*rnd(),.122,h,.19,paint(j%3?0x528638:0x7fa635,.51),0,rnd(),rnd()-.5);
      if(rnd()<.6)box(u,y+h+.025,z+.087,.075,.072,.064,[0xff7354,0xffc63d,0xffe3a9][j%3],.3,.61,.87);
      if(j%3===0){
        const drop=.22+rnd()*.65;
        for(let k=0;k<7;k++){
          const v=drop*k/7;
          const p=[u+.065*sin(k*2),y+.084-v,z+.15+.057*cos(k)];
          b.tri(p,[u-.075,y-.075-v,p[2]+.073],[u+.071,y-.102-v,p[2]+.016],paint(0x5d993d,.43));
        }
      }
    }
  }

  function balcony(x,y,z,w,depth,flowers) {
    at(x,y,z,0,()=>{
      box(0,-.073,depth*.45,w+.17,.15,depth+.135,wood);
      box(0,-.004,depth*.45,w+.14,.052,depth+.112,oak);
      at(0,0,depth,0,()=>rail(w));
      for(const s of signs){
        at(s*w/2,0,depth/2,pi/2,()=>rail(depth));
        beam([s*w*.41,-.083,depth-.03],[s*w*.41,-.65,-.057],.104,walnut);
      }
      if(flowers)planter(0,.361,depth+.09,w*.79);
    });
  }

  function flue(x,y,z,h) {
    box(x,y+h/2,z,.352,h,.389,plaster);
    for(let j=0;j<h/.119;j++)
      box(x+(rnd()-.5)*.19,y+j*.119,z+.188,.118,.062,.029,paint(0xad5635));
    box(x,y+h-.048,z,.44,.128,.451,wood);
    box(x,y+h+.053,z,.407,.069,.424,claret);
    drum(y+h+.075,.218,.13,.11,brassDark,8,x,z);
    drum(y+h+.268,.074,.142,.145,iron,8,x,z);
  }

  // Cross-gabled roofs with interlocking, individually coloured courses.
  function tiles(w,d,rise,c) {
    const a=w*.5+.201,l=d*.5+.216;
    const rows=Math.ceil(Math.hypot(a,rise)/.256), cols=Math.ceil(l*2/.238);
    for(const s of signs){
      const p=(t,z,off=0)=>[s*a*t,rise*(1-t)+off-.091*t*t,z];
      b.quad(p(0,-l,-.046),p(1,-l,-.046),p(1,l,-.046),p(0,l,-.046),walnut);
      for(let j=0;j<rows;j++){
        const t=j/rows, end=(j+1)/rows;
        const color=tint(c,1+.066*sin(j*4.7));
        for(let i=0;i<=cols;i++){
          const start=i-(j%2 ? .5 : 0);
          if(start>=cols)continue;
          const u=l*(Math.max(0,start)*2/cols-1);
          const v=l*(Math.min(cols,start+1)*2/cols-1);
          const lip=.021+.024*rnd();
          b.quad(p(t,u),p(t,v),p(end,v,lip),p(end,u,lip),paint(color,.281));
          b.quad(p(end,u,lip),p(end,v,lip),p(end,v,-.023),p(end,u,-.023),tint(color,.72));
        }
      }
      box(s*a,-.109,0,.112,.125,l*2+.08,wood);
      for(const t of signs) {
        beam(p(0,l*t,-.031),p(1,l*t,-.031),.123,wood);
        beam(p(0,(l+.039)*t,.012),p(1,(l+.039)*t,.012),.054,ochre);
      }
      for(let j=0;j<5;j++) box(s*(a-.108),-.194,(j-2)*l*.427,.221,.115,.099,walnut);
    }
    b.cylinder([0,rise+.017,-l-.089],[0,rise+.017,l+.089],.085,.085,8,tint(c,.85));
  }

  function dormer(x,y,z,dir,c) {
    at(x,y,z,dir,()=>{
      box(0,.171,-.18,.584,.424,.421,ivory);
      b.tri([-.292,.38,.038],[.292,.38,.038],[0,.669,.038],cream);
      window(0,.194,.043,.292,.306);
      for(const s of signs) {
        beam([0,.69,.108],[s*.369,.351,.108],.075,wood);
        b.quad([s*.35,.36,.132],[0,.694,.132],[0,.694,-.728],[s*.35,.36,-.728],tint(c,.92));
      }
    });
  }

  function bay(x,y,z,w) {
    at(x,y,z,0,()=>{
      const span=w*.78;
      for(const s of signs){
        beam([s*w*.353,-.375,-.065],[s*w*.31,.035,.417],.084,wood);
        box(s*w*.45,.488,.157,.09,.901,.41,walnut,0,-s*.27);
      }
      box(0,.437,.183,span,.92,.421,cream);
      window(0,.47,.399,span*.68,.707,false,true);
      box(0,.008,.226,w,.094,.567,wood);
      box(0,.928,.226,w+.08,.088,.595,wood);
      b.quad([-w*.57,.95,.553],[w*.57,.95,.553],[w*.435,1.28,-.026],[-w*.435,1.28,-.026],copper);
      for(const s of signs)b.tri([s*w*.57,.95,.553],[s*w*.57,.95,-.028],[s*w*.435,1.28,-.026],green);
      planter(0,.094,.531,w*.799);
    });
  }

  // A narrow guild house. Floor heights differ so the town steps down
  // in small terraces instead of sharing a single horizontal cornice.
  function house(x,y,z,angle,w,d,h,rise,c,wall,style) {
    at(x,y,z,angle,()=>{
      box(0,h/2,0,w,h,d,wall);
      const levels=Math.max(1,Math.floor((h+.37)/1.34)),pitch=h/levels;
      for(let f=0;f<=levels;f++){
        box(0,f*pitch-.038,0,w+.11,.119,d+.11,wood);
        if(f===0)box(0,-.165,0,w+.168,.138,d+.182,walnut);
      }
      for(const s of signs)for(const t of signs)
        box(s*w/2,h/2,t*d/2,.115,h,.115,wood);
      for(const s of signs) {
        at(0,0,s*d*.5,s===1?0:pi,()=>{
          b.tri([-w/2,h,0],[w/2,h,0],[0,h+rise,0],wall);
          box(0,h+rise*.41,.025,.078,rise*.88,.081,wood);
          for(const k of signs) {
            beam([k*w*.31,h,.046],[k*w*.101,h+rise*.52,.046],.073,wood);
            beam([k*w*.5,h-.41,.042],[k*w*.34,h-.072,.042],.071,wood);
          }
          if(rise>1.04){
            disk(0,h+.398,.052,.205,.071,walnut,12);
            disk(0,h+.398,.119,.134,.025,0xffc057,12,1);
            panel(0,h+.398,.147,.04,.259,wood);
            panel(0,h+.398,.149,.27,.04,wood);
          }
          const count=w>1.922?2:1;
          for(let f=0;f<levels;f++) {
            const low=f*pitch;
            if(s===1 && style==='mill' && f===levels-1)continue;
            if(s===1 && style==='bay' && f===levels-1){
              bay(0,low+Math.max(.08,pitch-1.39),.022,Math.min(1.17,w*.687));continue;
            }
            for(let k=0;k<count;k++){
              const u=w*((k+.5)/count-.5);
              window(u,low+pitch*.466,.026,.422,Math.min(.729,pitch*.57),count===1,true);
            }
            if(count===2)box(0,low+pitch*.49,.013,.081,pitch,.082,wood);
            if(f===levels-1 && s>0 && style==='balcony') balcony(0,low,.044,w*.87,.491,true);
          }
        });
        // Side façades, under the long eaves.
        at(s*w*.5,0,0,s*pi/2,()=>{
          for(let f=0;f<levels;f++) {
            const count=d>1.819 ? 2 : 1;
            for(let k=0;k<count;k++)window(d*((k+.5)/count-.5),pitch*(f+.47),.022,.418,.638);
          }
          if(d>1.819)box(0,h*.5,.022,.093,h,.104,wood);
        });
      }
      at(0,h,0,0,()=>tiles(w,d,rise,c));
      if(rise>1.06){
        for(const s of signs)dormer(s*w*.435,h+rise*.221,d*.187,s*pi/2,c);
        if(style!=='mill')flue(-w*.229,h+rise*.268,-d*.233,rise*.76+.327);
      }
    });
  }

  // Each curved storey is aligned with the centre of its wall panels.
  function round(y,h,r,R,c,n=8) {
    at(0,y,0,pi/n,()=>drum(0,h,r,R,c,n));
  }
  function around(n,r,y,build) {
    for(let i=0;i<n;i++){
      const a=tau*i/n;
      at(r*sin(a),y,r*cos(a),a,()=>build(i));
    }
  }
  function ringDeck(y,r,rails) {
    round(y-.13,.139,r-.076,r,wood,12);
    round(y-.039,.079,r+.009,r+.009,brassDark,12);
    if(rails)around(12,r*.942,y,()=>rail(r*.522,.369,iron));
  }

  // Hammered copper, changing pitch above the bell chamber.
  function steeple(y,r,h,c) {
    const n=12, rings=[1,.808,.665,.551,.467,.394,.311,.22,.147,.074];
    const point=(j,i,offset)=> {
      const a=(i+.5)*tau/n;
      const width=r*(rings[j]+offset);
      return [width*sin(a),y+h*(j/9)**1.19,width*cos(a)];
    };
    for(let j=0;j<9;j++){
      for(let i=0;i<n;i++){
        const col=paint(tint(c,.86+.155*(j%2)),.23);
        b.quad(point(j,i,.01),point(j,i+1,.01),point(j+1,i+1,0),point(j+1,i,0),col);
        b.quad(point(j,i,.01),point(j,i+1,.01),point(j,i+1,-.02),point(j,i,-.02),tint(col,.65));
        if(i%2===0)beam(point(j,i,.008),point(j+1,i,.005),.036,tint(c,1.26));
      }
    }
    round(y-.06,.078,r*.95,r,brassDark,12);
    drum(y+h-.098,.216,.111,.06,brass);
  }

  function clock() {
    disk(0,0,.042,.529,.152,ink,24);
    disk(0,0,.178,.484,.041,brass,24);
    disk(0,0,.218,.432,.019,ivory,24);
    for(let i=0;i<12;i++) {
      const a=i*pi/6;
      const mark=i%3===0;
      box(.356*sin(a),.356*cos(a),.251,mark ? .046:.023,mark ? .107:.067,.021,walnut,0,0,-a);
    }
    beam([0,0,.27],[-.23,.124,.27],.046,wood);
    beam([0,0,.272],[.228,.246,.272],.036,iron);
    disk(0,0,.262,.052,.055,brassDark,8);
  }

  function mast(y,tip) {
    drum(y,tip-y,.032,.022,iron,8);
    drum(tip-.047,.089,.059,.059,brass,8);
    drum(y-.02,.127,.086,.072,brass,8);
  }

  function belfry() {
    round(8.044,4.707,1.303,1.066,cream);
    for(let i=0;i<3;i++)round(9.312+i*1.374,.121,1.312-i*.072,1.312-i*.072,wood);
    around(8,1.026,11.53,()=>{
      window(0,0,.008,.336,.701,false,true);
      box(.405,-.039,-.023,.107,1.327,.137,wood);
      beam([.416,.079,.06],[.465,.811,.265],.093,oak);
    });
    ringDeck(12.465,1.464,true);
    round(12.482,1.368,1.094,1.092,ivory);
    around(8,1.012,13.156,i=>{
      if(i%2===0)clock();
      else window(0,0,.004,.354,.763,false,true);
      box(.416,0,-.035,.113,1.364,.156,wood);
      box(.416,.532,-.016,.18,.124,.174,brassDark);
    });
    round(13.771,.162,1.202,1.241,green);
    round(13.904,.122,1.305,1.416,wood);
    around(12,1.241,13.781,()=>box(0,0,0,.155,.219,.204,brass));
    steeple(14.009,1.513,2.572,copper);
    around(4,1.094,14.327,()=>{
      box(0,-.015,-.051,.482,.397,.411,green);
      disk(0,0,.131,.202,.083,brass,12);
      disk(0,0,.207,.14,.022,ink,12);
      for(const s of signs){
        beam([s*.329,.146,.182],[0,.423,.182],.05,brassDark);
        b.quad([s*.317,.146,.199],[0,.428,.199],[0,.428,-.482],[s*.317,.146,-.482],verdigris);
      }
      b.tri([-.295,.146,.167],[.295,.146,.167],[0,.415,.167],green);
    });
    mast(16.587,17.54);
  }

  function turret() {
    round(8.04,2.055,1.196,1.118,plaster);
    round(9.986,.233,1.139,1.228,wood);
    round(10.208,1.553,1.121,1.072,cream);
    around(8,1.05,8.921,()=>window(0,0,.045,.418,.791,false,true));
    around(8,1.018,10.959,i=>{
      window(0,0,.006,.413,.801,false,true);
      box(.403,.046,.01,.081,1.532,.108,wood);
      if(i%3===0)planter(0,-.42,.153,.527);
    });
    ringDeck(10.212,1.42,true);
    round(11.705,.127,1.127,1.251,wood);
    steeple(11.814,1.422,1.671,roof);
    mast(13.467,14.04);
  }

  function mill() {
    round(8.029,2.34,1.269,1.021,cream);
    around(8,1.059,9.132,i=>{
      window(0,0,.076,.36,.808,false,true);
      beam([-.436,-.975,.086],[-.341,1.217,-.056],.108,wood);
      if(i%2===0)box(0,.714,.037,.819,.081,.084,wood);
    });
    ringDeck(10.335,1.513,true);
    house(0,10.36,0,0,2.146,2.179,2.339,1.479,roof,ivory,'mill');
    at(0,11.91,1.091,0,()=>{
      for(const s of signs){
        beam([0,0,.079],[.941*s,-.621,.079],.125,wood);
        beam([0,0,.079],[.916*s,.72,.079],.125,wood);
      }
      disk(0,0,.076,.438,.19,walnut,16);
      disk(0,0,.26,.369,.16,brassDark);
      disk(0,0,.397,.308,.102,brass);
      disk(0,0,.48,.159,1.06,iron,12);
      disk(0,0,1.365,.243,.168,brassDark);
      disk(0,0,1.511,.218,.049,brass);
      beam([0,-.091,1.333],[0,-1.32,.12],.137,wood);
    });
  }

  function barrel(x,y,z,r) {
    const h=r*2.71;
    drum(y,h*.49,r*.849,r,oak,10,x,z);
    drum(y+h*.49,h*.51,r,r*.849,oak,10,x,z);
    for(const f of [.117,.466,.812]){
      const R=r*(.925+.085*(1-Math.abs(.5-f)*2));
      drum(y+h*f,.047,R,R,iron,10,x,z);
    }
  }

  function annex(x,y,z,angle,c) {
    at(x,y,z,angle,()=>{
      for(const s of signs){
        beam([s*.613,-.057,.743],[s*.613,-.621,-1.064],.142,wood);
        beam([s*.708,-.056,.64],[s*.821,.842,-1.11],.081,brassDark);
        box(s*.687,-.119,.046,.156,.152,1.868,walnut);
      }
      house(0,0,0,0,1.609,1.224,1.707,.862,c,plaster,'bay');
      box(0,-.064,.292,1.843,.148,1.826,wood);
      at(0,.014,1.184,0,()=>rail(1.826,.325));
    });
  }

  at(1.02,0,-.52,0,belfry);
  at(4.25,0,-1.03,0,turret);
  at(-1.77,0,1.53,0,mill);
  // Rear sorting hall and the two short wings around its inner court.
  house(-1.791,8.054,-1.41,pi,2.483,2.677,3.623,1.433,claret,plaster,'balcony');
  house(.513,8.066,-2.442,pi,2.119,1.765,2.734,1.317,roof,ivory,'bay');
  house(2.621,8.057,-2.239,pi,1.765,1.786,2.049,1.054,green,ochre,'balcony');
  at(-1.938,8.131,-3.042,pi,()=>{
    balcony(0,0,-.301,2.084,.712,true);
    barrel(-.788,.024,.022,.173);
    barrel(.81,.023,-.051,.149);
  });

  // Bridge houses around the clock. The low gables leave the dial visible.
  house(.589,8.069,1.79,0,2.302,2.18,2.784,1.256,roof,cream,'balcony');
  house(2.788,8.057,1.178,.163,1.975,2.123,2.28,1.052,claret,ivory,'bay');
  house(4.406,8.07,1.014,1.195,1.799,1.617,1.875,1.026,roof,ochre,'balcony');
  annex(2.477,7.22,3.322,.24,green);
  annex(5.973,7.432,-.441,pi*.51,claret);
  annex(.021,7.369,-3.709,pi+.17,roof);

  // Hanging ticket gallery, striped canvas and a lane of parcel casks.
  at(.454,8.048,2.905,0,()=>{
    balcony(0,.017,0,2.178,.649,false);
    barrel(-.82,.025,.264,.183);
    barrel(-.443,.025,.226,.171);
    planter(.617,.363,.714,.732);
    for(let i=0;i<11;i++){
      const x=(i-5)*.185,c=i%2?ivory:claret;
      box(x,1.093,.321,.185,.047,.757,c,.296);
      box(x,.928,.664,.184,.172,.052,c);
    }
  });
  at(4.948,8.094,-1.457,pi*.637,()=>{
    balcony(0,0,0,1.535,.739,true);
    barrel(-.293,.021,.34,.218);
  });
}
