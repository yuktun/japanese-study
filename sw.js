/* Bump CACHE_VERSION and check ESTIMATED_BYTES when releasing app or lesson changes. */
importScripts('./assets/reader-manifest.js');
const CACHE_VERSION='course-release-1';
const ESTIMATED_BYTES=4750000;
const LEGACY_CACHE_PREFIX='jp-study-offline-';
const SCOPED_PACKAGE_PREFIX=`${LEGACY_CACHE_PREFIX}package-`;
const PACKAGE_PREFIX=`${SCOPED_PACKAGE_PREFIX}${encodeURIComponent(self.registration.scope)}-`;
const STATE_CACHE=`jp-study-pack-state-v1-${encodeURIComponent(self.registration.scope)}`;
const READY_MARKER='__jp_study_offline_ready__';
const PRIVATE_CACHE='jp-study-private-v1';
const PUBLIC_READERS=self.location.protocol==='https:'?self.intermediatePublicReaders:[];
const PUBLIC_READER_URLS=new Set(PUBLIC_READERS.map(reader=>reader.url));
const CORE_ASSETS=[
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/japanese-study-icon.png',
  './assets/app.bundle.js',
  './assets/app.bundle.css',
  './assets/reader-start.js',
  './assets/reader-start.css',
  './assets/reader-manifest.js',
  './data/manifest.json',
  './data/course-boot.json',
  './data/course-map.json',
  ...Array.from({length:50},(_,index)=>{
    const number=index+1;
    const year=number<=20?1:number<=40?2:3;
    const book=number<=25?1:2;
    return `./data/grammar-notes/y${year}-beginner-${book}-l${String(number).padStart(2,'0')}.json`;
  }),
  ...Array.from({length:12},(_,index)=>{
    const number=index+1;
    const year=number<=4?3:4;
    return `./data/grammar-notes/y${year}-intermediate-1-l${String(number).padStart(2,'0')}.json`;
  }),
  './data/conjugation/forms.json',
  './data/conjugation/verbs.json',
  './data/conjugation/keigo.json',
  './data/conjugation/quick-reference.json',
  './data/conjugation/plain-forms.json',
  './data/conjugation/derived-forms.json'
];

const scopeUrl=path=>new URL(path,self.registration.scope).toString();
const APP_URL=scopeUrl('./');
const INDEX_URL=scopeUrl('./index.html');
const MANIFEST_URL=scopeUrl('./data/manifest.json');
const BOOT_URL=scopeUrl('./data/course-boot.json');
const MARKER_URL=scopeUrl(READY_MARKER);
const STATE_URL=scopeUrl('__jp_study_pack_state__');
const CORE_URLS=CORE_ASSETS.map(scopeUrl);
const CORE_URL_SET=new Set(CORE_URLS);
const PACK_DIRECTORIES=['./src/','./data/','./assets/'].map(scopeUrl);
const LEGACY_REQUIRED_URLS=[APP_URL,INDEX_URL,MANIFEST_URL,scopeUrl('./app.js'),scopeUrl('./styles.css')];
const jsonResponse=data=>new Response(JSON.stringify(data),{headers:{'Content-Type':'application/json'}});

let activeDownload;
let activeRemoval;
let lastOutcome={};

function appPage(url){
  const href=url.split(/[?#]/,1)[0];
  return href===APP_URL||href===INDEX_URL;
}

function packAsset(url){
  return CORE_URL_SET.has(url)||LEGACY_REQUIRED_URLS.includes(url)||PACK_DIRECTORIES.some(directory=>url.startsWith(directory));
}

function legacyCache(name){
  return name.startsWith(LEGACY_CACHE_PREFIX)&&!name.startsWith(SCOPED_PACKAGE_PREFIX);
}

async function notifyClients(message){
  if(self.serviceWorker?.state==='redundant')return;
  const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  clients.filter(client=>appPage(client.url)).forEach(client=>client.postMessage(message));
}

function lessonUrls(manifest){
  if(!Array.isArray(manifest?.lessons)||!manifest.lessons.length)throw new Error('Invalid course manifest.');
  const dataDirectory=scopeUrl('./data/');
  const urls=manifest.lessons.flatMap(lesson=>['vocabulary','grammar','reference','reading']
    .map(key=>lesson?.[key]).filter(Boolean).map(path=>{
      const url=scopeUrl(path);
      if(!url.startsWith(dataDirectory)||!url.endsWith('.json'))throw new Error('Invalid lesson URL.');
      return url;
    }));
  if(!urls.length)throw new Error('Missing lesson URLs.');
  return [...new Set(urls)];
}

async function fetchAsset(url,signal){
  let lastError;
  for(let attempt=0;attempt<3;attempt++){
    signal.throwIfAborted();
    try{
      const response=await fetch(new Request(url,{cache:'reload',mode:'same-origin',signal}));
      if(response.status!==200)throw new Error(`${new URL(url).pathname} (${response.status})`);
      return response;
    }catch(error){lastError=error;}
  }
  throw lastError;
}

async function storeAsset(cache,url,signal){
  const response=await fetchAsset(url,signal);
  const bytes=(await response.clone().arrayBuffer()).byteLength;
  signal.throwIfAborted();
  await cache.put(url,response);
  return bytes;
}

async function validatedReaderResponse(response,reader){
  if(!response?.ok||!response.headers.get('Content-Type')?.startsWith('application/json'))throw new Error('Invalid reader response.');
  const body=await response.clone().json();
  if(body?.version!==1)throw new Error('Unsupported text version.');
  const linesPresent=lines=>Array.isArray(lines)&&lines.length>0;
  if(reader.dialogueKey){
    if(body.key!==reader.dialogueKey||!linesPresent(body.lines))throw new Error('Invalid lesson dialogue.');
    return response;
  }
  if(reader.listeningKey){
    if((body.lessonKey??body.key)!==reader.listeningKey||!linesPresent(body.scenes)
        ||!body.scenes.every(scene=>linesPresent(scene?.lines)))throw new Error('Invalid listening transcript.');
    return response;
  }
  const pages=Array.isArray(body?.pages)?body.pages.map(page=>page.reader):[body?.reader];
  if(pages.length!==reader.sourcePageIds.length||reader.sourcePageIds.some((id,index)=>{
    const page=pages[index];
    return page?.sourcePageId!==id||!Array.isArray(page.blocks)||!page.blocks.length;
  }))throw new Error('Invalid reader pages.');
  return response;
}

async function fetchReaderAsset(reader,signal){
  signal.throwIfAborted();
  const controller=new AbortController();
  const abort=()=>controller.abort(signal.reason);
  signal.addEventListener('abort',abort,{once:true});
  const timer=setTimeout(()=>controller.abort(),4000);
  try{
    const response=await fetch(new Request(reader.url,{
      cache:'reload',mode:'cors',credentials:'omit',redirect:'error',signal:controller.signal
    }));
    return await validatedReaderResponse(response,reader);
  }finally{
    clearTimeout(timer);
    signal.removeEventListener('abort',abort);
  }
}

async function storeReaderAsset(cache,reader,previousCacheName,signal){
  const response=await fetchReaderAsset(reader,signal).catch(async()=>{
    signal.throwIfAborted();
    if(previousCacheName){
      const previous=await caches.match(reader.url,{cacheName:previousCacheName});
      if(previous)return validatedReaderResponse(previous,reader);
    }
  });
  if(!response)return null;
  const bytes=(await response.clone().arrayBuffer()).byteLength;
  signal.throwIfAborted();
  await cache.put(reader.url,response);
  return bytes;
}

async function downloadAssets(urls,controller,store){
  let cursor=0;
  async function run(){
    while(cursor<urls.length&&!controller.signal.aborted){
      try{await store(urls[cursor++]);}
      catch(error){controller.abort(error);}
    }
  }
  await Promise.all(Array.from({length:Math.min(4,urls.length)},run));
  controller.signal.throwIfAborted();
}

async function inspectPackage(cacheName){
  if(!cacheName||!await caches.has(cacheName))return null;
  const cache=await caches.open(cacheName);
  const [markerResponse,manifestResponse,keys]=await Promise.all([
    cache.match(MARKER_URL),cache.match(MANIFEST_URL),cache.keys()
  ]);
  if(!markerResponse||!manifestResponse)return null;
  try{
    const marker=await markerResponse.json();
    const manifest=await manifestResponse.json();
    const cachedUrls=new Set(keys.map(request=>request.url));
    const legacy=legacyCache(cacheName);
    const bundled=!legacy&&marker.core?.includes(BOOT_URL);
    const requiredUrls=new Set([...(legacy?LEGACY_REQUIRED_URLS:marker.core),...(bundled?[]:lessonUrls(manifest))]);
    const count=[...cachedUrls].filter(packAsset).length;
    if(typeof marker.version!=='string'||count!==marker.assets||(!legacy&&requiredUrls.size!==count)
        ||![...requiredUrls].every(url=>cachedUrls.has(url)))return null;
    const readerCount=PUBLIC_READERS.filter(reader=>cachedUrls.has(reader.url)).length;
    return {version:marker.version,total:count+readerCount,bytes:marker.bytes??null,readerCount};
  }catch{return null;}
}

async function readState(){
  const response=await caches.match(STATE_URL,{cacheName:STATE_CACHE});
  return response?response.json():null;
}

async function writeState(state){
  const cache=await caches.open(STATE_CACHE);
  await cache.put(STATE_URL,jsonResponse(state));
}

function withPackageLock(operation,signal){
  const locks=self.navigator?.locks;
  return locks?locks.request(STATE_CACHE,{signal},operation):operation();
}

async function legacyState(){
  let incomplete;
  const names=(await caches.keys()).filter(legacyCache).sort().reverse();
  for(const cacheName of names){
    const cache=await caches.open(cacheName);
    if(!await cache.match(MARKER_URL)&&!await cache.match(APP_URL)&&!await cache.match(MANIFEST_URL))continue;
    if(await inspectPackage(cacheName))return {cacheName};
    incomplete??={cacheName};
  }
  return incomplete??{state:'online'};
}

async function offlineState(){
  return await readState()??await legacyState();
}

async function status(){
  const stored=await offlineState();
  const pack=await inspectPackage(stored.cacheName);
  return {pack,cacheName:stored.cacheName,state:pack?'ready':stored.cacheName?'incomplete':stored.state};
}

function statusMessage({pack,state},job,outcome={}){
  return {
    type:'OFFLINE_STATUS',
    state:job?'downloading':state,
    ready:Boolean(pack),
    version:pack?.version??null,
    availableVersion:CACHE_VERSION,
    updateAvailable:Boolean(pack&&pack.version!==CACHE_VERSION),
    readerMissing:Boolean(pack&&pack.readerCount<PUBLIC_READERS.length),
    readerCount:pack?.readerCount??0,
    readerTotal:PUBLIC_READERS.length,
    estimatedBytes:ESTIMATED_BYTES,
    bytes:pack?.bytes??null,
    total:job?.total??pack?.total??0,
    completed:job?.completed??pack?.total??0,
    downloading:Boolean(job),
    ...outcome
  };
}

async function currentStatusMessage(){
  try{return statusMessage(await status(),activeDownload,lastOutcome);}
  catch{return statusMessage({state:'incomplete'},activeDownload,{error:'storage'});}
}

async function prunePackages(keep){
  for(const name of await caches.keys()){
    if(name===keep)continue;
    if(name.startsWith(PACKAGE_PREFIX))await caches.delete(name);
    else if(legacyCache(name)){
      const cache=await caches.open(name);
      if(!await cache.match(MARKER_URL)&&!await cache.match(APP_URL)&&!await cache.match(MANIFEST_URL))continue;
      const keys=await cache.keys();
      const scoped=keys.filter(({url})=>url===MARKER_URL||packAsset(url));
      if(keys.length===scoped.length)await caches.delete(name);
      else await Promise.all(scoped.map(request=>cache.delete(request)));
    }
  }
}

async function downloadPackage(job){
  const cacheName=`${PACKAGE_PREFIX}${CACHE_VERSION}-${crypto.randomUUID()}`;
  const {signal}=job.controller;
  let published=false;
  try{
    await withPackageLock(async()=>{
      const previous=await status();
      const progress=()=>notifyClients(statusMessage(previous,job));
      await progress();
      const cache=await caches.open(cacheName);
      const bytes=await storeAsset(cache,MANIFEST_URL,signal);
      const manifest=await (await cache.match(MANIFEST_URL)).json();
      job.total=CORE_URLS.length+PUBLIC_READERS.length;
      job.completed=1;
      job.bytes=bytes;
      await progress();
      await downloadAssets(CORE_URLS.filter(url=>url!==MANIFEST_URL),job.controller,async url=>{
        const bytes=await storeAsset(cache,url,signal);
        job.bytes+=bytes;
        job.completed++;
        await progress();
      });
      const bundle=await (await cache.match(BOOT_URL)).json();
      if(bundle?.version!==1||JSON.stringify(bundle.manifest)!==JSON.stringify(manifest)||!bundle.groups
          ||manifest.lessons.some(lesson=>['vocabulary','grammar','reference','reading']
            .some(type=>lesson[type]&&!Object.hasOwn(bundle.groups,lesson[type])))){
        throw new Error('Incomplete offline course data.');
      }
      await downloadAssets(PUBLIC_READERS,job.controller,async reader=>{
        const readerBytes=await storeReaderAsset(cache,reader,previous.pack&&previous.cacheName,signal).catch(()=>signal.throwIfAborted());
        job.bytes+=readerBytes??0;
        job.completed++;
        await progress();
      });
      await cache.put(MARKER_URL,jsonResponse({version:CACHE_VERSION,core:CORE_URLS,assets:CORE_URLS.length,bytes:job.bytes}));
      if(!await inspectPackage(cacheName))throw new Error('Incomplete offline package.');
      if(self.serviceWorker?.state==='redundant')job.controller.abort();
      signal.throwIfAborted();
      job.committing=true;
      await writeState({cacheName});
      published=true;
      await prunePackages(cacheName).catch(()=>{});
    },signal);
  }catch(error){
    const cancelled=error?.name==='AbortError';
    lastOutcome=cancelled?{cancelled:true}:{error:error?.name==='QuotaExceededError'?'quota':'network'};
    if(!cancelled&&self.serviceWorker?.state!=='redundant'){
      try{
        await withPackageLock(async()=>{
          const stored=await offlineState();
          if(!stored.cacheName&&stored.state!=='removed')await writeState({state:'incomplete'});
        });
      }catch{}
    }
  }finally{
    if(!published)await caches.delete(cacheName).catch(()=>{});
    activeDownload=null;
    await notifyClients(await currentStatusMessage());
  }
}

function cancelDownload(){
  if(activeDownload&&!activeDownload.committing)activeDownload.controller.abort();
}

async function removePackage(){
  try{
    cancelDownload();
    await activeDownload?.promise;
    lastOutcome={};
    await withPackageLock(async()=>{
      await writeState({state:'removed'});
      await prunePackages();
    });
  }catch{lastOutcome={error:'storage'};}
  finally{
    activeRemoval=null;
    await notifyClients(await currentStatusMessage());
  }
}

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    try{
      if(!await readState()){
        const previous=await legacyState();
        if(previous.cacheName)await writeState(previous);
      }
    }catch{}
    await self.clients.claim();
    await notifyClients({type:'UPDATE_ACTIVATED',version:CACHE_VERSION});
  })());
});

self.addEventListener('message',event=>{
  if(event.source?.url&&!appPage(event.source.url))return;
  if(event.data?.type==='SKIP_WAITING'){
    event.waitUntil(self.skipWaiting());
    return;
  }
  const sendStatus=async()=>event.source?.postMessage(await currentStatusMessage());
  switch(event.data?.type){
    case 'GET_OFFLINE_STATUS':
      event.waitUntil(sendStatus());
      break;
    case 'DOWNLOAD_OFFLINE':
      if(!activeRemoval&&!activeDownload){
        lastOutcome={};
        activeDownload={controller:new AbortController(),total:0,completed:0,bytes:0};
        activeDownload.promise=downloadPackage(activeDownload);
      }
      event.waitUntil(activeRemoval??activeDownload?.promise??sendStatus());
      break;
    case 'CANCEL_OFFLINE':
      cancelDownload();
      event.waitUntil(activeDownload?.promise??sendStatus());
      break;
    case 'REMOVE_OFFLINE':
      activeRemoval??=removePackage();
      event.waitUntil(activeRemoval);
      break;
  }
});

async function fetchPrivate(request){
  try{
    return await fetch(request);
  }catch(error){
    const cached=await caches.match(request.url,{cacheName:PRIVATE_CACHE});
    if(!cached)throw error;
    const range=request.headers.get('Range');
    if(!range)return cached;
    const blob=await cached.blob();
    const match=/^bytes=(\d*)-(\d*)$/.exec(range);
    const start=match?.[1]?Number(match[1]):Math.max(0,blob.size-Number(match?.[2]));
    const end=match?.[1]&&match[2]?Math.min(Number(match[2]),blob.size-1):blob.size-1;
    if(!match||(!match[1]&&!match[2])||!Number.isSafeInteger(start)||start>end||start>=blob.size){
      return new Response(null,{status:416,headers:{'Content-Range':`bytes */${blob.size}`}});
    }
    return new Response(blob.slice(start,end+1),{status:206,headers:{
      'Content-Type':blob.type,'Content-Range':`bytes ${start}-${end}/${blob.size}`,
      'Accept-Ranges':'bytes','Content-Length':end-start+1,
      'Cross-Origin-Resource-Policy':'same-origin'
    }});
  }
}

self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET')return;
  if(PUBLIC_READER_URLS.has(url.href)&&event.request.mode==='cors'){
    event.respondWith((async()=>{
      const response=await fetch(event.request).catch(()=>null);
      if(response?.ok)return response;
      const {cacheName}=await offlineState();
      const cached=cacheName&&await caches.match(url.href,{cacheName});
      return cached??response??Response.error();
    })());
    return;
  }
  if(url.origin!==self.location.origin)return;
  if(url.pathname.startsWith('/__local/')){
    if(['cross-site','same-site'].includes(event.request.headers.get('Sec-Fetch-Site')))return;
    const referrer=event.request.referrer;
    if(/^https?:\/\//.test(referrer)&&new URL(referrer).origin!==url.origin)return;
    event.respondWith(fetchPrivate(event.request));
    return;
  }
  url.search='';
  url.hash='';
  if(!packAsset(url.href))return;
  event.respondWith((async()=>{
    const navigation=event.request.mode==='navigate'&&appPage(url.href);
    try{
      return await fetch(new Request(event.request,{cache:navigation?'no-store':'no-cache'}));
    }catch(error){
      const {cacheName}=await offlineState();
      if(!cacheName)throw error;
      const key=navigation?APP_URL:url.href;
      return await caches.match(key,{cacheName})??Promise.reject(error);
    }
  })());
});
