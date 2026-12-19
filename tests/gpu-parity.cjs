// Compare a native shader on the GPU binding against the pinned CPU model.
const {chromium}=require('playwright');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME,
    args:process.env.SOFTWARE_GPU ? ['--enable-unsafe-webgpu','--enable-unsafe-swiftshader'] : []});
  try {
    const page=await browser.newPage();
    page.on('console',m=>console.log(m.text().slice(0,500)));
    await page.goto(process.env.URL || 'http://127.0.0.1:8197/');
    await page.evaluate(async backend=>{
      const w=new Worker('/ai/gpu-worker.js',{type:'module'});
      function call(op,id=0,n=0,x=0,y=0,input=null) {
        return new Promise((resolve,reject)=>{
          w.onerror=e=>reject(new Error(e.message));
          w.onmessage=({data})=>data.status===1 ? resolve(data) :
            reject(new Error('GPU op '+op+' failed '+data.status));
          w.postMessage({op,id,n,x,y,input});
        });
      }
      const init=await call(3);
      console.log('GPU adapter code',init.adapter);
      const shader=new Uint8Array(await (await fetch('/source/Decode.WGSL')).arrayBuffer());
      await call(6,1,shader.length,0,0,shader);
      const {TeachableLLM:L}=await import('/ai/vendor/nanogpt.js');
      const {X:engine}=await import('/ai/vendor/dist-Di5OaxMT.js');
      await L.selectBackend(backend);
      const m=L.create('char',{modelType:'GenAI_NanoGPT_v1',vocabSize:128,nEmbed:128,
        nHead:4,nLayer:5,blockSize:256,mlpFactor:4,useRope:true});
      await new Promise((ok,no)=>{m.on('loaded',ok);m.on('error',no)});
      const weights=new Float32Array(1000832);
      let pos=0;
      for (const v of m.model.variables) {
        weights.set(await v.data(),pos);
        pos+=v.size;
      }
      for(const [i,n] of [weights.byteLength,8,1310720,516].entries()) await call(4,i+1,n);
      await call(5,1,weights.byteLength,0,0,weights);
      const ids=[50,79,86,86,89];
      for (let i=0;i<ids.length;i++) {
        await call(5,2,8,0,0,new Uint32Array([ids[i],i]));
        await call(8,1,1,0x04030201,1);
        const {output}=await call(7,4,516);
        const got=new Float32Array(output.buffer,4,128);
        const t=engine().makeTensor(Int32Array.from(ids.slice(0,i+1)),[1,i+1],'int32');
        const ref=m.model.forward({training:false},t);
        const logits=(await ref.data()).slice(-128);
        const error=Math.max(...got.map((v,j)=>Math.abs(v-logits[j])));
        console.log('position',i,'max absolute logit error',error);
        if (!(error<0.002)) throw Error('logit mismatch '+got.slice(0,3)+' vs '+logits.slice(0,3));
        ref.dispose();
        t.dispose();
      }
      m.dispose();
      w.terminate();
    },process.env.REFERENCE || "cpu");
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
