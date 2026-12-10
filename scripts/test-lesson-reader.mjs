import assert from 'node:assert/strict';
import test from 'node:test';
import { hiraganaReading, validateReaderStudy } from '../src/lesson-reader.mjs';

const page = { assetId: 'test-page' };
const readerBlocks = [
  { id: 'line1', speaker: '東', text: '山です。\n木です。' },
  { id: 'line2', text: 'そうです。' }
];
const study = {
  version: 1,
  sourcePageId: page.assetId,
  blocks: [
    {
      blockId: 'line1',
      speakerTokens: [{ text: '東', reading: 'ひがし' }],
      sentences: [
        { id: 'first-sentence', tokens: [{ text: '山', reading: 'やま' }, 'です。\n'] },
        { id: 'second-sentence', tokens: [{ text: '木', reading: 'き' }, 'です。'] }
      ]
    },
    { blockId: 'line2', sentences: [{ id: 'third-sentence', tokens: ['そうです。'] }] }
  ]
};

test('renders annotation kana in hiragana while preserving small kana and long sound marks', () => {
  assert.equal(hiraganaReading('ガッコウ'), 'がっこう');
  assert.equal(hiraganaReading('ちゅうがくセーター'), 'ちゅうがくせーたー');
  assert.equal(hiraganaReading('ヴヵヶ'), 'ゔゕゖ');
});

test('joins annotations to the exact source page, ordered blocks, speakers and whitespace', () => {
  const joined = validateReaderStudy(study, page, readerBlocks);
  assert.deepEqual(joined, {
    version: 1,
    sourcePageId: page.assetId,
    blocks: readerBlocks.map((block, index) => ({ ...block,
      speakerTokens: study.blocks[index].speakerTokens, sentences: study.blocks[index].sentences
    }))
  });
});

test('rejects a stale or malformed sidecar so the original reader can remain the fallback', () => {
  const variants = [
    copy => { copy.version = 2; },
    copy => { copy.sourcePageId = 'wrong-page'; },
    copy => { copy.blocks.reverse(); },
    copy => { copy.blocks.pop(); },
    copy => { copy.blocks[0].speakerTokens = ['別']; },
    copy => { copy.blocks[0].sentences[0].tokens[1] = 'です。'; },
    copy => { copy.blocks[0].sentences[1].tokens[0].reading = 'ki'; },
    copy => { copy.blocks[1].sentences[0].id = 'first-sentence'; },
    copy => { copy.blocks[1].sentences[0].id = 'third-sentence#wrong'; },
    copy => { copy.blocks[1].sentences[0].tokens = ['']; }
  ];
  for (const alter of variants) {
    const copy = structuredClone(study);
    alter(copy);
    assert.equal(validateReaderStudy(copy, page, readerBlocks), null);
  }
  assert.equal(validateReaderStudy(null, page, readerBlocks), null);
  assert.equal(validateReaderStudy(study, page, []), null);
});
