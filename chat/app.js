import {layouts} from './layouts.js';
import {models} from './models.js';
import {icon} from './icons.js';
import './art.js';
// Fetch the local code font at startup so the first code block works offline.
document.fonts.load('13px Mono').catch(()=>{});
const $=id=>document.getElementById(id);
function el(tag,cls='',text=''){const x=document.createElement(tag);if(cls)x.className=cls;x.textContent=text;return x}
const body=document.body, root=document.documentElement, mobile=matchMedia('(max-width:800px)');
const key='templeos-ai.temple-chat.v1';
let db={model:'135',chats:[],active:null,dark:false,limit:128,temp:0,mode:'auto',save:true};
try{const saved=JSON.parse(localStorage.getItem(key));if(saved && Array.isArray(saved.chats))Object.assign(db,saved)}catch{}
let current,job,worker,ready=false,fault='',runtime={},toastTimer,deadline,follow=true;
const modes={0:'Precise',40:'Balanced',75:'Creative'};
function toast(text){$('toast').textContent=text;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3000)}
function store(){
  try{localStorage.setItem(key,JSON.stringify(db.save?db:{...db,active:null,chats:[]}))}
  catch{toast('Browser storage unavailable. Export your chat to keep it.')}
}
function theme(){
  root.classList.toggle('dark',db.dark);
  $('theme').replaceChildren(icon(db.dark?'sun':'theme'));
  document.dispatchEvent(new Event('palette'));
}
$('theme').onclick=()=>{db.dark=!db.dark;theme();store()};
theme();
function sidebar(open){
  body.classList.toggle('collapsed',!open);
  $('shade').hidden=!mobile.matches||!open;
  if(!open && $('sidebar').contains(document.activeElement))$('expand').focus();
}
sidebar(!mobile.matches);
mobile.onchange=()=>sidebar(!mobile.matches);
$('shade').onclick=()=>sidebar(false);
document.querySelectorAll('[data-collapse]').forEach(b=>b.onclick=()=>sidebar(body.classList.contains('collapsed')));
const modal=$('modal'),panel=$('content');
function dialog(title,name=''){
  $('heading').textContent=title;
  panel.replaceChildren();modal.dataset.name=name;
  if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function close(){modal.close()}
$('close').onclick=close;
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
function button(caption,fn,symbol,style='square'){
  const b=el('button',style);b.type='button';b.setAttribute('aria-label',caption);b.title=caption;
  if(symbol)b.append(icon(symbol));
  if(style!=='square')b.append(caption);
  b.onclick=fn;return b;
}
function option(label,fn,symbol,style='wide'){const b=button(label,fn,symbol,style);panel.append(b);return b}
function row(name,info){
  const r=el('label','row',name);
  r.append(typeof info==='string'?el('b','',info):info);panel.append(r);
}
function hint(text){panel.append(el('p','hint',text))}
function select(label,field,values,change){
  const s=el('select');for(const [val,label] of Object.entries(values))s.add(new Option(label,val));
  s.value=db[field];s.onchange=()=>{db[field]=typeof db[field]==='number'?+s.value:s.value;store();sync();change?.()};
  row(label,s);return s;
}
function nameOf(m){return m.name+' '+m.label}
const selected=()=>models.find(model=>model.id===db.model)??models[0];
const purposes={'135':'Lightweight chat','360':'General conversation','500':'Coding and debugging','1700':'Larger model · slowest on CPU'};
function refreshHeader(){
  const m=selected(),b=$('model'),title=nameOf(m);
  const label=el('span','',m.label);
  b.replaceChildren(document.createTextNode(m.name),label,icon('down'));
  b.title='Choose model · '+title;
  b.setAttribute('aria-label',b.title);
  b.dataset.choice=m.id;
}
function chooseModel(){
  dialog('Choose a local model','models');
  const active=selected();
  hint(job?'Stop the current reply to switch models.':'Switching restarts TempleOS and keeps the conversation. Only the selected weights are loaded.');
  for(const m of models){
    const choice=option(nameOf(m),()=>{
      if(job)return;
      close();
      if(m.id===db.model&&!fault)return;
      db.model=m.id;store();boot();
    },null,'choice');
    choice.disabled=!!job;
    choice.setAttribute('aria-pressed',String(active===m));
    choice.dataset.model=m.id;
    const left=el('div','choice-info');
    left.append(el('strong','',nameOf(m)),el('small','',purposes[m.id]));
    const size=el('span','file-size',Math.round(layouts[m.id].raw/1e6)+' MB');
    const glyph=el('span','model-icon');glyph.append(icon(m.id==='500'?'code':'box'));
    choice.replaceChildren(glyph,left,size,el('span','tick',m===active?'✓':''));
  }
  hint('SmolLM2 135M is bundled. Larger models use verified weights from Hugging Face on GitHub Pages or matching local files. Your messages stay on this device.');
  option('Open local GGUF',chooseFile,'clip').disabled=!!job;
  option('Runtime details',details,'chip');
}
function chooseFile(){
  const input=el('input');input.type='file';input.accept='.gguf';
  input.onchange=()=>{
    const file=input.files[0];if(!file || job)return;
    const match=models.find(m=>layouts[m.id].raw===file.size);
    if(!match){toast('Use a matching GGUF from the model list');return}
    close();db.model=match.id;store();boot(file);
  };
  input.click();
}
$('model').onclick=chooseModel;

function details(){
  dialog('TempleOS runtime','runtime');
  row('System',runtime.stage===5?'TempleOS 5.03 · RedSea':$('state').textContent);
  const m=selected();
  row('Model',nameOf(m)+' Instruct');
  row('Guest confirmation',runtime.model===m.id?m.layers+' layers · loaded':fault?'Failed':'Starting…');
  if(runtime.memory)row('Wasm address space',(runtime.memory/(1024**3)).toFixed(2)+' GiB');
  row('Inference','HolyC · WebAssembly');
  row('Context','1,024 tokens');
  row('CPU instructions',runtime.simd==null?'Checking…':runtime.simd?'Wasm SIMD128':'Scalar Wasm');
  row('WebGPU',db.mode==='cpu'?'Disabled':runtime.gpu==null?'Checking…':runtime.adapter===2?'Fallback adapter':runtime.adapter===1?'Adapter detected':runtime.api?'No usable adapter':'Unavailable');
  row('HolyC matrix test',runtime.gpu===4?'4 of 4 matched':runtime.gpu?'Failed':'Not run');
  row('Output matrix',runtime.verified===1?m.vocab.toLocaleString('en-US')+' values checked':runtime.verified===2?'Check failed':runtime.verified===3?'Driver interrupted':'CPU only');
  row('Active path',!ready?'Waiting':runtime.enabled?'CPU + WebGPU':'CPU');
  if(runtime.last!=null)row('Last reply',runtime.last+' GPU products');
  hint(fault||'HolyC runs the transformer and chooses each token. With WebGPU enabled, the TempleOS driver sends the final matrix multiplication to the adapter. Software adapters may be slower.');
  const mode=select('Acceleration','mode',{auto:'Automatic',cpu:'CPU only',software:'Allow fallback GPU'},()=>{close();checkGPU()});
  mode.disabled=!!job||!ready;
  if(runtime.sources)option('View RedSea source',showCode,'code');
  option(fault?'Restart TempleOS':'Run checks again',()=>{close();fault?boot():checkGPU()},'retry','primary').disabled=!!job||(!ready&&!fault);
}
document.querySelectorAll('[data-runtime]').forEach(b=>b.onclick=details);
function showCode(){
  dialog('RedSea source','source');
  const files=el('select'),source=el('pre');
  for(const name of Object.keys(runtime.sources))files.add(new Option('::/'+name,name));
  function update(){source.textContent=runtime.sources[files.value];source.scrollTop=0;source.scrollLeft=0}
  files.onchange=update;
  row('Guest file',files);
  hint('Read by HolyC from the mounted RedSea volume at startup.');
  panel.append(source);update();
  option('Runtime details',details,'chip');
}
function settings(){
  dialog('Settings');
  select('Response style','temp',modes);
  select('Reply limit','limit',{64:'64 tokens',128:'128 tokens',256:'256 tokens',384:'384 tokens'});
  hint('Precise picks the most likely token. Balanced and Creative add variation. Longer replies leave less room for previous messages.');
  const remember=el('input');remember.type='checkbox';remember.checked=db.save;
  row('Save chats in this browser',remember);
  hint('Saved chats are plain text in this browser profile. Disabling storage removes saved copies and keeps the current session in memory.');
  remember.onchange=()=>{db.save=remember.checked;store();history()};
  option('Runtime details',details,'chip');
  option('Delete all chats',()=>removeChat(null),'trash','wide danger').disabled=!db.chats.length||!!job;
  option('Done',close,null,'primary');
}
$('settings').onclick=settings;
$('mode').onclick=()=>{
  dialog('Response style');
  for(const [temp,title] of Object.entries(modes)){
    const b=option(title,()=>{db.temp=+temp;store();sync();close();$('prompt').focus()},'tune');
    if(db.temp===+temp)b.append(' ✓');
  }
  hint('Precise gives repeatable answers. Creative adds variety.');
  option('More settings',settings,'settings');
};
function history(){
  const list=$('history'),q=$('search').value.trim().toLowerCase();list.replaceChildren();
  for(const c of db.chats){
    if(q && ![c.title,...c.messages.map(m=>m.text)].some(v=>v.toLowerCase().includes(q)))continue;
    const item=el('div','entry'+(c===current?' active':''));
    item.append(button(c.title,()=>openChat(c),null,'title'),button('Chat options',()=>options(c),'dots'));
    list.append(item);
  }
  if(!list.children.length)list.append(el('p','',q?'No matching chats':db.save?'No chats yet':'History is off'));
}
$('search').oninput=history;
function openChat(c){
  current=c;db.active=c?.id||null;
  $('search').value='';$('prompt').value='';$('notice').hidden=true;
  follow=true;history();render();resize();sync();store();
  if(mobile.matches)sidebar(false);else $('prompt').focus();
}
$('new').onclick=()=>openChat(null);
function options(c){
  dialog('Chat options');
  option('Rename',()=>{
    dialog('Rename chat');
    const input=el('input');input.type='text';input.value=c.title;input.maxLength=80;input.setAttribute('aria-label','Chat name');panel.append(input);
    function save(){if(!input.value.trim())return;c.title=input.value.trim();history();store();close()}
    option('Save',save,null,'primary');input.onkeydown=e=>{if(e.key==='Enter')save()};input.select();
  },'pen');
  option('Export as Markdown',()=>{
    const text='# '+c.title+'\n\n'+c.messages.map(m=>'## '+(m.user?'You':'TempleOS · '+nameOf(models.find(v=>v.id===m.model)||models[0]))+'\n\n'+m.text).join('\n\n');
    const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/markdown'}));a.download='TempleChat-'+c.id+'.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);close();
  },'download');
  option('Delete chat',()=>removeChat(c),'trash','wide danger').disabled=job?.chat===c;
}
function removeChat(c){
  dialog(c?'Delete chat?':'Delete all chats?');
  hint((c?'“'+c.title+'”':'All your conversations')+' will be removed from this browser. This cannot be undone.');
  option('Delete',()=>{db.chats=c?db.chats.filter(v=>v!==c):[];close();if(!c||c===current)openChat(null);else{history();store()}},'trash','primary');
  option('Cancel',close);
}
function format(target,text){
  target.replaceChildren();
  text.split(/(\x60\x60\x60[\s\S]*?\x60\x60\x60)/g).forEach((part,i)=>{
    if(i%2){const pre=el('pre');pre.append(el('code','',part.slice(3,-3).replace(/^[\w+-]*\n/,'')));target.append(pre);return}
    for(const token of part.split(/(\*\*[^*\n]+\*\*|\x60[^\x60\n]+\x60)/g)){
      if(token.startsWith('**')&&token.endsWith('**'))target.append(el('strong','',token.slice(2,-2)));
      else if(token.startsWith('\x60')&&token.endsWith('\x60'))target.append(el('code','',token.slice(1,-1)));
      else target.append(token);
    }
  });
}
function render(){
  const log=$('messages'),chat=current?.messages||[];
  body.classList.toggle('talking',!!chat.length);
  $('thread').hidden=!chat.length;log.replaceChildren();
  for(const [i,m] of chat.entries()){
    const item=el('article','message '+(m.user?'user':'assistant'));
    if(!m.user){
      const head=el('div','author','TempleOS'),image=$('monogram').cloneNode(true);image.removeAttribute('id');image.classList.add('monogram');head.prepend(image);
      const model=models.find(v=>v.id===(m.model||'135'));
      if(model)head.append(el('small','by-model',nameOf(model)));
      item.append(head);
    }
    const bubble=el('div','bubble'),actions=el('div','actions');
    if(!m.user&&m.text)format(bubble,m.text);else bubble.textContent=m.text||(job?.reply===m?'Reading prompt…':m.note||'Interrupted');
    if(m.text)actions.append(button('Copy',async()=>{try{await navigator.clipboard.writeText(m.text);toast('Copied')}catch{toast('Select the text to copy it')}},'copy'));
    if(!job && m.user)actions.append(button('Use as draft',()=>{draft(m.text)},'pen'));
    if(!job && !m.user && i===chat.length-1)actions.append(button('Regenerate',()=>send(true),'retry'));
    actions.append(el('span','',m.text&&job?.reply!==m?m.note||'':''));
    item.append(bubble,actions);log.append(item);
  }
  scrollEnd();
}
function scrollEnd(){if(follow)$('thread').scrollTop=$('thread').scrollHeight}
$('thread').onscroll=()=>{const t=$('thread');follow=t.scrollHeight-t.scrollTop-t.clientHeight<80};
function draft(text){$('prompt').value=text;resize();$('prompt').focus()}
function resize(){
  const t=$('prompt');t.style.height='auto';t.style.height=t.scrollHeight+2+'px';
  $('counter').textContent=t.value.length>600?t.value.length+' / 4096':'';
  sync();
}
$('prompt').oninput=resize;
for(const b of document.querySelectorAll('[data-prompt]'))b.onclick=()=>draft(b.dataset.prompt);
$('attach').onclick=()=>$('file').click();
$('file').onchange=async()=>{
  const f=$('file').files[0];$('file').value='';if(!f)return;
  if(f.size>16384)return toast('Choose a shorter text file');
  const text=($('prompt').value+'\n'+await f.text()).trim();
  if(text.length>4096||text.includes('\0'))return toast('Choose plain text up to 4,096 characters');
  draft(text);
};
function sync(){
  const b=$('send'),stop=!!job;
  $('mode').querySelector('span').textContent=modes[db.temp];
  b.disabled=!stop&&(!ready||!$('prompt').value.trim());
  b.title=stop?'Stop generating':'Send message';b.setAttribute('aria-label',b.title);
  b.replaceChildren(icon(stop?'stop':'arrow'));
  body.classList.toggle('ready',ready);body.classList.toggle('fault',!!fault);
}
function say(text){$('state').textContent=text;$('local').title=text+' · Runtime details';sync()}
function checkGPU(){ready=false;runtime.gpu=null;say('Testing WebGPU');worker.postMessage({type:'probe',mode:db.mode})}
function failure(message){
  worker?.terminate();clearTimeout(deadline);fault=message;ready=false;
  if(job){job.reply.note='Interrupted';job.reply.incomplete=true;job=null;render();store()}
  $('progress').hidden=true; say('Restart needed');$('notice').hidden=false;
  $('notice').replaceChildren(button('Restart TempleOS',boot,'retry','wide'),button('Open local GGUF',chooseFile,'clip','wide'),message);
}
function boot(file){
  db.model=selected().id;refreshHeader();
  if(worker){worker.onmessage=worker.onerror=null;worker.terminate()}
  $('progress').hidden=false;$('progress').value=0;
  clearTimeout(deadline);runtime={};fault='';ready=false;$('notice').hidden=true;say('Starting TempleOS');
  worker=new Worker('./engine.js',{type:'module'});
  worker.onerror=e=>failure(e.message||'Worker unavailable');
  const watchdog=()=>{clearTimeout(deadline);deadline=setTimeout(()=>failure('Startup timed out. Try a smaller model.'),120000)};
  watchdog();
  worker.onmessage=({data:d})=>{
    if(d.type==='fault')return failure(d.message);
    if(d.type==='stage'){
      watchdog();say(d.label);
      if(d.progress!=null){$('progress').value=d.progress;$('progress').hidden=false}
      else $('progress').hidden=true;
    }
    if(d.model && d.model!==db.model)return failure('The guest reported a different model. Please restart.');
    if(d.type==='mounted')Object.assign(runtime,d);
    if(d.type==='ready'){
      $('progress').hidden=true;clearTimeout(deadline);Object.assign(runtime,d);ready=true;say(d.enabled?'Local · WebGPU':runtime.simd?'Local · Wasm SIMD':'Local · CPU');
      if(modal.open&&modal.dataset.name==='runtime')details();
    }
    if(job && ['stream','finish'].includes(d.type))update(d);
  };
  worker.postMessage({type:'config',model:db.model,mode:db.mode,file:file instanceof File?file:null});
}
function update(d){
  const {chat,reply}=job;
  reply.text=d.text;
  if(d.type==='stream'){
    if(chat===current){
      const node=$('messages').lastChild.querySelector('.bubble');
      node.textContent=d.text||(d.retried?'Retrying with the latest message…':d.prompt?'Reading prompt · '+d.position+' / '+d.prompt:'Reading prompt…');
      scrollEnd();
    }
    return;
  }
  job=null;
  runtime.last=d.gpuCount||0;runtime.enabled=d.enabled;runtime.verified=d.verified;
  reply.incomplete=d.state<0 || d.state===8 || !d.text;
  const info=[d.count+' tokens',d.verified===3?'GPU interrupted, CPU resumed':'',d.rate>0?d.rate.toFixed(1)+' tok/s':'',d.gpuCount?'WebGPU × '+d.gpuCount:runtime.simd?'Wasm SIMD':'CPU',d.state===6?'Reply limit reached':'',d.retried?'Retried with latest message only':d.dropped?d.dropped+' older turns omitted':''].filter(Boolean);
  reply.note=d.state===-2?'Message exceeds the context window. Shorten it or lower the reply limit.':d.state<0?(d.message||'Could not process this message.'):d.state===8?'Stopped':d.text?info.join(' · '):'No text returned. Try rephrasing.';
  store();render();history();say(d.enabled?'Local · WebGPU':runtime.simd?'Local · Wasm SIMD':'Local · CPU');
}
function send(retry=false){
  if(job){worker.postMessage({type:'stop'});return}
  const text=$('prompt').value.trim();
  if(!ready || (!retry&&!text))return;
  $('notice').hidden=true;
  if(!current)current={id:Date.now(),title:text.replace(/\s+/g,' ').slice(0,60),messages:[]};
  db.active=current.id;db.chats=[current,...db.chats.filter(c=>c!==current)];
  const messages=current.messages,turns=[];
  if(retry)messages.pop();else{messages.push({user:true,text});$('prompt').value=''}
  for(let i=0;i<messages.length-1;i+=2){
    const answer=messages[i+1];
    if(!answer.incomplete&&answer.text)turns.push(messages[i].text,answer.text);
  }
  turns.push(messages.at(-1).text);
  const reply={model:db.model,text:'',incomplete:true,note:'Interrupted'};
  messages.push(reply);job={chat:current,reply};follow=true;store();render();history();resize();say('Generating locally');
  worker.postMessage({type:'send',turns,limit:db.limit,temp:db.temp});
}
$('composer').onsubmit=e=>{e.preventDefault();send()};
$('prompt').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!job)send()}};
document.onkeydown=e=>{
  if(modal.open)return;
  if(e.key==='Escape'){if(job)send();else if(mobile.matches)sidebar(false)}
  if(!(e.metaKey||e.ctrlKey))return;
  if(e.key.toLowerCase()==='k'){e.preventDefault();sidebar(true);$('search').focus()}
  if(e.shiftKey&&e.key.toLowerCase()==='o'){e.preventDefault();openChat(null)}
};
current=db.chats.find(c=>c.id===db.active);
history();render();boot();
