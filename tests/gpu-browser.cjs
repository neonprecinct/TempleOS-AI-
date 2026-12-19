// Run with the server started from this checkout. Inspect the mailbox, but
// issue all commands and application inputs through the actual keyboard.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME,
    args:process.env.SOFTWARE_GPU ? ['--enable-unsafe-webgpu','--enable-unsafe-swiftshader'] : []});
  try {
    const page=await browser.newPage({viewport:{width:1280,height:850}});
    page.on('pageerror',console.error);
    page.on('crash',()=>console.error('Chrome renderer crashed'));
    browser.on('disconnected',()=>console.log('Chrome disconnected'));
    page.on('console',m=>{if(["error","warning"].includes(m.type())) console.error(m.text())});
    await page.addInitScript(()=>{
      const instantiate=WebAssembly.instantiateStreaming;
      WebAssembly.instantiateStreaming=async (...args)=>{
        const result=await instantiate(...args);
        const os=result.instance.exports;
        if(os.aiMailbox) {
          window.gpu=new Int32Array(os.memory.buffer,os.gpuMailbox(),8);
          window.result=new Int32Array(os.memory.buffer,os.gpuMailbox()+32,128);
          window.regs=new Int32Array(os.memory.buffer,os.aiMailbox(),12);
          window.waiting=()=>os.inputWaiting();
        }
        return result;
      };
    });
    await page.goto(process.env.URL || 'http://127.0.0.1:8197/');
    await page.click('#launch');
    await page.waitForFunction(()=>document.title==='TempleOS · Live CD');
    const frame=page.frames().find(f=>f.url().includes('desktop.html'));
    await frame.evaluate(()=>window.focus());
    const send=async text=>{
      await page.keyboard.type(text,{delay:10});
      await page.keyboard.press('Enter');
      await page.waitForTimeout(180);
      console.log(text,await frame.evaluate(()=>[...regs,waiting()]));
    };
    const shot=async name=>{
      if(process.env.SHOT) await page.screenshot({path:process.env.SHOT+name+'.png'});
    };
    await send('#include "::/GPUTest.HC";');
    try {
      await frame.waitForFunction(()=>gpu[1]===11 && !waiting(),null,{timeout:12000});
      const actual=await frame.evaluate(()=>Array.from(result.slice(0,4)));
      assert.deepEqual(actual,[20,14,56,41]);
      console.log('PASS HolyC matrix multiply',actual);
    } finally {
      console.log(await frame.evaluate(()=>[...gpu,waiting()]));
      await shot('Matrix');
    }
    await send('#include "::/GPUChat.HC";');
    try {
      await frame.waitForFunction(()=>waiting()===1 && gpu[1]===5 && gpu[0]===1,null,{timeout:90000});
      await send("Hi");
      await frame.waitForFunction(()=>gpu[1]===11 && !waiting(),null,{timeout:90000});
      const [token,scores,op]=await frame.evaluate(()=>[result[0],
        Array.from(new Float32Array(result.buffer,result.byteOffset+4,128)),regs[1]]);
      assert.equal(op,14,'only the weight export should use the original backend');
      assert(scores.every(Number.isFinite) && scores.some(v=>v!==0));
      assert.equal(token,0,"Expected EOS after the demo greeting");
      assert(scores[0]>=Math.max(...scores.slice(10,105)));
      console.log('PASS HolyC 1M inference, end token',token);
    } finally {
      console.log(await frame.evaluate(()=>[...gpu,waiting()]));
      await shot('Decode');
    }
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
