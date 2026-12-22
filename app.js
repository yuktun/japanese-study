import {initialiseCourseApp,paintEarlyCourses,prepareIntermediateReader} from './src/course-app.mjs';
import {filterReviewDeck,normalizeReviewProgress,resetReviewStatuses,reviewCounts,reviewKeyFor,reviewRecordFor,sequenceForReviewMode,setReviewStatus,toggleReviewBookmark} from './src/flashcard-review.mjs?v=flashcard-mode-reset-1';
import {orderCurriculumLessons} from './src/curriculum-order.mjs?v=curriculum-order-1';
import {initialisePwa} from './src/pwa-client.mjs?v=pwa-1';
import {configureJapanesePlaybackAudioSession} from './src/japanese-speech.mjs?v=ios-audio-session-1';
import {initialiseInstallApp} from './src/install-app.mjs?v=install-app-1';
import {createProgressSync} from './src/progress-sync.mjs?v=year4-text';
import {REVIEW_STORAGE_KEY} from './src/progress-storage.mjs?v=firebase-sync-1';

import {studyDetailsHtml,studySearchText,cardExample} from './src/study-content.mjs';
import {lessonKey,materialUrl,parseCourseRoute} from './src/course-catalog.mjs';
import {createGrammarLookup} from './src/grammar-lookup.mjs';
import {configureGrammarRecords} from './src/grammar-analysis.mjs';
import {saveNavigation} from './src/navigation-state.mjs';
import {updatePracticeGrammar,clearPracticeGrammar} from './src/practice-grammar.mjs';

const localPreview=['127.0.0.1','localhost','[::1]'].includes(location.hostname);
const state={all:[],references:[],lessons:[],scopeDeck:[],deck:[],index:0,revealed:false,quickSeen:0,seenKeys:new Set(),type:['all','vocabulary','grammar'].includes(readStorage('jp-study-deck-type'))?readStorage('jp-study-deck-type'):'all',direction:readStorage('jp-study-card-direction')==='zh-ja'?'zh-ja':'ja-zh',year:null,lesson:null,orderMode:readStorage('jp-study-card-order-mode')==='random'?'random':'sequential',reviewFilter:'all',reviewProgress:normalizeReviewProgress(readJsonStorage(REVIEW_STORAGE_KEY,{})),view:'courses',library:{query:'',years:[],lessons:[],types:[]}};
const $=selector=>document.querySelector(selector);
const $$=selector=>[...document.querySelectorAll(selector)];
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const compactLessonLayout=window.matchMedia('(max-width:780px)');

async function publicJson(path,signal){
  const response=await fetch(path,{cache:'default',signal});
  if(!response.ok)throw new Error(`${path} 載入失敗 (${response.status})`);
  return response.json();
}

async function loadCourseBoot(){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),16000);
  try{
    const bundle=await publicJson('./data/course-boot.json?v=course-release-1',controller.signal);
    if(bundle?.version!==1||!Array.isArray(bundle.manifest?.lessons)||!bundle.manifest.lessons.length||!bundle.groups){
      throw new Error('課程資料格式無效');
    }
    for(const lesson of bundle.manifest.lessons){
      for(const type of ['vocabulary','grammar','reference']){
        if(lesson[type]&&!Array.isArray(bundle.groups[lesson[type]]))throw new Error('課程資料不完整');
      }
      if(lesson.reading&&bundle.groups[lesson.reading]?.key!==lessonKey(lesson))throw new Error('閱讀資料不完整');
    }
    return bundle;
  }finally{clearTimeout(timeout);}
}

async function loadLessonReference(lesson){
  try{
    const response=await fetch(`${lesson.reference}?v=year1-complete`,{cache:'no-cache'});
    if(!response.ok)throw new Error(`${lesson.reference} 載入失敗 (${response.status})`);
    const items=await response.json();
    if(!Array.isArray(items))throw new Error(`${lesson.reference} 格式無效`);
    state.references.push(...items);
    const order=new Map(state.lessons.map((entry,index)=>[lessonKey(entry),index]));
    state.references.sort((a,b)=>(order.get(lessonKey(a))-order.get(lessonKey(b))) || (a.sourceOrder-b.sourceOrder));
    if(state.view==='library'){
      const focused=document.activeElement?.dataset.librarySource;
      renderLibrary(false,{limit:libraryLimit,open:libraryOpenDetails()});
      if(focused)$$('#library-grid [data-library-source]').find(link=>link.dataset.librarySource===focused)?.focus({preventScroll:true});
    }
    window.dispatchEvent(new CustomEvent('jp-study-reference-loaded',{detail:lessonKey(lesson)}));
  }catch(error){console.warn(error);}
}

let libraryRendered=false;
async function loadData(){
  try{
    const bootPromise=loadCourseBoot().catch(()=>null);
    const initialRoute=parseCourseRoute(location.hash);
    let earlyManifest=null;
    if(initialRoute.view==='courses'){
      earlyManifest=await publicJson('./data/manifest.json?v=course-reading-2').catch(()=>null);
      if(Array.isArray(earlyManifest?.lessons)){
        paintEarlyCourses(earlyManifest,{year:initialRoute.year,lesson:initialRoute.lesson,getAccountId:()=>accountId});
      }
    }
    const bundle=await bootPromise;
    const manifest=bundle?.manifest??earlyManifest??await publicJson('./data/manifest.json?v=course-reading-2');
    if(!Array.isArray(manifest.lessons))throw new Error('教材清單格式無效');
    state.lessons=manifest.lessons;
    const groups=await Promise.all(manifest.lessons.flatMap(lesson=>['vocabulary','grammar'].filter(type=>lesson[type]).map(async type=>{
      const items=bundle?bundle.groups[lesson[type]]:await publicJson(`${lesson[type]}?v=year1-complete`);
      if(!Array.isArray(items))throw new Error(`${lesson[type]} 格式無效`);
      return items.map(item=>({...item,type}));
    })));
    state.all=groups.flat();
    configureGrammarRecords(state.all);
    document.dispatchEvent(new Event('grammar-records-ready'));
    if(bundle)state.references=manifest.lessons.flatMap(lesson=>lesson.reference?bundle.groups[lesson.reference]:[]);
    initialiseFilters();resetDeck();
    if(state.view==='library'){renderLibrary();libraryRendered=true;}
    $('#edit-deck').disabled=false;
    await initialiseCourseApp({
      manifest,items:state.all,references:state.references,switchView,localPreview,intermediateReader,
      getReviewProgress:()=>state.reviewProgress,openReview:openLessonReview,
      getAccountId:()=>accountId,restoreLibrary:restoreLibraryNavigation,speak:speakJapanese,
      getReading:path=>bundle?.groups[path]
    });
    if(!bundle)manifest.lessons.filter(lesson=>lesson.reference).forEach(lesson=>void loadLessonReference(lesson));
  }catch(error){
    console.error(error);
    $('#card-content').innerHTML='<p class="card-prompt">資料暫時載入唔到</p><h2 style="font-size:1.5rem">請重新整理頁面</h2>';
    $('#answer-actions').innerHTML='';
    $('#courses-view').textContent='課程資料暫時載入唔到，請重新整理頁面。';
    showToast(error.message||'教材載入失敗，請稍後再試。');
  }
}

function openLessonReview(lesson,type,itemId){
  state.year=lesson.schoolYear;
  state.lesson=lesson.lesson;
  state.type=['vocabulary','grammar'].includes(type)?type:'all';
  state.reviewFilter='all';
  $('#year-select').value=String(state.year);
  populateLessonSelect(state.lesson);
  $('#deck-type').value=state.type;
  if(itemId&&state.direction==='zh-ja'&&!state.all.find(item=>item.id===itemId)?.meaningZh?.trim()){
    state.direction='ja-zh';
    $('#card-direction').value=state.direction;
  }
  resetDeck(itemId);
  switchView('review');
}

function currentPool(){return state.all.filter(item=>(state.type==='all'||item.type===state.type)&&item.schoolYear===state.year&&item.lesson===state.lesson&&(state.direction!=='zh-ja'||item.meaningZh?.trim()));}
function labelFor(item){if(item.type==='reference')return '學校補充資料';return item.type==='grammar'?'文法 Grammar':`生字 · ${item.category||'Vocabulary'}`;}
function japaneseFor(item){return item.title||item.pattern||item.kanji||item.kana;}
function selectedLessonMeta(){return state.lessons.find(item=>item.schoolYear===state.year&&item.lesson===state.lesson)||state.all.find(item=>item.schoolYear===state.year&&item.lesson===state.lesson);}
function updateCourseDetails(){
  const meta=selectedLessonMeta(),lessonItems=state.all.filter(item=>item.schoolYear===state.year&&item.lesson===state.lesson);
  const vocabularyCount=lessonItems.filter(item=>item.type==='vocabulary').length,grammarCount=lessonItems.filter(item=>item.type==='grammar').length;
  updateLessonBookContext();
  $('#deck-summary').textContent=`第 ${state.year} 學年 · ${meta?.book||''} 第 ${state.lesson} 課 · ${{all:'生字＋文法',vocabulary:'生字',grammar:'文法'}[state.type]} · ${state.direction==='ja-zh'?'日→中':'中→日'}`;
  if(state.view==='review')updateViewHeading(meta);
  const deckBook=$('.deck-info span'),deckSummary=$('.deck-info p');
  if(deckBook)deckBook.textContent=meta?.book||'';
  if(deckSummary)deckSummary.textContent=`現有 Lesson ${state.lesson}：${vocabularyCount} 個生字、${grammarCount} 項文法。`;
  const omitted=state.direction==='zh-ja'?lessonItems.filter(item=>(state.type==='all'||item.type===state.type)&&!item.meaningZh?.trim()).length:0;
  $('#direction-note').hidden=!omitted;$('#direction-note').textContent=omitted?`${omitted} 項教材未提供中文意思，今次中文 → 日文模式暫不顯示。`:'';
  $('#mobile-direction-note').hidden=!omitted;$('#mobile-direction-note').textContent=$('#direction-note').textContent;
}

let progressSync;
let accountId;
function saveReviewProgress(keys){writeStorage(REVIEW_STORAGE_KEY,JSON.stringify(state.reviewProgress));progressSync?.queue(state.reviewProgress,keys);}
function setSyncedProgress(progress){const current=state.deck[state.index];state.reviewProgress=normalizeReviewProgress(progress);writeStorage(REVIEW_STORAGE_KEY,JSON.stringify(state.reviewProgress));if(state.scopeDeck.length){applyReviewFilter(current?reviewKeyFor(current):null);state.revealed=false;renderCard();}}
function renderAccount(user=null,status={state:'guest',message:'進度保存在此裝置'}){
  const guest=$('#account-guest-state'),signedIn=$('#account-user-state');
  guest.hidden=Boolean(user);signedIn.hidden=!user;
  if(user){$('#account-name').textContent=user.displayName||'Google 帳戶';$('#account-email').textContent=user.email||'';$('#sync-status').textContent=status.message;$('#sync-status').dataset.state=status.state;}
  if(accountId!==user?.uid){accountId=user?.uid;window.dispatchEvent(new Event('jp-study-account-changed'));}
}
function requestMigration({merge}){
  const dialog=$('#migration-dialog'),conflict=$('#migration-conflict');
  conflict.hidden=!merge.conflicts.length;conflict.textContent=merge.conflicts.length?`有 ${merge.conflicts.length} 張卡片的答題狀態沒有可比較的時間；合併時會保留此裝置目前的狀態。`:'';
  return new Promise(resolve=>{dialog.addEventListener('close',()=>resolve(dialog.returnValue||'later'),{once:true});dialog.showModal();});
}
function applyReviewFilter(currentId=null){
  state.deck=filterReviewDeck(state.scopeDeck,state.reviewProgress,state.reviewFilter);
  const currentIndex=currentId?state.deck.findIndex(item=>reviewKeyFor(item)===currentId):-1;
  state.index=currentIndex>=0?currentIndex:0;
}
function resetDeck(currentId){
  state.scopeDeck=sequenceForReviewMode(currentPool(),state.orderMode);
  applyReviewFilter(currentId);
  state.revealed=false;state.quickSeen=0;state.seenKeys.clear();
  updateViewHeading();
  updateCourseDetails();
  renderCard();
}

function renderCard(){
  clearPracticeGrammar($('#flashcard'));
  const total=state.deck.length;
  const counts=reviewCounts(state.scopeDeck,state.reviewProgress);
  renderReviewFilters(counts);
  $('#deck-total').textContent=`${total} 張`;
  $('#card-position').textContent=total?(state.index>=total?`已到本輪最後 · ${total} 張`:`第 ${state.index+1}／${total} 張`):'目前沒有卡片';
  $('#session-type').textContent=state.orderMode==='random'?'隨機溫習':'循序溫習';
  $('#progress-fill').style.width=`${total?Math.min(state.index/total*100,100):0}%`;
  $('#session-numbers').innerHTML=`<span><i class="number-dot good"></i><b>${state.quickSeen}</b> 已瀏覽</span><span>可直接按 → 換下一張</span>`;
  renderOrderModeToggle();
  $('#card-jump-row').hidden=!total;
  if(!total){
    const emptyMessage={incorrect:'目前沒有答錯的卡片。',correct:'目前沒有答對的卡片。',bookmarked:'目前沒有收藏的卡片。'}[state.reviewFilter]||'呢個卡組未有內容';
    $('#flashcard').className='flashcard finished';$('#flashcard').innerHTML=`<h2>${emptyMessage}</h2>${state.reviewFilter!=='all'?'<p>可返回全部卡片繼續溫習。</p>':''}`;
    $('#answer-actions').innerHTML=state.reviewFilter==='all'?'': '<button class="reveal-button" id="show-all-review-button">返回全部</button>';
    $('#show-all-review-button')?.addEventListener('click',()=>setReviewFilter('all'));
    return;
  }
  if(state.index>=total){renderFinished();return;}
  $('#card-jump').max=total;$('#card-jump').value=state.index+1;$('#card-total-label').textContent=`/ ${total}`;
  const item=state.deck[state.index];
  const japanese=japaneseFor(item),reverse=state.direction==='zh-ja';
  const schoolMeaning=item.meaningZh||'（學校教材未提供中文意思）';
  const frontText=reverse?schoolMeaning:japanese;
  const frontReading=!reverse&&item.type==='vocabulary'&&item.kanji?`<p class="answer-reading" lang="ja">${escapeHtml(item.kana)}</p>`:'';
  const frontLabel=reverse?'中文意思':item.type==='grammar'?'文法句型':item.kanji?'漢字表記':'平假名／片假名';
  $('#flashcard').className=`flashcard${item.type==='grammar'?' grammar-card':''}${state.revealed?' is-flipped':''}`;
  $('#flashcard').setAttribute('aria-label',state.revealed?'答案已顯示':'溫習卡，按下顯示答案');
  $('#flashcard').innerHTML=`<div class="card-inner"><section class="card-face card-front" aria-hidden="${state.revealed}" ${state.revealed?'inert':''}><div class="card-topline"><span class="type-badge">${escapeHtml(labelFor(item))}</span><span>${state.index+1} / ${total}</span></div>${speakerButton()}<div class="card-content"><p class="face-label">${frontLabel}</p><h2 lang="${reverse?'zh-HK':'ja'}">${escapeHtml(frontText)}</h2>${frontReading}<p class="flip-hint">↻ 點擊翻面查看答案</p></div></section><section class="card-face card-back" aria-hidden="${!state.revealed}" ${!state.revealed?'inert':''}><div class="card-topline"><span class="back-badge">答案與內容</span><span>${state.index+1} / ${total}</span></div>${speakerButton()}<div class="card-content">${answerBackHtml(item,japanese,reverse)}<p class="flip-hint">↻ 點擊返回題目</p></div></section></div>`;
  bindSpeakButtons(japanese);
  $('#view-study')?.addEventListener('click',event=>{event.stopPropagation();openStudyDetails(item);});
  renderAnswerActions(total);
}

function renderAnswerActions(total=state.deck.length){
  const item=state.deck[state.index],record=reviewRecordFor(state.reviewProgress,item);
  $('#answer-actions').innerHTML=`<button class="card-nav-button" id="previous-button" ${state.index===0?'disabled':''} aria-label="上一張" title="上一張">←<small>上一張</small></button><button class="review-mark-button incorrect ${record.status==='incorrect'?'selected':''}" id="mark-incorrect-button" aria-pressed="${record.status==='incorrect'}" aria-label="標記答錯" title="答錯（X）">✕<small>答錯</small></button><button class="review-mark-button bookmark ${record.bookmarked?'selected':''}" id="bookmark-button" aria-pressed="${Boolean(record.bookmarked)}" aria-label="${record.bookmarked?'取消收藏':'收藏'}" title="收藏（S）">${record.bookmarked?'★':'☆'}<small>收藏</small></button><button class="review-mark-button correct ${record.status==='correct'?'selected':''}" id="mark-correct-button" aria-pressed="${record.status==='correct'}" aria-label="標記答對" title="答對（C）">✓<small>答對</small></button><button class="card-nav-button" id="next-button" aria-label="${state.index===total-1?'完成今次溫習':'下一張'}" title="${state.index===total-1?'完成今次溫習':'下一張'}">→<small>${state.index===total-1?'完成':'下一張'}</small></button>`;
  $('#previous-button').addEventListener('click',previousQuickCard);
  $('#next-button').addEventListener('click',nextQuickCard);
  $('#mark-incorrect-button').addEventListener('click',()=>markCurrentCard('incorrect'));
  $('#mark-correct-button').addEventListener('click',()=>markCurrentCard('correct'));
  $('#bookmark-button').addEventListener('click',toggleCurrentBookmark);
  if(state.revealed&&item)updatePracticeGrammar($('#flashcard'),lessonKey(item),'.card-back [lang="ja"]',{
    toggleHost:$('#flashcard').parentElement,sourceId:item.id,kind:'flashcard'
  });
  else clearPracticeGrammar($('#flashcard'));
}

function renderReviewFilters(counts=reviewCounts(state.scopeDeck,state.reviewProgress)){
  const labels={all:'全部',incorrect:'答錯',correct:'答對',bookmarked:'收藏'};
  $('#review-filter-bar').innerHTML=Object.entries(labels).map(([filter,label])=>`<button type="button" class="review-filter ${state.reviewFilter===filter?'active':''}" data-review-filter="${filter}" aria-pressed="${state.reviewFilter===filter}"><span>${label}</span><b>${counts[filter]}</b></button>`).join('');
  $$('[data-review-filter]').forEach(button=>button.addEventListener('click',()=>setReviewFilter(button.dataset.reviewFilter)));
}
function setReviewFilter(filter){
  if(!['all','incorrect','correct','bookmarked'].includes(filter)||filter===state.reviewFilter)return;
  const current=state.deck[state.index];
  state.reviewFilter=filter;
  applyReviewFilter(current?reviewKeyFor(current):null);
  state.revealed=false;
  renderCard();
}

function renderOrderModeToggle(){
  $$('[data-order-mode]').forEach(button=>{
    const active=button.dataset.orderMode===state.orderMode;
    button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));
  });
}
function setOrderMode(mode){
  if(!['sequential','random'].includes(mode)||mode===state.orderMode)return;
  state.orderMode=mode;writeStorage('jp-study-card-order-mode',mode);
  state.scopeDeck=sequenceForReviewMode(currentPool(),mode);
  applyReviewFilter();
  state.index=0;state.revealed=false;state.quickSeen=0;state.seenKeys.clear();
  renderCard();
}
function markCurrentCard(status){
  const item=state.deck[state.index];if(!item)return;
  state.reviewProgress=setReviewStatus(state.reviewProgress,item,status);saveReviewProgress([reviewKeyFor(item)]);
  renderCard();
}
function toggleCurrentBookmark(){
  const item=state.deck[state.index];if(!item)return;
  state.reviewProgress=toggleReviewBookmark(state.reviewProgress,item);saveReviewProgress([reviewKeyFor(item)]);
  renderCard();
}
function reconcileDeckForNavigation(direction){
  const current=state.deck[state.index];
  if(!current)return false;
  const currentScopeIndex=state.scopeDeck.findIndex(item=>reviewKeyFor(item)===reviewKeyFor(current));
  const filtered=filterReviewDeck(state.scopeDeck,state.reviewProgress,state.reviewFilter);
  const target=direction>0
    ?filtered.findIndex(item=>state.scopeDeck.findIndex(scopeItem=>reviewKeyFor(scopeItem)===reviewKeyFor(item))>currentScopeIndex)
    :[...filtered].reverse().findIndex(item=>state.scopeDeck.findIndex(scopeItem=>reviewKeyFor(scopeItem)===reviewKeyFor(item))<currentScopeIndex);
  state.deck=filtered;
  if(target<0){
    if(direction<0&&filtered.length){state.index=0;return true;}
    state.index=filtered.length;return false;
  }
  state.index=direction>0?target:filtered.length-1-target;
  return true;
}
function previousQuickCard(){
  if(!state.deck.length||state.index===0&&state.reviewFilter==='all')return;
  const moved=reconcileDeckForNavigation(-1);if(!moved)return;
  state.revealed=false;renderCard();
}
function nextQuickCard(){
  if(!state.deck.length||state.index>=state.deck.length)return;
  const key=reviewKeyFor(state.deck[state.index]);
  if(!state.seenKeys.has(key)){state.seenKeys.add(key);incrementToday();}
  state.quickSeen=state.seenKeys.size;
  const moved=reconcileDeckForNavigation(1);if(!moved){renderCard();return;}
  state.revealed=false;renderCard();
}

function answerBackHtml(item,japanese,reverse){
  const reading=item.type==='vocabulary'&&item.kanji?`<p class="answer-reading" lang="ja">${escapeHtml(item.kana)}</p>`:'';
  const explanation=item.explanationZh||item.notes||'';
  const summary=item.supplementary?.contentSource==='ai_derived'?item.supplementary.meaningZh:'';
  const firstExample=cardExample(item);
  const category=item.type==='grammar'?'文法':item.category||'生字';
  const answerLabel=reverse?'日文答案':'中文意思';
  const schoolMeaning=item.meaningZh||'（學校教材未提供中文意思）';
  const questionText=reverse?schoolMeaning:japanese;
  const questionLanguage=reverse?'zh-HK':'ja';
  const questionReading=!reverse&&item.type==='vocabulary'&&item.kanji?`<p class="answer-reading" lang="ja">${escapeHtml(item.kana)}</p>`:'';
  const main=reverse
    ?`<p class="face-label">${answerLabel}</p><h2 lang="ja" class="back-main">${escapeHtml(japanese)}</h2>${reading}`
    :`<p class="face-label">${answerLabel}</p><h2 class="back-main" lang="zh-HK">${escapeHtml(schoolMeaning)}</h2><div class="back-term"><b lang="ja">${escapeHtml(japanese)}</b>${reading}</div>`;
  return `<div class="card-retained-block"><small>題目</small><h3 class="retained-main" lang="${questionLanguage}">${escapeHtml(questionText)}</h3>${questionReading}</div><div class="card-revealed-details"><small>答案與內容</small>${main}<span class="back-category">${escapeHtml(category)}</span>${explanation?`<p class="answer-explain">${escapeHtml(explanation)}</p>`:''}${summary?`<div class="answer-supplementary"><b>AI 補充摘要</b><p>${escapeHtml(summary)}</p></div>`:''}${firstExample?`<div class="answer-example"><span lang="ja">${escapeHtml(firstExample.ja)}</span><small>${escapeHtml(firstExample.zh)}</small></div>`:''}<button type="button" id="view-study" class="study-detail-button">查看完整教材</button></div>`;
}

function speakerButton(){return '<button class="speak-button" data-speak type="button" aria-label="播放日文發音" title="播放日文發音"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zm-2.5-8.7v2.06a7 7 0 0 1 0 13.28v2.06a9 9 0 0 0 0-17.4z"/></svg></button>';}
function bindSpeakButtons(text){$$('#flashcard [data-speak]').forEach(button=>button.addEventListener('click',event=>{event.stopPropagation();speakJapanese(text);}));}
function speakJapanese(text){
  if(!('speechSynthesis'in window)||!('SpeechSynthesisUtterance'in window)){showToast('呢個瀏覽器未支援日文語音。');return false;}
  // On supported iOS versions, playback prevents a pronunciation request from
  // being routed through the silent/ambient audio session. Reapply at start in
  // case the speech engine has changed the session while a prior request ended.
  configureJapanesePlaybackAudioSession();
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang='ja-JP';
  utterance.rate=.86;
  utterance.onstart=()=>configureJapanesePlaybackAudioSession();
  const voice=window.speechSynthesis.getVoices().find(item=>item.lang.toLowerCase().startsWith('ja'));
  if(voice)utterance.voice=voice;
  utterance.onerror=event=>{
    if(!['canceled','interrupted'].includes(event.error))showToast('未能朗讀，請檢查裝置有冇安裝日文語音。');
  };
  try{window.speechSynthesis.speak(utterance);}
  catch{showToast('未能啟動日文語音，請檢查裝置設定。');return false;}
  return true;
}
function updateCardFaces(){for(const face of $$('.card-face')){const hidden=face.classList.contains('card-front')?state.revealed:!state.revealed;face.inert=hidden;face.setAttribute('aria-hidden',String(hidden));}}
function revealCard(){if(state.revealed||state.index>=state.deck.length)return;state.revealed=true;$('#flashcard').classList.add('is-flipped');$('#flashcard').setAttribute('aria-label','答案已顯示');updateCardFaces();renderAnswerActions();}
function hideAnswer(){if(!state.revealed)return;state.revealed=false;$('#flashcard').classList.remove('is-flipped');$('#flashcard').setAttribute('aria-label','溫習卡，按下顯示答案');updateCardFaces();renderAnswerActions();}
function renderFinished(){
  $('#progress-fill').style.width='100%';$('#flashcard').className='flashcard finished';
  $('#card-jump-row').hidden=true;
  $('#flashcard').innerHTML=`<div class="finished-mark">✓</div><p class="eyebrow">SESSION COMPLETE</p><h2>已到本輪最後。</h2><p>今次已瀏覽 ${state.quickSeen} 張卡片。</p>`;
  $('#flashcard').setAttribute('aria-label','已到本輪最後');
  $('#answer-actions').innerHTML='<button class="reveal-button" id="restart-button">再溫一次</button>';
  $('#restart-button').addEventListener('click',()=>resetDeck());
}

function localDateKey(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
function todayCounts(){const saved=readJsonStorage('jp-study-today',{});return saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{};}
function todayCount(saved,key){return Number.isSafeInteger(saved[key])&&saved[key]>=0?saved[key]:0;}
function incrementToday(){const key=localDateKey(),saved=todayCounts();saved[key]=todayCount(saved,key)+1;writeStorage('jp-study-today',JSON.stringify(saved));updateToday();}
function updateToday(){$('#today-count').textContent=`${todayCount(todayCounts(),localDateKey())} 張`;}
function normalizeSearch(value){return String(value??'').normalize('NFKC').replace(/\s+/g,'').toLocaleLowerCase();}
function searchableText(item){return normalizeSearch(studySearchText(item));}

function sortedUnique(values){return [...new Set(values)].sort((a,b)=>String(a).localeCompare(String(b),undefined,{numeric:true}));}
function readStorage(key){try{return localStorage.getItem(key);}catch{return null;}}
function writeStorage(key,value){try{localStorage.setItem(key,value);return true;}catch{showToast('無法保存本機紀錄，請檢查瀏覽器儲存空間或私隱設定。');return false;}}
function readJsonStorage(key,fallback){try{return JSON.parse(readStorage(key)||'null')??fallback;}catch{return fallback;}}
function initialiseFilters(){
  $('#deck-type').value=state.type;$('#card-direction').value=state.direction;
  const years=sortedUnique(state.all.map(item=>item.schoolYear));
  const savedYear=Number(readStorage('jp-study-deck-year'));
  state.year=years.includes(savedYear)?savedYear:years[0];
  populateYearSelect(years);
  populateLessonSelect(Number(readStorage('jp-study-deck-lesson')));
  const stored=readJsonStorage('jp-study-library-filters',{}),saved=stored&&typeof stored==='object'?stored:{};
  const valid={years:new Set(years.map(String)),lessons:new Set(sortedUnique(state.all.map(item=>item.lesson)).map(String)),types:new Set(['vocabulary','grammar','reference'])};
  state.library.query=typeof saved.query==='string'?saved.query:'';
  for(const key of ['years','lessons','types'])state.library[key]=Array.isArray(saved[key])?saved[key].map(String).filter(value=>valid[key].has(value)):[];
  $('#search-input').value=state.library.query;
  populateLibraryFilter('years',years.map(value=>({value:String(value),label:`第 ${value} 學年`})));
  refreshLibraryLessonFilter();
  populateLibraryFilter('types',[{value:'vocabulary',label:'生字 Vocabulary'},{value:'grammar',label:'文法 Grammar'},{value:'reference',label:'學校補充資料'}].filter(option=>valid.types.has(option.value)));
  updateLibraryFilterControls();
  saveLibraryFilters();
}
function populateYearSelect(years){$('#year-select').innerHTML=years.map(year=>`<option value="${year}">第 ${year} 學年</option>`).join('');$('#year-select').value=String(state.year);}
function populateLessonSelect(preferred){
  const entries=orderCurriculumLessons(state.lessons.filter(item=>item.schoolYear===state.year),state.year)
    .filter(meta=>state.all.some(item=>item.schoolYear===meta.schoolYear&&item.book===meta.book&&item.lesson===meta.lesson))
    .map(meta=>({lesson:meta.lesson,meta}));
  const lessons=entries.map(entry=>entry.lesson);
  state.lesson=lessons.includes(preferred)?preferred:lessons[0];
  const groups=entries.reduce((result,entry)=>{const book=entry.meta?.book||'教材';if(!result.has(book))result.set(book,[]);result.get(book).push(entry);return result;},new Map());
  const option=entry=>`<option value="${entry.lesson}">${compactLessonLayout.matches?`第 ${entry.lesson} 課`:`${escapeHtml(entry.meta?.book||'')} · 第 ${entry.lesson} 課`}</option>`;
  $('#lesson-select').innerHTML=groups.size>1?[...groups].map(([book,items])=>`<optgroup label="${escapeHtml(book)}">${items.map(option).join('')}</optgroup>`).join(''):entries.map(option).join('');
  $('#lesson-select').value=String(state.lesson);
  updateLessonBookContext();
  writeStorage('jp-study-deck-year',String(state.year));writeStorage('jp-study-deck-lesson',String(state.lesson));
}
function updateLessonBookContext(){
  const meta=selectedLessonMeta(),book=meta?.book||'';
  const context=$('#lesson-book-context'),select=$('#lesson-select');
  if(context){context.textContent=book;context.hidden=!compactLessonLayout.matches;}
  if(select)select.setAttribute('aria-label',book?`選擇課堂：${book}`:'選擇課堂');
}
function populateLibraryFilter(key,options){
  const container=$(`[data-library-filter="${key}"] .filter-options`);
  container.innerHTML=options.map(option=>`<label><input type="checkbox" value="${escapeHtml(option.value)}" ${state.library[key].includes(option.value)?'checked':''}><span>${escapeHtml(option.label)}</span></label>`).join('');
}
function refreshLibraryLessonFilter(){
  const available=sortedUnique(state.all.filter(item=>!state.library.years.length||state.library.years.includes(String(item.schoolYear))).map(item=>item.lesson));
  const valid=new Set(available.map(String));
  state.library.lessons=state.library.lessons.filter(value=>valid.has(value));
  populateLibraryFilter('lessons',available.map(value=>({value:String(value),label:`第 ${value} 課`})));
}
function saveLibraryFilters(){writeStorage('jp-study-library-filters',JSON.stringify(state.library));}
function updateLibraryFilterControls(){
  for(const key of ['years','lessons','types']){
    const root=$(`[data-library-filter="${key}"]`),count=state.library[key].length,badge=root.querySelector('b');
    const trigger=root.querySelector('.filter-trigger'),label=trigger.querySelector('span').textContent;
    badge.textContent=String(count);badge.hidden=!count;trigger.classList.toggle('active',Boolean(count));trigger.setAttribute('aria-label',count?`${label}，已選 ${count} 項`: `${label}，全部`);
  }
  $('#clear-filters').hidden=!state.library.query&&!['years','lessons','types'].some(key=>state.library[key].length);
}
function closeFilterMenus(except=null){$$('.library-filter').forEach(root=>{if(root===except)return;root.querySelector('.filter-menu').hidden=true;root.querySelector('.filter-trigger').setAttribute('aria-expanded','false');});}
function clearLibraryFilter(key){state.library[key]=[];$(`[data-library-filter="${key}"]`).querySelectorAll('input').forEach(input=>input.checked=false);if(key==='years')refreshLibraryLessonFilter();updateLibraryFilterControls();saveLibraryFilters();renderLibrary();}
const lookup = createGrammarLookup($('#grammar-lookup'), () => {
  const order = new Map(state.lessons.map((lesson,i) => [lessonKey(lesson), i]));
  return [...state.all.filter(item => item.type === 'grammar'), ...state.references]
    .sort((a,b) => order.get(lessonKey(a)) - order.get(lessonKey(b)));
});
let libraryLimit=60;
let libraryHistoryTimer;
function libraryOpenDetails(){
  return $$('#library-grid .library-card').flatMap(card=>[...card.querySelectorAll('details')].flatMap((node,index)=>
    node.open?[[card.dataset.itemId,index]]:[]));
}
function applyLibraryDetails(open){
  const indexesByItem=new Map();
  for(const [id,index] of open){
    if(!indexesByItem.has(id))indexesByItem.set(id,[]);
    indexesByItem.get(id).push(index);
  }
  $$('#library-grid .library-card').forEach(card=>{
    const details=card.querySelectorAll('details');
    for(const index of indexesByItem.get(card.dataset.itemId)||[])if(details[index])details[index].open=true;
  });
}
function saveLibraryPosition(focusedItem){
  if(state.view!=='library'||parseCourseRoute(location.hash).view!=='library')return;
  if(!$('#grammar-lookup').hidden) return lookup.save();
  saveNavigation('library',{
    filters:state.library,limit:libraryLimit,open:libraryOpenDetails(),scroll:window.scrollY,focusedItem
  });
}
function scheduleLibraryPosition(){
  if(state.view!=='library'||!$('#grammar-lookup').hidden)return;
  clearTimeout(libraryHistoryTimer);
  const url=location.href;
  libraryHistoryTimer=setTimeout(()=>{
    if(location.href===url)saveLibraryPosition(document.activeElement?.dataset.librarySource);
  },150);
}
$('#library-grid').addEventListener('click',event=>{
  const source=event.target.closest('[data-library-source]');
  if(source&&event.button===0&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
    saveLibraryPosition(source.dataset.librarySource);
  }
});
$('#library-grid').addEventListener('toggle',scheduleLibraryPosition,true);
window.addEventListener('scroll',scheduleLibraryPosition,{passive:true});
function restoreLibraryNavigation(route,position){
  const grammar = route.tab === 'grammar';
  const wasGrammar = !$('#grammar-lookup').hidden;
  $('#library-materials').hidden = grammar;
  $('#grammar-lookup').hidden = !grammar;
  $('#library-view').setAttribute('aria-labelledby',grammar ? 'grammar-title' : 'library-title');
  $$('#library-view [data-sub-view]').forEach(button => {
    const active = button.dataset.subView === (grammar ? 'grammar' : 'library');
    button.classList.toggle('active', active);
    if(active) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  });
  if(grammar){
    $('.crumb b').textContent='文法速查';
    return lookup.restore(position);
  }
  if(wasGrammar && !position) requestAnimationFrame(()=>window.scrollTo(0,0));
  if(position?.filters){
    state.library=position.filters;
    $('#search-input').value=state.library.query;
    refreshLibraryLessonFilter();
    for(const key of ['years','lessons','types']){
      $$('[data-library-filter="'+key+'"] input').forEach(input=>input.checked=state.library[key].includes(input.value));
    }
    updateLibraryFilterControls();
    saveLibraryFilters();
    renderLibrary(false,position);
    const url=location.href;
    requestAnimationFrame(()=>{
      if(url!==location.href)return;
      $$('#library-grid [data-library-source]').find(link=>link.dataset.librarySource===position.focusedItem)?.focus({preventScroll:true});
      window.scrollTo(0,position.scroll);
    });
  }else{
    renderLibrary(false,{limit:libraryLimit,open:libraryOpenDetails()});
    if(route.focusSearch)requestAnimationFrame(()=>{
      if(state.view==='library')$('#search-input').focus();
    });
  }
}
function renderLibrary(more=false,position=null){
  renderActiveFilters();
  const open=position?.open||(more?libraryOpenDetails():[]);
  libraryLimit=position?.limit||(more?libraryLimit+60:60);
  const query=normalizeSearch(state.library.query.trim());
  const archive=[...state.all,...state.references];
  const items=archive.filter(item=>(!state.library.years.length||state.library.years.includes(String(item.schoolYear)))&&(!state.library.lessons.length||state.library.lessons.includes(String(item.lesson)))&&(!state.library.types.length||state.library.types.includes(item.type))&&(!query||searchableText(item).includes(query)));
  $('#result-count').textContent=`${items.length} 項內容`;
  const activeCount=['years','lessons','types'].filter(key=>state.library[key].length).length+(query?1:0);$('.result-summary span').textContent=activeCount?`已套用 ${activeCount} 組條件`:`全部 ${archive.length} 項內容`;
  $('#library-grid').innerHTML=items.length?items.slice(0,libraryLimit).map(item=>{const japanese=japaneseFor(item);return `<article class="library-card" data-item-id="${escapeHtml(item.id)}" data-grammar-source-id="${escapeHtml(item.id)}" data-grammar-lesson-key="${lessonKey(item)}"><div class="library-card-top"><span class="type-badge">${escapeHtml(labelFor(item))}</span><button class="library-speak" data-library-speak="${escapeHtml(item.id)}" aria-label="播放 ${escapeHtml(japanese)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zm-2.5-8.7v2.06a7 7 0 0 1 0 13.28v2.06a9 9 0 0 0 0-17.4z"/></svg></button><span>${escapeHtml(item.book)} · Year ${item.schoolYear} · Lesson ${String(item.lesson).padStart(2,'0')}</span></div><h2 lang="ja">${escapeHtml(japanese)}</h2>${item.kanji?`<div class="library-reading" lang="ja">${escapeHtml(item.kana)}</div>`:''}${item.meaningZh?`<div class="library-meaning">${escapeHtml(item.meaningZh)}</div>`:''}${item.explanationZh?`<p class="library-explain">${escapeHtml(item.explanationZh)}</p>`:''}${studyDetailsHtml(item)}<a class="library-source" data-library-source="${escapeHtml(item.id)}" href="${materialUrl(item)}">回原課 <span aria-hidden="true">→</span></a></article>`;}).join(''):'<div class="empty-state"><b>搵唔到相符內容</b><br>試吓其他日文、假名、中文關鍵字或者篩選條件。</div>';
  applyLibraryDetails(open);
  if(items.length>libraryLimit){$('#library-grid').insertAdjacentHTML('beforeend',`<button type="button" class="library-more" id="library-more">顯示更多（已顯示 ${Math.min(libraryLimit,items.length)} / ${items.length}）</button>`);$('#library-more').addEventListener('click',()=>renderLibrary(true));}
  updatePracticeGrammar($('#library-grid'),null,'.library-card [lang="ja"]',{
    keyFor:el=>el.closest('[data-grammar-lesson-key]')?.dataset.grammarLessonKey
  });
  $$('[data-library-speak]').forEach(button=>button.addEventListener('click',()=>{const item=archive.find(entry=>entry.id===button.dataset.librarySpeak);if(item)speakJapanese(japaneseFor(item));}));
  if(!position)scheduleLibraryPosition();
}

const viewScroll={review:0,library:0,conjugation:0};
function updateViewHeading(lesson){
  $('.crumb span').textContent=lesson?`第 ${lesson.schoolYear} 學年`:'教材';
  $('.crumb b').textContent=lesson?`${lesson.book} 第 ${lesson.lesson} 課`
    :({library:'資料庫',conjugation:'詞形',courses:'課程目錄',lesson:'課堂學習',review:'溫習卡',remedial:'五題補弱'})[state.view];
  $('#active-course-context').hidden=!lesson;
  if(!lesson)return;
  const lessonItems=state.all.filter(item=>item.schoolYear===lesson.schoolYear&&item.book===lesson.book&&item.lesson===lesson.lesson);
  const vocabularyCount=lessonItems.filter(item=>item.type==='vocabulary').length;
  const grammarCount=lessonItems.length-vocabularyCount;
  $('#course-year').textContent=`第 ${lesson.schoolYear} 學年`;
  $('#course-book').textContent=lesson.book;
  $('#course-lesson').textContent=`第 ${lesson.lesson} 課`;
  $('#course-inventory').textContent=`${vocabularyCount} 個生字 · ${grammarCount} 項文法`;
}
async function switchView(view,{route=true,lesson,preserveScroll=false}={}){
  if(!['review','library','conjugation','courses','lesson','remedial'].includes(view))return;
  if(route&&location.hash!==`#/${view}`&&view!=='lesson'){
    saveLibraryPosition();
    location.hash=`/${view}`;
  }
  const previous=state.view;
  if(previous!==view&&Object.hasOwn(viewScroll,previous))viewScroll[previous]=window.scrollY;
  state.view=view;$$('.view').forEach(panel=>panel.classList.toggle('active',panel.id===`${view}-view`));
  const activeNav=view==='lesson'?'courses':view==='remedial'?'review':view==='conjugation'?'library':view;
  $$('.nav-item').forEach(item=>{
    const active=item.dataset.view===activeNav;
    item.classList.toggle('active',active);
    if(active)item.setAttribute('aria-current',view==='lesson'?'location':'page');
    else item.removeAttribute('aria-current');
  });
  updateViewHeading(view==='review'?selectedLessonMeta():lesson);
  if(view==='library'&&!libraryRendered&&state.all.length){renderLibrary();libraryRendered=true;}
  if(view==='conjugation'){
    const section = parseCourseRoute(location.hash).section;
    if(section) conjugationState.section = section;
    await loadConjugation();
    if(section) renderConjugation();
  }
  if(!preserveScroll){
    if(!Object.hasOwn(viewScroll,view))window.scrollTo(0,0);
    else if(previous!==view&&state.view===view)requestAnimationFrame(()=>{if(state.view===view){window.scrollTo(0,viewScroll[view]);if(view==='conjugation')revealSelectedForm();}});
  }
}

const conjugationState={forms:[],verbs:[],keigo:null,quick:null,plain:null,derived:null,quickVerb:'待ちます',plainType:'verb',formId:'dictionary',section:'basic',group:'ALL',query:'',revealed:false,loaded:false};
async function loadConjugation(){
  if(conjugationState.loaded)return;
  try{
    const [forms,verbs,keigo,quick,plain,derived]=await Promise.all(['./data/conjugation/forms.json','./data/conjugation/verbs.json','./data/conjugation/keigo.json','./data/conjugation/quick-reference.json','./data/conjugation/plain-forms.json','./data/conjugation/derived-forms.json'].map(async path=>{const r=await fetch(path,{cache:'no-cache'});if(!r.ok)throw new Error(path);return r.json();}));
    conjugationState.forms=forms;conjugationState.verbs=verbs;conjugationState.keigo=keigo;conjugationState.quick=quick;conjugationState.plain=plain;conjugationState.derived=derived;conjugationState.loaded=true;renderConjugation();
  }catch(error){$('#conjugation-rule-card').textContent='詞形資料暫時載入唔到。';console.error(error);}
}
function selectedConjugation(){return conjugationState.forms.find(form=>form.id===conjugationState.formId);}
function renderConjugation(){
  const form=selectedConjugation();if(!form)return;
  $('#conjugation-basic').hidden=conjugationState.section!=='basic';$('#conjugation-reference').hidden=conjugationState.section==='basic';$('#derived-forms-reference').hidden=conjugationState.section!=='basic';$$('[data-conjugation-section]').forEach(button=>button.classList.toggle('active',button.dataset.conjugationSection===conjugationState.section));
  if(conjugationState.section!=='basic'){renderConjugationReference();return;}
  $('#conjugation-selector').innerHTML=conjugationState.forms.map(item=>`<button class="${item.id===form.id?'active':''}" data-conjugation-form="${item.id}"><b lang="ja">${item.japaneseName}</b><small>第${item.lesson}課</small></button>`).join('');
  $('#conjugation-rule-card').innerHTML=`<div><p class="eyebrow">大家的日本語${form.course?` ${form.course}`:''} · 第${form.lesson}課</p><h2 lang="ja">${form.japaneseName}</h2><p>${form.description}</p></div><div class="conjugation-rules">${form.rules.map(rule=>`<section><b>${rule[0]}</b><span>${rule[1]}</span><em lang="ja">${rule[2]}</em></section>`).join('')}</div>${form.relatedNote?`<p class="related-note">${form.relatedNote}</p>`:''}<small class="source-note">來源：${form.sourceFile}</small>`;
  $('#conjugation-answer-toggle').textContent=conjugationState.revealed?'🙈 隱藏答案':'👀 顯示答案';
  const query=normalizeSearch(conjugationState.query);
  const verbs=conjugationState.verbs.filter(verb=>{const values=[...verb.masu,...Object.values(verb.forms).flat(),verb.meaning,verb.group].join(' ');return (conjugationState.group==='ALL'||verb.group===conjugationState.group)&&(!query||normalizeSearch(values).includes(query));});
  $('#conjugation-summary').textContent=`${verbs.length} 個例子 · ${conjugationState.revealed?'答案已顯示':'先諗答案，再揭曉'}`;
  $('#conjugation-list').innerHTML=verbs.length?verbs.map(verb=>{const answer=verb.forms[form.id],negative=verb.forms.conditionalNegative;const result=form.id==='conditional'?`<div class="conjugation-answer ${conjugationState.revealed?'revealed':''}"><small>肯定</small><h2 lang="ja">${conjugationState.revealed?answer[0]:'？'}</h2><p lang="ja">${conjugationState.revealed?answer[1]:'答えを隠しています'}</p></div><div class="conjugation-answer ${conjugationState.revealed?'revealed':''}"><small>否定</small><h2 lang="ja">${conjugationState.revealed?negative[0]:'？'}</h2><p lang="ja">${conjugationState.revealed?negative[1]:'答えを隠しています'}</p></div>`:`<div class="conjugation-answer ${conjugationState.revealed?'revealed':''}"><h2 lang="ja">${conjugationState.revealed?answer[0]:'？'}</h2><p lang="ja">${conjugationState.revealed?answer[1]:'答えを隠しています'}</p></div>`;return `<article class="conjugation-verb ${form.id==='conditional'?'conditional-verb':''}"><div><span class="type-badge">${verb.group}組</span><h2 lang="ja">${verb.masu[0]}</h2><p lang="ja">${verb.masu[1]}</p><small>${verb.meaning}</small></div><div class="conjugation-arrow">→</div><div class="conjugation-results">${result}</div></article>`;}).join(''):'<div class="empty-state"><b>搵唔到相符動詞</b><br>試吓日文、假名、ます形、辭書形或英文意思。</div>';
  renderDerivedForms();
  requestAnimationFrame(revealSelectedForm);
  $$('[data-conjugation-form]').forEach(button=>button.addEventListener('click',()=>{conjugationState.formId=button.dataset.conjugationForm;renderConjugation();}));
}
function politeForms(verb){const [kanji,kana]=verb.masu;return {present:[kanji,kana],past:[kanji.replace('ます','ました'),kana.replace('ます','ました')],negative:[kanji.replace('ます','ません'),kana.replace('ます','ません')],negativePast:[kanji.replace('ます','ませんでした'),kana.replace('ます','ませんでした')]};}
function renderConjugationReference(){
  const root=$('#conjugation-reference');
  if(conjugationState.section==='plain'){renderPlainReference(root);return;}
  if(conjugationState.section==='quick'){renderQuickReference(root);return;}
  const renderKeigo=(type,label,description)=>{const data=conjugationState.keigo[type];return `<section class="keigo-group"><div class="keigo-heading"><p class="eyebrow">ADVANCED REFERENCE · 大家的日本語${data.course?` ${data.course}`:''} · 第${data.lesson}課</p><h2>${label}</h2><p>${description}</p></div><div class="keigo-cards">${data.cards.map(card=>`<article><h3>${card.title}</h3><p class="keigo-pattern" lang="ja">${card.pattern}</p><p>${card.note}</p><ul>${card.examples.map(example=>`<li lang="ja">${example}</li>`).join('')}</ul></article>`).join('')}</div><small class="source-note">來源：${data.sourceFile}</small></section>`;};root.innerHTML=renderKeigo('honorific','尊敬語','動作の主体に敬意を表す表現。')+renderKeigo('intermediateHonorific','中級Ⅰ・第9課','～している・状態などに使う尊他敬語。')+renderKeigo('humble','謙譲語','自分の動作をへりくだって表す表現。');
}
function renderDerivedForms(){const data=conjugationState.derived.zuni;$('#derived-forms-reference').innerHTML=`<div class="derived-heading"><p class="eyebrow">ADVANCED DERIVED FORMS · 大家的日本語 中級Ⅰ · 第${data.lesson}課</p><h2>派生形</h2><p>${data.description}</p></div><article class="derived-card"><h3 lang="ja">${data.title}</h3><p>${data.steps.join(' → ')}</p><div class="derived-rows">${data.examples.map(([base,zu,zuni])=>`<div><span lang="ja">${base}</span><strong lang="ja">${zu}</strong><strong lang="ja">${zuni}</strong></div>`).join('')}</div><p class="derived-exception" lang="ja"><b>例外：</b>${data.exception}</p><small class="source-note">來源：${data.sourceFile}</small></article>`;}
function renderPlainReference(root){
  const type=conjugationState.plainType,data=conjugationState.plain[type];
  const values=type==='verb'?(()=>{const verb=conjugationState.verbs.find(item=>item.id===data.verbId),polite=politeForms(verb),forms=verb.forms;return {politePresentAffirmative:polite.present[0],plainPresentAffirmative:forms.dictionary[0],politePresentNegative:polite.negative[0],plainPresentNegative:forms.nai[0],politePastAffirmative:polite.past[0],plainPastAffirmative:forms.ta[0],politePastNegative:polite.negativePast[0],plainPastNegative:forms.nakatta[0]};})():data;
  const cells=[['肯定','非過去','politePresentAffirmative','plainPresentAffirmative'],['肯定','過去','politePastAffirmative','plainPastAffirmative'],['否定','非過去','politePresentNegative','plainPresentNegative'],['否定','過去','politePastNegative','plainPastNegative']];
  root.innerHTML=`<article class="plain-card"><p class="eyebrow">大家的日本語 · 第${data.lesson}課</p><h2>普通形整理</h2><p>品詞ごとに、非過去／過去・肯定／否定の四つで整理します。</p><div class="plain-type-selector" role="tablist" aria-label="品詞を選ぶ">${Object.entries(conjugationState.plain).map(([id,item])=>`<button class="${id===type?'active':''}" data-plain-type="${id}">${item.label}</button>`).join('')}</div><div class="plain-grid"><div></div><b>非過去</b><b>過去</b><b>肯定</b>${cells.slice(0,2).map(([, ,polite,plain])=>`<section><small>丁寧形</small><strong lang="ja">${values[polite]}</strong><small>普通形</small><strong lang="ja">${values[plain]}</strong></section>`).join('')}<b>否定</b>${cells.slice(2).map(([, ,polite,plain])=>`<section><small>丁寧形</small><strong lang="ja">${values[polite]}</strong><small>普通形</small><strong lang="ja">${values[plain]}</strong></section>`).join('')}</div><p class="plain-summary">${data.summary}</p><small class="source-note">來源：${data.sourceFile}</small></article>`;
  $$('[data-plain-type]').forEach(button=>button.addEventListener('click',()=>{conjugationState.plainType=button.dataset.plainType;renderPlainReference(root);}));
}
function renderQuickReference(root){
  const groupI=conjugationState.quick.groupI, eat=conjugationState.verbs.find(item=>item.id==='eat'), come=conjugationState.verbs.find(item=>item.id==='come'), doVerb=conjugationState.verbs.find(item=>item.id==='do');
  const iRows=[['あ段',[['ない形','nai'],['なかった形','nakatta'],['受身形','passive'],['使役形','causative']]],['い段',[['ます形','masu']]],['う段',[['辞書形','dictionary'],['禁止形','prohibitive']]],['え段',[['可能形','potential'],['条件形','conditional'],['命令形','imperative']]],['お段',[['意向形','volitional']]],['音便',[['て形','te'],['た形','ta']]]];
  const iValue=(verb,key)=>key==='masu'?verb.masu:(key==='passive'||key==='causative'?`${verb.forms[key+'Polite']}／${verb.forms[key]}`:verb.forms[key]);
  const selected=groupI.find(verb=>verb.masu===conjugationState.quickVerb)||groupI[0];
  const desktopTable=`<div class="quick-table quick-desktop-table"><div class="quick-table-head"><span></span>${groupI.map(v=>`<b lang="ja">${v.masu}</b>`).join('')}</div>${iRows.map(([row,forms])=>`<div class="quick-row"><h3>${row}</h3>${groupI.map(v=>`<div>${forms.map(([label,key])=>`<small>${label}</small><strong lang="ja">${iValue(v,key)}</strong>`).join('')}</div>`).join('')}</div>`).join('')}</div>`;
  const mobileTable=`<div class="quick-mobile-reference"><div class="quick-verb-selector" role="tablist" aria-label="I組代表動詞">${groupI.map(verb=>`<button class="${verb===selected?'active':''}" data-quick-verb="${verb.masu}" lang="ja">${verb.masu}</button>`).join('')}</div><h3 class="quick-selected-verb" lang="ja">${selected.masu}</h3><div class="quick-mobile-rows">${iRows.map(([row,forms])=>`<section class="quick-vowel-section"><h3>${row}</h3>${forms.map(([label,key])=>`<div class="quick-form-line"><small>${label}</small><strong lang="ja">${iValue(selected,key)}</strong></div>`).join('')}</section>`).join('')}</div></div>`;
  const iTable=`<section class="quick-card"><div class="quick-heading"><p class="eyebrow">I組 · 五段動詞</p><h2>あ・い・う・え・お段 ＋ 音便</h2><p>五つの代表動詞で、ます形からの動きを一目で確認。</p></div>${desktopTable}${mobileTable}<small class="source-note">大家的日本語 · 第14／17／18／19／35／48課</small></section>`;
  const sound=`<section class="quick-card sound-card"><p class="eyebrow">音便 · 第14課／第19課</p><h2>て形・た形の音の変化</h2><div class="sound-grid"><article><b>促音便</b><p>ち／り／い → って／った</p><strong>待って・待った<br>帰って・帰った</strong></article><article><b>鼻音便</b><p>び／み／に → んで／んだ</p><strong>遊んで・遊んだ<br>読んで・読んだ<br>死んで・死んだ</strong></article><article><b>イ音便</b><p>き → いて／いた<br>ぎ → いで／いだ</p><strong>書いて・書いた<br>泳いで・泳いだ</strong></article><article><b>し</b><p>し → して／した</p><strong>話して・話した</strong></article></div><p class="voiced-note">鼻音便・ぎの形では、て → で、た → だ。</p><p class="exception-note"><b>例外：</b>行きます → 行って／行った</p></section>`;
  const compact=(title,verb,labels)=>`<section class="quick-card compact-reference"><p class="eyebrow">${title}</p><h2 lang="ja">${verb.masu[0]}</h2><div>${labels.map(([label,key])=>{const value=key==='masu'?verb.masu:verb.forms[key];return `<span><small>${label}</small><strong lang="ja">${value[0]}</strong>${value[0]!==value[1]?`<em lang="ja">${value[1]}</em>`:''}</span>`;}).join('')}</div></section>`;
  const major=[['ます形','masu'],['辞書形','dictionary'],['ない形','nai'],['なかった形','nakatta'],['て形','te'],['た形','ta'],['可能形','potential'],['条件形','conditional'],['命令形','imperative'],['意向形','volitional'],['受身形','passive'],['使役形','causative'],['禁止形','prohibitive']];
  const irregular=[['辞書形','dictionary'],['ない形','nai'],['なかった形','nakatta'],['て形','te'],['た形','ta'],['可能形','potential'],['条件形','conditional'],['条件形（否定）','conditionalNegative'],['命令形','imperative'],['意向形','volitional'],['受身形','passive'],['使役形','causative']];
  root.innerHTML=`<div class="quick-reference"><div class="quick-intro"><p class="eyebrow">QUICK REFERENCE</p><h2>速查表</h2><p>基本詞形を横断して見る、活用の地図。</p></div>${iTable}${sound}<section class="quick-card exception-card"><b>あります（有）</b><span>ない形 → <strong lang="ja">ない</strong></span><span>なかった形 → <strong lang="ja">なかった</strong></span><small>第17課のない形の特別な扱い。</small></section>${compact('II組 · 一段動詞',eat,major)}<section class="irregular-reference">${compact('III組 · 不規則動詞',come,irregular)}${compact('III組 · 不規則動詞',doVerb,irregular)}</section></div>`;
  $$('[data-quick-verb]').forEach(button=>button.addEventListener('click',()=>{conjugationState.quickVerb=button.dataset.quickVerb;renderQuickReference(root);}));
}
$('#conjugation-search').addEventListener('input',event=>{conjugationState.query=event.target.value;renderConjugation();});
$$('[data-conjugation-group]').forEach(button=>button.addEventListener('click',()=>{conjugationState.group=button.dataset.conjugationGroup;$$('[data-conjugation-group]').forEach(item=>item.classList.toggle('active',item===button));renderConjugation();}));
$('#conjugation-answer-toggle').addEventListener('click',()=>{conjugationState.revealed=!conjugationState.revealed;renderConjugation();});
$$('[data-conjugation-section]').forEach(button=>button.addEventListener('click',()=>{conjugationState.section=button.dataset.conjugationSection;renderConjugation();}));
function showToast(message){const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove('show'),1800);}
function applyTheme(theme){document.documentElement.dataset.theme=theme;writeStorage('jp-study-theme',theme);const dark=theme==='dark';$('#theme-icon').textContent=dark?'☀':'☾';$('#theme-toggle').setAttribute('aria-label',dark?'切換至日間模式':'切換至夜間模式');document.querySelector('meta[name="theme-color"]').content=dark?'#11161f':'#faf8f4';}

$$('.nav-item').forEach(item=>item.addEventListener('click',()=>switchView(item.dataset.view)));
document.addEventListener('click',event=>{
  const sub=event.target.closest?.('[data-sub-view]');
  if(sub?.dataset.subView==='grammar'){
    saveLibraryPosition();
    location.hash='/library?tab=grammar';
  }else if(sub)switchView(sub.dataset.subView);
});
const toolsDialog=$('#tools-dialog');
document.addEventListener('click',event=>{
  if(!event.target.closest?.('#tools-button,[data-intermediate-tools]')||toolsDialog.open)return;
  toolsDialog.showModal();
  window.dispatchEvent(new Event('jp-study-tools-opened'));
});
// The install instructions use their own modal outside the native tools dialog.
$('#install-app-button').addEventListener('click',()=>toolsDialog.close());
$('#theme-toggle').addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
$('#google-login-button').addEventListener('click',async()=>{
  const button=$('#google-login-button');button.disabled=true;
  try{await progressSync?.login();}catch(error){showToast(error.message||'Google 登入失敗，請稍後再試。');}finally{button.disabled=false;}
});
$('#sync-now-button').addEventListener('click',async()=>{try{await progressSync?.retry();await progressSync?.flush();}catch(error){showToast('同步失敗，請重試。');}});
$('#logout-button').addEventListener('click',async()=>{try{await progressSync?.logout();}catch(error){showToast('尚有未同步進度，請連線後重試。');}});
$('#deck-type').addEventListener('change',event=>{state.type=event.target.value;writeStorage('jp-study-deck-type',state.type);resetDeck();});
$('#year-select').addEventListener('change',event=>{state.year=Number(event.target.value);populateLessonSelect(null);resetDeck();});
$('#lesson-select').addEventListener('change',event=>{state.lesson=Number(event.target.value);writeStorage('jp-study-deck-lesson',String(state.lesson));resetDeck();});
compactLessonLayout.addEventListener('change',()=>populateLessonSelect(state.lesson));
$('#card-direction').addEventListener('change',event=>{state.direction=event.target.value;writeStorage('jp-study-card-direction',state.direction);resetDeck();});
$$('[data-order-mode]').forEach(button=>button.addEventListener('click',()=>setOrderMode(button.dataset.orderMode)));
$('#reset-review-progress').addEventListener('click',()=>{
  if(!state.scopeDeck.length)return;
  if(!window.confirm('重設目前卡組的答對／答錯紀錄？收藏會保留。'))return;
  state.reviewProgress=resetReviewStatuses(state.reviewProgress,state.scopeDeck);saveReviewProgress(state.scopeDeck.map(reviewKeyFor));
  applyReviewFilter();state.revealed=false;renderCard();showToast('已重設目前卡組的溫習紀錄。');
});
const flashcardSwipe={pointerId:null,startX:0,startY:0,ignoreClick:false};
const flashcard=$('#flashcard');
flashcard.addEventListener('pointerdown',event=>{
  if(event.pointerType!=='touch'||!event.isPrimary||event.target.closest('button,input,select,a,[data-grammar-hit]'))return;
  flashcardSwipe.ignoreClick=false;
  flashcardSwipe.pointerId=event.pointerId;
  flashcardSwipe.startX=event.clientX;
  flashcardSwipe.startY=event.clientY;
});
flashcard.addEventListener('pointerup',event=>{
  if(event.pointerId!==flashcardSwipe.pointerId)return;
  const horizontal=event.clientX-flashcardSwipe.startX,vertical=event.clientY-flashcardSwipe.startY;
  flashcardSwipe.pointerId=null;
  if(Math.abs(vertical)>10&&Math.abs(vertical)>Math.abs(horizontal)){flashcardSwipe.ignoreClick=true;return;}
  if(Math.abs(horizontal)<50||Math.abs(horizontal)<=Math.abs(vertical))return;
  flashcardSwipe.ignoreClick=true;
  if(horizontal<0){nextQuickCard();}
  else previousQuickCard();
});
flashcard.addEventListener('pointercancel',()=>{flashcardSwipe.pointerId=null;});
flashcard.addEventListener('click',event=>{if(event.target.closest('[data-grammar-hit]'))return;if(flashcardSwipe.ignoreClick){flashcardSwipe.ignoreClick=false;return;}state.revealed?hideAnswer():revealCard();});
$('#flashcard').addEventListener('keydown',event=>{if(event.key==='Enter'&&event.target===flashcard){event.preventDefault();state.revealed?hideAnswer():revealCard();}});
$('#card-jump').addEventListener('change',event=>{const target=Math.max(1,Math.min(state.deck.length,Number(event.target.value)||1));state.index=target-1;state.revealed=false;renderCard();});
function updateLibrarySearch(event){
  if(event.isComposing||state.library.query===event.target.value)return;
  state.library.query=event.target.value;
  updateLibraryFilterControls();saveLibraryFilters();renderLibrary();
}
$('#search-input').addEventListener('input',updateLibrarySearch);
$('#search-input').addEventListener('compositionend',updateLibrarySearch);
$$('.library-filter').forEach(root=>{
  const trigger=root.querySelector('.filter-trigger'),menu=root.querySelector('.filter-menu'),key=root.dataset.libraryFilter;
  trigger.addEventListener('click',()=>{const opening=menu.hidden;closeFilterMenus(root);menu.hidden=!opening;trigger.setAttribute('aria-expanded',String(opening));if(opening)menu.querySelector('input,button')?.focus();});
  root.querySelector('.filter-all').addEventListener('click',()=>clearLibraryFilter(key));
  root.querySelector('.filter-options').addEventListener('change',()=>{state.library[key]=[...root.querySelectorAll('input:checked')].map(input=>input.value);if(key==='years')refreshLibraryLessonFilter();updateLibraryFilterControls();saveLibraryFilters();renderLibrary();});
});
$('#clear-filters').addEventListener('click',()=>{state.library={query:'',years:[],lessons:[],types:[]};$('#search-input').value='';$$('.library-filter input').forEach(input=>input.checked=false);refreshLibraryLessonFilter();updateLibraryFilterControls();saveLibraryFilters();renderLibrary();});
document.addEventListener('click',event=>{if(!event.target.closest('.library-filter'))closeFilterMenus();});

document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!document.querySelector('dialog[open]')){const open=$('.library-filter .filter-menu:not([hidden])');if(open){const root=open.closest('.library-filter');closeFilterMenus();root.querySelector('.filter-trigger').focus();}}});
document.addEventListener('keydown',event=>{
  if(state.view!=='review'||event.defaultPrevented||event.target.closest?.('[data-grammar-hit]')||event.ctrlKey||event.metaKey||event.altKey||event.repeat||document.querySelector('dialog[open]')||!$('#install-modal').hidden||document.activeElement.isContentEditable||/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(document.activeElement.tagName))return;
  if(event.key==='ArrowRight'){event.preventDefault();nextQuickCard();return;}
  if(event.key==='ArrowLeft'){event.preventDefault();previousQuickCard();return;}
  if(event.key.toLowerCase()==='x'){event.preventDefault();markCurrentCard('incorrect');return;}
  if(event.key.toLowerCase()==='c'){event.preventDefault();markCurrentCard('correct');return;}
  if(event.key.toLowerCase()==='s'){event.preventDefault();toggleCurrentBookmark();return;}
  if(event.code==='Space'){event.preventDefault();state.revealed?hideAnswer():revealCard();}
});
// Mobile controls share the same review state; draft selections never mutate a session.
const deckDialog=$('#deck-dialog'),studyDialog=$('#study-dialog');
function draftLessons(preferred){
  const year=Number($('#draft-year').value);
  const lessons=orderCurriculumLessons(state.lessons.filter(item=>item.schoolYear===year),year);
  $('#draft-lesson').innerHTML=lessons.map(item=>`<option value="${item.lesson}">${escapeHtml(item.book)} · 第 ${item.lesson} 課</option>`).join('');
  if(lessons.some(item=>item.lesson===preferred))$('#draft-lesson').value=String(preferred);
}
$('#edit-deck').addEventListener('click',()=>{
  $('#deck-draft').innerHTML=[['year','學年','#year-select'],['lesson','課堂','#lesson-select'],['type','內容','#deck-type'],['direction','卡片方向','#card-direction']].map(([key,label,source])=>`<label for="draft-${key}">${label}<select id="draft-${key}">${$(source).innerHTML}</select></label>`).join('');
  $('#draft-year').value=String(state.year);draftLessons(state.lesson);
  $('#draft-type').value=state.type;$('#draft-direction').value=state.direction;
  $('#draft-year').addEventListener('change',()=>draftLessons(null));
  deckDialog.returnValue='cancel';deckDialog.showModal();
});
deckDialog.addEventListener('close',()=>{
  if(deckDialog.returnValue!=='apply')return;
  state.year=Number($('#draft-year').value);state.lesson=Number($('#draft-lesson').value);
  state.type=$('#draft-type').value;state.direction=$('#draft-direction').value;
  $('#year-select').value=String(state.year);populateLessonSelect(state.lesson);
  $('#deck-type').value=state.type;$('#card-direction').value=state.direction;
  writeStorage('jp-study-deck-type',state.type);writeStorage('jp-study-card-direction',state.direction);
  resetDeck();
});
function openStudyDetails(item){
  $('#study-dialog-content').innerHTML=`<h3 lang="ja">${escapeHtml(japaneseFor(item))}</h3>${item.kana?`<p lang="ja">${escapeHtml(item.kana)}</p>`:''}${item.meaningZh?`<p>${escapeHtml(item.meaningZh)}</p>`:''}${item.explanationZh?`<p>${escapeHtml(item.explanationZh)}</p>`:''}${studyDetailsHtml(item)}`;
  const details=$('#study-dialog-content .library-details');if(details)details.open=true;
  studyDialog.showModal();studyDialog.scrollTop=0;
  updatePracticeGrammar($('#study-dialog-content'),lessonKey(item),'[lang="ja"]',{sourceId:item.id});
}
$('#close-study').addEventListener('click',()=>studyDialog.close());
studyDialog.addEventListener('close',()=>clearPracticeGrammar($('#study-dialog-content')));
function renderActiveFilters(){
  const chips=[];
  if(state.library.query)chips.push({key:'query',value:state.library.query,label:`搜尋：${state.library.query}`});
  for(const key of ['years','lessons','types'])for(const value of state.library[key]){
    const label=key==='years'?`第 ${value} 學年`:key==='lessons'?`第 ${value} 課`:({vocabulary:'生字',grammar:'文法',reference:'學校補充資料'})[value];
    chips.push({key,value,label});
  }
  $('#active-library-filters').innerHTML=chips.map((chip,index)=>`<button type="button" data-chip="${index}" aria-label="移除${escapeHtml(chip.label)}">${escapeHtml(chip.label)} <span aria-hidden="true">×</span></button>`).join('');
  $$('[data-chip]').forEach(button=>button.addEventListener('click',()=>{
    const {key,value}=chips[Number(button.dataset.chip)];
    if(key==='query'){state.library.query='';$('#search-input').value='';}
    else{state.library[key]=state.library[key].filter(item=>item!==value);$(`[data-library-filter="${key}"]`).querySelectorAll('input').forEach(input=>input.checked=state.library[key].includes(input.value));if(key==='years')refreshLibraryLessonFilter();}
    updateLibraryFilterControls();saveLibraryFilters();renderLibrary();$('#search-input').focus({preventScroll:true});
  }));
}
function revealSelectedForm(){
  const selector=$('#conjugation-selector'),active=selector.querySelector('.active');
  if(!active||state.view!=='conjugation'||conjugationState.section!=='basic')return;
  const box=selector.getBoundingClientRect(),selected=active.getBoundingClientRect();
  if(selected.left<box.left||selected.right>box.right)selector.scrollLeft+=selected.left-box.left-(box.width-selected.width)/2;
}
window.addEventListener('resize',revealSelectedForm);
function updateKeyboardState(){
  const editable=document.activeElement?.matches('input,textarea,select,[contenteditable="true"]');
  document.body.classList.toggle('mobile-editing',Boolean(editable));
}
document.addEventListener('focusin',updateKeyboardState);
document.addEventListener('focusout',()=>requestAnimationFrame(updateKeyboardState));
window.visualViewport?.addEventListener('resize',updateKeyboardState);
// Fixed bars grow with text size; reserve their measured height in the reading area.
const mobileBarObserver=new ResizeObserver(entries=>{
  if(!compactLessonLayout.matches)return;
  for(const {target} of entries){
    const height=target.getBoundingClientRect().height;
    if(height>0)document.documentElement.style.setProperty(target.id==='answer-actions'?'--mobile-controls-height':'--mobile-nav-height',`${height}px`);
  }
});
mobileBarObserver.observe($('.primary-nav'));mobileBarObserver.observe($('#answer-actions'));


if(!localPreview)progressSync=createProgressSync({
  getProgress:()=>state.reviewProgress,
  setProgress:setSyncedProgress,
  onStatus:status=>renderAccount(progressSync?.user,status),
  onUser:user=>renderAccount(user,user?{state:'syncing',message:'正在讀取雲端進度…'}:undefined),
  onMigration:requestMigration,
  onError:error=>console.warn('Progress sync:',error)
});
window.addEventListener('online',async()=>{try{await progressSync?.retry();await progressSync?.flush();}catch(error){console.warn('Progress sync:',error);}});
const intermediateReader=prepareIntermediateReader(localPreview,()=>accountId,localPreview?null:{
  load:(uid,pageId)=>progressSync.readLessonPage(uid,pageId),
  signIn:()=>progressSync.login()
});
renderAccount();applyTheme(document.documentElement.dataset.theme||'light');updateToday();initialisePwa();initialiseInstallApp();if(localPreview){$('#google-login-button').disabled=true;$('#account-guest-state p').textContent='本機預覽：帳戶同步已停用';}else progressSync.initialise();loadData();
