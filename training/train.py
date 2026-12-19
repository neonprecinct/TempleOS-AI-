"""Train the small bundled character completion demo on local CPU."""
from pathlib import Path
import hashlib, struct
import numpy as np

root = Path(__file__).resolve().parent
rng = np.random.default_rng(42)
pairs = [line.split('|') for line in (root/'dialogue.txt').read_text().splitlines()]
D, H, L = 128, 4, 5
T = max(len(a+b) for a,b in pairs)
ids = np.zeros((len(pairs),T+1),np.int32)
mask = np.zeros((len(pairs),T),np.float32)
for i,(a,b) in enumerate(pairs):
    ids[i,:len(a+b)] = [ord(ch)-22 for ch in a+b]
    mask[i,len(a)-1:len(a+b)] = 1
freq = np.outer(np.arange(T),10000.**(-np.arange(0,32,2)/32)).astype('f')
cos,sin = np.cos(freq),np.sin(freq)
def rotate(x,s):
    a,b = x[...,::2],x[...,1::2]
    return np.stack([a*cos-b*s,b*cos+a*s],-1).reshape(x.shape)

def softmax(x):
    e=np.exp(x-x.max(-1,keepdims=True))
    return e/e.sum(-1,keepdims=True)

def weight(*shape):
    return rng.normal(0,.02,shape).astype('f')
def gamma():
    return np.ones(D,'f')
p=[weight(128,D)]
for _ in range(L):
    p.extend([gamma(),weight(D,3*D),weight(D,D),gamma(),weight(4*D,D),weight(D,4*D)])
p.append(gamma())
m,v=([np.zeros_like(w) for w in p] for _ in range(2))
causal=np.triu(np.ones((T,T),'f'),1)*-1e9
def norm(x,g):
    inv=1/np.sqrt(np.mean(x*x,-1,keepdims=True)+1e-8)
    z=x*inv
    def back(d):
        h=d*g
        return (h-z*np.mean(h*z,-1,keepdims=True))*inv,(d*z).sum(0)
    return z*g,back

def block(x,weights):
    g1,wq,wo,g2,down,up=weights
    a,b1=norm(x,g1)
    q,k,v=(a@wq).reshape(-1,T,3,H,32).transpose(2,0,3,1,4)
    q,k=rotate(q,sin),rotate(k,sin)
    prob=softmax((q@k.swapaxes(-1,-2))*.176776695+causal)
    att=(prob@v).transpose(0,2,1,3).reshape(-1,D)
    b,b2=norm(x+att@wo,g2)
    h=b@up
    t=np.tanh(.79788456*(h+.044715*h**3))
    act=.5*h*(1+t)
    def back(d):
        ddown=act.T@d
        dh=(d@down.T)*(.5*(1+t)+.5*h*(1-t*t)*.79788456*(1+.134145*h*h))
        db,dg2=b2(dh@up.T)
        d=d+db
        da=(d@wo.T).reshape(-1,T,H,32).transpose(0,2,1,3)
        dp=da@v.swapaxes(-1,-2)
        ds=prob*(dp-(prob*dp).sum(-1,keepdims=True))*.176776695
        dq=rotate(ds@k,-sin)
        dk=rotate(ds.swapaxes(-1,-2)@q,-sin)
        dv=prob.swapaxes(-1,-2)@da
        dz=np.stack([dq,dk,dv],2).transpose(0,3,2,1,4).reshape(-1,3*D)
        dx,dg1=b1(dz@wq.T)
        return d+dx,[dg1,a.T@dz,att.T@d,dg2,ddown,b.T@dh]
    return x+att@wo+act@down,back

for step in range(1,241):
    idx=rng.choice(len(pairs),5,replace=False)
    xids=ids[idx,:-1].ravel()
    y=ids[idx,1:].ravel()
    scale=mask[idx].ravel()
    x=p[0][xids]
    tape=[]
    for j in range(1,len(p)-1,6):
        x,back=block(x,p[j:j+6])
        tape.append(back)
    z,bn=norm(x,p[-1])
    dl=softmax(z@p[0].T)
    rows=np.arange(len(y))
    loss=-(np.log(dl[rows,y]+1e-10)*scale).sum()/scale.sum()
    dl[rows,y]-=1
    dl*=scale[:,None]/scale.sum()
    grad,dg=bn(dl@p[0])
    grads=[dg]
    for back in reversed(tape):
        grad,dw=back(grad)
        grads=dw+grads
    de=dl.T@z
    np.add.at(de,xids,grad)
    grads.insert(0,de)
    lr=.0018*min(1,step/10)*(1-.7*step/240)
    for w,g,u,r in zip(p,grads,m,v,strict=True):
        u*=.9
        u+=.1*g
        r*=.99
        r+=.01*g*g
        w-=lr*u/(1-.9**step)/(np.sqrt(r/(1-.99**step))+1e-8)
    if step%20==0:
        print(step,float(loss),flush=True)
        raw=struct.pack('<4I',0x49504154,1,1000832,step)+b''.join(w.astype('<f4').tobytes() for w in p)
        assert len(raw)==4003344 and np.isfinite(loss)
        (root.parent/'ai'/'demo.bin').write_bytes(raw+hashlib.sha256(raw).digest())
