// Small software rasterizer for REWIND. +y is down, +z is toward the lens.
// The base unit is one pixel at the focal plane in the native 480 x 640 buffer.
#pragma once
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <algorithm>
#include <cstdint>
using namespace std;
constexpr int W=480, H=640;
constexpr double pi=3.14159265359, tau=2*pi;
double T;
double sat(double a){return clamp(a,0.,1.);}
double smooth(double a,double b,double t){double f=sat((t-a)/(b-a));return f*f*(3-2*f);}
double step(double a,double b){return smooth(a,b,T);}
double pulse(double center,double w){double s=(T-center)/w;return exp(-s*s);}
double sq(double v){return v*v;}
double ridge(double x){return 1/(1+x*x);}
double fract(double x){return x-floor(x);}
double rnd(int x,int y=0,int t=0){
    uint32_t h=x*0x8da6b343u ^ y*0xd8163841u ^ t*0xcb1ab31fu;
    h^=h>>16;h*=0x7feb352du;h^=h>>15;h*=0x846ca68bu;h^=h>>16;
    return h*(1./4294967296.);
}
struct V {
    double x=0,y=0,z=0;
    V operator+(V b)const{return {x+b.x,y+b.y,z+b.z};}
    V operator-(V b)const{return {x-b.x,y-b.y,z-b.z};}
    V operator*(double f)const{return {f*x,f*y,f*z};}
    V operator*(V b)const{return {x*b.x,y*b.y,z*b.z};}
    V operator/(double f)const{return *this*(1/f);}
    double dot(V b)const{return x*b.x+y*b.y+z*b.z;}
    V cross(V b)const{return {y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
    double len()const{return sqrt(dot(*this));}
    V unit()const{return *this/max(.000001,len());}
};
V mix(V a,V b,double r){return a+(b-a)*r;}
V polar(double a,double r,double z=0){return {r*cos(a),r*sin(a),z};}
struct X {
    V p{},u{1,0,0},v{0,1,0},w{0,0,1};
    V at(V a)const{return p+u*a.x+v*a.y+w*a.z;}
    X pos(V a)const{return {at(a),u,v,w};}
    X offset(double a=0,double b=0,double c=0)const{return pos({a,b,c});}
    X scale(double s)const{return {p,u*s,v*s,w*s};}
    X stretch(double a,double b,double c=1)const{return {p,u*a,v*b,w*c};}
    X rx(double a)const{return {p,u,v*cos(a)+w*sin(a),w*cos(a)-v*sin(a)};}
    X ry(double a)const{return {p,u*cos(a)-w*sin(a),v,w*cos(a)+u*sin(a)};}
    X rz(double a)const{return {p,u*cos(a)+v*sin(a),v*cos(a)-u*sin(a),w};}
};
enum Finish { INK, CASE, AZURE, STEEL, GOLD, DISC, BOARD, HOT, PEARL, RIBBON, LACQUER, ICE, EMBER, INDIGO, FOIL, TAPE, LIT, BELL, SILK, WALNUT, AQUA, BURGUNDY, SEED, SCORE, EBONY, CLOCKWORK, ALLOY, PRISM, SCALEMAIL, WASHI };
double marine=0; V emberCenter;
struct Mat {
    Finish type;
    double gain;
    V origin;
    double k,rotation,alpha=1;
    Mat(Finish f=CASE,double g=1,V uv={},double scale=1,double phase=0):type(f),gain(g),origin(uv),k(scale),rotation(phase){}
};
Mat glass(Mat m,double a){m.alpha=sat(a);return m;}
Mat lit(V color,double k=1){return Mat(LIT,k,color);}
const V cyan{68,229,255},violet{136,102,255},cream{255,210,125},warm{255,73,12};
struct Paint {
    V n;
    Mat m;
    double light,env,shine,side;
    Paint(V normal,Mat mat):n(normal),m(mat){
        if(n.z<0)n=n*-1;
        light=sat(n.dot({-.44,-.72,.54}));
        side=1-abs(n.z);
        env=.65*n.x-.85*n.y;
        shine=ridge((env-.29)*18)+.5*ridge((env+.5)*35);
    }
    V shade(V P,V local)const{
        double x=local.x-m.origin.x, y=local.y-m.origin.y;
        // Pixel-sized material maps stay locked to the mesh.
        int u=floor(x*m.k),v=floor(y*m.k);
        double a=rnd(u,v), b=rnd(floor(u/5.),floor(v/5.));
        double grime=(a-.5)*.16+(b-.5)*.1;
        double wear=a>.986?rnd(v,u)*.7:0;
        double f=env+.0024*P.x-.0014*P.y+.095*sin(2*T);
        double line=ridge(14*(f+.14))+.6*ridge(34*(f-.38));
        double refl=.58*line+.41*shine;
        double ld=.28+light*.86+.19*side;
        V C;
        switch(m.type){
        #include "finishes.inc"
        case INK: C={4,5,12};break;
        case CASE: C=V{12,13,37}*ld+V{32,36,62}*(refl+.1*side+wear);break;
        case BOARD:
        case AZURE: {
            double da=abs(fract((u+v*.035)/10.)-.5);
            double wire=(da<.11 && fract((v+int(u/10)*17)/48.)>.22);
            double chip=int(floor((v+5)/14.))%3==0 && b>.44;
            double traces=wire*.18+chip*.17+(.1+.28*b)*b;
            V base=m.type==AZURE?V{15,30,153}:V{8,15,78};
            C=base*(ld+traces+.14*sin(.21*v))+V{52,100,165}*(refl*1.6+traces*.4+wear+.33*side)
                +V{28,12,73}*(.5+.5*cos(3.8*f+.065*v));
            if(m.type==BOARD)C=C*.67;
            break;}
        case STEEL: C=V{100,112,152}*(ld+.23*sin(9*f))+V{162,159,165}*(refl+wear+.15);break;
        case GOLD: C=V{214,143,51}*(ld+.19*sin(7*f))+V{145,164,146}*(refl+wear+.04);break;
        case PEARL: C=V{193,212,240}*(.4+ld*.55)+V{98,90,84}*(refl+wear);break;
        case RIBBON: {
            double h=fract(x/4.);
            C=V{26,31,92}*ld+V{83,84,134}*((h<.55?.68:.08)*ld+refl)+V{53,46,81}*side;break;}
        case HOT: C=V{255,54,3}+V{325,154,52}*m.gain;break;
        case LACQUER: C=V{164,32,2}*ld+V{255,115,13}*(refl+.2);break;
        case LIT: return m.origin*m.gain*(1+.32*grime);
        case ICE: case INDIGO: case EMBER: {
            double grid=fract((u+v*.13)/14.);
            double line=(grid<.071 || fract((v-u*.4)/18.)<.06);
            double pad=rnd(int(floor((u+1)/6.)),int(floor((v-1)/13.)));
            double chip=(pad>.72 && fract(u/6.)<.66 && fract(v/13.)<.82);
            double traces=(line*.13+chip*.14+.1*b);
            double fleck=pow(.5+.5*cos(12*f+.032*v),3);
            V c=m.type==ICE?V{8,123,195}:(m.type==INDIGO?V{37,27,119}:V{255,55,5});
            V hi=m.type==ICE?V{93,217,227}:(m.type==INDIGO?V{98,105,249}:V{252,139,31});
            C=c*(.74*ld+.19+traces)+hi*(traces+.12*fleck+.24*side+.58*refl+.72*wear);
            C=C+V{135,180,223}*(.26*shine+.52*ridge(64*(f-.11)));
            break;}
        case FOIL: {
            double z=14*f+.024*y-.006*x+.15*sin(T*5);
            double stripe=fract((v+u*.07)/4.)<.23;
            V pr{.5+.5*cos(z),.55+.39*cos(z+2.3),.82+.18*cos(z+4.6)};
            C=mix({165,172,193},pr*236,.69)*(.34+.6*ld+.35*refl+.05*stripe+.3*wear)
                +V{130,155,156}*(.5*shine+ridge(18*(f+.23)));
            break;}
        case TAPE: {
            double l=ridge(15*(env+.17+.14*cos(P.y*.037+T*3)))+.33*ridge(9*(env-.38));
            C=V{17,16,46}*(ld+.36)+V{109,156,248}*(.16*ld+.38*shine+.78*l+wear*.31)+V{142,37,20}*(.34*side);
            break;}
        case SILK: case BELL: {
            double a=atan2(P.z,P.x), t=marine;
            double p=m.rotation*2.4+.037*P.y+env*3.4+1.7*T;
            double h=.5+.5*sin(p);
            V blue=mix({46,39,139},{14,170,204},sat(.55+.54*sin(m.rotation*2.1+.015*P.y+1.8)));
            V base=mix(blue,{193,142,214},.36*h);
            V accent=mix({82,204,255},{238,165,248},sat(.55+.64*sin(p+3)));
            double glaze=ridge(14*(env+.0019*P.x+.2*sin(2.9*T)-.24))+.56*shine;
            double threads=cos(63*a+sin(P.y*.14+T));
            C=base*(.45*ld+.25+.053*threads+.22*side)+accent*(.3*refl+.13*h+.50*glaze+.38*wear);
            if(m.type==SILK) C=C*.72+accent*(.22+.33*h+.49*side);
            else C=C+V{20,70,104}*((.1+.29*side)*t);
            break;}
        case DISC: {
            double r=sqrt(x*x+y*y)*m.k,angle=atan2(y,x)+m.rotation+.42*f+.26*sin(T*2.8);
            double spectral=3*angle+r*.015+.15;
            double bands=.5+.5*cos(4*angle);
            V prism={.43+.35*cos(spectral+.4),.51+.36*cos(spectral-2.2),.85+.14*cos(spectral+1.5)};
            V silver=mix({152,164,185},prism*260,.40+.58*bands);
            double glint=ridge(5.5*sin(angle*2+.45))+.54*ridge(12*sin(angle*3-1.43));
            double groove=fract(r*.172)<.13?-.20:0;
            double scratch=(fract(r*.27)<.085 && cos(angle*7+r*.028)>.25)?.4:0;
            double scuff=.045*cos(3.1*r)+.05*sin(1.3*r)+groove+scratch;
            C=silver*(.16+.38*ld+.12*refl+.32*bands+scuff)+
              V{134,123,97}*(glint+.20*shine+wear)+V{25,15,16};
            break;}
        }
        return C*((m.type==HOT?.48+.52*m.gain:m.gain)*(1+grime));
    }
};
V pixels[H][W],blurA[H][W],blurB[H][W];
double depth[H][W];
double lens=1320;
V project(V a){double q=lens/(lens-a.z);return {W/2+a.x*q,H/2+a.y*q,a.z};}
struct Gleam{V pt,color;double size,spike;};
vector<Gleam> glints;
void gleam(V pt,V color,double size,double spike=0){glints.push_back({project(pt),color,size,spike});}
void tri(X x,V a,V b,V c,Mat mat){
    V A=x.at(a),B=x.at(b),C=x.at(c);
    Paint p((B-A).cross(C-A).unit(),mat);
    V o=project(A),e=project(B),g=project(C);
    int xl=max(0,(int)floor(min({o.x,e.x,g.x}))),xr=min(W-1,(int)ceil(max({o.x,e.x,g.x})));
    int yl=max(0,(int)floor(min({o.y,e.y,g.y}))),yr=min(H-1,(int)ceil(max({o.y,e.y,g.y})));
    e=e-o;g=g-o;
    double det=e.x*g.y-g.x*e.y;
    if(abs(det)<1.e-5)return;
    for(int j=yl;j<=yr;j++)for(int i=xl;i<=xr;i++){
        double dx=i+.5-o.x,dy=j+.5-o.y;
        double h=(g.y*dx-g.x*dy)/det,k=(e.x*dy-e.y*dx)/det;
        if(h<-.000001 || k<-.000001 || h+k>1.000001)continue;
        double z=o.z+h*e.z+k*g.z;
        if(z<=depth[j][i])continue;
        depth[j][i]=z;
        V c1=p.shade(A+(B-A)*h+(C-A)*k,a+(b-a)*h+(c-a)*k);
        double opacity=mat.alpha;
        if(marine>0 && mat.type==BELL){
            double proximity=ridge(sq((i-emberCenter.x)/40.)+sq((j-emberCenter.y)/40.));
            opacity*=1-.76*marine*proximity;
        }
        pixels[j][i]=mix(pixels[j][i],c1,opacity);
    }
}
void quad(X x,V a,V b,V c,V d,Mat m){tri(x,a,b,c,m);tri(x,a,c,d,m);}
using Poly=vector<V>;
void facet(X x,const Poly& pts,Mat m){
    for(size_t i=1;i+1<pts.size();i++)tri(x,pts[0],pts[i],pts[i+1],m);
}
// Convex pieces with a bevel, a solid back and optional peaked faces.
void shard(X x,const Poly& pts,double d,Mat front,Mat edge=STEEL,Mat back=BOARD,double bevel=1.,double peak=0){
    V mid{};
    for(auto a:pts)mid=mid+a;
    mid=mid/pts.size();
    V l{0,0,d},lip{0,0,min(.6*d,bevel)};
    for(size_t j=0;j<pts.size();j++){
        auto a=pts[j],b=pts[(j+1)%pts.size()];
        V u=a+(mid-a).unit()*bevel,v=b+(mid-b).unit()*bevel;
        tri(x,mid+V{0,0,peak},u,v,front);
        quad(x,u,v,b-lip,a-lip,edge);
        quad(x,a-lip,b-lip,b-l,a-l,Mat(edge.type,edge.gain*.54));
        tri(x,mid-l,b-l,a-l,back);
    }
}
Poly box(double w,double h,double r=0){
    double a=w/2,b=h/2;
    if(r<=0)return {{-a,-b},{a,-b},{a,b},{-a,b}};
    return {{-a+r,-b},{a-r,-b},{a,-b+r},{a,b-r},{a-r,b},{-a+r,b},{-a,b-r},{-a,-b+r}};
}
void block(X x,double w,double h,double d,Mat m,Mat edge=STEEL,double b=1,double corner=0){
    shard(x,box(w,h,corner),d,m,edge,CASE,b);
}
Poly ngon(double r,int n,double a=0){
    Poly p;for(int j=0;j<n;j++)p.push_back(polar(a+tau*j/n,r));return p;
}
void ring(X x,double inner,double outer,Mat m,int n=32,double dz=0,double angle=0,double span=tau){
    for(int i=0;i<n;i++){
        double a=angle+i*span/n,b=angle+(i+1)*span/n;
        quad(x,polar(a,inner),polar(b,inner),polar(b,outer,dz),polar(a,outer,dz),m);
    }
}
void wire(X x,V a,V b,double r,Mat m,double r2=-1){
    if(r2<0)r2=r;
    V axis=(b-a).unit(),n=axis.cross({0,0,1}).unit(),j=axis.cross(n);
    for(int i=0;i<5;i++){
        auto w=[&](int k){return n*cos(tau*k/5)+j*sin(tau*k/5);};
        quad(x,a+w(i)*r,a+w(i+1)*r,b+w(i+1)*r2,b+w(i)*r2,m);
    }
}
void initFrame(int frame){
    T=frame/30.;
    glints.clear();
    for(int j=0;j<H;j++)for(int i=0;i<W;i++){pixels[j][i]={};depth[j][i]=-1e7;}
}
void render(int frame){
    for(auto [pt,col,r,s]:glints){
        int xx=int(pt.x), yy=int(pt.y);
        if(xx<0||yy<0||xx>=W||yy>=H||depth[yy][xx]>pt.z+6)continue;
        int w=ceil(5*r+30*s);
        for(int j=max(0,yy-w);j<=min(H-1,yy+w);j++)
        for(int i=max(0,xx-w);i<=min(W-1,xx+w);i++){
            double dx=i+.5-pt.x,dy=j+.5-pt.y;
            double f=ridge((dx*dx+dy*dy)/sq(r));
            if(s>0)f+=s*(ridge(dy*1.7)*ridge(dx/(r*3))+ridge(dx*1.7)*ridge(dy/(r*2)));
            pixels[j][i]=pixels[j][i]+col*f;
        }
    }
    // Two separable bloom passes. Preserve the discrete shapes of bright pixels.
    for(int y=0;y<H;y++)for(int x=0;x<W;x++){
        V a=pixels[y][x];blurA[y][x]=a*(.105+.52*sat((max({a.x,a.y,a.z})-102)/155.));
    }
    for(int r:{2,3,9,10}){
        for(int y=0;y<H;y++){
            V sum{};
            for(int x=-r;x<W;x++){
                if(x+r<W)sum=sum+blurA[y][x+r];
                if(x-r-1>=0)sum=sum-blurA[y][x-r-1];
                if(x>=0)blurB[y][x]=sum/(2*r+1);
            }
        }
        for(int x=0;x<W;x++){
            V sum{};
            for(int y=-r;y<H;y++){
                if(y+r<H)sum=sum+blurB[y+r][x];
                if(y-r-1>=0)sum=sum-blurB[y-r-1][x];
                if(y>=0){
                    blurA[y][x]=sum/(2*r+1);
                    if(r==3 || r==10)pixels[y][x]=pixels[y][x]+blurA[y][x]*(r==3?.205:.20);
                }
            }
        }
    }
    static unsigned char out[H][W][3];
    for(int y=0;y<H;y++)for(int x=0;x<W;x++){
        V c=pixels[y][x];
        double d=((x^y)&1?1:-1)*2.45+(rnd(x,y,frame)-.5)*11;
        double k=.12+.88*sat((c.x+c.y+c.z)*.013);
        auto q=[&](double z){return (unsigned char)clamp(round((z*(1-.031*(y%2))+k*d)*.25)*4,0.,255.);};
        out[y][x][0]=q(c.x);out[y][x][1]=q(c.y);out[y][x][2]=q(c.z);
    }
    fwrite(out,1,sizeof(out),stdout);
}
