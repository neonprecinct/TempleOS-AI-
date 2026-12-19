I64 AIInit() {return AIRequest(0);}
I64 AIGetStatus() {return AIRequest(1);}
I64 AIGetCapabilities() {return AIRequest(2);}
I64 AIParams() {return AIRequest(3);}
I64 AIGetProgress() {return AIRequest(4);}
I64 AILoss() {return AIRequest(5);}
I64 AIMillis() {return AIRequest(6);}
I64 AIGetError() {return AIRequest(7);}
I64 AICancel() {return AIRequest(10);}
I64 AICreateModel(I64 cpu=0,I64 size=1) {return AIRequest(11,0,0,cpu,size);}
I64 AITrain(U8 *s,I64 epochs=1,I64 rate=1000,I64 batch=1)
{ return AIRequest(12,s,StrLen(s),epochs,rate,batch); }
I64 AIGenerate(U8 *s,I64 n=32,I64 temp=80,I64 k=20,I64 seed=0)
{ return AIRequest(13,s,StrLen(s),n,temp+(k<<16),seed); }
I64 AIExport() {return AIRequest(14);}
I64 AIFreeModel() {return AIRequest(16);}
I64 AISaveModel(U8 *path)
{
  I64 n=AIRequest(8),rc=0;
  U8 *buf;
  if (AIGetStatus()==5 && AIRequest(17)==14 && (n==4003376 || n==96)) {
    buf=MAlloc(n);
    if (buf) {
      if (AIRequest(9,buf,n)==n)
        rc=FileWrite(path,buf,n);
      Free(buf);
    }
  }
  return rc;
}
I64 AILoadModel(U8 *path)
{
  I64 n=0,rc=-2;
  U8 *buf=FileRead(path,&n);
  if (buf) {
    rc=AIRequest(15,buf,n);
    Free(buf);
  }
  return rc;
}
Bool AIBusy()
{
  I64 s=AIGetStatus();
  return s>=2 && s<=4;
}
U0 AIWait()
{
  while (AIBusy()) Sleep(100);
}
Bool AIReady(I64 demo=0)
{
  if (!AIInit()) {
    "No AI device.\n";
    return FALSE;
  }
  if (AIBusy()) {
    "Device busy.\n";
    return FALSE;
  }
  if (!AIParams()) {
    if (demo==2) {
      "Loading SmolLM2 135M...\n";
      AICreateModel(0,3);
    } else {
      "Initializing TempleGPT-1M...\n";
      if (demo) "Demo weights. Try Hello or Help.\n";
      AIRequest(11,0,0,0,1,demo);
    }
    AIWait();
  }
  if (!AIParams()) {
    "AI error %d\n",AIGetError();
    return FALSE;
  }
  if (AIGetCapabilities()==2) "WebGPU";
  else "CPU";
  "  %d parameters\n",AIParams();
  return TRUE;
}
