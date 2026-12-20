import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { createLocalServer } from './serve-local.mjs';
import { lessonKey, materialUrl, parseCourseRoute } from '../src/course-catalog.mjs';
import { grammarTopics } from '../src/grammar-topics.mjs';
import { comparisons, grammarIndex, searchGrammar } from '../src/grammar-lookup.mjs';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { manifest, groups } = JSON.parse(await readFile(new URL('../data/course-boot.json', import.meta.url)));
const all = manifest.lessons.flatMap(l => [...groups[l.grammar], ...(groups[l.reference] || [])]);
const index = grammarIndex(all);
assert.deepEqual(new Set(Object.keys(grammarTopics)), new Set(all.map(item => item.id)));
assert.equal(index.length, 327);
for (const {item, topics, title} of index) {
  assert.ok(item.source.page >= 1 && topics.length);
  assert.equal(parseCourseRoute(materialUrl(item)).key, lessonKey(item));
  for (const topic of topics) assert.ok(searchGrammar(index, title, topic).some(hit => hit.item.id === item.id));
}
for (const [term,id] of [['けんじょうご','y3-l50-g001'],['じどうし','y2-l29-g001'],['使役受身','y3-l4-g004']]) {
  assert.ok(searchGrammar(index,term).some(row => row.item.id === id));
}
for (const [, , ...ids] of comparisons) for (const id of ids) assert.ok(grammarTopics[id]);
for (const query of ['そうです', 'ソウデス', 'ｿｳ ﾃﾞｽ', '看起來', '聽說', '聽説', '～てあります', '～ています']) {
  const expected = comparisons[query.includes('て') ? 1 : 0].slice(2);
  const hits = searchGrammar(index,query);
  assert.deepEqual(hits.slice(0,expected.length).map(h => h.item.id),expected,query);
  assert.equal(new Set(hits.map(h => h.item.id)).size, hits.length);
}
const server = await createLocalServer({port:0, dialogueRoot:process.env.JP_STUDY_DIALOGUE_ROOT});
const base = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch();
const page = await browser.newPage({serviceWorkers:'block'});
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.setDefaultTimeout(5000);
await page.route('https://**/*', r => r.abort());
const el = selector => page.locator(selector);
const input = el('#grammar-lookup input');
const topic = el('#grammar-lookup select');
const fits = async () => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),page.url());
try {
  await page.goto(base+'#/library?tab=grammar');
  await input.waitFor();
  assert.equal(await el('.gl-entry').count(),327);
  await input.dispatchEvent('compositionstart');
  await input.fill('そうです');
  assert.equal(await el('.gl-entry').count(),327);
  await input.dispatchEvent('compositionend');
  for (const width of [320,390,430,1280]) {
    await page.setViewportSize({width,height:844});
    await page.evaluate(w => {
      document.documentElement.dataset.theme = w===390 ? 'dark' : 'light';
      document.documentElement.style.fontSize = w===430 ? '200%' : '';
    },width);
    await input.fill('聽説');
    await topic.selectOption('易混淆文法');
    const entry = el('[data-point="y3-l47-g001"]');
    await entry.locator(':scope > summary').click();
    const link = entry.locator('[data-gl-link="y3-l47-g001"]');
    await link.waitFor();
    assert.match(await entry.innerText(),/第43課/);
    await fits();
    await link.click();
    await el('#source-y3-l47-g001').waitFor();
    await page.goBack();
    await page.waitForFunction(() => document.activeElement?.dataset.glLink==='y3-l47-g001');
    assert.equal(await input.inputValue(),'聽説');
    assert.equal(await topic.inputValue(),'易混淆文法');
    assert.equal(await entry.getAttribute('open'),'');
    await el('[data-gl-clear]').click();
  }
  await input.fill('不存在xyz');
  await el('.gl-empty').waitFor();
  await el('[data-gl-clear]').click();
  await input.fill('てあります');
  await page.reload();
  await input.waitFor();
  assert.equal(await input.inputValue(),'てあります');
  await el('#library-view [data-sub-view="library"]').click();
  await el('#search-input').fill('これは');
  await el('#library-view [data-sub-view="grammar"]').click();
  await input.waitFor();
  assert.equal(await input.inputValue(),'てあります');
  await el('[data-point="y2-l30-g001"] > summary').click();
  await el('[data-gl-link="form-y2-l30-g001"]').click();
  await el('#conjugation-view.active').waitFor();
  await el('#conjugation-view [data-sub-view="library"]').click();
  await el('#search-input').waitFor();
  assert.equal(await el('#search-input').inputValue(),'これは');
  await page.setViewportSize({width:320,height:844});
  for (const {item} of index) {
    await page.goto(base+materialUrl(item));
    const source = el('#source-'+item.id);
    await source.waitFor();
    assert.ok(await source.evaluate(node => node === document.activeElement),item.id);
    await fits();
  }
  await page.goto(base+'#/lesson/y4-intermediate-1-l05/grammar');
  await el('#source-y4-l5-g006 a[href="#/lesson/y2-beginner-2-l32/grammar"]').click();
  await el('#source-y2-l32-g001').waitFor();
  assert.deepEqual(errors,[]);
  console.log('All 327 references passed search, topics, original lesson focus and route checks.');
} finally {
  await browser.close();
  server.close();
}
