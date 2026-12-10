import { buildCatalog, courseUrl, lessonKey, lessonUrl, MODULES, moduleStatus, parseCourseRoute, readerBlocks, statusLabel } from './course-catalog.mjs';
import { buildQuestionBank, REMEDIAL_KEY, normalizeRemedial, startSession, submitAnswer, nextQuestion } from './remedial.mjs';
import { escapeHtml as html, studyDetailsHtml } from './study-content.mjs';
import { readNavigation, recentLessonStore, saveNavigation } from './navigation-state.mjs';
import { hiraganaReading, renderReaderBlocks, renderReaderStudy, validateReaderStudy } from './lesson-reader.mjs';
import { renderReadingPractice, validateReadingPractice } from './reading-practice.mjs';
import { mountParagraphAudio } from './paragraph-audio.mjs';

const PRIVATE_CACHE = 'jp-study-private-v1';
const META_URL = '/__local/catalog.json';
const assetUrl = id => `/__local/asset/${encodeURIComponent(id)}`;
const lessonLabel = lesson => `第 ${lesson.schoolYear} 學年 · ${lesson.book} · 第 ${lesson.lesson} 課`;
const badge = module => `<span class="module-status status-${moduleStatus(module)}">${statusLabel(module)}</span>`;
const backLink = '<a class="back-link" href="#/courses">← 課程目錄</a>';
const closeNote = '<p id="remedial-storage-status" role="status"></p>';
const NARRATION_RATES = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const NARRATION_RATE_KEY = 'jp-study-narration-rate-v1';

function readRemedial() {
  try {
    return normalizeRemedial(JSON.parse(localStorage.getItem(REMEDIAL_KEY)));
  } catch {
    return normalizeRemedial(null);
  }
}

async function cachedPrivate(url) {
  try {
    return await caches.match(url, { cacheName: PRIVATE_CACHE });
  } catch {
    return undefined;
  }
}

async function privateFetch(url, type) {
  try {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok || !response.headers.get('Content-Type')?.startsWith(type)) {
      throw new Error('私人教材未能載入');
    }
    try {
      const cache = await caches.open(PRIVATE_CACHE);
      await cache.put(url, response.clone());
    } catch {
      // Optional media storage must not affect core app readiness.
    }
    return response;
  } catch (error) {
    const cached = await cachedPrivate(url);
    if (cached?.headers.get('Content-Type')?.startsWith(type)) return cached;
    throw error;
  }
}

function initialisePrivateTools(lessons) {
  const panel = document.querySelector('#private-tools');
  if (!Object.values(lessons || {}).some(lesson => lesson.reading?.assetId || lesson.listening?.audioId)) return;
  panel.hidden = false;
  const status = panel.querySelector('#private-cache-summary');
  const remove = panel.querySelector('#clear-private-cache');
  async function refresh() {
    try {
      const keys = (await caches.has(PRIVATE_CACHE)) ? await (await caches.open(PRIVATE_CACHE)).keys() : [];
      const count = keys.filter(key => new URL(key.url).pathname.startsWith('/__local/asset/')).length;
      status.textContent = count ? `已儲存 ${count} 個私人教材檔案。` : '未有私人教材檔案下載。';
      remove.disabled = count === 0;
    } catch {
      status.textContent = '目前未能檢查私人教材副本。';
      remove.disabled = true;
    }
  }
  window.addEventListener('jp-study-tools-opened', refresh);
  remove.addEventListener('click', async () => {
    remove.disabled = true;
    try {
      await caches.delete(PRIVATE_CACHE);
      await refresh();
      status.textContent = '已移除私人教材副本。';
      const readingStatus = document.querySelector('#private-offline-status');
      if (readingStatus) readingStatus.textContent = '本課閱讀尚未準備離線副本。';
      const audioStatus = document.querySelector('#audio-status');
      if (audioStatus && document.querySelector('#private-audio audio')) audioStatus.textContent = '音訊已載入，已移除離線副本。';
    } catch {
      status.textContent = '未能移除私人教材副本，請重試。';
      remove.disabled = false;
    }
  });
  refresh();
}

function tile(lesson) {
  return `<article class="lesson-tile" data-lesson-key="${lesson.key}">
    <p>${html(lesson.book)}</p>
    <h3><a href="${lessonUrl(lesson.key, 'vocabulary')}" data-course-focus="lesson-title">第 ${lesson.lesson} 課 <span aria-hidden="true">↗</span></a></h3>
    <div class="module-links">${Object.entries(MODULES).map(([type, name]) => {
      const module = lesson.modules[type];
      const count = type === 'vocabulary' || type === 'grammar' ? ` <small>${module.count}</small>` : '';
      return `<a href="${lessonUrl(lesson.key, type)}"><span>${name}${count}</span>${badge(module)}</a>`;
    }).join('')}</div>
  </article>`;
}

function courseList(catalog, year) {
  if (!year) return '';
  const lessons = catalog.filter(lesson => lesson.schoolYear === year);
  const books = [...new Set(lessons.map(lesson => lesson.book))];
  return `<section class="course-year-section" aria-labelledby="year-lessons-title">
    <h2 id="year-lessons-title" tabindex="-1">第 ${year} 學年 <small>${lessons.length} 課</small></h2>
    ${books.map(book => `<h3 class="course-book-heading">${html(book)}</h3>
    <div class="lesson-directory">${lessons.filter(lesson => lesson.book === book).map(tile).join('')}</div>`).join('')}
  </section>`;
}

function materialCard(item) {
  return `<article class="course-material" id="source-${html(item.id)}" tabindex="-1">
    <h3 lang="ja">${html(item.title || item.pattern || item.kanji || item.kana)}</h3>
    ${item.kanji && item.kana ? `<p lang="ja">${html(item.kana)}</p>` : ''}
    ${item.meaningZh ? `<p>${html(item.meaningZh)}</p>` : ''}
    ${item.explanationZh ? `<p>${html(item.explanationZh)}</p>` : ''}
    ${studyDetailsHtml(item)}
    ${['vocabulary', 'grammar'].includes(item.type) ? `<button type="button" data-material-review="${html(item.id)}">溫習這張卡</button>` : ''}
  </article>`;
}

function readerLayout(page) {
  return `${page.readerId ? '<div id="reader-view"><p role="status">正在載入正文…</p></div>' : ''}
  <details class="reader-scan"><summary>原頁參考</summary>
    <div class="page-toolbar"><span>原書第 ${html(page.printedPage)} 頁 · <span lang="ja">${html(page.label)}</span></span></div>
    ${page.readerId ? `<div class="reader-switch" role="group" aria-label="閱讀顯示方式">
      <button type="button" id="show-reader" aria-pressed="true" aria-controls="reader-view">文字</button>
      <button type="button" id="show-page" aria-pressed="false" aria-controls="page-view">原頁</button>
    </div>` : ''}
    <div id="page-view" ${page.readerId ? 'hidden' : ''}>
      <div class="reader-controls" role="group" aria-label="原頁放大比例">
        <button type="button" id="page-zoom-out" aria-label="縮小原文頁">−</button>
        <button type="button" id="page-zoom-in" aria-label="放大原文頁">＋</button>
      </div>
      <div class="source-page-frame" id="source-page-frame" tabindex="0" aria-label="可捲動原文頁">
        <p role="status">正在載入原文頁…</p>
      </div>
    </div>
  </details>`;
}

async function fetchReaderPage(page) {
  const response = await privateFetch(assetUrl(page.readerId), 'application/json');
  const blocks = readerBlocks(await response.json(), page);
  if (!blocks) throw new Error('Invalid reader');
  let study;
  if (page.studyId) {
    try {
      const supplement = await privateFetch(assetUrl(page.studyId), 'application/json');
      study = validateReaderStudy(await supplement.json(), page, blocks);
    } catch {
      // Keep the checked text available if the annotation sidecar is unavailable.
    }
  }
  return { blocks, study };
}

async function loadReader(root, page, isCurrent, extras, audioId, pageData, showScan, onlineSource) {
  const pageView = root.querySelector('#page-view');
  const readerView = root.querySelector('#reader-view');
  const showReader = root.querySelector('#show-reader');
  const showPage = root.querySelector('#show-page');
  const setMode = text => {
    if (!readerView) return;
    readerView.hidden = !text;
    pageView.hidden = text;
    if (!text) {
      readerView.querySelector('audio')?.pause();
      root.querySelector('.reader-scan').open = true;
      void showScan();
    }
    showReader.setAttribute('aria-pressed', String(text));
    showPage.setAttribute('aria-pressed', String(!text));
  };
  showReader?.addEventListener('click', () => setMode(true));
  showPage?.addEventListener('click', () => setMode(false));
  if (!readerView) return;

  try {
    const [{ blocks, study }, activities] = await Promise.all([pageData, extras]);
    if (!isCurrent()) return;
    renderReaderView(readerView, blocks, study, study
      ? '正文及註音已對照原頁。圖像及附註可在「原頁」查看。'
      : '此處顯示已核對的日文正文。註音、圖像及附註可在「原頁」查看。', activities);
    const ranges = paragraphRanges(activities?.audio, page, blocks, audioId);
    if (onlineSource?.paragraphAudio && study && ranges.length) {
      const sentenceCues = await sentenceRanges(onlineSource.paragraphAudio, study).catch(() => []);
      if (!isCurrent()) return;
      mountTextbookModes(readerView, blocks.map(block => activities?.translations?.[block.id]),
        ranges, sentenceCues, assetUrl(audioId));
    } else if (ranges.length) {
      mountParagraphAudio(readerView.querySelector('.reader-body'), ranges, assetUrl(audioId), savedNarrationRate);
    }
  } catch {
    if (!isCurrent()) return;
    setMode(false);
    showReader.disabled = true;
    root.querySelector('.reader-switch').insertAdjacentHTML('afterend',
      '<p class="content-origin" role="status">文字版暫未能載入，可查看原頁。</p>');
  }
}

function readerHeading(activities) {
  if (typeof activities?.title !== 'string' || !activities.title.trim()) return '';
  const tokens = activities.titleTokens;
  const useTokens = Array.isArray(tokens) && tokens.map(token => typeof token === 'string' ? token : token?.text).join('') === activities.title
    && tokens.every(token => typeof token === 'string' || (typeof token?.reading === 'string' && /^[ぁ-ゖー]+$/u.test(token.reading)));
  return `<h3 class="official-reader-title" lang="ja">${useTokens ? tokens.map(token => typeof token === 'string'
    ? html(token) : `<ruby>${html(token.text)}<rt>${html(token.reading)}</rt></ruby>`).join('') : html(activities.title)}</h3>
    ${typeof activities.guide === 'string' ? `<p class="official-reading-guide">${html(activities.guide)}</p>` : ''}`;
}

function paragraphRanges(audio, page, blocks, audioId) {
  if (!audioId || audio?.audioId !== audioId || !Number.isFinite(audio.duration)
    || !Array.isArray(audio.pages?.[page.assetId])) return [];
  const byBlock = new Map(blocks.map((block, index) => [block.id, index]));
  const ranges = audio.pages[page.assetId];
  return ranges.every((cue, index) => cue && byBlock.has(cue.id)
    && Number.isFinite(cue.start) && Number.isFinite(cue.end) && cue.start >= 0 && cue.end > cue.start
    && cue.end <= audio.duration
    && (index === 0 || (byBlock.get(ranges[index - 1].id) < byBlock.get(cue.id) && ranges[index - 1].end <= cue.start)))
    ? ranges : [];
}

function renderReaderView(view, blocks, study, note, activities) {
  view.innerHTML = `${readerHeading(activities)}<div class="reader-controls" role="group" aria-label="正文文字大小">
    <button type="button" id="reader-smaller" aria-label="縮小正文字體">A−</button>
    <button type="button" id="reader-larger" aria-label="放大正文字體">A＋</button>
  </div>
  <div class="reader-body" lang="ja"></div>
  <p class="content-origin">${html(note)}</p>`;
  if (study) renderReaderStudy(view, study);
  else renderReaderBlocks(view, blocks);
  let size = 1.2;
  const resize = increment => {
    size = Math.min(2.4, Math.max(1, size + increment));
    view.querySelector('.reader-body').style.fontSize = `${size}rem`;
  };
  view.querySelector('#reader-smaller').addEventListener('click', () => resize(-0.2));
  view.querySelector('#reader-larger').addEventListener('click', () => resize(0.2));
}

function textbookPractice(activities, preparedPages, lesson) {
  if (!activities?.translations || !Array.isArray(activities.questions)) return null;
  const paragraphs = preparedPages.flatMap(({ study, blocks }) => blocks.map((block, index) => {
    const notes = study?.blocks[index];
    const speaker = block.speaker ? `${block.speaker}：` : '';
    const tokens = notes ? [
      ...(speaker ? [...(notes.speakerTokens || [block.speaker]), '：'] : []),
      ...notes.sentences.flatMap(sentence => sentence.tokens)
    ].map(token => typeof token === 'string' ? token : { ...token, reading: hiraganaReading(token.reading) }) : undefined;
    return { id: block.id, ja: speaker + block.text, zh: activities.translations[block.id], tokens };
  }));
  return validateReadingPractice({
    key: lesson.key,
    title: activities.title,
    titleTokens: activities.titleTokens,
    guide: activities.guide,
    paragraphs,
    questions: activities.questions.map((question, index) => ({
      ...question, id: `textbook-reading-${index + 1}`, evidence: paragraphs.findIndex(block => block.id === question.evidence)
    }))
  }, lesson.key);
}

async function loadPageImage(root, page, media) {
  const frame = root.querySelector('#source-page-frame');
  let zoom = 100;
  const changeZoom = delta => {
    zoom = Math.max(50, Math.min(250, zoom + delta));
    const image = frame.querySelector('img');
    if (image) image.style.width = `${zoom}%`;
  };
  root.querySelector('#page-zoom-in').addEventListener('click', () => changeZoom(25));
  root.querySelector('#page-zoom-out').addEventListener('click', () => changeZoom(-25));
  try {
    const url = await media.load(page.assetId, 'image/');
    if (!url) return;
    const alt = `${page.label}原文，PDF 第 ${page.page} 頁，印刷頁 ${page.printedPage}`;
    frame.innerHTML = `<img src="${url}" alt="${html(alt)}" id="original-page-image">`;
    changeZoom(0);
  } catch {
    if (media.isCurrent()) frame.innerHTML = '<p>原頁尚未下載，請連線本機服務後重試。</p>';
  }
}

async function renderOnlineReading(content, lesson, pageId, media) {
  const { pages } = lesson.modules.reading.online;
  const page = pages.find(entry => `p-${entry.page}` === pageId) || pages[0];
  const narration = lesson.modules.listening;
  const textbookModes = Boolean(narration.online?.paragraphAudio);
  const compact = textbookModes && !media.getAccountId();
  content.innerHTML = `<section class="original-section online-material${compact ? ' reader-access-row' : ''}">
    ${compact ? '' : `<p class="content-origin">原課本 · ${textbookModes ? '' : '文字版 · '}原書第 ${page.printedPage} 頁</p>
    <h3 lang="ja">${textbookModes ? '<ruby>地図<rt>ちず</rt></ruby>' : '読みましょう'}</h3>`}
    ${pages.length > 1 ? `<nav class="reader-pages" aria-label="本篇閱讀頁">
      ${pages.map(entry => `<a href="${lessonUrl(lesson.key, 'reading', `p-${entry.page}`)}"
        ${entry === page ? 'aria-current="page"' : ''}>原書第 ${entry.printedPage} 頁</a>`).join('')}
      </nav>` : ''}
    <div class="online-reading-text"></div>
    ${narration.available && !media.earlyNarration ? '<div class="online-reading-player"></div>' : ''}
  </section>`;
  const player = content.querySelector('.online-reading-player');
  if (player && !narration.audioId) renderOnlineNarration(player, narration.online);
  await Promise.all([
    loadOnlineReader(content.querySelector('.online-reading-text'), `${lesson.key}-p-${page.page}`, media, narration.online),
    player && narration.audioId ? renderNarration(player, narration, media) : undefined
  ]);
}

async function verifiedRanges(entries, cues, expectedHash) {
  if (cues?.length !== entries.length || !globalThis.crypto?.subtle) return [];
  const text = new TextEncoder().encode(JSON.stringify(entries.map(entry => entry.text.normalize('NFC').trim())));
  const digest = await crypto.subtle.digest('SHA-256', text);
  const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  if (hash !== expectedHash) return [];
  return cues.map(([start, end], index) => ({ id: entries[index].id, start, end }));
}

function sentenceRanges(cues, study) {
  const sentences = study.blocks.flatMap(block => block.sentences.map(sentence => ({
    id: sentence.id,
    text: sentence.tokens.map(token => typeof token === 'string' ? token : token.text).join('')
  })));
  return verifiedRanges(sentences, cues.sentences, cues.sentenceHash);
}

function mountTextbookModes(view, translations, ranges, sentenceCues, source) {
  const body = view.querySelector('.reader-body');
  const blocks = [...body.querySelectorAll('[data-block-id]')];
  const bilingual = Array.isArray(translations) && translations.length === blocks.length
    && translations.every(text => typeof text === 'string' && text.trim().length);
  const playback = (ranges.length || sentenceCues.length)
    ? mountParagraphAudio(body, ranges, source, savedNarrationRate, sentenceCues) : null;
  if (!bilingual && !sentenceCues.length) return;
  const chinese = bilingual ? blocks.map((block, index) => {
    const line = view.ownerDocument.createElement('p');
    line.className = 'reader-translation';
    line.lang = 'zh-Hant';
    line.hidden = true;
    line.textContent = translations[index];
    block.querySelector('p').before(line);
    return line;
  }) : [];
  const toolbar = view.ownerDocument.createElement('div');
  toolbar.className = 'reader-text-modes';
  toolbar.setAttribute('role', 'group');
  toolbar.setAttribute('aria-label', '課文顯示方式');
  toolbar.innerHTML = `<button type="button" aria-pressed="true">原文</button>
    <button type="button" aria-pressed="false">${bilingual ? '繁中翻譯' : '逐句跟讀'}</button>`;
  body.before(toolbar);
  const [original, translation] = toolbar.querySelectorAll('button');
  function select(show) {
    original.setAttribute('aria-pressed', String(!show));
    translation.setAttribute('aria-pressed', String(show));
    chinese.forEach(line => { line.hidden = !show; });
    playback?.showSentenceControls(show);
  }
  original.addEventListener('click', () => select(false));
  translation.addEventListener('click', () => select(true));
}

async function loadOnlineReader(view, id, media, source) {
  const { onlineReader, getAccountId } = media;
  const uid = getAccountId();
  if (!onlineReader) {
    view.textContent = '網站文字版需連線並登入。';
    return;
  }
  if (!uid) {
    view.innerHTML = source?.paragraphAudio
      ? '<div class="reader-access-action"><span>《地図》課文</span><button type="button">登入閱讀 →</button></div><p class="course-note reader-access-status" role="status"></p>'
      : '<p>用你的 Google 帳戶登入即可閱讀全文。</p><button type="button" class="course-primary">用 Google 登入</button><p class="course-note" role="status"></p>';
    const button = view.querySelector('button');
    button.addEventListener('click', async () => {
      button.disabled = true;
      try { await onlineReader.signIn(); }
      catch (error) {
        if (button.isConnected) view.querySelector('[role="status"]').textContent = error.message;
      } finally { button.disabled = false; }
    });
    return;
  }
  const isCurrent = () => media.isCurrent() && getAccountId() === uid;
  view.innerHTML = '<p role="status">正在載入正文…</p>';
  try {
    const data = await onlineReader.load(uid, id);
    if (!isCurrent()) return;
    if (!data) {
      view.textContent = '目前登入嘅帳戶未有本課文字版。';
      return;
    }
    const page = { assetId: id };
    const blocks = data.version === 1 && readerBlocks(JSON.parse(data.readerJson), page);
    const study = blocks && validateReaderStudy(JSON.parse(data.studyJson), page, blocks);
    if (!study) throw new Error('Invalid reader');
    const cues = source?.paragraphAudio;
    const [ranges, sentences] = cues ? await Promise.all([
      verifiedRanges(blocks, cues.ranges, cues.textHash).catch(() => []),
      sentenceRanges(cues, study).catch(() => [])
    ]) : [[], []];
    if (!isCurrent()) return;
    renderReaderView(view, blocks, study, '正文及假名讀音已對照原書。');
    if (cues) mountTextbookModes(view, ranges.length ? data.translations : null, ranges, sentences, source.url);
  } catch {
    if (!isCurrent()) return;
    view.innerHTML = `<p role="status">暫時載入唔到全文，請檢查連線後重試。</p>
      <button type="button">重試</button>`;
    view.querySelector('button').addEventListener('click', () => loadOnlineReader(view, id, media, source), { once: true });
  }
}

async function renderReading(content, lesson, media, pageId) {
  const module = lesson.modules.reading;
  if (!module.assetId && module.online) {
    await renderOnlineReading(content, lesson, pageId, media);
    return;
  }
  if (!module.available) {
    content.innerHTML = '<div class="course-empty"><h3>未有閱讀資料</h3><p>可先使用本課生字、文法與原創練習。</p></div>';
    return;
  }
  const pages = module.pages || [];
  const requested = pages.find(entry => `p-${entry.page}` === pageId);
  const page = requested || pages[0];
  const pdf = assetUrl(module.assetId) + (page ? `#page=${encodeURIComponent(page.page)}` : '');
  const narration = lesson.modules.listening;
  const dialogue = module.kind === 'dialogue';
  const activities = module.learningId ? privateFetch(assetUrl(module.learningId), 'application/json')
    .then(response => response.json()).then(value => value?.key === lesson.key && value.version === 1 ? value : null)
    .catch(() => null) : Promise.resolve(null);
  const pageData = page?.readerId ? fetchReaderPage(page) : null;
  content.innerHTML = `<section class="original-section">
    <p class="content-origin">${dialogue ? '原課本會話' : '原課本'} · 私人本機來源</p>
    ${page && (narration.audioId || narration.online) ? `<details class="reading-narration"><summary>${dialogue ? '會話原聲' : '課文朗讀'}</summary><div class="narration-content"></div></details>` : ''}
    ${pages.length > 1 ? `<nav class="reader-pages" aria-label="本篇閱讀頁">
      ${pages.map(entry => `<a href="${lessonUrl(lesson.key, 'reading', `p-${entry.page}`)}"
        ${entry === page ? 'aria-current="page"' : ''}>原書第 ${html(entry.printedPage)} 頁</a>`).join('')}
      </nav>` : ''}
    ${pageId && !requested && page ? '<p class="course-note" role="status">找不到指定閱讀頁，已開啟本篇第一頁。</p>' : ''}
    ${page ? readerLayout(page) : '<p>原文尚待核對。</p>'}
    ${module.learningId ? `<details class="official-learning"><summary>${narration.online?.paragraphAudio ? '課文理解練習' : '課文繁中翻譯同理解練習'}</summary><div></div></details>` : ''}
    <div class="private-source-actions"><button type="button" id="download-private">準備本課閱讀離線副本</button></div>
    <p class="private-offline-status" id="private-offline-status" role="status">正在檢查閱讀離線副本…</p>
    ${referenceLinks(lesson, pdf)}
  </section>`;
  const activityPanel = content.querySelector('.official-learning');
  activityPanel?.addEventListener('toggle', async () => {
    const root = activityPanel.querySelector('div');
    if (!activityPanel.open || root.hasChildNodes()) return;
    root.textContent = '正在載入課文練習…';
    try {
      const prepared = await Promise.all(pages.filter(entry => entry.readerId)
        .map(entry => entry === page ? pageData : fetchReaderPage(entry)));
      const practice = textbookPractice(await activities, prepared, lesson);
      if (!practice) throw new Error('Unavailable textbook practice');
      if (!media.isCurrent()) return;
      renderReadingPractice(root, practice, { official: true, mode: narration.online?.paragraphAudio ? 'questions' : 'translation',
        vocabulary: media.vocabulary, accountId: media.getAccountId() });
    } catch {
      if (media.isCurrent()) root.textContent = '課文譯文及練習暫未能載入。';
    }
  });
  const narrationDetails = content.querySelector('.reading-narration');
  narrationDetails?.addEventListener('toggle', () => {
    if (!narrationDetails.open) {
      narrationDetails.querySelector('audio')?.pause();
      return;
    }
    const body = narrationDetails.querySelector('.narration-content');
    if (body.hasChildNodes()) return;
    if (narration.audioId) renderNarration(body, narration, media);
    else renderOnlineNarration(body, narration.online);
  });

  const required = [[module.assetId, 'application/pdf']];
  if (module.learningId) required.push([module.learningId, 'application/json']);
  if (module.learningId && narration.audioId) required.push([narration.audioId, 'audio/']);
  for (const entry of module.pages || []) {
    required.push([entry.assetId, 'image/']);
    if (entry.readerId) required.push([entry.readerId, 'application/json', entry]);
    if (entry.studyId) required.push([entry.studyId, 'application/json', entry]);
  }
  const status = content.querySelector('#private-offline-status');
  const refreshStatus = async () => {
    const copies = await Promise.all(required.map(async ([id, type, sourcePage]) => {
      const response = await cachedPrivate(assetUrl(id));
      if (!response?.headers.get('Content-Type')?.startsWith(type)) return false;
      if (!sourcePage) return true;
      try {
        const value = await response.json();
        if (id !== sourcePage.studyId) return Boolean(readerBlocks(value, sourcePage));
        const original = await cachedPrivate(assetUrl(sourcePage.readerId));
        const blocks = original && readerBlocks(await original.json(), sourcePage);
        return Boolean(validateReaderStudy(value, sourcePage, blocks));
      } catch {
        return false;
      }
    }));
    if (!media.isCurrent()) return;
    status.textContent = copies.every(Boolean) ? '本課閱讀副本已可離線使用。'
      : copies.some(Boolean) ? '已儲存部分閱讀資料，整課閱讀副本尚未完成。'
        : '本課閱讀尚未準備離線副本。';
  };
  const button = content.querySelector('#download-private');
  button.addEventListener('click', async () => {
    button.disabled = true;
    status.textContent = '正在準備本課閱讀離線副本…';
    try {
      for (const [id, type] of required) await privateFetch(assetUrl(id), type);
      await refreshStatus();
    } catch {
      status.textContent = '離線下載未完成，請保持本機服務連線後重試。';
    } finally {
      button.disabled = false;
    }
  });
  if (page) {
    let imageRequest;
    const showScan = () => imageRequest ??= loadPageImage(content, page, media);
    const scan = content.querySelector('.reader-scan');
    scan.addEventListener('toggle', () => {
      if (!scan.open || page.readerId) return;
      void showScan();
    });
    await loadReader(content, page, media.isCurrent, activities, narration.audioId, pageData, showScan, narration.online);
  }
  if (media.isCurrent()) await refreshStatus();
}

function referenceLinks(lesson, original) {
  const guide = lesson.local.guide;
  if (!original && !guide) return '';
  return `<details class="course-references"><summary>資料來源</summary>
    <div class="private-source-actions">
      ${original ? `<a class="original-reference" href="${html(original)}" target="_blank" rel="noopener">課本原頁 ↗</a>` : ''}
      ${guide ? `<a href="${assetUrl(guide.assetId)}" target="_blank" rel="noopener">學習輔導用書 · 未核對 ↗</a>` : ''}
    </div>
  </details>`;
}

function savedNarrationRate() {
  let value = 1;
  try {
    const saved = Number(localStorage.getItem(NARRATION_RATE_KEY));
    if (NARRATION_RATES.includes(saved)) value = saved;
  } catch {}
  return value;
}

function initialiseNarrationRate(root, audio) {
  const rate = root.querySelector('.narration-rate select');
  const value = savedNarrationRate();
  rate.value = String(value);
  audio.defaultPlaybackRate = value;
  audio.playbackRate = value;
  audio.preservesPitch = true;
  rate.addEventListener('change', () => {
    const selected = Number(rate.value);
    audio.defaultPlaybackRate = selected;
    audio.playbackRate = selected;
    try { localStorage.setItem(NARRATION_RATE_KEY, String(selected)); } catch {}
  });
  audio.addEventListener('ratechange', () => {
    if (!NARRATION_RATES.includes(audio.playbackRate)) return;
    rate.value = String(audio.playbackRate);
    try { localStorage.setItem(NARRATION_RATE_KEY, rate.value); } catch {}
  });
}

function narrationControls(url, preload) {
  return `<audio controls preload="${preload}" src="${html(url)}">此瀏覽器未支援音訊播放。</audio>
    ${narrationRateControl()}`;
}

function narrationRateControl(id = 'narration-rate') {
  return `<label class="narration-rate" for="${id}">播放速度
      <select id="${id}">${NARRATION_RATES.map(rate => `<option value="${rate}">${rate}×</option>`).join('')}</select>
    </label>`;
}

function renderOnlineNarration(content, source) {
  const url = html(source.url);
  content.innerHTML = `<div class="online-narration">
    <p class="content-origin">${source.paragraphAudio ? '課本原聲' : '課文朗讀'} · 天天日文 · 需連線 · 未逐句核對</p>
    ${narrationControls(source.url, 'none')}
    <p class="course-note" role="status"></p>
    <a href="${url}" target="_blank" rel="noopener noreferrer">另開錄音 ↗</a>
  </div>`;
  const audio = content.querySelector('audio');
  initialiseNarrationRate(content, audio);
  const status = content.querySelector('[role="status"]');
  audio.addEventListener('error', () => {
    status.textContent = '暫時未能播放，請檢查網絡連線後再試，或另開錄音。';
  });
  audio.addEventListener('playing', () => { status.textContent = ''; });
}

async function renderNarration(content, module, media) {
  const label = module.kind === 'dialogue' ? '原課本會話原聲' : '原課本朗讀';
  content.innerHTML = `<p class="content-origin">${label} · 整段播放 · 未逐句核對</p>
    <p id="audio-status" role="status">正在載入音訊…</p><div id="private-audio"></div>`;
  const status = content.querySelector('#audio-status');
  try {
    const url = await media.load(module.audioId, 'audio/');
    if (!url) return;
    const player = content.querySelector('#private-audio');
    player.innerHTML = narrationControls(url, 'metadata');
    const audio = player.querySelector('audio');
    initialiseNarrationRate(player, audio);
    const showPlaybackError = () => {
      if (media.isCurrent()) status.textContent = '此錄音暫未能播放。';
    };
    audio.addEventListener('error', showPlaybackError, { once: true });
    const stored = await cachedPrivate(assetUrl(module.audioId));
    if (audio.error) showPlaybackError();
    else if (media.isCurrent()) status.textContent = stored ? '朗讀副本已可離線播放。' : '朗讀已載入，尚未儲存離線副本。';
  } catch {
    if (!media.isCurrent()) return;
    status.textContent = '音訊尚未下載，請連線本機服務後重試。';
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = '重新載入錄音';
    retry.addEventListener('click', () => renderNarration(content, module, media), { once: true });
    status.after(retry);
  }
}

async function renderListening(content, module, media) {
  if (!module.audioId && module.online) {
    content.innerHTML = '<section class="original-section online-material"></section>';
    renderOnlineNarration(content.firstElementChild, module.online);
    return;
  }
  if (!module.audioId) {
    content.innerHTML = '<div class="course-empty"><h3>未有可確認的聽力音訊</h3><p>可先閱讀本課教材。</p></div>';
    return;
  }
  await renderNarration(content, module, media);
}

export async function initialiseCourseApp({ manifest, items, references, switchView, openReview,
  getReviewProgress, getAccountId, restoreLibrary, localPreview, onlineReader, speak, getReading }) {
  const coursesPanel = document.querySelector('#courses-view');
  const lessonPanel = document.querySelector('#lesson-view');
  const lessonHeading = document.querySelector('#lesson-route-heading');
  const lessonContent = document.querySelector('#lesson-route-content');
  const audioEntry = localPreview ? null : document.querySelector('#lesson5-audio-entry');
  if (audioEntry) audioEntry.dataset.managed = 'true';
  function showFirstRecording(show) {
    if (!audioEntry) return null;
    audioEntry.hidden = !show;
    audioEntry.querySelector('[data-audio-intro]').hidden = true;
    if (!show) {
      const audio = audioEntry.querySelector('audio');
      audio?.pause();
      audio?.remove();
      audioEntry.querySelector('.narration-rate')?.remove();
      return null;
    }
    audioEntry.dispatchEvent(new Event('prepare-recording'));
    const audio = audioEntry.querySelector('audio');
    if (!audioEntry.querySelector('.narration-rate')) {
      audio.insertAdjacentHTML('afterend', narrationRateControl('lesson5-narration-rate'));
      initialiseNarrationRate(audioEntry, audio);
    }
    return audio;
  }
  let practiceController;
  lessonPanel.addEventListener('play', event => {
    if (event.target.tagName !== 'AUDIO') return;
    practiceController?.stop();
    for (const audio of lessonPanel.querySelectorAll('audio')) if (audio !== event.target) audio.pause();
  }, true);
  const remedialPanel = document.querySelector('#remedial-view');
  let metadata;
  try {
    if (localPreview) metadata = await (await privateFetch(META_URL, 'application/json')).json();
  } catch {
    // The school study data is available without the local sidecar.
  }
  if (localPreview) initialisePrivateTools(metadata?.lessons);
  const catalog = buildCatalog(manifest, items, metadata?.lessons);
  const bank = buildQuestionBank(catalog, items);
  const questionsById = new Map(bank.map(question => [question.id, question]));
  const byKey = new Map(catalog.map(lesson => [lesson.key, lesson]));
  const lessonIndex = new Map(catalog.map((lesson, index) => [lesson.key, index]));
  const recent = recentLessonStore(getAccountId);
  for (const lesson of catalog) {
    const count = bank.filter(question => question.lessonKey === lesson.key).length;
    Object.assign(lesson.modules.exercises, {
      available: count >= 5, count, review: count >= 5 ? 'unverified' : 'missing',
      evidence: '原創練習（AI 輔助），依據本課的學校詞彙、文法與例句編製。'
    });
  }
  let session = readRemedial();
  let objectUrls = [];
  let renderToken = 0;
  let storageAvailable = true;
  let activeRoute;
  let activeUrl;
  let resumeReaderPosition;
  let scrollFrame;

  function readerPosition() {
    const body = lessonPanel.querySelector('.reader-body');
    if (body?.getClientRects().length && body.getBoundingClientRect().top < window.innerHeight) {
      const selector = body.querySelector('[data-sentence-id]') ? '[data-sentence-id]' : '[data-block-id]';
      const target = [...body.querySelectorAll(selector)].find(node => node.getBoundingClientRect().bottom > 100);
      if (target) return target.dataset.sentenceId || target.dataset.blockId;
    }
    const paragraph = [...lessonPanel.querySelectorAll('[data-reading-position]')].find(node => {
      const bounds = node.getBoundingClientRect();
      return bounds.top < window.innerHeight && bounds.bottom > 100;
    });
    return paragraph?.dataset.readingPosition || null;
  }

  function rememberLesson(route, position = null) {
    if (!byKey.has(route.key)) return;
    recent.remember({ key: route.key, module: route.module, itemId: route.itemId, readerPosition: position });
  }

  function saveCoursePosition(link) {
    if (activeUrl !== location.href) return;
    if (activeRoute.view === 'courses') {
      const previous = readNavigation('courses');
      saveNavigation('courses', {
        scroll: window.scrollY,
        link: link?.getAttribute('href') || previous?.link,
        linkSection: link ? link.closest('[data-course-nav]')?.dataset.courseNav : previous?.linkSection,
        linkKind: link ? link.dataset.courseFocus : previous?.linkKind
      });
    }
    if (activeRoute.view === 'lesson') {
      const position = activeRoute.module === 'reading' ? readerPosition() : null;
      saveNavigation('lesson', { scroll: window.scrollY, readerPosition: position });
      if (position && recent.read()[0]?.readerPosition !== position) rememberLesson(activeRoute, position);
    }
  }

  coursesPanel.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    resumeReaderPosition = link.dataset.resumeReader || null;
    saveCoursePosition(link);
  });
  lessonPanel.addEventListener('click', event => {
    if (event.target.closest('a[href^="#/"]')) saveCoursePosition();
  });
  window.addEventListener('scroll', () => {
    clearTimeout(scrollFrame);
    const url = location.href;
    scrollFrame = setTimeout(() => { if (url === location.href) saveCoursePosition(); }, 100);
  }, { passive: true });
  const clearOnlineReader = () => {
    const reader = lessonPanel.querySelector('.online-reading-text');
    reader?.querySelector('audio')?.pause();
    reader?.replaceChildren();
  };
  window.addEventListener('pagehide', () => {
    saveCoursePosition();
    practiceController?.stop();
    if (onlineReader) {
      ++renderToken;
      clearOnlineReader();
    }
  });
  window.addEventListener('pageshow', event => {
    if (onlineReader && event.persisted && activeRoute?.module === 'reading') void navigate();
  });
  window.addEventListener('jp-study-account-changed', () => {
    clearOnlineReader();
    if (activeRoute?.view === 'courses') renderCourses(activeRoute.year);
    if (onlineReader && ['reading', 'listening'].includes(activeRoute?.module)) void navigate();
  });
  window.addEventListener('jp-study-reference-loaded', event => {
    if (activeRoute?.module !== 'grammar' || activeRoute.key !== event.detail) return;
    const section = lessonPanel.querySelector('.lesson-references');
    if (!section) return;
    showReferences(section, activeRoute.key);
    const notice = lessonPanel.querySelector('[data-missing-source]');
    const source = notice && document.getElementById(`source-${activeRoute.itemId}`);
    if (source && section.contains(source)) {
      notice.remove();
      source.focus();
    }
  });

  function save() {
    try {
      localStorage.setItem(REMEDIAL_KEY, JSON.stringify(session));
    } catch {
      storageAvailable = false;
    }
  }

  function renderCourses(year) {
    const practiceLessons = catalog.filter(lesson => lesson.reading).length;
    const recentEntries = recent.read().filter(entry => byKey.has(entry.key) && Object.hasOwn(MODULES, entry.module));
    const recentLink = entry => `<a href="${lessonUrl(entry.key, entry.module, entry.itemId)}" data-resume-reader="${html(entry.readerPosition || '')}">
      ${html(lessonLabel(byKey.get(entry.key)))} · ${MODULES[entry.module]}</a>`;
    coursesPanel.innerHTML = `<header class="course-heading"><p class="eyebrow">大家的日本語 · Year 1–4</p>
      <h1>日語課程</h1></header>
    ${recentEntries.length ? `<section class="course-resume" data-course-nav="recent" aria-labelledby="course-resume-title">
      <h2 id="course-resume-title">繼續上次</h2>${recentLink(recentEntries[0])}
      ${recentEntries.length > 1 ? `<details><summary>其他最近課堂</summary><ul>${recentEntries.slice(1).map(entry => `<li>${recentLink(entry)}</li>`).join('')}</ul></details>` : ''}
    </section>` : ''}
    <div class="course-entries" data-course-nav="actions">
      <a class="course-entry" href="#/library?search=1"><b>跨年搜尋 <span aria-hidden="true">→</span></b><p>搜尋生字、文法同學校補充資料。</p></a>
      <a class="course-entry accent" href="#/remedial"><b>五題快速補弱 <span aria-hidden="true">→</span></b><p>即時解說與教材例句，回到原課重溫錯題。</p></a>
    </div>
    <div class="course-summary">
      <div><b>${catalog.length}</b><span>課堂</span></div>
      ${practiceLessons ? `<div><b>${practiceLessons}</b><span>課內閱讀練習</span></div>` : ''}
    </div>
    <p class="course-note">每課按教材標示來源及核對狀態。</p>
    <nav class="course-year-cards" data-course-nav="years" aria-label="按學年瀏覽">
      ${[1, 2, 3, 4].map(n => `<a class="course-year-card" data-course-year="${n}" href="${courseUrl(year === n ? null : n)}"
        aria-expanded="${year === n}" aria-controls="course-list"><b>第 ${n} 學年</b><span>${catalog.filter(lesson => lesson.schoolYear === n).length} 課</span></a>`).join('')}
    </nav>
    <div id="course-list" data-course-nav="directory" tabindex="-1">${courseList(catalog, year)}</div>`;
  }

  function start(options = {}) {
    session = startSession(session, bank, { ...options, reviewCards: getReviewProgress().cards });
    save();
    if (parseCourseRoute(location.hash).view !== 'remedial') {
      location.hash = '/remedial';
    } else {
      renderRemedial();
      remedialPanel.querySelector('#question-prompt')?.focus();
    }
  }

  function showReferences(section, key) {
    const related = references.filter(item => lessonKey(item) === key);
    section.innerHTML = related.length ? `<h3>學校補充資料</h3>
      <div class="course-material-list">${related.map(materialCard).join('')}</div>` : '';
  }

  async function renderLesson(route) {
    const lesson = byKey.get(route.key);
    const type = route.module;
    if (!lesson) {
      lessonHeading.replaceChildren();
      lessonContent.innerHTML = `<h1>找不到這課</h1>${backLink}`;
      return;
    }
    const module = lesson.modules[type];
    const index = lessonIndex.get(lesson.key);
    const neighbour = (other, label) => other ? `<a href="${lessonUrl(other.key, type)}">${label}<small>${html(lessonLabel(other))}</small></a>` : '';
    lessonHeading.innerHTML = `<a class="back-link" href="${courseUrl(lesson.schoolYear, lesson.key)}">← 第 ${lesson.schoolYear} 學年</a>
      <header class="course-heading"><p class="eyebrow">${html(lesson.book)} · 第 ${lesson.schoolYear} 學年</p>
      <h1>第 ${lesson.lesson} 課</h1></header>
    <nav class="lesson-modules" aria-label="本課學習活動">
      ${Object.entries(MODULES).map(([key, name]) => `<a href="${lessonUrl(lesson.key, key)}" ${key === type ? 'aria-current="page"' : ''}>
        ${name}${badge(lesson.modules[key])}</a>`).join('')}
    </nav>
    <div class="module-heading"><h2>${html(module.title || MODULES[type])}</h2>${badge(module)}</div>
    ${module.evidence ? `<p class="course-note">${html(module.evidence)}</p>` : ''}`;
    lessonContent.innerHTML = `<div id="lesson-module-content"></div>
    <footer class="lesson-footer">
      ${type !== 'exercises' && lesson.modules.exercises.available ? `<a href="${lessonUrl(lesson.key, 'exercises')}">用五題重溫這課 →</a>` : ''}
      <button type="button" id="open-lesson-cards">本課溫習卡</button>
    </footer>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${neighbour(catalog[index - 1], '← 上一課')}${neighbour(catalog[index + 1], '下一課 →')}
    </nav>`;
    lessonPanel.querySelector('#open-lesson-cards').addEventListener('click', () => openReview(lesson, type));
    const content = lessonPanel.querySelector('#lesson-module-content');
    if (type === 'vocabulary' || type === 'grammar') {
      const records = items.filter(item => item.type === type && lessonKey(item) === lesson.key);
      content.innerHTML = `<p class="content-origin">學校教材 · ${module.count} 項</p>
        <div class="course-material-list">${records.map(materialCard).join('')}</div>
        ${type === 'grammar' ? '<div class="lesson-references"></div>' : ''}`;
      if (type === 'grammar') showReferences(content.querySelector('.lesson-references'), lesson.key);
      content.addEventListener('click', event => {
        const button = event.target.closest('[data-material-review]');
        if (!button) return;
        saveCoursePosition();
        openReview(lesson, type, button.dataset.materialReview);
      });
      if (route.itemId) {
        const source = document.getElementById(`source-${route.itemId}`);
        if (source && content.contains(source)) return source;
        content.insertAdjacentHTML('afterbegin', '<p class="course-note" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>');
      }
      return;
    }
    if (type === 'exercises') {
      content.innerHTML = `<article class="exercise-intro"><p class="content-origin">原創練習 · 可選題目 ${module.count} 題</p>
        <p>作答後可查看繁中解說、教材例句與原課連結。</p>
        <button class="course-primary" id="start-lesson-exercises" ${module.available ? '' : 'disabled'}>開始本課五題</button>
        ${lesson.reading ? `<p><a href="${lessonUrl(lesson.key, 'reading')}?mode=questions">做本課閱讀理解 →</a></p>` : ''}</article>`;
      content.querySelector('button').addEventListener('click', () => start({ lessonKey: lesson.key }));
      return;
    }

    const token = renderToken;
    const media = {
      isCurrent: () => token === renderToken,
      getAccountId, onlineReader,
      earlyNarration: Boolean(audioEntry && !audioEntry.hidden),
      vocabulary: items.filter(item => item.type === 'vocabulary' && lessonKey(item) === lesson.key),
      async load(id, mediaType) {
        const response = await privateFetch(assetUrl(id), mediaType);
        const blob = await response.blob();
        if (!media.isCurrent()) return null;
        const url = URL.createObjectURL(blob);
        objectUrls.push(url);
        return url;
      }
    };
    const textbookRecording = Boolean(lesson.modules.listening.online?.paragraphAudio);
    if (type === 'listening' && textbookRecording) {
      if (!media.earlyNarration) await renderListening(content, module, media);
      if (media.isCurrent()) content.insertAdjacentHTML('beforeend',
        `<p><a href="${lessonUrl(lesson.key, 'reading')}">睇課文及播放本段 →</a></p>`);
      return;
    }
    if (!lesson.reading) {
      if (type === 'reading') await renderReading(content, lesson, media, route.itemId);
      if (type === 'listening') await renderListening(content, module, media);
      return;
    }
    const dialogue = type === 'listening' && lesson.local.reading?.kind === 'dialogue'
      && lesson.local.reading.pages.some(page => page.readerId);
    const original = type === 'reading'
      ? Boolean(module.pages?.some(page => page.readerId) || (onlineReader && getAccountId() && module.online)
        || (textbookRecording && module.online && !module.assetId))
      : Boolean(module.audioId || module.online || dialogue);
    const practicePlaceholder = '<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';
    content.innerHTML = `${original ? '<div class="lesson-original"></div>' : ''}
      ${textbookRecording && type === 'reading' ? `<details class="lesson5-extra-practice"${route.mode ? ' open' : ''}>
        <summary>App 原創閱讀練習</summary>${practicePlaceholder}</details>` : practicePlaceholder}
      ${type === 'reading' && !original
        ? referenceLinks(lesson, module.assetId && assetUrl(module.assetId)) : ''}`;
    const originalView = content.querySelector('.lesson-original');
    const practiceView = content.querySelector('.lesson-reading-practice');
    const loadPractice = async () => {
      try {
        let practice = validateReadingPractice(getReading?.(lesson.reading), lesson.key);
        if (!practice) {
          const response = await fetch(lesson.reading, { cache: 'no-cache' });
          if (!response.ok) throw new Error('Missing reading lesson');
          practice = validateReadingPractice(await response.json(), lesson.key);
        }
        if (!practice) throw new Error('Invalid reading lesson');
        if (!media.isCurrent()) return;
        practiceController = renderReadingPractice(practiceView, practice, {
          mode: route.mode,
          listening: type === 'listening',
          hideSpeech: textbookRecording,
          bilingualTranslation: textbookRecording,
          vocabulary: media.vocabulary,
          accountId: getAccountId(),
          speak: !textbookRecording && speak && (text => {
            content.querySelectorAll('audio').forEach(audio => audio.pause());
            return speak(text);
          })
        });
      } catch {
        if (media.isCurrent()) practiceView.innerHTML = '<p class="course-note" role="status">暫時未能載入本課練習。</p>';
      }
    };
    const optionalPractice = content.querySelector('.lesson5-extra-practice');
    if (optionalPractice && !optionalPractice.open) {
      optionalPractice.addEventListener('toggle', () => { if (optionalPractice.open) void loadPractice(); }, { once: true });
    }
    await Promise.all([
      (!optionalPractice || optionalPractice.open) && loadPractice(),
      originalView && (type === 'reading' || dialogue ? renderReading(originalView, lesson, media, route.itemId)
        : renderListening(originalView, module, media))
    ]);
  }

  function questionFeedback(question, answer, index) {
    const lesson = byKey.get(question.lessonKey);
    const source = lessonUrl(question.lessonKey, question.module, question.sourceId);
    const example = lessonUrl(question.lessonKey, question.exampleModule, question.exampleSourceId);
    return `<div class="question-feedback" ${answer.correct ? '' : 'data-incorrect'}>
      <h3 id="question-feedback-title" tabindex="-1">${answer.correct ? '答對了' : '正確答案'} · ${html(question.options.find(option => option.id === question.answerId).text)}</h3>
      <p>${html(question.explanationZh)}</p>
      <blockquote class="feedback-example"><p lang="ja">${html(question.example.ja)}</p><p>${html(question.example.zh)}</p></blockquote>
      <div class="feedback-links"><a href="${source}">回看 ${html(lessonLabel(lesson))} · ${MODULES[question.module]} →</a>
      ${example === source ? '' : `<a href="${example}">查看教材例句 →</a>`}</div>
      <button type="button" class="course-primary" id="next-question">${index === 4 ? '查看五題結果' : '下一題'}</button>
    </div>`;
  }

  function renderRemedial() {
    let active = session.session;
    if (active && !active.ids.every(id => questionsById.has(id))) {
      session = { ...session, session: null };
      save();
      active = null;
    }
    const heading = `${backLink}<header class="course-heading"><p class="eyebrow">原創練習 · AI 輔助</p>
      <h1>五題快速補弱</h1></header>`;
    const wrongCount = Object.keys(session.wrong).filter(id => questionsById.has(id)).length;
    if (!active || active.finished) {
      const results = active?.finished ? `<article class="remedial-result"><h2 tabindex="-1">完成五題</h2>
        <p><b>${Object.values(active.answers).filter(answer => answer.correct).length} / 5</b> 答對</p>
        <ol>${active.ids.map(id => {
          const question = questionsById.get(id);
          return `<li>${active.answers[id].correct ? '答對' : '答錯'} · ${html(question.prompt)}
          <a href="${lessonUrl(question.lessonKey, question.module, question.sourceId)}">${html(lessonLabel(byKey.get(question.lessonKey)))}</a></li>`;
        }).join('')}</ol></article>` : '';
      remedialPanel.innerHTML = `${heading}${results}<div class="remedial-start">
        <h2>選擇練習方式</h2>
        <button type="button" class="course-primary" id="start-quick">開始跨學年五題</button>
        <button type="button" id="start-wrong">跨學年錯題優先</button>
        <p>原創錯題 ${wrongCount} 題 · 已完成 ${session.completed} 組</p>
        <p class="course-note">錯題優先會參考溫習卡及原創題的答錯紀錄。少於五題時會加入標示為「補充溫習」的題目。</p>
      </div>${closeNote}`;
      remedialPanel.querySelector('#start-quick').addEventListener('click', () => start());
      remedialPanel.querySelector('#start-wrong').addEventListener('click', () => start({ wrongOnly: true }));
    } else {
      const question = questionsById.get(active.ids[active.index]);
      const answer = active.answers[question.id];
      const lesson = byKey.get(question.lessonKey);
      const kind = active.supplementIds.includes(question.id) ? '補充溫習' : active.wrongOnly ? '錯題重試' : '原創題';
      remedialPanel.innerHTML = `${heading}<article class="remedial-card">
        <div class="remedial-meta"><b>第 ${active.index + 1} / 5 題</b><span>${kind}</span></div>
        <p>${html(lessonLabel(lesson))} · ${MODULES[question.module]}</p>
        <h2 id="question-prompt" tabindex="-1">${html(question.prompt)}</h2>
        <div class="question-options" role="group" aria-labelledby="question-prompt">${question.options.map(option => {
          const type = !answer ? '' : option.id === question.answerId ? 'option-correct' : option.id === answer.answerId ? 'option-wrong' : '';
          return `<button type="button" data-answer="${option.id}" ${answer ? 'disabled' : ''} class="${type}">${html(option.text)}
            ${type === 'option-correct' ? ' ✓' : ''}</button>`;
        }).join('')}</div>
        ${answer ? questionFeedback(question, answer, active.index) : ''}
      </article>
      <button type="button" id="new-remedial-session">另開一組跨年五題</button>${closeNote}`;
      remedialPanel.querySelectorAll('[data-answer]').forEach(button => button.addEventListener('click', () => {
        session = submitAnswer(session, bank, button.dataset.answer, getReviewProgress().cards);
        save();
        renderRemedial();
        remedialPanel.querySelector('#question-feedback-title')?.focus();
      }));
      remedialPanel.querySelector('#next-question')?.addEventListener('click', () => {
        session = nextQuestion(session);
        save();
        renderRemedial();
        remedialPanel.querySelector('#question-prompt, .remedial-result h2')?.focus();
      });
      remedialPanel.querySelector('#new-remedial-session').addEventListener('click', () => start());
    }
    remedialPanel.querySelector('#remedial-storage-status').textContent = storageAvailable
      ? '補弱練習進度儲存在此瀏覽器。' : '瀏覽器未能儲存補弱進度，重新載入後可能遺失。';
  }

  async function navigate() {
    const route = parseCourseRoute(location.hash);
    const previous = activeRoute;
    const token = ++renderToken;
    practiceController?.stop();
    practiceController = undefined;
    clearOnlineReader();
    activeRoute = route;
    activeUrl = location.href;
    const position = readNavigation(route.view);
    const resume = resumeReaderPosition;
    resumeReaderPosition = null;
    const source = byKey.get(route.key)?.modules.listening.online;
    const earlyAudio = showFirstRecording(source?.paragraphAudio && ['reading', 'listening'].includes(route.module));
    lessonPanel.querySelectorAll('audio').forEach(audio => {
      if (audio !== earlyAudio) audio.pause();
    });
    objectUrls.forEach(url => URL.revokeObjectURL(url));
    objectUrls = [];
    const view = route.view === 'missing' ? 'lesson' : route.view;
    switchView(view, { route: false, lesson: byKey.get(route.key) });
    if (view === 'courses') {
      renderCourses(route.year);
      if (position) {
        const link = [...coursesPanel.querySelectorAll('a')].find(link => link.getAttribute('href') === position.link
          && link.closest('[data-course-nav]')?.dataset.courseNav === position.linkSection
          && link.dataset.courseFocus === position.linkKind);
        const details = link?.closest('details');
        if (details) details.open = true;
        link?.focus({ preventScroll: true });
        window.scrollTo(0, position.scroll);
      } else if (route.lesson) {
        [...coursesPanel.querySelectorAll('.lesson-tile')].find(tile => tile.dataset.lessonKey === route.lesson)
          ?.querySelector('h3 a').focus();
      } else if (route.year && previous?.view === 'courses') {
        coursesPanel.querySelector('#year-lessons-title')?.focus();
      }
    }
    if (view === 'library') restoreLibrary(route, position);
    if (view === 'remedial') renderRemedial();
    if (route.view === 'lesson') {
      const anchor = resume || position?.readerPosition;
      rememberLesson(route, anchor || null);
      const target = await renderLesson(route);
      if (token !== renderToken) return;
      if (anchor) {
        const readerTarget = [...lessonPanel.querySelectorAll('[data-sentence-id], [data-block-id], [data-reading-position]')]
          .find(node => node.dataset.sentenceId === anchor || node.dataset.blockId === anchor || node.dataset.readingPosition === anchor);
        if (readerTarget) readerTarget.scrollIntoView({ block: 'start' });
        else if (position) window.scrollTo(0, position.scroll);
      } else if (position) {
        target?.focus({ preventScroll: true });
        window.scrollTo(0, position.scroll);
      } else target?.focus();
    }
    if (route.view === 'missing') {
      lessonHeading.replaceChildren();
      lessonContent.innerHTML = `<h1>找不到這個頁面</h1>${backLink}`;
    }
  }
  // Hash routes restore their own positions after rendering the destination.
  history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', navigate);
  await navigate();
}
