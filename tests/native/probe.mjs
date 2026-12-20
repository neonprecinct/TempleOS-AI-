import http from 'node:http';
import fs from 'node:fs';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const name=process.argv[2]||'default',id=process.argv[3]||'135';
const browser=await chromium.launch({headless:true,channel:'chrome',chromiumSandbox:true,
  args:['software','loss'].includes(name)?['--enable-unsafe-webgpu','--use-angle=swiftshader','--enable-features=Vulkan','--use-vulkan=swiftshader']:[]});
let shadow;
try{
 const page=await browser.newPage();
 page.on('console',m=>console.log('>',m.text().slice(0,250)));
 page.on('pageerror',console.error);
 let port=48197;
 if(name==='loss'){
   // Give this test its own loopback origin. Destroy the real WebGPU device
   // immediately on the next input upload, after one successful generation step.
   const files=['/models.js','/legacy.js','/guest.js','/engine.js','/os/gpu.js','/os/gpu-worker.js','/os/volume.dat',
     '/os/temple-simd.wasm','/os/temple-scalar.wasm','/layouts.js','/weights.js','/os/135.tcm','/ai/models/smol.gguf'];
   shadow=http.createServer((req,res)=>{
     if(!files.includes(req.url)){res.writeHead(404);res.end();return}
     const file=new URL((req.url.startsWith('/ai/')?'../..':'../../chat')+req.url,import.meta.url);
     res.setHeader('Content-Type',req.url.endsWith('.js')?'text/javascript':'application/octet-stream');
     if(req.url==='/os/gpu-worker.js'){
       res.end('let products=0;\n'+fs.readFileSync(file,'utf8').replace('postMessage(reply);',
         'postMessage(reply);if(data.op===7 && data.n===196608)products++;if(data.op===5 && data.id===2 && products===2)device.destroy();'));
     }else{
       res.setHeader('Content-Length',fs.statSync(file).size);
       fs.createReadStream(file).pipe(res);
     }
   });
   await new Promise(resolve=>shadow.listen(0,'127.0.0.1',resolve));
   port=shadow.address().port;
 }
 await page.route('**/favicon.ico',route=>route.fulfill({status:204}));
 await page.goto('http://127.0.0.1:'+port+(name==='loss'?'/guest.js':'/chat/guest.js'));
 const result=await page.evaluate(async ({name,id})=>{
   const worker=new Worker('engine.js',{type:'module'});
   worker.postMessage({type:'config',mode:'auto',model:id});
   return await new Promise((resolve,reject)=>{
     const timer=setTimeout(()=>reject(Error('worker timeout')),210000);
     let ready,frames=0,retries=0;
     worker.onerror=e=>reject(Error(e.message));
     worker.onmessage=({data:d})=>{
       if(d.type==='stage' && d.progress>0 && d.progress<1)return;
       if(d.type==='stream') frames++;
       else if(d.type!=='mounted')console.log(Math.round(performance.now())+' ms '+JSON.stringify(d));
       if(d.type==='fault') reject(Error(d.message));
       if(d.type==='ready'){
         ready=d;
         if(!retries++) worker.postMessage({type:'probe',mode:name==='loss'?'software':name});
         else worker.postMessage({type:'send',turns:['What is the capital of France?'],limit:48,temp:0});
       }
       if(d.type==='finish'){clearTimeout(timer);resolve({d,ready,frames});worker.terminate()}
     };
   });
 },{name,id});
 assert.equal(result.d.model,id);
 assert.match(result.d.text,/Paris/);
 assert(result.frames>1);
 if(name==='software'){assert.equal(result.ready.gpu,4);assert.equal(result.ready.verified,1);assert(result.d.gpuCount>0)}
 if(name==='loss'){
   assert.equal(result.ready.enabled,true);
   assert.equal(result.d.enabled,false);
   assert.equal(result.d.verified,3);
   assert.equal(result.d.gpuCount,1);
 }
 if(name==='cpu'){assert(!result.ready.enabled && !result.d.gpuCount)}
 console.log('PASS',name,id);
}finally{await browser.close();shadow?.close()}
