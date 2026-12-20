"""Desktop profiles. Generate only offsets, dictionaries and integrity records for Pages."""
from pack import *
from io import BytesIO
root=app/'ai/models'
specs={}
def digest(buf):return hashlib.sha256(buf).hexdigest()
def table(out,vocab,scores):
    raw=bytearray()
    offsets=[0]
    ids={}
    for i,s in enumerate(vocab):
        b=bytes([i-3]) if 3<=i<=258 else s.replace('▁',' ').encode()
        ids[b]=i
        raw.extend(b)
        offsets.append(len(raw))
    out.seek(256);out.write(np.array([ids[bytes([i])] for i in range(256)]+offsets,'<u4').tobytes())
    out.seek(MiB);out.write(raw)
    merges=np.zeros((524288,4),'<u4')
    for rank,i in enumerate(sorted(range(259,len(vocab)),key=lambda i:-scores[i])):
        token=raw[offsets[i]:offsets[i+1]]
        for j in range(1,len(token)):
            x=ids.get(bytes(token[:j]));y=ids.get(bytes(token[j:]))
            if x is None or y is None:continue
            slot=((x*2654435761+y*2246822519)&0xffffffff)>>13
            while merges[slot,0]:slot=(slot+1)&524287
            merges[slot]=[x+1,y,i,rank]
    out.seek(3*MiB);out.write(merges.tobytes())
def angles(out,dim):
    out.seek(11*MiB)
    a=np.outer(np.arange(1024),10000.**(-np.arange(dim//2)*2/dim))
    buf=np.zeros((1024,32,2),'<f4')
    buf[:,:dim//2]=np.stack((np.cos(a),np.sin(a)),axis=-1)
    out.write(buf.tobytes())
def header(out,id,d,ff,h,k,l,v,norm,emb,layer,stride,end,idx,output=0):
    out.seek(0); keys=BASE+end;values=keys+l*k*1024*4
    arena=2048 if id==1100 else 256
    fields=[0x324d4354,id,d,ff,h,k,l,v,norm,emb,layer,stride,keys,values,1,2,40,arena,values+l*k*1024*4,end]
    out.write(np.array(fields+idx,'<u4').tobytes())
    out.seek(200);out.write(struct.pack('<I',output))
    assert fields[18]<arena*MiB
    blob=out.getvalue()
    (web/'os'/f'{id}.tcm').write_bytes(gzip.compress(blob,compresslevel=6,mtime=0))
    specs[str(id)]=dict(id=str(id),size=end,layers=l,arena=arena,vocab=v,table=digest(blob),label={1:'TempleGPT 1M',2:'TempleGPT 10M',4:'TinyStories',1100:'TinyLlama'}[id])
    return blob
for id,d,h,l,params in [(1,128,4,5,1000832),(2,256,8,13,10263296)]:
    out=BytesIO();angles(out,32)
    emb=out.tell()+BASE
    layer=emb+128*d*4
    stride=(2*d+12*d*d)*4
    end=emb-BASE+4*params
    assert layer+stride*l+4*d==end+BASE
    header(out,id,d,d*4,h,d,l,128,layer+stride*l,emb,layer,stride,end,[])
    specs[str(id)].update(params=params)
story=root/'stories.safetensors'
with story.open('rb') as f:
    n=struct.unpack('<Q',f.read(8))[0]
    info=json.loads(f.read(n));data0=f.tell()
    tokens=json.loads((root/'stories.json').read_text())
    out=BytesIO();table(out,[t[0] for t in tokens],[t[1] for t in tokens]);angles(out,8)
    tensors=[];pos=out.tell()
    def add(name):
        global pos
        a,b=info['model.'+name+'.weight']['data_offsets']
        tensors.append([a+data0,pos,(b-a)//4,0,0])
        pos+=b-a
    emb=BASE+pos;add('embed_tokens')
    layer=BASE+pos
    for i in range(5):
        start=pos;idx=[]
        for name in ['input_layernorm','post_attention_layernorm','self_attn.q_proj','self_attn.k_proj','self_attn.v_proj','self_attn.o_proj','mlp.gate_proj','mlp.up_proj','mlp.down_proj']:
            idx.append(pos-start);add(f'layers.{i}.'+name)
    stride=pos-start
    norm=pos+BASE;add('norm')
    prefix=header(out,4,64,172,8,32,5,512,norm,emb,layer,stride,pos,idx)
    joined=bytearray(prefix);src=story.read_bytes()
    for a,b,n,*_ in tensors:joined.extend(src[a:a+4*n])
    specs['4'].update(raw=len(src),name=story.name,params=sum(t[2] for t in tensors),tensors=tensors,hashes=[digest(joined)])
with (root/'holyc-lora.gguf').open('rb') as f:
    m,t,start=gguf(f)
    assert m['adapter.lora.alpha']==8 and len(t)==192
    # Rank-eight A and B are consecutive, followed by the next projection.
    offsets=[]
    for i in range(24):
        base=t[f'blk.{i}.ffn_down.weight.lora_a'][2]
        offsets.append(start+base)
        for name,at in [('ffn_down',0),('attn_output',163840),('attn_q',229376),('attn_v',294912)]:
            assert t[f'blk.{i}.{name}.weight.lora_a'][2]==base+at
            assert t[f'blk.{i}.{name}.weight.lora_b'][2]==base+at+(131072 if name=='ffn_down' else 32768)
    specs['expert']=dict(offsets=offsets,sha=sha(root/'holyc-lora.gguf'))
name='tinyllama-1.1b-chat-v1.0.Q3_K_S.gguf'
rev='52e7645ba7c309695bec7ac98f4f005b139cf465'
expected='6d58c8fbdaa822b004d7ba473f9b9ad4d1ef7c2dd2c4cf9f9856451aa44bf0ca'
src=app/'local-models'/name
assert sha(src)==expected
with src.open('rb') as f:
    meta,tensors,base=gguf(f)
    out=BytesIO()
    table(out,meta['tokenizer.ggml.tokens'],meta['tokenizer.ggml.scores'])
    angles(out,64);pos=out.tell()
    layout=[]
    def add(name):
        global pos
        dims,fmt,off=tensors.pop(name+'.weight')
        count=int(np.prod(dims)); assert fmt in [0,11,14]
        layout.append([base+off,pos,count,fmt,0])
        pos+=count*4 if fmt==0 else count//32*40
    norm=BASE+pos;add('output_norm')
    emb=BASE+pos;add('token_embd')
    output=BASE+pos;add('output')
    layer=BASE+pos
    for i in range(22):
        start=pos;idx=[]
        for key in ['attn_norm','ffn_norm','attn_q','attn_k','attn_v','attn_output','ffn_gate','ffn_up','ffn_down']:
            idx.append(pos-start);add(f'blk.{i}.'+key)
    assert not tensors
    header(out,1100,2048,5632,32,256,22,32000,norm,emb,layer,pos-start,pos,idx,output)
    f.seek(0)
    hashes=[]
    while buf:=f.read(CHUNK):hashes.append(digest(buf))
    specs['1100'].update(raw=src.stat().st_size,name=name,params=sum(t[2] for t in layout),tensors=layout,rawHashes=hashes,
        url='https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF/resolve/'+rev+'/'+name)
(web/'legacy.js').write_text('// Generated by native/legacy.py. Desktop data profiles.\nexport const legacy='+json.dumps(specs,separators=(',',':'))+';\n')
