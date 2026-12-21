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
  // Hold back the full data bundle to verify the initial directory independently.
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const boot = '**/data/course-boot.json*';
  await page.route(boot, async route => { await gate; await route.continue(); });
  try {
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    await el('[data-active-year="4"]').waitFor();
    assert.equal(await el('[data-y13-home-select]').inputValue(), keys[54]);
    assert.equal(await el('.y13-dir-row').count(), 8);
    assert.match(await el('.y13-dir-counts').first().innerText(), /71 詞 · 9 文法/);
    assert.equal(await el('.lesson-tile, .course-hero').count(), 0);
  } finally {
    release();
  }
  await page.unroute(boot);
  await page.waitForFunction(() => history.scrollRestoration === 'manual');
  await el('[data-y13-home-select]').selectOption(keys[58]);
  await el('.y13-home-mod-link[data-module="grammar"]').click();
  await el(`#intermediate-study-entry[data-lesson-key="${keys[58]}"]`).waitFor();
  await page.goBack();
  await el('[data-active-year="4"]').waitFor();
  assert.equal(await el('[data-y13-home-select]').inputValue(), keys[58]);
  assert.equal(await el('.y13-resume-link').getAttribute('href'), `#/lesson/${keys[58]}/grammar`);
  await page.goto(`${base}#/courses?year=4&lesson=${keys[61]}`);
  await page.waitForFunction(key => document.activeElement.dataset.lessonKey === key, keys[61]);
  assert.equal(await el('[data-y13-home-select]').inputValue(), keys[61]);
  for (const width of [320, 390, 430, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    for (const year of [1, 2, 3, 4]) {
      await page.goto(`${base}#/courses?year=${year}`);
      const group = el(`[data-active-year="${year}"]`);
      await group.waitFor();
      const titles = group.locator('.y13-dir-row');
      assert.equal(await titles.count(), [0, 20, 20, 14, 8][year]);
      const cols = await group.locator('.y13-year-pills').evaluate(node => getComputedStyle(node).gridTemplateColumns.split(' ').length);
      assert.equal(cols, width <= 540 ? 2 : 4);
      assert.equal(await group.locator('.y13-dir-sub small').count(), [0, 20, 20, 10, 0][year]);
      assert.equal(await group.locator('.lesson-tile, .module-status, .course-hero').count(), 0);
      const select = group.locator('[data-y13-home-select]');
      assert.equal(await select.locator('option').count(), await titles.count());
      if (year >= 3) {
        await select.selectOption(year === 3 ? keys[50] : keys[61]);
        const links = group.locator('[data-module]');
        assert.deepEqual(await links.evaluateAll(nodes => nodes.map(a => a.dataset.module)),
          ['vocabulary', 'grammar', 'reading', 'listening', 'exercises']);
        const picked = await select.inputValue();
        assert.equal(await group.locator('[data-y13-home-enter]').getAttribute('href'), `#/lesson/${picked}/reading`);
        const boxes = await links.evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect().toJSON()));
        if (width <= 600) {
          assert.equal(boxes[4].left, boxes[0].left);
          assert.equal(boxes[4].right, boxes[1].right);
          assert.ok(boxes[4].top > boxes[2].top && boxes[2].top > boxes[0].top);
        } else assert.ok(boxes.every(box => box.top === boxes[0].top));
        if (year === 4) {
          assert.match(await group.locator('[data-y13-home-title]').innerText(), /日本で暮らす/);
          assert.match(await titles.first().innerText(), /地図/);
          assert.match(await titles.first().innerText(), /71 詞 · 9 文法/);
          assert.match(await titles.last().innerText(), /78 詞 · 9 文法/);
          for (const [i, row] of (await titles.all()).entries()) {
            assert.equal(await row.getAttribute('href'), `#/lesson/${keys[54 + i]}/reading`);
          }
        }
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
  const toggle = el('.practice-grammar-tools .grammar-notes-toggle');
  const hits = el('#y13-study-entry [data-grammar-hit]');
  for (const section of ['grammar', 'vocab']) {
    await lesson(1, section === 'grammar' ? 'grammar' : 'vocabulary');
    await toggle.click();
    const target = el(section === 'grammar' ? '#source-y1-l01-g001 [data-grammar-hit]' : '#source-y1-l01-v016 [data-grammar-hit]').first();
    await target.evaluate(e => e.scrollIntoView({ block:'center', behavior:'instant' }));
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    await target.click();
    await el('#grammar-note-dialog[open] .grammar-note-source').waitFor();
    await page.keyboard.press('Escape');
    await el(`[data-${section}-view="cards"]`).click();
    if (section === 'vocab') {
      for (let n = 0; n < 31 && !(await el('.y13-card-word').innerText()).includes('さん'); n++) {
        await el('[data-card-next]').click();
      }
    }
    assert.equal(await hits.count(), 0);
    await el('[data-card-flip]').click();
    if (await toggle.getAttribute('aria-pressed') === 'false') await toggle.click();
    await hits.first().click();
    await el('#grammar-note-dialog[open]').waitFor();
    assert.equal(await el('.y13-flashcard.is-flipped').count(), 1);
    await page.keyboard.press('Escape');
    await el('[data-card-next]').click();
    assert.equal(await hits.count(), 0);
    await fits();
  }
  await lesson(1, 'reading');
  await el('[data-reader-grammar]').click();
  await el('.reader-block [data-grammar-hit]').first().waitFor();
  assert.equal(await el('.reader-block:has([data-grammar-hit])').count(), 3);
  await fits();
  for (let n = 1; n <= 50; n++) {
    for (const mod of ['vocabulary', 'grammar', 'listening', 'exercises']) {
      await lesson(n, mod);
      if (mod === 'grammar') {
        await toggle.click();
        await hits.first().waitFor();
        await el('.y13-grammar-list details.y13-subpattern').evaluateAll(nodes => {
          for (const node of nodes) node.open = true;
        });
        await page.waitForFunction(() => !document.querySelector('.y13-example-ja:not(:has([data-grammar-hit]))'));
        await fits();
        await toggle.click();
      }
      if (mod === 'listening' && dialogueRoot) {
        await el('.y13-dialogue-card').first().waitFor();
        const notes = el('[data-y13-dialogue-stage] .grammar-notes-toggle');
        await notes.click();
        await hits.first().waitFor();
        if (n === 1) {
          assert.equal(await el('.y13-dialogue-ja').first().locator('[data-grammar-hit]').count(), 0);
          await el('[data-dlg-furigana]').click();
          await el('[data-dlg-zh]').click();
          await hits.first().click();
          await el('#grammar-note-dialog[open]').waitFor();
          assert.match(await el('#grammar-note-dialog').innerText(), /本句/);
          await page.keyboard.press('Escape');
        }
        await fits();
        await notes.click();
        assert.equal(await hits.count(), 0);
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
  if (dialogueRoot) {
    await lesson(1, 'listening');
    await el('.y13-dialogue-card').first().waitFor();
    await page.goto(`${base}#/courses`);
    await el('#tools-button').click();
    page.once('dialog', dialog => dialog.accept());
    await el('#clear-private-cache').click();
    await page.waitForFunction(async () => !(await caches.has('jp-study-private-v1')));
    await page.keyboard.press('Escape');
  }
  await lesson(1, 'listening');
  await el('[data-y13-dialogue-stage]').getByText(/未能載入/).waitFor();
  await el('.y13-dialogue-nav a').nth(1).click();
  await el('#unified-reading-text').waitFor();
  assert.deepEqual(errors, []);
  console.log('Browser checks passed: four shared directories, 200 beginner module views, four widths, transitions, search, sources, exercise resume and network failure.');
} finally {
  await browser.close();
  server.close();
}
