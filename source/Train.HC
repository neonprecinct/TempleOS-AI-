#include "::/AI.HC"
U0 Train()
{
  U8 *s,*path;
  I64 n,epoch,rate,batch,last=0,i;
  if (!AIReady()) return;
  if (AIRequest(18)>=3) { "Inference only. Train in a fresh session.\n"; return; }
  path=GetStr("Corpus [::/Sample.TXT]: ");
  if (*path) s=FileRead(path);
  else s=FileRead("::/Sample.TXT");
  Free(path);
  if (!s) {
    "Cannot read corpus.\n";
    return;
  }
  epoch=GetI64("Epochs [1]: ",1,1,32);
  rate=GetI64("Rate in millionths [1000]: ",1000,1,10000);
  batch=GetI64("Batch [1]: ",1,1,4);
  n=AITrain(s,epoch,rate,batch);
  Free(s);
  if (n!=1) {
    "Request rejected %d\n",n;
    return;
  }
  "Step   Loss x10000   ms   (q stops)\n";
  do {
    Sleep(100);
    if (ScanChar=='q') AICancel();
    if (AIGetProgress()!=last) {
      last=AIGetProgress();
      "%d   %d   %d  ",last,AILoss(),AIMillis();
      for (i=0;i<AILoss()/2000 && i<30;i++) "*";
      "\n";
    }
  } while (AIBusy());
  if (AIGetStatus()!=5) {
    "Stopped. Error %d\n",AIGetError();
    return;
  }
  if (AIParams()>1000832) "Weights stay in this browser.\n";
  path=GetStr("Save as [blank skips]: ");
  if (*path) {
    AIExport();
    AIWait();
    if (AISaveModel(path)) "Saved.\n";
    else "Save failed %d.\n",AIGetError();
  }
  Free(path);
}
Train;
