// Small software rasterizer for REWIND. +y is down, +z is toward the lens.
// The base unit is one pixel at the focal plane in the original 480 x 640 staging grid.
#pragma once
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <algorithm>
#include <cstdint>
using namespace std;
constexpr int W=360, H=480;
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
// 128-square wrapping maps. Filtered macro wear and point sampled fine grain.
double noise(double x,double y,int seed=0){
    int u=floor(x),v=floor(y);
    x-=u;y-=v;x*=x*(3-2*x);y*=y*(3-2*y);
    auto tex=[&](int a,int b){return rnd(a&127,b&127,seed);};
    return ((1-x)*tex(u,v)+x*tex(u+1,v))*(1-y)+((1-x)*tex(u,v+1)+x*tex(u+1,v+1))*y;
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
enum Finish {
    INK,CASE,STEEL,PEARL,LACQUER,EMBER,FOIL,TAPE,LIT,BELL,SILK,NYLON,RESIN,
    ALLOY,CERAMIC,SMOKE,BOARD,EBONY,CHROMIUM,MYLAR,COBALT,COIL,ETCH
};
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
const V cyan{146,185,186},violet{132,153,164},cream{238,220,191},warm{242,110,50};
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
        double f=env+.0024*P.x-.0014*P.y+.065*sin(2*T);
        double line=ridge(14*(f+.14))+.6*ridge(34*(f-.38));
        double refl=.58*line+.41*shine;
        double ld=.28+light*.86+.19*side;
        V C;
        switch(m.type){
        #include "finishes.inc"
        #include "marine.inc"
        }
        return C*(m.gain*(1+grime));
    }
};
V pixels[H][W],blurA[H][W],blurB[H][W];
double depth[H][W];
double lens=1320; constexpr double pixelScale=W/480.;
double jx=0,jy=0;
V project(V a){double q=pixelScale*lens/(lens-a.z);return {W/2+a.x*q+jx,H/2+a.y*q+jy,a.z};}
struct Gleam{V pt,color;double size,spike;};
vector<Gleam> glints;
void gleam(V pt,V color,double size,double spike=0){glints.push_back({project(pt),color,pixelScale*size,spike});}
void tri(X x,V a,V b,V c,Mat mat){
    V A=x.at(a),B=x.at(b),C=x.at(c);
    Paint p((B-A).cross(C-A).unit(),mat);
    // A soft off-axis fill evaluated at the vertices, with hard facet normals.
    // Retain the original black sky outside the part. Emissive details bypass it.
    auto diffuse=[&](V pos){
        if(mat.type==LIT||mat.type==EMBER)return 1.;
        V w=V{-284.,-261.,399.}-pos;
        return .833+.213*sat(p.n.dot(w.unit()))+.043*sat(1.-w.len()/702.);
    };
    double la=diffuse(A),lb=diffuse(B),lc=diffuse(C);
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
        c1=c1*(la+(lb-la)*h+(lc-la)*k);
        double opacity=mat.alpha;
        if(marine>0 && mat.type==BELL){
            double proximity=ridge(sq((i-emberCenter.x)/30.)+sq((j-emberCenter.y)/30.));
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
    glints.clear(); marine=0;
    for(int j=0;j<H;j++)for(int i=0;i<W;i++){pixels[j][i]={};depth[j][i]=-1e7;}
}
#include "video.inc"
