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
function ready(w,model){
  w.reply({type:'mounted',stage:5,model,sources:{'TempleChat.HC':'U0 ChatRun()'}});
  w.reply({type:'ready',model,enabled:false});
}
try {
  const initial=select(3);
  ready(initial,'135');
  assert.equal(regs[0],5);
  const failed=select(8);
  failed.reply({type:'fault',message:'Missing weights'});
  assert.ok(failed.stopped);
  assert.equal(regs[0],-1);
  assert.equal(regs[7],134515008);
  assert.ok(!initial.stopped);
  regs.set([2,13,1,5]);
  new Uint8Array(memory.buffer)[48]=65;
  device.poll();
  assert.equal(initial.last.type,'send');
  assert.deepEqual(initial.last.turns,['A']);
  initial.reply({type:'finish',state:5,text:'B',count:1});
  const wrong=select(7);
  wrong.reply({type:'ready',model:'1100'});
  assert.ok(wrong.stopped);
  assert.equal(regs[0],-1);
  ready(select(7),'1100');
  assert.ok(initial.stopped);
  assert.deepEqual([...regs.slice(6,8)],[1,1100048384]);
  console.log('PASS failed load rollback, guest identity and replacement');
} finally {device.close()}
