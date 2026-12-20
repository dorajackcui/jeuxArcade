#pragma once
#include <bits/stdc++.h>
using namespace std;
constexpr double PI=M_PI, RAD=PI/180;
inline double clamp01(double x){return max(0.,min(1.,x));}
inline double mix(double a,double b,double t){return a+(b-a)*t;}
inline double smooth(double a,double b,double t){double u=clamp01((t-a)/(b-a));return u*u*(3.-2.*u);}
inline double sqr(double a){return a*a;}
inline double pulse(double x,double c,double w){return exp(-sqr((x-c)/w));}
struct V {
 double x,y,z;
 V(double a=0,double b=0,double c=0):x(a),y(b),z(c){}
 V operator+(V b)const{return V(x+b.x,y+b.y,z+b.z);}
 V operator-(V b)const{return V(x-b.x,y-b.y,z-b.z);}
 V operator*(double f)const{return V(x*f,y*f,z*f);}
 V operator/(double f)const{return (*this)*(1/f);}
 V& operator+=(V b){return *this=*this+b;}
};
V operator*(double f,V q){return q*f;}
V mix(V a,V b,double t){return a+(b-a)*t;}
V cross(V a,V b){return {a.y*b.z-b.y*a.z,a.z*b.x-b.z*a.x,a.x*b.y-b.x*a.y};}
double dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
V norm(V p){return p*(1/sqrt(dot(p,p)+1e-12));}
V rx(V p,double t){return {p.x,p.y*cos(t)-p.z*sin(t),p.z*cos(t)+p.y*sin(t)};}
V ry(V p,double t){return {p.x*cos(t)+p.z*sin(t),p.y,p.z*cos(t)-p.x*sin(t)};}
V rz(V p,double t){return {p.x*cos(t)-p.y*sin(t),p.y*cos(t)+p.x*sin(t),p.z};}
unsigned int hash32(unsigned int s){s^=s>>16;s*=0x7feb352d;s^=s>>15;s*=0x846ca68b;return s^(s>>16);}
double rng(int s){return double(hash32(s))*(1./4294967296.);}
double noise(int x,int y){return rng(x*31781+y*673913)-.5;}
double field(double x,double y){int i=floor(x),j=floor(y);x-=i;y-=j;return mix(mix(noise(i,j),noise(i+1,j),x),mix(noise(i,j+1),noise(i+1,j+1),x),y);}
struct Atlas{
 static constexpr int L=1254;
 vector<V> col;
 void init(const char *name){
   ifstream in(name,ios::binary); vector<unsigned char> c(L*L*3);
   if(!in.read((char*)c.data(),c.size()))throw runtime_error(name);
   col.resize(L*L);for(int i=0;i<L*L;i++)col[i]={double(c[3*i]),double(c[3*i+1]),double(c[3*i+2])};
 }
 V rgb(double x,double y)const{
   x=max(0.,min(L-1.001,x));y=max(0.,min(L-1.001,y));
   int i=x,j=y;double a=x-i,b=y-j;
   const V* c=&col[i+j*L];
   return mix(mix(c[0],c[1],a),mix(c[L],c[L+1],a),b);
 }
} atlas[2];
struct Stencil{
 int w,h,x0,y0;
 vector<unsigned char> grid;
 Stencil(int l,int t,int r,int b,const vector<V>& poly):w(r-l+3),h(b-t+3),x0(l-1),y0(t-1){
  if(!poly.size())return;
  grid.resize(w*h,0);
  for(int k=0;k<h;k++){
   double y=k+y0+.5;
   vector<double> hits;
   V prev=poly.back();
   for(auto p:poly){
    if((p.y>y)!=(prev.y>y))hits.push_back(p.x+(y-p.y)*(prev.x-p.x)/(prev.y-p.y));
    prev=p;
   }
   sort(hits.begin(),hits.end());
   for(int t=1;t<(int)hits.size();t+=2){
    int a=max(0,int(ceil(hits[t-1]-x0-.5))), b=min(w,int(ceil(hits[t]-x0-.5)));
    if(b>a)memset(&grid[k*w+a],1,b-a);
   }
  }
 }
 bool test(int x,int y)const{return grid.empty()||((unsigned)(x-x0)<w&&(unsigned)(y-y0)<h&&grid[(y-y0)*w+x-x0]);}
};
struct Pixel{float x=0,y=0,z=0,depth=-10000;
 V rgb()const{return V(x,y,z);}
 void set(V c,double d){x=c.x;y=c.y;z=c.z;depth=d;}
 void add(V c){x+=c.x;y+=c.y;z+=c.z;}
};
struct Vert {V pos,uv;};
struct Frame {
 double t,ss;
 int W,H;
 vector<Pixel> img;
 Frame(double sec,int width):t(sec),ss(width/720.),W(width),H(width*4/3),img(W*H){}
 V project(V p)const{double a=ss*1680/(1680-p.z);return {(p.x-360)*a+W*.5,(p.y-480)*a+H*.5,p.z};}
 void glint(V center,double radius,V color,double strength){
  if(strength<.006||radius<.1)return;
  auto p=project(center); double r=radius*ss;
  for(int j=max(0,int(p.y-r));j<min(H,int(p.y+r+1));j++)
   for(int i=max(0,int(p.x-r));i<min(W,int(p.x+r+1));i++){
    double x=abs(i+.5-p.x)/r,y=abs(j+.5-p.y)/r;
    double a=max(0.,1.-1.3*x-y);
    double b=exp(-(x*x+y*y)*23);
    img[j*W+i].add(color*(strength*(.32*b+a*a*(1.3*exp(-min(37*x,42*y))+.12))));
   }
 }
 void tri(Vert A,Vert B,Vert C,int mat,const Stencil& mask,double gain,double opacity,V normal){
  V a=A.pos,b=B.pos-a,c=C.pos-a;
  double area=b.x*c.y-c.x*b.y;
  if(abs(area)<1e-7)return;
  int xmin=max(0,int(floor(min({a.x,B.pos.x,C.pos.x})))),xmax=min(W-1,int(max({a.x,B.pos.x,C.pos.x})));
  int ymin=max(0,int(floor(min({a.y,B.pos.y,C.pos.y})))),ymax=min(H-1,int(max({a.y,B.pos.y,C.pos.y})));
  double k=1./area;
  const Atlas &tex=atlas[mat>=5&&mat<9];
  V ab=B.uv-A.uv,ac=C.uv-A.uv;
  if(normal.z<0)normal=normal*(-1);
  double light=dot(normal,V(-.39,-.47,.79));
  double lambert=clamp01(.5+.5*light);
  double shine=max(0.,dot(normal,V(-.18,-.24,.95394)));
  double spec=pow(shine,46.);
  double brightness=gain*(.55+.50*lambert)*(mat==2?1.09:1.);
  double highlight=(mat==0?32:(mat==2?1:(mat==1?5:(mat==4?22:14))))*spec;
  if(mat==2)brightness+=.16*(1.-normal.z);
  if(mat==5)brightness+=.06*(1.-normal.z);
  for(int j=ymin;j<=ymax;j++)for(int i=xmin;i<=xmax;i++){
   double x=i+.5-a.x,y=j+.5-a.y;
   double s=(x*c.y-y*c.x)*k,v=(b.x*y-b.y*x)*k;
   if(s<-.0000001||v<-.0000001||s+v>1.0000001)continue;
   double depth=a.z+b.z*s+c.z*v;
   auto &px=img[j*W+i]; if(depth<px.depth-1e-4)continue;
   V uv=A.uv+ab*s+ac*v;
   if(!mask.test(uv.x,uv.y))continue;
   V ink=tex.rgb(uv.x,uv.y);
   double alpha=clamp01((max({ink.x,ink.y,ink.z})-2.)*.11765)*opacity;
   if(alpha<.005)continue;
   if(mat>=10){
     const double x=uv.x,y=uv.y;
     // Some ceramic pieces first carry fragments of the materials to come.
     if(mat==10)ink=atlas[1].rgb(594.+(x-163)*1.7,273.+(y-174)*1.31)*.92;
     if(mat==11)ink=atlas[0].rgb(947.+(x-311)*1.45,822.+(y-129)*1.54);
     if(mat==12)ink=atlas[0].rgb(151.+(x-294)*.83,781.+(y-297)*.82)*1.38;
     if(mat==13)ink=atlas[0].rgb(169.+(x-300)*.88,808.+(y-123)*.68)*1.22;
   }
   double hi=highlight;
   if(mat==4){
     double lx=(uv.x-941)*.004,ly=(uv.y-911)*.004;
     hi+=max(ink.y-121.,0.)*.95*pulse(lx+.4*ly,3.1*(t-5.24),.19);
   }
   if(mat==5){
     double lx=uv.x*.003,ly=uv.y*.002;
     hi+=max(0.,ink.z-90.)*.33*pulse(lx+.3*ly,2.2+2.1*sin(2.95*t-1.1),.19);
   }
   V color=ink*brightness+V(1,.98,.89)*hi;
   if(mat==0&&!mask.grid.empty()){
    int X=uv.x,Y=uv.y;
    if(!mask.test(X-1,Y-1))color=mix(color,V(255,243,211),.77);
    if(!mask.test(X+1,Y+1))color=color*.35;
   }
   if(alpha<.999)color=mix(px.rgb(),color,alpha);
   px.set(color,depth);
  }
 }
 template<class FN>void mesh(int mat,int l,int top,int r,int bottom,int step,const vector<V>& clip,FN func,double gain=1.,double opacity=1.){
   if(opacity<.002)return;
   Stencil mask(l,top,r,bottom,clip);
   int nx=(r-l+step-1)/step,ny=(bottom-top+step-1)/step;
   struct Src{Vert v;V p;};
   vector<Src> row(nx+1),prev(nx+1);
   for(int j=0;j<=ny;j++){
    double y=min(bottom,top+j*step);
    for(int i=0;i<=nx;i++){
     double x=min(r,l+i*step);
     V pos=func(x,y);
     row[i]={{project(pos),V(x,y)},pos};
     if(!i||!j)continue;
     auto &a=prev[i-1],&b=prev[i],&c=row[i-1],&d=row[i];
     tri(a.v,b.v,c.v,mat,mask,gain,opacity,norm(cross(b.p-a.p,c.p-a.p)));
     tri(c.v,b.v,d.v,mat,mask,gain,opacity,norm(cross(d.p-c.p,d.p-b.p)));
    }
    row.swap(prev);
   }
 }
 void ball(V p,double radius,V tint,double glow=0.);
 void thread(V p,V q,double width,V color,double opacity=1.);
 void finish(unsigned char *rgb,int frame);
};
