"""Repack Karpathy's stories260K legacy binary and tokenizer for local inference."""
import hashlib, json, struct, sys
from pathlib import Path
import numpy as np

src = Path(sys.argv[1])
dest = Path(__file__).resolve().parents[1]/'ai/models'
def read(name,sha):
    data=(src/name).read_bytes()
    if hashlib.sha256(data).hexdigest()!=sha:
        raise ValueError(name)
    return data

raw=read('stories260K.bin','b0a507e7ad0f626624f17112325e66691f9076d622e1d3274d103d00299f2696')
tok=read('tok512.bin','037cb335abb25d1fa9e8ecae30ed2a3a8ace9302862ebcdc05d51a6bbb10c312')
d,ff,layers,heads,kv,vocab,ctx=struct.unpack_from('<7i',raw)
width=d//heads
offset=28
data=bytearray()
header={'__metadata__':{'format':'pt','model':'Karpathy stories260K'}}
def add(name,shape,nhead=0):
    global offset
    n=int(np.prod(shape))*4
    w=raw[offset:offset+n]
    if nhead:
        # HF rotates the two half-vectors, llama.cpp rotates adjacent pairs.
        w=np.frombuffer(w,'<f4').reshape(nhead,width//2,2,d).transpose(0,2,1,3).tobytes()
    header[name+'.weight']=dict(dtype='F32',shape=shape,data_offsets=[len(data),len(data)+n])
    data.extend(w)
    offset+=n

add('model.embed_tokens',[vocab,d])
for name,shape,h in [
    ('input_layernorm',[d],0),('self_attn.q_proj',[d,d],heads),
    ('self_attn.k_proj',[kv*width,d],kv),('self_attn.v_proj',[kv*width,d],0),
    ('self_attn.o_proj',[d,d],0),('post_attention_layernorm',[d],0),
    ('mlp.gate_proj',[ff,d],0),('mlp.down_proj',[d,ff],0),('mlp.up_proj',[ff,d],0)]:
    for i in range(layers):
        add(f'model.layers.{i}.'+name,shape,h)
add('model.norm',[d])
assert offset+ctx*width*4==len(raw)
meta=json.dumps(header,separators=(',',':')).encode()
meta+=b' '*(-len(meta)%8)
(dest/'stories.safetensors').write_bytes(struct.pack('<Q',len(meta))+meta+data)
tokens=[]
offset=4
for i in range(vocab):
    score,n=struct.unpack_from('<fi',tok,offset)
    offset+=8
    token=tok[offset:offset+n].decode().replace(' ','▁')
    offset+=n
    if i<3:token=['<unk>','<s>','</s>'][i]
    tokens.append([token,score,2 if i==0 else 3 if i<3 else 6 if i<259 else 1])
assert offset==len(tok)
(dest/'stories.json').write_text(json.dumps(tokens,ensure_ascii=False,separators=(',',':')))
print(len(data)//4,'parameters')
