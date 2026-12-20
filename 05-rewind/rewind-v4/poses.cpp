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
using Poly=vector<V>;
constexpr double U=55, rad=pi/180;
const V silver{187,202,202}, ember{227,110,44}, deep{28,45,53};
double lerp(double a,double b,double u){return a+(b-a)*u;}
V rot(V a,double b){return X{}.rz(b).at(a);}
const Poly units[]={
    {{-2,-2},{2,-2},{0,0}},{{2,-2},{2,2},{0,0}},
    {{-2,0},{0,2},{-2,2}},{{0,0},{1,1},{-1,1}},
    {{-2,-2},{-1,-1},{-2,0}},{{-2,0},{-1,-1},{0,0},{-1,1}},
    {{-1,1},{1,1},{2,2},{0,2}}};
V centroid(int n){V c{};for(V p:units[n]) c=c+p;return c/units[n].size();}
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
        {{-2.02,1.9,.1},-.155,.4,.25},
        {{.48,.88,.5},.12,-.34,-.15},
        {{-2.48,-1.24,0},-.16,.33,-.42},
        {{-.91,-.18,.16},-.24,.09,.10},
        {{.88,2.68,-.12},.19,-.15,.32}};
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

// Export the old timing as object-space transforms. The print plates are
// projected with the same camera and lens in the artwork renderer.
void vectorJson(V v){printf("[%.7f,%.7f,%.7f]",v.x,v.y,v.z);}
void matrixJson(X x){
  printf("[");vectorJson(x.p);printf(",");vectorJson(x.u);printf(",");vectorJson(x.v);printf(",");vectorJson(x.w);printf("]");
}
void shot(int frame){
    T=frame/30.;
    double f=step(1.95,2.53),hit=pulse(2.52,.093),lock=step(2.396,2.55)*(1-step(2.79,2.96));
    double rw=step(2.82,3.08),fish=step(3.32,3.63),kite=step(4.429,4.756),fold=step(5.002,5.245);
    double swim=sin(12.8*T)*(fish-kite);
    double blink=pulse(3.104,.05)+pulse(3.26,.056);
    double size=.92+.073*step(0,2.13)+.197*f+.10*hit-.20*rw+.06*blink+.079*fish-.115*kite+.05*fold;
    double roll=.065*sin(2.8*T)*(1-rw)+.048*swim+(.165+.124*sin(9*T))*kite*(1-fold)+.145*fold;
    double pitch=.153*sin(2.7*T)*(1-rw)+.05*swim;
    double yaw=-.159*cos(2*T)*(1-rw)+.14*swim+(.54+.21*cos(T*9))*kite*(1-fold);
    X root=X{}.offset(-13*(fish-kite)+3*swim,2-6*swim-51*kite-9*fold+5*cos(3*T),0).rz(roll).ry(yaw).rx(pitch).scale(size);

    printf("[");matrixJson(root);
    for(int i=0;i<7;i++){
        Pose a=layout(i);
        X tileX=root.pos(a.p*U).rx(a.x).ry(a.y).rz(a.z);
        printf(",");matrixJson(tileX);
    }
    printf("]");
}
int main(){
  printf("const pieces=[");
  for(int i=0;i<7;i++){
    if(i)printf(",");
    printf("[");
    for(size_t j=0;j<units[i].size();j++){
        if(j)printf(",");
        vectorJson((units[i][j]-centroid(i))*(U*.985));
    }
    printf("]");
  }
  printf("];\nconst centers=[");
  for(int i=0;i<7;i++){if(i)printf(",");vectorJson(centroid(i)*U);}
  printf("];\nconst poses=[\n");
  for(int i=0;i<=157;i++){if(i)printf(",\n");shot(i);}
  printf("];\n");
}
