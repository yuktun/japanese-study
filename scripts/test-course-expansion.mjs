import assert from 'node:assert/strict';
import { courseReview } from '../src/course-review.mjs';
import { readFile } from 'node:fs/promises';
import { buildCatalog, courseUrl, isOnlineReaderPage, lessonKey, materialUrl, MODULES, moduleStatus, parseCourseRoute, readerBlocks, statusLabel } from '../src/course-catalog.mjs';
import { getIntermediateReadingLesson, isIntermediateReaderRoute, publicIntermediateReaders } from '../src/intermediate-reading-lessons.mjs';
import { recentLessonStore } from '../src/navigation-state.mjs';
import { validateReadingPractice } from '../src/reading-practice.mjs';
import { buildQuestionBank, normalizeRemedial, startSession, submitAnswer, nextQuestion, validQuestion } from '../src/remedial.mjs';

const json = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const manifest = await json('../data/manifest.json');
const courseMap = await json('../data/course-map.json');
const records = (await Promise.all(manifest.lessons.flatMap(lesson =>
  ['vocabulary', 'grammar', 'reference'].filter(type => lesson[type]).map(async type =>
    (await json(`../${lesson[type].slice(2)}`)).map(item => ({ ...item, type })))
))).flat();

const catalog = buildCatalog(manifest, records);
const mapped = courseMap.years.filter(group => group.schoolYear <= 4).flatMap(group =>
  (group.segments || [group]).flatMap(segment => Array.from(
    { length: segment.lessons.to - segment.lessons.from + 1 },
    (_, offset) => lessonKey({ schoolYear: group.schoolYear, book: segment.book, lesson: segment.lessons.from + offset })
  ))
);
assert.deepEqual(catalog.map(lesson => lesson.key), mapped, 'all mapped lessons have stable, ordered, unambiguous keys');
assert.equal(catalog.length, 62);
assert.deepEqual([1, 2, 3, 4].map(year => catalog.filter(lesson => lesson.schoolYear === year).length), [20, 20, 14, 8]);
assert.deepEqual(['vocabulary', 'grammar', 'reference'].map(type => records.filter(item => item.type === type).length), [3122, 319, 8]);
assert.equal(new Set(records.map(item => item.id)).size, 3449);
for (const lesson of catalog) {
  assert.deepEqual(Object.keys(lesson.modules), Object.keys(MODULES));
  assert.equal(statusLabel(lesson.modules.vocabulary), '讀音及詞義已核對', lesson.key);
  assert.equal(statusLabel(lesson.modules.grammar), '例句已核對', lesson.key);
  const { reading, listening } = lesson.modules;
  const year4 = lesson.schoolYear === 4;
  assert.equal(statusLabel(reading), '原創練習');
  assert.equal(statusLabel(listening), year4 ? '線上可用' : '原創練習');
  assert.equal(lesson.reading, `./data/reading/${lesson.key}.json`);
  const lessonReading = await json(`../${lesson.reading.slice(2)}`);
  assert.ok(validateReadingPractice(lessonReading, lesson.key), lesson.key);
  assert.ok(lessonReading.paragraphs.every(paragraph => paragraph.tokens?.length), 'the passage has kana annotations');
  assert.equal(isIntermediateReaderRoute(parseCourseRoute(`#/lesson/${lesson.key}/reading`)), year4);
  if (!year4) continue;
  const metadata = getIntermediateReadingLesson(lesson.key);
  assert.equal(reading.online.requiresAccount, lesson.key !== 'y4-intermediate-1-l05');
  assert.equal(Object.hasOwn(reading.online, 'url'), false);
  assert.deepEqual(reading.online.pages.map(page => page.page), lesson.lesson === 12 ? [11, 12] : [11]);
  assert.ok(reading.online.pages.every(page => isOnlineReaderPage(`${lesson.key}-p-${page.page}`)));
  assert.match(listening.online.url, /^https:\/\/ttrw\.jp\/static\/sound\/sound\d+\.mp3$/);
  assert.equal(listening.online.url, metadata.recording.url);
}
assert.equal(isOnlineReaderPage('y4-intermediate-1-l05-p-12'), false);
assert.equal(isOnlineReaderPage('y3-intermediate-1-l01-p-11'), false);
const combined = buildCatalog(manifest, records, {
  'y4-intermediate-1-l05': { reading: { assetId: 'test-original', review: 'verified' } },
  'y4-intermediate-1-l06': { listening: { audioId: 'test-narration', review: 'unverified' } }
});
const fifth = combined.find(lesson => lesson.key === 'y4-intermediate-1-l05').modules;
const sixth = combined.find(lesson => lesson.key === 'y4-intermediate-1-l06').modules;
assert.deepEqual([moduleStatus(fifth.reading), moduleStatus(fifth.listening)], ['verified', 'online']);
const cueRanges = getIntermediateReadingLesson('y4-intermediate-1-l05').recording.paragraphAudio;
assert.equal(cueRanges.ranges.length, 3);
assert.equal(cueRanges.sentences.length, 15);
assert.ok(cueRanges.sentences.every(([start, end], i, entries) =>
  end > start && (!i || start >= entries[i - 1][1])
  && cueRanges.ranges.some(([first, last]) => start >= first && end <= last)));
assert.ok(getIntermediateReadingLesson('y4-intermediate-1-l06').recording.paragraphAudio.ranges.length === 4);
assert.ok(getIntermediateReadingLesson('y4-intermediate-1-l12').recording.paragraphAudio.ranges.length === 17);
assert.deepEqual(publicIntermediateReaders, [{
  url: 'https://japanese-study-sync-readers.web.app/lesson-05.json', sourcePageIds: ['y4-intermediate-1-l05-p-11']
}]);
assert.deepEqual([moduleStatus(sixth.reading), moduleStatus(sixth.listening)], ['practice', 'unverified']);
assert.deepEqual(parseCourseRoute(''), { view: 'courses' });
assert.deepEqual(parseCourseRoute(courseUrl(3, 'y3-intermediate-1-l01')), {
  view: 'courses', year: 3, lesson: 'y3-intermediate-1-l01'
});
assert.deepEqual(parseCourseRoute('#/courses?year=5'), { view: 'courses' });
assert.deepEqual(parseCourseRoute('#/library?search=1'), { view: 'library', focusSearch: true });
for (const item of records) {
  assert.deepEqual(parseCourseRoute(materialUrl(item)), {
    view: 'lesson', key: lessonKey(item), module: item.type === 'reference' ? 'grammar' : item.type, itemId: item.id
  });
}
const changed = buildCatalog(manifest, [{ ...records[0], meaningZh: '改動' }, ...records.slice(1)]);
assert.equal(statusLabel(changed[0].modules.vocabulary), '未核對');
assert.equal(statusLabel(changed[0].modules.grammar), '例句已核對');
assert.equal(statusLabel(buildCatalog(manifest, [])[0].modules.vocabulary), '未有資料');
const storage = new Map();
let account;
const recent = recentLessonStore(() => account, () => ({
  getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value)
}));
for (const lesson of catalog.slice(0, 6)) recent.remember({ key: lesson.key, module: 'reading' });
assert.deepEqual(recent.read().map(entry => entry.key), catalog.slice(1, 6).reverse().map(lesson => lesson.key));
account = 'test-account';
assert.deepEqual(recent.read(), []);
recent.remember({ key: catalog[0].key, module: 'grammar' });
recent.remember({ key: catalog[0].key, module: 'reading', readerPosition: 'sentence-1' });
assert.deepEqual(recent.read(), [{ key: catalog[0].key, module: 'reading', readerPosition: 'sentence-1' }]);
account = undefined;
assert.equal(recent.read()[0].key, catalog[5].key);
assert.deepEqual(parseCourseRoute('#/lesson/y3-intermediate-1-l01/grammar?item=y3-i1-l01-g001'), {
  view: 'lesson', key: 'y3-intermediate-1-l01', module: 'grammar', itemId: 'y3-i1-l01-g001'
});
assert.deepEqual(parseCourseRoute('#/lesson/y5-intermediate-1-l01/reading'), { view: 'missing' });
assert.deepEqual(parseCourseRoute('#/lesson/y1-beginner-1-l01/unknown'), { view: 'missing' });
const demoPage = { assetId: 'fixture-page' };
const reader = { sourcePageId: demoPage.assetId, blocks: [{ id: 'a', text: 'これはテストです。' }] };
assert.deepEqual(readerBlocks(reader, demoPage), reader.blocks);
assert.equal(readerBlocks({ ...reader, sourcePageId: 'different-page' }, demoPage), null);
assert.equal(readerBlocks({ ...reader, blocks: [...reader.blocks, ...reader.blocks] }, demoPage), null);
assert.equal(readerBlocks({ ...reader, blocks: [{ id: 'a', text: '   ' }] }, demoPage), null);

const bank = buildQuestionBank(catalog, records);
const items = new Map(records.map(item => [item.id, item]));
const questions = new Map(bank.map(question => [question.id, question]));
for (const {key} of catalog) {
  const pool = bank.filter(q => q.lessonKey === key);
  assert.equal(courseReview(key, 'exercises', pool)?.scopeLabel, '答案已核對', key);
  assert.equal(courseReview(key, 'exercises', pool.slice(1)), null);
}
assert.equal(questions.size, bank.length, 'question IDs are unique');
const allExamples = node => [
  ...(node.examples || []), ...(node.subpatterns || []).flatMap(allExamples),
  ...(node.children || []).flatMap(allExamples)
];
for (const question of bank) {
  assert.ok(validQuestion(question));
  assert.equal(question.contentSource, 'ai_derived');
  const source = items.get(question.sourceId);
  const exampleSource = items.get(question.exampleSourceId);
  assert.equal(lessonKey(source), question.lessonKey);
  assert.equal(lessonKey(exampleSource), question.lessonKey);
  assert.equal(question.exampleModule, exampleSource.type);
  assert.doesNotMatch(JSON.stringify(question), /原文未提供中文翻譯/);
  assert.doesNotMatch(question.prompt, /食事ながら|どちらかというば/);
  if (question.translationSource === 'ai_derived') {
    const index = exampleSource.examples.findIndex(line => line.ja === question.example.ja);
    if (exampleSource.id === 'y4-l12-g008') {
      assert.equal(index, 3);
      assert.equal(question.example.zh, exampleSource.supplementary['例4參考譯文']);
      assert.doesNotMatch(question.example.zh, /能喝/);
    } else {
      assert.equal(exampleSource.examples[index].zh, '原文未提供中文翻譯。');
      assert.equal(question.example.zh, exampleSource.supplementary[`例${index+1}譯文`]);
    }
    assert.match(question.explanationZh, /AI 補充說明/);
  } else if (question.evidenceType === 'word') {
    assert.equal(exampleSource.type, 'vocabulary');
    assert.equal(source, exampleSource);
    assert.deepEqual(question.example, { ja: source.kanji || source.kana, zh: source.meaningZh });
  } else {
    assert.ok(allExamples(exampleSource).some(example =>
      example.ja === question.example.ja && example.zh === question.example.zh),
    'feedback preserves the translated school example');
    if (question.example.ja.includes('×')) assert.match(question.explanationZh, /錯誤示範/);
  }
  const answer = question.options.find(o => o.id === question.answerId).text;
  if (question.id.startsWith('cloze-')) {
    assert.ok(question.example.ja.includes(question.prompt.split('\n')[0].slice('依教材原句填空。'.length).replace('（　）', answer)));
  } else if (question.id.startsWith('kana-')) {
    assert.equal(answer, source.kana.normalize('NFKC').replace(/\s+/g, ''), question.id);
  } else if (question.id.startsWith('original-v1-')) {
    assert.equal(answer, source.meaningZh, question.id);
  } else {
    assert.equal(answer, question.example.zh, question.id);
  }
}
assert.equal(bank.filter(q => q.id.startsWith('cloze-')).length, 17);
assert.equal(questions.get('original-v1-y1-l01-v019').options.filter(o => o.text.includes('誰')).length, 1,
  'politeness information does not make a second correct translation into a distractor');
assert.equal(questions.get('original-v1-y1-l01-v007').example.ja, '社員');
assert.equal(questions.get('original-v1-y1-l02-v037').example.ja, 'あ');
assert.equal(questions.get('original-v1-y2-l30-v040').example.ja, '雨がまだ降っています。');
assert.ok(bank.some(q => q.sourceId === 'y3-l50-g001' && q.id.startsWith('nested-')));
assert.ok(bank.some(q => q.sourceId.startsWith('y2-l29-v')));
const random = () => 0.5;
for (const lesson of catalog) {
  const session = startSession(null, bank, { lessonKey: lesson.key, random }).session;
  if (lesson.book.startsWith('初級')) {
    const pool = bank.filter(q => q.lessonKey === lesson.key);
    assert.ok(pool.length >= 30, lesson.key);
    assert.deepEqual(new Set(session.ids.map(id => questions.get(id).module)), new Set(['grammar', 'vocabulary']));
    assert.equal(new Set(pool.map(q => q.prompt)).size, pool.length, lesson.key);
    const again = startSession({ version: 1, session }, bank, { lessonKey: lesson.key, random });
    assert.ok(again.session.ids.every(id => !session.ids.includes(id)));
  }
  assert.equal(new Set(session.ids).size, 5);
  assert.ok(session.ids.every(id => questions.get(id).lessonKey === lesson.key));
}
assert.throws(() => startSession(null, bank.slice(0, 4)), /不足五題/);

let state = startSession(null, bank, { random });
const first = questions.get(state.session.ids[0]);
assert.deepEqual(new Set(state.session.ids.map(id => questions.get(id).schoolYear)), new Set([1, 2, 3, 4]));
assert.deepEqual(nextQuestion(state), state, 'an unanswered question cannot advance');
assert.deepEqual(submitAnswer(state, bank, 'bad'), state, 'unknown answers cannot be saved');
const mistake = first.options.find(option => option.id !== first.answerId).id;
state = submitAnswer(state, bank, mistake);
assert.equal(state.wrong[first.id], true);
assert.deepEqual(submitAnswer(state, bank, first.answerId), state, 'a double click cannot change an answer');
assert.deepEqual(normalizeRemedial(JSON.parse(JSON.stringify(state))), state, 'reload preserves current answer');
assert.equal(normalizeRemedial({ ...state, session: { ...state.session, index: 5 } }).session, null);
assert.equal(normalizeRemedial({ ...state, session: { ...state.session, index: 3, answers: null } }).session, null);
assert.deepEqual(normalizeRemedial({ version: 1, wrong: [true], correctedCards: 2 }).wrong, {});
state = nextQuestion(state);
for (const id of state.session.ids.slice(1)) {
  state = nextQuestion(submitAnswer(state, bank, questions.get(id).answerId));
}
assert.equal(state.completed, 1);
assert.equal(state.session.finished, true);
assert.deepEqual(nextQuestion(state), state, 'finishing twice does not count another session');

const card = bank.find(question => question.schoolYear !== first.schoolYear);
const cardId = card.sourceId;
const reviewCards = { [cardId]: { status: 'incorrect', bookmarked: true, lastReviewed: '2026-12-01T12:34:56Z' } };
const previous = structuredClone(reviewCards);
state = startSession(state, bank, { wrongOnly: true, reviewCards, random });
assert.equal(state.session.ids[0], first.id);
assert.equal(questions.get(state.session.ids[1]).sourceId, cardId);
assert.equal(state.session.supplementIds.length, 3, 'insufficient mistakes are labelled as supplementary');
state = nextQuestion(submitAnswer(state, bank, first.answerId, reviewCards));
assert.equal(state.wrong[first.id], undefined);
const retry = questions.get(state.session.ids[1]);
state = submitAnswer(state, bank, retry.answerId, reviewCards);
assert.deepEqual(reviewCards, previous, 'standard review mistakes and bookmarks are preserved');
assert.equal(startSession(state, bank, { wrongOnly: true, reviewCards, random }).session.supplementIds.length, 5);
reviewCards[cardId].lastReviewed = '2026-12-02T12:34:56Z';
assert.equal(startSession(state, bank, { wrongOnly: true, reviewCards, random }).session.supplementIds.length, 4,
  'a newly missed flashcard becomes eligible again');

console.log(`Course expansion passed: ${catalog.length} lessons, ${bank.length} questions with school vocabulary or sentence feedback, five per lesson, and independent progress.`);
