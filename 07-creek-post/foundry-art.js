'use strict';

// Paint the mill in three values. Each material has a night colour, a
// reflected half-tone and a sun colour. All values are in display space.
// This block runs before the shadow of the courier and before the ink pass.
const foundryLight = `
  vec3 blockColour(int k,vec3 base,vec3 n,float lambert,float sunlit,float shine,float pit) {
    // Cut the light into a broad diagonal opening and two long, broken
    // splinters of sun. Heights are projected parallel to the sunlight.
    vec2 floorPt=P.xz+P.y*vec2(.621,.429);
    vec2 d=floorPt-courier.xz;
    vec2 p=vec2(dot(d,vec2(.812,.584)),dot(d,vec2(-.584,.812)));
    float s=p.y+.14*p.x-.16+.067*(pit-.5);
    float mainBand=1.-smoothstep(1.21,1.358,abs(s));
    float slot=1.-smoothstep(.165,.227,abs(s+1.796));
    slot+=.79*(1.-smoothstep(.053,.112,abs(s-1.675)));
    float window=min(1.,mainBand+slot)*(1.-smoothstep(1.88,4.176,abs(p.x-.09)));
    float bounce=1.-smoothstep(.67,4.95,length(p*vec2(.782,1.094)));
    float key=window*mix(.12,1.,sunlit)*smoothstep(-.23,.077,lambert);
    // Warm bounce pools near the messenger even below the cross beam.
    float pool=1.-smoothstep(.64,2.28,length(d*vec2(.94,1.086)));
    if(k==54) key=max(key,.498*pool*bounce);
    float edge=1.-smoothstep(3.73,8.42,length(d));
    float lit=smoothstep(.43,.64,key);
    float middle=clamp(.085+(.472*bounce+.34*window)+.15*lambert+.192*sunlit,0.,1.);
    vec3 dark=vec3(.114,.091,.146);
    vec3 halfTone=vec3(.392,.386,.348);
    vec3 sunColour=vec3(1.,.854,.463);
    float marks=pit-.5;

    if(k==54) {
      dark=vec3(.117,.103,.163);
      halfTone=vec3(.518,.414,.308);
      sunColour=vec3(.996,.854,.487);
      marks+=.27*(dye.r-.61);
    } else if(k==50) {
      halfTone=vec3(.356,.378,.342);
      sunColour=vec3(1.,.914,.614);
      marks+=.416*(base.r-.54);
    } else if(k==51) {
      dark=vec3(.066,.064,.113);
      halfTone=vec3(.202,.302,.326);
      sunColour=vec3(.593,.723,.574);
      marks+=.553*(base.g-.29);
    } else if(k==52) {
      dark=vec3(.178,.071,.109);
      halfTone=vec3(.607,.231,.152);
      sunColour=vec3(1.,.536,.207);
      float wheel=step(-2.06,P.z)*step(P.x,-2.3)*step(1.82,dye.r*2.);
      middle=max(middle,.27+.529*wheel+.171*lambert);
      lit=max(lit,wheel*.81*smoothstep(.48,.72,n.y));
      marks+=.78*(base.r-.72);
    } else if(k==53) {
      dark=vec3(.388,.309,.263);
      halfTone=vec3(.904,.782,.542);
      sunColour=vec3(1.,.958,.714);
      middle=max(middle,.581);
    } else if(k==57) {
      dark=vec3(.103,.142,.116);
      halfTone=vec3(.584,.601,.205);
      sunColour=vec3(1.,.961,.394);
      middle=max(middle,.33+.47*lambert);
    } else if(k==59) {
      float yellow=step(.519,base.r);
      dark=mix(vec3(.088,.063,.089),vec3(.591,.327,.133),yellow);
      halfTone=mix(vec3(.22,.183,.19),vec3(1.,.735,.197),yellow);
      sunColour=mix(vec3(.361,.263,.168),vec3(1.,.936,.384),yellow);
    } else {
      dark=base*vec3(.211,.155,.232);
      halfTone=base*vec3(.699,.546,.445);
      sunColour=base*vec3(1.16,.991,.711);
    }
    float broad=step(.475,middle);
    vec3 shade=mix(dark,halfTone,mix(middle,broad,.34));
    vec3 col=mix(shade,sunColour,mix(lit,key,.36));
    col*=1.+(.431*marks+.046*step(.61,pit));
    col+=vec3(.119,.085,.033)*bounce*lit;
    if(k==51 || k==52) {
      col+=mix(vec3(.093,.124,.104),vec3(.251,.216,.093),lit)*step(.905,shine);
    }
    if(k==53 && P.x< -2.) col*=vec3(.916,.881,.861);
    if(k==50 && P.y>2.28){
      col+=vec3(.188,.123,.065)*smoothstep(4.81,6.651,P.y)*(.354+max(0.,lambert));
    }
    return col*(.747+.253*edge);
  }
`;

// A field of short, tapered gouache marks in local surface coordinates.
// Offset rows, split the tip and leave gaps where the bristles skip.
// There is no screen-space grain in this layer.
const foundryBrush = `
  float dab(vec2 q, vec2 size, float slant, float seed){
    vec2 p=vec2(q.x, q.y+q.x*slant)/size;
    p.y+=.167*sin(.973*p.x+seed)+.064*cos(2.1*p.x+seed);
    p.x+=hash(vec2(floor(p.y),seed));
    vec2 cell=floor(p)+seed;
    vec2 f=fract(p)-.5;
    float h=hash(cell), v=hash(cell.yx+43.);
    f.y+=(h-.5)*.47*f.x+.197*f.x*f.x+(v-.5)*.19;
    float tip=abs(f.x+.025)*(1.36+.86*h);
    float width=.318+.101*v-.168*tip-.178*tip*tip;
    float dry=hash(vec2(floor(p.x*6.),floor(f.y*13.))+cell);
    float side=abs(f.y)-width+.19*(dry-.37);
    float mark=1.-smoothstep(-.041,.025,max(side,tip-.812+.246*dry));
    return mark*(.588+.412*h)*step(.148,v);
  }

  vec3 brushwork(int k,vec3 colour,vec3 n,float shine,float sunlight){
    vec2 q=abs(n.y)>.71 ? P.xz : vec2(P.x-.51*P.z,P.y);
    float flecks=noise(q*14.2);
    float tone=dot(colour,vec3(.27,.59,.14));
    float ink=0.;
    float white=0.;
    vec3 tint=vec3(1.,.957,.796);
    if(k==54){
      // Broad, diagonal scumbling on the slab, then a finer cross stroke.
      q+=.039*vec2(noise(q*3.76),noise(q.yx*3.4));
      float wash=noise(q*vec2(1.33,2.16))+.22*(flecks-.5);
      float wide=dab(q,vec2(.894,.191),.282,18.);
      float scratch=dab(q,vec2(.519,.083),.362,53.);
      float crossStroke=dab(q.yx,vec2(.437,.112),-.164,9.);
      white=.163*wide*step(.39,wash)+.202*scratch*step(.53,wash)+.113*step(.673,wash);
      ink=.332*crossStroke*step(wash,.591)+.268*wide*step(wash,.382)+.154*step(wash,.342);
      // Run a broken light line along the lips of concrete slabs.
      vec2 seam=abs(fract((P.xz-vec2(.31,-.47))/vec2(2.48,2.19))-.5)*vec2(2.48,2.19);
      white+=.259*step(min(seam.x,seam.y),.025+.052*flecks)*step(.452,wash);
    } else if(k==50 || k==59){
      float dry=dab(q,vec2(.64,.17),-.323,27.);
      float drip=dab(q.yx,vec2(.916,.127),.047,62.);
      float wash=noise(q*vec2(2.48,.948))+.23*flecks;
      ink=.478*drip*step(.557,wash)+.213*step(wash,.349);
      white=.295*dry*step(wash,.627)+.238*dab(q,vec2(.324,.061),-.286,43.);
      white*=k==59?.462:1.;
    } else if(k==51 || k==52){
      // Steel picks up long parallel glints, oxide breaks into scale.
      vec2 plane=vec2(P.x*.79-P.z*.613,P.y+.052*P.z);
      if(abs(n.y)>.73) plane=P.xz;
      float scratch=dab(plane.yx,vec2(.864,.102),.059,7.);
      float erosion=dab(plane,vec2(.346,.164),-.254,13.);
      float loss=noise(plane*vec2(3.1,2.26))+.22*flecks;
      float bright=smoothstep(.181,.796,shine);
      white=(.104+.361*bright)*scratch+.22*erosion*step(.581,loss);
      white+=.413*step(.73,shine)*step(.38,flecks)*step(.68,loss);
      ink=.417*step(loss,.497)*erosion+.239*step(loss,.423);
      if(abs(n.y)>.91) white*=.72;
      tint=k==51?vec3(.801,.986,.964):vec3(1.,.717,.364);
    } else if(k==57) {
      white=.513*dab(q.yx,vec2(.314,.097),-.171,81.);
      tint=vec3(.986,1.,.409);
      ink=.261*step(.641,flecks);
    } else if(k==56) {
      // Skim the surface horizontally, independently of the slab angles.
      vec2 water=vec2(.819*P.x-.574*P.z,.574*P.x+.819*P.z);
      water.x+=.045*sin(clock*1.39+water.y*17.);
      white=.632*dab(water,vec2(.538,.102),.021,12.);
      ink=.491*dab(water,vec2(.724,.132),-.041,19.);
    }
    // In the dark only a few strokes pick up the reflected key light.
    float pigment=clamp(tone*1.627+sunlight*.043,.116,.92);
    vec3 painted=max(vec3(0.),colour*(1.-ink)+white*pigment*tint);
    #ifdef AMBER_LIGHT
      // Let the warm pools remain broad. Full-strength bristles on both
      // the machinery and the paving would steal focus from the courier.
      float body=1.-smoothstep(.495,1.963,distance(P.xz,courier.xz));
      float amount=k==54 ? mix(.654,.29,body) : (k==56 ? .35 : .748);
      return mix(colour,painted,amount);
    #else
      return painted;
    #endif
  }
`;
