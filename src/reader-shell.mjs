import { courseUrl, lessonUrl, MODULES, parseCourseRoute } from './course-catalog.mjs';
import { getIntermediateReadingLesson, isIntermediateReaderRoute } from './intermediate-reading-lessons.mjs';
import { hiraganaReading } from './lesson-reader.mjs';
import { escapeHtml as html } from './study-content.mjs';

export function intermediateReaderRoute(hash) {
  const route = parseCourseRoute(hash);
  if (!isIntermediateReaderRoute(route)) return null;
  return { route, metadata: getIntermediateReadingLesson(route.key) };
}

function neighbour(key, label, course) {
  if (!key) return '';
  const [, year, lesson] = /^y(\d)-intermediate-1-l(\d{2})$/.exec(key);
  return `<a href="${lessonUrl(key, 'reading')}">${label}<small>第 ${year} 學年 · ${html(course)} · 第 ${Number(lesson)} 課</small></a>`;
}

function readerTitle({ title, titleTokens }) {
  if (!titleTokens?.length) return html(title);
  return titleTokens.map(token => typeof token === 'string' ? html(token)
    : `<ruby>${html(token.text)}<rt>${html(hiraganaReading(token.reading))}</rt></ruby>`).join('');
}

export function mountReaderShell(host, metadata, module) {
  const previous = host.querySelector('#intermediate-reader-entry');
  if (previous?.dataset.lessonKey === metadata.key) {
    previous.dataset.view = module;
    return previous;
  }
  if (previous) removeReaderShell(previous);

  const { key, year, course, lesson, title, pages, recording, extension, previousKey, nextKey } = metadata;
  const root = host.ownerDocument.createElement('section');
  root.id = 'intermediate-reader-entry';
  root.dataset.lessonKey = key;
  root.dataset.view = module;
  root.innerHTML = `<header data-reader-only>
    <div class="intermediate-navigation">
      <a class="intermediate-course-link" href="${courseUrl(year, key)}">← 第${year}學年 ${html(course)} · 第${lesson}課</a>
      <button type="button" data-intermediate-tools aria-haspopup="dialog" aria-controls="tools-dialog">工具</button>
    </div>
    <nav data-intermediate-tabs aria-label="本課學習活動">
      ${Object.entries(MODULES).map(([activity, label]) => `<a href="${lessonUrl(key, activity)}"${activity === 'reading' ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
    </nav>
    <h1 class="official-reader-title" lang="ja" tabindex="-1">${readerTitle(metadata)}</h1>
  </header>
  <div data-intermediate-controls>
    <div id="intermediate-audio-entry"${recording?.url ? '' : ' hidden'}>
      <div class="intermediate-player"></div>
      <p data-audio-status role="status"></p>
    </div>
    <div data-reader-only data-reader-mode-controls>
      <div data-reader-segments role="group" aria-label="課文和練習">
        <button type="button" data-reader-mode="original" aria-pressed="true" aria-controls="intermediate-reading-text" disabled>課文</button>
        <button type="button" data-reader-mode="practice" aria-pressed="false" aria-controls="intermediate-reading-practice" disabled>課後練習</button>
      </div>
      <div data-reader-display-group>
        <button type="button" data-reader-display aria-expanded="false" aria-controls="intermediate-display-settings" disabled>顯示</button>
        <div id="intermediate-display-settings" data-reader-display-settings role="group" aria-label="閱讀顯示" hidden>
          <button type="button" data-reader-furigana aria-pressed="true" disabled>假名</button>
          <button type="button" data-reader-sentences aria-pressed="false" disabled>逐句跟讀</button>
          <button type="button" data-reader-translation aria-pressed="false" disabled>繁中翻譯</button>
          <button type="button" data-reader-smaller aria-label="縮小正文字體" disabled>A−</button>
          <button type="button" data-reader-larger aria-label="放大正文字體" disabled>A＋</button>
        </div>
      </div>
    </div>
  </div>
  <div data-reader-only class="intermediate-content">
    <p class="intermediate-reader-status" data-audio-loading role="status">正在載入課文…</p>
    <button type="button" data-reader-retry hidden>重新載入課文</button>
    <button type="button" class="course-primary" data-reader-sign-in hidden>用 Google 登入</button>
    <article id="intermediate-reading-text" class="reader-body" lang="ja" aria-label="${html(title)}" hidden></article>
    <div id="intermediate-reading-practice" data-intermediate-practice hidden></div>
    ${extension ? `<details class="intermediate-extra-practice">
      <summary>原創延伸閱讀</summary>
      <div data-intermediate-extension></div>
    </details>` : ''}
    <details class="intermediate-source-features">
      <summary>資料來源</summary>
      <p>大家的日本語 ${html(course)}，第 ${lesson} 課，印刷第 ${pages.map(page => page.printedPage).join('、')} 頁。${recording?.url ? '課本原聲由天天日文提供。' : ''}</p>
      <div data-intermediate-source></div>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${neighbour(previousKey, '← 上一課', course)}${neighbour(nextKey, '下一課 →', course)}
    </nav>
  </div>`;
  host.querySelector('#lesson-route-content').before(root);
  return root;
}

export function prepareReaderRecording(root, source, preload = 'metadata') {
  const entry = root.querySelector('#intermediate-audio-entry');
  const status = entry.querySelector('[data-audio-status]');
  let audio = entry.querySelector('audio');
  if (!audio) {
    audio = entry.ownerDocument.createElement('audio');
    audio.controls = true;
    audio.setAttribute('aria-label', '課本原聲');
    audio.textContent = '此瀏覽器未支援音訊播放。';
    audio.onerror = () => { status.textContent = '暫時播唔到原聲，請檢查連線後重試。'; };
    audio.onplaying = () => { status.textContent = ''; };
    entry.querySelector('.intermediate-player').append(audio);
  }
  audio.preload = preload;
  if (source && audio.getAttribute('src') !== source) {
    status.textContent = '';
    audio.setAttribute('src', source);
  }
  return audio;
}

export function removeReaderShell(root) {
  const audio = root.querySelector('audio');
  if (audio) {
    audio.pause();
    audio.onerror = null;
    audio.onplaying = null;
    audio.removeAttribute('src');
    audio.load();
  }
  root.remove();
}

export async function fetchPublicReader(url, signal) {
  const controller = new AbortController();
  const onAbort = () => controller.abort();
  if (signal?.aborted) onAbort();
  signal?.addEventListener('abort', onAbort, { once: true });
  const timeout = setTimeout(onAbort, 12000);
  try {
    const response = await fetch(url, { cache: 'no-cache', mode: 'cors', credentials: 'omit', signal: controller.signal });
    return response.ok ? await response.json() : null;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener('abort', onAbort);
  }
}
