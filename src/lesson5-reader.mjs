import { LESSON5_KEY, lesson5Recording, parseCourseRoute, readerBlocks } from './course-catalog.mjs';
import { hiraganaReading, renderReaderBlocks, renderReaderStudy, sentenceRanges, validateReaderStudy, verifiedRanges } from './lesson-reader.mjs';
import { mountParagraphAudio } from './paragraph-audio.mjs';
import { renderReadingPractice, validateReadingPractice } from './reading-practice.mjs';

const PUBLIC_READER = 'https://japanese-study-sync-readers.web.app/lesson-05.json';
const SOURCE_PAGE = { assetId: `${LESSON5_KEY}-p-11` };
const EXTENSION = './data/reading/y4-intermediate-1-l05.json';
const PRACTICE_MODES = ['questions', 'evidence', 'vocabulary', 'exam', 'wrong'];
const TEXT_SIZE_KEY = 'jp-study-lesson5-text-size-v1';
const SHADOWING_KEY = 'jp-study-lesson5-shadowing-v1';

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

async function fetchPublicReader() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(PUBLIC_READER, {
      cache: 'no-cache', mode: 'cors', credentials: 'omit', signal: controller.signal
    });
    return response.ok ? await response.json() : null;
  } finally {
    clearTimeout(timeout);
  }
}

function validatePublicReader(value) {
  if (value?.version !== 1) return null;
  const blocks = readerBlocks(value.reader, SOURCE_PAGE);
  const study = validateReaderStudy(value.study, SOURCE_PAGE, blocks);
  return study && { blocks, study, activities: value };
}

export function initialiseLesson5Reader({ local, loadLocalReader, getLocalAudio, applyRate, getRate, getAccountId }) {
  const root = document.querySelector('#lesson5-reader-entry');
  const lessonPanel = root.closest('#lesson-view');
  const audioEntry = root.querySelector('#lesson5-audio-entry');
  const body = root.querySelector('.reader-body');
  const practiceBody = root.querySelector('[data-lesson5-practice]');
  const extensionDetails = root.querySelector('.lesson5-extra-practice');
  const extensionBody = root.querySelector('[data-lesson5-extension]');
  const status = root.querySelector('.lesson5-reader-status');
  const retry = root.querySelector('[data-reader-retry]');
  const display = root.querySelector('[data-reader-display]');
  const displayGroup = root.querySelector('[data-reader-display-group]');
  const displaySettings = root.querySelector('[data-reader-display-settings]');
  const translation = root.querySelector('[data-reader-translation]');
  const furigana = root.querySelector('[data-reader-furigana]');
  const shadowing = root.querySelector('[data-reader-sentences]');
  const modeButtons = [...root.querySelectorAll('[data-reader-mode]')];
  const documentTitle = root.querySelector('h1');
  const toolbar = root.querySelector('[data-lesson5-controls]');
  const content = root.querySelector('.lesson5-content');
  const [smaller, larger] = ['smaller', 'larger'].map(name => root.querySelector(`[data-reader-${name}]`));
  let vocabulary = [];
  let getExtension;
  let official;
  let practiceController;
  let extensionController;
  let segmentController;
  let translations = [];
  let audioRequest;
  let articleRequest;
  let extensionRequest;
  let mode = 'original';
  let practiceMode = 'questions';
  let showTranslation = false;
  let showSentences = true;
  let size = 1.15;
  try {
    showSentences = localStorage.getItem(SHADOWING_KEY) !== 'off';
    const saved = Number(localStorage.getItem(TEXT_SIZE_KEY));
    if (saved >= 0.95 && saved <= 1.9) size = saved;
  } catch {}
  let hash;
  let managed = false;
  let early = window.lesson5ReaderRequest;
  delete window.lesson5ReaderRequest;

  function ensureAudio() {
    audioRequest ??= (async () => {
      const localSource = local && await getLocalAudio();
      const source = localSource || audioEntry.dataset.recording;
      const preload = local && !localSource ? 'none' : 'metadata';
      audioEntry.dispatchEvent(new CustomEvent('prepare-recording', { detail: { source, preload } }));
      const audio = audioEntry.querySelector('audio');
      applyRate(audioEntry, audio);
      return audio;
    })();
    return audioRequest;
  }

  function selectMode(next) {
    const isPractice = next === 'practice' && Boolean(official);
    mode = isPractice ? 'practice' : 'original';
    body.hidden = isPractice;
    practiceBody.hidden = !isPractice;
    for (const button of modeButtons) button.setAttribute('aria-pressed', String(button.dataset.readerMode === mode));
    for (const option of [translation, shadowing, smaller, larger]) option.hidden = isPractice;
    display.disabled = isPractice && furigana.disabled;
    if (!isPractice) {
      practiceController?.stop();
      return;
    }
    segmentController?.stop();
    if (practiceController) practiceController.openMode(practiceMode);
    else practiceController = renderReadingPractice(practiceBody, official, {
      official: true, embedded: true, mode: practiceMode, vocabulary, accountId: getAccountId(),
      furigana: furigana.getAttribute('aria-pressed') === 'true',
      onModeChange: changed => { practiceMode = changed; }
    });
  }

  function setDisplayOpen(open) {
    display.setAttribute('aria-expanded', String(open));
    displaySettings.hidden = !open;
  }

  function setTranslation(visible) {
    showTranslation = visible && !translation.disabled;
    translation.setAttribute('aria-pressed', String(showTranslation));
    for (const line of translations) line.hidden = !showTranslation;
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
    root.style.setProperty('--lesson5-text-size', `${size}rem`);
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

  function render({ blocks, study, activities }) {
    official = textbookPractice(activities, [{ blocks, study }], { key: LESSON5_KEY });
    if (study) {
      renderReaderStudy(root, study, {
        toggle: furigana, onFuriganaChange: visible => practiceController?.setFurigana(visible)
      });
    } else renderReaderBlocks(root, blocks);
    translations = [...body.querySelectorAll('[data-block-id]')].map((block, index) => {
      const translation = activities?.translations?.[blocks[index].id];
      if (typeof translation !== 'string' || !translation.trim()) return null;
      const line = document.createElement('p');
      line.className = 'reader-translation';
      line.lang = 'zh-Hant';
      line.textContent = translation;
      block.append(line);
      return line;
    }).filter(Boolean);
    for (const button of modeButtons) button.disabled = button.dataset.readerMode === 'practice' && !official;
    translation.disabled = translations.length !== blocks.length;
    furigana.disabled = !study;
    resize(0);
    setTranslation(showTranslation);
    selectMode(mode);
    status.textContent = '';
    retry.hidden = true;
  }

  function loadArticle() {
    articleRequest ??= (async () => {
      status.textContent = '正在載入課文…';
      retry.hidden = true;
      try {
        const result = local ? await loadLocalReader() : validatePublicReader(await (early || fetchPublicReader()));
        if (!result?.blocks) throw new Error('Missing reader');
        render(result);
        await loadSegmentControls(result);
      } catch {
        status.textContent = '暫時未能載入課文，請重試。';
        retry.hidden = false;
        articleRequest = undefined;
      } finally {
        early = undefined;
      }
    })();
    return articleRequest;
  }

  async function loadSegmentControls({ blocks, study }) {
    const cues = lesson5Recording.paragraphAudio;
    const [audio, ranges, sentences] = await Promise.all([
      ensureAudio().catch(() => null),
      verifiedRanges(blocks, cues.ranges, cues.textHash).catch(() => []),
      study ? sentenceRanges(cues, study).catch(() => []) : []
    ]);
    if (!audio || (!ranges.length && !sentences.length)) return;
    segmentController = mountParagraphAudio(body, ranges, '', getRate, sentences, { sharedAudio: audio });
    shadowing.disabled = !sentences.length;
    shadowing.setAttribute('aria-pressed', String(showSentences && sentences.length > 0));
    segmentController.showSentenceControls(showSentences, { keepParagraphs: true });
  }

  function stop() {
    setDisplayOpen(false);
    segmentController?.stop();
    audioEntry.querySelector('audio')?.pause();
    practiceController?.stop();
    extensionController?.stop();
  }

  function show(route) {
    const active = route.key === LESSON5_KEY && ['reading', 'listening'].includes(route.module);
    root.hidden = !active;
    if (!active) {
      stop();
      delete root.dataset.view;
      return;
    }
    const changedModule = root.dataset.view !== route.module;
    if (changedModule || hash !== location.hash) setDisplayOpen(false);
    if (changedModule) segmentController?.stop();
    root.dataset.view = route.module;
    if (route.module === 'reading') {
      if (changedModule || hash !== location.hash) {
        const isPractice = PRACTICE_MODES.includes(route.mode);
        const next = isPractice ? 'practice' : 'original';
        if (isPractice) practiceMode = route.mode;
        showTranslation = route.mode === 'translation';
        if (status.textContent) mode = next;
        else {
          setTranslation(showTranslation);
          selectMode(next);
        }
      }
      hash = location.hash;
      return loadArticle();
    }
    void ensureAudio();
  }

  function beforeBoot() {
    if (managed) return;
    const route = parseCourseRoute(location.hash);
    void show(route);
    if (!root.hidden) {
      lessonPanel.classList.add('active');
      document.querySelector('#courses-view').classList.remove('active');
    }
  }

  function resetPracticeAccount() {
    practiceController?.stop();
    extensionController?.stop();
    practiceBody.replaceChildren();
    extensionBody.replaceChildren();
    practiceController = undefined;
    extensionController = undefined;
    extensionRequest = undefined;
    if (root.hidden || root.dataset.view !== 'reading') return;
    if (official && mode === 'practice') selectMode(mode);
    if (extensionDetails.open) void loadExtension();
  }

  function loadExtension() {
    extensionRequest ??= (async () => {
      const account = getAccountId();
      extensionBody.textContent = '正在載入延伸閱讀…';
      try {
        let data = getExtension?.();
        if (!data) {
          const response = await fetch(EXTENSION, { cache: 'no-cache' });
          if (!response.ok) throw new Error('Missing extension');
          data = await response.json();
        }
        const extension = validateReadingPractice(data, LESSON5_KEY);
        if (!extension) throw new Error('Invalid extension');
        if (account !== getAccountId()) return;
        extensionController = renderReadingPractice(extensionBody, extension, {
          hideSpeech: true, bilingualTranslation: true, vocabulary, accountId: account
        });
      } catch {
        if (account === getAccountId()) extensionBody.textContent = '暫時未能載入延伸閱讀。';
      }
    })();
    return extensionRequest;
  }

  retry.addEventListener('click', () => void loadArticle());
  for (const button of modeButtons) button.addEventListener('click', () => switchMode(button.dataset.readerMode));
  display.addEventListener('click', () => setDisplayOpen(displaySettings.hidden));
  translation.addEventListener('click', toggleTranslation);
  function dismissDisplayFromOutside(event) {
    if (!displaySettings.hidden && !displayGroup.contains(event.target)) setDisplayOpen(false);
  }
  document.addEventListener('click', dismissDisplayFromOutside);
  document.addEventListener('focusin', dismissDisplayFromOutside);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || displaySettings.hidden) return;
    event.preventDefault();
    setDisplayOpen(false);
    display.focus({ preventScroll: true });
  });
  shadowing.addEventListener('click', () => {
    showSentences = !showSentences;
    try { localStorage.setItem(SHADOWING_KEY, showSentences ? 'on' : 'off'); } catch {}
    shadowing.setAttribute('aria-pressed', String(showSentences));
    segmentController?.showSentenceControls(showSentences, { keepParagraphs: true });
  });
  smaller.addEventListener('click', () => resize(-0.15));
  larger.addEventListener('click', () => resize(0.15));
  extensionDetails.addEventListener('toggle', () => {
    if (extensionDetails.open) void loadExtension();
    else extensionController?.stop();
  });
  window.addEventListener('jp-study-account-changed', resetPracticeAccount);
  window.addEventListener('hashchange', beforeBoot);
  beforeBoot();
  return {
    root, documentTitle, show, stop,
    useCourse({ vocabulary: records, getReading }) {
      managed = true;
      root.dataset.managed = 'true';
      vocabulary = records;
      getExtension = getReading && (() => getReading(EXTENSION));
      practiceController?.setVocabulary(records);
    }
  };
}
