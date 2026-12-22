import { courseUrl, lessonUrl, MODULES, parseCourseRoute } from './course-catalog.mjs';
import { getIntermediateReadingLesson, intermediateReadingLessons, isIntermediateReaderRoute } from './intermediate-reading-lessons.mjs';
import { hiraganaReading } from './lesson-reader.mjs';
import { isJpy5PilotLesson, renderJpy5Header, REPEAT_ICON_SVG } from './jpy5-pilot.mjs';
import { escapeHtml as html } from './study-content.mjs';
import { showRecordingError } from './recording-status.mjs';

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

  const { key, year, course, lesson, title, pages, recording, previousKey, nextKey } = metadata;
  const isPilot = isJpy5PilotLesson(key);
  const root = host.ownerDocument.createElement('section');
  root.id = 'intermediate-reader-entry';
  root.dataset.lessonKey = key;
  root.dataset.view = module;
  root.dataset.readerModeState = 'original';
  root.dataset.companionTab = 'practice';
  if (isPilot) {
    root.dataset.jpy5Pilot = 'true';
    root.className = 'jpy5-pilot-shell';
    root.innerHTML = `${renderJpy5Header(metadata, 'reading')}
  <nav data-reader-only data-intermediate-controls class="jpy5-secondary-nav" aria-label="閱讀模式">
    <button type="button" data-reader-mode="original" aria-pressed="true" aria-controls="intermediate-reading-text" disabled>課文</button>
    <details class="jpy5-more-menu" data-jpy5-disclosure data-reader-more>
      <summary>更多練習</summary>
      <div class="jpy5-more-dropdown" data-reader-more-menu role="group" aria-label="更多閱讀練習">
        <button type="button" data-jpy5-practice-mode="questions" aria-pressed="true">課後練習</button>
        <button type="button" data-jpy5-practice-mode="wrong" aria-pressed="false">錯題重溫</button>
        <button type="button" data-jpy5-practice-mode="evidence" aria-pressed="false">原文找答案</button>
        <button type="button" data-jpy5-practice-mode="vocabulary" aria-pressed="false">單字練習</button>
        <button type="button" data-jpy5-practice-mode="exam" aria-pressed="false">模擬考試</button>
      </div>
    </details>
  </nav>

  <div data-reader-only class="intermediate-content jpy5-reading-workspace">
    <div class="jpy5-reading-stage">
      <div class="jpy5-article-heading">
        <h1 class="official-reader-title" lang="ja" tabindex="-1">${readerTitle(metadata)}</h1>
        <div class="jpy5-aids" data-reader-mode-controls role="group" aria-label="閱讀輔助開關">
          <button type="button" data-reader-furigana aria-pressed="true" disabled>假名</button>
          <button type="button" data-reader-translation aria-pressed="false" disabled>全文翻譯</button>
          <button type="button" data-reader-sentences aria-pressed="false" disabled>逐句點讀</button>
          <button type="button" data-reader-grammar aria-pressed="false" disabled>文法註釋</button>
        </div>
      </div>
      <p class="intermediate-reader-status" data-audio-loading role="status">正在載入課文…</p>
      <button type="button" class="jpy5-secondary-btn" data-reader-retry hidden>重新載入課文</button>
      <button type="button" class="jpy5-primary-btn" data-reader-sign-in hidden>用 Google 登入</button>
      <article id="intermediate-reading-text" class="reader-body" lang="ja" aria-label="${html(title)}" hidden></article>
      <details data-reader-extension hidden>
        <summary>App 原創延伸閱讀及練習</summary>
        <div data-extension-content></div>
      </details>
    </div>

    <aside class="jpy5-reading-companion" aria-label="閱讀練習">
      <div id="intermediate-reading-practice" data-intermediate-practice hidden></div>
    </aside>
  </div>

  <footer data-reader-only class="jpy5-bottom-footer">
    <details class="jpy5-source-remarks">
      <summary>資料來源與離線副本</summary>
      <p>大家的日本語 ${html(course)}，第 ${lesson} 課，印刷第 ${pages.map(page => page.printedPage).join('、')} 頁。${recording?.url ? '課本原聲由天天日文提供。' : ''}</p>
      <div data-intermediate-source></div>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${neighbour(previousKey, '← 上一課', course)}${neighbour(nextKey, '下一課 →', course)}
    </nav>
  </footer>

  <div id="intermediate-audio-entry" class="intermediate-audio-dock jpy5-audio-dock"${recording?.url ? '' : ' hidden'}>
    <div class="intermediate-player"></div>
    <div class="audio-dock-bar" data-reader-only>
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>課本原聲</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="朗讀進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">
        <option value="0.25">0.25×</option>
        <option value="0.5">0.5×</option>
        <option value="0.75">0.75×</option>
        <option value="1" selected>1×</option>
        <option value="1.25">1.25×</option>
        <option value="1.5">1.5×</option>
        <option value="1.75">1.75×</option>
        <option value="2">2×</option>
      </select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">${REPEAT_ICON_SVG}<span>句</span></button>
    </div>
    <p data-audio-status role="status"></p>
  </div>`;
    host.querySelector('#lesson-route-content').before(root);
    return root;
  }
  root.innerHTML = `<header class="intermediate-header" data-reader-only>
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${courseUrl(year, key)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-lesson-menu">
            <span>第 ${lesson} 課 · ${html(title)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-lesson-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${year} 學年 · ${html(course)}</p>
            ${intermediateReadingLessons.map(entry => `<a href="${lessonUrl(entry.key, 'reading')}"${entry.key === key ? ' aria-current="page"' : ''}>
              <span>第 ${entry.lesson} 課 · ${html(entry.title)}</span>${entry.key === key ? '<small>目前</small>' : ''}
            </a>`).join('')}
          </div>
        </div>
      </div>
      <div class="intermediate-nav-right">
        <div data-reader-display-group>
          <button type="button" class="intermediate-aa-btn" data-reader-display aria-expanded="false" aria-controls="intermediate-display-settings" title="字體與外觀">Aa</button>
          <div id="intermediate-display-settings" data-reader-display-settings role="group" aria-label="字體與外觀設定" hidden>
            <span class="display-setting-label">正文字體</span>
            <div class="display-size-row">
              <button type="button" data-reader-smaller aria-label="縮小正文字體" disabled>A−</button>
              <button type="button" data-reader-larger aria-label="放大正文字體" disabled>A＋</button>
            </div>
            <button type="button" class="display-theme-btn" data-reader-theme>切換夜間模式</button>
          </div>
        </div>
        <button type="button" data-intermediate-tools aria-haspopup="dialog" aria-controls="tools-dialog">⚙ 工具</button>
      </div>
    </div>
    <nav data-intermediate-tabs aria-label="本課學習活動">
      ${Object.entries(MODULES).map(([activity, label]) => `<a href="${lessonUrl(key, activity)}"${activity === 'reading' ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
    </nav>
  </header>

  <div data-reader-only data-intermediate-controls class="intermediate-mobile-bar">
    <div data-reader-segments role="group" aria-label="課文和練習">
      <button type="button" data-reader-mode="original" aria-pressed="true" aria-controls="intermediate-reading-text" disabled>📖 課文</button>
      <button type="button" data-reader-mode="practice" aria-pressed="false" aria-controls="intermediate-reading-practice" disabled>✏️ 課後練習</button>
    </div>
  </div>

  <div data-reader-only class="intermediate-content intermediate-workspace">
    <div class="intermediate-primary-pane">
      <div class="intermediate-title-block">
        <p class="intermediate-kicker">第 ${year} 學年 · ${html(course)} · 第 ${lesson} 課</p>
        <h1 class="official-reader-title" lang="ja" tabindex="-1">${readerTitle(metadata)}</h1>
      </div>
      <div class="intermediate-quick-pills" data-reader-mode-controls role="group" aria-label="閱讀輔助開關">
        <button type="button" data-reader-furigana aria-pressed="true" disabled>假名</button>
        <button type="button" data-reader-translation aria-pressed="false" disabled>全文翻譯</button>
        <button type="button" data-reader-sentences aria-pressed="false" disabled>逐句點讀</button>
          <button type="button" data-reader-grammar aria-pressed="false" disabled>文法註釋</button>
      </div>
      <p class="intermediate-reader-status" data-audio-loading role="status">正在載入課文…</p>
      <button type="button" data-reader-retry hidden>重新載入課文</button>
      <button type="button" class="course-primary" data-reader-sign-in hidden>用 Google 登入</button>
      <article id="intermediate-reading-text" class="reader-body" lang="ja" aria-label="${html(title)}" hidden></article>
      <div class="intermediate-next-cta" data-reader-next-cta hidden>
        <p>讀完課文了嗎？試試課後理解練習鞏固記憶。</p>
        <button type="button" class="course-primary" data-reader-go-practice>完成閱讀 → 開始課後練習</button>
      </div>
      <details class="intermediate-source-features">
        <summary>資料來源與離線副本</summary>
        <p>大家的日本語 ${html(course)}，第 ${lesson} 課，印刷第 ${pages.map(page => page.printedPage).join('、')} 頁。${recording?.url ? '課本原聲由天天日文提供。' : ''}</p>
        <div data-intermediate-source></div>
      </details>
      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${neighbour(previousKey, '← 上一課', course)}${neighbour(nextKey, '下一課 →', course)}
      </nav>
    </div>

    <aside class="intermediate-companion-pane" aria-label="閱讀練習與雙語對照">
      <div class="companion-tabs" role="tablist" aria-label="輔助視窗分頁">
        <button type="button" data-companion-tab="practice" aria-selected="true">課後練習</button>
        <button type="button" data-companion-tab="bilingual" aria-selected="false">雙語對照</button>
      </div>
      <div id="intermediate-reading-practice" data-intermediate-practice hidden></div>
      <div id="intermediate-bilingual-pane" class="intermediate-bilingual-pane" data-intermediate-bilingual hidden></div>
    </aside>
  </div>

  <div id="intermediate-audio-entry" class="intermediate-audio-dock"${recording?.url ? '' : ' hidden'}>
    <div class="intermediate-player"></div>
    <div class="audio-dock-bar" data-reader-only>
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>課本原聲 · 點擊句子或播放全文</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="朗讀進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">
        <option value="0.25">0.25×</option>
        <option value="0.5">0.5×</option>
        <option value="0.75">0.75×</option>
        <option value="1" selected>1×</option>
        <option value="1.25">1.25×</option>
        <option value="1.5">1.5×</option>
        <option value="1.75">1.75×</option>
        <option value="2">2×</option>
      </select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">🔁 句</button>
    </div>
    <p data-audio-status role="status"></p>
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
    audio.onerror = () => showRecordingError(status, audio);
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
