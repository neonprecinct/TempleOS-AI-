#include "::/GPU.HC"
I64 MatrixTest()
{
  I32 *a=MAlloc(24),*b=MAlloc(24),*out=CAlloc(16);
  I64 i,j,k,sum,ok=0,r;
  for (i=0;i<6;i++) {
    a[i]=i+1;
    b[i]=6-i;
  }
  r=GPUInit();
  if (r==1) {
    if (GPUAdapter()==2) "WebGPU fallback adapter\n";
    else "WebGPU adapter\n";
    r=GPUAlloc(1,24);
    if (r==1) r=GPUAlloc(2,24);
    if (r==1) r=GPUAlloc(3,16);
    if (r==1) r=GPUWrite(1,a,24);
    if (r==1) r=GPUWrite(2,b,24);
    if (r==1) r=GPUCompile(1,"::/MatMul.WGSL");
    if (r==1) r=GPUDispatch(1,0x030201,2,2);
    if (r==1) r=GPUFence();
    if (r==1) r=GPURead(3,out,16);
    if (r==16) {
      for (i=0;i<2;i++)
        for (j=0;j<2;j++) {
          sum=0;
          for (k=0;k<3;k++) sum+=a[3*i+k]*b[2*k+j];
          "CPU %d  GPU %d\n",sum,out[2*i+j];
          if (sum==out[2*i+j]) ok++;
        }
    } else "GPU error %d\n",GPURequest(0);
    for (i=1;i<=3;i++) GPUFree(i);
  } else if (r==-3) {
    "SKIP GPU: WebGPU unavailable.\n";
    "CPU matrix check\n";
    out[0]=20; out[1]=14; out[2]=56; out[3]=41;
    for (i=0;i<2;i++)
      for (j=0;j<2;j++) {
        sum=0;
        for (k=0;k<3;k++) sum+=a[3*i+k]*b[2*k+j];
        if (sum==out[2*i+j]) ok++;
      }
    if (ok==4) "PASS CPU. Run Chat.HC or GPUChat.HC.\n";
    else "FAIL CPU matrix multiply\n";
  } else "GPU error %d\n",r;
  GPUClose();
  Free(a);
  Free(b);
  Free(out);
  if (r==-3) return 0;
  if (ok==4) "PASS matrix multiply\n";
  else "FAIL matrix multiply\n";
  return ok;
}
MatrixTest;
