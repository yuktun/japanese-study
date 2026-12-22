import { mountGrammarNotes, readerGrammarTargets } from './grammar-notes.mjs';
import { updatePracticeGrammar, clearPracticeGrammar } from './practice-grammar.mjs';
import { readerBlocks, parseCourseRoute } from './course-catalog.mjs';
import { hiraganaReading, renderReaderBlocks, renderReaderStudy, sentenceRanges, validateReaderStudy, verifiedRanges } from './lesson-reader.mjs';
import { bindJpy5Header, CIRCLED_NUMBERS, createJpy5SourcePreviewModal, isJpy5PilotLesson } from './jpy5-pilot.mjs';
import { mountParagraphAudio } from './paragraph-audio.mjs';
import { renderReadingPractice, validateReadingPractice } from './reading-practice.mjs';
import { fetchPublicReader, mountReaderShell, prepareReaderRecording, removeReaderShell } from './reader-shell.mjs';
import { getIntermediateReadingLesson, isIntermediateReaderRoute } from './intermediate-reading-lessons.mjs';
import { escapeHtml as html } from './study-content.mjs';

const PRACTICE_MODES = new Set(['questions', 'wrong']);
const PILOT_PRACTICE_MODES = new Set(['questions', 'wrong', 'evidence', 'vocabulary', 'exam']);
const TEXT_SIZE_KEY = 'jp-study-intermediate-reader-text-size-v1';
const SHADOWING_KEY = 'jp-study-intermediate-reader-shadowing-v1';

function savedPreference(key, legacyKey) {
  try { return localStorage.getItem(key) ?? localStorage.getItem(legacyKey); } catch { return null; }
}

export function textbookPractice(activities, preparedPages, lesson) {
  if (!activities?.translations || !Array.isArray(activities.questions)) return null;
  const paragraphs = preparedPages.flatMap(({ study, blocks }) => blocks.map((block, index) => {
    const notes = study?.blocks[index];
    const speaker = block.speaker ? `${block.speaker}：` : '';
    const tokens = notes ? [
      ...(speaker ? [...(notes.speakerTokens || [block.speaker]), '：'] : []),
      ...notes.sentences.flatMap(sentence => sentence.tokens)
    ].map(token => typeof token === 'string' ? token : { ...token, reading: hiraganaReading(token.reading) }) : undefined;
    return { id: block.id, ja: speaker + block.text, zh: activities.translations[block.id], tokens };
  }));
  return validateReadingPractice({
    key: lesson.key,
    title: activities.title,
    titleTokens: activities.titleTokens,
    guide: activities.guide,
    paragraphs,
    questions: activities.questions.map((question, index) => ({
      ...question, id: `textbook-reading-${index + 1}`, evidence: paragraphs.findIndex(block => block.id === question.evidence)
    }))
  }, lesson.key);
}

function publicReader(value, metadata) {
  if (value?.version !== 1) return null;
  const entries = Array.isArray(value.pages) ? value.pages : [value];
  if (entries.length !== metadata.pages.length) return null;
  const pages = [];
  for (const [index, page] of metadata.pages.entries()) {
    const entry = entries[index];
    const blocks = readerBlocks(entry?.reader, page);
    if (!blocks) return null;
    const study = validateReaderStudy(entry.study, page, blocks);
    pages.push({ ...page, blocks, study });
  }
  return { pages, activities: value };
}

function enhanceReader(root, metadata, options, early) {
  const find = selector => root.querySelector(selector);
  const audioEntry = find('#intermediate-audio-entry');
  const body = find('.reader-body');
  const practiceBody = find('[data-intermediate-practice]');
  const extension = find('[data-reader-extension]');
  const status = find('.intermediate-reader-status');
  const retry = find('[data-reader-retry]');
  const signIn = find('[data-reader-sign-in]');
  const display = find('[data-reader-display]');
  const displayGroup = find('[data-reader-display-group]');
  const displaySettings = find('[data-reader-display-settings]');
  const themeBtn = find('[data-reader-theme]');
  const pickerBtn = find('[data-lesson-picker]');
  const pickerGroup = find('[data-lesson-picker-group]');
  const pickerMenu = find('[data-lesson-picker-menu]');
  const translation = find('[data-reader-translation]');
  const furigana = find('[data-reader-furigana]');
  const shadowing = find('[data-reader-sentences]');
  const grammarBtn = find('[data-reader-grammar]');
  const modeButtons = [...root.querySelectorAll('[data-reader-mode]')];
  const companionTabs = [...root.querySelectorAll('[data-companion-tab]')];
  const bilingualBody = find('[data-intermediate-bilingual]');
  const nextCta = find('[data-reader-next-cta]');
  const goPracticeBtn = find('[data-reader-go-practice]');
  const dockPlay = find('[data-dock-play]');
  const dockLabel = find('[data-dock-label]');
  const dockTime = find('[data-dock-time]');
  const dockTrack = find('[data-dock-track]');
  const dockFill = find('[data-dock-fill]');
  const dockSpeed = find('[data-dock-speed]');
  const dockLoop = find('[data-dock-loop]');
  const toolbar = find('[data-intermediate-controls]');
  const content = find('.intermediate-content');
  const smaller = find('[data-reader-smaller]');
  const larger = find('[data-reader-larger]');
  const isPilot = isJpy5PilotLesson(metadata.key);
  const moreDisclosure = find('[data-reader-more]');
  const pilotModeBtns = [...root.querySelectorAll('[data-jpy5-practice-mode]')];
  const splitMedia = window.matchMedia('(min-width: 960px)');
  const lifecycle = new AbortController();
  const listen = (element, type, handler) => element?.addEventListener(type, handler, { signal: lifecycle.signal });
  const protectedArticle = !options.local && !metadata.publicReader;
  const CIRCLED = CIRCLED_NUMBERS;
  const DOCK_SPEEDS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
  let accountId = options.getAccountId();
  let official;
  let rendered = false;
  let practiceController;
  let extensionController;
  let segmentController;
  let translations = [];
  let peekedBlocks = new Set();
  let loopSentence = false;
  let companionTab = 'practice';
  let audioElement;
  let audioRequest;
  let articleRequest;
  let articleAbort;
  let hash;
  let mode = 'original';
  let linkedPractice;
  let practiceMode = 'questions';
  let savedReadingScrollY = 0;
  let showTranslation = false;
  let sourceMounted = false;
  let sourceCleanup;
  let showSentences = savedPreference(SHADOWING_KEY, 'jp-study-lesson5-shadowing-v1') !== 'off';
  const savedSize = Number(savedPreference(TEXT_SIZE_KEY, 'jp-study-lesson5-text-size-v1'));
  let size = savedSize >= 0.95 && savedSize <= 1.9 ? savedSize : 1.15;
  const sourcePreview = isPilot ? createJpy5SourcePreviewModal(root, lifecycle.signal, { updatePracticeGrammar, clearPracticeGrammar }) : null;
  const headerCtrl = isPilot ? bindJpy5Header(root, {
    signal: lifecycle.signal,
    initialSize: size,
    onSizeChange: nextSize => { size = nextSize; }
  }) : null;

  const grammar = mountGrammarNotes(root, metadata.key, {
    toggle: grammarBtn, signal: lifecycle.signal,
    targets: () => readerGrammarTargets(root),
    onChange: enabled => {
      const active = showSentences && !enabled && !shadowing.disabled;
      shadowing.setAttribute('aria-pressed', String(active));
      segmentController?.showSentenceControls(active, { keepParagraphs: true, preserveParagraphPlayback: true });
    }
  });

  function renderPreviewParagraphsHtml() {
    if (!official?.paragraphs?.length) return '';
    return official.paragraphs.map((p, idx) => {
      const rubyText = Array.isArray(p.tokens)
        ? p.tokens.map(t => typeof t === 'string' ? html(t) : `<ruby>${html(t.text)}<rt>${html(t.reading)}</rt></ruby>`).join('')
        : html(p.ja);
      return `<article class="jpy5-preview-paragraph" data-preview-paragraph="${idx}">
        <span class="jpy5-preview-num">${CIRCLED[idx] || `第 ${idx + 1} 段`}</span>
        <p lang="ja">${rubyText}</p>
      </article>`;
    }).join('');
  }

  function syncPilotModeMenu() {
    if (!isPilot) return;
    for (const btn of pilotModeBtns) {
      btn.setAttribute('aria-pressed', String(btn.dataset.jpy5PracticeMode === practiceMode));
    }
    if (moreDisclosure) {
      moreDisclosure.classList.toggle('is-active', mode === 'practice');
    }
  }

  function fmtTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function syncDock(audio) {
    if (!audio) return;
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (metadata.recording?.duration || 0);
    const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
    if (dockPlay) dockPlay.textContent = audio.paused ? '▶' : '⏸';
    if (dockTime) dockTime.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;
    if (dockFill) dockFill.style.width = `${pct}%`;
    if (dockTrack) dockTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
    if (dockSpeed) {
      const rate = Number(audio.playbackRate || 1);
      if (DOCK_SPEEDS.includes(rate)) dockSpeed.value = String(rate);
    }
  }

  function syncThemeLabel() {
    if (!themeBtn) return;
    const dark = document.documentElement.dataset.theme === 'dark';
    themeBtn.textContent = dark ? '切換紙張模式' : '切換夜間模式';
  }

  function ensureAudio() {
    if (!metadata.recording?.url) return null;
    audioRequest ??= (async () => {
      const localRecording = options.local && await options.getAudio(metadata, lifecycle.signal).catch(() => null);
      if (lifecycle.signal.aborted) return null;
      const localSource = localRecording?.source;
      const source = localSource || metadata.recording.url;
      const audio = prepareReaderRecording(root, source, options.local && !localSource ? 'none' : 'metadata');
      options.applyRate(audioEntry, audio);
      audioElement = audio;
      for (const evt of ['play', 'pause', 'ended', 'timeupdate', 'loadedmetadata', 'ratechange']) {
        listen(audio, evt, () => syncDock(audio));
      }
      syncDock(audio);
      return { audio, matchesRecording: !localSource || Boolean(localRecording?.matchesRecording) };
    })().catch(() => null);
    return audioRequest;
  }

  function setDisplayOpen(open) {
    display?.setAttribute('aria-expanded', String(open));
    if (displaySettings) displaySettings.hidden = !open;
    if (open) syncThemeLabel();
  }

  function setPickerOpen(open) {
    pickerBtn?.setAttribute('aria-expanded', String(open));
    if (pickerMenu) pickerMenu.hidden = !open;
  }

  function ensurePracticeMounted() {
    if (!official) return;
    if (practiceController) {
      practiceController.openMode(practiceMode);
    } else {
      practiceController = renderReadingPractice(practiceBody, official, {
        official: true, embedded: true, jpy5Pilot: isPilot, mode: practiceMode,
        vocabulary: options.getVocabulary(metadata.key), accountId,
        furigana: furigana.getAttribute('aria-pressed') === 'true',
        onOpenSourcePreview: isPilot ? ({ targetParagraphIndex, trigger, allowGrammar }) => {
          sourcePreview?.open({
            paragraphsHtml: renderPreviewParagraphsHtml(),
            targetParagraphIndex,
            allowGrammar, lessonKey: metadata.key,
            furigana: furigana.getAttribute('aria-pressed') === 'true',
            trigger
          });
        } : undefined,
        onModeChange: changed => {
          practiceMode = changed;
          syncPilotModeMenu();
        }
      });
    }
    syncPilotModeMenu();
  }

  function selectCompanionTab(tab) {
    companionTab = tab === 'bilingual' ? 'bilingual' : 'practice';
    root.dataset.companionTab = companionTab;
    for (const button of companionTabs) {
      button.setAttribute('aria-selected', String(button.dataset.companionTab === companionTab));
    }
    const isSplit = splitMedia.matches;
    const showPractice = rendered && Boolean(official) && (isSplit ? companionTab === 'practice' : mode === 'practice');
    const showBilingual = rendered && isSplit && companionTab === 'bilingual';
    practiceBody.hidden = !showPractice;
    if (bilingualBody) bilingualBody.hidden = !showBilingual;
    if (showPractice) ensurePracticeMounted();
  }

  function selectMode(next) {
    const isPractice = next === 'practice' && Boolean(official);
    const isSplit = splitMedia.matches;
    mode = isPractice ? 'practice' : 'original';
    root.dataset.readerModeState = mode;
    body.hidden = !rendered || (!isSplit && isPractice);
    if (nextCta) nextCta.hidden = !rendered || !official || isSplit || isPractice;
    for (const button of modeButtons) button.setAttribute('aria-pressed', String(button.dataset.readerMode === mode));
    if (display) display.disabled = !rendered;
    syncPilotModeMenu();
    if (!isPractice && !isSplit) {
      practiceController?.stop();
    }
    if (isPractice && !isSplit) {
      segmentController?.stop();
      companionTab = 'practice';
    }
    selectCompanionTab(companionTab);
    grammar.refresh();
  }

  function syncTranslations() {
    translation.setAttribute('aria-pressed', String(showTranslation && !translation.disabled));
    for (const entry of translations) {
      const visible = showTranslation || peekedBlocks.has(entry.blockId);
      entry.line.hidden = !visible;
      if (entry.peekBtn) entry.peekBtn.setAttribute('aria-pressed', String(visible));
    }
  }

  function setTranslation(visible) {
    showTranslation = visible;
    if (!visible) peekedBlocks.clear();
    syncTranslations();
  }

  function toggleTranslation() {
    const toolbarBottom = toolbar.getBoundingClientRect().bottom;
    const paragraph = [...body.querySelectorAll('.reader-block > p:not(.reader-translation)')]
      .find(node => node.getBoundingClientRect().bottom > toolbarBottom);
    const before = paragraph?.getBoundingClientRect().top;
    setTranslation(!showTranslation);
    if (paragraph) {
      const offset = paragraph.getBoundingClientRect().top - before;
      if (offset) window.scrollBy({ top: offset, behavior: 'instant' });
    }
  }

  function resize(delta) {
    if (isPilot) {
      headerCtrl?.setSize(size + delta, Boolean(delta));
      return;
    }
    size = Math.min(1.9, Math.max(0.95, Math.round((size + delta) * 100) / 100));
    root.style.setProperty('--intermediate-text-size', `${size}rem`);
    smaller.disabled = size <= 0.95;
    larger.disabled = size >= 1.9;
    if (delta) {
      try { localStorage.setItem(TEXT_SIZE_KEY, String(size)); } catch {}
    }
  }

  function switchMode(next) {
    setDisplayOpen(false);
    headerCtrl?.closeMenus();
    if (next === mode) return;
    if (isPilot && !splitMedia.matches) {
      if (mode === 'original' && next === 'practice') {
        savedReadingScrollY = window.scrollY;
      }
      selectMode(next);
      if (next === 'original') {
        window.scrollTo({ top: savedReadingScrollY, behavior: 'instant' });
      } else {
        const needsScroll = content.getBoundingClientRect().top < 0;
        if (needsScroll) content.scrollIntoView({ block: 'start' });
      }
      return;
    }
    const needsScroll = content.getBoundingClientRect().top < toolbar.getBoundingClientRect().bottom - 1;
    selectMode(next);
    if (needsScroll) content.scrollIntoView({ block: 'start' });
  }

  function render({ pages, activities }, signal) {
    const blocks = pages.flatMap(page => page.blocks);
    official = textbookPractice(activities, pages, metadata);
    const annotated = pages.some(page => page.study) || Boolean(find('.official-reader-title rt'));
    if (annotated) {
      const annotatedBlocks = pages.flatMap(page => page.study?.blocks || page.blocks);
      renderReaderStudy(root, { blocks: annotatedBlocks }, {
        toggle: furigana, signal, onFuriganaChange: visible => {
          practiceController?.setFurigana(visible);
          sourcePreview?.setFurigana(visible);
        }
      });
    } else renderReaderBlocks(root, blocks);
    const renderedBlocks = [...body.querySelectorAll('[data-block-id]')];
    let offset = 0;
    for (const page of pages) {
      renderedBlocks[offset].dataset.readingPosition = `p-${page.page}`;
      offset += page.blocks.length;
    }
    peekedBlocks.clear();
    translations = renderedBlocks.flatMap((block, index) => {
      const blockId = block.dataset.blockId;
      const head = document.createElement('div');
      head.className = 'reader-block-head';
      const badgeEl = document.createElement('span');
      badgeEl.className = 'reader-block-badge';
      badgeEl.textContent = CIRCLED[index] || `第 ${index + 1} 段`;
      const actionsEl = document.createElement('div');
      actionsEl.className = 'reader-block-actions';
      head.append(badgeEl, actionsEl);
      block.prepend(head);

      const text = activities?.translations?.[blockId];
      if (typeof text !== 'string' || !text.trim()) return [];
      const peekBtn = document.createElement('button');
      peekBtn.type = 'button';
      peekBtn.className = 'paragraph-peek-button';
      peekBtn.textContent = '譯';
      peekBtn.setAttribute('aria-pressed', 'false');
      peekBtn.setAttribute('aria-label', `顯示或隱藏第 ${index + 1} 段繁中翻譯`);
      listen(peekBtn, 'click', () => {
        if (showTranslation) {
          showTranslation = false;
          for (const entry of translations) {
            if (entry.blockId !== blockId) peekedBlocks.add(entry.blockId);
          }
        } else if (peekedBlocks.has(blockId)) {
          peekedBlocks.delete(blockId);
        } else {
          peekedBlocks.add(blockId);
        }
        syncTranslations();
      });
      actionsEl.append(peekBtn);

      const line = document.createElement('p');
      line.className = 'reader-translation';
      line.lang = 'zh-Hant';
      line.textContent = text;
      block.append(line);
      return [{ blockId, index, text, line, peekBtn }];
    });

    if (bilingualBody) {
      bilingualBody.replaceChildren();
      if (translations.length) {
        for (const entry of translations) {
          const card = document.createElement('article');
          card.className = 'bilingual-card';
          const h3 = document.createElement('h3');
          h3.textContent = `第 ${CIRCLED[entry.index] || entry.index + 1} 段翻譯`;
          const p = document.createElement('p');
          p.lang = 'zh-Hant';
          p.textContent = entry.text;
          card.append(h3, p);
          bilingualBody.append(card);
        }
      } else {
        const empty = document.createElement('p');
        empty.className = 'bilingual-empty';
        empty.textContent = '本課暫未提供逐段繁體中文翻譯。';
        bilingualBody.append(empty);
      }
    }

    rendered = true;
    for (const button of modeButtons) button.disabled = button.dataset.readerMode === 'practice' && !official;
    translation.disabled = !translations.length;
    furigana.disabled = !annotated;
    if (grammarBtn) grammarBtn.disabled = false;
    resize(0);
    setTranslation(showTranslation);
    selectMode(linkedPractice ? 'practice' : mode);
    status.textContent = '';
    retry.hidden = true;
  }

  async function loadSegmentControls(pages, signal) {
    const cues = metadata.recording?.paragraphAudio;
    const blocks = pages.flatMap(page => page.blocks);
    const study = pages.every(page => page.study) && { blocks: pages.flatMap(page => page.study.blocks) };
    const localRanges = pages.flatMap(page => page.ranges || []);
    const [recording, ranges, sentences] = await Promise.all([
      ensureAudio(),
      cues ? verifiedRanges(blocks, cues.ranges, cues.textHash).catch(() => []) : [],
      cues && study ? sentenceRanges(cues, study).catch(() => []) : []
    ]);
    if (signal.aborted || !recording?.matchesRecording || (!ranges.length && !sentences.length && !localRanges.length)) return;
    segmentController = mountParagraphAudio(body, ranges.length ? ranges : localRanges, '', options.getRate, sentences, {
      sharedAudio: recording.audio,
      shouldLoopSentence: () => loopSentence,
      onActiveChange: req => {
        if (!dockLabel) return;
        const defaultLabel = isPilot ? '課本原聲' : '課本原聲 · 點擊句子或播放全文';
        if (!req) dockLabel.textContent = defaultLabel;
        else if (req.label) dockLabel.textContent = `正在朗讀第 ${CIRCLED[req.index] || req.index + 1} 段`;
        else dockLabel.textContent = `逐句點讀 · 第 ${(req.sentenceIndex ?? 0) + 1} 句${loopSentence ? '（重播中）' : ''}`;
      }
    });
    shadowing.disabled = !sentences.length;
    shadowing.setAttribute('aria-pressed', String(showSentences && !grammar.enabled && Boolean(sentences.length)));
    segmentController.showSentenceControls(showSentences && !grammar.enabled, { keepParagraphs: true });
  }

  // The extension has its own questions, history and source label. Never
  // attach the textbook recording or its timing data to this passage.
  function showExtension() {
    if (!extension) return;
    const data = options.getReading(metadata.extension);
    if (!validateReadingPractice(data, metadata.key)) return;
    extension.hidden = false;
    const primary = !rendered && (!retry.hidden || protectedArticle);
    root.toggleAttribute('data-extension-primary', primary);
    if (primary) extension.open = true;
    if (!extension.open || extensionController) return;
    extensionController = renderReadingPractice(find('[data-extension-content]'), data, {
      accountId, vocabulary: options.getVocabulary(metadata.key), bilingualTranslation: true,
      hideSpeech: true, compactToolbar: true
    });
  }
  if (extension) listen(extension, 'toggle', () => {
    if (extension.open) showExtension();
    else extensionController?.stop();
  });

  function loadArticle() {
    if (articleRequest) return articleRequest;
    const request = new AbortController();
    articleAbort = request;
    const { signal } = request;
    const startRequest = early;
    early = undefined;
    if (startRequest) signal.addEventListener('abort', startRequest.cancel, { once: true });
    status.textContent = '正在載入課文…';
    retry.hidden = true;
    signIn.hidden = true;
    articleRequest = (async () => {
      try {
        if (protectedArticle && !accountId) {
          status.textContent = options.signIn ? '用你的 Google 帳戶登入即可閱讀全文。' : '網站文字版需連線並登入。';
          signIn.hidden = !options.signIn;
          return;
        }
        const usePublic = !options.local && metadata.publicReader;
        const value = usePublic
          ? publicReader(await (startRequest?.promise || fetchPublicReader(metadata.publicReader, signal)), metadata)
          : await options.loadReader?.(metadata, signal);
        if (signal.aborted) return;
        const pages = value?.pages?.filter(page => page.blocks?.length);
        if (!pages?.length) {
          if (protectedArticle) {
            status.textContent = '目前登入嘅帳戶未有本課文字版。';
            return;
          }
          throw new Error('Missing reader');
        }
        render({ pages, activities: value.activities }, signal);
        root.removeAttribute('data-extension-primary');
        if (extension) extension.open = false;
        await loadSegmentControls(pages, signal).catch(() => {});
      } catch {
        if (signal.aborted) return;
        status.textContent = '暫時未能載入課文，請重試。';
        retry.hidden = false;
        articleRequest = undefined;
      } finally {
        if (startRequest) signal.removeEventListener('abort', startRequest.cancel);
        if (!signal.aborted) showExtension();
      }
    })();
    return articleRequest;
  }

  function stop() {
    grammar.close();
    setDisplayOpen(false);
    setPickerOpen(false);
    headerCtrl?.closeMenus();
    sourcePreview?.close();
    segmentController?.stop();
    audioEntry.querySelector('audio')?.pause();
    practiceController?.stop();
  }

  function clearPractice() {
    practiceController?.dispose();
    practiceBody.replaceChildren();
    practiceController = undefined;
  }

  function refreshAccount() {
    const next = options.getAccountId();
    if (next === accountId) return;
    accountId = next;
    extensionController?.dispose();
    extensionController = undefined;
    setDisplayOpen(false);
    clearPractice();
    if (protectedArticle) {
      articleAbort?.abort();
      articleRequest = undefined;
      segmentController?.dispose();
      segmentController = undefined;
      official = undefined;
      translations = [];
      rendered = false;
      grammar.setEnabled(false);
      if (grammarBtn) grammarBtn.disabled = true;
      body.replaceChildren();
      for (const button of [...modeButtons, furigana, shadowing, translation]) button.disabled = true;
      shadowing.setAttribute('aria-pressed', 'false');
    }
    selectMode(mode);
    showExtension();
    if (root.dataset.view !== 'reading') return;
    if (protectedArticle) void loadArticle();
  }

  listen(retry, 'click', () => void loadArticle());
  listen(signIn, 'click', async () => {
    signIn.disabled = true;
    const requestedAccount = accountId;
    try { await options.signIn(); }
    catch (error) {
      if (!lifecycle.signal.aborted && requestedAccount === accountId) status.textContent = error.message;
    } finally { signIn.disabled = false; }
  });
  for (const button of modeButtons) listen(button, 'click', () => switchMode(button.dataset.readerMode));
  for (const btn of pilotModeBtns) {
    listen(btn, 'click', () => {
      practiceMode = btn.dataset.jpy5PracticeMode || 'questions';
      if (moreDisclosure) moreDisclosure.open = false;
      ensurePracticeMounted();
      if (!splitMedia.matches) switchMode('practice');
      else {
        syncPilotModeMenu();
        practiceBody.scrollIntoView({ block: 'nearest' });
      }
    });
  }
  for (const button of companionTabs) listen(button, 'click', () => selectCompanionTab(button.dataset.companionTab));
  listen(goPracticeBtn, 'click', () => switchMode('practice'));
  if (!isPilot) {
    listen(display, 'click', () => { setPickerOpen(false); setDisplayOpen(displaySettings.hidden); });
    listen(pickerBtn, 'click', () => { setDisplayOpen(false); setPickerOpen(pickerMenu.hidden); });
    listen(themeBtn, 'click', () => {
      document.getElementById('theme-toggle')?.click();
      syncThemeLabel();
    });
  }
  listen(translation, 'click', toggleTranslation);
  listen(splitMedia, 'change', () => { if (rendered) selectMode(mode); });

  listen(dockPlay, 'click', async () => {
    const rec = await ensureAudio();
    const audio = rec?.audio || audioElement;
    if (!audio) return;
    segmentController?.release?.();
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  });
  listen(dockSpeed, 'change', async () => {
    const rec = await ensureAudio();
    const audio = rec?.audio || audioElement;
    if (!audio) return;
    const nextRate = Number(dockSpeed.value) || 1;
    audio.defaultPlaybackRate = nextRate;
    audio.playbackRate = nextRate;
    for (const prop of ['preservesPitch', 'webkitPreservesPitch', 'mozPreservesPitch']) {
      if (prop in audio) audio[prop] = true;
    }
    const rateSelect = audioEntry.querySelector('.narration-rate select');
    if (rateSelect) {
      rateSelect.value = String(nextRate);
      rateSelect.dispatchEvent(new Event('change'));
    }
    syncDock(audio);
  });
  listen(dockLoop, 'click', () => {
    loopSentence = !loopSentence;
    dockLoop.setAttribute('aria-pressed', String(loopSentence));
  });
  listen(dockTrack, 'click', async event => {
    const rec = await ensureAudio();
    const audio = rec?.audio || audioElement;
    if (!audio) return;
    segmentController?.release?.();
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : (metadata.recording?.duration || 0);
    if (!dur) return;
    const rect = dockTrack.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * dur;
    syncDock(audio);
  });

  if (!isPilot) {
    function dismissDisplayFromOutside(event) {
      if (displaySettings && !displaySettings.hidden && !displayGroup.contains(event.target)) setDisplayOpen(false);
      if (pickerMenu && !pickerMenu.hidden && !pickerGroup.contains(event.target)) setPickerOpen(false);
    }
    listen(document, 'click', dismissDisplayFromOutside);
    listen(document, 'focusin', dismissDisplayFromOutside);
    listen(document, 'keydown', event => {
      if (event.key !== 'Escape') return;
      if (displaySettings && !displaySettings.hidden) {
        event.preventDefault();
        setDisplayOpen(false);
        display.focus({ preventScroll: true });
      } else if (pickerMenu && !pickerMenu.hidden) {
        event.preventDefault();
        setPickerOpen(false);
        pickerBtn.focus({ preventScroll: true });
      }
    });
    listen(smaller, 'click', () => resize(-0.15));
    listen(larger, 'click', () => resize(0.15));
  }
  listen(shadowing, 'click', () => {
    if (grammar.enabled) {
      showSentences = true;
      grammar.setEnabled(false);
    } else showSentences = !showSentences;
    try { localStorage.setItem(SHADOWING_KEY, showSentences ? 'on' : 'off'); } catch {}
    shadowing.setAttribute('aria-pressed', String(showSentences));
    segmentController?.showSentenceControls(showSentences, { keepParagraphs: true });
  });

  return {
    root, metadata, stop, refreshAccount,
    show(route) {
      const changedModule = root.dataset.view !== route.module;
      if (changedModule || hash !== location.hash) {
        setDisplayOpen(false);
        setPickerOpen(false);
      }
      if (changedModule) {
        segmentController?.stop();
        practiceController?.stop();
      }
      root.dataset.view = route.module;
      if (route.module === 'listening') return ensureAudio();
      if (!sourceMounted) {
        sourceMounted = true;
        sourceCleanup = options.mountSourceDetails?.(find('[data-intermediate-source]'), metadata);
      }
      void ensureAudio();
      if (changedModule || hash !== location.hash) {
        const supportedModes = isPilot ? PILOT_PRACTICE_MODES : PRACTICE_MODES;
        linkedPractice = supportedModes.has(route.mode) ? route.mode : undefined;
        if (linkedPractice) practiceMode = linkedPractice;
        setTranslation(route.mode === 'translation');
        selectMode(linkedPractice ? 'practice' : 'original');
      }
      hash = location.hash;
      return loadArticle();
    },
    updateVocabulary() {
      const vocabulary = options.getVocabulary(metadata.key);
      practiceController?.setVocabulary(vocabulary);
      extensionController?.setVocabulary(vocabulary);
      showExtension();
    },
    dispose() {
      stop();
      lifecycle.abort();
      articleAbort?.abort();
      early?.cancel();
      clearPractice();
      extensionController?.dispose();
      segmentController?.dispose();
      sourceCleanup?.();
      removeReaderShell(root);
    }
  };
}

export function initialiseIntermediateReader({ local, loadReader, getAudio, applyRate, getRate, getAccountId, signIn, mountSourceDetails }) {
  const panel = document.querySelector('#lesson-view');
  let early = window.intermediateReaderStartup?.claim();
  let current;
  let managed = false;
  let vocabulary = () => [];
  let getReading;
  const options = {
    local, loadReader, getAudio, applyRate, getRate, getAccountId, signIn, mountSourceDetails,
    getVocabulary: key => vocabulary(key), getReading: path => getReading?.(path)
  };

  function show(route) {
    const metadata = isIntermediateReaderRoute(route) && getIntermediateReadingLesson(route.key);
    if (current && current.metadata !== metadata) {
      current.dispose();
      current = undefined;
    }
    if (early && early.key !== metadata?.key) {
      early.cancel();
      early = undefined;
    }
    if (!metadata) {
      const previous = panel.querySelector('#intermediate-reader-entry');
      if (previous) removeReaderShell(previous);
      return;
    }
    if (!current) {
      const root = mountReaderShell(panel, metadata, route.module);
      current = enhanceReader(root, metadata, options, early);
      early = undefined;
    }
    return current.show(route);
  }

  function beforeBoot() {
    if (managed) return;
    const route = parseCourseRoute(location.hash);
    const match = isIntermediateReaderRoute(route);
    const wasReading = Boolean(panel.querySelector('#intermediate-reader-entry'));
    void show(route);
    if (!match && !wasReading) return;
    panel.classList.toggle('active', Boolean(match));
    document.querySelector('#courses-view').classList.toggle('active', !match);
    if (!match) delete document.documentElement.dataset.intermediateFirstPaint;
  }

  const refreshAccount = () => current?.refreshAccount();
  window.addEventListener('jp-study-account-changed', refreshAccount);
  window.addEventListener('hashchange', beforeBoot);
  window.addEventListener('pagehide', () => {
    if (!managed && !local && current && !current.metadata.publicReader) {
      current.dispose();
      current = undefined;
    } else current?.stop();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) beforeBoot(); });
  beforeBoot();
  return {
    get root() { return current?.root || null; },
    get documentTitle() { return current?.root.querySelector('h1'); },
    show, stop: () => current?.stop(), refreshAccount,
    useCourse({ vocabulary: records, getReading: reading, loadReader: loader }) {
      managed = true;
      window.removeEventListener('hashchange', beforeBoot);
      vocabulary = typeof records === 'function' ? records : () => records || [];
      getReading = reading;
      if (loader) options.loadReader = loader;
      current?.updateVocabulary();
    }
  };
}
