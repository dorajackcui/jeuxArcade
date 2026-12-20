#pragma once

// The septa in the specimen determine all ten cuts, including the cut that
// becomes the waterline.  The dial and the flesh share one local coordinate
// system. Nothing is drawn behind the rind.
inline void citrus(Frame& fr,double t){
    if(t<4.717 || t>=5.8)return;
    auto S=[&](double l,double r){return smooth(l,r,t);};
    auto P=[&](double c,double w){return pulse(t,c,w);};
    double close=S(4.717,4.892), sprung=P(4.887,.045);
    double depart=S(5.567,5.814);
    double bank=(-.149+.22*S(4.79,5.32))*(1.-depart);
    double nod=(.09*cos((t-4.87)*5.15))-.21*depart;
    double roll=(-.12*(1.-close)+.023*sin(5.66*(t-4.9)))*(1.-depart);
    double zoom=.799-.071*(1.-close)+.025*sprung+.017*S(4.98,5.528)+.064*depart;
    V centre(360.-6.*sin((t-4.895)*5.93)*(1.-depart),470.+4.*sin(7.4*(t-4.717))-32.*depart,0.);
    auto world=[&](V p){
        return centre+rz(ry(rx(p,nod),bank),roll)*zoom;
    };
    const V pit(939.5,912.7);
    constexpr double radial[]={-10.4,29.65,62.5,95.,131.2,169.6,209.25,248.5,280.8,313.75,349.6};
    const double lock=10.4*RAD;
    auto direction=[](double a){return V(cos(a),sin(a));};
    const V pearl(249,227,189), sun(255,236,188), gold(200,125,50);
    // A soft contact shadow, clipped to whatever surface the pin is over.
    auto shadow=[&](V pos,double r,double power){
        V p=fr.project(pos);r*=fr.ss;
        for(int y=max(0,int(p.y-r));y<min(fr.H,int(p.y+r)+1);++y)
        for(int x=max(0,int(p.x-r));x<min(fr.W,int(p.x+r)+1);++x){
            auto& a=fr.img[y*fr.W+x];
            if(a.depth<-9000||a.depth>p.z)continue;
            double k=power*clamp01(1-(sqr(x+.5-p.x)+sqr(y+.5-p.y))/sqr(r));
            a.set(a.rgb()*(1.-k),a.depth);
        }
    };
    // The five lower wedges tumble toward the lens and out of the frame.
    // Their real side walls sample a thin band inside each cut.
    const double drop[]={5.576,5.564,5.596,5.581,5.568};
    for(int j=0;j<10;j++){
        double lo=radial[j]*RAD,hi=radial[j+1]*RAD,mid=(lo+hi)*.5;
        double slack=1.-smooth(4.716+.021*rng(62+j),4.863+.034*rng(17+j),t);
        double fly=j<5?S(drop[j],drop[j]+.172):0;
        if(fly>=.995)continue;
        double side=j%2?-1.:1.;
        V radialDir=direction(mid);
        V pivot=radialDir*142.;
        V move=(radialDir*(31.+17.*rng(j+6))+V(0,0,99.*(rng(j+72)-.5)))*slack;
        move+=radialDir*(520.*pow(fly,1.53))+V(side*38.,209.,-95.+side*122.)*sqr(fly);
        auto surface=[&](V uv,double depth){
            V a=uv-pit;
            double r2=dot(a,a);
            a.z=9.2*(1.-r2/88600.)+2.8*pulse(r2,81400.,5400.)+depth;
            a=rz(a-pivot,-mid);
            a=rx(a,side*(.27*slack+1.49*fly));
            a=ry(a,side*.1*slack+(.27+.24*side)*fly);
            a=rz(a,mid+side*(.079*slack+.61*fly))+pivot+move;
            return world(rz(a,lock));
        };
        vector<V> contour={pit};
        int x0=939,y0=912,x1=940,y1=913;
        for(int i=0;i<=14;i++){
            V p=pit+direction(mix(lo,hi,i/14.))*311.;
            x0=min(x0,int(p.x));x1=max(x1,int(p.x)+1);
            y0=min(y0,int(p.y));y1=max(y1,int(p.y)+1);
            contour.push_back(p);
        }
        if(slack>.008||fly>.003){
            const Stencil empty(0,0,0,0,{});
            for(auto phi:{lo,hi}){
                V dir=direction(phi),inward=direction(phi+(phi==lo?1:-1)*PI*.5);
                auto wall=[&](double r,double h){
                    V uv=pit+dir*r;
                    return Vert{fr.project(surface(uv,-h)),uv+inward*(h*.68)};
                };
                for(int k=0;k<60;k++){
                    double r=5.*k;
                    Vert a=wall(r,0),b=wall(r+5,0),c=wall(r,13),d=wall(r+5,13);
                    V n=norm(cross(b.pos-a.pos,c.pos-a.pos));
                    fr.tri(a,b,c,4,empty,.54,1.,n);fr.tri(b,d,c,4,empty,.4,1.,n);
                }
            }
        }
        fr.mesh(4,x0,y0,x1,y1,7,contour,
                [&](double u,double v){return surface(V(u,v),0);},
                1.-.17*fly+.043*sprung);
        // Markers are indexed to the specific piece carrying each hour.
        for(int i=0;i<12;i++){
            double a=(30*i-10.4)*RAD;
            if(i==0 ? j!=9 : a<lo||a>=hi)continue;
            double when=4.838+.013*(i%3)+.015*(i%4);
            double size=S(when,when+.105)*(1.-smooth(.04,.47,fly));
            if(size<.015)continue;
            bool quarter=i%3==0;
            double r=(quarter?12.:9.2)*size;
            V point=pit+direction(a)*(250.-(1-size)*32.);
            V base=surface(point,4.5+1.5*size);
            shadow(base+V(3,4,1),1.5*r,.76*size);
            fr.ball(base,r*zoom*1.19,V(125,66,22),.005);
            fr.ball(base+V(0,0,2),r*zoom*1.105,gold,.07);
            fr.ball(base+V(0,0,5),r*zoom*.91,pearl,.14);
            double shine=P(4.918+.016*((i+3)%12),.038);
            fr.glint(base+V(-.29*r,-.35*r,4.),r*2.5,sun,.65*shine);
        }
    }
    // A spring-loaded escapement. A short overshoot after each tooth
    // makes the two groups of clicks distinct even at 30 frames per second.
    const double click[]={5.204,5.248,5.290,5.593,5.636};
    double teeth=0,impulse=0;
    for(double c:click){
        teeth+=S(c-.014,c+.014)+.087*P(c+.017,.014);
        impulse+=P(c,.021);
    }
    double show=S(4.859,5.016);
    if(show<=0)return;
    // The hands are turned metal with recessed blue-black enamel. Project
    // a plane at the arbor, then solve the ray/plane intersection per pixel
    // to keep the tiny bevels intact as the dial tilts.
    auto needle=[&](bool minute){
        double stretch=minute?1.+depart*.326:1.-S(5.544,5.721);
        double scale=show*stretch;
        if(scale<.01)return;
        double angle=(minute?50.+26.*teeth:-60.+2.16667*teeth)*RAD;
        angle+=(minute?.30:-.23)*(1.-show);
        double z=minute?25.:17.;
        V fwd=rz(V(0,-1),angle),across=rz(V(1,0),angle);
        V origin=world(V(0,0,z));
        V U=world(across*scale+V(0,0,z))-origin;
        V D=world(fwd*scale+V(0,0,z))-origin;
        double length=minute?228.:164.;
        V p=fr.project(origin),a=fr.project(origin-D*47.),b=fr.project(origin+D*length);
        int margin=ceil((35*scale+12)*fr.ss);
        int l=max(0,int(min(a.x,b.x))-margin),r=min(fr.W,int(max(a.x,b.x))+margin+1);
        int top=max(0,int(min(a.y,b.y))-margin),h=min(fr.H,int(max(a.y,b.y))+margin+1);
        auto sdf=[&](double v,double u){
            double x=fabs(v);
            // Hollow pomme on the minute hand, pierced lance on the hour.
            double stem=(minute?5.6:8.4)-(minute?2.4:3.7)*clamp01(u/length);
            double shank=max(x-stem,max(-u-26.,u-length*(minute?.697:.55)));
            double tip=(minute?.173:.31)*(length-u);
            if(minute){
                double radius=hypot(v,u-174.);
                double blade=max(x-tip,186.-u);
                shank=min({shank,blade,radius-16.4});
                shank=max(shank,9.5-radius);
            }else{
                double blade=max(max(x-tip,70.-u),x-.54*(u-65.));
                double opening=max(x-.31*(u-84.),x-.234*(139.-u));
                shank=min(shank,max(blade,-opening));
            }
            double pom=hypot(v,u+28.)-(minute?9.0:10.0);
            return max(min(shank,pom),-u-45.+39.*depart);
        };
        // The enamel casts a displaced penumbra on the pulp below.
        for(int pass=0;pass<2;pass++){
            double off=pass?0.:z*.23*fr.ss;
            for(int j=top;j<h;j++)for(int i=l;i<r;i++){
                double x=(i+.5-.67*off-fr.W*.5)/fr.ss;
                double y=(j+.5-off-fr.H*.5)/fr.ss;
                double dx=x*(1.-origin.z/1680.)-(origin.x-360.);
                double dy=y*(1.-origin.z/1680.)-(origin.y-480.);
                double A=U.x+x*U.z/1680.,B=D.x+x*D.z/1680.;
                double C=U.y+y*U.z/1680.,E=D.y+y*D.z/1680.;
                double inv=1./(A*E-B*C);
                double u=(A*dy-C*dx)*inv,v=(E*dx-B*dy)*inv;
                double d=sdf(v,u);
                if(d>6)continue;
                auto& px=fr.img[i+j*fr.W];
                double depth=origin.z+u*D.z+v*U.z;
                if(depth<px.depth)continue;
                if(!pass){
                    if(px.depth>-1000)px.set(px.rgb()*(1.-.56*smooth(5.,-1.,d)),px.depth);
                    continue;
                }
                double alpha=clamp01(.5-d*scale*zoom*fr.ss);
                if(!alpha)continue;
                double nx=sdf(v+.5,u)-sdf(v-.5,u),ny=sdf(v,u+.5)-sdf(v,u-.5);
                double light=dot(norm(across*nx+fwd*ny),V(-.7,-.72,0));
                double edge=.78+.33*light+.43*depart+.2*cos(4.*angle+.061*u);
                double gloss=pulse(u,25.+260.*S(4.91,5.39),12.);
                V metal=V(241,166,65)*edge+V(112,115,122)*(gloss+.65*pulse(light,.86,.12));
                V enamel=V(10,12,18)+V(27,32,39)*(pulse(v,-1.9,1.1)*(.47+gloss));
                V ink=mix(metal,enamel,smooth(-1.08-.43*depart,-2.68-.65*depart,d));
                double side=.87*pulse(d,-.58,.46);
                ink+=V(68,76,84)*(side*clamp01(.4+light)+.31*gloss);
                px.set(mix(px.rgb(),ink,alpha),depth+clamp01(-d*.5));
            }
        }
    };
    needle(false);needle(true);
    V hub=world(V(0,0,34));
    double r=(17.+.7*impulse)*show;
    shadow(hub+V(4,6,1),r*1.65,.74);
    fr.ball(hub,r*1.094,V(51,31,21));
    fr.ball(hub+V(0,0,3),r,gold,.08);
    fr.ball(hub+V(0,0,8),r*.729,pearl,.13);
    fr.glint(hub+V(-.26*r,-.32*r,8),r*2.5,sun,.79*P(5.056,.042)+.45*impulse);
}
