import {parseCourseRoute} from './course-catalog.mjs';
import {isIntermediateReaderRoute} from './intermediate-reading-lessons.mjs';

const UPDATE_CHECK_INTERVAL=5*60*1000;

export function initialisePwa(){
  const status=document.querySelector('#offline-status');
  const update=document.querySelector('#pwa-update');
  const updateNow=document.querySelector('#pwa-update-now');
  const updateLater=document.querySelector('#pwa-update-later');
  const checkButton=document.querySelector('#check-for-update-button');
  const checkStatus=document.querySelector('#update-check-status');
  const download=document.querySelector('#offline-download');
  const cancel=document.querySelector('#offline-cancel');
  const remove=document.querySelector('#offline-remove');
  const progress=document.querySelector('#offline-progress');
  const size=document.querySelector('#offline-size');
  const connection=document.querySelector('#offline-connection');
  if(!status||!update||!checkButton||!checkStatus)return;
  if(!('serviceWorker'in navigator)){
    status.textContent='此瀏覽器未能儲存基本教材副本。';
    status.dataset.state='incomplete';
    checkButton.disabled=true;
    return;
  }

  let registration;
  let lastCheck=0;
  let activationRequested=false;
  let reloadStarted=false;
  let updateDismissed=false;
  let manualCheckInProgress=false;
  let pack;
  let actionPending=false;

  const worker=()=>navigator.serviceWorker.controller||registration?.active;
  const labels={
    online:'未下載基本教材。',
    ready:'基本教材已可離線使用。',
    incomplete:'基本教材副本未完整，請連線後重新下載。',
    removed:'已移除基本教材副本。'
  };
  const errors={
    quota:'儲存空間不足，下載未完成。',
    network:'下載未完成，請檢查連線後重試。',
    storage:'目前無法讀寫離線儲存，請稍後重試。'
  };
  function renderOffline(){
    const online=navigator.onLine;
    connection.hidden=online;
    const {ready,state,downloading,updateAvailable,readerMissing,completed=0,total=0,bytes,estimatedBytes,error,cancelled}=pack||{};
    const previous=ready?'舊版基本教材仍可離線使用。':'';
    let text=labels[state]||'正在檢查基本教材的離線狀態…';
    if(readerMissing&&ready)text=`基本教材已可離線使用。公開課文及會話已下載 ${pack.readerCount}／${pack.readerTotal} 份，可重新下載補齊。`;
    if(updateAvailable&&ready)text='有新版基本教材可下載，現有副本仍可離線使用。';
    if(cancelled)text=`已取消下載。${previous}`;
    if(error)text=`${errors[error]||errors.storage}${previous}`;
    if(downloading)text=`正在下載基本教材${total?`（${completed}／${total} 個檔案）`:''}。${previous}`;
    status.textContent=text;
    status.dataset.state=ready&&!online&&!downloading?'offline':state||'checking';
    const displayBytes=ready&&bytes?bytes:estimatedBytes;
    const nextSize=ready&&bytes&&updateAvailable&&estimatedBytes?`，新版本約 ${(estimatedBytes/1024/1024).toFixed(1)} MB`:'';
    size.textContent=displayBytes?`${ready&&bytes?'現有副本':'預計下載'}約 ${(displayBytes/1024/1024).toFixed(1)} MB${nextSize}。`:'';
    progress.hidden=!downloading;
    if(downloading&&total){
      progress.max=total;
      progress.value=completed;
    }else progress.removeAttribute('value');
    download.textContent=updateAvailable?'下載離線更新':state==='incomplete'||readerMissing?'重新下載基本教材':'下載基本教材';
    download.hidden=Boolean(ready&&!updateAvailable&&!readerMissing&&!downloading);
    download.disabled=!worker()||!pack||!online||Boolean(downloading)||actionPending;
    cancel.hidden=!downloading;
    cancel.disabled=actionPending;
    remove.hidden=!(ready||state==='incomplete')||Boolean(downloading);
    remove.disabled=actionPending;
  }
  function sendOfflineAction(type){
    const target=worker();
    if(!target||actionPending)return;
    actionPending=true;
    renderOffline();
    target.postMessage({type});
  }
  const setCheckStatus=(text,state='')=>{
    checkStatus.textContent=text;
    checkStatus.dataset.state=state;
    checkStatus.hidden=!text;
  };
  const syncUpdatePrompt=()=>{
    const route=parseCourseRoute(location.hash);
    const reading=route.module==='reading'&&isIntermediateReaderRoute(route);
    const pending=Boolean(registration?.waiting&&navigator.serviceWorker.controller);
    update.hidden=!pending||reading||updateDismissed;
    if(manualCheckInProgress)return;
    if(pending&&reading)setCheckStatus('發現新版本，可在這裡更新。','available');
    else if(checkStatus.dataset.state==='available')setCheckStatus('');
  };
  const requestOfflineStatus=()=>worker()?.postMessage({type:'GET_OFFLINE_STATUS'});
  const reloadForUpdate=()=>{
    if(!activationRequested||reloadStarted)return;
    try{
      if(sessionStorage.getItem('jp-study-update-reload')==='1')return;
      sessionStorage.setItem('jp-study-update-reload','1');
    }catch{}
    reloadStarted=true;
    window.location.reload();
  };
  const activateWaitingWorker=()=>{
    const waiting=registration?.waiting;
    if(!waiting)return false;
    activationRequested=true;
    waiting.postMessage({type:'SKIP_WAITING'});
    return true;
  };
  const checkForUpdate=()=>{
    if(!registration||!navigator.onLine||Date.now()-lastCheck<UPDATE_CHECK_INTERVAL)return;
    lastCheck=Date.now();
    registration.update().catch(()=>{});
  };
  const finishManualCheck=message=>{
    manualCheckInProgress=false;
    checkButton.disabled=false;
    if(message)setCheckStatus(message);
  };
  const watchInstalling=worker=>{
    if(!worker)return;
    worker.addEventListener('statechange',()=>{
      const controller=navigator.serviceWorker.controller;
      if(worker.state==='installed'&&registration?.waiting===worker&&controller&&controller!==worker){
        if(manualCheckInProgress){
          setCheckStatus('正在套用新版本…');
          activateWaitingWorker();
        }else syncUpdatePrompt();
      }
      if(worker.state==='redundant'&&manualCheckInProgress)finishManualCheck('更新檢查未完成');
    });
  };

  navigator.serviceWorker.addEventListener('message',event=>{
    const message=event.data||{};
    if(message.type==='OFFLINE_STATUS'){
      const wasReady=pack?.ready;
      pack=message;
      actionPending=false;
      renderOffline();
      if(!wasReady&&pack.ready)navigator.storage?.persist?.().catch(()=>{});
    }
    if(message.type==='UPDATE_ACTIVATED')reloadForUpdate();
  });
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    reloadForUpdate();
    requestOfflineStatus();
    syncUpdatePrompt();
  });
  window.addEventListener('online',()=>{renderOffline();checkForUpdate();requestOfflineStatus();});
  window.addEventListener('offline',()=>{renderOffline();requestOfflineStatus();});
  window.addEventListener('jp-study-tools-opened',requestOfflineStatus);
  window.addEventListener('hashchange',syncUpdatePrompt);
  download.addEventListener('click',()=>sendOfflineAction('DOWNLOAD_OFFLINE'));
  cancel.addEventListener('click',()=>sendOfflineAction('CANCEL_OFFLINE'));
  remove.addEventListener('click',()=>sendOfflineAction('REMOVE_OFFLINE'));
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkForUpdate();});
  updateNow.addEventListener('click',()=>{
    if(!registration?.waiting)return;
    updateNow.disabled=true;
    activateWaitingWorker();
  });
  updateLater.addEventListener('click',()=>{
    updateDismissed=true;
    syncUpdatePrompt();
  });
  checkButton.addEventListener('click',async()=>{
    if(!registration||manualCheckInProgress)return;
    if(!navigator.onLine){setCheckStatus('目前離線，無法檢查更新','error');return;}
    manualCheckInProgress=true;
    checkButton.disabled=true;
    setCheckStatus('正在檢查更新…');
    try{
      await registration.update();
      if(registration.waiting){
        setCheckStatus('正在套用新版本…');
        activateWaitingWorker();
      }else if(registration.installing){
        // The state-change listener will activate it once installation completes.
      }else{
        // update() resolves after the worker comparison; no waiting worker means no deployment is available.
        finishManualCheck('已是最新版本');
      }
    }catch{
      finishManualCheck('暫時無法檢查更新','error');
    }
  });

  renderOffline();
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{
    registration=reg;
    try{sessionStorage.removeItem('jp-study-update-reload');}catch{}
    watchInstalling(reg.installing);
    reg.addEventListener('updatefound',()=>watchInstalling(reg.installing));
    syncUpdatePrompt();
    navigator.serviceWorker.ready.then(requestOfflineStatus);
    checkForUpdate();
  }).catch(()=>{
    pack={state:'incomplete',error:'storage'};
    renderOffline();
  });
}
