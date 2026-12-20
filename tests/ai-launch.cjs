// With ./start running, run node tests/ai-launch.cjs in a fresh Chromium profile.
// Keep the landing page light. The desktop and saved sessions have a separate URL.
const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");

(async()=>{
  const url=process.env.URL || "http://127.0.0.1:48197/";
  const browser=await chromium.launch({channel:"chrome",chromiumSandbox:true,executablePath:process.env.CHROME});
  try{
    const ctx=await browser.newContext();
    const errors=[];
    await ctx.route("**/*",route=>{
      if(route.request().url().startsWith(url))return route.continue();
      errors.push("Unexpected request "+route.request().url());
      return route.abort();
    });
    const page=await ctx.newPage();
    page.on("pageerror",error=>errors.push(error.message));
    // Observe the same model status words as tests/ai-browser.cjs.
    await page.addInitScript(()=>{
      const stream=WebAssembly.instantiateStreaming;
      WebAssembly.instantiateStreaming=async(...args)=>{
        const result=await stream(...args),os=result.instance.exports;
        if(os.aiMailbox)window.regs=new Int32Array(os.memory.buffer,os.aiMailbox(),12);
        return result;
      };
    });
    const button=name=>page.getByRole("button",{name,exact:true});
    async function ready(){
      await page.waitForSelector("#session:not([hidden])");
      await page.waitForSelector("#wait[hidden]",{state:"attached"});
      return page.frames().find(f=>f.url().includes("desktop.html"));
    }
    await page.goto(url);
    const layout=async()=>{
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      assert.equal(await page.locator('#chat,#models,#quick').count(),0);
    };
    const sizes=[[320,568],[390,844],[800,900],[820,760],[1024,768],[1366,720],[1440,900]];
    for(const [width,height] of sizes){
      await page.setViewportSize({width,height});
      await page.evaluate(()=>document.fonts.ready);
      await layout();
      const cta=await page.locator("#webChat").boundingBox();
      assert.ok(cta && cta.y+cta.height<height);
      assert.equal(await page.locator("#webChat").getAttribute('href'),'chat/index.html');
      assert.equal(await page.locator("#options").count(),0);
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
      if(width<=800){
        const artwork=await page.evaluate(()=>{
          const c=document.querySelector('#island');
          return c.clientHeight-227*c.clientHeight/c.height;
        });
        const note=await page.locator('.info').boundingBox();
        assert.ok(artwork>note.y+note.height+18);
      }
    }
    await page.screenshot({path:"tests/screens/landing.png"});
    assert.equal(await page.evaluate(()=>performance.getEntriesByType('resource').some(r=>/\.(wasm|gguf|dat|tcm)(\?|$)/.test(r.name))),false);
    await page.click('nav a[href="#faq"]');
    await page.locator('summary').first().click();
    await page.locator('details[open] p').waitFor();
    await page.click('#desktop');
    await page.waitForSelector('#launch:enabled');
    for(const [width,height] of sizes){
      await page.setViewportSize({width,height});
      await layout();
    }
    await page.screenshot({path:"tests/screens/launcher.png"});
    const send=async text=>{
      await page.keyboard.type(text,{delay:10});
      await page.keyboard.press("Enter");
      await page.waitForTimeout(180);
    };
    const save=async()=>{
      await page.click("#home");
      await button("Sync & end session").click();
      await page.locator("#landing").waitFor();
    };
    await page.fill("#sessionName","Before chat");
    await page.click("#launch");
    const desktop=await ready();
    await desktop.waitForFunction(()=>regs[0]===1);
    await save();
    const previous=await page.inputValue("#sessionList");
    assert.ok(previous);
    await page.selectOption("#sessionList","");
    await page.fill("#sessionName","Chat");
    await page.click("#launch");
    const chat=await ready();
    await chat.waitForFunction(()=>regs[0]===1);
    await chat.evaluate(()=>window.focus());
    await send('#include "::/Chat.HC";');
    await chat.waitForFunction(()=>regs[0]===5&&regs[7]===134515008,null,{timeout:90000});
    await chat.evaluate(()=>window.focus());
    await page.keyboard.type("What is the capital of France?");
    await page.keyboard.press("Enter");
    await chat.waitForFunction(()=>regs[0]===5&&regs[1]===13&&regs[8]>0,null,{timeout:90000});
    const reply=await chat.evaluate(()=>new TextDecoder().decode(new Uint8Array(regs.buffer,regs.byteOffset+48,regs[2])));
    console.log('Desktop answer',reply); assert.match(reply,/Paris/i);
    await page.screenshot({path:"tests/screens/desktop-answer.png"});
    await page.keyboard.type("/quit");
    await page.keyboard.press("Enter");
    await save();
    assert.notEqual(await page.inputValue("#sessionList"),previous);
    assert.ok(await page.locator("#sessionList").evaluate((el,id)=>[...el.options].some(o=>o.value===id),previous));
    await page.selectOption("#sessionList","");
    await page.click("#launch");
    const menu=await ready();
    await menu.waitForFunction(()=>regs[0]===1);
    await menu.evaluate(()=>window.focus());
    await send('#include "::/Models.HC";');
    await page.screenshot({path:'tests/screens/desktop-picker.png'});
    await send('4');
    await send('');
    await menu.waitForFunction(()=>regs[0]===5&&regs[1]===11&&regs[4]===4);
    assert.deepEqual(errors,[]);
    console.log("PASS AI launch layouts, saved disk separation, chat generation and model menu");
  }finally{
    await browser.close();
  }
})();
