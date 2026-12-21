import { inflectionNotes } from './grammar-inflections.mjs';

const lessons = new Map();
const pending = new Map();
export const isBeginner = key => /^y(?:1-beginner-1-l(?:0[1-9]|1\d|20)|2-beginner-1-l2[1-5]|2-beginner-2-l(?:2[6-9]|3\d|40)|3-beginner-2-l(?:4[1-9]|50))$/.test(key);
export const hasGrammarNotes = key => isBeginner(key) || /^y(?:3-intermediate-1-l0[1-4]|4-intermediate-1-l(?:0[5-9]|1[0-2]))$/.test(key);

export async function loadGrammarContext(lessonKey) {
  if (!hasGrammarNotes(lessonKey)) return false;
  if (lessons.has(lessonKey)) return false;
  if (!pending.has(lessonKey)) {
    const request = fetch(`./data/grammar-notes/${lessonKey}.json`)
      .then(response => response.ok ? response.json() : undefined)
      .then(data => {
        if (data?.lesson !== lessonKey) return false;
        if (isBeginner(lessonKey)) {
          if (!Array.isArray(data.dialogue) || !data.reading || !data.examples) return false;
        } else if (!data.sentences || !Array.isArray(data.tags)) return false;
        lessons.set(lessonKey, data);
        return true;
      })
      .catch(() => false)
      .finally(() => pending.delete(lessonKey));
    pending.set(lessonKey, request);
  }
  return pending.get(lessonKey);
}

// Same code-point index as scripts/build-grammar-context.py. Convert offsets to
// DOM (UTF-16) positions only after the exact sentence has been recognised.
export function fingerprint(chars) {
  let hash = 2166136261;
  for (const char of chars) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
  return chars.length + '-' + (hash >>> 0).toString(16).padStart(8, '0');
}

// Beginner lessons use only indexed positions. The line number distinguishes
// repeated turns and the fingerprint prevents applying old offsets to new text.
export function beginnerEntries(text, key, context) {
  const data = lessons.get(key);
  if (!data || !text) return [];
  const hash = fingerprint(Array.from(text));
  if (context.kind === 'dialogue') {
    const turn = data.dialogue[context.line];
    if (turn?.[0] !== hash) return [];
    return turn.slice(1);
  }
  const word = data.words?.[context.sourceId];
  if (word && word[0] === hash) return [[0,text.length,word[1],word[2]]];
  if (data.reading[hash]) return data.reading[hash];
  const examples = data.examples[hash];
  return Array.isArray(examples) ? examples.filter(entry => !context.sourceId || entry?.[2] === context.sourceId) : [];
}

function exampleSection(node, text) {
  for (const child of [...(node.subpatterns || []), ...(node.children || []), ...(node.sections || [])]) {
    const section = exampleSection(child,text);
    if (section) return section;
  }
  return node.examples?.some(example => example.ja === text) ? node : null;
}

export function beginnerNotes(text, key, context, reference) {
  const entries = beginnerEntries(text,key,context);
  if (!Array.isArray(entries)) return [];
  return entries.filter(Array.isArray).flatMap(([start,end,sourceId,hint]) => {
    if (!(Number.isInteger(start) && start >= 0 && Number.isInteger(end) && end > start && end <= text.length)) return [];
    const school = reference(sourceId);
    if (!school && !hint) return [];
    const section = school && exampleSection(school,text) || school;
    const sample = section?.examples?.find(e => e.ja && e.ja !== text && !e.ja.includes('×')
      && !e.ja.includes('あしたに休みます') && e.zh && !e.zh.includes('未提供'));
    const meaning = section?.meaningZh || school?.meaningZh || '';
    const notes = section?.notes || school?.notes;
    const explanation = section?.explanationZh || school?.explanationZh
      || (Array.isArray(notes) ? notes.filter(line=>typeof line==='string').join('\n') : typeof notes==='string' ? notes : '');
    const summary = (meaning || explanation).split('\n')[0];
    const short = hint ? (meaning.length <= 70 ? meaning : '') : summary;
    return [{
      start, end, term:text.slice(start,end), sourceId, pattern:section?.pattern || school?.pattern,
      meaning:short, context:hint,
      schoolMeaning:[...new Set([meaning,explanation])].filter(s=>s && s!==short).join('\n'),
      exampleJa:sample?.ja, exampleZh:sample?.zh, schoolExample:true,
      sourceLabel:hint ? (school ? '學校筆記 · 本句為 AI 補充說明' : 'AI 補充說明') : '學校筆記'
    }];
  });
}

export function grammarTokens(text, lessonKey) {
  const lesson = lessons.get(lessonKey);
  if (!lesson?.sentences || !text) return [];
  const chars = Array.from(text);
  const parts = lesson.sentences[fingerprint(chars)];
  if (!Array.isArray(parts) || parts.length % 3) return [];
  const offsets = [0];
  for (const char of chars) offsets.push(offsets.at(-1) + char.length);
  const tokens = [];
  for (let i = 0; i < parts.length; i += 3) {
    const start = offsets[parts[i]];
    const end = offsets[parts[i + 1]];
    const tag = lesson.tags[parts[i + 2]];
    if (!Array.isArray(tag) || tag.length !== 6 || !(end > start)) return [];
    const [pos, sub, conjugation, form, drop, suffix] = tag;
    const term = text.slice(start, end);
    let lemma = term.slice(0, term.length - drop) + suffix;
    if (conjugation === 'サ行変格' && /^[しさせ]/.test(term)) lemma = 'する';
    if (conjugation === 'カ行変格' && /^[きこ]/.test(term)) lemma = 'くる';
    tokens.push({start, end, text:term, pos, sub, lemma, form, conjugation});
  }
  return tokens;
}

export function sentenceNotes(text, lessonKey) {
  return inflectionNotes(text, grammarTokens(text, lessonKey));
}

// Editorial notes use positions, never a copy of the source sentence. A
// missing fingerprint means the text changed and the old note no longer fits.
export function applySentenceFocus(text, lessonKey, notes, referenceDetails) {
  const lesson = lessons.get(lessonKey);
  if (!lesson?.focus) return notes;
  const key = fingerprint(Array.from(text));
  const spans = lesson.paragraphs?.[key] ?? [[0, key]];
  let result = notes;
  // Practice previews show whole paragraphs instead of individual sentences.
  for (const [offset, sentence] of spans) {
    result = addFocus(text, result, offset, lesson.focus[sentence], referenceDetails);
  }
  return result;
}

function addFocus(text, notes, offset, entry, referenceDetails) {
  if (!entry) return notes;
  const start = offset + entry[0];
  const end = offset + entry[1];
  const context = entry[2];
  if (!(start >= 0 && start < end && end <= text.length && context)) return notes;
  const sourceId = entry[3];
  const term = text.slice(start, end);
  const match = notes.find(note => note.start === start && note.end === end && (!sourceId || note.sourceId === sourceId));
  if (match) {
    const label = match.sourceLabel || '';
    const sourceLabel = label.includes('AI') ? label : [label, '本句為 AI 補充說明'].filter(Boolean).join(' · ');
    return [{ ...match, context, sourceLabel }, ...notes.filter(note => note !== match)];
  }
  if (sourceId) {
    const detail = referenceDetails(sourceId);
    const schoolOnly = detail?.sourceLabel === '學校筆記';
    const focus = { ...detail, start, end, term, context, sourceId, sourceLabel:'AI 補充說明' };
    if (schoolOnly) {
      // Full school notes and examples belong in the expandable section.
      focus.meaning = '';
      focus.usage = '';
      focus.schoolExample = true;
    }
    const other = notes.filter(note => {
      if (note.start === start && note.end === end) return false;
      return note.sourceId !== sourceId || note.end <= start || note.start >= end;
    });
    return [focus, ...other];
  }
  return [{ start, end, term, pattern:term, context, sourceLabel:'AI 補充說明' }, ...notes];
}
