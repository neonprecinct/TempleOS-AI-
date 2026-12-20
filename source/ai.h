// Only scalar registers and validated copies cross the guest boundary.
enum { AI_LIMIT = 6 * 1024 * 1024 };
static struct {
  I32 state, op, bytes, arg, opt, seed, backend, params, step, loss, ms, error;
  U8 data[AI_LIMIT];
  I32 profile;
} ai;
API U8 *aiMailbox(void) { return (U8 *)&ai; }
static I64 aiRequest(I64 op,I64 ptr,I64 len,I64 arg,I64 opt,I64 seed) {
  switch (op) {
    case 0: return ai.state ? 1 : 0;
    case 1: return ai.state;
    case 2: return ai.backend;
    case 3: return ai.params;
    case 4: return ai.step;
    case 5: return ai.loss;
    case 6: return ai.ms;
    case 7: return ai.error;
    case 8: return ai.state==2 ? 0 : ai.bytes;
    case 9:
      if (ai.state==2 || ai.bytes<=0 || ai.bytes>AI_LIMIT || len<ai.bytes ||
          available(ptr,1)<ai.bytes) return -2;
      memcpy(checked(ptr,ai.bytes,1),ai.data,ai.bytes);
      return ai.bytes;
    case 10:
      if (ai.state==2 || ai.state==3) ai.state=4;
      return ai.state;
    case 18: return ai.profile;
    case 17: return ai.op;
    case 11: case 12: case 13: case 14: case 15: case 16: break;
    default: return -3;
  }
  if (!ai.state) return -4;
  if (ai.state>=2 && ai.state<=4) return -1;
  if (op==11 && (opt<0 || opt>11 || arg<0 || arg>1)) return -2;
  if (len<0 || len>(op==15 ? AI_LIMIT : 65536) ||
      (len && available(ptr,0)<len)) return -2;
  if (len) memcpy(ai.data,(U8 *)(U32)ptr,len);
  ai.op=op; ai.bytes=len; ai.arg=arg; ai.opt=opt; ai.seed=seed;
  ai.step=ai.loss=ai.ms=ai.error=0;
  ai.state=2;
  return 1;
}
