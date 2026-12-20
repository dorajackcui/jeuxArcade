// All four responses share the key light of Paint. Fine detail lives on the surface.
case NYLON: {
    // Woven warp and weft inside each gore; a compressed weld close to the rib.
    double r=hypot(local.x,local.z);
    double angle=atan2(local.z,local.x)*4/pi;
    double warp=(fract(angle)-.5)*r*.78;
    double weft=hypot(r,local.y);
    double hem=(.5-abs(fract(angle)-.5))*r*.78;
    double seam=smooth(.38,3.1,hem);
    double basket=sin(2.2*warp+.061*weft)*sin(2.28*weft-.065*warp);
    double crinkle=noise(warp*.39,weft*.061,51)-.5;
    double crease=sin(.34*warp+.032*weft+2.64*crinkle);
    double tooth=noise(warp*.77,weft*.58,32)-.5;
    double ripple=.024*crease+.065*crinkle+.022*tooth;
    double glancing=sat(-.50*n.x-.66*n.y+.56*n.z);
    double reflection=glancing+ripple+.027*cos(.038*weft);
    double satin=pow(sat(reflection),11.);
    double wet=ridge((reflection-.96)*47.)*sat(.54+crinkle);
    double welt=ridge((hem-2.16)*2.6);
    double gain=(.65+.48*ld+.18*crinkle+.135*tooth+.11*basket+.098*crease);
    V denim=V{23,44,59}*(gain*(.45+.55*seam));
    double creased=ridge(44*(n.x-.31*n.y+.18*n.z+.087*crinkle-.63));
    V glint=V{116,144,158}*(.30*satin+.74*wet+.17*welt+.15*side*side+.19*creased);
    return (denim+glint+V{28,44,57}*(.35*glancing*glancing))*m.gain;
}
case BELL: {
    // Crystalline highlights on a soft smoky membrane. Entrained air only
    // catches the key at the edge of each little void, leaving a dark centre.
    double r=hypot(local.x,local.z);
    double x0=atan2(local.z,local.x)*103.;
    double y0=hypot(local.y,r);
    double milk=noise(x0*.035,y0*.041,11)-.5;
    double frost=noise(x0*.63,y0*.51,2)-.5;
    double haze=.08*frost+.19*milk;
    double rim=sq(side);
    double key=sat(-.46*n.x-.57*n.y+.68*n.z+haze*.23);
    double spec=pow(key,14.)*.39+rim*.29+ridge(27*(key-.937))*.19;
    double cells=0.;
    for(int j=0;j<2;j++){
        double u0=x0/(j?8.4:23)+.427*j,v0=y0/(j?8.8:22.3);
        int i=floor(u0),k=floor(v0);
        if(rnd(i,k,9+j)<(j?.68:.43))continue;
        double dx=fract(u0)-.28-.44*rnd(i,k,50+j);
        double dy=fract(v0)-.28-.44*rnd(k,i,3+j);
        double rad=(j?.16:.085)*(.55+.87*rnd(k,i,91+j));
        double dist=hypot(dx,dy)/rad;
        double crescent=sat(.58-.46*(dx+dy)/rad);
        cells+=(1-smooth(1.3,1.8,dist))*(.4*crescent*ridge((dist-1)*4)-.19*ridge(dist*2));
    }
    V pigment=mix({38,72,89},{142,175,165},sat(.12+.66*ld+.29*rim+haze));
    return (pigment*(.73+.22*key+haze)+V{175,188,182}*(spec+cells))*m.gain;
}
case RESIN: {
    // Dense milky rib, brighter at grazing angles than the bell.
    double skin=noise(local.x*.4+local.z*.29,local.y*.46,8)-.5;
    double light0=sat(-.40*n.x-.65*n.y+.64*n.z);
    double glint=pow(light0,16.);
    V milk=mix({72,99,103},{211,218,201},sat(.13+.68*ld+.13*side+.09*skin));
    return (milk+V{48,55,57}*glint)*m.gain;
}
case SILK: {
    // Narrow smoky blue connective sheets between the brown magnetic strips.
    double key=sat(-.54*n.x-.51*n.y+.67*n.z);
    double veil=noise(local.x*.104+local.z*.121,local.y*.06,10)-.5;
    double thin=sin(local.y*.114+local.z*.027+m.rotation);
    V base=mix({17,36,54},{107,144,149},sat(.12+.42*ld+.12*thin+.19*veil));
    return (base+V{81,94,88}*(.65*pow(key,12.)+.32*side))*m.gain;
}
