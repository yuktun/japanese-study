import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createLocalServer } from './serve-local.mjs';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const server = await createLocalServer({ port: 0 });
const browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {}) });
try {
  const page = await browser.newPage({ viewport: { width: 393, height: 852 } });
  page.on('pageerror', error => { throw error; });
  const base = 'http://127.0.0.1:' + server.address().port;
  const url = base + '/grammar-practice-test';
  await page.route(url, route => route.fulfill({
    contentType: 'text/html',
    body: '<!doctype html><html lang="zh-HK"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/src/reading-practice.css"><link rel="stylesheet" href="/src/grammar-notes.css"><main></main></html>'
  }));
  await page.goto(url);
  const key = 'y4-intermediate-1-l05';
  await page.evaluate(async key => {
    const { renderReadingPractice } = await import('/src/reading-practice.mjs');
    const { configureGrammarRecords } = await import('/src/grammar-analysis.mjs');
    const records = await fetch('/data/year4/lesson5/grammar.json').then(r => r.json());
    configureGrammarRecords(records.map(r => ({ ...r, type: 'grammar' })));
    const data = await fetch('/data/reading/' + key + '.json').then(r => r.json());
    window.practice = renderReadingPractice(document.querySelector('main'), data);
  }, key);
  const toggle = page.locator('.grammar-notes-toggle');
  const hits = page.locator('[data-grammar-hit]');
  const dialog = page.locator('#grammar-note-dialog');
  const hideNotes = async () => {
    assert.equal(await toggle.count(), 0);
    assert.equal(await hits.count(), 0);
    assert(!(await dialog.isVisible()));
  };

  await toggle.click();
  await hits.first().waitFor();
  await hits.first().click();
  assert(await dialog.isVisible());
  await dialog.getByRole('button', { name: '關閉文法註釋' }).click();

  await page.locator('[data-practice-mode="questions"]').click();
  await hideNotes();
  await page.getByRole('radio').first().check();
  await page.getByRole('button', { name: '確定答案' }).click();
  assert(await toggle.isVisible());
  assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
  await hits.first().waitFor();
  await page.locator('[data-practice-action="next"]').click();
  await hideNotes();

  await page.locator('[data-practice-mode="exam"]').click();
  await page.locator('[data-practice-action="restart"]').click();
  for (let i = 0; i < 3; i++) {
    await hideNotes();
    await page.getByRole('radio').first().check();
    await page.locator('[data-practice-answer] button[type=submit]').click();
  }
  assert(await toggle.isVisible());
  await page.locator('.rp-results details').first().locator('summary').click();
  await hits.first().waitFor();
  await page.locator('[data-practice-action="restart"]').click();
  await hideNotes();
  await page.evaluate(() => window.practice.dispose());
  console.log('Reading grammar notes preserve independent answers, exam submission, retry and modal behaviour.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
