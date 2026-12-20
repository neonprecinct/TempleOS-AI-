// Replay the entire training fixture using the actual TempleOS compiler.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {legacy} from '../../chat/legacy.js';
import {reserve} from '../../chat/guest.js';
const read=fs.readFileSync;
const file=read('ai/demo.bin');
assert.equal(file.readUInt32LE(),0x49504154);
assert.equal(file.readUInt32LE(8),legacy[1].params);
assert.deepEqual(createHash('sha256').update(file.subarray(0,-32)).digest(),file.subarray(-32));
let time=0;
const image=reserve(new WebAssembly.Module(read('chat/os/temple-simd.wasm')),read('chat/os/volume.dat'),legacy[1],()=>time);
const header=gunzipSync(read('chat/os/1.tcm'));
image.target.set(header);
image.target.set(file.subarray(16,-32),header.length);
const {send,regs,os,read:reply}=image.start();
const lines=read('training/dialogue.txt','utf8').trim().split('\n');
for(const line of lines){
  const [prompt,expected]=line.split('|');
  send([prompt],48,0);
  for(let j=0;j<2000&&[2,3].includes(regs[0]);j++){time+=10;os.wakeTask()}
  assert.equal(regs[0],5);
  assert.equal(reply(),expected,prompt);
}
console.log('PASS',lines.length,'TempleGPT demo responses in HolyC');
