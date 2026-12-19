// The two base models exceed GitHub's file limit. Only the hosted demo
// contacts Hugging Face. Local launches keep their original offline paths.
const tiny={
  name:'tinyllama-1.1b-chat-v1.0.Q3_K_S.gguf', size:500315520,
  source:'TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF/resolve/52e7645ba7c309695bec7ac98f4f005b139cf465',
  hash:'6d58c8fbdaa822b004d7ba473f9b9ad4d1ef7c2dd2c4cf9f9856451aa44bf0ca'
};
const smol={
  name:'SmolLM2-1.7B-Instruct-Q4_0.gguf', size:993874912,
  source:'bartowski/SmolLM2-1.7B-Instruct-GGUF/resolve/1f03464768bfcc0319fc50da8ff5fb20b6417ba2',
  hash:'99b866e77adee858930244229afa833dbe3372a7bf122905ea506119c6911ae8'
};

async function verify(file,spec) {
  if(file.size!==spec.size) throw Error('Unexpected model size');
  const digest=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
  const hex=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
  if(hex!==spec.hash) throw Error('Model checksum mismatch');
  return file;
}

export async function largeModel(opt,dropped,notify) {
  const spec=opt===7?tiny:smol;
  if(dropped?.size===spec.size) return verify(dropped,spec);
  const local=new URL('../local-models/'+spec.name,import.meta.url);
  if(!location.hostname.endsWith('.github.io')) {
    const response=await fetch(local);
    if(!response.ok) throw Error('Missing local model '+spec.name);
    return response.blob();
  }
  const url='https://huggingface.co/'+spec.source+'/'+spec.name;
  let cache;
  try {
    cache=await caches.open('TempleOS-AI-weights-v1');
    const cached=await cache.match(url);
    if(cached) {
      notify('Checking cached model…');
      try {return await verify(await cached.blob(),spec)}
      catch {await cache.delete(url)}
    }
  } catch {cache=null}
  const mb=Math.round(spec.size/1e6);
  notify('Downloading '+mb+' MB from Hugging Face…');
  const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer'});
  if(!response.ok) throw Error('Model download failed');
  let bytes=0,last=0;
  const stream=response.body.pipeThrough(new TransformStream({
    transform(chunk,controller) {
      bytes+=chunk.byteLength;
      if(bytes>spec.size) throw Error('Unexpected model size');
      if(bytes-last>=10000000) {
        notify('Downloading model · '+Math.floor(bytes/1e6)+' / '+mb+' MB');
        last=bytes;
      }
      controller.enqueue(chunk);
    }
  }));
  const file=await new Response(stream).blob();
  notify('Verifying model…');
  await verify(file,spec);
  if(cache) {
    try {await cache.put(url,new Response(file))}
    catch(e) {console.warn('Model loaded without a persistent cache',e.name,e.message)}
  }
  notify('Loading model…');
  return file;
}
