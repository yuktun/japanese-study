import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { analyzeGrammar, configureGrammarRecords, grammarReferenceDetails } from '../src/grammar-analysis.mjs';
import { loadGrammarContext } from '../src/grammar-context.mjs';
import { buildCatalog } from '../src/course-catalog.mjs';
import { buildQuestionBank } from '../src/remedial.mjs';

const json = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
globalThis.fetch = async path => ({
  ok: true,
  json: () => json('../' + path.replace(/^\.\//, ''))
});

const manifest = await json('../data/manifest.json');
const all = (await Promise.all(manifest.lessons.map(lesson => json('../' + lesson.grammar.slice(2))))).flat();
configureGrammarRecords(all);

const {groups} = await json('../data/course-boot.json');
const records = manifest.lessons.flatMap(lesson => ['grammar','vocabulary'].flatMap(type =>
  groups[lesson[type]].map(item => ({...item,type}))));
const bank = buildQuestionBank(buildCatalog(manifest, records), records)
  .filter(item => item.lessonKey.includes('intermediate-1'));
assert.equal(bank.length,459);
for (const question of bank) {
  await loadGrammarContext(question.lessonKey);
  const notes = analyzeGrammar(question.example.ja,question.lessonKey,{sourceId:question.exampleSourceId});
  assert.ok(notes.length,question.id + ' answer has no notes');
  if (question.evidenceType === 'word') {
    assert.equal(notes.length,1);
    const [word] = notes;
    assert.equal(word.term,question.example.ja);
    assert.ok(word.exampleJa && word.exampleZh && word.context && word.sourceLabel.includes('AI'),question.id);
  }
}
console.log('Review feedback has notes for all 459 items, including 29 vocabulary-only prompts.');

let entries = 0;
let examples = 0;
for (const lesson of manifest.lessons.filter(item => item.book === '中級 I')) {
  const key = 'y' + lesson.schoolYear + '-intermediate-1-l' + String(lesson.lesson).padStart(2, '0');
  await loadGrammarContext(key);
  for (const point of all.filter(item => item.schoolYear === lesson.schoolYear && item.book === lesson.book && item.lesson === lesson.lesson)) {
    const detail = grammarReferenceDetails(point.id);
    assert.equal(detail.sourceId, point.id);
    for (const field of ['schoolMeaning', 'usage', 'exampleJa', 'exampleZh', 'comparison', 'mistake']) {
      assert.ok(detail[field], point.id + ' missing ' + field);
    }
    entries++;
    for (const example of point.examples ?? []) {
      const notes = analyzeGrammar(example.ja, key, { sourceId: point.id });
      assert.ok(notes.some(note => note.sourceId === point.id), point.id + ' example missing its grammar reference');
      for (const {start, end, term} of notes) {
        assert.ok(Number.isInteger(start) && Number.isInteger(end) && start >= 0 && end > start && end <= example.ja.length);
        assert.equal(term, example.ja.slice(start, end));
      }
      examples++;
    }
  }
}
assert.equal(entries, 95);
assert.equal(examples, 351);

const key = 'y4-intermediate-1-l05';
const actual = all.find(item => item.id === 'y4-l5-g007').examples[1].ja;
const questionNotes = analyzeGrammar(actual, key, {sourceId:'y4-l5-g007'});
assert.ok(questionNotes.some(note => note.term === 'のだろうか' && note.sourceId === 'y4-l5-g007'));
assert.ok(questionNotes.some(note => note.term === 'ればいい' && note.sourceId === 'y2-l35-g004'));
assert.ok(!questionNotes.some(note => note.term === 'の' && note.sourceId === 'y2-l38-g001'));

const turn = all.find(item => item.id === 'y4-l5-g003').examples[0].ja;
assert.ok(!analyzeGrammar(turn, key).some(note => note.sourceId === 'y3-l4-g007'));
const sentence = all.find(item => item.id === 'y4-l5-g005').examples[0].ja;
assert.ok(!analyzeGrammar(sentence, key).some(note => note.term === 'ても' || note.term === 'しか'));

const repeated = '行くと思う。帰ると思う。';
assert.equal(analyzeGrammar(repeated, key).filter(note => note.term === 'と思う').length, 2);
const overlap = '読んでしまった';
const annotations = [
  {start:0,end:3,term:'読んで',pattern:'Vて形',meaning:'連接'},
  {start:2,end:7,term:'でしまった',pattern:'Vて形＋しまう',meaning:'完成'}
];
const explicit = analyzeGrammar(overlap, key, {annotations, annotationsOnly:true});
assert.equal(explicit.length, 2);
assert.ok(explicit.every(note => note.term === overlap.slice(note.start,note.end)));
assert.deepEqual(analyzeGrammar(overlap, 'y1-beginner-1-l01'), []);
for (const text of ['です','だ','でしょう','ません','ねえ','はい','ええ','いいえ','どうぞ','どうも','そう','何とか','じゃあ','ふうん','いや','おかげさまで','お願いします','また今度','さっぱり','てっきり','こんなこと','さん','ようだ','静かな部屋','学生らしい話']) {
  assert.ok(analyzeGrammar(text,key).some(note => note.meaning && note.exampleJa && note.exampleZh), 'missing short-form explanation: ' + text);
}
assert.deepEqual(analyzeGrammar('這句是用「は」表示主題。',key), []);
const feedback = '比較「本を読んだ。」同「本を読んだ。」的語氣。';
const quoted = analyzeGrammar(feedback,key,{kind:'listening-feedback'});
assert.equal(quoted.filter(note => note.term === 'を').length,2);
assert.ok(quoted.every(note => note.term === feedback.slice(note.start,note.end)));
assert.ok(analyzeGrammar('機能（きのう）','y4-intermediate-1-l09',{kind:'listening-focus'})[0]?.exampleZh);
assert.deepEqual(analyzeGrammar('中文說明：用「に」表示時間點。',key,{sourceId:'y1-l04-g003'}), []);
assert.ok(!analyzeGrammar('彼は本を読んだ。',key).some(note => note.term === 'だ' && note.sourceId === 'y1-l20-g001'));
assert.ok(analyzeGrammar('彼は会社員である。',key).some(note => note.sourceId === 'y3-l4-g005'));
assert.ok(!analyzeGrammar('彼は会社員である。',key).some(note => note.sourceId === 'y2-l30-g001'));
assert.ok(analyzeGrammar('本はもう読んである。',key).some(note => note.sourceId === 'y2-l30-g001'));
assert.ok(!analyzeGrammar('本はもう読んである。',key).some(note => note.sourceId === 'y3-l4-g005'));
assert.ok(analyzeGrammar('早く帰るといい。',key).some(note => note.pattern === 'V普通形＋といい'));
assert.ok(!analyzeGrammar('早く帰るといい。',key).some(note => note.sourceId === 'y2-l21-g003'));
assert.ok(analyzeGrammar('彼ほど多くない。',key).some(note => note.sourceId === 'y4-l9-g003'));
assert.ok(!analyzeGrammar('彼ほど多くない。',key).some(note => note.sourceId === 'y4-l9-g004'));
assert.ok(analyzeGrammar('彼ほど立派な人はいない。',key).some(note => note.sourceId === 'y4-l9-g004'));
assert.ok(!analyzeGrammar('彼ほど立派な人はいない。',key).some(note => note.sourceId === 'y4-l9-g003'));
assert.ok(!analyzeGrammar('何とか',key).some(note => note.sourceId === 'y4-l6-g004'));
assert.ok(!analyzeGrammar('おかげさまで',key).some(note => note.sourceId === 'y4-l8-g002'));
console.log('95 grammar entries and 351 examples, source links, phrase ranges, repeated and overlapping annotations passed.');
