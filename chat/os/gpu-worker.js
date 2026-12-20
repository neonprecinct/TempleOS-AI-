// WebGPU object bindings only. All WGSL and launch dimensions come from HolyC.
let device,adapterType;
const buffers=new Map(), pipelines=new Map();
function requireValid(ok) {
  if (!ok) throw new RangeError('Invalid GPU handle, size or dispatch');
}
async function execute({op,id,n,x,y,input}) {
  if (op===3) {
    if (!device) {
      const a=await navigator.gpu?.requestAdapter();
      if (!a) return {status:-3};
      adapterType=a.info?.isFallbackAdapter || a.isFallbackAdapter ||
        /swiftshader|llvmpipe|lavapipe|software|warp/i.test([a.info?.architecture,a.info?.description,a.info?.device].join(' ')) ? 2 : 1;
      device=await a.requestDevice();
      device.lost.then(()=>postMessage({status:-5}));
    }
    return {adapter:adapterType};
  }
  if (!device) return {status:-3};
  const d=device, b=buffers.get(id);
  if (op===9) { await d.queue.onSubmittedWorkDone(); return {}; }
  requireValid(id>0 && id<=15);
  switch (op) {
    case 4: {
      const used=Array.from(buffers.values()).reduce((sum,v)=>sum+v.size,0);
      requireValid(!b && n>0 && n%4===0 && used+n<=201326592);
      buffers.set(id,d.createBuffer({size:n,usage:GPUBufferUsage.STORAGE |
        GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC}));
      break;
    }
    case 5:
      requireValid(b && x%4===0 && n%4===0 && x+n<=b.size);
      d.queue.writeBuffer(b,x,input);
      break;
    case 6: {
      const module=d.createShaderModule({code:new TextDecoder('utf-8',{fatal:true}).decode(input)});
      const pipeline=await d.createComputePipelineAsync({layout:'auto',compute:{module,entryPoint:'main'}});
      pipelines.set(id,pipeline);
      break;
    }
    case 7: {
      requireValid(b && x%4===0 && n%4===0 && x+n<=b.size);
      const copy=d.createBuffer({size:n,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});
      try {
        const cmd=d.createCommandEncoder();
        cmd.copyBufferToBuffer(b,x,copy,0,n);
        d.queue.submit([cmd.finish()]);
        await copy.mapAsync(GPUMapMode.READ);
        return {output:new Uint8Array(copy.getMappedRange()).slice()};
      } finally {copy.destroy()}
    }
    case 8: {
      const pipeline=pipelines.get(id),entries=[];
      requireValid(pipeline && n>0 && n<=65535 && y>0 && n*y<=65536);
      for (let slots=x;slots;slots>>>=8) {
        const buffer=buffers.get(slots&255);
        requireValid(buffer);
        entries.push({binding:entries.length,resource:{buffer}});
      }
      const group=d.createBindGroup({layout:pipeline.getBindGroupLayout(0),entries});
      const cmd=d.createCommandEncoder(), pass=cmd.beginComputePass();
      pass.setPipeline(pipeline);
      pass.setBindGroup(0,group);
      pass.dispatchWorkgroups(n,y);
      pass.end();
      d.queue.submit([cmd.finish()]);
      break;
    }
    case 10:
      requireValid(b);
      b.destroy();
      buffers.delete(id);
      break;
    default: throw new RangeError();
  }
  return {};
}
self.onmessage=async ({data})=>{
  let reply={status:1};
  const d=device;
  d?.pushErrorScope('out-of-memory');
  d?.pushErrorScope('validation');
  try { Object.assign(reply,await execute(data)); }
  catch(e) {
    console.warn('WebGPU',e.message);
    reply={status:e instanceof RangeError ? -2 : data.op===3 ? -3 : -4};
  }
  if (d) {
    const validation=await d.popErrorScope(), memory=await d.popErrorScope();
    if (memory) reply={status:-5};
    else if (validation) reply={status:-4};
  }
  postMessage(reply);
};
