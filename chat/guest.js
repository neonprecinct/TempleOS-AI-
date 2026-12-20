// A headless desktop for this port. Only constant startup keys reach the shell.
// The same adapter runs against the real guest in the offline regression test.
import {models} from './models.js';
export function mount(module,volume,weights,clock){
  const model=models.find(m=>m.size===weights.length);
  if(!model)throw Error('Unrecognized local model');
  const {target,start}=reserve(module,volume,model,clock);
  target.set(weights);return start();
}

// Reserve the one guest arena before creating typed views. Large model files
// can then stream straight into Wasm memory, without another full-sized copy.
export function reserve(module,volume,model,clock=()=>performance.now()){
  let os, memory, current, depth=0;
  function resume(){
    depth++;
    try {return current(0n,0n,0n,0n,0n,0n,0n)}
    finally {depth--}
  }
  function execute(ptr,size){
    const parent=current;
    try {
      const code=new WebAssembly.Module(memory.subarray(ptr,ptr+size));
      current=new WebAssembly.Instance(code,{h:{svc:os.svc,m:os.memory}}).exports.f;
      return resume();
    } finally {if(depth) current=parent}
  }
  const browser={execute,resume,clock,sin:Math.sin,cos:Math.cos,
    date:()=>BigInt(Math.floor(Date.now()*4294967296/86400000))+719527n*4294967296n};
  os=new WebAssembly.Instance(module,{browser,math:Math}).exports;
  if(os.aiMailbox || !os.chatMailbox) throw Error('Wrong TempleOS image');
  const arena=os.chatAllocate(model.arena);
  if(!arena) throw Error('Insufficient Wasm memory for this model. Choose a smaller model.');
  memory=new Uint8Array(os.memory.buffer);
  if(volume[510]!==85 || volume[511]!==170)throw Error('Incomplete RedSea image');
  memory.set(volume,os.mount());
  const target=new Uint8Array(os.memory.buffer,os.chatModel(),model.size);
  return {target,start};
  function start(){
  const fields=new Uint32Array(os.memory.buffer,os.chatModel(),20);
  if(fields[0]!==0x324d4354 || fields[1]!==Number(model.id) || fields[6]!==model.layers ||
     fields[7]!==model.vocab || fields[17]!==model.arena || fields[18]>model.arena*1048576 ||
     fields[19]!==model.size)throw Error('Invalid model descriptor');
  const base=os.chatMailbox();
  const regs=new Int32Array(memory.buffer,base,20);
  const input=memory.subarray(base+80,base+80+32768);
  const output=memory.subarray(base+80+32768,base+80+65536);
  if(!os.startFromSource()) throw Error('Cannot boot the RedSea volume');
  os.resize(1024,712);
  for(const key of 'nn#include "::/TempleChat.HC";\r') os.key(key.charCodeAt(0));
  if(os.kernelBootStage()!==5 || regs[0]!==1 || regs[19]!==Number(model.id)) throw Error('TempleChat.HC did not start');
  function source(offset,size){
    const data=memory.subarray(arena+offset,arena+offset+size+1);
    return new TextDecoder().decode(data.subarray(0,data.indexOf(0))).trimEnd();
  }
  const sources={'TempleChat.HC':source(2000000,32768),'GPU.HC':source(2040000,8192),
    'Projection.WGSL':source(2050000,4096)};
  function send(turns,limit=128,temp=0,seed=1) {
    if(![1,5,6,8,-1,-2,-3].includes(regs[0])) throw Error('Guest busy');
    if(!turns.length || turns.length%2!==1) throw Error('Incomplete transcript');
    const encoder=new TextEncoder(), view=new DataView(input.buffer,input.byteOffset,input.length);
    let p=0, start=turns.length-1;
    const entries=[];
    for(let i=start;i>=0 && entries.length<31;i--){
      const text=encoder.encode(turns[i]);
      if(!text.length || p+4+text.length>input.length) break;
      entries.unshift(text);p+=4+text.length;
    }
    if(!(entries.length%2)) entries.shift();
    if(!entries.length) throw Error('Message too long');
    input.fill(0);output.fill(0);
    p=0;
    for(const bytes of entries){
      view.setUint32(p,bytes.length,true);
      input.set(bytes,p+4);
      p+=bytes.length+4;
    }
    regs.set([p,limit,temp,seed,0,0,0,0,0],1);
    regs[0]=2;
    return (turns.length-entries.length)/2;
  }
  return {os,regs,model,sources,send,read:()=>new TextDecoder().decode(output.subarray(0,regs[5]))};
}
}
