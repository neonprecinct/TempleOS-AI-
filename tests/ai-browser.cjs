// Run with the server started from this checkout. Inspect the mailbox, but
// issue all commands and application inputs through the actual keyboard.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
  const large=!!process.env.LARGE;
  const params=large ? 10263296 : 1000832;
  const browser=await chromium.launch({channel:'chrome',chromiumSandbox:true,executablePath:process.env.CHROME,
    args:process.env.SOFTWARE_GPU ? ['--enable-unsafe-webgpu','--enable-unsafe-swiftshader'] : []});
  try {
    const page=await browser.newPage({viewport:{width:1280,height:850}});
    page.on('pageerror',console.error);
    page.on('crash',()=>console.error('Chrome renderer crashed'));
    browser.on('disconnected',()=>console.log('Chrome disconnected'));
    page.on('console',m=>{if(m.type()==='error') console.error(m.text())});
    await page.addInitScript(()=>{
      const instantiate=WebAssembly.instantiateStreaming;
      WebAssembly.instantiateStreaming=async (...args)=>{
        const result=await instantiate(...args);
        const os=result.instance.exports;
        if(os.aiMailbox) {
          window.regs=new Int32Array(os.memory.buffer,os.aiMailbox(),12);
          window.waiting=()=>os.inputWaiting();
        }
        return result;
      };
    });
    await page.goto(process.env.URL || 'http://127.0.0.1:48197/');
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
    const wait=async condition=>{
      try {await frame.waitForFunction(condition,null,{timeout:300000})}
      catch(e) {await page.screenshot({path:"/tmp/ai-failed.png"}).catch(()=>{});throw e}
      finally {console.log(await frame.evaluate(()=>[...regs,waiting()]).catch(()=>null))}
    };
    await wait(()=>regs[0]===1);
    console.log(await frame.evaluate(async ()=>{
      const a=await navigator.gpu?.requestAdapter();
      return [a?.info.vendor,a?.info.architecture,a?.info.isFallbackAdapter];
    }));
    await send('6*7;');
    if(large) {
      await send('#include "::/Models.HC";');
      await send('2');
      await send(process.env.CPU?'1':'0');
      await wait(()=>regs[1]===11 && !waiting() && (regs[0]===5 || regs[0]===-1));
      assert.equal(await frame.evaluate(()=>regs[7]),params);
    } else if(process.env.CPU) {
      await send('AIRequest(11,0,0,1);');
      await wait(()=>regs[0]===5 && regs[6]===1);
    }
    if (large) await send('FileWrite("Mini.TXT",FileRead("::/Sample.TXT"),320);');
    await send('#include "::/Train.HC";');
    await wait(()=>regs[1]===11 && (regs[0]===-1 || waiting()===1));
    assert.equal(await frame.evaluate(()=>regs[7]),params);
    for(const value of [large?'Mini.TXT':'', '1', '1000', '1']) await send(value);
    await wait(()=>regs[1]===12 && (regs[0]===-1 || waiting()===1));
    assert(await frame.evaluate(()=>regs[8]>0 && regs[9]>0));
    await send('Demo.AI');
    await wait(()=>regs[1]===14 && !waiting());
    assert.equal(await frame.evaluate(()=>regs[2]),large ? 96 : 4003376);
    if (process.env.SHOT) await page.screenshot({path:process.env.SHOT+'.train.png'});
    await send('AIRequest(16);');
    await wait(()=>regs[1]===16 && regs[0]===5);
    if(large) {
      await send('#include "::/Models.HC";');
      await send('2');
      await send(process.env.CPU?'1':'0');
      await wait(()=>regs[1]===11 && !waiting() && (regs[0]===5 || regs[0]===-1));
      assert.equal(await frame.evaluate(()=>regs[7]),params);
    } else {
      await send(process.env.CPU?"AIRequest(11,0,0,1);":"AIRequest(11,0,0,0,1);");
      await wait(()=>regs[0]===5);
    }
    await send('#include "::/Chat.HC";');
    await wait(()=>regs[1]===11 && waiting()===1);
    await send('/load');
    await send('Demo.AI');
    await wait(()=>regs[1]===15 && waiting()===1);
    assert.equal(await frame.evaluate(()=>regs[0]),5);
    assert.equal(await frame.evaluate(()=>regs[8]),large?1:2);
    if (large) {
      await send('/set');
      for (const v of ['4','80','123']) await send(v);
    }
    await send('Hello');
    await wait(()=>regs[1]===13 && waiting()===1);
    assert(await frame.evaluate(()=>regs[0]===5 && regs[8]>0));
    if(process.env.SHOT) await page.screenshot({path:process.env.SHOT});
    await send('Another');
    await page.keyboard.type('q');
    await wait(()=>regs[0]===6 && waiting()===1);
    assert.equal(await frame.evaluate(()=>regs[7]),params);
    await send('/quit');
    await wait(()=>!waiting());
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
