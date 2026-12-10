import { lessonKey } from './course-catalog.mjs';
import { shuffledSequence } from './flashcard-review.mjs';

export const REMEDIAL_KEY = 'jp-study-remedial-v1';
const normalize = value => String(value ?? '').normalize('NFKC').replace(/\s+/g, ' ').trim();
const compact = value => normalize(value).replace(/ /g, '');
const entries = value => value && typeof value === 'object' && !Array.isArray(value)
  ? Object.entries(value) : [];
const validId = value => typeof value === 'string' && /^[a-z0-9-]+$/i.test(value);

function isTranslatedSentence(example) {
  return /[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(example?.ja ?? '')
    && /[。?!]$/.test(normalize(example.ja))
    && /\p{Script=Han}/u.test(example?.zh ?? '');
}

export function validQuestion(question) {
  return Boolean(question?.id && question.lessonKey && question.sourceId
    && question.exampleSourceId && question.explanationZh && isTranslatedSentence(question.example)
    && question.options?.length >= 3
    && new Set(question.options.map(option => normalize(option.text))).size === question.options.length
    && question.options.filter(option => option.id === question.answerId).length === 1);
}

function optionsFor(answer, alternatives) {
  const options = new Map();
  for (const value of [answer, ...alternatives]) {
    if (normalize(value) && !options.has(normalize(value))) options.set(normalize(value), value);
  }
  return [...options.values()].slice(0, 4).map((text, index) => ({ id: `o${index}`, text }));
}

export function buildQuestionBank(catalog, items) {
  const bank = [];
  for (const lesson of catalog) {
    const records = items.filter(item => lessonKey(item) === lesson.key);
    const vocabulary = records.filter(item => item.type === 'vocabulary' && item.meaningZh && (item.kanji || item.kana));
    const grammar = records.filter(item => item.type === 'grammar');
    const examples = records.flatMap(source => (source.examples ?? []).map(example => ({ ...example, source })));
    const sentences = examples.filter(isTranslatedSentence);

    function add(source, example, { id, prompt, options, explanationZh }) {
      const question = {
        id, lessonKey: lesson.key, schoolYear: lesson.schoolYear, sourceId: source.id,
        exampleSourceId: example.source.id, exampleModule: example.source.type,
        module: source.type, contentSource: 'ai_derived', prompt, options, answerId: 'o0',
        explanationZh, example: { ja: example.ja, zh: example.zh }
      };
      if (!validQuestion(question)) return;

      const offset = [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0) % options.length;
      question.options = [...options.slice(offset), ...options.slice(0, offset)];
      bank.push(question);
    }

    for (const item of vocabulary) {
      const term = item.kanji || item.kana;
      const meaning = normalize(item.meaningZh);
      const sameMeaning = vocabulary.filter(other => normalize(other.meaningZh) === meaning);
      const sameTerm = vocabulary.filter(other => compact(other.kanji || other.kana) === compact(term));
      if (sameMeaning.length !== 1 || sameTerm.length !== 1) continue;
      const example = sentences.find(line => line.source === item)
        || sentences.find(line => compact(line.ja).includes(compact(term)));
      if (!example) continue;
      add(item, example, {
        id: `original-v1-${item.id}`,
        prompt: `「${term}」在本課詞彙表中的中文意思是甚麼？`,
        options: optionsFor(item.meaningZh, vocabulary.map(other => other.meaningZh)),
        explanationZh: `本課詞彙表把「${term}」列作「${item.meaningZh}」。`
          + (item.kana && item.kana !== term ? `讀作「${item.kana}」。` : '')
      });
    }

    for (const [index, example] of examples.entries()) {
      if (!isTranslatedSentence(example)) continue;
      const item = example.source;
      if (sentences.filter(line => compact(line.ja) === compact(example.ja)).length !== 1
        || sentences.filter(line => compact(line.zh) === compact(example.zh)).length !== 1) continue;
      add(item, example, {
        id: `original-example-v1-${item.id}-${index}`,
        prompt: `依本課例句，「${example.ja}」的中文意思是甚麼？`,
        options: optionsFor(example.zh, sentences.map(line => line.zh)),
        explanationZh: item.explanationZh
          || `本課用這句示範「${item.pattern || item.kanji || item.kana}」。${item.meaningZh ?? ''}請對照日文和教材譯文。`
      });
    }

    for (const item of grammar) {
      if (!item.meaningZh || grammar.filter(other => normalize(other.pattern) === normalize(item.pattern)).length !== 1) continue;
      const example = sentences.find(line => line.source === item);
      if (!example) continue;
      add(item, example, {
        id: `original-v1-${item.id}`,
        prompt: `依本課文法說明，「${item.pattern}」應配對哪個意思或用法？`,
        options: optionsFor(item.meaningZh, grammar.map(other => other.meaningZh)),
        explanationZh: item.explanationZh || `本課將此句型用於「${item.meaningZh}」。請對照下方例句。`
      });
    }
  }
  return bank;
}

export function normalizeRemedial(value) {
  const state = { version: 1, wrong: {}, correctedCards: {}, session: null, completed: 0 };
  if (value?.version !== 1) return state;
  state.wrong = Object.fromEntries(entries(value.wrong).filter(([id, flag]) => validId(id) && flag === true));
  state.correctedCards = Object.fromEntries(entries(value.correctedCards)
    .filter(([id, stamp]) => validId(id) && typeof stamp === 'string'));
  state.completed = Number.isSafeInteger(value.completed) && value.completed >= 0 ? value.completed : 0;

  const current = value.session;
  if (!Array.isArray(current?.ids) || current.ids.length !== 5 || !current.ids.every(validId)
    || new Set(current.ids).size !== 5 || !Number.isInteger(current.index)
    || current.index < 0 || current.index > 5 || (current.index === 5) !== (current.finished === true)) return state;
  const allowedAnswers = current.ids.slice(0, current.index + 1);
  const answers = Object.fromEntries(entries(current.answers).filter(([id, answer]) =>
    allowedAnswers.includes(id) && /^o[0-3]$/.test(answer?.answerId) && typeof answer.correct === 'boolean'));
  if (!current.ids.slice(0, current.index).every(id => Object.hasOwn(answers, id))) return state;
  state.session = {
    ids: [...current.ids], index: current.index, answers, finished: current.index === 5,
    lessonKey: validId(current.lessonKey) ? current.lessonKey : null,
    wrongOnly: current.wrongOnly === true,
    supplementIds: Array.isArray(current.supplementIds)
      ? current.supplementIds.filter(id => current.ids.includes(id)) : []
  };
  return state;
}

function acrossYears(questions, random) {
  const shuffled = shuffledSequence(questions, random);
  const years = [...new Set(shuffled.map(question => question.schoolYear))];
  const buckets = years.map(year => shuffled.filter(question => question.schoolYear === year));
  const result = [];
  for (let row = 0; result.length < shuffled.length; row++) {
    for (const bucket of buckets) {
      if (bucket[row]) result.push(bucket[row]);
    }
  }
  return result;
}

export function startSession(value, bank, {
  lessonKey: selectedLesson = null, wrongOnly = false, reviewCards = {}, random = Math.random
} = {}) {
  const state = normalizeRemedial(value);
  const pool = bank.filter(question => !selectedLesson || question.lessonKey === selectedLesson);
  if (pool.length < 5) throw new Error('可核實的題目不足五題，暫不能開始。');

  const ordered = acrossYears(pool, random);
  const wrong = wrongOnly ? ordered.filter(question => state.wrong[question.id]) : [];
  if (wrongOnly) {
    const represented = new Set(wrong.map(question => question.sourceId));
    for (const question of ordered) {
      const id = question.sourceId;
      const card = reviewCards[id];
      if (card?.status !== 'incorrect' || represented.has(id)
        || state.correctedCards[id] === (card.lastReviewed || '')) continue;
      wrong.push(question);
      represented.add(id);
    }
  }
  const wrongIds = new Set(wrong.map(question => question.id));
  const chosen = [...wrong, ...ordered.filter(question => !wrongIds.has(question.id))].slice(0, 5);
  return {
    ...state,
    session: {
      ids: chosen.map(question => question.id), index: 0, answers: {}, lessonKey: selectedLesson,
      wrongOnly, supplementIds: wrongOnly
        ? chosen.filter(question => !wrongIds.has(question.id)).map(question => question.id) : [],
      finished: false
    }
  };
}

export function submitAnswer(value, bank, answerId, reviewCards = {}) {
  const state = normalizeRemedial(value);
  const session = state.session;
  const question = session && bank.find(item => item.id === session.ids[session.index]);
  if (!question || session.answers[question.id] || !question.options.some(option => option.id === answerId)) return state;

  const correct = answerId === question.answerId;
  if (correct) {
    delete state.wrong[question.id];
    const card = reviewCards[question.sourceId];
    if (card?.status === 'incorrect') state.correctedCards[question.sourceId] = card.lastReviewed || '';
  } else {
    state.wrong[question.id] = true;
  }
  session.answers[question.id] = { answerId, correct };
  return state;
}

export function nextQuestion(value) {
  const state = normalizeRemedial(value);
  const session = state.session;
  if (!session || !session.answers[session.ids[session.index]]) return state;
  session.index++;
  session.finished = session.index === 5;
  if (session.finished) state.completed++;
  return state;
}
