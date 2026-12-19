"""CPU-only smoke test of the exact bundled weights without a browser."""
import hashlib
from pathlib import Path
import struct
import numpy as np

file = Path('ai/demo.bin').read_bytes()
assert hashlib.sha256(file[:-32]).digest() == file[-32:]
assert struct.unpack_from('<4I',file)==(0x49504154,1,1000832,240)
w = np.frombuffer(file[16:-32],'<f4')
emb = w[:16384].reshape(128,128)

def norm(x,g):
    return x*g/np.sqrt((x*x).mean(-1,keepdims=True)+1e-8)

def reply(prompt):
    out=''
    cache=[[] for _ in range(5)]
    for pos in range(len(prompt)+31):
        x=emb[ord((prompt+out)[pos])-22]
        theta=pos*10000.**(-np.arange(0,32,2)/32)
        for layer in range(5):
            b=16384+196864*layer
            p=w[b:b+196864]
            a=norm(x,p[:128])
            q,k,v=(a@p[128:49280].reshape(128,384)).reshape(3,4,32)
            for z in (q,k):
                z[:,::2],z[:,1::2]=(z[:,::2]*np.cos(theta)-z[:,1::2]*np.sin(theta),
                                     z[:,1::2]*np.cos(theta)+z[:,::2]*np.sin(theta))
            cache[layer].append((k,v))
            keys,values=np.stack(cache[layer],axis=1)
            s=(q*keys).sum(-1)/np.sqrt(32.)
            e=np.exp(s-s.max(0))
            att=((e/e.sum(0))[...,None]*values).sum(0)
            x=x+att.ravel()@p[49280:65664].reshape(128,128)
            h=norm(x,p[65664:65792])@p[131328:].reshape(128,512)
            x=x+(.5*h*(1+np.tanh(.79788456*(h+.044715*h**3))))@p[65792:131328].reshape(512,128)
        if pos+1>=len(prompt):
            token=int(np.argmax(norm(x,w[-128:])@emb.T))
            if not token: break
            out+=chr(token+22)
    return out

for line in Path('training/dialogue.txt').read_text().splitlines():
    prompt,expected=line.split('|')
    got=reply(prompt)
    print(prompt,got)
    assert got==expected,(prompt,expected,got)
