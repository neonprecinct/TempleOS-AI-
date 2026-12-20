const fs = require("node:fs");
const assert = require("node:assert/strict");
const called = new Set();
function tracedSvc(...args) {
  called.add(Number(args[0]));
  return os.svc(...args);
}
let os, mem, current, result, ticks=1000;
const run = fn => fn(0n, 0n, 0n, 0n, 0n, 0n, 0n);
function resume() { return result = run(current); }
let depth=0, peak=0, modules=0;
function execute(ptr, size) {
  const caller=current;
  peak=Math.max(peak,++depth);
  modules++;
  try{
  const mod = new WebAssembly.Module(mem.subarray(ptr, ptr + size));
  current = new WebAssembly.Instance(mod, {h : {svc : tracedSvc}}).exports.f;
  return resume();
  }finally{if(--depth)current=caller;}
}
const moduleBytes = fs.readFileSync("temple.wasm");
const browser = {
  sin : Math.sin,
  cos : Math.cos,
  clock : () => ticks,
  date : () => 719527n << 32n,
  execute,
  resume
};
os = new WebAssembly.Instance(new WebAssembly.Module(moduleBytes), {browser, math : Math})
         .exports;
mem = new Uint8Array(os.memory.buffer);
mem.set(fs.readFileSync("volume.dat"), os.mount());
os.resize(1280, 776);
os.key(110);
os.key(110);
function cmd(source, expected) {
  result = undefined;
  for (const ch of source)
    os.key(ch.charCodeAt(0));
  os.key(13);
  assert.notEqual(result, undefined, "No JIT module for " + source);
  if (expected !== undefined)
    assert.equal(result, BigInt(expected), source);
  return result;
}
// Standalone Wasm has no device until the desktop claims the mailbox.
cmd('6*7;',42);
cmd('AIRequest(0);',0);
cmd('AIRequest(11);',-4);
const r=new Int32Array(mem.buffer,os.aiMailbox(),12);
r[0]=1;
cmd('AIRequest(0);',1);
cmd('AIRequest(123);',-3);
cmd("AIRequest(11,0,0,0,12);",-2);
cmd("AIRequest(11,0,0,2,1);",-2);
cmd('AIRequest(13,-1,8);',-2);
cmd('AIRequest(12,0,65537);',-2);
cmd('AIRequest(15,0,6291457);',-2);
cmd('AIRequest(13,"Hello",5,32);',1);
assert.deepEqual([...r.slice(0,4)],[2,13,5,32]);
const payload=mem.subarray(os.aiMailbox()+48,os.aiMailbox()+48+5);
assert.equal(Buffer.from(payload).toString(),'Hello');
cmd('AIRequest(8);',0);
cmd("AIRequest(17);",13);
cmd('AIRequest(11);',-1);
cmd('AIRequest(10);',4);
r[0]=5;
cmd('AIRequest(9,0,5);',-2);
cmd('AIRequest(9,-1,5);',-2);
cmd('U8 *copy_buf=CAlloc(6);');
cmd('AIRequest(9,copy_buf,4);',-2);
cmd('AIRequest(9,copy_buf,5);',5);
cmd('StrCmp(copy_buf,"Hello");',0);
cmd('Free(copy_buf);');
cmd('6*7;',42);
console.log('PASS guest discovery, requests, bounds, cancellation, copy and prompt recovery');
const g=new Int32Array(mem.buffer,os.gpuMailbox(),8);
cmd('GPURequest(0);',0);
cmd('GPURequest(3);',-1);
g[0]=1;
cmd('GPURequest(5,1,-1,8);',-2);
cmd('GPURequest(5,1,0,4194305);',-2);
cmd('GPURequest(6,1,0,65537);',-2);
cmd('GPURequest(4,16,0,4);',-2);
cmd('GPURequest(3);',1);
cmd('GPURequest(4,1,0,4);',-1);
assert.equal(g[0],2);
g[0]=1;
cmd('GPURequest(7,1,0,16);',1);
g[0]=1;
cmd('GPURequest(2,0,0,16);',-2);
cmd('6*7;',42);
console.log('PASS GPU guest validation, busy state and prompt recovery');
