import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {createRequire} from 'node:module';

// Set PLAYWRIGHT_MODULE to a bundled Playwright package if it is not installed locally.
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=resolve(import.meta.dirname,'..');
const server=createServer(async(req,res)=>{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const file=resolve(root,`.${pathname==='/'?'/index.html':pathname}`);
  if(!file.startsWith(root+sep)){res.writeHead(403).end();return;}
  try{
    const data=await readFile(file);
    const types={'.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.html':'text/html','.png':'image/png','.webmanifest':'application/manifest+json'};
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'}).end(data);
  }catch{res.writeHead(404).end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHANNEL?{channel:process.env.PLAYWRIGHT_CHANNEL}:{})});
const errors=[];
try{
  const context=await browser.newContext({viewport:{width:1440,height:1000}});
  // No production account or analytics requests are needed for UI regression tests.
  await context.route('https://**/*',route=>route.abort());
  // Suppress the native prompt so the test can exercise the in-page guidance.
  await context.addInitScript(()=>window.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();
    event.stopImmediatePropagation();
  }));
  const page=await context.newPage();
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/#/review`);
  const primaryNav=page.locator('.primary-nav');
  const parentView=view=>({conjugation:'library',remedial:'review'}[view]||view);
  async function openView(view){
    const parent=parentView(view);
    await navButton(parent).click();
    if(parent!==view)await page.locator(`#${parent}-view [data-sub-view="${view}"]`).click();
  }
  const navButton=view=>primaryNav.locator(`[data-view="${view}"]`);
  await page.waitForFunction(()=>document.querySelector('#year-select').options.length>0);
  const manifest=JSON.parse(await readFile(resolve(root,'data/manifest.json'),'utf8'));
  let checkedLessons=0;
  for(const year of [...new Set(manifest.lessons.map(lesson=>lesson.schoolYear))]){
    await page.locator('#year-select').selectOption(String(year));
    for(const lesson of manifest.lessons.filter(lesson=>lesson.schoolYear===year)){
      await page.locator('#lesson-select').selectOption(String(lesson.lesson));
      const counts=await Promise.all(['vocabulary','grammar'].map(async type=>lesson[type]?JSON.parse(await readFile(resolve(root,lesson[type]),'utf8')).length:0));
      assert.equal(await page.locator('#deck-total').textContent(),`${counts.reduce((a,b)=>a+b,0)} 張`,`correct deck size for year ${year}, lesson ${lesson.lesson}`);
      assert.ok(!(await page.locator('#flashcard').textContent()).includes('undefined'));
      checkedLessons++;
    }
  }
  assert.equal(checkedLessons,62);
  await page.locator('#year-select').selectOption('1');
  await page.locator('#lesson-select').selectOption('1');
  await page.locator('#card-jump').fill(await page.locator('#card-jump').getAttribute('max'));
  await page.locator('#card-jump').press('Tab');
  await page.locator('#next-button').click();
  assert.equal(await page.locator('#restart-button').count(),1,'the last card completes a review');
  const today=await page.locator('#today-count').textContent();
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator('#today-count').textContent(),today,'completed reviews do not count extra cards');
  await page.locator('#restart-button').click();
  await page.locator('#flashcard').focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('.card-front').getAttribute('aria-hidden'),'true','hidden card faces are excluded from accessibility navigation');
  await navButton('library').click();
  assert.equal(await page.locator('.library-card').count(),60,'large result sets are paginated');
  await page.locator('#library-more').click();
  assert.equal(await page.locator('.library-card').count(),120,'pagination exposes the next results');
  await page.locator('#search-input').fill('名詞 1');
  assert.ok(await page.locator('.library-card').count()>0);
  assert.ok(await page.locator('.library-details').first().textContent().then(text=>text.includes('助詞通常不能單獨使用。')&&text.includes('IMCの社員')),'library includes all notes and examples');
  await page.locator('#search-input').fill('こそあど');
  assert.ok(await page.locator('.library-card').count()>0,'school reference material is searchable');
  await page.locator('[data-library-filter="types"] .filter-trigger').click();
  await page.locator('[data-library-filter="types"] input[value="reference"]').check();
  await page.locator('#search-input').click();
  assert.equal(await page.locator('.library-card').count(),1,'school references can be filtered independently');
  await page.locator('.library-details').first().evaluate(node=>node.open=true);
  assert.ok(await page.locator('.library-card table').count()>0,'reference tables are rendered');
  await openView('conjugation');
  await page.waitForSelector('[data-conjugation-form]');
  for(const section of ['basic','plain','quick','keigo']){
    await page.locator(`[data-conjugation-section="${section}"]`).click();
    assert.ok(await page.locator(section==='basic'?'#conjugation-rule-card':'#conjugation-reference').textContent());
  }
  await page.locator('[data-conjugation-section="basic"]').click();
  const forms=await page.locator('[data-conjugation-form]').evaluateAll(nodes=>nodes.map(node=>node.dataset.conjugationForm));
  for(const form of forms){
    await page.locator(`[data-conjugation-form="${form}"]`).click();
    await page.locator('#conjugation-answer-toggle').click();
    assert.ok(await page.locator('.conjugation-verb').count()>0);
  }
  for(const width of [320,390,430,768,780,781,820,1024,1440]){
    await page.setViewportSize({width,height:900});
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    assert.equal(await primaryNav.count(),1,'the app has a single primary navigation element');
    assert.equal(await page.getByRole('navigation',{name:'主要功能'}).count(),1,`one primary navigation landmark at ${width}px`);
    assert.equal(await primaryNav.locator('button').count(),3);
    const layout=await primaryNav.evaluate(nav=>{
      const bounds=nav.getBoundingClientRect();
      const sidebar=document.querySelector('#sidebar').getBoundingClientRect();
      return {
        bottom:Math.abs(innerHeight-bounds.bottom)<=1&&getComputedStyle(nav).position==='fixed',
        left:sidebar.width>0&&bounds.width>0&&bounds.left>=sidebar.left-1
          &&bounds.right<=document.querySelector('main').getBoundingClientRect().left+1
      };
    });
    assert.deepEqual(layout,{bottom:width<=780,left:width>780},`navigation placement at ${width}px`);
    for(const view of ['courses','remedial','review','library','conjugation']){
      await openView(view);
      await page.waitForFunction(view=>document.querySelector(`#${view}-view`).classList.contains('active'),view);
      assert.equal(await primaryNav.locator('[aria-current]').count(),1);
      assert.equal(await navButton(parentView(view)).getAttribute('aria-current'),'page',`${view} is current at ${width}px`);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),`${view} fits viewport ${width}`);
      if(width===390&&process.env.AUDIT_SCREENSHOT_DIR){await mkdir(process.env.AUDIT_SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:resolve(process.env.AUDIT_SCREENSHOT_DIR,`${view}-mobile.png`)});}
    }
  }
  await page.goto(`http://127.0.0.1:${server.address().port}/#/review`);
  await page.locator('#review-view').waitFor({state:'visible'});
  await page.evaluate(()=>localStorage.setItem('jp-study-today','broken JSON'));
  await page.reload();
  await page.waitForFunction(()=>document.querySelector('#year-select').options.length>0);
  assert.equal(await page.locator('#today-count').textContent(),'0 張','corrupt counters do not prevent startup');
  let reverseLesson;
  for(const lesson of manifest.lessons){
    if(lesson.grammar){const items=JSON.parse(await readFile(resolve(root,lesson.grammar),'utf8'));if(items.some(item=>!item.meaningZh)){reverseLesson=lesson;break;}}
  }
  await page.locator('#year-select').selectOption(String(reverseLesson.schoolYear));
  await page.locator('#lesson-select').selectOption(String(reverseLesson.lesson));
  const total=Number((await page.locator('#deck-total').textContent()).split(' ')[0]);
  await page.locator('#card-direction').selectOption('zh-ja');
  assert.ok(Number((await page.locator('#deck-total').textContent()).split(' ')[0])<total,'reverse mode excludes cards without a translated prompt');
  assert.equal(await page.locator('#direction-note').isVisible(),true);
  await page.locator('#card-direction').selectOption('ja-zh');
  await page.locator('#year-select').selectOption('1');
  await page.locator('#lesson-select').selectOption('13');
  await page.locator('#deck-type').selectOption('grammar');
  await page.locator('#card-jump').fill('2');
  await page.locator('#card-jump').press('Tab');
  await page.locator('#flashcard').focus();
  await page.keyboard.press('Enter');
  assert.ok((await page.locator('.answer-supplementary').textContent()).includes('AI 補充摘要'),'derived explanations are labelled on review cards');
  // Exercise real mobile actions, including cancel safety and reading long content.
  await page.setViewportSize({width:390,height:844});
  await page.evaluate(()=>window.scrollTo(0,0));
  const beforeDraft=await page.locator('#deck-summary').textContent();
  const beforeCard=await page.locator('#card-position').textContent();
  await page.locator('#edit-deck').click();
  await page.locator('#draft-year').selectOption('2');
  await page.locator('#deck-dialog button[value="cancel"]').click();
  assert.equal(await page.locator('#deck-summary').textContent(),beforeDraft,'cancel preserves the active course');
  assert.equal(await page.locator('#card-position').textContent(),beforeCard,'cancel preserves current card');
  assert.equal(await page.locator('#edit-deck').evaluate(node=>node===document.activeElement),true,'dialog restores focus');
  await page.locator('#edit-deck').click();
  await page.locator('#draft-year').selectOption('1');
  await page.locator('#draft-lesson').selectOption('13');
  await page.locator('#draft-type').selectOption('grammar');
  await page.locator('#draft-direction').selectOption('zh-ja');
  await page.locator('#deck-dialog button[value="apply"]').click();
  await page.waitForFunction(()=>document.querySelector('#card-direction').value==='zh-ja'&&!document.querySelector('#mobile-direction-note').hidden);
  assert.equal(await page.locator('#mobile-direction-note').isVisible(),true,'reverse omissions remain visible on mobile');
  await page.reload();
  await page.waitForFunction(()=>document.querySelector('#edit-deck').disabled===false);
  assert.equal(await page.locator('#deck-type').inputValue(),'grammar','content preference survives reload');
  assert.equal(await page.locator('#card-direction').inputValue(),'zh-ja','direction preference survives reload');
  await page.locator('#edit-deck').click();
  await page.locator('#draft-direction').selectOption('ja-zh');
  if(process.env.AUDIT_SCREENSHOT_DIR)await page.screenshot({path:resolve(process.env.AUDIT_SCREENSHOT_DIR,'settings-mobile.png')});
  await page.locator('#deck-dialog button[value="apply"]').click();
  await page.waitForFunction(()=>document.querySelector('#card-direction').value==='ja-zh');
  await page.locator('#card-jump').fill('2');
  await page.locator('#card-jump').press('Tab');
  await page.locator('#flashcard').focus();await page.keyboard.press('Enter');
  assert.equal(await page.locator('.answer-explain').evaluate(node=>getComputedStyle(node).maxHeight),'none','grammar explanation has no nested height limit');
  await page.locator('#view-study').click();
  assert.ok((await page.locator('#study-dialog-content').textContent()).includes('AI 補充說明'),'detail panel preserves source labels');
  assert.equal(await page.locator('#study-dialog .library-details').getAttribute('open'),'','all notes expanded in detail panel');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#view-study').evaluate(node=>node===document.activeElement),true,'detail closes to its original card control');
  const scrollBeforeNav=await page.evaluate(()=>window.scrollY);
  await navButton('library').click();
  await page.locator('#clear-filters').click();
  await page.locator('#search-input').fill('会社');
  assert.equal(await primaryNav.isVisible(),false,'keyboard editing hides fixed bars');
  await page.locator('#search-input').press('Tab');
  await page.locator('[data-chip]').click();
  assert.equal(await page.locator('#search-input').inputValue(),'','search chip can be removed independently');
  await page.locator('#search-input').press('Tab');
  await page.evaluate(()=>window.scrollTo(0,550));
  const libraryScroll=await page.evaluate(()=>window.scrollY);
  await navButton('review').click();
  await page.waitForFunction(y=>Math.abs(window.scrollY-y)<2,scrollBeforeNav);
  await navButton('library').click();
  await page.waitForFunction(y=>Math.abs(window.scrollY-y)<2,libraryScroll);
  await openView('conjugation');
  await page.waitForSelector('[data-conjugation-form]');
  await page.locator('[data-conjugation-form]').last().click();
  await page.waitForFunction(()=>{const parent=document.querySelector('#conjugation-selector').getBoundingClientRect(),active=document.querySelector('#conjugation-selector .active').getBoundingClientRect();return active.left>=parent.left-1&&active.right<=parent.right+1;});
  await navButton('review').click();
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.locator('#theme-toggle').click();
  for(const width of [320,390,430,768]){
    await page.setViewportSize({width,height:844});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`long grammar fits ${width}`);
    assert.ok(await page.locator('#next-button').evaluate(node=>{const b=node.getBoundingClientRect();return b.height>=44&&b.width>=44&&b.bottom<=innerHeight;}),'fixed actions are reachable');
  }
  await page.setViewportSize({width:390,height:844});
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  if(process.env.AUDIT_SCREENSHOT_DIR)await page.screenshot({path:resolve(process.env.AUDIT_SCREENSHOT_DIR,'large-text-mobile.png')});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'enlarged text does not cause page overflow');
  const toolsButton=page.locator('#tools-button');
  const toolsDialog=page.getByRole('dialog',{name:'工具'});
  await toolsButton.focus();
  await page.keyboard.press('Enter');
  await toolsDialog.waitFor();
  const toolControls=['#google-login-button','#offline-download','#install-app-button','#check-for-update-button'];
  for(const control of toolControls)assert.equal(await toolsDialog.locator(control).isVisible(),true,`${control} is in tools`);
  assert.ok(await toolsDialog.evaluate(dialog=>{
    const box=dialog.getBoundingClientRect();
    return box.left>=0&&box.right<=innerWidth&&box.top>=0&&box.bottom<=innerHeight
      &&Math.abs(box.left-(innerWidth-box.right))<=1&&dialog.scrollWidth<=dialog.clientWidth+1;
  }),'tools fit at 390px with 200% text');
  assert.ok(await toolsDialog.evaluate(dialog=>dialog.contains(document.activeElement)),'tools receive keyboard focus');
  await page.keyboard.press('Tab');
  assert.ok(await toolsDialog.evaluate(dialog=>dialog.contains(document.activeElement)),'Tab reaches a tool');
  if(process.env.AUDIT_SCREENSHOT_DIR)await page.screenshot({path:resolve(process.env.AUDIT_SCREENSHOT_DIR,'tools-mobile-200-percent.png')});
  await page.keyboard.press('Escape');
  await toolsDialog.waitFor({state:'hidden'});
  assert.equal(await toolsButton.evaluate(node=>node===document.activeElement),true,'Escape returns focus to Tools');
  await page.evaluate(()=>document.documentElement.style.fontSize='');
  await toolsButton.click();
  await toolsDialog.locator('#install-app-button').click();
  await toolsDialog.waitFor({state:'hidden'});
  await page.locator('#install-modal').waitFor();
  await page.keyboard.press('Escape');
  await page.locator('#install-modal').waitFor({state:'hidden'});
  assert.equal(await toolsButton.evaluate(node=>node===document.activeElement),true,'install guidance returns focus to Tools');
  if(process.env.AUDIT_SCREENSHOT_DIR)await page.screenshot({path:resolve(process.env.AUDIT_SCREENSHOT_DIR,'grammar-dark-mobile.png')});
  await page.setViewportSize({width:1440,height:1000});
  await toolsButton.click();
  await toolsDialog.locator('#check-for-update-button').click();
  await page.waitForFunction(()=>document.querySelector('#update-check-status').textContent==='已是最新版本');
  await page.locator('#offline-download').click();
  await page.waitForFunction(()=>document.querySelector('#offline-status').dataset.state==='ready');
  await page.keyboard.press('Escape');
  await toolsDialog.waitFor({state:'hidden'});
  await context.setOffline(true);
  await page.reload();
  await page.waitForFunction(()=>document.querySelector('#year-select').options.length>0);
  await page.waitForFunction(()=>document.querySelector('#offline-status').dataset.state==='offline');
  await openView('conjugation');
  await page.waitForSelector('[data-conjugation-form]');
  assert.equal(await page.locator('[data-conjugation-form]').count(),12,'all conjugation references load offline');
  await page.setViewportSize({width:390,height:844});
  await navButton('review').click();
  await page.locator('#edit-deck').click();
  assert.equal(await page.locator('#draft-type').inputValue(),'grammar','mobile settings work offline');
  await page.keyboard.press('Escape');
  await page.locator('#flashcard').focus();await page.keyboard.press('Enter');
  await page.locator('#view-study').click();
  assert.ok((await page.locator('#study-dialog-content').textContent()).length>50,'full lesson detail works offline');
  await page.locator('#close-study').click();

  const blocked=await browser.newContext();
  await blocked.route('https://**/*',route=>route.abort());
  await blocked.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Storage blocked','SecurityError');}}));
  const blockedPage=await blocked.newPage();blockedPage.on('pageerror',error=>errors.push(error.message));
  await blockedPage.goto(`http://127.0.0.1:${server.address().port}/#/review`);
  await blockedPage.waitForFunction(()=>document.querySelector('#year-select').options.length>0);
  await blockedPage.locator('#mark-correct-button').click();
  assert.equal(await blockedPage.locator('#mark-correct-button').getAttribute('aria-pressed'),'true','storage restrictions do not disable review');
  assert.ok((await blockedPage.locator('#toast').textContent()).includes('無法保存'),'unsaved progress is disclosed');
  await blocked.close();
  assert.deepEqual(errors,[],'all views and startup run without uncaught errors');
  await context.close();
  console.log('App browser tests passed: 62 lessons, review, library pagination/content, 12 conjugation forms, nine viewport sizes, keyboard access to tools at 200% text, mobile settings/navigation/details, reverse prompts, corrupt storage, and offline reload.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
