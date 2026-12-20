import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {reserve} from '../../chat/guest.js';
import {models,chunkSize} from '../../chat/models.js';
const path=file=>new URL((file.endsWith('.bin')?'../../.build/packed/':'../../chat/os/')+file,import.meta.url);
const [id='360',target='simd']=process.argv.slice(2);
const model=models.find(x=>x.id===id);
assert(model);
const mod=new WebAssembly.Module(fs.readFileSync(path('temple-'+target+'.wasm')));
let now=0;
const guest=reserve(mod,fs.readFileSync(path('volume.dat')),model,()=>now);
const w=guest.target,fd=fs.openSync(path(model.file),'r');
assert.equal(fs.fstatSync(fd).size,model.size);
for(let i=0;i<model.hashes.length;i++){
  const part=w.subarray(i*chunkSize,(i+1)*chunkSize);
  assert.equal(fs.readSync(fd,part),part.byteLength);
  assert.equal(createHash('sha256').update(part).digest('hex'),model.hashes[i]);
}
fs.closeSync(fd);
const {os,send,regs:r,read,sources}=guest.start();
assert.equal(r[19],Number(id));assert.equal(os.kernelBootStage(),5);
assert.equal(os.aiMailbox,undefined);assert.equal(r[13],Number(target==='simd'));
assert.equal(sources['TempleChat.HC'],fs.readFileSync(new URL('../../native/TempleChat.HC',import.meta.url),'utf8').trimEnd());
console.log('Mounted',model.name,model.label,target,os.memory.buffer.byteLength, 'bytes');
function generate(turns,limit){
  send(turns,limit);
  const start=performance.now();
  for(let i=0;i<60000 && [2,3].includes(r[0]);i++){
    now+=12;os.wakeTask();
    if(i%160===0)console.log('progress',i,r[7],r[8],r[6],read().slice(-80));
  }
  console.log('completed',Math.round(performance.now()-start)+'ms',Array.from(r),read());
  assert([5,6].includes(r[0]) && r[6]>0 && read().length>0);
  return read();
}
const question='What is the capital of France?';
const answer=generate([question],20);
assert.match(answer,/Paris/i);
if(id==='500'){
  const python=generate(['Write one line of Python to print the words Hello World.'],48);
  assert.match(python,/print\s*\(/);
}else{
  const follow=generate([question,answer,'Which country is Paris in? Give the country name.'],18);
  assert(r[12]>=20);
  assert.match(follow,/France/i);
}
console.log('PASS',model.name,model.label,target);
