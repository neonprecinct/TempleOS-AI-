import {layouts} from '../../chat/layouts.js';
import {chromium} from 'playwright-core';
import {models} from '../../chat/models.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const browser=await chromium.launch({headless:true,channel:'chrome',chromiumSandbox:true});
const ctx=await browser.newContext({viewport:{width:1366,height:820}});
const page=await ctx.newPage();
const errors=[],requests=[];
ctx.on('request',req=>requests.push(req.url()));
ctx.on('requestfailed',req=>{errors.push(req.url()+' '+req.failure()?.errorText);console.log('Failed',errors.at(-1))});
page.on('pageerror',err=>errors.push(err.message));
page.on('console',m=>{if(m.type()==='error')console.log('Console',m.text().slice(0,250))});
const shot=name=>page.screenshot({path:'tests/screens/'+name+'.png'});
fs.mkdirSync('tests/screens',{recursive:true});
async function ready(m){
  await page.waitForFunction(()=>document.body.matches('.ready,.fault'),null,{timeout:180000});
  if(await page.locator('body.fault').count())throw Error(await page.innerText('#notice'));
  assert.equal(await page.getAttribute('#model','data-choice'),m.id);
  await page.click('#local');
  const info=await page.innerText('dialog');
  assert(info.includes(m.name+' '+m.label),info);
  assert(info.includes(m.layers+' layers · loaded'),info);
  console.log(m.name,m.label,await page.innerText('#state'),info.match(/[0-9.]+ GiB/)?.[0]);
  await page.click('#close');
}
try{
 await page.goto('http://127.0.0.1:48197/chat/index.html');
 await ready(models[0]);
 assert.equal(requests.filter(u=>u.endsWith('.gguf')).length,1);
 let prev=0;
 for(const model of models.slice(1)){
   await page.click('#model');
   if(model.id==='360')await shot('models');
   if(model.id==='500'){
     await page.setViewportSize({width:390,height:844});await shot('mobile-models');
   }
   await page.click('[data-model="'+model.id+'"]');
   await ready(model);
   assert.equal(requests.filter(u=>u.endsWith('.gguf')).at(-1).split('/').pop(),layouts[model.id].name);
   if(prev)assert.equal(await page.locator('.assistant').count(),prev);
   if(!await page.isVisible('#new'))await page.click('#expand');
   await page.click('#new');
   const before=requests.length;
   await ctx.setOffline(true);
   const code=model.id==='500';
   await page.fill('#prompt',code?'Write one line of Python to print the words Hello World.':'What is the capital of France?');
   await page.press('#prompt','Enter');
   await page.locator('button[title="Regenerate"]').last().waitFor({timeout:210000});
   const reply=await page.innerText('.assistant .bubble');
   console.log('Offline reply',model.id,JSON.stringify(reply),await page.innerText('.assistant .actions'));
   assert.match(reply,code?/print\s*\(/:/Paris/i);
   assert.equal(await page.innerText('.by-model'),model.name+' '+model.label);
   await shot('chat-'+model.id);
   assert.deepEqual(requests.slice(before),[],'Generation must require no further resources');
   await ctx.setOffline(false);
   if(model.id==='360'){
     await page.reload();await ready(model);
     assert.equal(await page.innerText('.by-model'),model.name+' '+model.label);
   }
   prev=1;
   if(code)await page.setViewportSize({width:1366,height:820});
 }
 await page.click('#model');await page.click('[data-model="135"]');
 await ready(models[0]);
 assert.equal(await page.innerText('.by-model'),'SmolLM2 1.7B');
 await page.reload();await ready(models[0]);
 assert.equal(await page.locator('.entry').count(),3);
 assert(requests.every(url=>url.startsWith('http://127.0.0.1:48197/')));
 assert.deepEqual(errors,[]);
 console.log('PASS model switching, isolated active profiles, offline inference, retained history, reload and local requests');
} catch(err){await shot('switch-error');console.error(errors);throw err}
finally{await browser.close()}
