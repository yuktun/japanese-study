import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { createLocalServer } from './serve-local.mjs';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright');
const privateRoot = process.env.JP_STUDY_PRIVATE_TEST_ROOT ||
  (process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'JapaneseStudy', 'private'));
const server = await createLocalServer({ privateRoot, dialogueRoot:process.env.JP_STUDY_DIALOGUE_ROOT, port:0 });
const base = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch({
  headless:true, ...(process.env.PLAYWRIGHT_CHANNEL ? { channel:process.env.PLAYWRIGHT_CHANNEL } : {})
});
const context = await browser.newContext({ viewport:{width:393,height:844},serviceWorkers:'block' });
await context.route('https://**/*', route => route.abort());
const page = await context.newPage();
page.setDefaultTimeout(15000);
const errors = [];
page.on('pageerror', error => errors.push(error.message));
const dialog = page.locator('#grammar-note-dialog');
const navigate = (key,module) => page.goto(base + '/#/lesson/' + key + '/' + module);

const waitPressed = (control, value) => control.evaluate((button, expected) => {
  if (button.getAttribute('aria-pressed') === expected) return;
  return new Promise((resolve, reject) => {
    const observer = new MutationObserver(() => {
      if (button.getAttribute('aria-pressed') === expected) {
        observer.disconnect(); clearTimeout(timer); resolve();
      }
    });
    const timer = setTimeout(() => { observer.disconnect(); reject(new Error('Incorrect pressed state')); }, 6000);
    observer.observe(button,{attributes:true,attributeFilter:['aria-pressed']});
  });
},String(value));

const snapshot = root => root.locator('.reader-body').evaluate(node => {
  const copy = node.cloneNode(true);
  copy.querySelectorAll('.reader-block-head,.reader-translation,.paragraph-audio-status,button').forEach(el=>el.remove());
  return { text:copy.textContent,ruby:[...copy.querySelectorAll('ruby')].map(el=>el.textContent) };
});

async function checkNoteColours() {
  const original = await page.locator('html').getAttribute('data-theme');
  try {
    for (const [theme,blue,alternate] of [
      ['light','rgb(23, 68, 120)','rgb(148, 43, 61)'],
      ['dark','rgb(146, 197, 255)','rgb(125, 224, 192)']
    ]) {
      const result = await page.evaluate(theme => {
        document.documentElement.dataset.theme = theme;
        const hit = document.querySelector('[data-grammar-open]');
        const style = getComputedStyle(hit);
        const panel = document.getElementById('grammar-note-dialog');
        const terms = [...panel.querySelectorAll('.grammar-note-term')];
        const links = [...panel.querySelectorAll('.grammar-note-source,summary')];
        // color-mix() computes to color(srgb ...) rather than rgb(...) in Chromium.
        const channels = colour => colour.match(/[\d.]+/g).slice(0,3)
          .map(n => colour.startsWith('color(srgb') ? Number(n) : n/255);
        const luminance = rgb => {
          const linear = channels(rgb)
            .map(c => c <= .04045 ? c/12.92 : ((c+.055)/1.055)**2.4);
          return linear[0]*.2126 + linear[1]*.7152 + linear[2]*.0722 + .05;
        };
        const contrast = (fg,bg) => {
          const ratio = luminance(fg)/luminance(bg);
          return Math.max(ratio,1/ratio);
        };
        const text = [panel,...terms,...links,...panel.querySelectorAll('p,strong,small,h2')];
        const bg = getComputedStyle(panel).backgroundColor;
        const swatches = [...document.querySelectorAll('[data-grammar-hit]')].filter(el=>el.getClientRects().length);
        return {
          colours:[...new Set(swatches.map(el => getComputedStyle(el).color))],
          termMatches:terms.every(el=>getComputedStyle(el).color === style.color),
          links:links.map(el => getComputedStyle(el).color),
          line:style.textDecorationStyle, outline:style.boxShadow,
          tint:channels(style.backgroundColor).map(n=>Math.round(n*255)),
          alternate:hit.dataset.grammarHit === 'alternate',
          minimum:Math.min(contrast(style.color,style.backgroundColor),
            ...text.map(el => contrast(getComputedStyle(el).color,bg)))
        };
      },theme);
      assert.deepEqual(new Set(result.colours),new Set([blue,alternate]));
      assert.ok(result.termMatches && result.links.every(colour=>colour===blue));
      assert.equal(result.line,'dotted');
      assert.ok(result.outline.includes(result.alternate ? alternate : blue));
      const tints = theme === 'light' ? [[218,225,233],[238,221,224]] : [[51,64,82],[48,69,72]];
      assert.deepEqual(result.tint,tints[Number(result.alternate)]);
      assert.ok(result.minimum >= 4.5,theme + ' contrast ' + result.minimum);
    }
  } finally {
    await page.evaluate(theme => document.documentElement.dataset.theme = theme,original);
  }
}

async function openAndClose(hit) {
  await hit.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  const before = await page.evaluate(() => scrollY);
  await hit.click();
  await dialog.waitFor({state:'visible'});
  // Late school data must not close an explanation while it is being read.
  await page.evaluate(() => document.dispatchEvent(new Event('grammar-records-ready')));
  assert.ok(await dialog.isVisible());
  assert.ok(await dialog.locator('.grammar-note-analysis').count());
  await checkNoteColours();
  const detail = dialog.locator('details').first();
  if (await detail.count()) {
    await detail.locator('summary').click();
    assert.ok(await detail.evaluate(el=>el.open));
  }
  await page.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
  assert.equal(await hit.getAttribute('aria-expanded'),'false');
  assert.ok(Math.abs(await page.evaluate(()=>scrollY)-before) <= 2);
}

async function checkReader(key, year4) {
  await navigate(key,'reading');
  const root = page.locator(year4?'#intermediate-reader-entry':'#unified-reading-entry');
  const grammar = root.locator('[data-reader-grammar]');
  const sentence = root.locator('[data-reader-sentences]');
  await root.locator('.reader-block').first().waitFor();
  await page.waitForFunction(() => !document.querySelector('[data-reader-grammar]').disabled);
  await page.waitForFunction(() => !document.querySelector('[data-reader-sentences]').disabled);
  if (await sentence.getAttribute('aria-pressed') === 'false') await sentence.click();
  await waitPressed(sentence,true);
  const before = await snapshot(root);
  const line = root.locator('.reader-sentence[role="button"]').first();
  await line.waitFor();
  if (year4) {
    await line.click();
    await waitPressed(line,true);
  }
  await grammar.click();
  await waitPressed(grammar,true);
  await waitPressed(sentence,false);
  assert.equal(await root.locator('.reader-sentence[role="button"]').count(),0);
  const hits = root.locator('.reader-body [data-grammar-hit]');
  await hits.first().waitFor();
  assert.deepEqual(await snapshot(root),before);
  assert.ok(await root.locator('.paragraph-audio-button:visible').count());
  await openAndClose(hits.first());
  // An actual original lesson reference must be reachable from one of the notes.
  let linked = false;
  for (let i=0;i<Math.min(await hits.count(),25);i++) {
    const hit = hits.nth(i);
    await hit.click();
    await dialog.waitFor({state:'visible'});
    const reference = dialog.locator('.grammar-note-source').first();
    if (await reference.count()) {
      assert.match(await reference.getAttribute('href'),/^#\/lesson\/y[1-4]-.+\/grammar\?item=/);
      const popup = context.waitForEvent('page');
      await reference.click();
      const source = await popup;
      await source.waitForURL(/#\/lesson\/y[1-4]-.+\/grammar\?item=/);
      const sourceId = new URL(source.url().replace('#','')).searchParams.get('item');
      await source.waitForFunction(id=>Boolean(document.getElementById('source-'+id)),sourceId);
      await source.close();
      linked = true;
      await dialog.locator('.grammar-note-close').click();
      break;
    }
    await dialog.locator('.grammar-note-close').click();
  }
  assert.ok(linked,'At least one grammar source link must open');
  // Replacing the ruby and translation UI while annotations are on must keep hits usable.
  await root.locator('[data-reader-furigana]').click();
  await hits.first().waitFor();
  await root.locator('[data-reader-translation]').click();
  await openAndClose(hits.first());
  await grammar.click();
  await waitPressed(sentence,true);
  assert.equal(await hits.count(),0);
  await root.locator('.reader-sentence[role="button"]').first().waitFor();
  // Preserve the previous off state as well.
  await sentence.click();
  await grammar.click();
  await grammar.click();
  await waitPressed(sentence,false);
  await grammar.click();
  await sentence.click();
  await waitPressed(sentence,true);
  await waitPressed(grammar,false);
  assert.equal(await hits.count(),0);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  console.log(key + ' reader and annotation interactions passed');
}

async function checkListening(key) {
  await navigate(key,'listening');
  const root = page.locator('#intermediate-listening-entry');
  await root.locator('[data-line-id]').first().waitFor();
  await root.locator('[data-listening-grammar]').click();
  const hits = root.locator('[data-listening-dialogue] [data-grammar-hit]');
  await hits.first().waitFor();
  await openAndClose(hits.first());
  const underlines = root.locator('[data-toggle-underlines]');
  if (await underlines.getAttribute('aria-pressed') === 'true') await underlines.click();
  await openAndClose(root.locator('.jpy5-focus-phrase[data-grammar-hit]').first());
  assert.ok(await root.locator('[data-play-line]:visible').count());
  assert.ok(await root.locator('.jpy5-line-tools [data-focus-id],.listening-line-actions [data-focus-id]').count());
  await root.locator('[data-listen-tab="activities"]').click();
  const pane = root.locator('[data-listen-pane="activities"]');
  const question = pane.locator('.jpy5-question-card').first();
  await question.waitFor();
  assert.equal(await pane.locator('[data-grammar-context]').count(),0);
  await question.locator('[data-quiz-q]').first().click();
  await question.locator('.jpy5-feedback-box').waitFor();
  assert.ok(await question.locator('[data-grammar-context]').count());
  await pane.locator('.grammar-notes-toggle').click();
  assert.equal(await pane.locator('.jpy5-question-card').nth(1).locator('[data-grammar-hit]').count(),0);
  await pane.locator('[data-reset-activities]').click();
  assert.equal(await pane.locator('[data-grammar-hit]').count(),0);
  console.log(key + ' listening and answer protection passed');
}

async function checkLookup() {
  await page.goto(base+'/#/library?tab=grammar');
  const root = page.locator('#grammar-lookup');
  await root.locator('input').fill('のだろうか');
  const record = root.locator('.gl-entry[data-point="y4-l5-g007"]');
  await record.locator(':scope > summary').click();
  const details = record.locator('.gl-grammar-supplement');
  await details.locator('summary').click();
  assert.ok(await details.evaluate(el=>el.open));
  await root.locator('.grammar-notes-toggle').click();
  await record.locator('[data-grammar-hit]').first().waitFor();
  await openAndClose(record.locator('[data-grammar-hit]').first());
  console.log('Grammar reference examples and expanded supplements passed');
}

async function checkAllLessons() {
  const totals = {reading:0, listening:0};
  for (let number = 1; number <= 12; number++) {
    const key = 'y' + (number <= 4 ? 3 : 4) + '-intermediate-1-l' + String(number).padStart(2,'0');
    for (const [mode, toggle, block] of [
      ['reading','[data-reader-grammar]','.reader-body .reader-sentence'],
      ['listening','[data-listening-grammar]','[data-line-id]']
    ]) {
      await navigate(key,mode);
      await page.locator(block).first().waitFor();
      const button = page.locator(toggle).first();
      if (await button.getAttribute('aria-pressed') !== 'true') await button.click();
      await page.waitForFunction(selector => {
        const lines = [...document.querySelectorAll(selector)];
        return lines.length && lines.every(line => line.querySelector('[data-grammar-hit]'));
      },block);
      totals[mode] += await page.locator(block).count();
      const tones = await page.locator(block+' [data-grammar-hit]').evaluateAll(hits=>hits.map(el=>el.dataset.grammarHit));
      assert.ok(tones.every((tone,i)=>!i || tone !== tones[i-1]),key+' '+mode+' alternating annotation colours');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),key + ' ' + mode);
      await button.click();
    }
  }
  assert.deepEqual(totals,{reading:221,listening:204});
  console.log('All 12 lessons have annotations on 221 reading sentences and 204 dialogue turns at 393px.');
}

async function checkOverlaps() {
  const fixturePage = await context.newPage();
  try {
    await fixturePage.goto(base+'/index.html');
    const info = await fixturePage.evaluate(async () => {
      const { annotateGrammar } = await import('./src/grammar-notes.mjs');
      const scope = document.createElement('p');
      scope.id = 'grammar-fixture';
      scope.style.cssText = 'position:fixed;top:130px;left:10px;right:10px;background:white;color:black;z-index:999;font-size:24px';
      scope.innerHTML = '<ruby>学生<rt>がくせい</rt></ruby>の本を<ruby>学生<rt>がくせい</rt></ruby>の友達に渡した。';
      document.body.append(scope);
      const rubies = [...scope.querySelectorAll('ruby')];
      const base = '学生の本を学生の友達に渡した。';
      const note = (term,start,meaning) => ({term,start,end:start + term.length,pattern:term,meaning,context:meaning,usage:meaning});
      const annotations = [note('学生の',0,'第一個修飾'),note('の本',2,'重疊分析'),note('学生の',5,'第二個修飾')];
      window.testGrammarCleanup = annotateGrammar(scope,'y4-intermediate-1-l05',{annotations,annotationsOnly:true});
      return {
        sameRuby:rubies.every((ruby,i)=>scope.querySelectorAll('ruby')[i]===ruby),
        firstText:scope.querySelectorAll('[data-grammar-hit]')[0].textContent,
        base
      };
    });
    assert.ok(info.sameRuby);
    const overlap = fixturePage.locator('#grammar-fixture [data-grammar-hit]').filter({hasText:/^の$/}).first();
    await overlap.click();
    const panel = fixturePage.locator('#grammar-note-dialog');
    await panel.waitFor({state:'visible'});
    assert.ok(await panel.locator('.grammar-note-analysis').count()>=2);
    await fixturePage.keyboard.press('Escape');
    await fixturePage.evaluate(()=>window.testGrammarCleanup());
    assert.equal(await fixturePage.locator('#grammar-fixture [data-grammar-hit]').count(),0);
    const restoredText = await fixturePage.locator('#grammar-fixture').evaluate(el=>{
      const copy=el.cloneNode(true);
      copy.querySelectorAll('rt,rp').forEach(n=>n.remove());
      return copy.textContent;
    });
    assert.equal(restoredText,info.base);
    await fixturePage.evaluate(async () => {
      const { annotateGrammar } = await import('./src/grammar-notes.mjs');
      const host = document.createElement('dialog');
      host.id = 'grammar-host-modal';
      const scope = document.createElement('p');
      scope.textContent = '本を読む。';
      host.append(scope);
      document.body.append(host);
      host.showModal();
      annotateGrammar(scope,'y4-intermediate-1-l05',{
        annotationsOnly:true,
        annotations:[{start:1,end:2,term:'を',pattern:'Nを',meaning:'標記賓語'}]
      });
    });
    await fixturePage.locator('#grammar-host-modal [data-grammar-hit]').click();
    await panel.waitFor({state:'visible'});
    await fixturePage.keyboard.press('Escape');
    await panel.waitFor({state:'hidden'});
    assert.ok(await fixturePage.locator('#grammar-host-modal').evaluate(el=>el.open));
    console.log('Overlapping and repeated annotations preserve ruby and source text');
  } finally { await fixturePage.close(); }
}

try {
  await checkOverlaps();
  await checkReader('y4-intermediate-1-l05',true);
  await checkReader('y3-intermediate-1-l01',false);
  await checkListening('y4-intermediate-1-l05');
  await checkListening('y3-intermediate-1-l01');
  await checkLookup();
  await checkAllLessons();
  assert.deepEqual(errors,[]);
  console.log('Grammar annotation browser checks passed.');
} finally {
  await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
