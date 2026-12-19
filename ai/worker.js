import {TeachableLLM, data} from './vendor/nanogpt.js';
import {Z as backendName, X as engine} from './vendor/dist-Di5OaxMT.js';
import {t as gpuDevice} from './vendor/device-CZPGtQBU.js';

import {saveLarge,loadLarge,InvalidCheckpoint} from './checkpoints.js';

const base = {modelType:'GenAI_NanoGPT_v1', vocabSize:128, nEmbed:128,
  nHead:4,nLayer:5,blockSize:256,mlpFactor:4,useRope:true};
const profiles=[base,base,{...base,nEmbed:256,nHead:8,nLayer:13}];
let config;
const alphabet = Array.from({length:95},(_,i)=>String.fromCharCode(32+i)).join('')+'\n\t';
let model, params, steps=0;
const send = message => self.postMessage(message);

async function create(cpu,profile,demo) {
  config=profiles[profile];
  const gpu = !cpu && await navigator.gpu?.requestAdapter();
  await TeachableLLM.selectBackend(gpu ? 'webgpu' : 'cpu');
  if (gpu && (!gpuDevice() || backendName() !== 'webgpu')) throw Error('GPU unavailable');
  if (gpu) gpuDevice().lost.then(()=>send({error:5,fatal:true}));
  model = TeachableLLM.create('char',config);
  await new Promise((resolve,reject)=>{
    model.on('loaded',resolve);
    model.on('error',reject);
  });
  await model.trainTokeniser([new data.MemoryConversationStream([[{role:'text',content:alphabet}]])]);
  params = model.model.variables.reduce((sum,v)=>sum+v.size,0);
  const {nLayer:L,nEmbed:D,vocabSize:V,mlpFactor:M}=config;
  if (params !== V*D+L*((4+2*M)*D*D+2*D)+D) throw Error('Unexpected weights');
  if (demo && config===base) {
    const response=await fetch(new URL('./demo.bin',import.meta.url));
    if (!response.ok) throw Error('Demo weights unavailable');
    await checkpoint(new Uint8Array(await response.arrayBuffer()),true,true);
  }
  send({params,backend:gpu ? 2 : 1,step:steps,done:true});
}

async function train(text,epochs,rate,batch) {
  const tr = model.training;
  const tokens = Uint16Array.from(model.tokeniser.encode(text));
  if (tokens.length < batch*config.blockSize+1 || epochs<1 || epochs>32 || batch<1 || batch>4 ||
      rate<1 || rate>10000) return send({error:2});
  const progress = job => {
    const log = job.history.at(-1);
    if (log) send({step:++steps,loss:log.trainingMetrics.loss});
  };
  let complete, error;
  try {
    await new Promise((resolve,reject)=>{
      complete=resolve;
      error=(_,e)=>reject(e);
      tr.on('progress',progress);
      tr.on('completed',complete);
      tr.on('cancelled',complete);
      tr.on('error',error);
      tr.job({method:{type:'pretraining'},batchSize:batch,maxEpochs:epochs,
        learningRate:rate/1e6,logInterval:1},[tokens],[{id:'guest',name:'RedSea'}]).catch(reject);
    });
    send({done:true});
  } finally {
    tr.off('progress',progress);
    tr.off('completed',complete);
    tr.off('cancelled',complete);
    tr.off('error',error);
  }
}

async function generate(input,maxLength,opt,seed) {
  const temperature = (opt & 65535 || 80)/100, topK = opt >>> 16 || 20;
  if (!input || maxLength<1 || maxLength>256 || topK>128 || temperature>3)
    return send({error:2});
  const random = Math.random;
  if (seed) Math.random = ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  let step=0;
  function report(r) {
    const text=r.output.at(-1).content.slice(input.length);
    // Never interpret model text as DolDoc markup.
    send({output:new TextEncoder().encode(text.replace(/[^ -~\n]|\$/g,'?')),step});
  }
  try {
    const result=await model.responses.create({input,maxLength,temperature,topK,
      nonConversational:true,chunkSize:1},r=>{step++;report(r)});
    report(result);
    send({done:true});
  } finally { Math.random=random; }
}

function assign(v,values) {
  const tensor=engine().makeTensor(values,v.shape,'float32');
  try { v.assign(tensor); } finally { tensor.dispose(); }
}

// Fixed v1 architecture and character order. No archive extraction or remote URLs.
async function checkpoint(input,load,initial=false) {
  if (config!==base) {
    try {
      const vars=model.model.variables;
      if (!load) return send({output:await saveLarge(vars,config,params,steps),done:true});
      steps=await loadLarge(input,vars,config,params,assign);
      return send({step:steps,done:true});
    } catch (e) {
      if (e instanceof InvalidCheckpoint) return send({error:4});
      if (!load || e instanceof DOMException) return send({error:7});
      throw e;
    }
  }
  const size=16+4*params;
  if (load && input.length!==size+32) {
    if (initial) throw Error('Invalid demo length');
    return send({error:4});
  }
  const bytes=load ? input : new Uint8Array(size+32);
  const header=new Uint32Array(bytes.buffer,0,4);
  const weights=new Float32Array(bytes.buffer,16,params);
  let i=0;
  if (!load) {
    header.set([0x49504154,1,params,steps]);
    for (const v of model.model.variables) {
      weights.set(await v.data(),i);
      i+=v.size;
    }
  }
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes.subarray(0,size)));
  if (!load) {
    bytes.set(digest,size);
    return send({output:bytes,done:true});
  }
  if (header[0]!==0x49504154 || header[1]!==1 || header[2]!==params ||
      digest.some((b,j)=>b!==bytes[size+j]) || !weights.every(Number.isFinite)) {
    if (initial) throw Error("Invalid demo weights");
    return send({error:4});
  }
  for (const v of model.model.variables) {
    assign(v,weights.slice(i,i+v.size));
    i+=v.size;
  }
  steps=header[3];
  if (!initial) send({step:steps,done:true});
}

let running;
self.onmessage=async ({data:{op,arg,opt,seed,input,cpu}})=>{
  try {
    if (op===10) {
      if (running===12) model.training.cancel();
      if (running===13) model.responses.cancel();
      return;
    }
    running=op;
    const text=op===12 || op===13 ? new TextDecoder().decode(input) : '';
    if (op===11) await create(cpu,opt,seed===1);
    if (op===12) await train(text,arg,opt||1000,seed||1);
    if (op===13) await generate(text,arg,opt,seed);
    if (op===14 || op===15) await checkpoint(input,op===15);
    running=0;
  } catch (e) {
    console.error('TempleGPT operation failed',e);
    send({error:1,fatal:true,retry:op===11 && !cpu});
  }
};
