const FURIGANA_KEY = 'jp-study-reader-furigana-v1';
const SENTENCE_ID = /^[a-z0-9-]{1,80}$/;
const READING = /^[ぁ-ゖァ-ヺー]+$/u;
const KANJI = /\p{Script=Han}/u;

export function hiraganaReading(reading) {
  return reading.normalize('NFD').replace(/[ァ-ヶ]/gu, kana => String.fromCharCode(kana.charCodeAt(0) - 0x60)).normalize('NFC');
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
    if (annotate && block.sentences) {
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

export function renderReaderStudy(root, study, { storage, toggle, onFuriganaChange, signal } = {}) {
  const document = root.ownerDocument;
  const body = root.querySelector('.reader-body');
  root.querySelector('.reader-annotation-controls')?.remove();

  const external = Boolean(toggle);
  if (!external) {
    const settings = document.createElement('div');
    settings.className = 'reader-annotation-controls';
    const controls = document.createElement('div');
    controls.className = 'reader-controls reader-furigana-controls';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', '假名註音');
    toggle = document.createElement('button');
    toggle.type = 'button';
    controls.append(toggle);
    settings.append(controls);
    body.before(settings);
  }

  let visible = true;
  try {
    if (storage === undefined) storage = document.defaultView.localStorage;
    visible = storage?.getItem(FURIGANA_KEY) !== 'hide';
  } catch {
    // The controls still work when storage is unavailable.
  }

  const annotations = [...root.querySelectorAll('.official-reader-title rt')];
  fillReaderBody(body, study.blocks, (element, tokens) => {
    for (const token of tokens) {
      if (typeof token === 'string') {
        element.append(token);
        continue;
      }
      const ruby = document.createElement('ruby');
      const reading = document.createElement('rt');
      ruby.append(token.text, reading);
      element.append(ruby);
      reading.textContent = hiraganaReading(token.reading);
      annotations.push(reading);
    }
  });

  const setRubyMode = () => {
    body.dataset.furiganaMode = visible ? 'show' : 'hide';
    if (external) toggle.setAttribute('aria-pressed', String(visible));
    else toggle.textContent = visible ? '隱藏平假名' : '顯示平假名';
    for (const reading of annotations) reading.hidden = !visible;
    onFuriganaChange?.(visible);
  };

  toggle.addEventListener('click', () => {
    visible = !visible;
    setRubyMode();
    try { storage?.setItem(FURIGANA_KEY, visible ? 'show' : 'hide'); } catch {}
  }, { signal });
  setRubyMode();
}

export async function verifiedRanges(entries, cues, expectedHash) {
  if (cues?.length !== entries.length || !globalThis.crypto?.subtle) return [];
  const text = new TextEncoder().encode(JSON.stringify(entries.map(entry => entry.text.normalize('NFC').trim())));
  const digest = await crypto.subtle.digest('SHA-256', text);
  const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  if (hash !== expectedHash) return [];
  return cues.flatMap((entry, index) => Array.isArray(entry) && entry.length === 2
    ? [{ id: entries[index].id, start: entry[0], end: entry[1] }]
    : []);
}

export function sentenceRanges(cues, study) {
  const sentences = study.blocks.flatMap(block => block.sentences.map(sentence => ({
    id: sentence.id,
    text: sentence.tokens.map(token => typeof token === 'string' ? token : token.text).join('')
  })));
  return verifiedRanges(sentences, cues.sentences, cues.sentenceHash);
}
