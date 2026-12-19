// Store immutable, content-addressed tensors. Publish the manifest last.
// Each transaction owns one tensor or the small list of tensor digests.
const sha = async bytes => new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
const hex = bytes => Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
const same = (a,b) => a.length===b.length && a.every((x,i)=>x===b[i]);
export class InvalidCheckpoint extends Error {}

function openStore() {
  return new Promise((resolve,reject)=>{
    const r=indexedDB.open('TempleGPT-checkpoints',1);
    r.onupgradeneeded=()=>r.result.createObjectStore('blocks');
    r.onsuccess=()=>resolve(r.result);
    r.onerror=()=>reject(r.error);
  });
}

function block(db,key,value) {
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('blocks',value ? 'readwrite' : 'readonly');
    const store=tx.objectStore('blocks');
    const r=value ? store.put(value,key) : store.get(key);
    tx.oncomplete=()=>resolve(r.result);
    tx.onabort=()=>reject(tx.error);
  });
}

const fields=(config,params,steps)=>[0x49504154,2,params,steps,
  config.nLayer,config.nEmbed,config.nHead,config.blockSize];

export async function saveLarge(vars,config,params,steps) {
  const db=await openStore();
  try {
    const list=new Uint8Array(32*vars.length);
    for (let i=0;i<vars.length;i++) {
      const values=await vars[i].data();
      if (!values.every(Number.isFinite)) throw new InvalidCheckpoint();
      const digest=await sha(values);
      await block(db,'tensor:'+hex(digest),values);
      list.set(digest,32*i);
    }
    const root=await sha(list);
    await block(db,'manifest:'+hex(root),list);
    const ref=new Uint8Array(96);
    new Uint32Array(ref.buffer,0,8).set(fields(config,params,steps));
    ref.set(root,32);
    ref.set(await sha(ref.subarray(0,64)),64);
    return ref;
  } finally { db.close(); }
}

export async function loadLarge(ref,vars,config,params,assign) {
  if (ref.length!==96) throw new InvalidCheckpoint();
  const header=new Uint32Array(ref.buffer,ref.byteOffset,8);
  if (!same(header,fields(config,params,header[3])) ||
      !same(await sha(ref.subarray(0,64)),ref.subarray(64))) throw new InvalidCheckpoint();
  const root=ref.subarray(32,64);
  const db=await openStore();
  try {
    const list=await block(db,'manifest:'+hex(root));
    if (!(list instanceof Uint8Array) || list.length!==32*vars.length ||
        !same(await sha(list),root)) throw new InvalidCheckpoint();
    async function read(i) {
      const hash=list.subarray(i*32,i*32+32);
      const v=await block(db,'tensor:'+hex(hash));
      if (!(v instanceof Float32Array) || v.length!==vars[i].size ||
          !v.every(Number.isFinite) || !same(await sha(v),hash)) throw new InvalidCheckpoint();
      return v;
    }
    // Validate before touching live weights. Drop this worker if a second
    // pass fails so that partially restored weights are never used.
    for (let i=0;i<vars.length;i++) await read(i);
    try {
      for (let i=0;i<vars.length;i++) assign(vars[i],await read(i));
    } catch (cause) { throw new Error('Restore interrupted',{cause}); }
    return header[3];
  } finally { db.close(); }
}
