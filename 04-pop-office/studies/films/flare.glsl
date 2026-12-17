    // Long arcs of interference on an almost colourless soap film.
    float fGlow(float d,float s) { return exp(-s*d*d); }
    float fStep(float d,float w) { return smoothstep(-w,w,d); }
    vec4 airFilm(float rough,float speck) {
      float r=length(uv);
      float push=clamp(pressure,0.,1.);
      float sun=.59+.41*exposure;
      float load=push*exp(-3.85*dot(pad,pad));
      vec2 p=uv+(1.-r*r)*vec2(-.05,.032-.32*push)+.56*load*pad;
      vec2 view=p-offset;
      float u=dot(view,vec2(.86,-.51)),v=dot(view,vec2(.51,.86));
      float knot=v+.37*u*u+.13*u+.26*sin(2.56*u+.46*v+offset.x*4.+.81)+.25*load;
      float d=length(p), rim=smoothstep(.77,1.,r);
      float faze=d*d+.72*knot+.26*p.x-.28*offset.y;
      vec3 lagoon=mix(mid,light,.31);
      vec3 plum=mix(vec3(.36,.29,.82),vec3(.64,.235,.54),dusk);
      vec3 blush=mix(vec3(1.,.56,.77),vec3(1.,.52,.69),dusk);
      vec3 pearl=vec3(1.,.971,.89);
      vec3 lime=mix(vec3(.96,1.,.58),vec3(1.,.81,.35),dusk);
      vec3 ice=mix(vec3(.55,1.,.98),vec3(.58,.89,1.),dusk);
      vec3 body=mix(lagoon,light,.5+.33*sin(3.74*knot-1.48));
      body=mix(body,plum,.39*fGlow(faze-.21,5.));
      body=mix(body,dark,.63*smoothstep(.05,.46,knot));
      body=mix(body,light,.91*fGlow(knot+.55,2.34));
      body=mix(body,dark,.75*rim);
      float alpha=.37+.23*smoothstep(.25,.93,r)+.29*rim+.15*dusk;
      // A moving blush behind a long, mint-coloured reflected sky.
      float cap=v+.53*u*u-.1*offset.x;
      float arc=cap+.088*sin(4.*u+3.06*offset.y)+.46;
      float under=fStep(-arc-.081,.114)*smoothstep(.44,1.,d);
      float band=fGlow(arc,25.)*(1.-smoothstep(.87,1.,r));
      body=mix(body,blush,.71*under);
      body=mix(body,mix(ice,light,.79),band);
      alpha+=.22*band+.21*under;
      float plumArc=fGlow(arc-.17,96.)*smoothstep(-.64,.67,u);
      body=mix(body,plum,.62*plumArc);
      alpha+=.175*plumArc;
      // Two curved colour fronts, broken on the unlit side.
      float bow=v-.643+.641*u*u+.07*sin(4.9*u+1.34+3.7*offset.x)+.14*push;
      float stripe=bow-.025*rough;
      float fade=1.-smoothstep(.89,1.,r);
      float pool=fGlow(bow,15.)*fade;
      vec3 ribbon=mix(blush,lime,smoothstep(-.086,.028,stripe));
      ribbon=mix(ribbon,ice,smoothstep(.036,.139,stripe));
      body=mix(body,plum,.46*fGlow(bow+.24,24.)*fade);
      body=mix(body,ribbon,pool*(.87+.11*sun));
      body=mix(body,light,.18*fGlow(p.x-.3,3.)+.19*dusk);
      alpha+=.43*pool;
      float lip=fGlow(d-.927,388.);
      body=mix(body,mix(ice,blush,smoothstep(-.5,.41,p.x-.68*p.y)),lip);
      alpha+=.19*lip;
      float thread=fGlow(r-.966,3550.)*(.18+.82*fGlow(u-.15,2.));
      body=mix(body,dark,smoothstep(.954,1.,r)*.73);
      // A broken highlight on the edge and a pair of window glints.
      float high=.77*fGlow(arc+.03,1150.)*fGlow(u+.26,6.);
      float low=fGlow(stripe-.033,1690.)*fGlow(u-.1,5.)*fade;
      float q=v+.633-.76*u*u-.07*push;
      float streak=(1.-fStep(105.*q*q+18.*(u+.18)*(u+.18)-1.,.21))*(1.-fStep(u+.029,.03));
      float dot1=1.-smoothstep(.056,.079,length(vec2(u-.096,q-.065)));
      float dot2=1.-smoothstep(.018,.042,length(vec2(u-.243,q-.14)));
      float gleam=clamp(sun*(.85*thread+high+.89*low+1.24*streak+dot1+dot2),0.,1.);
      float rimLight=fGlow(r-.865,837.)*smoothstep(.34,.85,u)*fGlow(v-.22,6.);
      gleam=clamp(gleam+.91*sun*rimLight,0.,1.);
      body=mix(body,pearl,gleam);
      alpha=mix(clamp(alpha,0.,.96),1.,gleam);
      body*=.84+.16*exposure;
      body=mix(body,mid,.57*load);
      return vec4(clamp(body+.03*speck,0.,1.),alpha);
    }
