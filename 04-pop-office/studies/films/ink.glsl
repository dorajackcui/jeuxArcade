    float bell(float x,float k) { return exp(-k*x*x); }
    // The camera always sees the sheet from above. Paint the light and
    // shadow in that view so the silhouette can stay thin and uninterrupted.
    vec4 airFilm(float rough,float speck) {
      float r=length(uv), squeeze=clamp(pressure,0.,1.);
      float touch=pressure*exp(-4.65*dot(pad,pad));
      float lift=smoothstep(.08,.96,air);
      vec2 p=uv+(1.-r*r)*(.46*touch*pad+vec2(0.,.072*lift-.158*pressure));
      vec2 axis=mix(vec2(.49,.872),vec2(.633,.774),dusk);
      vec2 tangent=vec2(axis.y,-axis.x);
      float x=dot(p,tangent), y=dot(p,axis);
      float across=dot(uv,tangent), along=dot(uv,axis);
      float lit=.565+.435*exposure;
      vec3 source=mix(vec3(1.,.992,.86),vec3(1.,.913,.925),dusk);

      // One broad key with a stippled boundary, echoing the desk's shadow.
      // Leave open colour on the crown, dense colour on the shaded crescent.
      float brush=y+.42*x*x+.085*r*r*r+.16*offset.x;
      float tooth=brush+1.235*rough;
      float key=.33*(1.-smoothstep(-.34,.56,brush))+.67*(1.-smoothstep(.158,.238,tooth));
      float turn=smoothstep(.553,1.01,brush);
      vec3 paint=mix(mix(mid,dark,.64*turn),light,key);
      paint=mix(paint,light,.09*bell(brush+.32,4.3));
      paint=mix(paint,mid,.193*(1.-exposure));
      paint+=vec3(-.124,.027,.016)*(1.-dusk)*key*smoothstep(.17,.56,light.g-light.r);
      paint=mix(paint,light,dusk*.18*key);
      paint+=dusk*vec3(.094,.019,-.012)*key*smoothstep(.18,.45,light.r-light.b);
      float centre=1.-smoothstep(.036,.636,r);
      float opacity=.919-.326*centre+.056*turn;

      // The floor of the pocket catches a short patch of light opposite
      // the window. It fades away before the welded edge.
      float sweep=y+.549*x*x-.712+.064*pressure+.043*rough-.134*offset.x;
      float pool=bell(sweep,13.)*bell(x-.035,1.69);
      float ribbon=bell(sweep-.025,91.)*bell(x-.066,3.3);
      float inner=1.-smoothstep(.872,1.,r);
      float glow=lit*inner*(.73+.27*lift);
      vec3 warm=mix(light,source,.36);
      warm=mix(warm,vec3(.697,1.,.74),.66*(1.-dusk)*smoothstep(.17,.57,light.g-light.r));
      warm=mix(warm,vec3(1.,.798,.542),dusk*.66*smoothstep(.14,.45,light.r-light.b));
      paint=mix(paint,mix(mid,light,.88),pool*glow*.894);
      paint=mix(paint,warm,ribbon*glow*.91);
      opacity-=.219*pool*glow;
      float caustic=bell(sweep-.053,659.)*bell(x-.137,8.5);
      paint=mix(paint,source,.805*caustic*glow);
      opacity+=.17*caustic*glow;
      float contact=smoothstep(.92,.998,r)*smoothstep(-.18,.72,along+.33*across*across);
      paint=mix(paint,dark,.64*contact);
      float cool=bell(r-.88,95.)*smoothstep(.15,.9,across)*bell(along-.047,3.5);
      paint=mix(paint,mix(source,light,.42),cool*.53*lit);

      // A tinted return from the far edge, interrupted by the window.
      // Keep the deepest shade below the illuminated part of the film.
      float back=smoothstep(.06,.96,-along);
      float roll=bell(r-.975,156.)*(back+.44*abs(across));
      paint=mix(paint,mid,.35*roll);
      float streak=bell(r-.884+.014*rough,858.)*back*bell(across+.22,2.);
      float lightBand=dot(p,vec2(.847,.532))+.21*p.y*p.y-.87*offset.x;
      float window=smoothstep(-.521,-.47,lightBand)*(1.-smoothstep(-.14,-.085,lightBand));
      paint=mix(paint,source,.101*window*lit*inner);

      // Window panes in daytime, a softer pendant light at night. The
      // glints and their halo move together as the film takes pressure.
      vec2 w=p-offset+.77*touch*pad;
      float a=dot(w,vec2(.842,-.54))+.054;
      float b=dot(w,vec2(.54,.842))+.536-.64*a*a;
      vec2 rect=abs(vec2(a,b))-vec2(.20,.095);
      float distance=length(max(rect,vec2(0.)))+min(max(rect.x,rect.y),0.)-.026;
      float panes=(1.-smoothstep(-.014,.025,distance+.09*rough))
                 *(.113+.887*smoothstep(.012,.044,abs(a-.021)));
      float bulb=1.-smoothstep(.66,1.18,27.*a*a+68.*b*b+.66*rough);
      float pin=1.-smoothstep(.038,.069,length(vec2(a-.308,b-.075)));
      float focus=clamp(.9-1.42*offset.x-1.05*offset.y,.52,1.);
      float intensity=(.28+.72*exposure)*focus*(1.-.155*dusk);
      float gleam=(mix(panes,bulb,dusk)+pin+.146*bell(a,4.)*bell(b,11.))*intensity;
      float sky=bell(r-.862,220.)*smoothstep(.21,.9,-along);
      float edge=bell(r-.887,996.)*bell(along-.23,12.)*smoothstep(.21,.85,across);
      gleam+=(.79*edge+.387*streak)*lit;
      gleam=clamp(gleam+sky*(.17+.16*exposure),0.,1.);
      paint=mix(paint,source,gleam);
      opacity+=gleam*(1.-opacity);

      paint=mix(paint,mid,.59*max(0.,touch));
      float d2=dot(pad,pad);
      paint=mix(paint,warm,.56*squeeze*bell(d2-.13,102.)*smoothstep(.012,.34,dot(pad,axis)));
      paint+=.044*speck;
      return vec4(clamp(paint,0.,1.),clamp(opacity,0.,1.));
    }
