// Desktop transport. Op 13 has exactly one destination, the same TempleOS
// guest used by /chat/. The trainer can export weights, never answers.
import {attachGPU} from './gpu.js';
import {layouts as primary} from '../chat/layouts.js';
import {legacy} from '../chat/legacy.js';
const layouts={...legacy,...primary};

const slots={3:'135',4:'4',7:'1100',8:'1700',9:'1700',10:'360',11:'500'};
export function attachAI(os){
  const gpu=attachGPU(os);
  const r=new Int32Array(os.memory.buffer,os.aiMailbox(),12);
  const bytes=new Uint8Array(os.memory.buffer,r.byteOffset+48,6<<20);
  const profile=new Int32Array(bytes.buffer,bytes.byteOffset+bytes.length,1);
  let runtime,loading,trainer,dropped,timer,started,job,active,notice;
  let cancelled=false;
  r[0]=1;
  const drag=e=>{if(e.dataTransfer?.types.includes('Files'))e.preventDefault()};
  const drop=e=>{drag(e);dropped=e.dataTransfer?.files.length===1?e.dataTransfer.files[0]:null};
  globalThis.addEventListener?.('dragover',drag);
  globalThis.addEventListener?.('drop',drop);
  function show(text){
    if(!globalThis.document)return;
    if(!notice){
      notice=document.createElement('div');
      notice.setAttribute('role','status');
      notice.style.cssText='position:fixed;bottom:5%;left:5%;max-width:85%;padding:8px 12px;background:navy;color:white;font:14px monospace;pointer-events:none;z-index:1000';
      document.body.append(notice);
    }
    notice.textContent=text;
    notice.hidden=!text;
  }
  function finish(error=0){
    clearTimeout(timer);
    r[10]=performance.now()-started;
    r[11]=cancelled?0:error;
    r[0]=cancelled?6:error?-1:5;
    if(notice&&!error)notice.hidden=true;
    job=null;
    cancelled=false;
  }
  function end(){
    loading?.terminate();runtime?.terminate();trainer?.terminate();
    loading=runtime=trainer=active=null;
    profile[0]=r[6]=r[7]=0;
  }
  function fail(error,message){
    const pending=!!loading;
    loading?.terminate();loading=null;
    if(!pending&&job?.op===13){
      runtime?.terminate();runtime=null;
      if(!trainer)end();
    }
    if(message)show(message);
    finish(error);
  }
  function generate(){
    const {input,arg,opt,seed}=job;
    const prompt=new TextDecoder().decode(input);
    if(!prompt||arg<1||arg>256)return finish(2);
    active.prompt=prompt;
    runtime.postMessage({type:'send',turns:[...active.history,prompt],limit:arg,
      temp:Math.min(120,opt&65535),seed});
  }
  function load(cfg,snapshot){
    let mounted=false;
    const w=loading=new Worker(new URL('../chat/engine.js',import.meta.url),{type:'module'});
    w.onerror=e=>{if(w===loading||w===runtime)fail(9,e.message||'Cannot start TempleOS')};
    w.onmessage=({data:m})=>{
      if(w!==loading&&w!==runtime)return;
      if(m.type==='fault')return fail(9,m.message);
      if(m.type==='stage')return show('TempleOS · '+m.label);
      if(m.type==='mounted'){
        mounted=m.stage===5&&m.model===cfg.id&&m.sources?.['TempleChat.HC']?.includes('U0 ChatRun()');
        return;
      }
      if(m.type==='ready'){
        if(!mounted||m.model!==cfg.id)return fail(9,'Incorrect TempleOS guest');
        runtime?.terminate();runtime=w;loading=null;
        if(!snapshot){trainer?.terminate();trainer=null}
        active={...cfg,history:[]};
        profile[0]=cfg.choice;
        r[6]=m.enabled?2:1;r[7]=cfg.params;
        if(snapshot)return generate();
        return finish();
      }
      if(!job||job.op!==13||!['stream','finish'].includes(m.type))return;
      // Dollar signs are DolDoc commands. Display output as plain text only.
      const text=(m.text||'').replace(/[^ -~\n]|\$/g,'?').slice(0,2047);
      bytes.set(new TextEncoder().encode(text));
      r[2]=text.length;r[8]=m.count||0;r[6]=m.enabled?2:1;
      if(m.type==='finish'){
        if(!cancelled&&m.state>0&&text&&active.choice!==4&&active.id!=="1100"&&active.choice>2){
          active.history.push(active.prompt,m.text);
          if(active.history.length>30)active.history.splice(0,2);
        }
        return finish(m.state<0||!text?10:0);
      }
    };
    w.postMessage({type:'config',model:cfg.id,mode:cfg.cpu?'cpu':'auto',file:cfg.file,
      expert:cfg.choice===9,snapshot},snapshot?[snapshot]:[]);
  }
  function train(cfg,cpu){
    const w=trainer=new Worker(new URL('./trainer.js',import.meta.url),{type:'module'});
    w.onerror=()=>{if(w===trainer){end();finish(1)}};
    w.onmessage=({data:m})=>{
      if(w!==trainer||!job)return;
      if(m.error){
        if(m.retry&&!cpu){w.terminate();return train(cfg,true)}
        if(m.fatal)end();
        return finish(m.error);
      }
      if(m.snapshot)return load({...active,cpu:true},m.snapshot);
      if(m.output){
        if(m.output.length>bytes.length)return finish(2);
        bytes.set(m.output);r[2]=m.output.length;
      }
      if(m.params){
        active={choice:cfg.choice,id:String(cfg.choice),params:m.params,history:[]};
        profile[0]=cfg.choice;r[7]=m.params;r[6]=m.backend;
      }
      if(m.step!==undefined)r[8]=m.step;
      if(m.loss!==undefined)r[9]=Math.round(m.loss*10000);
      if(m.done)finish();
    };
    w.postMessage({op:11,opt:cfg.choice,cpu,seed:cfg.demo?1:0});
  }
  function handle(){
    const {op,opt,arg,seed}=job;
    if(op===16){end();return finish()}
    if(op===11){
      if(opt<3||opt===6){
        end();return train({choice:opt===2?2:1,demo:opt===6||seed===1},!!arg);
      }
      let choice=opt,file;
      if(opt===5){
        if(!dropped)return finish(8);
        choice=Number(Object.keys(slots).find(k=>layouts[slots[k]]?.raw===dropped.size));
        if(!choice)return fail(9,'Choose a matching GGUF or the bundled TinyStories Safetensors.');
        file=dropped;
      }
      const id=slots[choice],spec=layouts[id];
      if(!spec)return fail(9,'Unknown model');
      if(!file&&dropped?.size===spec.raw)file=dropped;
      return load({id,choice,cpu:!!arg,params:spec.params,file});
    }
    if(op===13){
      if(runtime)return generate();
      if(trainer)return trainer.postMessage({op:19});
      return finish(3);
    }
    if(!trainer||![12,14,15].includes(op))return finish(3);
    if(op!==14){runtime?.terminate();runtime=null}
    trainer.postMessage(job);
  }
  function poll(){
    gpu.poll();
    if(job)r[10]=performance.now()-started;
    if(r[0]===4&&!cancelled){
      cancelled=true;
      if(loading){loading.terminate();loading=null;if(notice)notice.hidden=true;return finish()}
      if(job?.op===13&&runtime)return runtime.postMessage({type:'stop'});
      if(job?.op===12&&trainer)return trainer.postMessage({op:10});
      if(job?.op===11)end();
      return finish();
    }
    if(r[0]!==2||job)return;
    const [,op,n,arg,opt,seed]=r;
    job={op,arg,opt,seed,input:bytes.slice(0,n)};
    r[2]=0;r[0]=3;started=performance.now();
    timer=setTimeout(()=>{end();finish(6)},20*60*1000);
    try{handle()}catch(e){fail(1,e.message)}
  }
  return {poll,close(){
    clearTimeout(timer);end();notice?.remove();gpu.close();
    globalThis.removeEventListener?.('dragover',drag);globalThis.removeEventListener?.('drop',drop);
  }};
}
