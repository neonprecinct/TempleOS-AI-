import {attachGPU} from "./gpu.js";
// One owner per Wasm mount. Never send guest pointers to a worker.
export function attachAI(os) {
  const gpu=attachGPU(os);
  const base = os.aiMailbox();
  const regs = new Int32Array(os.memory.buffer, base, 12);
  const bytes = new Uint8Array(os.memory.buffer, base + regs.byteLength, 6 << 20);
  const profile=new Int32Array(os.memory.buffer,bytes.byteOffset+bytes.length,1);
  let dropped, previous, hosted;
  function drag(e) {if(e.dataTransfer?.types.includes('Files')) e.preventDefault();}
  function drop(e) {
    drag(e);
    const files=e.dataTransfer.files;
    dropped=files.length===1 && /\.(gguf|safetensors)$/i.test(files[0].name)?files[0]:null;
  }
  globalThis.addEventListener?.('dragover',drag);
  globalThis.addEventListener?.('drop',drop);
  let worker, start, timer, cancelling=false, active=false;
  regs[0] = 1;
  let notice, hide;
  function message(text) {
    if(!globalThis.document) return;
    clearTimeout(hide);
    if(!notice) {
      notice=document.createElement('div');
      notice.setAttribute('role','status');
      notice.style.cssText='position:fixed;bottom:5%;left:5%;max-width:85%;padding:8px 12px;background:navy;color:white;font:14px monospace;pointer-events:none;z-index:1000';
      document.body.append(notice);
    }
    notice.textContent=text;
    notice.hidden=false;
    hide=setTimeout(()=>notice.hidden=true,12000);
  }
  function close() {
    clearTimeout(hide);
    notice?.remove();
    notice=undefined;
    clearTimeout(timer);
    if (worker) worker.terminate();
    previous?.terminate();
    previous=worker=undefined;
    profile[0]=0;
    active = cancelling = false;
    regs[6] = regs[7] = 0;
  }
  function fail(code) {
    if(previous) {
      clearTimeout(timer);
      worker?.terminate();
      worker=previous;
      previous=undefined;
      active=cancelling=false;
    } else close();
    regs[11] = code;
    regs[0] = -1;
  }
  function launch(cpu) {
    const current = worker = new Worker(new URL(request.opt>=3?'./llama-worker.js':'./worker.js', import.meta.url), {type:'module'});
    current.onerror = () => { if (worker === current) fail(1); };
    current.onmessage = ({data:m}) => {
      if (current !== worker) return;
      regs[10] = performance.now()-start;
      // Blobs are shared across workers without cloning the full byte array.
      // Keep the last verified download even when private browsing limits disk cache.
      if (m.hosted) {
        hosted={id:request.opt===7?7:8,file:m.hosted};
        request.file=m.hosted;
        return;
      }
      if (m.notice) return message(m.notice);
      if (m.done && notice) notice.hidden=true;
      if (m.retry && !cpu) {
        // Keep the previously active model until the CPU retry succeeds.
        clearTimeout(timer);
        current.terminate();
        try { launch(true); } catch { fail(1); }
        return;
      }
      if (m.error) {
        active=false;
        if (m.fatal) {
          fail(m.error);
          if(request.op===11 && request.opt>=7)
            message('Model unavailable. Drop the matching GGUF file here and select the model again.');
        }
        else { clearTimeout(timer); regs[11] = m.error; regs[0] = -1; }
        return;
      }
      if (m.output) {
        if (m.output.length > bytes.length) return fail(2);
        bytes.set(m.output);
        regs[2] = m.output.length;
      }
      if (m.params && request.op===11) {
        previous?.terminate();
        previous=undefined;
        profile[0]=m.profile || request.opt || 1;
      }
      if (m.backend) regs[6] = m.backend;
      if (m.params) regs[7] = m.params;
      if (m.step !== undefined) regs[8] = m.step;
      if (m.loss !== undefined) regs[9] = Math.round(m.loss * 10000);
      if (m.done) { active=false; clearTimeout(timer); regs[0] = regs[0] === 4 ? 6 : 5; }
    };
    send(cpu);
  }
  let request;
  function send(cpu) {
    active = true;
    worker.postMessage({...request,cpu});
    timer = setTimeout(() => fail(6), 15*60*1000);
  }
  function poll() {
    if (regs[0] === 4) {
      if (cancelling && active) return;
      if (!active) {
        regs[0] = 6;
        return;
      }
      if (worker && request?.op === regs[1] && (regs[1] === 12 || regs[1] === 13)) {
        cancelling = true;
        worker.postMessage({op:10});
        clearTimeout(timer);
        timer = setTimeout(() => fail(6), 30000);
      } else { close(); regs[0] = 6; }
      return;
    }
    if (regs[0] === 3) regs[10] = performance.now()-start;
    if (regs[0] !== 2) return;
    cancelling = false;
    start = performance.now();
    regs[0] = 3;
    const [,op,n,arg,opt,seed] = regs;
    request = {op,arg,opt,seed,input:bytes.slice(0,n)};
    regs[2] = 0;
    try {
      if (op === 16) { close(); regs[0] = 5; }
      else if (op === 11) {
        if(opt===5 && !dropped) {regs[11]=8; regs[0]=-1; return;}
        if(opt===5) request.file=dropped;
        if(opt>=7) request.file=hosted?.id===(opt===7?7:8)?hosted.file:dropped;
        if(opt===6) {request.opt=1; request.seed=1;}
        if(request.opt>=3) {previous=worker; worker=undefined;}
        else close();
        launch(arg === 1);
      }
      else if (!worker || !regs[7]) fail(3);
      else send(false);
    } catch { fail(1); }
  }
  return {poll(){gpu.poll();poll()},close(){globalThis.removeEventListener?.('dragover',drag);
    globalThis.removeEventListener?.('drop',drop);
    hosted=dropped=null;
    gpu.close();close()}};
}
