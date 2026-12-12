import { courseUrl, lessonUrl, MODULES } from './course-catalog.mjs';
import { intermediateReadingLessons } from './intermediate-reading-lessons.mjs';
import { escapeHtml as html, studyDetailsHtml } from './study-content.mjs';

const TEXT_SIZE_KEY = 'jp-study-intermediate-reader-text-size-v1';
const THEME_KEY = 'jp-study-theme';

function readSavedSize() {
  try {
    const value = Number(localStorage.getItem(TEXT_SIZE_KEY));
    return value >= 0.95 && value <= 1.9 ? value : 1.05;
  } catch {
    return 1.05;
  }
}

function writeSavedSize(size) {
  try { localStorage.setItem(TEXT_SIZE_KEY, String(size)); } catch {}
}

function neighbourLink(key, label, course, moduleType) {
  if (!key) return '';
  const match = /^y(\d)-intermediate-1-l(\d{2})$/.exec(key);
  if (!match) return '';
  const [, year, num] = match;
  return `<a href="${lessonUrl(key, moduleType)}">${label}<small>第 ${year} 學年 · ${html(course)} · 第 ${Number(num)} 課</small></a>`;
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function reviewBadge(record) {
  if (!record) return '';
  const parts = [];
  if (record.bookmarked) parts.push('<span class="study-badge is-star">★</span>');
  if (record.status === 'known') parts.push('<span class="study-badge is-known">已熟</span>');
  else if (record.status === 'hard') parts.push('<span class="study-badge is-hard">待溫</span>');
  return parts.join('');
}

export function renderIntermediateStudy(host, {
  lesson,
  metadata,
  type, // 'vocabulary' | 'grammar' | 'exercises'
  records = [],
  references = [],
  lessonQuestions = [],
  reviewProgress = { cards: {} },
  itemId = null,
  openReview,
  openTools,
  savePosition
}) {
  const { key, year, course, lesson: lessonNumber, title, previousKey, nextKey } = metadata;
  const lifecycle = new AbortController();
  const listen = (el, ev, fn) => el?.addEventListener(ev, fn, { signal: lifecycle.signal });

  let size = readSavedSize();
  const root = host.ownerDocument.createElement('section');
  root.id = 'intermediate-study-entry';
  root.className = 'intermediate-study-shell';
  root.dataset.lessonKey = key;
  root.dataset.view = type;
  root.style.setProperty('--intermediate-text-size', `${size}rem`);

  const moduleTitle = type === 'vocabulary'
    ? `生字表 · ${records.length} 詞`
    : type === 'grammar'
      ? `文法重點 · ${records.length} 項`
      : '本課綜合練習';

  root.innerHTML = `<header class="intermediate-header">
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${courseUrl(year, key)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-study-menu">
            <span>第 ${lessonNumber} 課 · ${html(title)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-study-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${year} 學年 · ${html(course)}</p>
            ${intermediateReadingLessons.map(entry => `<a href="${lessonUrl(entry.key, type)}"${entry.key === key ? ' aria-current="page"' : ''}>
              <span>第 ${entry.lesson} 課 · ${html(entry.title)}</span>${entry.key === key ? '<small>目前</small>' : ''}
            </a>`).join('')}
          </div>
        </div>
      </div>
      <div class="intermediate-nav-right">
        <div data-reader-display-group>
          <button type="button" class="intermediate-aa-btn" data-reader-display aria-expanded="false" aria-controls="study-display-settings" title="字體與外觀">Aa</button>
          <div id="study-display-settings" data-reader-display-settings role="group" aria-label="字體與外觀設定" hidden>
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
      ${Object.entries(MODULES).map(([activity, label]) => `<a href="${lessonUrl(key, activity)}"${activity === type ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
    </nav>
  </header>

  <div class="intermediate-study-body" data-study-body>
    <div class="intermediate-title-block">
      <p class="intermediate-kicker">第 ${year} 學年 · ${html(course)} · 第 ${lessonNumber} 課</p>
      <h1 class="official-reader-title" tabindex="-1">${html(moduleTitle)}</h1>
    </div>
    <div data-study-main></div>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${neighbourLink(previousKey, '← 上一課', course, type)}${neighbourLink(nextKey, '下一課 →', course, type)}
    </nav>
  </div>`;

  host.replaceChildren(root);

  const find = sel => root.querySelector(sel);
  const titleEl = find('.official-reader-title');
  const mainSlot = find('[data-study-main]');
  const pickerGroup = find('[data-lesson-picker-group]');
  const pickerBtn = find('[data-lesson-picker]');
  const pickerMenu = find('[data-lesson-picker-menu]');
  const displayGroup = find('[data-reader-display-group]');
  const displayBtn = find('[data-reader-display]');
  const displaySettings = find('[data-reader-display-settings]');
  const smallerBtn = find('[data-reader-smaller]');
  const largerBtn = find('[data-reader-larger]');
  const themeBtn = find('[data-reader-theme]');
  const toolsBtn = find('[data-intermediate-tools]');

  function syncThemeBtn() {
    themeBtn.textContent = document.documentElement.dataset.theme === 'dark' ? '切換米白模式' : '切換夜間模式';
  }
  function resize(delta) {
    size = Math.min(1.6, Math.max(0.95, Math.round((size + delta) * 100) / 100));
    root.style.setProperty('--intermediate-text-size', `${size}rem`);
    smallerBtn.disabled = size <= 0.95;
    largerBtn.disabled = size >= 1.6;
    if (delta) writeSavedSize(size);
  }
  resize(0);
  syncThemeBtn();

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
    syncThemeBtn();
  });
  listen(toolsBtn, 'click', () => openTools?.());

  const progressCards = reviewProgress?.cards || {};

  // ===== 1. VOCABULARY =====
  if (type === 'vocabulary') {
    const categories = [...new Set(records.map(r => r.category || '其他').filter(Boolean))];
    let activeCategory = 'ALL';
    let query = '';
    let hideMeaning = false;
    const peeked = new Set();

    mainSlot.innerHTML = `<div class="study-toolbar">
      <div class="study-search-wrap">
        <input type="search" class="study-search-input" data-vocab-search placeholder="搜尋漢字、假名或中文意思…" aria-label="搜尋本課生字">
      </div>
      <div class="study-toolbar-actions">
        <button type="button" class="study-pill-btn" data-toggle-hide-zh aria-pressed="false">🙈 隱藏中文自測</button>
        <button type="button" class="course-primary study-cta-btn" data-open-deck>🃏 閃卡溫習 (${records.length})</button>
      </div>
    </div>
    <div class="study-filter-chips" data-cat-chips role="group" aria-label="詞性篩選">
      <button type="button" data-cat="ALL" aria-pressed="true">全部 (${records.length})</button>
      ${categories.map(cat => {
        const count = records.filter(r => (r.category || '其他') === cat).length;
        return `<button type="button" data-cat="${html(cat)}" aria-pressed="false">${html(cat)} (${count})</button>`;
      }).join('')}
    </div>
    <p class="study-count-note" data-vocab-count></p>
    <div class="study-vocab-grid" data-vocab-grid></div>`;

    const gridEl = mainSlot.querySelector('[data-vocab-grid]');
    const countEl = mainSlot.querySelector('[data-vocab-count]');
    const searchEl = mainSlot.querySelector('[data-vocab-search]');
    const hideBtn = mainSlot.querySelector('[data-toggle-hide-zh]');

    function renderVocab() {
      const q = query.trim().toLowerCase();
      const filtered = records.filter(item => {
        if (activeCategory !== 'ALL' && (item.category || '其他') !== activeCategory) return false;
        if (!q) return true;
        return [item.kanji, item.kana, item.meaningZh, item.category]
          .some(v => typeof v === 'string' && v.toLowerCase().includes(q));
      });
      countEl.textContent = filtered.length === records.length
        ? `共 ${records.length} 個生字${hideMeaning ? ' · 點擊卡片即可揭曉中文意思' : ''}`
        : `顯示 ${filtered.length} / ${records.length} 個生字`;
      if (!filtered.length) {
        gridEl.innerHTML = '<p class="study-empty">找不到符合條件的生字。</p>';
        return;
      }
      gridEl.innerHTML = filtered.map((item, idx) => {
        const revealed = !hideMeaning || peeked.has(item.id);
        const rec = progressCards[`vocabulary:${item.id}`] || progressCards[item.id];
        return `<article class="study-vocab-card${hideMeaning && !revealed ? ' is-masked' : ''}" id="source-${html(item.id)}" data-vocab-card="${html(item.id)}" tabindex="-1">
          <div class="study-vocab-top">
            <span class="study-vocab-num">${String(item.sourceOrder || idx + 1).padStart(2, '0')}</span>
            ${item.category ? `<span class="study-cat-tag">${html(item.category)}</span>` : ''}
            <span class="study-badges">${reviewBadge(rec)}</span>
          </div>
          <div class="study-vocab-word" lang="ja">
            <strong class="study-vocab-main">${html(item.kanji || item.kana)}</strong>
            ${item.kanji && item.kana && item.kanji !== item.kana ? `<span class="study-vocab-kana">${html(item.kana)}</span>` : ''}
          </div>
          <p class="study-vocab-zh${revealed ? '' : ' is-hidden-zh'}">${revealed ? html(item.meaningZh || '') : '點擊揭曉中文意思'}</p>
          ${studyDetailsHtml(item)}
          <div class="study-card-foot">
            <button type="button" class="study-mini-action" data-material-review="${html(item.id)}">溫習這張卡 →</button>
          </div>
        </article>`;
      }).join('');
    }

    listen(searchEl, 'input', () => { query = searchEl.value; renderVocab(); });
    listen(hideBtn, 'click', () => {
      hideMeaning = !hideMeaning;
      peeked.clear();
      hideBtn.setAttribute('aria-pressed', String(hideMeaning));
      renderVocab();
    });
    listen(mainSlot.querySelector('[data-open-deck]'), 'click', () => {
      savePosition?.();
      openReview?.(lesson, 'vocabulary');
    });
    mainSlot.querySelectorAll('[data-cat]').forEach(btn => {
      listen(btn, 'click', () => {
        activeCategory = btn.dataset.cat;
        mainSlot.querySelectorAll('[data-cat]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        renderVocab();
      });
    });
    listen(gridEl, 'click', event => {
      const reviewBtn = event.target.closest('[data-material-review]');
      if (reviewBtn) {
        savePosition?.();
        openReview?.(lesson, 'vocabulary', reviewBtn.dataset.materialReview);
        return;
      }
      if (hideMeaning) {
        const card = event.target.closest('[data-vocab-card]');
        if (card) {
          const id = card.dataset.vocabCard;
          if (peeked.has(id)) peeked.delete(id);
          else peeked.add(id);
          renderVocab();
        }
      }
    });
    renderVocab();
  }

  // ===== 2. GRAMMAR =====
  if (type === 'grammar') {
    let hideExampleZh = false;
    mainSlot.innerHTML = `<div class="study-toolbar">
      <div class="study-toolbar-actions">
        <button type="button" class="study-pill-btn" data-toggle-ex-zh aria-pressed="false">🙈 隱藏例句翻譯</button>
        <button type="button" class="course-primary study-cta-btn" data-open-deck>🃏 閃卡溫習文法 (${records.length})</button>
      </div>
    </div>
    <div class="study-grammar-layout">
      <div class="study-grammar-list" data-grammar-list></div>
      <aside class="study-grammar-toc" aria-label="文法目錄">
        <p class="study-toc-title">本課文法目錄</p>
        <ol>
          ${records.map((item, idx) => `<li><button type="button" data-jump-grammar="source-${html(item.id)}">
            <span>${String(idx + 1).padStart(2, '0')}</span>
            <span lang="ja">${html(item.pattern || item.title || '')}</span>
          </button></li>`).join('')}
        </ol>
      </aside>
    </div>`;

    const listEl = mainSlot.querySelector('[data-grammar-list]');
    const hideBtn = mainSlot.querySelector('[data-toggle-ex-zh]');

    function renderGrammar() {
      const cardsHtml = records.map((item, idx) => {
        const rec = progressCards[`grammar:${item.id}`] || progressCards[item.id];
        const examples = Array.isArray(item.examples) ? item.examples : [];
        return `<article class="study-grammar-card" id="source-${html(item.id)}" tabindex="-1">
          <div class="study-grammar-head">
            <span class="study-grammar-num">文法 ${String(idx + 1).padStart(2, '0')}</span>
            <span class="study-badges">${reviewBadge(rec)}</span>
          </div>
          <h2 class="study-grammar-pattern" lang="ja">${html(item.pattern || item.title || '')}</h2>
          ${item.meaningZh ? `<p class="study-grammar-meaning">${html(item.meaningZh)}</p>` : ''}
          ${item.explanationZh ? `<p class="study-grammar-explain">${html(item.explanationZh)}</p>` : ''}
          ${examples.length ? `<div class="study-grammar-examples">
            ${examples.map(ex => `<div class="study-example-row">
              <p class="study-ex-ja" lang="ja">${html(ex.ja || '')}</p>
              ${ex.zh ? `<p class="study-ex-zh"${hideExampleZh ? ' hidden' : ''}>${html(ex.zh)}</p>` : ''}
            </div>`).join('')}
          </div>` : ''}
          ${!examples.length ? studyDetailsHtml(item) : ''}
          <div class="study-card-foot">
            <button type="button" class="study-mini-action" data-material-review="${html(item.id)}">溫習這張卡 →</button>
          </div>
        </article>`;
      }).join('');

      const refHtml = references.length ? `<section class="study-ref-section">
        <h3>學校補充資料</h3>
        ${references.map(ref => `<article class="study-grammar-card" id="source-${html(ref.id)}" tabindex="-1">
          <h4 lang="ja">${html(ref.title || ref.pattern || '')}</h4>
          ${ref.meaningZh ? `<p class="study-grammar-meaning">${html(ref.meaningZh)}</p>` : ''}
          ${ref.explanationZh ? `<p class="study-grammar-explain">${html(ref.explanationZh)}</p>` : ''}
          ${studyDetailsHtml(ref)}
        </article>`).join('')}
      </section>` : '';

      listEl.innerHTML = cardsHtml + refHtml;
    }

    listen(hideBtn, 'click', () => {
      hideExampleZh = !hideExampleZh;
      hideBtn.setAttribute('aria-pressed', String(hideExampleZh));
      renderGrammar();
    });
    listen(mainSlot.querySelector('[data-open-deck]'), 'click', () => {
      savePosition?.();
      openReview?.(lesson, 'grammar');
    });
    mainSlot.querySelectorAll('[data-jump-grammar]').forEach(btn => {
      listen(btn, 'click', () => {
        const target = root.querySelector(`#${CSS.escape(btn.dataset.jumpGrammar)}`);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    listen(listEl, 'click', event => {
      const reviewBtn = event.target.closest('[data-material-review]');
      if (reviewBtn) {
        savePosition?.();
        openReview?.(lesson, 'grammar', reviewBtn.dataset.materialReview);
      }
    });
    renderGrammar();
  }

  // ===== 3. EXERCISES (IN-PLACE INTERACTIVE QUIZ) =====
  if (type === 'exercises') {
    const vocabQs = lessonQuestions.filter(q => q.module === 'vocabulary');
    const grammarQs = lessonQuestions.filter(q => q.module === 'grammar');
    let quizMode = 'quick5'; // 'quick5' | 'vocab' | 'grammar' | 'all10'
    let activeQs = [];
    let qIdx = 0;
    let chosenId = null;
    let results = []; // { q, answerId, correct }

    function startQuiz(modeName, customList = null) {
      quizMode = modeName;
      const pool = customList || (
        modeName === 'vocab' ? vocabQs
          : modeName === 'grammar' ? grammarQs
            : lessonQuestions
      );
      const count = customList ? customList.length : (modeName === 'all10' ? 10 : 5);
      activeQs = shuffle(pool).slice(0, Math.min(count, pool.length));
      qIdx = 0;
      chosenId = null;
      results = [];
      renderQuiz();
    }

    mainSlot.innerHTML = `<div class="study-quiz-layout">
      <div class="study-quiz-main">
        <div class="study-filter-chips" data-quiz-modes role="group" aria-label="選擇練習模式">
          <button type="button" data-qmode="quick5" aria-pressed="true">⚡ 快速 5 題</button>
          <button type="button" data-qmode="vocab" aria-pressed="false" ${vocabQs.length ? '' : 'disabled'}>生字測驗 (${vocabQs.length})</button>
          <button type="button" data-qmode="grammar" aria-pressed="false" ${grammarQs.length ? '' : 'disabled'}>文法測驗 (${grammarQs.length})</button>
          <button type="button" data-qmode="all10" aria-pressed="false">🔥 進階 10 題</button>
        </div>
        <div class="study-quiz-stage" data-quiz-stage></div>
      </div>
      <aside class="study-quiz-aside" aria-label="本課其他練習入口">
        <div class="study-aside-card">
          <h3>本課更多練習</h3>
          <p>結合課文閱讀與課本原聲對話，完整鞏固第 ${lessonNumber} 課。</p>
          <div class="study-aside-links">
            <a href="${lessonUrl(key, 'reading')}?mode=questions">📖 閱讀理解練習（${html(title)}）→</a>
            <a href="${lessonUrl(key, 'listening')}">🎧 聆聽理解練習（話す・聞く）→</a>
            <button type="button" data-aside-cards>🃏 開啟本課全部閃卡</button>
          </div>
        </div>
      </aside>
    </div>`;

    const stageEl = mainSlot.querySelector('[data-quiz-stage]');
    mainSlot.querySelectorAll('[data-qmode]').forEach(btn => {
      listen(btn, 'click', () => {
        mainSlot.querySelectorAll('[data-qmode]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        startQuiz(btn.dataset.qmode);
      });
    });
    listen(mainSlot.querySelector('[data-aside-cards]'), 'click', () => {
      savePosition?.();
      openReview?.(lesson, 'all');
    });

    function renderQuiz() {
      if (!activeQs.length) {
        stageEl.innerHTML = '<p class="study-empty">本課暫時沒有可用練習題。</p>';
        return;
      }
      if (qIdx >= activeQs.length) {
        const correctCount = results.filter(r => r.correct).length;
        const wrongList = results.filter(r => !r.correct).map(r => r.q);
        const pct = Math.round((correctCount / activeQs.length) * 100);
        stageEl.innerHTML = `<article class="study-quiz-summary">
          <p class="study-summary-score">${correctCount} / ${activeQs.length}</p>
          <h2>${pct >= 80 ? '太棒了！掌握得非常穩固' : pct >= 60 ? '不錯！再重溫錯題就更穩了' : '繼續加油！先看看錯題解說'}</h2>
          <p class="study-summary-pct">正確率 ${pct}%</p>
          <div class="study-summary-actions">
            ${wrongList.length ? `<button type="button" class="course-primary" data-retry-wrong>重做錯題 (${wrongList.length} 題)</button>` : ''}
            <button type="button" class="${wrongList.length ? 'study-pill-btn' : 'course-primary'}" data-restart-quiz>再來一組新題目</button>
          </div>
          <ol class="study-summary-list">
            ${results.map((r, i) => `<li class="${r.correct ? 'is-ok' : 'is-err'}">
              <span>${r.correct ? '✓' : '✗'} 第 ${i + 1} 題：${html(r.q.prompt)}</span>
              <small>正確答案：${html(r.q.options.find(o => o.id === r.q.answerId)?.text || '')}</small>
            </li>`).join('')}
          </ol>
        </article>`;
        stageEl.querySelector('[data-retry-wrong]')?.addEventListener('click', () => startQuiz(quizMode, wrongList), { signal: lifecycle.signal });
        stageEl.querySelector('[data-restart-quiz]')?.addEventListener('click', () => startQuiz(quizMode), { signal: lifecycle.signal });
        return;
      }

      const q = activeQs[qIdx];
      const answered = chosenId !== null;
      const isCorrect = answered && chosenId === q.answerId;
      const pct = Math.round(((qIdx + (answered ? 1 : 0)) / activeQs.length) * 100);
      const sourceHref = lessonUrl(key, q.module, q.sourceId);

      stageEl.innerHTML = `<article class="study-quiz-card">
        <div class="study-quiz-head">
          <span>第 ${qIdx + 1} / ${activeQs.length} 題 · ${MODULES[q.module] || '綜合'}</span>
          <span>答對 ${results.filter(r => r.correct).length} 題</span>
        </div>
        <div class="study-quiz-bar"><span style="width:${pct}%"></span></div>
        <h2 class="study-quiz-prompt" lang="ja">${html(q.prompt)}</h2>
        <div class="study-quiz-options">
          ${q.options.map((opt, idx) => {
            let cls = 'study-quiz-opt';
            if (answered) {
              if (opt.id === q.answerId) cls += ' is-correct';
              else if (opt.id === chosenId) cls += ' is-wrong';
            }
            return `<button type="button" class="${cls}" data-opt-id="${html(opt.id)}" ${answered ? 'disabled' : ''}>
              <span class="opt-letter">${String.fromCharCode(65 + idx)}</span>
              <span>${html(opt.text)}</span>
            </button>`;
          }).join('')}
        </div>
        ${answered ? `<div class="study-quiz-feedback ${isCorrect ? 'is-ok' : 'is-err'}">
          <strong>${isCorrect ? '✓ 答對了！' : `✗ 正確答案：${html(q.options.find(o => o.id === q.answerId)?.text || '')}`}</strong>
          ${q.explanationZh ? `<p>${html(q.explanationZh)}</p>` : ''}
          ${q.example?.ja ? `<blockquote><p lang="ja">${html(q.example.ja)}</p><p>${html(q.example.zh || '')}</p></blockquote>` : ''}
          <div class="study-feedback-foot">
            <a href="${sourceHref}">回看本課${MODULES[q.module] || '教材'}來源 →</a>
            <button type="button" class="course-primary" data-next-q>${qIdx + 1 === activeQs.length ? '查看練習成績 →' : '下一題 →'}</button>
          </div>
        </div>` : ''}
      </article>`;

      stageEl.querySelectorAll('[data-opt-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          chosenId = btn.dataset.optId;
          results.push({ q, answerId: chosenId, correct: chosenId === q.answerId });
          renderQuiz();
        }, { signal: lifecycle.signal });
      });
      stageEl.querySelector('[data-next-q]')?.addEventListener('click', () => {
        qIdx += 1;
        chosenId = null;
        renderQuiz();
      }, { signal: lifecycle.signal });
    }

    startQuiz('quick5');
  }

  let focusTarget = titleEl;
  if (itemId) {
    const specific = root.querySelector(`#source-${CSS.escape(itemId)}`);
    if (specific) {
      focusTarget = specific;
      requestAnimationFrame(() => specific.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    }
  }

  return {
    focusTarget,
    dispose() {
      lifecycle.abort();
    }
  };
}
