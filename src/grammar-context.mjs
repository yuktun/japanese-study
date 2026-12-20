import { inflectionNotes } from './grammar-inflections.mjs';

const lessons = new Map();
const pending = new Map();

export async function loadGrammarContext(lessonKey) {
  if (!/^y(?:3-intermediate-1-l0[1-4]|4-intermediate-1-l(?:0[5-9]|1[0-2]))$/.test(lessonKey)) return false;
  if (lessons.has(lessonKey)) return false;
  if (!pending.has(lessonKey)) {
    const request = fetch(`./data/grammar-notes/${lessonKey}.json`)
      .then(response => response.ok ? response.json() : undefined)
      .then(data => {
        if (data?.lesson !== lessonKey || !data.sentences || !Array.isArray(data.tags)) return false;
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
function fingerprint(chars) {
  let hash = 2166136261;
  for (const char of chars) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
  return chars.length + '-' + (hash >>> 0).toString(16).padStart(8, '0');
}

export function grammarTokens(text, lessonKey) {
  const lesson = lessons.get(lessonKey);
  if (!lesson || !text) return [];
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
