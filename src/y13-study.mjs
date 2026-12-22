import { courseUrl, lessonUrl, MODULES, moduleStatus, statusLabel } from './course-catalog.mjs';
import { getIntermediateReadingLesson } from './intermediate-reading-lessons.mjs';
import { bindJpy5Header, readPilotTextSize } from './jpy5-pilot.mjs';
import { escapeHtml as html, renderStudyValue, cardExample } from './study-content.mjs';
import { Y13_DIRECTORY_META } from './y13-directory-meta.mjs';
import { updatePracticeGrammar, clearPracticeGrammar } from './practice-grammar.mjs';
import { mountGrammarNotes } from './grammar-notes.mjs';

const Y13_VOCAB_VIEW_KEY = 'jp-study-y13-vocab-view-v1';

export const Y3_INTERMEDIATE_TITLES = Object.freeze({
  'y3-intermediate-1-l01': '畳',
  'y3-intermediate-1-l02': '外来語',
  'y3-intermediate-1-l03': '時間よ、止まれ！',
  'y3-intermediate-1-l04': '電話嫌い'
});

const Y3_INTERMEDIATE_LISTENING = Object.freeze({
  'y3-intermediate-1-l01': {
    key: 'y3-intermediate-1-l01', year: 3, course: '中級 I', lesson: 1, title: '畳',
    previousKey: 'y3-beginner-2-l50', nextKey: 'y3-intermediate-1-l02',
    listening: {
      title: 'お願いがあるんですが',
      titleTokens: ['お', { text: '願', reading: 'ねが' }, 'いがあるんですが'],
      goal: '理由を言って頼む、もう一度頼む、お礼を言う',
      url: 'https://ttrw.jp/static/sound/sound202406111718092665.mp3',
      trackLabel: 'MP3 1',
      publicListening: 'https://japanese-study-sync-readers.web.app/lesson-01-listening.json'
    }
  },
  'y3-intermediate-1-l02': {
    key: 'y3-intermediate-1-l02', year: 3, course: '中級 I', lesson: 2, title: '外来語',
    previousKey: 'y3-intermediate-1-l01', nextKey: 'y3-intermediate-1-l03',
    listening: {
      title: '何のことですか',
      titleTokens: [{ text: '何', reading: 'なん' }, 'のことですか'],
      goal: 'わからないことばの意味を質問する、対処法を確かめる',
      url: 'https://ttrw.jp/static/sound/sound202406111718098329.mp3',
      trackLabel: 'MP3 5',
      publicListening: 'https://japanese-study-sync-readers.web.app/lesson-02-listening.json'
    }
  },
  'y3-intermediate-1-l03': {
    key: 'y3-intermediate-1-l03', year: 3, course: '中級 I', lesson: 3, title: '時間よ、止まれ！',
    previousKey: 'y3-intermediate-1-l02', nextKey: 'y3-intermediate-1-l04',
    listening: {
      title: '遅れそうなんです',
      titleTokens: [{ text: '遅', reading: 'おく' }, 'れそうなんです'],
      goal: '遅れる理由を伝えて謝る、約束の日の変更を頼む',
      url: 'https://ttrw.jp/static/sound/sound202406111718099240.mp3',
      trackLabel: 'MP3 10',
      publicListening: 'https://japanese-study-sync-readers.web.app/lesson-03-listening.json'
    }
  },
  'y3-intermediate-1-l04': {
    key: 'y3-intermediate-1-l04', year: 3, course: '中級 I', lesson: 4, title: '電話嫌い',
    previousKey: 'y3-intermediate-1-l03', nextKey: 'y4-intermediate-1-l05',
    listening: {
      title: '伝言、お願いできますか',
      titleTokens: [{ text: '伝言', reading: 'でんごん' }, '、お', { text: '願', reading: 'ねが' }, 'いできますか'],
      goal: '電話で伝言を頼む・確認する、留守番電話にメッセージを入れる',
      url: 'https://ttrw.jp/static/sound/sound202406121718175638.mp3',
      trackLabel: 'MP3 14',
      publicListening: 'https://japanese-study-sync-readers.web.app/lesson-04-listening.json'
    }
  }
});

export const getY3IntermediateListeningMeta = key => Y3_INTERMEDIATE_LISTENING[key] || null;

export const beginnerDialogueUrl = key => {
  const m = /^y[123]-beginner-[12]-l(\d{2})$/.exec(key || '');
  return m ? `https://japanese-study-sync-readers.web.app/lesson-${m[1]}-dialogue.json` : '';
};

// Previously downloaded transcripts can predate these three translation edits.
// Match only the old wording so later editorial changes always take precedence.
const dialogueCorrections = new Map([
  ['y2-beginner-2-l31', ['所以你們才要分開住啊。', '所以你們才要分開住啊。（開頭說的「單身」，是指調職後暫時獨居。）']],
  ['y2-beginner-2-l40', ['我們每天都有考漢字小考，漢斯考得成績很不錯喔。', '我們每天都有漢字小測，漢斯的成績很不錯。']],
  ['y3-beginner-2-l42', ['我不太想過存錢的事呢。', '我倒沒怎麼想過要存錢。']]
]);

export function dialogueTranslation(key, translation) {
  const correction = dialogueCorrections.get(key);
  return correction && translation === correction[0] ? correction[1] : translation;
}

export function dialogueNav(lesson, active) {
  const sections = [
    ['dialogue', '課本會話', lessonUrl(lesson.key, 'listening')],
    ['reading', '延伸閱讀', lessonUrl(lesson.key, 'reading')],
    ['practice', '原創聆聽', lessonUrl(lesson.key, 'listening', 'practice')]
  ];
  return `<nav class="y13-dialogue-nav" aria-label="會話與延伸練習">
    ${sections.map(([id, title, href]) => `<a href="${href}"${active === id ? ' aria-current="page"' : ''}>${title}</a>`).join('')}
  </nav>`;
}

function renderDialogueTokens(tokens, showFurigana) {
  if (!Array.isArray(tokens)) return '';
  return tokens.map(t => {
    if (typeof t === 'string') return html(t);
    if (t && typeof t === 'object' && typeof t.text === 'string') {
      if (!showFurigana || !t.reading) return html(t.text);
      return `<ruby>${html(t.text)}<rt>${html(t.reading)}</rt></ruby>`;
    }
    return '';
  }).join('');
}

function dialoguePlainText(tokens) {
  if (!Array.isArray(tokens)) return '';
  return tokens.map(t => (typeof t === 'string' ? t : (t?.text || ''))).join('').replace(/\s+/g, '');
}

const SPEAKER_ICON_SVG = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';

export const isY13Lesson = lesson => Boolean(lesson && lesson.schoolYear >= 1 && lesson.schoolYear <= 3);
export const isIntermediateBook = lesson => Boolean(lesson?.book?.startsWith('中級'));

export function lessonTitleFor(lesson) {
  if (!lesson) return '';
  return Y13_DIRECTORY_META[lesson.key]?.title || Y3_INTERMEDIATE_TITLES[lesson.key] || getIntermediateReadingLesson(lesson.key)?.title || '';
}

export function lessonNeighbourSubtitle(other, current) {
  if (!other) return '';
  const title = lessonTitleFor(other);
  const base = `${other.book} 第 ${other.lesson} 課${title ? `・${title}` : ''}`;
  if (current && other.schoolYear !== current.schoolYear) {
    return `第 ${other.schoolYear} 學年 · ${base}`;
  }
  return base;
}

export function y13ModuleEntries(lesson) {
  return isIntermediateBook(lesson)
    ? Object.entries(MODULES)
    : [['vocabulary', '生字'], ['grammar', '文法'], ['listening', '會話'], ['exercises', '練習']];
}

function readSavedVocabView() {
  try {
    const saved = localStorage.getItem(Y13_VOCAB_VIEW_KEY);
    if (saved === 'cards' || saved === 'list') return saved;
  } catch {}
  return 'list';
}

function writeSavedVocabView(view) {
  try {
    localStorage.setItem(Y13_VOCAB_VIEW_KEY, view);
  } catch {}
}

function normalizeCompact(text) {
  return String(text || '').replace(/[\s\u3000・、。,.()（）「」『』\[\]]/g, '').trim();
}

const grammarTitles = {
  "y1-l15-g001": "Vて形＋います",
  "y1-l16-g001": "Vて、Vて、それから～",
  "y2-l28-g001": "Vます形去ます＋ながら",
  "y2-l30-g001": "他動詞て形＋あります",
  "y2-l32-g001": "Vた／Vない＋ほうがいいです",
  "y2-l34-g001": "Vた／Nの＋とおりに",
  "y2-l36-g001": "V辭書形／Vない＋ように",
  "y2-l39-g001": "～て／～で（原因）",
  "y3-l43-g001": "～そうです（看起來／快要）",
  "y3-l47-g001": "～そうです（聽說）",
  "y2-l25-g001": "～たら（條件）",
  "y2-l25-g003": "～ても・～でも（讓步）"
};

export function extractGrammarHeading(pattern, id) {
  const raw = String(pattern || '').trim();
  const title = grammarTitles[id];
  return { shortTitle: title || raw, formation: title && title !== raw ? raw : '' };
}

function nestedExamples(node) {
  return [...(node.examples || []), ...(node.children || []).flatMap(nestedExamples)];
}

const exampleKey = ex => normalizeCompact(typeof ex === 'string' ? ex : ex.ja || ex.text);
const searchKey = text => String(text || '').normalize('NFKC').replace(/\s+/g, '').toLowerCase();

function deduplicateGrammarExplanations(meaningZh, explanationZh) {
  const m = String(meaningZh || '').trim();
  const e = String(explanationZh || '').trim();
  if (!m) return { lead: e, detail: '' };
  if (!e) return { lead: m, detail: '' };
  const nm = normalizeCompact(m);
  const ne = normalizeCompact(e);
  if (ne === nm || ne.startsWith(nm)) return { lead: e, detail: '' };
  if (nm.startsWith(ne)) return { lead: m, detail: '' };
  return { lead: m, detail: e };
}

function findFirstExample(item) {
  if (Array.isArray(item.subpatterns) && item.subpatterns.length) {
    for (const sub of item.subpatterns) {
      if (Array.isArray(sub.examples) && sub.examples.length) {
        return { example: sub.examples[0], fromSubpattern: true };
      }
      if (Array.isArray(sub.children)) {
        for (const child of sub.children) {
          if (Array.isArray(child.examples) && child.examples.length) {
            return { example: child.examples[0], fromSubpattern: true };
          }
        }
      }
    }
  }
  if (Array.isArray(item.examples) && item.examples.length) {
    return { example: item.examples[0], fromSubpattern: false };
  }
  return null;
}

function renderExamplePair(ex, hideZh = false) {
  if (!ex) return '';
  if (typeof ex === 'string') {
    return `<div class="y13-example"><p class="y13-example-ja" lang="ja">${html(ex)}</p></div>`;
  }
  const ja = ex.ja || ex.text || '';
  const zh = ex.zh || ex.meaningZh || '';
  return `<div class="y13-example">
    ${ja ? `<p class="y13-example-ja" lang="ja">${html(ja)}</p>` : ''}
    ${zh ? `<p class="y13-example-zh"${hideZh ? ' hidden' : ''}>${html(zh)}</p>` : ''}
  </div>`;
}

function renderNotesBlock(notes) {
  if (!notes) return '';
  if (typeof notes === 'string') {
    return `<div class="y13-note-box"><p>${html(notes)}</p></div>`;
  }
  if (Array.isArray(notes) && notes.length) {
    return `<div class="y13-note-box"><ul>${notes.map(n => `<li>${typeof n === 'string' ? html(n) : renderStudyValue(n)}</li>`).join('')}</ul></div>`;
  }
  if (typeof notes === 'object') {
    return `<div class="y13-note-box">${renderStudyValue(notes)}</div>`;
  }
  return '';
}

function renderSubpatternNode(node, { depth = 0, openByDefault = false, hideZh = false } = {}) {
  const headingParts = [];
  if (node.number) headingParts.push(node.number);
  if (node.pattern) headingParts.push(node.pattern);
  else if (node.title) headingParts.push(node.title);
  const heading = headingParts.join(' ').trim() || '用法細項';
  const examples = Array.isArray(node.examples) ? node.examples : [];
  const children = Array.isArray(node.children) ? node.children : [];
  const hasNested = children.length > 0;
  const exCount = examples.length;

  const bodyHtml = `
    ${node.explanationZh ? `<p class="y13-sub-explain">${html(node.explanationZh)}</p>` : ''}
    ${node.meaningZh && node.meaningZh !== node.explanationZh ? `<p class="y13-sub-explain">${html(node.meaningZh)}</p>` : ''}
    ${node.notes ? renderNotesBlock(node.notes) : ''}
    ${node.table ? `<div class="y13-sub-extra">${renderStudyValue(node.table)}</div>` : ''}
    ${examples.length ? `<div class="y13-example-list">${examples.map(ex => renderExamplePair(ex, hideZh)).join('')}</div>` : ''}
    ${hasNested ? `<div class="y13-sub-children">${children.map(child => renderSubpatternNode(child, { depth: depth + 1, openByDefault: true, hideZh })).join('')}</div>` : ''}
  `;

  if (depth > 0) {
    return `<div class="y13-child-group">
      <h4 class="y13-child-title" lang="ja">${html(heading)}</h4>
      ${bodyHtml}
    </div>`;
  }

  return `<details class="y13-subpattern"${openByDefault ? ' open' : ''}>
    <summary>
      <span class="y13-sub-heading" lang="ja">${html(heading)}</span>
      ${exCount ? `<span class="y13-sub-count">${exCount} 例句</span>` : (hasNested ? `<span class="y13-sub-count">${children.length} 細項</span>` : '')}
    </summary>
    <div class="y13-sub-body">${bodyHtml}</div>
  </details>`;
}

export function renderY13Header(lesson, catalog, activeModule, { title, section } = {}) {
  const yearLessons = (catalog || []).filter(entry => entry.schoolYear === lesson.schoolYear);
  const books = [...new Set(yearLessons.map(entry => entry.book))];
  const shortTitle = title || lessonTitleFor(lesson);
  const tabs = y13ModuleEntries(lesson);
  const targetUrl = entry => {
    if (activeModule === 'reading' && !isIntermediateBook(entry)) return lessonUrl(entry.key, 'listening');
    if (activeModule === 'listening' && !isIntermediateBook(entry)) {
      if (section === 'reading') return lessonUrl(entry.key, 'reading');
      if (section === 'practice') return lessonUrl(entry.key, 'listening', 'practice');
    }
    return lessonUrl(entry.key, activeModule);
  };

  return `<header class="y13-study-header" data-y13-header>
    <div class="y13-header-top">
      <a class="y13-back-course" href="${courseUrl(lesson.schoolYear, lesson.key)}">← 課程</a>
      <details class="y13-lesson-picker" data-jpy5-disclosure>
        <summary aria-label="第 ${lesson.schoolYear} 學年 ${html(lesson.book)} 第 ${lesson.lesson} 課，切換課次">
          <span class="y13-picker-text">
            <span class="y13-picker-meta">第 ${lesson.schoolYear} 學年 · ${html(lesson.book)}</span>
            <span class="y13-picker-lesson">第 ${lesson.lesson} 課${shortTitle ? `<span lang="ja">・${html(shortTitle)}</span>` : ''}</span>
          </span>
        </summary>
        <nav class="jpy5-popover y13-lesson-menu" aria-label="切換課次">
          <a class="jpy5-hub-link" href="${courseUrl(lesson.schoolYear, lesson.key)}">第 ${lesson.schoolYear} 學年課程目錄</a>
          ${books.map(book => {
            const entries = yearLessons.filter(entry => entry.book === book);
            return `<p class="y13-menu-book">${html(book)}</p>
              ${entries.map(entry => {
                const entryTitle = lessonTitleFor(entry);
                return `<a href="${targetUrl(entry)}"${entry.key === lesson.key ? ' aria-current="page"' : ''}>
                  <span>第 ${entry.lesson} 課</span>
                  ${entryTitle ? `<span lang="ja">${html(entryTitle)}</span>` : `<span class="y13-menu-book-sub">${html(entry.book)}</span>`}
                </a>`;
              }).join('')}`;
          }).join('')}
        </nav>
      </details>

      <div class="y13-top-actions">
        <details class="jpy5-display" data-jpy5-disclosure data-reader-display-group>
          <summary aria-label="文字大小與顯示設定" title="文字大小">Aa</summary>
          <div class="jpy5-popover jpy5-display-panel" role="group" aria-label="學習頁文字大小">
            <p class="jpy5-panel-label">文字大小</p>
            <div class="jpy5-size-presets">
              <button type="button" data-jpy5-size-preset="1" aria-pressed="false">較小</button>
              <button type="button" data-jpy5-size-preset="1.15" aria-pressed="true">標準</button>
              <button type="button" data-jpy5-size-preset="1.35" aria-pressed="false">較大</button>
            </div>
            <div class="jpy5-size-steppers">
              <button type="button" data-reader-smaller aria-label="縮小正文字體">A−</button>
              <button type="button" data-reader-larger aria-label="放大正文字體">A＋</button>
            </div>
          </div>
        </details>

        <details class="jpy5-utilities" data-jpy5-disclosure>
          <summary aria-label="工具選單">工具</summary>
          <div class="jpy5-popover jpy5-utility-panel">
            <nav class="jpy5-utility-nav" aria-label="網站導覽">
              <a href="#/courses">首頁</a>
              <a href="${courseUrl(lesson.schoolYear, lesson.key)}">課程</a>
              <a href="#/review">溫習</a>
              <a href="#/library">查閱</a>
            </nav>
            <label class="jpy5-theme-control">
              <span>主題</span>
              <select data-jpy5-theme-select aria-label="頁面主題">
                <option value="auto">自動</option>
                <option value="light">光亮</option>
                <option value="dark">深色</option>
              </select>
            </label>
            <button type="button" class="jpy5-utility-btn" data-intermediate-tools aria-haspopup="dialog" aria-controls="tools-dialog">帳號同步與離線包</button>
          </div>
        </details>
      </div>
    </div>

    <nav class="y13-primary-switcher" aria-label="本課學習導覽">
      <div class="y13-primary-tabs" data-tab-count="${tabs.length}">
        ${tabs.map(([activity, label]) => `<a href="${lessonUrl(lesson.key, activity)}"${activity === activeModule ? ' class="active" aria-current="page"' : ''}>${label}</a>`).join('')}
      </div>
    </nav>
  </header>`;
}

export function bindY13Header(root, { signal, onOpenTools, onSizeChange } = {}) {
  return bindJpy5Header(root, {
    signal,
    initialSize: readPilotTextSize(1.15),
    onOpenTools,
    onSizeChange
  });
}

function renderNeighbourNav(lesson, previousLesson, nextLesson, moduleType, section) {
  const linkFor = (other, label) => {
    if (!other) return '';
    const targetMod = moduleType === 'reading' && !isIntermediateBook(other) ? 'listening' : moduleType;
    return `<a class="y13-neighbour-link" href="${lessonUrl(other.key, targetMod, !isIntermediateBook(other) && section === 'practice' ? section : null)}">
      <span class="y13-neighbour-dir">${label}</span>
      <span class="y13-neighbour-title">${html(lessonNeighbourSubtitle(other, lesson))}</span>
    </a>`;
  };
  if (!previousLesson && !nextLesson) return '';
  return `<nav class="y13-neighbours" aria-label="按教材次序轉課">
    ${linkFor(previousLesson, '← 上一課')}
    ${linkFor(nextLesson, '下一課 →')}
  </nav>`;
}

function renderSourceDisclosure(records, module) {
  const files = [...new Set(records.map(r => r.source?.filename).filter(Boolean))];
  const pages = [...new Set(records.map(r => r.source?.page).filter(p => p !== undefined && p !== null && p !== ''))];
  const st = module ? moduleStatus(module) : 'unverified';
  const stText = module ? statusLabel(module) : '未核對';
  if (!files.length && !module?.evidence) return '';
  return `<details class="y13-source-disclosure">
    <summary>資料來源與核對狀態</summary>
    <div class="y13-source-body">
      <p><span class="y13-status-pill status-${st}">${html(stText)}</span></p>
      ${files.length ? `<p>教材檔案：${html(files.join('、'))}${pages.length ? `（第 ${html(pages.join(', '))} 頁）` : ''}</p>` : ''}
      ${module?.evidence ? `<p>${html(module.evidence)}</p>` : ''}
    </div>
  </details>`;
}

export function renderY13Study(host, {
  lesson,
  catalog,
  previousLesson,
  nextLesson,
  type,
  records = [],
  references = [],
  itemId = null,
  openReview,
  openTools,
  savePosition,
  speak,
  startLessonExercises,
  localPreview,
  assetUrl,
  privateFetch,
  mountListening
}) {
  const controller = new AbortController();
  const { signal } = controller;
  const module = lesson.modules[type];
  const root = host.ownerDocument.createElement('section');
  root.id = 'y13-study-entry';
  root.tabIndex = -1;
  root.dataset.y13Study = 'true';
  root.dataset.lessonKey = lesson.key;
  root.dataset.module = type;

  root.innerHTML = `${renderY13Header(lesson, catalog, type, { section: itemId })}
    <div class="y13-main">
      <div class="y13-prose" data-y13-body></div>
      <div class="y13-prose y13-bottom-block" data-y13-bottom></div>
    </div>`;

  host.replaceChildren(root);
  bindY13Header(root, { signal, onOpenTools: openTools });

  const bodyEl = root.querySelector('[data-y13-body]');
  const bottomEl = root.querySelector('[data-y13-bottom]');

  let focusTarget = root;

  if (type === 'vocabulary') {
    let view = itemId ? 'list' : readSavedVocabView();
    let query = '';
    let cardIndex = 0;
    let cardFlipped = false;

    const renderVocab = () => {
      const normalizedQuery = searchKey(query);
      const filtered = normalizedQuery
        ? records.filter(r => [r.kanji, r.kana, r.meaningZh, r.category]
          .some(field => searchKey(field).includes(normalizedQuery)))
        : records;

      const segHtml = `<div class="y13-segmented" role="tablist" aria-label="生字檢視方式">
        <button type="button" role="tab" data-vocab-view="cards" aria-selected="${view === 'cards'}">生字卡</button>
        <button type="button" role="tab" data-vocab-view="list" aria-selected="${view === 'list'}">詞表與搜尋</button>
      </div>`;

      if (view === 'list') {
        const rowsHtml = filtered.length
          ? `<ul class="y13-vocab-list">${filtered.map(item => {
              const hasKanji = Boolean(item.kanji && item.kanji.trim());
              const headword = hasKanji ? item.kanji : (item.kana || '');
              const showReading = Boolean(hasKanji && item.kana && normalizeCompact(item.kanji) !== normalizeCompact(item.kana));
              const hasExtra = Boolean(item.notes || (Array.isArray(item.examples) && item.examples.length) || item.supplementary);
              return `<li class="y13-vocab-row" id="source-${html(item.id)}" tabindex="-1">
                <div class="y13-vocab-main">
                  <div class="y13-vocab-head">
                    <span class="y13-vocab-term" lang="ja">${html(headword)}</span>
                    ${showReading ? `<span class="y13-vocab-kana" lang="ja">${html(item.kana)}</span>` : ''}
                  </div>
                  <p class="y13-vocab-meaning">${html(item.meaningZh || '')}</p>
                  ${hasExtra ? `<details class="y13-vocab-more">
                    <summary>補充</summary>
                    <div class="y13-vocab-more-body">
                      ${item.category ? `<p class="y13-meta-line">分類：${html(item.category)}</p>` : ''}
                      ${item.notes ? renderNotesBlock(item.notes) : ''}
                      ${Array.isArray(item.examples) && item.examples.length ? `<div class="y13-example-list">${item.examples.map(ex => renderExamplePair(ex, false)).join('')}</div>` : ''}
                      ${item.supplementary ? `<div class="y13-sub-extra"><strong>AI 補充說明</strong>${renderStudyValue(Object.fromEntries(Object.entries(item.supplementary).filter(([k]) => k !== 'contentSource')))}</div>` : ''}
                      ${item.sourceText ? `<p class="y13-source-raw">教材原文：${html(item.sourceText)}</p>` : ''}
                    </div>
                  </details>` : ''}
                </div>
                <div class="y13-vocab-actions">
                  ${speak ? `<button type="button" class="y13-icon-btn" data-speak="${html(item.kana || headword)}" aria-label="朗讀 ${html(headword)}" title="朗讀">${SPEAKER_ICON_SVG}</button>` : ''}
                  <button type="button" class="y13-mini-btn" data-material-review="${html(item.id)}">溫習</button>
                </div>
              </li>`;
            }).join('')}</ul>`
          : '<p class="y13-empty">找不到符合搜尋條件的生字。</p>';

        if (!bodyEl.querySelector('[data-vocab-search]')) {
          bodyEl.innerHTML = `${segHtml}
            <div class="y13-search-bar">
              <input type="search" data-vocab-search value="${html(query)}" placeholder="搜尋假名、漢字或中文（共 ${records.length} 詞）" aria-label="搜尋本課生字">
              <button type="button" class="y13-clear-btn" data-vocab-clear aria-label="清除搜尋">清除</button>
            </div>
            <div data-vocab-results></div>`;
        }
        bodyEl.querySelector('[data-vocab-clear]').hidden = !query;
        bodyEl.querySelector('[data-vocab-results]').innerHTML = rowsHtml;
        if (!isIntermediateBook(lesson)) updatePracticeGrammar(bodyEl,lesson.key,'.y13-vocab-term',{
          toggleHost:bodyEl.querySelector('[data-vocab-results]'),signal
        });
      } else {
        const total = records.length;
        const card = records[cardIndex] || null;
        const hasKanji = Boolean(card?.kanji && card.kanji.trim());
        const headword = card ? (hasKanji ? card.kanji : (card.kana || '')) : '';
        const showReading = Boolean(card && hasKanji && card.kana && normalizeCompact(card.kanji) !== normalizeCompact(card.kana));

        bodyEl.innerHTML = `${segHtml}
          ${card ? `<div class="y13-card-stage">
            <div class="y13-card-meta">
              <span>${cardIndex + 1} / ${total}</span>
              ${card.category ? `<span>${html(card.category)}</span>` : ''}
            </div>
            <div class="y13-flashcard${cardFlipped ? ' is-flipped' : ''}" data-vocab-card role="button" tabindex="0" aria-label="點擊翻面查看意思">
              ${speak ? `<button type="button" class="y13-card-speak" data-speak="${html(card.kana || headword)}" aria-label="朗讀 ${html(headword)}">${SPEAKER_ICON_SVG}</button>` : ''}
              <div class="y13-card-front">
                <p class="y13-card-word" lang="ja">${html(headword)}</p>
                ${!cardFlipped ? '<p class="y13-card-hint">點擊卡片顯示讀音與中文</p>' : ''}
              </div>
              ${cardFlipped ? `<div class="y13-card-back">
                ${showReading ? `<p class="y13-card-reading" lang="ja">${html(card.kana)}</p>` : ''}
                <p class="y13-card-meaning">${html(card.meaningZh || '')}</p>
              </div>` : ''}
            </div>
            <div class="y13-card-controls">
              <button type="button" data-card-prev ${cardIndex <= 0 ? 'disabled' : ''}>上一張</button>
              <button type="button" class="y13-primary-btn" data-card-flip>${cardFlipped ? '隱藏答案' : '顯示答案'}</button>
              <button type="button" data-card-next ${cardIndex >= total - 1 ? 'disabled' : ''}>下一張</button>
            </div>
            <div class="y13-card-footer-actions">
              <button type="button" class="y13-secondary-btn" data-material-review="${html(card.id)}">溫習這張卡</button>
              <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
            </div>
          </div>` : '<p class="y13-empty">本課暫無生字卡片。</p>'}`;
        if (cardFlipped && card && !isIntermediateBook(lesson)) {
          updatePracticeGrammar(bodyEl,lesson.key,'.y13-card-word',{
            toggleHost:bodyEl.querySelector('.y13-card-controls'),sourceId:card.id,kind:'flashcard',signal
          });
        } else clearPracticeGrammar(bodyEl);
      }
    };

    const filterVocab = event => {
      if (!event.target.matches('[data-vocab-search]') || event.isComposing) return;
      query = event.target.value;
      renderVocab();
    };
    bodyEl.addEventListener('input', filterVocab, { signal });
    bodyEl.addEventListener('compositionend', filterVocab, { signal });

    bodyEl.addEventListener('click', event => {
      const tab = event.target.closest('[data-vocab-view]');
      if (tab) {
        const next = tab.dataset.vocabView;
        if (next && next !== view) {
          view = next;
          writeSavedVocabView(view);
          renderVocab();
        }
        return;
      }
      if (event.target.closest('[data-vocab-clear]')) {
        query = '';
        const input = bodyEl.querySelector('[data-vocab-search]');
        input.value = '';
        input.focus();
        renderVocab();
        return;
      }
      const speakBtn = event.target.closest('[data-speak]');
      if (speakBtn) {
        event.stopPropagation();
        speak?.(speakBtn.dataset.speak);
        return;
      }
      const reviewBtn = event.target.closest('[data-material-review]');
      if (reviewBtn) {
        event.stopPropagation();
        savePosition?.();
        openReview(lesson, 'vocabulary', reviewBtn.dataset.materialReview);
        return;
      }
      if (event.target.closest('[data-open-lesson-cards]')) {
        savePosition?.();
        openReview(lesson, 'vocabulary');
        return;
      }
      if (event.target.closest('[data-card-prev]')) {
        if (cardIndex > 0) { cardIndex -= 1; cardFlipped = false; renderVocab(); }
        return;
      }
      if (event.target.closest('[data-card-next]')) {
        if (cardIndex < records.length - 1) { cardIndex += 1; cardFlipped = false; renderVocab(); }
        return;
      }
      if (event.target.closest('[data-card-flip]') || event.target.closest('[data-vocab-card]')) {
        cardFlipped = !cardFlipped;
        renderVocab();
      }
    }, { signal });

    bodyEl.addEventListener('keydown', event => {
      if ((event.key === 'Enter' || event.key === ' ') && event.target.closest('[data-vocab-card]')) {
        event.preventDefault();
        cardFlipped = !cardFlipped;
        renderVocab();
      }
    }, { signal });

    renderVocab();

    bottomEl.innerHTML = `<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${lesson.modules.exercises?.available ? `<a class="y13-link-btn" href="${lessonUrl(lesson.key, 'exercises')}">用五題重溫這課 →</a>` : ''}
      </div>
      ${renderSourceDisclosure(records, module)}
      ${renderNeighbourNav(lesson, previousLesson, nextLesson, 'vocabulary')}`;

    bottomEl.querySelector('[data-open-lesson-cards]')?.addEventListener('click', () => {
      savePosition?.();
      openReview(lesson, 'vocabulary');
    }, { signal });

    if (itemId) {
      const target = root.querySelector(`#source-${CSS.escape(itemId)}`);
      if (target) {
        target.classList.add('is-highlighted');
        focusTarget = target;
      } else {
        bodyEl.insertAdjacentHTML('afterbegin', '<p class="y13-notice" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>');
      }
    }
  } else if (type === 'grammar') {
    let view = 'notes';
    let hideZh = false;
    let cardIndex = 0;
    let cardFlipped = false;
    const status = moduleStatus(module);

    const renderGrammar = () => {
      const segHtml = `<div class="y13-segmented" role="tablist" aria-label="文法檢視方式">
        <button type="button" role="tab" data-grammar-view="notes" aria-selected="${view === 'notes'}">文法筆記</button>
        <button type="button" role="tab" data-grammar-view="cards" aria-selected="${view === 'cards'}">記憶卡</button>
      </div>`;

      if (view === 'notes') {
        const toolbarHtml = `<div class="y13-grammar-toolbar">
          <div class="y13-grammar-meta">
            <span class="y13-count-label">共 ${records.length} 項句型</span>
            ${status !== 'verified' ? `<span class="y13-status-pill status-${status}">${html(statusLabel(module))}</span>` : ''}
          </div>
          <button type="button" class="y13-toggle-pill" data-toggle-zh aria-pressed="${hideZh}">${hideZh ? '顯示例句翻譯' : '隱藏例句翻譯'}</button>
        </div>`;

        const cardsHtml = records.map((item, idx) => {
          const { shortTitle, formation } = extractGrammarHeading(item.pattern, item.id);
          const { lead, detail } = deduplicateGrammarExplanations(item.meaningZh, item.explanationZh);
          const hasSubpatterns = Array.isArray(item.subpatterns) && item.subpatterns.length > 0;
          const inSections = new Set((item.subpatterns || []).flatMap(nestedExamples).map(exampleKey));
          const main = (item.examples || []).filter(ex => !inSections.has(exampleKey(ex)));
          const leadExample = hasSubpatterns ? null : main.shift();
          const remainingExamples = main;
          const hasNestedChildren = hasSubpatterns && item.subpatterns.some(s => Array.isArray(s.children) && s.children.length);
          const extraFields = ['table', 'comparison', 'transformations', 'reference', 'sections', 'content']
            .filter(key => item[key]?.length || (item[key] && typeof item[key] === 'object'));

          return `<article class="y13-grammar-card" id="source-${html(item.id)}" tabindex="-1">
            <div class="y13-grammar-head">
              <span class="y13-grammar-num">${String(idx + 1).padStart(2, '0')}</span>
              <h2 class="y13-grammar-title" lang="ja">${html(shortTitle)}</h2>
            </div>
            ${formation ? `<div class="y13-formation" lang="ja">${html(formation)}</div>` : ''}
            ${lead ? `<p class="y13-grammar-explain">${html(lead)}</p>` : ''}
            ${detail ? `<p class="y13-grammar-explain y13-grammar-explain-sub">${html(detail)}</p>` : ''}
            ${leadExample ? `<div class="y13-lead-example">${renderExamplePair(leadExample, hideZh)}</div>` : ''}
            ${item.notes ? renderNotesBlock(item.notes) : ''}
            ${hasSubpatterns ? `<div class="y13-subpattern-list">
              ${item.subpatterns.map((sub, sIdx) => renderSubpatternNode(sub, {
                depth: 0,
                openByDefault: hasNestedChildren && sIdx === 0,
                hideZh
              })).join('')}
            </div>` : ''}
            ${remainingExamples.length ? `<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">更多例句</span><span class="y13-sub-count">${remainingExamples.length} 句</span></summary>
              <div class="y13-sub-body"><div class="y13-example-list">${remainingExamples.map(ex => renderExamplePair(ex, hideZh)).join('')}</div></div>
            </details>` : ''}
            ${extraFields.length ? `<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">補充表格與比較</span></summary>
              <div class="y13-sub-body">${extraFields.map(k => `<div class="y13-sub-extra">${renderStudyValue(item[k])}</div>`).join('')}</div>
            </details>` : ''}
            ${item.supplementary ? `<details class="y13-subpattern">
              <summary><span class="y13-sub-heading">AI 補充說明</span></summary>
              <div class="y13-sub-body">${renderStudyValue(Object.fromEntries(Object.entries(item.supplementary).filter(([k]) => k !== 'contentSource')))}</div>
            </details>` : ''}
            <div class="y13-card-foot">
              <button type="button" class="y13-mini-btn" data-material-review="${html(item.id)}">溫習這張卡</button>
              ${(item.source?.filename || item.sourceText) ? `<details class="y13-inline-source">
                <summary>資料來源</summary>
                <div class="y13-inline-source-body">
                  ${item.source?.filename ? `<p>來源：${html(item.source.filename)}${item.source.page ? ` · 第 ${html(item.source.page)} 頁` : ''}</p>` : ''}
                  ${item.sourceText ? `<p class="y13-source-raw">${html(item.sourceText)}</p>` : ''}
                </div>
              </details>` : ''}
            </div>
          </article>`;
        }).join('');

        const refHtml = references.length
          ? `<section class="y13-references lesson-references">
              <details class="y13-source-disclosure"${references.some(ref => ref.id === itemId) ? ' open' : ''}>
                <summary>學校補充資料（${references.length}）</summary>
                <div class="y13-source-body">${references.map(ref => `<article class="y13-ref-item" id="source-${html(ref.id)}" tabindex="-1">
                  <h3>${html(ref.title || ref.category || '補充資料')}</h3>
                  ${ref.explanationZh ? `<p>${html(ref.explanationZh)}</p>` : ''}
                  ${renderStudyValue(ref.table || ref.sections || ref.content)}
                </article>`).join('')}</div>
              </details>
            </section>`
          : '<div class="lesson-references"></div>';

        bodyEl.innerHTML = `${segHtml}${toolbarHtml}<div class="y13-grammar-list">${cardsHtml}</div>${refHtml}`;
        updatePracticeGrammar(bodyEl, lesson.key, '.y13-grammar-list .y13-example-ja, .y13-grammar-list .y13-grammar-title, .y13-grammar-list td[data-grammar-context]', {
          toggleHost: bodyEl.querySelector('.y13-grammar-toolbar'), signal,
          onChange(active) {
            if (!active || isIntermediateBook(lesson)) return;
            // Some lessons group every example inside a collapsed usage section.
            const examples = [...bodyEl.querySelectorAll('.y13-grammar-list .y13-example-ja')];
            if (examples.length && examples.every(el => el.closest('details:not([open])'))) {
              examples[0].closest('details').open = true;
            }
          }
        });
      } else {
        const total = records.length;
        const card = records[cardIndex] || null;
        const heading = card ? extractGrammarHeading(card.pattern, card.id) : { shortTitle: '', formation: '' };
        const { lead } = card ? deduplicateGrammarExplanations(card.meaningZh, card.explanationZh) : { lead: '' };
        const firstEx = card ? cardExample(card,findFirstExample(card)?.example) : null;

        bodyEl.innerHTML = `${segHtml}
          ${card ? `<div class="y13-card-stage">
            <div class="y13-card-meta">
              <span>${cardIndex + 1} / ${total}</span>
              <span>文法記憶卡</span>
            </div>
            <div class="y13-flashcard y13-flashcard-grammar${cardFlipped ? ' is-flipped' : ''}" data-grammar-card role="button" tabindex="0" aria-label="點擊翻面查看解說">
              <div class="y13-card-front">
                <p class="y13-card-word y13-card-pattern" lang="ja">${html(heading.shortTitle)}</p>
                ${heading.formation ? `<p class="y13-card-formation" lang="ja">${html(heading.formation)}</p>` : ''}
                ${!cardFlipped ? '<p class="y13-card-hint">點擊卡片顯示解說與例句</p>' : ''}
              </div>
              ${cardFlipped ? `<div class="y13-card-back">
                ${lead ? `<p class="y13-card-meaning">${html(lead)}</p>` : ''}
                ${firstEx ? renderExamplePair(firstEx, false) : ''}
              </div>` : ''}
            </div>
            <div class="y13-card-controls">
              <button type="button" data-card-prev ${cardIndex <= 0 ? 'disabled' : ''}>上一張</button>
              <button type="button" class="y13-primary-btn" data-card-flip>${cardFlipped ? '隱藏答案' : '顯示答案'}</button>
              <button type="button" data-card-next ${cardIndex >= total - 1 ? 'disabled' : ''}>下一張</button>
            </div>
            <div class="y13-card-footer-actions">
              <button type="button" class="y13-secondary-btn" data-material-review="${html(card.id)}">溫習這張卡</button>
              <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
            </div>
          </div>` : '<p class="y13-empty">本課暫無文法記憶卡。</p>'}`;
        if (cardFlipped && card) {
          updatePracticeGrammar(bodyEl, lesson.key, '.y13-flashcard-grammar [lang="ja"]', {
            toggleHost: bodyEl.querySelector('.y13-card-controls'), sourceId: card.id, kind: 'flashcard', signal
          });
        } else clearPracticeGrammar(bodyEl);
      }
    };

    bodyEl.addEventListener('click', event => {
      const tab = event.target.closest('[data-grammar-view]');
      if (tab) {
        const next = tab.dataset.grammarView;
        if (next && next !== view) { view = next; renderGrammar(); }
        return;
      }
      if (event.target.closest('[data-toggle-zh]')) {
        hideZh = !hideZh;
        renderGrammar();
        return;
      }
      const reviewBtn = event.target.closest('[data-material-review]');
      if (reviewBtn) {
        event.stopPropagation();
        savePosition?.();
        openReview(lesson, 'grammar', reviewBtn.dataset.materialReview);
        return;
      }
      if (event.target.closest('[data-open-lesson-cards]')) {
        savePosition?.();
        openReview(lesson, 'grammar');
        return;
      }
      if (event.target.closest('[data-card-prev]')) {
        if (cardIndex > 0) { cardIndex -= 1; cardFlipped = false; renderGrammar(); }
        return;
      }
      if (event.target.closest('[data-card-next]')) {
        if (cardIndex < records.length - 1) { cardIndex += 1; cardFlipped = false; renderGrammar(); }
        return;
      }
      if (event.target.closest('[data-grammar-hit]')) return;
      if (event.target.closest('[data-card-flip]') || event.target.closest('[data-grammar-card]')) {
        cardFlipped = !cardFlipped;
        renderGrammar();
      }
    }, { signal });

    renderGrammar();

    bottomEl.innerHTML = `<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${lesson.modules.exercises?.available ? `<a class="y13-link-btn" href="${lessonUrl(lesson.key, 'exercises')}">用五題重溫這課 →</a>` : ''}
      </div>
      ${renderSourceDisclosure(records, module)}
      ${renderNeighbourNav(lesson, previousLesson, nextLesson, 'grammar')}`;

    bottomEl.querySelector('[data-open-lesson-cards]')?.addEventListener('click', () => {
      savePosition?.();
      openReview(lesson, 'grammar');
    }, { signal });

    if (itemId) {
      const target = root.querySelector(`#source-${CSS.escape(itemId)}`);
      if (target) {
        target.classList.add('is-highlighted');
        focusTarget = target;
      } else {
        bodyEl.insertAdjacentHTML('afterbegin', '<p class="y13-notice" role="status" data-missing-source>這課暫未找到指定項目，可查看下方教材。</p>');
      }
    }
  } else if (type === 'listening') {
    const hasTextbookAudio = Boolean(module?.audioId || module?.online);
    const dialogueUrl = beginnerDialogueUrl(lesson.key);
    const showExtendedReading = !isIntermediateBook(lesson) && Boolean(lesson.reading);

    if (dialogueUrl && itemId === 'practice') {
      bodyEl.innerHTML = `${dialogueNav(lesson, 'practice')}
        <div id="lesson-module-content" class="y13-listening-mount" data-audio-origin="tts"></div>`;
    } else if (dialogueUrl) {
      const localRecording = localPreview && module?.kind === 'dialogue' && module.audioId;
      bodyEl.innerHTML = `${dialogueNav(lesson, 'dialogue')}<div class="y13-source-banner" data-audio-origin="${localRecording ? 'textbook' : 'textbook-text-tts'}">
          ${localRecording ? '<p>課本會話原聲</p><audio controls preload="none" aria-label="播放課本會話原聲"></audio>'
            : '<p>課本會話 · 喇叭按鈕提供合成朗讀</p>'}
        </div>
        <div class="y13-dialogue-stage" data-y13-dialogue-stage>
          <p class="y13-notice" role="status">正在載入課本會話…</p>
        </div>`;

      const stageEl = bodyEl.querySelector('[data-y13-dialogue-stage]');
      if (localRecording) {
        const audio = bodyEl.querySelector('audio');
        const url = assetUrl(localRecording);
        audio.src = url;
        audio.addEventListener('play', () => {
          void privateFetch(url, 'audio/', signal).catch(() => {});
        }, {signal, once:true});
        signal.addEventListener('abort', () => audio.pause(), {once:true});
      }
      let showFurigana = true;
      let showAllZh = false;
      const peeked = new Set();
      let dialogueData = null;
      const grammar = mountGrammarNotes(stageEl,lesson.key,{
        signal,
        toggleHost:stageEl,
        targets:() => [...stageEl.querySelectorAll('.y13-dialogue-ja')].map((element,line) =>
          ({element, context:{kind:'dialogue',line}}))
      });
      const noteButton = stageEl.querySelector('.grammar-notes-toggle');
      noteButton.hidden = true;

      const renderDialogueStage = () => {
        if (!dialogueData || !stageEl) return;
        const lines = Array.isArray(dialogueData.lines) ? dialogueData.lines : [];
        stageEl.innerHTML = `<div class="y13-dialogue-head">
            <h2 class="y13-dialogue-title" lang="ja">${renderDialogueTokens(dialogueData.titleTokens, showFurigana) || html(dialogueData.title)}</h2>
            <div class="y13-dialogue-pills">
              <button type="button" class="y13-toggle-pill" data-dlg-furigana aria-pressed="${showFurigana}">假名</button>
              <button type="button" class="y13-toggle-pill" data-dlg-zh aria-pressed="${showAllZh}">全文翻譯</button>
            </div>
          </div>
          <div class="y13-dialogue-cards">
            ${lines.map((ln, idx) => {
              const showZh = showAllZh !== peeked.has(idx);
              const speakerHtml = (showFurigana && ln.speakerReading)
                ? `<ruby>${html(ln.speaker)}<rt>${html(ln.speakerReading)}</rt></ruby>`
                : html(ln.speaker);
              const plain = dialoguePlainText(ln.tokens);
              return `<article class="y13-dialogue-card">
                <div class="y13-dialogue-card-top">
                  <span class="y13-speaker-pill" lang="ja">${speakerHtml}</span>
                  <div class="y13-vocab-actions">
                    ${speak && !localRecording ? `<button type="button" class="y13-icon-btn" data-dlg-speak="${html(plain)}" aria-label="合成朗讀此句" title="合成朗讀">${SPEAKER_ICON_SVG}</button>` : ''}
                    ${ln.zh ? `<button type="button" class="y13-mini-btn" data-dlg-peek="${idx}" aria-pressed="${showZh}">譯</button>` : ''}
                  </div>
                </div>
                <p class="y13-dialogue-ja" lang="ja">${renderDialogueTokens(ln.tokens, showFurigana)}</p>
                ${ln.zh ? `<p class="y13-dialogue-zh"${showZh ? '' : ' hidden'}>${html(dialogueTranslation(lesson.key, ln.zh))}</p>` : ''}
              </article>`;
            }).join('')}
          </div>
          ${dialogueData.printedPage ? `<p class="y13-dialogue-page-note">來源：大家的日本語 ${html(dialogueData.book || lesson.book)}（第二版）第 ${dialogueData.lesson} 課「会話」・原書第 ${dialogueData.printedPage} 頁</p>` : ''}`;
        stageEl.querySelector('.y13-dialogue-pills').append(noteButton);
        noteButton.hidden = false;
        grammar.refresh();
      };

      stageEl?.addEventListener('click', event => {
        if (event.target.closest('[data-dlg-furigana]')) {
          showFurigana = !showFurigana;
          renderDialogueStage();
          return;
        }
        if (event.target.closest('[data-dlg-zh]')) {
          showAllZh = !showAllZh;
          peeked.clear();
          renderDialogueStage();
          return;
        }
        const peekBtn = event.target.closest('[data-dlg-peek]');
        if (peekBtn) {
          const idx = Number(peekBtn.dataset.dlgPeek);
          if (peeked.has(idx)) peeked.delete(idx);
          else peeked.add(idx);
          const visible = showAllZh !== peeked.has(idx);
          peekBtn.setAttribute('aria-pressed', String(visible));
          peekBtn.closest('article').querySelector('.y13-dialogue-zh').hidden = !visible;
          return;
        }
        const speakBtn = event.target.closest('[data-dlg-speak]');
        if (speakBtn) {
          speak?.(speakBtn.dataset.dlgSpeak);
        }
      }, { signal });

      const loadDialogue = async () => {
        if (localPreview) {
          const path = `/__local/dialogue/${lesson.key}.json`;
          const response = await privateFetch(path,'application/json',signal).catch(() => null);
          if (response?.ok) return response.json();
          signal.throwIfAborted();
        }
        const response = await fetch(dialogueUrl, { cache: 'no-cache', mode: 'cors', credentials: 'omit', signal });
        return response.ok ? response.json() : null;
      };
      loadDialogue()
        .then(json => {
          if (signal.aborted) return;
          if (json?.key !== lesson.key || !Array.isArray(json.lines) || !json.lines.length) {
            stageEl.innerHTML = '<p class="y13-notice">未能載入課本會話，可先選上方的延伸閱讀或原創聆聽。</p>';
            return;
          }
          dialogueData = json;
          renderDialogueStage();
        })
        .catch(() => {
          if (!signal.aborted && stageEl) {
            stageEl.innerHTML = '<p class="y13-notice">暫未能載入課本會話（需連線），可先選上方的延伸閱讀或原創聆聽。</p>';
          }
        });
    } else {
      const sourceBadge = hasTextbookAudio ? '課本原聲' : '合成朗讀（原創練習）';
      const sourceDesc = hasTextbookAudio
        ? '本課提供課本原聲錄音，可配合下方練習重溫。'
        : '本課暫無課本會話原聲，以下為系統合成朗讀與原創聆聽練習，並非課本原聲會話。';

      bodyEl.innerHTML = `<div class="y13-source-banner" data-audio-origin="${hasTextbookAudio ? 'textbook' : 'tts'}">
          <span class="y13-status-pill ${hasTextbookAudio ? 'status-verified' : 'status-online'}">${sourceBadge}</span>
          <p>${sourceDesc}</p>
        </div>
        ${showExtendedReading ? `<div class="y13-extended-card">
          <div>
            <strong>延伸閱讀</strong>
            <p>以本課句型與生字編寫的原創閱讀短文與理解題。</p>
          </div>
          <a class="y13-link-btn" href="${lessonUrl(lesson.key, 'reading')}">前往延伸閱讀 →</a>
        </div>` : ''}
        <div id="lesson-module-content" class="y13-listening-mount"></div>`;
    }

    bottomEl.innerHTML = `<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
        ${lesson.modules.exercises?.available ? `<a class="y13-link-btn" href="${lessonUrl(lesson.key, 'exercises')}">用五題重溫這課 →</a>` : ''}
      </div>
      ${renderNeighbourNav(lesson, previousLesson, nextLesson, 'listening', itemId)}`;

    bottomEl.querySelector('[data-open-lesson-cards]')?.addEventListener('click', () => {
      savePosition?.();
      openReview(lesson, 'listening');
    }, { signal });

    const mount = bodyEl.querySelector('#lesson-module-content');
    if (mount && typeof mountListening === 'function') {
      void mountListening(mount);
    }
  } else if (type === 'exercises') {
    bodyEl.innerHTML = `<article class="y13-exercise-card">
        <p class="y13-exercise-meta">原創練習 · 可選題目 ${module?.count ?? 0} 題</p>
        ${renderSourceDisclosure([], module)}
        <p class="y13-exercise-desc">作答後可查看繁中解說、詞表或例句，再返回原課重溫。</p>
        <div class="y13-exercise-actions">
          <button type="button" class="y13-primary-btn" id="start-lesson-exercises" ${module?.available ? '' : 'disabled'}>開始本課五題</button>
          ${isIntermediateBook(lesson) && lesson.reading ? `<a class="y13-link-btn" href="${lessonUrl(lesson.key, 'reading')}?mode=questions">做本課閱讀理解 →</a>` : ''}
        </div>
      </article>`;

    bodyEl.querySelector('#start-lesson-exercises')?.addEventListener('click', () => {
      startLessonExercises?.();
    }, { signal });

    bottomEl.innerHTML = `<div class="y13-action-bar">
        <button type="button" class="y13-secondary-btn" data-open-lesson-cards>本課溫習卡</button>
      </div>
      ${renderNeighbourNav(lesson, previousLesson, nextLesson, 'exercises')}`;

    bottomEl.querySelector('[data-open-lesson-cards]')?.addEventListener('click', () => {
      savePosition?.();
      openReview(lesson, 'exercises');
    }, { signal });
  }

  return {
    focusTarget,
    dispose() {
      controller.abort();
    }
  };
}

const HOME_PICK_KEY_PREFIX = 'jp-study-y13-home-pick-y';

function readPickedLesson(year) {
  try { return localStorage.getItem(`${HOME_PICK_KEY_PREFIX}${year}`) || ''; } catch { return ''; }
}

function writePickedLesson(year, key) {
  try { localStorage.setItem(`${HOME_PICK_KEY_PREFIX}${year}`, key); } catch {}
}

const MODULE_ICONS = {
  vocabulary: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16v12H4z M7 4h14v12 M8 11h8 M8 15h5"/></svg>',
  grammar: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h5"/></svg>',
  reading: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h6a3 3 0 0 1 3 3v12a4 4 0 0 0-3-2H3z M21 5h-6a3 3 0 0 0-3 3v12a4 4 0 0 1 3-2h6z"/></svg>',
  listening: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-3a8 8 0 0 1 16 0v3 M4 12h3v7H5a1 1 0 0 1-1-1z M20 12h-3v7h2a1 1 0 0 0 1-1z"/></svg>',
  exercises: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 15-1 5 5-1L20 8l-4-4z M13 7l4 4 M13 20h7"/></svg>'
};

// All years share the directory. Lesson screens still use their book-specific layouts.
export function renderCoursesHome(coursesPanel, { catalog, year, lesson: requestedKey, recentEntries = [], byKey }) {
  const latest = recentEntries.find(entry => byKey.has(entry.key) && Object.hasOwn(MODULES, entry.module));
  const latestLesson = latest && byKey.get(latest.key);
  const activeYear = year || latestLesson?.schoolYear || 4;
  const yearLessons = catalog.filter(lesson => lesson.schoolYear === activeYear);
  const books = [...new Set(yearLessons.map(lesson => lesson.book))];
  const yearRecent = recentEntries.find(entry => byKey.get(entry.key)?.schoolYear === activeYear);
  const savedPick = readPickedLesson(activeYear);
  const initialLesson = yearLessons.find(l => l.key === requestedKey)
    || yearLessons.find(l => l.key === savedPick)
    || (yearRecent && byKey.get(yearRecent.key))
    || yearLessons[0];

  const metaFor = lesson => {
    const m = Y13_DIRECTORY_META[lesson.key];
    return {
      v: lesson.modules?.vocabulary?.count || m?.v || 0,
      g: lesson.modules?.grammar?.count || m?.g || 0,
      hint: m?.title ? m.s : '',
      s: lessonTitleFor(lesson) || m?.s || ''
    };
  };

  const defaultModFor = lesson => (isIntermediateBook(lesson) ? 'reading' : 'vocabulary');
  const modLabel = (lesson, mod, item) => {
    if (!isIntermediateBook(lesson) && mod === 'listening') return item === 'practice' ? '原創聆聽' : '課本會話';
    if (!isIntermediateBook(lesson) && mod === 'reading') return '延伸閱讀';
    return MODULES[mod] || mod;
  };

  const renderPickerContent = lesson => {
    const meta = metaFor(lesson);
    const entries = y13ModuleEntries(lesson);
    const defaultMod = defaultModFor(lesson);
    return {
      enterHref: lessonUrl(lesson.key, defaultMod),
      titleHtml: `<span class="y13-home-sub-ja" lang="ja">${html(meta.s)}</span>
        ${meta.hint ? `<span class="y13-home-book-tag">${html(meta.hint)}</span>` : ''}`,
      modulesHtml: entries.map(([mod, label]) => `<a class="y13-home-mod-link" href="${lessonUrl(lesson.key, mod)}" data-module="${mod}">
        ${MODULE_ICONS[mod] || ''}<span>${label}</span><span class="y13-home-mod-arrow" aria-hidden="true">→</span>
      </a>`).join(''),
      tabCount: entries.length
    };
  };

  const init = renderPickerContent(initialLesson);
  const latestTitle = latestLesson ? lessonTitleFor(latestLesson) : '';
  const crossYear = Boolean(latestLesson && latestLesson.schoolYear !== activeYear);

  coursesPanel.innerHTML = `<div class="y13-home-shell" data-y13-home="true" data-active-year="${activeYear}">
    <header class="y13-home-header">
      <div class="y13-home-brand">
        <p class="y13-home-eyebrow">大家的日本語 · 第 1–4 學年</p>
        <h1>日本語溫習室</h1>
      </div>
      <nav class="course-year-cards y13-year-pills" data-course-nav="years" aria-label="按學年瀏覽">
        ${[1, 2, 3, 4].map(n => `<a class="course-year-card" data-course-year="${n}" href="${courseUrl(n)}"
          aria-expanded="${activeYear === n}" aria-controls="course-list"><b>第 ${n} 學年</b><span>${catalog.filter(l => l.schoolYear === n).length} 課</span></a>`).join('')}
      </nav>
    </header>

    <section class="y13-home-picker" data-course-nav="picker" aria-labelledby="y13-picker-heading">
      <div class="y13-home-picker-head">
        <select class="y13-home-select" data-y13-home-select aria-label="選擇課次">
          ${books.map(book => {
            const list = yearLessons.filter(l => l.book === book);
            return `<optgroup label="${html(book)}">${list.map(l => {
              const label = `${l.book} · 第 ${l.lesson} 課`;
              return `<option value="${html(l.key)}"${l.key === initialLesson.key ? ' selected' : ''}>${html(label)}</option>`;
            }).join('')}</optgroup>`;
          }).join('')}
        </select>
        <a class="y13-home-enter" data-course-focus="enter" data-y13-home-enter href="${init.enterHref}">進入本課 <span aria-hidden="true">→</span></a>
      </div>
      <h2 id="y13-picker-heading" class="y13-home-lesson-title" data-y13-home-title>${init.titleHtml}</h2>
      <nav class="y13-home-modules" data-y13-home-modules data-count="${init.tabCount}" aria-label="本課學習功能">
        ${init.modulesHtml}
      </nav>
    </section>

    ${latestLesson ? `<section class="y13-resume-bar" data-course-nav="recent" aria-label="繼續上次學習">
      <a class="y13-resume-link" href="${lessonUrl(latest.key, latest.module, latest.itemId)}" data-resume-reader="${html(latest.readerPosition || '')}">
        <span class="y13-resume-tag">繼續上次${crossYear ? ` · 第 ${latestLesson.schoolYear} 學年` : ''}</span>
        <strong class="y13-resume-text">${html(latestLesson.book)} 第 ${latestLesson.lesson} 課${latestTitle ? `・${html(latestTitle)}` : ''} · ${modLabel(latestLesson, latest.module, latest.itemId)}</strong>
        <span class="y13-resume-arrow" aria-hidden="true">→</span>
      </a>
    </section>` : ''}

    <section id="course-list" class="y13-dir-groups" data-course-nav="directory" tabindex="-1" aria-label="第 ${activeYear} 學年全部課次">
      ${books.map(book => {
        const list = yearLessons.filter(l => l.book === book);
        const first = list[0]?.lesson;
        const last = list[list.length - 1]?.lesson;
        const range = first && last ? `第 ${first}–${last} 課` : `${list.length} 課`;
        return `<section class="y13-dir-group">
          <div class="y13-dir-group-head">
            <h3>${html(book)}</h3>
            <span>${range}</span>
          </div>
          <ul class="y13-dir-list">
            ${list.map(l => {
              const m = metaFor(l);
              return `<li>
                <a class="y13-dir-row" href="${lessonUrl(l.key, defaultModFor(l))}" data-lesson-key="${html(l.key)}">
                  <span class="y13-dir-num">第 ${l.lesson} 課</span>
                  <span class="y13-dir-sub" lang="ja">${html(m.s || l.book)}${m.hint ? `<small>${html(m.hint)}</small>` : ''}</span>
                  <span class="y13-dir-counts">${m.v} 詞 · ${m.g} 文法</span>
                  <span class="y13-dir-arrow" aria-hidden="true">→</span>
                </a>
              </li>`;
            }).join('')}
          </ul>
        </section>`;
      }).join('')}
    </section>
  </div>`;

  const select = coursesPanel.querySelector('[data-y13-home-select]');
  const enterLink = coursesPanel.querySelector('[data-y13-home-enter]');
  const titleEl = coursesPanel.querySelector('[data-y13-home-title]');
  const modulesEl = coursesPanel.querySelector('[data-y13-home-modules]');

  select?.addEventListener('change', () => {
    const picked = byKey.get(select.value);
    if (!picked) return;
    writePickedLesson(activeYear, picked.key);
    const next = renderPickerContent(picked);
    if (enterLink) enterLink.href = next.enterHref;
    if (titleEl) titleEl.innerHTML = next.titleHtml;
    if (modulesEl) {
      modulesEl.dataset.count = String(next.tabCount);
      modulesEl.innerHTML = next.modulesHtml;
    }
  });
}
