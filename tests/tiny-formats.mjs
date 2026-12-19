import assert from 'node:assert/strict';
import {openAsBlob} from 'node:fs';
import {inspectGGUF,convertSafe} from '../ai/formats.js';

const local=name=>openAsBlob('ai/models/'+name);
const asset=async name=>new Response(await local(name));
const chat={params:134515008,smol:true,chat:true,ctx:1024};
const gguf=await local('smol.gguf');
assert.deepEqual(await inspectGGUF(gguf),chat);
const safe=await local('stories.safetensors');
const story=await convertSafe(safe,asset);
assert.deepEqual(await inspectGGUF(story),{params:260032,smol:false,chat:false,ctx:512});
if(process.env.SAFE) {
  assert.deepEqual(await inspectGGUF(await convertSafe(await openAsBlob(process.env.SAFE),asset)),chat);
}
const bad=/Invalid or unsupported model/;
await assert.rejects(inspectGGUF(gguf.slice(0,gguf.size-512)),bad);
await assert.rejects(inspectGGUF(new Blob(['BAD!',story.slice(4)])),bad);
await assert.rejects(inspectGGUF(new Blob([story.slice(0,8),new BigUint64Array([4097n]),story.slice(16)])),bad);
await assert.rejects(convertSafe(safe.slice(0,-1),asset),bad);
await assert.rejects(convertSafe(new Blob([safe,'x']),asset),bad);
const h=Number(new DataView(await safe.slice(0,8).arrayBuffer()).getBigUint64(0,true));
const header=JSON.parse(await safe.slice(8,8+h).text());
header['model.embed_tokens.weight'].shape[0]=513;
const bytes=new TextEncoder().encode(JSON.stringify(header));
await assert.rejects(convertSafe(new Blob([new BigUint64Array([BigInt(bytes.length)]),bytes,safe.slice(h+8)]),asset),bad);
console.log('PASS model profiles, invalid headers, lengths and incompatible tensor layout');
