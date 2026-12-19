// Use a GitHub Pages origin with local scripts and the real pinned downloads.
// Opt in explicitly since the test transfers about 1.5 GB.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
  if(!process.env.DOWNLOAD_MODELS) throw Error('Set DOWNLOAD_MODELS=1 to test the hosted downloads');
  const browser=await chromium.launchPersistentContext('',{executablePath:process.env.CHROME});
  try {
    const page=await browser.newPage();
    page.on('console',m=>console.log(m.text().slice(0,160)));
    const origin='https://neonprecinct.github.io/TempleOS-AI-/';
    await page.route(origin+'**',route=>route.request().url()===origin ?
      route.fulfill({contentType:'text/html',body:'<!doctype html><title>Model test</title>'}) :
      route.fulfill({contentType:'text/javascript',path:'ai/large-models.js'}));
    await page.goto(origin);
    const results=await page.evaluate(async()=>{
      const {largeModel}=await import('./ai/large-models.js');
      console.log(JSON.stringify(await navigator.storage.estimate()));
      const reports=[];
      for(const n of [9,8,7]){
        const notes=[];
        const f=await largeModel(n,null,t=>{notes.push(t);console.log(t)});
        reports.push([f.size,await f.slice(0,4).text(),notes[0].includes('cached')]);
      }
      return reports;
    });
    assert.deepEqual(results,[[993874912,'GGUF',false],[993874912,'GGUF',true],[500315520,'GGUF',false]]);
    console.log('PASS verified both model downloads and shared cache');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
