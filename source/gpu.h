// GPURequest v1. GPU objects remain opaque to guest code.
enum { GPU_MAX_COPY=4194304 };
static struct {
  I32 state,op,id,n,offset,x,y,adapter;
  U8 data[GPU_MAX_COPY];
} gpuBox;
API U8 *gpuMailbox(void) {return (U8 *)&gpuBox;}
static I64 gpuRequest(I64 op,I64 id,I64 ptr,I64 size,I64 x,I64 y) {
  if (op==0) return gpuBox.state;
  if (op==1) return gpuBox.adapter;
  if (op==2) {
    if (gpuBox.state!=1 || gpuBox.op!=7 || gpuBox.n<1 ||
        gpuBox.n>GPU_MAX_COPY || size<gpuBox.n || available(ptr,1)<gpuBox.n) return -2;
    memcpy(checked(ptr,gpuBox.n,1),gpuBox.data,gpuBox.n);
    return gpuBox.n;
  }
  if (!gpuBox.state || gpuBox.state>1) return -1;
  if (op<3 || op>11 || id<0 || id>15 || size<0 || size>67108864 ||
      x<0 || x>0xffffffffLL || y<0 || y>65535) return -2;
  if (op==5 || op==6 || op==7) {
    if (size==0 || size>GPU_MAX_COPY || (op==6 && size>65536)) return -2;
    if (op!=7) {
      if (available(ptr,0)<size) return -2;
      memcpy(gpuBox.data,(U8 *)(U32)ptr,size);
    }
  }
  gpuBox.op=op; gpuBox.id=id; gpuBox.n=size; gpuBox.x=x; gpuBox.y=y;
  gpuBox.state=2;
  return 1;
}
