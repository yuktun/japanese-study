import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { analyzeGrammar, configureGrammarRecords } from '../src/grammar-analysis.mjs';
import { fingerprint, isBeginner, loadGrammarContext } from '../src/grammar-context.mjs';
import { dialogueTranslation } from '../src/y13-study.mjs';
import { buildCatalog, lessonKey } from '../src/course-catalog.mjs';
import { buildQuestionBank } from '../src/remedial.mjs';

const read = path => JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''));
const json = path => read(new URL('../' + path, import.meta.url));
const { groups, manifest } = json('data/course-boot.json');
const all = manifest.lessons.flatMap(l => ['vocabulary', 'grammar'].flatMap(type =>
  groups[l[type]].map(item => ({ ...item, type }))));
const grammar = new Map(all.filter(r => r.type === 'grammar').map(r => [r.id, r]));
configureGrammarRecords([...grammar.values()]);
globalThis.fetch = async path => ({ ok: true, json: async () => json(path) });
const hash = text => fingerprint(Array.from(text));
const revised = dialogueTranslation('y3-beginner-2-l42', '我不太想過存錢的事呢。');
assert.equal(revised, '我倒沒怎麼想過要存錢。');
assert.equal(dialogueTranslation('y3-beginner-2-l42', revised), revised);
assert.equal(dialogueTranslation('y3-beginner-2-l42', '新譯文'), '新譯文');
const dialogueRoot = process.env.JP_STUDY_DIALOGUE_ROOT;
const privateRoot = process.env.JP_STUDY_PRIVATE_TEST_ROOT;
const totals = { lessons:0, turns:0, annotatedTurns:0, paragraphs:0, notes:0, words:0, examples:0, skipped:0 };

function* examples(node) {
  yield* node.examples || [];
  for (const field of ['subpatterns','sections','children','reference','comparison']) {
    for (const child of [node[field]].flat()) if (child && typeof child === 'object') yield* examples(child);
  }
}

for (const lesson of manifest.lessons.filter(l => l.book.startsWith('初級'))) {
  const key = lessonKey(lesson);
  const index = json('data/grammar-notes/' + key + '.json');
  assert.equal(index.lesson, key);
  assert.doesNotMatch(JSON.stringify(index), /https?:|\.pdf|\.mp3|[A-Z]:\\\\/i);
  assert.ok(await loadGrammarContext(key), key);
  totals.lessons++;
  function check(text, context, count) {
    const found = analyzeGrammar(text, key, context);
    assert.equal(found.length, count, key + ' ' + JSON.stringify(context));
    let offset = 0;
    for (const note of found) {
      assert.ok(note.start >= offset && note.end <= text.length && note.term.trim(), key);
      offset = note.end;
      assert.ok(note.meaning || note.context, key + ' ' + note.sourceId);
      if (note.context) assert.match(note.sourceLabel, /AI 補充/);
      if (note.sourceId) {
        const school = grammar.get(note.sourceId);
        assert.ok(school?.book.startsWith('初級') && school.lesson <= lesson.lesson, note.sourceId);
      }
    }
    assert.deepEqual(analyzeGrammar(text + '。', key, context), []);
    return found;
  }
  const filename = 'lesson-' + String(lesson.lesson).padStart(2, '0') + '-dialogue.json';
  const path = dialogueRoot ? join(dialogueRoot, filename) : privateRoot &&
    join(privateRoot, 'year' + lesson.schoolYear, lesson.schoolYear === 3 ? 'b2' : 'dialogues', filename);
  const lines = path && read(path).lines;
  if (path) assert.equal(lines.length, index.dialogue.length, key);
  for (const [line, [id, ...notes]] of index.dialogue.entries()) {
    const length = Number(id.split('-')[0]);
    for (const [start, end, source, hint] of notes) {
      assert.ok(start >= 0 && end > start && end <= length && hint && (!source || grammar.has(source)), key);
    }
    if (lines) {
      const text = lines[line].tokens.map(t => typeof t === 'string' ? t : t.text).join('');
      assert.equal(hash(text), id, key + ' line ' + line);
      check(text, { kind:'dialogue', line }, notes.length);
    }
    totals.turns++;
    if (notes.length) totals.annotatedTurns++;
    totals.notes += notes.length;
  }
  const paragraphs = json(lesson.reading).paragraphs;
  assert.equal(Object.keys(index.reading).length, paragraphs.length);
  for (const { ja } of paragraphs) {
    const notes = index.reading[hash(ja)];
    assert.ok(notes?.length, key);
    check(ja, { kind:'reading' }, notes.length);
    totals.paragraphs++;
    totals.notes += notes.length;
  }
  for (const sourceId of Object.keys(index.words || {})) {
    const item = groups[lesson.vocabulary].find(v => v.id === sourceId);
    check(item.kanji || item.kana, { sourceId }, 1);
    totals.words++;
  }
  const seen = new Set();
  for (const record of groups[lesson.grammar]) {
    for (const { ja } of examples(record)) {
      if (!ja) continue;
      const skip = record.id === 'y2-l35-g002' && ja.includes('×') && !ja.includes('○');
      const [note] = check(ja, { sourceId:record.id }, skip ? 0 : 1);
      if (skip) { totals.skipped++; continue; }
      assert.doesNotMatch(ja, /あしたに休みます|この手帳はだれの手帳ですか/);
      if (ja === 'わたしはあした休みます。') assert.equal(note.term, 'あした');
      if (ja.startsWith('この手帳はだれのですか')) assert.equal(note.term, 'だれの');
      assert.equal(note.sourceId, record.id);
      seen.add(hash(ja));
      totals.examples++;
    }
  }
  assert.deepEqual(seen, new Set(Object.keys(index.examples)), key);
}
assert.deepEqual(totals, { lessons:50, turns:491, annotatedTurns:201, paragraphs:150, notes:389,
  words:69, examples:1069, skipped:2 });
const bank = buildQuestionBank(buildCatalog(manifest, all), all).filter(q => isBeginner(q.lessonKey));
let sentences = 0;
let words = 0;
for (const q of bank) {
  const notes = analyzeGrammar(q.example.ja, q.lessonKey, { sourceId:q.exampleSourceId });
  if (q.evidenceType === 'word') { if (notes.length) words++; }
  else { assert.ok(notes.length, q.id); sentences++; }
}
assert.deepEqual([sentences, words], [1071, 73]);
console.log(totals, { sentences, words, checkedPrivateDialogue:Boolean(dialogueRoot || privateRoot) });
