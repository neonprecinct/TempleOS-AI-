// Optional argument is the previous GPU build's volume.dat.
const fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
  const {decode,encode,DISK_BYTES}=await import('../persistence.js');
  const base=new Uint8Array(fs.readFileSync('volume.dat'));
  const old=new Uint8Array(base);
  const versions=await import('../ai/previous-gpu-files.js');
  const files=process.env.MENU ? versions.beforeMenu : process.env.NATIVE ? versions.beforeNative : process.env.LARGE ? versions.largeModels : process.env.PRETRAINED ? versions.pretrained : process.env.CHAT ? versions.chat : process.env.FALLBACK ? versions.fallback : versions.default;
  const v=new DataView(old.buffer);
  for(const [entry,source] of files) {
    const start=v.getUint32(entry+40,true)*512;
    old.fill(0,start,start+512*Math.ceil(source.length/512));
    old.set(Buffer.from(source),start);
    v.setUint32(entry+48,source.length,true);
  }
  if (process.argv[2]) assert.deepEqual(old,new Uint8Array(fs.readFileSync(process.argv[2])));
  const {instance}=await WebAssembly.instantiate(fs.readFileSync('temple.wasm'),{
    browser:{sin:Math.sin,cos:Math.cos,execute:()=>0n,resume:()=>0n,clock:()=>0,date:()=>0n},math:Math
  });
  const os=instance.exports;
  const disk=new Uint8Array(DISK_BYTES);
  disk.set(old);
  const restored=await decode(base,await encode(old,disk.slice(),os),os);
  assert.deepEqual(restored.subarray(0,base.length),base);
  const edit=v.getUint32(files[0][0]+40,true)*512;
  disk[edit]=32;
  const edited=await decode(base,await encode(old,disk.slice(),os),os);
  assert.deepEqual(edited.subarray(edit,edit+2048),disk.subarray(edit,edit+2048));
  assert.deepEqual(await decode(base,await encode(base,edited.slice(),os),os),edited);
  console.log('PASS original disk migration, edited source preserved, new save round trip');
})().catch(e=>{console.error(e.message.slice(0,250));process.exitCode=1});
