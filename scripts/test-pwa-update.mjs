import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {initialisePwa} from '../src/pwa-client.mjs';

const root=resolve(import.meta.dirname,'..');
const [html,client,sw,styles]=await Promise.all([
  readFile(resolve(root,'index.html'),'utf8'),
  readFile(resolve(root,'src/pwa-client.mjs'),'utf8'),
  readFile(resolve(root,'sw.js'),'utf8'),
  readFile(resolve(root,'styles.css'),'utf8')
]);

assert.match(html,/<dialog id="tools-dialog"[\s\S]*?id="check-for-update-button"[\s\S]*?<\/dialog>/,'Tools includes a manual update check button');
assert.match(html,/檢查更新/,'manual control has the expected label');
assert.match(html,/id="update-check-status"/,'manual check result is announced accessibly');
assert.match(styles,/\.tools-dialog\s+\.update-check-status\{/,'manual update status has Tools styling');
assert.match(client,/await registration\.update\(\)/,'manual control directly invokes ServiceWorkerRegistration.update()');
assert.match(client,/已是最新版本/,'manual check reports when there is no waiting update');
assert.match(client,/activateWaitingWorker\(\)/,'a waiting worker is activated after a manual check');
assert.match(client,/waiting\.postMessage\(\{type:'SKIP_WAITING'\}\)/,'the client requests immediate activation explicitly');
assert.match(client,/navigator\.serviceWorker\.addEventListener\('controllerchange'/,'client reloads when a replacement controller takes over');
assert.match(client,/sessionStorage\.getItem\('jp-study-update-reload'\)/,'reload loop prevention is persisted through the reload');
assert.match(sw,/if\(event\.data\?\.type==='SKIP_WAITING'\)/,'worker accepts explicit activation requests');
assert.match(sw,/self\.skipWaiting\(\)/,'worker skips its waiting phase only on request');
assert.match(sw,/await self\.clients\.claim\(\)/,'worker claims controlled pages during activation');

const fakeTarget=properties=>Object.assign(new EventTarget(),properties);
const fire=(target,type,properties)=>target.dispatchEvent(Object.assign(new Event(type),properties));
const nextTurn=()=>new Promise(resolve=>setImmediate(resolve));

async function testUpdatePrompts(initialHash, initiallyWaiting){
  const elements=new Map();
  const getElement=selector=>{
    if(!elements.has(selector))elements.set(selector,fakeTarget({hidden:true,dataset:{},removeAttribute(){}}));
    return elements.get(selector);
  };
  const activationMessages=[];
  const waiting=fakeTarget({state:initiallyWaiting?'installed':'installing',postMessage:message=>activationMessages.push(message)});
  let updateChecks=0;
  const registration=fakeTarget({
    waiting:initiallyWaiting?waiting:null,
    installing:initiallyWaiting?null:waiting,
    async update(){updateChecks++;}
  });
  const serviceWorker=fakeTarget({controller:{postMessage(){}},ready:Promise.resolve(),async register(){return registration;}});
  const storage=new Map();
  let reloads=0;
  const location={hash:initialHash,reload(){reloads++;}};
  const window=fakeTarget({location});
  const globals={
    document:fakeTarget({querySelector:getElement}),
    location,window,
    navigator:{serviceWorker,onLine:true},
    sessionStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value),removeItem:key=>storage.delete(key)}
  };
  const descriptors=Object.fromEntries(Object.keys(globals).map(name=>[name,Object.getOwnPropertyDescriptor(globalThis,name)]));
  for(const [name,value] of Object.entries(globals))Object.defineProperty(globalThis,name,{value,configurable:true});
  try{
    initialisePwa();
    await nextTurn();
    const banner=getElement('#pwa-update');
    const status=getElement('#update-check-status');
    const navigate=hash=>{
      location.hash=hash;
      fire(window,'hashchange');
    };
    if(!initiallyWaiting){
      registration.installing=null;
      registration.waiting=waiting;
      waiting.state='installed';
      fire(waiting,'statechange');
      assert.equal(banner.hidden,false,'a new worker still prompts on other lessons');
      navigate('#/lesson/y4-intermediate-1-l05/reading?item=p-11');
    }
    for (let number=5;number<=12;number++) {
      navigate(`#/lesson/y4-intermediate-1-l${String(number).padStart(2,'0')}/reading?item=p-11`);
      assert.equal(banner.hidden,true,`Lesson ${number} reading suppresses a waiting update`);
    }
    assert.equal(status.dataset.state,'available','Tools offers the pending update');
    navigate('#/lesson/y4-intermediate-1-l12/listening');
    assert.equal(banner.hidden,false,'the same lesson still prompts outside reading');
    fire(getElement('#pwa-update-later'),'click');
    navigate('#/lesson/y4-intermediate-1-l12/reading?item=p-12');
    navigate('#/courses');
    assert.equal(banner.hidden,true,'choosing Later still dismisses the prompt');
    navigate('#/lesson/y4-intermediate-1-l12/reading?item=p-12');
    const previousChecks=updateChecks;
    fire(getElement('#check-for-update-button'),'click');
    await nextTurn();
    assert.equal(updateChecks,previousChecks+1);
    assert.deepEqual(activationMessages,[{type:'SKIP_WAITING'}]);
    registration.waiting=null;
    fire(serviceWorker,'controllerchange');
    fire(serviceWorker,'message',{data:{type:'UPDATE_ACTIVATED'}});
    assert.equal(reloads,1,'explicit activation reloads only once');
  }finally{
    for(const [name,descriptor] of Object.entries(descriptors)){
      if(descriptor)Object.defineProperty(globalThis,name,descriptor);
      else delete globalThis[name];
    }
  }
}

await testUpdatePrompts('#/lesson/y4-intermediate-1-l05/reading?item=p-11',true);
await testUpdatePrompts('#/lesson/y4-intermediate-1-l06/listening',false);

console.log('PWA update lifecycle tests passed.');
