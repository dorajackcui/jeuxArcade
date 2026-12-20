#include "raster.h"
// REWIND • tape mechanism / tangram. One scene unit per 480x640 pixel at z=0.
constexpr double U=55, rad=pi/180;
const V silver{186,217,248}, ember{255,109,21}, deep{31,38,112};
double lerp(double a,double b,double u){return a+(b-a)*u;}
V rot(V a,double b){return X{}.rz(b).at(a);}
void mark(X x,V a,V b,double w,Mat m){
    V n=V{a.y-b.y,b.x-a.x,0}.unit()*(.5*w);
    quad(x,a-n,b-n,b+n,a+n,m);
}
void screw(X x,double size=1){
    x=x.scale(size);
    ring(x,0,4,CASE,10); ring(x.offset(0,0,.1),0,3,STEEL,8,.3);
    facet(x.offset(0,0,.55).rz(.7),box(4.2,1.3),INK);
}
void diamond(X x,double r,Mat m){
    facet(x,ngon(r,4),m);
}
void light(X x,double radius,double gain,V c=ember,double spike=0){
    ring(x,0,radius*1.45,LACQUER,10,.4);
    ring(x.offset(0,0,.51),0,radius,lit(c,1+gain),10);
    gleam(x.at({0,0,1}),c*gain,radius*2,spike);
}
void spool(X x,double theta,double power,double eye=0){
    shard(x,ngon(36,24),4,CASE,STEEL,INK,1);
    ring(x.offset(0,0,.3),32,35.5,FOIL,24,1.9);
    ring(x.offset(0,0,.7),23,32,INK,28,1.2);
    for(int i=0;i<4;i++)ring(x.offset(0,0,2),25.5+i*1.9,26+i*1.9,Mat(STEEL,.39),30,.3,.32*i,4.4);
    ring(x.offset(0,0,2.2),21,24,STEEL,24,1.8);
    X wheel=x.rz(theta).offset(0,0,3.2);
    ring(wheel,9,21.5,Mat(PEARL,.85),18,.34);
    for(int j=0;j<6;j++){
        X n=wheel.rz(j*pi/3);
        facet(n.offset(16.8,0,.5),box(6,7,1),CASE);
        facet(n.offset(11.3,0,.55),box(5.5,3.8),STEEL);
        if(j%2==0)facet(n.offset(27,0,.56),box(4,1.9),PEARL);
    }
    ring(wheel.offset(0,0,1),0,11,LACQUER,12,.3);
    ring(wheel.offset(0,0,1.5),0,8.8,INK,12);
    if(power>.001) light(x.offset(0,0,5.2),7,power,ember,.35*power);
    if(eye>.001){
        X a=x.offset(0,0,7).scale(eye);
        ring(a,0,23,Mat(EMBER,1.07),20);
        ring(a.offset(0,0,.25),15,16.5,lit(cream),20);
        ring(a.offset(-3,0,.6),0,13,INK,16);
        ring(a.offset(-8,-5,1),0,4.8,lit({236,251,255}),9);
        ring(a.offset(4,5,1),0,1.9,PEARL,6);
        gleam(a.at({-9,-5,1.3}),silver*.69,3,.58);
    }
}
// Magnetic ribbon. Preserve the two edges while rotating each cross-section.
template<class Path> void tape(X x,Path f,int count,double width,double twist,double phase,double gloss=1,bool silk=false){
    V prev{},prevw{},prevR{},prevL{};
    for(int i=0;i<=count;i++){
        double t=double(i)/count; V p=f(t),u=(f(t+.001)-f(t-.001)).unit();
        double a=phase+t*twist+.69*sin(8*t+phase-2.6*T);
        V side=u.cross({0,0,1}).unit();
        double r=.5*width*(silk?(.24+.77*sin(pi*pow(t,.76))):1-.19*t);
        V w=(side*cos(a)+u.cross(side)*sin(a))*r;
        V L=p-w,R=p+w;
        if(i){
            Mat band=silk?Mat(SILK,.91*gloss,{},1,phase):Mat(TAPE,gloss);
            quad(x,prevL,prevR,R,L,band);
            double strip=min(.39,1.36/max(1.,r));
            V metal=mix({87,115,209},{141,230,247},.5+.5*sin(a+2*T));
            quad(x,prevL,prevL+prevw*strip,L+w*strip,L,lit(metal,(.45+.49*sq(sin(a)))*gloss));
            quad(x,prevR,prevR-prevw*strip*.66,R-w*strip*.66,R,lit({191,151,255},(.32+.5*sq(cos(a)))*gloss));
            if(!silk && (i==count || i%19==0))quad(x,p-w,p+w,p+w-u*1.7,p-w-u*1.7,GOLD);
        }
        prev=p;prevw=w;prevL=L;prevR=R;
    }
}
const Poly units[]={
    {{-2,-2},{2,-2},{0,0}},{{2,-2},{2,2},{0,0}},
    {{-2,0},{0,2},{-2,2}},{{0,0},{1,1},{-1,1}},
    {{-2,-2},{-1,-1},{-2,0}},{{-2,0},{-1,-1},{0,0},{-1,1}},
    {{-1,1},{1,1},{2,2},{0,2}}};
const Finish paint[]={ICE,FOIL,INDIGO,EMBER,PEARL,CASE,STEEL};
V centroid(int n){V c{};for(V p:units[n]) c=c+p;return c/units[n].size();}
void tile(X x,int n,double flash,double watch){
    Poly pts;
    for(V p:units[n])pts.push_back((p-centroid(n))*(U*.985));
    shard(x,pts,11,Mat(paint[n],n==6?.76:1),n==3?GOLD:STEEL,INDIGO,2);
    X front=x.offset(0,0,.4);
    for(int j=0;j<(int)pts.size();j++){
        V a=pts[j]*.885,b=pts[(j+1)%pts.size()]*.885;
        mark(front,a,b,1.55,Mat(n==4?AZURE:CASE,.9));
        mark(front,mix(a,b,.04)*.96,mix(a,b,.66)*.96,1.1,Mat(n==3?GOLD:PEARL,.94));
        if(n==0 || n==1 || n==2) screw(front.pos(a*.86),.84);
    }
    if(n==0 || n==1){
        X ui=front.rz(n==1?pi/2:0);
        for(int k=0;k<19;k++){
            double y=(k%6==0)?9:4;
            facet(ui.offset(k*6-54,-24+y*.5,.16),box(2,y),Mat(BOARD,.94));
        }
        // Transparent shell: offset conductors and embedded plastic ribs.
        for(int s:{-1,1}){
            X flank=ui.stretch(s,1);
            for(int k=0;k<3;k++){
                double b=10+7*k;
                V a={b,34-b,1},e={b,9-b*.57,1},f={b+16,-7-b*.57,1};
                Mat m=n==0?Mat(PEARL,.87):Mat(INDIGO,.81);
                mark(flank,a,e,1.5,m);mark(flank,e,f,1.5,m);
                ring(flank.pos(a),0,2,m,8);
            }
        }
        for(int k=-2;k<=2;k++)facet(ui.offset(0,16+k*4,.2),box(5,2),PEARL);
        if(n==1)gleam(ui.at({59,-26,1}),silver*flash,5,flash);
    }
    if(n==2){
        for(int j=0;j<6;j++){
            X c=front.offset(-24+j*9,21,.45);
            facet(c,box(4.8,10),GOLD);
            mark(c,{0,-4,0},{0,-9.-j,0},1.2,ICE);
        }
        block(front.offset(-6,0,2),25,12,2,CASE,STEEL,.65);
        for(int k=-2;k<=2;k++)facet(front.offset(k*4-6,0,2.1),box(2,7),STEEL);
    }
    if(n==4){
        for(int k=0;k<9;k++)
            facet(front.offset(-10+k*2.6,0,.2),box(k%3==0?2.2:1.2,40-2.8*k),CASE);
        facet(front.offset(-8,25,.5),box(8,3),EMBER);
    }
    if(n==3){
        facet(front.offset(0,3,.2),{{-11,5},{0,-7},{11,5}},GOLD);
        facet(front.offset(0,4,.4),{{-11,7},{0,-5},{11,7}},EMBER);
        for(int i=0;i<4;i++)facet(front.offset(0,-11-4*i,.2),box(16-3*i,2),Mat(LACQUER,.8));
    }
    if(n==5){
        spool(front.offset(0,0,2),-.75*T-4.3*step(1.77,2.27)-7.4*step(2.44,3.45)-6*step(4.43,5.45),.095+.65*flash,watch);
        double l=1-step(1.99,2.37);
        if(l>.01)tape(x,[&](double t){
            double h=t*l;return V{-30+6*h+15*sin(5.8*h),-10+105*h,3+9*sin(6*h+T)*h};
        },21,8,6.1*l,T*.7);
    }
    if(n==6){
        for(int k=0;k<8;k++){
            X q=front.offset(11*k-39,0,1);
            block(q,8,23,1,CASE,STEEL,.7);
            facet(q.offset(0,0,.1),box(5,16),GOLD);
            facet(q.offset(-1,-4,.25),box(1.8,7.5),PEARL);
        }
    }
}
void player(X x,double u,double hit){
    // Retracting chassis, controls and the tape path between the reels.
    if(u<.02)return;
    X c=x.offset(0,0,-10).scale(u);
    block(c,226,226,19,BOARD,ICE,3,10);
    for(int i=0;i<5;i++){
        X k=c.offset(-74+i*35,-115,-2);
        block(k,29,i==0?18:12,13,i==0?EMBER:STEEL,PEARL,2,3);
        for(int j=-2;j<3;j++)facet(k.offset(4.6*j,0,.3),box(2,6),CASE);
    }
    for(int j=0;j<3;j++)block(c.offset(114,34*j-65,1),8,27,12,j==0?EMBER:CASE,STEEL,1,2);
    X a=x.offset(0,0,1).scale(u);
    block(a,186,80,1,CASE,STEEL,2,13);
    block(a.offset(0,0,1),181,75,1,BOARD,CASE,.9,12);
    for(int s:{-1,1}){
        X t=a.stretch(s,1);
        ring(t.offset(55,0,2),0,36,INK,32);
        for(int j:{-1,1})mark(t,{0,31.*j,3},{51,31.*j,3},2,STEEL);
        screw(t.offset(82,29,2),.8);
        screw(t.offset(82,-29,2),.8);
    }
    block(a.offset(0,0,3),41,29,1,ICE,STEEL,1,4);
    facet(a.offset(0,0,3.1),box(36,23,3),CASE);
    for(int j=-3;j<=3;j++)facet(a.offset(j*4.,-5,3.4),box(1,j%3==0?8:4),PEARL);
    facet(a.offset(-10+22*u-7*hit,2,3.4),box(2,13),EMBER);
    if(u>.8)spool(x.offset(55,0,3).scale((u-.8)*5),-T*12,.0);
    X top=a.offset(0,-69,3);
    block(top,161,26,1,Mat(ICE,.83),PEARL,1.1,4);
    for(int j=0;j<16;j++)facet(top.offset(-66+j*5.5,0,.2).rz(-.48),box(2.6,15),CASE);
    facet(top.offset(47,0,.2),box(50,13,2),CASE);
    for(int j=0;j<2;j++){
        X pos=top.offset(31+j*10,0,.6);facet(pos,{{-4,0},{4,-4},{4,4}},PEARL);
    }
    light(top.offset(62,0,1),3,1.17+.46*hit,ember,hit);
    for(int s:{-1,1})for(int j:{-1,1})screw(a.offset(98*s,97*j,.3));
}
struct Pose{V p;double z=0,y=0,x=0;};
Pose tween(Pose a,Pose b,double f,double id,double spin=0){
    double l=sin(pi*f),d=remainder(b.z-a.z,tau);
    V h=V{.34*sin(id*6.7),.32*cos(id*3.6),.82*cos(id*7.98)}*l;
    return {mix(a.p,b.p,f)+h,a.z+(d+spin)*f,lerp(a.y,b.y,f)+l*1.33*cos(id*2.1+.6),lerp(a.x,b.x,f)+.71*l*sin(id*3.5)};
}
Pose layout(int i){
    V p=centroid(i);
    Pose home{p},apart[]={
        {{-.06,-2.32,.4},.061,.23,-.25},
        {{2.19,.13,-.44},.08,-.28,.13},
        {{-1.91,1.7,.1},-.155,.4,.25},
        {{.48,.88,.5},.12,-.34,-.15},
        {{-2.48,-1.24,0},-.16,.33,-.42},
        {{-1.01,-.12,.16},-.24,.09,.10},
        {{.79,2.53,-.12},.19,-.15,.32}};
    Pose a=apart[i];
    a.p=a.p+V{.086*sin(T*2+i*6),.108*cos(T*1.9+i*2),.23*sin(T+i)};
    a.y+=.15*sin(T*3+i*.9);a.x+=.11*cos(T*2.+i);a.z+=.065*sin(1.6*T+i*2);
    double delay=.039*sin(1.97*i);
    Pose arrow;
    double ang=i<2?-.75*pi:.25*pi;
    arrow={rot(p,ang)+V{i<2?3.05:-.17,0,0},ang};
    double strike=pulse(i<2?3.245:3.134,.061);
    arrow.p.x-=.19*strike; arrow.p.z+=.37*strike;
    Pose fish[]={
      {{0,-.52,-.435},pi,0,.67},{{0,.52,-.412},-.5*pi,0,-.67},
      {{.17,-1.,-1.18},-1.29,.15,-.14},
      {{2.55,-.63,-.16},2.08},{{2.55,.63,-.16},-.51},
      {{-1.49,-.128,.145},.01,-.06,0},
      {{.12,1.32,-1.24},.19,.2,-.09}
    };
    Pose b=fish[i];
    if(i==3||i==4){
        double w=.96*sin(14.2*(T-3.66));
        double s=i==3?-1.:1.;
        b.y=w; b.p.x-=.8*(1-cos(w)); b.p.z-=1.02*sin(w);
        b.z+=s*.14*cos(14.2*T);
    }
    if(i==2||i==6)b.x+=.19*sin(T*11);
    double f=step(2.137+delay,2.515+delay);
    if(T<2.69)return tween(a,home,f,i+.25);
    if(T<3.24)return tween(home,arrow,step(2.82+delay*.4,3.082+delay*.3),i+.5);
    if(T<4.19)return tween(arrow,b,step(3.32+delay*.55,3.63+delay*.38),i-.45);
    // Rotate the fish into a diamond, then pleat each tile along its own axis.
    double fold=step(4.998+delay*.4,5.245+delay*.25);
    Pose kite{rot(p,.25*pi),.25*pi};
    if(T<4.94)return tween(b,kite,step(4.423+delay*.7,4.749+delay*.7),i+.32);
    double h=(i%2?-1:1)*1.37;
    Pose pleat{{.16*cos(2*i),-.38+.41*sin(i*3.31),.38*sin(i*2.38)},i==0?pi/2:(i==1?0:pi*.25),h,.09};
    return tween(kite,pleat,fold,i);
}
void bubble(X x,double birth,double sz,double seed){
    double age=(T-birth);
    if(age<0 || age>.64)return;
    double r=sz*smooth(0,.1,age)*(1-smooth(.43,.62,age));
    if(r<.4)return;
    X b=x.offset(-145-55*age-17*sin(age*7+seed),-8-197*age,14);
    ring(b,0,r,Mat(BOARD,.58),10,0);
    ring(b,.8*r,r,Mat(FOIL,1.28),10,1.);
    ring(b.offset(0,0,.55),.53*r,.81*r,lit(cyan),3,1.,3.52,1.15);
    gleam(b.at({-.43*r,-.48*r,2}),silver*.81,2,.18);
}
void kitestring(X x,double u,double tight){
    if(u<.01)return;
    double wind=1-tight;
    auto tail=[&](double s){
        double t=s*u;
        return V{(45*sin(6.7*t-3*T+14)*sin(t*pi*.73)+15*t)*wind,149-87*tight+(118+25*tight)*t,5+32*t*wind*cos(8*t-T)};
    };
    tape(x,tail,22,10,4*wind,T*.5);
    for(int i=0;i<2;i++){
        double t=.30+.38*i;
        if(u<t)continue;
        X k=x.pos(tail(t/u)).rz(.34*sin(i+T*7)).scale(wind);
        for(int s:{-1,1})shard(k.stretch(s,1),{{0,0},{14,-7},{14,7}},3,i==1?ICE:EMBER,PEARL,CASE,.8,2);
    }
}
void puzzle(){
    double f=step(1.95,2.53),hit=pulse(2.52,.093),lock=step(2.396,2.55)*(1-step(2.79,2.96));
    double rw=step(2.82,3.08),fish=step(3.32,3.63),kite=step(4.429,4.756),fold=step(5.002,5.245);
    double swim=sin(12.8*T)*(fish-kite);
    double blink=pulse(3.104,.05)+pulse(3.26,.056);
    double size=.845+.065*step(0,2.13)+.28*f+.10*hit-.20*rw+.06*blink+.079*fish-.115*kite+.05*fold;
    double roll=.065*sin(2.8*T)*(1-rw)+.048*swim+(.165+.124*sin(9*T))*kite*(1-fold)+.145*fold;
    double pitch=.153*sin(2.7*T)*(1-rw)+.05*swim;
    double yaw=-.159*cos(2*T)*(1-rw)+.14*swim+(.54+.21*cos(T*9))*kite*(1-fold);
    X root=X{}.offset(-13*(fish-kite)+3*swim,2-6*swim-51*kite-9*fold+5*cos(3*T),0).rz(roll).ry(yaw).rx(pitch).scale(size);
    double shine=hit+blink+.5*pulse(1.81,.1)+.45*pulse(4.79,.17);
    for(int i=0;i<7;i++){
        Pose a=layout(i);
        X tileX=root.pos(a.p*U).rx(a.x).ry(a.y).rz(a.z);
        tile(tileX,i,shine,step(3.45,3.65)*(1-step(4.43,4.64)));
    }
    player(root,lock,hit);
    if(fish>0 && kite<.95){
        bubble(root,3.848,11,0);bubble(root,4.036,7.2,1.2);
        bubble(root,4.16,4.5,2.5);
        double g=step(3.55,3.75)*(1-step(4.36,4.56));
        X wing=root.offset(5,2,9).rz(-.07+.12*swim).scale(g);
        shard(wing,{{-38,0},{17,-16},{46,-12},{28,14},{6,21}},5,INDIGO,FOIL,CASE,1.35,4);
        for(int j=-2;j<3;j++)mark(wing,{-27,1,3},{24.,6.*j,5},1.8,ICE);
    }
    if(kite>.1){
        double v=step(4.59,4.76)*(1-step(5.03,5.24));
        X k=root.offset(0,0,13);
        for(int i:{-1,1}){
            V a{0,146.*i*v,0}, b{144.*i*v,0,0};
            wire(k,{},a,2.4,FOIL);wire(k,{},b,2.4,STEEL);
            ring(k.pos(b),0,3*v,GOLD,8);
        }
        diamond(k.offset(0,0,2),v*12,EMBER);
        kitestring(root,step(4.53,4.87),fold);
    }
}
#include "ocean.h"
int main(int argc,char**argv){
    for(int i=0;i<(argc==1?300:argc-1);++i){
        int frame=argc==1?i:atoi(argv[i+1]);
        initFrame(frame);
        if(T<5.24)puzzle();else if(T<9.91) jelly();
        render(frame);
    }
}
