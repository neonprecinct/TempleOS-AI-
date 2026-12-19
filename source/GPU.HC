// TempleOS compute driver. Buffers and pipelines use separate slot tables.
I64 GPUWait()
{
  I64 s=GPURequest(0);
  while (s>1) {
    Sleep(8);
    s=GPURequest(0);
  }
  return s;
}
I64 GPUCall(I64 op,I64 id=0,U8 *ptr=NULL,I64 size=0,I64 x=0,I64 y=0)
{
  I64 r=GPURequest(op,id,ptr,size,x,y);
  if (r!=1) return r;
  return GPUWait();
}
I64 GPUInit() {return GPUCall(3);}
I64 GPUAdapter() {return GPURequest(1);}
I64 GPUAlloc(I64 id,I64 bytes) {return GPUCall(4,id,NULL,bytes);}
I64 GPUWrite(I64 id,U8 *buf,I64 n,I64 offset=0)
{ return GPUCall(5,id,buf,n,offset); }
I64 GPUCompile(I64 id,U8 *path)
{
  U8 *src=FileRead(path);
  I64 r;
  if (!src) return -2;
  r=GPUCall(6,id,src,StrLen(src));
  Free(src);
  return r;
}
I64 GPURead(I64 id,U8 *buf,I64 n,I64 offset=0)
{
  I64 r=GPUCall(7,id,NULL,n,offset);
  if (r!=1) return r;
  return GPURequest(2,0,buf,n);
}
I64 GPUDispatch(I64 id,I64 slots,I64 groups,I64 rows=1)
{ return GPUCall(8,id,NULL,groups,slots,rows); }
I64 GPUFence() {return GPUCall(9);}
I64 GPUFree(I64 id) {return GPUCall(10,id);}
I64 GPUClose() {return GPUCall(11);}
