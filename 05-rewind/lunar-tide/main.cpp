#include "finish.h"
#if __has_include("wing.h")
#include "wing.h"
#else
void wing(Frame&,double){}
#endif
#if __has_include("acts.h")
#include "acts.h"
#else
void acts(Frame&,double){}
#endif
int main(int argc,char** argv){
 if(argc<5)return 1;
 int W=atoi(argv[1]),fps=atoi(argv[2]),n0=atoi(argv[3]),end=atoi(argv[4]);int len=W*(W*4/3)*3;
 atlas[0].init(".render/specimens.bin");atlas[1].init(".render/glass.bin");initPaper(W);
 #pragma omp parallel for ordered schedule(dynamic,1)
 for(int n=n0;n<end;n++){
    double t=double(n)/fps;
    vector<unsigned char> buf(len);
    if(t<9.966){
      Frame fr(t,W);
      if(t>=2.35&&t<4.717)wing(fr,t);
      acts(fr,t);
      fr.finish(buf.data(),n);
    }
    #pragma omp ordered
    {
     fwrite(buf.data(),1,len,stdout);
     if((n-n0)%fps==0)cerr<<"Frame "<<n<<" / "<<end<<"\n";
    }
 }
}
