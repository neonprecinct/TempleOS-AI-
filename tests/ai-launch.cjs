// With ./start running, run node tests/ai-launch.cjs in a fresh Chromium profile.
// The two AI actions must work without any remote model requests.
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
    for(const [width,height] of [[320,568],[390,844],[930,768],[1024,768],[1440,900]]){
      await page.setViewportSize({width,height});
      await page.locator("#chat:enabled").waitFor();
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await button("Models").click();
      await page.locator("#controls[open]").waitFor();
      assert.ok(await page.locator("#controls").evaluate(el=>el.scrollWidth<=el.clientWidth));
      await page.keyboard.press("Escape");
      await page.locator("#controls").waitFor({state:"hidden"});
    }
    await page.setViewportSize({width:1360,height:840});
    await page.screenshot({path:"tests/screens/launcher.png"});
    // Start with a saved disk selected. Chat must still use a fresh Live CD.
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
    await page.selectOption("#entry","ny");
    await button("Desktop chat").click();
    const chat=await ready();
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
    await button("Models").click();
    await button("Open model menu").click();
    const menu=await ready();
    await menu.waitForFunction(()=>regs[0]===1);
    await menu.evaluate(()=>window.focus());
    await page.keyboard.type("4");
    await page.keyboard.press("Enter");
    await page.keyboard.press("Enter");
    await menu.waitForFunction(()=>regs[0]===5&&regs[1]===11&&regs[4]===4);
    assert.deepEqual(errors,[]);
    console.log("PASS AI launch layouts, saved disk separation, chat generation and model menu");
  }finally{
    await browser.close();
  }
})();
