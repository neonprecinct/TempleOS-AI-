// Bounded single-file Llama import. Tensor data stays in Blobs except for
// RoPE permutations and the small normalization vectors.
const enc=new TextEncoder(), dec=new TextDecoder('utf-8',{fatal:true});
function check(ok) {if(!ok) throw new Error('Invalid or unsupported model');}
const align=n=>Math.ceil(n/32)*32;
const u32=n=>new Uint32Array([n]), u64=n=>new BigUint64Array([BigInt(n)]);
function str(s) {const b=enc.encode(s);return new Blob([u64(b.length),b]);}
const types=[1,1,2,2,4,4,4,1,0,0,8,8,8];

export async function inspectGGUF(file) {
  check(file.size>=32 && file.size<=1073741824);
  const v=new DataView(await file.slice(0,16<<20).arrayBuffer());
  let p=0;
  function take(n) {const at=p; p+=n; check(Number.isSafeInteger(p)&&p<=v.byteLength);return at;}
  const int=()=>v.getUint32(take(4),true);
  const long=()=>Number(v.getBigUint64(take(8),true));
  function text() {const n=long();return dec.decode(new Uint8Array(v.buffer,take(n),n));}
  check(int()===0x46554747 && int()===3);
  const n=long(),m=long();
  check(n>0 && n<=4096 && m>0 && m<=4096);
  const meta=new Map();
  for(let i=0;i<m;i++){
    const key=text(),type=int();
    check(!meta.has(key));
    let value;
    if(type===8) value=text();
    else if(type===2) value=v.getUint16(take(2),true);
    else if(type===4) value=int();
    else if(type===9) {
      const item=int(),count=long();
      check(count<=1000000);
      if(item===8) {for(let j=0;j<count;j++) take(long());}
      else {check(types[item]);take(count*types[item]);}
    } else {check(types[type]);take(types[type]);}
    meta.set(key,value);
  }
  check(meta.get('general.architecture')==='llama' && (!meta.has('split.count') || meta.get('split.count')===1));
  check(!meta.has('general.alignment') || meta.get('general.alignment')===32);
  const shapes=new Map(),ranges=[];
  // GGML type -> values and storage bytes per block.
  const formats={0:[1,4],1:[1,2],2:[32,18],3:[32,20],6:[32,22],7:[32,24],
    8:[32,34],10:[256,84],11:[256,110],12:[256,144],13:[256,176],14:[256,210],30:[1,2]};
  let params=0;
  for(let i=0;i<n;i++){
    const name=text(),rank=int();
    check(rank>0 && rank<=4 && !shapes.has(name));
    const dims=Array.from({length:rank},long);
    const count=dims.reduce((a,b)=>a*b,1);
    const format=formats[int()],offset=long();
    check(format && dims[0]%format[0]===0 && count>0 && offset%32===0);
    params+=count;
    check(params<=2147483647);
    ranges.push([offset,offset+count/format[0]*format[1]]);
    shapes.set(name,dims);
  }
  let end=0;
  for(const [a,b] of ranges.sort((a,b)=>a[0]-b[0])) {
    check(a>=end && b+align(p)<=file.size);
    end=b;
  }
  check(shapes.has('token_embd.weight') && shapes.has('output_norm.weight'));
  const ctx=meta.get('llama.context_length');
  check(ctx>=64 && meta.get('llama.block_count')>0 && meta.get('llama.block_count')<=128);
  return {params,smol:meta.get('tokenizer.ggml.pre')==='smollm',chat:!!meta.get('tokenizer.chat_template'),ctx:Math.min(1024,ctx)};
}

function storyMetadata(tokens) {
  const entries=[];
  function field(key,type,value) {entries.push(new Blob([str(key),u32(type),value]));}
  const string=(key,value)=>field(key,8,str(value));
  const number=(key,value)=>field(key,4,u32(value));
  string('general.architecture','llama');
  string('general.name','Karpathy TinyStories 260K');
  number('llama.block_count',5);
  number('llama.context_length',512);
  number('llama.embedding_length',64);
  number('llama.feed_forward_length',172);
  number('llama.attention.head_count',8);
  number('llama.attention.head_count_kv',4);
  number('llama.rope.dimension_count',8);
  field('llama.attention.layer_norm_rms_epsilon',6,new Float32Array([1e-5]));
  string('tokenizer.ggml.model','llama');
  number('tokenizer.ggml.bos_token_id',1);
  number('tokenizer.ggml.eos_token_id',2);
  number('tokenizer.ggml.unknown_token_id',0);
  check(tokens.length===512);
  for(const [i,key,type] of [[0,'tokens',8],[1,'scores',6],[2,'token_type',5]]) {
    const values=tokens.map(t=>t[i]);
    field('tokenizer.ggml.'+key,9,new Blob([u32(type),u64(512),
      i===0?new Blob(values.map(str)):i===1?new Float32Array(values):new Int32Array(values)]));
  }
  return new Blob([enc.encode('GGUF'),u32(3),u64(47),u64(entries.length),...entries]);
}

// Safetensors does not encode a tokenizer. Use only exact supported layouts.
export async function convertSafe(file,getAsset) {
  check(file.size>8 && file.size<=600000000);
  const h=Number(new DataView(await file.slice(0,8).arrayBuffer()).getBigUint64(0,true));
  check(h>1 && h<=1048576 && h+8<file.size);
  const info=JSON.parse(dec.decode(await file.slice(8,8+h).arrayBuffer()));
  const tiny=info['model.embed_tokens.weight']?.shape?.[0]===512;
  const [d,ff,layers,heads,kv,vocab]=tiny?[64,172,5,8,4,512]:[576,1536,30,9,3,49152];
  const width=d/heads;
  const prefix=tiny ? storyMetadata(await (await getAsset('stories.json')).json())
                    : await (await getAsset('smol.meta')).blob();
  const specs=[['model.embed_tokens','token_embd',[vocab,d]]];
  for(let i=0;i<layers;i++) {
    for(const [src,dst,shape,rotate] of [
      ['input_layernorm','attn_norm',[d]],['post_attention_layernorm','ffn_norm',[d]],
      ['self_attn.q_proj','attn_q',[d,d],heads],['self_attn.k_proj','attn_k',[kv*width,d],kv],
      ['self_attn.v_proj','attn_v',[kv*width,d]],['self_attn.o_proj','attn_output',[d,d]],
      ['mlp.gate_proj','ffn_gate',[ff,d]],['mlp.up_proj','ffn_up',[ff,d]],['mlp.down_proj','ffn_down',[d,ff]]
    ]) specs.push(['model.layers.'+i+'.'+src,'blk.'+i+'.'+dst,shape,rotate]);
  }
  specs.push(['model.norm','output_norm',[d]]);
  check(Object.keys(info).filter(k=>k!=='__metadata__').length===specs.length);
  let pos=0;
  const descriptors=[],payload=[],spans=[];
  for(const [src,dst,shape,rotate] of specs){
    const t=info[src+'.weight'];
    check(t && JSON.stringify(t.shape)===JSON.stringify(shape) && t.data_offsets?.length===2);
    const [a,b]=t.data_offsets,bytes=t.dtype==='F32'?4:2;
    check(['F32','BF16','F16'].includes(t.dtype) && Number.isInteger(a) && Number.isInteger(b) && a>=0 &&
      b-a===shape.reduce((x,y)=>x*y)*bytes && b<=file.size-h-8);
    spans.push([a,b]);
    let chunk=file.slice(h+8+a,h+8+b),type={F32:0,F16:1,BF16:30}[t.dtype];
    if(rotate) {
      const from=new Uint8Array(await chunk.arrayBuffer()),to=new Uint8Array(from.length);
      const row=bytes*d;
      for(let j=0;j<rotate*width;j++) {
        const source=Math.floor(j/width)*width+(j%2)*width/2+Math.floor(j%width/2);
        to.set(from.subarray(source*row,(source+1)*row),j*row);
      }
      chunk=new Blob([to]);
    } else if(shape.length===1 && type!==0) {
      const data=new Uint16Array(await chunk.arrayBuffer()),out=new Float32Array(d);
      if(type===30) new Uint32Array(out.buffer).set(Array.from(data,x=>x<<16));
      else {
        const v=new DataView(data.buffer);
        for(let j=0;j<d;j++) out[j]=v.getFloat16(2*j,true);
      }
      chunk=new Blob([out]);
      type=0;
    }
    descriptors.push(str(dst+'.weight'),u32(shape.length),...shape.slice().reverse().map(u64),u32(type),u64(pos));
    payload.push(chunk,new Uint8Array(align(chunk.size)-chunk.size));
    pos+=align(chunk.size);
  }
  let end=0;
  for(const [a,b] of spans.sort((a,b)=>a[0]-b[0])) {check(a===end);end=b;}
  check(end===file.size-h-8);
  const head=new Blob([prefix,...descriptors]);
  return new Blob([head,new Uint8Array(align(head.size)-head.size),...payload]);
}
