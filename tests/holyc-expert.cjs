// Compare adapters using exactly the same base, instructions and questions.
// Pass optional GGUF paths to substitute checkpoints for the local adapter.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME,
    args:process.env.VULKAN ? ['--enable-features=Vulkan','--use-angle=vulkan']:[]});
  try {
    const questions=['What should I call you and what do you know?',
      'How can I print Hello World from the TempleOS prompt?',
      'What command shows the files here?',
      'What kind of screen does TempleOS use?',
      'Help me get started on a game this afternoon.',
      'Give me a little idea for a melody.'];
    const models=process.argv.slice(2);
    if(!models.length) models.push('installed');
    for(const file of models){
      const page=await browser.newPage();
      page.on('console',m=>{if(/lora|adapter_info|error|failed/i.test(m.text())) console.log(m.text().slice(0,350))});
      await page.route('**/ai/llama-worker.js',async route=>{
        const response=await route.fetch();
        let body=await response.text();
        if(file==='base') body=body.replace(/adapters\.push.*;/,'');
        // Independent prompts without reloading the 994 MB model each time.
        body=body.replace('controller=new AbortController();','history.length=0;controller=new AbortController();');
        await route.fulfill({response,body});
      });
      if(!['installed','base'].includes(file)) await page.route('**/ai/models/holyc-lora.gguf',route=>route.fulfill({path:path.resolve(file)}));
      await page.goto(process.env.URL||'http://127.0.0.1:8197/');
      console.log('Testing',file);
      const result=await page.evaluate(({questions,cpu})=>new Promise((resolve,reject)=>{
        const worker=new Worker('/ai/llama-worker.js',{type:'module'});
        const timer=setTimeout(()=>reject(Error('Timed out')),150000);
        let backend,text='',replies=[];
        worker.onerror=e=>reject(Error(e.message));
        worker.onmessage=({data:m})=>{
          if(m.error||m.retry) return reject(Error(JSON.stringify(m)));
          if(m.output) text=new TextDecoder().decode(m.output);
          if(!m.done) return;
          if(m.params) backend=m.backend;
          else {replies.push(text);text=''}
          if(replies.length===questions.length){
            clearTimeout(timer);worker.terminate();resolve({backend,replies});return;
          }
          worker.postMessage({op:13,arg:82,opt:65536,seed:51,input:new TextEncoder().encode(questions[replies.length])});
        };
        worker.postMessage({op:11,opt:9,cpu});
      }),{questions,cpu:!!process.env.CPU});
      console.log('backend',result.backend);
      result.replies.forEach((s,i)=>console.log(i,JSON.stringify(s)));
      assert.ok(result.replies.every(s=>s.length>0));
      if(process.env.REQUIRE_GPU) assert.equal(result.backend,2);
      if(file==='installed'){
        assert.match(result.replies[0],/TempleOS|HolyC/i);
        assert.doesNotMatch(result.replies.join(' '),/\b(?:terry|davis)\b/i);
      }
      await page.close();
    }
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
