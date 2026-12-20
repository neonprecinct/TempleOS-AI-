import assert from 'node:assert/strict';
import fs from 'node:fs';
import '../../offline-list.js';
import {legacy} from '../../chat/legacy.js';
import {layouts} from '../../chat/layouts.js';
import {unpack,remoteURL} from '../../chat/weights.js';
const files=new Set(globalThis.startupFiles);
for(const file of files)assert.ok(fs.statSync(file).size>0,file);
const source=file=>fs.readFileSync(file,'utf8');
const volume=fs.readFileSync('chat/os/volume.dat');
for(const name of ['TempleChat.HC','Small.HC','Projection.WGSL'])
  assert.ok(volume.includes(fs.readFileSync('native/'+name)),name);
for(const kind of ['simd','scalar']){
  const module=new WebAssembly.Module(fs.readFileSync('chat/os/temple-'+kind+'.wasm'));
  const names=WebAssembly.Module.exports(module).map(e=>e.name);
  assert.ok(names.includes('chatMailbox')&&!names.includes('aiMailbox'));
  assert.ok(!WebAssembly.Module.imports(module).some(i=>/model|token|infer|generate/i.test(i.name)));
}
for(const id of ['1100','360','500','1700']){
  const spec=legacy[id]||layouts[id];
  const url=new URL(remoteURL(spec));
  assert.equal(url.origin,'https://huggingface.co');
  assert.match(url.pathname,/\/resolve\/[a-f0-9]{40}\//);
  assert.ok(url.pathname.endsWith('/'+spec.name));
  assert.ok(source('fetch-models').includes(spec.name));
  await assert.rejects(unpack(spec,new Blob(['GGUF']),new Uint8Array()),/Expected/);
}
for(const id of [1,2,4,135,360,500,1100,1700])assert.ok(files.has('chat/os/'+id+'.tcm'));
const picker=source('source/Models.HC');
assert.doesNotMatch(picker,/TempleGPT|expert/i);
for(const disk of ['volume.dat','chat/os/volume.dat']){
  const bytes=fs.readFileSync(disk);
  for(const file of ['Models.HC','Chat.HC','Train.HC'])assert.ok(bytes.includes(fs.readFileSync('source/'+file)),file);
}
for(const file of ['index.html','landing.css','island.js','launcher.html','chat/engine.js','chat/guest.js','chat/index.html','ai/device.js','ai/trainer.js'])assert.ok(files.has(file));
assert.ok(![...files].some(file=>/llama-worker|wllama|ai\/worker\.js/.test(file)));
console.log('PASS offline manifest, both TempleOS modules, mounted sources, model revisions and file lengths');
