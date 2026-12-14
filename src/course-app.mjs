import { buildCatalog, courseUrl, lessonKey, lessonUrl, MODULES, moduleStatus, parseCourseRoute, readerBlocks, statusLabel } from './course-catalog.mjs';
import { buildQuestionBank, REMEDIAL_KEY, normalizeRemedial, startSession, submitAnswer, nextQuestion } from './remedial.mjs';
import { escapeHtml as html, studyDetailsHtml } from './study-content.mjs';
import { readNavigation, recentLessonStore, saveNavigation } from './navigation-state.mjs';
import { renderReaderBlocks, renderReaderStudy, validateReaderStudy } from './lesson-reader.mjs';
import { initialiseIntermediateReader, textbookPractice } from './intermediate-reader.mjs';
import { renderIntermediateListening } from './intermediate-listening.mjs';
import { renderIntermediateStudy } from './intermediate-study.mjs';
import { renderUnifiedReading } from './unified-reading.mjs';
import { isY13Lesson, renderY13Study } from './y13-study.mjs';
import { getIntermediateReadingLesson, isIntermediateReaderRoute } from './intermediate-reading-lessons.mjs';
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
const Y3_INTERMEDIATE_TITLES = {
  'y3-intermediate-1-l01': '畳',
  'y3-intermediate-1-l02': '外来語',
  'y3-intermediate-1-l03': '時間よ、止まれ！',
  'y3-intermediate-1-l04': '電話嫌い'
};
const isIntermediateLesson = lesson => Boolean(lesson?.book?.startsWith('中級'));
const lessonModuleEntries = lesson => isIntermediateLesson(lesson)
  ? Object.entries(MODULES)
  : [['vocabulary', '生字'], ['grammar', '文法'], ['listening', '會話'], ['exercises', '練習']];
const moduleLabelFor = (lesson, type) => (!isIntermediateLesson(lesson) && type === 'listening' ? '會話' : MODULES[type]);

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

async function privateFetch(url, type, signal) {
  try {
    const response = await fetch(url, { cache: 'no-store', signal });
    if (!response.ok || !response.headers.get('Content-Type')?.startsWith(type)) {
      throw new Error('私人教材未能載入');
    }
    try {
      const cache = await caches.open(PRIVATE_CACHE);
      if (!signal?.aborted) await cache.put(url, response.clone());
    } catch {
      // Optional media storage must not affect core app readiness.
    }
    return response;
  } catch (error) {
    signal?.throwIfAborted();
    const cached = await cachedPrivate(url);
    if (cached?.headers.get('Content-Type')?.startsWith(type)) return cached;
    throw error;
  }
}

function loadActivities(lessonKey, learningId, signal) {
  if (!learningId) return Promise.resolve(null);
  return privateFetch(assetUrl(learningId), 'application/json', signal).then(response => response.json())
    .then(value => value?.key === lessonKey && value.version === 1 ? value : null)
    .catch(() => null);
}

function accountTranslations(value, blocks) {
  let translations = value.translations;
  if (!translations && typeof value.translationsJson === 'string') {
    try { translations = JSON.parse(value.translationsJson); } catch { return []; }
  }
  if (!translations || typeof translations !== 'object') return [];
  if (Array.isArray(translations)) {
    if (translations.every(entry => typeof entry === 'string')) {
      if (translations.length !== blocks.length) return [];
      translations = Object.fromEntries(blocks.map((block, index) => [block.id, translations[index]]));
    } else {
      translations = Object.fromEntries(translations.filter(entry => entry && (entry.blockId || entry.id))
        .map(entry => [entry.blockId || entry.id, entry.zh ?? entry.text]));
    }
  }
  return blocks.flatMap(({ id }) => typeof translations[id] === 'string' && translations[id].trim()
    ? [[id, translations[id]]] : []);
}

export function prepareIntermediateReader(localPreview, getAccountId, onlineReader) {
  let metadata;
  const loadMetadata = () => {
    if (!localPreview) return undefined;
    metadata ??= privateFetch(META_URL, 'application/json').then(response => response.json()).catch(() => {
      metadata = undefined;
    });
    return metadata;
  };
  const getLesson = async key => (await loadMetadata())?.lessons?.[key];
  const reader = initialiseIntermediateReader({
    local: localPreview,
    async loadReader(lesson, signal) {
      if (!localPreview) {
        const uid = getAccountId();
        if (!uid || !onlineReader) return null;
        const data = await Promise.all(lesson.pages.map(page => onlineReader.load(uid, page.assetId)));
        if (signal?.aborted || getAccountId() !== uid) return null;
        const translations = [];
        const pages = data.flatMap((value, index) => {
          if (!value) return [];
          const page = lesson.pages[index];
          const blocks = value.version === 1 && readerBlocks(JSON.parse(value.readerJson), page);
          const study = blocks && validateReaderStudy(JSON.parse(value.studyJson), page, blocks);
          if (!study) throw new Error('Invalid account reader');
          translations.push(...accountTranslations(value, blocks));
          return { ...page, blocks, study };
        });
        return pages.length ? { pages, activities: { translations: Object.fromEntries(translations) } } : null;
      }

      const source = await getLesson(lesson.key);
      signal?.throwIfAborted();
      const reading = source?.reading;
      const localPages = lesson.pages.map(page => reading?.pages?.find(entry => entry.page === page.page));
      if (localPages.some(page => !page?.readerId)) return null;
      const [prepared, activities] = await Promise.all([
        Promise.all(localPages.map(page => fetchReaderPage(page, signal))),
        loadActivities(lesson.key, reading.learningId, signal)
      ]);
      const audioId = source.listening?.audioId;
      const pages = prepared.map(({ blocks, study }, index) => ({
        ...lesson.pages[index], blocks, study,
        ranges: audioId === lesson.recording.audioId ? paragraphRanges(activities?.audio, localPages[index], blocks, audioId) : []
      }));
      return { pages, activities };
    },
    async getAudio(lesson) {
      const audioId = (await getLesson(lesson.key))?.listening?.audioId;
      if (!audioId) return undefined;
      return { source: assetUrl(audioId), matchesRecording: audioId === lesson.recording.audioId };
    },
    mountSourceDetails(target, lesson) {
      if (localPreview && !lesson.publicReader) return mountPrivateReadingSources(target, getLesson(lesson.key));
    },
    applyRate(entry, audio) {
      audio.after(document.createRange().createContextualFragment(narrationRateControl('reader-narration-rate')));
      initialiseNarrationRate(entry, audio);
    },
    getRate: savedNarrationRate,
    getAccountId,
    signIn: onlineReader?.signIn
  });
  return { reader, loadMetadata };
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

const VERIFIED_COMPLETE_LESSONS = new Set([
  'y4-intermediate-1-l05',
  'y4-intermediate-1-l06',
  'y4-intermediate-1-l07',
  'y4-intermediate-1-l08',
  'y4-intermediate-1-l09',
  'y4-intermediate-1-l10',
  'y4-intermediate-1-l11',
  'y4-intermediate-1-l12'
]);

function tilePill(lesson, type, module, intermediate) {
  const verifiedAll = VERIFIED_COMPLETE_LESSONS.has(lesson.key);
  if (type === 'vocabulary') {
    const label = module.count ? `${module.count} 詞` : '生字';
    return verifiedAll
      ? `<span class="module-status status-verified">${label} · 已核對</span>`
      : `<span class="module-status status-unverified">${label} · 未核對</span>`;
  }
  if (type === 'grammar') {
    const label = module.count ? `${module.count} 項` : '文法';
    return verifiedAll
      ? `<span class="module-status status-verified">${label} · 已核對</span>`
      : `<span class="module-status status-unverified">${label} · 未核對</span>`;
  }
  if (type === 'reading') {
    return intermediate ? '<span class="module-status status-verified">原聲課文 · 已核對</span>' : '';
  }
  if (type === 'listening') {
    if (verifiedAll) return '<span class="module-status status-verified">原聲會話 · 已核對</span>';
    return intermediate
      ? '<span class="module-status status-practice">整理中</span>'
      : '<span class="module-status status-unverified">未核對</span>';
  }
  if (type === 'exercises') {
    return verifiedAll
      ? '<span class="module-status status-verified">互動測驗 · 已核對</span>'
      : '<span class="module-status status-unverified">未核對</span>';
  }
  return '';
}

function tile(lesson) {
  const readingMeta = getIntermediateReadingLesson(lesson.key);
  const intermediate = isIntermediateLesson(lesson);
  const readingTitle = readingMeta?.title || Y3_INTERMEDIATE_TITLES[lesson.key];
  const defaultModule = intermediate ? 'reading' : 'vocabulary';
  return `<article class="lesson-tile" data-lesson-key="${lesson.key}">
    <div class="lesson-tile-head">
      <p>${html(lesson.book)} · 第 ${lesson.lesson} 課</p>
      ${intermediate ? `<span class="lesson-tile-tag">原聲閱讀</span>` : ''}
    </div>
    <h3><a href="${lessonUrl(lesson.key, defaultModule)}" data-course-focus="lesson-title">${readingTitle ? `<span lang="ja">${html(readingTitle)}</span>` : `第 ${lesson.lesson} 課`} <span aria-hidden="true">→</span></a></h3>
    <div class="module-links">${lessonModuleEntries(lesson).map(([type, name]) => {
      if (isY13Lesson(lesson) && ['vocabulary', 'grammar', 'listening', 'exercises'].includes(type)) {
      lessonHeading.replaceChildren();
      const index = lessonIndex.get(lesson.key);
      const records = (type === 'vocabulary' || type === 'grammar')
        ? items.filter(item => item.type === type && lessonKey(item) === lesson.key)
        : [];
      const relatedRefs = type === 'grammar' ? references.filter(item => lessonKey(item) === lesson.key) : [];
      const module = lesson.modules[type];
      const mountListening = type === 'listening' ? async content => {
        const token = renderToken;
        const media = {
          isCurrent: () => token === renderToken,
          getAccountId,
          vocabulary: vocabulary(lesson.key),
          async load(id, mediaType) {
            const response = await privateFetch(assetUrl(id), mediaType);
            const blob = await response.blob();
            if (!media.isCurrent()) return null;
            const url = URL.createObjectURL(blob);
            objectUrls.push(url);
            return url;
          }
        };
        if (module.online?.shared) {
          if (media.isCurrent()) content.insertAdjacentHTML('beforeend',
            `<p><a class="y13-link-btn" href="${lessonUrl(lesson.key, 'reading')}">睇課文及播放本段 →</a></p>`);
          return;
        }
        if (!lesson.reading) {
          await renderListening(content, module, media);
          return;
        }
        const dialogue = lesson.local.reading?.kind === 'dialogue'
          && lesson.local.reading.pages.some(page => page.readerId);
        const original = Boolean(module.audioId || module.online || dialogue);
        const practicePlaceholder = '<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';
        content.innerHTML = `${original ? '<div class="lesson-original"></div>' : ''}${practicePlaceholder}`;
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
              listening: true,
              vocabulary: media.vocabulary,
              accountId: getAccountId(),
              speak: speak && (text => {
                content.querySelectorAll('audio').forEach(audio => audio.pause());
                return speak(text);
              })
            });
          } catch {
            if (media.isCurrent()) practiceView.innerHTML = '<p class="course-note" role="status">暫時未能載入本課練習。</p>';
          }
        };
        await Promise.all([
          loadPractice(),
          originalView && (dialogue ? renderReading(originalView, lesson, media, route.itemId)
            : renderListening(originalView, module, media))
        ]);
      } : undefined;

      if (type === 'exercises') ensureBank();
      studyController = renderY13Study(lessonContent, {
        lesson,
        catalog,
        previousLesson: catalog[index - 1] || null,
        nextLesson: catalog[index + 1] || null,
        type,
        records,
        references: relatedRefs,
        itemId: route.itemId,
        openReview,
        openTools: () => document.querySelector('#open-tools-btn, [data-open-tools]')?.click() || document.querySelector('#tools-dialog')?.showModal?.(),
        savePosition: () => saveCoursePosition(),
        speak,
        startLessonExercises: () => start({ lessonKey: lesson.key }),
        mountListening
      });
      return studyController.focusTarget;
    }
    const module = lesson.modules[type];
      return `<a href="${lessonUrl(lesson.key, type)}"><span>${name}</span>${tilePill(lesson, type, module, intermediate)}</a>`;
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

async function fetchReaderPage(page, signal) {
  const response = await privateFetch(assetUrl(page.readerId), 'application/json', signal);
  const blocks = readerBlocks(await response.json(), page);
  if (!blocks) throw new Error('Invalid reader');
  let study;
  if (page.studyId) {
    try {
      const supplement = await privateFetch(assetUrl(page.studyId), 'application/json', signal);
      study = validateReaderStudy(await supplement.json(), page, blocks);
    } catch {
      // Keep the checked text available if the annotation sidecar is unavailable.
    }
  }
  return { blocks, study };
}

async function loadReader(root, page, isCurrent, extras, audioId, pageData, showScan) {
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
    if (ranges.length) {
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

async function renderReading(content, lesson, media, pageId) {
  const module = lesson.modules.reading;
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
  const activities = loadActivities(lesson.key, module.learningId);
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
    ${module.learningId ? '<details class="official-learning"><summary>課文繁中翻譯同理解練習</summary><div></div></details>' : ''}
    ${privateReadingDownloadControls}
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
      renderReadingPractice(root, practice, { official: true, mode: 'translation',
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
  const refreshStatus = attachPrivateReadingDownload(content, required, media.isCurrent);
  if (page) {
    let imageRequest;
    const showScan = () => imageRequest ??= loadPageImage(content, page, media);
    const scan = content.querySelector('.reader-scan');
    scan.addEventListener('toggle', () => {
      if (!scan.open || page.readerId) return;
      void showScan();
    });
    await loadReader(content, page, media.isCurrent, activities, narration.audioId, pageData, showScan);
  }
  if (media.isCurrent()) await refreshStatus();
}

const privateReadingDownloadControls = `<div class="private-source-actions">
  <button type="button" id="download-private">準備本課閱讀離線副本</button></div>
  <p class="private-offline-status" id="private-offline-status" role="status">正在檢查閱讀離線副本…</p>`;

function attachPrivateReadingDownload(content, required, isCurrent) {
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
    if (!isCurrent()) return;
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
      if (isCurrent()) status.textContent = '離線下載未完成，請保持本機服務連線後重試。';
    } finally {
      button.disabled = false;
    }
  });
  return refreshStatus;
}

function mountPrivateReadingSources(target, sourcePromise) {
  let active = true;
  const isCurrent = () => active && target.isConnected;
  void sourcePromise.then(source => {
    const reading = source?.reading;
    if (!isCurrent() || !reading?.pages?.length) return;
    const required = [];
    if (reading.learningId) required.push([reading.learningId, 'application/json']);
    if (source.listening?.audioId) required.push([source.listening.audioId, 'audio/']);
    for (const page of reading.pages) {
      if (page.readerId) required.push([page.readerId, 'application/json', page]);
      if (page.studyId) required.push([page.studyId, 'application/json', page]);
    }
    if (!required.length) return;
    target.innerHTML = privateReadingDownloadControls;
    void attachPrivateReadingDownload(target, required, isCurrent)();
  });
  return () => { active = false; };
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
    <p class="content-origin">課文朗讀 · 天天日文 · 需連線 · 未逐句核對</p>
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

export function paintEarlyCourses(manifest, { year, getAccountId } = {}) {
  const coursesPanel = document.querySelector('#courses-view');
  if (!coursesPanel || !Array.isArray(manifest?.lessons)) return;
  const catalog = buildCatalog(manifest, [], null);
  const byKey = new Map(catalog.map(lesson => [lesson.key, lesson]));
  const recent = recentLessonStore(getAccountId || (() => ''));
  const recentEntries = recent.read().filter(entry => byKey.has(entry.key) && Object.hasOwn(MODULES, entry.module));
  const featuredEntry = recentEntries[0] || (byKey.has('y4-intermediate-1-l05')
    ? { key: 'y4-intermediate-1-l05', module: 'reading', itemId: null, readerPosition: null } : null);
  const featuredLesson = featuredEntry ? byKey.get(featuredEntry.key) : null;
  const featuredReading = featuredEntry ? (getIntermediateReadingLesson(featuredEntry.key)?.title || Y3_INTERMEDIATE_TITLES[featuredEntry.key]) : null;
  const activeYear = year || featuredLesson?.schoolYear || 4;
  const recentLink = entry => {
    const target = byKey.get(entry.key);
    return `<a href="${lessonUrl(entry.key, entry.module, entry.itemId)}" data-resume-reader="${html(entry.readerPosition || '')}">
      ${html(lessonLabel(target))} · ${moduleLabelFor(target, entry.module)}</a>`;
  };

  coursesPanel.innerHTML = `<header class="course-heading">
    <p class="eyebrow">大家的日本語 · 第 1–4 學年</p>
    <h1>日本語溫習室</h1>
  </header>
  ${featuredLesson ? `<section class="course-hero course-resume" data-course-nav="recent" aria-labelledby="course-resume-title">
    <div class="course-hero-top">
      <span class="course-hero-pill" id="course-resume-title">${recentEntries.length ? '繼續上次學習' : '學習起點'}</span>
      <span class="course-hero-meta">${html(lessonLabel(featuredLesson))}</span>
    </div>
    <h2 class="course-hero-title" lang="ja">${featuredReading ? `第 ${featuredLesson.lesson} 課 · ${html(featuredReading)}` : `第 ${featuredLesson.lesson} 課 · ${moduleLabelFor(featuredLesson, featuredEntry.module)}`}</h2>
    <div class="course-hero-actions">
      <a class="course-primary course-hero-cta" href="${lessonUrl(featuredEntry.key, featuredEntry.module, featuredEntry.itemId)}" data-resume-reader="${html(featuredEntry.readerPosition || '')}">
        ▶ ${recentEntries.length ? `繼續${moduleLabelFor(featuredLesson, featuredEntry.module)}` : '開始閱讀第 5 課'}
      </a>
      <a class="course-hero-sub" href="${lessonUrl(featuredEntry.key, 'vocabulary')}">生字</a>
      <a class="course-hero-sub" href="${lessonUrl(featuredEntry.key, 'grammar')}">文法</a>
      <a class="course-hero-sub" href="${lessonUrl(featuredEntry.key, 'listening')}">${isIntermediateLesson(featuredLesson) ? '聆聽' : '會話'}</a>
    </div>
    ${recentEntries.length > 1 ? `<details class="course-recent-more"><summary>其他最近課堂</summary><ul>${recentEntries.slice(1).map(entry => `<li>${recentLink(entry)}</li>`).join('')}</ul></details>` : ''}
  </section>` : ''}
  <section class="course-browse" aria-label="瀏覽全部課程">
    <div class="course-browse-head">
      <h2>全部課程</h2>
      <nav class="course-year-cards" data-course-nav="years" aria-label="按學年瀏覽">
        ${[1, 2, 3, 4].map(n => `<a class="course-year-card" data-course-year="${n}" href="${courseUrl(n)}"
          aria-expanded="${activeYear === n}" aria-controls="course-list"><b>第 ${n} 學年</b><span>${catalog.filter(lesson => lesson.schoolYear === n).length} 課</span></a>`).join('')}
      </nav>
    </div>
    <div id="course-list" data-course-nav="directory" tabindex="-1">${courseList(catalog, activeYear)}</div>
  </section>`;
}

export async function initialiseCourseApp({ manifest, items, references, switchView, openReview,
  getReviewProgress, getAccountId, restoreLibrary, localPreview, speak, getReading, intermediateReader }) {
  const coursesPanel = document.querySelector('#courses-view');
  const lessonPanel = document.querySelector('#lesson-view');
  const lessonHeading = document.querySelector('#lesson-route-heading');
  const lessonContent = document.querySelector('#lesson-route-content');
  const { reader, loadMetadata } = intermediateReader;
  const vocabulary = key => items.filter(item => item.type === 'vocabulary' && lessonKey(item) === key);
  reader.useCourse({ vocabulary, getReading });
  let practiceController;
  let listeningController;
  let unifiedReadingController;
  let studyController;
  lessonPanel.addEventListener('play', event => {
    if (event.target.tagName !== 'AUDIO') return;
    practiceController?.stop();
    for (const audio of lessonPanel.querySelectorAll('audio')) if (audio !== event.target) audio.pause();
  }, true);
  const remedialPanel = document.querySelector('#remedial-view');
  const metadata = await loadMetadata();
  if (localPreview) initialisePrivateTools(metadata?.lessons);
  const catalog = buildCatalog(manifest, items, metadata?.lessons);
  const byKey = new Map(catalog.map(lesson => [lesson.key, lesson]));
  const lessonIndex = new Map(catalog.map((lesson, index) => [lesson.key, index]));
  const recent = recentLessonStore(getAccountId);
  let bank = null;
  let questionsById = null;
  function ensureBank() {
    if (bank) return bank;
    bank = buildQuestionBank(catalog, items);
    questionsById = new Map(bank.map(question => [question.id, question]));
    const counts = new Map();
    for (const q of bank) counts.set(q.lessonKey, (counts.get(q.lessonKey) || 0) + 1);
    for (const lesson of catalog) {
      const count = counts.get(lesson.key) || 0;
      Object.assign(lesson.modules.exercises, {
        available: count >= 5, count, review: count >= 5 ? 'unverified' : 'missing',
        evidence: '原創練習（AI 輔助），依據本課的學校詞彙、文法與例句編製。'
      });
    }
    return bank;
  }
  for (const lesson of catalog) {
    const approx = lesson.modules.vocabulary.count + lesson.modules.grammar.count;
    Object.assign(lesson.modules.exercises, {
      available: approx >= 5, count: approx, review: approx >= 5 ? 'unverified' : 'missing',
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
    const body = [...lessonPanel.querySelectorAll('.reader-body')].find(node => node.getClientRects().length);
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
  const accountReaderActive = () => {
    const lesson = getIntermediateReadingLesson(activeRoute?.key);
    return !localPreview && lesson && !lesson.publicReader && activeRoute.module === 'reading';
  };
  window.addEventListener('pagehide', () => {
    saveCoursePosition();
    practiceController?.stop();
    listeningController?.dispose();
    listeningController = undefined;
    unifiedReadingController?.dispose();
    unifiedReadingController = undefined;
    studyController?.dispose();
    studyController = undefined;
    reader.stop();
    if (accountReaderActive()) {
      ++renderToken;
      reader.show({ view: 'courses' });
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted && accountReaderActive()) void navigate();
  });
  window.addEventListener('jp-study-account-changed', () => {
    if (activeRoute?.view === 'courses') renderCourses(activeRoute.year);
    if (accountReaderActive() || (!localPreview && !isIntermediateReaderRoute(activeRoute)
        && ['reading', 'listening'].includes(activeRoute?.module))) void navigate();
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
    const recentEntries = recent.read().filter(entry => byKey.has(entry.key) && Object.hasOwn(MODULES, entry.module));
    const featuredEntry = recentEntries[0] || (byKey.has('y4-intermediate-1-l05')
      ? { key: 'y4-intermediate-1-l05', module: 'reading', itemId: null, readerPosition: null } : null);
    const featuredLesson = featuredEntry ? byKey.get(featuredEntry.key) : null;
    const featuredReading = featuredEntry ? (getIntermediateReadingLesson(featuredEntry.key)?.title || Y3_INTERMEDIATE_TITLES[featuredEntry.key]) : null;
    const activeYear = year || featuredLesson?.schoolYear || 4;
    const recentLink = entry => {
      const target = byKey.get(entry.key);
      return `<a href="${lessonUrl(entry.key, entry.module, entry.itemId)}" data-resume-reader="${html(entry.readerPosition || '')}">
        ${html(lessonLabel(target))} · ${moduleLabelFor(target, entry.module)}</a>`;
    };

    coursesPanel.innerHTML = `<header class="course-heading">
      <p class="eyebrow">大家的日本語 · 第 1–4 學年</p>
      <h1>日本語溫習室</h1>
    </header>
    ${featuredLesson ? `<section class="course-hero course-resume" data-course-nav="recent" aria-labelledby="course-resume-title">
      <div class="course-hero-top">
        <span class="course-hero-pill" id="course-resume-title">${recentEntries.length ? '繼續上次學習' : '學習起點'}</span>
        <span class="course-hero-meta">${html(lessonLabel(featuredLesson))}</span>
      </div>
      <h2 class="course-hero-title" lang="ja">${featuredReading ? `第 ${featuredLesson.lesson} 課 · ${html(featuredReading)}` : `第 ${featuredLesson.lesson} 課 · ${moduleLabelFor(featuredLesson, featuredEntry.module)}`}</h2>
      <div class="course-hero-actions">
        <a class="course-primary course-hero-cta" href="${lessonUrl(featuredEntry.key, featuredEntry.module, featuredEntry.itemId)}" data-resume-reader="${html(featuredEntry.readerPosition || '')}">
          ▶ ${recentEntries.length ? `繼續${moduleLabelFor(featuredLesson, featuredEntry.module)}` : '開始閱讀第 5 課'}
        </a>
        <a class="course-hero-sub" href="${lessonUrl(featuredEntry.key, 'vocabulary')}">生字</a>
        <a class="course-hero-sub" href="${lessonUrl(featuredEntry.key, 'grammar')}">文法</a>
        <a class="course-hero-sub" href="${lessonUrl(featuredEntry.key, 'listening')}">${isIntermediateLesson(featuredLesson) ? '聆聽' : '會話'}</a>
      </div>
      ${recentEntries.length > 1 ? `<details class="course-recent-more"><summary>其他最近課堂</summary><ul>${recentEntries.slice(1).map(entry => `<li>${recentLink(entry)}</li>`).join('')}</ul></details>` : ''}
    </section>` : ''}
    <section class="course-browse" aria-label="瀏覽全部課程">
      <div class="course-browse-head">
        <h2>全部課程</h2>
        <nav class="course-year-cards" data-course-nav="years" aria-label="按學年瀏覽">
          ${[1, 2, 3, 4].map(n => `<a class="course-year-card" data-course-year="${n}" href="${courseUrl(n)}"
            aria-expanded="${activeYear === n}" aria-controls="course-list"><b>第 ${n} 學年</b><span>${catalog.filter(lesson => lesson.schoolYear === n).length} 課</span></a>`).join('')}
        </nav>
      </div>
      <div id="course-list" data-course-nav="directory" tabindex="-1">${courseList(catalog, activeYear)}</div>
    </section>`;
  }

  function start(options = {}) {
    session = startSession(session, ensureBank(), { ...options, reviewCards: getReviewProgress().cards });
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
    if (isIntermediateReaderRoute(route) && type === 'reading') {
      lessonHeading.replaceChildren();
      lessonContent.replaceChildren();
      return reader.documentTitle;
    }
    const intermediateLesson = getIntermediateReadingLesson(lesson.key);
    if (intermediateLesson && type === 'listening') {
      lessonHeading.replaceChildren();
      listeningController = renderIntermediateListening(lessonContent, {
        lesson,
        metadata: intermediateLesson,
        module: lesson.modules.listening,
        assetUrl,
        privateFetch,
        openTools: () => document.querySelector('#open-tools-btn, [data-open-tools]')?.click() || document.querySelector('#tools-dialog')?.showModal?.(),
        applyRate: audio => {
          try {
            const saved = Number(localStorage.getItem(NARRATION_RATE_KEY));
            if (saved >= 0.5 && saved <= 2) audio.playbackRate = saved;
          } catch {}
        },
        getRate: () => {
          try { return Number(localStorage.getItem(NARRATION_RATE_KEY)) || 1; } catch { return 1; }
        }
      });
      return listeningController.focusTarget;
    }
    if (intermediateLesson && ['vocabulary', 'grammar', 'exercises'].includes(type)) {
      lessonHeading.replaceChildren();
      const records = type === 'exercises' ? [] : items.filter(item => item.type === type && lessonKey(item) === lesson.key);
      const grammarRecords = type === 'exercises' ? items.filter(item => item.type === 'grammar' && lessonKey(item) === lesson.key) : [];
      const relatedRefs = type === 'grammar' ? references.filter(item => lessonKey(item) === lesson.key) : [];
      const lessonQuestions = type === 'exercises' ? ensureBank().filter(q => q.lessonKey === lesson.key) : [];
      studyController = renderIntermediateStudy(lessonContent, {
        lesson,
        metadata: intermediateLesson,
        type,
        records,
        grammarRecords,
        references: relatedRefs,
        lessonQuestions,
        reviewProgress: getReviewProgress(),
        itemId: route.itemId,
        openReview,
        openTools: () => document.querySelector('#open-tools-btn, [data-open-tools]')?.click() || document.querySelector('#tools-dialog')?.showModal?.(),
        savePosition: () => saveCoursePosition(),
        speak
      });
      return studyController.focusTarget;
    }
    if (type === 'reading') {
      lessonHeading.replaceChildren();
      const index = lessonIndex.get(lesson.key);
      unifiedReadingController = renderUnifiedReading(lessonContent, {
        lesson,
        catalog,
        previousLesson: catalog[index - 1] || null,
        nextLesson: catalog[index + 1] || null,
        assetUrl,
        privateFetch,
        fetchPublicReading: async key => {
          const response = await fetch(`data/reading/${encodeURIComponent(key)}.json`);
          return response.ok ? response.json() : null;
        },
        openTools: () => document.querySelector('#open-tools-btn, [data-open-tools]')?.click() || document.querySelector('#tools-dialog')?.showModal?.(),
        getVocabulary: key => vocabulary(key),
        getAccountId,
        getRate: () => savedNarrationRate(),
        setRate: rate => {
          try { localStorage.setItem(NARRATION_RATE_KEY, String(rate)); } catch {}
        }
      });
      return unifiedReadingController.focusTarget;
    }
    if (isY13Lesson(lesson) && ['vocabulary', 'grammar', 'listening', 'exercises'].includes(type)) {
      lessonHeading.replaceChildren();
      const index = lessonIndex.get(lesson.key);
      const records = (type === 'vocabulary' || type === 'grammar')
        ? items.filter(item => item.type === type && lessonKey(item) === lesson.key)
        : [];
      const relatedRefs = type === 'grammar' ? references.filter(item => lessonKey(item) === lesson.key) : [];
      const module = lesson.modules[type];
      const mountListening = type === 'listening' ? async content => {
        const token = renderToken;
        const media = {
          isCurrent: () => token === renderToken,
          getAccountId,
          vocabulary: vocabulary(lesson.key),
          async load(id, mediaType) {
            const response = await privateFetch(assetUrl(id), mediaType);
            const blob = await response.blob();
            if (!media.isCurrent()) return null;
            const url = URL.createObjectURL(blob);
            objectUrls.push(url);
            return url;
          }
        };
        if (module.online?.shared) {
          if (media.isCurrent()) content.insertAdjacentHTML('beforeend',
            `<p><a class="y13-link-btn" href="${lessonUrl(lesson.key, 'reading')}">睇課文及播放本段 →</a></p>`);
          return;
        }
        if (!lesson.reading) {
          await renderListening(content, module, media);
          return;
        }
        const dialogue = lesson.local.reading?.kind === 'dialogue'
          && lesson.local.reading.pages.some(page => page.readerId);
        const original = Boolean(module.audioId || module.online || dialogue);
        const practicePlaceholder = '<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';
        content.innerHTML = `${original ? '<div class="lesson-original"></div>' : ''}${practicePlaceholder}`;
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
              listening: true,
              vocabulary: media.vocabulary,
              accountId: getAccountId(),
              speak: speak && (text => {
                content.querySelectorAll('audio').forEach(audio => audio.pause());
                return speak(text);
              })
            });
          } catch {
            if (media.isCurrent()) practiceView.innerHTML = '<p class="course-note" role="status">暫時未能載入本課練習。</p>';
          }
        };
        await Promise.all([
          loadPractice(),
          originalView && (dialogue ? renderReading(originalView, lesson, media, route.itemId)
            : renderListening(originalView, module, media))
        ]);
      } : undefined;

      if (type === 'exercises') ensureBank();
      studyController = renderY13Study(lessonContent, {
        lesson,
        catalog,
        previousLesson: catalog[index - 1] || null,
        nextLesson: catalog[index + 1] || null,
        type,
        records,
        references: relatedRefs,
        itemId: route.itemId,
        openReview,
        openTools: () => document.querySelector('#open-tools-btn, [data-open-tools]')?.click() || document.querySelector('#tools-dialog')?.showModal?.(),
        savePosition: () => saveCoursePosition(),
        speak,
        startLessonExercises: () => start({ lessonKey: lesson.key }),
        mountListening
      });
      return studyController.focusTarget;
    }
    const module = lesson.modules[type];
    const index = lessonIndex.get(lesson.key);
    const neighbour = (other, label) => other ? `<a href="${lessonUrl(other.key, type)}">${label}<small>${html(lessonLabel(other))}</small></a>` : '';
    lessonHeading.innerHTML = `<a class="back-link" href="${courseUrl(lesson.schoolYear, lesson.key)}">← 第 ${lesson.schoolYear} 學年</a>
      <header class="course-heading"><p class="eyebrow">${html(lesson.book)} · 第 ${lesson.schoolYear} 學年</p>
      <h1>第 ${lesson.lesson} 課</h1></header>
    <nav class="lesson-modules" aria-label="本課學習活動">
      ${lessonModuleEntries(lesson).map(([key, name]) => `<a href="${lessonUrl(lesson.key, key)}" ${key === type ? 'aria-current="page"' : ''}>
        ${name}</a>`).join('')}
    </nav>
    <div class="module-heading"><h2>${html(module.title || moduleLabelFor(lesson, type))}</h2></div>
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
      ensureBank();
      content.innerHTML = `<article class="exercise-intro"><p class="content-origin">原創練習 · 可選題目 ${module.count} 題</p>
        <p>作答後可查看繁中解說、教材例句與原課連結。</p>
        <button class="course-primary" id="start-lesson-exercises" ${module.available ? '' : 'disabled'}>開始本課五題</button>
        ${isIntermediateLesson(lesson) && lesson.reading ? `<p><a href="${lessonUrl(lesson.key, 'reading')}?mode=questions">做本課閱讀理解 →</a></p>` : ''}</article>`;
      content.querySelector('button').addEventListener('click', () => start({ lessonKey: lesson.key }));
      return;
    }

    const token = renderToken;
    const media = {
      isCurrent: () => token === renderToken,
      getAccountId,
      vocabulary: vocabulary(lesson.key),
      async load(id, mediaType) {
        const response = await privateFetch(assetUrl(id), mediaType);
        const blob = await response.blob();
        if (!media.isCurrent()) return null;
        const url = URL.createObjectURL(blob);
        objectUrls.push(url);
        return url;
      }
    };
    if (type === 'listening' && module.online?.shared) {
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
      ? Boolean(module.pages?.some(page => page.readerId))
      : Boolean(module.audioId || module.online || dialogue);
    const practicePlaceholder = '<div class="lesson-reading-practice"><p role="status">正在載入本課練習…</p></div>';
    content.innerHTML = `${original ? '<div class="lesson-original"></div>' : ''}
      ${practicePlaceholder}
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
          vocabulary: media.vocabulary,
          accountId: getAccountId(),
          speak: speak && (text => {
            content.querySelectorAll('audio').forEach(audio => audio.pause());
            return speak(text);
          })
        });
      } catch {
        if (media.isCurrent()) practiceView.innerHTML = '<p class="course-note" role="status">暫時未能載入本課練習。</p>';
      }
    };
    await Promise.all([
      loadPractice(),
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
    ensureBank();
    let active = session.session;
    if (active && !active.ids.every(id => questionsById.has(id))) {
      session = { ...session, session: null };
      save();
      active = null;
    }
    const heading = `<div class="pillar-switcher" role="navigation" aria-label="溫習功能切換">
      <button type="button" data-sub-view="review">閃卡溫習</button>
      <button type="button" class="active" data-sub-view="remedial" aria-current="page">五題補弱</button>
    </div><header class="course-heading"><p class="eyebrow">原創練習 · AI 輔助</p>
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
        session = submitAnswer(session, ensureBank(), button.dataset.answer, getReviewProgress().cards);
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
    listeningController?.dispose();
    listeningController = undefined;
    unifiedReadingController?.dispose();
    unifiedReadingController = undefined;
    studyController?.dispose();
    studyController = undefined;
    activeRoute = route;
    activeUrl = location.href;
    const position = readNavigation(route.view);
    const resume = resumeReaderPosition;
    resumeReaderPosition = null;
    const preserveEarlyReader = !previous && reader.root && !reader.root.hidden
      && isIntermediateReaderRoute(route) && route.module === 'reading';
    const readerReady = reader.show(route);
    lessonPanel.querySelectorAll('audio').forEach(audio => {
      if (!reader.root?.contains(audio)) audio.pause();
    });
    objectUrls.forEach(url => URL.revokeObjectURL(url));
    objectUrls = [];
    const view = route.view === 'missing' ? 'lesson' : route.view;
    switchView(view, { route: false, lesson: byKey.get(route.key), preserveScroll: preserveEarlyReader });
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
      const pageAnchor = route.module === 'reading' && getIntermediateReadingLesson(route.key)?.pages
        .some(page => `p-${page.page}` === route.itemId) ? route.itemId : null;
      const anchor = resume || position?.readerPosition || pageAnchor;
      rememberLesson(route, anchor || null);
      const target = await renderLesson(route);
      if (anchor) await readerReady;
      if (token !== renderToken) return;
      if (preserveEarlyReader && !position && !anchor) return;
      if (anchor) {
        const readerTarget = [...lessonPanel.querySelectorAll('[data-sentence-id], [data-block-id], [data-reading-position]')]
          .find(node => node.getClientRects().length
            && (node.dataset.sentenceId === anchor || node.dataset.blockId === anchor || node.dataset.readingPosition === anchor));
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
