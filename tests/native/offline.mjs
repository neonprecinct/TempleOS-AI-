// Create a real offline startup copy from the desktop, then boot the
// bundled model from that copy in a new tab with networking disabled.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const root=process.env.URL||'http://127.0.0.1:48197/';
const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true});
try{
  const context=await browser.newContext();
  const page=await context.newPage();
  page.on('pageerror',e=>console.log(e.message));
  await page.goto(root);
  await page.click('#desktop');
  await page.click('#launch');
  await page.waitForSelector('#wait[hidden]',{state:'attached'});
  const frame=page.frames().find(f=>f.url().includes('desktop.html'));
  await frame.evaluate(()=>window.focus());
  await page.keyboard.press('Shift+F2');
  await frame.click('#offline summary');
  await frame.click('[value="offline"]');
  await frame.waitForFunction(()=>!document.querySelector('#offline a').hidden || /failed|could not|missing/i.test(document.querySelector('#drive p').textContent),null,{timeout:150000});
  const message=await frame.innerText('#drive p');
  assert.match(message,/startup files saved/i);
  const href=await frame.evaluate(()=>document.querySelector('#offline a').href);
  await context.setOffline(true);
  const local=await context.newPage();
  local.on('requestfailed',r=>console.log('failed',r.url()));
  await local.goto(href);
  await local.click('#webChat');
  await local.waitForSelector('body.ready',{timeout:80000});
  await local.fill('#prompt','What is the capital of France?');
  await local.press('#prompt','Enter');
  await local.waitForSelector('button[title="Regenerate"]',{timeout:90000});
  assert.match(await local.innerText('.assistant .bubble'),/Paris/i);
  console.log('PASS saved desktop startup copy, offline web chat boot and generation');
}finally{await browser.close()}
