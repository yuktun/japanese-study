import { readerBlocks, parseCourseRoute } from './course-catalog.mjs';
import { hiraganaReading, renderReaderBlocks, renderReaderStudy, sentenceRanges, validateReaderStudy, verifiedRanges } from './lesson-reader.mjs';
import { mountParagraphAudio } from './paragraph-audio.mjs';
import { renderReadingPractice, validateReadingPractice } from './reading-practice.mjs';
import { fetchPublicReader, mountReaderShell, prepareReaderRecording, removeReaderShell } from './reader-shell.mjs';
import { getIntermediateReadingLesson, isIntermediateReaderRoute } from './intermediate-reading-lessons.mjs';

const PRACTICE_MODES = new Set(['questions', 'evidence', 'vocabulary', 'exam', 'wrong']);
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
  const extensionDetails = find('.intermediate-extra-practice');
  const extensionBody = find('[data-intermediate-extension]');
  const status = find('.intermediate-reader-status');
  const retry = find('[data-reader-retry]');
  const signIn = find('[data-reader-sign-in]');
  const display = find('[data-reader-display]');
  const displayGroup = find('[data-reader-display-group]');
  const displaySettings = find('[data-reader-display-settings]');
  const translation = find('[data-reader-translation]');
  const furigana = find('[data-reader-furigana]');
  const shadowing = find('[data-reader-sentences]');
  const modeButtons = [...root.querySelectorAll('[data-reader-mode]')];
  const toolbar = find('[data-intermediate-controls]');
  const content = find('.intermediate-content');
  const smaller = find('[data-reader-smaller]');
  const larger = find('[data-reader-larger]');
  const lifecycle = new AbortController();
  const listen = (element, type, handler) => element.addEventListener(type, handler, { signal: lifecycle.signal });
  const protectedArticle = !options.local && !metadata.publicReader;
  let accountId = options.getAccountId();
  let official;
  let rendered = false;
  let practiceController;
  let extensionController;
  let segmentController;
  let translations = [];
  let audioRequest;
  let articleRequest;
  let articleSettled = false;
  let articleAbort;
  let extensionRequest;
  let extensionAbort;
  let hash;
  let mode = 'original';
  let linkedPractice;
  let practiceMode = 'questions';
  let extensionFromLink = false;
  let showTranslation = false;
  let sourceMounted = false;
  let sourceCleanup;
  let showSentences = savedPreference(SHADOWING_KEY, 'jp-study-lesson5-shadowing-v1') !== 'off';
  const savedSize = Number(savedPreference(TEXT_SIZE_KEY, 'jp-study-lesson5-text-size-v1'));
  let size = savedSize >= 0.95 && savedSize <= 1.9 ? savedSize : 1.15;

  function ensureAudio() {
    if (!metadata.recording?.url) return null;
    audioRequest ??= (async () => {
      const localRecording = options.local && await options.getAudio(metadata, lifecycle.signal).catch(() => null);
      if (lifecycle.signal.aborted) return null;
      const localSource = localRecording?.source;
      const source = localSource || metadata.recording.url;
      const audio = prepareReaderRecording(root, source, options.local && !localSource ? 'none' : 'metadata');
      options.applyRate(audioEntry, audio);
      return { audio, matchesRecording: !localSource || Boolean(localRecording?.matchesRecording) };
    })().catch(() => null);
    return audioRequest;
  }

  function setDisplayOpen(open) {
    display.setAttribute('aria-expanded', String(open));
    displaySettings.hidden = !open;
  }

  function selectMode(next) {
    const isPractice = next === 'practice' && Boolean(official);
    mode = isPractice ? 'practice' : 'original';
    body.hidden = !rendered || isPractice;
    practiceBody.hidden = !isPractice;
    for (const button of modeButtons) button.setAttribute('aria-pressed', String(button.dataset.readerMode === mode));
    for (const option of [translation, shadowing, smaller, larger]) option.hidden = isPractice;
    display.disabled = !rendered || (isPractice && furigana.disabled);
    if (!isPractice) {
      practiceController?.stop();
      return;
    }
    segmentController?.stop();
    if (practiceController) practiceController.openMode(practiceMode);
    else practiceController = renderReadingPractice(practiceBody, official, {
      official: true, embedded: true, mode: practiceMode, vocabulary: options.getVocabulary(metadata.key), accountId,
      furigana: furigana.getAttribute('aria-pressed') === 'true',
      onModeChange: changed => { practiceMode = changed; }
    });
  }

  function setTranslation(visible) {
    showTranslation = visible;
    translation.setAttribute('aria-pressed', String(visible && !translation.disabled));
    for (const line of translations) line.hidden = !visible;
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
    if (next === mode) return;
    const needsScroll = content.getBoundingClientRect().top < toolbar.getBoundingClientRect().bottom - 1;
    selectMode(next);
    if (needsScroll) content.scrollIntoView({ block: 'start' });
  }

  function applyLinkedPractice() {
    if (linkedPractice && !official && extensionDetails) {
      extensionFromLink = !extensionDetails.open || extensionFromLink;
      extensionDetails.open = true;
      extensionController?.openMode(linkedPractice);
      void loadExtension();
    } else if (extensionFromLink) {
      extensionDetails.open = false;
      extensionFromLink = false;
    }
  }

  function render({ pages, activities }, signal) {
    const blocks = pages.flatMap(page => page.blocks);
    official = textbookPractice(activities, pages, metadata);
    const annotated = pages.some(page => page.study) || Boolean(find('.official-reader-title rt'));
    if (annotated) {
      const annotatedBlocks = pages.flatMap(page => page.study?.blocks || page.blocks);
      renderReaderStudy(root, { blocks: annotatedBlocks }, {
        toggle: furigana, signal, onFuriganaChange: visible => practiceController?.setFurigana(visible)
      });
    } else renderReaderBlocks(root, blocks);
    const renderedBlocks = [...body.querySelectorAll('[data-block-id]')];
    let offset = 0;
    for (const page of pages) {
      renderedBlocks[offset].dataset.readingPosition = `p-${page.page}`;
      offset += page.blocks.length;
    }
    translations = renderedBlocks.flatMap(block => {
      const text = activities?.translations?.[block.dataset.blockId];
      if (typeof text !== 'string' || !text.trim()) return [];
      const line = document.createElement('p');
      line.className = 'reader-translation';
      line.lang = 'zh-Hant';
      line.textContent = text;
      block.append(line);
      return [line];
    });
    rendered = true;
    for (const button of modeButtons) button.disabled = button.dataset.readerMode === 'practice' && !official;
    translation.disabled = !translations.length;
    furigana.disabled = !annotated;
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
    segmentController = mountParagraphAudio(body, ranges.length ? ranges : localRanges, '', options.getRate, sentences, { sharedAudio: recording.audio });
    shadowing.disabled = !sentences.length;
    shadowing.setAttribute('aria-pressed', String(showSentences && Boolean(sentences.length)));
    segmentController.showSentenceControls(showSentences, { keepParagraphs: true });
  }

  function loadArticle() {
    if (articleRequest) return articleRequest;
    const request = new AbortController();
    articleAbort = request;
    const { signal } = request;
    const startRequest = early;
    early = undefined;
    if (startRequest) signal.addEventListener('abort', startRequest.cancel, { once: true });
    articleSettled = false;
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
        await loadSegmentControls(pages, signal).catch(() => {});
      } catch {
        if (signal.aborted) return;
        status.textContent = '暫時未能載入課文，請重試。';
        retry.hidden = false;
        articleRequest = undefined;
      } finally {
        if (startRequest) signal.removeEventListener('abort', startRequest.cancel);
        if (!signal.aborted) {
          articleSettled = true;
          applyLinkedPractice();
        }
      }
    })();
    return articleRequest;
  }

  function loadExtension() {
    if (!extensionBody) return;
    if (extensionRequest) return extensionRequest;
    const request = new AbortController();
    extensionAbort = request;
    const { signal } = request;
    extensionBody.textContent = '正在載入延伸閱讀…';
    extensionRequest = (async () => {
      try {
        let data = options.getReading(metadata.extension);
        if (!data) {
          const response = await fetch(metadata.extension, { cache: 'no-cache', signal });
          if (!response.ok) throw new Error('Missing extension');
          data = await response.json();
        }
        if (signal.aborted) return;
        const extension = validateReadingPractice(data, metadata.key);
        if (!extension) throw new Error('Invalid extension');
        extensionController = renderReadingPractice(extensionBody, extension, {
          hideSpeech: true, bilingualTranslation: true, vocabulary: options.getVocabulary(metadata.key), accountId,
          mode: official ? undefined : linkedPractice
        });
      } catch {
        if (signal.aborted) return;
        extensionBody.textContent = '暫時未能載入延伸閱讀。';
        extensionRequest = undefined;
      }
    })();
    return extensionRequest;
  }

  function stop() {
    setDisplayOpen(false);
    segmentController?.stop();
    audioEntry.querySelector('audio')?.pause();
    practiceController?.stop();
    extensionController?.stop();
  }

  function clearPractice() {
    practiceController?.dispose();
    extensionController?.dispose();
    practiceBody.replaceChildren();
    extensionBody?.replaceChildren();
    extensionAbort?.abort();
    practiceController = undefined;
    extensionController = undefined;
    extensionRequest = undefined;
  }

  function refreshAccount() {
    const next = options.getAccountId();
    if (next === accountId) return;
    accountId = next;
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
      body.replaceChildren();
      for (const button of [...modeButtons, furigana, shadowing, translation]) button.disabled = true;
      shadowing.setAttribute('aria-pressed', 'false');
    }
    selectMode(mode);
    if (root.dataset.view !== 'reading') return;
    if (protectedArticle) void loadArticle();
    if (extensionDetails?.open) void loadExtension();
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
  listen(display, 'click', () => setDisplayOpen(displaySettings.hidden));
  listen(translation, 'click', toggleTranslation);
  function dismissDisplayFromOutside(event) {
    if (!displaySettings.hidden && !displayGroup.contains(event.target)) setDisplayOpen(false);
  }
  listen(document, 'click', dismissDisplayFromOutside);
  listen(document, 'focusin', dismissDisplayFromOutside);
  listen(document, 'keydown', event => {
    if (event.key !== 'Escape' || displaySettings.hidden) return;
    event.preventDefault();
    setDisplayOpen(false);
    display.focus({ preventScroll: true });
  });
  listen(shadowing, 'click', () => {
    showSentences = !showSentences;
    try { localStorage.setItem(SHADOWING_KEY, showSentences ? 'on' : 'off'); } catch {}
    shadowing.setAttribute('aria-pressed', String(showSentences));
    segmentController?.showSentenceControls(showSentences, { keepParagraphs: true });
  });
  listen(smaller, 'click', () => resize(-0.15));
  listen(larger, 'click', () => resize(0.15));
  if (extensionDetails) listen(extensionDetails, 'toggle', () => {
    if (extensionDetails.open) void loadExtension();
    else extensionController?.stop();
  });

  return {
    root, metadata, stop, refreshAccount,
    show(route) {
      const changedModule = root.dataset.view !== route.module;
      if (changedModule || hash !== location.hash) setDisplayOpen(false);
      if (changedModule) {
        segmentController?.stop();
        practiceController?.stop();
        extensionController?.stop();
      }
      root.dataset.view = route.module;
      if (route.module === 'listening') return ensureAudio();
      if (!sourceMounted) {
        sourceMounted = true;
        sourceCleanup = options.mountSourceDetails?.(find('[data-intermediate-source]'), metadata);
      }
      void ensureAudio();
      if (changedModule || hash !== location.hash) {
        linkedPractice = PRACTICE_MODES.has(route.mode) ? route.mode : undefined;
        if (linkedPractice) practiceMode = linkedPractice;
        setTranslation(route.mode === 'translation');
        selectMode(linkedPractice ? 'practice' : 'original');
        if (articleSettled) applyLinkedPractice();
      }
      hash = location.hash;
      return loadArticle();
    },
    updateVocabulary() {
      const vocabulary = options.getVocabulary(metadata.key);
      practiceController?.setVocabulary(vocabulary);
      extensionController?.setVocabulary(vocabulary);
    },
    dispose() {
      stop();
      lifecycle.abort();
      articleAbort?.abort();
      early?.cancel();
      clearPractice();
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
