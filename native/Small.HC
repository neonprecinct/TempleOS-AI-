// Additional RedSea inference routines for desktop model slots.
// The shared merge table in these weights is ranked by SentencePiece score.
I64 Pieces(I64 dst,I64 src,I64 n)
{
  I64 part;
  while (n>0) {
    part=n;
    if (part>48) part=48;
    dst=EncodePiece(dst,src,part);
    n-=part;
    src+=part;
  }
  return dst;
}
I64 FixedWords(I64 dst,U8 *text)
{
  I64 n;
  for (n=0;text[n];n++) TCPutB(SystemText+n,text[n]);
  return Pieces(dst,SystemText,n);
}
I64 TinyPrompt()
{
  I64 j,n=TCWord(IOBase+4)-4;
  if (n<=0 || n>4096 || TCWord(InBytes)!=n) return -2;
  TCPut(Tokens,1);
  j=FixedWords(Tokens+4," <|user|>\n");
  j=Pieces(j,InBytes+4,n);
  TCPut(j,2);
  j=FixedWords(j+4,"\n<|assistant|>\n");
  n=(j-Tokens)/4;
  if (n+TCWord(IOBase+8)>1024) return -2;
  TCPut(IOBase+32,n);
  TCPut(ValidCount,0);
  return 1;
}

// Float32 row-major matrices. TempleGPT uses [inputs,outputs] and the
// story model uses [outputs,inputs]. No host tensor library is called.
U0 FloatMat(I64 dst,I64 w,I64 src,I64 rows,I64 cols,I64 stride)
{
  I64 i,j,p,step=4;
  F64 sum;
  if (stride) step=4*stride;
  for (i=0;i<rows;i++) {
    p=w;
    sum=0.0;
    for (j=0;j<cols;j++) {
      sum+=TCFloat(p)*TCFloat(src+4*j);
      p+=step;
    }
    TCPutF(dst+4*i,sum);
    if (stride) w+=4;
    else w+=4*cols;
  }
}
U0 SmallRotate(I64 vec,I64 count,I64 pos,I64 story)
{
  I64 base,j,angle,x,y,span=32;
  F64 c,s,re,im;
  if (story) span=8;
  for (base=vec;base<vec+count*4;base+=4*span) {
    angle=Angles+pos*256;
    for (j=0;j<span/2;j++) {
      x=base+j*8;
      y=x+4;
      if (story) {
        x=base+j*4;
        y=x+2*span;
      }
      re=TCFloat(x);
      im=TCFloat(y);
      c=TCFloat(angle);
      s=TCFloat(angle+4);
      TCPutF(x,re*c-im*s);
      TCPutF(y,im*c+re*s);
      angle+=8;
    }
  }
}
U0 SmallLayer(I64 layer,I64 pos,I64 story)
{
  I64 i,d=TCWord(Width),kv=TCWord(KVWidth),ff=TCWord(Feed);
  I64 w=TCWord(Layers)+layer*TCWord(LayerStride),p=w+4*d;
  I64 keys=TCWord(KeyCache)+kv*4096*layer,values=TCWord(ValueCache)+kv*4096*layer;
  I64 k=keys+pos*kv*4,v=values+pos*kv*4;
  F64 a;
  RMSNorm(AVec,XVec,w);
  if (story) {
    FloatMat(QVec,w+TCWord(LayerIndex+8),AVec,d,d,0);
    FloatMat(k,w+TCWord(LayerIndex+12),AVec,kv,d,0);
    FloatMat(v,w+TCWord(LayerIndex+16),AVec,kv,d,0);
  } else {
    FloatMat(QVec,p,AVec,d,d,3*d);
    FloatMat(k,p+4*d,AVec,d,d,3*d);
    FloatMat(v,p+8*d,AVec,d,d,3*d);
    p+=12*d*d;
  }
  SmallRotate(QVec,d,pos,story);
  SmallRotate(k,kv,pos,story);
  for (i=0;i<TCWord(Heads);i++) AttentionHead(i,keys,values,pos);
  if (story) FloatMat(BVec,w+TCWord(LayerIndex+20),AVec,d,d,0);
  else FloatMat(BVec,p,AVec,d,d,d);
  Residual();
  if (story) {
    RMSNorm(AVec,XVec,w+TCWord(LayerIndex+4));
    FloatMat(Hidden,w+TCWord(LayerIndex+24),AVec,ff,d,0);
    FloatMat(UpVec,w+TCWord(LayerIndex+28),AVec,ff,d,0);
    for (i=0;i<ff*4;i+=4) {
      a=TCFloat(Hidden+i);
      TCPutF(Hidden+i,a*TCFloat(UpVec+i)/(1.0+ChatExp(-a)));
    }
    FloatMat(BVec,w+TCWord(LayerIndex+32),Hidden,d,ff,0);
  } else {
    p+=4*d*d;
    RMSNorm(AVec,XVec,p);
    p+=4*d;
    FloatMat(Hidden,p+4*d*ff,AVec,ff,d,ff);
    for (i=0;i<ff*4;i+=4) {
      a=TCFloat(Hidden+i);
      TCPutF(Hidden+i,a/(1.0+ChatExp(-1.59576912*(a+0.044715*a*a*a))));
    }
    FloatMat(BVec,p,Hidden,d,ff,d);
  }
  Residual();
}
U0 SmallRun()
{
  I64 n=TCWord(IOBase+4)-4,story=TCWord(Profile)==4,d=TCWord(Width),i,j,p,pos=0,t,limit=TCWord(IOBase+8),seen=0;
  F64 peak;
  if (n<1 || n>1024 || TCWord(InBytes)!=n || limit<1 || limit>256) {
    TCPut(IOBase,-2);
    return;
  }
  if (story) {
    TCPut(Tokens,1);
    TCPutB(InBytes+3,32);
    n=(Pieces(Tokens+4,InBytes+3,n+1)-Tokens)/4;
    if (n+limit>512) {
      TCPut(IOBase,-2);
      return;
    }
  } else {
    if (n>=256) {
      TCPut(IOBase,-2);
      return;
    }
    if (n+limit>256) limit=256-n;
    for (i=0;i<n;i++) {
      t=TCByte(InBytes+4+i);
      if (t<32 || t>126) t=32;
      TCPut(Tokens+4*i,t-22);
    }
  }
  TCPut(IOBase+32,n);
  TCPut(IOBase,3);
  while (TCWord(IOBase)==3) {
    p=TCWord(Embeddings)+4*d*TCWord(Tokens+pos*4);
    for (j=0;j<d;j++) TCPutF(XVec+4*j,TCFloat(p+4*j));
    for (i=0;i<TCWord(LayerCount);i++) {
      SmallLayer(i,pos,story);
      Sleep(1);
      if (TCWord(IOBase)==4) return;
    }
    pos++;
    TCPut(IOBase+28,pos);
    if (pos>=n) {
      RMSNorm(AVec,XVec,TCWord(FinalNorm));
      FloatMat(Logits,TCWord(Embeddings),AVec,TCWord(VocabSize),d,0);
      if (story) {
        t=SampleNext(0);
        if (t==2) {
          TCPut(IOBase,5);
          return;
        }
        TCPut(IOBase,AppendToken(t,pos));
      } else {
        t=0;
        peak=TCFloat(Logits);
        for (j=10;j<=104;j++) {
          if (TCFloat(Logits+4*j)>peak) {
            t=j;
            peak=TCFloat(Logits+4*j);
          }
        }
        if (!t) {
          TCPut(IOBase,5);
          return;
        }
        TCPutB(OutBytes+seen,t+22);
        seen++;
        TCPut(IOBase+20,seen);
        TCPut(IOBase+24,seen);
        TCPut(Tokens+4*pos,t);
        if (seen>=limit) TCPut(IOBase,6);
      }
    }
    Sleep(1);
  }
}
