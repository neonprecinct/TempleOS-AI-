// One worker hosts one TempleOS instance. No model or tokenizer in JavaScript.
import {legacy} from './legacy.js';
import {loadWeights,loadSnapshot,loadAdapter} from './weights.js';
import {models} from './models.js';
import {reserve} from './guest.js';
import {attachGPU} from './os/gpu.js';
let initialMode="auto";
let guest, gpu, timer, started, running, probeTime, omitted, first, last, steps;
const post=(type,data={})=>postMessage({type,...data});
const fail=e=>{ clearTimeout(timer);gpu?.close();post('fault',{message:e.message||String(e)}) };
async function asset(path){
  const res=await fetch('./os/'+path,{mode:'same-origin'});
  if(!res.ok) throw Error('Missing local file '+path);
  return new Uint8Array(await res.arrayBuffer());
}
async function boot(id,file,snapshot,expert){
  const model=models.find(m=>m.id===id)||(['1','2','4','1100'].includes(id)&&legacy[id]);
  if(!model)throw Error('Unknown model');
  const simd=WebAssembly.validate(Uint8Array.of(0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11));
  post('stage',{label:'Loading '+model.label,progress:0});
  const [module,disk]=await Promise.all([
    asset(simd?'temple-simd.wasm':'temple-scalar.wasm').then(v=>WebAssembly.compile(v)),
    asset('volume.dat')
  ]);
  const image=reserve(module,disk,model);
  if(snapshot)await loadSnapshot(model,image.target,snapshot);
  else await loadWeights(model,image.target,(label,progress)=>post('stage',{label,progress}),file);
  if(expert&&id==='1700')await loadAdapter(image.target);
  post('stage',{label:'Booting TempleOS'});
  guest=image.start();
  gpu=attachGPU(guest.os);
  post('mounted',{sources:guest.sources,simd:!!guest.regs[13],stage:guest.os.kernelBootStage(),
    model:String(guest.regs[19]),memory:guest.os.memory.buffer.byteLength});
  probe(initialMode);
}
function probe(mode="auto"){
  if(guest.regs[19]<=4)mode="cpu";
  guest.regs[17]=mode==="software"?1:mode==="cpu"?2:0;
  gpu.close();
  probeTime=performance.now();
  guest.regs[0]=7;
  guest.regs[10]=guest.regs[11]=0;
  post('stage',{label:mode==='cpu'?'Starting CPU':'Testing WebGPU'});
  step();
}
function step(){
  try{
    const {os,regs:r,read}=guest;
    os.wakeTask();
    gpu.poll();
    const now=performance.now();
    if(r[0]===7 && now-probeTime>14500) gpu.close(-5);
    if(r[0]===1){
      post('ready',{model:String(r[19]),gpu:r[11],adapter:r[10],enabled:!!r[14],verified:r[16],api:!!navigator.gpu});
      return;
    }
    if(running){
      if(r[6] && !first)first=now;
      const done=r[0]<0 || [5,6,8].includes(r[0]);
      if(done || r[6]!==steps || now-last>90){
        const text=read();
        post(done?'finish':'stream',{text:done?text:text.replace(/\uFFFD$/,''),
          model:String(r[19]),state:r[0],count:r[6],gpuCount:r[15],enabled:!!r[14],verified:r[16],position:r[7],prompt:r[8],cached:r[12],
          retried:!!(r[18]&4),dropped:r[9]+omitted,ms:Math.round(now-started),
          rate:first && r[6]>1?(r[6]-1)*1000/(now-first):0});
        last=now;steps=r[6];
      }
      if(done){running=false;return}
    }
    if(os.wakeDelay()<0 || (running && now-started>1200000) || (r[0]===7 && now-probeTime>18500))
      throw Error('HolyC stopped responding. Restart TempleOS to retry.');
    timer=setTimeout(step,Math.max(1,Math.ceil(os.wakeDelay())));
  }catch(e){fail(e)}
}
onmessage=({data:m})=>{
  if(m.type==="config"){initialMode=m.mode;boot(m.model??'135',m.file,m.snapshot,m.expert).catch(fail);return}
  if(!guest)return;
  if(m.type==='stop' && running){guest.regs[0]=4;return}
  if(running || guest.regs[0]===7)return;
  if(m.type==='probe')return probe(m.mode);
  if(m.type!=='send')return;
  try{
    omitted=guest.send(m.turns,m.limit,m.temp,m.seed||0);
    running=true;started=last=performance.now();steps=-1;first=0;
    step();
  }catch(e){post('finish',{state:-1,text:'',message:e.message})}
};
