import { courseUrl, lessonUrl, MODULES } from './course-catalog.mjs';
import { intermediateReadingLessons } from './intermediate-reading-lessons.mjs';
import { bindJpy5Header, CIRCLED_NUMBERS, GEAR_ICON_SVG, isJpy5PilotLesson, mountJpy5Directory, readPilotTextSize, renderJpy5Header } from './jpy5-pilot.mjs';
import { escapeHtml as html, renderStudyValue, studyDetailsHtml, cardExample } from './study-content.mjs';
import { updatePracticeGrammar, clearPracticeGrammar } from './practice-grammar.mjs';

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

export function renderIntermediateStudy(host, options) {
  if (isJpy5PilotLesson(options?.metadata?.key)) {
    return renderJpy5PilotStudy(host, options);
  }
  const {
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
    savePosition,
    speak
  } = options;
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

  // ===== 1. VOCABULARY (JPY5 Workbook Design: Hero Flip Card + 5-Action Bar + Settings Dialog + Searchable List) =====
  if (type === 'vocabulary') {
    const STORAGE_KEY = `jp-study-vocab-wb-v2:${key}`;
    const SPEAKER_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
    const speakWord = item => {
      if (!item) return;
      const text = item.kana || item.kanji || '';
      if (!text) return;
      if (typeof speak === 'function') {
        speak(text);
        return;
      }
      try {
        window.speechSynthesis?.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'ja-JP';
        window.speechSynthesis?.speak(u);
      } catch {}
    };
    const loadWbState = () => {
      try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
        return {
          status: raw.status && typeof raw.status === 'object' ? raw.status : {},
          stars: new Set(Array.isArray(raw.stars) ? raw.stars : []),
          direction: raw.direction === 'normal' ? 'normal' : 'reverse',
          shuffled: Boolean(raw.shuffled)
        };
      } catch {
        return { status: {}, stars: new Set(), direction: 'reverse', shuffled: false };
      }
    };
    const wb = loadWbState();
    const saveWbState = () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          status: wb.status,
          stars: [...wb.stars],
          direction: wb.direction,
          shuffled: wb.shuffled
        }));
      } catch {}
    };

    const SECTION_DEFS = [
      { id: 'all', label: '全部', match: () => true },
      { id: 'grammar', label: '文法', match: r => r.section === '文法・練習' },
      { id: 'speaking', label: '會話', match: r => r.section === '話す・聞く' },
      { id: 'reading', label: '閱讀', match: r => r.section === '読む・書く' },
      { id: 'proper', label: '固有名詞', match: r => r.section === '固有名詞' }
    ].filter(s => s.id === 'all' || records.some(s.match));

    let activeSection = 'all';
    let reviewFilter = 'all'; // 'all' | 'wrong' | 'right' | 'starred'
    let deck = [...records];
    let currentIdx = 0;
    let flipped = false;
    let listSection = 'all';
    let listQuery = '';

    // Hide duplicate centered title block on vocab so we match JPY5's crisp heading row
    const titleBlock = root.querySelector('.intermediate-title-block');
    if (titleBlock) titleBlock.hidden = true;

    mainSlot.innerHTML = `<div class="vocab-wb">
      <header class="vocab-wb-heading">
        <div>
          <p class="vocab-wb-kicker">第 ${year} 學年 · ${html(course)} · 第 ${lessonNumber} 課</p>
          <h1 class="vocab-wb-title" tabindex="-1">生字</h1>
        </div>
        <div class="vocab-wb-head-actions">
          <button type="button" class="vocab-wb-btn" data-vocab-list-toggle aria-expanded="false" aria-controls="vocab-wb-list-panel">詞表與搜尋</button>
          <button type="button" class="vocab-wb-btn" data-vocab-settings-open aria-haspopup="dialog" aria-controls="vocab-wb-settings">設定</button>
        </div>
      </header>

      <section class="vocab-wb-layout" aria-label="生字記憶卡">
        <div class="vocab-wb-card-col" data-vocab-card-col>
          <div class="vocab-wb-card-wrap">
            <button type="button" class="vocab-wb-card" data-vocab-card aria-expanded="false" aria-label="點擊翻面">
              <span class="vocab-wb-card-kicker" data-card-kicker></span>
              <div class="vocab-wb-card-front" data-card-front></div>
              <div class="vocab-wb-card-back" data-card-back hidden></div>
              <small class="vocab-wb-flip-hint" data-flip-hint>點擊或按 Space 翻面</small>
            </button>
            <button type="button" class="vocab-wb-speak-btn vocab-wb-card-speak" data-card-speak aria-label="朗讀這個生字" title="朗讀發音">${SPEAKER_SVG}</button>
          </div>

          <div class="vocab-wb-actions" role="group" aria-label="記憶卡操作">
            <button type="button" data-act="prev" aria-label="上一張"><span aria-hidden="true">←</span><small>上一張</small></button>
            <button type="button" class="is-danger" data-act="wrong" aria-label="答錯"><span aria-hidden="true">✕</span><small>答錯</small></button>
            <button type="button" data-act="star" aria-label="收藏" aria-pressed="false"><span aria-hidden="true" data-star-icon>☆</span><small>收藏</small></button>
            <button type="button" class="is-success" data-act="right" aria-label="答對"><span aria-hidden="true">✓</span><small>答對</small></button>
            <button type="button" data-act="next" aria-label="下一張"><span aria-hidden="true">→</span><small>下一張</small></button>
          </div>

          <div class="vocab-wb-foot">
            <span data-vocab-progress></span>
            <button type="button" class="vocab-wb-link-btn" data-open-global-deck>開啟跨課閃卡 →</button>
          </div>
        </div>

        <section class="vocab-wb-list-col" id="vocab-wb-list-panel" aria-label="詞表與搜尋" hidden>
          <div class="vocab-wb-list-head">
            <h2>詞彙表</h2>
            <span data-list-count role="status"></span>
          </div>
          <div class="vocab-wb-list-tools">
            <select data-list-section aria-label="詞彙表分類">
              ${SECTION_DEFS.map(s => `<option value="${s.id}">${s.id === 'all' ? '全部分類' : html(s.label)}</option>`).join('')}
            </select>
            <input type="search" data-list-search placeholder="假名、漢字或中文" aria-label="搜尋詞彙">
          </div>
          <div class="vocab-wb-list" data-vocab-list></div>
        </section>
      </section>

      <dialog id="vocab-wb-settings" class="vocab-settings-dialog" aria-labelledby="vocab-settings-title">
        <div class="vocab-settings-head">
          <h2 id="vocab-settings-title">生字記憶卡設定</h2>
          <form method="dialog"><button type="submit" class="vocab-wb-btn" autofocus>完成</button></form>
        </div>
        <fieldset class="vocab-setting-field">
          <legend>詞彙分類</legend>
          <div class="vocab-setting-chips" data-setting-sections>
            ${SECTION_DEFS.map(s => {
              const cnt = records.filter(s.match).length;
              return `<button type="button" data-vocab-section="${s.id}" aria-pressed="${s.id === 'all'}">${html(s.label)} ${cnt}</button>`;
            }).join('')}
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>翻卡方向與次序</legend>
          <div class="vocab-mode-row">
            <div class="vocab-segmented">
              <button type="button" data-vocab-dir="reverse" aria-pressed="${wb.direction === 'reverse'}">漢字 → 假名・中文</button>
              <button type="button" data-vocab-dir="normal" aria-pressed="${wb.direction === 'normal'}">假名 → 漢字・中文</button>
            </div>
            <button type="button" class="vocab-wb-btn" data-vocab-shuffle aria-pressed="${wb.shuffled}">${wb.shuffled ? '隨機模式' : '循序模式'}</button>
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>重溫範圍</legend>
          <div class="vocab-setting-chips" data-setting-filters>
            <button type="button" data-vocab-filter="all" aria-pressed="true">全部</button>
            <button type="button" data-vocab-filter="wrong" aria-pressed="false">答錯</button>
            <button type="button" data-vocab-filter="right" aria-pressed="false">答對</button>
            <button type="button" data-vocab-filter="starred" aria-pressed="false">收藏</button>
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>卡片編號</legend>
          <div class="vocab-jump-row">
            <label for="vocab-wb-jump">跳至</label>
            <input id="vocab-wb-jump" data-vocab-jump type="number" min="1" max="${records.length}" inputmode="numeric">
            <span data-vocab-jump-total>/ ${records.length}</span>
          </div>
        </fieldset>
        <div class="vocab-settings-summary" data-vocab-summary></div>
        <button type="button" class="vocab-reset-btn" data-vocab-reset>清除本課詞彙進度</button>
      </dialog>
    </div>`;

    const cardCol = mainSlot.querySelector('[data-vocab-card-col]');
    const cardBtn = mainSlot.querySelector('[data-vocab-card]');
    const cardSpeakBtn = mainSlot.querySelector('[data-card-speak]');
    const kickerEl = mainSlot.querySelector('[data-card-kicker]');
    const frontEl = mainSlot.querySelector('[data-card-front]');
    const backEl = mainSlot.querySelector('[data-card-back]');
    const hintEl = mainSlot.querySelector('[data-flip-hint]');
    const progressEl = mainSlot.querySelector('[data-vocab-progress]');
    const starBtn = mainSlot.querySelector('[data-act="star"]');
    const starIcon = mainSlot.querySelector('[data-star-icon]');
    const listToggleBtn = mainSlot.querySelector('[data-vocab-list-toggle]');
    const listPanel = mainSlot.querySelector('#vocab-wb-list-panel');
    const listEl = mainSlot.querySelector('[data-vocab-list]');
    const listCountEl = mainSlot.querySelector('[data-list-count]');
    const listSecSel = mainSlot.querySelector('[data-list-section]');
    const listSearchIn = mainSlot.querySelector('[data-list-search]');
    const settingsDialog = mainSlot.querySelector('#vocab-wb-settings');
    const summaryEl = mainSlot.querySelector('[data-vocab-summary]');
    const jumpInput = mainSlot.querySelector('[data-vocab-jump]');
    const jumpTotalEl = mainSlot.querySelector('[data-vocab-jump-total]');

    function rebuildDeck(keepId = null) {
      const sec = SECTION_DEFS.find(s => s.id === activeSection) || SECTION_DEFS[0];
      let pool = records.filter(sec.match);
      if (reviewFilter === 'wrong') pool = pool.filter(r => wb.status[r.id] === 'wrong');
      else if (reviewFilter === 'right') pool = pool.filter(r => wb.status[r.id] === 'right');
      else if (reviewFilter === 'starred') pool = pool.filter(r => wb.stars.has(r.id));
      deck = wb.shuffled ? shuffle(pool) : pool;
      if (keepId) {
        const idx = deck.findIndex(r => r.id === keepId);
        currentIdx = idx >= 0 ? idx : 0;
      } else {
        currentIdx = Math.min(currentIdx, Math.max(0, deck.length - 1));
      }
      flipped = false;
      renderCard();
      renderSummary();
    }

    function renderSummary() {
      const rightCount = records.filter(r => wb.status[r.id] === 'right').length;
      const wrongCount = records.filter(r => wb.status[r.id] === 'wrong').length;
      const starCount = wb.stars.size;
      summaryEl.innerHTML = `<span><strong>${records.length}</strong> 全部詞彙</span>
        <span><strong>${rightCount}</strong> 答對</span>
        <span><strong>${wrongCount}</strong> 答錯</span>
        <span><strong>${starCount}</strong> 收藏</span>`;
      progressEl.textContent = deck.length
        ? `第 ${currentIdx + 1} / ${deck.length} 張 · 答對 ${rightCount} · 答錯 ${wrongCount} · 收藏 ${starCount}`
        : `目前篩選無符合詞彙（共 ${records.length} 詞）`;
      jumpInput.max = String(Math.max(1, deck.length));
      jumpInput.value = deck.length ? String(currentIdx + 1) : '';
      jumpTotalEl.textContent = `/ ${deck.length}`;
    }

    function renderCard() {
      const item = deck[currentIdx];
      if (!item) {
        kickerEl.textContent = '沒有符合條件的卡片';
        frontEl.innerHTML = '<p class="vocab-wb-empty">請在「設定」切換回「全部」或其他分類。</p>';
        backEl.hidden = true;
        hintEl.hidden = true;
        cardBtn.disabled = true;
        starBtn.setAttribute('aria-pressed', 'false');
        starIcon.textContent = '☆';
        renderSummary();
        return;
      }
      cardBtn.disabled = false;
      hintEl.hidden = false;
      const st = wb.status[item.id];
      const stLabel = st === 'right' ? ' · ✓ 已答對' : st === 'wrong' ? ' · ✕ 待重溫' : '';
      kickerEl.textContent = `${currentIdx + 1} / ${deck.length}${item.section ? ` · ${item.section}` : ''}${item.category ? ` · ${item.category}` : ''}${stLabel}`;

      const showKanjiFirst = wb.direction === 'reverse' && item.kanji;
      const frontMain = showKanjiFirst ? item.kanji : (item.kana || item.kanji);
      const backPrimary = showKanjiFirst ? item.kana : (item.kanji && item.kanji !== item.kana ? item.kanji : '');

      frontEl.innerHTML = `<div class="vocab-front-main" lang="ja">${html(frontMain)}</div>`;
      backEl.innerHTML = `${backPrimary ? `<div class="vocab-back-alt" lang="ja">${html(backPrimary)}</div>` : ''}
        <div class="vocab-back-zh">${html(item.meaningZh || '')}</div>
        ${studyDetailsHtml(item)}`;
      backEl.hidden = !flipped;
      cardBtn.setAttribute('aria-expanded', String(flipped));
      hintEl.textContent = flipped ? '點擊或按 Space 回到正面' : '點擊或按 Space 翻面';

      const starred = wb.stars.has(item.id);
      starBtn.setAttribute('aria-pressed', String(starred));
      starIcon.textContent = starred ? '★' : '☆';
      renderSummary();
    }

    function renderWordList() {
      const sec = SECTION_DEFS.find(s => s.id === listSection) || SECTION_DEFS[0];
      const q = listQuery.trim().toLowerCase();
      const filtered = records.filter(item => {
        if (!sec.match(item)) return false;
        if (!q) return true;
        return [item.kanji, item.kana, item.meaningZh, item.category]
          .some(v => typeof v === 'string' && v.toLowerCase().includes(q));
      });
      listCountEl.textContent = `顯示 ${filtered.length} / ${records.length} 詞`;
      if (!filtered.length) {
        listEl.innerHTML = '<p class="study-empty">找不到符合條件的詞彙。</p>';
        return;
      }
      listEl.innerHTML = filtered.map((item, idx) => {
        const st = wb.status[item.id];
        const starred = wb.stars.has(item.id);
        const isCurrent = deck[currentIdx]?.id === item.id;
        return `<div class="vocab-list-item${isCurrent ? ' is-current' : ''}" id="source-${html(item.id)}">
          <button type="button" class="vocab-list-row" data-pick-word="${html(item.id)}">
            <span class="vocab-list-num">${item.sourceOrder || idx + 1}</span>
            <div class="vocab-list-info">
              <strong class="vocab-list-jp-main" lang="ja">${html(item.kanji || item.kana)}</strong>
              ${item.kanji && item.kana && item.kanji !== item.kana ? `<span class="vocab-list-kana" lang="ja">${html(item.kana)}</span>` : ''}
              <span class="vocab-list-zh">${html(item.meaningZh || '')}</span>
              <span class="vocab-list-meta">
                ${item.category ? `<span>${html(item.category)}</span>` : ''}
                ${item.section ? `<span>${html(item.section)}</span>` : ''}
                ${starred ? '<span class="is-star">★</span>' : ''}
                ${st === 'right' ? '<span class="is-ok">✓</span>' : st === 'wrong' ? '<span class="is-err">✕</span>' : ''}
              </span>
            </div>
          </button>
          <button type="button" class="vocab-wb-speak-btn" data-speak-word="${html(item.id)}" aria-label="朗讀 ${html(item.kanji || item.kana)}" title="朗讀發音">${SPEAKER_SVG}</button>
        </div>`;
      }).join('');
    }

    function stepCard(delta) {
      if (!deck.length) return;
      currentIdx = (currentIdx + delta + deck.length) % deck.length;
      flipped = false;
      renderCard();
      if (!listPanel.hidden) renderWordList();
    }

    listen(cardBtn, 'click', () => {
      if (!deck.length) return;
      flipped = !flipped;
      renderCard();
    });

    listen(cardSpeakBtn, 'click', event => {
      event.stopPropagation();
      speakWord(deck[currentIdx]);
    });

    mainSlot.querySelectorAll('[data-act]').forEach(btn => {
      listen(btn, 'click', () => {
        const item = deck[currentIdx];
        const act = btn.dataset.act;
        if (act === 'prev') return stepCard(-1);
        if (act === 'next') return stepCard(1);
        if (!item) return;
        if (act === 'star') {
          if (wb.stars.has(item.id)) wb.stars.delete(item.id);
          else wb.stars.add(item.id);
          saveWbState();
          renderCard();
          if (!listPanel.hidden) renderWordList();
        } else if (act === 'right' || act === 'wrong') {
          wb.status[item.id] = act;
          saveWbState();
          if (deck.length > 1) stepCard(1);
          else renderCard();
          if (!listPanel.hidden) renderWordList();
        }
      });
    });

    listen(document, 'keydown', event => {
      if (settingsDialog.open) return;
      const tag = event.target?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      if (event.code === 'Space') {
        event.preventDefault();
        if (deck.length) { flipped = !flipped; renderCard(); }
      } else if (event.key === 'ArrowLeft') {
        stepCard(-1);
      } else if (event.key === 'ArrowRight') {
        stepCard(1);
      }
    });

    listen(listToggleBtn, 'click', () => {
      const opening = listPanel.hidden;
      listPanel.hidden = !opening;
      cardCol.hidden = opening;
      listToggleBtn.setAttribute('aria-expanded', String(opening));
      listToggleBtn.textContent = opening ? '返回記憶卡' : '詞表與搜尋';
      if (opening) renderWordList();
    });
    listen(listSecSel, 'change', () => { listSection = listSecSel.value; renderWordList(); });
    listen(listSearchIn, 'input', () => { listQuery = listSearchIn.value; renderWordList(); });
    listen(listEl, 'click', event => {
      const speakBtn = event.target.closest('[data-speak-word]');
      if (speakBtn) {
        event.stopPropagation();
        const found = records.find(r => r.id === speakBtn.dataset.speakWord);
        if (found) speakWord(found);
        return;
      }
      const row = event.target.closest('[data-pick-word]');
      if (!row) return;
      const id = row.dataset.pickWord;
      const idx = deck.findIndex(r => r.id === id);
      if (idx >= 0) {
        currentIdx = idx;
        flipped = false;
        renderCard();
      } else {
        activeSection = 'all';
        reviewFilter = 'all';
        rebuildDeck(id);
      }
      listPanel.hidden = true;
      cardCol.hidden = false;
      listToggleBtn.setAttribute('aria-expanded', 'false');
      listToggleBtn.textContent = '詞表與搜尋';
    });

    listen(mainSlot.querySelector('[data-vocab-settings-open]'), 'click', () => settingsDialog.showModal?.());
    listen(mainSlot.querySelector('[data-open-global-deck]'), 'click', () => {
      savePosition?.();
      openReview?.(lesson, 'vocabulary');
    });

    settingsDialog.querySelectorAll('[data-vocab-section]').forEach(btn => {
      listen(btn, 'click', () => {
        activeSection = btn.dataset.vocabSection;
        settingsDialog.querySelectorAll('[data-vocab-section]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        rebuildDeck();
      });
    });
    settingsDialog.querySelectorAll('[data-vocab-dir]').forEach(btn => {
      listen(btn, 'click', () => {
        wb.direction = btn.dataset.vocabDir;
        saveWbState();
        settingsDialog.querySelectorAll('[data-vocab-dir]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        flipped = false;
        renderCard();
      });
    });
    listen(settingsDialog.querySelector('[data-vocab-shuffle]'), 'click', event => {
      wb.shuffled = !wb.shuffled;
      saveWbState();
      event.currentTarget.setAttribute('aria-pressed', String(wb.shuffled));
      event.currentTarget.textContent = wb.shuffled ? '隨機模式' : '循序模式';
      rebuildDeck();
    });
    settingsDialog.querySelectorAll('[data-vocab-filter]').forEach(btn => {
      listen(btn, 'click', () => {
        reviewFilter = btn.dataset.vocabFilter;
        settingsDialog.querySelectorAll('[data-vocab-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        rebuildDeck();
      });
    });
    listen(jumpInput, 'change', () => {
      const n = Number(jumpInput.value);
      if (Number.isInteger(n) && n >= 1 && n <= deck.length) {
        currentIdx = n - 1;
        flipped = false;
        renderCard();
      }
    });
    listen(settingsDialog.querySelector('[data-vocab-reset]'), 'click', () => {
      wb.status = {};
      wb.stars.clear();
      saveWbState();
      reviewFilter = 'all';
      settingsDialog.querySelectorAll('[data-vocab-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.vocabFilter === 'all')));
      rebuildDeck();
      if (!listPanel.hidden) renderWordList();
    });

    if (itemId) rebuildDeck(itemId);
    else rebuildDeck();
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
      updatePracticeGrammar(mainSlot, key, '.study-ex-ja, .study-grammar-pattern', { toggleHost: listEl, signal: lifecycle.signal });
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
      clearPracticeGrammar(stageEl);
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
            ${results.map((r, i) => `<li class="${r.correct ? 'is-ok' : 'is-err'}" data-grammar-source-id="${html(r.q.sourceId)}">
              <span>${r.correct ? '✓' : '✗'} 第 ${i + 1} 題：<span data-grammar-context="question">${html(r.q.prompt)}</span></span>
              <small>正確答案：<span data-grammar-context="answer">${html(r.q.options.find(o => o.id === r.q.answerId)?.text || '')}</span></small>
              ${r.q.explanationZh ? `<p data-grammar-context="feedback">${html(r.q.explanationZh)}</p>` : ''}
              ${r.q.example?.ja ? `<p lang="ja" data-grammar-context="example" data-grammar-source-id="${html(r.q.exampleSourceId)}">${html(r.q.example.ja)}</p><p>${html(r.q.example.zh || '')}</p>` : ''}
            </li>`).join('')}
          </ol>
        </article>`;
        updatePracticeGrammar(stageEl, key, '[data-grammar-context]', { signal: lifecycle.signal });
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
        <h2 class="study-quiz-prompt" lang="ja" data-grammar-context="question">${html(q.prompt)}</h2>
        <div class="study-quiz-options">
          ${q.options.map((opt, idx) => {
            let cls = 'study-quiz-opt';
            if (answered) {
              if (opt.id === q.answerId) cls += ' is-correct';
              else if (opt.id === chosenId) cls += ' is-wrong';
            }
            return `<${answered ? 'div' : 'button'} ${answered ? '' : `type="button" data-opt-id="${html(opt.id)}"`} class="${cls}">
              <span class="opt-letter">${String.fromCharCode(65 + idx)}</span>
              <span data-grammar-context="answer">${html(opt.text)}</span>
            </${answered ? 'div' : 'button'}>`;
          }).join('')}
        </div>
        ${answered ? `<div class="study-quiz-feedback ${isCorrect ? 'is-ok' : 'is-err'}">
          <strong>${isCorrect ? '✓ 答對了！' : `✗ 正確答案：<span data-grammar-context="answer">${html(q.options.find(o => o.id === q.answerId)?.text || '')}</span>`}</strong>
          ${q.explanationZh ? `<p data-grammar-context="feedback">${html(q.explanationZh)}</p>` : ''}
          ${q.example?.ja ? `<blockquote><p lang="ja" data-grammar-context="example" data-grammar-source-id="${html(q.exampleSourceId)}">${html(q.example.ja)}</p><p>${html(q.example.zh || '')}</p></blockquote>` : ''}
          <div class="study-feedback-foot">
            <a href="${sourceHref}">回看本課${MODULES[q.module] || '教材'}來源 →</a>
            <button type="button" class="course-primary" data-next-q>${qIdx + 1 === activeQs.length ? '查看練習成績 →' : '下一題 →'}</button>
          </div>
        </div>` : ''}
      </article>`;

      if (answered) updatePracticeGrammar(stageEl, key, '[data-grammar-context]', { sourceId: q.sourceId, signal: lifecycle.signal });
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

function parseVerifiedGrammarDetails(item) {
  const rawMeaning = (item.meaningZh || '').trim();
  const notes = Array.isArray(item.notes) ? item.notes.filter(n => typeof n === 'string' && n.trim()) : [];
  let formation = '';
  let meaning = rawMeaning;

  const semiParts = rawMeaning.split('；').map(s => s.trim()).filter(Boolean);
  if (semiParts.length >= 2 && /(普通形|た形|意向形|禮貌形|格助詞|＋)/.test(semiParts[0])) {
    if (semiParts.length >= 3 && /(普通形|＋)/.test(semiParts[1])) {
      formation = `${semiParts[0]}；${semiParts[1]}`;
      meaning = semiParts.slice(2).join('；');
    } else {
      formation = semiParts[0];
      meaning = semiParts.slice(1).join('；');
    }
  } else {
    const commaMatch = /^(移動動詞た形＋ところ|意向形＋とする／しない)，(.+)$/.exec(rawMeaning);
    if (commaMatch) {
      formation = commaMatch[1];
      meaning = commaMatch[2];
    } else {
      const colonMatch = /^(意向形＋とする／しない)：(.+)$/.exec(rawMeaning);
      if (colonMatch) {
        formation = colonMatch[1];
        meaning = colonMatch[2];
      }
    }
  }

  const extraNotes = notes.filter(n => n !== formation && n !== rawMeaning);
  const comparisons = [];
  for (const n of extraNotes) {
    if (n.includes('初級I第21課')) {
      comparisons.push({ text: n, href: lessonUrl('y2-beginner-1-l21', 'grammar'), linkLabel: '初級 I 第 21 課' });
    } else if (n.includes('初級II第32課')) {
      comparisons.push({ text: n, href: lessonUrl('y2-beginner-2-l32', 'grammar'), linkLabel: '初級 II 第 32 課' });
    }
  }
  if (item.id === 'y4-l5-g002') {
    comparisons.push({ text: '同課相關句型：比較「05 …のだろうか」（疑問／委婉詢問）與「07 …だろう・…だろうと思う」（推量）。', anchorId: 'source-y4-l5-g007' });
  } else if (item.id === 'y4-l5-g007') {
    comparisons.push({ text: '同課相關句型：比較「02 …んじゃない？」（口語確認想法）與「07 …だろう・…だろうと思う」（推量）。', anchorId: 'source-y4-l5-g006' });
  } else if (item.id === 'y4-l5-g006') {
    comparisons.push({ text: '同課相關句型：比較「02 …んじゃない？」與「05 …のだろうか」。', anchorId: 'source-y4-l5-g002' });
  }

  const cleanNotes = extraNotes.filter(n => !n.includes('初級I第21課') && !n.includes('初級II第32課'));
  return { formation, meaning: meaning || rawMeaning, notes: cleanNotes, comparisons };
}

function renderJpy5PilotStudy(host, {
  lesson,
  metadata,
  type, // 'vocabulary' | 'grammar' | 'exercises'
  records = [],
  grammarRecords = [],
  references = [],
  lessonQuestions = [],
  itemId = null,
  openReview,
  openTools,
  savePosition,
  speak
}) {
  const { key, course, lesson: lessonNumber, title, previousKey, nextKey } = metadata;
  const lifecycle = new AbortController();
  const listen = (el, ev, fn) => el?.addEventListener(ev, fn, { signal: lifecycle.signal });

  const root = host.ownerDocument.createElement('section');
  root.id = 'intermediate-study-entry';
  root.className = 'intermediate-study-shell jpy5-pilot-shell';
  root.dataset.lessonKey = key;
  root.dataset.view = type;
  root.dataset.jpy5Pilot = 'true';

  const SPEAKER_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';

  const srHeading = type === 'vocabulary' ? '生字' : type === 'grammar' ? '文法' : '練習';
  let secondaryNavHtml = '';
  if (type === 'vocabulary') {
    secondaryNavHtml = `<nav class="jpy5-secondary-nav" aria-label="生字工具">
      <button type="button" data-vocab-tab="cards" aria-pressed="true">生字卡</button>
      <button type="button" data-vocab-tab="list" aria-pressed="false">詞表與搜尋</button>
    </nav>`;
  } else if (type === 'grammar') {
    secondaryNavHtml = `<nav class="jpy5-secondary-nav" aria-label="文法工具">
      <button type="button" data-grammar-tab="notes" aria-pressed="true">文法筆記</button>
      <button type="button" data-grammar-tab="cards" aria-pressed="false">記憶卡</button>
    </nav>`;
  } else {
    secondaryNavHtml = `<nav class="jpy5-secondary-nav" aria-label="練習工具">
      <button type="button" data-ex-tab="practice" aria-pressed="true">本課練習</button>
      <button type="button" data-ex-tab="quiz" aria-pressed="false">文法測驗</button>
      <button type="button" data-ex-tab="history" aria-pressed="false">測驗紀錄</button>
    </nav>`;
  }

  root.innerHTML = `${renderJpy5Header(metadata, type)}
  ${secondaryNavHtml}
  <h1 class="book-sr-only" tabindex="-1">${srHeading}</h1>
  <div data-jpy5-study-slot></div>
  <footer class="jpy5-bottom-footer" data-jpy5-study-footer>
    <div class="jpy5-bottom-shortcuts" data-jpy5-footer-shortcuts></div>
    <details class="jpy5-source-remarks">
      <summary>教材來源與說明</summary>
      <p data-jpy5-source-text></p>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${neighbourLink(previousKey, '← 上一課', course, type)}${neighbourLink(nextKey, '下一課 →', course, type)}
    </nav>
  </footer>`;

  host.replaceChildren(root);

  bindJpy5Header(root, {
    signal: lifecycle.signal,
    initialSize: readPilotTextSize(1.15),
    onOpenTools: openTools
  });

  const slot = root.querySelector('[data-jpy5-study-slot]');
  const shortcutsEl = root.querySelector('[data-jpy5-footer-shortcuts]');
  const sourceTextEl = root.querySelector('[data-jpy5-source-text]');
  let dirCtrl = null;

  // =========================================================================
  // 1. VOCABULARY (生字卡 | 詞表與搜尋; 老師副詞 hidden until available)
  // =========================================================================
  if (type === 'vocabulary') {
    const STORAGE_KEY = `jp-study-vocab-wb-v2:${key}`;
    const splitMedia = window.matchMedia('(min-width: 960px)');
    sourceTextEl.textContent = `大家的日本語 ${course}，第 ${lessonNumber} 課學校詞彙表（共 ${records.length} 詞）。翻卡進度與收藏儲存在本機瀏覽器。`;
    shortcutsEl.innerHTML = `<button type="button" data-open-global-deck>開啟跨課閃卡 →</button>`;
    listen(shortcutsEl.querySelector('[data-open-global-deck]'), 'click', () => {
      savePosition?.();
      openReview?.(lesson, 'vocabulary');
    });

    const speakWord = item => {
      if (!item) return;
      const text = item.kana || item.kanji || '';
      if (!text) return;
      if (typeof speak === 'function') {
        speak(text);
        return;
      }
      try {
        window.speechSynthesis?.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'ja-JP';
        window.speechSynthesis?.speak(u);
      } catch {}
    };

    const loadState = () => {
      try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
        return {
          status: raw.status && typeof raw.status === 'object' ? raw.status : {},
          stars: new Set(Array.isArray(raw.stars) ? raw.stars : []),
          direction: raw.direction === 'normal' ? 'normal' : 'reverse',
          shuffled: Boolean(raw.shuffled),
          cardIdx: Number.isInteger(raw.cardIdx) ? raw.cardIdx : 0,
          listQuery: typeof raw.listQuery === 'string' ? raw.listQuery : '',
          listSection: typeof raw.listSection === 'string' ? raw.listSection : 'all'
        };
      } catch {
        return { status: {}, stars: new Set(), direction: 'reverse', shuffled: false, cardIdx: 0, listQuery: '', listSection: 'all' };
      }
    };

    const wb = loadState();
    let activeSection = 'all';
    let reviewFilter = 'all';
    let deck = [...records];
    let currentIdx = Math.min(Math.max(0, wb.cardIdx), Math.max(0, records.length - 1));
    let flipped = false;
    let activeTab = 'cards'; // 'cards' | 'list'
    let listQuery = wb.listQuery;
    let listSection = wb.listSection;

    const saveState = () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          status: wb.status,
          stars: [...wb.stars],
          direction: wb.direction,
          shuffled: wb.shuffled,
          cardIdx: currentIdx,
          listQuery,
          listSection
        }));
      } catch {}
    };

    const SECTION_DEFS = [
      { id: 'all', label: '全部', match: () => true },
      { id: 'grammar', label: '文法', match: r => r.section === '文法・練習' },
      { id: 'speaking', label: '會話', match: r => r.section === '話す・聞く' },
      { id: 'reading', label: '閱讀', match: r => r.section === '読む・書く' },
      { id: 'proper', label: '固有名詞', match: r => r.section === '固有名詞' }
    ].filter(s => s.id === 'all' || records.some(s.match));

    slot.innerHTML = `<main class="jpy5-workbook" data-vocab-wb>
      <section class="jpy5-vocab-layout" aria-label="生字學習">
        <div class="jpy5-vocab-card-col" data-vocab-card-col>
          <div class="jpy5-flashcard-wrap">
            <button type="button" class="jpy5-flashcard" data-vocab-card aria-expanded="false" aria-label="點擊翻面">
              <span class="jpy5-flashcard-kicker" data-card-kicker></span>
              <div data-card-front></div>
              <div class="jpy5-card-back" data-card-back hidden></div>
              <small class="jpy5-card-flip-hint" data-flip-hint>點擊或按 Space 翻面</small>
            </button>
            <button type="button" class="jpy5-card-speak" data-card-speak aria-label="朗讀這個生字" title="朗讀發音">${SPEAKER_SVG}</button>
          </div>

          <div class="jpy5-card-actions" role="group" aria-label="記憶卡操作">
            <button type="button" class="is-primary" data-act="prev" aria-label="上一張"><span aria-hidden="true">←</span><small>上一張</small></button>
            <button type="button" class="is-danger" data-act="wrong" aria-label="答錯"><span aria-hidden="true">✕</span><small>答錯</small></button>
            <button type="button" data-act="star" aria-label="收藏" aria-pressed="false"><span aria-hidden="true" data-star-icon>☆</span><small>收藏</small></button>
            <button type="button" class="is-primary" data-act="right" aria-label="答對"><span aria-hidden="true">✓</span><small>答對</small></button>
            <button type="button" class="is-primary" data-act="next" aria-label="下一張"><span aria-hidden="true">→</span><small>下一張</small></button>
          </div>

          <div class="jpy5-under-actions">
            <button type="button" class="jpy5-settings-btn" data-vocab-settings-open aria-haspopup="dialog" aria-controls="l05-vocab-settings">${GEAR_ICON_SVG}<span>設定</span></button>
            <div class="jpy5-stats-line" data-vocab-stats></div>
          </div>
        </div>

        <section class="jpy5-vocab-list-panel" id="l05-vocab-list-panel" aria-label="詞表與搜尋" hidden>
          <div class="jpy5-vocab-list-head">
            <h2>詞彙表</h2>
            <span data-list-count role="status"></span>
          </div>
          <div class="jpy5-vocab-list-tools">
            <input type="search" data-list-search placeholder="假名、漢字或中文" aria-label="搜尋詞彙" value="${html(listQuery)}">
            <select data-list-section aria-label="詞彙表分類">
              ${SECTION_DEFS.map(s => `<option value="${s.id}"${listSection === s.id ? ' selected' : ''}>${s.id === 'all' ? '全部分類' : html(s.label)}</option>`).join('')}
            </select>
          </div>
          <div class="jpy5-vocab-rows" data-vocab-list></div>
        </section>
      </section>

      <dialog id="l05-vocab-settings" class="vocab-settings-dialog" aria-labelledby="l05-vocab-settings-title">
        <div class="vocab-settings-head">
          <h2 id="l05-vocab-settings-title">生字記憶卡設定</h2>
          <form method="dialog"><button type="submit" class="jpy5-secondary-btn">完成</button></form>
        </div>
        <fieldset class="vocab-setting-field">
          <legend>詞彙分類</legend>
          <div class="vocab-setting-chips">
            ${SECTION_DEFS.map(s => `<button type="button" data-vocab-section="${s.id}" aria-pressed="${s.id === 'all'}">${html(s.label)} ${records.filter(s.match).length}</button>`).join('')}
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>翻卡方向與次序</legend>
          <div class="vocab-mode-row">
            <div class="vocab-segmented">
              <button type="button" data-vocab-dir="reverse" aria-pressed="${wb.direction === 'reverse'}">漢字 → 假名・中文</button>
              <button type="button" data-vocab-dir="normal" aria-pressed="${wb.direction === 'normal'}">假名 → 漢字・中文</button>
            </div>
            <button type="button" class="jpy5-secondary-btn" data-vocab-shuffle aria-pressed="${wb.shuffled}">${wb.shuffled ? '隨機模式' : '循序模式'}</button>
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>重溫範圍</legend>
          <div class="vocab-setting-chips">
            <button type="button" data-vocab-filter="all" aria-pressed="true">全部</button>
            <button type="button" data-vocab-filter="wrong" aria-pressed="false">答錯</button>
            <button type="button" data-vocab-filter="right" aria-pressed="false">答對</button>
            <button type="button" data-vocab-filter="starred" aria-pressed="false">收藏</button>
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>卡片編號</legend>
          <div class="vocab-jump-row">
            <label for="l05-vocab-jump">跳至</label>
            <input id="l05-vocab-jump" data-vocab-jump type="number" min="1" max="${records.length}" inputmode="numeric">
            <span data-vocab-jump-total>/ ${records.length}</span>
          </div>
        </fieldset>
        <div class="vocab-settings-summary" data-vocab-summary></div>
        <button type="button" class="vocab-reset-btn" data-vocab-reset>清除本課詞彙進度</button>
      </dialog>
    </main>`;

    const wbEl = slot.querySelector('[data-vocab-wb]');
    const cardCol = slot.querySelector('[data-vocab-card-col]');
    const cardBtn = slot.querySelector('[data-vocab-card]');
    const cardSpeakBtn = slot.querySelector('[data-card-speak]');
    const kickerEl = slot.querySelector('[data-card-kicker]');
    const frontEl = slot.querySelector('[data-card-front]');
    const backEl = slot.querySelector('[data-card-back]');
    const hintEl = slot.querySelector('[data-flip-hint]');
    const statsEl = slot.querySelector('[data-vocab-stats]');
    const starBtn = slot.querySelector('[data-act="star"]');
    const starIcon = slot.querySelector('[data-star-icon]');
    const listPanel = slot.querySelector('#l05-vocab-list-panel');
    const listEl = slot.querySelector('[data-vocab-list]');
    const listCountEl = slot.querySelector('[data-list-count]');
    const listSearchIn = slot.querySelector('[data-list-search]');
    const listSecSel = slot.querySelector('[data-list-section]');
    const settingsDialog = slot.querySelector('#l05-vocab-settings');
    const summaryEl = slot.querySelector('[data-vocab-summary]');
    const jumpInput = slot.querySelector('[data-vocab-jump]');
    const jumpTotalEl = slot.querySelector('[data-vocab-jump-total]');

    function syncTabLayout() {
      const isSplit = splitMedia.matches;
      const listOpen = activeTab === 'list';
      root.querySelectorAll('[data-vocab-tab]').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.vocabTab === activeTab));
      });
      wbEl.classList.toggle('is-split-list', isSplit && listOpen);
      cardCol.hidden = !isSplit && listOpen;
      listPanel.hidden = !listOpen;
      if (listOpen) renderWordList();
      // IMPORTANT: Never auto-focus listSearchIn when opening list!
    }

    root.querySelectorAll('[data-vocab-tab]').forEach(btn => {
      listen(btn, 'click', () => {
        activeTab = btn.dataset.vocabTab === 'list' ? 'list' : 'cards';
        syncTabLayout();
      });
    });
    listen(splitMedia, 'change', syncTabLayout);

    function renderSummary() {
      const rightCount = records.filter(r => wb.status[r.id] === 'right').length;
      const wrongCount = records.filter(r => wb.status[r.id] === 'wrong').length;
      const answeredCount = rightCount + wrongCount;
      const accuracy = answeredCount > 0 ? Math.round((rightCount / answeredCount) * 100) : 0;
      const starCount = wb.stars.size;

      statsEl.textContent = `已完成 ${answeredCount} / ${records.length} ｜ 正確率 ${accuracy}%`;
      summaryEl.innerHTML = `<span><strong>${records.length}</strong> 全部詞彙</span>
        <span><strong>${rightCount}</strong> 答對</span>
        <span><strong>${wrongCount}</strong> 答錯</span>
        <span><strong>${starCount}</strong> 收藏</span>`;
      jumpInput.max = String(Math.max(1, deck.length));
      jumpInput.value = deck.length ? String(currentIdx + 1) : '';
      jumpTotalEl.textContent = `/ ${deck.length}`;
    }

    function renderCard() {
      const item = deck[currentIdx];
      if (!item) {
        kickerEl.textContent = '沒有符合條件的卡片';
        frontEl.innerHTML = '<p style="color:var(--book-muted)">請在「設定」切換回「全部」或其他分類。</p>';
        backEl.hidden = true;
        hintEl.hidden = true;
        cardBtn.disabled = true;
        cardSpeakBtn.hidden = true;
        starBtn.setAttribute('aria-pressed', 'false');
        starIcon.textContent = '☆';
        renderSummary();
        return;
      }
      cardBtn.disabled = false;
      cardSpeakBtn.hidden = false;
      hintEl.hidden = false;
      const st = wb.status[item.id];
      const stLabel = st === 'right' ? ' · ✓ 已答對' : st === 'wrong' ? ' · ✕ 待重溫' : '';
      kickerEl.textContent = `${currentIdx + 1} / ${deck.length}${item.section ? ` · ${item.section}` : ''}${item.category ? ` · ${item.category}` : ''}${stLabel}`;

      const showKanjiFirst = wb.direction === 'reverse' && item.kanji;
      const frontMain = showKanjiFirst ? item.kanji : (item.kana || item.kanji);
      const backPrimary = showKanjiFirst ? item.kana : (item.kanji && item.kanji !== item.kana ? item.kanji : '');

      frontEl.innerHTML = `<div class="jpy5-card-front-main" lang="ja">${html(frontMain)}</div>`;
      backEl.innerHTML = `${backPrimary ? `<div class="jpy5-card-back-kana" lang="ja">${html(backPrimary)}</div>` : ''}
        <div class="jpy5-card-back-zh">${html(item.meaningZh || '')}</div>
        ${studyDetailsHtml(item)}`;
      backEl.hidden = !flipped;
      cardBtn.setAttribute('aria-expanded', String(flipped));
      hintEl.textContent = flipped ? '點擊或按 Space 回到正面' : '點擊或按 Space 翻面';

      const starred = wb.stars.has(item.id);
      starBtn.setAttribute('aria-pressed', String(starred));
      starIcon.textContent = starred ? '★' : '☆';
      renderSummary();
    }

    function rebuildDeck(keepId = null) {
      const sec = SECTION_DEFS.find(s => s.id === activeSection) || SECTION_DEFS[0];
      let pool = records.filter(sec.match);
      if (reviewFilter === 'wrong') pool = pool.filter(r => wb.status[r.id] === 'wrong');
      else if (reviewFilter === 'right') pool = pool.filter(r => wb.status[r.id] === 'right');
      else if (reviewFilter === 'starred') pool = pool.filter(r => wb.stars.has(r.id));
      deck = wb.shuffled ? shuffle(pool) : pool;
      if (keepId) {
        const idx = deck.findIndex(r => r.id === keepId);
        currentIdx = idx >= 0 ? idx : 0;
      } else {
        currentIdx = Math.min(currentIdx, Math.max(0, deck.length - 1));
      }
      flipped = false;
      saveState();
      renderCard();
      if (!listPanel.hidden) renderWordList();
    }

    function renderWordList() {
      const sec = SECTION_DEFS.find(s => s.id === listSection) || SECTION_DEFS[0];
      const q = listQuery.trim().toLowerCase();
      const filtered = records.filter(item => {
        if (!sec.match(item)) return false;
        if (!q) return true;
        return [item.kanji, item.kana, item.meaningZh, item.category]
          .some(v => typeof v === 'string' && v.toLowerCase().includes(q));
      });
      listCountEl.textContent = `顯示 ${filtered.length} / ${records.length}`;
      if (!filtered.length) {
        listEl.innerHTML = '<p style="padding:18px;margin:0;color:var(--book-muted)">找不到符合條件的詞彙。</p>';
        return;
      }
      listEl.innerHTML = filtered.map((item, idx) => {
        const st = wb.status[item.id];
        const starred = wb.stars.has(item.id);
        const isCurrent = deck[currentIdx]?.id === item.id;
        return `<div class="jpy5-vocab-row${isCurrent ? ' is-current' : ''}" id="source-${html(item.id)}">
          <button type="button" class="jpy5-vocab-pick" data-pick-word="${html(item.id)}">
            <span class="jpy5-vocab-num">${item.sourceOrder || idx + 1}</span>
            <span class="jpy5-vocab-info">
              <strong class="jpy5-vocab-jp" lang="ja">${html(item.kanji || item.kana)}</strong>
              ${item.kanji && item.kana && item.kanji !== item.kana ? `<span class="jpy5-vocab-kana" lang="ja">${html(item.kana)}</span>` : ''}
              <span class="jpy5-vocab-zh">${html(item.meaningZh || '')}</span>
              <span class="jpy5-vocab-meta">
                ${item.category ? `<span>${html(item.category)}</span>` : ''}
                ${item.section ? `<span>${html(item.section)}</span>` : ''}
                ${starred ? '<span>★ 收藏</span>' : ''}
                ${st === 'right' ? '<span>✓ 已答對</span>' : st === 'wrong' ? '<span>✕ 待重溫</span>' : ''}
              </span>
            </span>
          </button>
          <button type="button" class="jpy5-row-speak" data-speak-word="${html(item.id)}" aria-label="朗讀 ${html(item.kanji || item.kana)}" title="朗讀發音">${SPEAKER_SVG}</button>
        </div>`;
      }).join('');
    }

    function stepCard(delta) {
      if (!deck.length) return;
      currentIdx = (currentIdx + delta + deck.length) % deck.length;
      flipped = false;
      saveState();
      renderCard();
      if (!listPanel.hidden) renderWordList();
    }

    listen(cardBtn, 'click', () => {
      if (!deck.length) return;
      flipped = !flipped;
      renderCard();
    });
    listen(cardSpeakBtn, 'click', event => {
      event.stopPropagation();
      speakWord(deck[currentIdx]);
    });

    slot.querySelectorAll('[data-act]').forEach(btn => {
      listen(btn, 'click', () => {
        const item = deck[currentIdx];
        const act = btn.dataset.act;
        if (act === 'prev') return stepCard(-1);
        if (act === 'next') return stepCard(1);
        if (!item) return;
        if (act === 'star') {
          if (wb.stars.has(item.id)) wb.stars.delete(item.id);
          else wb.stars.add(item.id);
          saveState();
          renderCard();
          if (!listPanel.hidden) renderWordList();
        } else if (act === 'right' || act === 'wrong') {
          wb.status[item.id] = act;
          saveState();
          if (deck.length > 1) stepCard(1);
          else renderCard();
          if (!listPanel.hidden) renderWordList();
        }
      });
    });

    listen(root.ownerDocument, 'keydown', event => {
      if (settingsDialog.open) return;
      const tag = event.target?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      if (event.code === 'Space') {
        event.preventDefault();
        if (deck.length) { flipped = !flipped; renderCard(); }
      } else if (event.key === 'ArrowLeft') {
        stepCard(-1);
      } else if (event.key === 'ArrowRight') {
        stepCard(1);
      }
    });

    listen(listSecSel, 'change', () => {
      listSection = listSecSel.value;
      saveState();
      renderWordList();
    });
    listen(listSearchIn, 'input', () => {
      listQuery = listSearchIn.value;
      saveState();
      renderWordList();
    });
    listen(listEl, 'click', event => {
      const speakBtn = event.target.closest('[data-speak-word]');
      if (speakBtn) {
        event.stopPropagation();
        const found = records.find(r => r.id === speakBtn.dataset.speakWord);
        if (found) speakWord(found);
        return;
      }
      const pickBtn = event.target.closest('[data-pick-word]');
      if (!pickBtn) return;
      const id = pickBtn.dataset.pickWord;
      const idx = deck.findIndex(r => r.id === id);
      if (idx >= 0) {
        currentIdx = idx;
        flipped = false;
        saveState();
        renderCard();
      } else {
        activeSection = 'all';
        reviewFilter = 'all';
        rebuildDeck(id);
      }
      if (!splitMedia.matches) {
        activeTab = 'cards';
        syncTabLayout();
      } else {
        renderWordList();
      }
    });

    listen(slot.querySelector('[data-vocab-settings-open]'), 'click', () => settingsDialog.showModal?.());
    settingsDialog.querySelectorAll('[data-vocab-section]').forEach(btn => {
      listen(btn, 'click', () => {
        activeSection = btn.dataset.vocabSection;
        settingsDialog.querySelectorAll('[data-vocab-section]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        rebuildDeck();
      });
    });
    settingsDialog.querySelectorAll('[data-vocab-dir]').forEach(btn => {
      listen(btn, 'click', () => {
        wb.direction = btn.dataset.vocabDir;
        saveState();
        settingsDialog.querySelectorAll('[data-vocab-dir]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        flipped = false;
        renderCard();
      });
    });
    listen(settingsDialog.querySelector('[data-vocab-shuffle]'), 'click', event => {
      wb.shuffled = !wb.shuffled;
      saveState();
      event.currentTarget.setAttribute('aria-pressed', String(wb.shuffled));
      event.currentTarget.textContent = wb.shuffled ? '隨機模式' : '循序模式';
      rebuildDeck();
    });
    settingsDialog.querySelectorAll('[data-vocab-filter]').forEach(btn => {
      listen(btn, 'click', () => {
        reviewFilter = btn.dataset.vocabFilter;
        settingsDialog.querySelectorAll('[data-vocab-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        rebuildDeck();
      });
    });
    listen(jumpInput, 'change', () => {
      const n = Number(jumpInput.value);
      if (Number.isInteger(n) && n >= 1 && n <= deck.length) {
        currentIdx = n - 1;
        flipped = false;
        saveState();
        renderCard();
      }
    });
    listen(settingsDialog.querySelector('[data-vocab-reset]'), 'click', () => {
      wb.status = {};
      wb.stars.clear();
      currentIdx = 0;
      reviewFilter = 'all';
      settingsDialog.querySelectorAll('[data-vocab-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.vocabFilter === 'all')));
      rebuildDeck();
    });

    if (itemId) rebuildDeck(itemId);
    else rebuildDeck(records[currentIdx]?.id);
    syncTabLayout();
  }

  // =========================================================================
  // 2. GRAMMAR (文法筆記 with JPY5 Directory | 記憶卡 integrated flashcards)
  // =========================================================================
  if (type === 'grammar') {
    const GRAMMAR_WB_KEY = `jp-study-grammar-wb-v1:${key}`;
    sourceTextEl.textContent = `大家的日本語 ${course}，第 ${lessonNumber} 課學校文法講義（g_2_${String(lessonNumber).padStart(2, '0')}.pdf，共 ${records.length} 項句型）。`;
    shortcutsEl.innerHTML = `<a href="${lessonUrl(key, 'exercises')}">開始本課文法測驗 →</a>
      <button type="button" data-open-global-grammar>開啟跨課文法閃卡 →</button>`;
    listen(shortcutsEl.querySelector('[data-open-global-grammar]'), 'click', () => {
      savePosition?.();
      openReview?.(lesson, 'grammar');
    });

    let activeTab = 'notes'; // 'notes' | 'cards'
    let hideExampleZh = false;

    slot.innerHTML = `<div class="jpy5-dir-layout" data-grammar-pane="notes">
      <div class="jpy5-grammar-main" data-grammar-notes-main>
        <div class="jpy5-grammar-tools">
          <button type="button" class="jpy5-pill-toggle" data-toggle-ex-zh aria-pressed="false">隱藏例句翻譯</button>
        </div>
        <div class="jpy5-grammar-main" data-grammar-cards-list></div>
      </div>
    </div>

    <div class="jpy5-workbook" data-grammar-pane="cards" hidden>
      <div class="jpy5-flashcard-wrap">
        <div role="button" tabindex="0" class="jpy5-flashcard" data-gcard aria-expanded="false" aria-label="點擊翻面">
          <span class="jpy5-flashcard-kicker" data-gcard-kicker></span>
          <div data-gcard-front></div>
          <div class="jpy5-card-back" data-gcard-back hidden></div>
          <small class="jpy5-card-flip-hint" data-gcard-hint>點擊或按 Space 翻面</small>
        </div>
      </div>
      <div class="jpy5-card-actions" role="group" aria-label="文法記憶卡操作">
        <button type="button" class="is-primary" data-gact="prev" aria-label="上一張"><span aria-hidden="true">←</span><small>上一張</small></button>
        <button type="button" class="is-danger" data-gact="wrong" aria-label="答錯"><span aria-hidden="true">✕</span><small>答錯</small></button>
        <button type="button" data-gact="star" aria-label="收藏" aria-pressed="false"><span aria-hidden="true" data-gstar-icon>☆</span><small>收藏</small></button>
        <button type="button" class="is-primary" data-gact="right" aria-label="答對"><span aria-hidden="true">✓</span><small>答對</small></button>
        <button type="button" class="is-primary" data-gact="next" aria-label="下一張"><span aria-hidden="true">→</span><small>下一張</small></button>
      </div>
      <div class="jpy5-under-actions">
        <button type="button" class="jpy5-settings-btn" data-gcard-settings-open aria-haspopup="dialog" aria-controls="l05-grammar-settings">${GEAR_ICON_SVG}<span>設定</span></button>
        <div class="jpy5-stats-line" data-gcard-stats></div>
      </div>

      <dialog id="l05-grammar-settings" class="vocab-settings-dialog" aria-labelledby="l05-gsettings-title">
        <div class="vocab-settings-head">
          <h2 id="l05-gsettings-title">文法記憶卡設定</h2>
          <form method="dialog"><button type="submit" class="jpy5-secondary-btn">完成</button></form>
        </div>
        <fieldset class="vocab-setting-field">
          <legend>翻卡方向與次序</legend>
          <div class="vocab-mode-row">
            <div class="vocab-segmented">
              <button type="button" data-gdir="ja-zh" aria-pressed="true">句型 → 意思・例句</button>
              <button type="button" data-gdir="zh-ja" aria-pressed="false">意思 → 句型・例句</button>
            </div>
            <button type="button" class="jpy5-secondary-btn" data-gshuffle aria-pressed="false">循序模式</button>
          </div>
        </fieldset>
        <fieldset class="vocab-setting-field">
          <legend>重溫範圍</legend>
          <div class="vocab-setting-chips">
            <button type="button" data-gfilter="all" aria-pressed="true">全部</button>
            <button type="button" data-gfilter="wrong" aria-pressed="false">答錯</button>
            <button type="button" data-gfilter="right" aria-pressed="false">答對</button>
            <button type="button" data-gfilter="starred" aria-pressed="false">收藏</button>
          </div>
        </fieldset>
        <button type="button" class="vocab-reset-btn" data-greset>清除本課文法記憶卡進度</button>
      </dialog>
    </div>`;

    const notesPane = slot.querySelector('[data-grammar-pane="notes"]');
    const cardsPane = slot.querySelector('[data-grammar-pane="cards"]');
    const notesMain = slot.querySelector('[data-grammar-notes-main]');
    const listEl = slot.querySelector('[data-grammar-cards-list]');
    const hideBtn = slot.querySelector('[data-toggle-ex-zh]');

    function renderNotes() {
      const cardsHtml = records.map((item, idx) => {
        const examples = Array.isArray(item.examples) ? item.examples : [];
        const parsed = parseVerifiedGrammarDetails(item);
        return `<article class="jpy5-note-card" id="source-${html(item.id)}" tabindex="-1">
          <div class="jpy5-note-topline">
            <span class="jpy5-note-num">${String(idx + 1).padStart(2, '0')}</span>
            <span>${html(item.section || '文法・練習')}</span>
          </div>
          <h2 class="jpy5-note-pattern" lang="ja">${html(item.pattern || item.title || '')}</h2>
          <p class="jpy5-note-meaning">${html(parsed.meaning)}</p>
          ${parsed.formation ? `<div class="jpy5-note-formation"><strong>接續</strong>${html(parsed.formation)}</div>` : ''}
          ${item.explanationZh ? `<p style="margin:0 0 12px;line-height:1.75">${html(item.explanationZh)}</p>` : ''}
          ${examples.length ? `<div class="jpy5-note-examples">
            ${examples.map(ex => `<div class="jpy5-note-example">
              <p class="jpy5-note-ex-ja" lang="ja">${html(ex.ja || '')}</p>
              ${ex.zh ? `<p class="jpy5-note-ex-zh"${hideExampleZh ? ' hidden' : ''}>${html(ex.zh)}</p>` : ''}
            </div>`).join('')}
          </div>` : ''}
          ${item.table ? `<div class="jpy5-note-extra"><strong>接續表</strong>${renderStudyValue(item.table)}</div>` : ''}
          ${item.supplementary ? `<div class="jpy5-note-extra"><strong>AI 補充說明</strong>${renderStudyValue(Object.fromEntries(Object.entries(item.supplementary).filter(([key]) => key !== 'contentSource')))}</div>` : ''}
          ${parsed.notes.length ? `<div class="jpy5-note-extra">
            <ul>${parsed.notes.map(n => `<li>${html(n)}</li>`).join('')}</ul>
          </div>` : ''}
          ${parsed.comparisons.length ? `<div class="jpy5-note-extra">
            <strong>相關句型對照</strong>
            <ul style="margin-top:4px">${parsed.comparisons.map(c => `<li>${html(c.text)}${c.href ? ` <a href="${c.href}">${html(c.linkLabel)} →</a>` : c.anchorId ? ` <a href="#${html(c.anchorId)}" data-jump-note="${html(c.anchorId)}">查看對照 →</a>` : ''}</li>`).join('')}</ul>
          </div>` : ''}
        </article>`;
      }).join('');

      const refsHtml = references.length ? references.map(ref => `<article class="jpy5-note-card" id="source-${html(ref.id)}" tabindex="-1">
        <div class="jpy5-note-topline"><span class="jpy5-note-num">補充</span><span>學校補充資料</span></div>
        <h2 class="jpy5-note-pattern" lang="ja">${html(ref.title || ref.pattern || '')}</h2>
        ${ref.meaningZh ? `<p class="jpy5-note-meaning">${html(ref.meaningZh)}</p>` : ''}
        ${studyDetailsHtml(ref)}
      </article>`).join('') : '';

      listEl.innerHTML = cardsHtml + refsHtml;
      updatePracticeGrammar(listEl, key, '.jpy5-note-pattern, .jpy5-note-ex-ja', { signal: lifecycle.signal });
    }

    renderNotes();
    dirCtrl = mountJpy5Directory({
      host: notesPane,
      sidebarMount: notesMain,
      title: '句型目錄',
      ariaLabel: '本課句型目錄',
      idPrefix: 'l05-grammar-toc',
      signal: lifecycle.signal,
      items: records.map((item, idx) => ({
        targetId: `source-${item.id}`,
        badge: CIRCLED_NUMBERS[idx] || String(idx + 1),
        label: item.pattern || item.title || '',
        lang: 'ja'
      }))
    });

    const directoryButton = notesPane.querySelector('.jpy5-toc-trigger');
    if (directoryButton) hideBtn.before(directoryButton);

    listen(hideBtn, 'click', () => {
      hideExampleZh = !hideExampleZh;
      hideBtn.setAttribute('aria-pressed', String(hideExampleZh));
      renderNotes();
    });
    listen(listEl, 'click', event => {
      const jump = event.target.closest('[data-jump-note]');
      if (!jump) return;
      event.preventDefault();
      const target = root.querySelector(`#${CSS.escape(jump.dataset.jumpNote)}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Grammar Flashcards (記憶卡)
    const loadGState = () => {
      try {
        const raw = JSON.parse(localStorage.getItem(GRAMMAR_WB_KEY) || '{}');
        return {
          status: raw.status && typeof raw.status === 'object' ? raw.status : {},
          stars: new Set(Array.isArray(raw.stars) ? raw.stars : []),
          dir: raw.dir === 'zh-ja' ? 'zh-ja' : 'ja-zh',
          shuffled: Boolean(raw.shuffled),
          idx: Number.isInteger(raw.idx) ? raw.idx : 0
        };
      } catch {
        return { status: {}, stars: new Set(), dir: 'ja-zh', shuffled: false, idx: 0 };
      }
    };
    const gwb = loadGState();
    let gFilter = 'all';
    let gDeck = [...records];
    let gIdx = Math.min(Math.max(0, gwb.idx), Math.max(0, records.length - 1));
    let gFlipped = false;

    const saveGState = () => {
      try {
        localStorage.setItem(GRAMMAR_WB_KEY, JSON.stringify({
          status: gwb.status,
          stars: [...gwb.stars],
          dir: gwb.dir,
          shuffled: gwb.shuffled,
          idx: gIdx
        }));
      } catch {}
    };

    const gCardBtn = slot.querySelector('[data-gcard]');
    const gKicker = slot.querySelector('[data-gcard-kicker]');
    const gFront = slot.querySelector('[data-gcard-front]');
    const gBack = slot.querySelector('[data-gcard-back]');
    const gHint = slot.querySelector('[data-gcard-hint]');
    const gStats = slot.querySelector('[data-gcard-stats]');
    const gStarBtn = slot.querySelector('[data-gact="star"]');
    const gStarIcon = slot.querySelector('[data-gstar-icon]');
    const gSettings = slot.querySelector('#l05-grammar-settings');

    function renderGCard() {
      clearPracticeGrammar(cardsPane);
      const rightCount = records.filter(r => gwb.status[r.id] === 'right').length;
      const wrongCount = records.filter(r => gwb.status[r.id] === 'wrong').length;
      const doneCount = rightCount + wrongCount;
      const acc = doneCount > 0 ? Math.round((rightCount / doneCount) * 100) : 0;
      gStats.textContent = `已完成 ${doneCount} / ${records.length} ｜ 正確率 ${acc}%`;

      const item = gDeck[gIdx];
      if (!item) {
        gKicker.textContent = '沒有符合條件的句型卡';
        gFront.innerHTML = '<p style="color:var(--book-muted)">請在「設定」切換回「全部」。</p>';
        gBack.hidden = true;
        gHint.hidden = true;
        gCardBtn.setAttribute("aria-disabled", "true");
        gCardBtn.tabIndex = -1;
        return;
      }
      gCardBtn.removeAttribute("aria-disabled");
      gCardBtn.tabIndex = 0;
      gHint.hidden = false;
      const parsed = parseVerifiedGrammarDetails(item);
      const ex = cardExample(item);
      const st = gwb.status[item.id];
      const stLabel = st === 'right' ? ' · ✓ 已答對' : st === 'wrong' ? ' · ✕ 待重溫' : '';
      gKicker.textContent = `${gIdx + 1} / ${gDeck.length} · ${item.section || '文法・練習'}${stLabel}`;

      if (gwb.dir === 'ja-zh') {
        gFront.innerHTML = `<div class="jpy5-card-front-main is-grammar" lang="ja">${html(item.pattern || '')}</div>`;
        gBack.innerHTML = `<div class="jpy5-card-back-zh">${html(parsed.meaning)}</div>
          ${parsed.formation ? `<div class="jpy5-note-formation" style="width:100%;text-align:left"><strong>接續</strong>${html(parsed.formation)}</div>` : ''}
          ${ex ? `<div class="jpy5-note-extra" style="width:100%;text-align:left"><p lang="ja" style="margin:0;font-family:var(--book-ja)">${html(ex.ja)}</p>${ex.zh ? `<p style="margin:4px 0 0;color:var(--book-muted)">${html(ex.zh)}</p>` : ''}</div>` : ''}`;
      } else {
        gFront.innerHTML = `<div class="jpy5-card-back-zh">${html(parsed.meaning)}</div>`;
        gBack.innerHTML = `<div class="jpy5-card-back-kana" lang="ja">${html(item.pattern || '')}</div>
          ${parsed.formation ? `<div class="jpy5-note-formation" style="width:100%;text-align:left"><strong>接續</strong>${html(parsed.formation)}</div>` : ''}
          ${ex ? `<div class="jpy5-note-extra" style="width:100%;text-align:left"><p lang="ja" style="margin:0;font-family:var(--book-ja)">${html(ex.ja)}</p></div>` : ''}`;
      }
      gBack.hidden = !gFlipped;
      gCardBtn.setAttribute('aria-expanded', String(gFlipped));
      gHint.textContent = gFlipped ? '點擊或按 Space 回到正面' : '點擊或按 Space 翻面';
      const starred = gwb.stars.has(item.id);
      gStarBtn.setAttribute('aria-pressed', String(starred));
      gStarIcon.textContent = starred ? '★' : '☆';
      if (gFlipped) updatePracticeGrammar(cardsPane, key, '[data-gcard-front] [lang="ja"], [data-gcard-back] [lang="ja"]', {
        toggleHost: cardsPane.querySelector('.jpy5-flashcard-wrap'), kind: 'flashcard', sourceId: item.id, signal: lifecycle.signal
      });
    }

    function rebuildGDeck() {
      let pool = [...records];
      if (gFilter === 'wrong') pool = pool.filter(r => gwb.status[r.id] === 'wrong');
      else if (gFilter === 'right') pool = pool.filter(r => gwb.status[r.id] === 'right');
      else if (gFilter === 'starred') pool = pool.filter(r => gwb.stars.has(r.id));
      gDeck = gwb.shuffled ? shuffle(pool) : pool;
      gIdx = Math.min(gIdx, Math.max(0, gDeck.length - 1));
      gFlipped = false;
      saveGState();
      renderGCard();
    }

    function stepGCard(delta) {
      if (!gDeck.length) return;
      gIdx = (gIdx + delta + gDeck.length) % gDeck.length;
      gFlipped = false;
      saveGState();
      renderGCard();
    }

    listen(gCardBtn, 'keydown', event => {
      if (event.target === gCardBtn && event.key === 'Enter') {
        event.preventDefault();
        gCardBtn.click();
      }
    });
    listen(gCardBtn, 'click', event => {
      if (event.target.closest('[data-grammar-hit]')) return;
      if (!gDeck.length) return;
      gFlipped = !gFlipped;
      renderGCard();
    });
    slot.querySelectorAll('[data-gact]').forEach(btn => {
      listen(btn, 'click', () => {
        const item = gDeck[gIdx];
        const act = btn.dataset.gact;
        if (act === 'prev') return stepGCard(-1);
        if (act === 'next') return stepGCard(1);
        if (!item) return;
        if (act === 'star') {
          if (gwb.stars.has(item.id)) gwb.stars.delete(item.id);
          else gwb.stars.add(item.id);
          saveGState();
          renderGCard();
        } else if (act === 'right' || act === 'wrong') {
          gwb.status[item.id] = act;
          saveGState();
          if (gDeck.length > 1) stepGCard(1);
          else renderGCard();
        }
      });
    });

    listen(slot.querySelector('[data-gcard-settings-open]'), 'click', () => gSettings.showModal?.());
    gSettings.querySelectorAll('[data-gdir]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.gdir === gwb.dir));
      listen(btn, 'click', () => {
        gwb.dir = btn.dataset.gdir;
        gSettings.querySelectorAll('[data-gdir]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        gFlipped = false;
        saveGState();
        renderGCard();
      });
    });
    const gShuffleBtn = gSettings.querySelector('[data-gshuffle]');
    gShuffleBtn.setAttribute('aria-pressed', String(gwb.shuffled));
    gShuffleBtn.textContent = gwb.shuffled ? '隨機模式' : '循序模式';
    listen(gShuffleBtn, 'click', () => {
      gwb.shuffled = !gwb.shuffled;
      gShuffleBtn.setAttribute('aria-pressed', String(gwb.shuffled));
      gShuffleBtn.textContent = gwb.shuffled ? '隨機模式' : '循序模式';
      rebuildGDeck();
    });
    gSettings.querySelectorAll('[data-gfilter]').forEach(btn => {
      listen(btn, 'click', () => {
        gFilter = btn.dataset.gfilter;
        gSettings.querySelectorAll('[data-gfilter]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        rebuildGDeck();
      });
    });
    listen(gSettings.querySelector('[data-greset]'), 'click', () => {
      gwb.status = {};
      gwb.stars.clear();
      gIdx = 0;
      gFilter = 'all';
      gSettings.querySelectorAll('[data-gfilter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.gfilter === 'all')));
      rebuildGDeck();
    });

    listen(root.ownerDocument, 'keydown', event => {
      if (activeTab !== 'cards' || gSettings.open || event.defaultPrevented ||
          event.target.closest?.('.practice-grammar-tools, [data-grammar-hit], [role="dialog"], dialog')) return;
      const tag = event.target?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      if (event.code === 'Space') {
        event.preventDefault();
        if (gDeck.length) { gFlipped = !gFlipped; renderGCard(); }
      } else if (event.key === 'ArrowLeft') {
        stepGCard(-1);
      } else if (event.key === 'ArrowRight') {
        stepGCard(1);
      }
    });

    root.querySelectorAll('[data-grammar-tab]').forEach(btn => {
      listen(btn, 'click', () => {
        activeTab = btn.dataset.grammarTab === 'cards' ? 'cards' : 'notes';
        root.querySelectorAll('[data-grammar-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.grammarTab === activeTab)));
        notesPane.hidden = activeTab !== 'notes';
        cardsPane.hidden = activeTab !== 'cards';
        if (activeTab === 'notes') dirCtrl?.updateActive();
        else dirCtrl?.closeSheet(false);
      });
    });

    rebuildGDeck();
  }

  // =========================================================================
  // 3. EXERCISES (本課練習 | 文法測驗 | 測驗紀錄; 生字測驗(0) hidden)
  // =========================================================================
  if (type === 'exercises') {
    const HISTORY_KEY = `jp-study-quiz-history-v1:${key}`;
    const WRONG_KEY = `jp-study-quiz-wrong-v1:${key}`;
    const grammarQs = lessonQuestions.filter(q => q.module === 'grammar');
    const allAvailableQs = grammarQs.length ? grammarQs : lessonQuestions;

    sourceTextEl.textContent = `依據第 ${lessonNumber} 課學校文法與例句編製（共 ${grammarQs.length} 道文法題；本課生字測驗題庫建立前暫不顯示）。`;
    shortcutsEl.innerHTML = `<a href="${lessonUrl(key, 'reading')}?mode=questions">閱讀課後練習（${html(title)}）→</a>
      <a href="${lessonUrl(key, 'listening')}">聽力課本活動（話す・聞く）→</a>
      <button type="button" data-footer-all-cards>開啟跨課閃卡 →</button>`;
    listen(shortcutsEl.querySelector('[data-footer-all-cards]'), 'click', () => {
      savePosition?.();
      openReview?.(lesson, 'all');
    });

    const readHistory = () => {
      try {
        const parsed = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    };
    const writeHistory = list => {
      try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 30))); } catch {}
    };
    const readWrongIds = () => {
      try {
        const parsed = JSON.parse(localStorage.getItem(WRONG_KEY) || '[]');
        return new Set(Array.isArray(parsed) ? parsed : []);
      } catch {
        return new Set();
      }
    };
    const writeWrongIds = set => {
      try { localStorage.setItem(WRONG_KEY, JSON.stringify([...set])); } catch {}
    };

    function recordAttempt(modeLabel, attemptResults) {
      if (!attemptResults.length) return;
      const wrongSet = readWrongIds();
      for (const r of attemptResults) {
        if (r.correct) wrongSet.delete(r.q.id);
        else wrongSet.add(r.q.id);
      }
      writeWrongIds(wrongSet);

      const history = readHistory();
      const score = attemptResults.filter(r => r.correct).length;
      history.unshift({
        id: `${Date.now()}`,
        at: new Date().toISOString(),
        label: modeLabel,
        score,
        total: attemptResults.length,
        items: attemptResults.map(r => ({
          questionId: r.q.id,
          prompt: r.q.prompt,
          chosen: r.q.options.find(o => o.id === r.answerId)?.text || '',
          correctText: r.q.options.find(o => o.id === r.q.answerId)?.text || '',
          correct: r.correct
        }))
      });
      writeHistory(history);
    }

    slot.innerHTML = `<main class="jpy5-workbook">
      <section data-ex-pane="practice" aria-label="本課練習">
        <div class="jpy5-exercise-pills" role="group" aria-label="題數選擇">
          <button type="button" class="jpy5-pill-toggle" data-quick-count="5" aria-pressed="true">快速 5 題</button>
          <button type="button" class="jpy5-pill-toggle" data-quick-count="10" aria-pressed="false">進階 10 題</button>
        </div>
        <div data-quick-stage></div>
      </section>

      <section data-ex-pane="quiz" aria-label="文法測驗" hidden>
        <div data-full-quiz-stage></div>
      </section>

      <section data-ex-pane="history" aria-label="測驗紀錄" hidden>
        <div data-history-stage></div>
      </section>
    </main>`;

    let activeExTab = 'practice';
    const panes = [...slot.querySelectorAll('[data-ex-pane]')];
    const quickStage = slot.querySelector('[data-quick-stage]');
    const fullQuizStage = slot.querySelector('[data-full-quiz-stage]');
    const historyStage = slot.querySelector('[data-history-stage]');

    function switchExTab(next) {
      activeExTab = ['practice', 'quiz', 'history'].includes(next) ? next : 'practice';
      root.querySelectorAll('[data-ex-tab]').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.exTab === activeExTab));
      });
      panes.forEach(p => { p.hidden = p.dataset.exPane !== activeExTab; });
      if (activeExTab === 'history') renderHistory();
      if (activeExTab === 'quiz' && !fullQuizStage.hasChildNodes()) renderFullQuizSetup();
    }

    root.querySelectorAll('[data-ex-tab]').forEach(btn => {
      listen(btn, 'click', () => switchExTab(btn.dataset.exTab));
    });

    // Shared question card renderer
    function buildQuestionRunner(container, { label, questions, examMode = false, onRestart, onRetryWrong, onBackToSetup }) {
      let idx = 0;
      let chosenId = null;
      const results = [];
      let recorded = false;

      function paint() {
        clearPracticeGrammar(container);
        if (!questions.length) {
          container.innerHTML = `<div class="jpy5-empty-card"><p>目前篩選條件下沒有符合的題目。</p>${onBackToSetup ? '<button type="button" class="jpy5-secondary-btn" data-back-setup>返回測驗設定</button>' : ''}</div>`;
          container.querySelector('[data-back-setup]')?.addEventListener('click', onBackToSetup, { signal: lifecycle.signal });
          return;
        }
        if (idx >= questions.length) {
          if (!recorded) {
            recorded = true;
            recordAttempt(label, results);
          }
          const right = results.filter(r => r.correct).length;
          const wrongQs = results.filter(r => !r.correct).map(r => r.q);
          const pct = Math.round((right / questions.length) * 100);
          container.innerHTML = `<article class="jpy5-quiz-setup">
            <p style="margin:0;color:var(--book-muted);font-size:.88rem">${html(label)}完成</p>
            <p style="margin:4px 0 6px;color:var(--book-primary);font:750 2.2rem/1.2 var(--book-sans);font-variant-numeric:tabular-nums">${right} / ${questions.length}</p>
            <p style="margin:0 0 16px;color:var(--book-muted);font-size:.9rem">正確率 ${pct}%</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">
              ${wrongQs.length ? `<button type="button" class="jpy5-primary-btn" data-run-wrong>重做錯題（${wrongQs.length} 題）</button>` : ''}
              <button type="button" class="${wrongQs.length ? 'jpy5-secondary-btn' : 'jpy5-primary-btn'}" data-run-again>再做一組</button>
              ${onBackToSetup ? '<button type="button" class="jpy5-secondary-btn" data-back-setup>調整測驗設定</button>' : ''}
            </div>
            <div class="jpy5-history-list">
              ${results.map((r, i) => {
                const ansText = r.q.options.find(o => o.id === r.q.answerId)?.text || '';
                const userText = r.q.options.find(o => o.id === r.answerId)?.text || '';
                return `<div class="jpy5-feedback-box${r.correct ? '' : ' is-wrong'}" style="margin:0" data-grammar-source-id="${html(r.q.sourceId)}">
                  <strong>${r.correct ? '答對' : '答錯'} · 第 ${i + 1} 題：</strong><span lang="ja" data-grammar-context="question" style="font-family:var(--book-ja)">${html(r.q.prompt)}</span>
                  ${!r.correct ? `<div style="margin-top:4px;color:var(--book-accent)">你的答案：<span data-grammar-context="answer">${html(userText)}</span></div>` : ''}
                  <div style="margin-top:2px;color:var(--book-muted)">正確答案：<span data-grammar-context="answer">${html(ansText)}</span></div>
                  ${r.q.explanationZh ? `<p data-grammar-context="feedback">${html(r.q.explanationZh)}</p>` : ''}
                  ${r.q.example?.ja ? `<blockquote><p lang="ja" data-grammar-context="example" data-grammar-source-id="${html(r.q.exampleSourceId)}">${html(r.q.example.ja)}</p><p>${html(r.q.example.zh || '')}</p></blockquote>` : ''}
                </div>`;
              }).join('')}
            </div>
          </article>`;
          updatePracticeGrammar(container, key, '[data-grammar-context]', { signal: lifecycle.signal });
          container.querySelector('[data-run-wrong]')?.addEventListener('click', () => onRetryWrong(wrongQs), { signal: lifecycle.signal });
          container.querySelector('[data-run-again]')?.addEventListener('click', () => onRestart(), { signal: lifecycle.signal });
          container.querySelector('[data-back-setup]')?.addEventListener('click', () => onBackToSetup?.(), { signal: lifecycle.signal });
          return;
        }

        const q = questions[idx];
        const answered = chosenId !== null && !examMode;
        const isCorrect = answered && chosenId === q.answerId;
        const pct = Math.round(((idx + (answered ? 1 : 0)) / questions.length) * 100);
        const sourceHref = lessonUrl(key, q.module, q.sourceId);

        container.innerHTML = `<article class="jpy5-question-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;color:var(--book-muted);font-size:.85rem">
            <span>第 ${idx + 1} / ${questions.length} 題 · ${html(label)}</span>
            <div style="display:flex;align-items:center;gap:10px">
              ${!examMode ? `<span>答對 ${results.filter(r => r.correct).length} 題</span>` : ''}
              ${onBackToSetup ? '<button type="button" class="jpy5-secondary-btn" data-back-setup style="min-height:36px;padding:4px 10px;font-size:.8rem">設定</button>' : ''}
            </div>
          </div>
          <div class="jpy5-progress-bar"><span style="width:${pct}%"></span></div>
          <h2 class="jpy5-question-prompt" lang="ja" data-grammar-context="question">${html(q.prompt)}</h2>
          <div class="jpy5-choice-grid${q.options.length === 2 ? ' is-binary' : ''}">
            ${q.options.map((opt, oIdx) => {
              let cls = 'jpy5-choice-btn';
              if (answered) {
                if (opt.id === q.answerId) cls += ' is-correct';
                else if (opt.id === chosenId) cls += ' is-wrong';
              }
              return `<${answered ? 'div' : 'button'} ${answered ? '' : `type="button" data-opt-id="${html(opt.id)}"`} class="${cls}">
                ${q.options.length === 2 ? '' : `<span class="jpy5-choice-letter">${String.fromCharCode(65 + oIdx)}</span>`}
                <span data-grammar-context="answer">${html(opt.text)}</span>
              </${answered ? 'div' : 'button'}>`;
            }).join('')}
          </div>
          ${answered ? `<div class="jpy5-feedback-box${isCorrect ? '' : ' is-wrong'}">
            <strong>${isCorrect ? '答對了' : `正確答案：<span data-grammar-context="answer">${html(q.options.find(o => o.id === q.answerId)?.text || '')}</span>`}</strong>
            ${q.explanationZh ? `<p data-grammar-context="feedback" style="margin:6px 0 0">${html(q.explanationZh)}</p>` : ''}
            ${q.example?.ja ? `<blockquote><p lang="ja" data-grammar-context="example" data-grammar-source-id="${html(q.exampleSourceId)}" style="margin:0">${html(q.example.ja)}</p>${q.example.zh ? `<p style="margin:2px 0 0">${html(q.example.zh)}</p>` : ''}</blockquote>` : ''}
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:12px">
              <a href="${sourceHref}" style="color:var(--book-primary);font-weight:650;font-size:.86rem">回看本課${MODULES[q.module] || '文法'}來源 →</a>
              <button type="button" class="jpy5-primary-btn" data-next-q>${idx + 1 === questions.length ? '查看練習結果' : '下一題'}</button>
            </div>
          </div>` : ''}
        </article>`;

        if (answered) updatePracticeGrammar(container, key, '[data-grammar-context]', { sourceId: q.sourceId, signal: lifecycle.signal });
        container.querySelectorAll('[data-opt-id]').forEach(btn => {
          btn.addEventListener('click', () => {
            chosenId = btn.dataset.optId;
            results.push({ q, answerId: chosenId, correct: chosenId === q.answerId });
            if (examMode) {
              idx += 1;
              chosenId = null;
            }
            paint();
          }, { signal: lifecycle.signal });
        });
        container.querySelector('[data-next-q]')?.addEventListener('click', () => {
          idx += 1;
          chosenId = null;
          paint();
        }, { signal: lifecycle.signal });
        container.querySelector('[data-back-setup]')?.addEventListener('click', () => onBackToSetup?.(), { signal: lifecycle.signal });
      }

      paint();
    }

    // Sub-tab A: 本課練習 (快速 5 題 | 進階 10 題)
    let quickCount = 5;
    function startQuickPractice(customQs = null) {
      const list = customQs || shuffle(allAvailableQs).slice(0, Math.min(quickCount, allAvailableQs.length));
      const label = customQs ? `錯題重溫（${list.length} 題）` : (quickCount === 10 ? '本課進階 10 題' : '本課快速 5 題');
      buildQuestionRunner(quickStage, {
        label,
        questions: list,
        examMode: false,
        onRestart: () => startQuickPractice(),
        onRetryWrong: wrongList => startQuickPractice(wrongList)
      });
    }

    slot.querySelectorAll('[data-quick-count]').forEach(btn => {
      listen(btn, 'click', () => {
        quickCount = Number(btn.dataset.quickCount) || 5;
        slot.querySelectorAll('[data-quick-count]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        startQuickPractice();
      });
    });
    startQuickPractice();

    // Sub-tab B: 文法測驗 (all 41 grammar questions)
    let quizExamMode = false;
    let quizLimit = 10; // 10 | 20 | 41
    let quizScope = 'all'; // 'all' | 'wrong' | grammar item id

    function renderFullQuizSetup() {
      clearPracticeGrammar(fullQuizStage);
      const wrongSet = readWrongIds();
      const wrongCount = grammarQs.filter(q => wrongSet.has(q.id)).length;
      fullQuizStage.innerHTML = `<div class="jpy5-quiz-setup">
        <h2>第 ${lessonNumber} 課文法測驗（共 ${grammarQs.length} 題）</h2>
        <div class="jpy5-setup-group">
          <span class="jpy5-setup-label">作答模式</span>
          <div class="jpy5-setup-options">
            <button type="button" class="jpy5-setup-chip" data-qsetup-exam="false" aria-pressed="${!quizExamMode}">即時解說</button>
            <button type="button" class="jpy5-setup-chip" data-qsetup-exam="true" aria-pressed="${quizExamMode}">模擬測驗（交卷後計分）</button>
          </div>
        </div>
        <div class="jpy5-setup-group">
          <span class="jpy5-setup-label">題目數量</span>
          <div class="jpy5-setup-options">
            ${[10, 20, grammarQs.length].filter((v, i, a) => v > 0 && a.indexOf(v) === i).map(cnt => `<button type="button" class="jpy5-setup-chip" data-qsetup-limit="${cnt}" aria-pressed="${quizLimit === cnt}">${cnt === grammarQs.length ? `全部 ${cnt} 題` : `${cnt} 題`}</button>`).join('')}
          </div>
        </div>
        <div class="jpy5-setup-group">
          <span class="jpy5-setup-label">句型範圍</span>
          <div class="jpy5-setup-options">
            <button type="button" class="jpy5-setup-chip" data-qsetup-scope="all" aria-pressed="${quizScope === 'all'}">全部句型（${grammarQs.length}）</button>
            ${wrongCount ? `<button type="button" class="jpy5-setup-chip" data-qsetup-scope="wrong" aria-pressed="${quizScope === 'wrong'}">曾答錯題目（${wrongCount}）</button>` : ''}
            ${grammarRecords.map((g, idx) => {
              const cnt = grammarQs.filter(q => q.sourceId === g.id).length;
              if (!cnt) return '';
              return `<button type="button" class="jpy5-setup-chip" data-qsetup-scope="${html(g.id)}" aria-pressed="${quizScope === g.id}" lang="ja">${CIRCLED_NUMBERS[idx] || idx + 1} ${html(g.pattern)}（${cnt}）</button>`;
            }).join('')}
          </div>
        </div>
        <button type="button" class="jpy5-primary-btn" data-start-full-quiz>開始文法測驗</button>
      </div>`;

      fullQuizStage.querySelectorAll('[data-qsetup-exam]').forEach(btn => {
        btn.addEventListener('click', () => {
          quizExamMode = btn.dataset.qsetupExam === 'true';
          renderFullQuizSetup();
        }, { signal: lifecycle.signal });
      });
      fullQuizStage.querySelectorAll('[data-qsetup-limit]').forEach(btn => {
        btn.addEventListener('click', () => {
          quizLimit = Number(btn.dataset.qsetupLimit) || 10;
          renderFullQuizSetup();
        }, { signal: lifecycle.signal });
      });
      fullQuizStage.querySelectorAll('[data-qsetup-scope]').forEach(btn => {
        btn.addEventListener('click', () => {
          quizScope = btn.dataset.qsetupScope;
          renderFullQuizSetup();
        }, { signal: lifecycle.signal });
      });
      fullQuizStage.querySelector('[data-start-full-quiz]')?.addEventListener('click', () => startFullQuiz(), { signal: lifecycle.signal });
    }

    function startFullQuiz(customList = null) {
      let pool = [...grammarQs];
      if (!customList) {
        if (quizScope === 'wrong') {
          const wrongSet = readWrongIds();
          pool = pool.filter(q => wrongSet.has(q.id));
        } else if (quizScope !== 'all') {
          pool = pool.filter(q => q.sourceId === quizScope);
        }
        pool = shuffle(pool).slice(0, Math.min(quizLimit, pool.length));
      } else {
        pool = customList;
      }
      const label = quizExamMode ? `文法模擬測驗（${pool.length} 題）` : `文法測驗（${pool.length} 題）`;
      buildQuestionRunner(fullQuizStage, {
        label,
        questions: pool,
        examMode: quizExamMode,
        onRestart: () => startFullQuiz(),
        onRetryWrong: wrongList => startFullQuiz(wrongList),
        onBackToSetup: () => renderFullQuizSetup()
      });
    }

    // Sub-tab C: 測驗紀錄
    function renderHistory() {
      clearPracticeGrammar(historyStage);
      function matchHistoryQuestion(item) {
        const matches = allAvailableQs.filter(q => (!item.questionId || q.id === item.questionId) &&
          q.prompt === item.prompt && q.options.find(o => o.id === q.answerId)?.text === item.correctText);
        return matches.length === 1 ? matches[0] : null;
      }
      const list = readHistory();
      if (!list.length) {
        historyStage.innerHTML = `<div class="jpy5-empty-card">
          <h2 style="margin:0 0 8px;font-size:1.12rem">暫時未有測驗紀錄</h2>
          <p style="margin:0 0 16px;color:var(--book-muted)">完成「本課練習」或「文法測驗」後，成績與答題明細會自動儲存在這裏。</p>
          <button type="button" class="jpy5-primary-btn" data-go-quiz>前往文法測驗</button>
        </div>`;
        historyStage.querySelector('[data-go-quiz]')?.addEventListener('click', () => switchExTab('quiz'), { signal: lifecycle.signal });
        return;
      }
      historyStage.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;color:var(--book-muted);font-size:.85rem">
        <span>共 ${list.length} 次測驗紀錄</span>
        <button type="button" class="jpy5-secondary-btn" data-clear-history style="color:var(--book-accent)">清除紀錄</button>
      </div>
      <div class="jpy5-history-list">
        ${list.map(entry => {
          const pct = entry.total > 0 ? Math.round((entry.score / entry.total) * 100) : 0;
          const dateStr = new Date(entry.at).toLocaleString('zh-HK', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
          return `<article class="jpy5-history-card">
            <div class="jpy5-history-head">
              <div>
                <span class="jpy5-history-score">${entry.score} / ${entry.total}</span>
                <span class="jpy5-history-meta" style="margin-left:8px">${pct}% · ${html(entry.label)}</span>
              </div>
              <span class="jpy5-history-meta">${html(dateStr)}</span>
            </div>
            ${Array.isArray(entry.items) && entry.items.length ? `<details>
              <summary>查看題目明細（${entry.items.length} 題）</summary>
              <div style="display:grid;gap:6px;margin-top:8px;font-size:.86rem">
                ${entry.items.map((it, i) => {
                  const q = matchHistoryQuestion(it);
                  return `<div ${q ? `data-grammar-source-id="${html(q.sourceId)}"` : ''}>
                    <strong>${it.correct ? '✓' : '✕'} ${i + 1}.</strong> <span lang="ja" ${q ? 'data-grammar-context="question"' : ''} style="font-family:var(--book-ja)">${html(it.prompt)}</span>
                    <div style="color:var(--book-muted)">${it.correct ? '答案：' : `你的答案：<span ${q ? 'data-grammar-context="answer"' : ''}>${html(it.chosen)}</span> ｜ 正確：`}<span ${q ? 'data-grammar-context="answer"' : ''}>${html(it.correctText)}</span></div>
                    ${q?.example?.ja ? `<p data-grammar-context="example" data-grammar-source-id="${html(q.exampleSourceId)}" lang="ja">${html(q.example.ja)}</p><p>${html(q.example.zh || '')}</p>` : ''}
                    ${q?.explanationZh ? `<p data-grammar-context="feedback">${html(q.explanationZh)}</p>` : ''}
                  </div>`;
                }).join('')}
              </div>
            </details>` : ''}
          </article>`;
        }).join('')}
      </div>`;
      updatePracticeGrammar(historyStage, key, '[data-grammar-context]', { signal: lifecycle.signal });
      historyStage.querySelector('[data-clear-history]')?.addEventListener('click', () => {
        try { localStorage.removeItem(HISTORY_KEY); } catch {}
        renderHistory();
      }, { signal: lifecycle.signal });
    }
  }

  let focusTarget = root.querySelector('h1');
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
      dirCtrl?.dispose();
      lifecycle.abort();
    }
  };
}
