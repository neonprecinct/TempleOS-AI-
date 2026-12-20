// Exercise the desktop mailbox over a small transport fixture. The inference
// worker, Wasm kernel, RedSea, HolyC compiler and model files are real.
// tests/ai-launch.cjs separately drives the TempleOS keyboard and desktop.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,channel:'chrome',chromiumSandbox:true});
try {
  const ctx=await browser.newContext();
  const page=await ctx.newPage();
  const errors=[],requests=[];
  ctx.on('request',r=>requests.push(new URL(r.url()).pathname));
  page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,250))});
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.env.URL||'http://127.0.0.1:48197/');
  await page.evaluate(async()=>{
    const {attachAI}=await import('./ai/device.js');
    const memory=new WebAssembly.Memory({initial:110});
    const device=attachAI({memory,aiMailbox:()=>0});
    const r=new Int32Array(memory.buffer,0,12),data=new Uint8Array(memory.buffer,48,6<<20);
    window.op=async ([code,arg,opt,text=''])=>{
      const input=new TextEncoder().encode(text);
      data.set(input);
      r.set([2,code,input.length,arg,opt,0]);
      device.poll();
      const deadline=performance.now()+240000;
      while(r[0]===3&&performance.now()<deadline)await new Promise(resolve=>setTimeout(resolve,25));
      return {status:r[0],code:r[11],params:r[7],text:new TextDecoder().decode(data.slice(0,r[2])),notice:document.querySelector('[role=status]:not([hidden])')?.textContent};
    };
  });
  async function run(...args){
    const result=await page.evaluate(args=>window.op(args),args);
    console.log(args[0],args[2],JSON.stringify(result).slice(0,320));
    assert.equal(result.status,5);
    return result;
  }
  for(const choice of (process.argv.slice(2).length?process.argv.slice(2).map(Number):[4,6,1,2,3,10,11,7,8,9])){
    await run(11,1,choice);
    const prompt=choice===4?'Once upon a time':choice<=2||choice===6?'Hello':'What is the capital of France?';
    const answer=await run(13,20,choice<=2||choice===6?75:0,prompt);
    assert.ok(answer.text.length);
    if([3,8,10,11].includes(choice))assert.match(answer.text,/Paris/i);
    if(choice===9)assert.ok(requests.some(p=>p.endsWith('/holyc-lora.gguf')));
    await run(16,0,0);
  }
  assert.ok(requests.some(p=>p.endsWith('/chat/engine.js')));
  assert.ok(requests.some(p=>p.endsWith('/chat/os/volume.dat')));
  assert.deepEqual(errors,[]);
  console.log('PASS desktop transport through TempleOS');
}finally{await browser.close()}
