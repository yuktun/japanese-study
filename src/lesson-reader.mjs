const FURIGANA_KEY = 'jp-study-reader-furigana-v1';
const KANA_SCRIPT_KEY = 'jp-study-reader-kana-script-v1';
const FURIGANA_MODES = {
  show: '顯示',
  hide: '隱藏',
  tap: '點按顯示'
};
const KANA_SCRIPTS = { original: '原書假名', katakana: '片假名' };
const SENTENCE_ID = /^[a-z0-9-]{1,80}$/;
const READING = /^[ぁ-ゖァ-ヺー]+$/u;
const KANJI = /\p{Script=Han}/u;

export function katakanaReading(reading) {
  return reading.replace(/[ぁ-ゖ]/gu, kana => String.fromCharCode(kana.charCodeAt(0) + 0x60));
}

function reconstruct(tokens) {
  if (!Array.isArray(tokens) || !tokens.length) return null;
  let text = '';
  for (const token of tokens) {
    if (typeof token === 'string' && token.length) {
      text += token;
    } else if (typeof token?.text === 'string' && KANJI.test(token.text) && !/\s/.test(token.text)
      && typeof token.reading === 'string' && READING.test(token.reading)) {
      text += token.text;
    } else {
      return null;
    }
  }
  return text;
}

export function validateReaderStudy(value, page, blocks) {
  if (value?.version !== 1 || typeof value.sourcePageId !== 'string' || value.sourcePageId !== page?.assetId || !Array.isArray(value.blocks)
    || !Array.isArray(blocks) || !blocks.length || value.blocks.length !== blocks.length) return null;

  const sentenceIds = new Set();
  const validated = [];
  for (const [index, block] of blocks.entries()) {
    const supplement = value.blocks[index];
    if (supplement?.blockId !== block.id || !Array.isArray(supplement.sentences) || !supplement.sentences.length) return null;
    if (supplement.speakerTokens !== undefined && (!block.speaker || reconstruct(supplement.speakerTokens) !== block.speaker)) return null;
    let text = '';
    for (const sentence of supplement.sentences) {
      if (typeof sentence?.id !== 'string' || !SENTENCE_ID.test(sentence.id) || sentenceIds.has(sentence.id)) return null;
      const sentenceText = reconstruct(sentence.tokens);
      if (!sentenceText?.trim()) return null;
      sentenceIds.add(sentence.id);
      text += sentenceText;
    }
    if (text !== block.text) return null;
    validated.push({ ...block, speakerTokens: supplement.speakerTokens, sentences: supplement.sentences });
  }
  return { version: 1, sourcePageId: value.sourcePageId, blocks: validated };
}

function fillReaderBody(body, blocks, annotate) {
  const document = body.ownerDocument;
  const fragments = document.createDocumentFragment();
  for (const block of blocks) {
    const container = document.createElement('div');
    container.className = 'reader-block';
    container.dataset.blockId = block.id;
    if (block.speaker) {
      const speaker = document.createElement('b');
      if (block.speakerTokens && annotate) annotate(speaker, block.speakerTokens);
      else speaker.textContent = block.speaker;
      container.append(speaker);
    }

    const paragraph = document.createElement('p');
    if (annotate) {
      for (const sentence of block.sentences) {
        const span = document.createElement('span');
        span.className = 'reader-sentence';
        span.dataset.sentenceId = sentence.id;
        annotate(span, sentence.tokens);
        paragraph.append(span);
      }
    } else {
      paragraph.textContent = block.text;
    }
    container.append(paragraph);
    fragments.append(container);
  }
  body.replaceChildren(fragments);
}

export function renderReaderBlocks(root, blocks) {
  root.querySelector('.reader-annotation-controls')?.remove();
  const body = root.querySelector('.reader-body');
  delete body.dataset.furiganaMode;
  fillReaderBody(body, blocks);
}

export function renderReaderStudy(root, study, { storage, defaultScript = 'original' } = {}) {
  const document = root.ownerDocument;
  const body = root.querySelector('.reader-body');
  root.querySelector('.reader-annotation-controls')?.remove();

  const settings = document.createElement('div');
  settings.className = 'reader-annotation-controls';
  const controls = document.createElement('div');
  controls.className = 'reader-controls reader-furigana-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', '假名註音');
  const label = document.createElement('span');
  label.textContent = '假名註音';
  controls.append(label);
  const announcement = document.createElement('span');
  announcement.className = 'reader-ruby-announcement';
  announcement.lang = 'ja';
  announcement.setAttribute('role', 'status');
  const scriptControls = document.createElement('div');
  scriptControls.className = 'reader-controls reader-kana-controls';
  scriptControls.setAttribute('role', 'group');
  scriptControls.setAttribute('aria-label', '注音字體');
  settings.append(controls, scriptControls, announcement);
  body.before(settings);

  let mode = 'show';
  let script = defaultScript;
  try {
    if (storage === undefined) storage = document.defaultView.localStorage;
    const saved = storage?.getItem(FURIGANA_KEY);
    if (Object.hasOwn(FURIGANA_MODES, saved)) mode = saved;
    const savedScript = storage?.getItem(KANA_SCRIPT_KEY);
    if (Object.hasOwn(KANA_SCRIPTS, savedScript)) script = savedScript;
  } catch {
    // The controls still work when storage is unavailable.
  }

  const annotations = [];
  fillReaderBody(body, study.blocks, (element, tokens) => {
    for (const token of tokens) {
      if (typeof token === 'string') {
        element.append(token);
        continue;
      }
      const ruby = document.createElement('ruby');
      const reading = document.createElement('rt');
      reading.textContent = token.reading;
      ruby.append(token.text, reading);
      element.append(ruby);
      annotations.push({ ruby, reading, text: token.text, originalReading: token.reading });
    }
  });

  const setRubyMode = () => {
    body.dataset.furiganaMode = mode;
    announcement.textContent = '';
    for (const { ruby, reading, text } of annotations) {
      if (ruby.parentElement.classList.contains('reader-ruby-button')) ruby.parentElement.replaceWith(ruby);
      reading.hidden = mode !== 'show';
      if (mode !== 'tap') continue;

      const reveal = document.createElement('button');
      reveal.type = 'button';
      reveal.className = 'reader-ruby-button';
      reveal.setAttribute('aria-label', text);
      reveal.setAttribute('aria-pressed', 'false');
      ruby.before(reveal);
      reveal.append(ruby);
      reveal.addEventListener('click', () => {
        reading.hidden = !reading.hidden;
        reveal.setAttribute('aria-pressed', String(!reading.hidden));
        announcement.textContent = reading.hidden ? '' : reading.textContent;
      });
    }
  };

  const modeButtons = Object.entries(FURIGANA_MODES).map(([value, name]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.dataset.furiganaMode = value;
    button.setAttribute('aria-pressed', String(value === mode));
    button.addEventListener('click', () => {
      if (mode === value) return;
      mode = value;
      for (const control of modeButtons) control.setAttribute('aria-pressed', String(control === button));
      setRubyMode();
      try {
        storage?.setItem(FURIGANA_KEY, mode);
      } catch {
        // The selection remains active for this view.
      }
    });
    controls.append(button);
    return button;
  });
  const updateReadingScript = () => {
    for (const { reading, originalReading } of annotations) {
      reading.textContent = script === 'katakana' ? katakanaReading(originalReading) : originalReading;
    }
    for (const button of scriptButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.kanaScript === script));
    }
    announcement.textContent = '';
  };
  const scriptButtons = Object.entries(KANA_SCRIPTS).map(([value, name]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.dataset.kanaScript = value;
    button.addEventListener('click', () => {
      if (script === value) return;
      script = value;
      updateReadingScript();
      try {
        storage?.setItem(KANA_SCRIPT_KEY, script);
      } catch {
        // The selection remains active for this view.
      }
    });
    scriptControls.append(button);
    return button;
  });

  updateReadingScript();
  setRubyMode();
}
