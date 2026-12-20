// This is a file loader. Only a pinned tensor map can populate guest memory.
// It has no access to the prompt, token stream or model execution.
import {layouts} from './layouts.js';
import {legacy} from './legacy.js';
import {chunkSize} from './models.js';

const half=new Float32Array(65536);
for(let i=0;i<65536;i++){
  const e=(i>>>10)&31, m=i&1023;
  half[i]=(i&32768?-1:1)*(e===0?m*2**-24:e===31?NaN:(1+m/1024)*2**(e-15));
}
const {fround}=Math;
const widths={0:4,2:18,3:20,8:34,11:110,14:210};
const sig=x=>x>127?x-256:x;
function q3(src,at,out,d,float){
  const scale=half[src[at+108]|src[at+109]<<8];
  const values=new Float32Array(32);
  for(let group=0;group<8;group++,d+=40){
    let peak=0;
    for(let j=0;j<32;j++){
      const k=2*group+(j>>4);
      const low=(src[at+96+(k&7)]>>((k>>3)*4))&15;
      const high=(src[at+104+(k&3)]>>(2*(k>>2)))&3;
      const q=((src[at+32+(group>>2)*32+j]>>(2*(group&3)))&3)-((src[at+j]&(1<<group))?0:4);
      values[j]=q*((low|(high<<4))-32)*scale;
      peak=Math.max(peak,Math.abs(values[j]));
    }
    const step=float[d>>2]=fround(Math.max(peak/127,1e-30));
    for(let j=0;j<32;j++)out[d+8+j]=Math.round(values[j]/step);
  }
}
function q6(src,at,out,d,float){
  // GGML Q6_K embedding to the same signed 32-byte blocks as native/pack.py.
  const scale=half[src[at+208]|src[at+209]<<8];
  const values=new Float32Array(32);
  for(let group=0;group<8;group++,d+=40){
    const lo=at+(group>>2)*64+(group&1)*32, hi=at+128+(group>>2)*32;
    let peak=0;
    for(let j=0;j<32;j++){
      const q=((src[lo+j]>>((group&2)*2))&15)|(((src[hi+j]>>((group&3)*2))&3)<<4);
      const value=values[j]=fround((q-32)*sig(src[at+192+2*group+(j>>4)])*scale);
      peak=Math.max(peak,Math.abs(value));
    }
    const step=float[d>>2]=fround(Math.max(peak/127,1e-30));
    for(let j=0;j<32;j++){
      const x=fround(values[j]/step), n=Math.floor(x);
      out[d+8+j]=x-n===0.5?n+(n&1):Math.round(x);
    }
  }
}
export async function unpack(spec,file,target,progress=()=>{}){
  if(file.size!==spec.raw)throw Error('Expected '+spec.name+' ('+spec.raw+' bytes).');
  const floats=new Float32Array(target.buffer,target.byteOffset,target.length/4);
  let processed=0;
  for(const [offset,dest,count,kind,packed] of spec.tensors){
    const width=widths[kind],blocks=count/(kind===0?1:kind>=11?256:32);
    const stride=kind===0?4:kind>=11?320:packed?24:40;
    if(!width || !Number.isInteger(blocks) || offset+blocks*width>file.size || dest+blocks*stride>target.length)throw Error('Invalid data layout');
    for(let b=0;b<blocks;){
      const n=Math.min(blocks-b,Math.floor(8388608/width)), start=offset+b*width;
      const src=new Uint8Array(await file.slice(start,start+n*width).arrayBuffer());
      let d=dest+b*stride;
      if(kind===0)target.set(src,d);
      else for(let p=0;p<src.length;p+=width,d+=stride){
        if(kind===11){q3(src,p,target,d,floats);continue}
        if(kind===14){q6(src,p,target,d,floats);continue}
        const scale=half[src[p]|src[p+1]<<8];
        floats[d>>2]=scale;
        if(kind===3)floats[(d+4)>>2]=half[src[p+2]|src[p+3]<<8];
        else if(packed)floats[(d+4)>>2]=-8*scale;
        if(kind===8||packed){
          for(let j=8;j<stride;j++)target[d+j]=src[p+width-stride+j];
        }else{
          const adjust=kind===2?8:0;
          for(let j=0;j<16;j++){
            const v=src[p+width-16+j];
            target[d+8+j]=(v&15)-adjust;
            target[d+24+j]=(v>>>4)-adjust;
          }
        }
      }
      b+=n; processed+=src.length;
      progress(processed/file.size);
    }
  }
}
export async function verify(model,target,report=()=>{}){
  if(target.length!==model.size||Math.ceil(target.length/chunkSize)!==model.hashes.length)throw Error('Model size mismatch');
  for(let i=0;i<model.hashes.length;i++){
    const part=target.subarray(i*chunkSize,(i+1)*chunkSize);
    const digest=await crypto.subtle.digest('SHA-256',part);
    const hash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
    if(hash!==model.hashes[i])throw Error('Wrong weights for '+model.name+' '+model.label+' (block '+(i+1)+').');
    report((i+1)/model.hashes.length);
  }
}
export function remoteURL(spec){
  if(spec.url)return spec.url;
  return 'https://huggingface.co/bartowski/'+spec.name.slice(0,spec.name.lastIndexOf('-'))+'-GGUF/resolve/'+spec.rev+'/'+spec.name;
}
export async function loadWeights(model,target,notify,provided){
  const spec=layouts[model.id]||legacy[model.id];
  const remote=!['135','4'].includes(model.id) && location.hostname==='neonprecinct.github.io';
  const url=remote?remoteURL(spec):new URL(model.id==='135'?'../ai/models/smol.gguf':model.id==='4'?'../ai/models/stories.safetensors':'../local-models/'+spec.name,import.meta.url).href;
  let cache,cached,blob=provided,previous='';
  function progress(task,part,fraction,span){
    const label=task+' '+model.label+' · '+Math.min(100,Math.floor(100*part))+'%';
    if(label!==previous)notify(label,fraction+part*span);
    previous=label;
  }
  if(!blob && remote){
    try{cache=await caches.open('TempleOS-native-weights-v1');cached=await cache.match(url)}catch{}
  }
  if(!blob){
    const response=cached||await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',mode:remote?'cors':'same-origin'});
    if(!response.ok)throw Error('Missing '+spec.name+'. Choose the matching local file.');
    let bytes=0;
    blob=await new Response(response.body.pipeThrough(new TransformStream({transform(chunk,controller){
      bytes+=chunk.length;
      if(bytes>spec.raw)throw Error('Model is too large');
      controller.enqueue(chunk);
      progress(remote&&!cached?'Downloading':'Loading',bytes/spec.raw,0,0.60);
    }}))).blob();
  }
  const data=await fetch(new URL('./os/'+model.id+'.tcm',import.meta.url));
  if(!data.ok)throw Error('Missing model dictionary');
  const table=await new Response(data.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  if(table.byteLength!==spec.tensors[0][1])throw Error('Incorrect dictionary length');
  target.set(new Uint8Array(table));
  try{
    if(spec.rawHashes){
      if(blob.size!==spec.raw||await hash(table)!==spec.table)throw Error('Incorrect TinyLlama files');
      for(let i=0;i<spec.rawHashes.length;i++)
        if(await hash(await blob.slice(i*chunkSize,(i+1)*chunkSize).arrayBuffer())!==spec.rawHashes[i])throw Error('TinyLlama checksum mismatch');
    }
    await unpack(spec,blob,target,p=>progress('Preparing',p,.60,.25));
    if(!spec.rawHashes)await verify(model,target,p=>progress('Checking',p,.85,.15));
  }catch(e){
    if(cached)await cache.delete(url).catch(()=>{});
    throw e;
  }
  if(cache&&!cached&&!provided)await cache.put(url,new Response(blob)).catch(()=>{});
}

async function hash(data){
  const h=new Uint8Array(await crypto.subtle.digest('SHA-256',data));
  return Array.from(h,x=>x.toString(16).padStart(2,'0')).join('');
}
export async function loadSnapshot(model,target,snapshot){
  const spec=legacy[model.id];
  if(!(snapshot instanceof ArrayBuffer)||snapshot.byteLength!==spec.params*4)throw Error('Invalid training snapshot');
  const table=await fetch(new URL('./os/'+model.id+'.tcm',import.meta.url));
  const head=await new Response(table.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  if(await hash(head)!==spec.table||head.byteLength+snapshot.byteLength!==target.length)throw Error('Invalid TempleGPT layout');
  target.set(new Uint8Array(head));
  target.set(new Uint8Array(snapshot),head.byteLength);
}
export async function loadAdapter(target){
  const file=await fetch(new URL('../ai/models/holyc-lora.gguf',import.meta.url));
  const bytes=await file.arrayBuffer();
  if(await hash(bytes)!==legacy.expert.sha)throw Error('Expert adapter checksum mismatch');
  const start=target.byteOffset-8388608;
  const dst=new Float32Array(target.buffer,start+1900000000,24*180224);
  for(const [i,offset] of legacy.expert.offsets.entries()){
    const src=new Uint16Array(bytes,offset,180224);
    for(let j=0;j<src.length;j++)dst[i*src.length+j]=half[src[j]];
  }
  new Uint32Array(target.buffer,start+6311008,1)[0]=1;
}
