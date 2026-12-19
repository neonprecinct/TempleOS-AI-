const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {statSync}=require('node:fs');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME,
    headless:!process.env.HEADED,
    args:process.env.VULKAN?['--enable-features=Vulkan','--use-angle=vulkan']:[]});
  try {
    const page=await browser.newPage();
    page.on('console',m=>console.log(m.text().slice(0,250)));
    await page.goto(process.env.URL || 'http://127.0.0.1:8197/');
    console.log(await page.evaluate(async()=>{
      const a=await navigator.gpu?.requestAdapter();
      return a?[a.info.vendor,a.info.architecture,a.info.isFallbackAdapter,a.limits.maxBufferSize,a.features.has('shader-f16')]:'No adapter';
    }));
    await page.setContent('<input type=file>');
    for(const path of process.argv.slice(2)){
      console.log(path,statSync(path).size);
      await page.locator('input').setInputFiles(path);
      const result=await page.evaluate(({cpu,tokens})=>new Promise((resolve,reject)=>{
        const worker=new Worker('/ai/llama-worker.js',{type:'module'});
        const start=performance.now();
        let load,ms,first,output,steps;
        const timer=setTimeout(()=>reject(Error('Timed out')),240000);
        worker.onerror=e=>reject(Error(e.message));
        worker.onmessage=({data:m})=>{
          if(m.retry||m.error) return reject(Error(JSON.stringify(m)));
          if(m.params){
            load=m;
            ms=Math.round(performance.now()-start);
            console.log(JSON.stringify(load),ms);
            worker.postMessage({op:13,arg:tokens,opt:65536,seed:42,input:new TextEncoder().encode('Hello')});
          } else if(m.output){
            first??=Math.round(performance.now()-start-ms);
            output=new TextDecoder().decode(m.output);
            steps=m.step;
          } else if(m.done){
            clearTimeout(timer);
            worker.terminate();
            resolve({...load,ms,first,output,steps,generateMs:Math.round(performance.now()-start-ms)});
          }
        };
        worker.postMessage({op:11,opt:5,file:document.querySelector('input').files[0],cpu});
      }),{cpu:!!process.env.CPU,tokens:Number(process.env.TOKENS||12)});
      console.log(result);
      assert.match(result.output||'',/[a-z]/i);
      if(process.env.CPU) assert.equal(result.backend,1);
      if(process.env.REQUIRE_GPU) assert.equal(result.backend,2);
    }
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
