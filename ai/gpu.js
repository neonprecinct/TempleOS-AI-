// A separate per-desktop command slot keeps compute independent of the model worker.
export function attachGPU(os) {
  if (!os.gpuMailbox) return {poll(){},close(){}};
  const base=os.gpuMailbox();
  const r=new Int32Array(os.memory.buffer,base,8);
  const data=new Uint8Array(os.memory.buffer,base+32,4194304);
  let worker,timer;
  function close(state=1) {
    clearTimeout(timer);
    worker?.terminate();
    worker=null;
    r[7]=0;
    r[0]=state;
  }
  function launch() {
    const w=worker=new Worker(new URL('./gpu-worker.js',import.meta.url),{type:'module'});
    w.onerror=()=>{if(w===worker) close(-5)};
    w.onmessage=({data:m})=>{
      if (w!==worker) return;
      clearTimeout(timer);
      if (m.adapter) r[7]=m.adapter;
      if (m.output) data.set(m.output);
      if (m.status===-5) close(-5);
      else r[0]=m.status;
    };
  }
  function poll() {
    if (r[0]!==2) return;
    const [,op,id,n,,x,y]=r;
    if (op===11) return close();
    r[0]=3;
    try {
      if (op===3 && !worker) launch();
      if (!worker) return close(-3);
      const input=op===5 || op===6 ? data.slice(0,n) : null;
      worker.postMessage({op,id,n,x:x>>>0,y,input},input?[input.buffer]:[]);
      timer=setTimeout(()=>close(-5),60000);
    } catch { close(-5); }
  }
  r[0]=1;
  return {poll,close};
}
