// Mixed model regression. Restore a long SmolLM2 conversation, regenerate a
// saved empty reply with Qwen and ask a follow-up without starting a new chat.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const accelerated=process.argv[2]==='software';
const turns=[
  ['I need an idea for a project.','I can help you make a project. What would you like to create?'],
  ['What can you do?','I can write a story, explain a topic, and help you find new ideas. I am here to help. Let me know if you have any other questions or want to ask about a specific topic.'],
  ['Give me some suggestions.','You could write a story about a trip to the mountains. Try to think of a memorable place, then describe it from the perspective of a visitor. Think about what they see, hear and feel as they arrive at the place.'],
];
const messages=[...turns,...turns].flatMap(([q,a])=>[{user:true,text:q},{model:'135',text:a}]);
const first='Make a python script that loads a tui in a linux terminal to open different text only terminal browser in linux.';
const second='Make a fun python script';
const chat={id:1,title:'Previous chat',messages:[...messages,{user:true,text:first},{model:'500',text:'',note:'No text returned. Try rephrasing.',incomplete:true}]};
const browser=await chromium.launch({headless:true,channel:'chrome',chromiumSandbox:true,args:accelerated?
  ['--enable-unsafe-webgpu','--use-angle=swiftshader','--enable-features=Vulkan','--use-vulkan=swiftshader']:[]});
const ctx=await browser.newContext({viewport:{width:1280,height:900}});
const errors=[],requests=[];
ctx.on('request',req=>requests.push(req.url()));
ctx.on('requestfailed',req=>errors.push(req.url()));
const page=await ctx.newPage();
page.on('pageerror',e=>errors.push(e.message));
await page.addInitScript(state=>{
  if(!localStorage.getItem('templeos-ai.temple-chat.v1')) localStorage.setItem('templeos-ai.temple-chat.v1',JSON.stringify(state));
},{chats:[chat],active:1,model:'135',limit:128,mode:accelerated?'software':'cpu'});
const ready=async id=>{
  await page.waitForSelector('body.ready #model[data-choice="'+id+'"]',{timeout:180000});
  console.log('Ready',id,await page.innerText('#state'));
};
const mode=accelerated?'software':'cpu';
async function result(label){
  await page.locator('button[title="Regenerate"]').waitFor({timeout:360000});
  const last=page.locator('.assistant').last();
  const text=await last.locator('.bubble').innerText();
  const info=await last.locator('.actions').innerText();
  console.log(label,info,JSON.stringify(text.slice(0,260)));
  assert.equal(await last.locator('.by-model').innerText(),'Qwen2.5 Coder 0.5B');
  assert.match(info,/[1-9]\d* tokens/);
  assert.match(text,/python|import |print\(|def /i);
  assert.doesNotMatch(text,/No text returned|<\|im_end\|>|<\|endoftext\|>/);
  if(accelerated)assert.match(info,/WebGPU × [1-9]/);
  await page.screenshot({path:'tests/screens/mixed-'+mode+'-'+label+'.png'});
  return text;
}
try{
  fs.mkdirSync('tests/screens',{recursive:true});
  await page.goto('http://127.0.0.1:48197/chat/index.html');
  await ready('135');
  await page.click('#model');
  await page.click('[data-model="500"]');
  await ready('500');
  const before=requests.length;
  await ctx.setOffline(true);
  await page.click('button[title="Regenerate"]');
  const a=await result('regenerate');
  await page.fill('#prompt',second);await page.press('#prompt','Enter');
  const b=await result('followup');
  assert.notEqual(a,b);
  assert.deepEqual(requests.slice(before),[]);
  assert.equal(await page.locator('.entry').count(),1);
  assert.equal(await page.locator('.assistant').count(),turns.length*2+2);
  const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('templeos-ai.temple-chat.v1')).chats[0].messages);
  assert.deepEqual(stored.slice(0,messages.length),messages);
  assert.equal(stored.at(-4).text,first);
  assert.equal(stored.at(-2).text,second);
  assert(stored.at(-1).text.trim() && stored.at(-3).text.trim());
  assert.deepEqual(errors,[]);
  console.log('PASS',mode,'mixed history, restored blank reply, regenerate, second prompt and zero offline requests');
}finally{await browser.close()}
