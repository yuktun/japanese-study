import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { validateReadingPractice } from '../src/reading-practice.mjs';
import { createLocalServer } from './serve-local.mjs';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const practice = {
  key: 'test-reading',
  title: '山の朝',
  titleTokens: [{ text: '山', reading: 'やま' }, 'の', { text: '朝', reading: 'あさ' }],
  guide: '留意第幾段提到天氣。<em>測試</em>',
  paragraphs: [
    { ja: '朝、山に行きました。', zh: '早上去了山上。', tokens: [{ text: '朝', reading: 'あさ' }, '、', { text: '山', reading: 'やま' }, 'に行きました。'] },
    { ja: '雨が降りました。', zh: '下雨了。', tokens: [{ text: '雨', reading: 'あめ' }, 'が降りました。'] }
  ],
  questions: [
    { prompt: '主角去了哪裏？', choices: ['山上', '車站', '碼頭'], answer: 0, evidence: 0 },
    { prompt: '天氣怎樣？', choices: ['晴天', '有霧', '下雨'], answer: 2, evidence: 1 },
    { prompt: '主角何時出門？', choices: ['晚上', '早上', '中午'], answer: 1, evidence: 0 }
  ]
};
assert.equal(validateReadingPractice(practice, practice.key), practice);
assert.equal(validateReadingPractice(practice, 'incorrect-lesson'), null);
for (const alter of [
  copy => { copy.paragraphs.pop(); },
  copy => { copy.titleTokens[0].text = '川'; },
  copy => { copy.paragraphs[0].tokens[0].reading = 'アサ'; },
  copy => { copy.questions[0].choices = ['山上', '山上', '車站']; },
  copy => { copy.questions[0].answer = 3; },
  copy => { copy.questions[0].evidence = 2; }
]) {
  const copy = structuredClone(practice);
  alter(copy);
  assert.equal(validateReadingPractice(copy, practice.key), null);
}

const server = await createLocalServer({ port: 0 });
const browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {}) });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.on('pageerror', error => { throw error; });
  const url = `http://127.0.0.1:${server.address().port}/reading-practice-test`;
  await page.route(url, route => route.fulfill({
    contentType: 'text/html',
    body: '<!doctype html><html lang="zh-HK"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/src/reading-practice.css"><main class="course-view"></main></html>'
  }));
  await page.goto(url);
  const mount = (options, data = practice) => page.evaluate(async ({ data, options }) => {
    const { renderReadingPractice } = await import('/src/reading-practice.mjs');
    window.practiceSpeech = [];
    window.practice = renderReadingPractice(document.querySelector('main'), data, {
      vocabulary: [{ kanji: '山', kana: 'やま', meaningZh: '山' }],
      speak: text => {
        window.practiceSpeech.push(text);
        return () => window.practiceSpeech.push('stop');
      },
      ...options
    });
  }, { data, options });
  const mode = name => page.locator(`[data-practice-mode="${name}"]`).click();
  const action = name => page.locator(`[data-practice-action="${name}"]`).click();
  const check = answer => page.getByRole('radio', { name: answer, exact: true }).check();
  const confirm = () => page.getByRole('button', { name: '確定答案' }).click();

  await mount();
  assert.equal(await page.locator('.rp-guide em').count(), 0);
  assert(await page.locator('rt').first().isVisible());
  await page.getByLabel('顯示平假名').uncheck();
  assert(!(await page.locator('rt').first().isVisible()));
  await mode('translation');
  assert(await page.getByText('下雨了。', { exact: true }).isVisible());
  await mode('vocabulary');
  await page.locator('.rp-flashcard').focus();
  await page.keyboard.press('Space');
  assert(await page.locator('.rp-flashcard').getByText('やま').isVisible());

  await mode('questions');
  await check('車站');
  await confirm();
  assert.match(await page.locator('.rp-feedback').innerText(), /答錯了 · 山上[\s\S]+依據 · 第 1 段/);
  await action('next');
  await mount({ mode: 'questions', accountId: 'account-a' });
  assert(await page.getByText('主角去了哪裏？', { exact: true }).isVisible());
  await mount({ mode: 'exam' });
  await action('restart');
  assert(await page.getByText('主角去了哪裏？', { exact: true }).isVisible());
  await check('碼頭');
  await confirm();
  assert.equal(await page.locator('.rp-feedback').count(), 0);
  await mount({ mode: 'exam' });
  assert(await page.getByText('天氣怎樣？', { exact: true }).isVisible());
  await check('下雨');
  await confirm();
  await check('早上');
  await page.getByRole('button', { name: '交卷' }).click();
  assert.match(await page.locator('.rp-score').innerText(), /2\s*\/\s*3/);
  await action('wrong');
  await check('山上');
  await confirm();
  await action('next');
  assert(await page.getByRole('button', { name: '再練未答對的題目' }).isDisabled());
  const reordered = structuredClone(practice);
  reordered.questions.reverse();
  await mount({ mode: 'questions' }, reordered);
  assert(await page.getByText('天氣怎樣？', { exact: true }).isVisible());

  await mount({ listening: true });
  assert.equal(await page.locator('[data-practice-paragraph]').count(), 0);
  assert.equal(await page.locator('rt').count(), 0);
  await page.getByLabel('朗讀段落').selectOption('1');
  await action('play');
  assert.deepEqual(await page.evaluate(() => window.practiceSpeech), ['雨が降りました。']);
  await mode('evidence');
  assert.deepEqual(await page.evaluate(() => window.practiceSpeech), ['雨が降りました。', 'stop']);
  await check('第 1 段');
  await action('transcript');
  assert(await page.getByRole('radio', { name: '第 1 段' }).isChecked());
  assert.equal(await page.locator('[data-practice-paragraph]').count(), 2);
  await action('transcript');
  await confirm();
  assert.match(await page.locator('.rp-feedback').innerText(), /答對了 · 第 1 段/);
  assert.equal(await page.locator('.rp-feedback blockquote').count(), 0);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

  const official = structuredClone(practice);
  official.key = 'y4-intermediate-1-l05';
  for (const [index, question] of official.questions.entries()) question.id = `textbook-reading-${index + 1}`;
  for (const [index, paragraph] of official.paragraphs.entries()) paragraph.id = `sample-p${index + 1}`;

  // An earlier standalone official exercise and the integrated reader share IDs and storage.
  await mount({ official: true, mode: 'questions' }, official);
  await check('車站');
  await confirm();
  await mount({ official: true, embedded: true, mode: 'questions' }, official);
  assert(await page.locator('.rp-feedback').isVisible());
  const modeGroup = page.getByRole('group', { name: '閱讀練習模式' });
  const modeButtons = modeGroup.getByRole('button');
  const activeMode = modeGroup.getByRole('button', { pressed: true });
  assert.deepEqual(await modeButtons.allTextContents(), ['閱讀問題', '原文找答案', '單字練習', '模擬考試', '錯題重溫']);
  assert.equal(await activeMode.innerText(), '閱讀問題');
  assert(await modeGroup.evaluate(group => group.scrollWidth > group.clientWidth));
  assert.equal(await modeButtons.evaluateAll(buttons => new Set(buttons.map(button => button.getBoundingClientRect().top)).size), 1);
  const activeModeInView = () => activeMode.evaluate(button => {
    const pill = button.getBoundingClientRect();
    const row = button.parentElement.getBoundingClientRect();
    return pill.left >= row.left - 1 && pill.right <= row.right + 1;
  });
  await action('show-source');
  assert.equal(await page.locator(':focus').innerText(), '原文');
  await page.locator('.rp-source-end button').click();
  assert.equal(await page.locator(':focus').innerText(), '閱讀問題');
  await action('next');
  assert(await page.getByText('天氣怎樣？', { exact: true }).isVisible());
  await page.setViewportSize({ width: 1100, height: 900 });
  const source = await page.locator('.rp-source').boundingBox();
  const question = await page.locator('.rp-question').boundingBox();
  assert(source && question && source.y === question.y && source.x + source.width < question.x);

  await page.setViewportSize({ width: 393, height: 852 });
  await page.evaluate(() => {
    document.body.style.paddingBlock = '150px 100vh';
    window.scrollTo(0, 75);
    window.practice.openMode('wrong');
  });
  assert.equal(await activeMode.innerText(), '錯題重溫');
  assert(await activeModeInView());
  assert.equal(await page.evaluate(() => window.scrollY), 75);
  await activeMode.focus();
  await page.keyboard.press('Shift+Tab');
  assert.equal(await page.locator(':focus').innerText(), '模擬考試');
  await page.keyboard.press('Space');
  assert.equal(await activeMode.innerText(), '模擬考試');
  assert.equal(await page.locator(':focus').innerText(), '模擬考試');
  assert.equal(await page.evaluate(() => window.scrollY), 75);
  await page.evaluate(() => {
    document.body.style.paddingBlock = '';
    window.practice.openMode('evidence');
  });
  assert.equal(await activeMode.innerText(), '原文找答案');
  assert(await activeModeInView());
  const passages = page.locator('.rp-evidence-option');
  assert.deepEqual(await passages.locator('[lang="ja"]').evaluateAll(nodes => nodes.map(node => {
    const paragraph = node.cloneNode(true);
    paragraph.querySelectorAll('rt').forEach(reading => reading.remove());
    return paragraph.textContent;
  })), official.paragraphs.map(paragraph => paragraph.ja));
  assert.equal(await page.locator('.rp-source [data-correct], .rp-source [data-selected], .rp-source [lang="zh-Hant"]').count(), 0);
  await passages.nth(1).click();
  assert.equal(await passages.nth(1).getAttribute('data-incorrect'), '');
  assert.equal(await passages.first().getAttribute('data-correct'), '');
  assert.match(await page.locator('.rp-feedback').innerText(), /答錯了 · 第 1 段[\s\S]+山上/);
  await action('show-evidence');
  assert.equal(await page.locator(':focus').getAttribute('data-practice-answer-option'), '0');
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

  await mount({ official: true, embedded: true, mode: 'evidence' }, official);
  assert(await page.locator('.rp-feedback').isVisible());
  await page.evaluate(() => window.practice.openMode('wrong'));
  assert(await page.getByText('主角去了哪裏？', { exact: true }).isVisible());
  await mount({ official: true, embedded: true, mode: 'wrong', accountId: 'account-a' }, official);
  assert.equal(await activeMode.innerText(), '錯題重溫');
  assert(await activeModeInView());
  assert(await page.getByText('暫時未有錯題。', { exact: false }).isVisible());
  await page.evaluate(() => {
    const lesson = document.querySelector('main');
    lesson.hidden = true;
    window.practice.openMode('questions');
    lesson.hidden = false;
  });
  await page.waitForFunction(() => document.querySelector('.rp-modes').scrollLeft === 0);
  assert(await activeModeInView());

  await page.evaluate(() => {
    window.practice.openMode('vocabulary');
    window.practice.setVocabulary([{ kanji: '朝', kana: 'あさ', meaningZh: '早上' }]);
    window.practice.setFurigana(false);
  });
  assert(await page.locator('.rp-flashcard').getByText('朝', { exact: true }).isVisible());
  assert(!(await page.locator('.rp-source rt').first().isVisible()));
  console.log('Reading and listening practice validation, embedded Lesson 5 interactions, isolated progress and responsive layout passed.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
