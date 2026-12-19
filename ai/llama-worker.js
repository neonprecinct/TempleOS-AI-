import {Wllama} from './llama/index.js';
import {inspectGGUF,convertSafe} from './formats.js';

let engine, model, controller;
const history=[];
async function asset(name) {
  const r=await fetch(new URL('./models/'+name,import.meta.url));
  if(!r.ok) throw Error('Missing local asset '+name);
  return r;
}
async function fetchRole() {
  const response=await fetch(new URL('../training/temple/role.txt',import.meta.url));
  if(!response.ok) throw Error('Missing expert instructions');
  return (await response.text()).trim();
}
async function load({opt,file,cpu}) {
  if(opt===7 || opt===8 || opt===9) {
    const name=opt===7?'tinyllama-1.1b-chat-v1.0.Q3_K_S.gguf':'SmolLM2-1.7B-Instruct-Q4_0.gguf';
    const response=await fetch(new URL('../local-models/'+name,import.meta.url));
    if(!response.ok) throw Error('Missing local model '+name);
    file=await response.blob();
  }
  if(opt===3) file=await (await asset('smol.gguf')).blob();
  if(opt===4) file=await (await asset('stories.safetensors')).blob();
  if(await file.slice(0,4).text()!=='GGUF') file=await convertSafe(file,asset);
  model=await inspectGGUF(file);
  const expert=opt===9;
  const adapters=[];
  if(expert) {
    model.role=await fetchRole();
    adapters.push({blob:await (await asset('holyc-lora.gguf')).blob(),scale:1});
  }
  // The runtime can silently select CPU even when WebGPU is available.
  let layers=0, gpuMiB=0;
  function log(...args) {
    const line=args.join(' ');
    const match=line.match(/offloaded (\d+)\/\d+ layers to GPU/i);
    if(match) layers=Number(match[1]);
    const buffer=line.match(/WebGPU.*model buffer size *= *([0-9.]+) MiB/i);
    if(buffer) gpuMiB+=Number(buffer[1]);
    if(/lora|adapter|offload|webgpu|buffer size|device|shader|f16/i.test(line)) console.debug(line);
  }
  const gpu=!cpu && !!navigator.gpu;
  engine=new Wllama({default:new URL('./llama/wllama.wasm',import.meta.url).href},
    {logger:{debug:log,log,warn:log,error:console.error}});
  try {
    await engine.loadModel([file],{n_ctx:model.ctx,n_batch:128,n_threads:1,
      lora_adapters:adapters,n_gpu_layers:gpu?99999:0,rpc_workers:0});
  } catch(e) {
    if(!gpu) throw e;
    console.warn('WebGPU load failed. Retrying on CPU.',String(e).slice(0,200));
    postMessage({retry:true});
    return;
  }
  postMessage({done:true,params:model.params,backend:gpuMiB?2:1,gpuMiB,layers:gpuMiB?layers:0,profile:model.chat?3:4});
}
// Small topic index based on V5.03 Doc/*.DD. Keep the full context for
// conversation when a question doesn't need a manual entry.
const references=[
  [/\b(hello world|print|printf|output a string)\b/i, 'HelloWorld.DD: The complete one-line HolyC example is "Hello World\\n"; Preserve the requested text exactly.'],
  [/\b(directory|directories|folder|files|ls|dir)\b/i, 'CmdLineOverview.DD: To list the current directory type Dir; with no arguments.'],
  [/\b(cd|change directories|change directory)\b/i, 'CmdLineOverview.DD: Cd("::/Demo"); changes to the demos directory.'],
  [/\b(screen|display|resolution|colo[u]?rs?|pixels?)\b/i, 'Charter.DD: TempleOS graphics are fixed at 640 by 480 pixels with 16 colors.'],
  [/\b(redsea|filesystem|file system)\b/i, 'RedSea.DD: contiguous files, 512-byte blocks, a bitmap for allocation, 64-byte directory entries.'],
  [/\b(holyc types?|i64|u64|u0|f64|integer)\b/i, 'HolyC.DD: I64 is signed, U64 unsigned, F64 floating point, all 64-bit. U0 is void.'],
  [/\b(doldoc|document commands?)\b/i, 'DolDocOverview.DD: Ctrl-L inserts a document command. Ctrl-T toggles plain text.'],
  [/\b(multicore|cores?|scheduling)\b/i, 'MultiCore.DD: Core 0 assigns jobs explicitly. Tasks stay on their cores. Only Core 0 tasks can have windows.'],
  [/\b(ring|protection|preemptive|templeos architecture)\b/i, 'Welcome.DD: 64-bit, ring 0, one address space, cooperative multitasking.'],
  [/\b(compile|run a program|editor)\b/i, 'HelloWorld.DD: In the editor press F5 to compile and run.']
];
function expertInstructions(role,prompt) {
  const notes=references.filter(([pattern])=>pattern.test(prompt)).slice(0,2).map(([,note])=>note);
  return notes.length ? role+'\nUse these TempleOS manual notes. Stick to the facts.\n'+notes.join('\n') : role;
}
async function generate({arg,opt,seed,input}) {
  controller=new AbortController();
  const prompt=new TextDecoder().decode(input);
  const options={stream:true,abortSignal:controller.signal,max_tokens:Math.max(1,Math.min(256,arg,model.ctx-1)),
    temperature:(opt>>>16)===1?0:(opt&65535)/100,top_k:opt>>>16,seed:seed||-1};
  if(model.role) {
    options.repeat_penalty=1.08;
    options.repeat_last_n=48;
    options.frequency_penalty=0.08;
  }
  const user={role:'user',content:prompt};
  const instructions=model.role ? expertInstructions(model.role,prompt) :
    (model.smol?'You are a helpful assistant. Answer directly and briefly in plain English.':'');
  const overhead=model.role ? (await engine.tokenize(instructions)).length+36 : model.chat?64:1;
  const size=(await engine.tokenize(prompt)).length;
  // Reserve room for the template and generated tokens, evict whole turns.
  const budget=model.ctx-options.max_tokens-size-overhead;
  if(budget<0) throw Error('Prompt exceeds context');
  while(history.length && history.reduce((sum,h)=>sum+h.cost,0)>budget) history.shift();
  const system=instructions?[{role:'system',content:instructions}]:[];
  const stream=model.chat
    ? await engine.createChatCompletion({...options,messages:[...system,...history.flatMap(h=>h.messages),user]})
    : await engine.createCompletion({...options,prompt});
  let text='',step=0;
  for await(const chunk of stream) {
    const choice=chunk.choices?.[0];
    const part=model.chat?choice?.delta?.content:choice?.text;
    if(!part) continue;
    text=(text+part.replace(/[^ -~\n]|\$/g,'?')).slice(0,2047);
    postMessage({output:new TextEncoder().encode(text),step:++step});
    if(text.length===2047) controller.abort();
  }
  if(model.chat && text && !controller.signal.aborted) {
    history.push({messages:[user,{role:'assistant',content:text}],cost:size+step+24});
  }
  postMessage({done:true});
}
onmessage=async ({data:r})=>{
  if(r.op===10) return controller?.abort();
  try {
    if(r.op===11) await load(r);
    else if(r.op===13) await generate(r);
    else postMessage({error:11});
  } catch(e) {
    if(controller?.signal.aborted) postMessage({done:true});
    else {
      console.warn(String(e).slice(0,400));
      postMessage({error:r.op===11?9:10,fatal:r.op===11});
    }
  } finally {controller=null;}
};
