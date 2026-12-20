// Use an isolated browser profile so corruption tests cannot touch a user's models.
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({channel:'chrome',chromiumSandbox:true,executablePath:process.env.CHROME});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.URL || 'http://127.0.0.1:48197/');
    await page.evaluate(async ()=>{
      const {saveLarge,loadLarge,InvalidCheckpoint}=await import('./ai/checkpoints.js');
      const config={nLayer:13,nEmbed:256,nHead:8,blockSize:256};
      const vars=[[1,2,3],[4,5]].map(values=>({
        size:values.length, data:async()=>new Float32Array(values)
      }));
      const check=(v,msg)=>{ if (!v) throw Error(msg); };
      const ref=await saveLarge(vars,config,5,32);
      const copy=await saveLarge(vars,config,5,32);
      check(ref.length===96 && ref.every((v,i)=>v===copy[i]),'unstable reference');
      const actual=[];
      const steps=await loadLarge(ref,vars,config,5,(_,w)=>actual.push(...w));
      check(steps===32 && actual.join()==='1,2,3,4,5','round trip');
      async function invalid(bytes,profile=config) {
        try {await loadLarge(bytes,vars,profile,5,()=>{throw Error('partial mutation')})}
        catch(e) {if(e instanceof InvalidCheckpoint)return;throw e}
        throw Error('accepted invalid checkpoint');
      }
      await invalid(ref.slice(0,95));
      await invalid(ref,{...config,nLayer:5});
      copy[60]^=1;
      await invalid(copy);
      const db=await new Promise((resolve,reject)=>{
        const req=indexedDB.open('TempleGPT-checkpoints');
        req.onsuccess=()=>resolve(req.result);
        req.onerror=()=>reject(req.error);
      });
      const keys=await new Promise((resolve,reject)=>{
        const req=db.transaction('blocks').objectStore('blocks').getAllKeys();
        req.onsuccess=()=>resolve(req.result);
        req.onerror=()=>reject(req.error);
      });
      check(keys.length===3,'chunks duplicated');
      const key=keys.find(k=>k.startsWith('tensor:'));
      db.transaction('blocks','readwrite').objectStore('blocks').put(new Float32Array([0]),key);
      await invalid(ref);
      db.transaction('blocks','readwrite').objectStore('blocks').delete(key);
      await invalid(ref);
      db.close();
    });
    console.log('PASS round trip, deduplication, wrong profile, truncated reference, corrupt or missing blocks');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
