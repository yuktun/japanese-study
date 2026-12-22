import { mountGrammarNotes } from './grammar-notes.mjs';
import { courseUrl, lessonUrl, MODULES } from './course-catalog.mjs';
import { intermediateReadingLessons } from './intermediate-reading-lessons.mjs';
import { bindJpy5Header, isJpy5PilotLesson, mountJpy5Directory, readPilotTextSize, renderJpy5Header, REPEAT_ICON_SVG } from './jpy5-pilot.mjs';
import { hiraganaReading } from './lesson-reader.mjs';
import { escapeHtml as html } from './study-content.mjs';
import { renderY13Header } from './y13-study.mjs';
import { showRecordingError } from './recording-status.mjs';

const TEXT_SIZE_KEY = 'jp-study-intermediate-reader-text-size-v1';
const STAR_KEY_PREFIX = 'jp-study-listening-stars-v1:';
const ANSWERS_KEY_PREFIX = 'jp-study-listening-answers-v1:';

function matchingDialogue(value, key) {
  return value?.version === 1 && (value.lessonKey ?? value.key) === key
    && Array.isArray(value.scenes) && value.scenes.length > 0
    && value.scenes.every(scene => Array.isArray(scene?.lines) && scene.lines.length);
}
const DOCK_SPEEDS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const SPEAKER_RUBY = {
  '池田': '<ruby>池田<rt>いけだ</rt></ruby>',
  '通行人': '<ruby>通行人<rt>つうこうにん</rt></ruby>',
  '課長': '<ruby>課長<rt>かちょう</rt></ruby>',
  '渡辺': '<ruby>渡辺<rt>わたなべ</rt></ruby>',
  '広田': '<ruby>広田<rt>ひろた</rt></ruby>',
  '係員': '<ruby>係員<rt>かかりいん</rt></ruby>',
  '店員': '<ruby>店員<rt>てんいん</rt></ruby>',
  '管理人': '<ruby>管理人<rt>かんりにん</rt></ruby>',
  '山田一郎': '<ruby>山田一郎<rt>やまだいちろう</rt></ruby>',
  '山田友子': '<ruby>山田友子<rt>やまだともこ</rt></ruby>',
  '野村': '<ruby>野村<rt>のむら</rt></ruby>',
  '佐野': '<ruby>佐野<rt>さの</rt></ruby>',
  '山田': '<ruby>山田<rt>やまだ</rt></ruby>',
  '秘書': '<ruby>秘書<rt>ひしょ</rt></ruby>',
  '森教授': '<ruby>森教授<rt>もりきょうじゅ</rt></ruby>',
  '佐藤': '<ruby>佐藤<rt>さとう</rt></ruby>',
  '留守番電話サービス': '<ruby>留守番電話<rt>るすばんでんわ</rt></ruby>サービス'
};

function renderSpeakerLabel(name, showFurigana) {
  if (showFurigana && SPEAKER_RUBY[name]) return SPEAKER_RUBY[name];
  return html(name);
}

function findLineFocusId(tokens) {
  if (!Array.isArray(tokens)) return null;
  for (const t of tokens) {
    if (t && typeof t === 'object' && t.focusId) return t.focusId;
  }
  return null;
}

function speedOptionsHtml(currentRate) {
  const rate = DOCK_SPEEDS.includes(Number(currentRate)) ? Number(currentRate) : 1;
  return DOCK_SPEEDS.map(v => `<option value="${v}"${Math.abs(v - rate) < 0.01 ? ' selected' : ''}>${v}×</option>`).join('');
}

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

function readListeningAnswers(lessonKey) {
  try {
    const raw = JSON.parse(localStorage.getItem(ANSWERS_KEY_PREFIX + lessonKey) || '{}');
    const map = new Map();
    if (raw && typeof raw === 'object') {
      for (const [k, v] of Object.entries(raw)) {
        if (Number.isInteger(v)) map.set(k, v);
      }
    }
    return map;
  } catch {
    return new Map();
  }
}

function writeListeningAnswers(lessonKey, map) {
  try {
    localStorage.setItem(ANSWERS_KEY_PREFIX + lessonKey, JSON.stringify(Object.fromEntries(map)));
  } catch {}
}

function fmtTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function renderTokenList(tokens, showFurigana, focusClass = 'listening-focus-phrase') {
  if (!Array.isArray(tokens)) return '';
  return tokens.map(token => {
    if (typeof token === 'string') return html(token);
    if (token && typeof token === 'object' && token.focusId && Array.isArray(token.tokens)) {
      const inner = renderTokenList(token.tokens, showFurigana, focusClass);
      return `<button type="button" class="${focusClass}" data-focus-id="${html(token.focusId)}" aria-label="查看重點表現解說">${inner}</button>`;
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

// Intermediate I lessons 1–4 use the earlier published reader format.
// Translate field names once, preserving the line, quiz and bookmark keys.
export function normaliseListening(payload) {
  if (!Array.isArray(payload.comprehension) || payload.part2) return payload;
  const sections = new Map();
  for (const q of payload.comprehension) {
    if (!sections.has(q.section)) sections.set(q.section, { id:q.section, questions:[] });
    sections.get(q.section).questions.push({ ...q, options:q.choices, explain:q.explanationZh });
  }
  return {
    ...payload,
    duration: payload.audio?.duration,
    trackLabel: payload.audio?.trackLabel,
    scenes: payload.scenes.map(scene => ({...scene, label:scene.setting, zhLabel:scene.settingZh})),
    focusExpressions: (payload.focusExpressions || []).map((item, i) => ({
      ...item, num:String(i+1), jp:item.phrase, kana:'',
      use:item.label.replace(/^[①-⑨]\s*/, ''), point:item.note
    })),
    part2: { intro: [payload.goal, payload.goalZh].filter(Boolean).join(' · '), sections:[...sections.values()] }
  };
}

function dialogueGrammarTargets(title, dialogue, hideAnswers = false) {
  const targets = [{ element:title, context:{kind:'listening-title',sourceId:'title'} }];
  for (const label of dialogue.querySelectorAll('.listening-scene-jp,.jpy5-scene-title > [lang="ja"]')) {
    targets.push({element:label,context:{kind:'listening-scene-title'}});
  }
  for (const line of dialogue.querySelectorAll('[data-line-id]')) {
    const utterance = line.querySelector('.listening-utterance,.jpy5-utterance');
    if (!utterance || hideAnswers && utterance.querySelector('[data-focus-id]')) continue;
    targets.push({element:utterance,context:{kind:'listening',sourceId:line.dataset.lineId}});
  }
  return targets;
}

function listeningReviewNotes(key, panel, lifecycle, selector) {
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'grammar-notes-toggle listening-review-grammar';
  toggle.textContent = '文法註釋';
  const controller = mountGrammarNotes(panel,key,{toggle,selector,signal:lifecycle.signal});
  return {
    refresh() {
      panel.prepend(toggle);
      toggle.hidden = !panel.querySelector(selector);
      if (toggle.hidden) controller.close();
      controller.refresh();
    }
  };
}

export function renderIntermediateListening(host, options) {
  if (isJpy5PilotLesson(options?.metadata?.key) || options?.useY13Header) {
    return renderJpy5PilotListening(host, options);
  }
  const {
    lesson,
    metadata,
    module,
    assetUrl,
    privateFetch,
    openTools,
    applyRate,
    getRate
  } = options;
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
        <button type="button" data-listening-grammar aria-pressed="false">文法註釋</button>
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
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">${speedOptionsHtml(getRate ? getRate() : 1)}</select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">🔁 句</button>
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
  const dockLabel = find('[data-dock-label]');
  const dockTime = find('[data-dock-time]');
  const dockTrack = find('[data-dock-track]');
  const dockFill = find('[data-dock-fill]');
  const dockSpeed = find('[data-dock-speed]');
  const dockRewind = find('[data-dock-rewind]');
  const dockLoop = find('[data-dock-loop]');
  const audioStatus = find('[data-audio-status]');
  let audioEl = null;
  let activeSeg = null; // { kind: 'line'|'scene', id, label, start, end, pendingSeek, seekingToTarget, startedAt }
  let segTimer = null;
  let loopLine = false;

  function clearSegTimer() {
    if (segTimer !== null) {
      clearTimeout(segTimer);
      segTimer = null;
    }
  }

  function syncSegHighlights() {
    dialogueEl.querySelectorAll('[data-play-line]').forEach(btn => {
      const on = activeSeg?.kind === 'line' && activeSeg.id === btn.dataset.playLine;
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? '⏹' : '▶';
    });
    dialogueEl.querySelectorAll('.listening-line-card').forEach(row => {
      row.classList.toggle('is-playing', activeSeg?.kind === 'line' && activeSeg.id === row.dataset.lineId);
    });
    dialogueEl.querySelectorAll('[data-play-scene]').forEach(btn => {
      const on = activeSeg?.kind === 'scene' && activeSeg.id === btn.dataset.playScene;
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? '⏹ 停止' : '▶ 播放本段';
    });
    if (dockLabel) {
      if (!activeSeg) dockLabel.textContent = audioLabel;
      else if (activeSeg.kind === 'scene') dockLabel.textContent = `正在播放：${activeSeg.label}`;
      else dockLabel.textContent = `單句跟讀：${activeSeg.label}${loopLine ? '（重播中）' : ''}`;
    }
  }

  function tickSeg() {
    clearSegTimer();
    if (!activeSeg || !audioEl) return;
    if (activeSeg.pendingSeek !== null) {
      if (audioEl.readyState >= 1) {
        const target = activeSeg.pendingSeek;
        activeSeg.pendingSeek = null;
        activeSeg.seekingToTarget = true;
        activeSeg.startedAt = Date.now();
        try { audioEl.currentTime = target; } catch {}
      }
      segTimer = setTimeout(tickSeg, 25);
      return;
    }
    if (activeSeg.seekingToTarget) {
      const near = audioEl.currentTime >= activeSeg.start - 1.2 && audioEl.currentTime <= activeSeg.end + 0.25;
      if (!audioEl.seeking && (near || Date.now() - activeSeg.startedAt > 1200)) {
        activeSeg.seekingToTarget = false;
        audioEl.muted = false;
      } else {
        segTimer = setTimeout(tickSeg, 25);
        return;
      }
    }
    if (!audioEl.seeking && audioEl.currentTime >= activeSeg.end - 0.02) {
      if (activeSeg.kind === 'line' && loopLine) {
        activeSeg.seekingToTarget = true;
        activeSeg.startedAt = Date.now();
        try { audioEl.currentTime = activeSeg.start; } catch {}
        segTimer = setTimeout(tickSeg, 25);
        return;
      }
      activeSeg = null;
      audioEl.pause();
      syncSegHighlights();
      return;
    }
    if (!audioEl.paused && !audioEl.seeking) audioEl.muted = false;
    if (!audioEl.paused) segTimer = setTimeout(tickSeg, 25);
  }

  function playSeg(kind, id, label, start, end) {
    if (!audioEl || !Number.isFinite(start) || !Number.isFinite(end)) return;
    if (!audioEl.paused && activeSeg?.kind === kind && activeSeg.id === id) {
      activeSeg = null;
      clearSegTimer();
      audioEl.muted = false;
      audioEl.pause();
      syncSegHighlights();
      return;
    }
    clearSegTimer();
    const attempt = { kind, id, label, start, end, pendingSeek: start, seekingToTarget: true, startedAt: Date.now() };
    activeSeg = attempt;
    audioEl.muted = true;
    if (audioEl.readyState >= 1) {
      try {
        audioEl.currentTime = start;
        attempt.pendingSeek = null;
      } catch {}
    }
    syncSegHighlights();
    audioEl.play().then(() => {
      if (activeSeg !== attempt) return;
      if (attempt.pendingSeek !== null && audioEl.readyState >= 1) {
        const target = attempt.pendingSeek;
        attempt.pendingSeek = null;
        attempt.seekingToTarget = true;
        attempt.startedAt = Date.now();
        try { audioEl.currentTime = target; } catch {}
      }
      tickSeg();
    }).catch(() => {
      if (activeSeg === attempt) {
        activeSeg = null;
        clearSegTimer();
        audioEl.muted = false;
        syncSegHighlights();
      }
    });
  }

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
    if (dockSpeed && DOCK_SPEEDS.includes(Number(rate))) dockSpeed.value = String(rate);
  }

  if (audioUrl) {
    audioEl = host.ownerDocument.createElement('audio');
    audioEl.preload = 'metadata';
    audioEl.controls = true;
    audioEl.src = audioUrl;
    for (const prop of ['preservesPitch', 'webkitPreservesPitch', 'mozPreservesPitch']) {
      if (prop in audioEl) audioEl[prop] = true;
    }
    audioEl.setAttribute('aria-label', audioLabel);
    find('.intermediate-player').append(audioEl);
    if (getRate) applyRate?.(audioEl);
    listen(audioEl, 'play', syncDock);
    listen(audioEl, 'pause', () => {
      syncDock();
      if (activeSeg && activeSeg.pendingSeek === null && !activeSeg.seekingToTarget) {
        activeSeg = null;
        clearSegTimer();
        audioEl.muted = false;
        syncSegHighlights();
      }
    });
    listen(audioEl, 'ended', () => {
      activeSeg = null;
      clearSegTimer();
      audioEl.muted = false;
      syncSegHighlights();
      syncDock();
    });
    listen(audioEl, 'timeupdate', () => { syncDock(); if (activeSeg) tickSeg(); });
    const applyPending = () => {
      syncDock();
      if (activeSeg?.pendingSeek !== null && activeSeg && audioEl.readyState >= 1) {
        const target = activeSeg.pendingSeek;
        activeSeg.pendingSeek = null;
        activeSeg.seekingToTarget = true;
        activeSeg.startedAt = Date.now();
        try { audioEl.currentTime = target; } catch {}
      }
    };
    listen(audioEl, 'loadedmetadata', applyPending);
    listen(audioEl, 'canplay', applyPending);
    listen(audioEl, 'seeked', () => {
      if (!activeSeg) return;
      if (activeSeg.pendingSeek !== null) { applyPending(); return; }
      if (audioEl.currentTime >= activeSeg.start - 1.2 && audioEl.currentTime <= activeSeg.end + 0.25) {
        activeSeg.seekingToTarget = false;
        audioEl.muted = false;
      } else if (Date.now() - activeSeg.startedAt < 1200) {
        try { audioEl.currentTime = activeSeg.start; } catch {}
      } else {
        activeSeg.seekingToTarget = false;
        audioEl.muted = false;
      }
      tickSeg();
    });
    listen(audioEl, 'ratechange', syncDock);
    listen(audioEl, 'playing', () => { audioStatus.textContent = ''; });
    listen(audioEl, 'error', () => { audioStatus.textContent = '暫時播唔到原聲，請檢查連線後重試。'; });
    syncDock();
  }

  listen(dockPlay, 'click', () => {
    if (!audioEl) return;
    activeSeg = null;
    clearSegTimer();
    audioEl.muted = false;
    syncSegHighlights();
    if (audioEl.paused) audioEl.play().catch(() => {});
    else audioEl.pause();
  });

  listen(dockRewind, 'click', () => {
    if (!audioEl) return;
    activeSeg = null;
    clearSegTimer();
    audioEl.muted = false;
    syncSegHighlights();
    audioEl.currentTime = Math.max(0, (audioEl.currentTime || 0) - 5);
    syncDock();
  });

  listen(dockLoop, 'click', () => {
    loopLine = !loopLine;
    dockLoop.setAttribute('aria-pressed', String(loopLine));
    syncSegHighlights();
  });

  listen(dockSpeed, 'change', () => {
    if (!audioEl) return;
    const next = Number(dockSpeed.value) || 1;
    audioEl.defaultPlaybackRate = next;
    audioEl.playbackRate = next;
    try { localStorage.setItem('jp-study-narration-rate-v1', String(next)); } catch {}
    syncDock();
  });

  listen(dockTrack, 'click', event => {
    if (!audioEl || !Number.isFinite(audioEl.duration) || audioEl.duration <= 0) return;
    activeSeg = null;
    clearSegTimer();
    audioEl.muted = false;
    syncSegHighlights();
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

  const grammar = mountGrammarNotes(root,key,{
    toggle:find('[data-listening-grammar]'), signal:lifecycle.signal,
    targets:() => dialogueGrammarTargets(titleEl,dialogueEl,hideBlanks)
  });
  const quizGrammar = listeningReviewNotes(key,panelPart2,lifecycle,'[data-grammar-context]');
  const focusGrammar = listeningReviewNotes(key,panelFocus,lifecycle,'[data-grammar-context]');
  const bilingualGrammar = listeningReviewNotes(key,panelBilingual,lifecycle,'[data-grammar-context]');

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
    grammar.refresh();
    quizGrammar.refresh();
    focusGrammar.refresh();
    bilingualGrammar.refresh();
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
    grammar.refresh();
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
    grammar.refresh();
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
    const speakerTones = new Map();
    for (const sc of data.scenes) {
      for (const ln of sc.lines) {
        if (!speakerTones.has(ln.speaker)) speakerTones.set(ln.speaker, speakerTones.size % 3);
      }
    }
    dialogueEl.innerHTML = data.scenes.map((scene, sIdx) => `<section class="listening-scene">
      <header class="listening-scene-head">
        <div class="listening-scene-titles">
          <span class="listening-scene-jp" lang="ja">[${html(scene.label)}]</span>
          ${scene.zhLabel ? `<span class="listening-scene-zh">${html(scene.zhLabel)}</span>` : ''}
        </div>
        ${audioUrl && Number.isFinite(scene.start) && Number.isFinite(scene.end) ? `<button type="button" class="paragraph-audio-button" data-play-scene="${html(scene.id)}" aria-pressed="${activeSeg?.kind === 'scene' && activeSeg.id === scene.id}" aria-label="播放場景 ${sIdx + 1}">▶ 播放本段</button>` : ''}
      </header>
      <div class="listening-lines">
        ${scene.lines.map(line => {
          const isPeeked = showAllTrans || peekedLines.has(line.id);
          const isPlayingLine = activeSeg?.kind === 'line' && activeSeg.id === line.id;
          const canPlay = audioUrl && Number.isFinite(line.start) && Number.isFinite(line.end);
          const focusId = findLineFocusId(line.tokens);
          const tone = speakerTones.get(line.speaker) ?? 0;
          return `<article class="listening-line-card${isPlayingLine ? ' is-playing' : ''}" data-line-id="${html(line.id)}">
            <div class="listening-line-head">
              <span class="listening-speaker" data-speaker-tone="${tone}" lang="ja">${renderSpeakerLabel(line.speaker, showFurigana)}</span>
              <div class="listening-line-actions">
                ${canPlay ? `<button type="button" class="listening-action-btn listening-line-play" data-play-line="${html(line.id)}" aria-pressed="${isPlayingLine}" title="只播放這一句" aria-label="播放這一句">${isPlayingLine ? '⏹' : '▶'}</button>` : ''}
                <button type="button" class="listening-action-btn" data-peek-line="${html(line.id)}" aria-pressed="${isPeeked}" title="查看中文翻譯">譯</button>
                ${focusId ? `<button type="button" class="listening-action-btn" data-focus-id="${html(focusId)}" title="查看重點表現筆記" aria-label="查看重點表現筆記">筆</button>` : ''}
              </div>
            </div>
            <div class="listening-utterance" lang="ja">${renderTokenList(line.tokens, showFurigana)}</div>
            ${isPeeked && line.zh ? `<p class="listening-line-zh">${html(line.zh)}</p>` : ''}
          </article>`;
        }).join('')}
      </div>
    </section>`).join('');
    grammar.refresh();
  }

  listen(dialogueEl, 'click', event => {
    const focusBtn = event.target.closest('[data-focus-id]');
    if (focusBtn) {
      openFocusModal(focusBtn.dataset.focusId);
      return;
    }
    const playSceneBtn = event.target.closest('[data-play-scene]');
    if (playSceneBtn) {
      const scene = data?.scenes?.find(s => s.id === playSceneBtn.dataset.playScene);
      if (scene) playSeg('scene', scene.id, scene.label, scene.start, scene.end);
      return;
    }
    const playLineBtn = event.target.closest('[data-play-line]');
    if (playLineBtn) {
      for (const sc of data?.scenes || []) {
        const line = sc.lines.find(l => l.id === playLineBtn.dataset.playLine);
        if (line) {
          playSeg('line', line.id, `${line.speaker}`, line.start, line.end);
          return;
        }
      }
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
          <p class="listening-quiz-prompt"${chosen !== null ? ' data-grammar-context="listening-question"' : ''}>${html(q.prompt)}</p>
          <div class="listening-quiz-options">
            ${q.options.map((opt, idx) => {
              let cls = 'listening-quiz-opt';
              if (chosen !== null) {
                if (idx === q.answer) cls += ' is-correct';
                else if (idx === chosen) cls += ' is-wrong';
              }
              return chosen !== null
                ? `<div class="${cls}" data-grammar-context="listening-choice">${html(opt)}</div>`
                : `<button type="button" class="${cls}" data-quiz-q="${html(q.id)}" data-quiz-opt="${idx}">${html(opt)}</button>`;
            }).join('')}
          </div>
          ${chosen !== null ? `<p class="listening-quiz-explain ${chosen === q.answer ? 'is-ok' : 'is-bad'}">
            <strong>${chosen === q.answer ? '✓ 答對了！' : '✕ 再看看原對話：'}</strong><span data-grammar-context="listening-feedback">${html(q.explain)}</span>
          </p>` : ''}
        </article>`;
      }).join('')}
    </section>`).join('')}`;
    quizGrammar.refresh();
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
          <p class="listening-focus-jp" lang="ja" data-grammar-context="listening-focus">${html(item.jp)}</p>
          <p class="listening-focus-zh">${html(item.zh)}</p>
          <p class="listening-focus-use">${html(item.use)}</p>
          <button type="button" class="listening-focus-more" data-open-focus="${html(item.id)}">查看詳細用法 →</button>
        </article>`;
      }).join('')}
    </div>`;
    focusGrammar.refresh();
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
        <p class="bilingual-ja" lang="ja"><strong>${html(line.speaker)}：</strong><span data-grammar-context="listening" data-grammar-source-id="${html(line.id)}">${renderTokenList(line.tokens, false)}</span></p>
        <p class="bilingual-zh">${html(line.zh || '')}</p>
      </div>`).join('')}
    </section>`).join('');
    bilingualGrammar.refresh();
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

  // Load private dialogue JSON (localhost) or Firebase Hosting publicListening (GitHub Pages)
  async function loadDialogue() {
    const dialogueId = module?.dialogueId || lesson?.local?.listening?.dialogueId;
    const cloudUrl = listeningMeta?.publicListening;
    let loaded = null;
    if (dialogueId) {
      try {
        const response = await privateFetch(assetUrl(dialogueId), 'application/json');
        loaded = await response.json();
      } catch {
        loaded = null;
      }
    }
    if ((!loaded || loaded.version !== 1) && cloudUrl && !lifecycle.signal.aborted) {
      try {
        const res = await fetch(cloudUrl, { cache: 'no-cache', mode: 'cors', credentials: 'omit', signal: lifecycle.signal });
        if (res.ok) loaded = await res.json();
      } catch {
        loaded = null;
      }
    }
    if (lifecycle.signal.aborted) return;
    if (loaded?.version !== 1 || !Array.isArray(loaded.scenes)) {
      renderFallback();
      return;
    }
    data = normaliseListening(loaded);
    statusEl.hidden = true;
    pillsEl.hidden = false;
    dialogueEl.hidden = false;
    nextCtaEl.hidden = false;
    if (data.title) titleEl.innerHTML = renderTitleHtml(data.title, data.titleTokens, showFurigana);
    if (data.printedPages?.length) {
      sourceNoteEl.textContent = `大家的日本語 ${course}，第 ${lessonNumber} 課「話す・聞く」（印刷第 ${data.printedPages.join('、')} 頁）。原聲（${data.trackLabel || 'ttrw.jp'}）由天天日文提供。`;
    }
    renderDialogue();
    renderPart2Panel();
    renderFocusPanel();
    renderBilingualPanel();
  }

  syncLayoutModes();
  void loadDialogue();

  return {
    focusTarget: titleEl,
    dispose() {
      lifecycle.abort();
      clearSegTimer();
      if (audioEl) {
        audioEl.pause();
        audioEl.removeAttribute('src');
        audioEl.load();
      }
    }
  };
}

function renderJpy5PilotListening(host, {
  lesson,
  metadata,
  module,
  assetUrl,
  privateFetch,
  openTools,
  applyRate,
  getRate,
  localPreview = false,
  useY13Header = false,
  catalog = []
}) {
  const { key, course, lesson: lessonNumber, previousKey, nextKey } = metadata;
  const listeningMeta = metadata.listening;
  const localId = localPreview && lesson?.local?.dialogueAudioId;
  const audioUrl = localId ? assetUrl(localId) : listeningMeta?.url || metadata.recording?.url || '';
  const audioLabel = listeningMeta?.trackLabel ? `課本原聲 · ${listeningMeta.trackLabel}` : '課本原聲';
  const initialTitle = listeningMeta?.title || metadata.title;
  const initialTitleTokens = listeningMeta?.titleTokens || metadata.titleTokens;

  const lifecycle = new AbortController();
  const listen = (el, type, fn) => el?.addEventListener(type, fn, { signal: lifecycle.signal });

  let showFurigana = true;
  let showAllTrans = false;
  let showUnderlines = true;
  let activeTab = 'dialogue'; // 'dialogue' | 'activities' | 'focus'
  const peekedLines = new Set();
  const stars = readStars(key);
  const answers = readListeningAnswers(key);
  let data = null;
  let dirCtrl = null;
  let activeModalFocusId = null;

  const root = host.ownerDocument.createElement('section');
  root.id = 'intermediate-listening-entry';
  root.className = 'intermediate-listening-shell jpy5-pilot-shell';
  root.dataset.lessonKey = key;
  root.dataset.view = 'listening';
  if (useY13Header) root.dataset.y13Study = 'true';
  else root.dataset.jpy5Pilot = 'true';

  root.innerHTML = `${useY13Header ? renderY13Header(lesson, catalog, 'listening') : renderJpy5Header(metadata, 'listening')}
  <nav class="jpy5-secondary-nav" aria-label="聽力模式">
    <button type="button" data-listen-tab="dialogue" aria-pressed="true">完整會話</button>
    <button type="button" data-listen-tab="activities" aria-pressed="false">課本活動</button>
    <details class="jpy5-more-menu" data-jpy5-disclosure data-listen-more>
      <summary>更多練習</summary>
      <div class="jpy5-more-dropdown" role="group" aria-label="更多聽力練習">
        <button type="button" data-listen-tab="focus" aria-pressed="false">重點句子</button>
      </div>
    </details>
  </nav>

  <h1 class="book-sr-only">聽力</h1>

  <section class="jpy5-listening-stage" data-listen-pane="dialogue" aria-label="完整會話">
    <div class="jpy5-article-heading">
      <h2 class="jpy5-dialogue-heading" lang="ja" tabindex="-1" data-listening-title style="margin:.22em auto .42em;color:var(--book-ink);font:600 clamp(1.75rem,3.6vw,2.75rem)/1.4 var(--book-ja)">${renderTitleHtml(initialTitle, initialTitleTokens, true)}</h2>
      <div class="jpy5-aids" data-listening-pills role="group" aria-label="會話輔助開關" hidden>
        <button type="button" data-toggle-furigana aria-pressed="true">假名</button>
        <button type="button" data-toggle-translation aria-pressed="false">全文翻譯</button>
        <button type="button" data-toggle-underlines aria-pressed="true">底線句</button>
        <button type="button" data-listening-grammar aria-pressed="false">文法註釋</button>
      </div>
    </div>
    <p class="intermediate-reader-status" data-listening-status role="status">正在載入本課會話…</p>
    <div data-listening-dialogue hidden></div>
  </section>

  <section class="jpy5-dir-layout" data-listen-pane="activities" aria-label="課本活動" hidden>
    <div class="jpy5-activity-content" data-listen-activities></div>
  </section>

  <section class="jpy5-workbook" data-listen-pane="focus" aria-label="重點句子" hidden>
    <div data-listen-focus></div>
  </section>

  <footer class="jpy5-bottom-footer">
    <details class="jpy5-source-remarks">
      <summary>學習目標與資料來源</summary>
      ${listeningMeta?.goal ? `<p><strong>學習目標：</strong>${html(listeningMeta.goal)}</p>` : ''}
      <p data-listening-source-note>大家的日本語 ${html(course)}，第 ${lessonNumber} 課「話す・聞く」。課本原聲由天天日文提供。</p>
    </details>
    <nav class="lesson-neighbours" aria-label="按教材次序轉課">
      ${neighbourLink(previousKey, '← 上一課', course)}${neighbourLink(nextKey, '下一課 →', course)}
    </nav>
  </footer>

  <div id="intermediate-listening-audio-dock" class="intermediate-audio-dock jpy5-audio-dock"${audioUrl ? '' : ' hidden'}>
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
      <select class="dock-speed-select" data-dock-speed aria-label="播放速度" title="切換語速">${speedOptionsHtml(getRate ? getRate() : 1)}</select>
      <button type="button" class="dock-pill" data-dock-loop aria-pressed="false" title="單句重播">${REPEAT_ICON_SVG}<span>句</span></button>
    </div>
    <p data-audio-status role="status"></p>
  </div>

  <dialog class="jpy5-reader-preview" data-focus-dialog aria-labelledby="l05-focus-dialog-title">
    <div class="jpy5-preview-head">
      <h2 id="l05-focus-dialog-title" data-modal-badge>重點表現</h2>
      <button type="button" class="jpy5-preview-close" data-modal-close aria-label="關閉">✕</button>
    </div>
    <div class="jpy5-preview-body" style="gap:10px">
      <p lang="ja" data-modal-jp style="margin:0;font:600 1.35rem/1.6 var(--book-ja);color:var(--book-ink)"></p>
      <p lang="ja" data-modal-kana style="margin:0;color:var(--book-muted);font:500 .95rem/1.5 var(--book-ja)"></p>
      <div class="jpy5-note-formation"><strong style="display:block;margin-bottom:3px">中文意思</strong><span data-modal-zh></span></div>
      <div class="jpy5-note-extra"><strong>使用情境：</strong><span data-modal-use></span></div>
      <div class="jpy5-note-extra"><strong>表現重點：</strong><span data-modal-point></span></div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:6px;flex-wrap:wrap">
        <button type="button" class="jpy5-secondary-btn" data-modal-star>☆ 收藏這句</button>
        <button type="button" class="jpy5-primary-btn" data-modal-done>完成</button>
      </div>
    </div>
  </dialog>`;

  host.replaceChildren(root);

  const find = sel => root.querySelector(sel);
  const titleEl = find('[data-listening-title]');
  const pillsEl = find('[data-listening-pills]');
  const statusEl = find('[data-listening-status]');
  const dialogueEl = find('[data-listening-dialogue]');
  const activitiesPane = find('[data-listen-pane="activities"]');
  const activitiesEl = find('[data-listen-activities]');
  const focusEl = find('[data-listen-focus]');
  const moreDetails = find('[data-listen-more]');
  const sourceNoteEl = find('[data-listening-source-note]');
  const focusDialog = find('[data-focus-dialog]');
  const modalStarBtn = find('[data-modal-star]');

  bindJpy5Header(root, {
    signal: lifecycle.signal,
    initialSize: readPilotTextSize(1.15),
    onOpenTools: openTools
  });

  // Audio player (preserves iOS Safari pendingSeek + seekingToTarget fix)
  const dockPlay = find('[data-dock-play]');
  const dockLabel = find('[data-dock-label]');
  const dockTime = find('[data-dock-time]');
  const dockTrack = find('[data-dock-track]');
  const dockFill = find('[data-dock-fill]');
  const dockSpeed = find('[data-dock-speed]');
  const dockLoop = find('[data-dock-loop]');
  const audioStatus = find('[data-audio-status]');
  let audioEl = null;
  let activeSeg = null;
  let segTimer = null;
  let loopLine = false;

  function clearSegTimer() {
    if (segTimer !== null) {
      clearTimeout(segTimer);
      segTimer = null;
    }
  }

  function syncSegHighlights() {
    root.querySelectorAll('[data-play-line]').forEach(btn => {
      const on = activeSeg?.kind === 'line' && activeSeg.id === btn.dataset.playLine;
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = btn.hasAttribute('data-focus-play') ? (on ? '⏹ 停止' : '▶ 聽原句') : (on ? '⏹' : '▶');
    });
    dialogueEl.querySelectorAll('.jpy5-dialogue-card').forEach(row => {
      row.classList.toggle('is-playing', activeSeg?.kind === 'line' && activeSeg.id === row.dataset.lineId);
    });
    dialogueEl.querySelectorAll('[data-play-scene]').forEach(btn => {
      const on = activeSeg?.kind === 'scene' && activeSeg.id === btn.dataset.playScene;
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? '⏹ 停止' : '▶ 播放本段';
    });
    if (dockLabel) {
      if (!activeSeg) dockLabel.textContent = audioLabel;
      else if (activeSeg.kind === 'scene') dockLabel.textContent = `正在播放：${activeSeg.label}`;
      else dockLabel.textContent = `單句播放：${activeSeg.label}${loopLine ? '（重播中）' : ''}`;
    }
  }

  function tickSeg() {
    clearSegTimer();
    if (!activeSeg || !audioEl) return;
    if (activeSeg.pendingSeek !== null) {
      if (audioEl.readyState >= 1) {
        const target = activeSeg.pendingSeek;
        activeSeg.pendingSeek = null;
        activeSeg.seekingToTarget = true;
        activeSeg.startedAt = Date.now();
        try { audioEl.currentTime = target; } catch {}
      }
      segTimer = setTimeout(tickSeg, 25);
      return;
    }
    if (activeSeg.seekingToTarget) {
      const near = audioEl.currentTime >= activeSeg.start - 1.2 && audioEl.currentTime <= activeSeg.end + 0.25;
      if (!audioEl.seeking && (near || Date.now() - activeSeg.startedAt > 1200)) {
        activeSeg.seekingToTarget = false;
        audioEl.muted = false;
      } else {
        segTimer = setTimeout(tickSeg, 25);
        return;
      }
    }
    if (!audioEl.seeking && audioEl.currentTime >= activeSeg.end - 0.02) {
      if (activeSeg.kind === 'line' && loopLine) {
        activeSeg.seekingToTarget = true;
        activeSeg.startedAt = Date.now();
        try { audioEl.currentTime = activeSeg.start; } catch {}
        segTimer = setTimeout(tickSeg, 25);
        return;
      }
      activeSeg = null;
      audioEl.pause();
      syncSegHighlights();
      return;
    }
    if (!audioEl.paused && !audioEl.seeking) audioEl.muted = false;
    if (!audioEl.paused) segTimer = setTimeout(tickSeg, 25);
  }

  function playSeg(kind, id, label, start, end) {
    if (!audioEl || !Number.isFinite(start) || !Number.isFinite(end)) return;
    if (!audioEl.paused && activeSeg?.kind === kind && activeSeg.id === id) {
      activeSeg = null;
      clearSegTimer();
      audioEl.muted = false;
      audioEl.pause();
      syncSegHighlights();
      return;
    }
    clearSegTimer();
    const attempt = { kind, id, label, start, end, pendingSeek: start, seekingToTarget: true, startedAt: Date.now() };
    activeSeg = attempt;
    audioEl.muted = true;
    if (audioEl.readyState >= 1) {
      try {
        audioEl.currentTime = start;
        attempt.pendingSeek = null;
      } catch {}
    }
    syncSegHighlights();
    audioEl.play().then(() => {
      if (activeSeg !== attempt) return;
      if (attempt.pendingSeek !== null && audioEl.readyState >= 1) {
        const target = attempt.pendingSeek;
        attempt.pendingSeek = null;
        attempt.seekingToTarget = true;
        attempt.startedAt = Date.now();
        try { audioEl.currentTime = target; } catch {}
      }
      tickSeg();
    }).catch(() => {
      if (activeSeg === attempt) {
        activeSeg = null;
        clearSegTimer();
        audioEl.muted = false;
        syncSegHighlights();
      }
    });
  }

  function syncDock() {
    if (!audioEl) return;
    const playing = !audioEl.paused && !audioEl.ended;
    dockPlay.textContent = playing ? '⏸' : '▶';
    const cur = audioEl.currentTime || 0;
    const dur = Number.isFinite(audioEl.duration) && audioEl.duration > 0 ? audioEl.duration : (data?.duration || 0);
    dockTime.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;
    const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
    dockFill.style.width = `${pct}%`;
    dockTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
    const rate = audioEl.playbackRate || 1;
    if (dockSpeed && DOCK_SPEEDS.includes(Number(rate))) dockSpeed.value = String(rate);
  }

  if (audioUrl) {
    audioEl = host.ownerDocument.createElement('audio');
    audioEl.preload = 'metadata';
    audioEl.controls = true;
    audioEl.src = audioUrl;
    for (const prop of ['preservesPitch', 'webkitPreservesPitch', 'mozPreservesPitch']) {
      if (prop in audioEl) audioEl[prop] = true;
    }
    audioEl.setAttribute('aria-label', audioLabel);
    find('.intermediate-player').append(audioEl);
    if (getRate) applyRate?.(audioEl);
    if (localId) audioEl.addEventListener('play', () => {
      void privateFetch(audioUrl, 'audio/', lifecycle.signal).catch(() => {});
    }, { once:true, signal:lifecycle.signal });
    listen(audioEl, 'play', syncDock);
    listen(audioEl, 'pause', () => {
      syncDock();
      if (activeSeg && activeSeg.pendingSeek === null && !activeSeg.seekingToTarget) {
        activeSeg = null;
        clearSegTimer();
        audioEl.muted = false;
        syncSegHighlights();
      }
    });
    listen(audioEl, 'ended', () => {
      activeSeg = null;
      clearSegTimer();
      audioEl.muted = false;
      syncSegHighlights();
      syncDock();
    });
    listen(audioEl, 'timeupdate', () => { syncDock(); if (activeSeg) tickSeg(); });
    const applyPending = () => {
      syncDock();
      if (activeSeg?.pendingSeek !== null && activeSeg && audioEl.readyState >= 1) {
        const target = activeSeg.pendingSeek;
        activeSeg.pendingSeek = null;
        activeSeg.seekingToTarget = true;
        activeSeg.startedAt = Date.now();
        try { audioEl.currentTime = target; } catch {}
      }
    };
    listen(audioEl, 'loadedmetadata', applyPending);
    listen(audioEl, 'canplay', applyPending);
    listen(audioEl, 'seeked', () => {
      if (!activeSeg) return;
      if (activeSeg.pendingSeek !== null) { applyPending(); return; }
      if (audioEl.currentTime >= activeSeg.start - 1.2 && audioEl.currentTime <= activeSeg.end + 0.25) {
        activeSeg.seekingToTarget = false;
        audioEl.muted = false;
      } else if (Date.now() - activeSeg.startedAt < 1200) {
        try { audioEl.currentTime = activeSeg.start; } catch {}
      } else {
        activeSeg.seekingToTarget = false;
        audioEl.muted = false;
      }
      tickSeg();
    });
    listen(audioEl, 'ratechange', syncDock);
    listen(audioEl, 'playing', () => { audioStatus.textContent = ''; });
    listen(audioEl, 'error', () => {
      if (localId && listeningMeta?.url && audioEl.getAttribute('src') === audioUrl) {
        audioEl.src = listeningMeta.url;
      } else showRecordingError(audioStatus, audioEl);
    });
    syncDock();
  }

  listen(dockPlay, 'click', () => {
    if (!audioEl) return;
    activeSeg = null;
    clearSegTimer();
    audioEl.muted = false;
    syncSegHighlights();
    if (audioEl.paused) audioEl.play().catch(() => {});
    else audioEl.pause();
  });

  listen(dockLoop, 'click', () => {
    loopLine = !loopLine;
    dockLoop.setAttribute('aria-pressed', String(loopLine));
    syncSegHighlights();
  });

  listen(dockSpeed, 'change', () => {
    if (!audioEl) return;
    const next = Number(dockSpeed.value) || 1;
    audioEl.defaultPlaybackRate = next;
    audioEl.playbackRate = next;
    for (const prop of ['preservesPitch', 'webkitPreservesPitch', 'mozPreservesPitch']) {
      if (prop in audioEl) audioEl[prop] = true;
    }
    try { localStorage.setItem('jp-study-narration-rate-v1', String(next)); } catch {}
    syncDock();
  });

  listen(dockTrack, 'click', event => {
    if (!audioEl) return;
    const dur = Number.isFinite(audioEl.duration) && audioEl.duration > 0 ? audioEl.duration : (data?.duration || 0);
    if (!dur) return;
    activeSeg = null;
    clearSegTimer();
    audioEl.muted = false;
    syncSegHighlights();
    const rect = dockTrack.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    audioEl.currentTime = ratio * dur;
    syncDock();
  });

  const grammar = mountGrammarNotes(root,key,{
    toggle:find('[data-listening-grammar]'), signal:lifecycle.signal,
    targets:() => dialogueGrammarTargets(titleEl,dialogueEl)
  });
  const quizGrammar = listeningReviewNotes(key,activitiesEl,lifecycle,'[data-grammar-context]');
  const focusGrammar = listeningReviewNotes(key,focusEl,lifecycle,'[data-grammar-context]');

  // Secondary tab switching
  function selectTab(next) {
    activeTab = ['dialogue', 'activities', 'focus'].includes(next) ? next : 'dialogue';
    root.querySelectorAll('[data-listen-pane]').forEach(pane => {
      pane.hidden = pane.dataset.listenPane !== activeTab;
    });
    root.querySelectorAll('[data-listen-tab]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.listenTab === activeTab));
    });
    if (moreDetails) {
      moreDetails.classList.toggle('is-active', activeTab === 'focus');
      moreDetails.open = false;
    }
    if (activeTab === 'activities') {
      dirCtrl?.updateActive();
    } else {
      dirCtrl?.closeSheet(false);
    }
    grammar.refresh();
    quizGrammar.refresh();
    focusGrammar.refresh();
  }

  root.querySelectorAll('[data-listen-tab]').forEach(btn => {
    listen(btn, 'click', () => selectTab(btn.dataset.listenTab));
  });

  // Quick toggles: 假名 | 全文翻譯 | 底線句 (fixed labels!)
  const furiBtn = find('[data-toggle-furigana]');
  const transBtn = find('[data-toggle-translation]');
  const underBtn = find('[data-toggle-underlines]');

  listen(furiBtn, 'click', () => {
    showFurigana = !showFurigana;
    furiBtn.setAttribute('aria-pressed', String(showFurigana));
    renderDialogue();
    if (data?.title) titleEl.innerHTML = renderTitleHtml(data.title, data.titleTokens, showFurigana);
    grammar.refresh();
  });

  listen(transBtn, 'click', () => {
    showAllTrans = !showAllTrans;
    transBtn.setAttribute('aria-pressed', String(showAllTrans));
    if (!showAllTrans) peekedLines.clear();
    renderDialogue();
  });

  listen(underBtn, 'click', () => {
    showUnderlines = !showUnderlines;
    underBtn.setAttribute('aria-pressed', String(showUnderlines));
    dialogueEl.classList.toggle('is-hiding-underlines', !showUnderlines);
  });

  // Focus expression dialog
  function syncModalStar() {
    if (!activeModalFocusId) return;
    const starred = stars.has(activeModalFocusId);
    modalStarBtn.textContent = starred ? '★ 已收藏' : '☆ 收藏這句';
    modalStarBtn.setAttribute('aria-pressed', String(starred));
  }

  function openFocusDialog(focusId) {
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
    if (!focusDialog.open) focusDialog.showModal?.();
  }

  function closeFocusDialog() {
    if (focusDialog.open) focusDialog.close();
    activeModalFocusId = null;
  }

  listen(find('[data-modal-close]'), 'click', closeFocusDialog);
  listen(find('[data-modal-done]'), 'click', closeFocusDialog);
  listen(focusDialog, 'click', event => {
    if (event.target === focusDialog) closeFocusDialog();
  });
  listen(modalStarBtn, 'click', () => {
    if (!activeModalFocusId) return;
    if (stars.has(activeModalFocusId)) stars.delete(activeModalFocusId);
    else stars.add(activeModalFocusId);
    writeStars(key, stars);
    syncModalStar();
    renderFocus();
  });

  function findLineForFocus(focusId) {
    const lineId = data?.focusExpressions?.find(item => item.id === focusId)?.lineId;
    for (const sc of data?.scenes || []) {
      for (const ln of sc.lines || []) {
        if (ln.id === lineId || findLineFocusId(ln.tokens) === focusId) return ln;
      }
    }
    return null;
  }

  function renderDialogue() {
    if (!data?.scenes?.length) return;
    dialogueEl.classList.toggle('is-hiding-underlines', !showUnderlines);
    const speakerTones = new Map();
    for (const sc of data.scenes) {
      for (const ln of sc.lines) {
        if (!speakerTones.has(ln.speaker)) speakerTones.set(ln.speaker, speakerTones.size % 3);
      }
    }
    dialogueEl.innerHTML = data.scenes.map((scene, sIdx) => `<section class="jpy5-scene-block">
      <header class="jpy5-scene-head">
        <div class="jpy5-scene-title"><span lang="ja">${html(scene.label)}</span>${scene.zhLabel ? ` · ${html(scene.zhLabel)}` : ''}</div>
        ${audioUrl && Number.isFinite(scene.start) && Number.isFinite(scene.end)
          ? `<button type="button" class="jpy5-scene-play" data-play-scene="${html(scene.id)}" aria-pressed="${activeSeg?.kind === 'scene' && activeSeg.id === scene.id}" aria-label="播放場景 ${sIdx + 1}">▶ 播放本段</button>`
          : ''}
      </header>
      <div class="jpy5-dialogue-list">
        ${scene.lines.map(line => {
          const isPeeked = showAllTrans || peekedLines.has(line.id);
          const isPlaying = activeSeg?.kind === 'line' && activeSeg.id === line.id;
          const canPlay = audioUrl && Number.isFinite(line.start) && Number.isFinite(line.end);
          const focusId = findLineFocusId(line.tokens);
          const tone = speakerTones.get(line.speaker) ?? 0;
          return `<article class="jpy5-dialogue-card${isPlaying ? ' is-playing' : ''}" data-line-id="${html(line.id)}">
            <div class="jpy5-dialogue-head">
              <span class="jpy5-speaker-badge" data-speaker-tone="${tone}" lang="ja">${renderSpeakerLabel(line.speaker, showFurigana)}</span>
              <div class="jpy5-line-tools">
                ${canPlay ? `<button type="button" class="jpy5-line-btn" data-play-line="${html(line.id)}" aria-pressed="${isPlaying}" title="播放這一句" aria-label="播放這一句">${isPlaying ? '⏹' : '▶'}</button>` : ''}
                <button type="button" class="jpy5-line-btn" data-peek-line="${html(line.id)}" aria-pressed="${isPeeked}" title="查看翻譯">譯</button>
                ${focusId ? `<button type="button" class="jpy5-line-btn" data-focus-id="${html(focusId)}" title="表現筆記" aria-label="查看表現筆記">筆</button>` : ''}
              </div>
            </div>
            <p class="jpy5-utterance" lang="ja">${renderTokenList(line.tokens, showFurigana, 'jpy5-focus-phrase')}</p>
            ${isPeeked && line.zh ? `<p class="jpy5-line-zh">${html(line.zh)}</p>` : ''}
          </article>`;
        }).join('')}
      </div>
    </section>`).join('');
    grammar.refresh();
  }

  listen(dialogueEl, 'click', event => {
    const focusBtn = event.target.closest('[data-focus-id]');
    if (focusBtn) {
      openFocusDialog(focusBtn.dataset.focusId);
      return;
    }
    const playSceneBtn = event.target.closest('[data-play-scene]');
    if (playSceneBtn) {
      const scene = data?.scenes?.find(s => s.id === playSceneBtn.dataset.playScene);
      if (scene) playSeg('scene', scene.id, scene.label, scene.start, scene.end);
      return;
    }
    const playLineBtn = event.target.closest('[data-play-line]');
    if (playLineBtn) {
      for (const sc of data?.scenes || []) {
        const line = sc.lines.find(l => l.id === playLineBtn.dataset.playLine);
        if (line) {
          playSeg('line', line.id, line.speaker, line.start, line.end);
          return;
        }
      }
      return;
    }
    const peekBtn = event.target.closest('[data-peek-line]');
    if (peekBtn) {
      const id = peekBtn.dataset.peekLine;
      if (showAllTrans) {
        showAllTrans = false;
        transBtn.setAttribute('aria-pressed', 'false');
        for (const sc of data?.scenes || []) {
          for (const ln of sc.lines) if (ln.id !== id) peekedLines.add(ln.id);
        }
      } else if (peekedLines.has(id)) {
        peekedLines.delete(id);
      } else {
        peekedLines.add(id);
      }
      renderDialogue();
    }
  });

  function renderActivities() {
    const trigger = activitiesPane.querySelector('.jpy5-toc-trigger');
    const sections = data?.part2?.sections || [];
    if (!sections.length) {
      activitiesEl.innerHTML = '<div class="jpy5-empty-card"><p>本課暫未加入課本活動。</p></div>';
      return;
    }
    const total = sections.reduce((acc, s) => acc + s.questions.length, 0);
    const correctCount = sections.reduce((acc, s) => acc + s.questions.filter(q => answers.get(q.id) === q.answer).length, 0);
    activitiesEl.innerHTML = `<div class="jpy5-activity-banner">
      <p>${html(data.part2.intro || '2. 聞いてみましょう')}</p>
      <div class="jpy5-activity-score">
        <span>答對 ${correctCount} / ${total} 題</span>
        ${answers.size ? '<button type="button" class="jpy5-secondary-btn" data-reset-activities>重新作答</button>' : ''}
      </div>
    </div>
    ${sections.map(sec => {
      const cleanLabel = sec.id === 'content' ? '內容理解' : sec.id === 'expression' ? '表現理解' : sec.title;
      return `<section class="jpy5-activity-section" id="l05-listen-sec-${html(sec.id)}" tabindex="-1">
        <h2>2. 聞いてみましょう · ${html(cleanLabel)}</h2>
        ${sec.questions.map(q => {
          const chosen = answers.has(q.id) ? answers.get(q.id) : null;
          const isBinary = q.options.length === 2;
          return `<article class="jpy5-question-card">
            <p class="jpy5-question-prompt"${chosen !== null ? ' data-grammar-context="listening-question"' : ''}>${html(q.prompt)}</p>
            ${q.promptZh ? `<p>${html(q.promptZh)}</p>` : ''}
            <div class="jpy5-choice-grid${isBinary ? ' is-binary' : ''}">
              ${q.options.map((opt, idx) => {
                let cls = 'jpy5-choice-btn';
                if (chosen !== null) {
                  if (idx === q.answer) cls += ' is-correct';
                  else if (idx === chosen) cls += ' is-wrong';
                }
                const tag = chosen !== null ? 'div' : 'button';
                const action = chosen !== null ? '' : ` type="button" data-quiz-q="${html(q.id)}" data-quiz-opt="${idx}"`;
                return `<${tag}${action} class="${cls}">
                  ${isBinary ? '' : `<span class="jpy5-choice-letter">${String.fromCharCode(65 + idx)}</span>`}
                  <span${chosen !== null ? ' data-grammar-context="listening-choice"' : ''}>${html(opt)}</span>
                </${tag}>`;
              }).join('')}
            </div>
            ${chosen !== null ? `<div class="jpy5-feedback-box${chosen === q.answer ? '' : ' is-wrong'}">
              <strong>${chosen === q.answer ? '答對了' : '再核對原對話'}：</strong><span data-grammar-context="listening-feedback">${html(q.explain)}</span>
            </div>` : ''}
          </article>`;
        }).join('')}
      </section>`;
    }).join('')}`;

    if (!dirCtrl) {
      dirCtrl = mountJpy5Directory({
        host: activitiesPane,
        sidebarMount: activitiesEl,
        title: '課本活動目錄',
        ariaLabel: '課本活動目錄',
        idPrefix: 'l05-listen-toc',
        signal: lifecycle.signal,
        items: sections.map((sec, idx) => ({
          targetId: `l05-listen-sec-${sec.id}`,
          group: '2. 聞いてみましょう',
          badge: `${idx + 1}`,
          label: sec.id === 'content' ? '內容理解' : sec.id === 'expression' ? '表現理解' : sec.title,
          meta: `${sec.questions.length} 題`
        }))
      });
    } else {
      dirCtrl.updateActive();
    }
    const menu = trigger || activitiesPane.querySelector('.jpy5-toc-trigger');
    if (menu) activitiesEl.querySelector('.jpy5-activity-banner').append(menu);
    quizGrammar.refresh();
  }

  listen(activitiesEl, 'click', event => {
    if (event.target.closest('[data-reset-activities]')) {
      answers.clear();
      writeListeningAnswers(key, answers);
      renderActivities();
      return;
    }
    const optBtn = event.target.closest('[data-quiz-q]');
    if (!optBtn) return;
    answers.set(optBtn.dataset.quizQ, Number(optBtn.dataset.quizOpt));
    writeListeningAnswers(key, answers);
    renderActivities();
  });

  function renderFocus() {
    const list = data?.focusExpressions || [];
    if (!list.length) {
      focusEl.innerHTML = '<div class="jpy5-empty-card"><p>本課暫未加入重點句子。</p></div>';
      return;
    }
    focusEl.innerHTML = `<div class="jpy5-grammar-main">
      ${list.map(item => {
        const starred = stars.has(item.id);
        const line = findLineForFocus(item.id);
        const canPlay = line && audioUrl && Number.isFinite(line.start) && Number.isFinite(line.end);
        const isPlaying = line && activeSeg?.kind === 'line' && activeSeg.id === line.id;
        return `<article class="jpy5-note-card">
          <div class="jpy5-note-topline">
            <span class="jpy5-note-num">重點表現 ${html(item.num)}</span>
            <div style="display:flex;gap:6px;align-items:center">
              ${canPlay ? `<button type="button" class="jpy5-secondary-btn" data-play-line="${html(line.id)}" data-focus-play aria-pressed="${isPlaying}">${isPlaying ? '⏹ 停止' : '▶ 聽原句'}</button>` : ''}
              <button type="button" class="jpy5-secondary-btn" data-star-id="${html(item.id)}" aria-pressed="${starred}" aria-label="收藏重點句">${starred ? '★ 已收藏' : '☆ 收藏'}</button>
            </div>
          </div>
          <h2 class="jpy5-note-pattern" lang="ja" data-grammar-context="listening-focus">${html(item.jp)}</h2>
          <p class="jpy5-note-meaning">${html(item.zh)}</p>
          <div class="jpy5-note-formation"><strong>使用情境</strong>${html(item.use)}</div>
          <p style="margin:0;line-height:1.75;font-size:.92rem">${html(item.point)}</p>
        </article>`;
      }).join('')}
    </div>`;
    focusGrammar.refresh();
  }

  listen(focusEl, 'click', event => {
    const starBtn = event.target.closest('[data-star-id]');
    if (starBtn) {
      const id = starBtn.dataset.starId;
      if (stars.has(id)) stars.delete(id);
      else stars.add(id);
      writeStars(key, stars);
      renderFocus();
      return;
    }
    const playBtn = event.target.closest('[data-play-line]');
    if (playBtn) {
      for (const sc of data?.scenes || []) {
        const line = sc.lines.find(l => l.id === playBtn.dataset.playLine);
        if (line) {
          playSeg('line', line.id, line.speaker, line.start, line.end);
          return;
        }
      }
    }
  });

  async function loadDialogue() {
    const dialogueId = module?.dialogueId || lesson?.local?.listening?.dialogueId;
    const cloudUrl = listeningMeta?.publicListening;
    let loaded = null;
    if (dialogueId) {
      try {
        const response = await privateFetch(assetUrl(dialogueId), 'application/json');
        loaded = await response.json();
      } catch {
        loaded = null;
      }
    }
    if (!matchingDialogue(loaded, key) && localPreview && !lifecycle.signal.aborted) {
      try {
        const response = await privateFetch(`/__local/dialogue/${key}.json`, 'application/json', lifecycle.signal);
        if (response.ok) loaded = await response.json();
      } catch { /* A preview without local scripts can still use public listening. */ }
    }
    if (!matchingDialogue(loaded, key) && cloudUrl && !lifecycle.signal.aborted) {
      try {
        const res = await fetch(cloudUrl, { cache: 'no-cache', mode: 'cors', credentials: 'omit', signal: lifecycle.signal });
        if (res.ok) loaded = await res.json();
      } catch {
        loaded = null;
      }
    }
    if (lifecycle.signal.aborted) return;
    const actTab = root.querySelector('[data-listen-tab="activities"]');
    if (!matchingDialogue(loaded, key)) {
      selectTab('dialogue');
      statusEl.hidden = true;
      pillsEl.hidden = true;
      dialogueEl.hidden = false;
      if (actTab) actTab.hidden = true;
      if (moreDetails) moreDetails.hidden = true;
      dialogueEl.innerHTML = `<article class="jpy5-empty-card">
        <h2 style="margin:0 0 8px;font-size:1.1rem">暫時未能載入第 ${lessonNumber} 課會話</h2>
        <p>請檢查連線後重試，或先溫習本課閱讀。</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <button class="jpy5-primary-btn" type="button" data-retry-dialogue>重新載入會話</button>
          <a class="jpy5-secondary-btn" href="${lessonUrl(key, 'reading')}">前往本課閱讀 →</a>
        </div>
      </article>`;
      const retry = dialogueEl.querySelector('[data-retry-dialogue]');
      retry.addEventListener('click', () => {
        retry.disabled = true;
        retry.textContent = '載入中…';
        void loadDialogue();
      }, { once:true, signal:lifecycle.signal });
      return;
    }
    if (actTab) actTab.hidden = false;
    if (moreDetails) moreDetails.hidden = false;
    data = normaliseListening(loaded);
    statusEl.hidden = true;
    pillsEl.hidden = false;
    dialogueEl.hidden = false;
    if (data.title) titleEl.innerHTML = renderTitleHtml(data.title, data.titleTokens, showFurigana);
    if (data.printedPages?.length) {
      sourceNoteEl.textContent = `大家的日本語 ${course}，第 ${lessonNumber} 課「話す・聞く」（印刷第 ${data.printedPages.join('、')} 頁）。原聲（${data.trackLabel || 'MP3 18'}）由天天日文提供。`;
    }
    syncDock();
    renderDialogue();
    renderActivities();
    renderFocus();
  }

  selectTab('dialogue');
  void loadDialogue();

  return {
    focusTarget: titleEl,
    dispose() {
      dirCtrl?.dispose();
      lifecycle.abort();
      clearSegTimer();
      if (audioEl) {
        audioEl.pause();
        audioEl.removeAttribute('src');
        audioEl.load();
      }
    }
  };
}
