    // The tint is deepest along the sides of a puff. In front of it
    // hangs a bank of milky mist, seen through the stretched membrane.
    float tuft(vec2 p, vec2 centre, vec2 size) {
      vec2 q=(p-centre)/size;
      return exp(-dot(q,q));
    }
    float billow(float a, float b) {
      float h=max(.15-abs(a-b),0.);
      return min(a,b)-h*h/.6;
    }
    vec4 airFilm(float rough,float speck) {
      float r2=dot(uv,uv), r=sqrt(r2), z=sqrt(max(0.,1.-r2));
      float full=smoothstep(.08,.98,air);
      float touch=pressure*exp(-5.6*dot(pad,pad));
      // Move the illuminated crown and turn its normal inwards at the
      // finger. The third-order displacement dies away at the seam.
      vec2 centre=vec2(.042,.105)*full+.35*offset;
      vec2 p=uv+z*z*(centre+vec2(.016,-.135)*pressure+.64*pad*touch);
      vec3 normalPuff=normalize(vec3(p-7.2*pad*touch,z*(1.-.53*touch)));
      vec2 down=mix(vec2(.455,.89),vec2(.665,.747),dusk);
      vec2 crosswise=vec2(down.y,-down.x);
      vec2 w=vec2(dot(p,crosswise),dot(p,down));
      float lightness=dot(normalPuff,vec3(-.826*down,.564));
      float front=smoothstep(-.25,1.16,lightness);
      float edge=smoothstep(.60,1.,r);
      float lit=.46+.54*exposure;

      vec3 milk=mix(vec3(1.,.986,.915),vec3(.903,.858,1.),dusk);
      vec3 shadow=mix(mid,dark,.39+.22*dusk);
      vec3 flesh=mix(light,milk,.22);
      vec3 skin=mix(shadow,flesh,.056+.944*front);
      skin=mix(skin,mid,.22*(1.-exposure));

      // Shade the underside of overlapping lobes, with diffused edges.
      // They travel more slowly than reflections on the outer skin.
      vec2 f=w+.25*offset+.035*rough;
      f.y+=.19*f.x*f.x+.105*pressure;
      float bank=billow(length(f+vec2(.464,.02))-.332,
                        length(f+vec2(.071,.08))-.482);
      bank=billow(bank,length(f-vec2(.473,-.053))-.329);
      float vapour=(1.-smoothstep(-.188,.072,bank))*(1.-edge*.82);
      float haze=tuft(w,vec2(-.16,-.18),vec2(.82,.67));
      skin=mix(skin,milk,(.47*vapour+.34*haze)*(.61+.39*lit)*(.83+.17*front));
      skin=mix(skin,light,.108*tuft(w,vec2(.13,.36),vec2(.68,.24)));

      // Warm light returns through the base of the film and splits into
      // a wide, creamy crescent and a thinner reflected pool at its edge.
      float bend=w.y+.61*w.x*w.x;
      float pool=tuft(vec2(w.x,bend),vec2(-.165,.797),vec2(.74,.195));
      float bounce=tuft(vec2(w.x,bend),vec2(-.261,.858),vec2(.48,.083));
      vec3 peach=mix(vec3(1.,.843,.724),vec3(1.,.651,.73),dusk);
      skin=mix(skin,mix(light,peach,.34),pool*.98);
      skin=mix(skin,milk,bounce*.85*lit);
      float grazing=smoothstep(.73,.962,r)*(1.-smoothstep(.974,1.,r));
      float rim=tuft(w,vec2(.94,-.016),vec2(.285,.715))
               +tuft(w,vec2(-.587,-.72),vec2(.69,.486));
      skin=mix(skin,milk,grazing*(.12+.71*rim)*lit);
      skin=mix(skin,shadow,smoothstep(.938,1.,r)*(.43+.32*w.y));

      // A silk-diffused light source wraps around the cheek.
      vec2 glow=w-offset+touch*pad;
      glow.y-=.54*glow.x*glow.x;
      float halo=tuft(glow,vec2(-.057,-.594),vec2(.473,.294));
      float gleam=tuft(glow,vec2(-.16,-.668),vec2(.195,.093))
                 +tuft(glow,vec2(.238,-.657),vec2(.073,.068))*.93;
      float tint=clamp((halo*.41+gleam*1.51)*lit,0.,1.);
      skin=mix(skin,mix(milk,vec3(1.),.74),tint);
      float x=dot(pad,crosswise), y=dot(pad,down);
      float crease=tuft(vec2(x,y+.92*x*x),vec2(.05,.286),vec2(.262,.143));
      skin=mix(skin,shadow,max(0.,touch)*.79);
      skin=mix(skin,milk,crease*.97*max(0.,pressure));
      skin+=.029*speck+.038*rough;
      float alpha=.81+.14*edge+.15*vapour-.104*pool+.12*tint;
      return vec4(clamp(skin,0.,1.),clamp(alpha,0.,1.));
    }
