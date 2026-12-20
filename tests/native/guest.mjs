import fs from 'node:fs';
import assert from 'node:assert/strict';
import {mount} from '../../chat/guest.js';
const read=name=>fs.readFileSync(new URL((name.endsWith('.bin')?'../../.build/packed/':'../../chat/os/')+name,import.meta.url));
const mod=new WebAssembly.Module(read('temple-'+(process.argv[2]||'simd')+'.wasm'));
let time=0;
const {os,sources,regs:r,read:reply,send}=mount(mod,read('volume.dat'),read('smol.bin'),()=>time);
for(const name of ['TempleChat.HC','Projection.WGSL']){
  assert(sources[name]===fs.readFileSync(new URL('../../native/'+name,import.meta.url),'utf8').trimEnd(),name+' read from RedSea');
}
assert.match(sources['GPU.HC'],/GPURequest/);
console.log('Boot',os.kernelBootStage(),r);
function tick(){time+=12;os.wakeTask()}
let start=performance.now();
function finish(){
  let remaining=1200;
  while([2,3,4,7].includes(r[0]) && remaining--)tick();
  assert(remaining>0,'HolyC service stalled');
  console.log(Math.round(performance.now()-start)+'ms',Array.from(r).join(','),reply());
  start=performance.now();
}
const prompt='What is the capital of France?';
send([prompt],52);finish();
assert.match(reply(),/Paris/);
send([prompt,reply(),'Which country is it in?'],48);finish();
assert(r[12]>20);
send(['a1'.repeat(700)]);finish();
assert.equal(r[0],-2);
send(['Hello!']);tick();r[0]=4;finish();
assert.equal(r[0],8);
send(['Name three colors of the rainbow.'],48);finish();
assert([5,6].includes(r[0]) && reply().length);
console.log('PASS boot, native inference, prefix cache, context limit, stop and recovery');

assert.equal(os.aiMailbox,undefined);
assert.equal(r[13],process.argv[2]==='scalar'?0:1);
const source=fs.readFileSync(new URL('../../native/TempleChat.HC',import.meta.url));
assert(read('volume.dat').includes(source),'Mounted RedSea source matches the reviewed HolyC');
assert(!WebAssembly.Module.imports(mod).some(i=>/wllama|model|inference|token|generate/i.test(i.name)));
assert.throws(()=>send(['one','two']),/Incomplete/);
send(['a1'.repeat(650),'Older answer.',prompt],16);
finish();assert.equal(r[9],1);assert.match(reply(),/Paris/);
send(['x'.repeat(4096)],32);
for(let i=0;i<10 && r[0]===2;i++)tick();
if(r[0]===3){r[0]=4;finish();assert.equal(r[0],8)}
else assert.equal(r[0],-2);
send(['🔹'.repeat(1100)]);finish();assert.equal(r[0],-2);
send(['Write a long story about a dragon.'],64,40,42);
for(let i=0;i<800 && !r[6] && [2,3].includes(r[0]);i++)tick();
assert(r[6]>0);
r[0]=4;finish();assert.equal(r[0],8);
send([prompt],16);finish();assert.match(reply(),/Paris/);
console.log('PASS source identity, truncation, UTF-8, sampling, mid-reply stop and recovery');
