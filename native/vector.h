// HolyC -> Wasm code generation for a bounded model-sized work area.
// This is a compiler extension. It knows no model, tensors or tokens.
static void tcAddress(int mask) {
  emit(0xa7); // i32.wrap_i64
  emit(0x41);
  emit(128|mask);emit(255);emit(255);emit(255);emit((tcSize-1)>>28); // bound indices to the selected region
  emit(0x71);
}
static void tcOffset(U32 delta) {
  U32 n=(U32)tcArena+delta;
  while(n>=128){emit(128|(n&127));n>>=7;}
  emit(n);
}
static void tcDot(int packed) {
  // Dot32(U8 *signedBytes,I16 *shorts): sum of 32 signed products.
  setlocal(118); setlocal(117);
#ifdef __wasm_simd128__
  for(int k=0;k<32;k+=8){
    local(117);tcAddress(127);
    emit(0xfd);emit(packed?2:1);emit(0);tcOffset(packed?k%16:k);
    if(packed){
      if(k<16){
        emit(0x41);emit(15);emit(0xfd);emit(16); // i16x8.splat
        emit(0xfd);emit(0x4e); // v128.and
      }else{
        emit(0x41);emit(4);
        emit(0xfd);emit(0x8d);emit(1); // i16x8.shr_u
      }
    }
    local(118);tcAddress(126);
    emit(0xfd);emit(0);emit(0);tcOffset(k*2);
    emit(0xfd);emit(0xba);emit(1); // i32x4.dot_i16x8_s
    if(k){emit(0xfd);emit(0xae);emit(1);}
  }
  emit(33);emit(128);emit(1); // vector temporary
  for(int k=0;k<4;k++){
    emit(32);emit(128);emit(1);emit(0xfd);emit(27);emit(k);
    if(k)emit(0x6a);
  }
#else
  for(int k=0;k<32;k++){
    local(117);tcAddress(127);emit(packed?0x2d:0x2c);emit(0);tcOffset(packed?k%16:k);
    if(packed){emit(0x41);emit(k<16?15:4);emit(k<16?0x71:0x76);}
    local(118);tcAddress(126);emit(0x2e);emit(0);tcOffset(k*2);
    emit(0x6c);
    if(k)emit(0x6a);
  }
#endif
  emit(0xac);
}
static int tcInstruction(char *id){
  if(id[0]!='T'||id[1]!='C') return 0;
  static const char *names[]={"TCByte","TCSigned","TCWord","TCFloat",
    "TCPutB","TCPutS","TCPut","TCPutF","TCDot32","TCRound","TCSqrt","TCWide","TCDot4"};
  int op=0;
  while(op<ITEMS(names) && !equal(id,names[op])) op++;
  if(op>=ITEMS(names))return 0;
  if(aotActive||J.objectModule){bad();return 1;}
  int n=typedArgs(op==7?2:op==9||op==10?1:0,0);
  J.kind=2;
  if(n!=(op==11?0:(op>=4&&op<=8)||op==12?2:1)){bad();return 1;}
  if(op==11){
#ifdef __wasm_simd128__
    integer(1);
#else
    integer(0);
#endif
  }else if(op==8||op==12)tcDot(op==12);
  else if(op==9||op==10){
    emit(0xbf);emit(op==9?0x9e:0x9f);emit(0xbd);J.kind=RT_F64;
  }else{
    static const U8 ops[]={0x2d,0x2c,0x28,0x2a,0x3a,0x3b,0x36,0x38};
    if(op>=4)setlocal(118);
    tcAddress(op==5?126:op<2||op==4?127:124);
    if(op>=4){
      local(118);
      if(op==7){emit(0xbf);emit(0xb6);}else emit(0xa7);
    }
    emit(ops[op]);emit(0);tcOffset(0);
    if(op>=4) integer(1);
    else if(op==3){emit(0xbb);emit(0xbd);J.kind=RT_F64;}
    else emit(op==1?0xac:0xad);
  }
  return 1;
}
