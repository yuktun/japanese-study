import { mountGrammarNotes, readerGrammarTargets } from './grammar-notes.mjs';
import { showRecordingError } from './recording-status.mjs';
import { courseUrl, lessonUrl, MODULES } from './course-catalog.mjs';
import { hiraganaReading } from './lesson-reader.mjs';
import { renderReadingPractice } from './reading-practice.mjs';
import { escapeHtml as html } from './study-content.mjs';
import { dialogueNav, bindY13Header, isIntermediateBook, isY13Lesson, lessonNeighbourSubtitle, renderY13Header } from './y13-study.mjs';

const TEXT_SIZE_KEY = 'jp-study-intermediate-reader-text-size-v1';
const THEME_KEY = 'jp-study-theme';
const DOCK_SPEEDS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const CIRCLED = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫', '⑬', '⑭', '⑮', '⑯', '⑰', '⑱', '⑲', '⑳'];

const Y3_INTERMEDIATE_TITLES = {
  'y3-intermediate-1-l01': '畳',
  'y3-intermediate-1-l02': '外来語',
  'y3-intermediate-1-l03': '時間よ、止まれ！',
  'y3-intermediate-1-l04': '電話嫌い'
};

export const Y3_TTRW_READING_AUDIO = Object.freeze({
  'y3-intermediate-1-l01': {
    url: 'https://ttrw.jp/static/sound/sound202406111718097792.mp3',
    label: '課本原聲 · MP3 2（ttrw.jp）',
    publicReader: 'https://japanese-study-sync-readers.web.app/lesson-01.json',
    sourcePageId: 'intermediate-01-page11-v1',
    ranges: [[7.94, 31.6], [33.7, 66.3], [68.62, 90.22], [92.66, 118.3]],
    sentences: [[7.94, 14.14], [14.9, 19.04], [20.16, 31.6], [33.7, 38.5], [39.18, 45.94], [47.16, 50.62], [52.12, 58.46], [60.24, 66.3], [68.62, 84.76], [86.66, 90.22], [92.66, 101.26], [103.48, 109.18], [110.24, 118.3]]
  },
  'y3-intermediate-1-l02': {
    url: 'https://ttrw.jp/static/sound/sound202406111718098447.mp3',
    label: '課本原聲 · MP3 6（ttrw.jp）',
    publicReader: 'https://japanese-study-sync-readers.web.app/lesson-02.json',
    sourcePageId: 'y3-intermediate-1-l02-p11-reading-v1',
    ranges: [[5.74, 24.24], [24.24, 42.76], [42.76, 73.08], [75.26, 98.58], [100.58, 111.64], [111.64, 122.56]],
    sentences: [[5.74, 10.7], [11.8, 15.38], [15.88, 21.44], [21.44, 24.24], [24.24, 28.24], [29.48, 34.62], [36.32, 42.76], [42.76, 47.68], [48.96, 54.5], [56.02, 60.56], [62.62, 66.08], [67.78, 73.08], [75.26, 79.52], [80.7, 83.52], [84.84, 88.12], [90.44, 98.58], [100.58, 104.2], [105.5, 111.64], [111.64, 117.06], [118.02, 122.56]]
  },
  'y3-intermediate-1-l03': {
    url: 'https://ttrw.jp/static/sound/sound202406111718099311.mp3',
    label: '課本原聲 · MP3 11（ttrw.jp）',
    publicReader: 'https://japanese-study-sync-readers.web.app/lesson-03.json',
    sourcePageId: 'y3-intermediate-1-l03-p11',
    ranges: [[10.08, 26.04], [27.74, 68.42], [70.3, 88.2]],
    sentences: [[10.08, 26.04], [27.74, 31.3], [32.4, 41.94], [42.22, 56.24], [57.88, 68.42], [70.3, 78.06], [78.92, 88.2]]
  },
  'y3-intermediate-1-l04': {
    url: 'https://ttrw.jp/static/sound/sound202406121718175868.mp3',
    label: '課本原聲 · MP3 15（ttrw.jp）',
    publicReader: 'https://japanese-study-sync-readers.web.app/lesson-04.json',
    sourcePageId: 'y3-intermediate-1-l04-p11',
    ranges: [[4.8, 28.88], [30.62, 46.84], [48.4, 61.8], [64.34, 90.7], [92.76, 113.9]],
    sentences: [[4.8, 9.12], [10.28, 20.92], [22.46, 28.88], [30.62, 37.68], [38.66, 44.58], [44.58, 46.84], [48.4, 54.4], [54.4, 61.8], [64.34, 72.08], [72.08, 83.62], [84.88, 90.7], [92.76, 102.38], [104.04, 113.9]]
  }
});

function readSavedSize() {
  try {
    const value = Number(localStorage.getItem(TEXT_SIZE_KEY));
    return value >= 0.95 && value <= 1.9 ? value : 1.15;
  } catch {
    return 1.15;
  }
}

function fmtTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function renderTokens(tokens, fallbackText, showFurigana) {
  if (!Array.isArray(tokens) || !tokens.length) return html(fallbackText || '');
  return tokens.map(token => {
    if (typeof token === 'string') return html(token);
    if (token && typeof token === 'object' && typeof token.text === 'string') {
      if (!showFurigana || !token.reading) return html(token.text);
      return `<ruby>${html(token.text)}<rt>${html(hiraganaReading(token.reading))}</rt></ruby>`;
    }
    return '';
  }).join('');
}

function flattenStudyTokens(studyBlock) {
  if (!studyBlock || !Array.isArray(studyBlock.sentences)) return null;
  const out = [];
  for (const sentence of studyBlock.sentences) {
    if (Array.isArray(sentence?.tokens)) out.push(...sentence.tokens);
  }
  return out.length ? out : null;
}

function normalizePrivateReading(readerJson, studyJson, learningJson, page, lesson) {
  const blocks = Array.isArray(readerJson?.blocks) ? readerJson.blocks : [];
  if (!blocks.length) return null;
  const studyMap = new Map(
    (Array.isArray(studyJson?.blocks) ? studyJson.blocks : []).map(b => [b.blockId, b])
  );
  const translations = learningJson?.translations && typeof learningJson.translations === 'object'
    ? learningJson.translations
    : {};
  const audioPages = learningJson?.audio?.pages && typeof learningJson.audio.pages === 'object'
    ? learningJson.audio.pages
    : {};
  const timingList = page?.assetId && Array.isArray(audioPages[page.assetId])
    ? audioPages[page.assetId]
    : Object.values(audioPages).find(Array.isArray) || [];
  const timingMap = new Map(timingList.map(t => [t.id, t]));

  const fallbackRanges = Y3_TTRW_READING_AUDIO[lesson.key]?.ranges || [];
  const sentenceTimings = Y3_TTRW_READING_AUDIO[lesson.key]?.sentences || [];
  let globalSentenceIdx = 0;
  const paragraphs = blocks.map((block, index) => {
    const id = block.id || `paragraph${index + 1}`;
    const timing = timingMap.get(id);
    const fb = Array.isArray(fallbackRanges[index]) ? fallbackRanges[index] : null;
    const speaker = typeof block.speaker === 'string' && block.speaker ? block.speaker : '';
    const text = typeof block.text === 'string' ? block.text : '';
    const studyBlock = studyMap.get(id);
    const tokens = flattenStudyTokens(studyBlock);
    const sentences = Array.isArray(studyBlock?.sentences)
      ? studyBlock.sentences.map(s => {
          const sIdx = globalSentenceIdx++;
          const stRange = Array.isArray(sentenceTimings[sIdx]) ? sentenceTimings[sIdx] : null;
          return {
            id: s.id || `s-${sIdx}`,
            index: sIdx,
            tokens: Array.isArray(s.tokens) ? s.tokens : [],
            start: stRange ? stRange[0] : null,
            end: stRange ? stRange[1] : null
          };
        })
      : [];
    return {
      id,
      index,
      speaker,
      ja: text,
      zh: typeof translations[id] === 'string' ? translations[id] : '',
      tokens,
      sentences,
      start: Number.isFinite(timing?.start) ? timing.start : (fb ? fb[0] : null),
      end: Number.isFinite(timing?.end) ? timing.end : (fb ? fb[1] : null)
    };
  });

  const blockIndexById = new Map(paragraphs.map((p, i) => [p.id, i]));
  const rawQuestions = Array.isArray(learningJson?.questions) ? learningJson.questions : [];
  const questions = rawQuestions.map(q => {
    let evidence = 0;
    if (typeof q.evidence === 'number' && q.evidence >= 0 && q.evidence < paragraphs.length) {
      evidence = q.evidence;
    } else if (typeof q.evidence === 'string' && blockIndexById.has(q.evidence)) {
      evidence = blockIndexById.get(q.evidence);
    }
    return {
      prompt: q.prompt || '',
      choices: Array.isArray(q.choices) ? q.choices : [],
      answer: Number.isInteger(q.answer) ? q.answer : 0,
      evidence
    };
  });

  const title = learningJson?.title || page?.label || `第 ${lesson.lesson} 課 閱讀`;
  return {
    key: lesson.key,
    sourceType: 'textbook',
    title,
    titleTokens: Array.isArray(learningJson?.titleTokens) ? learningJson.titleTokens : null,
    guide: learningJson?.guide || '',
    printedPage: page?.printedPage || null,
    paragraphs,
    questions
  };
}

function normalizePublicReading(publicJson, lesson) {
  const rawParagraphs = Array.isArray(publicJson?.paragraphs) ? publicJson.paragraphs : [];
  const paragraphs = rawParagraphs.map((p, index) => ({
    id: `paragraph${index + 1}`,
    index,
    speaker: '',
    ja: p.ja || '',
    zh: p.zh || '',
    tokens: Array.isArray(p.tokens) ? p.tokens : null,
    start: null,
    end: null
  }));
  const rawQuestions = Array.isArray(publicJson?.questions) ? publicJson.questions : [];
  const questions = rawQuestions.map(q => ({
    prompt: q.prompt || '',
    choices: Array.isArray(q.choices) ? q.choices : [],
    answer: Number.isInteger(q.answer) ? q.answer : 0,
    evidence: Number.isInteger(q.evidence) && q.evidence >= 0 && q.evidence < paragraphs.length ? q.evidence : 0
  }));
  return {
    key: lesson.key,
    sourceType: 'practice',
    title: publicJson?.title || `第 ${lesson.lesson} 課 閱讀`,
    titleTokens: null,
    guide: publicJson?.guide || '',
    printedPage: null,
    paragraphs,
    questions
  };
}

function toPracticeModel(data) {
  if (!data?.paragraphs?.length || !data?.questions?.length) return null;
  return {
    key: data.key,
    title: data.title,
    guide: data.guide || '閱讀課文後回答理解問題。',
    paragraphs: data.paragraphs.map(p => ({
      ja: p.ja,
      zh: p.zh,
      ...(Array.isArray(p.tokens) ? { tokens: p.tokens } : {})
    })),
    questions: data.questions
  };
}

export function renderUnifiedReading(host, {
  lesson,
  catalog,
  previousLesson,
  nextLesson,
  assetUrl,
  privateFetch,
  fetchPublicReading,
  openTools,
  getVocabulary,
  getAccountId,
  getRate,
  setRate
}) {
  const lifecycle = new AbortController();
  const listen = (el, type, fn) => el?.addEventListener(type, fn, { signal: lifecycle.signal });
  const splitMedia = window.matchMedia('(min-width: 960px)');

  const isIntermediate = Boolean(lesson.book?.startsWith('中級'));
  const yearLessons = isIntermediate
    ? catalog.filter(item => item.schoolYear === lesson.schoolYear && item.book?.startsWith('中級'))
    : catalog.filter(item => item.schoolYear === lesson.schoolYear);
  const readingPrev = isIntermediate && previousLesson && !previousLesson.book?.startsWith('中級')
    ? null
    : previousLesson;
  const readingNext = nextLesson;
  const ttrwAudio = Y3_TTRW_READING_AUDIO[lesson.key] || null;
  const localAudioId = isIntermediate ? lesson.local?.reading?.audioId || lesson.local?.listening?.audioId : null;
  const audioUrl = localAudioId ? assetUrl(localAudioId) : ttrwAudio?.url;
  const audioLabel = ttrwAudio?.label
    || (localAudioId ? '課本原聲 · 點擊段落或播放全文' : '');
  const hasRealAudio = Boolean(audioUrl);

  let showFurigana = true;
  let showTranslation = false;
  let showSentences = true;
  let loopSentence = false;
  let mode = 'original'; // 'original' | 'practice'
  let companionTab = 'practice'; // 'practice' | 'bilingual'
  let practiceMode = 'questions';
  let size = readSavedSize();
  let readingData = null;
  let practiceModel = null;
  let practiceController = null;
  let rendered = false;
  let audioRate = typeof getRate === 'function' ? getRate() : 1;
  let activeSegment = null; // { kind: 'paragraph'|'sentence', index, start, end, pendingSeek }
  let segmentTimer = null;
  const peekedBlocks = new Set();

  const useY13Header = isY13Lesson(lesson);
  const pdfUrl = lesson.local?.reading?.assetId ? assetUrl(lesson.local.reading.assetId) : '';
  const guideUrl = lesson.local?.guide?.assetId ? assetUrl(lesson.local.guide.assetId) : '';
  const neighbourLink = (other, label) => other
    ? `<a href="${lessonUrl(other.key, 'reading')}">${label}<small>${html(lessonNeighbourSubtitle(other, lesson))}</small></a>`
    : '';

  const root = host.ownerDocument.createElement('section');
  root.id = 'unified-reading-entry';
  if (useY13Header) root.dataset.y13Study = 'true';
  root.dataset.lessonKey = lesson.key;
  root.dataset.view = 'reading';
  root.dataset.readerModeState = mode;
  root.dataset.companionTab = companionTab;
  root.style.setProperty('--intermediate-text-size', `${size}rem`);

  const headerHtml = useY13Header
    ? renderY13Header(lesson, catalog, isIntermediate ? 'reading' : 'listening', { section: 'reading' })
    : `<header class="intermediate-header" data-reader-only>
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${courseUrl(lesson.schoolYear, lesson.key)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="unified-lesson-menu">
            <span data-picker-label>第 ${lesson.lesson} 課 · ${html(lesson.book)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="unified-lesson-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${lesson.schoolYear} 學年 · ${html(lesson.book)}</p>
            ${yearLessons.map(entry => `<a href="${lessonUrl(entry.key, 'reading')}"${entry.key === lesson.key ? ' aria-current="page"' : ''}>
              <span>第 ${entry.lesson} 課 · ${html(Y3_INTERMEDIATE_TITLES[entry.key] || entry.book)}</span>${entry.key === lesson.key ? '<small>目前</small>' : ''}
            </a>`).join('')}
          </div>
        </div>
      </div>
      <div class="intermediate-nav-right">
        <div data-reader-display-group>
          <button type="button" class="intermediate-aa-btn" data-reader-display aria-expanded="false" aria-controls="unified-display-settings" title="字體與外觀">Aa</button>
          <div id="unified-display-settings" data-reader-display-settings role="group" aria-label="字體與外觀設定" hidden>
            <span class="display-setting-label">正文字體</span>
            <div class="display-size-row">
              <button type="button" data-reader-smaller aria-label="縮小正文字體">A−</button>
              <button type="button" data-reader-larger aria-label="放大正文字體">A＋</button>
            </div>
            <button type="button" class="display-theme-btn" data-reader-theme>切換夜間模式</button>
          </div>
        </div>
        <button type="button" data-intermediate-tools aria-haspopup="dialog" aria-controls="tools-dialog">⚙ 工具</button>
      </div>
    </div>
    <nav data-intermediate-tabs aria-label="本課學習活動">
      ${Object.entries(MODULES).map(([activity, label]) => `<a href="${lessonUrl(lesson.key, activity)}"${activity === 'reading' ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
    </nav>
  </header>`;

  root.innerHTML = `${headerHtml}
  ${useY13Header && !isIntermediate ? dialogueNav(lesson, 'reading') : ''}

  <div data-reader-only data-intermediate-controls class="intermediate-mobile-bar">
    <div data-reader-segments role="group" aria-label="課文和練習">
      <button type="button" data-reader-mode="original" aria-pressed="true" aria-controls="unified-reading-text" disabled>📖 課文</button>
      <button type="button" data-reader-mode="practice" aria-pressed="false" aria-controls="unified-reading-practice" disabled>✏️ 課後練習</button>
    </div>
  </div>

  <div data-reader-only class="intermediate-content intermediate-workspace">
    <div class="intermediate-primary-pane">
      <div class="intermediate-title-block">
        <span data-reading-origin></span>
        <p class="intermediate-kicker">第 ${lesson.schoolYear} 學年 · ${html(lesson.book)} · 第 ${lesson.lesson} 課</p>
        <h1 class="official-reader-title" lang="ja" tabindex="-1">第 ${lesson.lesson} 課 閱讀</h1>
      </div>
      <div class="intermediate-quick-pills" data-reader-mode-controls role="group" aria-label="閱讀輔助開關">
        <button type="button" data-reader-furigana aria-pressed="true" disabled>假名</button>
        <button type="button" data-reader-translation aria-pressed="false" disabled>全文翻譯</button>
        <button type="button" data-reader-sentences aria-pressed="true" disabled>逐句點讀</button>
        <button type="button" data-reader-grammar aria-pressed="false" disabled>文法註釋</button>
      </div>
      <p class="intermediate-reader-status" data-audio-loading role="status">正在載入課文…</p>
      <article id="unified-reading-text" class="reader-body" lang="ja" hidden></article>
      <div class="intermediate-next-cta" data-reader-next-cta hidden>
        <p>讀完課文了嗎？試試課後理解練習鞏固記憶。</p>
        <button type="button" class="course-primary" data-reader-go-practice>完成閱讀 → 開始課後練習</button>
      </div>
      <details class="intermediate-source-features">
        <summary>資料來源與課本參考</summary>
        <p data-source-note>大家的日本語 ${html(lesson.book)}，第 ${lesson.lesson} 課。${ttrwAudio ? '課本原聲由天天日文提供。' : ''}</p>
        ${(pdfUrl || guideUrl) ? `<div class="private-source-actions">
          ${pdfUrl ? `<a class="original-reference" href="${html(pdfUrl)}" target="_blank" rel="noopener">課本全課 PDF ↗</a>` : ''}
          ${guideUrl ? `<a href="${html(guideUrl)}" target="_blank" rel="noopener">學習輔導用書 PDF ↗</a>` : ''}
        </div>` : ''}
      </details>
      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${neighbourLink(readingPrev, '← 上一課')}${neighbourLink(readingNext, '下一課 →')}
      </nav>
    </div>

    <aside class="intermediate-companion-pane" aria-label="閱讀練習與雙語對照">
      <div class="companion-tabs" role="tablist" aria-label="輔助視窗分頁">
        <button type="button" data-companion-tab="practice" aria-selected="true">課後練習</button>
        <button type="button" data-companion-tab="bilingual" aria-selected="false">雙語對照</button>
      </div>
      <div id="unified-reading-practice" data-intermediate-practice hidden></div>
      <div id="unified-bilingual-pane" class="intermediate-bilingual-pane" data-intermediate-bilingual hidden></div>
    </aside>
  </div>

  <div class="intermediate-audio-dock"${hasRealAudio ? '' : ' hidden'}>
    <div class="intermediate-player">
      ${hasRealAudio ? `<audio preload="metadata" src="${html(audioUrl)}" data-dock-audio></audio>` : ''}
    </div>
    <div class="audio-dock-bar" data-reader-only>
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${html(audioLabel)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="朗讀進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">
        ${DOCK_SPEEDS.map(v => `<option value="${v}"${Math.abs(v - audioRate) < 0.01 ? ' selected' : ''}>${v}×</option>`).join('')}
      </select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">🔁 句</button>
    </div>
    <p data-audio-status role="status"></p>
  </div>`;

  host.replaceChildren(root);

  const find = selector => root.querySelector(selector);
  const pickerGroup = find('[data-lesson-picker-group]');
  const pickerBtn = find('[data-lesson-picker]');
  const pickerMenu = find('[data-lesson-picker-menu]');
  const pickerLabel = find('[data-picker-label]');
  const displayGroup = find('[data-reader-display-group]');
  const displayBtn = find('[data-reader-display]');
  const displaySettings = find('[data-reader-display-settings]');
  const smallerBtn = find('[data-reader-smaller]');
  const largerBtn = find('[data-reader-larger]');
  const themeBtn = find('[data-reader-theme]');
  const toolsBtn = find('[data-intermediate-tools]');
  const modeButtons = [...root.querySelectorAll('[data-reader-mode]')];
  const companionTabs = [...root.querySelectorAll('[data-companion-tab]')];
  const titleEl = find('.official-reader-title');
  const furiganaBtn = find('[data-reader-furigana]');
  const translationBtn = find('[data-reader-translation]');
  const sentencesBtn = find('[data-reader-sentences]');
  const grammarBtn = find('[data-reader-grammar]');
  const statusEl = find('[data-audio-loading]');
  const bodyEl = find('#unified-reading-text');
  const nextCta = find('[data-reader-next-cta]');
  const goPracticeBtn = find('[data-reader-go-practice]');
  const sourceNoteEl = find('[data-source-note]');
  const practiceBody = find('[data-intermediate-practice]');
  const bilingualBody = find('[data-intermediate-bilingual]');
  const dockAudio = find('[data-dock-audio]');
  const dockPlay = find('[data-dock-play]');
  const dockLabel = find('[data-dock-label]');
  const dockTime = find('[data-dock-time]');
  const dockTrack = find('[data-dock-track]');
  const dockFill = find('[data-dock-fill]');
  const dockSpeed = find('[data-dock-speed]');
  const dockLoop = find('[data-dock-loop]');

  const grammar = grammarBtn && mountGrammarNotes(root, lesson.key, {
    toggle: grammarBtn, signal: lifecycle.signal,
    targets: () => readerGrammarTargets(root),
    onChange: enabled => {
      sentencesBtn.setAttribute('aria-pressed', String(showSentences && !enabled && !sentencesBtn.disabled));
      if (enabled && activeSegment?.kind === 'sentence') {
        activeSegment = null;
        dockAudio?.pause();
      }
      renderPassage();
    }
  });

  function syncThemeButton() {
    if (!themeBtn) return;
    const isDark = document.documentElement.dataset.theme === 'dark';
    themeBtn.textContent = isDark ? '切換米白模式' : '切換夜間模式';
  }

  function resize(delta) {
    size = Math.min(1.9, Math.max(0.95, Math.round((size + delta) * 100) / 100));
    root.style.setProperty('--intermediate-text-size', `${size}rem`);
    if (smallerBtn) smallerBtn.disabled = size <= 0.95;
    if (largerBtn) largerBtn.disabled = size >= 1.9;
    if (delta) {
      try { localStorage.setItem(TEXT_SIZE_KEY, String(size)); } catch {}
    }
  }

  function ensurePracticeMounted() {
    if (!practiceModel) return;
    if (practiceController) {
      practiceController.openMode(practiceMode);
      return;
    }
    practiceController = renderReadingPractice(practiceBody, practiceModel, {
      official: readingData?.sourceType === 'textbook',
      embedded: true,
      mode: practiceMode,
      vocabulary: typeof getVocabulary === 'function' ? getVocabulary(lesson.key) : [],
      accountId: typeof getAccountId === 'function' ? getAccountId() : '',
      furigana: showFurigana,
      onModeChange: changed => { practiceMode = changed; }
    });
  }

  function selectCompanionTab(tab) {
    companionTab = tab === 'bilingual' ? 'bilingual' : 'practice';
    root.dataset.companionTab = companionTab;
    for (const btn of companionTabs) {
      btn.setAttribute('aria-selected', String(btn.dataset.companionTab === companionTab));
    }
    const isSplit = splitMedia.matches;
    const showPractice = rendered && Boolean(practiceModel) && (isSplit ? companionTab === 'practice' : mode === 'practice');
    const showBilingual = rendered && isSplit && companionTab === 'bilingual';
    practiceBody.hidden = !showPractice;
    bilingualBody.hidden = !showBilingual;
    if (showPractice) ensurePracticeMounted();
  }

  function selectMode(next) {
    const isPractice = next === 'practice' && Boolean(practiceModel);
    const isSplit = splitMedia.matches;
    mode = isPractice ? 'practice' : 'original';
    root.dataset.readerModeState = mode;
    bodyEl.hidden = !rendered || (!isSplit && isPractice);
    nextCta.hidden = !rendered || !practiceModel || isSplit || isPractice;
    for (const btn of modeButtons) {
      btn.setAttribute('aria-pressed', String(btn.dataset.readerMode === mode));
    }
    if (isPractice && !isSplit) companionTab = 'practice';
    selectCompanionTab(companionTab);
    grammar?.refresh();
  }

  function syncTranslations() {
    translationBtn.setAttribute('aria-pressed', String(showTranslation && !translationBtn.disabled));
    bodyEl.querySelectorAll('.reader-block').forEach(block => {
      const id = block.dataset.blockId;
      const line = block.querySelector('.reader-translation');
      const peek = block.querySelector('.paragraph-peek-button');
      if (!line) return;
      const visible = showTranslation !== peekedBlocks.has(id);
      line.hidden = !visible;
      if (peek) peek.setAttribute('aria-pressed', String(visible));
    });
  }

  function renderParagraphBody(p) {
    if (Array.isArray(p.sentences) && p.sentences.length) {
      return p.sentences.map(s => {
        const clickable = hasRealAudio && showSentences && !grammar?.enabled && Number.isFinite(s.start) && Number.isFinite(s.end);
        const content = renderTokens(s.tokens, '', showFurigana);
        if (!clickable) return `<span class="reader-sentence" data-sentence-index="${s.index}">${content}</span>`;
        const pressed = activeSegment?.kind === 'sentence' && activeSegment.index === s.index;
        return `<span class="reader-sentence" data-sentence-index="${s.index}" role="button" tabindex="0" aria-pressed="${pressed}" aria-label="播放第 ${s.index + 1} 句">${content}</span>`;
      }).join('');
    }
    return renderTokens(p.tokens, p.ja, showFurigana);
  }

  function renderPassage() {
    if (!readingData) return;
    titleEl.innerHTML = renderTokens(readingData.titleTokens, readingData.title, showFurigana);
    if (pickerLabel) pickerLabel.textContent = `第 ${lesson.lesson} 課 · ${readingData.title}`;
    bodyEl.setAttribute('aria-label', readingData.title);

    bodyEl.innerHTML = readingData.paragraphs.map(p => {
      const badge = CIRCLED[p.index] || `第 ${p.index + 1} 段`;
      const showZh = showTranslation !== peekedBlocks.has(p.id);
      const paraActive = activeSegment?.kind === 'paragraph' && activeSegment.index === p.index;
      return `<div class="reader-block" data-block-id="${html(p.id)}">
        <div class="reader-block-head">
          <span class="reader-block-badge">${html(badge)}${p.speaker ? ` · ${html(p.speaker)}` : ''}</span>
          <div class="reader-block-actions">
            ${p.zh ? `<button type="button" class="paragraph-peek-button" data-peek-block="${html(p.id)}" aria-pressed="${showZh}" aria-label="顯示或隱藏第 ${p.index + 1} 段繁中翻譯">譯</button>` : ''}
            ${hasRealAudio && Number.isFinite(p.start) ? `<button type="button" class="paragraph-audio-button" data-speak-para="${p.index}" aria-pressed="${paraActive}" aria-label="播放第 ${p.index + 1} 段">${paraActive ? '⏸ 朗讀中' : '▶ 朗讀'}</button>` : ''}
          </div>
        </div>
        <p>${renderParagraphBody(p)}</p>
        ${p.zh ? `<p class="reader-translation" lang="zh-Hant"${showZh ? '' : ' hidden'}>${html(p.zh)}</p>` : ''}
      </div>`;
    }).join('');
    grammar?.refresh();
  }

  function renderBilingual() {
    if (!readingData) return;
    const withZh = readingData.paragraphs.filter(p => p.zh);
    bilingualBody.replaceChildren();
    if (withZh.length) {
      for (const p of withZh) {
        const card = document.createElement('article');
        card.className = 'bilingual-card';
        const h3 = document.createElement('h3');
        h3.textContent = `第 ${CIRCLED[p.index] || p.index + 1} 段翻譯`;
        const para = document.createElement('p');
        para.lang = 'zh-Hant';
        para.textContent = p.zh;
        card.append(h3, para);
        bilingualBody.append(card);
      }
    } else {
      const empty = document.createElement('p');
      empty.className = 'bilingual-empty';
      empty.textContent = '本課暫未提供逐段繁體中文翻譯。';
      bilingualBody.append(empty);
    }
  }

  // Events
  if (useY13Header) {
    bindY13Header(root, { signal: lifecycle.signal, onOpenTools: openTools });
  } else {
    listen(pickerBtn, 'click', () => {
      const open = pickerBtn.getAttribute('aria-expanded') === 'true';
      pickerBtn.setAttribute('aria-expanded', String(!open));
      pickerMenu.hidden = open;
      displayBtn.setAttribute('aria-expanded', 'false');
      displaySettings.hidden = true;
    });

    listen(displayBtn, 'click', () => {
      const open = displayBtn.getAttribute('aria-expanded') === 'true';
      displayBtn.setAttribute('aria-expanded', String(!open));
      displaySettings.hidden = open;
      pickerBtn.setAttribute('aria-expanded', 'false');
      pickerMenu.hidden = true;
    });

    listen(document, 'click', event => {
      if (!displaySettings.hidden && !displayGroup.contains(event.target)) {
        displayBtn.setAttribute('aria-expanded', 'false');
        displaySettings.hidden = true;
      }
      if (!pickerMenu.hidden && !pickerGroup.contains(event.target)) {
        pickerBtn.setAttribute('aria-expanded', 'false');
        pickerMenu.hidden = true;
      }
    });

    listen(smallerBtn, 'click', () => resize(-0.1));
    listen(largerBtn, 'click', () => resize(0.1));
    listen(themeBtn, 'click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem(THEME_KEY, next); } catch {}
      syncThemeButton();
    });
    listen(toolsBtn, 'click', () => openTools?.());
  }

  listen(furiganaBtn, 'click', () => {
    showFurigana = !showFurigana;
    furiganaBtn.setAttribute('aria-pressed', String(showFurigana));
    renderPassage();
    practiceController?.setFurigana?.(showFurigana);
  });

  listen(translationBtn, 'click', () => {
    showTranslation = !showTranslation;
    peekedBlocks.clear();
    syncTranslations();
  });

  listen(sentencesBtn, 'click', () => {
    if (grammar?.enabled) {
      showSentences = true;
      grammar.setEnabled(false);
    } else showSentences = !showSentences;
    sentencesBtn.setAttribute('aria-pressed', String(showSentences));
    if (!showSentences && activeSegment?.kind === 'sentence') {
      activeSegment = null;
      dockAudio?.pause();
    }
    renderPassage();
  });

  listen(dockLoop, 'click', () => {
    loopSentence = !loopSentence;
    dockLoop.setAttribute('aria-pressed', String(loopSentence));
    if (activeSegment?.kind === 'sentence' && dockLabel) {
      dockLabel.textContent = `逐句點讀 · 第 ${activeSegment.index + 1} 句${loopSentence ? '（重播中）' : ''}`;
    }
  });

  for (const btn of modeButtons) {
    listen(btn, 'click', () => selectMode(btn.dataset.readerMode));
  }
  for (const btn of companionTabs) {
    listen(btn, 'click', () => selectCompanionTab(btn.dataset.companionTab));
  }
  listen(goPracticeBtn, 'click', () => {
    selectMode('practice');
    root.querySelector('.intermediate-workspace')?.scrollIntoView({ block: 'start' });
  });
  listen(splitMedia, 'change', () => selectMode(mode));

  function syncActiveHighlights() {
    bodyEl.querySelectorAll('.paragraph-audio-button').forEach(btn => {
      const isCurrent = activeSegment?.kind === 'paragraph' && Number(btn.dataset.speakPara) === activeSegment.index;
      btn.setAttribute('aria-pressed', String(isCurrent));
      btn.textContent = isCurrent ? '⏸ 朗讀中' : '▶ 朗讀';
    });
    bodyEl.querySelectorAll('.reader-sentence[role="button"]').forEach(el => {
      const isCurrent = activeSegment?.kind === 'sentence' && Number(el.dataset.sentenceIndex) === activeSegment.index;
      el.setAttribute('aria-pressed', String(isCurrent));
    });
    if (dockLabel) {
      if (!activeSegment) dockLabel.textContent = audioLabel || '課本原聲 · 點擊句子或播放全文';
      else if (activeSegment.kind === 'paragraph') dockLabel.textContent = `正在朗讀第 ${CIRCLED[activeSegment.index] || activeSegment.index + 1} 段`;
      else dockLabel.textContent = `逐句點讀 · 第 ${activeSegment.index + 1} 句${loopSentence ? '（重播中）' : ''}`;
    }
  }

  function findSentenceByIndex(sIdx) {
    for (const p of readingData?.paragraphs || []) {
      const found = (p.sentences || []).find(s => s.index === sIdx);
      if (found) return found;
    }
    return null;
  }

  function clearSegmentTimer() {
    if (segmentTimer !== null) {
      clearTimeout(segmentTimer);
      segmentTimer = null;
    }
  }

  function tickSegment() {
    clearSegmentTimer();
    if (!activeSegment || !dockAudio) return;
    if (activeSegment.pendingSeek !== null) {
      if (dockAudio.readyState >= 1) {
        const target = activeSegment.pendingSeek;
        activeSegment.pendingSeek = null;
        try { dockAudio.currentTime = target; } catch {}
      }
      segmentTimer = setTimeout(tickSegment, 25);
      return;
    }
    if (!dockAudio.seeking && activeSegment.end !== null && dockAudio.currentTime >= activeSegment.end - 0.025) {
      if (activeSegment.kind === 'sentence' && loopSentence) {
        try { dockAudio.currentTime = activeSegment.start; } catch {}
        segmentTimer = setTimeout(tickSegment, 25);
        return;
      }
      activeSegment = null;
      dockAudio.pause();
      syncActiveHighlights();
      return;
    }
    if (!dockAudio.paused) segmentTimer = setTimeout(tickSegment, 25);
  }

  function togglePlaySegment(kind, index, start, end) {
    if (!hasRealAudio || !dockAudio || !Number.isFinite(start)) return;
    if (!dockAudio.paused && activeSegment?.kind === kind && activeSegment.index === index) {
      activeSegment = null;
      clearSegmentTimer();
      dockAudio.pause();
      syncActiveHighlights();
      return;
    }
    clearSegmentTimer();
    const attempt = { kind, index, start, end: Number.isFinite(end) ? end : null, pendingSeek: start };
    activeSegment = attempt;
    dockAudio.playbackRate = audioRate;
    if (dockAudio.readyState >= 1) {
      try {
        dockAudio.currentTime = start;
        attempt.pendingSeek = null;
      } catch {}
    }
    syncActiveHighlights();
    dockAudio.play().then(() => {
      if (activeSegment !== attempt) return;
      if (attempt.pendingSeek !== null && dockAudio.readyState >= 1) {
        const target = attempt.pendingSeek;
        attempt.pendingSeek = null;
        try { dockAudio.currentTime = target; } catch {}
      }
      tickSegment();
    }).catch(() => {
      if (activeSegment === attempt) {
        activeSegment = null;
        clearSegmentTimer();
        syncActiveHighlights();
      }
    });
  }

  listen(bodyEl, 'click', event => {
    const peekBtn = event.target.closest('[data-peek-block]');
    if (peekBtn) {
      const blockId = peekBtn.dataset.peekBlock;
      if (peekedBlocks.has(blockId)) {
        peekedBlocks.delete(blockId);
      } else {
        peekedBlocks.add(blockId);
      }
      syncTranslations();
      return;
    }
    const speakBtn = event.target.closest('[data-speak-para]');
    if (speakBtn) {
      const idx = Number(speakBtn.dataset.speakPara);
      const para = readingData?.paragraphs?.[idx];
      if (para) togglePlaySegment('paragraph', idx, para.start, para.end);
      return;
    }
    const sentEl = event.target.closest('.reader-sentence[role="button"]');
    if (sentEl) {
      const sIdx = Number(sentEl.dataset.sentenceIndex);
      const sent = findSentenceByIndex(sIdx);
      if (sent) togglePlaySegment('sentence', sIdx, sent.start, sent.end);
    }
  });

  listen(bodyEl, 'keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const sentEl = event.target.closest('.reader-sentence[role="button"]');
    if (!sentEl) return;
    event.preventDefault();
    const sIdx = Number(sentEl.dataset.sentenceIndex);
    const sent = findSentenceByIndex(sIdx);
    if (sent) togglePlaySegment('sentence', sIdx, sent.start, sent.end);
  });

  // Audio Dock (authentic ttrw.jp / local recording only — no TTS)
  if (hasRealAudio && dockAudio) {
    dockAudio.playbackRate = audioRate;
    listen(dockPlay, 'click', () => {
      if (dockAudio.paused) {
        activeSegment = null;
        dockAudio.playbackRate = audioRate;
        syncActiveHighlights();
        void dockAudio.play().catch(() => {});
      } else {
        activeSegment = null;
        dockAudio.pause();
        syncActiveHighlights();
      }
    });
    const audioStatus = find('[data-audio-status]');
    listen(dockAudio, 'play', () => { dockPlay.textContent = '⏸'; });
    listen(dockAudio, 'playing', () => { audioStatus.replaceChildren(); });
    listen(dockAudio, 'pause', () => {
      dockPlay.textContent = '▶';
      if (!activeSegment) syncActiveHighlights();
    });
    listen(dockAudio, 'ended', () => {
      activeSegment = null;
      dockPlay.textContent = '▶';
      dockFill.style.width = '0%';
      syncActiveHighlights();
    });
    listen(dockAudio, 'loadedmetadata', () => {
      dockTime.textContent = `${fmtTime(dockAudio.currentTime)} / ${fmtTime(dockAudio.duration)}`;
      if (activeSegment?.pendingSeek !== null && activeSegment && dockAudio.readyState >= 1) {
        const target = activeSegment.pendingSeek;
        activeSegment.pendingSeek = null;
        try { dockAudio.currentTime = target; } catch {}
      }
    });
    listen(dockAudio, 'canplay', () => {
      if (activeSegment?.pendingSeek !== null && activeSegment && dockAudio.readyState >= 1) {
        const target = activeSegment.pendingSeek;
        activeSegment.pendingSeek = null;
        try { dockAudio.currentTime = target; } catch {}
      }
    });
    listen(dockAudio, 'timeupdate', () => {
      if (activeSegment && activeSegment.pendingSeek === null && !dockAudio.seeking
        && activeSegment.end !== null && dockAudio.currentTime >= activeSegment.end - 0.03) {
        if (activeSegment.kind === 'sentence' && loopSentence) {
          try { dockAudio.currentTime = activeSegment.start; } catch {}
          return;
        }
        activeSegment = null;
        clearSegmentTimer();
        dockAudio.pause();
        syncActiveHighlights();
        return;
      }
      if (dockAudio.duration > 0) {
        const pct = Math.min(100, (dockAudio.currentTime / dockAudio.duration) * 100);
        dockFill.style.width = `${pct}%`;
        dockTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
        dockTime.textContent = `${fmtTime(dockAudio.currentTime)} / ${fmtTime(dockAudio.duration)}`;
      }
    });
    listen(dockTrack, 'click', event => {
      if (!(dockAudio.duration > 0)) return;
      const rect = dockTrack.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      dockAudio.currentTime = ratio * dockAudio.duration;
    });
    listen(dockAudio, 'error', () => {
      if (ttrwAudio && localAudioId && dockAudio.getAttribute('src') === assetUrl(localAudioId)) {
        dockAudio.src = ttrwAudio.url;
      } else {
        showRecordingError(audioStatus, dockAudio);
      }
    });
  }

  listen(dockSpeed, 'change', () => {
    audioRate = Number(dockSpeed.value) || 1;
    if (dockAudio) {
      dockAudio.defaultPlaybackRate = audioRate;
      dockAudio.playbackRate = audioRate;
      for (const prop of ['preservesPitch', 'webkitPreservesPitch', 'mozPreservesPitch']) {
        if (prop in dockAudio) dockAudio[prop] = true;
      }
    }
    setRate?.(audioRate);
  });

  resize(0);
  syncThemeButton();

  // Load reading data
  (async () => {
    try {
      const localReading = isIntermediate ? lesson.local?.reading : null;
      const verifiedPage = Array.isArray(localReading?.pages)
        ? localReading.pages.find(p => p.readerId)
        : null;
      if (verifiedPage && typeof privateFetch === 'function') {
        try {
          const [readerRes, studyRes, learningRes] = await Promise.all([
            privateFetch(assetUrl(verifiedPage.readerId), 'application/json'),
            verifiedPage.studyId ? privateFetch(assetUrl(verifiedPage.studyId), 'application/json').catch(() => null) : null,
            localReading.learningId ? privateFetch(assetUrl(localReading.learningId), 'application/json').catch(() => null) : null
          ]);
          const readerJson = await readerRes.json();
          const studyJson = studyRes ? await studyRes.json() : null;
          const learningJson = learningRes ? await learningRes.json() : null;
          if (!lifecycle.signal.aborted) {
            readingData = normalizePrivateReading(readerJson, studyJson, learningJson, verifiedPage, lesson);
          }
        } catch {
          readingData = null;
        }
      }
      if (!readingData && ttrwAudio?.publicReader && !lifecycle.signal.aborted) {
        try {
          const cloudRes = await fetch(ttrwAudio.publicReader, { cache: 'no-cache', mode: 'cors', credentials: 'omit', signal: lifecycle.signal });
          if (cloudRes.ok) {
            const cloud = await cloudRes.json();
            if (!lifecycle.signal.aborted && cloud?.version === 1 && cloud.reader?.sourcePageId === ttrwAudio.sourcePageId) {
              readingData = normalizePrivateReading(cloud.reader, cloud.study, cloud, { printedPage: cloud.printedPage, label: cloud.title }, lesson);
            }
          }
        } catch {
          readingData = null;
        }
      }
      if (!readingData && !lifecycle.signal.aborted) {
        const publicJson = await fetchPublicReading(lesson.key);
        if (!lifecycle.signal.aborted && publicJson) {
          readingData = normalizePublicReading(publicJson, lesson);
        }
      }
      if (lifecycle.signal.aborted) return;
      if (!readingData) {
        statusEl.textContent = '本課閱讀資料暫未能載入。';
        return;
      }
      practiceModel = toPracticeModel(readingData);
      const qCount = readingData.questions.length;
      const mobilePracticeBtn = modeButtons.find(b => b.dataset.readerMode === 'practice');
      if (mobilePracticeBtn && qCount) mobilePracticeBtn.textContent = `✏️ 課後練習 (${qCount})`;
      const asidePracticeTab = companionTabs.find(b => b.dataset.companionTab === 'practice');
      if (asidePracticeTab && qCount) asidePracticeTab.textContent = `課後練習 (${qCount})`;

      const practice = readingData.sourceType === 'practice';
      find('[data-reading-origin]').textContent = practice ? 'App 原創延伸閱讀' : '課本原文';
      if (practice) {
        modeButtons.find(button => button.dataset.readerMode === 'original').textContent = '📖 短文';
        sourceNoteEl.textContent = `App 原創延伸閱讀，按${lesson.book}第 ${lesson.lesson} 課的詞彙和文法編寫。${isIntermediate ? '' : '可切換至「原創聆聽」使用合成朗讀。'}`;
      } else if (readingData.printedPage) {
        sourceNoteEl.textContent = `大家的日本語 ${lesson.book}，第 ${lesson.lesson} 課，印刷第 ${readingData.printedPage} 頁。${ttrwAudio ? '課本原聲由天天日文提供。' : ''}`;
      }

      renderPassage();
      renderBilingual();
      rendered = true;
      statusEl.textContent = '';
      if (grammarBtn) grammarBtn.disabled = false;
      furiganaBtn.disabled = !readingData.paragraphs.some(p => Array.isArray(p.tokens) && p.tokens.length);
      translationBtn.disabled = !readingData.paragraphs.some(p => Boolean(p.zh));
      const hasTimedSentences = hasRealAudio && readingData.paragraphs.some(p => (p.sentences || []).some(s => Number.isFinite(s.start) && Number.isFinite(s.end)));
      sentencesBtn.hidden = !hasTimedSentences;
      sentencesBtn.disabled = !hasTimedSentences;
      sentencesBtn.setAttribute('aria-pressed', String(showSentences && hasTimedSentences));
      for (const btn of modeButtons) {
        btn.disabled = btn.dataset.readerMode === 'practice' && !practiceModel;
      }
      syncTranslations();
      selectMode(mode);
    } catch {
      if (!lifecycle.signal.aborted) {
        statusEl.textContent = '載入本課閱讀時發生錯誤，請稍後重試。';
      }
    }
  })();

  return {
    focusTarget: titleEl,
    dispose() {
      lifecycle.abort();
      clearSegmentTimer();
      practiceController?.stop?.();
      if (dockAudio) {
        dockAudio.pause();
        dockAudio.removeAttribute('src');
      }
    }
  };
}
