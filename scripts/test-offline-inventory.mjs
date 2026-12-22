import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {runInNewContext} from 'node:vm';

const root=resolve(import.meta.dirname,'..');
const workerSource=await readFile(resolve(root,'sw.js'),'utf8');
const bootRequest=async filename=>(await readFile(resolve(root,filename),'utf8')).match(/\.\/data\/course-boot\.json\?v=[\w-]+/)?.[0];
assert.ok(await bootRequest('app.js'));
assert.equal(await bootRequest('src/reader-start.mjs'),await bootRequest('app.js'),'startup must reuse the preloaded course bundle');
const readerManifestPath='./assets/reader-manifest.js';
const readerManifestSource=await readFile(resolve(root,readerManifestPath),'utf8');
const publicTexts=runInNewContext(`${readerManifestSource};self.intermediatePublicReaders`,{self:{}});
assert.equal(publicTexts.filter(t=>t.dialogueKey).length,50);
assert.equal(publicTexts.filter(t=>t.listeningKey).length,12);
assert.equal(publicTexts.filter(t=>t.sourcePageIds).length,5);
assert.equal(new Set(publicTexts.map(t=>t.url)).size,67);
const scope='https://example.test/study/';
const manifestUrl=`${scope}data/manifest.json`;
const bootUrl=`${scope}data/course-boot.json`;
const markerUrl=`${scope}__jp_study_offline_ready__`;
const privateUrl='https://example.test/__local/asset/private-pdf';
const readerUrl='https://japanese-study-sync-readers.web.app/lesson-05.json';
const nonPublicReaderUrl='https://japanese-study-sync-readers.web.app/lesson-06.json';
const readerStartAssets=['./assets/reader-start.js','./assets/reader-start.css'];
const otherScope='https://example.test/other/';
const otherCacheName=`jp-study-offline-package-${encodeURIComponent(otherScope)}-1`;
const messages=[];
const otherMessages=[];
const client={url:scope,postMessage:message=>messages.push(message)};
const otherClient={url:otherScope,postMessage:message=>otherMessages.push(message)};

const entries=new Map();
const cacheKey=request=>typeof request==='string'?request:request.url;
const caches={
  async open(name){
    if(!entries.has(name))entries.set(name,new Map());
    const cache=entries.get(name);
    return {
      async put(request,response){cache.set(cacheKey(request),response.clone());},
      async match(request){return cache.get(cacheKey(request))?.clone();},
      async keys(){return [...cache.keys()].map(url=>new Request(url));},
      async delete(request){return cache.delete(cacheKey(request));}
    };
  },
  async match(request,{cacheName}={}){return entries.get(cacheName)?.get(cacheKey(request))?.clone();},
  async keys(){return [...entries.keys()];},
  async has(name){return entries.has(name);},
  async delete(name){return entries.delete(name);}
};

let offline=false;
let unavailableUrl;
let pausedUrl;
let pauseStarted;
let inFlight=0;
let maxInFlight=0;
let fetched=0;
const payloads=new Map();

async function fetch(request){
  if(offline)throw new TypeError('Network unavailable');
  fetched++;
  maxInFlight=Math.max(maxInFlight,++inFlight);
  try{
    await Promise.resolve();
    if(request.url===unavailableUrl)return new Response(null,{status:503});
    if(request.url===pausedUrl){
      await new Promise((_,reject)=>{
        if(request.signal.aborted)reject(request.signal.reason);
        else request.signal.addEventListener('abort',()=>reject(request.signal.reason),{once:true});
        pauseStarted?.();
      });
    }
    return new Response(payloads.get(request.url)??`online ${request.url}`,publicTexts.some(t=>t.url===request.url)
      ?{headers:{'Content-Type':'application/json'}}:undefined);
  }finally{inFlight--;}
}

function worker(source=workerSource){
  const handlers=new Map();
  const self={
    registration:{scope},
    location:new URL(scope),
    clients:{async claim(){},async matchAll(){return [client,otherClient];}},
    addEventListener(type,callback){handlers.set(type,callback);},
    async skipWaiting(){}
  };
  const workerInfo=runInNewContext(`${source}\n;({version:CACHE_VERSION,core:CORE_ASSETS,estimate:ESTIMATED_BYTES})`,{
    self,caches,URL,Request,Response,fetch,AbortController,crypto:{randomUUID},setTimeout,clearTimeout,
    importScripts(path){
      assert.equal(path,readerManifestPath);
      runInNewContext(readerManifestSource,{self});
    }
  });
  async function dispatch(type,event={}){
    const tasks=[];
    handlers.get(type)?.({...event,waitUntil:task=>tasks.push(task)});
    await Promise.all(tasks);
  }
  async function send(type,source=client){return dispatch('message',{data:{type},source});}
  return {
    ...workerInfo,
    dispatch,send,
    async status(){
      const replies=[];
      await send('GET_OFFLINE_STATUS',{url:scope,postMessage:message=>replies.push(message)});
      assert.equal(replies.length,1);
      return replies[0];
    },
    async request(url,{mode,headers}={}){
      const request=new Request(url,{headers});
      if(mode)Object.defineProperty(request,'mode',{value:mode});
      let response;
      await dispatch('fetch',{request,respondWith:task=>{response=task;task.catch(()=>{});}});
      return response;
    }
  };
}

const first=worker();
for(const asset of [...readerStartAssets,readerManifestPath])assert.ok(first.core.includes(asset),`${asset} is in the offline inventory`);
const manifest=JSON.parse(await readFile(resolve(root,'data/manifest.json'),'utf8'));
const legacyLessonAssets=manifest.lessons.flatMap(lesson=>['vocabulary','grammar','reference','reading'].map(key=>lesson[key]).filter(Boolean));
assert.ok(legacyLessonAssets.length>0);
assert.equal(new Set(legacyLessonAssets).size,legacyLessonAssets.length,'every manifest lesson resource is listed exactly once');
const currentUrls=first.core.map(asset=>new URL(asset,scope).href);
for(const asset of [...first.core,'./app.js','./styles.css',...legacyLessonAssets]){
  payloads.set(new URL(asset,scope).href,await readFile(resolve(root,asset==='./'?'index.html':asset)));
}
const readerFixture=Buffer.from(JSON.stringify({version:1,reader:{sourcePageId:'y4-intermediate-1-l05-p-11',blocks:[{text:'試験。'}]}}));
payloads.set(readerUrl,readerFixture);
for(const text of publicTexts){
  if(text.url===readerUrl)continue;
  const content=text.dialogueKey?{key:text.dialogueKey,lines:[{tokens:['例']}]}
    :text.listeningKey?{lessonKey:text.listeningKey,scenes:[{lines:[{tokens:['例']}]}]}
    :{reader:{sourcePageId:text.sourcePageIds[0],blocks:[{text:'例'}]}};
  payloads.set(text.url,Buffer.from(JSON.stringify({version:1,...content})));
}
const coreBytes=currentUrls.reduce((sum,url)=>sum+payloads.get(url).byteLength,0);
const payloadBytes=publicTexts.reduce((sum,t)=>sum+payloads.get(t.url).byteLength,coreBytes);
// Public JSON takes roughly 460 kB on the host, not the size of the synthetic fixtures.
const estimatedInventory=coreBytes+460000;
assert.ok(Math.abs(first.estimate-estimatedInventory)/estimatedInventory<0.05,'the displayed estimate tracks the public inventory');

await first.dispatch('install');
await first.dispatch('activate');
assert.equal(fetched,0,'installing and activating a fresh worker do not fetch the offline pack');
assert.equal((await first.status()).state,'online');
assert.deepEqual(await caches.keys(),[]);
await first.send('DOWNLOAD_OFFLINE',otherClient);
assert.equal(fetched,0,'another app cannot request a download for this scope');

const privateCache=await caches.open('jp-study-private-v1');
await privateCache.put(privateUrl,new Response('private PDF data',{headers:{'Content-Type':'application/pdf'}}));
const otherCache=await caches.open(otherCacheName);
await otherCache.put(`${otherScope}data/manifest.json`,new Response('other app'));

unavailableUrl=manifestUrl;
await first.send('DOWNLOAD_OFFLINE');
assert.equal((await first.status()).state,'incomplete','a failed first attempt is distinguishable from opting out');
assert.equal((await first.status()).error,'network');
assert.ok(!(await caches.keys()).some(name=>name.includes(first.version)),'failed first attempts remove staging data');
unavailableUrl=undefined;

unavailableUrl=readerUrl;
const dialogueUrl=publicTexts.find(t=>t.dialogueKey).url;
const listeningUrl=publicTexts.find(t=>t.listeningKey).url;
const dialogueFixture=payloads.get(dialogueUrl);
payloads.set(dialogueUrl,Buffer.from(JSON.stringify({version:1,key:'wrong-lesson',lines:[{}]})));
await first.send('DOWNLOAD_OFFLINE');
assert.equal((await first.status()).ready,true,'an unreachable public reader leaves core lessons available');
assert.equal((await first.status()).readerMissing,true,'a failed public reader download can be retried');
assert.equal((await first.status()).readerCount,65,'a different lesson must not be saved as a matching dialogue');
payloads.set(dialogueUrl,dialogueFixture);
unavailableUrl=undefined;
await first.send('DOWNLOAD_OFFLINE');
const downloaded=await first.status();
assert.equal(downloaded.ready,true);
assert.equal(downloaded.version,first.version);
assert.equal(downloaded.bytes,payloadBytes);
assert.equal(downloaded.completed,currentUrls.length+publicTexts.length);
assert.equal(downloaded.total,currentUrls.length+publicTexts.length);
assert.equal(downloaded.readerCount,67);
assert.equal(downloaded.updateAvailable,false);
assert.equal(downloaded.readerMissing,false);
assert.ok(maxInFlight>1&&maxInFlight<=4,'the full inventory downloads at bounded concurrency');
assert.ok(messages.some(message=>message.downloading&&message.completed>0&&message.completed<message.total));
assert.ok(messages.every(message=>!message.downloading||message.completed<=message.total));
assert.deepEqual(otherMessages,[],'other scopes do not receive progress or activation events');

const originalCacheName=(await caches.keys()).find(name=>name.includes(first.version));
const originalCache=await caches.open(originalCacheName);
assert.ok(!(await originalCache.keys()).some(request=>request.url.includes('/__local/')||request.url===nonPublicReaderUrl),
  'the basic package contains no private or account-gated reader assets');
const readerResponse=await originalCache.match(readerUrl);
assert.equal(await readerResponse.clone().text(),readerFixture.toString());
await originalCache.delete(readerUrl);
assert.equal((await first.status()).ready,true,'losing the optional reader leaves the core pack intact');
assert.equal((await first.status()).readerMissing,true);
await originalCache.put(readerUrl,readerResponse);
const manifestResponse=await originalCache.match(manifestUrl);
assert.ok(await originalCache.match(markerUrl));
await originalCache.delete(manifestUrl);
assert.equal((await first.status()).state,'incomplete','a marker cannot hide a missing manifest');
await originalCache.put(manifestUrl,manifestResponse);
const lessonUrl=bootUrl;
const lessonResponse=await originalCache.match(lessonUrl);
await originalCache.delete(lessonUrl);
assert.equal((await first.status()).ready,false,'a missing lesson cannot be reported as ready');
await originalCache.put(lessonUrl,lessonResponse);
assert.equal(await originalCache.match(new URL(legacyLessonAssets[0],scope).href),undefined,
  'the current package uses the bundle instead of the duplicate lesson files');

const next=worker(workerSource.replace(`CACHE_VERSION='${first.version}'`,`CACHE_VERSION='${first.version}-next'`));
await next.dispatch('install');
await next.dispatch('activate');
assert.equal((await next.status()).version,first.version,'new worker activation preserves the active package');
assert.equal((await next.status()).updateAvailable,true);

pausedUrl=lessonUrl;
const reachedPause=new Promise(accept=>{pauseStarted=accept;});
const update=next.send('DOWNLOAD_OFFLINE');
await reachedPause;
assert.equal((await next.status()).version,first.version,'the previous package remains available during download');
await next.send('CANCEL_OFFLINE');
await update;
pausedUrl=undefined;
pauseStarted=undefined;
const cancelled=await next.status();
assert.equal(cancelled.ready,true);
assert.equal(cancelled.cancelled,true);
assert.equal(cancelled.version,first.version);
assert.ok(!(await caches.keys()).some(name=>name.includes(next.version)),'cancellation removes the candidate cache');

unavailableUrl=lessonUrl;
await next.send('DOWNLOAD_OFFLINE');
const failed=await next.status();
assert.equal(failed.error,'network');
assert.equal(failed.version,first.version,'failed update keeps the last complete package');
assert.ok(!(await caches.keys()).some(name=>name.includes(next.version)),'failure removes the candidate cache');
unavailableUrl=undefined;

const validBundle=payloads.get(bootUrl);
payloads.set(bootUrl,Buffer.from('{"version":1,"groups":{}}'));
await next.send('DOWNLOAD_OFFLINE');
assert.equal((await next.status()).version,first.version,'a malformed bundle keeps the previous complete package');
assert.ok(!(await caches.keys()).some(name=>name.includes(next.version)));
payloads.set(bootUrl,validBundle);

const appScript=`${scope}assets/app.bundle.js`;
const originalScript=payloads.get(appScript);
payloads.set(appScript,Buffer.from('updated script'));
assert.equal(await (await next.request(`${appScript}?release=new`)).text(),`online ${appScript}?release=new`,'runtime assets use the network first');
offline=true;
assert.equal(await (await next.request(`${appScript}?release=old`)).text(),originalScript.toString(),'offline requests read the selected package');
assert.equal(await (await next.request(`${scope}index.html#/review`,{mode:'navigate'})).text(),payloads.get(scope).toString(),'offline navigation with a hash reads the original app shell');
assert.equal(await (await next.request(readerUrl,{mode:'cors'})).text(),readerFixture.toString(),'the opted-in public reader opens offline');
for(const url of [dialogueUrl,listeningUrl]){
  assert.equal(await (await next.request(url,{mode:'cors'})).text(),payloads.get(url).toString());
}
assert.equal(await next.request(`${readerUrl}?other=1`,{mode:'cors'}),undefined,'the worker only handles the exact reader URL');
assert.equal(await next.request(nonPublicReaderUrl,{mode:'cors'}),undefined,'the worker leaves gated readers outside the public cache');
for(const asset of readerStartAssets){
  const url=new URL(asset,scope).href;
  assert.equal(await (await next.request(`${url}?v=reader`)).text(),payloads.get(url).toString());
}
offline=false;

unavailableUrl=readerUrl;
await next.send('DOWNLOAD_OFFLINE');
assert.equal((await next.status()).version,next.version,'a complete replacement is selected after verification');
assert.equal((await next.status()).readerMissing,false,'an unreachable reader preserves the previous downloaded reader');
assert.equal(await caches.has(originalCacheName),false);
offline=true;
assert.equal(await (await next.request(appScript)).text(),'updated script');
assert.equal(await (await next.request(readerUrl,{mode:'cors'})).text(),readerFixture.toString());
await next.send('REMOVE_OFFLINE');
assert.equal((await next.status()).state,'removed');
assert.equal((await next.status()).ready,false);
assert.equal((await caches.keys()).some(name=>name.includes(encodeURIComponent(scope))&&name.startsWith('jp-study-offline-package-')),false);
await assert.rejects(next.request(appScript),/Network unavailable/);
assert.equal((await next.request(readerUrl,{mode:'cors'})).type,'error','removal deletes the opted-in reader');
const privateResponse=await next.request(privateUrl,{headers:{Range:'bytes=0-6'}});
assert.equal(privateResponse.status,206);
assert.equal(await privateResponse.text(),'private');
assert.equal(await (await otherCache.match(`${otherScope}data/manifest.json`)).text(),'other app');

// A complete bundled package from before the reader split still serves its matching application shell.
entries.clear();
const older=worker(workerSource
  .replace(`CACHE_VERSION='${first.version}'`,`CACHE_VERSION='before-shared-reader'`)
  .replace(/^[ \t]*['"]\.\/assets\/reader-(?:start\.(?:js|css)|manifest\.js)['"],?\r?\n/gm,''));
{
  offline=false;
  unavailableUrl=undefined;
  const currentShell=payloads.get(scope);
  payloads.set(scope,Buffer.from('previous application shell'));
  await older.dispatch('activate');
  await older.send('DOWNLOAD_OFFLINE');
  payloads.set(scope,currentShell);
  offline=true;
  const upgraded=worker();
  await upgraded.dispatch('activate');
  assert.equal((await upgraded.status()).version,older.version);
  assert.equal((await upgraded.status()).updateAvailable,true);
  assert.equal(await (await upgraded.request(`${scope}index.html`,{mode:'navigate'})).text(),'previous application shell');
}

// Smoke-test migration from the automatic packages created by deployed workers.
entries.clear();
const legacyCacheName='jp-study-offline-2026-10-12-mobile-ux-1';
const legacyCache=await caches.open(legacyCacheName);
for(const url of [scope,`${scope}index.html`,`${scope}app.js`,`${scope}styles.css`,manifestUrl,...legacyLessonAssets.map(asset=>new URL(asset,scope).href)]){
  await legacyCache.put(url,new Response(payloads.get(url)));
}
await legacyCache.put(scope,new Response('legacy app shell'));
await legacyCache.put(`${scope}index.html`,new Response('new deployment HTML written by previous worker'));
await legacyCache.put(markerUrl,Response.json({version:'2026-10-12-mobile-ux-1',assets:5+legacyLessonAssets.length}));
const otherLegacyUrl=`${otherScope}__jp_study_offline_ready__`;
await legacyCache.put(otherLegacyUrl,new Response('other scope legacy marker'));

const migration=worker();
await migration.dispatch('activate');
assert.equal((await migration.status()).ready,true);
assert.equal(await (await migration.request(`${scope}index.html`,{mode:'navigate'})).text(),'legacy app shell');
assert.equal(await (await migration.request(`${scope}app.js?v=legacy`)).text(),payloads.get(`${scope}app.js`).toString());
assert.equal(await (await migration.request(`${scope}styles.css?v=legacy`)).text(),payloads.get(`${scope}styles.css`).toString());
await migration.send('REMOVE_OFFLINE');
assert.equal(await legacyCache.match(scope),undefined);
assert.equal(await (await legacyCache.match(otherLegacyUrl)).text(),'other scope legacy marker');
assert.equal((await migration.status()).state,'removed');

console.log(`Offline inventory tests passed: ${first.core.length} bundled responses, ${legacyLessonAssets.length} legacy lesson assets, opt-in, progress, cache verification, cancelled and failed updates, migration, removal, and scope isolation.`);
