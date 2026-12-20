"""Repack verified GGUF tensors into data-only TempleOS model images.

Run after obtaining the pinned files, e.g. python3 native/pack.py --fetch
Missing downloads require explicit --fetch. All inference is in TempleChat.HC.
"""
import os, sys, hashlib, struct, json, urllib.request, shutil
from pathlib import Path
import numpy as np, gzip
web=Path(__file__).resolve().parents[1]/"chat"

app = Path(__file__).resolve().parent.parent
upstream = Path(os.environ.get('TEMPLE_SOURCE',app)).resolve()
data = app/'.build'
data.mkdir(exist_ok=True)
dest = data/'packed'
dest.mkdir(exist_ok=True,parents=True)
MiB=1<<20
BASE=8*MiB
CHUNK=16*MiB
# id, display name, size, input, output, source, revision, sha256, architecture
profiles=[
 (135,'SmolLM2','135M',upstream/'ai/models/smol.gguf','smol.bin','SmolLM2-135M-Instruct-Q4_0.gguf',
  '09816acd5d99df7be770d85ea30822623dab342c','bcc3af2849ad6095af57e9b5cd43775256efdc66e306acb529172f92d0c04b03',
  (576,1536,9,3,30,49152)),
 (360,'SmolLM2','360M',app/'local-models/SmolLM2-360M-Instruct-Q8_0.gguf','smol360.bin','SmolLM2-360M-Instruct-Q8_0.gguf',
  '7be6f65f1db715fe5dc5a4634c0d459b4eed42ec','c004ac34cce45e03e4452bca472535bc371fcb0d07ae560bba2c57ce4a284b7b',
  (960,2560,15,5,32,49152)),
 (500,'Qwen2.5 Coder','0.5B',app/'local-models/Qwen2.5-Coder-0.5B-Instruct-Q8_0.gguf','coder.bin','Qwen2.5-Coder-0.5B-Instruct-Q8_0.gguf',
  '69a2c192eed24297fb09a34d8ba948b8624cc3e2','f9007c4976d90b1ed5aa624de5d0f70a72afbdea887bc4dbcd48070258812558',
  (896,4864,14,2,24,151936)),
 (1700,'SmolLM2','1.7B',upstream/'local-models/SmolLM2-1.7B-Instruct-Q4_0.gguf','smol17.bin',
  'SmolLM2-1.7B-Instruct-Q4_0.gguf','1f03464768bfcc0319fc50da8ff5fb20b6417ba2',
  '99b866e77adee858930244229afa833dbe3372a7bf122905ea506119c6911ae8',
  (2048,8192,32,32,24,49152))
]

def sha(path):
    with path.open('rb') as f: return hashlib.file_digest(f,'sha256').hexdigest()

def obtain(path,filename,revision,digest):
    cache=data/filename
    if not path.exists():
        other=app/'local-models'/filename
        path=other if other.exists() else cache
    if not path.exists() and '--fetch' in sys.argv:
        name=filename.rsplit('-',1)[0]
        url=f'https://huggingface.co/bartowski/{name}-GGUF/resolve/{revision}/{filename}'
        part=cache.with_suffix('.part')
        with urllib.request.urlopen(url,timeout=120) as src, part.open('wb') as out:
            shutil.copyfileobj(src,out,1<<20)
        if sha(part)!=digest: raise ValueError(f'Wrong digest for {filename}')
        part.replace(cache)
    if not path.exists(): raise FileNotFoundError(f'{filename} missing. Supply it under {data} or use --fetch.')
    if sha(path)!=digest: raise ValueError(f'Wrong digest for {path}')
    return path

def gguf(f):
    def num(fmt='I'):
        return struct.unpack('<'+fmt,f.read(struct.calcsize('<'+fmt)))[0]
    def string(): return f.read(num('Q')).decode()
    def get(t):
        if t==8: return string()
        if t==9:
            typ=num()
            return [get(typ) for _ in range(num('Q'))]
        return num('BbHhIif?xxQqd'[t])
    assert f.read(4)==b'GGUF' and num()==3
    n,m=num('Q'),num('Q')
    meta={string():get(num()) for _ in range(m)}
    tensors={}
    for _ in range(n):
        name=string()
        dims=[num('Q') for _ in range(num())]
        tensors[name]=(dims,num(),num('Q'))
    return meta,tensors,(f.tell()+31)&~31

def dictionary(out,meta):
    # All 256 byte symbols, followed by a uint32 offset per vocabulary entry.
    direct=list(range(33,127))+list(range(161,173))+list(range(174,256))
    mapping={chr(i):i for i in direct}
    mapping.update({chr(256+i):b for i,b in enumerate(b for b in range(256) if b not in direct)})
    tokens=meta['tokenizer.ggml.tokens']
    ids={s:i for i,s in enumerate(tokens)}
    out.seek(256)
    out.write(np.asarray([ids.get(c,ids['?']) for c,b in sorted(mapping.items(),key=lambda v:v[1])],'<u4').tobytes())
    offsets=[0]
    raw=bytearray()
    for token in tokens:
        raw.extend(mapping.get(c,63) for c in token)
        offsets.append(len(raw))
    out.write(np.asarray(offsets,'<u4').tobytes())
    assert out.tell()<MiB and len(raw)<2*MiB
    out.seek(MiB)
    out.write(raw)
    # Qwen's vocabulary exceeds 65536, so use two full uint32 fields.
    table=np.zeros((524288,4),dtype='<u4')
    for rank,merge in enumerate(meta['tokenizer.ggml.merges']):
        a,b=merge.split(' ')
        x,y=ids[a],ids[b]
        slot=((x*2654435761+y*2246822519)&0xffffffff)>>13
        for _ in range(128):
            if not table[slot,0]:break
            slot=(slot+1)&524287
        else: raise ValueError('BPE hash chain overflow')
        table[slot]=x+1,y,ids[a+b],rank
    out.seek(3*MiB)
    out.write(table.tobytes())

def expand_q6(rows):
    # GGML Q6_K has a signed scale for each group of 16. Requantize the
    # tied embedding only to conventional groups of 32 signed bytes.
    n=len(rows)
    low=rows[:,:128].reshape(n,2,2,32)
    high=rows[:,128:192].reshape(n,2,32)
    scales=rows[:,192:208].view('i1')
    d=rows[:,208:].copy().view('<f2').astype('f4')
    raw=np.empty((n,2,4,32),dtype='i1')
    for k in range(4):
        lo=(low[:,:,k%2,:]>>(4*(k//2)))&15
        hi=(high>>(2*k))&3
        raw[:,:,k]=((hi<<4)|lo).astype('i1')-32
    w=(raw.reshape(n,16,16)*(scales*d)[:,:,None]).reshape(-1,32)
    scale=np.maximum(np.abs(w).max(axis=1)/127,1e-30)
    return scale,np.rint(w/scale[:,None]).astype('i1')

def convert(f,out,profile,shape,layout_map):
    meta,tensors,base=gguf(f)
    d,ff,heads,kvheads,layers,vocab=shape
    arch=meta['general.architecture']
    def cfg(name):return meta[arch+'.'+name]
    assert (cfg('embedding_length'),cfg('feed_forward_length'),cfg('attention.head_count'),
      cfg('attention.head_count_kv'),cfg('block_count'),len(meta['tokenizer.ggml.tokens']))==shape
    assert d==heads*64 and heads%kvheads==0 and 'output.weight' not in tensors
    kv=kvheads*64
    coder=arch=='qwen2'
    assert coder==(profile==500)
    packed=profile==1700
    def addr():return BASE+out.tell()
    def tensor(key,expected):
        dims,fmt,off=tensors.pop(key)
        assert dims==expected,(key,dims,expected)
        f.seek(base+off)
        count=int(np.prod(dims))
        layout_map.append([base+off,out.tell(),count,fmt,int(packed and key!='token_embd.weight' and fmt!=0)])
        if fmt==0:
            out.write(f.read(count*4))
            return
        four=packed and key!='token_embd.weight'
        width={8:34,2:18,3:20,14:210}[fmt]
        assert not four or fmt in (2,3)
        left=count//(256 if fmt==14 else 32)
        while left:
            size=min(left,8192 if fmt==14 else 131072)
            rows=np.fromfile(f,np.uint8,size*width).reshape(-1,width)
            record=[('scale','<f4'),('bias','<f4'),('weights','i1',16 if four else 32)]
            blocks=np.zeros(size*(8 if fmt==14 else 1),dtype=record)
            if fmt==14:
                blocks['scale'],blocks['weights']=expand_q6(rows)
            else:
                blocks['scale']=rows[:,:2].copy().view('<f2').ravel()
                if fmt==3:blocks['bias']=rows[:,2:4].copy().view('<f2').ravel()
                if four:
                    if fmt==2: blocks['bias']=-8*blocks['scale']
                    blocks['weights']=rows[:,-16:].view('i1')
                elif fmt==8:blocks['weights']=rows[:,2:].view('i1')
                else:
                    q=rows[:,-16:]
                    blocks['weights']=np.concatenate([q&15,q>>4],axis=1).astype('i1')-(8 if fmt==2 else 0)
            out.write(blocks.tobytes())
            left-=size
    dictionary(out,meta)
    angles=np.outer(np.arange(1024),float(cfg('rope.freq_base'))**(-np.arange(32)/32))
    out.write(np.stack([np.cos(angles),np.sin(angles)],axis=-1).astype('<f4').tobytes())
    norm=addr()
    tensor('output_norm.weight',[d])
    emb=addr()
    tensor('token_embd.weight',[d,vocab])
    layer_base=addr()
    for i in range(layers):
        start=addr()
        idx=[]
        def add(name,*dims):
            idx.append(addr()-start)
            tensor(f'blk.{i}.'+name,list(dims))
        add('attn_norm.weight',d)
        add('ffn_norm.weight',d)
        for name,r,c in [('attn_q',d,d),('attn_k',d,kv),('attn_v',d,kv),('attn_output',d,d),
                ('ffn_gate',d,ff),('ffn_up',d,ff),('ffn_down',ff,d)]:
            add(name+'.weight',r,c)
        if coder:
            for name,length in [('attn_q',d),('attn_k',kv),('attn_v',kv)]:add(name+'.bias',length)
        if i==0:layout=idx,addr()-start
        assert layout==(idx,addr()-start)
    assert not tensors
    keys=addr()
    values=keys+kv*layers*1024*4
    end=values+kv*layers*1024*4
    arena=next(m for m in (256,512,1024,2048) if end<=m*MiB)
    im_start=meta['tokenizer.ggml.tokens'].index('<|im_start|>')
    eos=meta['tokenizer.ggml.eos_token_id']
    out.seek(0)
    fields=[0x324d4354,profile,d,ff,heads,kv,layers,vocab,norm,emb,layer_base,layout[1],
            keys,values,im_start,eos,24 if packed else 40,arena,end,keys-BASE]
    out.write(np.array(fields+idx,'<u4').tobytes())
    return arena

if __name__=='__main__':
    catalog=[]
    layouts={}
    for profile,name,label,source,file,filename,rev,digest,shape in profiles:
        if profile==1700 and os.environ.get('TEMPLE_17'):source=Path(os.environ['TEMPLE_17'])
        print('Packing',filename,flush=True)
        src=obtain(source,filename,rev,digest)
        temp=dest/(file+'.tmp')
        with src.open('rb') as f, temp.open('wb') as out:
            layout_map=[]
            arena=convert(f,out,profile,shape,layout_map)
        with temp.open('rb') as f:
            table=f.read(layout_map[0][1])
        (web/'os'/f'{profile}.tcm').write_bytes(gzip.compress(table,compresslevel=6,mtime=0))
        layouts[str(profile)]=dict(raw=src.stat().st_size,sha=digest,name=filename,rev=rev,
                         params=sum(t[2] for t in layout_map),tensors=layout_map)
        hashes=[]
        with temp.open('rb') as f:
            while chunk:=f.read(CHUNK):hashes.append(hashlib.sha256(chunk).hexdigest())
        size=temp.stat().st_size
        catalog.append(dict(id=str(profile),name=name,label=label,file=file,size=size,arena=arena,
                            layers=shape[4],vocab=shape[5],hashes=hashes))
        temp.replace(dest/file)
        print(size,'bytes, arena',arena,'MiB',flush=True)
    (web/'models.js').write_text('// Generated by native/pack.py. Verified local model files only.\nexport const chunkSize='+str(CHUNK)+';\nexport const models='+json.dumps(catalog,indent=2)+';\n')

    (web/'layouts.js').write_text('// Generated by native/pack.py. Data offsets only.\nexport const layouts='+json.dumps(layouts,separators=(',',':'))+';\n')
