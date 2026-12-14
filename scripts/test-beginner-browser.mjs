import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { createLocalServer } from './serve-local.mjs';
import { lessonKey } from '../src/course-catalog.mjs';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const manifest = JSON.parse(await readFile(new URL('../data/manifest.json', import.meta.url)));
const keys = manifest.lessons.map(lessonKey);
const dialogueRoot = process.env.JP_STUDY_DIALOGUE_ROOT;
const browser = await chromium.launch({ headless: true });
const server = await createLocalServer({ port: 0, dialogueRoot });
const base = `http://127.0.0.1:${server.address().port}/`;
const page = await browser.newPage({ serviceWorkers: 'block' });
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.setDefaultTimeout(6000);
await page.route('https://**/*', route => route.abort());
const el = selector => page.locator(selector);
const lesson = async (n, module) => {
  const key = keys[n - 1];
  await page.goto(`${base}#/lesson/${key}/${module}`);
  const study = module === 'reading' ? '#unified-reading-entry' : `#y13-study-entry[data-module="${module.split('?')[0]}"]`;
  await el(`${study}[data-lesson-key="${key}"]`).waitFor();
};
const fits = async () => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
  `overflow ${page.url()} at ${page.viewportSize().width}px`);
try {
  for (const width of [320, 390, 430, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    for (const year of [1, 2, 3, 4]) {
      await page.goto(`${base}#/courses?year=${year}`);
      if (year < 4) {
        const group = el(`[data-active-year="${year}"]`);
        await group.waitFor();
        assert.equal(await group.locator('.y13-dir-row').count(), [0, 20, 20, 14][year]);
        const cols = await group.locator('.y13-year-pills').evaluate(node => getComputedStyle(node).gridTemplateColumns.split(' ').length);
        assert.equal(cols, width < 540 ? 2 : 4);
        assert.equal(await group.locator('.y13-dir-sub small').count(), year === 3 ? 10 : 20);
      } else {
        await el('.lesson-tile .status-unverified').first().waitFor();
        assert.equal(await el('.lesson-tile .module-status').count(), 40);
        assert.equal(await el('.lesson-tile .status-verified').count(), 0);
        assert.equal(await el('.lesson-tile .module-status').getByText('登入閱讀').count(), 7);
      }
      await fits();
    }
    await lesson(1, 'vocabulary');
    const search = el('[data-vocab-search]');
    const input = await search.elementHandle();
    for (const query of ['あの人', 'あの 人', 'あの　人']) {
      await search.fill(query);
      assert.equal(await el('.y13-vocab-row').count(), 1);
      assert.ok(await input.evaluate(node => node === document.activeElement));
    }
    await el('[data-vocab-clear]').click();
    assert.equal(await el('.y13-vocab-row').count(), 31);
    await lesson(50, 'vocabulary');
    for (const query of ['うかがう', '伺う']) {
      await search.fill(query);
      assert.ok(await el('#source-y3-l50-v008').isVisible());
    }
    await fits();
    await lesson(39, 'grammar');
    const examples = await el('#source-y2-l39-g001 .y13-example-ja').allTextContents();
    assert.equal(new Set(examples).size, 12);
    assert.equal(examples.filter(t => t.includes('×') && t.includes('○')).length, 2);
    await lesson(50, 'grammar');
    assert.equal(await el('#source-y3-l50-g001 .y13-example-ja').filter({ hasText: '先生にはもうお話ししました' }).count(), 1);
    await fits();
    await lesson(48, 'listening');
    if (dialogueRoot) {
      await el('[data-dlg-zh]').click();
      assert.equal(await el('.y13-dialogue-zh:visible').count(), 11);
      await el('[data-dlg-peek]').first().click();
      assert.equal(await el('.y13-dialogue-zh:visible').count(), 10);
    }
    await fits();
    await el('.y13-dialogue-nav a').nth(1).click();
    await el('[data-reading-origin]').waitFor();
    assert.match(await el('[data-reading-origin]').innerText(), /App 原創延伸閱讀/);
    await fits();
    await el('.y13-dialogue-nav a').last().click();
    await el('.lesson-reading-practice [data-practice-mode]').first().waitFor();
    await fits();
  }
  await page.setViewportSize({ width: 320, height: 812 });
  for (let n = 1; n <= 50; n++) {
    for (const mod of ['vocabulary', 'grammar', 'listening', 'exercises']) {
      await lesson(n, mod);
      if (mod === 'listening' && dialogueRoot) {
        await el('.y13-dialogue-card').first().waitFor();
        const line = { 31: '調職後暫時獨居', 40: '每天都有漢字小測', 42: '我倒沒怎麼想過要存錢' }[n];
        if (line) assert.ok((await el('.y13-dialogue-zh').allTextContents()).some(s => s.includes(line)));
      }
      await fits();
    }
  }
  await el('#start-lesson-exercises').click();
  for (let i = 0; i < 5; i++) {
    await el('[data-answer="o0"]').click();
    await el('.feedback-example').waitFor();
    if (i === 0) {
      await page.reload();
      await el('.feedback-example').waitFor();
    }
    await fits();
    await el('#next-question').click();
  }
  assert.match(await el('.remedial-result').innerText(), /5 \/ 5/);
  for (const n of [20, 25, 40, 50, 54]) {
    await lesson(n, 'grammar');
    const next = el('.y13-neighbour-link').last();
    assert.equal(await next.getAttribute('href'), `#/lesson/${keys[n]}/grammar`);
    await next.click();
    await page.waitForURL(`${base}#/lesson/${keys[n]}/grammar`);
  }
  await page.route('**/__local/dialogue/**', route => route.abort());
  await lesson(1, 'listening');
  await el('[data-y13-dialogue-stage]').getByText(/未能載入/).waitFor();
  await el('.y13-dialogue-nav a').nth(1).click();
  await el('#unified-reading-text').waitFor();
  assert.deepEqual(errors, []);
  console.log('Beginner browser checks passed: 200 module views, four widths, transitions, search, sources, exercise resume and network failure.');
} finally {
  await browser.close();
  server.close();
}
