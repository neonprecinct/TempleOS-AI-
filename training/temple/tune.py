"""Train GGUF LoRA on the exact dequantized SmolLM2-1.7B Q4_0 file.
Uses GGML interleaved rotary weights directly. No separate HF model download.
"""
import hashlib, json, math, random, sys, time
from pathlib import Path
import gguf
import numpy as np
import torch
import torch.nn.functional as F
from tokenizers import Tokenizer

work=Path(sys.argv[1])
report=Path(__file__).with_name('status.json')
status=dict(phase='Loading weights',note='Preparing the 1.7B model on the Radeon GPU.',history=[],validation=[])
def update(**changes):
    status.update(changes,time=time.time())
    tmp=report.with_name('status-new.json')
    tmp.write_text(json.dumps(status))
    tmp.replace(report)
update()

base=Path('local-models/SmolLM2-1.7B-Instruct-Q4_0.gguf')
def check(path, expected):
    with path.open('rb') as f:
        if hashlib.file_digest(f,'sha256').hexdigest()!=expected:
            raise ValueError(str(path))
check(base,'99b866e77adee858930244229afa833dbe3372a7bf122905ea506119c6911ae8')
check(work/'tokenizer.json','9ca9acddb6525a194ec8ac7a87f24fbba7232a9a15ffa1af0c1224fcd888e47c')
tok=Tokenizer.from_file(str(work/'tokenizer.json'))
def ids(text):
    return tok.encode(text,add_special_tokens=False).ids
system=Path(__file__).with_name('role.txt').read_text().strip()
def prompt(q):
    return ids(f'<|im_start|>system\n{system}<|im_end|>\n<|im_start|>user\n{q}<|im_end|>\n<|im_start|>assistant\n')
def example(r):
    start=prompt(r['question'])
    tail=ids(r['answer'])+[2]
    return start+tail[:-1],[-100]*(len(start)-1)+tail

torch.manual_seed(724)
rng=random.Random(724)
device='cuda'
dtype=torch.bfloat16
rank=8
print(torch.__version__,torch.cuda.get_device_properties(0),flush=True)
weights={}
params={}
reader=gguf.GGUFReader(str(base))
for t in reader.tensors:
    # Chunk large mixed-precision tensors to limit peak system memory.
    w=torch.empty(tuple(map(int,t.shape[::-1])),device=device,dtype=dtype)
    for i in range(0,len(w),2048):
        w[i:i+2048].copy_(torch.from_numpy(gguf.dequantize(t.data[i:i+2048],t.tensor_type).copy()))
    weights[t.name]=w
    if t.name.split('.')[-2] in ('attn_q','attn_v','attn_output','ffn_down'):
        a=torch.empty(rank,w.size(1),device=device).normal_(std=1/math.sqrt(w.size(1)))
        b=torch.zeros(w.size(0),rank,device=device)
        params[t.name]=(a.requires_grad_(),b.requires_grad_())
del reader
print('Loaded',len(weights),'tensors. Trainable',sum(p.numel() for ab in params.values() for p in ab),flush=True)
angles=torch.outer(torch.arange(512,device=device),130000.**(-torch.arange(32,device=device)/32))
cos,sin=angles.cos().to(dtype),angles.sin().to(dtype)
def rotary(x):
    u,v=x[...,::2],x[...,1::2]
    c,s=cos[:x.size(-2)],sin[:x.size(-2)]
    return torch.stack((u*c-v*s,u*s+v*c),-1).flatten(-2)
def norm(x,key):
    return F.rms_norm(x,(2048,),weights[key],eps=1e-5)
def linear(x,key):
    y=F.linear(x,weights[key])
    if key in params:
        a,b=params[key]
        y=y+F.linear(F.linear(x,a.to(dtype)),b.to(dtype))
    return y
def forward(tokens,select):
    embed=weights['token_embd.weight']
    x=F.embedding(tokens,embed)
    batch,n=tokens.shape
    for i in range(24):
        prefix='blk.%d.'%i
        h=norm(x,prefix+'attn_norm.weight')
        def heads(k):
            return linear(h,prefix+'attn_'+k+'.weight').view(batch,n,32,64).transpose(1,2)
        q,k,v=rotary(heads('q')),rotary(heads('k')),heads('v')
        att=F.scaled_dot_product_attention(q,k,v,is_causal=True)
        x=x+linear(att.transpose(1,2).reshape(batch,n,2048),prefix+'attn_output.weight')
        h=norm(x,prefix+'ffn_norm.weight')
        y=F.silu(linear(h,prefix+'ffn_gate.weight'))*linear(h,prefix+'ffn_up.weight')
        x=x+linear(y,prefix+'ffn_down.weight')
    return F.linear(norm(x[select],'output_norm.weight'),embed).float()

def save(path):
    writer=gguf.GGUFWriter(str(path),'llama')
    writer.add_type('adapter')
    writer.add_name('TempleOS Livestream LoRA')
    writer.add_string('adapter.type','lora')
    writer.add_float32('adapter.lora.alpha',float(rank))
    for name,(a,b) in params.items():
        for suffix,p in [('a',a),('b',b)]:
            writer.add_tensor(name+'.lora_'+suffix,p.detach().half().cpu().numpy())
    writer.write_header_to_file()
    writer.write_kv_data_to_file()
    writer.write_tensors_to_file()
    writer.close()

def loss(batch):
    n=math.ceil(max(len(a) for a,b in batch)/16)*16
    x,y=zip(*[(a+[2]*(n-len(a)),b+[-100]*(n-len(b))) for a,b in batch])
    tokens=torch.tensor(x,device=device)
    labels=torch.tensor(y,device=device)
    valid=labels!=-100
    return F.cross_entropy(forward(tokens,valid),labels[valid])

data=[json.loads(l) for l in (work/'examples.jsonl').read_text().splitlines()]
from filters import check_identity
check_identity([system]+[s for r in data for s in (r['question'],r['answer'])])
train=[]
valid=[]
for kind,repeats in [('stream',2),('conversation',1),('doc',1),('dialogue',4)]:
    group=[example(r) for r in data if r['kind']==kind]
    rng.shuffle(group)
    split=len(group)//12
    valid.extend(group[:split])
    train+=group[split:]*repeats
print('Train',len(train),'validation',len(valid),'answer tokens/epoch',sum(sum(i!=-100 for i in b) for a,b in train))
batch_size=6
def evaluate():
    with torch.no_grad():
        return float(torch.stack([loss(valid[j:j+batch_size]) for j in range(0,len(valid),batch_size)]).mean())
if '--probe' in sys.argv:
    print('base',evaluate())
    loss(train[:batch_size]).backward()
    save(work/'probe.gguf')
    print('Probe passed')
    sys.exit()
flat=[p for pair in params.values() for p in pair]
opt=torch.optim.AdamW(flat,lr=0.00018,weight_decay=0.01,foreach=True)
status['validation'].append(evaluate())
print('base validation',status['validation'][-1])
start=time.monotonic()
steps=math.ceil(len(train)/batch_size)
epochs=3
total=steps*epochs
update(phase='Training', step=0,total=total,note=f'{len(train)} examples per epoch with weighting. {len(valid)} held out for validation.')
for epoch in range(epochs):
    rng.shuffle(train)
    ordered=sorted(train,key=lambda row:len(row[0])//24)
    batches=[ordered[j:j+batch_size] for j in range(0,len(train),batch_size)]
    rng.shuffle(batches)
    running=[]
    for i,batch in enumerate(batches):
        step=epoch*steps+i+1
        opt.param_groups[0]['lr']=0.00018*min(1,step/8)*(.6+.4*math.cos(math.pi*step/(epochs*steps)))
        opt.zero_grad(set_to_none=True)
        l=loss(batch)
        l.backward()
        torch.nn.utils.clip_grad_norm_(flat,1.0,error_if_nonfinite=True)
        opt.step()
        running.append(l.detach())
        if step==1 or step%5==0 or i+1==steps:
            status['history'].append([step,round(float(torch.stack(running[-10:]).mean()),4)])
            elapsed=time.monotonic()-start
            update(step=step,epoch=f'{epoch+1} / {epochs}',memory=round(torch.cuda.max_memory_allocated()/2**30,2),
                   eta=round(elapsed*(total-step)/step) if step>=5 else None)
        if step==1 or step%10==0:
            print('step',step,'of',steps*epochs,'loss',round(float(torch.stack(running).mean()),4),
                  'elapsed',round(time.monotonic()-start,1),'peak MiB',torch.cuda.max_memory_allocated()>>20)
    status['validation'].append(evaluate())
    print('epoch',epoch+1,'validation',status['validation'][-1])
    save(work/('epoch%d.gguf'%(epoch+1)))
    update()
update(phase='Training complete',note='Comparing checkpoints and testing responses in Chrome.',eta=0)
