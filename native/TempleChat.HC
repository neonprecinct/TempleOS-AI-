// TempleChat. Compiled by the TempleOS HolyC compiler at boot.
// TC* are port instructions for reads, writes, rounding, sqrt and a
// 32-element signed integer dot product. All addresses are byte offsets.
#include "::/GPUTest.HC"
// The first 8 MiB are reserved for the mailbox, source viewer and scratch.
// The read-only descriptor at 8 MiB gives the guest its model dimensions
// and offsets. No executable code comes from the weights.
#define Desc 8388608
#define Profile 8388612
#define Width 8388616
#define Feed 8388620
#define Heads 8388624
#define KVWidth 8388628
#define LayerCount 8388632
#define VocabSize 8388636
#define FinalNorm 8388640
#define Embeddings 8388644
#define Layers 8388648
#define LayerStride 8388652
#define KeyCache 8388656
#define ValueCache 8388660
#define StartToken 8388664
#define EndToken 8388668
#define LayerBlock 8388672
#define LayerIndex 8388688
#define ByteMap 8388864
#define Offsets 8389888
#define Vocab 9437184
#define Merges 11534336
#define Angles 19922944
#define XVec 3000000
#define AVec 3010000
#define BVec 3020000
#define QVec 3030000
#define Hidden 3040000
#define UpVec 3080000
#define Scores 3120000
#define Quants 3130000
#define Scales 3150000
#define Logits 4000000
#define Reference 5000000
#define Best 6000000
#define Ids 6001000
#define PowBits 6002000
#define Tokens 6100000
#define Cached 6300000
#define Bounds 6310000
#define ValidCount 6311000
#define Expert 6311008
#define SystemText 6312000
#define IOBase 1000000
#define InBytes 1000080
#define OutBytes 1032848
#define UseGPU 1000056
#define GPUCount 1000060
#define GPUStatus 1000064
#define AllowSoftware 1000068
#define WorkStage 1000072
#define Retried 4
#define ActiveID 1000076


F64 ChatExp(F64 z)
{
  I64 n;
  F64 r;
  if (z< -80.0) return 0.0;
  if (z>80.0) z=80.0;
  n=TCRound(z*1.44269504);
  r=z-n*0.69314718056;
  TCPut(PowBits,(n+127)<<23);
  return TCFloat(PowBits)*(1.0+r*(1.0+r*(0.5+r*(0.16666667+r*(0.04166667+r*(0.00833333+r*0.00138889))))));
}

U0 ReadEmbedding(I64 token)
{
  I64 i,d=TCWord(Width),w=TCWord(Embeddings)+40*(d/32)*token;
  for (i=0;i<d;i++) {
    TCPutF(XVec+4*i,TCFloat(w)*TCSigned(w+8+(i&31)));
    if ((i&31)==31) w+=40;
  }
}

U0 RMSNorm(I64 dest,I64 src,I64 weight)
{
  I64 i,d=TCWord(Width),size=d*4;
  F64 sum=0.0,v,inv,eps=0.00001;
  if (TCWord(Profile)<=2) eps=0.00000001;
  if (TCWord(Profile)==500) eps=0.000001;
  for (i=0;i<size;i+=4) {
    v=TCFloat(src+i);
    sum+=v*v;
  }
  inv=1.0/TCSqrt(sum/d+eps);
  for (i=0;i<size;i+=4)
    TCPutF(dest+i,TCFloat(src+i)*inv*TCFloat(weight+i));
}

// One scale and sum per activation block. 32 products fit a signed I32.
U0 Quantize(I64 src,I64 blocks)
{
  I64 j,k;
  F64 peak,mult,sum,v;
  for (j=0;j<blocks;j++) {
    peak=0.00000000000000000001;
    sum=0.0;
    for (k=0;k<32;k++) {
      v=TCFloat(src+k*4);
      sum+=v;
      if (v<0.0) v= -v;
      if (v>peak) peak=v;
    }
    mult=16383.0/peak;
    TCPutF(Scales+j*8,peak/16383.0);
    TCPutF(Scales+j*8+4,sum);
    for (k=0;k<32;k++)
      TCPutS(Quants+j*64+2*k,TCRound(TCFloat(src+4*k)*mult));
    src+=128;
  }
}

// Embeddings use signed bytes. The largest transformer retains packed nibbles.
U0 MatVec(I64 dest,I64 w,I64 src,I64 rows,I64 blocks)
{
  I64 i,j;
  F64 sum;
  Quantize(src,blocks);
  for (i=0;i<rows;i++) {
    sum=0.0;
    for (j=0;j+8<=blocks;j+=8) {
      sum+=TCDot32(w+8,Quants+j*64+0)*TCFloat(w+0)*TCFloat(Scales+j*8+0)+TCFloat(w+4)*TCFloat(Scales+j*8+4);
      sum+=TCDot32(w+48,Quants+j*64+64)*TCFloat(w+40)*TCFloat(Scales+j*8+8)+TCFloat(w+44)*TCFloat(Scales+j*8+12);
      sum+=TCDot32(w+88,Quants+j*64+128)*TCFloat(w+80)*TCFloat(Scales+j*8+16)+TCFloat(w+84)*TCFloat(Scales+j*8+20);
      sum+=TCDot32(w+128,Quants+j*64+192)*TCFloat(w+120)*TCFloat(Scales+j*8+24)+TCFloat(w+124)*TCFloat(Scales+j*8+28);
      sum+=TCDot32(w+168,Quants+j*64+256)*TCFloat(w+160)*TCFloat(Scales+j*8+32)+TCFloat(w+164)*TCFloat(Scales+j*8+36);
      sum+=TCDot32(w+208,Quants+j*64+320)*TCFloat(w+200)*TCFloat(Scales+j*8+40)+TCFloat(w+204)*TCFloat(Scales+j*8+44);
      sum+=TCDot32(w+248,Quants+j*64+384)*TCFloat(w+240)*TCFloat(Scales+j*8+48)+TCFloat(w+244)*TCFloat(Scales+j*8+52);
      sum+=TCDot32(w+288,Quants+j*64+448)*TCFloat(w+280)*TCFloat(Scales+j*8+56)+TCFloat(w+284)*TCFloat(Scales+j*8+60);
      w+=320;
    }
    for (;j<blocks;j++) {
      sum+=TCDot32(w+8,Quants+j*64)*TCFloat(w)*TCFloat(Scales+j*8)+TCFloat(w+4)*TCFloat(Scales+j*8+4);
      w+=40;
    }
    TCPutF(dest+i*4,sum);
  }
}
U0 MatVec4(I64 dest,I64 w,I64 src,I64 rows,I64 blocks)
{
  I64 i,j;
  F64 sum;
  Quantize(src,blocks);
  for (i=0;i<rows;i++) {
    sum=0.0;
    for (j=0;j+8<=blocks;j+=8) {
      sum+=TCDot4(w+8,Quants+j*64+0)*TCFloat(w+0)*TCFloat(Scales+j*8+0)+TCFloat(w+4)*TCFloat(Scales+j*8+4);
      sum+=TCDot4(w+32,Quants+j*64+64)*TCFloat(w+24)*TCFloat(Scales+j*8+8)+TCFloat(w+28)*TCFloat(Scales+j*8+12);
      sum+=TCDot4(w+56,Quants+j*64+128)*TCFloat(w+48)*TCFloat(Scales+j*8+16)+TCFloat(w+52)*TCFloat(Scales+j*8+20);
      sum+=TCDot4(w+80,Quants+j*64+192)*TCFloat(w+72)*TCFloat(Scales+j*8+24)+TCFloat(w+76)*TCFloat(Scales+j*8+28);
      sum+=TCDot4(w+104,Quants+j*64+256)*TCFloat(w+96)*TCFloat(Scales+j*8+32)+TCFloat(w+100)*TCFloat(Scales+j*8+36);
      sum+=TCDot4(w+128,Quants+j*64+320)*TCFloat(w+120)*TCFloat(Scales+j*8+40)+TCFloat(w+124)*TCFloat(Scales+j*8+44);
      sum+=TCDot4(w+152,Quants+j*64+384)*TCFloat(w+144)*TCFloat(Scales+j*8+48)+TCFloat(w+148)*TCFloat(Scales+j*8+52);
      sum+=TCDot4(w+176,Quants+j*64+448)*TCFloat(w+168)*TCFloat(Scales+j*8+56)+TCFloat(w+172)*TCFloat(Scales+j*8+60);
      w+=192;
    }
    for (;j<blocks;j++) {
      sum+=TCDot4(w+8,Quants+j*64)*TCFloat(w)*TCFloat(Scales+j*8)+TCFloat(w+4)*TCFloat(Scales+j*8+4);
      w+=24;
    }
    TCPutF(dest+i*4,sum);
  }
}

U0 Project(I64 dest,I64 w,I64 src,I64 rows,I64 blocks)
{
  if (TCWord(LayerBlock)==24) MatVec4(dest,w,src,rows,blocks);
  else MatVec(dest,w,src,rows,blocks);
}

U0 AddBias(I64 vec,I64 bias,I64 size)
{
  I64 i;
  for (i=0;i<size;i+=4) TCPutF(vec+i,TCFloat(vec+i)+TCFloat(bias+i));
}

U0 Rotary(I64 vec,I64 size,I64 position)
{
  I64 i,p,head;
  F64 c,s,re,im;
  // Qwen2 GGUF stores the two halves of each 64-channel head separately.
  // Pair channel j with j+32, including the biased keys in the KV cache.
  if (TCWord(Profile)==500) {
    for (head=vec;head<vec+size;head+=256) {
      p=Angles+position*256;
      for (i=0;i<128;i+=4) {
        c=TCFloat(p);
        s=TCFloat(p+4);
        re=TCFloat(head+i);
        im=TCFloat(head+i+128);
        TCPutF(head+i,re*c-im*s);
        TCPutF(head+i+128,re*s+im*c);
        p+=8;
      }
    }
    return;
  }
  for (i=0;i<size;i+=8) {
    p=Angles+position*256+(i&255);
    c=TCFloat(p);
    s=TCFloat(p+4);
    re=TCFloat(vec+i);
    im=TCFloat(vec+i+4);
    TCPutF(vec+i,re*c-im*s);
    TCPutF(vec+i+4,re*s+im*c);
  }
}

U0 Residual()
{
  I64 i,size=TCWord(Width)*4;
  for (i=0;i<size;i+=4) TCPutF(XVec+i,TCFloat(XVec+i)+TCFloat(BVec+i));
}

U0 AttentionHead(I64 head,I64 keys,I64 vals,I64 position)
{
  I64 pitch=TCWord(KVWidth)*4,group=TCWord(Width)/TCWord(KVWidth);
  I64 span=TCWord(Width)*4/TCWord(Heads);
  I64 t,j,off=head/group*span,query=QVec+head*span,out=AVec+head*span,p;
  F64 sum=0.0,s,peak= -1000000000.0;
  for (t=0;t<=position;t++) {
    s=0.0;
    p=keys+pitch*t+off;
    for (j=0;j<span;j+=16) {
      s+=TCFloat(query+j+0)*TCFloat(p+j+0);
      s+=TCFloat(query+j+4)*TCFloat(p+j+4);
      s+=TCFloat(query+j+8)*TCFloat(p+j+8);
      s+=TCFloat(query+j+12)*TCFloat(p+j+12);
    }
    if (span==256) s*=0.125;
    else if (span==128) s*=0.1767766952966;
    else s*=0.3535533905933;
    TCPutF(Scores+t*4,s);
    if (s>peak) peak=s;
  }
  for (t=0;t<=position;t++) {
    s=ChatExp(TCFloat(Scores+t*4)-peak);
    TCPutF(Scores+t*4,s);
    sum+=s;
  }
  for (j=0;j<span;j+=4) TCPutF(out+j,0.0);
  for (t=0;t<=position;t++) {
    s=TCFloat(Scores+t*4)/sum;
    p=vals+pitch*t+off;
    for (j=0;j<span;j+=16) {
      TCPutF(out+j+0,TCFloat(out+j+0)+s*TCFloat(p+j+0));
      TCPutF(out+j+4,TCFloat(out+j+4)+s*TCFloat(p+j+4));
      TCPutF(out+j+8,TCFloat(out+j+8)+s*TCFloat(p+j+8));
      TCPutF(out+j+12,TCFloat(out+j+12)+s*TCFloat(p+j+12));
    }
  }
}

// Rank-eight TempleOS expert adapter. The browser only copies the verified
// tensors. Both matrix products and the residual addition run in HolyC.
U0 ExpertAdd(I64 dest,I64 src,I64 layer,I64 offset,I64 cols)
{
  I64 w=1900000000+layer*720896+offset,i,j;
  F64 sum;
  for (i=0;i<8;i++) {
    sum=0.0;
    for (j=0;j<cols;j++) {
      sum+=TCFloat(src+4*j)*TCFloat(w);
      w+=4;
    }
    TCPutF(6002008+i*4,sum);
  }
  for (i=0;i<2048;i++) {
    sum=TCFloat(dest+4*i);
    for (j=0;j<8;j++) {
      sum+=TCFloat(6002008+j*4)*TCFloat(w);
      w+=4;
    }
    TCPutF(dest+4*i,sum);
  }
}

U0 Transformer(I64 layer,I64 position)
{
  I64 i,w=TCWord(Layers)+TCWord(LayerStride)*layer;
  I64 d=TCWord(Width),ff=TCWord(Feed),kv=TCWord(KVWidth),heads=TCWord(Heads);
  I64 offset=kv*4096*layer,keys=TCWord(KeyCache)+offset,vals=TCWord(ValueCache)+offset;
  I64 k=keys+kv*4*position,v=vals+kv*4*position;
  F64 act;
  RMSNorm(AVec,XVec,w);
  Project(QVec,w+TCWord(LayerIndex+8),AVec,d,d/32);
  Project(k,w+TCWord(LayerIndex+12),AVec,kv,d/32);
  Project(v,w+TCWord(LayerIndex+16),AVec,kv,d/32);
  if (TCWord(Profile)==500) {
    AddBias(QVec,w+TCWord(LayerIndex+36),d*4);
    AddBias(k,w+TCWord(LayerIndex+40),kv*4);
    AddBias(v,w+TCWord(LayerIndex+44),kv*4);
  }
  if (TCWord(Expert)) {
    ExpertAdd(QVec,AVec,layer,458752,d);
    ExpertAdd(v,AVec,layer,589824,d);
  }
  Rotary(QVec,d*4,position);
  Rotary(k,kv*4,position);
  for (i=0;i<heads;i++) AttentionHead(i,keys,vals,position);
  Project(BVec,w+TCWord(LayerIndex+20),AVec,d,d/32);
  if (TCWord(Expert)) ExpertAdd(BVec,AVec,layer,327680,d);
  Residual();
  RMSNorm(AVec,XVec,w+TCWord(LayerIndex+4));
  Project(Hidden,w+TCWord(LayerIndex+24),AVec,ff,d/32);
  Project(UpVec,w+TCWord(LayerIndex+28),AVec,ff,d/32);
  for (i=0;i<ff*4;i+=4) {
    act=TCFloat(Hidden+i);
    TCPutF(Hidden+i,act*TCFloat(UpVec+i)/(1.0+ChatExp(-act)));
  }
  Project(BVec,w+TCWord(LayerIndex+32),Hidden,d,ff/32);
  if (TCWord(Expert)) ExpertAdd(BVec,Hidden,layer,0,ff);
  Residual();
}

// Byte-pair encoding. Only the template inserts role delimiters.
I64 FindMerge(I64 left,I64 right)
{
  I64 slot=((left*2654435761+right*2246822519)&0xffffffff)>>13,i,p;
  for (i=0;i<128;i++) {
    p=Merges+slot*16;
    if (!TCWord(p)) return 0;
    if (TCWord(p)==left+1 && TCWord(p+4)==right) return p+4;
    slot=(slot+1)&524287;
  }
  return 0;
}
I64 EncodePiece(I64 dest,I64 src,I64 n)
{
  I64 j,pick,at,m,end=dest+n*4;
  for (j=0;j<n;j++) TCPut(dest+4*j,TCWord(ByteMap+TCByte(src+j)*4));
  while (1) {
    pick=0;
    for (j=dest;j<end-4;j+=4) {
      m=FindMerge(TCWord(j),TCWord(j+4));
      if (m && (!pick || TCWord(m+8)<TCWord(pick+8))) {
        pick=m;
        at=j;
      }
    }
    if (!pick) return end;
    TCPut(at,TCWord(pick+4));
    end-=4;
    for (j=at+4;j<end;j+=4) TCPut(j,TCWord(j+4));
  }
}
I64 CharGroup(I64 c)
{
  if (c<=32) return 0;
  if (c>=48 && c<=57) return 1;
  if ((c>=65 && c<=90) || (c>=97 && c<=122) || c>=128) return 2;
  return 3;
}
I64 EncodeText(I64 dest,I64 src,I64 n)
{
  I64 i=0,first,group;
  while (i<n) {
    first=i;
    if (TCByte(src+i)==32 && i+1<n && CharGroup(TCByte(src+i+1))>=2) i++;
    group=CharGroup(TCByte(src+i));
    i++;
    while (i<n && i-first<48 && group!=1 && CharGroup(TCByte(src+i))==group) {
      if (!group && TCByte(src+i)==32 && i+1<n && CharGroup(TCByte(src+i+1))>=2) break;
      i++;
    }
    dest=EncodePiece(dest,src+first,i-first);
  }
  return dest;
}
I64 RoleText(I64 dest,U8 *s)
{
  I64 i;
  for (i=0;s[i];i++) TCPutB(SystemText+i,s[i]);
  TCPut(dest,TCWord(StartToken));
  return EncodeText(dest+4,SystemText,i);
}
I64 EndTurn(I64 dest)
{
  TCPut(dest,TCWord(EndToken));
  TCPut(dest+4,TCWord(ByteMap+40));
  return dest+8;
}
// Return the number of retained user messages, including the current one.
I64 Prepare(I64 latestOnly)
{
  I64 src=InBytes,end=src+TCWord(IOBase+4),turns=0,prefix,j,p,n,k=0,dropped=0,len,match=0;
  I64 limit=TCWord(IOBase+8);
  if (end-src>32768 || limit<1 || limit>384 || TCWord(IOBase+12)>120) return -1;
  if (TCWord(Profile)==500) j=RoleText(Tokens,"system\nYou are Qwen, a coding assistant. For coding requests, provide runnable source code in a fenced code block.");
  else if (TCWord(Expert)) j=RoleText(Tokens,"system\nYou are a TempleOS and HolyC expert. You are an AI assistant. Talk through the idea like a programmer doing a live demo. Be informal, curious, friendly and concise. Give working HolyC examples when useful.");
  else j=RoleText(Tokens,"system\nYou are a helpful assistant. Answer directly and briefly in plain English.");
  prefix=EndTurn(j);
  j=prefix;
  while (src<end) {
    if (src+4>end || turns>=31) return -1;
    len=0;
    for (k=0;k<4;k++) len+=TCByte(src+k)<<(k*8);
    src+=4;
    if (!len || src+len>end) return -1;
    TCPut(Bounds+4*turns,j);
    if (turns&1) j=RoleText(j,"assistant\n");
    else j=RoleText(j,"user\n");
    j=EncodeText(j,src,len);
    j=EndTurn(j);
    turns++;
    src+=len;
    Sleep(1);
    if (TCWord(IOBase)==4) return 0;
  }
  if (!(turns&1)) return -1;
  j=RoleText(j,"assistant\n");
  if (latestOnly) dropped=turns-1;
  while (dropped+2<turns && j-TCWord(Bounds+dropped*4)+prefix-Tokens+4*limit>4096) dropped+=2;
  n=prefix;
  for (p=TCWord(Bounds+4*dropped);p<j;p+=4) {
    TCPut(n,TCWord(p));
    n+=4;
  }
  n=(n-Tokens)/4;
  if (n+limit>1024) return -2;
  while (match<TCWord(ValidCount) && match<n-1 && TCWord(Tokens+4*match)==TCWord(Cached+4*match)) match++;
  TCPut(IOBase+32,n);
  TCPut(IOBase+36,dropped/2);
  TCPut(IOBase+48,match);
  TCPut(ValidCount,match);
  TCPut(IOBase+28,match);
  return 1+(turns-1-dropped)/2;
}

I64 IsChatStop(I64 token)
{
  if (token==TCWord(EndToken)) return 1;
  if (TCWord(Profile)==500) return token==151643;
  if (TCWord(Profile)==1100 || TCWord(Profile)==4) return token<3;
  return token<17;
}

// Reject empty or whitespace-only opening pieces before ranking candidates.
// An initial stop is meaningful only when we can retry without prior turns.
I64 CanStartReply(I64 token,I64 hasHistory)
{
  I64 p,end;
  if (IsChatStop(token)) return hasHistory;
  p=TCWord(Offsets+4*token);
  end=TCWord(Offsets+4*token+4);
  while (p<end) {
    if (TCByte(Vocab+p)>32) return 1;
    p++;
  }
  return 0;
}

I64 SampleNext(I64 hasHistory)
{
  I64 i,k,count=1,temp=TCWord(IOBase+12),seed,n=TCWord(VocabSize),coder=TCWord(Profile)==500;
  I64 first= !TCWord(IOBase+24);
  F64 v,sum=0.0,peak,r;
  if (temp) count=24;
  for (i=0;i<count;i++) {
    TCPutF(Best+4*i,-1000000000.0);
    TCPut(Ids+4*i,2);
  }
  for (i=0;i<n;i++) {
    if (coder) {
      if (i>151645 || i==151644) continue;
    } else if (TCWord(Profile)==1100 || TCWord(Profile)==4) {
      if (i<2) continue;
    } else if (i>2 && i<17) continue;
    v=TCFloat(Logits+4*i);
    k=count-1;
    if (!(v>TCFloat(Best+4*k))) continue;
    if (first && !CanStartReply(i,hasHistory)) continue;
    while (k>0 && v>TCFloat(Best+4*k-4)) {
      TCPutF(Best+4*k,TCFloat(Best+4*k-4));
      TCPut(Ids+4*k,TCWord(Ids+4*k-4));
      k--;
    }
    TCPutF(Best+4*k,v);
    TCPut(Ids+4*k,i);
  }
  if (!temp) return TCWord(Ids);
  peak=TCFloat(Best);
  for (k=0;k<count;k++) {
    v=ChatExp((TCFloat(Best+4*k)-peak)*100.0/temp);
    TCPutF(Best+4*k,v);
    sum+=v;
  }
  seed=(TCWord(IOBase+16)*1664525+1013904223)&0xffffffff;
  TCPut(IOBase+16,seed);
  r=sum*seed/4294967296.0;
  for (k=0;k<count;k++) {
    r-=TCFloat(Best+4*k);
    if (r<=0.0) return TCWord(Ids+4*k);
  }
  return TCWord(Ids);
}
I64 AppendToken(I64 token,I64 pos)
{
  I64 start=TCWord(Offsets+4*token),end=TCWord(Offsets+4*token+4);
  I64 n=TCWord(IOBase+20),count=TCWord(IOBase+24)+1;
  if (end<=start || end>2097152 || n+end-start>32768) return -3;
  while (start<end) {
    TCPutB(OutBytes+n,TCByte(Vocab+start));
    start++;
    n++;
  }
  TCPut(IOBase+20,n);
  TCPut(IOBase+24,count);
  if (count>=TCWord(IOBase+8) || pos>=1024) return 6;
  TCPut(Tokens+4*pos,token);
  return 3;
}

#include "::/Small.HC"

I64 OutputMatrix()
{
  if (TCWord(Profile)==1100) return TCWord(Desc+200);
  return TCWord(Embeddings);
}
// GPURequest extensions 12 and 13 are bounded DMA to/from the work area.
// The driver only multiplies matrices. Position, vocabulary and decoding
// never pass to the driver.
I64 TileHeight()
{
  // Each tile fits one 64 MiB storage binding and uses whole workgroups.
  I64 rows=(67108864/(40*(TCWord(Width)/32))/64)*64;
  if (rows>TCWord(VocabSize)) rows=TCWord(VocabSize);
  return rows;
}
I64 MatrixSlot(I64 index)
{
  if (!index) return 1;
  return 3+index;
}

I64 AcceleratedProduct()
{
  I64 start=0,tile=TileHeight(),count=TCWord(VocabSize),i=0,n;
  if (GPUCall(12,2,AVec,TCWord(Width)*4)!=1) return 0;
  while (start<count) {
    n=count-start;
    if (n>tile) n=tile;
    if (GPUDispatch(1,0x030200+MatrixSlot(i),n/64)!=1) return 0;
    if (GPUCall(7,3,NULL,n*4)!=1) return 0;
    if (GPURequest(13,0,Logits+start*4,n*4)!=n*4) return 0;
    start+=n;
    i++;
  }
  return 1;
}
I64 TestProduct()
{
  I64 i=0,n,p,tile=TileHeight(),slot,start=0,size,count=TCWord(VocabSize);
  I64 d=TCWord(Width),rowBytes=40*(d/32),matrix=OutputMatrix();
  F64 diff;
  if (GPUInit()!=1) return 0;
  if (GPUAdapter()!=TCWord(IOBase+40)) return 0;
  if (GPUCompile(1,"::/Projection.WGSL")!=1) return 0;
  if (GPUAlloc(2,d*4)!=1) return 0;
  if (GPUAlloc(3,tile*4)!=1) return 0;
  while (start<count) {
    size=count-start;
    if (size>tile) size=tile;
    size*=rowBytes;
    slot=MatrixSlot(i);
    if (GPUAlloc(slot,size)!=1) return 0;
    p=0;
    while (p<size) {
      n=size-p;
      if (n>4194304) n=4194304;
      if (GPUCall(12,slot,matrix+start*rowBytes+p,n,p)!=1) return 0;
      p+=n;
    }
    start+=tile;
    i++;
  }
  for (i=0;i<d;i++) TCPutF(AVec+4*i,((i%13)-6)*0.125);
  MatVec(Reference,matrix,AVec,count,d/32);
  if (!AcceleratedProduct()) return 0;
  for (i=0;i<count*4;i+=4) {
    diff=TCFloat(Reference+i)-TCFloat(Logits+i);
    if (!(diff>= -0.005 && diff<=0.005)) return 0;
  }
  return 1;
}

U0 TestDriver()
{
  I64 result;
  TCPut(UseGPU,0);
  TCPut(GPUStatus,0);
  GPUClose();
  if (TCWord(AllowSoftware)==2) {
    TCPut(IOBase,1);
    return;
  }
  result=MatrixTest();
  TCPut(IOBase+44,result);
  if (result==4) {
    if (TestProduct()) {
      TCPut(GPUStatus,1);
      if ((TCWord(IOBase+40)==1 && TCWord(AllowSoftware)==0) || TCWord(AllowSoftware)==1) TCPut(UseGPU,1);
    } else {
      GPUClose();
      TCPut(GPUStatus,2);
    }
  }
  TCPut(IOBase,1);
}

U0 ChatRun()
{
  I64 layer,pos,token,users,ok,stride,layers=TCWord(LayerCount),retry=0;
  TCPut(GPUCount,0);
  TCPut(WorkStage,1);
  if (!TCWord(IOBase+16)) TCPut(IOBase+16,GetTSC);
  if (TCWord(Profile)==1100) users=TinyPrompt();
  else users=Prepare(0);
  if (TCWord(IOBase)==4) return;
  if (users<1) {
    TCPut(IOBase,users);
    return;
  }
  pos=TCWord(IOBase+28);
  TCPut(IOBase,3);
  while (TCWord(IOBase)==3) {
    TCPut(WorkStage,2+retry);
    ReadEmbedding(TCWord(Tokens+4*pos));
    // Yield more often for wider models and longer contexts. Each wake
    // is subject to the normal TempleOS instruction budget.
    stride=4;
    if (TCWord(Profile)==135) stride=10;
    if (pos>=128) stride=2;
    if (pos>=512 || TCWord(Profile)==1700) stride=1;
    for (layer=0;layer<layers;layer++) {
      Transformer(layer,pos);
      if ((layer+1)%stride==0 || layer+1==layers) {
        Sleep(1);
        if (TCWord(IOBase)==4) return;
      }
    }
    TCPut(Cached+4*pos,TCWord(Tokens+4*pos));
    pos++;
    TCPut(ValidCount,pos);
    TCPut(IOBase+28,pos);
    if (pos>=TCWord(IOBase+32)) {
      TCPut(WorkStage,3+retry);
      RMSNorm(AVec,XVec,TCWord(FinalNorm));
      ok=0;
      if (TCWord(UseGPU)) {
        ok=AcceleratedProduct();
        if (ok) TCPut(GPUCount,TCWord(GPUCount)+1);
        else {
          TCPut(UseGPU,0);
          TCPut(GPUStatus,3);
          GPUClose();
        }
        if (TCWord(IOBase)==4) return;
      }
      if (!ok) MatVec(Logits,OutputMatrix(),AVec,TCWord(VocabSize),TCWord(Width)/32);
      token=SampleNext(users>1);
      if (IsChatStop(token)) {
        // Rebuild a fresh prompt in this guest, reusing only matching KV
        // entries. The input transcript and the visible chat stay intact.
        if (!TCWord(IOBase+24) && users>1 && !retry) {
          retry=Retried;
          TCPut(WorkStage,1+retry);
          users=Prepare(1);
          if (TCWord(IOBase)==4) return;
          if (users<1) {
            TCPut(IOBase,users);
            return;
          }
          pos=TCWord(IOBase+28);
          continue;
        }
        TCPut(IOBase,5);
        return;
      }
      TCPut(IOBase,AppendToken(token,pos));
    }
    Sleep(1);
  }
}
// Read-only source viewer. Only these fixed RedSea paths are exported.
U0 ShowSource(U8 *path,I64 dst,I64 cap)
{
  I64 n=0,i;
  U8 *s=FileRead(path,&n);
  if (s) {
    if (n>0 && n<=cap) {
      for (i=0;i<n;i++) TCPutB(dst+i,s[i]);
      TCPutB(dst+n,0);
    }
    Free(s);
  }
}

U0 TempleChat()
{
  I64 state;
  ShowSource("::/TempleChat.HC",2000000,32768);
  ShowSource("::/GPU.HC",2040000,8192);
  ShowSource("::/Projection.WGSL",2050000,4096);
  if (TCWord(Desc)!=0x324d4354) return;
  TCPut(ActiveID,TCWord(Profile));
  TCPut(IOBase+52,TCWide());
  TCPut(IOBase,1);
  while (1) {
    state=TCWord(IOBase);
    if (state==2) {
      if (TCWord(Profile)<=4) SmallRun();
      else ChatRun();
    }
    if (state==4) TCPut(IOBase,8);
    if (state==7) TestDriver();
    Sleep(1);
  }
}
TempleChat;
