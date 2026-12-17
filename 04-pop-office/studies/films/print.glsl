    // Stencil edges are softer than the speckle laid down on them.
    float screenCut(float s) {
      return 1. - smoothstep(-.022,.022,s);
    }
    vec4 airFilm(float rough,float speck) {
      float r2=dot(uv,uv), r=sqrt(r2);
      float d2=dot(pad,pad), dent=clamp(pressure,0.,1.);
      float sink=pressure*exp(-3.8*d2);
      vec2 axis=mix(vec2(.546,.838),vec2(.421,.908),dusk);
      vec2 across=vec2(axis.y,-axis.x);
      vec2 p=uv+(1.-r2)*(.75*sink*pad+axis*(.12*(1.-air)-.132*pressure));
      float u=dot(p,across), v=dot(p,axis);
      float a=u-.66*dot(offset,across), b=v-.54*dot(offset,axis);
      float sun=.49+.51*exposure;
      vec3 paper=mix(vec3(1.,.987,.82),vec3(1.,.87,.847),dusk);
      vec3 shade=mix(dark,mid,.176);
      vec3 body=mix(mid,light,.06);
      vec3 ink=mix(light,light*1.32-mid*.32,.86);
      ink=mix(body,ink,.686+.314*exposure);
      float open=1.-smoothstep(.02,.84,r);
      float opacity=.94-.36*open;

      // Three offset colour blocks. A warm beam falls across the top-left
      // and turns sharply just before the sheet catches the backlight.
      float edge=v+.476*u*u-.203*u+.22*offset.x;
      float plane=screenCut(edge-.674+.45*rough);
      vec3 colour=mix(shade,body,plane);
      float band=b+.24*a+.47*a*a-.116;
      // Anchor the halftone to the sheet so the glint travels across it.
      vec2 paperXY=mat2(.94,.34,-.34,.94)*uv;
      float dots=length(fract(paperXY*10.25+.5)-.5);
      float stipple=(1.-smoothstep(.20,.37,dots))*screenCut(band-.219+.88*rough);
      float face=screenCut(band+.82*rough);
      colour=mix(colour,ink,max(face,stipple*.86));
      float beam=b-.321*a+.110+.086*a*a;
      float blade=screenCut(abs(beam)-.118+.14*rough)*screenCut(r-.825+.099*rough);
      colour=mix(colour,mix(ink,paper,.17),.47*sun*blade);

      // A whisper of cool ink where the two screens overlap.
      float top=screenCut(.865-r+.074*rough)*smoothstep(.08,.65,-v);
      colour=mix(colour,body,.405*top);
      float rim=screenCut(abs(r-.864)-.044+.072*rough)*screenCut(abs(u-.043)-.443)*step(v,0.);
      colour=mix(colour,paper,.335*sun*rim);

      // One long reflection in cream ink, with a single mark left at its end.
      vec2 q=p-offset-.34*sink*pad;
      float x=dot(q,across)+.03;
      float y=dot(q,axis)+.646-.627*(x-.105)*(x-.105);
      float mark=screenCut(max(abs(x+.101+.517*y)-.382,abs(y)-.115+.107*x)+.081*rough);
      mark=max(mark,screenCut(length(vec2(x-.484,y+.056))-.083+.057*rough));
      float flash=mark*(.34+.66*exposure)*(1.-.085*dusk);
      colour=mix(colour,paper,flash);
      opacity+=flash*(1.-opacity);

      // A ribbon of transmitted colour on the far side of the membrane.
      float arc=v+.701*u*u-.742-.022*u+.41*offset.y+.084*pressure;
      float trail=screenCut(abs(arc)+.33*(u-.102)*(u-.102)-.114+.16*rough);
      vec3 bounce=mix(light,paper,.32);
      colour=mix(colour,bounce,trail*sun*(.68+.32*smoothstep(-.36,.42,u)));
      opacity-=.181*trail;

      float stamp=smoothstep(.0,.172,.212-d2+.23*rough);
      colour=mix(colour,mid,dent*stamp*.69);
      colour=mix(colour,light,dent*screenCut(abs(d2-.18)-.036+.069*rough)*smoothstep(.01,.37,dot(pad,axis)));
      return vec4(clamp(colour+.032*speck,0.,1.),opacity);
    }
