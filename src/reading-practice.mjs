import { escapeHtml as html } from './study-content.mjs';
import { updatePracticeGrammar, clearPracticeGrammar } from './practice-grammar.mjs';

const READING_MODES = {
  original: '原文',
  translation: '繁中翻譯',
  questions: '閱讀問題',
  evidence: '原文找答案',
  vocabulary: '單字練習',
  exam: '模擬考試',
  wrong: '錯題重溫'
};
const LISTENING_MODES = { original: '分段聆聽', evidence: '聽音找答案', wrong: '錯題重溫' };
const PILOT_READING_MODES = {
  ...READING_MODES,
  questions: '課後練習'
};
const EXERCISE_MODES = new Set(['questions', 'evidence', 'vocabulary', 'exam', 'wrong']);
const PILOT_EMBEDDED_MODES = EXERCISE_MODES;
const HIRAGANA = /^[ぁ-ゖゝゞー]+$/u;
const HAN = /\p{Script=Han}/u;
const nonEmpty = value => typeof value === 'string' && value.trim().length > 0;
const paragraphLabel = index => `第 ${index + 1} 段`;

function reconstruct(tokens) {
  if (!Array.isArray(tokens) || !tokens.length) return null;
  let text = '';
  for (const token of tokens) {
    if (typeof token === 'string' && token.length) {
      text += token;
    } else if (typeof token?.text === 'string' && HAN.test(token.text) && !/\s/u.test(token.text)
      && typeof token.reading === 'string' && HIRAGANA.test(token.reading)) {
      text += token.text;
    } else {
      return null;
    }
  }
  return text;
}

function questionId(question) {
  return question.id === undefined
    ? ['source', question.prompt, question.evidence]
    : ['id', question.id];
}

export function validateReadingPractice(data, key) {
  if (!nonEmpty(key) || data?.key !== key || !nonEmpty(data.title) || !nonEmpty(data.guide)
    || !Array.isArray(data.paragraphs) || data.paragraphs.length < 2 || data.paragraphs.length > 64
    || !Array.isArray(data.questions) || data.questions.length < 3) return null;
  if (data.titleTokens !== undefined && reconstruct(data.titleTokens) !== data.title) return null;
  const paragraphIds = new Set();
  for (const paragraph of data.paragraphs) {
    if (!nonEmpty(paragraph?.ja) || !nonEmpty(paragraph.zh)
      || (paragraph.tokens !== undefined && reconstruct(paragraph.tokens) !== paragraph.ja)) return null;
    if (paragraph.id !== undefined) {
      if (!nonEmpty(paragraph.id) || paragraphIds.has(paragraph.id)) return null;
      paragraphIds.add(paragraph.id);
    }
  }
  const ids = new Set();
  for (const question of data.questions) {
    if (!nonEmpty(question?.prompt) || !Array.isArray(question.choices) || question.choices.length !== 3
      || ![...question.choices].every(nonEmpty) || new Set(question.choices.map(text => text.trim())).size !== 3
      || !Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.choices.length
      || !Number.isInteger(question.evidence) || question.evidence < 0 || question.evidence >= data.paragraphs.length
      || (question.id !== undefined && !nonEmpty(question.id))) return null;
    const id = JSON.stringify(questionId(question));
    if (ids.has(id)) return null;
    ids.add(id);
  }
  return data;
}

function ruby(tokens, text) {
  if (!tokens) return html(text);
  return tokens.map(token => typeof token === 'string'
    ? html(token)
    : `<ruby>${html(token.text)}<rt>${html(token.reading)}</rt></ruby>`).join('');
}

function practiceStorage(storage, accountId, key, listening, official) {
  const account = nonEmpty(accountId) ? `account:${encodeURIComponent(accountId)}` : 'guest';
  const prefix = `jp-study-reading-practice-v1:${account}:${encodeURIComponent(key)}:${listening ? 'listening' : 'reading'}${official ? ':official' : ''}`;
  const memory = new Map();
  return {
    read(name) {
      if (memory.has(name)) return memory.get(name);
      try {
        return JSON.parse(storage?.getItem(`${prefix}:${name}`) ?? 'null');
      } catch {
        return null;
      }
    },
    write(name, value) {
      try {
        if (!storage) {
          memory.set(name, value);
          return;
        }
        storage.setItem(`${prefix}:${name}`, JSON.stringify(value));
        memory.delete(name);
      } catch {
        memory.set(name, value);
      }
    }
  };
}

function practiceTasks(data) {
  const tasks = new Map();
  const paragraphs = data.paragraphs.map((paragraph, index) => ({
    label: paragraphLabel(index),
    value: paragraph.id || JSON.stringify([paragraph.ja, data.paragraphs.slice(0, index).filter(prior => prior.ja === paragraph.ja).length])
  }));
  for (const kind of ['questions', 'evidence']) {
    for (const question of data.questions) {
      const id = JSON.stringify([kind, ...questionId(question)]);
      const options = kind === 'evidence'
        ? paragraphs
        : question.choices.map(text => ({ label: text, value: text }));
      const correct = options[kind === 'evidence' ? question.evidence : question.answer];
      tasks.set(id, { id, kind, question, options, correct });
    }
  }
  return tasks;
}

function resumeSession(value, tasks, allowed) {
  if (!Array.isArray(value?.steps)) return null;
  const steps = [...new Set(value.steps.filter(id => allowed.has(id)))];
  if (!steps.length) return null;
  const answers = {};
  for (const id of steps) {
    const answer = value.answers?.[id];
    if (tasks.get(id).options.some(option => option.value === answer)) answers[id] = answer;
  }
  const firstUnanswered = steps.find(id => !Object.hasOwn(answers, id));
  let current = steps.includes(value.current) ? value.current : (firstUnanswered ?? steps.at(-1));
  if (firstUnanswered && steps.indexOf(firstUnanswered) < steps.indexOf(current)) current = firstUnanswered;
  return { steps, answers, current, complete: !firstUnanswered && value.complete === true };
}

function vocabularyFor(data, records) {
  if (!Array.isArray(records)) return [];
  const all = records.filter(record => (nonEmpty(record?.kanji) || nonEmpty(record?.kana)) && nonEmpty(record.meaningZh));
  const relevant = all.filter(record => [record.kanji, record.kana].some(word => nonEmpty(word)
    && data.paragraphs.some(paragraph => paragraph.ja.includes(word))));
  return relevant.length ? relevant : all;
}

export function renderReadingPractice(root, data, options = {}) {
  if (!validateReadingPractice(data, data?.key)) return null;
  const { vocabulary = [], accountId, listening = false, official = false, jpy5Pilot = false, onOpenSourcePreview, speak, onModeChange } = options;
  const embedded = options.embedded && official && !listening;
  const modes = listening ? LISTENING_MODES : (jpy5Pilot ? PILOT_READING_MODES : READING_MODES);
  const tasks = practiceTasks(data);
  let cards = listening ? [] : vocabularyFor(data, vocabulary);
  const instance = root.ownerDocument.createElement('section');
  const events = new AbortController();
  const listenerOptions = { signal: events.signal };
  instance.className = 'reading-practice';
  instance.dataset.readingPractice = data.key;
  instance.dataset.practiceActivity = listening ? 'listening' : 'reading';
  instance.toggleAttribute('data-practice-embedded', embedded);
  instance.toggleAttribute('data-jpy5-embedded', Boolean(embedded && jpy5Pilot));
  const sourceLabel = official ? '課本原文 · App 譯文及練習'
    : listening ? 'App 原創聆聽 · 合成朗讀' : 'App 原創閱讀';
  instance.setAttribute('aria-label', sourceLabel);
  let storage = options.storage;
  if (storage === undefined) {
    try {
      storage = root.ownerDocument.defaultView?.localStorage;
    } catch {
      // The activity also works while browser storage is unavailable.
    }
  }
  const store = practiceStorage(storage, accountId, data.key, listening, official);
  const showFurigana = options.furigana ?? (store.read('furigana') !== false);
  instance.dataset.furigana = showFurigana ? 'show' : 'hide';
  const allowedTasks = new Set([...tasks.values()].filter(task => !listening || task.kind === 'evidence').map(task => task.id));
  const allowedEmbedded = jpy5Pilot ? PILOT_EMBEDDED_MODES : EXERCISE_MODES;
  const supportsMode = value => Object.hasOwn(modes, value) && (!embedded || allowedEmbedded.has(value));
  let mode = supportsMode(options.mode) ? options.mode : embedded ? 'questions' : 'original';
  let selectedParagraph = 0;
  let showTranscript = !listening;
  let cardIndex = 0;
  let showCard = false;
  let cancelSpeech;
  let session;

  const modeControls = `<div class="rp-modes" role="group" aria-label="${listening ? '聆聽練習模式' : '閱讀練習模式'}">
    ${Object.entries(modes).filter(([value]) => supportsMode(value)).map(([value, label]) => `<button type="button" data-practice-mode="${value}" aria-pressed="false">${label}</button>`).join('')}
  </div>`;
  instance.innerHTML = `${embedded ? modeControls : `<header class="rp-header">
    <p class="rp-origin">${sourceLabel}</p>
    <h3 data-practice-title data-grammar-context="title"></h3>
    <p class="rp-guide">${html(data.guide)}</p>
  </header>
  <div class="rp-toolbar">
    ${modeControls}
    <label class="rp-toggle"><input type="checkbox" data-furigana-toggle${showFurigana ? ' checked' : ''}> 顯示平假名</label>
  </div>`}
  <div class="rp-workspace" data-practice-workspace></div>
  <p class="rp-speech-status" role="status"></p>`;
  root.replaceChildren(instance);
  const heading = instance.querySelector('[data-practice-title]');
  const modeGroup = instance.querySelector('.rp-modes');
  const workspace = instance.querySelector('[data-practice-workspace]');
  const speechStatus = instance.querySelector('.rp-speech-status');

  function stop() {
    cancelSpeech?.();
    cancelSpeech = undefined;
    speechStatus.textContent = '';
  }

  function play() {
    stop();
    if (typeof speak !== 'function') return;
    try {
      const cancellation = speak(data.paragraphs[selectedParagraph].ja);
      if (cancellation === false) {
        speechStatus.textContent = '這個瀏覽器暫時未能合成朗讀。';
        return;
      }
      cancelSpeech = typeof cancellation === 'function'
        ? cancellation
        : () => root.ownerDocument.defaultView?.speechSynthesis?.cancel();
      speechStatus.textContent = `已要求合成朗讀${paragraphLabel(selectedParagraph)}。`;
    } catch {
      speechStatus.textContent = '目前未能合成朗讀，請重試。';
    }
  }

  function wrongIds() {
    const value = store.read('mistakes');
    return new Set(Array.isArray(value) ? value.filter(id => allowedTasks.has(id)) : []);
  }

  function updateMistakes(ids) {
    const wrong = wrongIds();
    for (const id of ids) {
      if (session.answers[id] === tasks.get(id).correct.value) wrong.delete(id);
      else wrong.add(id);
    }
    store.write('mistakes', [...wrong]);
  }

  function startSession() {
    const wrong = mode === 'wrong' ? wrongIds() : null;
    const kind = mode === 'exam' ? 'questions' : mode;
    const steps = [...tasks.values()].filter(task => wrong ? wrong.has(task.id) : task.kind === kind).map(task => task.id);
    return steps.length ? { steps, answers: {}, current: steps[0], complete: false } : null;
  }

  function saveSession() {
    store.write(mode, session);
  }

  function paragraphs({ translation = false, withPlayback = false, evidenceTask, answered } = {}) {
    return `<ol class="rp-paragraphs">${data.paragraphs.map((paragraph, index) => {
      const label = paragraphLabel(index);
      const japanese = ruby(paragraph.tokens, paragraph.ja);
      if (evidenceTask) {
        const correct = answered && index === evidenceTask.question.evidence;
        const incorrect = answered && !correct && session.answers[evidenceTask.id] === evidenceTask.options[index].value;
        return `<li><${answered ? 'div tabindex="0"' : 'button type="button"'} class="rp-evidence-option" data-practice-answer-option="${index}"${answered ? ' aria-disabled="true"' : ''}${correct ? ' data-correct' : ''}${incorrect ? ' data-incorrect' : ''}>
          <span class="rp-paragraph-label">${label}${correct ? ' · 正確段落' : incorrect ? ' · 你選的段落' : ''}</span>
          <span lang="ja" data-grammar-context="reading">${japanese}</span>
        </${answered ? 'div' : 'button'}></li>`;
      }
      return `<li${!listening && !official ? ` data-reading-position="practice-p${index + 1}"` : ''}${withPlayback ? ` data-practice-paragraph="${index}"${index === selectedParagraph ? ' data-selected' : ''}` : ''}>
        <span class="rp-paragraph-label">${label}</span>
        ${!translation || options.bilingualTranslation ? `<p lang="ja" data-grammar-context="reading">${japanese}</p>` : ''}
        ${translation ? `<p lang="zh-Hant">${html(paragraph.zh)}</p>` : ''}
      </li>`;
    }).join('')}</ol>`;
  }

  function jumpToQuestion() {
    return '<button type="button" class="rp-jump" data-practice-action="show-task">返回練習</button>';
  }

  function jumpToSource(evidenceIndex = null) {
    const attr = Number.isInteger(evidenceIndex) ? ` data-evidence-paragraph="${evidenceIndex}"` : '';
    return `<button type="button" class="rp-jump" data-practice-action="show-source"${attr}>查看原文</button>`;
  }

  function exerciseLayout(taskPanel, evidenceTask, answered) {
    if (jpy5Pilot && embedded && !evidenceTask) {
      return `<div class="rp-assessment rp-assessment-compact">${taskPanel}</div>`;
    }
    return `<div class="rp-assessment">
      ${taskPanel}
      <section class="rp-panel rp-source">
        <div class="rp-panel-heading"><h4 tabindex="-1">${jpy5Pilot && evidenceTask ? '點擊答案所在的段落' : '原文'}</h4>${onOpenSourcePreview ? '' : jumpToQuestion()}</div>
        ${paragraphs({ evidenceTask, answered })}
        ${onOpenSourcePreview ? '' : `<div class="rp-source-end">${jumpToQuestion()}</div>`}
      </section>
    </div>`;
  }

  function playback() {
    return `<div class="rp-playback">
      <label>朗讀段落 <select data-practice-select>${data.paragraphs.map((_, index) =>
        `<option value="${index}"${selectedParagraph === index ? ' selected' : ''}>${paragraphLabel(index)}</option>`).join('')}</select></label>
      <button type="button" class="rp-primary" data-practice-action="play"${typeof speak === 'function' ? '' : ' disabled'}>合成朗讀</button>
      <button type="button" data-practice-action="stop"${typeof speak === 'function' ? '' : ' disabled'}>停止朗讀</button>
      ${listening ? transcriptButton() : ''}
    </div>`;
  }

  function transcriptButton() {
    return `<button type="button" data-practice-action="transcript" aria-expanded="${showTranscript}">${showTranscript ? '隱藏原文' : '顯示原文'}</button>`;
  }

  function passage() {
    return `<section class="rp-panel">
      <h4 tabindex="-1">${modes[mode]}</h4>
      ${mode === 'translation' ? paragraphs({ translation: true }) : `${official || options.hideSpeech ? '' : playback()}
        ${showTranscript ? paragraphs({ withPlayback: !options.hideSpeech }) : '<p class="rp-muted">選擇一段聆聽，可以隨時顯示原文核對。</p>'}`}
    </section>`;
  }

  function card() {
    const word = cards[cardIndex];
    return `<section class="rp-panel">
      <div class="rp-panel-heading"><h4 tabindex="-1">單字練習</h4>${embedded ? jumpToSource() : ''}</div>
      ${!word ? '<p class="rp-muted">這課暫時未有單字可供練習。</p>' : `
        <p class="rp-muted" aria-live="polite">第 ${cardIndex + 1} 張，共 ${cards.length} 張</p>
        <${showCard ? 'div role="button" tabindex="0"' : 'button type="button"'} class="rp-flashcard" data-practice-action="flip" aria-pressed="${showCard}">
          <b lang="ja" data-grammar-context="flashcard" data-grammar-source-id="${html(word.id || '')}">${html(word.kanji || word.kana)}</b>
          ${showCard && word.kanji && word.kana && word.kana !== word.kanji ? `<span lang="ja">${html(word.kana)}</span>` : ''}
          ${showCard ? `<span>${html(word.meaningZh)}</span>` : ''}
          <small>${showCard ? '翻回單字' : '翻卡顯示意思'}</small>
        </${showCard ? 'div' : 'button'}>
        <div class="rp-actions">
          <button type="button" data-practice-action="card-previous"${cardIndex === 0 ? ' disabled' : ''}>上一張</button>
          <button type="button" data-practice-action="card-next"${cardIndex + 1 === cards.length ? ' disabled' : ''}>下一張</button>
        </div>`}
    </section>`;
  }

  function answerEvidence(task) {
    const index = task.question.evidence;
    const paragraph = data.paragraphs[index];
    return `<figure class="rp-evidence"><figcaption>依據 · ${paragraphLabel(index)}</figcaption>
      ${showTranscript ? `<blockquote><p lang="ja" data-grammar-context="evidence">${ruby(paragraph.tokens, paragraph.ja)}</p>${listening || embedded ? '' : `<p>${html(paragraph.zh)}</p>`}</blockquote>` : ''}
    </figure>`;
  }

  function score() {
    const right = session.steps.filter(id => session.answers[id] === tasks.get(id).correct.value).length;
    return `<section class="rp-panel">
      <div class="rp-panel-heading"><h4 tabindex="-1">${modes[mode]}結果</h4>${embedded ? jumpToSource() : ''}</div>
      <p class="rp-score">答對 <strong>${right}</strong> / ${session.steps.length} 題</p>
      <div class="rp-actions">
        <button type="button" class="rp-primary" data-practice-action="restart"${mode === 'wrong' && !wrongIds().size ? ' disabled' : ''}>${mode === 'wrong' ? '再練未答對的題目' : '再做一次'}</button>
        ${mode !== 'wrong' && wrongIds().size ? '<button type="button" data-practice-action="wrong">重溫錯題</button>' : ''}
        ${listening ? transcriptButton() : ''}
      </div>
      <ol class="rp-results">${session.steps.map(id => {
        const task = tasks.get(id);
        const isRight = session.answers[id] === task.correct.value;
        const chosen = task.options.find(option => option.value === session.answers[id]);
        return `<li><details><summary>${isRight ? '答對' : '答錯'} · <span data-grammar-context="question">${html(task.question.prompt)}</span></summary>
          ${!isRight ? `<p>你的答案 · <span data-grammar-context="answer">${html(chosen?.label)}</span></p>` : ''}
          <p>正確答案 · <span data-grammar-context="answer">${html(task.correct.label)}</span></p>${embedded && task.kind === 'evidence' ? `<p data-grammar-context="answer">${html(task.question.choices[task.question.answer])}</p>` : ''}${answerEvidence(task)}</details></li>`;
      }).join('')}</ol>
    </section>`;
  }

  function assessment() {
    if (!session || session.complete) {
      const panel = session ? score() : `<section class="rp-panel">
        <div class="rp-panel-heading"><h4 tabindex="-1">${modes[mode]}</h4>${embedded ? jumpToSource() : ''}</div>
        ${mode === 'exam'
          ? `<p>共 ${data.questions.length} 題，完成後查看答案和原文依據。</p><button type="button" class="rp-primary" data-practice-action="restart">開始模擬考試</button>`
          : '<p class="rp-muted">暫時未有錯題。完成練習後，可以在這裏重做答錯的題目。</p>'}
      </section>`;
      return embedded ? exerciseLayout(panel) : panel;
    }

    const task = tasks.get(session.current);
    const index = session.steps.indexOf(task.id);
    const answered = Object.hasOwn(session.answers, task.id) && mode !== 'exam';
    const right = session.answers[task.id] === task.correct.value;
    const instruction = task.kind === 'evidence' ? (listening ? '聽完各段後，選出有答案的一段。' : '從原文選出有答案的一段。') : '';
    const paragraphChoice = embedded && task.kind === 'evidence';
    const question = `<section class="rp-panel rp-question">
      <div class="rp-panel-heading"><h4 tabindex="-1">${modes[mode]}</h4>${embedded ? jumpToSource(answered ? task.question.evidence : null) : ''}</div>
      <p class="rp-muted">第 ${index + 1} 題，共 ${session.steps.length} 題</p>
      ${paragraphChoice ? `<p class="rp-paragraph-prompt" data-grammar-context="question">${html(task.question.prompt)}</p>` : ''}
      ${instruction ? `<p class="rp-muted">${instruction}</p>` : ''}
      ${paragraphChoice ? '' : `<form data-practice-answer>
        <fieldset>
          <legend><span data-grammar-context="question">${html(task.question.prompt)}</span></legend>
          ${task.options.map((option, optionIndex) => `<${answered ? 'div' : 'label'} class="rp-choice"${answered && option.value === task.correct.value ? ' data-correct' : ''}>
            <input type="radio" required name="answer" value="${optionIndex}"${answered ? ' disabled' : ''}${answered && session.answers[task.id] === option.value ? ' checked' : ''}>
            <span data-grammar-context="answer">${html(option.label)}</span></${answered ? 'div' : 'label'}>`).join('')}
        </fieldset>
        ${answered ? '' : `<button type="submit" class="rp-primary">${mode === 'exam' && index + 1 === session.steps.length ? '交卷' : '確定答案'}</button>`}
      </form>`}
      ${answered ? `<div class="rp-feedback" data-correct="${right}"><h5 tabindex="-1">${right ? '答對了' : '答錯了'} · <span data-grammar-context="answer">${html(task.correct.label)}</span></h5>
        ${paragraphChoice ? `<p data-grammar-context="answer">${html(task.question.choices[task.question.answer])}</p>` : answerEvidence(task)}
        <div class="rp-actions"><button type="button" class="rp-primary" data-practice-action="next">${index + 1 === session.steps.length ? '查看結果' : '下一題'}</button>
        ${paragraphChoice ? '<button type="button" data-practice-action="show-evidence">查看正確段落</button>' : ''}</div></div>` : ''}
    </section>`;
    if (embedded) return exerciseLayout(question, paragraphChoice ? task : undefined, answered);
    const source = listening ? `<section class="rp-panel rp-source"><h4>聆聽原文</h4>${playback()}${showTranscript ? paragraphs({ withPlayback: true }) : ''}</section>`
      : `<details class="rp-panel rp-source"${mode === 'evidence' || mode === 'exam' || task.kind === 'evidence' ? ' open' : ''}>
        <summary>查看原文</summary>${paragraphs()}</details>`;
    return `<div class="rp-assessment">${listening ? source + question : question + source}</div>`;
  }

  function revealActiveMode() {
    if (!embedded && !options.compactToolbar) return;
    const view = root.ownerDocument.defaultView;
    function reveal() {
      if (modeGroup.scrollWidth <= modeGroup.clientWidth) return;
      const active = modeGroup.querySelector('[aria-pressed="true"]');
      const row = modeGroup.getBoundingClientRect();
      const pill = active.getBoundingClientRect();
      const padding = Number.parseFloat(view.getComputedStyle(modeGroup).paddingInlineStart);
      if (pill.left < row.left + padding) modeGroup.scrollLeft += Math.floor(pill.left - row.left - padding);
      else if (pill.right > row.right - padding) modeGroup.scrollLeft += Math.ceil(pill.right - row.right + padding);
    }
    if (modeGroup.clientWidth) reveal();
    else view.requestAnimationFrame(reveal); // The lesson view may become visible after routing selects its mode.
  }

  function paint(focus) {
    instance.dataset.practiceActiveMode = mode;
    if (heading) {
      heading.lang = showTranscript ? 'ja' : '';
      heading.innerHTML = showTranscript ? ruby(data.titleTokens, data.title) : '聆聽練習';
    }
    for (const button of modeGroup.querySelectorAll('[data-practice-mode]')) {
      button.setAttribute('aria-pressed', String(button.dataset.practiceMode === mode));
    }
    if (mode === 'original' || mode === 'translation') workspace.innerHTML = passage();
    else if (mode === 'vocabulary') workspace.innerHTML = embedded ? exerciseLayout(card()) : card();
    else workspace.innerHTML = assessment();
    const reviewable = mode === 'original' || mode === 'translation'
      || (mode === 'vocabulary' && showCard)
      || (!['original', 'translation', 'vocabulary'].includes(mode) && session &&
        (session.complete || (mode !== 'exam' && Object.hasOwn(session.answers, session.current))));
    if (reviewable) {
      const toggleHost = options.compactToolbar ? instance.querySelector('.rp-toolbar') : workspace;
      updatePracticeGrammar(instance, data.key, '[data-grammar-context]', { toggleHost, signal: events.signal });
    } else {
      clearPracticeGrammar(instance);
    }
    if (focus) workspace.querySelector(focus)?.focus();
  }

  function openMode(next, focus) {
    if (!supportsMode(next)) return;
    const changed = mode !== next;
    stop();
    mode = next;
    if (['questions', 'evidence', 'exam', 'wrong'].includes(mode)) {
      const kind = mode === 'exam' ? 'questions' : mode;
      const eligible = mode === 'wrong' ? allowedTasks : new Set([...tasks.values()].filter(task => task.kind === kind).map(task => task.id));
      session = resumeSession(store.read(mode), tasks, eligible);
      if (!session && mode !== 'exam') session = startSession();
      if (mode === 'exam' && session) {
        const unanswered = session.steps.find(id => !Object.hasOwn(session.answers, id));
        if (unanswered) session.current = unanswered;
        else session.complete = true;
      }
      if (mode === 'wrong' && session?.complete) {
        const wrong = wrongIds();
        if (wrong.size && !session.steps.some(id => wrong.has(id))) session = startSession();
      }
    }
    paint(focus);
    revealActiveMode();
    if (changed) onModeChange?.(mode);
  }

  function nextQuestion() {
    const next = mode === 'exam' ? session.steps.find(id => !Object.hasOwn(session.answers, id))
      : session.steps[session.steps.indexOf(session.current) + 1];
    if (next) session.current = next;
    else session.complete = true;
    saveSession();
    paint('h4[tabindex]');
  }

  function recordAnswer(index) {
    if (!session || session.complete) return;
    const task = tasks.get(session.current);
    const chosen = task.options[index];
    if (!chosen || Object.hasOwn(session.answers, task.id)) return;
    session.answers[task.id] = chosen.value;
    if (mode === 'exam') {
      if (session.steps.every(id => Object.hasOwn(session.answers, id))) updateMistakes(session.steps);
      nextQuestion();
    } else {
      updateMistakes([task.id]);
      saveSession();
      paint('h5');
    }
  }

  instance.addEventListener('change', event => {
    if (event.target.matches('[data-furigana-toggle]')) {
      instance.dataset.furigana = event.target.checked ? 'show' : 'hide';
      store.write('furigana', event.target.checked);
    } else if (event.target.matches('[data-practice-select]')) {
      stop();
      selectedParagraph = Number(event.target.value);
      for (const paragraph of instance.querySelectorAll('[data-practice-paragraph]')) {
        paragraph.toggleAttribute('data-selected', Number(paragraph.dataset.practiceParagraph) === selectedParagraph);
      }
    }
  }, listenerOptions);

  instance.addEventListener('click', event => {
    const button = event.target.closest('button,[data-practice-action]');
    if (button?.hasAttribute('data-practice-answer-option') && button.getAttribute('aria-disabled') !== 'true') {
      recordAnswer(Number(button.dataset.practiceAnswerOption));
    }
    const nextMode = button?.dataset.practiceMode;
    if (nextMode && nextMode !== mode) openMode(nextMode, embedded ? undefined : 'h4[tabindex]');
    const action = button?.dataset.practiceAction;
    if (action === 'play') play();
    if (action === 'stop') stop();
    if (action === 'transcript') {
      const choice = workspace.querySelector('input:checked:not(:disabled)')?.value;
      const expanded = [...workspace.querySelectorAll('.rp-results details')].map(detail => detail.open);
      showTranscript = !showTranscript;
      paint('[data-practice-action="transcript"]');
      for (const input of workspace.querySelectorAll('input[type="radio"]:not(:disabled)')) input.checked = input.value === choice;
      workspace.querySelectorAll('.rp-results details').forEach((detail, index) => { detail.open = expanded[index]; });
    }
    if (action === 'flip') {
      showCard = !showCard;
      paint('[data-practice-action="flip"]');
    }
    if (action === 'card-previous' || action === 'card-next') {
      cardIndex += action === 'card-next' ? 1 : -1;
      showCard = false;
      paint('[data-practice-action="flip"]');
    }
    if (action === 'wrong') openMode('wrong', 'h4[tabindex]');
    if (action === 'restart') {
      session = startSession();
      saveSession();
      paint('h4[tabindex]');
    }
    if (action === 'next') nextQuestion();
    if (onOpenSourcePreview && (action === 'show-source' || action === 'show-evidence')) {
      const currentTask = session && !session.complete ? tasks.get(session.current) : null;
      const explicitIdx = button?.hasAttribute('data-evidence-paragraph') ? Number(button.dataset.evidenceParagraph) : null;
      const targetParagraphIndex = action === 'show-evidence' && currentTask
        ? currentTask.question.evidence
        : explicitIdx;
      const allowGrammar = (mode === 'vocabulary' && showCard)
        || (!['original', 'translation', 'vocabulary'].includes(mode) && session &&
          (session.complete || (mode !== 'exam' && Object.hasOwn(session.answers, session.current))));
      onOpenSourcePreview({ targetParagraphIndex, trigger: button, allowGrammar: Boolean(allowGrammar) });
      return;
    }
    const jumpTarget = {
      'show-source': '.rp-source h4',
      'show-task': '.rp-assessment > :first-child h4',
      'show-evidence': '.rp-evidence-option[data-correct]'
    }[action];
    if (jumpTarget) {
      const target = workspace.querySelector(jumpTarget);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: 'start' });
    }
  }, listenerOptions);

  instance.addEventListener('keydown', event => {
    if (showCard && event.target.matches('div[data-practice-action="flip"]') && ['Enter',' '].includes(event.key)) {
      event.preventDefault();
      event.target.click();
    }
  }, listenerOptions);
  instance.addEventListener('submit', event => {
    if (!event.target.matches('[data-practice-answer]')) return;
    event.preventDefault();
    const selection = event.target.querySelector('input:checked');
    if (selection) recordAnswer(Number(selection.value));
  }, listenerOptions);

  openMode(mode);
  return {
    stop,
    dispose() {
      stop();
      clearPracticeGrammar(instance);
      events.abort();
      instance.remove();
    },
    openMode: next => {
      if (next === mode) revealActiveMode();
      else openMode(next);
    },
    setFurigana: visible => { instance.dataset.furigana = visible ? 'show' : 'hide'; },
    setVocabulary(records) {
      if (listening) return;
      cards = vocabularyFor(data, records);
      cardIndex = 0;
      showCard = false;
      if (mode === 'vocabulary') paint();
    }
  };
}
