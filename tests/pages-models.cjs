// Check a real deployment from a clean browser. Optional model downloads
// use the same revision-pinned URLs as the site and can exceed 2 GB.
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
(async()=>{
  const root=process.env.URL||'https://neonprecinct.github.io/TempleOS-AI-/';
  const browser=await chromium.launch({channel:'chrome',chromiumSandbox:true});
  try{
    const context=await browser.newContext();
    const page=await context.newPage();
    const requests=[],errors=[];
    context.on('request',r=>requests.push([r.method(),r.url()]));
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(root);
    await page.click('#webChat');
    assert.equal(page.url(),new URL('chat/index.html',root).href);
    async function ready(id){
      await page.waitForSelector('body.ready,body.fault',{timeout:240000});
      if(await page.locator('body.fault').count())throw Error(await page.innerText('#notice'));
      assert.equal(await page.getAttribute('#model','data-choice'),id);
      console.log('Booted',id,await page.innerText('#state'));
    }
    await ready('135');
    await page.click('#local');
    await page.click('button[title="View RedSea source"]');
    assert.match(await page.innerText('dialog pre'),/U0 Transformer/);
    await page.click('#close');
    async function ask(id){
      const before=requests.length;
      await context.setOffline(true);
      await page.fill('#prompt',id==='500'?'Write one line of Python to print Hello World.':'What is the capital of France?');
      await page.press('#prompt','Enter');
      await page.locator('button[title="Regenerate"]').last().waitFor({timeout:200000});
      const reply=await page.locator('.assistant .bubble').last().innerText();
      console.log(id,reply.slice(0,120));
      assert.match(reply,id==='500'?/print\s*\(/:/Paris/i);
      assert.deepEqual(requests.slice(before),[]);
      await context.setOffline(false);
    }
    await ask('135');
    assert.ok(requests.some(([,s])=>s.endsWith('/chat/os/volume.dat')));
    assert.ok(requests.every(([method,url])=>method==='GET'&&url.startsWith(root)));
    if(process.env.DOWNLOAD_MODELS)for(const id of process.env.DOWNLOAD_MODELS.split(',')){
      await page.click('#new');
      await page.click('#model');
      await page.click('[data-model="'+id+'"]');
      await ready(id);
      await ask(id);
      await page.reload();
      await ready(id);
    }
    assert.deepEqual(errors,[]);
    console.log('PASS published launcher, source and offline generation');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
