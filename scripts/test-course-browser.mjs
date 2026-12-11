import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createLocalServer } from './serve-local.mjs';
import { buildCatalog, LESSON5_KEY, lesson5Recording } from '../src/course-catalog.mjs';
import { buildQuestionBank } from '../src/remedial.mjs';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const sourceRoot = process.env.JP_STUDY_PRIVATE_TEST_ROOT;
const screenshots = process.env.AUDIT_SCREENSHOT_DIR;
const studyManifest = JSON.parse(await readFile(new URL('../data/manifest.json', import.meta.url)));
const items = (await Promise.all(studyManifest.lessons.flatMap(lesson => ['vocabulary', 'grammar'].map(async type =>
  JSON.parse(await readFile(new URL(`../${lesson[type].slice(2)}`, import.meta.url))).map(item => ({ ...item, type }))
)))).flat();
const bank = buildQuestionBank(buildCatalog(studyManifest, items), items);
const byId = new Map(bank.map(question => [question.id, question]));
const progressKey = 'jp-study-flashcard-review-progress';
const remedialKey = 'jp-study-remedial-v1';
const recentGuestKey = 'jp-study-recent-lessons-v1:guest';
const recentAccountKey = 'jp-study-recent-lessons-v1:account:browser-test-account';
const seededAccountRecent = [{ key: 'y4-intermediate-1-l12', module: 'grammar' }];
const yearCounts = [[1, 20], [2, 20], [3, 14], [4, 8]];
const seeded = {
  version: 1, cards: {
    'y1-l01-v001': { status: 'incorrect', bookmarked: true, lastReviewed: '2026-11-16T12:00:00Z' },
    'y3-i1-l01-g001': { status: 'correct', bookmarked: true, lastReviewed: '2026-11-15T12:00:00Z' },
    'legacy-reference-id': { bookmarked: true }
  }
};

const browser = await chromium.launch({
  headless: true, ...(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {})
});
const server = await createLocalServer({ privateRoot: sourceRoot, port: 0 });
const base = `http://127.0.0.1:${server.address().port}`;
const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
const errors = [];
const remote = [];
context.on('request', request => {
  if (/^https?:/.test(request.url()) && !request.url().startsWith(base)) remote.push(request.url());
});
await context.route('https://**/*', route => route.abort());
await context.addInitScript(({ key, progress, accountKey, accountRecent, origin }) => {
  if (window !== window.top || location.origin !== origin) return;
  if (!localStorage.getItem('course-browser-progress-seeded')) {
    localStorage.setItem(key, JSON.stringify(progress));
    localStorage.setItem(accountKey, JSON.stringify(accountRecent));
    localStorage.setItem('course-browser-progress-seeded', '1');
  }
}, { key: progressKey, progress: seeded, accountKey: recentAccountKey, accountRecent: seededAccountRecent, origin: base });
const page = await context.newPage();
page.setDefaultTimeout(12000);
page.on('pageerror', error => errors.push(error.message));
const readLocal = key => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
const route = path => page.goto(`${base}/#${path}`);
const waitRoute = path => page.waitForURL(url => url.hash === `#${path}`);
const waitForCount = (selector, count) => page.waitForFunction(
  ([selector, count]) => document.querySelectorAll(selector).length === count, [selector, count]
);
const waitForFocus = selector => page.waitForFunction(selector => document.activeElement.matches(selector), selector);
const waitForScroll = y => page.waitForFunction(y => Math.abs(window.scrollY - y) <= 2, y);
const center = locator => locator.evaluate(node => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
const tools = page.locator('#tools-dialog');
const openTools = () => page.locator('#tools-button').click();
const closeTools = async () => {
  await page.keyboard.press('Escape');
  await tools.waitFor({ state: 'hidden' });
};
const waitOfflineState = state => page.waitForFunction(state => navigator.serviceWorker.controller
  && document.querySelector('#offline-status').dataset.state === state, state);
const lessonPath = './data/course-boot.json';
const publicLesson5Url = 'https://japanese-study-sync-readers.web.app/lesson-05.json';
const lesson5Fixture = (() => {
  const sourcePageId = `${LESSON5_KEY}-p-11`;
  const textOf = tokens => tokens.map(token => typeof token === 'string' ? token : token.text).join('');
  const studyBlocks = [7, 3, 5].map((count, index) => ({
    blockId: `sample-p${index + 1}`,
    sentences: Array.from({ length: count }, (_, number) => ({
      id: `sample-p${index + 1}-s${number + 1}`, tokens: [{ text: '試験', reading: 'しけん' }, ` ${index + 1}-${number + 1} です。`]
    }))
  }));
  const blocks = studyBlocks.map(block => ({ id: block.blockId, text: block.sentences.map(sentence => textOf(sentence.tokens)).join('') }));
  const hash = values => createHash('sha256').update(JSON.stringify(values)).digest('hex');
  const recordings = lesson5Recording.paragraphAudio;
  return {
    payload: {
      version: 1, title: '試験用の記事', titleTokens: [{ text: '試験用', reading: 'しけんよう' }, 'の', { text: '記事', reading: 'きじ' }],
      guide: '按文章回答問題。',
      reader: { version: 1, sourcePageId, blocks },
      study: { version: 1, sourcePageId, blocks: studyBlocks },
      translations: Object.fromEntries(blocks.map((block, index) => [block.id, `第 ${index + 1} 段測試譯文。`])),
      questions: blocks.map((block, index) => ({
        prompt: `第 ${index + 1} 段是甚麼文章？`, choices: ['測試', '通知', '新聞'], answer: 0, evidence: block.id
      }))
    },
    fingerprints: [
      [recordings.textHash, hash(blocks.map(block => block.text))],
      [recordings.sentenceHash, hash(studyBlocks.flatMap(block => block.sentences.map(sentence => textOf(sentence.tokens))))]
    ]
  };
})();
const corePack = () => page.evaluate(async path => {
  for (const name of await caches.keys()) {
    if (!name.startsWith('jp-study-offline-')) continue;
    const cache = await caches.open(name);
    if (await cache.match(path)) return name;
  }
  return null;
}, lessonPath);
const privateEntries = () => page.evaluate(async () => {
  const name = 'jp-study-private-v1';
  if (!await caches.has(name)) return [];
  return (await (await caches.open(name)).keys()).map(request => request.url).sort();
});
const downloadCore = async () => {
  await openTools();
  const progressObserved = await page.evaluateHandle(() => {
    const progress = document.querySelector('#offline-progress');
    const cancel = document.querySelector('#offline-cancel');
    let seen = false;
    const observer = new MutationObserver(() => {
      if (!progress.hidden && !cancel.hidden && progress.value > 0 && progress.value <= progress.max) seen = true;
    });
    observer.observe(progress, { attributes: true });
    return () => {
      observer.disconnect();
      return seen;
    };
  });
  await tools.locator('#offline-download').click();
  await waitOfflineState('ready');
  assert.equal(await progressObserved.evaluate(stop => stop()), true, 'download exposes progress and Cancel before it completes');
  await progressObserved.dispose();
  await closeTools();
  const name = await corePack();
  assert.ok(name, 'the core pack contains lesson assets after download');
  return name;
};
const filename = async (name, target = page) => {
  if (!screenshots) return;
  await mkdir(screenshots, { recursive: true });
  await target.screenshot({ path: join(screenshots, name), animations: 'disabled' });
};

const verifyLesson5Reader = async target => {
  const entry = target.locator('#lesson5-reader-entry');
  const toolbar = entry.locator('[data-lesson5-controls]');
  const body = entry.locator('.reader-body');
  const blocks = body.locator('.reader-block');
  const translations = body.locator('.reader-translation:visible');
  const sentences = body.locator('.reader-sentence[role="button"]');
  const paragraphAudio = body.locator('.paragraph-audio-button');
  const audio = toolbar.locator('#lesson5-audio-entry audio');
  const display = toolbar.locator('button[data-reader-display]');
  const original = toolbar.locator('[data-reader-mode="original"]');
  const exercise = toolbar.locator('[data-reader-mode="practice"]');
  const translation = toolbar.locator('[data-reader-translation]');
  const shadowing = toolbar.locator('[data-reader-sentences]');
  const furigana = toolbar.locator('[data-reader-furigana]');
  const practice = entry.locator('[data-lesson5-practice] [data-practice-embedded]');
  const pills = practice.locator('button[data-practice-mode]');
  await paragraphAudio.first().waitFor();
  assert.equal(await blocks.count(), 3);
  assert.equal(await body.locator('.reader-sentence').count(), 15);
  assert.equal(await sentences.count(), 15, 'each sentence can be played when the article opens');
  assert.equal(await translations.count(), 0, 'opening the article shows Japanese');
  assert.equal(await paragraphAudio.count(), 3);
  assert.equal(await paragraphAudio.first().isVisible(), true);
  assert.equal(await original.innerText(), '課文');
  assert.equal(await exercise.innerText(), '課後練習');
  assert.equal(await display.innerText(), '顯示');
  assert.equal(await original.getAttribute('aria-pressed'), 'true');
  assert.equal(await exercise.getAttribute('aria-pressed'), 'false');
  assert.equal(await toolbar.locator('[data-reader-mode-controls] select').count(), 0,
    'the reading switch uses buttons');
  assert.equal(await display.getAttribute('aria-expanded'), 'false');
  assert.equal(await translation.isVisible(), false);
  assert.equal(await sentences.first().evaluate(node => getComputedStyle(node).textDecorationStyle), 'dotted');

  for (const width of [320, 393, 800, 1440]) {
    await target.setViewportSize({ width, height: 844 });
    await target.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    assert.ok(await target.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `Lesson 5 fits ${width}px`);
    const [barBox, audioBox, originalBox, exerciseBox, displayBox, statusBox] =
      await Promise.all([toolbar, audio, original, exercise, display, toolbar.locator('[data-audio-status]')]
        .map(control => control.boundingBox()));
    const middle = rect => rect.y + rect.height / 2;
    const audioMessageHeight = statusBox ? statusBox.height + 8 : 0;
    assert.ok(barBox.height - audioMessageHeight <= 110, `collapsed controls stay compact at ${width}px (${barBox.height}px)`);
    assert.ok(audioBox.y + audioBox.height <= originalBox.y + 1, `action buttons sit below the audio at ${width}px`);
    assert.ok([exerciseBox, displayBox].every(box => Math.abs(middle(originalBox) - middle(box)) <= 1),
      `reading, practice, and settings share one row at ${width}px`);
    if (width === 320) {
      await display.click();
      const settings = await toolbar.locator('[data-reader-display-settings]').boundingBox();
      assert.ok(settings.x >= 0 && settings.x + settings.width <= width, 'settings fit a 320px phone');
      await display.click();
    }
    if ([393, 800].includes(width)) await filename(`lesson5-reader-${width}px.png`, target);
  }
  await target.setViewportSize({ width: 393, height: 844 });
  await target.evaluate(() => scrollTo({ top: 350, behavior: 'instant' }));
  assert.equal(await toolbar.evaluate(node => getComputedStyle(node).position), 'sticky');
  assert.ok(await toolbar.evaluate(node => node.getBoundingClientRect().top <= 1), 'the audio and action row stay visible while reading');
  await target.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));

  const collapsedHeight = (await toolbar.boundingBox()).height;
  await display.click();
  assert.equal(await display.getAttribute('aria-expanded'), 'true');
  assert.equal(await translation.isVisible(), true);
  assert.equal(await shadowing.isVisible(), true);
  assert.equal(await furigana.isVisible(), true);
  assert.equal(await toolbar.locator('[data-reader-smaller]').isVisible(), true);
  const larger = toolbar.locator('[data-reader-larger]');
  assert.equal(await larger.isVisible(), true);
  assert.equal((await toolbar.boundingBox()).height, collapsedHeight, 'settings open without increasing sticky height');
  const textSize = () => body.evaluate(node => parseFloat(getComputedStyle(node).fontSize));
  const defaultSize = await textSize();
  await larger.click();
  assert.ok(await textSize() > defaultSize);
  await toolbar.locator('[data-reader-smaller]').click();
  assert.equal(await textSize(), defaultSize);
  await furigana.click();
  assert.equal(await body.locator('rt').first().isVisible(), false);
  await furigana.click();
  assert.equal(await body.locator('rt').first().isVisible(), true);
  await target.keyboard.press('Escape');
  assert.equal(await display.getAttribute('aria-expanded'), 'false');
  assert.equal(await display.evaluate(node => node === document.activeElement), true);
  assert.equal(await translation.isVisible(), false);
  await display.click();
  await entry.locator('h1').click();
  assert.equal(await display.getAttribute('aria-expanded'), 'false', 'clicking outside dismisses settings');

  await display.click();
  await translation.click();
  assert.equal(await translations.count(), 3);
  assert.equal(await sentences.count(), 15, 'translation and sentence audio are independent');
  assert.equal(await translations.evaluateAll(nodes => nodes.every(node => node.previousElementSibling.matches('p'))), true,
    'every translation follows its Japanese paragraph');
  await shadowing.click();
  assert.equal(await sentences.count(), 0);
  assert.equal(await paragraphAudio.first().isVisible(), true);
  assert.equal(await translations.count(), 3);
  assert.equal(await body.locator('.reader-sentence').first().evaluate(node => getComputedStyle(node).textDecorationLine), 'none');
  await shadowing.click();
  assert.equal(await sentences.last().getAttribute('tabindex'), '0');
  await display.click();

  await exercise.click();
  await practice.waitFor();
  assert.equal(await body.isVisible(), false);
  assert.equal(await exercise.getAttribute('aria-pressed'), 'true');
  assert.equal(await original.getAttribute('aria-pressed'), 'false');
  assert.deepEqual(await pills.evaluateAll(buttons => buttons.map(button => button.dataset.practiceMode)),
    ['questions', 'evidence', 'vocabulary', 'exam', 'wrong']);
  assert.deepEqual(await pills.allTextContents(), ['閱讀問題', '原文找答案', '單字練習', '模擬考試', '錯題重溫']);
  assert.equal(await practice.getAttribute('data-practice-active-mode'), 'questions');
  await target.setViewportSize({ width: 320, height: 844 });
  assert.equal(await pills.evaluateAll(buttons => new Set(buttons.map(button => button.getBoundingClientRect().y)).size), 1,
    'the five pills stay in one row on a narrow phone');
  assert.ok(await target.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'practice fits a narrow phone');
  for (const mode of ['wrong', 'vocabulary', 'exam', 'evidence']) {
    const pill = practice.locator(`[data-practice-mode="${mode}"]`);
    await pill.click();
    assert.equal(await practice.getAttribute('data-practice-active-mode'), mode);
    assert.deepEqual(await practice.locator('button[data-practice-mode][aria-pressed="true"]')
      .evaluateAll(buttons => buttons.map(button => button.dataset.practiceMode)), [mode]);
  }
  const choices = practice.locator('[data-practice-answer-option]');
  assert.equal(await choices.count(), 3);
  assert.ok((await choices.locator('[lang="ja"]').allTextContents()).every(text => text.trim().length > 2));
  await choices.first().click();
  await practice.locator('.rp-feedback').waitFor();
  await original.click();
  await body.waitFor();
  assert.equal(await practice.isVisible(), false);
  assert.equal(await translations.count(), 3, 'returning to the article preserves the translation setting');
  await display.click();
  await translation.click();
  assert.equal(await translations.count(), 0);
  assert.equal(await sentences.count(), 15, 'hiding translation preserves sentence audio');
  await display.click();
  assert.equal(await entry.locator('.lesson5-extra-practice').getAttribute('open'), null);
  assert.equal(await entry.locator('a[href*="drive.google.com"], a[href*="docs.google.com"], a[href$=".pdf"]').count(), 0);
  await target.setViewportSize({ width: 393, height: 844 });
};
const verifyCoreLifecycle = async () => {
  await waitOfflineState('online');
  const privateDownloads = await privateEntries();
  const learningKeys = [progressKey, remedialKey, recentGuestKey, recentAccountKey];
  const savedProgress = await Promise.all(learningKeys.map(readLocal));
  await downloadCore();
  assert.deepEqual(await privateEntries(), privateDownloads, 'the core download leaves private assets as they were');
  await openTools();
  await tools.locator('#offline-remove').click();
  await waitOfflineState('removed');
  assert.equal(await corePack(), null, 'removal deletes core lesson assets');
  assert.deepEqual(await privateEntries(), privateDownloads, 'removal preserves private downloads');
  assert.deepEqual(await Promise.all(learningKeys.map(readLocal)), savedProgress,
    'removal preserves bookmarks, quiz progress and recently opened lessons');
  await closeTools();
  await page.reload();
  await waitOfflineState('removed');
  await waitForCount('.course-year-card', 4);
  assert.equal(await corePack(), null, 'reload after removal keeps the app online-only');

  const name = await downloadCore();
  const manifestRemoved = await page.evaluate(async name => (await caches.open(name)).delete('./data/manifest.json'), name);
  assert.equal(manifestRemoved, true, 'test invalidates the downloaded manifest in its disposable profile');
  await context.setOffline(true);
  await page.reload();
  await waitOfflineState('incomplete');
  await openTools();
  assert.equal(await tools.locator('#offline-status').isVisible(), true, 'the offline reload reports the incomplete pack');
  await filename('tools-offline-incomplete-mobile.png');
  await closeTools();

  await context.setOffline(false);
  await page.reload();
  await waitForCount('.course-year-card', 4);
  await waitOfflineState('incomplete');
  await downloadCore();
};

try {
  const slowContext = await browser.newContext({ serviceWorkers: 'block' });
  const slowPage = await slowContext.newPage();
  let releaseReference;
  const referenceGate = new Promise(resolve => { releaseReference = resolve; });
  try {
    await slowPage.route(url => url.pathname.endsWith('/data/course-boot.json'), target => target.abort());
    await slowPage.route(url => url.pathname.endsWith('/data/year1/lesson03/reference.json'), async target => {
      await referenceGate;
      await target.continue();
    });
    await slowPage.goto(`${base}/#/lesson/y1-beginner-1-l01/reading`);
    await slowPage.locator('.lesson-reading-practice [data-practice-mode="original"]').waitFor({ timeout: 12000 });
    await slowPage.goto(`${base}/#/lesson/y1-beginner-1-l03/grammar?item=y1-l03-r001`);
    await slowPage.locator('[data-missing-source]').waitFor({ timeout: 12000 });
    releaseReference();
    await slowPage.locator('#source-y1-l03-r001').waitFor({ timeout: 12000 });
    await slowPage.waitForFunction(() => document.activeElement.id === 'source-y1-l03-r001');
  } finally {
    releaseReference();
    await slowContext.close();
  }
  const startupData = new Set();
  const startupCode = new Set();
  const recordStartupRequests = request => {
    const { pathname } = new URL(request.url());
    if (pathname.startsWith('/data/')) startupData.add(pathname);
    if (/\.(?:m?js|css)$/.test(pathname) && pathname !== '/sw.js') startupCode.add(pathname);
  };
  page.on('request', recordStartupRequests);
  await page.goto(base);
  await waitForCount('.course-year-card', 4);
  await route('/lesson/y1-beginner-1-l01/reading');
  await page.locator('.lesson-reading-practice').waitFor();
  assert.deepEqual([...startupData], ['/data/course-boot.json'], 'the directory and first article share one public data file');
  assert.deepEqual([...startupCode].sort(), ['/assets/app.bundle.css', '/assets/app.bundle.js'], 'the first article loads a single script and stylesheet');
  page.off('request', recordStartupRequests);
  await page.evaluate(key => localStorage.removeItem(key), recentGuestKey);
  await route('/courses');
  await waitOfflineState('online');
  assert.equal(await corePack(), null, 'a fresh profile has no full core pack');
  await openTools();
  assert.equal(await tools.locator('#google-login-button').isDisabled(), true);
  assert.equal(await tools.locator('#private-tools').isVisible(), Boolean(sourceRoot));
  await filename(sourceRoot ? 'tools-with-private-mobile.png' : 'tools-public-mobile.png');
  await closeTools();
  const directory = page.locator('#courses-view');
  const yearCard = year => directory.locator(`.course-year-card[data-course-year="${year}"]`);
  const tileModule = (key, module) => directory.locator(`.module-links a[href="#/lesson/${key}/${module}"]`);
  const lesson = page.locator('#lesson-view');
  const neighbours = lesson.locator('.lesson-neighbours');
  const year3LastBeginner = 'y3-beginner-2-l50';
  const year3FirstIntermediate = 'y3-intermediate-1-l01';
  const year3LastIntermediate = 'y3-intermediate-1-l04';
  const year4FirstIntermediate = LESSON5_KEY;

  assert.equal(await directory.locator('.lesson-tile').count(), 0, 'only the four years are shown on entry');
  assert.match(await directory.locator('.course-summary').innerText(), /62\s*課堂/);
  assert.equal(await directory.locator('.course-resume').count(), 0, 'guest directory excludes account history');
  await filename('course-years-mobile.png');
  const allLessons = [];
  for (const [year, count] of yearCounts) {
    const card = yearCard(year);
    assert.match(await card.innerText(), new RegExp(`${count} 課`));
    await card.click();
    await waitRoute(`/courses?year=${year}`);
    await waitForCount('.lesson-tile', count);
    assert.equal(await card.getAttribute('aria-expanded'), 'true');
    assert.equal(await directory.locator('.course-year-card[aria-expanded="true"]').count(), 1);
    assert.equal(await directory.locator('.lesson-tile').count(), count);
    for (const tile of await directory.locator('.lesson-tile').all()) {
      allLessons.push(await tile.getAttribute('data-lesson-key'));
      assert.equal(await tile.locator('.module-links a').count(), 5);
    }
  }
  assert.equal(new Set(allLessons).size, 62);
  assert.ok(allLessons.includes('y1-beginner-1-l01') && allLessons.includes(year3FirstIntermediate),
    '初級 I and 中級 I each have their own Lesson 1');

  const coursesNav = page.locator('.primary-nav [data-view="courses"]');
  assert.equal(await coursesNav.getAttribute('aria-current'), 'page');
  await coursesNav.click();
  await waitRoute('/courses');
  await waitForCount('.lesson-tile', 0);
  await yearCard(3).click();
  await waitForCount('.lesson-tile', 14);
  await filename('course-year-three-mobile.png');
  const year3Reading = tileModule(year3LastBeginner, 'reading');
  await center(year3Reading);
  const year3Scroll = await page.evaluate(() => window.scrollY);
  assert.ok(year3Scroll > 0);
  await year3Reading.click();
  await waitRoute(`/lesson/${year3LastBeginner}/reading`);
  assert.equal(await coursesNav.getAttribute('aria-current'), 'location', 'lessons keep Courses as the active section');
  const checkNeighbours = async (from, to, module) => {
    await neighbours.locator(`a[href="#/lesson/${to}/${module}"]`).click();
    await waitRoute(`/lesson/${to}/${module}`);
    assert.equal(await lesson.locator('.lesson-modules a[aria-current="page"]').getAttribute('href'), `#/lesson/${to}/${module}`);
    await neighbours.locator(`a[href="#/lesson/${from}/${module}"]`).click();
    await waitRoute(`/lesson/${from}/${module}`);
  };
  await checkNeighbours(year3LastBeginner, year3FirstIntermediate, 'reading');
  await page.goBack();
  await waitRoute(`/lesson/${year3FirstIntermediate}/reading`);
  await page.goBack();
  await waitRoute(`/lesson/${year3LastBeginner}/reading`);
  await page.goBack();
  await waitRoute('/courses?year=3');
  await waitForCount('.lesson-tile', 14);
  await waitForFocus(`.module-links a[href="#/lesson/${year3LastBeginner}/reading"]`);
  await waitForScroll(year3Scroll);
  assert.equal(await yearCard(3).getAttribute('aria-expanded'), 'true');

  await tileModule(year3LastIntermediate, 'listening').click();
  await waitRoute(`/lesson/${year3LastIntermediate}/listening`);
  await checkNeighbours(year3LastIntermediate, year4FirstIntermediate, 'listening');
  await coursesNav.click();
  await waitRoute('/courses');
  await page.reload();
  const resume = directory.locator('.course-resume > a');
  await resume.waitFor();
  assert.equal(await resume.getAttribute('href'), `#/lesson/${year3LastIntermediate}/listening`);
  assert.equal((await readLocal(recentGuestKey))[0].key, year3LastIntermediate);
  assert.deepEqual(await readLocal(recentAccountKey), seededAccountRecent);
  await resume.click();
  await waitRoute(`/lesson/${year3LastIntermediate}/listening`);

  await coursesNav.click();
  await directory.locator('a[href="#/library?search=1"]').click();
  await waitRoute('/library?search=1');
  await waitForFocus('#search-input');
  const library = page.locator('#library-view');
  const cards = library.locator('.library-card');
  const search = library.locator('#search-input');
  const libraryFilter = async (key, value) => {
    const filter = library.locator(`[data-library-filter="${key}"]`);
    await filter.locator('.filter-trigger').click();
    await filter.locator(`input[value="${value}"]`).check();
    await search.click();
  };
  const jumpToSource = async card => {
    const source = card.locator('.library-source[data-library-source]');
    const id = await source.getAttribute('data-library-source');
    const target = await source.getAttribute('href');
    await center(source);
    await source.evaluate(node => node.addEventListener('click', () => {
      window.courseBrowserSourceScroll = scrollY;
    }, { once: true }));
    await source.click();
    const scroll = await page.evaluate(() => window.courseBrowserSourceScroll);
    await waitRoute(target.slice(1));
    await waitForFocus(`#source-${id}`);
    return { id, target, scroll };
  };
  await waitForCount('.library-card', 60);
  await libraryFilter('years', '1');
  await libraryFilter('types', 'grammar');
  await search.fill('です');
  await waitForCount('.library-card', 60);
  await library.locator('#library-more').click();
  const expandedCount = await cards.count();
  assert.ok(expandedCount > 60);
  const expanded = cards.nth(61);
  await expanded.locator('details > summary').first().click();
  const { id, target, scroll } = await jumpToSource(expanded);
  assert.ok(scroll > 200);
  assert.match(target, /^#\/lesson\/y1-beginner-1-l\d{2}\/grammar\?item=/);
  await page.goBack();
  await waitRoute('/library?search=1');
  await waitForCount('.library-card', expandedCount);
  await waitForFocus(`.library-source[data-library-source="${id}"]`);
  await waitForScroll(scroll);
  assert.equal(await search.inputValue(), 'です');
  assert.equal(await library.locator('[data-library-filter="years"] input[value="1"]').isChecked(), true);
  assert.equal(await library.locator('[data-library-filter="types"] input[value="grammar"]').isChecked(), true);
  assert.equal(await cards.nth(61).locator('details').first().getAttribute('open'), '');
  await page.goForward();
  await waitRoute(target.slice(1));
  await waitForFocus(`#source-${id}`);

  await page.goBack();
  await waitRoute('/library?search=1');
  await library.locator('#clear-filters').click();
  await search.fill('こそあど');
  await libraryFilter('types', 'reference');
  await waitForCount('.library-card', 1);
  const reference = await jumpToSource(cards.first());
  assert.match(reference.target, /^#\/lesson\/y1-beginner-1-l03\/grammar\?item=y1-l03-r001$/);
  await page.getByRole('heading', { name: '學校補充資料' }).waitFor();

  await route('/lesson/y1-beginner-1-l03/grammar');
  await page.getByRole('heading', { name: '學校補充資料' }).waitFor();
  await route('/lesson/y9-unknown/reading');
  await page.getByRole('heading', { name: '找不到這個頁面' }).waitFor();
  await page.goBack();
  await page.getByRole('heading', { name: '學校補充資料' }).waitFor();
  await page.goForward();
  await page.getByRole('heading', { name: '找不到這個頁面' }).waitFor();

  const quiz = page.locator('#remedial-view');
  await route('/lesson/y1-beginner-1-l01/exercises');
  await page.locator('#start-lesson-exercises').click();
  await quiz.locator('#question-prompt').waitFor();
  const selected = (await readLocal(remedialKey)).session.ids;
  const first = byId.get(selected[0]);
  assert.ok(selected.every(id => byId.get(id).lessonKey === 'y1-beginner-1-l01'));
  await quiz.locator(`[data-answer="${first.options.find(option => option.id !== first.answerId).id}"]`).click();
  await quiz.locator('#question-feedback-title').waitFor();
  assert.ok((await quiz.locator('.feedback-example').innerText()).includes(first.example.zh));
  await filename('course-remedial-feedback-mobile.png');
  await quiz.locator('.feedback-links a').first().click();
  await page.waitForFunction(id => document.activeElement.id === `source-${id}`, first.sourceId);
  await page.goBack();
  await quiz.locator('#question-feedback-title').waitFor();
  await page.reload();
  await quiz.locator('#question-feedback-title').waitFor();
  assert.equal((await readLocal(remedialKey)).wrong[first.id], true);
  assert.deepEqual((await readLocal(remedialKey)).session.ids, selected);
  await quiz.locator('#next-question').click();
  for (const id of selected.slice(1)) {
    await quiz.locator(`[data-answer="${byId.get(id).answerId}"]`).click();
    await quiz.locator('#next-question').click();
  }
  await page.getByRole('heading', { name: '完成五題' }).waitFor();
  assert.match(await quiz.locator('.remedial-result').innerText(), /4 \/ 5/);
  await quiz.locator('#start-wrong').click();
  assert.equal((await readLocal(remedialKey)).session.ids[0], first.id);
  await quiz.locator(`[data-answer="${first.answerId}"]`).click();
  assert.equal((await readLocal(remedialKey)).wrong[first.id], undefined);
  assert.deepEqual(await readLocal(progressKey), seeded);

  for (const width of [320, 390, 430, 768, 820, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    for (const [path, view] of [['/courses', '#courses-view'], ['/remedial', '#remedial-view']]) {
      await route(path);
      await page.locator(view).waitFor();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        `${view} fits ${width}px`);
      if (screenshots && path === '/courses' && [390, 820, 1024, 1440].includes(width)) {
        await page.mouse.move(0, 0);
        await filename(`courses-${width}px.png`);
      }
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
    'remedial feedback fits at 200% text');
  await page.evaluate(() => document.documentElement.style.fontSize = '');

  for (const type of ['vocabulary', 'grammar']) {
    await route(`/lesson/y4-intermediate-1-l12/${type}`);
    const item = lesson.locator('.course-material').nth(2);
    const title = await item.locator(':scope > h3').textContent();
    await item.getByRole('button', { name: '溫習這張卡' }).click();
    await waitRoute('/review');
    assert.equal(await page.locator('#flashcard .card-front h2').textContent(), title);
    await page.goBack();
    await item.waitFor();
  }

  const directoryStatusCount = async (module, status) => {
    let count = 0;
    for (const [year, expectedTiles] of yearCounts) {
      await route(`/courses?year=${year}`);
      await waitForCount('.lesson-tile', expectedTiles);
      count += await directory.locator(`.lesson-tile a[href$="/${module}"] .status-${status}`).count();
    }
    return count;
  };

  const publicContext = await browser.newContext({ viewport: { width: 393, height: 844 }, serviceWorkers: 'block' });
  const bundleGate = Promise.withResolvers();
  const publicOrigin = 'https://japanese-study.test';
  let publicReaderRequests = 0;
  try {
    await publicContext.route('**/*', async request => {
      const url = new URL(request.request().url());
      if (url.href === publicLesson5Url) {
        publicReaderRequests++;
        return request.fulfill({ json: lesson5Fixture.payload, headers: { 'Access-Control-Allow-Origin': '*' } });
      }
      if (url.origin !== publicOrigin) return request.abort();
      if (['/assets/app.bundle.js', '/assets/app.bundle.css', '/data/course-boot.json'].includes(url.pathname)) {
        await bundleGate.promise;
      }
      const response = await fetch(base + url.pathname + url.search);
      let body = Buffer.from(await response.arrayBuffer());
      if (url.pathname === '/assets/app.bundle.js') {
        let script = body.toString();
        for (const [recorded, fixture] of lesson5Fixture.fingerprints) script = script.replace(recorded, fixture);
        body = Buffer.from(script);
      }
      await request.fulfill({ status: response.status, contentType: response.headers.get('Content-Type') ?? undefined, body });
    });
    const initial = await publicContext.newPage();
    const deepLink = `${publicOrigin}/#/lesson/${year4FirstIntermediate}/reading`;
    await initial.goto(deepLink, { waitUntil: 'commit' });
    const earlyAudio = initial.locator('#lesson5-audio-entry audio');
    await earlyAudio.waitFor({ timeout: 8000 });
    assert.equal(await initial.locator('html').getAttribute('data-lesson5-first-paint'), 'true');
    assert.match(await earlyAudio.getAttribute('src'), /sound202406121718176293\.mp3$/);
    assert.equal(await initial.locator('.reading-practice:visible').count(), 0);
    const firstPlayer = await earlyAudio.elementHandle();
    bundleGate.resolve();
    await verifyLesson5Reader(initial);
    assert.equal(publicReaderRequests, 1, 'the early fetch is reused when the full reader starts');
    assert.equal(await initial.locator('html').getAttribute('data-lesson5-first-paint'), null);
    assert.equal(await firstPlayer.evaluate(audio => audio === document.querySelector('#lesson5-audio-entry audio')), true);
    assert.equal(await initial.locator('#lesson-view audio[controls]:visible').count(), 1);
    assert.equal(await initial.locator('#lesson5-reader-entry [data-practice-action="play"]').count(), 0);
    await initial.goto(`${deepLink}?mode=evidence`);
    await initial.locator('[data-lesson5-practice] [data-practice-mode="evidence"][aria-pressed="true"]').waitFor();
    await initial.goto(`${deepLink}?mode=translation`);
    await initial.locator('#lesson5-reader-entry .reader-translation:visible').first().waitFor();
    assert.equal(await initial.locator('#lesson5-reader-entry [data-reader-mode="original"]').getAttribute('aria-pressed'), 'true');
    await initial.goBack();
    await initial.locator('[data-lesson5-practice] [data-practice-mode="evidence"][aria-pressed="true"]').waitFor();
    await initial.goto(deepLink);
    await initial.locator('#lesson5-reader-entry .reader-body:visible').waitFor();
    assert.equal(await initial.locator('#lesson5-reader-entry .reader-translation:visible').count(), 0);
    await initial.locator('#lesson5-reader-entry .lesson5-extra-practice summary').click();
    const extra = initial.locator('#lesson5-reader-entry [data-lesson5-extension] .reading-practice');
    await extra.waitFor();
    await extra.locator('[data-practice-mode="translation"]').click();
    assert.equal(await extra.locator('.rp-paragraphs p[lang="ja"]').count(), 3);
    assert.equal(await extra.locator('.rp-paragraphs p[lang="zh-Hant"]').count(), 3);
    assert.equal(await extra.locator('[data-practice-action="play"]').count(), 0);
    await initial.locator('#lesson5-reader-entry a[href="#/lesson/y4-intermediate-1-l06/reading"]').click();
    await initial.locator('.reading-practice:visible [data-practice-action="play"]').waitFor({ timeout: 12000 });
    assert.equal(await earlyAudio.isVisible(), false);
  } finally {
    bundleGate.resolve();
    await publicContext.close();
  }

  if (sourceRoot) {
    const beginner = 'y1-beginner-1-l01';
    const intermediate = 'y3-intermediate-1-l01';
    const readerCases = [[beginner, 9], [intermediate, 13]];
    const reader = lesson.locator('#lesson-route-content .reader-body');
    const modeButton = name => lesson.locator('.reader-furigana-controls').getByRole('button', { name });
    const firstReading = reader.locator('rt').first();
    for (const [key, sentenceCount] of readerCases) {
      await route(`/lesson/${key}/reading`);
      await page.locator('.reader-block').first().waitFor();
      assert.equal(await page.locator('.reader-block').count(), 4);
      assert.equal(await reader.locator('[data-sentence-id]').count(), sentenceCount);
      assert.equal(await page.locator('.module-heading .module-status').innerText(), '已核對');
      if (key === intermediate) {
        await reader.evaluate(element => element.scrollIntoView({ block: 'start' }));
        await filename('intermediate-reader-body-mobile.png');
      }
      const size = await reader.evaluate(element => parseFloat(getComputedStyle(element).fontSize));
      await page.locator('#reader-larger').click();
      assert.ok(await reader.evaluate(element => parseFloat(getComputedStyle(element).fontSize)) > size);
      await page.locator('.reader-scan summary').click();
      await page.locator('#show-page').click();
      await page.waitForFunction(() => document.querySelector('#original-page-image')?.naturalWidth > 0);
      await page.locator('#page-zoom-in').click();
      assert.equal(await page.locator('#original-page-image').evaluate(element => element.style.width), '125%');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      assert.match(await page.locator('#private-offline-status').innerText(), /部分閱讀資料/);
      assert.equal(await page.locator('iframe').count(), 0, 'reading starts with the native text');
      assert.equal(await page.locator('.original-reference').isVisible(), false);
      await page.locator('.course-references summary').click();
      assert.match(await page.locator('.original-reference').getAttribute('href'), new RegExp(`/asset/${key}-original-v1#page=`));
      await page.locator('#download-private').click();
      await page.waitForFunction(() => document.querySelector('#private-offline-status').textContent.includes('已可離線'));
    }

    await page.locator('#show-reader').click();
    await modeButton('隱藏平假名').waitFor();
    assert.equal(await firstReading.isVisible(), true);
    await modeButton('隱藏平假名').click();
    assert.equal(await firstReading.isVisible(), false);
    await page.reload();
    await modeButton('顯示平假名').waitFor();
    assert.equal(await firstReading.isVisible(), false);
    await modeButton('顯示平假名').press('Enter');
    assert.equal(await firstReading.isVisible(), true);
    await reader.locator('[data-sentence-id]').nth(6).evaluate(node => node.scrollIntoView({ block: 'start', behavior: 'instant' }));
    const firstSentence = await reader.locator('[data-sentence-id]').first().getAttribute('data-sentence-id');
    const readerAnchor = await page.waitForFunction(({ key, lessonKey, firstSentence }) => {
      const entry = JSON.parse(localStorage.getItem(key))?.[0];
      return entry?.key === lessonKey && entry.module === 'reading' && entry.readerPosition !== firstSentence
        && entry.readerPosition;
    }, { key: recentGuestKey, lessonKey: intermediate, firstSentence }).then(handle => handle.jsonValue());
    await coursesNav.click();
    await waitRoute('/courses');
    await page.reload();
    await resume.waitFor();
    assert.equal(await resume.getAttribute('data-resume-reader'), readerAnchor);
    await resume.click();
    await waitRoute(`/lesson/${intermediate}/reading`);
    const restoredAnchor = reader.locator(`[data-sentence-id="${readerAnchor}"]`);
    await restoredAnchor.waitFor();
    await page.waitForFunction(id => {
      const node = [...document.querySelectorAll('.reader-body [data-sentence-id]')].find(node => node.dataset.sentenceId === id);
      return node && Math.abs(node.getBoundingClientRect().top) < 120 && node.getBoundingClientRect().bottom > 0;
    }, readerAnchor);

    await route(`/lesson/${intermediate}/listening`);
    await page.waitForFunction(() => document.querySelector('audio')?.readyState >= 1);
    assert.ok(await page.locator('audio').evaluate(audio => Number.isFinite(audio.duration) && audio.duration > 0));
    assert.equal(await page.locator('.module-heading .module-status').innerText(), '未核對');

    const { lessons: privateLessons } = await (await fetch(`${base}/__local/catalog.json`)).json();
    const available = Object.values(privateLessons);
    const checked = available.filter(entry => entry.reading?.review === 'verified').length;
    const pdfs = available.filter(entry => entry.reading?.assetId).length;
    const tracks = available.filter(entry => entry.listening?.audioId).length;
    assert.equal(await directoryStatusCount('reading', 'verified'), checked);
    assert.equal(await directoryStatusCount('reading', 'unverified'), pdfs - checked);
    const onlineOnly = privateLessons[year4FirstIntermediate]?.listening?.audioId ? 0 : 1;
    assert.equal(await directoryStatusCount('listening', 'practice'), studyManifest.lessons.length - tracks - onlineOnly);

    const year4Readers = Object.entries(privateLessons)
      .filter(([key, entry]) => key.startsWith('y4-') && key !== year4FirstIntermediate && entry.reading?.pages.length);
    if (privateLessons[year4FirstIntermediate]?.reading?.pages[0].readerId) {
      await route(`/lesson/${year4FirstIntermediate}/reading`);
      await verifyLesson5Reader(page);
      const entry = lesson.locator('#lesson5-reader-entry');
      const audio = entry.locator('#lesson5-audio-entry audio');
      const display = entry.locator('[data-reader-display]');
      const translation = entry.locator('[data-reader-translation]');
      const secondParagraph = entry.locator('.reader-block > p:first-child').nth(1);
      const paragraphTop = () => secondParagraph.evaluate(node => node.getBoundingClientRect().top);
      await secondParagraph.evaluate(node => node.scrollIntoView({ block: 'start', behavior: 'instant' }));
      const anchor = await paragraphTop();
      await display.click();
      await translation.click();
      assert.ok(Math.abs(await paragraphTop() - anchor) <= 2, 'displaying translations keeps the active paragraph in view');
      await translation.click();
      assert.ok(Math.abs(await paragraphTop() - anchor) <= 2, 'hiding translations keeps the active paragraph in view');
      await display.click();
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      const sentence = entry.locator('.reader-sentence[role="button"]').first();
      const background = () => sentence.evaluate(node => getComputedStyle(node).backgroundColor);
      const resting = await background();
      await sentence.press('Enter');
      await page.waitForFunction(() => {
        const player = document.querySelector('#lesson5-audio-entry audio');
        return player && !player.paused && !player.muted && player.currentTime > 6.5 && player.currentTime < 15.74;
      });
      assert.equal(await sentence.getAttribute('aria-pressed'), 'true');
      const playing = await background();
      assert.notEqual(playing, resting, 'a playing sentence has an accent background');
      await sentence.hover();
      assert.equal(await background(), playing, 'hover retains the playback accent');
      await audio.evaluate(player => player.pause());
      await page.waitForFunction(() => document.querySelector('#lesson5-reader-entry .reader-sentence')?.getAttribute('aria-pressed') === 'false');
      await page.mouse.move(0, 0);
      assert.equal(await background(), resting, 'stopping playback restores the resting background');

      await sentence.press('Enter');
      await page.waitForFunction(() => !document.querySelector('#lesson5-audio-entry audio').paused);
      await display.click();
      await entry.locator('[data-reader-sentences]').click();
      assert.equal(await audio.evaluate(player => player.paused), true);
      assert.equal(await sentence.count(), 0);
      await entry.locator('[data-reader-sentences]').click();
      await display.click();
      await page.setViewportSize({ width: 390, height: 844 });
    }
    let continuedReading;
    for (const [key, entry] of year4Readers) {
      const routePath = `/lesson/${key}/reading`;
      await route(routePath);
      if (entry.reading.pages[0].readerId) {
        await reader.locator('.reader-block').first().waitFor();
        if (entry.reading.pages[0].studyId) {
          assert.ok(await reader.locator('[data-sentence-id]').count());
          const annotations = reader.locator('rt');
          assert.ok(await annotations.count());
          assert.doesNotMatch((await annotations.allTextContents()).join(''), /[ァ-ヺ]/u);
          if (key === year4Readers[0][0]) {
            const sentenceIds = await reader.locator('[data-sentence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.sentenceId));
            await modeButton('隱藏平假名').press('Enter');
            assert.equal(await annotations.first().isVisible(), false);
            await page.reload();
            await modeButton('顯示平假名').waitFor();
            await modeButton('顯示平假名').press('Enter');
            assert.equal(await annotations.first().isVisible(), true);
            assert.deepEqual(await reader.locator('[data-sentence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.sentenceId)), sentenceIds);
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
          }
        }
        await page.locator('.reader-scan summary').click();
        await page.locator('#show-page').click();
      }
      await page.waitForFunction(() => document.querySelector('#original-page-image')?.naturalWidth > 0);
      if (entry.listening?.audioId) {
        await page.locator('.reading-narration summary').click();
        await page.waitForFunction(() => document.querySelector('.reading-narration audio')?.readyState >= 1);
        const rate = page.locator('#narration-rate');
        assert.equal(await rate.locator('option').count(), 8);
        await rate.selectOption('0.75');
        assert.equal(await page.locator('.reading-narration audio').evaluate(player => player.playbackRate), 0.75);
      }
      if (entry.reading.pages.length > 1) {
        const next = entry.reading.pages[1];
        const pageLink = `${routePath}?item=p-${next.page}`;
        await page.locator('.reader-pages a').nth(1).click();
        await waitRoute(pageLink);
        assert.match(await page.locator('.reader-pages [aria-current="page"]').innerText(), new RegExp(String(next.printedPage)));
        assert.match(await page.locator('.original-reference').getAttribute('href'), new RegExp(`#page=${next.page}$`));
        if (next.studyId) {
          const annotations = reader.locator('rt');
          await annotations.first().waitFor({ state: 'attached' });
          assert.doesNotMatch((await annotations.allTextContents()).join(''), /[ァ-ヺ]/u);
        }
        await page.locator('#download-private').click();
        await page.waitForFunction(() => document.querySelector('#private-offline-status')?.textContent.includes('已可離線'));
        continuedReading = { path: pageLink, next };
        await page.goBack();
        await waitRoute(routePath);
        await page.waitForFunction(number => document.querySelector('.reader-pages a[aria-current="page"]')?.href.endsWith(`item=p-${number}`), entry.reading.pages[0].page);
      }
    }
    assert.ok((await privateEntries()).some(url => url.includes(`/asset/${beginner}-original-v1`)),
      'the lesson download stores private files before downloading the core pack');
    assert.equal(await corePack(), null, 'private lesson downloads do not prepare the core pack');
    await route('/courses?year=4');
    await waitForCount('.course-year-card', 4);
    await verifyCoreLifecycle();

    const shell = await page.evaluate(async name => {
      const response = await (await caches.open(name)).match('/index.html');
      return (await response.text()).slice(0, 15).toLowerCase();
    }, await corePack());
    assert.equal(shell, '<!doctype html>', 'PDF navigations never replace the cached app shell');

    await context.setOffline(true);
    if (continuedReading) {
      await route(continuedReading.path);
      await page.reload();
      const selectedPage = page.locator('.reader-pages [aria-current="page"]');
      await selectedPage.waitFor();
      assert.match(await selectedPage.innerText(), new RegExp(String(continuedReading.next.printedPage)));
      await page.waitForFunction(() => document.querySelector('#private-offline-status')?.textContent.includes('已可離線'));
    }
    for (const [key, sentenceCount] of readerCases) {
      await route(`/lesson/${key}/reading`);
      await page.reload();
      await page.locator('.reader-block').first().waitFor();
      assert.equal(await reader.locator('[data-sentence-id]').count(), sentenceCount);
      await modeButton('隱藏平假名').waitFor();
      await page.locator('.reader-scan summary').click();
      await page.locator('#show-page').click();
      await page.waitForFunction(() => document.querySelector('#original-page-image')?.naturalWidth > 0);
      assert.match(await page.locator('#private-offline-status').innerText(), /已可離線/);
      await page.locator('#show-reader').click();
      const part = await page.evaluate(async id => {
        const response = await fetch(`/__local/asset/${id}-original-v1`, { headers: { Range: 'bytes=0-7' } });
        return { status: response.status, text: await response.text() };
      }, key);
      assert.equal(part.status, 206);
      assert.match(part.text, /^%PDF-/);
    }
    await route(`/lesson/${intermediate}/listening`);
    await page.reload();
    await page.waitForFunction(() => document.querySelector('audio')?.readyState >= 1);
    const audio = await page.locator('audio').evaluate(async element => {
      await element.play();
      const time = await new Promise(resolve => {
        element.addEventListener('timeupdate', () => resolve(element.currentTime), { once: true });
        setTimeout(() => resolve(element.currentTime), 1500);
      });
      element.pause();
      return time;
    });
    assert.ok(audio > 0, 'cached audio plays offline');
    await route('/lesson/y1-beginner-1-l03/reading');
    await page.waitForFunction(() => document.querySelector('.module-heading .module-status')?.textContent === '未核對');
    await lesson.locator('#lesson-route-content .reading-practice').waitFor();
    assert.equal(await page.locator('.original-reference').isVisible(), false);

    const originalText = await page.evaluate(async () => {
      const cache = await caches.open('jp-study-private-v1');
      const path = '/__local/asset/beginner-01-study-v1';
      const broken = await (await cache.match(path)).json();
      broken.blocks[0].sentences[0].tokens.unshift('無效測試');
      await cache.put(path, new Response(JSON.stringify(broken), { headers: { 'Content-Type': 'application/json' } }));
      const literal = await (await cache.match('/__local/asset/beginner-01-reader-v1')).json();
      return literal.blocks.map(block => block.text);
    });
    await route(`/lesson/${beginner}/reading`);
    await reader.waitFor();
    assert.deepEqual(await reader.locator('.reader-block p').allTextContents(), originalText,
      'a study file with text different from the verified transcription falls back to the literal text');
    assert.equal(await reader.locator('ruby, [data-sentence-id]').count(), 0);
    assert.equal(await lesson.locator('.reader-furigana-controls').count(), 0);
    await page.waitForFunction(() => document.querySelector('#private-offline-status').textContent.includes('部分閱讀資料'));

    await route(`/lesson/${intermediate}/reading`);
    await page.evaluate(async () => (await caches.open('jp-study-private-v1')).delete('/__local/asset/beginner-01-reader-v1'));
    await route(`/lesson/${beginner}/reading`);
    await page.locator('#show-reader:disabled').waitFor();
    await page.locator('#original-page-image').waitFor();
    await page.waitForFunction(() => document.querySelector('#private-offline-status').textContent.includes('部分閱讀資料'));
    await route('/courses');
    await openTools();
    await tools.locator('#clear-private-cache').click();
    await page.waitForFunction(async () => !(await caches.keys()).includes('jp-study-private-v1'));
    assert.ok(await corePack(), 'clearing private downloads leaves the core pack in place');
    await closeTools();
    await page.reload();
    await waitForCount('.course-year-card', 4);
    assert.equal(await directoryStatusCount('reading', 'practice'), 62);
  } else {
    assert.equal(await directoryStatusCount('reading', 'practice'), 62);
    assert.equal(await directoryStatusCount('listening', 'practice'), 61);
    await route(`/lesson/${year4FirstIntermediate}/reading`);
    await lesson.locator('#lesson5-reader-entry [data-reader-retry]').waitFor();
    assert.equal(await lesson.locator('#lesson5-reader-entry .reader-access-action').count(), 0);
    await route(`/lesson/${year4FirstIntermediate}/listening`);
    await lesson.locator('#lesson5-reader-entry[data-view="listening"]').waitFor();
    assert.equal(await lesson.locator('.reading-practice:visible').count(), 0);
    const year4Last = '/lesson/y4-intermediate-1-l12';
    await route(`${year4Last}/reading`);
    const source = lesson.locator('.reading-practice');
    await source.waitFor();
    assert.match(await source.innerText(), /原創閱讀/);
    assert.equal(await source.locator('[data-practice-mode]').count(), 7);
    assert.ok(await source.locator('ruby').count());
    assert.equal(await lesson.locator('a[href*="/static/textbook/"]').count(), 0);
    assert.equal(await lesson.locator('.online-reading-text').count(), 0);
    await route(`${year4Last}/listening`);
    const audio = lesson.locator('#lesson-route-content audio');
    assert.match(await audio.getAttribute('src'), /^https:\/\/ttrw\.jp/);
    assert.equal(await audio.getAttribute('preload'), 'none');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      'the public textbook and player fit on a mobile viewport');
    await lesson.locator('#narration-rate').selectOption('0.75');
    assert.equal(await lesson.locator('#narration-rate').inputValue(), '0.75');
    assert.equal(await audio.evaluate(element => element.playbackRate), 0.75);
    await route('/courses');
    await waitForCount('.course-year-card', 4);
    await verifyCoreLifecycle();
    console.log('Private media checks require JP_STUDY_PRIVATE_TEST_ROOT.');
  }
  await context.setOffline(true);
  await route('/courses');
  await page.reload();
  await waitForCount('.course-year-card', 4);
  await yearCard(4).press('Enter');
  await waitForCount('.lesson-tile', 8);
  await waitOfflineState('offline');
  if (!sourceRoot) {
    await route('/lesson/y4-intermediate-1-l12/reading?item=p-12');
    const source = lesson.locator('.reading-practice');
    assert.match(await source.innerText(), /原創閱讀/);
    await source.locator('[data-practice-mode="translation"]').click();
    assert.match(await source.locator('.rp-workspace').innerText(), /繁中翻譯/);
  }
  await route('/remedial');
  await quiz.locator('#question-feedback-title').waitFor();
  assert.deepEqual(await readLocal(progressKey), seeded);
  assert.deepEqual(errors, []);
  assert.deepEqual(remote, [], 'local preview makes no production requests');
  console.log('Course browser tests passed: year directory, lesson order, library history, resume, progress, responsive layouts, offline download, removal, corruption, repair, and offline reload.');
} finally {
  await context.close();
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
