#include "::/AI.HC"
U0 Chat()
{
  U8 *s,*buf;
  I64 seen,n,limit=32,temp=60,k=1,seed=0;
  if (!AIReady(2)) return;
  if (AIRequest(18)>=3) {
    limit=128; temp=0;
    if (AIRequest(18)==4) {
      "Story completion\n";
      k=32;
      temp=85;
    } else "TempleOS HolyC chat\n";
  }
  "/set /quit   q stops\n";
  while (TRUE) {
    s=GetStr("You> ");
    if (!*s || !StrCmp(s,"/quit")) {
      Free(s);
      return;
    }
    if (!StrCmp(s,"/load")) {
      Free(s);
      if (AIRequest(18)>=3) { "Load a checkpoint in a training session.\n"; continue; }
      s=GetStr("Model file: ");
      n=AILoadModel(s);
      AIWait();
      if (n==1 && AIGetStatus()==5) "Loaded.\n";
      else "Load failed %d. Check model size.\n",AIGetError();
    } else if (!StrCmp(s,"/set")) {
      limit=GetI64("Tokens: ",limit,1,256);
      temp=GetI64("Temperature x100: ",temp,0,120);
      seed=GetI64("Seed (0 random): ",seed);
    } else {
      seen=0;
      buf=CAlloc(2048);
      "HolyC> ";
      n=AIGenerate(s,limit,temp,k,seed);
      if (n==1) {
        do {
          Sleep(50);
          if (ScanChar=='q') AICancel();
          n=AIRequest(9,buf,2047);
          if (n>seen) {
            "%s",buf+seen;
            seen=n;
          }
        } while (AIBusy());
        "\n";
        if (AIMillis()) "%d tokens/s\n",AIGetProgress()*1000/AIMillis();
        if (AIGetError()) "Error %d\n",AIGetError();
      }
      Free(buf);
    }
    Free(s);
    if (!AIParams()) return;
  }
}
Chat;
