// Run with the server started from this checkout. Inspect the mailbox, but
// issue all commands and application inputs through the actual keyboard.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({channel:'chrome',chromiumSandbox:true,executablePath:process.env.CHROME,
    args:process.env.VULKAN ? ['--enable-features=Vulkan','--use-angle=vulkan'] : process.env.SOFTWARE_GPU ? ['--enable-unsafe-webgpu','--enable-unsafe-swiftshader'] : []});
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
          window.output=()=>new TextDecoder().decode(new Uint8Array(os.memory.buffer,os.aiMailbox()+48,regs[2]));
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
    if(process.env.EXPERT) {
      await send('#include "::/Models.HC";');
      await send('9');await send('0');
      await wait(()=>regs[1]===11 && (regs[0]===-1 || (regs[0]===5 && !waiting())));
      assert.equal(await frame.evaluate(()=>regs[7]),1711376384);
      if(process.env.REQUIRE_GPU) assert.equal(await frame.evaluate(()=>regs[6]),2);
      await send('#include "::/Chat.HC";');
      await wait(()=>waiting()===1);
      const replies=[];
      for (const q of ['Who are you?', 'How do I list files?', 'Show me Hello World in HolyC.']) {
        await send(q);
        await wait(()=>regs[1]===13 && regs[0]===5 && waiting()===1);
        replies.push(await frame.evaluate(()=>output()));
        console.log(replies.at(-1));
      }
      if(process.env.SHOT) await page.screenshot({path:process.env.SHOT});
      assert.match(replies[0],/HolyC|TempleOS/i);
      assert.match(replies[1],/Dir/);
      assert.match(replies[2],/Hello World/i);
      await send('/quit');
      return;
    }
    const chat=async (params,prompt,follow=false)=>{
      await send('#include "::/Chat.HC";');
      await wait(()=>regs[0]===-1 || (regs[0]===5 && waiting()===1));
      assert.equal(await frame.evaluate(()=>regs[7]),params);
      if(process.env.REQUIRE_GPU && params!==260032) assert.equal(await frame.evaluate(()=>regs[6]),2);
      await send(prompt);
      await wait(()=>regs[0]===-1 || (regs[1]===13 && waiting()===1));
      const reply=await frame.evaluate(()=>output());
      console.log(reply);
      assert.equal(await frame.evaluate(()=>regs[0]),5);
      assert.match(reply,/[a-z]{3}/i);
      assert.doesNotMatch(reply,/(.)\1{8}/);
      if(params===1711376384 && process.env.LARGE_SHOT) await page.screenshot({path:process.env.LARGE_SHOT});
      if(follow) {
        assert.match(reply,/hello|hi\b|help|assist/i);
        if(process.env.SHOT) await page.screenshot({path:process.env.SHOT});
        await send('Write a long story about the moon.');
        await page.keyboard.type('q');
        await wait(()=>regs[0]===6 && waiting()===1);
        await send('What is two plus two?');
        await wait(()=>regs[0]===5 && waiting()===1);
        const second=await frame.evaluate(()=>output());
        console.log(second);
        assert.match(second,/[a-z]{2}/i);
      }
      await send('/quit');
    };
    await chat(134515008,'Hello',true);
    const select=async choice=>{
      await send('#include "::/Models.HC";');
      await send(choice);
      if(await frame.evaluate(()=>!!regs[7]))await send('1');
      await send('0');
      await wait(()=>regs[1]===11 && (regs[0]===-1 || (regs[0]===5 && !waiting())));
    };
    const drop=async path=>{
      await frame.evaluate(()=>{
        const input=document.createElement('input');
        input.type='file';
        input.hidden=true;
        input.id='fixture';
        document.body.append(input);
      });
      await frame.locator('#fixture').setInputFiles(path);
      await frame.evaluate(()=>{
        const input=document.querySelector('#fixture');
        const dataTransfer=new DataTransfer();
        dataTransfer.items.add(input.files[0]);
        document.querySelector('canvas').dispatchEvent(new DragEvent('drop',{dataTransfer,bubbles:true}));
        input.remove();
      });
      await select('5');
    };
    await select('4');
    await chat(260032,'Once upon a time');
    await drop({name:'bad.gguf',mimeType:'application/octet-stream',buffer:Buffer.from('GGUF')});
    assert.deepEqual(await frame.evaluate(()=>[regs[11],regs[7]]),[9,260032]);
    await drop('ai/models/smol.gguf');
    await chat(134515008,'Hello');
    await drop('ai/models/stories.safetensors');
    await chat(260032,'Once upon a time');
    if(process.env.LARGE) {
      await select('7');
      await chat(1100048384,'Hello');
      await select('8');
      await chat(1711376384,'Hello');
    }
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
