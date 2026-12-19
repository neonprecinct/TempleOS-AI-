import assert from 'node:assert/strict';
import {attachAI} from '../ai/device.js';

const workers=[];
globalThis.Worker=class {
  constructor(){workers.push(this)}
  postMessage(message){this.last=message}
  terminate(){this.stopped=true}
  reply(data){this.onmessage({data})}
};
const memory=new WebAssembly.Memory({initial:100});
const regs=new Int32Array(memory.buffer,0,12);
const device=attachAI({memory,aiMailbox:()=>0});
function select(opt){
  regs.set([2,11,0,0,opt,0]);
  device.poll();
  return workers.at(-1);
}
try {
  const initial=select(3);
  initial.reply({done:true,params:134515008,backend:2,profile:3});
  const failed=select(8);
  failed.reply({retry:true});
  assert.ok(failed.stopped);
  const cpu=workers.at(-1);
  assert.equal(cpu.last.cpu,true);
  assert.equal(cpu.last.opt,8);
  cpu.reply({error:9,fatal:true});
  assert.ok(cpu.stopped);
  assert.equal(regs[0],-1);
  assert.equal(regs[7],134515008);
  assert.ok(!initial.stopped);
  regs.set([2,13,0,5]);
  device.poll();
  assert.equal(initial.last.op,13);
  initial.reply({done:true});
  select(7).reply({retry:true});
  workers.at(-1).reply({done:true,params:1100048384,backend:1,profile:3});
  assert.ok(initial.stopped);
  assert.deepEqual([...regs.slice(6,8)],[1,1100048384]);
  console.log('PASS CPU retry, rollback and replacement');
} finally {device.close()}
