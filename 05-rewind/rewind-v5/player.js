// A hinged Bakelite deck. The tape hubs read as eyes from a distance.
function player(t){
  // The same absolute clock drives every copy of the artwork on a shard.
  const live=Number.isFinite(t);
  const hit=(at,w)=>live?Math.exp(-Math.pow((t-at)/w,2)):0;
  const lock=hit(2.50,.043), press=hit(2.77,.051);
  const throwKey=.39*lock+press-.12*hit(2.84,.039);
  // Accelerate the tape as the two faces engage. Keep the spokes well
  // below the temporal aliasing speed of six repeated teeth at 30 Hz.
  const travel=live?4.1*(t-2.5)+.4*Math.tanh((t-2.5)*12)+.43*Math.tanh((t-2.77)*12):0;
  const ink='#0b2031',edge='#073e48',jade='#0f8277',light='#41a995',
        honey='#ffbc3f',saffron='#e97824',brick='#a73f26',ivory='#ffedbe',
        almond='#f8d084',signal='#eb361d';
  const both=fn=>{for(let s of [-1,1]){local(0,0,0,s,1);fn(s);end()}};
  local(360,455,-.024);
  // Five depressed piano keys. The red record key has a longer throw.
  for(let i=0;i<5;i++){
    const x=-119+i*49,y=i===0?-229+13*press:-219+3*lock;
    rect(x-2,y-3,46,53,ink,5);
    rect(x,y,40,39,i===0?brick:'#bc8138',3);
    rect(x,y,38,25,i===0?signal:honey,3);
    rect(x+1,y,36,7,i===0?'#ff8862':ivory,2);
  }
  rect(193,-126,24,68,ink,5);rect(199,-122,17,56,honey,4);
  for(let y=-115;y<-71;y+=9)rect(201,y,14,4,brick);
  rect(201,-46,12,27,saffron,3);
  rect(-201,-187,406,411,ink,30);
  rect(-199,-195,400,411,edge,25);
  rect(-198,-197,396,403,light,23);
  rect(-194,-191,387,399,jade,20);
  // Two lower folded doors share the diagonal of the breast.
  path('M-186 4H186V178L164 201H-161L-186 179Z',edge);
  path('M-161 32L0 -37 161 32 63 201H-64Z',almond);
  path('M-155 35L0 -31 0 193 -57 196Z',ivory);
  path('M-119 61L0 45 119 61 0 129Z','#efb25f');
  path('M-104 58L0 35 104 58 0 117Z',ivory);
  both(s=>{
    path('M67 63L187 -12 186 174 157 200 57 201Z',ink);
    path('M71 59L188 -17 182 172 157 194 63 195Z',s<0?jade:'#067065');
    path('M188 -17L149 59 65 194 71 59Z',s<0?light:'#309887');
    path('M188 -17L149 59 65 194 71 59 125 60Z',edge);
    path('M79 69L137 61 69 175Z',jade);
    // Die-cut speaker vents follow the sweep of the printed flight feathers.
    for(let k=0;k<3;k++){
      local(144+9*k,112+25*k,.49);
      rect(-4,-49+14*k,9,103-28*k,edge,4);rect(-3,-50+14*k,7,101-28*k,ink,4);end();
    }
    dot(167,173,6.2,ink);path('M164 175l6 -5',almond,1.9);
  });
  // A slim VU window is let into the lower edge.
  path('M-48 131H48L71 199H-71Z',saffron);
  path('M-45 136H45L60 190H-60Z',ink);
  for(let j=-4;j<=4;j++){
    local(0,195,j*.186);rect(-1.65,-53,3.3,j%2?9:14,ivory,1);end();
  }
  const swing=live?-.86+1.06*hit(2.533,.061)+.72*hit(2.643,.041)
                    +1.23*hit(2.781,.059)+.52*hit(2.90,.052):0;
  local(0,181,swing);
  path('M-3 3L16 -32 4 3Z',signal);
  end();
  dot(0,181,5.4,honey);
  // Squared mask with raised paper brows, the tips folded out of the bezel.
  path('M-192 -211L-116 -171L-24 -177L0 -168 24 -177 116 -171 192 -211 184 -47Q182 27 127 58L0 90 -127 58Q-181 28 -185 -46Z',ink);
  both(s=>{
    path('M0 -164L65 -173 116 -163 188 -205 178 -61Q172 26 106 57L0 80Z',s<0?honey:'#eda137');
    path('M0 -168L24 -177 116 -171 0 -67Z',s<0?jade:'#056358');
    path('M0 -135L0 -69L185 -199 146 -124 87 26 0 66Z',s<0?almond:'#df9237');
    path('M0 -97C36 -149 104 -133 185 -191L171 -111Q184 -16 125 32L0 81Z',s<0?ivory:'#ffdf9c');
    path('M184 -192L148 -166 172 -126Z',s<0?ivory:almond);
  });
  diamond(0,-133,12,19,honey);
  // The drive belt follows both reels.
  path('M-93 -108H93A71 71 0 0 1 93 34H-93A71 71 0 0 1 -93 -108Z',ink);
  path('M-58 -100H58M-58 16H58',honey,2.7);
  for(let s of [-1,1]){
    local(s*92,-37);
    dot(0,0,83,ink);dot(0,0,78,edge);dot(0,0,72,ink);
    dot(0,0,65,brick);dot(0,0,62,saffron);
    local(0,0,-travel*(.87+.045*s));
    arc(0,0,59,2.73,5.8,honey,4);
    arc(0,0,55,-.62,1.82,brick,2.7);
    end();
    dot(0,0,49,honey);dot(0,0,33,ink);
    local(0,0,s*.14-travel*(1+.075*s));for(let k=0;k<6;k++){
      ctx.rotate(TAU/6);rect(-5,-44,10,17,ink,1.3);
    }end();
    star(-10,-11,12+5*hit(2.505+.018*s,.05)+2*press,ivory,1.22);dot(11,10,3.5,honey);
    end();
  }
  // A folded playback key catches the same red as the record key.
  path('M-42 19H42L0 96Z',ink);
  local(0,9*throwKey,0,1-.048*throwKey,1-.10*throwKey);
  path('M-34 25H34L0 86Z',brick);
  path('M-34 25H34L0 73Z',signal);
  path('M-34 25L0 32V73Z','#ff7534');
  path('M-34 25H34L0 33Z',honey);
  end();
  end();
}
