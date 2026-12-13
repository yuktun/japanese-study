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
  savePosition,
  speak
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
