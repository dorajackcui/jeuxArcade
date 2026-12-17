// Separate material study for the original air pocket mesh.
// 1 thin air film, 2 gel, 3 carbonated gel. All quantities are relative
// to one welded radius. RGB is unassociated, A is light passed to the sheet.
uniform int finishID;

float bell(float x,float k) {return exp(-k*x*x);}
float lobe(vec2 p,vec2 radius) {
  vec2 q=p/radius;
  return exp(-dot(q,q));
}
float spot(vec2 p,float radius,float fringe) {
  return 1.-smoothstep(radius-fringe,radius+fringe,length(p));
}
vec3 pearl(vec3 rgb, vec2 p, float size, float focus, vec3 ink,vec3 sun) {
  vec2 q=p/size;
  float d=length(q);
  float feather=max(.09,fwidth(d));
  float z=1.-smoothstep(.97-feather,.97+feather,d);
  float a=dot(q,vec2(.57,.82));
  vec3 inner=mix(ink,rgb,smoothstep(-.8,.12,a)*.75+.16);
  inner=mix(inner,sun,.79*bell(d-.74,35.)*smoothstep(-.2,.85,a));
  inner=mix(inner,sun,.96*spot(q+vec2(.26,.38),.31,feather));
  inner=mix(inner,sun,.66*bell(d-.89,113.)*smoothstep(.15,.54,-a));
  return mix(rgb,inner,z*focus);
}

vec4 gel(vec3 n, vec3 view, float noise, float tooth, vec3 painted){
  bool film=finishID==1, thick=finishID==2;
  float facing=clamp(dot(view,n),0.,1.);
  float fres=pow(1.-facing,2.55);
  vec2 face=vec2(n.x, n.y*view.z-n.z*view.y);
  vec2 pos=position.xy-vec2(0.,tilt)*position.z;
  pos.y*=inversesqrt(1.+.71*tilt*tilt);
  vec2 u=mix(pos,face,.30);
  vec2 lamp=vec2(.565,.825);
  float x=dot(u,vec2(lamp.y,-lamp.x));
  float y=dot(u,lamp);
  float r=length(pos);
  float clear=1.-smoothstep(.68,1.0,r);
  // Refraction of the top surface. A ray exits at the plane of the film.
  vec3 T=refract(-view,n,1./(film ? 1.15 : thick ? 1.43 : 1.34));
  float path=max(position.z,0.)/max(-T.z,.25);
  vec2 hit=position.xy+path*T.xy;
  float back=dot(hit,lamp);
  float across=dot(hit,vec2(lamp.y,-lamp.x));
  float shadow=smoothstep(.32,.49,back+.31*across*across+.085*tooth);
  vec3 white=mix(vec3(1.,1.,.953),vec3(.98,.934,.966),dusk);
  vec3 sky=mix(vec3(.51,.87,1.),vec3(.63,.69,1.),dusk);
  vec3 core=mix(light,white,.24);
  vec3 rim=mix(mid,dark,.60);
  vec3 sun=mix(vec3(1.,.886,.61),vec3(.96,.69,.61),dusk);
  vec3 backLight=mix(vec3(.72,.96,.91),vec3(.595,.675,.89),dusk);
  vec3 dye;
  float opacity;
  float wrap=y+.48*x*x;
  float line=y+.60*x*x;
  float bright=.65+.35*exposure;
  // A softly shadowed rear wall seen through the crown. The compression
  // of the contact ring follows the path through the cap.
  float rear=back-.34*across*across+.56;
  float rimLine=r+.0018*noise;
  // Offset bands of window light underneath the sheet. The cap bends
  // the bands inward at the contact ring. The same ray is used for the rim.
  vec2 footprint=mix(hit,pos,.18);
  float bar=dot(footprint,vec2(.84,.54))+.32*pos.y*pos.y-.15*pos.y-.33*offset.x;
  bar-=.05*offset.y;
  float under=1.-smoothstep(.010,.057,abs(bar+.39));
  float beam=smoothstep(-.316,-.257,bar)*(1.-smoothstep(-.012,.07,bar));
  float distanceToSeal=length(hit);
  float seal=bell(distanceToSeal-.77,340.);
  float rearRim=bell(rear+.064,420.)*smoothstep(.20,.65,r);

  float tone=.72+.28*exposure;
  // Keep the transmitted colour in the same family as the selected film.
  float mint=(1.-dusk)*smoothstep(.12,.48,light.g-light.r);
  float peach=dusk*smoothstep(.12,.41,light.r-light.b);
  vec3 ice=mix(mix(light,white,.14),vec3(.74,1.,.82),.46*mint);
  vec3 teal=mix(light,mid,.32);
  float edgeShade=smoothstep(.67,.98,r);

  float band=wrap+.02*noise;
  if(film){
    // Tension along a thin clear skin, with a second image of the rear seam.
    dye=mix(backLight,teal,.67);
    dye=mix(dye,mid,.18*shadow+.62*bell(rear,48.));
    dye=mix(dye,white,.82*rearRim);
    dye=mix(dye,rim,.57*edgeShade+.16*seal);
    dye=mix(dye,core,.72*seal*smoothstep(-.6,.15,-y));
    dye=mix(dye,sky,.15*(1.-beam)*clear);
    dye=mix(dye,light,.30*bell(y-.23,11.));
    dye=mix(dye,mid,.5*bell(back+.16,14.)*clear);
    dye=mix(dye,teal,.48*bell(r-.83,115.));
    dye=mix(dye,white,(.31*beam+.46*under)*clear*tone);
    opacity=.308+.12*(1.-exposure)+.59*smoothstep(.46,.91,r)+.19*beam+.28*under;
  }else if(thick){
    // Let the far shoulder pick up the original stippled key, with
    // a short, saturated belt of shadow below it. The return is soft.
    float shoulder=1.-smoothstep(-.31,.29,y+.23*x*x+.25*tooth);
    float turn=smoothstep(-.18,.22,y+.28*x*x+.14*tooth);
    float body=smoothstep(.12,.67,band);
    float coreShade=bell(y+.24*x*x-.076,9.4);
    dye=mix(mid,light,.42+.58*body);
    dye=mix(dye,light,.76*shoulder);
    dye=mix(dye,painted,.32*(1.-smoothstep(-.12,.49,band)));
    dye=mix(dye,mid,coreShade*(.26+.22*turn));
    dye=mix(dye,dark,.25*bell(y+.30*x*x-.125,20.)*(1.-.73*abs(x)));
    dye=mix(dye,dark,(.37+.42*turn)*edgeShade);
    dye=mix(dye,ice,.28*bell(line-.48,56.)*clear);
    dye=mix(dye,white,(.088*beam+.126*under)*clear);
    opacity=.58+.36*smoothstep(.05,.86,r)+.072*shoulder;
  }else{
    // Bubbles in a coloured liquid. Depth stays apparent behind the inclusions.
    float base=smoothstep(-.47,.64,y);
    dye=mix(mid,light,.20+.80*base);
    dye=mix(dye,light,.48*bell(y+.45,7.));
    dye=mix(dye,mix(mid,dark,.27),.87*bell(back+.04,16.)+.115*shadow);
    dye=mix(dye,dark,.8*smoothstep(.62,.96,r));
    dye=mix(dye,white,(.09*beam+.13*under)*clear);
    dye=mix(dye,light,.24*bell(y-.20,14.)*clear);
    opacity=.57+.42*smoothstep(.47,.92,r);
  }

  // Coloured transmission. The lit caustic follows the opposite wall
  // rather than running around the entire perimeter of the pocket.
  float arc=line-(film?.755:thick?.656:.69)+.095*pressure+.02*tooth;
  float spread=bell(x+.05,2.6);
  float focus=bell(arc+.025,thick?41.:54.)*spread;
  float streak=bell(arc-.078,thick?207.:440.)*bell(x-.064,8.);
  float tint=bright*mix(1.,.90,dusk);
  vec3 liquid=mix(light,vec3(.47,1.,.67),.44*mint);
  vec3 lemon=mix(mix(light,white,.55),vec3(.88,1.,.74),mint);
  lemon=mix(lemon,vec3(1.,.87,.62),peach);
  dye=mix(dye,liquid,.77*bell(arc+.13,11.)*spread*tint);
  dye=mix(dye,mix(lemon,white,.16),focus*tint*(thick?.64:.72));
  dye=mix(dye,lemon,.92*tint*streak);
  float flake=bell(arc-.082,1180.)*bell(x-.145,29.);
  dye=mix(dye,white,.92*flake);
  opacity+=.25*streak+.15*focus;
  float lip=bell(r-.841,470.)*smoothstep(.12,.85,y);
  float strand=bell(line-.791,1240.)*bell(x-.19,4.9);
  float lensArc=bell(r-.743,478.)*smoothstep(.12,.68,y)*bell(x+.44,17.);
  dye=mix(dye,white,strand*.84*tint);
  dye=mix(dye,mix(white,light,.5),lensArc*.64*tint);
  opacity=max(opacity,strand);
  dye=mix(dye,light,.56*lip);
  // The tinted outer skin is narrow at the neck, broad on the far side.
  dye=mix(dye,dark,.46*smoothstep(.776,.948,r)*smoothstep(-.35,.71,y));
  float neck=bell(r-.926,680.);
  dye=mix(dye,dark,neck*((thick?.08:.21)+.46*smoothstep(-.33,.38,y)));
  // Reflection is evaluated on the displaced normal so each pane bends
  // across the contact dent. One main window, one narrow bounce.
  vec2 p=face-offset;
  vec2 q=vec2(dot(p,vec2(.825,-.565)),dot(p,lamp));
  q.y+=.75*q.x*q.x;
  vec2 g=q+vec2(.054,.58);
  vec2 windowSize=film?vec2(.227,.041):thick?vec2(.168,.074):vec2(.164,.080);
  vec2 b=abs(g)-windowSize;
  float box=length(max(b,0.))+min(max(b.x,b.y),0.)-.03;
  float pane=1.-smoothstep(-.013,.012,box+.013*tooth);
  pane*=.24+.76*smoothstep(.015,.039,abs(g.x-.018));
  float cap=1.-smoothstep(.73,1.06,length(g/(windowSize*1.14)));
  float spec=mix(pane,cap,dusk);
  if(film){
    // Long unbroken strip light on the thin film.
    spec=1.-smoothstep(.67,1.12,length(vec2(g.x/.212,(g.y-.12*g.x)/.042)));
  }
  if(!film && !thick)spec=cap;
  float gleam=lobe(g,windowSize*1.72);
  float pin=spot(pos-offset-vec2(.003,-.705),thick?.049:.034,.009);
  if(!film && !thick)pin=max(pin,.86*spot(pos-offset-vec2(-.075,-.622),.027,.009));
  vec3 sheen=mix(white,sky,.21);
  float feather=bell(rimLine-.845,510.)*bell(y+.79,8.)*bell(x+.22,3.);
  float ring=bell(rimLine-.952,1750.);
  float side=bell(r-.888,415.)*bell(x-.825,12.)*bell(y+.22,4.);
  dye=mix(dye,sky,fres*(thick?.36:.54));
  dye=mix(dye,sun,.71*side);
  dye=mix(dye,sheen,feather*(film?.88:thick?.33:.48));
  dye=mix(dye,white,ring*(.037+.86*smoothstep(.32,.98,-y)));
  float bounce=bell(r-.937,2350.)*bell(y-.59,16.)*smoothstep(.17,.58,-x);
  dye=mix(dye,white,bounce*.82);
  float fringe=bell(r-.918,2510.)*bell(y+.59,20.)*smoothstep(.01,.49,-x);
  float rimSpot=bell(r-.828,2750.)*bell(y-.265,62.)*smoothstep(.1,.55,x);
  dye=mix(dye,white,max(fringe,rimSpot)*.96*bright);
  dye=mix(dye,sun,.63*bell(r-.846,320.)*bell(y-.51,17.)*smoothstep(.05,.68,-x));
  float curl=bell(r-.736,1520.)*bell(y+.57,28.)*smoothstep(-.2,.4,x);
  dye=mix(dye,mix(white,sky,.37),curl*.65);
  dye=mix(dye,sheen,bright*gleam*.37);
  if(!film && !thick){
    vec2 uv=mix(hit,pos,.68);
    uv+=offset*vec2(.59,.36)+vec2(.38,-.18)*offset.x*uv.y;
    dye=pearl(dye,uv-vec2(-.639,.037),.020,.76,rim,white);
    dye=pearl(dye,uv-vec2(.295,.069),.032,.58,rim,white);
    dye=pearl(dye,uv-vec2(.019,.429),.018,.71,rim,white);
    dye=pearl(dye,uv-vec2(.416,-.286),.100,.96,rim,white);
    dye=pearl(dye,uv-vec2(.523,-.144),.034,.76,rim,white);
    dye=pearl(dye,uv-vec2(.298,-.415),.025,.65,rim,white);
    dye=pearl(dye,uv-vec2(-.392,.316),.069,.82,rim,white);
    dye=pearl(dye,uv-vec2(-.358,.194),.021,.78,rim,white);
  }
  float sparkle=max(spec,pin)*bright*clamp(.93-1.23*offset.x-.76*offset.y,.58,1.);
  dye=mix(dye,white,sparkle*.99);
  opacity=max(opacity,max(sparkle,max(feather,.9*ring)));
  dye=mix(dye,mid,(film?.19:.29)*(1.-exposure));
  dye=mix(dye,dark,.22*max(0.,pressure)*bell(length(pad),9.));
  dye+=noise*(.015+.036*bell(r-.8,140.));
  dye=mix(dye,white,.78*spot(pos-vec2(-.24,.751),.022,.009)*exposure);
  dye+=.21*(dye-vec3(dot(dye,vec3(.22,.68,.10))));
  return vec4(dye,1.-clamp(opacity,.0,1.));
}
