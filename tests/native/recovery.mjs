// The real TempleOS guest compiles the production source with two test
// fixtures on a private copy of the disk. The shipped image stays unchanged.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {reserve} from '../../chat/guest.js';
import {models,chunkSize} from '../../chat/models.js';

const model=models.find(m=>m.id==='500');
const image=name=>new URL((name.endsWith('.bin')?'../../.build/packed/':'../../chat/os/')+name,import.meta.url);
const disk=fs.readFileSync(image('volume.dat'));
const source=fs.readFileSync(new URL('../../native/TempleChat.HC',import.meta.url),'utf8');
const offset=disk.indexOf(Buffer.from(source.padEnd(32768,' ')));
assert(offset>0);
const fixture=source.replace('TCPut(ActiveID,TCWord(Profile));',`
  // A position-one unit vector in two consecutive, 64-wide heads.
  TCPutF(QVec,1.0);
  TCPutF(QVec+256,1.0);
  Rotary(QVec,512,1);
  TCPut(ActiveID,TCWord(Profile));`).replace('token=SampleNext(users>1);',`
  // Raise the scores of both Qwen stops and a newline on the first step.
  // On retry they must all be ineligible. Actual content is still generated.
  if (!TCWord(IOBase+24)) {
    TCPutF(Logits+4*151643,900.0);
    TCPutF(Logits+4*151645,950.0);
    TCPutF(Logits+4*198,1000.0);
  }
  token=SampleNext(users>1);`);
assert(fixture.includes('900.0')&&fixture.includes('Rotary(QVec,512,1)'));
assert(Buffer.byteLength(fixture)<32768);
disk.write(fixture.padEnd(32768,' '),offset);
let now=0;
const mod=new WebAssembly.Module(fs.readFileSync(image('temple-simd.wasm')));
const guest=reserve(mod,disk,model,()=>now);
const file=fs.openSync(image(model.file),'r');
for(let i=0;i<model.size;i+=chunkSize){
  const bytes=guest.target.subarray(i,i+chunkSize);
  assert.equal(fs.readSync(file,bytes),bytes.byteLength);
}
fs.closeSync(file);
const {os,send,read,regs:r}=guest.start();
assert.equal(r[19],500);
const heads=new Float32Array(os.memory.buffer,os.chatModel()-8388608+3030000,128);
for(let i=0;i<heads.length;i++){
  const expected=i%64===0?Math.cos(1):i%64===32?Math.sin(1):0;
  assert(Math.abs(heads[i]-expected)<1e-6,'wrong Qwen channel '+i);
}
console.log('PASS Qwen split-half rotation for two heads');
const question='What is the capital of France?';
const history=['Hello','Hi!',question];
function run(messages,cancel=false,temp=0){
  send(messages,20,temp,1);
  let retried=false,stopped=false;
  for(let i=0;i<12000&&[2,3,4].includes(r[0]);i++){
    now+=12;os.wakeTask();
    if(r[18]&4){
      retried=true;
      if(cancel&&!stopped){r[0]=4;stopped=true}
    }
  }
  assert.equal(retried,messages.length>1);
  if(cancel){assert.equal(r[0],8);assert.equal(read(),'');return}
  assert.equal(r[0],5);
  assert.equal(r[9],(messages.length-1)/2);
  assert.match(read(),/Paris/);
  assert(!/^\s/.test(read()));
  return read();
}
const answer=run([question]);
assert.equal(run(history),answer);
run(history,true);
assert.equal(run([question]),answer);
run(history,false,40);
console.log('PASS early stop, latest-message retry, whitespace guard, cancellation, recovery and sampling');
