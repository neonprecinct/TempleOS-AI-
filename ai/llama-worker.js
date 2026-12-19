import {Wllama} from './llama/index.js';
import {inspectGGUF,convertSafe} from './formats.js';

let engine, model, controller;
const history=[];
async function asset(name) {
  const r=await fetch(new URL('./models/'+name,import.meta.url));
  if(!r.ok) throw Error('Missing local asset '+name);
  return r;
}
async function load({opt,file}) {
  if(opt===3) file=await (await asset('smol.gguf')).blob();
  if(opt===4) file=await (await asset('stories.safetensors')).blob();
  if(await file.slice(0,4).text()!=='GGUF') file=await convertSafe(file,asset);
  model=await inspectGGUF(file);
  engine=new Wllama({default:new URL('./llama/wllama.wasm',import.meta.url).href},
    {suppressNativeLog:true});
  await engine.loadModel([file],{n_ctx:model.ctx,n_batch:128,n_threads:1,n_gpu_layers:0,rpc_workers:0});
  postMessage({done:true,params:model.params,backend:1,profile:model.chat?3:4});
}
async function generate({arg,opt,seed,input}) {
  controller=new AbortController();
  const prompt=new TextDecoder().decode(input);
  const options={stream:true,abortSignal:controller.signal,max_tokens:Math.max(1,Math.min(256,arg,model.ctx-1)),
    temperature:(opt>>>16)===1?0:(opt&65535)/100,top_k:opt>>>16,seed:seed||-1};
  const user={role:'user',content:prompt};
  const size=(await engine.tokenize(prompt)).length;
  // Reserve room for the template and generated tokens, evict whole turns.
  const budget=model.ctx-options.max_tokens-size-(model.chat?64:1);
  if(budget<0) throw Error('Prompt exceeds context');
  while(history.length && history.reduce((sum,h)=>sum+h.cost,0)>budget) history.shift();
  const system=model.smol?[{role:'system',content:'You are a helpful assistant. Answer directly and briefly in plain English.'}]:[];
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
