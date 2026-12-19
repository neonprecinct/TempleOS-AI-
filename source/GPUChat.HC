#include "::/AI.HC"
#include "::/GPU.HC"

I64 GPUPrepare()
{
  U8 *buf;
  I64 r,n;
  r=GPUInit();
  if (r!=1) return r;
  r=GPUCompile(1,"::/Decode.WGSL");
  if (r!=1) return r;
  r=GPUAlloc(1,4003328);
  if (r==1) r=GPUAlloc(2,8);
  if (r==1) r=GPUAlloc(3,1310720);
  if (r==1) r=GPUAlloc(4,516);
  if (r!=1) return r;
  if (AIExport()!=1) return -6;
  AIWait();
  n=AIRequest(8);
  if (AIGetStatus()!=5 || n!=4003376) return -6;
  buf=MAlloc(n);
  if (!buf) return -6;
  r=-6;
  if (AIRequest(9,buf,n)==n) r=GPUWrite(1,buf+16,4003328);
  Free(buf);
  return r;
}
U0 GPUDecode(U8 *s,I64 limit)
{
  I64 t,n=StrLen(s),r=1,ch;
  U32 *pair=CAlloc(8),*next=CAlloc(516);
  if (n>224) n=224;
  "GPU> ";
  for (t=0;t<n+limit-1;t++) {
    if (ScanChar=='q') break;
    if (t<n) {
      ch=s[t];
      if (ch<32 || ch>126) ch=32;
      pair[0]=ch-22;
    } else pair[0]=next[0];
    pair[1]=t;
    r=GPUWrite(2,pair,8);
    if (r==1) r=GPUDispatch(1,0x04030201,1);
    if (r!=1) break;
    if (t>=n-1) {
      r=GPURead(4,next,516);
      if (r!=516) break;
      if (!next[0]) break;
      ch=next[0]+22;
      if (ch==36) ch=63;
      "%c",ch;
    }
  }
  if (r<0) " GPU error %d",r;
  "\n";
  Free(pair);
  Free(next);
}
U0 GPUChat()
{
  U8 *s,*buf;
  I64 r,i;
  if (!AIReady(1)) return;
  if (AIParams()!=1000832) {
    "Choose 1M in Models.HC.\n";
    return;
  }
  r=GPUPrepare();
  if (r==1) {
    "GPU. q stops.\n";
    if (GPUAdapter()==2) "Fallback adapter\n";
    s=GetStr("You> ");
    if (*s) GPUDecode(s,16);
    Free(s);
    GPUFence();
    for (i=1;i<=4;i++) GPUFree(i);
  } else {
    GPUClose();
    if (r==-3) "No WebGPU. ";
    else "GPU setup error %d. ",r;
    if (AIGetCapabilities()==1) "Using CPU.\n";
    else "Using Chat.HC.\n";
    s=GetStr("You> ");
    if (*s && AIGenerate(s,16,60,1)==1) {
      AIWait();
      buf=CAlloc(2048);
      AIRequest(9,buf,2047);
      "GPT> %s\n",buf;
      Free(buf);
      if (AIGetError()) "AI error %d\n",AIGetError();
    }
    Free(s);
    return;
  }
  GPUClose();
}
GPUChat;
