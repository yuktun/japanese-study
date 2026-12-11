import { courseUrl, lessonUrl, MODULES } from './course-catalog.mjs';
import { intermediateReadingLessons } from './intermediate-reading-lessons.mjs';
import { hiraganaReading } from './lesson-reader.mjs';
import { escapeHtml as html } from './study-content.mjs';

const TEXT_SIZE_KEY = 'jp-study-intermediate-reader-text-size-v1';
const STAR_KEY_PREFIX = 'jp-study-listening-stars-v1:';
const DOCK_SPEEDS = [0.75, 1, 1.25, 1.5];

function readSavedSize() {
  try {
    const value = Number(localStorage.getItem(TEXT_SIZE_KEY));
    return value >= 0.95 && value <= 1.9 ? value : 1.15;
  } catch {
    return 1.15;
  }
}

function writeSavedSize(size) {
  try { localStorage.setItem(TEXT_SIZE_KEY, String(size)); } catch {}
}

function readStars(lessonKey) {
  try {
    const raw = JSON.parse(localStorage.getItem(STAR_KEY_PREFIX + lessonKey) || '[]');
    return new Set(Array.isArray(raw) ? raw.filter(id => typeof id === 'string') : []);
  } catch {
    return new Set();
  }
}

function writeStars(lessonKey, stars) {
  try { localStorage.setItem(STAR_KEY_PREFIX + lessonKey, JSON.stringify([...stars])); } catch {}
}

function fmtTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function renderTokenList(tokens, showFurigana) {
  if (!Array.isArray(tokens)) return '';
  return tokens.map(token => {
    if (typeof token === 'string') return html(token);
    if (token && typeof token === 'object' && token.focusId && Array.isArray(token.tokens)) {
      const inner = renderTokenList(token.tokens, showFurigana);
      return `<button type="button" class="listening-focus-phrase" data-focus-id="${html(token.focusId)}" aria-label="查看重點表現解說">${inner}</button>`;
    }
    if (token && typeof token === 'object' && typeof token.text === 'string') {
      if (!showFurigana || !token.reading) return html(token.text);
      return `<ruby>${html(token.text)}<rt>${html(hiraganaReading(token.reading))}</rt></ruby>`;
    }
    return '';
  }).join('');
}

function renderTitleHtml(title, titleTokens, showFurigana) {
  if (!Array.isArray(titleTokens) || !titleTokens.length) return html(title);
  return renderTokenList(titleTokens, showFurigana);
}

function neighbourLink(key, label, course) {
  if (!key) return '';
  const match = /^y(\d)-intermediate-1-l(\d{2})$/.exec(key);
  if (!match) return '';
  const [, year, num] = match;
  return `<a href="${lessonUrl(key, 'listening')}">${label}<small>第 ${year} 學年 · ${html(course)} · 第 ${Number(num)} 課</small></a>`;
}

export function renderIntermediateListening(host, {
  lesson,
  metadata,
  module,
  assetUrl,
  privateFetch,
  openTools,
  applyRate,
  getRate
}) {
  const { key, year, course, lesson: lessonNumber, previousKey, nextKey } = metadata;
  const listeningMeta = metadata.listening;
  const audioUrl = listeningMeta?.url || metadata.recording?.url || '';
  const audioLabel = listeningMeta?.trackLabel
    ? `課本原聲 · ${listeningMeta.trackLabel}`
    : '課本原聲（ttrw.jp）';
  const initialTitle = listeningMeta?.title || `${metadata.title} · 聆聽`;
  const initialTitleTokens = listeningMeta?.titleTokens || metadata.titleTokens;

  const lifecycle = new AbortController();
  const listen = (el, type, fn) => el?.addEventListener(type, fn, { signal: lifecycle.signal });

  let showFurigana = true;
  let showAllTrans = false;
  let hideBlanks = false;
  let mobileMode = 'dialogue'; // 'dialogue' | 'study'
  let companionTab = 'part2';  // 'part2' | 'focus' | 'bilingual'
  let size = readSavedSize();
  const peekedLines = new Set();
  const stars = readStars(key);
  const answers = new Map();
  let data = null;

  const root = host.ownerDocument.createElement('section');
  root.id = 'intermediate-listening-entry';
  root.className = 'intermediate-listening-shell';
  root.dataset.lessonKey = key;
  root.dataset.view = 'listening';
  root.dataset.listeningModeState = mobileMode;
  root.dataset.companionTab = companionTab;

  root.innerHTML = `<header class="intermediate-header">
    <div class="intermediate-navigation">
      <div class="intermediate-nav-left">
        <a class="intermediate-course-link" href="${courseUrl(year, key)}">← 課程</a>
        <div class="intermediate-lesson-picker" data-lesson-picker-group>
          <button type="button" class="intermediate-picker-trigger" data-lesson-picker aria-expanded="false" aria-controls="intermediate-listening-menu">
            <span>第 ${lessonNumber} 課 · ${html(listeningMeta?.title || metadata.title)}</span>
            <span aria-hidden="true">▾</span>
          </button>
          <div id="intermediate-listening-menu" class="intermediate-lesson-menu" data-lesson-picker-menu hidden>
            <p class="intermediate-menu-label">第 ${year} 學年 · ${html(course)}（聽力）</p>
            ${intermediateReadingLessons.map(entry => `<a href="${lessonUrl(entry.key, 'listening')}"${entry.key === key ? ' aria-current="page"' : ''}>
              <span>第 ${entry.lesson} 課 · ${html(entry.listening?.title || entry.title)}</span>${entry.key === key ? '<small>目前</small>' : ''}
            </a>`).join('')}
          </div>
        </div>
      </div>
      <div class="intermediate-nav-right">
        <div data-reader-display-group>
          <button type="button" class="intermediate-aa-btn" data-reader-display aria-expanded="false" aria-controls="listening-display-settings" title="字體與外觀">Aa</button>
          <div id="listening-display-settings" data-reader-display-settings role="group" aria-label="字體與外觀設定" hidden>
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
      ${Object.entries(MODULES).map(([activity, label]) => `<a href="${lessonUrl(key, activity)}"${activity === 'listening' ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
    </nav>
  </header>

  <div class="intermediate-mobile-bar">
    <div data-reader-segments role="group" aria-label="會話與理解練習">
      <button type="button" data-listening-mode="dialogue" aria-pressed="true">🎧 完整會話</button>
      <button type="button" data-listening-mode="study" aria-pressed="false">✏️ 理解與重點</button>
    </div>
  </div>

  <div class="intermediate-content intermediate-workspace">
    <div class="intermediate-primary-pane">
      <div class="intermediate-title-block">
        <p class="intermediate-kicker">第 ${year} 學年 · ${html(course)} · 第 ${lessonNumber} 課 · 話す・聞く</p>
        <h1 class="official-reader-title" lang="ja" tabindex="-1" data-listening-title>${renderTitleHtml(initialTitle, initialTitleTokens, true)}</h1>
        ${listeningMeta?.goal ? `<p class="listening-goal-line">學習目標：${html(listeningMeta.goal)}</p>` : ''}
      </div>

      <div class="intermediate-quick-pills" data-listening-pills role="group" aria-label="聆聽輔助開關" hidden>
        <button type="button" data-toggle-furigana aria-pressed="true">假名</button>
        <button type="button" data-toggle-translation aria-pressed="false">全文翻譯</button>
        <button type="button" data-toggle-blanks aria-pressed="false">隱藏底線句</button>
      </div>

      <p class="intermediate-reader-status" data-listening-status role="status">正在載入本課會話…</p>
      <div class="listening-dialogue-body" data-listening-dialogue hidden></div>

      <div class="intermediate-next-cta" data-listening-next-cta hidden>
        <p>聽完會話了嗎？做做課本「聞いてみましょう」檢查理解度。</p>
        <button type="button" class="course-primary" data-go-study>開始聆聽理解練習 →</button>
      </div>

      <details class="intermediate-source-features">
        <summary>資料來源與音訊說明</summary>
        <p data-listening-source-note>大家的日本語 ${html(course)}，第 ${lessonNumber} 課。設計階段原聲由天天日文（ttrw.jp）提供。</p>
      </details>

      <nav class="lesson-neighbours" aria-label="按教材次序轉課">
        ${neighbourLink(previousKey, '← 上一課', course)}${neighbourLink(nextKey, '下一課 →', course)}
      </nav>
    </div>

    <aside class="intermediate-companion-pane" aria-label="聆聽理解與重點表現">
      <div class="companion-tabs" role="tablist" aria-label="聆聽輔助視窗分頁">
        <button type="button" data-companion-tab="part2" aria-selected="true">聆聽第二部分</button>
        <button type="button" data-companion-tab="focus" aria-selected="false">重點句子</button>
        <button type="button" data-companion-tab="bilingual" aria-selected="false" class="listening-bilingual-tab">雙語對照</button>
      </div>
      <div class="listening-companion-panel" data-panel="part2"></div>
      <div class="listening-companion-panel" data-panel="focus" hidden></div>
      <div class="listening-companion-panel" data-panel="bilingual" hidden></div>
    </aside>
  </div>

  <div id="intermediate-listening-audio-dock" class="intermediate-audio-dock"${audioUrl ? '' : ' hidden'}>
    <div class="intermediate-player"></div>
    <div class="audio-dock-bar">
      <button type="button" class="dock-play-btn" data-dock-play aria-label="播放或暫停課本原聲">▶</button>
      <div class="dock-center">
        <div class="dock-meta">
          <span class="dock-label" data-dock-label>${html(audioLabel)}</span>
          <span class="dock-time" data-dock-time>0:00 / 0:00</span>
        </div>
        <div class="dock-track" data-dock-track role="slider" tabindex="0" aria-label="音訊進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="dock-fill" data-dock-fill></div>
        </div>
      </div>
      <button type="button" class="dock-pill" data-dock-rewind title="倒退 5 秒">-5s</button>
      <button type="button" class="dock-pill" data-dock-speed title="切換語速">1.0×</button>
    </div>
    <p data-audio-status role="status"></p>
  </div>

  <div class="listening-modal-backdrop" data-focus-modal hidden>
    <div class="listening-modal-card" role="dialog" aria-modal="true" aria-labelledby="listening-modal-title">
      <div class="listening-modal-head">
        <span class="listening-modal-badge" data-modal-badge>重點表現</span>
        <button type="button" class="listening-modal-close" data-modal-close aria-label="關閉">✕</button>
      </div>
      <h3 id="listening-modal-title" class="listening-modal-jp" lang="ja" data-modal-jp></h3>
      <p class="listening-modal-kana" lang="ja" data-modal-kana></p>
      <div class="listening-modal-grid">
        <div><strong>中文意思</strong><p data-modal-zh></p></div>
        <div><strong>使用情境</strong><p data-modal-use></p></div>
        <div><strong>表現重點</strong><p data-modal-point></p></div>
      </div>
      <div class="listening-modal-actions">
        <button type="button" class="listening-star-btn" data-modal-star>☆ 收藏這句</button>
        <button type="button" class="course-primary" data-modal-done>知道了</button>
      </div>
    </div>
  </div>`;

  host.replaceChildren(root);

  const find = sel => root.querySelector(sel);
  const titleEl = find('[data-listening-title]');
  const pillsEl = find('[data-listening-pills]');
  const statusEl = find('[data-listening-status]');
  const dialogueEl = find('[data-listening-dialogue]');
  const nextCtaEl = find('[data-listening-next-cta]');
  const sourceNoteEl = find('[data-listening-source-note]');
  const panelPart2 = find('[data-panel="part2"]');
  const panelFocus = find('[data-panel="focus"]');
  const panelBilingual = find('[data-panel="bilingual"]');
  const pickerBtn = find('[data-lesson-picker]');
  const pickerGroup = find('[data-lesson-picker-group]');
  const pickerMenu = find('[data-lesson-picker-menu]');
  const displayBtn = find('[data-reader-display]');
  const displayGroup = find('[data-reader-display-group]');
  const displaySettings = find('[data-reader-display-settings]');
  const themeBtn = find('[data-reader-theme]');
  const smallerBtn = find('[data-reader-smaller]');
  const largerBtn = find('[data-reader-larger]');
  const toolsBtn = find('[data-intermediate-tools]');
  const modalEl = find('[data-focus-modal]');
  const modalStarBtn = find('[data-modal-star]');
  let activeModalFocusId = null;

  // Audio setup
  const dockEl = find('#intermediate-listening-audio-dock');
  const dockPlay = find('[data-dock-play]');
  const dockTime = find('[data-dock-time]');
  const dockTrack = find('[data-dock-track]');
  const dockFill = find('[data-dock-fill]');
  const dockSpeed = find('[data-dock-speed]');
  const dockRewind = find('[data-dock-rewind]');
  const audioStatus = find('[data-audio-status]');
  let audioEl = null;

  function syncDock() {
    if (!audioEl) return;
    const playing = !audioEl.paused && !audioEl.ended;
    dockPlay.textContent = playing ? '⏸' : '▶';
    const cur = audioEl.currentTime || 0;
    const dur = Number.isFinite(audioEl.duration) ? audioEl.duration : 0;
    dockTime.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;
    const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
    dockFill.style.width = `${pct}%`;
    dockTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
    const rate = audioEl.playbackRate || 1;
    dockSpeed.textContent = `${Number(rate).toFixed(rate % 1 === 0 ? 1 : 2).replace(/0$/, '')}×`;
  }

  if (audioUrl) {
    audioEl = host.ownerDocument.createElement('audio');
    audioEl.preload = 'metadata';
    audioEl.controls = true;
    audioEl.src = audioUrl;
    audioEl.setAttribute('aria-label', audioLabel);
    find('.intermediate-player').append(audioEl);
    if (getRate) applyRate?.(audioEl);
    listen(audioEl, 'play', syncDock);
    listen(audioEl, 'pause', syncDock);
    listen(audioEl, 'ended', syncDock);
    listen(audioEl, 'timeupdate', syncDock);
    listen(audioEl, 'loadedmetadata', syncDock);
    listen(audioEl, 'ratechange', syncDock);
    listen(audioEl, 'playing', () => { audioStatus.textContent = ''; });
    listen(audioEl, 'error', () => { audioStatus.textContent = '暫時播唔到原聲，請檢查連線後重試。'; });
    syncDock();
  }

  listen(dockPlay, 'click', () => {
    if (!audioEl) return;
    if (audioEl.paused) audioEl.play().catch(() => {});
    else audioEl.pause();
  });

  listen(dockRewind, 'click', () => {
    if (!audioEl) return;
    audioEl.currentTime = Math.max(0, (audioEl.currentTime || 0) - 5);
    syncDock();
  });

  listen(dockSpeed, 'click', () => {
    if (!audioEl) return;
    const cur = audioEl.playbackRate || 1;
    const idx = DOCK_SPEEDS.findIndex(r => Math.abs(r - cur) < 0.06);
    const next = DOCK_SPEEDS[(idx + 1) % DOCK_SPEEDS.length];
    audioEl.playbackRate = next;
    try { localStorage.setItem('jp-study-narration-rate-v1', String(next)); } catch {}
    syncDock();
  });

  listen(dockTrack, 'click', event => {
    if (!audioEl || !Number.isFinite(audioEl.duration) || audioEl.duration <= 0) return;
    const rect = dockTrack.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    audioEl.currentTime = ratio * audioEl.duration;
    syncDock();
  });

  // Display settings (font size + theme) & pickers
  function applySize() {
    dialogueEl.style.fontSize = `${size}rem`;
    smallerBtn.disabled = size <= 0.96;
    largerBtn.disabled = size >= 1.89;
  }

  function updateThemeLabel() {
    if (!themeBtn) return;
    const isDark = document.documentElement.dataset.theme === 'dark';
    themeBtn.textContent = isDark ? '切換日間模式' : '切換夜間模式';
  }

  applySize();
  updateThemeLabel();

  listen(smallerBtn, 'click', () => {
    size = Math.max(0.95, Math.round((size - 0.1) * 100) / 100);
    writeSavedSize(size);
    applySize();
  });
  listen(largerBtn, 'click', () => {
    size = Math.min(1.9, Math.round((size + 0.1) * 100) / 100);
    writeSavedSize(size);
    applySize();
  });
  listen(themeBtn, 'click', () => {
    const btn = document.querySelector('#theme-toggle');
    if (btn) btn.click();
    updateThemeLabel();
  });
  listen(toolsBtn, 'click', () => openTools?.());

  listen(pickerBtn, 'click', () => {
    const open = pickerMenu.hidden;
    pickerMenu.hidden = !open;
    pickerBtn.setAttribute('aria-expanded', String(open));
  });
  listen(displayBtn, 'click', () => {
    const open = displaySettings.hidden;
    displaySettings.hidden = !open;
    displayBtn.setAttribute('aria-expanded', String(open));
  });
  listen(document, 'pointerdown', event => {
    if (!pickerMenu.hidden && !pickerGroup.contains(event.target)) {
      pickerMenu.hidden = true;
      pickerBtn.setAttribute('aria-expanded', 'false');
    }
    if (!displaySettings.hidden && !displayGroup.contains(event.target)) {
      displaySettings.hidden = true;
      displayBtn.setAttribute('aria-expanded', 'false');
    }
  });
  listen(document, 'keydown', event => {
    if (event.key === 'Escape') {
      if (!modalEl.hidden) closeFocusModal();
      pickerMenu.hidden = true;
      pickerBtn.setAttribute('aria-expanded', 'false');
      displaySettings.hidden = true;
      displayBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Mobile mode switcher & companion tabs
  function syncLayoutModes() {
    root.dataset.listeningModeState = mobileMode;
    root.dataset.companionTab = companionTab;
    root.querySelectorAll('[data-listening-mode]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.listeningMode === mobileMode));
    });
    root.querySelectorAll('[data-companion-tab]').forEach(tab => {
      tab.setAttribute('aria-selected', String(tab.dataset.companionTab === companionTab));
    });
    panelPart2.hidden = companionTab !== 'part2';
    panelFocus.hidden = companionTab !== 'focus';
    panelBilingual.hidden = companionTab !== 'bilingual';
  }

  root.querySelectorAll('[data-listening-mode]').forEach(btn => {
    listen(btn, 'click', () => {
      mobileMode = btn.dataset.listeningMode;
      syncLayoutModes();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  root.querySelectorAll('[data-companion-tab]').forEach(tab => {
    listen(tab, 'click', () => {
      companionTab = tab.dataset.companionTab;
      syncLayoutModes();
    });
  });

  listen(find('[data-go-study]'), 'click', () => {
    mobileMode = 'study';
    companionTab = 'part2';
    syncLayoutModes();
    panelPart2.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Quick pills
  const furiganaBtn = find('[data-toggle-furigana]');
  const transBtn = find('[data-toggle-translation]');
  const blanksBtn = find('[data-toggle-blanks]');

  listen(furiganaBtn, 'click', () => {
    showFurigana = !showFurigana;
    furiganaBtn.setAttribute('aria-pressed', String(showFurigana));
    renderDialogue();
    if (data?.title) titleEl.innerHTML = renderTitleHtml(data.title, data.titleTokens, showFurigana);
  });

  listen(transBtn, 'click', () => {
    showAllTrans = !showAllTrans;
    transBtn.setAttribute('aria-pressed', String(showAllTrans));
    renderDialogue();
  });

  listen(blanksBtn, 'click', () => {
    hideBlanks = !hideBlanks;
    blanksBtn.setAttribute('aria-pressed', String(hideBlanks));
    dialogueEl.classList.toggle('is-hiding-blanks', hideBlanks);
  });

  // Focus Modal
  function openFocusModal(focusId) {
    const item = data?.focusExpressions?.find(f => f.id === focusId);
    if (!item) return;
    activeModalFocusId = item.id;
    find('[data-modal-badge]').textContent = `重點表現 ${item.num}`;
    find('[data-modal-jp]').textContent = item.jp;
    find('[data-modal-kana]').textContent = item.kana;
    find('[data-modal-zh]').textContent = item.zh;
    find('[data-modal-use]').textContent = item.use;
    find('[data-modal-point]').textContent = item.point;
    syncModalStar();
    modalEl.hidden = false;
  }

  function closeFocusModal() {
    modalEl.hidden = true;
    activeModalFocusId = null;
  }

  function syncModalStar() {
    if (!activeModalFocusId) return;
    const starred = stars.has(activeModalFocusId);
    modalStarBtn.textContent = starred ? '★ 已收藏' : '☆ 收藏這句';
    modalStarBtn.setAttribute('aria-pressed', String(starred));
  }

  listen(find('[data-modal-close]'), 'click', closeFocusModal);
  listen(find('[data-modal-done]'), 'click', closeFocusModal);
  listen(modalEl, 'click', event => {
    if (event.target === modalEl) closeFocusModal();
  });
  listen(modalStarBtn, 'click', () => {
    if (!activeModalFocusId) return;
    if (stars.has(activeModalFocusId)) stars.delete(activeModalFocusId);
    else stars.add(activeModalFocusId);
    writeStars(key, stars);
    syncModalStar();
    renderFocusPanel();
  });

  // Renderers
  function renderDialogue() {
    if (!data?.scenes?.length) return;
    dialogueEl.classList.toggle('is-hiding-blanks', hideBlanks);
    dialogueEl.innerHTML = data.scenes.map(scene => `<section class="listening-scene">
      <header class="listening-scene-head">
        <span class="listening-scene-jp" lang="ja">[${html(scene.label)}]</span>
        ${scene.zhLabel ? `<span class="listening-scene-zh">${html(scene.zhLabel)}</span>` : ''}
      </header>
      <div class="listening-lines">
        ${scene.lines.map(line => {
          const isPeeked = showAllTrans || peekedLines.has(line.id);
          return `<div class="listening-line" data-line-id="${html(line.id)}">
            <div class="listening-line-top">
              <span class="listening-speaker" lang="ja">${html(line.speaker)}</span>
              <div class="listening-utterance" lang="ja">${renderTokenList(line.tokens, showFurigana)}</div>
              <button type="button" class="reader-peek-btn" data-peek-line="${html(line.id)}" aria-pressed="${isPeeked}" title="查看中文翻譯">譯</button>
            </div>
            ${isPeeked && line.zh ? `<p class="listening-line-zh">${html(line.zh)}</p>` : ''}
          </div>`;
        }).join('')}
      </div>
    </section>`).join('');
  }

  listen(dialogueEl, 'click', event => {
    const focusBtn = event.target.closest('[data-focus-id]');
    if (focusBtn) {
      openFocusModal(focusBtn.dataset.focusId);
      return;
    }
    const peekBtn = event.target.closest('[data-peek-line]');
    if (peekBtn) {
      const id = peekBtn.dataset.peekLine;
      if (peekedLines.has(id)) peekedLines.delete(id);
      else peekedLines.add(id);
      renderDialogue();
    }
  });

  function renderPart2Panel() {
    if (!data?.part2?.sections?.length) {
      panelPart2.innerHTML = '<p class="course-note">本課暫未加入「聞いてみましょう」互動理解題。</p>';
      return;
    }
    const total = data.part2.sections.reduce((acc, s) => acc + s.questions.length, 0);
    const correctCount = data.part2.sections.reduce((acc, s) => acc + s.questions.filter(q => answers.get(q.id) === q.answer).length, 0);
    panelPart2.innerHTML = `<div class="listening-part2-head">
      <p class="listening-part2-intro">${html(data.part2.intro || '')}</p>
      <div class="listening-part2-score">
        <span>答對 ${correctCount} / ${total} 題</span>
        ${answers.size ? '<button type="button" class="listening-reset-btn" data-reset-part2>重新作答</button>' : ''}
      </div>
    </div>
    ${data.part2.sections.map(sec => `<section class="listening-quiz-section">
      <h3 class="listening-quiz-heading">${html(sec.title)}</h3>
      ${sec.questions.map(q => {
        const chosen = answers.has(q.id) ? answers.get(q.id) : null;
        return `<article class="listening-quiz-card">
          <p class="listening-quiz-prompt">${html(q.prompt)}</p>
          <div class="listening-quiz-options">
            ${q.options.map((opt, idx) => {
              let cls = 'listening-quiz-opt';
              if (chosen !== null) {
                if (idx === q.answer) cls += ' is-correct';
                else if (idx === chosen) cls += ' is-wrong';
              }
              return `<button type="button" class="${cls}" data-quiz-q="${html(q.id)}" data-quiz-opt="${idx}"${chosen !== null ? ' disabled' : ''}>${html(opt)}</button>`;
            }).join('')}
          </div>
          ${chosen !== null ? `<p class="listening-quiz-explain ${chosen === q.answer ? 'is-ok' : 'is-bad'}">
            <strong>${chosen === q.answer ? '✓ 答對了！' : '✕ 再看看原對話：'}</strong>${html(q.explain)}
          </p>` : ''}
        </article>`;
      }).join('')}
    </section>`).join('')}`;
  }

  listen(panelPart2, 'click', event => {
    if (event.target.closest('[data-reset-part2]')) {
      answers.clear();
      renderPart2Panel();
      return;
    }
    const optBtn = event.target.closest('[data-quiz-q]');
    if (!optBtn) return;
    answers.set(optBtn.dataset.quizQ, Number(optBtn.dataset.quizOpt));
    renderPart2Panel();
  });

  function renderFocusPanel() {
    const list = data?.focusExpressions || [];
    if (!list.length) {
      panelFocus.innerHTML = '<p class="course-note">本課暫未加入重點句子清單。</p>';
      return;
    }
    panelFocus.innerHTML = `<div class="listening-focus-list">
      ${list.map(item => {
        const starred = stars.has(item.id);
        return `<article class="listening-focus-card">
          <div class="listening-focus-card-top">
            <span class="listening-focus-num">${html(item.num)}</span>
            <button type="button" class="listening-star-icon" data-star-id="${html(item.id)}" aria-pressed="${starred}" title="收藏重點句">${starred ? '★' : '☆'}</button>
          </div>
          <p class="listening-focus-jp" lang="ja">${html(item.jp)}</p>
          <p class="listening-focus-zh">${html(item.zh)}</p>
          <p class="listening-focus-use">${html(item.use)}</p>
          <button type="button" class="listening-focus-more" data-open-focus="${html(item.id)}">查看詳細用法 →</button>
        </article>`;
      }).join('')}
    </div>`;
  }

  listen(panelFocus, 'click', event => {
    const starBtn = event.target.closest('[data-star-id]');
    if (starBtn) {
      const id = starBtn.dataset.starId;
      if (stars.has(id)) stars.delete(id);
      else stars.add(id);
      writeStars(key, stars);
      renderFocusPanel();
      return;
    }
    const openBtn = event.target.closest('[data-open-focus]');
    if (openBtn) openFocusModal(openBtn.dataset.openFocus);
  });

  function renderBilingualPanel() {
    if (!data?.scenes?.length) {
      panelBilingual.innerHTML = '<p class="course-note">本課暫未加入雙語對照。</p>';
      return;
    }
    panelBilingual.innerHTML = data.scenes.map(scene => `<section class="bilingual-block">
      <div class="bilingual-scene-title">[${html(scene.label)}] ${scene.zhLabel ? `· ${html(scene.zhLabel)}` : ''}</div>
      ${scene.lines.map(line => `<div class="bilingual-pair">
        <p class="bilingual-ja" lang="ja"><strong>${html(line.speaker)}：</strong>${renderTokenList(line.tokens, false)}</p>
        <p class="bilingual-zh">${html(line.zh || '')}</p>
      </div>`).join('')}
    </section>`).join('');
  }

  function renderFallback() {
    statusEl.hidden = true;
    pillsEl.hidden = true;
    dialogueEl.hidden = false;
    nextCtaEl.hidden = true;
    dialogueEl.innerHTML = `<div class="listening-fallback-card">
      <h2>本課「話す・聞く」腳本整理中</h2>
      <p>目前 <strong>第 5 課（どう行ったらいいでしょうか）</strong> 已完成完整會話、底線重點句解說與「聞いてみましょう」互動理解練習。</p>
      <p>${audioUrl ? '你仍可使用下方音訊播放器先聆聽本課原聲。' : '本課音訊整理中。'}</p>
      <div class="listening-fallback-actions">
        <a class="course-primary" href="${lessonUrl('y4-intermediate-1-l05', 'listening')}">前往第 5 課聆聽</a>
        <a class="course-hero-sub" href="${lessonUrl(key, 'reading')}">切換至本課閱讀</a>
      </div>
    </div>`;
    panelPart2.innerHTML = '<p class="course-note">本課聆聽理解題尚未加入，請先使用下方音訊或切換至第 5 課體驗完整功能。</p>';
    panelFocus.innerHTML = '<p class="course-note">本課重點表現尚未加入。</p>';
    panelBilingual.innerHTML = '<p class="course-note">本課雙語對照尚未加入。</p>';
  }

  // Load private dialogue JSON when available
  async function loadDialogue() {
    const dialogueId = module?.dialogueId || lesson?.local?.listening?.dialogueId;
    if (!dialogueId) {
      renderFallback();
      return;
    }
    try {
      const response = await privateFetch(assetUrl(dialogueId), 'application/json');
      const loaded = await response.json();
      if (lifecycle.signal.aborted) return;
      if (loaded?.version !== 1 || !Array.isArray(loaded.scenes)) {
        renderFallback();
        return;
      }
      data = loaded;
      statusEl.hidden = true;
      pillsEl.hidden = false;
      dialogueEl.hidden = false;
      nextCtaEl.hidden = false;
      if (data.title) titleEl.innerHTML = renderTitleHtml(data.title, data.titleTokens, showFurigana);
      if (data.printedPages?.length) {
        sourceNoteEl.textContent = `大家的日本語 ${course}，第 ${lessonNumber} 課「話す・聞く」（印刷第 ${data.printedPages.join('、')} 頁）。設計階段原聲（${data.trackLabel || 'ttrw.jp'}）由天天日文提供。`;
      }
      renderDialogue();
      renderPart2Panel();
      renderFocusPanel();
      renderBilingualPanel();
    } catch {
      if (!lifecycle.signal.aborted) renderFallback();
    }
  }

  syncLayoutModes();
  void loadDialogue();

  return {
    focusTarget: titleEl,
    dispose() {
      lifecycle.abort();
      if (audioEl) {
        audioEl.pause();
        audioEl.removeAttribute('src');
        audioEl.load();
      }
    }
  };
}
